/* Ghidra Headless Decompilation: module-0.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: aw @ ram:80000052 (18 ms)

undefined4 export::aw(uint param1)

{
  uint uVar1;
  uint uVar2;
  byte *pbVar3;
  
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  if ((param1 * (param1 + 1) & 1) == 0) {
    uVar1 = bRam00000000 ^ 0x65 ^ param1;
    uVar2 = (uint)bRam00000001;
    for (pbVar3 = (byte *)0x0; pbVar3 < (byte *)0x314; pbVar3 = pbVar3 + 1) {
      *pbVar3 = pbVar3[2] ^ (byte)uVar1;
      uVar1 = (uint)pbVar3[2] * (uVar2 ^ 0x6c ^ param1 >> 1 & 0xff) + ((uint)pbVar3 & 0x1f) + 1;
    }
    uVar2 = 0x4206de03;
    for (pbVar3 = &DAT_ram_00000004; pbVar3 < (byte *)0x314; pbVar3 = pbVar3 + 1) {
      uVar2 = (uVar2 ^ *pbVar3) * 0xc9cd927;
    }
    if (uVar2 == ((uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8
                 | (uint)bRam00000003)) {
      global_1 = (ulonglong)param1 * -0x7a787125bb65791 ^ 0x2fb86fdf11a52b57;
      return 1;
    }
    return 0;
  }
  return 0;
}



// Function: rt @ ram:80000161 (2 ms)

uint export::rt(undefined4 param1,undefined4 param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if (((char)param2 * ((char)param2 + '\x01') & 1U) == 0) {
    return (uint)(byte)((byte)param1 ^ (char)param2 * '9' + 0x41U);
  }
  return 0;
}



// Function: bn @ ram:80000191 (4 ms)

/* WARNING: Removing unreachable block (ram,0x80000255) */
/* WARNING: Removing unreachable block (ram,0x800001b8) */

double export::bn(double param1,double param2,double param3)

{
  double dVar1;
  
  if (&stack0x00000000 != (undefined1 *)0x0) {
    dVar1 = FLOOR((((double)(global_1 ^ 0x2e58c8727ec5fccf) - param1) /
                  (double)(global_1 ^ 0x2e58c8727ec5fccf)) *
                  (param2 * (double)(global_1 ^ 0x5190ae1418a39aa9) +
                  (double)(global_1 ^ 0x519aae1418a39aa9))) -
            FLOOR(param3 * (double)(global_1 ^ 0x2e784f53b6b7e048));
    if (dVar1 <= (double)(global_1 ^ 0x11a2ae1418a39aa9)) {
      dVar1 = (double)(global_1 ^ 0x2e52ae1418a39aa9);
    }
    return dVar1;
  }
  do {
    halt_trap();
  } while( true );
}



