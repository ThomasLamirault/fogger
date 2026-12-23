/* Ghidra Headless Decompilation: libvault_breaker.dylib | Language: AARCH64:LE:64:AppleSilicon | Format: Mac OS X Mach-O */

// Function: FUN_00001280 @ 00001280 (13 ms)

void FUN_00001280(float *param_1,ushort param_2)

{
  ushort uVar1;
  long lVar2;
  float fVar3;
  float fVar4;
  
  param_2 = param_2 ^ 0x79b9;
  lVar2 = 500;
  do {
    uVar1 = param_2 * 0x660d - 0xca1;
    param_2 = uVar1 * 0x660d - 0xca1;
    fVar3 = (float)uVar1 / 65535.0 + -0.5;
    *param_1 = fVar3 * 900.0;
    fVar4 = (float)param_2 / 65535.0 + -0.5;
    param_1[500] = fVar4 * 560.0;
    param_1[1000] = fVar3 * 120.0;
    param_1[0x5dc] = fVar4 * 120.0;
    param_1[2000] = 100.0;
    param_1 = param_1 + 1;
    lVar2 = lVar2 + -1;
  } while (lVar2 != 0);
  return;
}



// Function: FUN_00001328 @ 00001328 (4 ms)

float FUN_00001328(float param_1,float param_2,float param_3,float *param_4)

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
    fVar3 = param_2 - *param_4;
    fVar6 = param_3 - param_4[500];
    fVar7 = 1.0 / SQRT(fVar6 * fVar6 + fVar3 * fVar3 + 1.0);
    fVar5 = param_1 * fVar3 * fVar7 * 42.0 + param_4[1000] * 0.985;
    param_4[1000] = fVar5;
    fVar4 = param_1 * fVar6 * fVar7 * 42.0 + param_4[0x5dc] * 0.985;
    param_4[0x5dc] = fVar4;
    fVar6 = *param_4 + param_1 * fVar5;
    *param_4 = fVar6;
    fVar3 = param_4[500] + param_1 * fVar4;
    param_4[500] = fVar3;
    fVar7 = 500.0;
    if ((500.0 < fVar6) || (fVar7 = -500.0, fVar6 < -500.0)) {
      *param_4 = fVar7;
      param_4[1000] = -fVar5;
      fVar6 = fVar7;
    }
    fVar7 = 320.0;
    if ((320.0 < fVar3) || (fVar7 = -320.0, fVar3 < -320.0)) {
      param_4[500] = fVar7;
      param_4[0x5dc] = -fVar4;
      fVar3 = fVar7;
    }
    fVar2 = fVar2 + fVar3 * 0.01 + fVar6 * 0.01;
    param_4 = param_4 + 1;
    lVar1 = lVar1 + -1;
  } while (lVar1 != 0);
  return fVar2;
}



// Function: FUN_00001440 @ 00001440 (4 ms)

uint FUN_00001440(int param_1,uint param_2,int param_3)

{
  uint uVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  int iVar5;
  uint uVar6;
  
  if ((DAT_0000c088 + DAT_0000c088 * DAT_0000c088 & 1) != 0) {
    DAT_0000c090 = DAT_0000c090 ^ 0xcddcd51591ca6a5f;
  }
  if (param_1 < 2) {
    param_1 = 1;
  }
  uVar2 = param_1 * 7 ^ DAT_0000c088;
  uVar6 = (uint)DAT_0000c090;
  uVar3 = DAT_0000c088 ^ 0xc93b292a | uVar6;
  uVar1 = (DAT_0000c088 ^ 0xc93b292a) & uVar6;
  uVar4 = DAT_0000c088 ^ 0xc93b2933 | uVar6;
  uVar6 = (DAT_0000c088 ^ 0xc93b2933) & uVar6;
  iVar5 = (uVar4 ^ uVar6) + (uVar6 & (uVar4 ^ 0xffffffff)) * -2;
  uVar6 = 0;
  if (iVar5 != 0) {
    uVar6 = (int)(param_3 * ((uVar3 ^ uVar1) + (uVar1 & (uVar3 ^ 0xffffffff)) * -2)) / iVar5;
  }
  uVar1 = -((~(uVar2 & (param_2 ^ 0xffffffff)) & (param_2 & (uVar2 ^ 0xffffffff) ^ 0xffffffff) ^
            0xffffffff) & 7);
  uVar1 = (uVar6 ^ DAT_0000c088 ^ uVar1) + ((uVar6 ^ DAT_0000c088) & uVar1) * 2;
  uVar1 = uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU);
  uVar2 = param_2 ^ DAT_0000c088;
  param_2 = param_2 ^ DAT_0000c088 ^ 0xffffffff;
  uVar6 = (uVar2 ^ 0xffffffff) & 1;
  uVar1 = ((uVar2 | uVar1) & (param_2 | uVar1 ^ 0xffffffff)) +
          ((param_2 + uVar1 + uVar6 * uVar6) - ((uVar1 | uVar2 ^ 0xffffffff) + uVar6)) * -2;
  return uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU);
}



// Function: FUN_00001580 @ 00001580 (6 ms)

uint FUN_00001580(int param_1,int param_2,int param_3)

{
  int iVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  
  uVar3 = DAT_0000c088 ^ 0x76e1;
  if ((uVar3 + uVar3 * uVar3 & 1) != 0) {
    DAT_0000c090 = DAT_0000c090 ^ 0xef14cd8f6a7a713e;
  }
  if (param_3 < 2) {
    param_3 = 1;
  }
  if (0xb < param_3) {
    param_3 = 0xc;
  }
  uVar8 = (uint)DAT_0000c090;
  uVar7 = DAT_0000c088 ^ 0xc93b290a | uVar8;
  uVar3 = (DAT_0000c088 ^ 0xc93b290a) & uVar8;
  uVar5 = param_2 * ((uVar7 ^ uVar3) + (uVar3 & (uVar7 ^ 0xffffffff)) * -2);
  uVar3 = DAT_0000c088 ^ 0x36c4d6a0;
  iVar1 = uVar3 + uVar8;
  uVar7 = uVar8 | DAT_0000c088 ^ 0x36c4d6a0;
  uVar6 = param_1 * (((iVar1 + iVar1 * iVar1) - uVar7) -
                     ((uVar3 - uVar8) * (uVar3 - uVar8) + uVar3 * uVar8 * 4) | uVar7 ^ 0xffffffff);
  uVar4 = uVar5 ^ DAT_0000c088;
  uVar5 = uVar5 ^ DAT_0000c088 ^ 0xffffffff;
  uVar3 = uVar6 & 1;
  uVar7 = uVar4 & 1;
  uVar2 = uVar8 & 1;
  uVar2 = param_3 * ((~((DAT_0000c088 ^ 0x36c4d6fb) & (uVar8 ^ 0xffffffff)) + uVar2 * uVar2) -
                    ((uVar8 & (DAT_0000c088 ^ 0xc93b2904)) + uVar2));
  uVar3 = (uVar6 & uVar4 | uVar5 & (uVar6 ^ 0xffffffff) ^ 0xffffffff) +
          ((uVar6 ^ uVar4) + uVar3 * uVar3 +
           (((uVar4 + uVar6 + uVar7 * uVar7) - ((uVar4 | uVar6) + uVar7)) - uVar3) &
          ((uVar5 | uVar6 ^ 0xffffffff) ^ 0xffffffff)) ^ DAT_0000c088;
  uVar3 = (uVar2 & uVar3) + (uVar2 | uVar3);
  uVar2 = DAT_0000c088 ^ 0x36c4d6d1;
  iVar1 = uVar2 + uVar8;
  uVar4 = uVar8 | DAT_0000c088 ^ 0x36c4d6d1;
  uVar6 = ((DAT_0000c088 ^ 0xc93b29dd) + ~uVar8) - (DAT_0000c088 ^ 0xc93b29dd | uVar8 ^ 0xffffffff);
  uVar7 = DAT_0000c088 & 1;
  uVar5 = uVar3 ^ DAT_0000c088;
  uVar7 = (uVar6 ^ uVar8 & (DAT_0000c088 ^ 0x36c4d622)) +
          (uVar6 & ((DAT_0000c088 ^ 0x36c4d622) + uVar8 + uVar7 * uVar7) -
                   ((uVar8 | DAT_0000c088 ^ 0x36c4d622) + uVar7));
  uVar7 = (uVar7 & uVar5) + (uVar7 | uVar5);
  if (param_2 <=
      (int)(((iVar1 + iVar1 * iVar1) - uVar4) -
            ((uVar2 - uVar8) * (uVar2 - uVar8) + uVar2 * uVar8 * 4) | uVar4 ^ 0xffffffff) ||
      param_1 < 3) {
    uVar7 = uVar3;
  }
  return uVar7;
}



// Function: FUN_000017a8 @ 000017a8 (1 ms)

void FUN_000017a8(void)

{
  DAT_0000c090 = (ulong)DAT_0000c088 * 0x2753b7d42d7a0bff ^ 0x47e3f309c93b2927;
  DAT_0000c098 = DAT_0000c088 * 0x2920fdad ^ 0x6b5fbac7;
  return;
}



// Function: FUN_00001840 @ 00001840 (4 ms)

void FUN_00001840(undefined4 param_1)

{
                    /* WARNING: Could not recover jumptable at 0x000019d8. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)(&UNK_00001974 +
            (ulong)(byte)(&DAT_00003de0)[(DAT_0000c0b0 ^ 0x9b0eda08) * 0x589d76f1 + 0x6953c4c4] * 4)
  )(0xc000,param_1,0x8f9d9726f542db31,0xb57ba4ba,0xdfe14611,0xf,0x4892e488dca27c2b,
    0x48b8d3053fdaa21f,0x4920ca33);
  return;
}



// Function: FUN_00001b94 @ 00001b94 (9 ms)

uint FUN_00001b94(uint param_1,int param_2,uint param_3)

{
  int iVar1;
  int iVar2;
  uint uVar3;
  bool bVar4;
  bool bVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  uint uVar9;
  uint uVar10;
  uint uVar11;
  ushort local_66;
  uint local_64;
  
  uVar10 = 0xf8f906db;
  do {
    while( true ) {
      iVar1 = (uVar10 ^ DAT_0000c0b0) * 0x1c67d1f;
      iVar2 = iVar1 + 0x7635eda0;
      if (iVar2 < 3) break;
      if (iVar2 < 5) {
        if (iVar2 == 3) {
          local_64 = 3;
          bVar4 = 0x44 < local_66;
          bVar5 = local_66 == 0x45;
          uVar11 = 0xcacb4321;
          uVar9 = 0x7432c4e7;
        }
        else {
          local_64 = 2;
          bVar4 = 0x2c < local_66;
          bVar5 = local_66 == 0x2d;
          uVar11 = 0x5c523d63;
          uVar9 = 0xbef987c6;
        }
        if (!bVar4 || bVar5) {
          uVar9 = uVar11;
        }
LAB_00001e08:
        uVar10 = uVar10 ^ uVar9;
      }
      else {
        if (iVar2 != 5) {
          return local_64;
        }
        uVar10 = uVar10 ^ 0x1beefb84;
      }
    }
    if (iVar1 == -0x7635eda0) {
      uVar7 = (uint)DAT_0000c0a8;
      uVar11 = DAT_0000c0a0 ^ 0x453bfb5e | uVar7;
      uVar9 = (DAT_0000c0a0 ^ 0x453bfb5e) & uVar7;
      uVar6 = param_1 * ((uVar11 ^ uVar9) + (uVar9 & (uVar11 ^ 0xffffffff)) * -2);
      uVar3 = param_2 * ~(~((DAT_0000c0a0 ^ 0x453a7ca8) & (uVar7 ^ 0xffffffff)) &
                         (uVar7 & (DAT_0000c0a0 ^ 0xbac58357) ^ 0xffffffff));
      uVar11 = uVar3 ^ DAT_0000c0a0;
      uVar9 = uVar11 & 2;
      uVar9 = ~((uVar3 ^ DAT_0000c0a0 ^ 0xffffffff) & (uVar6 ^ 0xffffffff)) + uVar9 * uVar9 +
              (uVar6 & uVar11) + uVar9 * -2;
      uVar11 = param_3 & 1;
      uVar8 = DAT_0000c0a0 ^ 0x452283bc | uVar7;
      uVar6 = (DAT_0000c0a0 ^ 0x452283bc) & uVar7;
      uVar3 = ~((DAT_0000c0a0 ^ 0x795516ee) & (uVar7 ^ 0xffffffff)) &
              (uVar7 & (DAT_0000c0a0 ^ 0x86aae911) ^ 0xffffffff);
      uVar11 = ((~((uVar9 ^ DAT_0000c0a0 ^ 0xffffffff) & (param_3 ^ 0xffffffff)) + uVar11 * uVar11)
               - ((param_3 & (uVar9 ^ DAT_0000c0a0)) + uVar11)) *
               ((uVar8 ^ uVar6) + (uVar6 & (uVar8 ^ 0xffffffff)) * -2) ^ DAT_0000c0a0;
      uVar9 = param_1 & 1;
      uVar6 = (*(code *)(DAT_0000c0b8 ^ DAT_0000c0a8))
                        ((uVar11 | uVar3 ^ 0xffffffff) * 2 - (uVar3 ^ uVar11 ^ 0xffffffff),
                         (~((DAT_0000c0a0 ^ param_2 << 3 ^ 0xffffffffU) & (param_1 ^ 0xffffffff)) +
                         uVar9 * uVar9) - ((param_1 & (DAT_0000c0a0 ^ param_2 << 3)) + uVar9));
      uVar8 = (uint)DAT_0000c0a8;
      uVar11 = DAT_0000c0a0 ^ 0x1a5e;
      uVar3 = ((DAT_0000c0a0 ^ 0xe5a1) + ~uVar8) - (DAT_0000c0a0 ^ 0xe5a1 | uVar8 ^ 0xffffffff);
      uVar9 = uVar11 & 1;
      uVar6 = uVar6 >> (ulong)((uVar3 ^ uVar8 & uVar11) +
                               (uVar3 & (uVar11 + uVar8 + uVar9 * uVar9) -
                                        ((uVar11 | uVar8) + uVar9)) & 0x1f);
      uVar6 = uVar6 + ((uVar6 >> 2 & 0x3fff) / 0x19) * -100;
      local_66 = (ushort)uVar6;
      local_64 = 4;
      uVar9 = 0xdbecfb7a;
      if ((uVar6 & 0xffff) < 0x58 || (int)param_1 < 4) {
        uVar9 = 0xafde3f9d;
      }
      goto LAB_00001e08;
    }
    if (iVar2 == 1) {
      local_64 = (uint)(0x17 < local_66);
      uVar11 = DAT_0000c0a0 ^ 0xc961;
      uVar9 = 0xe2abbaa5;
      if ((uVar11 + uVar11 * uVar11 & 1) != 0) {
        uVar9 = 0xcfdcbf21;
      }
      goto LAB_00001e08;
    }
    uVar10 = uVar10 ^ 0x938e8242;
  } while( true );
}



// Function: FUN_00001f54 @ 00001f54 (11 ms)

int FUN_00001f54(uint param_1,uint param_2)

{
  int iVar1;
  uint uVar2;
  uint uVar3;
  int iVar4;
  int iVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  uint uVar9;
  uint uVar10;
  uint uVar11;
  uint uVar12;
  undefined4 local_84;
  undefined4 local_80;
  undefined4 local_7c;
  undefined4 uStack_78;
  undefined4 local_74;
  undefined4 local_70;
  undefined4 local_6c;
  undefined4 local_68;
  undefined4 local_64;
  undefined4 local_60;
  undefined4 local_5c;
  undefined4 local_58;
  undefined4 local_54;
  undefined4 uStack_50;
  undefined4 local_4c;
  undefined4 local_48;
  undefined4 local_44;
  
  uVar11 = 0xc417eedb;
  while( true ) {
    while( true ) {
      while( true ) {
        iVar4 = (uVar11 ^ DAT_0000c0b0) * 0x501a91ef;
        iVar5 = iVar4 + 0x524503a0;
        uVar12 = (uint)DAT_0000c0a8;
        if (2 < iVar5) break;
        if (iVar4 == -0x524503a0) {
          uVar10 = param_2 & (~((DAT_0000c0a0 ^ 0x453be54e) & (uVar12 ^ 0xffffffff)) &
                              (uVar12 & (DAT_0000c0a0 ^ 0xbac41ab1) ^ 0xffffffff) ^ 0xffffffff) ^
                   DAT_0000c0a0;
          uVar3 = DAT_0000c0a0 ^ 0xbbc41bdd;
          iVar4 = uVar3 + uVar12;
          uVar6 = uVar12 | DAT_0000c0a0 ^ 0xbbc41bdd;
          uVar9 = DAT_0000c0a0 ^ 0xbac41a46;
          iVar5 = uVar9 + uVar12;
          uVar7 = uVar12 | DAT_0000c0a0 ^ 0xbac41a46;
          uVar8 = uVar12 | DAT_0000c0a0 ^ 0xbac41ab1;
          iVar1 = (DAT_0000c0a0 ^ 0xbac41ab1) + uVar12;
          uVar2 = (DAT_0000c0a0 ^ 0xbac41ab1) & 1;
          uVar2 = param_2 >>
                  (ulong)((((iVar5 + iVar5 * iVar5) - uVar7) -
                           ((uVar9 - uVar12) * (uVar9 - uVar12) + uVar9 * uVar12 * 4) |
                          uVar7 ^ 0xffffffff) & 0x1f) &
                  ((DAT_0000c0a0 ^ 0x453be54e) & (uVar12 ^ 0xffffffff) ^ iVar1 - uVar8) +
                  ((iVar1 + uVar2 * uVar2) - (uVar8 + uVar2) & (uVar8 ^ 0xffffffff));
          uVar3 = ~(~(uVar10 & (param_1 ^ 0xffffffff)) &
                   (param_1 & (uVar10 ^ 0xffffffff) ^ 0xffffffff)) *
                  (((iVar4 + iVar4 * iVar4) - uVar6) -
                   ((uVar3 - uVar12) * (uVar3 - uVar12) + uVar3 * uVar12 * 4) | uVar6 ^ 0xffffffff)
                  ^ DAT_0000c0a0;
          uVar9 = uVar3 | uVar2;
          uVar3 = uVar3 & uVar2;
          local_44 = ((uVar9 ^ uVar3) + (uVar3 & (uVar9 ^ 0xffffffff)) * -2) *
                     ~(~((DAT_0000c0a0 ^ 0x443be422) & (uVar12 ^ 0xffffffff)) &
                      (uVar12 & (DAT_0000c0a0 ^ 0xbbc41bdd) ^ 0xffffffff));
          local_4c = DAT_0000c0a0 ^ 0x453be5a1;
          uVar2 = 0x88d3be5a;
          if ((DAT_0000c0a0 + DAT_0000c0a0 * DAT_0000c0a0 & 1) != 0) {
            uVar2 = 0x85268a1e;
          }
          uVar11 = uVar11 ^ uVar2;
          local_48 = uVar12;
        }
        else if (iVar5 == 1) {
          local_5c = ((local_54 - local_58) - (uStack_50 & 1)) *
                     ~(~((DAT_0000c0a0 ^ 0x443be422) & (uVar12 ^ 0xffffffff)) &
                      (uVar12 & (DAT_0000c0a0 ^ 0xbbc41bdd) ^ 0xffffffff));
          local_64 = DAT_0000c0a0 ^ 0x453be5a9;
          uVar2 = uVar12 | DAT_0000c0a0 ^ 0xbac41a56;
          local_70 = (DAT_0000c0a0 ^ 0xbac41a56) + uVar12;
          local_68 = local_64 & (uVar12 ^ 0xffffffff) ^ local_70 - uVar2;
          local_6c = ~uVar2;
          local_74 = DAT_0000c0a0 & 1;
          uVar11 = uVar11 ^ 0xc5aefb73;
          local_60 = uVar12;
        }
        else {
          uVar11 = uVar11 ^ 0x46b54511;
        }
      }
      if (4 < iVar5) break;
      if (iVar5 == 3) {
        uVar11 = uVar11 ^ 0xcc79f737;
      }
      else {
        uVar12 = (local_64 ^ 0xffffffff) & 1;
        uStack_78 = param_2 >>
                    (ulong)(local_68 +
                            (local_6c &
                            (local_70 + local_74 * uVar12) -
                            ((local_60 | local_64 ^ 0xffffffff) + uVar12)) & 0x1f);
        local_7c = local_5c ^ DAT_0000c0a0;
        local_84 = local_7c | uStack_78;
        local_80 = local_84 ^ local_7c & uStack_78;
        uVar11 = uVar11 ^ 0xcf7dc737;
      }
    }
    if (iVar5 != 6) break;
    uVar10 = (local_4c + ~local_48) - (local_4c | local_48 ^ 0xffffffff);
    uVar2 = (local_4c ^ 0xffffffff) & 1;
    uVar9 = uVar12 | DAT_0000c0a0 ^ 0xbac41ab1;
    iVar4 = (DAT_0000c0a0 ^ 0xbac41ab1) + uVar12;
    uVar3 = (DAT_0000c0a0 ^ 0xbac41ab1) & 1;
    uStack_50 = param_2 >>
                (ulong)((uVar10 ^ local_48 & (local_4c ^ 0xffffffff)) +
                        (uVar10 & (~local_4c + local_48 + uVar2 * uVar2) -
                                  ((local_48 | local_4c ^ 0xffffffff) + uVar2)) & 0x1f) &
                ((DAT_0000c0a0 ^ 0x453be54e) & (uVar12 ^ 0xffffffff) ^ iVar4 - uVar9) +
                ((iVar4 + uVar3 * uVar3) - (uVar9 + uVar3) & (uVar9 ^ 0xffffffff));
    local_54 = ~((local_44 ^ DAT_0000c0a0 ^ 0xffffffff) & (uStack_50 ^ 0xffffffff)) +
               (uStack_50 & 1) * (uStack_50 & 1);
    local_58 = uStack_50 & (local_44 ^ DAT_0000c0a0);
    uVar11 = uVar11 ^ 0x4b407155;
  }
  uVar11 = DAT_0000c0a0 ^ 0x443be422 | uVar12;
  uVar12 = (DAT_0000c0a0 ^ 0x443be422) & uVar12;
  return (local_80 + (local_7c & uStack_78 & (local_84 ^ 0xffffffff)) * -2) *
         ((uVar11 ^ uVar12) + (uVar12 & (uVar11 ^ 0xffffffff)) * -2);
}



// Function: FUN_000023e0 @ 000023e0 (2 ms)

void FUN_000023e0(void)

{
                    /* WARNING: Could not recover jumptable at 0x00002494. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)(&UNK_00002450 +
            (ulong)*(ushort *)
                    (&DAT_00003dea +
                    (ulong)((DAT_0000c0b0 ^ 0xa73f8455) * 0x762cfbdd + 0x53be674f) * 2) * 4))();
  return;
}



// Function: FUN_00002be8 @ 00002be8 (4 ms)

void FUN_00002be8(byte *param_1,byte param_2,char param_3,char *param_4)

{
  byte bVar1;
  byte bVar2;
  
  if (*param_4 != '\0') {
    return;
  }
  bVar1 = *param_1;
  *param_1 = bVar1 ^ (byte)DAT_0000c0a0 ^ param_2;
  bVar2 = param_1[1];
  param_1[1] = bVar2 ^ bVar1 * param_3 + 1;
  bVar1 = param_1[2];
  param_1[2] = bVar1 ^ bVar2 * param_3 + 2;
  bVar2 = param_1[3];
  param_1[3] = bVar2 ^ bVar1 * param_3 + 3;
  bVar1 = param_1[4];
  param_1[4] = bVar1 ^ bVar2 * param_3 + 4;
  bVar2 = param_1[5];
  param_1[5] = bVar2 ^ bVar1 * param_3 + 5;
  bVar1 = param_1[6];
  param_1[6] = bVar1 ^ bVar2 * param_3 + 6;
  bVar2 = param_1[7];
  param_1[7] = bVar2 ^ bVar1 * param_3 + 7;
  bVar1 = param_1[8];
  param_1[8] = bVar1 ^ bVar2 * param_3 + 8;
  bVar2 = param_1[9];
  param_1[9] = bVar2 ^ bVar1 * param_3 + 9;
  bVar1 = param_1[10];
  param_1[10] = bVar1 ^ bVar2 * param_3 + 10;
  bVar2 = param_1[0xb];
  param_1[0xb] = bVar2 ^ bVar1 * param_3 + 0xb;
  bVar1 = param_1[0xc];
  param_1[0xc] = bVar1 ^ bVar2 * param_3 + 0xc;
  bVar2 = param_1[0xd];
  param_1[0xd] = bVar2 ^ bVar1 * param_3 + 0xd;
  bVar1 = param_1[0xe];
  param_1[0xe] = bVar1 ^ bVar2 * param_3 + 0xe;
  bVar2 = param_1[0xf];
  param_1[0xf] = bVar2 ^ bVar1 * param_3 + 0xf;
  param_1[0x10] = param_1[0x10] ^ bVar2 * param_3 + 0x10;
  *param_4 = '\x01';
  return;
}



// Function: FUN_00002d54 @ 00002d54 (1 ms)

void FUN_00002d54(void)

{
  ulong uVar1;
  
  uVar1 = (ulong)DAT_0000c0a0 * 0x6dd24948ebd6f72d;
  DAT_0000c0a8 = uVar1 ^ 0x776f7d11453be5b1;
  DAT_0000c0b0 = DAT_0000c0a0 * 0x5926c0cf ^ 0xbad0477b;
  DAT_0000c0b8 = uVar1 ^ 0x776f7d11453bfae5;
  DAT_0000c0c0 = uVar1 ^ 0x776f7d11453bfae5;
  return;
}



// Function: _vault_breaker_library_init @ 00002dd8 (9 ms)

undefined8 _vault_breaker_library_init(code *param_1,undefined8 param_2,undefined4 *param_3)

{
  DAT_0000c0c8 = param_2;
  DAT_0000c0d0 = (*param_1)("classdb_register_extension_class4");
  DAT_0000c0d8 = (*param_1)("classdb_unregister_extension_class");
  DAT_0000c0e0 = (*param_1)("classdb_register_extension_class_method");
  DAT_0000c0e8 = (*param_1)("classdb_construct_object2");
  DAT_0000c0f0 = (*param_1)("object_set_instance");
  DAT_0000c0f8 = (*param_1)("string_name_new_with_utf8_chars");
  DAT_0000c100 = (*param_1)("string_new_with_utf8_chars");
  DAT_0000c108 = (code *)(*param_1)("get_variant_from_type_constructor");
  DAT_0000c110 = (code *)(*param_1)("get_variant_to_type_constructor");
  DAT_0000c118 = (code *)(*param_1)("variant_get_ptr_destructor");
  DAT_0000c120 = (*DAT_0000c108)(2);
  DAT_0000c128 = (*DAT_0000c108)(3);
  DAT_0000c130 = (*DAT_0000c108)(4);
  DAT_0000c138 = (*DAT_0000c110)(2);
  DAT_0000c140 = (*DAT_0000c110)(3);
  DAT_0000c148 = (*DAT_0000c118)(0x15);
  DAT_0000c150 = (*DAT_0000c118)(4);
  *(code **)(param_3 + 4) = FUN_00002f3c;
  *(code **)(param_3 + 6) = FUN_000031f4;
  *param_3 = 2;
  return 1;
}



// Function: FUN_00002f3c @ 00002f3c (10 ms)

void FUN_00002f3c(undefined8 param_1,int param_2)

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
  
  local_28 = *(long *)PTR____stack_chk_guard_00008028;
  if (param_2 == 2) {
    FUN_00003cc0(&DAT_0000c022,0x11,0xaf,0x51,&DAT_0000c15c);
    local_30 = 0;
    (*DAT_0000c0f8)(&local_30,&DAT_0000c022);
    FUN_00003cc0(&DAT_0000c033,0xb,0x62,0x51,&DAT_0000c15d);
    local_38 = 0;
    (*DAT_0000c0f8)(&local_38,&DAT_0000c033);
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
    pcStack_78 = FUN_000033d4;
    pcStack_70 = FUN_00003564;
    (*DAT_0000c0d0)(DAT_0000c0c8,&local_30,&local_38,&local_e0);
    FUN_00003cc0(&DAT_0000c03e,0xb,0xed,0x61,&DAT_0000c15e);
    FUN_00003578(&local_30,&DAT_0000c03e,FUN_00003808,3,&DAT_00003e10,3);
    FUN_00003cc0(&DAT_0000c049,0x14,0x74,0x4b,&DAT_0000c15f);
    FUN_00003578(&local_30,&DAT_0000c049,FUN_00003914,3,&DAT_00003e30,4);
    FUN_00003cc0(&DAT_0000c05d,0x11,0xdc,0x41,&DAT_0000c160);
    FUN_00003578(&local_30,&DAT_0000c05d,FUN_00003a38,2,&DAT_00003e1c,3);
    FUN_00003cc0(&DAT_0000c06e,0x17,0x8c,0x7b,&DAT_0000c161);
    FUN_00003578(&local_30,&DAT_0000c06e,FUN_00003b30,4,&DAT_00003e1c,3);
    if (DAT_0000c148 != (code *)0x0) {
      (*DAT_0000c148)(&local_38);
      if (DAT_0000c148 != (code *)0x0) {
        (*DAT_0000c148)(&local_30);
      }
    }
  }
  if (*(long *)PTR____stack_chk_guard_00008028 == local_28) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: FUN_000031f4 @ 000031f4 (2 ms)

void FUN_000031f4(undefined8 param_1,int param_2)

{
  undefined8 local_30;
  long local_28;
  
  local_28 = *(long *)PTR____stack_chk_guard_00008028;
  if ((param_2 == 2) && (DAT_0000c0d8 != (code *)0x0)) {
    FUN_00003cc0(&DAT_0000c022,0x11,0xaf,0x51,&DAT_0000c15c);
    local_30 = 0;
    (*DAT_0000c0f8)(&local_30,&DAT_0000c022);
    (*DAT_0000c0d8)(DAT_0000c0c8,&local_30);
    if (DAT_0000c148 != (code *)0x0) {
      (*DAT_0000c148)(&local_30);
    }
  }
  if (*(long *)PTR____stack_chk_guard_00008028 == local_28) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: _vb_api_step_swarm @ 000032e0 (2 ms)

undefined1  [16] _vb_api_step_swarm(undefined8 param_1,undefined8 param_2,int param_3)

{
  ulong uVar1;
  ulong uVar2;
  int iVar3;
  int iVar4;
  undefined1 auVar5 [16];
  undefined1 auStack_2780 [10000];
  
  FUN_00001280(auStack_2780,param_2);
  if (param_3 < 1) {
    auVar5 = ZEXT816(0);
  }
  else {
    uVar1 = 0;
    uVar2 = 0;
    iVar3 = -0xf;
    iVar4 = -0x14;
    do {
      auVar5 = FUN_00001328(param_1,(float)(iVar4 + (int)(uVar2 / 0x28) * -0x28),
                            (float)(iVar3 + (int)(uVar1 / 0x1e) * -0x1e),auStack_2780);
      uVar2 = (ulong)((int)uVar2 + 1);
      iVar3 = iVar3 + 3;
      uVar1 = (ulong)((int)uVar1 + 3);
      iVar4 = iVar4 + 1;
      param_3 = param_3 + -1;
    } while (param_3 != 0);
  }
  return auVar5;
}



// Function: _vb_api_wave_shield @ 000033c0 (2 ms)

uint _vb_api_wave_shield(int param_1,uint param_2,int param_3)

{
  uint uVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  int iVar5;
  uint uVar6;
  
  if ((DAT_0000c088 + DAT_0000c088 * DAT_0000c088 & 1) != 0) {
    DAT_0000c090 = DAT_0000c090 ^ 0xcddcd51591ca6a5f;
  }
  if (param_1 < 2) {
    param_1 = 1;
  }
  uVar2 = param_1 * 7 ^ DAT_0000c088;
  uVar6 = (uint)DAT_0000c090;
  uVar3 = DAT_0000c088 ^ 0xc93b292a | uVar6;
  uVar1 = (DAT_0000c088 ^ 0xc93b292a) & uVar6;
  uVar4 = DAT_0000c088 ^ 0xc93b2933 | uVar6;
  uVar6 = (DAT_0000c088 ^ 0xc93b2933) & uVar6;
  iVar5 = (uVar4 ^ uVar6) + (uVar6 & (uVar4 ^ 0xffffffff)) * -2;
  uVar6 = 0;
  if (iVar5 != 0) {
    uVar6 = (int)(param_3 * ((uVar3 ^ uVar1) + (uVar1 & (uVar3 ^ 0xffffffff)) * -2)) / iVar5;
  }
  uVar1 = -((~(uVar2 & (param_2 ^ 0xffffffff)) & (param_2 & (uVar2 ^ 0xffffffff) ^ 0xffffffff) ^
            0xffffffff) & 7);
  uVar1 = (uVar6 ^ DAT_0000c088 ^ uVar1) + ((uVar6 ^ DAT_0000c088) & uVar1) * 2;
  uVar1 = uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU);
  uVar2 = param_2 ^ DAT_0000c088;
  param_2 = param_2 ^ DAT_0000c088 ^ 0xffffffff;
  uVar6 = (uVar2 ^ 0xffffffff) & 1;
  uVar1 = ((uVar2 | uVar1) & (param_2 | uVar1 ^ 0xffffffff)) +
          ((param_2 + uVar1 + uVar6 * uVar6) - ((uVar1 | uVar2 ^ 0xffffffff) + uVar6)) * -2;
  return uVar1 & ((int)uVar1 >> 0x1f ^ 0xffffffffU);
}



// Function: _vb_api_wave_bonus @ 000033c4 (5 ms)

uint _vb_api_wave_bonus(int param_1,int param_2,int param_3)

{
  int iVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  
  uVar3 = DAT_0000c088 ^ 0x76e1;
  if ((uVar3 + uVar3 * uVar3 & 1) != 0) {
    DAT_0000c090 = DAT_0000c090 ^ 0xef14cd8f6a7a713e;
  }
  if (param_3 < 2) {
    param_3 = 1;
  }
  if (0xb < param_3) {
    param_3 = 0xc;
  }
  uVar8 = (uint)DAT_0000c090;
  uVar7 = DAT_0000c088 ^ 0xc93b290a | uVar8;
  uVar3 = (DAT_0000c088 ^ 0xc93b290a) & uVar8;
  uVar5 = param_2 * ((uVar7 ^ uVar3) + (uVar3 & (uVar7 ^ 0xffffffff)) * -2);
  uVar3 = DAT_0000c088 ^ 0x36c4d6a0;
  iVar1 = uVar3 + uVar8;
  uVar7 = uVar8 | DAT_0000c088 ^ 0x36c4d6a0;
  uVar6 = param_1 * (((iVar1 + iVar1 * iVar1) - uVar7) -
                     ((uVar3 - uVar8) * (uVar3 - uVar8) + uVar3 * uVar8 * 4) | uVar7 ^ 0xffffffff);
  uVar4 = uVar5 ^ DAT_0000c088;
  uVar5 = uVar5 ^ DAT_0000c088 ^ 0xffffffff;
  uVar3 = uVar6 & 1;
  uVar7 = uVar4 & 1;
  uVar2 = uVar8 & 1;
  uVar2 = param_3 * ((~((DAT_0000c088 ^ 0x36c4d6fb) & (uVar8 ^ 0xffffffff)) + uVar2 * uVar2) -
                    ((uVar8 & (DAT_0000c088 ^ 0xc93b2904)) + uVar2));
  uVar3 = (uVar6 & uVar4 | uVar5 & (uVar6 ^ 0xffffffff) ^ 0xffffffff) +
          ((uVar6 ^ uVar4) + uVar3 * uVar3 +
           (((uVar4 + uVar6 + uVar7 * uVar7) - ((uVar4 | uVar6) + uVar7)) - uVar3) &
          ((uVar5 | uVar6 ^ 0xffffffff) ^ 0xffffffff)) ^ DAT_0000c088;
  uVar3 = (uVar2 & uVar3) + (uVar2 | uVar3);
  uVar2 = DAT_0000c088 ^ 0x36c4d6d1;
  iVar1 = uVar2 + uVar8;
  uVar4 = uVar8 | DAT_0000c088 ^ 0x36c4d6d1;
  uVar6 = ((DAT_0000c088 ^ 0xc93b29dd) + ~uVar8) - (DAT_0000c088 ^ 0xc93b29dd | uVar8 ^ 0xffffffff);
  uVar7 = DAT_0000c088 & 1;
  uVar5 = uVar3 ^ DAT_0000c088;
  uVar7 = (uVar6 ^ uVar8 & (DAT_0000c088 ^ 0x36c4d622)) +
          (uVar6 & ((DAT_0000c088 ^ 0x36c4d622) + uVar8 + uVar7 * uVar7) -
                   ((uVar8 | DAT_0000c088 ^ 0x36c4d622) + uVar7));
  uVar7 = (uVar7 & uVar5) + (uVar7 | uVar5);
  if (param_2 <=
      (int)(((iVar1 + iVar1 * iVar1) - uVar4) -
            ((uVar2 - uVar8) * (uVar2 - uVar8) + uVar2 * uVar8 * 4) | uVar4 ^ 0xffffffff) ||
      param_1 < 3) {
    uVar7 = uVar3;
  }
  return uVar7;
}



// Function: _vb_api_crit_damage @ 000033c8 (2 ms)

void _vb_api_crit_damage(undefined4 param_1)

{
                    /* WARNING: Could not recover jumptable at 0x000019d8. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)(&UNK_00001974 +
            (ulong)(byte)(&DAT_00003de0)[(DAT_0000c0b0 ^ 0x9b0eda08) * 0x589d76f1 + 0x6953c4c4] * 4)
  )(0xc000,param_1,0x8f9d9726f542db31,0xb57ba4ba,0xdfe14611,0xf,0x4892e488dca27c2b,
    0x48b8d3053fdaa21f,0x4920ca33);
  return;
}



// Function: _vb_api_roll_drop @ 000033cc (8 ms)

uint _vb_api_roll_drop(uint param_1,int param_2,uint param_3)

{
  int iVar1;
  int iVar2;
  uint uVar3;
  bool bVar4;
  bool bVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  uint uVar9;
  uint uVar10;
  uint uVar11;
  ushort uStack_66;
  uint uStack_64;
  
  uVar10 = 0xf8f906db;
  do {
    while( true ) {
      iVar1 = (uVar10 ^ DAT_0000c0b0) * 0x1c67d1f;
      iVar2 = iVar1 + 0x7635eda0;
      if (iVar2 < 3) break;
      if (iVar2 < 5) {
        if (iVar2 == 3) {
          uStack_64 = 3;
          bVar4 = 0x44 < uStack_66;
          bVar5 = uStack_66 == 0x45;
          uVar11 = 0xcacb4321;
          uVar9 = 0x7432c4e7;
        }
        else {
          uStack_64 = 2;
          bVar4 = 0x2c < uStack_66;
          bVar5 = uStack_66 == 0x2d;
          uVar11 = 0x5c523d63;
          uVar9 = 0xbef987c6;
        }
        if (!bVar4 || bVar5) {
          uVar9 = uVar11;
        }
LAB_00001e08:
        uVar10 = uVar10 ^ uVar9;
      }
      else {
        if (iVar2 != 5) {
          return uStack_64;
        }
        uVar10 = uVar10 ^ 0x1beefb84;
      }
    }
    if (iVar1 == -0x7635eda0) {
      uVar7 = (uint)DAT_0000c0a8;
      uVar11 = DAT_0000c0a0 ^ 0x453bfb5e | uVar7;
      uVar9 = (DAT_0000c0a0 ^ 0x453bfb5e) & uVar7;
      uVar6 = param_1 * ((uVar11 ^ uVar9) + (uVar9 & (uVar11 ^ 0xffffffff)) * -2);
      uVar3 = param_2 * ~(~((DAT_0000c0a0 ^ 0x453a7ca8) & (uVar7 ^ 0xffffffff)) &
                         (uVar7 & (DAT_0000c0a0 ^ 0xbac58357) ^ 0xffffffff));
      uVar11 = uVar3 ^ DAT_0000c0a0;
      uVar9 = uVar11 & 2;
      uVar9 = ~((uVar3 ^ DAT_0000c0a0 ^ 0xffffffff) & (uVar6 ^ 0xffffffff)) + uVar9 * uVar9 +
              (uVar6 & uVar11) + uVar9 * -2;
      uVar11 = param_3 & 1;
      uVar8 = DAT_0000c0a0 ^ 0x452283bc | uVar7;
      uVar6 = (DAT_0000c0a0 ^ 0x452283bc) & uVar7;
      uVar3 = ~((DAT_0000c0a0 ^ 0x795516ee) & (uVar7 ^ 0xffffffff)) &
              (uVar7 & (DAT_0000c0a0 ^ 0x86aae911) ^ 0xffffffff);
      uVar11 = ((~((uVar9 ^ DAT_0000c0a0 ^ 0xffffffff) & (param_3 ^ 0xffffffff)) + uVar11 * uVar11)
               - ((param_3 & (uVar9 ^ DAT_0000c0a0)) + uVar11)) *
               ((uVar8 ^ uVar6) + (uVar6 & (uVar8 ^ 0xffffffff)) * -2) ^ DAT_0000c0a0;
      uVar9 = param_1 & 1;
      uVar6 = (*(code *)(DAT_0000c0b8 ^ DAT_0000c0a8))
                        ((uVar11 | uVar3 ^ 0xffffffff) * 2 - (uVar3 ^ uVar11 ^ 0xffffffff),
                         (~((DAT_0000c0a0 ^ param_2 << 3 ^ 0xffffffffU) & (param_1 ^ 0xffffffff)) +
                         uVar9 * uVar9) - ((param_1 & (DAT_0000c0a0 ^ param_2 << 3)) + uVar9));
      uVar8 = (uint)DAT_0000c0a8;
      uVar11 = DAT_0000c0a0 ^ 0x1a5e;
      uVar3 = ((DAT_0000c0a0 ^ 0xe5a1) + ~uVar8) - (DAT_0000c0a0 ^ 0xe5a1 | uVar8 ^ 0xffffffff);
      uVar9 = uVar11 & 1;
      uVar6 = uVar6 >> (ulong)((uVar3 ^ uVar8 & uVar11) +
                               (uVar3 & (uVar11 + uVar8 + uVar9 * uVar9) -
                                        ((uVar11 | uVar8) + uVar9)) & 0x1f);
      uVar6 = uVar6 + ((uVar6 >> 2 & 0x3fff) / 0x19) * -100;
      uStack_66 = (ushort)uVar6;
      uStack_64 = 4;
      uVar9 = 0xdbecfb7a;
      if ((uVar6 & 0xffff) < 0x58 || (int)param_1 < 4) {
        uVar9 = 0xafde3f9d;
      }
      goto LAB_00001e08;
    }
    if (iVar2 == 1) {
      uStack_64 = (uint)(0x17 < uStack_66);
      uVar11 = DAT_0000c0a0 ^ 0xc961;
      uVar9 = 0xe2abbaa5;
      if ((uVar11 + uVar11 * uVar11 & 1) != 0) {
        uVar9 = 0xcfdcbf21;
      }
      goto LAB_00001e08;
    }
    uVar10 = uVar10 ^ 0x938e8242;
  } while( true );
}



// Function: _vb_api_seal @ 000033d0 (2 ms)

void _vb_api_seal(void)

{
                    /* WARNING: Could not recover jumptable at 0x00002494. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)(&UNK_00002450 +
            (ulong)*(ushort *)
                    (&DAT_00003dea +
                    (ulong)((DAT_0000c0b0 ^ 0xa73f8455) * 0x762cfbdd + 0x53be674f) * 2) * 4))();
  return;
}



// Function: FUN_000033d4 @ 000033d4 (4 ms)

undefined8 FUN_000033d4(void)

{
  undefined8 uVar1;
  void *pvVar2;
  undefined8 local_38;
  undefined8 local_30;
  long local_28;
  
  local_28 = *(long *)PTR____stack_chk_guard_00008028;
  FUN_00003cc0(&DAT_0000c033,0xb,0x62,0x51,&DAT_0000c15d);
  local_30 = 0;
  (*DAT_0000c0f8)(&local_30,&DAT_0000c033);
  FUN_00003cc0(&DAT_0000c022,0x11,0xaf,0x51,&DAT_0000c15c);
  local_38 = 0;
  (*DAT_0000c0f8)(&local_38,&DAT_0000c022);
  uVar1 = (*DAT_0000c0e8)(&local_30);
  pvVar2 = operator_new(10000);
  FUN_00001280(pvVar2,0x2026cafe);
  (*DAT_0000c0f0)(uVar1,&local_38,pvVar2);
  if (DAT_0000c148 != (code *)0x0) {
    (*DAT_0000c148)(&local_38);
    if (DAT_0000c148 != (code *)0x0) {
      (*DAT_0000c148)(&local_30);
    }
  }
  if (*(long *)PTR____stack_chk_guard_00008028 == local_28) {
    return uVar1;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: FUN_00003564 @ 00003564 (0 ms)

void FUN_00003564(undefined8 param_1,void *param_2)

{
  if (param_2 != (void *)0x0) {
    operator_delete(param_2,10000);
    return;
  }
  return;
}



// Function: FUN_00003578 @ 00003578 (12 ms)

void FUN_00003578(undefined8 param_1,undefined8 param_2,undefined8 param_3,uint param_4,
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
  
  local_58 = *(long *)PTR____stack_chk_guard_00008028;
  local_60 = 0;
  (*DAT_0000c0f8)(&local_60);
  local_68 = 0;
  (*DAT_0000c0f8)(&local_68,"");
  local_70 = 0;
  (*DAT_0000c100)(&local_70,"");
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
  (*DAT_0000c0e0)(DAT_0000c0c8,param_1,&local_298);
  if (DAT_0000c150 != (code *)0x0) {
    (*DAT_0000c150)(&local_70);
  }
  if (DAT_0000c148 != (code *)0x0) {
    (*DAT_0000c148)(&local_68);
    if (DAT_0000c148 != (code *)0x0) {
      (*DAT_0000c148)(&local_60);
    }
  }
  if (*(long *)PTR____stack_chk_guard_00008028 == local_58) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: FUN_00003808 @ 00003808 (3 ms)

void FUN_00003808(undefined8 param_1,undefined8 param_2,undefined8 *param_3,long param_4,
                 undefined8 param_5,undefined4 *param_6)

{
  double dVar1;
  double dVar2;
  undefined4 uVar3;
  float fVar4;
  double local_58;
  
  if (param_4 == 3) {
    if ((DAT_0000c158 + DAT_0000c158 * DAT_0000c158 & 1U) != 0) {
      DAT_0000c168 = DAT_0000c168 ^ 0xa4a7490c9e189ce1;
    }
    local_58 = 0.0;
    (*DAT_0000c140)(&local_58,*param_3);
    dVar1 = local_58;
    local_58 = 0.0;
    (*DAT_0000c140)(&local_58,param_3[1]);
    dVar2 = local_58;
    local_58 = 0.0;
    (*DAT_0000c140)(&local_58,param_3[2]);
    fVar4 = (float)FUN_00001328((float)dVar1,(float)dVar2,(float)local_58,param_2);
    local_58 = (double)fVar4;
    (*DAT_0000c128)(param_5,&local_58);
    uVar3 = 0;
  }
  else {
    uVar3 = 4;
  }
  *param_6 = uVar3;
  return;
}



// Function: FUN_00003914 @ 00003914 (3 ms)

void FUN_00003914(undefined8 param_1,undefined8 param_2,undefined8 *param_3,long param_4,
                 undefined8 param_5,undefined4 *param_6)

{
  uint uVar1;
  ulong uVar2;
  ulong uVar3;
  undefined4 uVar4;
  ulong uVar5;
  ulong local_58;
  
  if (param_4 == 4) {
    uVar1 = DAT_0000c158 ^ 0x5455;
    if ((uVar1 + uVar1 * uVar1 & 1) != 0) {
      DAT_0000c168 = DAT_0000c168 ^ 0x2dd4d255a7f7416f;
    }
    local_58 = 0;
    (*DAT_0000c140)(&local_58,*param_3);
    uVar2 = local_58;
    local_58 = 0;
    (*DAT_0000c140)(&local_58,param_3[1]);
    uVar3 = local_58;
    local_58 = 0;
    (*DAT_0000c138)(&local_58,param_3[2]);
    uVar5 = local_58 & 0xffffffff;
    local_58 = 0;
    (*DAT_0000c140)(&local_58,param_3[3]);
    local_58 = FUN_00001840(uVar2,uVar3,local_58,uVar5);
    (*DAT_0000c128)(param_5,&local_58);
    uVar4 = 0;
  }
  else {
    uVar4 = 4;
  }
  *param_6 = uVar4;
  return;
}



// Function: FUN_00003a38 @ 00003a38 (2 ms)

void FUN_00003a38(undefined8 param_1,undefined8 param_2,undefined8 *param_3,long param_4,
                 undefined8 param_5,undefined4 *param_6)

{
  int iVar1;
  undefined4 uVar2;
  ulong uVar3;
  ulong uVar4;
  ulong local_48;
  
  if (param_4 == 3) {
    if ((DAT_0000c158 + DAT_0000c158 * DAT_0000c158 & 1U) != 0) {
      DAT_0000c168 = DAT_0000c168 ^ 0x2f1a46e218da4f88;
    }
    local_48 = 0;
    (*DAT_0000c138)(&local_48,*param_3);
    uVar3 = local_48 & 0xffffffff;
    local_48 = 0;
    (*DAT_0000c138)(&local_48,param_3[1]);
    uVar4 = local_48 & 0xffffffff;
    local_48 = 0;
    (*DAT_0000c138)(&local_48,param_3[2]);
    iVar1 = FUN_00001b94(uVar3,uVar4,local_48 & 0xffffffff);
    local_48 = (ulong)iVar1;
    (*DAT_0000c120)(param_5,&local_48);
    uVar2 = 0;
  }
  else {
    uVar2 = 4;
  }
  *param_6 = uVar2;
  return;
}



// Function: FUN_00003b30 @ 00003b30 (4 ms)

void FUN_00003b30(undefined8 param_1,undefined8 param_2,undefined8 *param_3,long param_4,
                 undefined8 param_5,undefined4 *param_6)

{
  ulong uVar1;
  ulong uVar2;
  ulong uVar3;
  undefined8 local_98;
  ulong local_90 [9];
  long local_48;
  
  local_48 = *(long *)PTR____stack_chk_guard_00008028;
  if (param_4 == 3) {
    local_90[0] = 0;
    (*DAT_0000c138)(local_90,*param_3);
    uVar2 = local_90[0] & 0xffffffff;
    local_90[0] = 0;
    (*DAT_0000c138)(local_90,param_3[1]);
    uVar3 = local_90[0] & 0xffffffff;
    local_90[0] = 0;
    (*DAT_0000c138)(local_90,param_3[2]);
    uVar1 = local_90[0] & 0xffffffff;
    local_90[5] = 0;
    local_90[4] = 0;
    local_90[7] = 0;
    local_90[6] = 0;
    local_90[1] = 0;
    local_90[0] = 0;
    local_90[3] = 0;
    local_90[2] = 0;
    FUN_000023e0(uVar2,uVar3,uVar1,local_90,0x40);
    local_98 = 0;
    (*DAT_0000c100)(&local_98,local_90);
    (*DAT_0000c130)(param_5,&local_98);
    *param_6 = 0;
    if (DAT_0000c150 != (code *)0x0) {
      (*DAT_0000c150)(&local_98);
    }
  }
  else {
    *param_6 = 4;
  }
  if (*(long *)PTR____stack_chk_guard_00008028 == local_48) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  ___stack_chk_fail();
}



// Function: FUN_00003c80 @ 00003c80 (2 ms)

void FUN_00003c80(undefined8 param_1,undefined8 param_2,uint param_3,int param_4,char *param_5)

{
  byte bVar1;
  byte *pbVar2;
  ulong uVar3;
  int iVar4;
  undefined1 auVar5 [12];
  
  if ((DAT_0000c158 + DAT_0000c158 * DAT_0000c158 & 1) != 0) {
    DAT_0000c168 = DAT_0000c168 ^ 0x951694fac368325d;
  }
  ___cxa_begin_catch();
  auVar5 = std::terminate();
  pbVar2 = auVar5._0_8_;
  if (*param_5 != '\0') {
    return;
  }
  param_3 = DAT_0000c158 ^ param_3;
  iVar4 = 1;
  uVar3 = (ulong)auVar5._8_4_;
  do {
    bVar1 = *pbVar2;
    *pbVar2 = bVar1 ^ (byte)param_3;
    pbVar2 = pbVar2 + 1;
    param_3 = iVar4 + param_4 * (uint)bVar1;
    iVar4 = iVar4 + 1;
    uVar3 = uVar3 - 1;
  } while (uVar3 != 0);
  *param_5 = '\x01';
  return;
}



// Function: FUN_00003cc0 @ 00003cc0 (1 ms)

void FUN_00003cc0(byte *param_1,uint param_2,uint param_3,int param_4,char *param_5)

{
  byte bVar1;
  ulong uVar2;
  int iVar3;
  
  if (*param_5 != '\0') {
    return;
  }
  param_3 = DAT_0000c158 ^ param_3;
  iVar3 = 1;
  uVar2 = (ulong)param_2;
  do {
    bVar1 = *param_1;
    *param_1 = bVar1 ^ (byte)param_3;
    param_1 = param_1 + 1;
    param_3 = iVar3 + param_4 * (uint)bVar1;
    iVar3 = iVar3 + 1;
    uVar2 = uVar2 - 1;
  } while (uVar2 != 0);
  *param_5 = '\x01';
  return;
}



// Function: FUN_00003d10 @ 00003d10 (0 ms)

void FUN_00003d10(void)

{
  DAT_0000c168 = (ulong)DAT_0000c158 * -0x6b130953baf87b13 ^ 0x1fc75f55ef173de5;
  DAT_0000c170 = DAT_0000c158 * -0xa1a5363 ^ 0x125d7c0f;
  return;
}



// Function: __Unwind_Resume @ 00003d6c (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void __Unwind_Resume(_Unwind_Exception *exception_object)

{
                    /* WARNING: Could not recover jumptable at 0x00003d74. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR___Unwind_Resume_00008018)();
  return;
}



// Function: terminate @ 00003d78 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */
/* std::terminate() */

void std::terminate(void)

{
                    /* WARNING: Could not recover jumptable at 0x00003d80. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR_terminate_00008000)();
  return;
}



// Function: operator.delete @ 00003d84 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */
/* operator delete(void*, unsigned long) */

void operator_delete(void *param_1,ulong param_2)

{
                    /* WARNING: Could not recover jumptable at 0x00003d8c. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR_operator_delete_00008040)();
  return;
}



// Function: operator.new @ 00003d90 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */
/* operator new(unsigned long) */

void * operator_new(ulong param_1)

{
  void *pvVar1;
  
                    /* WARNING: Could not recover jumptable at 0x00003d98. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  pvVar1 = (void *)(*(code *)PTR_operator_new_00008048)();
  return pvVar1;
}



// Function: ___cxa_begin_catch @ 00003d9c (0 ms)

void ___cxa_begin_catch(void)

{
                    /* WARNING: Could not recover jumptable at 0x00003da4. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR____cxa_begin_catch_00008008)();
  return;
}



// Function: ___stack_chk_fail @ 00003da8 (0 ms)

void ___stack_chk_fail(void)

{
                    /* WARNING: Could not recover jumptable at 0x00003db0. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR____stack_chk_fail_00008020)();
  return;
}



// Function: _bzero @ 00003db4 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

void _bzero(void *param_1,size_t param_2)

{
                    /* WARNING: Could not recover jumptable at 0x00003dbc. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  (*(code *)PTR__bzero_00008030)();
  return;
}



// Function: _strlen @ 00003dc0 (0 ms)

/* WARNING: Unknown calling convention -- yet parameter storage is locked */

size_t _strlen(char *param_1)

{
  size_t sVar1;
  
                    /* WARNING: Could not recover jumptable at 0x00003dc8. Too many branches */
                    /* WARNING: Treating indirect jump as call */
  sVar1 = (*(code *)PTR__strlen_00008038)();
  return sVar1;
}



