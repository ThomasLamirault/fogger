#include "fogger.hpp"
#include "gdextension_interface.h"
#include "vault_core.hpp"

#include <cstdint>
#include <cstring>

namespace {

// Godot 4 GDExtension function pointers loaded at library init
struct GodotApi {
  GDExtensionClassLibraryPtr library = nullptr;
  GDExtensionInterfaceClassdbRegisterExtensionClass4 register_class4 = nullptr;
  GDExtensionInterfaceClassdbUnregisterExtensionClass unregister_class = nullptr;
  GDExtensionInterfaceClassdbRegisterExtensionClassMethod register_method = nullptr;
  GDExtensionInterfaceClassdbConstructObject2 construct_object2 = nullptr;
  GDExtensionInterfaceObjectSetInstance object_set_instance = nullptr;
  GDExtensionInterfaceStringNameNewWithUtf8Chars string_name_new = nullptr;
  GDExtensionInterfaceStringNewWithUtf8Chars string_new = nullptr;
  GDExtensionInterfaceGetVariantFromTypeConstructor variant_from_type = nullptr;
  GDExtensionInterfaceGetVariantToTypeConstructor variant_to_type = nullptr;
  GDExtensionInterfaceVariantGetPtrDestructor variant_destructor = nullptr;

  GDExtensionVariantFromTypeConstructorFunc from_int = nullptr;
  GDExtensionVariantFromTypeConstructorFunc from_float = nullptr;
  GDExtensionVariantFromTypeConstructorFunc from_string = nullptr;
  GDExtensionTypeFromVariantConstructorFunc to_int = nullptr;
  GDExtensionTypeFromVariantConstructorFunc to_float = nullptr;
  GDExtensionPtrDestructor destroy_string_name = nullptr;
  GDExtensionPtrDestructor destroy_string = nullptr;
};

GodotApi g_api;

struct VaultBreakerInstance {
  vault::DroneSwarm swarm;
  VaultBreakerInstance() { vault::init_swarm_hot(swarm, 0x2026cafeu); }
};

struct StringNameHolder {
  alignas(8) uint8_t opaque[8] = {0};
  explicit StringNameHolder(const char *s) {
    g_api.string_name_new(opaque, s);
  }
  ~StringNameHolder() {
    if (g_api.destroy_string_name)
      g_api.destroy_string_name(opaque);
  }
  GDExtensionStringNamePtr ptr() { return opaque; }
};

struct StringHolder {
  alignas(8) uint8_t opaque[8] = {0};
  explicit StringHolder(const char *s) {
    g_api.string_new(opaque, s);
  }
  ~StringHolder() {
    if (g_api.destroy_string)
      g_api.destroy_string(opaque);
  }
  GDExtensionStringPtr ptr() { return opaque; }
};

GDExtensionObjectPtr vb_create_instance(void *, GDExtensionBool) {
  StringNameHolder parent("RefCounted");
  StringNameHolder cls("VaultBreakerCore");
  GDExtensionObjectPtr obj = g_api.construct_object2(parent.ptr());
  auto *inst = new VaultBreakerInstance();
  g_api.object_set_instance(obj, cls.ptr(), inst);
  return obj;
}

void vb_free_instance(void *, GDExtensionClassInstancePtr p_instance) {
  delete static_cast<VaultBreakerInstance *>(p_instance);
}

int64_t variant_to_i64(GDExtensionConstVariantPtr v) {
  int64_t out = 0;
  g_api.to_int(&out, const_cast<GDExtensionVariantPtr>(v));
  return out;
}

double variant_to_f64(GDExtensionConstVariantPtr v) {
  double out = 0.0;
  g_api.to_float(&out, const_cast<GDExtensionVariantPtr>(v));
  return out;
}

void bind_step_swarm(void *, GDExtensionClassInstancePtr p_inst,
                     const GDExtensionConstVariantPtr *p_args,
                     GDExtensionInt p_arg_count, GDExtensionVariantPtr r_ret,
                     GDExtensionCallError *r_err) {
  if (p_arg_count != 3) {
    r_err->error = GDEXTENSION_CALL_ERROR_TOO_FEW_ARGUMENTS;
    return;
  }
  auto *self = static_cast<VaultBreakerInstance *>(p_inst);
  double dt = variant_to_f64(p_args[0]);
  double px = variant_to_f64(p_args[1]);
  double py = variant_to_f64(p_args[2]);
  double res = static_cast<double>(
      vault::step_swarm_hot(self->swarm, static_cast<float>(dt),
                            static_cast<float>(px), static_cast<float>(py)));
  g_api.from_float(r_ret, &res);
  r_err->error = GDEXTENSION_CALL_OK;
}

void bind_crit_damage(void *, GDExtensionClassInstancePtr,
                      const GDExtensionConstVariantPtr *p_args,
                      GDExtensionInt p_arg_count, GDExtensionVariantPtr r_ret,
                      GDExtensionCallError *r_err) {
  if (p_arg_count != 4) {
    r_err->error = GDEXTENSION_CALL_ERROR_TOO_FEW_ARGUMENTS;
    return;
  }
  double base_dmg = variant_to_f64(p_args[0]);
  double distance = variant_to_f64(p_args[1]);
  int64_t combo = variant_to_i64(p_args[2]);
  double shield = variant_to_f64(p_args[3]);
  double dmg = vault::compute_crit_damage_crit(
      base_dmg, distance, static_cast<int32_t>(combo), shield);
  g_api.from_float(r_ret, &dmg);
  r_err->error = GDEXTENSION_CALL_OK;
}

void bind_roll_drop(void *, GDExtensionClassInstancePtr,
                    const GDExtensionConstVariantPtr *p_args,
                    GDExtensionInt p_arg_count, GDExtensionVariantPtr r_ret,
                    GDExtensionCallError *r_err) {
  if (p_arg_count != 3) {
    r_err->error = GDEXTENSION_CALL_ERROR_TOO_FEW_ARGUMENTS;
    return;
  }
  int64_t wave = variant_to_i64(p_args[0]);
  int64_t kills = variant_to_i64(p_args[1]);
  int64_t entropy = variant_to_i64(p_args[2]);
  int64_t drop = vault::roll_module_drop_crit(
      static_cast<int32_t>(wave), static_cast<int32_t>(kills),
      static_cast<uint32_t>(entropy));
  g_api.from_int(r_ret, &drop);
  r_err->error = GDEXTENSION_CALL_OK;
}

void bind_seal_leaderboard(void *, GDExtensionClassInstancePtr,
                           const GDExtensionConstVariantPtr *p_args,
                           GDExtensionInt p_arg_count,
                           GDExtensionVariantPtr r_ret,
                           GDExtensionCallError *r_err) {
  if (p_arg_count != 3) {
    r_err->error = GDEXTENSION_CALL_ERROR_TOO_FEW_ARGUMENTS;
    return;
  }
  int64_t score = variant_to_i64(p_args[0]);
  int64_t wave = variant_to_i64(p_args[1]);
  int64_t kills = variant_to_i64(p_args[2]);
  char buf[64] = {0};
  vault::seal_leaderboard_entry_crit(static_cast<int32_t>(score),
                                     static_cast<int32_t>(wave),
                                     static_cast<int32_t>(kills), buf,
                                     sizeof(buf));
  StringHolder str(buf);
  g_api.from_string(r_ret, str.ptr());
  r_err->error = GDEXTENSION_CALL_OK;
}

void register_method_helper(GDExtensionStringNamePtr cls_name, const char *name,
                            GDExtensionClassMethodCall call_fn,
                            GDExtensionVariantType ret_type,
                            const GDExtensionVariantType *arg_types,
                            uint32_t arg_count) {
  StringNameHolder mname(name);
  StringNameHolder empty_sn("");
  StringHolder empty_str("");

  GDExtensionPropertyInfo ret_info = {};
  ret_info.type = ret_type;
  ret_info.name = empty_sn.ptr();
  ret_info.class_name = empty_sn.ptr();
  ret_info.hint = 0;
  ret_info.hint_string = empty_str.ptr();
  ret_info.usage = 0;

  GDExtensionPropertyInfo arg_infos[8] = {};
  GDExtensionClassMethodArgumentMetadata arg_meta[8] = {};
  for (uint32_t i = 0; i < arg_count && i < 8; ++i) {
    arg_infos[i].type = arg_types[i];
    arg_infos[i].name = empty_sn.ptr();
    arg_infos[i].class_name = empty_sn.ptr();
    arg_infos[i].hint = 0;
    arg_infos[i].hint_string = empty_str.ptr();
    arg_infos[i].usage = 0;
    arg_meta[i] = GDEXTENSION_METHOD_ARGUMENT_METADATA_NONE;
  }

  GDExtensionClassMethodInfo mi = {};
  mi.name = mname.ptr();
  mi.call_func = call_fn;
  mi.method_flags = GDEXTENSION_METHOD_FLAGS_DEFAULT;
  mi.has_return_value = 1;
  mi.return_value_info = &ret_info;
  mi.return_value_metadata = GDEXTENSION_METHOD_ARGUMENT_METADATA_NONE;
  mi.argument_count = arg_count;
  mi.arguments_info = arg_count > 0 ? arg_infos : nullptr;
  mi.arguments_metadata = arg_count > 0 ? arg_meta : nullptr;

  g_api.register_method(g_api.library, cls_name, &mi);
}

void initialize_vault_breaker_module(void *,
                                     GDExtensionInitializationLevel p_level) {
  if (p_level != GDEXTENSION_INITIALIZATION_SCENE)
    return;

  StringNameHolder cls_name("VaultBreakerCore");
  StringNameHolder parent_name("RefCounted");

  GDExtensionClassCreationInfo4 info = {};
  info.is_virtual = 0;
  info.is_abstract = 0;
  info.is_exposed = 1;
  info.is_runtime = 0;
  info.create_instance_func = vb_create_instance;
  info.free_instance_func = vb_free_instance;

  g_api.register_class4(g_api.library, cls_name.ptr(), parent_name.ptr(), &info);

  const GDExtensionVariantType step_args[3] = {
      GDEXTENSION_VARIANT_TYPE_FLOAT, GDEXTENSION_VARIANT_TYPE_FLOAT,
      GDEXTENSION_VARIANT_TYPE_FLOAT};
  register_method_helper(cls_name.ptr(), "step_swarm", bind_step_swarm,
                         GDEXTENSION_VARIANT_TYPE_FLOAT, step_args, 3);

  const GDExtensionVariantType dmg_args[4] = {
      GDEXTENSION_VARIANT_TYPE_FLOAT, GDEXTENSION_VARIANT_TYPE_FLOAT,
      GDEXTENSION_VARIANT_TYPE_INT, GDEXTENSION_VARIANT_TYPE_FLOAT};
  register_method_helper(cls_name.ptr(), "compute_crit_damage", bind_crit_damage,
                         GDEXTENSION_VARIANT_TYPE_FLOAT, dmg_args, 4);

  const GDExtensionVariantType drop_args[3] = {
      GDEXTENSION_VARIANT_TYPE_INT, GDEXTENSION_VARIANT_TYPE_INT,
      GDEXTENSION_VARIANT_TYPE_INT};
  register_method_helper(cls_name.ptr(), "roll_module_drop", bind_roll_drop,
                         GDEXTENSION_VARIANT_TYPE_INT, drop_args, 3);

  const GDExtensionVariantType seal_args[3] = {
      GDEXTENSION_VARIANT_TYPE_INT, GDEXTENSION_VARIANT_TYPE_INT,
      GDEXTENSION_VARIANT_TYPE_INT};
  register_method_helper(cls_name.ptr(), "seal_leaderboard_entry",
                         bind_seal_leaderboard, GDEXTENSION_VARIANT_TYPE_STRING,
                         seal_args, 3);
}

void deinitialize_vault_breaker_module(void *,
                                       GDExtensionInitializationLevel p_level) {
  if (p_level != GDEXTENSION_INITIALIZATION_SCENE)
    return;
  if (g_api.unregister_class) {
    StringNameHolder cls_name("VaultBreakerCore");
    g_api.unregister_class(g_api.library, cls_name.ptr());
  }
}

} // namespace

// Official Godot 4 GDExtension C entry point (preserved by keep_exports)
extern "C" FOGGER_KEEP_EXPORT FOGGER_SKIP GDExtensionBool
vault_breaker_library_init(GDExtensionInterfaceGetProcAddress p_get_proc_address,
                           GDExtensionClassLibraryPtr p_library,
                           GDExtensionInitialization *r_initialization) {
  g_api.library = p_library;
  g_api.register_class4 =
      reinterpret_cast<GDExtensionInterfaceClassdbRegisterExtensionClass4>(
          p_get_proc_address("classdb_register_extension_class4"));
  g_api.unregister_class =
      reinterpret_cast<GDExtensionInterfaceClassdbUnregisterExtensionClass>(
          p_get_proc_address("classdb_unregister_extension_class"));
  g_api.register_method =
      reinterpret_cast<GDExtensionInterfaceClassdbRegisterExtensionClassMethod>(
          p_get_proc_address("classdb_register_extension_class_method"));
  g_api.construct_object2 =
      reinterpret_cast<GDExtensionInterfaceClassdbConstructObject2>(
          p_get_proc_address("classdb_construct_object2"));
  g_api.object_set_instance =
      reinterpret_cast<GDExtensionInterfaceObjectSetInstance>(
          p_get_proc_address("object_set_instance"));
  g_api.string_name_new =
      reinterpret_cast<GDExtensionInterfaceStringNameNewWithUtf8Chars>(
          p_get_proc_address("string_name_new_with_utf8_chars"));
  g_api.string_new =
      reinterpret_cast<GDExtensionInterfaceStringNewWithUtf8Chars>(
          p_get_proc_address("string_new_with_utf8_chars"));
  g_api.variant_from_type =
      reinterpret_cast<GDExtensionInterfaceGetVariantFromTypeConstructor>(
          p_get_proc_address("get_variant_from_type_constructor"));
  g_api.variant_to_type =
      reinterpret_cast<GDExtensionInterfaceGetVariantToTypeConstructor>(
          p_get_proc_address("get_variant_to_type_constructor"));
  g_api.variant_destructor =
      reinterpret_cast<GDExtensionInterfaceVariantGetPtrDestructor>(
          p_get_proc_address("variant_get_ptr_destructor"));

  g_api.from_int = g_api.variant_from_type(GDEXTENSION_VARIANT_TYPE_INT);
  g_api.from_float = g_api.variant_from_type(GDEXTENSION_VARIANT_TYPE_FLOAT);
  g_api.from_string = g_api.variant_from_type(GDEXTENSION_VARIANT_TYPE_STRING);
  g_api.to_int = g_api.variant_to_type(GDEXTENSION_VARIANT_TYPE_INT);
  g_api.to_float = g_api.variant_to_type(GDEXTENSION_VARIANT_TYPE_FLOAT);
  g_api.destroy_string_name =
      g_api.variant_destructor(GDEXTENSION_VARIANT_TYPE_STRING_NAME);
  g_api.destroy_string =
      g_api.variant_destructor(GDEXTENSION_VARIANT_TYPE_STRING);

  r_initialization->initialize = initialize_vault_breaker_module;
  r_initialization->deinitialize = deinitialize_vault_breaker_module;
  r_initialization->minimum_initialization_level =
      GDEXTENSION_INITIALIZATION_SCENE;
  return 1;
}

// Thin opaque C ABI shims for the native baseline-vs-obfuscated equivalence & FPS harness
extern "C" {

FOGGER_KEEP_EXPORT FOGGER_SKIP float vb_api_step_swarm(uint32_t seed, int ticks,
                                                       float dt) {
  vault::DroneSwarm swarm;
  vault::init_swarm_hot(swarm, seed);
  float acc = 0.0f;
  for (int i = 0; i < ticks; ++i) {
    acc = vault::step_swarm_hot(swarm, dt, static_cast<float>(i % 40) - 20.0f,
                                static_cast<float>((i * 3) % 30) - 15.0f);
  }
  return acc;
}

FOGGER_KEEP_EXPORT FOGGER_SKIP int32_t vb_api_wave_shield(int32_t wave,
                                                          int32_t base_shield,
                                                          int32_t damage) {
  return vault::compute_wave_shield_std(wave, base_shield, damage);
}

FOGGER_KEEP_EXPORT FOGGER_SKIP int32_t vb_api_wave_bonus(int32_t wave,
                                                         int32_t kills,
                                                         int32_t combo) {
  return vault::compute_wave_bonus_std(wave, kills, combo);
}

FOGGER_KEEP_EXPORT FOGGER_SKIP double
vb_api_crit_damage(double base_dmg, double distance, int32_t combo,
                   double shield) {
  return vault::compute_crit_damage_crit(base_dmg, distance, combo, shield);
}

FOGGER_KEEP_EXPORT FOGGER_SKIP int32_t vb_api_roll_drop(int32_t wave,
                                                        int32_t kills,
                                                        uint32_t entropy) {
  return vault::roll_module_drop_crit(wave, kills, entropy);
}

FOGGER_KEEP_EXPORT FOGGER_SKIP int32_t vb_api_seal(int32_t score, int32_t wave,
                                                   int32_t kills, char *out_buf,
                                                   size_t out_cap) {
  return vault::seal_leaderboard_entry_crit(score, wave, kills, out_buf, out_cap);
}

} // extern "C"
