/* Ghidra Headless Decompilation: module-0.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: ev @ ram:80000066 (44 ms)

undefined4 export::ev(uint param1)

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
  uVar3 = 0;
  uVar5 = 0;
  uVar8 = 0;
  uVar6 = 0;
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  uVar2 = 0x66b89ef5;
  while( true ) {
    while( true ) {
      while( true ) {
        while( true ) {
          while( true ) {
            while( true ) {
              iVar1 = (uVar2 ^ 0x29875dd0) * 0xd3fe731;
              if (iVar1 == -0x649a42ec) {
                return 0;
              }
              if (iVar1 != -0x649a42eb) break;
              uVar7 = 0x654c25e2;
              if ((param1 * (param1 + 1) & 1) != 0) {
                uVar7 = 0x4a97c94c;
              }
              uVar2 = uVar2 ^ uVar7;
            }
            if (iVar1 != -0x649a42ea) break;
            for (; pbVar4 < (byte *)0x1e4; pbVar4 = pbVar4 + 1) {
              uVar8 = pbVar4[2] ^ uVar3;
              *pbVar4 = (byte)uVar8;
              uVar3 = pbVar4[2] * uVar5 + ((uint)pbVar4 & 0x1f) + 1 & 0xff;
            }
            uVar2 = uVar2 ^ 0x24d42c6e;
          }
          if (iVar1 != -0x649a42e9) break;
          uVar3 = (bRam00000000 ^ 0x5a ^ param1) & 0xff;
          uVar5 = bRam00000001 ^ 0x81 ^ param1 >> 1 & 0xff;
          pbVar4 = (byte *)0x0;
          uVar2 = uVar2 ^ 0x96aa3231;
        }
        if (iVar1 != -0x649a42e8) break;
        uVar6 = (uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8 |
                (uint)bRam00000003;
        uVar8 = 0x896a70b3;
        pbVar4 = (byte *)0x4;
        uVar2 = uVar2 ^ 0x78d1d693;
      }
      if (iVar1 != -0x649a42e7) break;
      uVar8 = (uVar8 ^ 0xb1bd0108) * 0x7c21cacf;
      uVar2 = uVar2 ^ 0xe40dbb3d;
    }
    if (iVar1 == -0x649a42e6) break;
    if (iVar1 != -0x649a42e5) {
      do {
        halt_trap();
      } while( true );
    }
    for (; pbVar4 < (byte *)0x1e4; pbVar4 = pbVar4 + 1) {
      uVar8 = (uVar8 ^ *pbVar4) * -0x3c9d0b8b;
    }
    uVar7 = 0x1799f5f;
    if (uVar8 == uVar6) {
      uVar7 = 0x939e3231;
    }
    uVar2 = uVar2 ^ uVar7;
  }
  global_1 = (ulonglong)param1 * -0x4b77a8a7e7f1d90b ^ 0xb76ad3901317364;
  return 1;
}



// Function: vt @ ram:80000230 (3 ms)

uint export::vt(uint param1,int param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if ((param2 * (param2 + 1) & 1U) == 0) {
    return (param1 ^ ((uint)global_1 ^ 0x7b3ad293) +
                     param2 * ((uint)(global_1 >> 0x11) ^ 0x19413daa) & 0xff) & 0xff;
  }
  return 0;
}



// Function: vb @ ram:80000272 (12 ms)

/* WARNING: Removing unreachable block (ram,0x800003ff) */

double export::vb(double param1,double param2,double param3,double param4)

{
  int iVar1;
  uint uVar2;
  double dVar3;
  double dVar4;
  double dVar5;
  double dVar6;
  double dVar7;
  double dVar8;
  double dVar9;
  
  dVar6 = 0.0;
  dVar8 = 0.0;
  dVar3 = 0.0;
  dVar7 = 0.0;
  dVar4 = 0.0;
  dVar9 = 0.0;
  dVar5 = 0.0;
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  uVar2 = 0x98e759d1;
  while( true ) {
    while( true ) {
      while( true ) {
        while( true ) {
          for (; iVar1 = (uVar2 ^ (int)&stack0x00000000 * -0x2ba7de6d ^ 0x4b6c02e9U) * 0x1ea21a53,
              iVar1 == -0x51c3dc94; uVar2 = uVar2 ^ 0xf3ea7158) {
          }
          if (iVar1 != -0x51c3dc93) break;
          if (dVar8 < dVar7) {
            dVar3 = (double)(global_1 ^ 0x233232827b3ad20d) - dVar8;
          }
          else {
            dVar3 = (double)(global_1 ^ 0x233232827b3ad20d) - dVar7;
          }
          uVar2 = uVar2 ^ 0x6f55e25;
        }
        if (iVar1 != -0x51c3dc92) break;
        if ((double)(global_1 ^ 0x1cc232827b3ad20d) < param3) {
          dVar4 = (double)(global_1 ^ 0x233854e41d5cb46b);
        }
        else {
          dVar4 = (double)(global_1 ^ 0x233232827b3ad20d);
        }
        uVar2 = uVar2 ^ 0xe506237b;
      }
      if (iVar1 != -0x51c3dc91) break;
      dVar5 = FLOOR(param1 * dVar3 * dVar4 * dVar9);
      if (dVar5 <= (double)(global_1 ^ 0x233232827b3ad20d)) {
        dVar5 = (double)(global_1 ^ 0x233232827b3ad20d);
      }
      uVar2 = uVar2 ^ 0xfe3f4625;
    }
    if (iVar1 == -0x51c3dc90) break;
    if (iVar1 == -0x51c3dc8f) {
      dVar6 = (double)(global_1 ^ 0x5cef32827b3ad20d);
      uVar2 = uVar2 ^ 0x2306e159;
    }
    else if (iVar1 == -0x51c3dc8e) {
      uVar2 = uVar2 ^ 0xfbcb799c;
    }
    else if (iVar1 == -0x51c3dc8d) {
      dVar9 = param4 - (double)(global_1 ^ 0x233232827b3ad20d);
      if ((double)(global_1 ^ 0x5ce632827b3ad20d) <= dVar9) {
        dVar9 = (double)(global_1 ^ 0x5ce632827b3ad20d);
      }
      dVar9 = (double)(global_1 ^ 0x233232827b3ad20d) +
              dVar9 * (double)(global_1 ^ 0x235c8ad390bfccb5);
      uVar2 = uVar2 ^ 0xef54e894;
    }
    else if (iVar1 == -0x51c3dc8c) {
      dVar7 = (param2 - dVar6) * (double)(global_1 ^ 0x23505c15f6750d36);
      uVar2 = uVar2 ^ 0xe9a5bb03;
    }
    else if (iVar1 == -0x51c3dc8b) {
      dVar3 = (double)(global_1 ^ 0x233232827b3ad20d);
      uVar2 = uVar2 ^ 0x12a8d691;
    }
    else {
      if (iVar1 != -0x51c3dc8a) {
        do {
          halt_trap();
        } while( true );
      }
      dVar8 = (double)(global_1 ^ 0x2320bdde53cf1082);
      uVar2 = uVar2 ^ 0x3bddf9e5;
    }
  }
  return dVar5;
}



// Function: bv @ ram:800004ec (9 ms)

/* WARNING: Removing unreachable block (ram,0x8000067f) */

double export::bv(double param1,double param2,double param3,double param4)

{
  double dVar1;
  int iVar2;
  uint uVar3;
  double dVar4;
  double dVar5;
  double dVar6;
  
  dVar4 = 0.0;
  dVar1 = 0.0;
  dVar5 = 0.0;
  dVar6 = 0.0;
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  uVar3 = 0x698ea8f3;
  while( true ) {
    while( true ) {
      while( true ) {
        while( true ) {
          while( true ) {
            while( true ) {
              while( true ) {
                while( true ) {
                  while( true ) {
                    while( true ) {
                      iVar2 = (uVar3 ^ (int)&stack0x00000000 * -0x1f6b59a5 ^ 0x4cccba4eU) *
                              -0x2071ff31;
                      if (iVar2 == -0x55cfba0d) {
                        return dVar6;
                      }
                      if (iVar2 != -0x55cfba0c) break;
                      uVar3 = uVar3 ^ 0x90748bf;
                    }
                    if (iVar2 != -0x55cfba0b) break;
                    uVar3 = uVar3 ^ 0x69754bf;
                  }
                  if (iVar2 != -0x55cfba0a) break;
                  dVar4 = (double)(global_1 ^ 0x5cb632827b3ad20d);
                  uVar3 = uVar3 ^ 0x5de5d6e;
                }
                if (iVar2 != -0x55cfba09) break;
                dVar1 = param2;
                if ((double)(global_1 ^ 0x5cea32827b3ad20d) < param2) {
                  dVar1 = (double)(global_1 ^ 0x5cea32827b3ad20d);
                }
                uVar3 = uVar3 ^ 0x7c90ad1;
              }
              if (iVar2 != -0x55cfba08) break;
              dVar5 = (double)(global_1 ^ 0x233232827b3ad20d) +
                      dVar1 * (double)(global_1 ^ 0x230101b14809e13e);
              uVar3 = uVar3 ^ 0x2d5139d;
            }
            if (iVar2 != -0x55cfba07) break;
            dVar4 = (double)(global_1 ^ 0x5ca632827b3ad20d);
            uVar3 = uVar3 ^ 0x68e0cee;
          }
          if (iVar2 != -0x55cfba06) break;
          dVar4 = (double)(global_1 ^ 0x5c9b32827b3ad20d);
          uVar3 = uVar3 ^ 0x4fa3b2a;
        }
        if (iVar2 != -0x55cfba05) break;
        if ((double)(global_1 ^ 0x1cc232827b3ad20d) < param3) {
          dVar6 = (double)(global_1 ^ 0x233a32827b3ad20d);
        }
        else {
          dVar6 = (double)(global_1 ^ 0x233232827b3ad20d);
        }
        dVar6 = FLOOR(dVar4 * dVar5 * dVar6 *
                      ((double)(global_1 ^ 0x233232827b3ad20d) +
                      (param4 - (double)(global_1 ^ 0x233232827b3ad20d)) *
                      (double)(global_1 ^ 0x237bab1be2a34b97)));
        uVar3 = uVar3 ^ 0x6f83288;
      }
      if (iVar2 != -0x55cfba04) break;
      uVar3 = uVar3 ^ 0x4e5631d;
    }
    if (iVar2 != -0x55cfba03) break;
    uVar3 = uVar3 ^ 0xf4f0637;
  }
  do {
    halt_trap();
  } while( true );
}



// Function: em @ ram:80000759 (9 ms)

/* WARNING: Removing unreachable block (ram,0x80000972) */

double export::em(double param1,double param2,double param3)

{
  int iVar1;
  uint uVar2;
  double dVar3;
  double dVar4;
  double dVar5;
  double dVar6;
  
  dVar3 = 0.0;
  dVar5 = 0.0;
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  uVar2 = 0x886dae17;
  dVar6 = 0.0;
  while( true ) {
    for (; iVar1 = (uVar2 ^ (int)&stack0x00000000 * -0x326e296f ^ 0x5fca093cU) * 0x7628ae83,
        iVar1 == -0x13c761d9; uVar2 = uVar2 ^ 0x27349035) {
      dVar6 = -(double)(global_1 ^ 0x233232827b3ad20d);
    }
    if (iVar1 == -0x13c761d8) break;
    if (iVar1 == -0x13c761d7) {
      uVar2 = uVar2 ^ 0x173ea106;
    }
    else if (iVar1 == -0x13c761d6) {
      uVar2 = uVar2 ^ 0x52b921b6;
      dVar6 = dVar5;
    }
    else if (iVar1 == -0x13c761d5) {
      dVar6 = dVar5 / (double)(global_1 ^ 0x5cd232827b3ad20d);
      if (0.0 <= dVar6) {
        dVar6 = FLOOR(dVar6);
      }
      else {
        dVar6 = CEIL(dVar6);
      }
      dVar6 = (double)(global_1 ^ 0x233232827b3ad20d) +
              (dVar5 - dVar6 * (double)(global_1 ^ 0x5cd232827b3ad20d));
      uVar2 = uVar2 ^ 0x8b82d181;
    }
    else if (iVar1 == -0x13c761d4) {
      uVar2 = uVar2 ^ 0xb657606a;
    }
    else if (iVar1 == -0x13c761d3) {
      uVar2 = uVar2 ^ 0x38d5b0eb;
    }
    else if (iVar1 == -0x13c761d2) {
      dVar3 = (double)((uint)(longlong)
                             ((double)((int)(longlong)
                                            (param1 + (double)(global_1 ^ 0x5cde32827b3ad20d)) *
                                      (int)(longlong)(double)(global_1 ^ 0x5dfb548f7b3ad20d)) +
                             (double)((int)(longlong)
                                           (param2 + (double)(global_1 ^ 0x5cca32827b3ad20d)) *
                                     (int)(longlong)(double)(global_1 ^ 0x5d0c05fbd4bad20d))) >>
                      ((uint)(longlong)(double)(global_1 ^ 0x1cc232827b3ad20d) & 0x1f));
      dVar4 = dVar3 / (double)(global_1 ^ 0x5c9b32827b3ad20d);
      if (0.0 <= dVar4) {
        dVar4 = FLOOR(dVar4);
      }
      else {
        dVar4 = CEIL(dVar4);
      }
      dVar3 = dVar3 - dVar4 * (double)(global_1 ^ 0x5c9b32827b3ad20d);
      uVar2 = uVar2 ^ 0x4c6ad159;
    }
    else if (iVar1 == -0x13c761d1) {
      uVar2 = uVar2 ^ 0x29ef93f5;
    }
    else {
      if (iVar1 != -0x13c761d0) {
        do {
          halt_trap();
        } while( true );
      }
      dVar5 = (double)((uint)(longlong)
                             (param1 * (double)(global_1 ^ 0x5cca32827b3ad20d) +
                              param2 * (double)(global_1 ^ 0x5cd632827b3ad20d) + dVar3) >>
                      ((uint)(longlong)(double)(global_1 ^ 0x1cc232827b3ad20d) & 0x1f));
      dVar4 = dVar5 / (double)(global_1 ^ 0x5cd232827b3ad20d);
      if (0.0 <= dVar4) {
        dVar4 = FLOOR(dVar4);
      }
      else {
        dVar4 = CEIL(dVar4);
      }
      dVar5 = (double)(global_1 ^ 0x233232827b3ad20d) +
              (dVar5 - dVar4 * (double)(global_1 ^ 0x5cd232827b3ad20d));
      uVar2 = uVar2 ^ 0xa352c374;
    }
  }
  return dVar6;
}



