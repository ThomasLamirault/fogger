/* Ghidra Headless Decompilation: module-1.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: zd @ ram:80000045 (35 ms)

undefined4 export::zd(uint param1)

{
  uint uVar1;
  uint uVar2;
  byte *pbVar3;
  
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  if ((param1 * (param1 + 1) & 1) == 0) {
    uVar1 = bRam00000000 ^ 0x79 ^ param1;
    uVar2 = (uint)bRam00000001;
    for (pbVar3 = (byte *)0x0; pbVar3 < (byte *)0x3ed; pbVar3 = pbVar3 + 1) {
      *pbVar3 = pbVar3[2] ^ (byte)uVar1;
      uVar1 = (uint)pbVar3[2] * (uVar2 ^ 0xc3 ^ param1 >> 1 & 0xff) + ((uint)pbVar3 & 0x1f) + 1;
    }
    uVar2 = 0xe98fd71f;
    for (pbVar3 = &DAT_ram_00000004; pbVar3 < (byte *)0x3ed; pbVar3 = pbVar3 + 1) {
      uVar2 = (uVar2 ^ *pbVar3) * -0x9c5defd;
    }
    if (uVar2 == ((uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8
                 | (uint)bRam00000003)) {
      global_1 = (ulonglong)param1 * 0x51e2a863a92acad9 ^ 0x950dd3f7feb5a1ef;
      return 1;
    }
    return 0;
  }
  return 0;
}



// Function: ay @ ram:80000156 (3 ms)

uint export::ay(undefined4 param1,undefined4 param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if (((char)param2 * ((char)param2 + '\x01') & 1U) == 0) {
    return (uint)(byte)((byte)param1 ^ (char)param2 * '+' + 0x2fU);
  }
  return 0;
}



