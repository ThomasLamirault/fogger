/* Ghidra Headless Decompilation: module-1.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: zd @ ram:80000045 (23 ms)

undefined4 export::zd(uint param1)

{
  int iVar1;
  uint uVar2;
  uint uVar3;
  uint uVar4;
  uint uVar5;
  byte *pbVar6;
  uint uVar7;
  uint uVar8;
  
  pbVar6 = (byte *)0x0;
  uVar5 = 0;
  uVar7 = 0;
  uVar2 = 0;
  uVar4 = 0;
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  uVar3 = 0x136c8300;
  while( true ) {
    while( true ) {
      while( true ) {
        for (; iVar1 = (uVar3 ^ 0x74cf3dd2) * -0x70b2417b, iVar1 == 0x12dbff16;
            uVar3 = uVar3 ^ 0xbf58a11b) {
          uVar2 = (uVar2 ^ 0x89548393) * -0x3162dea1;
        }
        if (iVar1 != 0x12dbff17) break;
        uVar4 = (uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8 |
                (uint)bRam00000003;
        uVar2 = 0xe98fd71f;
        pbVar6 = (byte *)0x4;
        uVar3 = uVar3 ^ 0x1014cc87;
      }
      if (iVar1 != 0x12dbff18) break;
      for (; pbVar6 < (byte *)0x3ed; pbVar6 = pbVar6 + 1) {
        uVar2 = pbVar6[2] ^ uVar5;
        *pbVar6 = (byte)uVar2;
        uVar5 = pbVar6[2] * uVar7 + ((uint)pbVar6 & 0x1f) + 1 & 0xff;
      }
      uVar3 = uVar3 ^ 0x3ea2b5d3;
    }
    if (iVar1 == 0x12dbff19) break;
    if (iVar1 == 0x12dbff1a) {
      uVar8 = 0x6d68e36b;
      if ((param1 * (param1 + 1) & 1) != 0) {
        uVar8 = 0xe9ba2b4c;
      }
      uVar3 = uVar3 ^ uVar8;
    }
    else {
      if (iVar1 == 0x12dbff1b) {
        global_1 = (ulonglong)param1 * 0x51e2a863a92acad9 ^ 0x950dd3f7feb5a1ef;
        return 1;
      }
      if (iVar1 == 0x12dbff1c) {
        for (; pbVar6 < (byte *)0x3ed; pbVar6 = pbVar6 + 1) {
          uVar2 = (uVar2 ^ *pbVar6) * -0x9c5defd;
        }
        uVar8 = 0xe529e7e9;
        if (uVar2 == uVar4) {
          uVar8 = 0x4a6e9a73;
        }
        uVar3 = uVar3 ^ uVar8;
      }
      else {
        if (iVar1 != 0x12dbff1d) {
          do {
            halt_trap();
          } while( true );
        }
        uVar5 = (bRam00000000 ^ 0x79 ^ param1) & 0xff;
        uVar7 = bRam00000001 ^ 0xc3 ^ param1 >> 1 & 0xff;
        pbVar6 = (byte *)0x0;
        uVar3 = uVar3 ^ 0xf015f781;
      }
    }
  }
  return 0;
}



// Function: ay @ ram:80000211 (3 ms)

uint export::ay(uint param1,int param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if ((param2 * (param2 + 1) & 1U) == 0) {
    return (param1 ^ ((uint)global_1 ^ 0xe2efbdf6) +
                     param2 * ((uint)(global_1 >> 0x11) ^ 0x969e715c) & 0xff) & 0xff;
  }
  return 0;
}



