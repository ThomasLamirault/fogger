/* Ghidra Headless Decompilation: module-0.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: ea @ ram:80000066 (29 ms)

undefined4 export::ea(uint param1)

{
  uint uVar1;
  uint uVar2;
  byte *pbVar3;
  
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  if ((param1 * (param1 + 1) & 1) == 0) {
    uVar1 = bRam00000000 ^ 0x5a ^ param1;
    uVar2 = (uint)bRam00000001;
    for (pbVar3 = (byte *)0x0; pbVar3 < (byte *)0x1d9; pbVar3 = pbVar3 + 1) {
      *pbVar3 = pbVar3[2] ^ (byte)uVar1;
      uVar1 = (uint)pbVar3[2] * (uVar2 ^ 0x81 ^ param1 >> 1 & 0xff) + ((uint)pbVar3 & 0x1f) + 1;
    }
    uVar2 = 0x896a70b3;
    for (pbVar3 = &DAT_ram_00000004; pbVar3 < (byte *)0x1d9; pbVar3 = pbVar3 + 1) {
      uVar2 = (uVar2 ^ *pbVar3) * -0x3c9d0b8b;
    }
    if (uVar2 == ((uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8
                 | (uint)bRam00000003)) {
      global_1 = (ulonglong)param1 * -0x4b77a8a7e7f1d90b ^ 0xb76ad3901317364;
      return 1;
    }
    return 0;
  }
  return 0;
}



// Function: tu @ ram:80000176 (3 ms)

uint export::tu(undefined4 param1,undefined4 param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if (((char)param2 * ((char)param2 + '\x01') & 1U) == 0) {
    return (uint)(byte)((byte)param1 ^ (char)param2 * '7' + 0x9eU);
  }
  return 0;
}



// Function: vb @ ram:800001a6 (6 ms)

/* WARNING: Removing unreachable block (ram,0x800001f5) */
/* WARNING: Removing unreachable block (ram,0x80000215) */
/* WARNING: Removing unreachable block (ram,0x80000213) */
/* WARNING: Removing unreachable block (ram,0x80000241) */

double export::vb(double param1,double param2,double param3,double param4)

{
  double dVar1;
  double dVar2;
  
  if (&stack0x00000000 != (undefined1 *)0x0) {
    if ((double)(global_1 ^ 0x1cc232827b3ad20d) < param3) {
      dVar1 = (double)(global_1 ^ 0x233854e41d5cb46b);
    }
    else {
      dVar1 = (double)(global_1 ^ 0x233232827b3ad20d);
    }
    dVar2 = param4 - (double)(global_1 ^ 0x233232827b3ad20d);
    if ((double)(global_1 ^ 0x5ce632827b3ad20d) <= dVar2) {
      dVar2 = (double)(global_1 ^ 0x5ce632827b3ad20d);
    }
    dVar1 = FLOOR(param1 * (double)(global_1 ^ 0x233232827b3ad20d) * dVar1 *
                  ((double)(global_1 ^ 0x233232827b3ad20d) +
                  dVar2 * (double)(global_1 ^ 0x235c8ad390bfccb5)));
    if (dVar1 <= (double)(global_1 ^ 0x233232827b3ad20d)) {
      dVar1 = (double)(global_1 ^ 0x233232827b3ad20d);
    }
    return dVar1;
  }
  do {
    halt_trap();
  } while( true );
}



// Function: ux @ ram:8000031f (5 ms)

/* WARNING: Removing unreachable block (ram,0x80000357) */
/* WARNING: Removing unreachable block (ram,0x80000387) */

double export::ux(double param1,double param2,double param3,double param4)

{
  double dVar1;
  
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if ((double)(global_1 ^ 0x5cea32827b3ad20d) < param2) {
    param2 = (double)(global_1 ^ 0x5cea32827b3ad20d);
  }
  if ((double)(global_1 ^ 0x1cc232827b3ad20d) < param3) {
    dVar1 = (double)(global_1 ^ 0x233a32827b3ad20d);
  }
  else {
    dVar1 = (double)(global_1 ^ 0x233232827b3ad20d);
  }
  return FLOOR((double)(global_1 ^ 0x5c9b32827b3ad20d) *
               ((double)(global_1 ^ 0x233232827b3ad20d) +
               param2 * (double)(global_1 ^ 0x230101b14809e13e)) * dVar1 *
               ((double)(global_1 ^ 0x233232827b3ad20d) +
               (param4 - (double)(global_1 ^ 0x233232827b3ad20d)) *
               (double)(global_1 ^ 0x237bab1be2a34b97)));
}



// Function: ek @ ram:8000048f (6 ms)

/* WARNING: Removing unreachable block (ram,0x80000617) */
/* WARNING: Removing unreachable block (ram,0x80000646) */
/* WARNING: Removing unreachable block (ram,0x80000647) */
/* WARNING: Removing unreachable block (ram,0x8000057d) */

double export::ek(double param1,double param2,double param3)

{
  double dVar1;
  double dVar2;
  
  if (&stack0x00000000 != (undefined1 *)0x0) {
    dVar1 = (double)((uint)(longlong)
                           ((double)((int)(longlong)
                                          (param1 + (double)(global_1 ^ 0x5cde32827b3ad20d)) *
                                    (int)(longlong)(double)(global_1 ^ 0x5dfb548f7b3ad20d)) +
                           (double)((int)(longlong)
                                         (param2 + (double)(global_1 ^ 0x5cca32827b3ad20d)) *
                                   (int)(longlong)(double)(global_1 ^ 0x5d0c05fbd4bad20d))) >>
                    ((uint)(longlong)(double)(global_1 ^ 0x1cc232827b3ad20d) & 0x1f));
    dVar2 = dVar1 / (double)(global_1 ^ 0x5c9b32827b3ad20d);
    if (0.0 <= dVar2) {
      dVar2 = FLOOR(dVar2);
    }
    else {
      dVar2 = CEIL(dVar2);
    }
    dVar1 = (double)((uint)(longlong)
                           (param1 * (double)(global_1 ^ 0x5cca32827b3ad20d) +
                            param2 * (double)(global_1 ^ 0x5cd632827b3ad20d) +
                           (dVar1 - dVar2 * (double)(global_1 ^ 0x5c9b32827b3ad20d))) >>
                    ((uint)(longlong)(double)(global_1 ^ 0x1cc232827b3ad20d) & 0x1f));
    dVar2 = dVar1 / (double)(global_1 ^ 0x5cd232827b3ad20d);
    if (0.0 <= dVar2) {
      dVar2 = FLOOR(dVar2);
    }
    else {
      dVar2 = CEIL(dVar2);
    }
    return (double)(global_1 ^ 0x233232827b3ad20d) +
           (dVar1 - dVar2 * (double)(global_1 ^ 0x5cd232827b3ad20d));
  }
  do {
    halt_trap();
  } while( true );
}



