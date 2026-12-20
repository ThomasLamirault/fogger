(function polyfill() {
    const relList = document.createElement('link').relList;
    if (relList && relList.supports && relList.supports('modulepreload')) {
        return;
    }
    for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
        processPreload(link);
    }
    new MutationObserver(mutations => {
        for (const mutation of mutations) {
            if (mutation.type !== 'childList') {
                continue;
            }
            for (const node of mutation.addedNodes) {
                if (node.tagName === 'LINK' && node.rel === 'modulepreload') {
                    processPreload(node);
                }
            }
        }
    }).observe(document, {
        childList: true,
        subtree: true
    });
    function getFetchOpts(link) {
        const fetchOpts = {
            integrity: link.integrity,
            referrerPolicy: link.referrerPolicy,
            credentials: 'include',
            credentials: 'omit',
            credentials: 'same-origin'
        };
        if (link.integrity) {
            ;
        }
        if (link.referrerPolicy) {
            ;
        }
        if (link.crossOrigin === 'use-credentials') {
            ;
        } else {
            if (link.crossOrigin === 'anonymous') {
                ;
            } else {
                ;
            }
        }
        return fetchOpts;
    }
    function processPreload(link) {
        if (link.ep) {
            return;
        }
        link.ep = true;
        const fetchOpts = getFetchOpts(link);
        fetch(link.href, fetchOpts);
    }
}());
function _$vmd33e48(a0, a1, a2, env, a4) {
    let r0;
    if (typeof Buffer !== 'undefined') {
        r0 = Buffer.from(a0, 'base64');
    } else {
        const b0 = atob(a0);
        r0 = new Uint8Array(b0.length);
        for (let i = 0; i < b0.length; i++) {
            r0[i] = b0.charCodeAt(i);
        }
    }
    const buf = new Uint8Array(r0.length);
    let ks = a1 & 255;
    for (let i = 0; i < r0.length; i++) {
        buf[i] = r0[i] ^ ks;
        ks = ks + a2 + (i & 31) & 255;
    }
    const exp = (buf[0] << 24 | buf[1] << 16 | buf[2] << 8 | buf[3]) >>> 0;
    let h = 2166136261;
    for (let i = 4; i < buf.length; i++) {
        h ^= buf[i];
        h = Math.imul(h, 16777619);
    }
    if (h >>> 0 !== exp) {
        throw new Error('E_CHK');
    }
    let p = 4;
    const u16 = () => {
        const v = buf[p] << 8 | buf[p + 1];
        p += 2;
        return v;
    };
    const nl = u16();
    const cc = u16();
    const cs = new Array(cc);
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    const td = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
    for (let i = 0; i < cc; i++) {
        const tg = buf[p++];
        if (tg === 0) {
            cs[i] = void 0;
        } else {
            if (tg === 1) {
                cs[i] = null;
            } else {
                if (tg === 2) {
                    cs[i] = false;
                } else {
                    if (tg === 3) {
                        cs[i] = true;
                    } else {
                        if (tg === 4) {
                            cs[i] = dv.getFloat64(p, false);
                            p += 8;
                        } else {
                            if (tg === 5) {
                                const ln = u16();
                                const sl = buf.subarray(p, p + ln);
                                p += ln;
                                cs[i] = td ? td.decode(sl) : Buffer.from(sl).toString('utf8');
                            }
                        }
                    }
                }
            }
        }
    }
    const cl = u16();
    const bc = buf.subarray(p, p + cl);
    const loc = new Array(nl);
    for (let i = 0; i < a4.length && i < nl; i++) {
        loc[i] = a4[i];
    }
    const st = [];
    const ts = [];
    let pc = 0;
    const r16 = () => {
        const v = bc[pc] << 8 | bc[pc + 1];
        pc += 2;
        return v;
    };
    while (pc < bc.length) {
        try {
            const op = bc[pc++];
            switch (op) {
            case 20: {
                    loc[r16()] = st[st.length - 1];
                    break;
                }
            case 3: {
                    const n = r16();
                    const ag = new Array(n);
                    for (let i = n - 1; i >= 0; i--) {
                        ag[i] = st.pop();
                    }
                    const C = st.pop();
                    st.push(new C(...ag));
                    break;
                }
            case 21: {
                    ts.push([
                        r16(),
                        st.length
                    ]);
                    break;
                }
            case 2: {
                    const v = st.pop();
                    const k = st.pop();
                    const o = st.pop();
                    ;
                    st.push(v);
                    break;
                }
            case 11: {
                    env[r16()][1](st[st.length - 1]);
                    break;
                }
            case 23: {
                    st.push(void 0);
                    break;
                }
            case 14: {
                    const n = r16();
                    const ag = new Array(n);
                    for (let i = n - 1; i >= 0; i--) {
                        ag[i] = st.pop();
                    }
                    const k = st.pop();
                    const o = st.pop();
                    st.push(o[k].apply(o, ag));
                    break;
                }
            case 27: {
                    st.push(st[st.length - 1]);
                    break;
                }
            case 26: {
                    st.push(loc[r16()]);
                    break;
                }
            case 10: {
                    ts.pop();
                    break;
                }
            case 8: {
                    st.push(env[r16()][0]());
                    break;
                }
            case 5: {
                    st.push(cs[r16()]);
                    break;
                }
            case 6: {
                    throw st.pop();
                }
            case 12: {
                    return st.pop();
                }
            case 24: {
                    const t = r16();
                    if (st.pop()) {
                        pc = t;
                    }
                    break;
                }
            case 17: {
                    const op2 = bc[pc++];
                    const a = st.pop();
                    let r;
                    switch (op2) {
                    case 0:
                        r = !a;
                        break;
                    case 1:
                        r = -a;
                        break;
                    case 2:
                        r = +a;
                        break;
                    case 3:
                        r = ~a;
                        break;
                    case 4:
                        r = typeof a;
                        break;
                    case 5:
                        r = void a;
                        break;
                    }
                    st.push(r);
                    break;
                }
            case 4: {
                    const t = r16();
                    const v = st.pop();
                    if (v !== null && v !== void 0) {
                        pc = t;
                    }
                    break;
                }
            case 18: {
                    const n = r16();
                    const ag = new Array(n);
                    for (let i = n - 1; i >= 0; i--) {
                        ag[i] = st.pop();
                    }
                    const fn = st.pop();
                    st.push(fn.apply(void 0, ag));
                    break;
                }
            case 1: {
                    const t = r16();
                    if (!st.pop()) {
                        pc = t;
                    }
                    break;
                }
            case 19: {
                    pc = r16();
                    break;
                }
            case 9: {
                    st.push(true);
                    break;
                }
            case 25: {
                    st.push(null);
                    break;
                }
            case 16: {
                    const k = st.pop();
                    const o = st.pop();
                    st.push(o[k]);
                    break;
                }
            case 7: {
                    const n = r16();
                    const o = { k: v };
                    const pairs = new Array(n);
                    for (let i = n - 1; i >= 0; i--) {
                        const v = st.pop();
                        const k = st.pop();
                        pairs[i] = [
                            k,
                            v
                        ];
                    }
                    for (let i = 0; i < n; i++) {
                        o[pairs[i][0]] = pairs[i][1];
                    }
                    st.push(o);
                    break;
                }
            case 28: {
                    st.pop();
                    break;
                }
            case 13: {
                    const n = r16();
                    const a = new Array(n);
                    for (let i = n - 1; i >= 0; i--) {
                        a[i] = st.pop();
                    }
                    st.push(a);
                    break;
                }
            case 22: {
                    const op2 = bc[pc++];
                    const b = st.pop();
                    const a = st.pop();
                    let r;
                    switch (op2) {
                    case 0:
                        r = a + b;
                        break;
                    case 1:
                        r = a - b;
                        break;
                    case 2:
                        r = a * b;
                        break;
                    case 3:
                        r = a / b;
                        break;
                    case 4:
                        r = a % b;
                        break;
                    case 5:
                        r = a ** b;
                        break;
                    case 6:
                        r = a | b;
                        break;
                    case 7:
                        r = a & b;
                        break;
                    case 8:
                        r = a ^ b;
                        break;
                    case 9:
                        r = a << b;
                        break;
                    case 10:
                        r = a >> b;
                        break;
                    case 11:
                        r = a >>> b;
                        break;
                    case 12:
                        r = a == b;
                        break;
                    case 13:
                        r = a != b;
                        break;
                    case 14:
                        r = a === b;
                        break;
                    case 15:
                        r = a !== b;
                        break;
                    case 16:
                        r = a < b;
                        break;
                    case 17:
                        r = a <= b;
                        break;
                    case 18:
                        r = a > b;
                        break;
                    case 19:
                        r = a >= b;
                        break;
                    case 20:
                        r = a in b;
                        break;
                    case 21:
                        r = a instanceof b;
                        break;
                    }
                    st.push(r);
                    break;
                }
            case 15: {
                    st.push(false);
                    break;
                }
            default:
                throw new Error('E_OP');
            }
        } catch (err) {
            if (ts.length > 0) {
                const hnd = ts.pop();
                st.length = hnd[1];
                st.push(err);
                pc = hnd[0];
            } else {
                throw err;
            }
        }
    }
    return void 0;
}
const _$k6d1bbc = function (a, m) {
    const r = [];
    for (let i = 0; i < a.length; i++) {
        r.push(a[i] ^ m);
    }
    return r;
}([
    25060,
    31087,
    20654
], 2336);
const _$s1b3caf = [
    'Pg==',
    'JA==',
    'QjQRE++j0KuQj3c=',
    'Ry8bA/ffw7uUjnxSRCENGeXJ3aG1kW15PEZUeoyWtMI=',
    'MFAM'
];
const _$c7effba = Object.create(null);
function _$d3a2163(i) {
    const idx = i - 543;
    if (_$c7effba[idx] !== void 0) {
        return _$c7effba[idx];
    }
    const b64 = _$s1b3caf[idx];
    let bytes;
    if (typeof Buffer !== 'undefined') {
        bytes = Buffer.from(b64, 'base64');
    } else {
        const bin = atob(b64);
        bytes = new Uint8Array(bin.length);
        for (let j = 0; j < bin.length; j++) {
            bytes[j] = bin.charCodeAt(j);
        }
    }
    const key = 40 + idx * 7 & 255;
    const out = new Uint8Array(bytes.length);
    for (let j = 0; j < bytes.length; j++) {
        out[j] = bytes[j] ^ (key ^ j * 21 + 59 & 255) & 255;
    }
    const str = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(out) : Buffer.from(out).toString('utf8');
    _$c7effba[idx] = str;
    return str;
}
const _0xc070f9 = [
    (_$k6d1bbc[0] ^ 8644) + 2 * (_$k6d1bbc[0] & 8644) - 35445,
    (_$k6d1bbc[0] ^ 11939) + 2 * (_$k6d1bbc[0] & 11939) - 38716,
    (_$k6d1bbc[0] ^ 1416) + 2 * (_$k6d1bbc[0] & 1416) - 28165,
    (_$k6d1bbc[1] ^ 7249) + 2 * (_$k6d1bbc[1] & 7249) - 35893
];
const _0xba1010 = _$d3a2163(545);
const _0xd0ba29 = _$d3a2163(546);
function computeScoreSignature(_0xcb5861, _0x977700, _0x3d5507) {
    return _$vmd33e48('S2/H0X2r3Bc7cqbbEUiAufMqKmIOpGSl5ypq8/lAiNEbRnKbjR6inY/C9itlpyAJQ3669zVw9DWh+r4DSZDcYYm7Iu8dTHypn61Ae7HoIFmXjszNBcQERYfPDlX1hUYWz44Wf6sOzP0vYpbPQdrMCeMeWpfRVNf91xpeo+k0OBf3NmKPvewYDcKI5htRiMD9c48aZyVkpOUjKhVZOYDIEVuC8j+HHGydzwIza6msfxr3zJNZErC0+YQ6/kOJ0BwhSbqiL12MvOgfWvbalXsU+KF6Tsd7+0SFxwpOl5nBgHH7JlJ/qZyNPW+i1gtBfPBp216a1xVUls8NWp7rKXC9AUtmp8/8OlSIv/AuW5HNADljq+omc6PyJ3Gq6zN61glHmdzyHkV8rNgPRmau4R1Ggcb+OH+19DF1s+o7g8wGX7fpAEJqncrqLEmQ0PM5aKDcE0yawgVDks0CSozbGWCt8Tl2l7/qCktrrfQWToGw5ih1lt8XVYLSAVeZwiZpsOxBj6r4DzlknMz6Mm+LxxhBeCjmKma/5CB1s+orb6MATJTbAiRYiLzsC0GDt8g7WJPTAztgt/c8dLXyOn7TDFCS9yNTgq3VDDxon9IWPnGi9h5FjNwHQITPE0aczgVbtugre6bI/ylKjLXvIlOLw+g1aa/IElKV1hxVl98eYbn1OI3d8TRNa6zZDTJkp80TXoi88y58ofEkZ7n0K+Sp+UOS0R5Ocp/I/ChNisL4PWmd0AtLfrryNXCk8Dd0qARfks4hbpbN+RxafrveCEZ6q+giT5PGCkeAxARVgsoeRZHlKHOz5hI6bZzc+C9ygMwXOmap5h5LgdQCVoPfH16j/zZswQgqeI+59xlNe6TmD1GM3OUgbiD9JWeh5Sd8pfY5ksARW4Oy3R05bI7ZCjNro9AQSYa++CdwtOcjcKz8VYnVGHW91wwvXIm8+BdShr7xLHCc0xhcj8AERo3HCkuT3TBtse0wVWmvygw4b7XACkl4suwjRojXFFqU1wNamP8hcLsJS3Snz+Q+XIyp8jxbl94ANWSi', 203, 43, [
        [() => _$k6d1bbc],
        [() => _0xc070f9],
        [() => _$d3a2163],
        [() => _0xba1010]
    ], [
        _0xcb5861,
        _0x977700,
        _0x3d5507
    ]);
}
function calculateDamage(_0xa6a526, _0x8cfa6d, _0xc823e3) {
    return _$vmd33e48('SRfSX2iRy+42WGeyaiMZ3JA3cbDwMXO2+j+AzBE7y51RGZ2I+ClbjsL3LWDcFhDKhsMBQISB3KhKzxVcpOkIcs77KViIue9e/4G99Cxln95WjD9QEFGT1h5gfw1z09Nov4/5IIVJe67iF0nEX8tvaqbjIWTgcj9mqu81fMBNgDKuG0l4qN1Lj9On3RRMhbu61khR8DBxs/d9esUMQJ3kLmSr2RI4ao3dAzd7odwUQ5DGAFuAwBdCnMoMQ5/wLXPeBjtpncj7MV6W3f01ZKXeH1aQwRVQlcUeX5/mJHS8AlKd2/woXJ+8+CBBjcH8MHmr8CFpoOEkY6D6KnW7EkWS4i1TibntGU1ut+caQovT/Sx2tvE4ZrDlNmy9C0yVySd3ouMZSH2p2RRCdajkFUONxAZClcAGXZnGD1WV2jJsowJJZ7PYCTFrn9cHPGSp5RVMntYRU5jRElOa3jVptPdRlcgJL2idyfA4Y4HfHz10r/Y8Y6PoIGCm5il/sPxIm98nbpjB+Clci73iIl2Y2gIpeKDzNHC95zJgqv5EvM4dYLr+KlyIvvkeToyh5SFclscKR4bBBlCEwwhciMMecq3yQoGt6A5IbavZDl19s+klXozEElDRyhFUhdtbYKzyMZDe', 174, 45, [
        [() => Math],
        [() => _$k6d1bbc]
    ], [
        _0xa6a526,
        _0x8cfa6d,
        _0xc823e3
    ]);
}
function deriveSessionToken(_0xafa1ea, _0xcd1b72) {
    return _$vmd33e48('J0fNO1aNtfscdI+06iFZkswDA0YKfT1+wANDzNIZYar0H0t85orFNmibzwQ+MRVlHFeT0A5JzS9q85fcImm1+kRvm8j2JVWDuO1zMeSmjVppp+lDNvyvXQ/Hgm0GvUGA0j/rGEZ1oZbrnW+k2hFJhvw9hPCu7S1utLPUuUIJUZrkC3uvMkX1JliLu7TJYZnSDEeDxL68Zb4AQ4fMFhloVbRfi7jmEQWVL7sPRHqx7WKfjdMQTo3NChBMOFxiqfE6gO8TDjZllcb4Lx915WE5cqznJmCYvnU/0qJTaPJBOorU/ytYgvUEDqh7r+QaVclVZDdzsO4tae4rmje8AkmR3mT6RKjWBTVmnItwJGqh2RJMhbcIPn24/kCTwgxTj+kvdJ3D+CZQhbb4Hk+FrPY/YIrXFlCN2w1UkNIfXKLsMXrU6htMYK3QBjpjn9QPQXmi6SdnttkLX4jgJmep5DiXyAI3bpjA4yNCiLnzIVqX3QI/a6nwLXet7jVzsOxUmdAbeJW76BNFfbzYCDF0q/UZVpDdA0J2vf07gMUXSZLQN2Kx3wkwZpXA9i5LisTzJ2603gFTlc4HW4/GEU2c5jNxuwwvW4224wVDeKDJHE+Bu/osZ6bgGE2Y3it1oPowb8EPVHO92RA3c5bS+yxsmtEMQnqn9jBju+UrcLH/PILMEVy0yvslQIKj5A5LerTkN1iEzhFDlrb4PXjWBVOM0AV7qvcETnimwwUiaJjTGClx9uocVpbQAV+NzwRTksA4abP/RGmNw+IlU5q96xlAisLlKGyk6yBemN0YcKbnPGSxBEqWt+sYQ3Wjxg07f7LdB0uUvPIzYbjsO36x8Vlmwg9LmucHO2iTxfc2XYut4iJkmdAER4PF/j9tuwBRkcsEW7fqMV+YrucDR2yo2hlEbLnhIlyS0xJeiM0aRpvSHGCh8TqBr9kYM2WB0P89XYLKBDlnuuY1Z4rdGkK64yJksvtEisLlK1+IteQASG+v4QZLicT0N3O17i19q/AkYbQHSZPSJE9+qNYVMGaP3fgiaLfZF0yf1QEodqf+RovHDFeZ5zpxn9LuLlCFtOAbT4G69zlnnM4FV5jPG06V0w1Ko/84bMznG0hzpdMWPWuEwgJEebDkJ2Ol3htNm+A4cavkO5fKET93jsfjLVOIvfkvTpHPHiZ3sOsrba34MGe3/16VwhtYlbvtGlJ5', 164, 43, [
        [() => _$k6d1bbc],
        [() => _$d3a2163],
        [() => _0xd0ba29]
    ], [
        _0xafa1ea,
        _0xcd1b72
    ]);
}
const _$p62f401 = function (n) {
    return (n | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(470);
const _$k6af9a9 = function (a, m) {
    const r = [];
    for (let i = 0; i < a.length; i++) {
        r.push(a[i] ^ m);
    }
    return r;
}([
    18004,
    28142,
    798
], 1873);
function createInitialState(_0x245dda, _0x6dfad = (_$k6af9a9[1] ^ 13352) + 2 * (_$k6af9a9[1] & 13352) - 40615) {
    let _0x175e6e;
    let _0xbb512;
    let _$std90b86 = 49423;
    while (_$std90b86 !== 39708) {
        switch (_$std90b86) {
        case 50906:
            _0xbb512 = 324508639;
            _$std90b86 = 65416;
            break;
        case 49423:
            _0x175e6e = [];
            _$std90b86 = 50906;
            break;
        case 65416:
            for (let _0x1a724a = 0; _0x1a724a < _0x6dfad; _0x1a724a++) {
                _0xbb512 = Math.imul(_0xbb512, 1664525) + 1013904223 >>> 0;
                const _0x4deae2 = (_0xbb512 % ((_$k6af9a9[0] ^ 9863) + 2 * (_$k6af9a9[0] & 9863) - 24508) / ((_$k6af9a9[1] ^ 7038) + 2 * (_$k6af9a9[1] & 7038) - 33365) - 1) * ((_$k6af9a9[0] ^ 5281) + 2 * (_$k6af9a9[0] & 5281) - 21912);
                _0xbb512 = Math.imul(_0xbb512, 1664525) + 1013904223 >>> 0;
                const _0x1df720 = (_0xbb512 % ((_$k6af9a9[2] ^ 15855) + 2 * (_$k6af9a9[2] & 15855) - 14958) / ((_$k6af9a9[1] ^ 3594) + 2 * (_$k6af9a9[1] & 3594) - 29921) - 1) * ((_$k6af9a9[0] ^ 8077) + 2 * (_$k6af9a9[0] & 8077) - 24714);
                const _0x91e3b = -((_$k6af9a9[0] ^ 15216) + 2 * (_$k6af9a9[0] & 15216) - 31851) - _0x1a724a % ((_$k6af9a9[1] ^ 3990) + 2 * (_$k6af9a9[1] & 3990) - 31277) * 1.8;
                const _0xce4c98 = (_$k6af9a9[0] ^ 14825) + 2 * (_$k6af9a9[0] & 14825) - 31463 + _0x1a724a % ((_$k6af9a9[2] ^ 5972) + 2 * (_$k6af9a9[2] & 5972) - 7066);
                _0x175e6e.push({
                    x: _0x4deae2,
                    y: _0x1df720,
                    z: _0x91e3b,
                    speed: _0xce4c98
                });
            }
            _$std90b86 = 6123;
            break;
        case 6123:
            return {
                playerId: _0x245dda,
                playerX: 0,
                playerY: 0,
                hp: (_$k6af9a9[0] ^ 5759) + 2 * (_$k6af9a9[0] & 5759) - 22304,
                shield: (_$k6af9a9[1] ^ 8076) + 2 * (_$k6af9a9[1] & 8076) - 35363,
                score: 0,
                wave: 1,
                ticks: 0,
                hits: 0,
                obstacles: _0x175e6e,
                sessionToken: deriveSessionToken(_0x245dda, 1),
                scoreSignature: computeScoreSignature(0, 0, 0)
            };
        }
    }
}
function stepSimulation(_0xcdb8a8, _0xe68b22, _0xaf28b6, _0x27bf7f) {
    let _0xabd662;
    let _$st98e620 = 46061;
    while (_$st98e620 !== 42873) {
        switch (_$st98e620) {
        case 46061:
            _0xcdb8a8.ticks += 1;
            _$st98e620 = 41977;
            break;
        case 1753:
            _0xcdb8a8.scoreSignature = computeScoreSignature(_0xcdb8a8.score, _0xcdb8a8.ticks, _0xcdb8a8.hits);
            _$st98e620 = 42873;
            break;
        case 29695:
            _0xabd662 = 1 + Math.floor(_0xcdb8a8.score / ((_$k6af9a9[0] ^ 14281) + 2 * (_$k6af9a9[0] & 14281) - 30426));
            _$st98e620 = 45267;
            break;
        case 45267:
            if ((_$p62f401 * (_$p62f401 + 1) & 1) === 0 && _0xabd662 !== _0xcdb8a8.wave) {
                _0xcdb8a8.wave = _0xabd662;
                _0xcdb8a8.sessionToken = deriveSessionToken(_0xcdb8a8.playerId, _0xcdb8a8.wave);
            }
            _$st98e620 = 1753;
            break;
        case 44378:
            _0xcdb8a8.playerY = Math.max(-((_$k6af9a9[1] ^ 6669) + 2 * (_$k6af9a9[1] & 6669) - 33990), Math.min((_$k6af9a9[1] ^ 14231) + 2 * (_$k6af9a9[1] & 14231) - 41552, _0xcdb8a8.playerY + _0x27bf7f * ((_$k6af9a9[2] ^ 12753) + 2 * (_$k6af9a9[2] & 12753) - 13847) * _0xe68b22));
            _$st98e620 = 60042;
            break;
        case 60042:
            for (let _0x7ab608 = 0; _0x7ab608 < _0xcdb8a8.obstacles.length; _0x7ab608++) {
                const _0xe091e8 = _0xcdb8a8.obstacles[_0x7ab608];
                _0xe091e8.z += _0xe091e8.speed * _0xe68b22;
                if ((_$p62f401 * (_$p62f401 + 1) & 1) === 0 && _0xe091e8.z > (_$k6af9a9[0] ^ 1247) + 2 * (_$k6af9a9[0] & 1247) - 17888) {
                    _0xe091e8.z = -((_$k6af9a9[0] ^ 12088) + 2 * (_$k6af9a9[0] & 12088) - 28661);
                    _0xcdb8a8.score += (_$k6af9a9[2] ^ 4762) + 2 * (_$k6af9a9[2] & 4762) - 5855;
                }
                const _0x7c10f1 = _0xe091e8.x - _0xcdb8a8.playerX;
                const _0xab6d3 = _0xe091e8.y - _0xcdb8a8.playerY;
                const _0xaf9b90 = _0xe091e8.z;
                const _0x9f8829 = Math.sqrt(_0x7c10f1 * _0x7c10f1 + _0xab6d3 * _0xab6d3 + _0xaf9b90 * _0xaf9b90);
                if ((_$p62f401 * (_$p62f401 + 1) & 1) === 0 && _0x9f8829 < 1.65) {
                    const _0xde3ee4 = calculateDamage(_0x9f8829, _0xe091e8.speed, _0xcdb8a8.shield);
                    if ((_$p62f401 * (_$p62f401 + 1) & 1) === 0 && _0xde3ee4 > 0) {
                        _0xcdb8a8.hp = Math.max(0, _0xcdb8a8.hp - _0xde3ee4);
                        _0xcdb8a8.shield = Math.max(0, _0xcdb8a8.shield - ((_$k6af9a9[0] ^ 7998) + 2 * (_$k6af9a9[0] & 7998) - 24639));
                        _0xcdb8a8.hits += 1;
                        _0xe091e8.z = -((_$k6af9a9[0] ^ 13196) + 2 * (_$k6af9a9[0] & 13196) - 29769);
                    }
                }
            }
            _$st98e620 = 29695;
            break;
        case 41977:
            _0xcdb8a8.playerX = Math.max(-((_$k6af9a9[2] ^ 1230) + 2 * (_$k6af9a9[2] & 1230) - 2323), Math.min((_$k6af9a9[2] ^ 12833) + 2 * (_$k6af9a9[2] & 12833) - 13926, _0xcdb8a8.playerX + _0xaf28b6 * ((_$k6af9a9[2] ^ 14084) + 2 * (_$k6af9a9[2] & 14084) - 15178) * _0xe68b22));
            _$st98e620 = 44378;
            break;
        }
    }
}
function createAsteroidField(_0x83ef4b) {
    const _0x32822 = new IcosahedronGeometry(0.55, 0);
    const _0x6f1e5e = new MeshStandardMaterial({
        color: 6583435,
        roughness: 0.65,
        metalness: 0.25
    });
    const _0xf356d4 = new InstancedMesh(_0x32822, _0x6f1e5e, _0x83ef4b);
    const _0x3dd6d4 = new Object3D();
    function _0x876124(_0x2d0a9f, _0xe2b62c) {
        for (let _0x971e65 = 0; _0x971e65 < _0x2d0a9f.length; _0x971e65++) {
            const _0x5e6109 = _0x2d0a9f[_0x971e65];
            _0x3dd6d4.position.set(_0x5e6109.x, _0x5e6109.y, _0x5e6109.z);
            _0x3dd6d4.rotation.set(_0xe2b62c * 0.7 + _0x971e65 * 0.1, _0xe2b62c * 0.5 + _0x971e65 * 0.2, 0);
            _0x3dd6d4.updateMatrix();
            _0xf356d4.setMatrixAt(_0x971e65, _0x3dd6d4.matrix);
        }
        _0xf356d4.instanceMatrix.needsUpdate = true;
    }
    return {
        mesh: _0xf356d4,
        updateInstances: _0x876124
    };
}
const _$sba1f90 = [
    'U2BseHhYQloYDamssbiBid7zh+Xt+/ndxYHc3yMkKnclPQsWETYManZ4TExOWO6hrLazn8SIsu7m5v/hl6/I1sIwKzUzTRAaG0MqdUljFS1WWECyrbOxz46NlZL4pejH5cXR3o9HMDAxNUoOHRxgLyk5aSFSaEDv9eGvpdfviKeF5fH+tJCGj5aEamh8ZUBSQFNSeG1zPlp8SFdW7O/+4/7ZwtDU/ens8eXDzNKbN2dqeWRFVFRNBX5keSAMQVdEQKWjuLGJxsLYgeXw9eHHyM6ZmWsqMiQCCQ1aWSwtLjkgHQIRFLiCvra2j5Hc367x0Oz+2MGUjUUvLQUDAxYXAxlmbDspDVZNV1uvoKi8gYmtmIb57eW2hYjM1dcpKQg+NR4vGgB/b2c4OwpVWVb676SwoZuInJXq7K26ooKVl4y6NA==',
    'Snl1YWFBW0MBFLC1qKGYkMfqnvz04uDE3JjFxjo9M248JBIPCC8Vc29hVVVXQfe4ta+qht2Rq/f//+b4jrbRz9spMiwqVAkDAlozbFB6DDRPQVmrtKqo1peUjIvhvPHe/NzIx5ZeKSkoLFMXBAV5NjAgcDhbSEC3pfikuJyYx9PJ8fnxpcfWyIneBixrNFdUWVJfPC0kJBZEbEpHsPXu7uPQmoCevOzv76DF79OCLn5zYHlGU1RGPyoSdW9WDwddSLa+gaKYkJTB1bPs4O+ElomOmmBxZH9YRkBPSiUyPjsgCzFUSLfs5qWpnZ2AntTx9e/5koCE2TMya2t6W0VfQkkgNTA/GB8WDxvn8/7GgZua08vx8ujgxJGFg8c8JG89KBYeIQJ4cHQtKFdbS0uyrJqvp52PyM/1/fnu+p3J48/HNz4wYVRPSFFEMysrPB4XAipMvoKCvZeWu4yG+u6ns6nG3sGZfDwpLScBWk9MPy43Nj4SFgQf+OLt4+DVm5WHjbCxovvkysrSzXp2ZXxZSUFJUBhg'
];
const _$cc18cf0 = Object.create(null);
function _$dc50dc9(i) {
    const idx = i - 963;
    if (_$cc18cf0[idx] !== void 0) {
        return _$cc18cf0[idx];
    }
    const b64 = _$sba1f90[idx];
    let bytes;
    if (typeof Buffer !== 'undefined') {
        bytes = Buffer.from(b64, 'base64');
    } else {
        const bin = atob(b64);
        bytes = new Uint8Array(bin.length);
        for (let j = 0; j < bin.length; j++) {
            bytes[j] = bin.charCodeAt(j);
        }
    }
    const key = 79 + idx * 7 & 255;
    const out = new Uint8Array(bytes.length);
    for (let j = 0; j < bytes.length; j++) {
        out[j] = bytes[j] ^ (key ^ j * 7 + 63 & 255) & 255;
    }
    const str = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(out) : Buffer.from(out).toString('utf8');
    _$cc18cf0[idx] = str;
    return str;
}
function getShieldShaderSpec() {
    return {
        vertexShader: _$dc50dc9(963),
        fragmentShader: _$dc50dc9(964)
    };
}
function createShieldMaterial() {
    let _0xb599af;
    let _$std43d01 = 61164;
    while (_$std43d01 !== 33770) {
        switch (_$std43d01) {
        case 61164:
            _0xb599af = getShieldShaderSpec();
            _$std43d01 = 47896;
            break;
        case 47896:
            return new ShaderMaterial({
                transparent: true,
                uniforms: {
                    uTime: { value: 0 },
                    uDanger: { value: 0 }
                },
                vertexShader: _0xb599af.vertexShader,
                fragmentShader: _0xb599af.fragmentShader
            });
        }
    }
}
const _$pa93568 = function (n) {
    return (n | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(281);
const _$kdd936b = function (a, m) {
    const r = [];
    for (let i = 0; i < a.length; i++) {
        r.push(a[i] ^ m);
    }
    return r;
}([
    13818,
    24736,
    5427
], 418);
const _$sdfc402 = [
    'h5rz0MA=',
    'i4Xh',
    'kYzl18kiJg==',
    'sJDl19oSJhJt',
    'rA==',
    'jq7b6eQ1DQ==',
    'sQ==',
    'vA==',
    'pw==',
    'e3EBLSPbqZrx',
    'Y0M2BAnJ/9Ck',
    'eFgtHxLE4tu5tg=='
];
const _$c788b0a = Object.create(null);
function _$d41b084(i) {
    const idx = i - 657;
    if (_$c788b0a[idx] !== void 0) {
        return _$c788b0a[idx];
    }
    const b64 = _$sdfc402[idx];
    let bytes;
    if (typeof Buffer !== 'undefined') {
        bytes = Buffer.from(b64, 'base64');
    } else {
        const bin = atob(b64);
        bytes = new Uint8Array(bin.length);
        for (let j = 0; j < bin.length; j++) {
            bytes[j] = bin.charCodeAt(j);
        }
    }
    const key = 68 + idx * 7 & 255;
    const out = new Uint8Array(bytes.length);
    for (let j = 0; j < bytes.length; j++) {
        out[j] = bytes[j] ^ (key ^ j * 19 + 168 & 255) & 255;
    }
    const str = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(out) : Buffer.from(out).toString('utf8');
    _$c788b0a[idx] = str;
    return str;
}
function _0xc3657() {
    let _0x724e3e;
    let _0xaebdfc;
    let _0x4f8a29;
    let _0xe32d2;
    let _0x20cf34;
    let _0x907439;
    let _0xa46135;
    let _0x6613b1;
    let _0x37eae0;
    let _0x713ca5;
    let _0x247c98;
    let _0xc3ff61;
    let _0x4bd01c;
    function _0xd53071(_0xa42eba) {
        const _0x72b0f8 = performance.now();
        _0xc3ff61 += _0xa42eba;
        stepSimulation(_0xaebdfc, _0xa42eba, _0x713ca5, _0x247c98);
        _0x6613b1.position.set(_0xaebdfc.playerX, _0xaebdfc.playerY, 0);
        _0xa46135.uniforms.uTime.value = _0xc3ff61;
        _0xa46135.uniforms.uDanger.value = 1 - _0xaebdfc.hp / 100;
        _0x37eae0.updateInstances(_0xaebdfc.obstacles, _0xc3ff61);
        _0x20cf34.render(_0x4f8a29, _0xe32d2);
        _0x4bd01c.push(performance.now() - _0x72b0f8);
        if (_0x4bd01c.length > 240) {
            _0x4bd01c.shift();
        }
    }
    let _0xd7473c;
    let _0x6d6a9d;
    function _0xc572c2(_0x187e26) {
        let _0x4778af;
        let _$ste7ee8d = 15943;
        while (_$ste7ee8d !== 8751) {
            switch (_$ste7ee8d) {
            case 32783:
                _0xd7473c = _0x187e26;
                _$ste7ee8d = 3459;
                break;
            case 15943:
                _0x4778af = Math.min(0.05, (_0x187e26 - _0xd7473c) / ((_$kdd936b[0] ^ 5880) + 2 * (_$kdd936b[0] & 5880) - 18280));
                _$ste7ee8d = 32783;
                break;
            case 12927:
                _0x6d6a9d = requestAnimationFrame(_0xc572c2);
                _$ste7ee8d = 8751;
                break;
            case 3459:
                _0xd53071(_0x4778af);
                _$ste7ee8d = 25692;
                break;
            case 25692:
                if ((_$pa93568 * (_$pa93568 + 1) & 1) === 0 && _0x724e3e) {
                    _0x724e3e.textContent = `HP ${ _0xaebdfc.hp } | SHD ${ _0xaebdfc.shield } | SCORE ${ _0xaebdfc.score } | W${ _0xaebdfc.wave } | ${ _0xaebdfc.sessionToken } | ${ _0xaebdfc.scoreSignature }`;
                }
                _$ste7ee8d = 12927;
                break;
            }
        }
    }
    let _0x56c9b4;
    let _$st943778 = 48991;
    while (_$st943778 !== 36026) {
        switch (_$st943778) {
        case 7760:
            _0x6613b1 = new Mesh(new OctahedronGeometry(0.8, 1), _0xa46135);
            _$st943778 = 38686;
            break;
        case 36633:
            _0xa46135 = createShieldMaterial();
            _$st943778 = 7760;
            break;
        case 47511:
            document.body.appendChild(_0x20cf34.domElement);
            _$st943778 = 64815;
            break;
        case 25746:
            _0xd7473c = performance.now();
            _$st943778 = 52401;
            break;
        case 21206:
            _0x20cf34 = new WebGLRenderer({ antialias: true });
            _$st943778 = 50829;
            break;
        case 34709:
            _0x37eae0 = createAsteroidField(_0xaebdfc.obstacles.length);
            _$st943778 = 2291;
            break;
        case 29614:
            _0xe32d2.lookAt(0, 0, -((_$kdd936b[1] ^ 1010) + 2 * (_$kdd936b[1] & 1010) - 25834));
            _$st943778 = 21206;
            break;
        case 50829:
            _0x20cf34.setSize(window.innerWidth, window.innerHeight);
            _$st943778 = 47511;
            break;
        case 773:
            _0x4f8a29.background = new Color((_$kdd936b[1] ^ 7062) + 2 * (_$kdd936b[1] & 7062) + 297854);
            _$st943778 = 3605;
            break;
        case 24312:
            _0x4f8a29.add(new AmbientLight(3359061, 0.9));
            _$st943778 = 36633;
            break;
        case 17038:
            _0x4bd01c = [];
            _$st943778 = 25746;
            break;
        case 35117:
            _0x4f8a29.add(_0x907439);
            _$st943778 = 24312;
            break;
        case 19437:
            window.addEventListener(_$d41b084(657), () => {
                let _$st59701f = 2374;
                while (_$st59701f !== 35047) {
                    switch (_$st59701f) {
                    case 37163:
                        _0x247c98 = 0;
                        _$st59701f = 35047;
                        break;
                    case 2374:
                        _0x713ca5 = 0;
                        _$st59701f = 37163;
                        break;
                    }
                }
            });
            _$st943778 = 12161;
            break;
        case 13827:
            _0x247c98 = 0;
            _$st943778 = 35858;
            break;
        case 25429:
            _0x713ca5 = 0;
            _$st943778 = 13827;
            break;
        case 54283:
            _0xaebdfc = createInitialState(_$d41b084(666), (_$kdd936b[1] ^ 4267) + 2 * (_$kdd936b[1] & 4267) - 28501);
            _$st943778 = 11091;
            break;
        case 5418:
            _0x6d6a9d = requestAnimationFrame(_0xc572c2);
            _$st943778 = 36026;
            break;
        case 2291:
            _0x4f8a29.add(_0x37eae0.mesh);
            _$st943778 = 25429;
            break;
        case 17036:
            _0xe32d2.position.set(0, 2.5, (_$kdd936b[1] ^ 15169) + 2 * (_$kdd936b[1] & 15169) - 39994);
            _$st943778 = 29614;
            break;
        case 35858:
            window.addEventListener(_$d41b084(659), _0x8f3bbe => {
                let _$stbaa0c1 = 53970;
                while (_$stbaa0c1 !== 20485) {
                    switch (_$stbaa0c1) {
                    case 33344:
                        if ((_$pa93568 * (_$pa93568 + 1) & 1) === 0 && (_0x8f3bbe.key === _$d41b084(668) || _0x8f3bbe.key === _$d41b084(661))) {
                            _0x713ca5 = 1;
                        }
                        _$stbaa0c1 = 41905;
                        break;
                    case 37594:
                        if ((_$pa93568 * (_$pa93568 + 1) & 1) === 0 && (_0x8f3bbe.key === _$d41b084(667) || _0x8f3bbe.key === _$d41b084(665))) {
                            _0x247c98 = -1;
                        }
                        _$stbaa0c1 = 20485;
                        break;
                    case 53970:
                        if ((_$pa93568 * (_$pa93568 + 1) & 1) === 0 && (_0x8f3bbe.key === _$d41b084(660) || _0x8f3bbe.key === _$d41b084(664))) {
                            _0x713ca5 = -1;
                        }
                        _$stbaa0c1 = 33344;
                        break;
                    case 41905:
                        if ((_$pa93568 * (_$pa93568 + 1) & 1) === 0 && (_0x8f3bbe.key === _$d41b084(662) || _0x8f3bbe.key === _$d41b084(663))) {
                            _0x247c98 = 1;
                        }
                        _$stbaa0c1 = 37594;
                        break;
                    }
                }
            });
            _$st943778 = 19437;
            break;
        case 11091:
            _0x4f8a29 = new Scene();
            _$st943778 = 773;
            break;
        case 38686:
            _0x4f8a29.add(_0x6613b1);
            _$st943778 = 34709;
            break;
        case 43406:
            window.__ORBITAL_BENCH__ = _0x56c9b4;
            _$st943778 = 5418;
            break;
        case 3605:
            _0xe32d2 = new PerspectiveCamera((_$kdd936b[1] ^ 8990) + 2 * (_$kdd936b[1] & 8990) - 33759, window.innerWidth / window.innerHeight, 0.1, (_$kdd936b[0] ^ 14520) + 2 * (_$kdd936b[0] & 14520) - 27720);
            _$st943778 = 17036;
            break;
        case 48991:
            _0x724e3e = document.getElementById(_$d41b084(658));
            _$st943778 = 54283;
            break;
        case 50018:
            _0x56c9b4 = {
                ready: true,
                webglError: null,
                frameTimesMs: _0x4bd01c,
                runFrames(_0x8594dd) {
                    let _0x78a7ca;
                    let _0xfda0b3;
                    let _$st159300 = 12888;
                    while (_$st159300 !== 3791) {
                        switch (_$st159300) {
                        case 36048:
                            for (let _0x3c2ae2 = 0; _0x3c2ae2 < _0x8594dd; _0x3c2ae2++) {
                                const _0xb70cf = performance.now();
                                _0xd53071(1 / ((_$kdd936b[1] ^ 1865) + 2 * (_$kdd936b[1] & 1865) - 26639));
                                _0x78a7ca.push(performance.now() - _0xb70cf);
                            }
                            _$st159300 = 56954;
                            break;
                        case 59324:
                            _0xc3ff61 = 0;
                            _$st159300 = 45276;
                            break;
                        case 58396:
                            _0xaebdfc = createInitialState(_$d41b084(666), (_$kdd936b[1] ^ 12821) + 2 * (_$kdd936b[1] & 12821) - 37055);
                            _$st159300 = 59324;
                            break;
                        case 45276:
                            _0x713ca5 = 0;
                            _$st159300 = 14323;
                            break;
                        case 56954:
                            _0xfda0b3 = _0x78a7ca.reduce((_0xc7403f, _0x7d5231) => _0xc7403f + _0x7d5231, 0) / Math.max(1, _0x78a7ca.length);
                            _$st159300 = 5988;
                            break;
                        case 14323:
                            _0x247c98 = 0;
                            _$st159300 = 39207;
                            break;
                        case 39207:
                            _0x78a7ca = [];
                            _$st159300 = 36048;
                            break;
                        case 12888:
                            cancelAnimationFrame(_0x6d6a9d);
                            _$st159300 = 58396;
                            break;
                        case 5988:
                            return {
                                avgFrameMs: _0xfda0b3,
                                score: _0xaebdfc.score,
                                signature: _0xaebdfc.scoreSignature,
                                token: _0xaebdfc.sessionToken
                            };
                        }
                    }
                }
            };
            _$st943778 = 43406;
            break;
        case 12161:
            _0xc3ff61 = 0;
            _$st943778 = 17038;
            break;
        case 20414:
            _0x907439.position.set((_$kdd936b[1] ^ 2180) + 2 * (_$kdd936b[1] & 2180) - 27008, (_$kdd936b[1] ^ 7469) + 2 * (_$kdd936b[1] & 7469) - 32293, (_$kdd936b[1] ^ 2229) + 2 * (_$kdd936b[1] & 2229) - 27055);
            _$st943778 = 35117;
            break;
        case 64815:
            _0x907439 = new DirectionalLight(9684477, 2.2);
            _$st943778 = 20414;
            break;
        case 52401:
            _0x6d6a9d = 0;
            _$st943778 = 50018;
            break;
        }
    }
}
_0xc3657();