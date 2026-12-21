use egg::{AstSize, EGraph, Extractor, Id, RecExpr, Rewrite, Runner, Symbol, define_language, rewrite};
use fogger_protocol::{MbaExpr, MbaOp, MbaTemplate};
use std::collections::HashSet;
use std::time::Duration;

define_language! {
    /// 32-bit modular arithmetic & bitwise language over Z / 2^32 Z.
    pub enum MbaLang {
        Num(i32),
        "+" = Add([Id; 2]),
        "-" = Sub([Id; 2]),
        "*" = Mul([Id; 2]),
        "&" = BitAnd([Id; 2]),
        "|" = BitOr([Id; 2]),
        "^" = BitXor([Id; 2]),
        "~" = BitNot(Id),
        Var(Symbol),
    }
}

/// Deterministic SplitMix64 PRNG seeded from a Build Seed hex string + domain tag.
struct SeededRng {
    state: u64,
}

impl SeededRng {
    fn from_seed(build_seed: &str, domain: &str) -> Self {
        let mut h: u64 = 0xcbf29ce484222325;
        for b in build_seed.bytes().chain([0xff]).chain(domain.bytes()) {
            h ^= b as u64;
            h = h.wrapping_mul(0x100000001b3);
        }
        Self { state: h | 1 }
    }

    fn next_u64(&mut self) -> u64 {
        self.state = self.state.wrapping_add(0x9e3779b97f4a7c15);
        let mut z = self.state;
        z = (z ^ (z >> 30)).wrapping_mul(0xbf58476d1ce4e5b9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94d049bb133111eb);
        z ^ (z >> 31)
    }

    fn usize_range(&mut self, max_exclusive: usize) -> usize {
        if max_exclusive <= 1 {
            return 0;
        }
        (self.next_u64() as usize) % max_exclusive
    }
}

/// Exact equivalence-preserving rewrite rules over Z / 2^32 Z, combining
/// classic linear MBA identities with degree-2 non-linear polynomial MBA
/// identities that defeat linear MBA solvers (SiMBA / gMBA / MBA-Blast).
pub fn mba_rewrite_rules() -> Vec<Rewrite<MbaLang, ()>> {
    vec![
        // --- Linear MBA identities ---
        rewrite!("add-xor-and"; "(+ ?a ?b)" => "(+ (^ ?a ?b) (* 2 (& ?a ?b)))"),
        rewrite!("add-or-and"; "(+ ?a ?b)" => "(+ (| ?a ?b) (& ?a ?b))"),
        rewrite!("add-2or-xor"; "(+ ?a ?b)" => "(- (* 2 (| ?a ?b)) (^ ?a ?b))"),
        rewrite!("sub-xor-andnot"; "(- ?a ?b)" => "(- (^ ?a ?b) (* 2 (& (~ ?a) ?b)))"),
        rewrite!("sub-twos-comp"; "(- ?a ?b)" => "(+ ?a (+ (~ ?b) 1))"),
        rewrite!("xor-or-minus-and"; "(^ ?a ?b)" => "(- (| ?a ?b) (& ?a ?b))"),
        rewrite!("xor-or-andnot"; "(^ ?a ?b)" => "(& (| ?a ?b) (~ (& ?a ?b)))"),
        rewrite!("xor-disjoint-or"; "(^ ?a ?b)" => "(| (& ?a (~ ?b)) (& (~ ?a) ?b))"),
        rewrite!("or-xor-plus-and"; "(| ?a ?b)" => "(+ (^ ?a ?b) (& ?a ?b))"),
        rewrite!("or-demorgan"; "(| ?a ?b)" => "(~ (& (~ ?a) (~ ?b)))"),
        rewrite!("and-demorgan"; "(& ?a ?b)" => "(~ (| (~ ?a) (~ ?b)))"),
        rewrite!("and-add-minus-or"; "(& ?a ?b)" => "(- (+ ?a ?b) (| ?a ?b))"),
        rewrite!("not-neg-one"; "(~ ?a)" => "(- -1 ?a)"),
        rewrite!("double-not"; "(~ (~ ?a))" => "?a"),
        // --- Commutativity ---
        rewrite!("comm-add"; "(+ ?a ?b)" => "(+ ?b ?a)"),
        rewrite!("comm-and"; "(& ?a ?b)" => "(& ?b ?a)"),
        rewrite!("comm-or"; "(| ?a ?b)" => "(| ?b ?a)"),
        rewrite!("comm-xor"; "(^ ?a ?b)" => "(^ ?b ?a)"),
        // --- Non-linear degree-2 polynomial MBA identities (exact in Z / 2^32 Z) ---
        // Each identity splits P - Q === 0 across BOTH operands (L + P) op (R +/- Q)
        // so the e-graph stays strictly acyclic and linear MBA solvers (SiMBA/gMBA)
        // cannot isolate a trivial zero-subexpression.
        //
        // Family 1: Disjoint-bit bilinear product decomposition:
        //   P = a * b, Q = (a & b) * (a | b) + (a & ~b) * (~a & b)
        rewrite!(
            "nl-mul-disjoint";
            "(* ?a ?b)" => "(+ (* (& ?a ?b) (| ?a ?b)) (* (& ?a (~ ?b)) (& (~ ?a) ?b)))"
        ),
        rewrite!(
            "nl-add-disjoint-split";
            "(+ ?a ?b)" => "(+ (+ (| ?a ?b) (* ?a ?b)) (- (& ?a ?b) (+ (* (& ?a ?b) (| ?a ?b)) (* (& ?a (~ ?b)) (& (~ ?a) ?b)))))"
        ),
        rewrite!(
            "nl-xor-disjoint-split";
            "(^ ?a ?b)" => "(- (+ (| ?a ?b) (* ?a ?b)) (+ (& ?a ?b) (+ (* (& ?a ?b) (| ?a ?b)) (* (& ?a (~ ?b)) (& (~ ?a) ?b)))))"
        ),
        rewrite!(
            "nl-sub-disjoint-split";
            "(- ?a ?b)" => "(- (+ (^ ?a ?b) (* ?a ?b)) (+ (* 2 (& (~ ?a) ?b)) (+ (* (& ?a ?b) (| ?a ?b)) (* (& ?a (~ ?b)) (& (~ ?a) ?b)))))"
        ),
        // Family 2: Single-bit quadratic idempotence split:
        //   P = (e & m) * (e & m), Q = m * (e & m) for m in {1, 2}
        rewrite!(
            "nl-add-bit1-split";
            "(+ ?a ?b)" => "(+ (+ (^ ?a ?b) (* (& ?a 1) (& ?a 1))) (- (* 2 (& ?a ?b)) (& ?a 1)))"
        ),
        rewrite!(
            "nl-add-bit2-split";
            "(+ ?a ?b)" => "(+ (+ (| ?a ?b) (* (& ?b 2) (& ?b 2))) (- (& ?a ?b) (* 2 (& ?b 2))))"
        ),
        rewrite!(
            "nl-sub-bit1-split";
            "(- ?a ?b)" => "(- (+ (^ ?a ?b) (* (& ?a 1) (& ?a 1))) (+ (* 2 (& (~ ?a) ?b)) (& ?a 1)))"
        ),
        rewrite!(
            "nl-sub-bit2-split";
            "(- ?a ?b)" => "(- (+ (^ ?a ?b) (* (& ?b 2) (& ?b 2))) (+ (* 2 (& (~ ?a) ?b)) (* 2 (& ?b 2))))"
        ),
        rewrite!(
            "nl-xor-bit1-split";
            "(^ ?a ?b)" => "(- (+ (| ?a ?b) (* (& ?a 1) (& ?a 1))) (+ (& ?a ?b) (& ?a 1)))"
        ),
        rewrite!(
            "nl-xor-bit2-split";
            "(^ ?a ?b)" => "(- (+ (| ?a ?b) (* (& ?b 2) (& ?b 2))) (+ (& ?a ?b) (* 2 (& ?b 2))))"
        ),
        rewrite!(
            "nl-and-bit1-split";
            "(& ?a ?b)" => "(- (+ (+ ?a ?b) (* (& ?a 1) (& ?a 1))) (+ (| ?a ?b) (& ?a 1)))"
        ),
        rewrite!(
            "nl-or-bit1-split";
            "(| ?a ?b)" => "(+ (+ (^ ?a ?b) (* (& ?b 1) (& ?b 1))) (- (& ?a ?b) (& ?b 1)))"
        ),
        // Family 3: Ring-algebraic square-difference split:
        //   P = (a + b) * (a + b), Q = (a - b) * (a - b) + 4 * (a * b)
        rewrite!(
            "nl-xor-sqdiff-split";
            "(^ ?a ?b)" => "(- (+ (| ?a ?b) (* (+ ?a ?b) (+ ?a ?b))) (+ (& ?a ?b) (+ (* (- ?a ?b) (- ?a ?b)) (* 4 (* ?a ?b)))))"
        ),
        rewrite!(
            "nl-and-sqdiff-split";
            "(& ?a ?b)" => "(- (+ (+ ?a ?b) (* (+ ?a ?b) (+ ?a ?b))) (+ (| ?a ?b) (+ (* (- ?a ?b) (- ?a ?b)) (* 4 (* ?a ?b)))))"
        ),
        rewrite!(
            "nl-or-sqdiff-split";
            "(| ?a ?b)" => "(+ (+ (^ ?a ?b) (* (+ ?a ?b) (+ ?a ?b))) (- (& ?a ?b) (+ (* (- ?a ?b) (- ?a ?b)) (* 4 (* ?a ?b)))))"
        ),
    ]
}

/// Evaluates an `MbaExpr` under exact 32-bit two's-complement modular semantics.
pub fn eval_mba_expr(expr: &MbaExpr, x: i32, y: i32) -> i32 {
    match expr {
        MbaExpr::Var { n } => match n.as_str() {
            "x" => x,
            "y" => y,
            _ => 0,
        },
        MbaExpr::Num { v } => *v,
        MbaExpr::Not { a } => !eval_mba_expr(a, x, y),
        MbaExpr::Bin { op, l, r } => {
            let lv = eval_mba_expr(l, x, y);
            let rv = eval_mba_expr(r, x, y);
            match op.as_str() {
                "+" => lv.wrapping_add(rv),
                "-" => lv.wrapping_sub(rv),
                "*" => lv.wrapping_mul(rv),
                "&" => lv & rv,
                "|" => lv | rv,
                "^" => lv ^ rv,
                _ => 0,
            }
        }
    }
}

pub fn eval_ground_truth(op: MbaOp, x: i32, y: i32) -> i32 {
    match op {
        MbaOp::Add => x.wrapping_add(y),
        MbaOp::Sub => x.wrapping_sub(y),
        MbaOp::Xor => x ^ y,
        MbaOp::And => x & y,
        MbaOp::Or => x | y,
    }
}

pub fn count_nodes(expr: &MbaExpr) -> usize {
    match expr {
        MbaExpr::Var { .. } | MbaExpr::Num { .. } => 1,
        MbaExpr::Not { a } => 1 + count_nodes(a),
        MbaExpr::Bin { l, r, .. } => 1 + count_nodes(l) + count_nodes(r),
    }
}

/// Returns `true` if the expression contains at least one non-linear multiplication
/// where neither operand is a bare integer literal (defeating linear MBA truth-table solvers).
pub fn is_nonlinear_mba(expr: &MbaExpr) -> bool {
    match expr {
        MbaExpr::Var { .. } | MbaExpr::Num { .. } => false,
        MbaExpr::Not { a } => is_nonlinear_mba(a),
        MbaExpr::Bin { op, l, r } => {
            let non_const_mul = op == "*"
                && !matches!(l.as_ref(), MbaExpr::Num { .. })
                && !matches!(r.as_ref(), MbaExpr::Num { .. });
            non_const_mul || is_nonlinear_mba(l) || is_nonlinear_mba(r)
        }
    }
}

/// Exhaustive boundary + pseudo-random 32-bit verification of semantic equivalence.
pub fn verify_template(op: MbaOp, expr: &MbaExpr) -> bool {
    const EDGE_VALS: [i32; 10] = [
        0,
        1,
        -1,
        2,
        -2,
        i32::MAX,
        i32::MIN,
        0x5555_5555,
        -0x5555_5556,
        0x7fff_0001,
    ];
    for &x in &EDGE_VALS {
        for &y in &EDGE_VALS {
            if eval_mba_expr(expr, x, y) != eval_ground_truth(op, x, y) {
                return false;
            }
        }
    }
    let mut rng = SeededRng::from_seed("verify-mba-soundness", "vectors");
    for _ in 0..64 {
        let x = rng.next_u64() as i32;
        let y = rng.next_u64() as i32;
        if eval_mba_expr(expr, x, y) != eval_ground_truth(op, x, y) {
            return false;
        }
    }
    true
}

fn node_is_trivial_root(op: MbaOp, node: &MbaLang, egraph: &EGraph<MbaLang, ()>) -> bool {
    let is_var_pair = |a: Id, b: Id| {
        let a_has_var = egraph[a].nodes.iter().any(|n| matches!(n, MbaLang::Var(_)));
        let b_has_var = egraph[b].nodes.iter().any(|n| matches!(n, MbaLang::Var(_)));
        a_has_var && b_has_var
    };
    match (op, node) {
        (MbaOp::Add, MbaLang::Add([a, b])) => is_var_pair(*a, *b),
        (MbaOp::Sub, MbaLang::Sub([a, b])) => is_var_pair(*a, *b),
        (MbaOp::Xor, MbaLang::BitXor([a, b])) => is_var_pair(*a, *b),
        (MbaOp::And, MbaLang::BitAnd([a, b])) => is_var_pair(*a, *b),
        (MbaOp::Or, MbaLang::BitOr([a, b])) => is_var_pair(*a, *b),
        _ => false,
    }
}

fn rec_expr_to_mba(rec: &RecExpr<MbaLang>, id: Id) -> MbaExpr {
    match &rec[id] {
        MbaLang::Num(v) => MbaExpr::Num { v: *v },
        MbaLang::Var(sym) => MbaExpr::Var {
            n: sym.as_str().to_string(),
        },
        MbaLang::BitNot(a) => MbaExpr::Not {
            a: Box::new(rec_expr_to_mba(rec, *a)),
        },
        MbaLang::Add([l, r]) => MbaExpr::Bin {
            op: "+".to_string(),
            l: Box::new(rec_expr_to_mba(rec, *l)),
            r: Box::new(rec_expr_to_mba(rec, *r)),
        },
        MbaLang::Sub([l, r]) => MbaExpr::Bin {
            op: "-".to_string(),
            l: Box::new(rec_expr_to_mba(rec, *l)),
            r: Box::new(rec_expr_to_mba(rec, *r)),
        },
        MbaLang::Mul([l, r]) => MbaExpr::Bin {
            op: "*".to_string(),
            l: Box::new(rec_expr_to_mba(rec, *l)),
            r: Box::new(rec_expr_to_mba(rec, *r)),
        },
        MbaLang::BitAnd([l, r]) => MbaExpr::Bin {
            op: "&".to_string(),
            l: Box::new(rec_expr_to_mba(rec, *l)),
            r: Box::new(rec_expr_to_mba(rec, *r)),
        },
        MbaLang::BitOr([l, r]) => MbaExpr::Bin {
            op: "|".to_string(),
            l: Box::new(rec_expr_to_mba(rec, *l)),
            r: Box::new(rec_expr_to_mba(rec, *r)),
        },
        MbaLang::BitXor([l, r]) => MbaExpr::Bin {
            op: "^".to_string(),
            l: Box::new(rec_expr_to_mba(rec, *l)),
            r: Box::new(rec_expr_to_mba(rec, *r)),
        },
    }
}

fn is_direct_nonlinear_node(node: &MbaLang, egraph: &EGraph<MbaLang, ()>) -> bool {
    if let MbaLang::Mul([l, r]) = node {
        let l_is_num = egraph[*l].nodes.iter().all(|n| matches!(n, MbaLang::Num(_)));
        let r_is_num = egraph[*r].nodes.iter().all(|n| matches!(n, MbaLang::Num(_)));
        return !l_is_num && !r_is_num;
    }
    false
}

/// Precomputes in O(E) fixed-point passes which e-classes can reach a non-linear `Mul`.
fn compute_nonlinear_classes(egraph: &EGraph<MbaLang, ()>) -> HashSet<Id> {
    let mut nl_classes = HashSet::new();
    for class in egraph.classes() {
        if class
            .nodes
            .iter()
            .any(|n| is_direct_nonlinear_node(n, egraph))
        {
            nl_classes.insert(class.id);
        }
    }
    let mut changed = true;
    while changed {
        changed = false;
        for class in egraph.classes() {
            if nl_classes.contains(&class.id) {
                continue;
            }
            let reaches = class.nodes.iter().any(|n| match n {
                MbaLang::Add([a, b])
                | MbaLang::Sub([a, b])
                | MbaLang::Mul([a, b])
                | MbaLang::BitAnd([a, b])
                | MbaLang::BitOr([a, b])
                | MbaLang::BitXor([a, b]) => {
                    nl_classes.contains(&egraph.find(*a)) || nl_classes.contains(&egraph.find(*b))
                }
                MbaLang::BitNot(a) => nl_classes.contains(&egraph.find(*a)),
                MbaLang::Num(_) | MbaLang::Var(_) => false,
            });
            if reaches {
                nl_classes.insert(class.id);
                changed = true;
            }
        }
    }
    nl_classes
}

struct AdversarialExtractor<'a> {
    egraph: &'a EGraph<MbaLang, ()>,
    min_extractor: Extractor<'a, AstSize, MbaLang, ()>,
    nl_classes: HashSet<Id>,
    root_op: MbaOp,
}

impl<'a> AdversarialExtractor<'a> {
    fn new(egraph: &'a EGraph<MbaLang, ()>, root_op: MbaOp) -> Self {
        let min_extractor = Extractor::new(egraph, AstSize);
        let nl_classes = compute_nonlinear_classes(egraph);
        Self {
            egraph,
            min_extractor,
            nl_classes,
            root_op,
        }
    }

    fn node_reaches_nonlinear(&self, node: &MbaLang) -> bool {
        if is_direct_nonlinear_node(node, self.egraph) {
            return true;
        }
        match node {
            MbaLang::Add([a, b])
            | MbaLang::Sub([a, b])
            | MbaLang::Mul([a, b])
            | MbaLang::BitAnd([a, b])
            | MbaLang::BitOr([a, b])
            | MbaLang::BitXor([a, b]) => {
                self.nl_classes.contains(&self.egraph.find(*a))
                    || self.nl_classes.contains(&self.egraph.find(*b))
            }
            MbaLang::BitNot(a) => self.nl_classes.contains(&self.egraph.find(*a)),
            MbaLang::Num(_) | MbaLang::Var(_) => false,
        }
    }

    fn extract(
        &self,
        class_id: Id,
        depth: usize,
        max_depth: usize,
        prefer_nonlinear: bool,
        visiting: &mut HashSet<Id>,
        rng: &mut SeededRng,
    ) -> Option<MbaExpr> {
        let canonical = self.egraph.find(class_id);
        if depth >= max_depth {
            let (_cost, best) = self.min_extractor.find_best(canonical);
            let root_idx = Id::from(best.as_ref().len() - 1);
            return Some(rec_expr_to_mba(&best, root_idx));
        }

        if !visiting.insert(canonical) {
            return None;
        }

        let mut candidates: Vec<&MbaLang> = self.egraph[canonical]
            .nodes
            .iter()
            .filter(|n| {
                let acyclic = match n {
                    MbaLang::Add([a, b])
                    | MbaLang::Sub([a, b])
                    | MbaLang::Mul([a, b])
                    | MbaLang::BitAnd([a, b])
                    | MbaLang::BitOr([a, b])
                    | MbaLang::BitXor([a, b]) => {
                        !visiting.contains(&self.egraph.find(*a))
                            && !visiting.contains(&self.egraph.find(*b))
                    }
                    MbaLang::BitNot(a) => !visiting.contains(&self.egraph.find(*a)),
                    MbaLang::Num(_) | MbaLang::Var(_) => true,
                };
                if !acyclic {
                    return false;
                }
                if depth == 0 && node_is_trivial_root(self.root_op, n, self.egraph) {
                    return false;
                }
                true
            })
            .collect();

        if depth == 0 {
            let non_leaves: Vec<&MbaLang> = candidates
                .iter()
                .copied()
                .filter(|n| !matches!(n, MbaLang::Num(_) | MbaLang::Var(_)))
                .collect();
            if !non_leaves.is_empty() {
                candidates = non_leaves;
            }
        }

        if prefer_nonlinear {
            let direct_nl: Vec<&MbaLang> = candidates
                .iter()
                .copied()
                .filter(|n| is_direct_nonlinear_node(n, self.egraph))
                .collect();
            if !direct_nl.is_empty() {
                candidates = direct_nl;
            } else {
                let reaching_nl: Vec<&MbaLang> = candidates
                    .iter()
                    .copied()
                    .filter(|n| self.node_reaches_nonlinear(n))
                    .collect();
                if !reaching_nl.is_empty() {
                    candidates = reaching_nl;
                }
            }
        } else if depth == 0 {
            let lin_only: Vec<&MbaLang> = candidates
                .iter()
                .copied()
                .filter(|n| !self.node_reaches_nonlinear(n))
                .collect();
            if !lin_only.is_empty() {
                candidates = lin_only;
            }
        }

        let mut order: Vec<usize> = (0..candidates.len()).collect();
        for i in (1..order.len()).rev() {
            let j = rng.usize_range(i + 1);
            order.swap(i, j);
        }

        let mut result = None;
        for idx in order {
            let node = candidates[idx];
            let built = match node {
                MbaLang::Num(v) => Some(MbaExpr::Num { v: *v }),
                MbaLang::Var(sym) => Some(MbaExpr::Var {
                    n: sym.as_str().to_string(),
                }),
                MbaLang::BitNot(a) => self
                    .extract(*a, depth + 1, max_depth, prefer_nonlinear, visiting, rng)
                    .map(|inner| MbaExpr::Not { a: Box::new(inner) }),
                MbaLang::Add([l, r])
                | MbaLang::Sub([l, r])
                | MbaLang::Mul([l, r])
                | MbaLang::BitAnd([l, r])
                | MbaLang::BitOr([l, r])
                | MbaLang::BitXor([l, r]) => {
                    let op_str = match node {
                        MbaLang::Add(_) => "+",
                        MbaLang::Sub(_) => "-",
                        MbaLang::Mul(_) => "*",
                        MbaLang::BitAnd(_) => "&",
                        MbaLang::BitOr(_) => "|",
                        MbaLang::BitXor(_) => "^",
                        _ => unreachable!(),
                    };
                    // Once we emit a direct non-linear Mul, stop forcing non-linearity deeper
                    let child_prefer_nl =
                        prefer_nonlinear && !is_direct_nonlinear_node(node, self.egraph);
                    let l_reaches = self.nl_classes.contains(&self.egraph.find(*l));
                    let r_reaches = self.nl_classes.contains(&self.egraph.find(*r));
                    let (l_nl, r_nl) = if child_prefer_nl {
                        if r_reaches && !l_reaches {
                            (false, true)
                        } else if l_reaches && !r_reaches {
                            (true, false)
                        } else if l_reaches && r_reaches {
                            if rng.usize_range(2) == 0 {
                                (true, false)
                            } else {
                                (false, true)
                            }
                        } else {
                            (false, false)
                        }
                    } else {
                        (false, false)
                    };
                    let le = self.extract(*l, depth + 1, max_depth, l_nl, visiting, rng);
                    let re = self.extract(*r, depth + 1, max_depth, r_nl, visiting, rng);
                    match (le, re) {
                        (Some(lv), Some(rv)) => Some(MbaExpr::Bin {
                            op: op_str.to_string(),
                            l: Box::new(lv),
                            r: Box::new(rv),
                        }),
                        _ => None,
                    }
                }
            };
            if built.is_some() {
                result = built;
                break;
            }
        }

        visiting.remove(&canonical);
        result
    }
}

fn synthesize_for_op(
    op: MbaOp,
    root_src: &str,
    target_nonlinear: usize,
    target_linear: usize,
    build_seed: &str,
    rules: &[Rewrite<MbaLang, ()>],
) -> Vec<MbaTemplate> {
    let start: RecExpr<MbaLang> = root_src.parse().expect("valid root MBA expr");
    let runner = Runner::default()
        .with_iter_limit(2)
        .with_node_limit(2_000)
        .with_time_limit(Duration::from_millis(60))
        .with_expr(&start)
        .run(rules);

    let root_id = runner.egraph.find(runner.roots[0]);
    let extractor = AdversarialExtractor::new(&runner.egraph, op);
    let mut rng = SeededRng::from_seed(build_seed, root_src);

    let mut seen: HashSet<MbaExpr> = HashSet::new();
    let mut templates: Vec<MbaTemplate> = Vec::new();

    // 1. Extract non-linear degree-2 polynomial MBA templates
    let mut nl_count = 0;
    for attempt in 0..100 {
        if nl_count >= target_nonlinear {
            break;
        }
        let max_depth = 5 + (attempt % 2); // depth 5..6 so degree-2 subtrees expand fully
        let mut visiting = HashSet::new();
        if let Some(expr) = extractor.extract(root_id, 0, max_depth, true, &mut visiting, &mut rng)
        {
            let nodes = count_nodes(&expr);
            if (7..=56).contains(&nodes)
                && is_nonlinear_mba(&expr)
                && !seen.contains(&expr)
                && verify_template(op, &expr)
            {
                seen.insert(expr.clone());
                templates.push(MbaTemplate {
                    op,
                    nonlinear: true,
                    expr,
                });
                nl_count += 1;
            }
        }
    }

    // 2. Extract diverse multi-layer linear MBA templates (fast & compact)
    let mut lin_count = 0;
    for attempt in 0..60 {
        if lin_count >= target_linear {
            break;
        }
        let max_depth = 2 + (attempt % 3); // depth 2..4
        let mut visiting = HashSet::new();
        if let Some(expr) = extractor.extract(root_id, 0, max_depth, false, &mut visiting, &mut rng)
        {
            let nodes = count_nodes(&expr);
            if (5..=24).contains(&nodes) && !seen.contains(&expr) && verify_template(op, &expr) {
                let nl = is_nonlinear_mba(&expr);
                seen.insert(expr.clone());
                templates.push(MbaTemplate {
                    op,
                    nonlinear: nl,
                    expr,
                });
                lin_count += 1;
            }
        }
    }

    templates
}

/// Synthesizes a Build-Seed-unique bank of verified non-linear & linear MBA templates
/// via `egg` e-graph equality saturation over Z / 2^32 Z.
/// Shared across all Language Plugins (`fogger-js`, future `fogger-cpp`) via `ExecutionPlan`.
pub fn synthesize_mba_templates(build_seed: &str) -> Vec<MbaTemplate> {
    let rules = mba_rewrite_rules();
    let specs: [(MbaOp, &str, usize, usize); 5] = [
        (MbaOp::Add, "(+ x y)", 3, 3),
        (MbaOp::Sub, "(- x y)", 2, 2),
        (MbaOp::Xor, "(^ x y)", 3, 3),
        (MbaOp::And, "(& x y)", 1, 1),
        (MbaOp::Or, "(| x y)", 1, 1),
    ];

    let mut out = Vec::new();
    for (op, root_src, nl_target, lin_target) in specs {
        out.extend(synthesize_for_op(
            op,
            root_src,
            nl_target,
            lin_target,
            build_seed,
            &rules,
        ));
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn synthesizes_verified_nonlinear_and_linear_mba_templates_deterministically() {
        let seed_a = "4f626974616c446f64676532303236ff";
        let seed_b = "00112233445566778899aabbccddeeff";

        let bank_a1 = synthesize_mba_templates(seed_a);
        let bank_a2 = synthesize_mba_templates(seed_a);
        let bank_b = synthesize_mba_templates(seed_b);

        // Deterministic for identical Build Seed
        assert_eq!(bank_a1, bank_a2);
        // Divergent across different Build Seeds
        assert_ne!(bank_a1, bank_b);

        // Must contain verified non-linear templates for Add, Sub, Xor, And, Or
        assert!(
            bank_a1.len() >= 14,
            "expected >= 14 templates, got {}",
            bank_a1.len()
        );
        let nl_count = bank_a1.iter().filter(|t| t.nonlinear).count();
        assert!(
            nl_count >= 8,
            "expected >= 8 non-linear MBA templates, got {nl_count}"
        );

        for op in [MbaOp::Add, MbaOp::Sub, MbaOp::Xor, MbaOp::And, MbaOp::Or] {
            let op_templates: Vec<&MbaTemplate> = bank_a1.iter().filter(|t| t.op == op).collect();
            assert!(!op_templates.is_empty(), "missing templates for {op:?}");
            assert!(
                op_templates.iter().any(|t| t.nonlinear),
                "expected at least one non-linear MBA template for {op:?}"
            );
            for tpl in op_templates {
                assert!(
                    verify_template(tpl.op, &tpl.expr),
                    "template failed 32-bit modular verification: {:?}",
                    tpl
                );
            }
        }
    }
}
