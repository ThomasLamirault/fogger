/* Ghidra Headless Decompilation: module-1.wasm | Language: Wasm:LE:32:default | Format: WebAssembly */

// Function: rc @ ram:80000045 (27 ms)

undefined4 export::rc(uint param1)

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
  uVar2 = 0;
  uVar3 = 0;
  uVar5 = 0;
  uVar7 = 0;
  if (&stack0x00000000 != (undefined1 *)0x0) {
    return 1;
  }
  uVar4 = 0x9e123750;
  while( true ) {
    while( true ) {
      while( true ) {
        while( true ) {
          while( true ) {
            for (; iVar1 = (uVar4 ^ 0xedcee091) * 0x367b14ad, iVar1 == -0x132c1e9a;
                uVar4 = uVar4 ^ 0xc84f61b6) {
              uVar2 = (bRam00000000 ^ 0xa4 ^ param1) & 0xff;
              uVar3 = bRam00000001 ^ 0xc4 ^ param1 >> 1 & 0xff;
              pbVar6 = (byte *)0x0;
            }
            if (iVar1 != -0x132c1e99) break;
            uVar5 = (uVar5 ^ 0x738002ee) * 0x253529;
            uVar4 = uVar4 ^ 0x5cb2b6b1;
          }
          if (iVar1 != -0x132c1e98) break;
          for (; pbVar6 < (byte *)0x3e1; pbVar6 = pbVar6 + 1) {
            uVar5 = pbVar6[2] ^ uVar2;
            *pbVar6 = (byte)uVar5;
            uVar2 = pbVar6[2] * uVar3 + ((uint)pbVar6 & 0x1f) + 1 & 0xff;
          }
          uVar4 = uVar4 ^ 0x9c3cb725;
        }
        if (iVar1 != -0x132c1e97) break;
        uVar7 = (uint)bRam00000000 << 0x18 | (uint)bRam00000001 << 0x10 | (uint)bRam00000002 << 8 |
                (uint)bRam00000003;
        uVar5 = 0x66d78557;
        pbVar6 = (byte *)0x4;
        uVar4 = uVar4 ^ 0x48cae25a;
      }
      if (iVar1 == -0x132c1e96) {
        return 0;
      }
      if (iVar1 != -0x132c1e95) break;
      for (; pbVar6 < (byte *)0x3e1; pbVar6 = pbVar6 + 1) {
        uVar5 = (uVar5 ^ *pbVar6) * -0x1b41f42b;
      }
      uVar8 = 0xec2f7325;
      if (uVar5 == uVar7) {
        uVar8 = 0xa46491eb;
      }
      uVar4 = uVar4 ^ uVar8;
    }
    if (iVar1 == -0x132c1e94) {
      global_1 = (ulonglong)param1 * 0x88b446d037e920b ^ 0x6e47b483eff5be9e;
      return 1;
    }
    if (iVar1 != -0x132c1e93) break;
    uVar8 = 0xc4c01a7f;
    if ((param1 * (param1 + 1) & 1) != 0) {
      uVar8 = 0x68e4eb22;
    }
    uVar4 = uVar4 ^ uVar8;
  }
  do {
    halt_trap();
  } while( true );
}



// Function: of @ ram:8000020f (3 ms)

uint export::of(uint param1,int param2)

{
  if (&stack0x00000000 == (undefined1 *)0x0) {
    do {
      halt_trap();
    } while( true );
  }
  if ((param2 * (param2 + 1) & 1U) == 0) {
    return (param1 ^ ((uint)global_1 ^ 0x29b3979f) +
                     param2 * ((uint)(global_1 >> 0x11) ^ 0x85ec14fe) & 0xff) & 0xff;
  }
  return 0;
}



