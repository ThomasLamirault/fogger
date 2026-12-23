/* Ghidra Headless Decompilation: module-0.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: kx @ ram:80000052 (25 ms)

undefined4 export::kx(uint param1)

{
  int iVar1;
  uint uVar2;
  uint uVar3;
  byte *pbVar4;
  uint uVar5;
  uint uVar6;
  uint uVar7;
  uint uVar8;
  
  pbVar4 = (byte *)0x0;
  uVar5 = 0;
  uVar6 = 0;
  uVar3 = 0;
  uVar7 = 0;
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  uVar2 = 0x6990218;
  while( true ) {
    while( true ) {
      for (; iVar1 = (uVar2 ^ 0x88e71ce5) * -0x445ee31b, iVar1 == -0x71ad9baf; uVar2 = uVar2 ^ uVar8
          ) {
        uVar8 = 0x25353c4c;
        if ((param1 * (param1 + 1) & 1) != 0) {
          uVar8 = 0x2a69ff39;
        }
      }
      if (iVar1 != -0x71ad9bae) break;
      for (; pbVar4 < (byte *)0x316; pbVar4 = pbVar4 + 1) {
        uVar3 = (uVar3 ^ *pbVar4) * 0xc9cd927;
      }
      uVar8 = 0x955ff3d;
      if (uVar3 == uVar7) {
        uVar8 = 0x27cf3c74;
      }
      uVar2 = uVar2 ^ uVar8;
    }
    if (iVar1 == -0x71ad9bad) break;
    if (iVar1 == -0x71ad9bac) {
      uVar3 = (uVar3 ^ 0xa3bb2b7e) * -0x3d1c979d;
      uVar2 = uVar2 ^ 0x38f34113;
    }
    else if (iVar1 == -0x71ad9bab) {
      uVar5 = (bRam00000000 ^ 0x65 ^ param1) & 0xff;
      uVar6 = bRam00000001 ^ 0x6c ^ param1 >> 1 & 0xff;
      pbVar4 = (byte *)0x0;
      uVar2 = uVar2 ^ 0x12fa863a;
    }
    else {
      if (iVar1 == -0x71ad9baa) {
        global_1 = (ulonglong)param1 * -0x7a787125bb65791 ^ 0x2fb86fdf11a52b57;
        return 1;
      }
      if (iVar1 == -0x71ad9ba9) {
        for (; pbVar4 < (byte *)0x316; pbVar4 = pbVar4 + 1) {
          uVar3 = pbVar4[2] ^ uVar5;
          *pbVar4 = (byte)uVar3;
          uVar5 = pbVar4[2] * uVar6 + ((uint)pbVar4 & 0x1f) + 1 & 0xff;
        }
        uVar2 = uVar2 ^ 0x795541f3;
      }
      else {
        if (iVar1 != -0x71ad9ba8) {
          do {
            halt_trap();
          } while( true );
        }
        uVar7 = (uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8 |
                (uint)bRam00000003;
        uVar3 = 0x4206de03;
        pbVar4 = (byte *)0x4;
        uVar2 = uVar2 ^ 0x5555ba92;
      }
    }
  }
  return 0;
}



// Function: ls @ ram:8000021b (3 ms)

uint export::ls(uint param1,int param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if ((param2 * (param2 + 1) & 1U) == 0) {
    return (param1 ^ ((uint)global_1 ^ 0x18a39ae8) +
                     param2 * ((uint)(global_1 >> 0x11) ^ 0x570a0c68) & 0xff) & 0xff;
  }
  return 0;
}



// Function: bn @ ram:8000025d (10 ms)

/* WARNING: Removing unreachable block (ram,0x8000044a) */

double export::bn(double param1,double param2,double param3)

{
  int iVar1;
  uint uVar2;
  double dVar3;
  double dVar4;
  double dVar5;
  double dVar6;
  double dVar7;
  double dVar8;
  
  dVar7 = 0.0;
  dVar3 = 0.0;
  dVar6 = 0.0;
  dVar8 = 0.0;
  dVar5 = 0.0;
  dVar4 = 0.0;
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  uVar2 = 0x1845aabf;
  while( true ) {
    while( true ) {
      while( true ) {
        while( true ) {
          while( true ) {
            while( true ) {
              while( true ) {
                while( true ) {
                  while( true ) {
                    for (; iVar1 = (uVar2 ^ (int)&stack0x00000000 * -0x792e3697 ^ 0x625aef40U) *
                                   -0x7b64322f, iVar1 == 0x4206e46e; uVar2 = uVar2 ^ 0xeaf6053a) {
                      dVar3 = (dVar7 - param1) / dVar7;
                    }
                    if (iVar1 != 0x4206e46f) break;
                    uVar2 = uVar2 ^ 0x1b4b01ed;
                  }
                  if (iVar1 != 0x4206e470) break;
                  dVar4 = (double)(global_1 ^ 0x11a2ae1418a39aa9);
                  uVar2 = uVar2 ^ 0x6c2abeb7;
                }
                if (iVar1 != 0x4206e471) break;
                uVar2 = uVar2 ^ 0xffcd07af;
              }
              if (iVar1 != 0x4206e472) break;
              dVar4 = dVar5;
              if (dVar5 <= (double)(global_1 ^ 0x11a2ae1418a39aa9)) {
                dVar4 = (double)(global_1 ^ 0x2e52ae1418a39aa9);
              }
              uVar2 = uVar2 ^ 0x88ade815;
            }
            if (iVar1 != 0x4206e473) break;
            dVar5 = dVar5 + (double)(global_1 ^ 0x5193ae1418a39aa9);
            uVar2 = uVar2 ^ 0xd1bc54d1;
          }
          if (iVar1 != 0x4206e474) break;
          dVar6 = FLOOR(dVar3 * (param2 * (double)(global_1 ^ 0x5190ae1418a39aa9) +
                                (double)(global_1 ^ 0x519aae1418a39aa9)));
          uVar2 = uVar2 ^ 0x87deb81d;
        }
        if (iVar1 != 0x4206e475) break;
        uVar2 = uVar2 ^ 0x52446df3;
      }
      if (iVar1 != 0x4206e476) break;
      dVar7 = (double)(global_1 ^ 0x2e58c8727ec5fccf);
      uVar2 = uVar2 ^ 0x89b2b837;
    }
    if (iVar1 == 0x4206e477) break;
    if (iVar1 == 0x4206e478) {
      dVar5 = dVar6 - dVar8;
      uVar2 = uVar2 ^ 0x41a13cc7;
    }
    else {
      if (iVar1 != 0x4206e479) {
        do {
          halt_trap();
        } while( true );
      }
      dVar8 = FLOOR(param3 * (double)(global_1 ^ 0x2e784f53b6b7e048));
      uVar2 = uVar2 ^ 0x7ecc6cd1;
    }
  }
  return dVar4;
}



