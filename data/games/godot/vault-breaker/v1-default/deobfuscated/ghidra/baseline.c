/* Ghidra Headless Decompilation: libvault_breaker.dylib | Language: AARCH64:LE:64:AppleSilicon | Format: Mac OS X Mach-O */

// Function: init_swarm_hot @ 00001180 (8 ms)

/* vault::init_swarm_hot(vault::DroneSwarm&, unsigned int) */

void vault::init_swarm_hot(DroneSwarm *param_1,uint param_2)

{
  uint uVar1;
  long lVar2;
  uint uVar3;
  float fVar4;
  float fVar5;
  
  uVar3 = param_2 ^ 0x79b9;
  lVar2 = 500;
  do {
    uVar1 = uVar3 * 0x660d + 0xf35f;
    uVar3 = uVar1 * 0x660d + 0xf35f;
    fVar4 = (float)(uVar1 & 0xffff) / 65535.0 + -0.5;
    *(float *)param_1 = fVar4 * 900.0;
    fVar5 = (float)(uVar3 & 0xffff) / 65535.0 + -0.5;
    *(float *)(param_1 + 2000) = fVar5 * 560.0;
    *(float *)(param_1 + 4000) = fVar4 * 120.0;
    *(float *)(param_1 + 6000) = fVar5 * 120.0;
    *(undefined4 *)(param_1 + 8000) = 0x42c80000;
    param_1 = param_1 + 4;
    lVar2 = lVar2 + -1;
  } while (lVar2 != 0);
  return;
}



// Function: step_swarm_hot @ 00001228 (5 ms)

/* vault::step_swarm_hot(vault::DroneSwarm&, float, float, float) */

float vault::step_swarm_hot(DroneSwarm *param_1,float param_2,float param_3,float param_4)

{
  long lVar1;
  float fVar2;
  float fVar3;
  float fVar4;
  float fVar5;
  float fVar6;
  float fVar7;
  
  fVar2 = 0.0;
  lVar1 = 500;
  do {
    fVar3 = param_3 - *(float *)param_1;
    fVar6 = param_4 - *(float *)(param_1 + 2000);
    fVar7 = 1.0 / SQRT(fVar6 * fVar6 + fVar3 * fVar3 + 1.0);
    fVar5 = param_2 * fVar3 * fVar7 * 42.0 + *(float *)(param_1 + 4000) * 0.985;
    *(float *)(param_1 + 4000) = fVar5;
    fVar4 = param_2 * fVar6 * fVar7 * 42.0 + *(float *)(param_1 + 6000) * 0.985;
    *(float *)(param_1 + 6000) = fVar4;
    fVar6 = *(float *)param_1 + param_2 * fVar5;
    *(float *)param_1 = fVar6;
    fVar3 = *(float *)(param_1 + 2000) + param_2 * fVar4;
    *(float *)(param_1 + 2000) = fVar3;
    fVar7 = 500.0;
    if ((500.0 < fVar6) || (fVar7 = -500.0, fVar6 < -500.0)) {
      *(float *)param_1 = fVar7;
      *(float *)(param_1 + 4000) = -fVar5;
      fVar6 = fVar7;
    }
    fVar7 = 320.0;
    if ((320.0 < fVar3) || (fVar7 = -320.0, fVar3 < -320.0)) {
      *(float *)(param_1 + 2000) = fVar7;
      *(float *)(param_1 + 6000) = -fVar4;
      fVar3 = fVar7;
    }
    fVar2 = fVar2 + fVar3 * 0.01 + fVar6 * 0.01;
    param_1 = param_1 + 4;
    lVar1 = lVar1 + -1;
  } while (lVar1 != 0);
  return fVar2;
}



// Function: compute_wave_shield_std @ 00001340 (1 ms)

/* vault::compute_wave_shield_std(int, int, int) */

uint vault::compute_wave_shield_std(int param_1,int param_2,int param_3)

{
  uint uVar1;
  
  if (param_1 < 2) {
    param_1 = 1;
  }
  uVar1 = (param_3 * 0xd) / 0x14 - ((-param_1 ^ param_2) & 7U);
  uVar1 = param_2 - (uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU));
  return uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU);
}



// Function: compute_wave_bonus_std @ 000013c0 (1 ms)

/* vault::compute_wave_bonus_std(int, int, int) */

int vault::compute_wave_bonus_std(int param_1,int param_2,int param_3)

{
  int iVar1;
  int iVar2;
  
  if (param_3 < 2) {
    param_3 = 1;
  }
  if (0xb < param_3) {
    param_3 = 0xc;
  }
  iVar2 = param_1 * 0x78 + param_2 * 0x2d + param_3 * 0x23;
  iVar1 = iVar2 + 0xfa;
  if (param_2 < 10 || param_1 < 3) {
    iVar1 = iVar2;
  }
  return iVar1;
}



// Function: compute_crit_damage_crit @ 00001400 (2 ms)

/* vault::compute_crit_damage_crit(double, double, int, double) */

undefined1  [16]
vault::compute_crit_damage_crit(double param_1,double param_2,int param_3,double param_4)

{
  uint uVar1;
  double dVar2;
  undefined1 auVar3 [16];
  double dVar4;
  
  dVar4 = (param_2 + -18.5) * 0.024;
  dVar2 = 0.35;
  if (dVar4 < 0.65) {
    dVar2 = 1.0 - dVar4;
  }
  if (18.5 < param_2) {
    param_1 = param_1 * dVar2;
  }
  uVar1 = param_3 & (param_3 >> 0x1f ^ 0xffffffffU);
  if (0xe < (int)uVar1) {
    uVar1 = 0xf;
  }
  dVar4 = ((double)uVar1 * 0.125 + 1.0) * param_1;
  dVar2 = dVar4 * 1.85;
  if (param_3 < 5) {
    dVar2 = dVar4;
  }
  dVar2 = (double)(long)(dVar2 - (double)(long)(param_4 * 0.37));
  if (dVar2 <= 1.0) {
    dVar2 = 1.0;
  }
  auVar3._8_8_ = 0;
  auVar3._0_8_ = dVar2;
  return auVar3;
}



// Function: roll_module_drop_crit @ 000014d4 (2 ms)

/* vault::roll_module_drop_crit(int, int, unsigned int) */

undefined1 vault::roll_module_drop_crit(int param_1,int param_2,uint param_3)

{
  uint uVar1;
  
  uVar1 = param_1 ^ param_2 << 3;
  uVar1 = ((((((param_1 * 0x1eef + param_2 * 0x19919 ^ param_3) * 0x19660d + 0x3c6ef35f ^
              uVar1 & 0xff) * 0x1000193 ^ uVar1 >> 8 & 0xff) * 0x1000193 ^ uVar1 >> 0x10 & 0xff) *
            0x1000193 ^ uVar1 >> 0x18) * 0x1000193 >> 0x10) % 100;
  if ((3 < param_1) && (0x57 < uVar1)) {
    return 4;
  }
  if (0x45 < uVar1) {
    return 3;
  }
  if (0x2d < uVar1) {
    return 2;
  }
  return 0x17 < uVar1;
}



// Function: seal_leaderboard_entry_crit @ 00001598 (5 ms)

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */
/* vault::seal_leaderboard_entry_crit(int, int, int, char*, unsigned long) */

undefined8
vault::seal_leaderboard_entry_crit(int param_1,int param_2,int param_3,char *param_4,ulong param_5)

{
  uint uVar1;
  undefined8 uVar2;
  
  uVar2 = _DAT_00002410;
  if (param_5 < 0x1a || param_4 == (char *)0x0) {
    return 0xffffffff;
  }
  uVar1 = param_2 * 0x7a69 + param_3 * 0x1ca3;
  uVar1 = ((((((((param_1 & 0xffU ^ 0xdb10449e) * 0x1000193 ^ (uint)param_1 >> 8 & 0xff) * 0x1000193
               ^ (uint)param_1 >> 0x10 & 0xff) * 0x1000193 ^ (uint)param_1 >> 0x18) * 0x1000193 ^
             uVar1 & 0xff) * 0x1000193 ^ uVar1 >> 8 & 0xff) * 0x1000193 ^ uVar1 >> 0x10 & 0xff) *
           0x1000193 ^ uVar1 >> 0x18) * 0x1000193 ^ 0x5a3c9e17;
  *(undefined8 *)(param_4 + 8) = _UNK_00002418;
  *(undefined8 *)param_4 = uVar2;
  param_4[0x10] = '-';
  param_4[0x11] = "K9X2M7Q4R8T3W6Z5"[uVar1 >> 0x1c];
  param_4[0x12] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0x18) & 0xf];
  param_4[0x13] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0x14) & 0xf];
  param_4[0x14] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0x10) & 0xf];
  param_4[0x15] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0xc) & 0xf];
  param_4[0x16] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 8) & 0xf];
  param_4[0x17] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 4) & 0xf];
  param_4[0x18] = "K9X2M7Q4R8T3W6Z5"[(ulong)uVar1 & 0xf];
  param_4[0x19] = '\0';
  return 0x19;
}



// Function: _vault_breaker_library_init @ 000016b8 (8 ms)

undefined8 _vault_breaker_library_init(code *param_1,undefined8 param_2,undefined4 *param_3)

{
  (anonymous_namespace)::g_api = param_2;
  DAT_00008008 = (*param_1)("classdb_register_extension_class4");
  DAT_00008010 = (*param_1)("classdb_unregister_extension_class");
  DAT_00008018 = (*param_1)("classdb_register_extension_class_method");
  DAT_00008020 = (*param_1)("classdb_construct_object2");
  DAT_00008028 = (*param_1)("object_set_instance");
  DAT_00008030 = (*param_1)("string_name_new_with_utf8_chars");
  DAT_00008038 = (*param_1)("string_new_with_utf8_chars");
  DAT_00008040 = (code *)(*param_1)("get_variant_from_type_constructor");
  DAT_00008048 = (code *)(*param_1)("get_variant_to_type_constructor");
  DAT_00008050 = (code *)(*param_1)("variant_get_ptr_destructor");
  DAT_00008058 = (*DAT_00008040)(2);
  DAT_00008060 = (*DAT_00008040)(3);
  DAT_00008068 = (*DAT_00008040)(4);
  DAT_00008070 = (*DAT_00008048)(2);
  DAT_00008078 = (*DAT_00008048)(3);
  DAT_00008080 = (*DAT_00008050)(0x15);
  DAT_00008088 = (*DAT_00008050)(4);
  *(code **)(param_3 + 4) = (anonymous_namespace)::initialize_vault_breaker_module;
  *(code **)(param_3 + 6) = (anonymous_namespace)::deinitialize_vault_breaker_module;
  *param_3 = 2;
  return 1;
}



// Function: initialize_vault_breaker_module @ 0000181c (10 ms)

/* (anonymous namespace)::initialize_vault_breaker_module(void*, GDExtensionInitializationLevel) */

void (anonymous_namespace)::initialize_vault_breaker_module(undefined8 param_1,int param_2)

{
  undefined8 local_e0;
  undefined8 uStack_d8;
  undefined8 uStack_d0;
  undefined8 uStack_c8;
  undefined8 local_c0;
  undefined8 uStack_b8;
  undefined8 uStack_b0;
  undefined8 uStack_a8;
  undefined8 local_a0;
  undefined8 uStack_98;
  undefined8 uStack_90;
  undefined8 uStack_88;
  undefined8 local_80;
  code *pcStack_78;
  code *pcStack_70;
  undefined8 uStack_68;
  undefined8 local_60;
  undefined8 uStack_58;
  undefined8 uStack_50;
  undefined8 uStack_48;
  undefined8 local_38;
  undefined8 local_30;
  long local_28;
  
  local_28 = *(long *)PTR____stack_chk_guard_00004028;
  if (param_2 == 2) {
    local_30 = 0;
    (*DAT_00008030)(&local_30,"VaultBreakerCore");
    local_38 = 0;
    (*DAT_00008030)(&local_38,"RefCounted");
    local_80 = 0;
    uStack_68 = 0;
    uStack_58 = 0;
    local_60 = 0;
    uStack_48 = 0;
    uStack_50 = 0;
    uStack_98 = 0;
    local_a0 = 0;
    uStack_88 = 0;
    uStack_90 = 0;
    uStack_b8 = 0;
    local_c0 = 0;
    uStack_a8 = 0;
    uStack_b0 = 0;
    uStack_d8 = 0;
    uStack_c8 = 0;
    uStack_d0 = 0;
    local_e0 = 0x10000;
    pcStack_78 = vb_create_instance;
    pcStack_70 = vb_free_instance;
    (*DAT_00008008)(g_api,&local_30,&local_38,&local_e0);
    register_method_helper(&local_30,"step_swarm",bind_step_swarm,3,&DAT_00002420,3);
    register_method_helper(&local_30,"compute_crit_damage",bind_crit_damage,3,&DAT_00002440,4);
    register_method_helper(&local_30,"roll_module_drop",bind_roll_drop,2,&DAT_0000242c,3);
    register_method_helper
              (&local_30,"seal_leaderboard_entry",bind_seal_leaderboard,4,&DAT_0000242c,3);
    if (DAT_00008080 != (code *)0x0) {
      (*DAT_00008080)(&local_38);
      if (DAT_00008080 != (code *)0x0) {
        (*DAT_00008080)(&local_30);
      }
    }
  }
  if (*(long *)PTR____stack_chk_guard_00004028 == local_28) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: deinitialize_vault_breaker_module @ 00001a14 (2 ms)

/* (anonymous namespace)::deinitialize_vault_breaker_module(void*, GDExtensionInitializationLevel)
    */

void (anonymous_namespace)::deinitialize_vault_breaker_module(undefined8 param_1,int param_2)

{
  undefined8 local_30;
  long local_28;
  
  local_28 = *(long *)PTR____stack_chk_guard_00004028;
  if ((param_2 == 2) && (DAT_00008010 != (code *)0x0)) {
    local_30 = 0;
    (*DAT_00008030)(&local_30,"VaultBreakerCore");
    (*DAT_00008010)(g_api,&local_30);
    if (DAT_00008080 != (code *)0x0) {
      (*DAT_00008080)(&local_30);
    }
  }
  if (*(long *)PTR____stack_chk_guard_00004028 == local_28) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: _vb_api_step_swarm @ 00001ae0 (2 ms)

undefined1  [16] _vb_api_step_swarm(float param_1,uint param_2,int param_3)

{
  ulong uVar1;
  ulong uVar2;
  int iVar3;
  int iVar4;
  undefined1 auVar5 [16];
  DroneSwarm aDStack_2780 [10000];
  
  vault::init_swarm_hot(aDStack_2780,param_2);
  if (param_3 < 1) {
    auVar5 = ZEXT816(0);
  }
  else {
    uVar1 = 0;
    uVar2 = 0;
    iVar3 = -0xf;
    iVar4 = -0x14;
    do {
      auVar5 = vault::step_swarm_hot
                         (aDStack_2780,param_1,(float)(iVar4 + (int)(uVar2 / 0x28) * -0x28),
                          (float)(iVar3 + (int)(uVar1 / 0x1e) * -0x1e));
      uVar2 = (ulong)((int)uVar2 + 1);
      iVar3 = iVar3 + 3;
      uVar1 = (ulong)((int)uVar1 + 3);
      iVar4 = iVar4 + 1;
      param_3 = param_3 + -1;
    } while (param_3 != 0);
  }
  return auVar5;
}



// Function: _vb_api_wave_shield @ 00001bc0 (0 ms)

uint vault::_vb_api_wave_shield(int param_1,int param_2,int param_3)

{
  uint uVar1;
  
  if (param_1 < 2) {
    param_1 = 1;
  }
  uVar1 = (param_3 * 0xd) / 0x14 - ((-param_1 ^ param_2) & 7U);
  uVar1 = param_2 - (uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU));
  return uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU);
}



// Function: _vb_api_wave_bonus @ 00001bc4 (1 ms)

int vault::_vb_api_wave_bonus(int param_1,int param_2,int param_3)

{
  int iVar1;
  int iVar2;
  
  if (param_3 < 2) {
    param_3 = 1;
  }
  if (0xb < param_3) {
    param_3 = 0xc;
  }
  iVar2 = param_1 * 0x78 + param_2 * 0x2d + param_3 * 0x23;
  iVar1 = iVar2 + 0xfa;
  if (param_2 < 10 || param_1 < 3) {
    iVar1 = iVar2;
  }
  return iVar1;
}



// Function: _vb_api_crit_damage @ 00001bc8 (2 ms)

undefined1  [16]
vault::_vb_api_crit_damage(double param_1,double param_2,int param_3,double param_4)

{
  uint uVar1;
  double dVar2;
  undefined1 auVar3 [16];
  double dVar4;
  
  dVar4 = (param_2 + -18.5) * 0.024;
  dVar2 = 0.35;
  if (dVar4 < 0.65) {
    dVar2 = 1.0 - dVar4;
  }
  if (18.5 < param_2) {
    param_1 = param_1 * dVar2;
  }
  uVar1 = param_3 & (param_3 >> 0x1f ^ 0xffffffffU);
  if (0xe < (int)uVar1) {
    uVar1 = 0xf;
  }
  dVar4 = ((double)uVar1 * 0.125 + 1.0) * param_1;
  dVar2 = dVar4 * 1.85;
  if (param_3 < 5) {
    dVar2 = dVar4;
  }
  dVar2 = (double)(long)(dVar2 - (double)(long)(param_4 * 0.37));
  if (dVar2 <= 1.0) {
    dVar2 = 1.0;
  }
  auVar3._8_8_ = 0;
  auVar3._0_8_ = dVar2;
  return auVar3;
}



// Function: _vb_api_roll_drop @ 00001bcc (1 ms)

undefined1 vault::_vb_api_roll_drop(int param_1,int param_2,uint param_3)

{
  uint uVar1;
  
  uVar1 = param_1 ^ param_2 << 3;
  uVar1 = ((((((param_1 * 0x1eef + param_2 * 0x19919 ^ param_3) * 0x19660d + 0x3c6ef35f ^
              uVar1 & 0xff) * 0x1000193 ^ uVar1 >> 8 & 0xff) * 0x1000193 ^ uVar1 >> 0x10 & 0xff) *
            0x1000193 ^ uVar1 >> 0x18) * 0x1000193 >> 0x10) % 100;
  if ((3 < param_1) && (0x57 < uVar1)) {
    return 4;
  }
  if (0x45 < uVar1) {
    return 3;
  }
  if (0x2d < uVar1) {
    return 2;
  }
  return 0x17 < uVar1;
}



// Function: _vb_api_seal @ 00001bd0 (3 ms)

/* WARNING: Globals starting with '_' overlap smaller symbols at the same address */

undefined8 vault::_vb_api_seal(int param_1,int param_2,int param_3,char *param_4,ulong param_5)

{
  uint uVar1;
  undefined8 uVar2;
  
  uVar2 = _DAT_00002410;
  if (param_5 < 0x1a || param_4 == (char *)0x0) {
    return 0xffffffff;
  }
  uVar1 = param_2 * 0x7a69 + param_3 * 0x1ca3;
  uVar1 = ((((((((param_1 & 0xffU ^ 0xdb10449e) * 0x1000193 ^ (uint)param_1 >> 8 & 0xff) * 0x1000193
               ^ (uint)param_1 >> 0x10 & 0xff) * 0x1000193 ^ (uint)param_1 >> 0x18) * 0x1000193 ^
             uVar1 & 0xff) * 0x1000193 ^ uVar1 >> 8 & 0xff) * 0x1000193 ^ uVar1 >> 0x10 & 0xff) *
           0x1000193 ^ uVar1 >> 0x18) * 0x1000193 ^ 0x5a3c9e17;
  *(undefined8 *)(param_4 + 8) = _UNK_00002418;
  *(undefined8 *)param_4 = uVar2;
  param_4[0x10] = '-';
  param_4[0x11] = "K9X2M7Q4R8T3W6Z5"[uVar1 >> 0x1c];
  param_4[0x12] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0x18) & 0xf];
  param_4[0x13] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0x14) & 0xf];
  param_4[0x14] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0x10) & 0xf];
  param_4[0x15] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 0xc) & 0xf];
  param_4[0x16] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 8) & 0xf];
  param_4[0x17] = "K9X2M7Q4R8T3W6Z5"[(ulong)(uVar1 >> 4) & 0xf];
  param_4[0x18] = "K9X2M7Q4R8T3W6Z5"[(ulong)uVar1 & 0xf];
  param_4[0x19] = '\0';
  return 0x19;
}



// Function: vb_create_instance @ 00001bd4 (3 ms)

/* (anonymous namespace)::vb_create_instance(void*, unsigned char) */

undefined8 (anonymous_namespace)::vb_create_instance(void *param_1,uchar param_2)

{
  undefined8 uVar1;
  DroneSwarm *pDVar2;
  undefined8 local_38;
  undefined8 local_30;
  long local_28;
  
  local_28 = *(long *)PTR____stack_chk_guard_00004028;
  local_30 = 0;
  (*DAT_00008030)(&local_30,"RefCounted");
  local_38 = 0;
  (*DAT_00008030)(&local_38,"VaultBreakerCore");
  uVar1 = (*DAT_00008020)(&local_30);
  pDVar2 = operator_new(10000);
  vault::init_swarm_hot(pDVar2,0x2026cafe);
  (*DAT_00008028)(uVar1,&local_38,pDVar2);
  if (DAT_00008080 != (code *)0x0) {
    (*DAT_00008080)(&local_38);
    if (DAT_00008080 != (code *)0x0) {
      (*DAT_00008080)(&local_30);
    }
  }
  if (*(long *)PTR____stack_chk_guard_00004028 == local_28) {
    return uVar1;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: vb_free_instance @ 00001d24 (0 ms)

/* (anonymous namespace)::vb_free_instance(void*, void*) */

void (anonymous_namespace)::vb_free_instance(void *param_1,void *param_2)

{
  if (param_2 != (void *)0x0) {
    operator_delete(param_2,10000);
    return;
  }
  return;
}



// Function: register_method_helper @ 00001d38 (12 ms)

/* (anonymous namespace)::register_method_helper(void*, char const*, void (*)(void*, void*, void
   const* const*, long long, void*, GDExtensionCallError*), GDExtensionVariantType,
   GDExtensionVariantType const*, unsigned int) */

void (anonymous_namespace)::register_method_helper
               (undefined8 param_1,undefined8 param_2,undefined8 param_3,uint param_4,
               undefined4 *param_5,uint param_6)

{
  undefined8 *local_298;
  undefined8 local_290;
  undefined8 uStack_288;
  undefined8 uStack_280;
  undefined8 local_278;
  ulong *local_270;
  long lStack_268;
  undefined8 *local_260;
  undefined8 *puStack_258;
  undefined8 local_250;
  undefined8 uStack_248;
  ulong local_240;
  undefined8 *puStack_238;
  undefined8 *puStack_230;
  undefined8 uStack_228;
  undefined8 *local_220;
  undefined8 uStack_218;
  undefined8 local_210;
  undefined8 uStack_208;
  undefined8 uStack_200;
  undefined8 uStack_1f8;
  undefined8 local_1f0;
  undefined8 *puStack_1e8;
  undefined8 *puStack_1e0;
  ulong local_1d8;
  undefined8 *local_1d0;
  ulong uStack_1c8;
  undefined8 local_1c0;
  undefined8 *local_1b8;
  undefined8 *local_1b0;
  ulong uStack_1a8;
  undefined8 *local_1a0;
  ulong local_198;
  undefined8 local_190;
  undefined8 *puStack_188;
  undefined8 *puStack_180;
  ulong local_178;
  undefined8 *local_170;
  ulong uStack_168;
  undefined8 local_160;
  undefined8 *local_158;
  undefined8 *local_150;
  ulong uStack_148;
  undefined8 *local_140;
  ulong local_138;
  undefined8 local_130;
  undefined8 uStack_128;
  undefined8 uStack_120;
  undefined8 uStack_118;
  undefined8 local_110;
  undefined8 uStack_108;
  undefined8 uStack_100;
  undefined8 uStack_f8;
  undefined8 local_f0;
  undefined8 uStack_e8;
  undefined8 uStack_e0;
  undefined8 uStack_d8;
  undefined8 local_d0;
  undefined8 uStack_c8;
  undefined8 uStack_c0;
  undefined8 uStack_b8;
  undefined8 local_b0;
  undefined8 uStack_a8;
  undefined8 uStack_a0;
  undefined8 uStack_98;
  undefined8 local_90;
  undefined8 uStack_88;
  undefined8 uStack_80;
  undefined8 uStack_78;
  undefined8 local_70;
  undefined8 local_68;
  undefined8 local_60;
  long local_58;
  
  local_58 = *(long *)PTR____stack_chk_guard_00004028;
  local_60 = 0;
  (*DAT_00008030)(&local_60);
  local_68 = 0;
  (*DAT_00008030)(&local_68,"");
  local_70 = 0;
  (*DAT_00008038)(&local_70,"");
  uStack_228 = 0;
  uStack_218 = 0;
  local_240 = (ulong)param_4;
  uStack_88 = 0;
  local_90 = 0;
  uStack_78 = 0;
  uStack_80 = 0;
  uStack_a8 = 0;
  local_b0 = 0;
  uStack_98 = 0;
  uStack_a0 = 0;
  uStack_c8 = 0;
  local_d0 = 0;
  uStack_b8 = 0;
  uStack_c0 = 0;
  uStack_e8 = 0;
  local_f0 = 0;
  uStack_d8 = 0;
  uStack_e0 = 0;
  uStack_108 = 0;
  local_110 = 0;
  uStack_f8 = 0;
  uStack_100 = 0;
  uStack_128 = 0;
  local_130 = 0;
  uStack_118 = 0;
  uStack_120 = 0;
  uStack_148 = 0;
  local_150 = (undefined8 *)0x0;
  local_138 = 0;
  local_140 = (undefined8 *)0x0;
  uStack_168 = 0;
  local_170 = (undefined8 *)0x0;
  local_158 = (undefined8 *)0x0;
  local_160 = 0;
  puStack_188 = (undefined8 *)0x0;
  local_190 = 0;
  local_178 = 0;
  puStack_180 = (undefined8 *)0x0;
  uStack_1a8 = 0;
  local_1b0 = (undefined8 *)0x0;
  local_198 = 0;
  local_1a0 = (undefined8 *)0x0;
  uStack_1c8 = 0;
  local_1d0 = (undefined8 *)0x0;
  local_1b8 = (undefined8 *)0x0;
  local_1c0 = 0;
  puStack_1e8 = (undefined8 *)0x0;
  local_1f0 = 0;
  local_1d8 = 0;
  puStack_1e0 = (undefined8 *)0x0;
  uStack_208 = 0;
  local_210 = 0;
  uStack_1f8 = 0;
  uStack_200 = 0;
  puStack_238 = &local_68;
  puStack_230 = &local_68;
  local_220 = &local_70;
  _bzero(&local_210,(ulong)(param_6 << 2));
  local_1f0 = CONCAT44(local_1f0._4_4_,*param_5);
  local_1d8 = local_1d8 & 0xffffffff00000000;
  uStack_1c8 = uStack_1c8 & 0xffffffff00000000;
  local_1c0 = CONCAT44(local_1c0._4_4_,param_5[1]);
  uStack_1a8 = uStack_1a8 & 0xffffffff00000000;
  local_198 = local_198 & 0xffffffff00000000;
  local_190 = CONCAT44(local_190._4_4_,param_5[2]);
  local_178 = local_178 & 0xffffffff00000000;
  uStack_168 = uStack_168 & 0xffffffff00000000;
  if (param_6 != 3) {
    local_160 = CONCAT44(local_160._4_4_,param_5[3]);
    uStack_148 = uStack_148 & 0xffffffff00000000;
    local_140 = &local_70;
    local_138 = local_138 & 0xffffffff00000000;
    local_158 = &local_68;
    local_150 = &local_68;
  }
  local_290 = 0;
  uStack_280 = 0;
  uStack_248 = 0;
  local_250 = 0;
  local_298 = &local_60;
  local_278 = 0x100000001;
  local_270 = &local_240;
  lStack_268 = (ulong)param_6 << 0x20;
  local_260 = &local_1f0;
  uStack_288 = param_3;
  puStack_258 = &local_210;
  puStack_1e8 = &local_68;
  puStack_1e0 = &local_68;
  local_1d0 = &local_70;
  local_1b8 = &local_68;
  local_1b0 = &local_68;
  local_1a0 = &local_70;
  puStack_188 = &local_68;
  puStack_180 = &local_68;
  local_170 = &local_70;
  (*DAT_00008018)(g_api,param_1,&local_298);
  if (DAT_00008088 != (code *)0x0) {
    (*DAT_00008088)(&local_70);
  }
  if (DAT_00008080 != (code *)0x0) {
    (*DAT_00008080)(&local_68);
    if (DAT_00008080 != (code *)0x0) {
      (*DAT_00008080)(&local_60);
    }
  }
  if (*(long *)PTR____stack_chk_guard_00004028 == local_58) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: bind_step_swarm @ 00001fc8 (2 ms)

/* (anonymous namespace)::bind_step_swarm(void*, void*, void const* const*, long long, void*,
   GDExtensionCallError*) */

void * (anonymous_namespace)::bind_step_swarm
                 (void *param_1,void *param_2,void **param_3,longlong param_4,void *param_5,
                 GDExtensionCallError *param_6)

{
  double dVar1;
  double dVar2;
  undefined4 uVar3;
  float fVar4;
  double local_58;
  
  if (param_4 == 3) {
    local_58 = 0.0;
    (*DAT_00008078)(&local_58,*param_3);
    dVar1 = local_58;
    local_58 = 0.0;
    (*DAT_00008078)(&local_58,param_3[1]);
    dVar2 = local_58;
    local_58 = 0.0;
    (*DAT_00008078)(&local_58,param_3[2]);
    fVar4 = (float)vault::step_swarm_hot(param_2,(float)dVar1,(float)dVar2,(float)local_58);
    local_58 = (double)fVar4;
    param_1 = (void *)(*DAT_00008060)(param_5,&local_58);
    uVar3 = 0;
  }
  else {
    uVar3 = 4;
  }
  *(undefined4 *)param_6 = uVar3;
  return param_1;
}



// Function: bind_crit_damage @ 000020a4 (3 ms)

/* (anonymous namespace)::bind_crit_damage(void*, void*, void const* const*, long long, void*,
   GDExtensionCallError*) */

void * (anonymous_namespace)::bind_crit_damage
                 (void *param_1,void *param_2,void **param_3,longlong param_4,void *param_5,
                 GDExtensionCallError *param_6)

{
  int iVar1;
  double dVar2;
  double dVar3;
  undefined4 uVar4;
  double local_58;
  
  if (param_4 == 4) {
    local_58 = 0.0;
    (*DAT_00008078)(&local_58,*param_3);
    dVar2 = local_58;
    local_58 = 0.0;
    (*DAT_00008078)(&local_58,param_3[1]);
    dVar3 = local_58;
    local_58 = 0.0;
    (*DAT_00008070)(&local_58,param_3[2]);
    iVar1 = local_58._0_4_;
    local_58 = 0.0;
    (*DAT_00008078)(&local_58,param_3[3]);
    local_58 = (double)vault::compute_crit_damage_crit(dVar2,dVar3,iVar1,local_58);
    param_1 = (void *)(*DAT_00008060)(param_5,&local_58);
    uVar4 = 0;
  }
  else {
    uVar4 = 4;
  }
  *(undefined4 *)param_6 = uVar4;
  return param_1;
}



// Function: bind_roll_drop @ 0000218c (2 ms)

/* (anonymous namespace)::bind_roll_drop(void*, void*, void const* const*, long long, void*,
   GDExtensionCallError*) */

void * (anonymous_namespace)::bind_roll_drop
                 (void *param_1,void *param_2,void **param_3,longlong param_4,void *param_5,
                 GDExtensionCallError *param_6)

{
  int iVar1;
  int iVar2;
  undefined4 uVar3;
  long local_48;
  
  if (param_4 == 3) {
    local_48 = 0;
    (*DAT_00008070)(&local_48,*param_3);
    iVar2 = (uint)local_48;
    local_48 = 0;
    (*DAT_00008070)(&local_48,param_3[1]);
    iVar1 = (uint)local_48;
    local_48 = 0;
    (*DAT_00008070)(&local_48,param_3[2]);
    iVar2 = vault::roll_module_drop_crit(iVar2,iVar1,(uint)local_48);
    local_48 = (long)iVar2;
    param_1 = (void *)(*DAT_00008058)(param_5,&local_48);
    uVar3 = 0;
  }
  else {
    uVar3 = 4;
  }
  *(undefined4 *)param_6 = uVar3;
  return param_1;
}



// Function: bind_seal_leaderboard @ 00002254 (5 ms)

/* (anonymous namespace)::bind_seal_leaderboard(void*, void*, void const* const*, long long, void*,
   GDExtensionCallError*) */

void (anonymous_namespace)::bind_seal_leaderboard
               (void *param_1,void *param_2,void **param_3,longlong param_4,void *param_5,
               GDExtensionCallError *param_6)

{
  int iVar1;
  int iVar2;
  int iVar3;
  undefined1 auVar4 [16];
  undefined8 local_98;
  int local_90 [18];
  long local_48;
  
  auVar4._8_8_ = param_2;
  auVar4._0_8_ = param_1;
  local_48 = *(long *)PTR____stack_chk_guard_00004028;
  if (param_4 == 3) {
    local_90[0] = 0;
    local_90[1] = 0;
    (*DAT_00008070)(local_90,*param_3);
    iVar1 = local_90[0];
    local_90[0] = 0;
    local_90[1] = 0;
    (*DAT_00008070)(local_90,param_3[1]);
    iVar2 = local_90[0];
    local_90[0] = 0;
    local_90[1] = 0;
    (*DAT_00008070)(local_90,param_3[2]);
    iVar3 = local_90[0];
    local_90[10] = 0;
    local_90[0xb] = 0;
    local_90[8] = 0;
    local_90[9] = 0;
    local_90[0xe] = 0;
    local_90[0xf] = 0;
    local_90[0xc] = 0;
    local_90[0xd] = 0;
    local_90[2] = 0;
    local_90[3] = 0;
    local_90[0] = 0;
    local_90[1] = 0;
    local_90[6] = 0;
    local_90[7] = 0;
    local_90[4] = 0;
    local_90[5] = 0;
    vault::seal_leaderboard_entry_crit(iVar1,iVar2,iVar3,(char *)local_90,0x40);
    local_98 = 0;
    (*DAT_00008038)(&local_98,local_90);
    auVar4 = (*DAT_00008068)(param_5,&local_98);
    *(undefined4 *)param_6 = 0;
    if (DAT_00008088 != (code *)0x0) {
      auVar4 = (*DAT_00008088)(&local_98);
    }
  }
  else {
    *(undefined4 *)param_6 = 4;
  }
  if (*(long *)PTR____stack_chk_guard_00004028 == local_48) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail(auVar4._0_8_,auVar4._8_8_);
}



// Function: ___clang_call_terminate @ 000023a4 (0 ms)

void ___clang_call_terminate(void)

{
  ___cxa_begin_catch();
  std::terminate();
                    /* WARNING: Could not recover jumptable at 0x000023bc. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR___Unwind_Resume_00004018)();
  return;
}



// Function: __Unwind_Resume @ 000023b4 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void __Unwind_Resume(_Unwind_Exception *exception_object)

{
                    /* WARNING: Could not recover jumptable at 0x000023bc. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR___Unwind_Resume_00004018)();
  return;
}



// Function: terminate @ 000023c0 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */
/* std::terminate() */

void std::terminate(void)

{
                    /* WARNING: Could not recover jumptable at 0x000023c8. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR_terminate_00004000)();
  return;
}



// Function: operator.delete @ 000023cc (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */
/* operator delete(void*, unsigned long) */

void operator_delete(void *param_1,ulong param_2)

{
                    /* WARNING: Could not recover jumptable at 0x000023d4. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR_operator_delete_00004038)();
  return;
}



// Function: operator.new @ 000023d8 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */
/* operator new(unsigned long) */

void * operator_new(ulong param_1)

{
  void *pvVar1;
  
                    /* WARNING: Could not recover jumptable at 0x000023e0. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  pvVar1 = (void *)(*(code *)PTR_operator_new_00004040)();
  return pvVar1;
}



// Function: ___cxa_begin_catch @ 000023e4 (0 ms)

void ___cxa_begin_catch(void)

{
                    /* WARNING: Could not recover jumptable at 0x000023ec. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR____cxa_begin_catch_00004008)();
  return;
}



// Function: ___stack_chk_fail @ 000023f0 (0 ms)

void ___stack_chk_fail(void)

{
                    /* WARNING: Could not recover jumptable at 0x000023f8. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR____stack_chk_fail_00004020)();
  return;
}



// Function: _bzero @ 000023fc (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void _bzero(void *param_1,size_t param_2)

{
                    /* WARNING: Could not recover jumptable at 0x00002404. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR__bzero_00004030)();
  return;
}



