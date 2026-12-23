/* Ghidra Headless Decompilation: module-1.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: rc @ ram:80000045 (23 ms)

undefined4 export::rc(uint param1)

{
  uint uVar1;
  uint uVar2;
  byte *pbVar3;
  
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  if ((param1 * (param1 + 1) & 1) == 0) {
    uVar1 = bRam00000000 ^ 0xa4 ^ param1;
    uVar2 = (uint)bRam00000001;
    for (pbVar3 = (byte *)0x0; pbVar3 < (byte *)0x3e1; pbVar3 = pbVar3 + 1) {
      *pbVar3 = pbVar3[2] ^ (byte)uVar1;
      uVar1 = (uint)pbVar3[2] * (uVar2 ^ 0xc4 ^ param1 >> 1 & 0xff) + ((uint)pbVar3 & 0x1f) + 1;
    }
    uVar2 = 0x66d78557;
    for (pbVar3 = &DAT_ram_00000004; pbVar3 < (byte *)0x3e1; pbVar3 = pbVar3 + 1) {
      uVar2 = (uVar2 ^ *pbVar3) * -0x1b41f42b;
    }
    if (uVar2 == ((uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8
                 | (uint)bRam00000003)) {
      global_1 = (ulonglong)param1 * 0x88b446d037e920b ^ 0x6e47b483eff5be9e;
      return 1;
    }
    return 0;
  }
  return 0;
}



// Function: of @ ram:80000155 (3 ms)

uint export::of(undefined4 param1,undefined4 param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if (((char)param2 * ((char)param2 + '\x01') & 1U) == 0) {
    return (uint)(byte)((byte)param1 ^ (char)param2 * '\'' + 0x97U);
  }
  return 0;
}



