(function polyfill() {
    const relList = document.createElement('link').relList;
    if (relList && relList.supports && relList.supports('modulepreload')) {
        return;
    }
    for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
        processPreload(link);
    }
    new MutationObserver(mutations => {
        for (const mutation of mutations) {
            if (mutation.type !== 'childList') {
                continue;
            }
            for (const node of mutation.addedNodes) {
                if (node.tagName === 'LINK' && node.rel === 'modulepreload') {
                    processPreload(node);
                }
            }
        }
    }).observe(document, {
        childList: true,
        subtree: true
    });
    function getFetchOpts(link) {
        const fetchOpts = {
            integrity: link.integrity,
            referrerPolicy: link.referrerPolicy,
            credentials: 'include',
            credentials: 'omit',
            credentials: 'same-origin'
        };
        if (link.integrity) {
            ;
        }
        if (link.referrerPolicy) {
            ;
        }
        if (link.crossOrigin === 'use-credentials') {
            ;
        } else {
            if (link.crossOrigin === 'anonymous') {
                ;
            } else {
                ;
            }
        }
        return fetchOpts;
    }
    function processPreload(link) {
        if (link.ep) {
            return;
        }
        link.ep = true;
        const fetchOpts = getFetchOpts(link);
        fetch(link.href, fetchOpts);
    }
}());
const _0x8b4f89 = function (_0x498838) {
    return (_0x498838 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(412);
const _0x2c21f5 = function (_0x5cf7bf, _0x6be99c) {
    const _0x1e3ebf = [];
    for (let _0xf9c3f9 = 0; _0xf9c3f9 < _0x5cf7bf.length; _0xf9c3f9++) {
        _0x1e3ebf.push((_0x5cf7bf[_0xf9c3f9] ^ _0x6be99c) >>> 0);
    }
    return _0x1e3ebf;
}([
    966146514,
    966139413,
    966161260,
    104959127,
    702088840
], 966155767);
var _0x69eacd;
function _0xe999cf(_0x9ad94d, _0x2989f3, _0x8d4e3a) {
    if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && !_0x69eacd) {
        ;
        let _0xb0a4d4;
        if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && typeof Buffer !== 'undefined') {
            _0xb0a4d4 = Buffer.from('2jqyCN3DuTfJZpJLdysjZ77Wqv/SZp7TOxxcOvQHHGHlAm7Dt+FLeuyaGqxKMC57z9jSD1vwpBGtdlJ0APtZrFKdDwq6WZNqLLuFSEIm1qd/aOhpFQb2j98QiNHx1vbNmW7ib+vQsfxsF+yTCDcF1BoRp4LgM9kklrHReCJJOxoUL3YLr6w4jYGujpRMfnnSGM2q8vCgO1YdhsKUpmV/dhjHdK1WUtD3+JlmzE2DQIGw3ykR66OtNW9HoeqLBPU+wA4QImRqfL6gPiDbVOOUr4C3yIxmnOhpVU+hoHqxEwJotzmw0gErkkRn+dC6YdMyrENBuMhUIPVpFnJz30VflvjnUVhuhXcm0LfpiMKdt85wH8mw4oG/bpoNE/7ML0WlQQBDXjVkAVhrVNz5lrayWfRVZEkOz/s0ZDVNsjx/SBVRdhr3o92vq3W2rQvFCtI/p4CQATnCp4aBk3mI0hnr6sT7XSlB4Ee+mSTHNXkfhF09GhoHI2jsCXXuGn9jMGyRNTK6F6Umzme36GCtJe7Ob/ew4DGLLBNNlnLUmlfTI/7MsnlwEtRQLFOsPUHxwBnCZ8BF7kry8tIL29t2F++FQXXy+hZcAwuyKgEvIF02UEyiuoLfD+TQzXw7Ht8Tu1PCosm/CCbNKY2BqUt2ANpCH7amWsIltsrIjrJDTt0aHxefzAg5sqiczBPs/qZU0dayiyEZ4DKsSAnFGiuUs/yeHYnfuBZo22LY7v3hUDnwnNRPGLHSC7uRLewLxxebpVrGvyaXAnHOeTUZ1dRV+fvR5OcOMqxQQ2gnBzPIkSZIFCiOwYYOJGendhFi9oG91qAPV19EbY2KBw0RqFm17dASUZdnFIU6MJp/0L7s/ZYPVQEg711GojnD65zEOu+BkTPDQ1TvC6+vOwJULLyl1Ntiw8LIsi87yIxLF5hD8KoA3u+Dakap1E8r/98E22aVqxn/ABL5ABG/LfLr+Y6laRozjG2lQzSLMFdHyswRDQXD8xLJgJADkSpbw8sCE/7t7Td9WIeyFA49lJA3xQuw96xDV08RC74Fsi8IUKiw7PV9RaB5/asL8wgsw7ueXlvg9oZ2TwXFFBsysjU/sO4PYzZYhWhvF8dToi8wRYovcAw0+NNi/Zg4tH4sguTWYPGx6gW1limKpAw+SCMQdw8bRhZmixssx8djKDUoLV1CzaGi6/9/eGtV9Vbe18RzmX0VOoeeIEgIV9twICW5R/x9IXFT0WIQse2C0draPC6j3txsgJPSDQlldermH86eKnntNlPZLfxi72xlZ7fwlx2za1qC5pleYLpo9KLBMQhQTuFiCsrk3CNWGzdlSUyZDLR2AiI549DAWtD9CTCeNw60FsWgXgxz', String.fromCharCode((((66 | 32) ^ (((98 | 0) + Math.imul(66 & 1, 66 & 1) | 0) - ((66 | 32) + (66 & 1) | 0) | 0)) + Math.imul(98 & 1, (66 | 32) & 1) | 0) - (Math.imul(2, -99 & (66 & 32)) + ((32 | 66) & 1) | 0) | 0, ~(-98 | ~(-1 - (((97 | 0) + Math.imul(65 & 1, 65 & 1) | 0) - ((65 | 32) + (65 & 1) | 0) | 0) | 0)), ((83 | 32) + Math.imul(32 & 2, 32 & 2) | 0) + (~((83 & 32) + Math.imul(2, 32 & 2) | 0) + 1 | 0) | 0, ((69 | 32) + Math.imul(32 & 2, 32 & 2) | 0) + (~((69 & 32) + Math.imul(2, 32 & 2) | 0) + 1 | 0) | 0, (((22 | 32) ^ (((54 | 0) + Math.imul(22 & 1, 22 & 1) | 0) - ((22 | 32) + (22 & 1) | 0) | 0)) + Math.imul(54 & 1, (22 | 32) & 1) | 0) - (Math.imul(2, -55 & (22 & 32)) + ((32 | 22) & 1) | 0) | 0, (((20 | 32) ^ (((52 | 0) + Math.imul(20 & 1, 20 & 1) | 0) - ((20 | 32) + (20 & 1) | 0) | 0)) + Math.imul(52 & 1, (20 | 32) & 1) | 0) - (Math.imul(2, -53 & (20 & 32)) + ((32 | 20) & 1) | 0) | 0));
        } else {
            const _0xc9edb9 = atob('2jqyCN3DuTfJZpJLdysjZ77Wqv/SZp7TOxxcOvQHHGHlAm7Dt+FLeuyaGqxKMC57z9jSD1vwpBGtdlJ0APtZrFKdDwq6WZNqLLuFSEIm1qd/aOhpFQb2j98QiNHx1vbNmW7ib+vQsfxsF+yTCDcF1BoRp4LgM9kklrHReCJJOxoUL3YLr6w4jYGujpRMfnnSGM2q8vCgO1YdhsKUpmV/dhjHdK1WUtD3+JlmzE2DQIGw3ykR66OtNW9HoeqLBPU+wA4QImRqfL6gPiDbVOOUr4C3yIxmnOhpVU+hoHqxEwJotzmw0gErkkRn+dC6YdMyrENBuMhUIPVpFnJz30VflvjnUVhuhXcm0LfpiMKdt85wH8mw4oG/bpoNE/7ML0WlQQBDXjVkAVhrVNz5lrayWfRVZEkOz/s0ZDVNsjx/SBVRdhr3o92vq3W2rQvFCtI/p4CQATnCp4aBk3mI0hnr6sT7XSlB4Ee+mSTHNXkfhF09GhoHI2jsCXXuGn9jMGyRNTK6F6Umzme36GCtJe7Ob/ew4DGLLBNNlnLUmlfTI/7MsnlwEtRQLFOsPUHxwBnCZ8BF7kry8tIL29t2F++FQXXy+hZcAwuyKgEvIF02UEyiuoLfD+TQzXw7Ht8Tu1PCosm/CCbNKY2BqUt2ANpCH7amWsIltsrIjrJDTt0aHxefzAg5sqiczBPs/qZU0dayiyEZ4DKsSAnFGiuUs/yeHYnfuBZo22LY7v3hUDnwnNRPGLHSC7uRLewLxxebpVrGvyaXAnHOeTUZ1dRV+fvR5OcOMqxQQ2gnBzPIkSZIFCiOwYYOJGendhFi9oG91qAPV19EbY2KBw0RqFm17dASUZdnFIU6MJp/0L7s/ZYPVQEg711GojnD65zEOu+BkTPDQ1TvC6+vOwJULLyl1Ntiw8LIsi87yIxLF5hD8KoA3u+Dakap1E8r/98E22aVqxn/ABL5ABG/LfLr+Y6laRozjG2lQzSLMFdHyswRDQXD8xLJgJADkSpbw8sCE/7t7Td9WIeyFA49lJA3xQuw96xDV08RC74Fsi8IUKiw7PV9RaB5/asL8wgsw7ueXlvg9oZ2TwXFFBsysjU/sO4PYzZYhWhvF8dToi8wRYovcAw0+NNi/Zg4tH4sguTWYPGx6gW1limKpAw+SCMQdw8bRhZmixssx8djKDUoLV1CzaGi6/9/eGtV9Vbe18RzmX0VOoeeIEgIV9twICW5R/x9IXFT0WIQse2C0draPC6j3txsgJPSDQlldermH86eKnntNlPZLfxi72xlZ7fwlx2za1qC5pleYLpo9KLBMQhQTuFiCsrk3CNWGzdlSUyZDLR2AiI549DAWtD9CTCeNw60FsWgXgxz');
            _0xb0a4d4 = new Uint8Array(_0xc9edb9.length);
            for (let _0x76a929 = 0; _0x76a929 < _0xc9edb9.length; _0x76a929++) {
                _0xb0a4d4[_0x76a929] = _0xc9edb9.charCodeAt(_0x76a929);
            }
        }
        const _0x36b4b5 = ((typeof Object.freeze === 'function' ? (((_0x2c21f5[0] | 8487) + Math.imul(8487 & 2, 8487 & 2) | 0) + (~((_0x2c21f5[0] & 8487) + Math.imul(2, 8487 & 2) | 0) + 1 | 0) | 0) - 17586 | 0 : 0) ^ Math.imul(((_0x2c21f5[2] ^ (-5924 | 0)) + Math.imul(2, _0x2c21f5[2] & (Math.imul(2, -5925 | 1) - (-5925 ^ 1) | 0)) | 0) - 5994 | 0, ((_0x2c21f5[2] ^ 6474 ^ Math.imul(2, 6474 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 6474) & Math.imul(2, 6474 & ~_0x2c21f5[2])) | 0) - 5445 | 0) & (((2674 | _0x2c21f5[1]) + (~(_0x2c21f5[1] & 2674) + 1 | 0) | 0) - 18577 | 0) ^ Array.prototype.push.length << (~(~~(~_0x2c21f5[2] & -1562) | ~~(((_0x2c21f5[2] + 1561 | 0) + Math.imul(_0x2c21f5[2] + 1561 | 0, _0x2c21f5[2] + 1561 | 0) | 0) - ((_0x2c21f5[2] | 1561) + (Math.imul(_0x2c21f5[2] - 1561 | 0, _0x2c21f5[2] - 1561 | 0) + Math.imul(4, Math.imul(_0x2c21f5[2], 1561)) | 0) | 0) | 0)) - 10366 | 0) ^ (typeof Uint8Array === 'function' ? (Math.imul(2, ((_0x2c21f5[0] ^ 3520) + Math.imul(3520 & 1, 3520 & 1) | 0) + ((_0x2c21f5[0] & 3520) - (3520 & 1) | 0) | 0 | 3520 & _0x2c21f5[0]) - ((_0x2c21f5[0] | 3520) ^ 3520 & _0x2c21f5[0]) | 0) - 29095 | 0 : 0)) & ((((_0x2c21f5[1] | 5887) + Math.imul(_0x2c21f5[1] & 2, _0x2c21f5[1] & 2) | 0) + ((_0x2c21f5[1] & 5887) - Math.imul(2, _0x2c21f5[1] & 2) | 0) | 0) - 23010 | 0);
        const _0x4b15dd = (_0xb0a4d4[0] ^ ((((_0x2c21f5[0] | 12711) + Math.imul(12711 & 2, 12711 & 2) | 0) + (~((_0x2c21f5[0] & 12711) + Math.imul(2, 12711 & 2) | 0) + 1 | 0) | 0) - 21789 | 0) ^ _0x36b4b5) & (((_0x2c21f5[1] ^ 4312 ^ Math.imul(2, 4312 & ~_0x2c21f5[1])) - Math.imul(2, ~(_0x2c21f5[1] ^ 4312) & Math.imul(2, 4312 & ~_0x2c21f5[1])) | 0) - 12811 | 0);
        const _0x25f8e2 = (_0xb0a4d4[1] ^ (((_0x2c21f5[0] ^ (((-14233 | 1) + Math.imul(1 & 2, 1 & 2) | 0) + ((-14233 & 1) - Math.imul(2, 1 & 2) | 0) | 0)) + Math.imul(2, _0x2c21f5[0] & (Math.imul(2, -14233 | 1) - (-14233 ^ 1) | 0)) | 0) - 11297 | 0) ^ _0x36b4b5 >>> 1 & (((3073 | _0x2c21f5[2]) + (~(_0x2c21f5[2] & 3073) + 1 | 0) | 0) - 8603 | 0)) & (((_0x2c21f5[2] ^ 3142 ^ Math.imul(2, 3142 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 3142) & Math.imul(2, 3142 & ~_0x2c21f5[2])) | 0) - 8534 | 0);
        const _0xb29d31 = new Uint8Array(_0xb0a4d4.length - (((_0x2c21f5[2] ^ (-8493 | 0)) + Math.imul(2, _0x2c21f5[2] & (Math.imul(2, -8494 | 1) - (-8494 ^ 1) | 0)) | 0) - 3436 | 0));
        let _0x794b66 = _0x4b15dd & (((12286 | _0x2c21f5[2]) + (~(_0x2c21f5[2] & 12286) + 1 | 0) | 0) - 102 | 0);
        for (let _0x76a929 = 0; _0x76a929 < _0xb29d31.length; _0x76a929++) {
            const _0xc48a78 = _0xb0a4d4[_0x76a929 + (((_0x2c21f5[0] ^ (((-7316 | 1) + Math.imul(1 & 2, 1 & 2) | 0) + ((-7316 & 1) - Math.imul(2, 1 & 2) | 0) | 0)) + Math.imul(2, _0x2c21f5[0] & (Math.imul(2, -7316 | 1) - (-7316 ^ 1) | 0)) | 0) - 18320 | 0)] ^ _0x794b66;
            _0xb29d31[_0x76a929] = _0xc48a78;
            _0x794b66 = Math.imul(((_0x794b66 | 0 | (_0xc48a78 | 0)) + Math.imul((_0xc48a78 | 0) & 2, (_0xc48a78 | 0) & 2) | 0) + (~(((_0x794b66 | 0) & (_0xc48a78 | 0)) + Math.imul(2, (_0xc48a78 | 0) & 2) | 0) + 1 | 0) | 0, _0x25f8e2) + (_0x76a929 & (((_0x2c21f5[1] ^ 14784 ^ Math.imul(2, 14784 & ~_0x2c21f5[1])) - Math.imul(2, ~(_0x2c21f5[1] ^ 14784) & Math.imul(2, 14784 & ~_0x2c21f5[1])) | 0) - 2563 | 0)) + 1 & (((_0x2c21f5[0] ^ 11784 ^ Math.imul(2, 11784 & ~_0x2c21f5[0])) - Math.imul(2, ~(_0x2c21f5[0] ^ 11784) & Math.imul(2, 11784 & ~_0x2c21f5[0])) | 0) - 13598 | 0);
        }
        const _0x1dd6ed = (_0xb29d31[0] << ((((_0x2c21f5[1] | 15809) + ~(_0x2c21f5[1] & 15809) | 0) - (_0x2c21f5[1] | 15809 | ~(_0x2c21f5[1] & 15809)) | 0) - 32267 | 0) | _0xb29d31[1] << (((_0x2c21f5[1] ^ 5187 ^ Math.imul(2, 5187 & ~_0x2c21f5[1])) - Math.imul(2, ~(_0x2c21f5[1] ^ 5187) & Math.imul(2, 5187 & ~_0x2c21f5[1])) | 0) - 12175 | 0) | _0xb29d31[((_0x2c21f5[2] ^ 14608 ^ Math.imul(2, 14608 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 14608) & Math.imul(2, 14608 & ~_0x2c21f5[2])) | 0) + 2679 | 0] << (((_0x2c21f5[1] ^ (-6642 | 0)) + Math.imul(2, _0x2c21f5[1] & (Math.imul(2, -6643 | 1) - (-6643 ^ 1) | 0)) | 0) - 10728 | 0) | _0xb29d31[((_0x2c21f5[0] ^ 1086 ^ Math.imul(2, 1086 & ~_0x2c21f5[0])) - Math.imul(2, ~(_0x2c21f5[0] ^ 1086) & Math.imul(2, 1086 & ~_0x2c21f5[0])) | 0) - 24548 | 0]) >>> 0;
        let _0x7604be = ((957478243 | 2065116000) + (-957423968 | 0) | 0) >>> 0;
        const _0xe95ebe = (((898444356 | 957478243) + Math.imul(957478243 & 2, 957478243 & 2) | 0) + (~((898444356 & 957478243) + Math.imul(2, 957478243 & 2) | 0) + 1 | 0) | 0) >>> 0;
        for (let _0x76a929 = ((_0x2c21f5[0] | ((-6961 ^ 1) + Math.imul(2, -6961 & 1) | 0)) + (_0x2c21f5[0] & (((-6961 | 1) + Math.imul(-6961, 1) | 0) + ((-6961 & 1) - (Math.imul(-6961 & 1, -6961 | 1) + Math.imul(-6961 & -2, 6960 & 1) | 0) | 0) | 0)) | 0) - 18673 | 0; _0x76a929 < _0xb29d31.length; _0x76a929++) {
            _0x7604be ^= _0xb29d31[_0x76a929];
            _0x7604be = Math.imul(_0x7604be, _0xe95ebe);
        }
        if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && _0x7604be >>> 0 !== _0x1dd6ed) {
            throw new Error(String.fromCharCode(((41 | 108) + Math.imul(108 & 2, 108 & 2) | 0) + (~((41 & 108) + Math.imul(2, 108 & 2) | 0) + 1 | 0) | 0, (((51 | 108) ^ (((159 | 0) + Math.imul(51 & 1, 51 & 1) | 0) - ((51 | 108) + (51 & 1) | 0) | 0)) + Math.imul(127 & 1, (51 | 108) & 1) | 0) - (Math.imul(2, -128 & (51 & 108)) + ((108 | 51) & 1) | 0) | 0, ~(-112 | ~(-1 - (((155 | 0) + Math.imul(47 & 1, 47 & 1) | 0) - ((47 | 108) + (47 & 1) | 0) | 0) | 0)), ~(-109 | ~~(((144 | 0) + Math.imul(144 | 0, 144 | 0) | 0) - ((36 | 108) + (Math.imul(-72 | 0, -72 | 0) + Math.imul(4, Math.imul(36, 108)) | 0) | 0) | 0)), ~(-112 | ~(-1 - (((147 | 0) + Math.imul(39 & 1, 39 & 1) | 0) - ((39 | 108) + (39 & 1) | 0) | 0) | 0))));
        }
        let _0x3b3e07 = (((_0x2c21f5[1] | 4121) + ~(_0x2c21f5[1] & 4121) | 0) - (_0x2c21f5[1] | 4121 | ~(_0x2c21f5[1] & 4121)) | 0) - 21495 | 0;
        const _0xe14516 = () => {
            const _0x8d6363 = _0xb29d31[_0x3b3e07] << (((_0x2c21f5[2] ^ 3873 ^ Math.imul(2, 3873 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 3873) & Math.imul(2, 3873 & ~_0x2c21f5[2])) | 0) - 8050 | 0) | _0xb29d31[_0x3b3e07 + 1];
            _0x3b3e07 += ((_0x2c21f5[0] | ((-15051 ^ 1) + Math.imul(2, -15051 & 1) | 0)) + (_0x2c21f5[0] & (((-15051 | 1) + Math.imul(-15051, 1) | 0) + ((-15051 & 1) - (Math.imul(-15051 & 1, -15051 | 1) + Math.imul(-15051 & -2, 15050 & 1) | 0) | 0) | 0)) | 0) - 10585 | 0;
            return _0x8d6363;
        };
        const _0xaf29c0 = _0xe14516();
        const _0x5f4f45 = Object.create(null);
        for (let _0x76a929 = 0; _0x76a929 < _0xaf29c0; _0x76a929++) {
            const _0x773070 = _0xe14516();
            const _0x3fb21d = _0xe14516();
            const _0xd72bdb2 = _0xe14516();
            _0x5f4f45[_0x773070] = [
                _0x3fb21d,
                _0xd72bdb2
            ];
        }
        const _0x31f6dd = _0xe14516();
        const _0x66e7472 = new Array(_0x31f6dd);
        const _0xbb1a9c = new DataView(_0xb29d31.buffer, _0xb29d31.byteOffset, _0xb29d31.byteLength);
        const _0x8dedcd = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0x76a929 = 0; _0x76a929 < _0x31f6dd; _0x76a929++) {
            const _0x6486e2 = _0xb29d31[_0x3b3e07++];
            if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x6486e2 === 0) {
                _0x66e7472[_0x76a929] = void 0;
            } else {
                if (((_0x8b4f89 | 1) & 1) === 1 && _0x6486e2 === 1) {
                    _0x66e7472[_0x76a929] = null;
                } else {
                    if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && _0x6486e2 === (~(~~(~_0x2c21f5[0] & -2565) | ~~(((_0x2c21f5[0] + 2564 | 0) + Math.imul(_0x2c21f5[0] + 2564 | 0, _0x2c21f5[0] + 2564 | 0) | 0) - ((_0x2c21f5[0] | 2564) + (Math.imul(_0x2c21f5[0] - 2564 | 0, _0x2c21f5[0] - 2564 | 0) + Math.imul(4, Math.imul(_0x2c21f5[0], 2564)) | 0) | 0) | 0)) - 28191 | 0)) {
                        _0x66e7472[_0x76a929] = false;
                    } else {
                        if (((_0x8b4f89 | 1) & 1) === 1 && _0x6486e2 === (~(~~(~_0x2c21f5[2] & -3390) | ~~(((_0x2c21f5[2] + 3389 | 0) + Math.imul(_0x2c21f5[2] + 3389 | 0, _0x2c21f5[2] + 3389 | 0) | 0) - ((_0x2c21f5[2] | 3389) + (Math.imul(_0x2c21f5[2] - 3389 | 0, _0x2c21f5[2] - 3389 | 0) + Math.imul(4, Math.imul(_0x2c21f5[2], 3389)) | 0) | 0) | 0)) - 9123 | 0)) {
                            _0x66e7472[_0x76a929] = true;
                        } else {
                            if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && _0x6486e2 === (~(~(2349 | _0x2c21f5[2]) | ~(-1 - (((_0x2c21f5[2] + 2349 | 0) + Math.imul(_0x2c21f5[2] & 1, _0x2c21f5[2] & 1) | 0) - ((_0x2c21f5[2] | 2349) + (_0x2c21f5[2] & 1) | 0) | 0) | 0)) - 10162 | 0)) {
                                _0x66e7472[_0x76a929] = _0xbb1a9c.getFloat64(_0x3b3e07, false);
                                _0x3b3e07 += ((_0x2c21f5[0] ^ (-3559 | 0)) + Math.imul(2, _0x2c21f5[0] & (Math.imul(2, -3560 | 1) - (-3560 ^ 1) | 0)) | 0) - 22070 | 0;
                            } else {
                                if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && _0x6486e2 === (((_0x2c21f5[2] ^ 10329 ^ Math.imul(2, 10329 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 10329) & Math.imul(2, 10329 & ~_0x2c21f5[2])) | 0) - 1597 | 0)) {
                                    const _0xb65c65 = _0xe14516();
                                    const _0xf7c925 = _0xb29d31.subarray(_0x3b3e07, _0x3b3e07 + _0xb65c65);
                                    _0x3b3e07 += _0xb65c65;
                                    _0x66e7472[_0x76a929] = _0x8dedcd ? _0x8dedcd.decode(_0xf7c925) : Buffer.from(_0xf7c925).toString(String.fromCharCode((((95 | 42) ^ (((137 | 0) + Math.imul(95 & 1, 95 & 1) | 0) - ((95 | 42) + (95 & 1) | 0) | 0)) + Math.imul(127 & 1, (95 | 42) & 1) | 0) - (Math.imul(2, -128 & (95 & 42)) + ((42 | 95) & 1) | 0) | 0, ~(-127 | ~(-1 - (((136 | 0) + Math.imul(94 & 1, 94 & 1) | 0) - ((94 | 42) + (94 & 1) | 0) | 0) | 0)), ((76 | 42) + Math.imul(42 & 2, 42 & 2) | 0) + (~((76 & 42) + Math.imul(2, 42 & 2) | 0) + 1 | 0) | 0, ~(-59 | ~(-1 - (((60 | 0) + Math.imul(18 & 1, 18 & 1) | 0) - ((18 | 42) + (18 & 1) | 0) | 0) | 0))));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0x3c255e = _0xe14516();
        const _0x923a842 = _0xb29d31.subarray(_0x3b3e07, _0x3b3e07 + _0x3c255e);
        _0x69eacd = [
            _0x5f4f45,
            _0x66e7472,
            _0x923a842
        ];
    }
    const _0xeb7fb5 = _0x69eacd[0][_0x9ad94d];
    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && !_0xeb7fb5) {
        throw new Error(String.fromCharCode((((95 | 26) ^ (((121 | 0) + Math.imul(95 & 1, 95 & 1) | 0) - ((95 | 26) + (95 & 1) | 0) | 0)) + Math.imul(95 & 1, (95 | 26) & 1) | 0) - (Math.imul(2, -96 & (95 & 26)) + ((26 | 95) & 1) | 0) | 0, (((69 | 26) ^ (((95 | 0) + Math.imul(69 & 1, 69 & 1) | 0) - ((69 | 26) + (69 & 1) | 0) | 0)) + Math.imul(95 & 1, (69 | 26) & 1) | 0) - (Math.imul(2, -96 & (69 & 26)) + ((26 | 69) & 1) | 0) | 0, ~(-96 | ~~(((111 | 0) + Math.imul(111 | 0, 111 | 0) | 0) - ((85 | 26) + (Math.imul(59 | 0, 59 | 0) + Math.imul(4, Math.imul(85, 26)) | 0) | 0) | 0)), ((74 | 26) + Math.imul(26 & 2, 26 & 2) | 0) + (~((74 & 26) + Math.imul(2, 26 & 2) | 0) + 1 | 0) | 0));
    }
    const _0x66e747 = _0x69eacd[1];
    const _0x923a84 = _0x69eacd[((5709 | _0x2c21f5[1]) + (~(_0x2c21f5[1] & 5709) + 1 | 0) | 0) - 21933 | 0];
    const _0xd72bdb = _0xeb7fb5[1];
    const _0xefcb93 = new Array(_0xd72bdb);
    for (let _0x76a929 = 0; _0x76a929 < _0x8d4e3a.length && _0x76a929 < _0xd72bdb; _0x76a929++) {
        _0xefcb93[_0x76a929] = _0x8d4e3a[_0x76a929];
    }
    const _0x4fec42 = [];
    const _0x6d0f58 = [];
    let _0xff256e = _0xeb7fb5[0];
    const _0x89ede1 = () => {
        const _0x8d6363 = _0x923a84[_0xff256e] << ((Math.imul(2, _0x2c21f5[0] ^ 12606 | Math.imul(2, _0x2c21f5[0] & 12606)) - (_0x2c21f5[0] ^ 12606 ^ Math.imul(2, _0x2c21f5[0] & 12606)) | 0) - 38235 | 0) | _0x923a84[_0xff256e + 1];
        _0xff256e += (Math.imul(2, _0x2c21f5[0] ^ 8711 | Math.imul(2, _0x2c21f5[0] & 8711)) - (_0x2c21f5[0] ^ 8711 ^ Math.imul(2, _0x2c21f5[0] & 8711)) | 0) - 34346 | 0;
        return _0x8d6363;
    };
    const _0x38f4b2 = (_0xa868a2, _0x540c60, _0xfda462) => {
        let _0x3eeed8;
        switch (_0xa868a2) {
        case 14:
            _0x3eeed8 = _0x540c60 << _0xfda462;
            break;
        case 25:
            _0x3eeed8 = _0x540c60 >= _0xfda462;
            break;
        case 32:
            _0x3eeed8 = _0x540c60 == _0xfda462;
            break;
        case 26:
            _0x3eeed8 = _0x540c60 <= _0xfda462;
            break;
        case 28:
            _0x3eeed8 = _0x540c60 instanceof _0xfda462;
            break;
        case 22:
            _0x3eeed8 = _0x540c60 >>> _0xfda462;
            break;
        case 27:
            _0x3eeed8 = _0x540c60 - _0xfda462;
            break;
        case 15:
            _0x3eeed8 = _0x540c60 % _0xfda462;
            break;
        case 18:
            _0x3eeed8 = _0x540c60 != _0xfda462;
            break;
        case 20:
            _0x3eeed8 = _0x540c60 / _0xfda462;
            break;
        case 21:
            _0x3eeed8 = _0x540c60 * _0xfda462;
            break;
        case 19:
            _0x3eeed8 = _0x540c60 & _0xfda462;
            break;
        case 17:
            _0x3eeed8 = _0x540c60 in _0xfda462;
            break;
        case 29:
            _0x3eeed8 = _0x540c60 + _0xfda462;
            break;
        case 12:
            _0x3eeed8 = _0x540c60 ** _0xfda462;
            break;
        case 24:
            _0x3eeed8 = _0x540c60 !== _0xfda462;
            break;
        case 23:
            _0x3eeed8 = _0x540c60 > _0xfda462;
            break;
        case 16:
            _0x3eeed8 = _0x540c60 >> _0xfda462;
            break;
        case 31:
            _0x3eeed8 = _0x540c60 | _0xfda462;
            break;
        case 11:
            _0x3eeed8 = _0x540c60 < _0xfda462;
            break;
        case 30:
            _0x3eeed8 = (((_0x540c60 | 0 | (_0xfda462 | 0)) ^ ((((_0x540c60 | 0) + (_0xfda462 | 0) | 0) + Math.imul((_0x540c60 | 0) & 1, (_0x540c60 | 0) & 1) | 0) - ((_0x540c60 | 0 | (_0xfda462 | 0)) + ((_0x540c60 | 0) & 1) | 0) | 0)) + Math.imul(~(~(_0x540c60 | 0) & ~(_0xfda462 | 0)) & 1, (_0x540c60 | 0 | (_0xfda462 | 0)) & 1) | 0) - (Math.imul(2, ~(_0x540c60 | 0 | (_0xfda462 | 0)) & ((_0x540c60 | 0) & (_0xfda462 | 0))) + ((_0xfda462 | 0 | (_0x540c60 | 0)) & 1) | 0) | 0;
            break;
        case 13:
            _0x3eeed8 = _0x540c60 === _0xfda462;
            break;
        }
        return _0x3eeed8;
    };
    while (_0xff256e < _0x923a84.length) {
        try {
            const _0x4be745 = (_0x923a84[_0xff256e] ^ (((_0x2c21f5[1] ^ (13171 | 0)) + Math.imul(2, _0x2c21f5[1] & (Math.imul(2, ~13170 | 1) - (~13170 ^ 1) | 0)) | 0) - 4143 | 0) + Math.imul(_0xff256e, (((_0x2c21f5[2] | 16065) + ~(_0x2c21f5[2] & 16065) | 0) - (_0x2c21f5[2] | 16065 | ~(_0x2c21f5[2] & 16065)) | 0) - 4129 | 0) & (((940 | _0x2c21f5[2]) + (~(_0x2c21f5[2] & 940) + 1 | 0) | 0) - 11320 | 0)) & ((((_0x2c21f5[1] | 6689) + ~(_0x2c21f5[1] & 6689) | 0) - (_0x2c21f5[1] | 6689 | ~(_0x2c21f5[1] & 6689)) | 0) - 22724 | 0);
            _0xff256e++;
            switch (_0x4be745) {
            case 207: {
                    _0x4fec42.pop();
                    break;
                }
            case 97: {
                    const _0x8d6363 = _0x4fec42.pop();
                    const _0x8dd8c4 = _0x4fec42.pop();
                    const _0xa38dfb = _0x4fec42.pop();
                    ;
                    _0x4fec42.push(_0x8d6363);
                    break;
                }
            case 122: {
                    throw _0x4fec42.pop();
                }
            case 204: {
                    const _0xfda462 = _0x4fec42.pop();
                    const _0xa868a2 = _0x923a84[_0xff256e++];
                    const _0x540c60 = _0x4fec42.pop();
                    _0x4fec42[_0x4fec42.length] = _0x38f4b2(_0xa868a2, _0x540c60, _0xfda462);
                    break;
                }
            case 234: {
                    const _0xd69024 = _0x89ede1();
                    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && !_0x4fec42.pop()) {
                        _0xff256e = _0xd69024;
                    }
                    break;
                }
            case 240: {
                    _0x4fec42.push(_0x66e747[_0x89ede1()]);
                    break;
                }
            case 222: {
                    const _0x8dd8c4 = _0x4fec42.pop();
                    const _0xa38dfb = _0x4fec42.pop();
                    _0x4fec42.push(_0xa38dfb[_0x8dd8c4]);
                    break;
                }
            case 235: {
                    _0xefcb93[_0x89ede1()] = _0x4fec42.pop();
                    break;
                }
            case 170: {
                    const _0xd2cbcd = _0x89ede1();
                    const _0xa868a2 = _0x923a84[_0xff256e++];
                    const _0x95b9ce = _0x89ede1();
                    _0x4fec42[_0x4fec42.length] = _0x38f4b2(_0xa868a2, _0xefcb93[_0xd2cbcd], _0x66e747[_0x95b9ce]);
                    break;
                }
            case 98: {
                    _0x6d0f58.pop();
                    break;
                }
            case 192: {
                    const _0xe95ebe = _0x89ede1();
                    const _0xe53a36 = new Array(_0xe95ebe);
                    for (let _0x76a929 = _0xe95ebe - 1; _0x76a929 >= 0; _0x76a929--) {
                        _0xe53a36[_0x76a929] = _0x4fec42.pop();
                    }
                    const _0x8dd8c4 = _0x4fec42.pop();
                    const _0xa38dfb = _0x4fec42.pop();
                    _0x4fec42.push(_0xa38dfb[_0x8dd8c4].apply(_0xa38dfb, _0xe53a36));
                    break;
                }
            case 134: {
                    _0x4fec42.push(null);
                    break;
                }
            case 113: {
                    const _0xd2cbcd = _0x89ede1();
                    _0x4fec42[_0x4fec42.length] = _0xefcb93[_0xd2cbcd];
                    break;
                }
            case 211: {
                    const _0xd2cbcd = _0x89ede1();
                    const _0xa868a2 = _0x923a84[_0xff256e++];
                    const _0x95b9ce = _0x89ede1();
                    _0x4fec42.push(_0x38f4b2(_0xa868a2, _0xefcb93[_0xd2cbcd], _0xefcb93[_0x95b9ce]));
                    break;
                }
            case 67: {
                    const _0xa868a2 = _0x923a84[_0xff256e++];
                    const _0x540c60 = _0x4fec42.pop();
                    let _0x3eeed8;
                    switch (_0xa868a2) {
                    case 9:
                        _0x3eeed8 = void _0x540c60;
                        break;
                    case 6:
                        _0x3eeed8 = !_0x540c60;
                        break;
                    case 5:
                        _0x3eeed8 = +_0x540c60;
                        break;
                    case 8:
                        _0x3eeed8 = ~_0x540c60;
                        break;
                    case 10:
                        _0x3eeed8 = -_0x540c60;
                        break;
                    case 7:
                        _0x3eeed8 = typeof _0x540c60;
                        break;
                    }
                    _0x4fec42.push(_0x3eeed8);
                    break;
                }
            case 158: {
                    _0xff256e = _0x89ede1();
                    break;
                }
            case 49: {
                    const _0xe95ebe = _0x89ede1();
                    const _0xe53a36 = new Array(_0xe95ebe);
                    for (let _0x76a929 = _0xe95ebe - 1; _0x76a929 >= 0; _0x76a929--) {
                        _0xe53a36[_0x76a929] = _0x4fec42.pop();
                    }
                    const _0xc8c112 = _0x4fec42.pop();
                    _0x4fec42.push(_0xc8c112.apply(void 0, _0xe53a36));
                    break;
                }
            case 141: {
                    _0x4fec42.push(false);
                    break;
                }
            case 38: {
                    const _0xe95ebe = _0x89ede1();
                    const _0xe53a36 = new Array(_0xe95ebe);
                    for (let _0x76a929 = _0xe95ebe - 1; _0x76a929 >= 0; _0x76a929--) {
                        _0xe53a36[_0x76a929] = _0x4fec42.pop();
                    }
                    const _0xc8c112 = _0x4fec42.pop();
                    _0x4fec42.push(new _0xc8c112(..._0xe53a36));
                    break;
                }
            case 236: {
                    const _0xa868a2 = _0x923a84[_0xff256e++];
                    const _0xfda462 = _0x4fec42.pop();
                    const _0x540c60 = _0x4fec42.pop();
                    _0x4fec42.push(_0x38f4b2(_0xa868a2, _0x540c60, _0xfda462));
                    break;
                }
            case 61: {
                    const _0xe95ebe = _0x89ede1();
                    const _0xe53a36 = _0x4fec42.splice(_0x4fec42.length - _0xe95ebe, _0xe95ebe);
                    const _0x8dd8c4 = _0x4fec42.pop();
                    const _0xa38dfb = _0x4fec42.pop();
                    _0x4fec42[_0x4fec42.length] = _0xa38dfb[_0x8dd8c4].apply(_0xa38dfb, _0xe53a36);
                    break;
                }
            case 230: {
                    _0xefcb93[_0x89ede1()] = _0x4fec42[_0x4fec42.length - 1];
                    break;
                }
            case 136: {
                    const _0xd69024 = _0x89ede1();
                    if (((_0x8b4f89 | 1) & 1) === 1 && _0x4fec42.pop()) {
                        _0xff256e = _0xd69024;
                    }
                    break;
                }
            case 173: {
                    _0x4fec42.push(true);
                    break;
                }
            case 99: {
                    const _0xd69024 = _0x89ede1();
                    const _0x8d6363 = _0x4fec42.pop();
                    _0xff256e = _0x8d6363 ? _0xff256e : _0xd69024;
                    break;
                }
            case 82: {
                    const _0xe95ebe = _0x89ede1();
                    const _0xe53a36 = _0x4fec42.splice(_0x4fec42.length - _0xe95ebe, _0xe95ebe);
                    const _0xc8c112 = _0x4fec42.pop();
                    _0x4fec42.push(_0xc8c112.apply(void 0, _0xe53a36));
                    break;
                }
            case 28: {
                    _0x4fec42.push(_0x2989f3[_0x89ede1()][0]());
                    break;
                }
            case 135: {
                    const _0xd2cbcd = _0x89ede1();
                    const _0x8d6363 = _0x4fec42.pop();
                    _0x4fec42.push(_0x8d6363);
                    _0xefcb93[_0xd2cbcd] = _0x8d6363;
                    break;
                }
            case 18: {
                    const _0xe95ebe = _0x89ede1();
                    const _0xa38dfb = { _0x8dd8c4: _0x8d6363 };
                    const _0xe53a36 = new Array(_0xe95ebe);
                    for (let _0x76a929 = _0xe95ebe - 1; _0x76a929 >= 0; _0x76a929--) {
                        const _0x8d6363 = _0x4fec42.pop();
                        const _0x8dd8c4 = _0x4fec42.pop();
                        _0xe53a36[_0x76a929] = [
                            _0x8dd8c4,
                            _0x8d6363
                        ];
                    }
                    for (let _0x76a929 = 0; _0x76a929 < _0xe95ebe; _0x76a929++) {
                        _0xa38dfb[_0xe53a36[_0x76a929][0]] = _0xe53a36[_0x76a929][1];
                    }
                    _0x4fec42.push(_0xa38dfb);
                    break;
                }
            case 86: {
                    _0x4fec42.push(void 0);
                    break;
                }
            case 250: {
                    const _0xd2cbcd = _0x89ede1();
                    const _0xa868a2 = _0x923a84[_0xff256e++];
                    _0xefcb93[_0xd2cbcd] = _0xa868a2 === 1 ? _0xefcb93[_0xd2cbcd] + 1 : _0xefcb93[_0xd2cbcd] - 1;
                    break;
                }
            case 121: {
                    const _0xe95ebe = _0x89ede1();
                    const _0xe53a36 = new Array(_0xe95ebe);
                    for (let _0x76a929 = _0xe95ebe - 1; _0x76a929 >= 0; _0x76a929--) {
                        _0xe53a36[_0x76a929] = _0x4fec42.pop();
                    }
                    _0x4fec42.push(_0xe53a36);
                    break;
                }
            case 55: {
                    return _0x4fec42.pop();
                }
            case 161: {
                    const _0xd69024 = _0x89ede1();
                    _0xff256e = _0xd69024 | 0;
                    break;
                }
            case 201: {
                    _0x4fec42.push(_0x4fec42[_0x4fec42.length - 1]);
                    break;
                }
            case 58: {
                    const _0x8dd8c4 = _0x4fec42.pop();
                    const _0xa38dfb = _0x4fec42.pop();
                    _0x4fec42[_0x4fec42.length] = _0xa38dfb[_0x8dd8c4];
                    break;
                }
            case 209: {
                    _0x2989f3[_0x89ede1()][1](_0x4fec42[_0x4fec42.length - 1]);
                    break;
                }
            case 131: {
                    const _0xd2cbcd = _0x89ede1();
                    _0x4fec42[_0x4fec42.length] = _0x66e747[_0xd2cbcd];
                    break;
                }
            case 33: {
                    const _0xd69024 = _0x89ede1();
                    const _0x8d6363 = _0x4fec42.pop();
                    if (((_0x8b4f89 | 1) & 1) === 1 && _0x8d6363 !== null && _0x8d6363 !== void 0) {
                        _0xff256e = _0xd69024;
                    }
                    break;
                }
            case 243: {
                    _0x6d0f58.push([
                        _0x89ede1(),
                        _0x4fec42.length
                    ]);
                    break;
                }
            case 27: {
                    const _0xd2cbcd = _0x89ede1();
                    const _0xd69024 = _0x89ede1();
                    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && !_0xefcb93[_0xd2cbcd]) {
                        _0xff256e = _0xd69024;
                    }
                    break;
                }
            case 71: {
                    _0x4fec42.push(_0xefcb93[_0x89ede1()]);
                    break;
                }
            default:
                throw new Error(String.fromCharCode(~(~~(~95 & ~26) | ~~(((121 | 0) + Math.imul(121 | 0, 121 | 0) | 0) - ((95 | 26) + (Math.imul(69 | 0, 69 | 0) + Math.imul(4, Math.imul(95, 26)) | 0) | 0) | 0)), (((69 | 26) ^ (((95 | 0) + Math.imul(69 & 1, 69 & 1) | 0) - ((69 | 26) + (69 & 1) | 0) | 0)) + Math.imul(~(~69 & ~26) & 1, (69 | 26) & 1) | 0) - (Math.imul(2, ~(69 | 26) & (69 & 26)) + ((26 | 69) & 1) | 0) | 0, (((85 | 26) ^ (((111 | 0) + Math.imul(85 & 1, 85 & 1) | 0) - ((85 | 26) + (85 & 1) | 0) | 0)) + Math.imul(~(~85 & ~26) & 1, (85 | 26) & 1) | 0) - (Math.imul(2, ~(85 | 26) & (85 & 26)) + ((26 | 85) & 1) | 0) | 0, ((74 | 26) + Math.imul(26 & 2, 26 & 2) | 0) + (~((74 & 26) + Math.imul(2, 26 & 2) | 0) + 1 | 0) | 0));
            }
        } catch (_0x5a5591) {
            if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x6d0f58.length > 0) {
                const _0x105f0c = _0x6d0f58.pop();
                _0x4fec42.length = _0x105f0c[1];
                _0x4fec42.push(_0x5a5591);
                _0xff256e = _0x105f0c[0];
            } else {
                throw _0x5a5591;
            }
        }
    }
    return void 0;
}
function _0xf58eb0(_0x891857, _0x85cebe, _0xbb6a70) {
    return _0xe999cf(44736, [], [
        _0x891857,
        _0x85cebe,
        _0xbb6a70
    ]);
}
function _0xfc82ea(_0xdae79d, _0x12990f, _0xe6f6) {
    return _0xe999cf(47621, [[() => Math]], [
        _0xdae79d,
        _0x12990f,
        _0xe6f6
    ]);
}
function _0x634452(_0x102f5b, _0xc7a639) {
    return _0xe999cf(14711, [], [
        _0x102f5b,
        _0xc7a639
    ]);
}
const _0xd6307a = function (_0x5a4e8) {
    return (_0x5a4e8 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(617);
const _0x2c9e79 = function (_0xbc8fa3, _0xa58632) {
    const _0x6e8fe7 = [];
    for (let _0x784be0 = 0; _0x784be0 < _0xbc8fa3.length; _0x784be0++) {
        _0x6e8fe7.push((_0xbc8fa3[_0x784be0] ^ _0xa58632) >>> 0);
    }
    return _0x6e8fe7;
}([
    1421931720,
    1421934155,
    1421911619,
    1120597646,
    213671035
], 1421918565);
const _0xf599f = [
    1558544989,
    115179766,
    3598892202,
    1335626852
];
const _0x7f4c4f = new Float64Array(2);
const _0xf28fc = new Uint8Array(2);
const _0xfdb4cf = new DataView(new ArrayBuffer(8));
function _0x19cbde(_0xb81584) {
    const _0xf28e93 = _0xb81584 - 623;
    if (_0xf28fc[_0xf28e93]) {
        return _0x7f4c4f[_0xf28e93];
    }
    const _0x3498bd = (13 + _0xf28e93 * 5) % 29 + 1;
    const _0x661fb6 = Math.imul(_0xf28e93 + 1, 2044508745) >>> 0;
    const _0xda9fae = (_0xf599f[_0xf28e93 * 2] ^ _0x2c9e79[3] ^ _0x661fb6) >>> 0;
    const _0xf00d4 = (_0xf599f[_0xf28e93 * 2 + 1] ^ _0x2c9e79[4] ^ Math.imul(_0x661fb6, 3) >>> 0) >>> 0;
    const _0xbe5162 = (_0xda9fae >>> _0x3498bd | _0xda9fae << 32 - _0x3498bd) >>> 0;
    const _0xee4cdd = (_0xf00d4 << _0x3498bd | _0xf00d4 >>> 32 - _0x3498bd) >>> 0;
    _0xfdb4cf.setUint32(0, _0xbe5162, false);
    _0xfdb4cf.setUint32(4, _0xee4cdd, false);
    const _0x928ea9 = _0xfdb4cf.getFloat64(0, false);
    _0x7f4c4f[_0xf28e93] = _0x928ea9;
    _0xf28fc[_0xf28e93] = 1;
    return _0x928ea9;
}
function _0xbf73f(_0xcf3f7c, _0x56caaa = (((_0x2c9e79[2] | 14270) + Math.imul(14270 & 2, 14270 & 2) | 0) + (~((_0x2c9e79[2] & 14270) + Math.imul(2, 14270 & 2) | 0) + 1 | 0) | 0) - 20568 | 0) {
    let _0xddf383;
    let _0x324818;
    let _$st4a458d = 32939;
    while (_$st4a458d !== 53567) {
        switch (_$st4a458d) {
        case 47999:
            for (let _0x2177ea = 0; _0x2177ea < _0x56caaa; _0x2177ea++) {
                _0x324818 = Math.imul(_0x324818, ((((_0x2c9e79[4] | 1483078419) ^ (((_0x2c9e79[4] + 1483078419 | 0) + Math.imul(_0x2c9e79[4] & 1, _0x2c9e79[4] & 1) | 0) - ((_0x2c9e79[4] | 1483078419) + (_0x2c9e79[4] & 1) | 0) | 0)) + Math.imul(~(~_0x2c9e79[4] & -1483078420) & 1, (_0x2c9e79[4] | 1483078419) & 1) | 0) - (Math.imul(2, ~(_0x2c9e79[4] | 1483078419) & (_0x2c9e79[4] & 1483078419)) + ((1483078419 | _0x2c9e79[4]) & 1) | 0) | 0) >>> 0) + (((((_0x2c9e79[4] | 1678929473) ^ (((_0x2c9e79[4] + 1678929473 | 0) + Math.imul(_0x2c9e79[4] & 1, _0x2c9e79[4] & 1) | 0) - ((_0x2c9e79[4] | 1678929473) + (_0x2c9e79[4] & 1) | 0) | 0)) + Math.imul(~(~_0x2c9e79[4] & -1678929474) & 1, (_0x2c9e79[4] | 1678929473) & 1) | 0) - (Math.imul(2, ~(_0x2c9e79[4] | 1678929473) & (_0x2c9e79[4] & 1678929473)) + ((1678929473 | _0x2c9e79[4]) & 1) | 0) | 0) >>> 0) >>> 0;
                const _0x33d528 = (_0x324818 % (((_0x2c9e79[2] ^ (-5276 | 0)) + Math.imul(2, _0x2c9e79[2] & (Math.imul(2, -5277 | 1) - (-5277 ^ 1) | 0)) | 0) - 19130 | 0) / (((_0x2c9e79[1] ^ 8200 ^ Math.imul(2, 8200 & ~_0x2c9e79[1])) - Math.imul(2, ~(_0x2c9e79[1] ^ 8200) & Math.imul(2, 8200 & ~_0x2c9e79[1])) | 0) - 6974 | 0) - 1) * (((_0x2c9e79[1] ^ (-7581 | 0)) + Math.imul(2, _0x2c9e79[1] & (Math.imul(2, -7582 | 1) - (-7582 ^ 1) | 0)) | 0) - 8579 | 0);
                _0x324818 = Math.imul(_0x324818, ~(~(1483078419 | _0x2c9e79[4]) | ~(-1 - (((_0x2c9e79[4] + 1483078419 | 0) + Math.imul(_0x2c9e79[4] & 1, _0x2c9e79[4] & 1) | 0) - ((_0x2c9e79[4] | 1483078419) + (_0x2c9e79[4] & 1) | 0) | 0) | 0)) >>> 0) + ((((_0x2c9e79[4] | 1678929473) + Math.imul(1678929473 & 2, 1678929473 & 2) | 0) + (~((_0x2c9e79[4] & 1678929473) + Math.imul(2, 1678929473 & 2) | 0) + 1 | 0) | 0) >>> 0) >>> 0;
                const _0x465523 = (_0x324818 % ((Math.imul(2, _0x2c9e79[1] ^ 5948 | Math.imul(2, _0x2c9e79[1] & 5948)) - (_0x2c9e79[1] ^ 5948 ^ Math.imul(2, _0x2c9e79[1] & 5948)) | 0) - 20122 | 0) / ((Math.imul(2, _0x2c9e79[0] ^ 2028 | Math.imul(2, _0x2c9e79[0] & 2028)) - (_0x2c9e79[0] ^ 2028 ^ Math.imul(2, _0x2c9e79[0] & 2028)) | 0) - 14769 | 0) - 1) * (((2900 | _0x2c9e79[0]) + (~(_0x2c9e79[0] & 2900) + 1 | 0) | 0) - 16113 | 0);
                const _0xb2a673 = -(((Math.imul(2 & (2409 | _0x2c9e79[1]), 2 | (2409 | _0x2c9e79[1])) + Math.imul(2 & ~(_0x2c9e79[1] | 2409), -3 & ((_0x2c9e79[1] ^ 2409) + (_0x2c9e79[1] & 2409) | 0)) | 0) - ((2409 | _0x2c9e79[1]) & ~~(~_0x2c9e79[1] | -2410)) | 0) - 18573 | 0) - _0x2177ea % (((3883 | _0x2c9e79[1]) + (~(_0x2c9e79[1] & 3883) + 1 | 0) | 0) - 12253 | 0) * _0x19cbde(623);
                const _0xb74b0a = (((_0x2c9e79[0] ^ (-12104 | 0)) + Math.imul(2, _0x2c9e79[0] & (Math.imul(2, -12105 | 1) - (-12105 ^ 1) | 0)) | 0) - 1630 | 0) + _0x2177ea % (((15540 | _0x2c9e79[2]) + (~(_0x2c9e79[2] & 15540) + 1 | 0) | 0) - 23433 | 0);
                _0xddf383.push({
                    x: _0x33d528,
                    y: _0x465523,
                    z: _0xb2a673,
                    _0x9a0c76: _0xb74b0a
                });
            }
            _$st4a458d ^= 18716;
            break;
        case 48035:
            _$st4a458d ^= 27292;
            break;
        case 62051:
            return {
                _0x384880: _0xcf3f7c,
                _0x7cf453: 0,
                _0x1c0fb3: 0,
                _0x35d4e5: (Math.imul(2, _0x2c9e79[2] ^ 3495 | Math.imul(2, _0x2c9e79[2] & 3495)) - (_0x2c9e79[2] ^ 3495 ^ Math.imul(2, _0x2c9e79[2] & 3495)) | 0) - 29801 | 0,
                _0x6444c6: ~(~~(~_0x2c9e79[2] & -9772) | ~~(((_0x2c9e79[2] + 9771 | 0) + Math.imul(_0x2c9e79[2] + 9771 | 0, _0x2c9e79[2] + 9771 | 0) | 0) - ((_0x2c9e79[2] | 9771) + (Math.imul(_0x2c9e79[2] - 9771 | 0, _0x2c9e79[2] - 9771 | 0) + Math.imul(4, Math.imul(_0x2c9e79[2], 9771)) | 0) | 0) | 0)) - 16613 | 0,
                score: 0,
                _0x8cf146: 1,
                _0x4ead73: 0,
                _0xcfe11: 0,
                _0x2401d3: _0xddf383,
                _0xdb8fa4: _0x634452(_0xcf3f7c, 1),
                _0x793c03: _0xf58eb0(0, 0, 0)
            };
        case 18042:
            _0x324818 = ((((_0x2c9e79[3] | 90025012) ^ (((_0x2c9e79[3] + 90025012 | 0) + Math.imul(_0x2c9e79[3] & 1, _0x2c9e79[3] & 1) | 0) - ((_0x2c9e79[3] | 90025012) + (_0x2c9e79[3] & 1) | 0) | 0)) + Math.imul(~(~_0x2c9e79[3] & -90025013) & 1, (_0x2c9e79[3] | 90025012) & 1) | 0) - (Math.imul(2, ~(_0x2c9e79[3] | 90025012) & (_0x2c9e79[3] & 90025012)) + ((90025012 | _0x2c9e79[3]) & 1) | 0) | 0) >>> 0;
            _$st4a458d ^= 64773;
            break;
        case 32939:
            _0xddf383 = [];
            _$st4a458d ^= 50897;
            break;
        }
    }
}
function _0x98a389(_0x7f942b, _0xe6cc50, _0xd282f1, _0x90433a) {
    let _0xf1347a;
    let _$std2f0e1 = 14534;
    while (_$std2f0e1 !== 7144) {
        switch (_$std2f0e1) {
        case 34694:
            if (_0xd6307a * (_0xd6307a + 1) * (_0xd6307a + 2) % 6 === 0 && _0xf1347a !== _0x7f942b._0x8cf146) {
                _0x7f942b._0x8cf146 = _0xf1347a;
                _0x7f942b._0xdb8fa4 = _0x634452(_0x7f942b._0x384880, _0x7f942b._0x8cf146);
            }
            _$std2f0e1 ^= 42378;
            break;
        case 49955:
            _0xf1347a = 1 + Math.floor(_0x7f942b.score / ((((_0x2c9e79[2] | 4212) + Math.imul(_0x2c9e79[2] & 2, _0x2c9e79[2] & 2) | 0) + ((_0x2c9e79[2] & 4212) - Math.imul(2, _0x2c9e79[2] & 2) | 0) | 0) - 30118 | 0));
            _$std2f0e1 ^= 17573;
            break;
        case 52051:
            for (let _0x70cdc8 = 0; _0x70cdc8 < _0x7f942b._0x2401d3.length; _0x70cdc8++) {
                const _0x5648b9 = _0x7f942b._0x2401d3[_0x70cdc8];
                _0x5648b9.z += _0x5648b9._0x9a0c76 * _0xe6cc50;
                if ((7 * (_0xd6307a * _0xd6307a) - 1) % 7 !== 0 && _0x5648b9.z > (~(~~(~_0x2c9e79[0] & -13123) | ~~(((_0x2c9e79[0] + 13122 | 0) + Math.imul(_0x2c9e79[0] + 13122 | 0, _0x2c9e79[0] + 13122 | 0) | 0) - ((_0x2c9e79[0] | 13122) + (Math.imul(_0x2c9e79[0] - 13122 | 0, _0x2c9e79[0] - 13122 | 0) + Math.imul(4, Math.imul(_0x2c9e79[0], 13122)) | 0) | 0) | 0)) - 1771 | 0)) {
                    _0x5648b9.z = -(((_0x2c9e79[1] ^ 14604 ^ Math.imul(2, 14604 & ~_0x2c9e79[1])) - Math.imul(2, ~(_0x2c9e79[1] ^ 14604) & Math.imul(2, 14604 & ~_0x2c9e79[1])) | 0) - 1498 | 0);
                    _0x7f942b.score += ((_0x2c9e79[0] ^ 14861 ^ Math.imul(2, 14861 & ~_0x2c9e79[0])) - Math.imul(2, ~(_0x2c9e79[0] ^ 14861) & Math.imul(2, 14861 & ~_0x2c9e79[0])) | 0) + 1130 | 0;
                }
                const _0x9c8136 = _0x5648b9.x - _0x7f942b._0x7cf453;
                const _0x984a29 = _0x5648b9.y - _0x7f942b._0x1c0fb3;
                const _0xeb7931 = _0x5648b9.z;
                const _0x50b127 = Math.sqrt(_0x9c8136 * _0x9c8136 + _0x984a29 * _0x984a29 + _0xeb7931 * _0xeb7931);
                if ((7 * (_0xd6307a * _0xd6307a) - 1) % 7 !== 0 && _0x50b127 < _0x19cbde(624)) {
                    const _0x31e408 = _0xfc82ea(_0x50b127, _0x5648b9._0x9a0c76, _0x7f942b._0x6444c6);
                    if (_0xd6307a * (_0xd6307a + 1) * (_0xd6307a + 2) % 6 === 0 && _0x31e408 > 0) {
                        _0x7f942b._0x35d4e5 = Math.max(0, _0x7f942b._0x35d4e5 - _0x31e408);
                        _0x7f942b._0x6444c6 = Math.max(0, _0x7f942b._0x6444c6 - (~(~~(~_0x2c9e79[2] & -11558) | ~~(((_0x2c9e79[2] + 11557 | 0) + Math.imul(_0x2c9e79[2] + 11557 | 0, _0x2c9e79[2] + 11557 | 0) | 0) - ((_0x2c9e79[2] | 11557) + (Math.imul(_0x2c9e79[2] - 11557 | 0, _0x2c9e79[2] - 11557 | 0) + Math.imul(4, Math.imul(_0x2c9e79[2], 11557)) | 0) | 0) | 0)) - 18943 | 0));
                        _0x7f942b._0xcfe11 += 1;
                        _0x5648b9.z = -(((_0x2c9e79[1] ^ (-5015 | 0)) + Math.imul(2, _0x2c9e79[1] & (Math.imul(2, -5016 | 1) - (-5016 ^ 1) | 0)) | 0) - 11087 | 0);
                    }
                }
            }
            _$std2f0e1 ^= 2160;
            break;
        case 58296:
            _0x7f942b._0x7cf453 = Math.max(-((Math.imul(2, _0x2c9e79[2] ^ 10660 | Math.imul(2, _0x2c9e79[2] & 10660)) - (_0x2c9e79[2] ^ 10660 ^ Math.imul(2, _0x2c9e79[2] & 10660)) | 0) - 37056 | 0), Math.min((Math.imul(2, _0x2c9e79[1] ^ 14763 | Math.imul(2, _0x2c9e79[1] & 14763)) - (_0x2c9e79[1] ^ 14763 ^ Math.imul(2, _0x2c9e79[1] & 14763)) | 0) - 30927 | 0, _0x7f942b._0x7cf453 + _0xd282f1 * (((_0x2c9e79[0] ^ (-9301 | 0)) + Math.imul(2, _0x2c9e79[0] & (Math.imul(2, -9302 | 1) - (-9302 ^ 1) | 0)) | 0) - 4431 | 0) * _0xe6cc50));
            _$std2f0e1 ^= 10213;
            break;
        case 8716:
            _0x7f942b._0x793c03 = _0xf58eb0(_0x7f942b.score, _0x7f942b._0x4ead73, _0x7f942b._0xcfe11);
            _$std2f0e1 ^= 14820;
            break;
        case 6449:
            _$std2f0e1 ^= 8695;
            break;
        case 50269:
            _0x7f942b._0x1c0fb3 = Math.max(-(((3126 | _0x2c9e79[2]) + (~(_0x2c9e79[2] & 3126) + 1 | 0) | 0) - 27402 | 0), Math.min((((_0x2c9e79[1] | 7959) + ~(_0x2c9e79[1] & 7959) | 0) - (_0x2c9e79[1] | 7959 | ~(_0x2c9e79[1] & 7959)) | 0) - 8243 | 0, _0x7f942b._0x1c0fb3 + _0x90433a * (((Math.imul(2 & (6918 | _0x2c9e79[2]), 2 | (6918 | _0x2c9e79[2])) + Math.imul(2 & ~(_0x2c9e79[2] | 6918), -3 & ((_0x2c9e79[2] ^ 6918) + (_0x2c9e79[2] & 6918) | 0)) | 0) - ((6918 | _0x2c9e79[2]) & ~~(~_0x2c9e79[2] | -6919)) | 0) - 33315 | 0) * _0xe6cc50));
            _$std2f0e1 ^= 3854;
            break;
        case 14534:
            _0x7f942b._0x4ead73 += 1;
            _$std2f0e1 ^= 56190;
            break;
        }
    }
}
function _0x3358a8(_0xfa6418) {
    const _0xae5468 = new IcosahedronGeometry(0.55, 0);
    const _0xd6327c = new MeshStandardMaterial({
        color: 6583435,
        roughness: 0.65,
        metalness: 0.25
    });
    const _0x9a7fd3 = new InstancedMesh(_0xae5468, _0xd6327c, _0xfa6418);
    const _0x303b1c = new Object3D();
    function _0xa24731(_0xc3c4a9, _0x5bbebd) {
        for (let _0xeab70a = 0; _0xeab70a < _0xc3c4a9.length; _0xeab70a++) {
            const _0xab0aae = _0xc3c4a9[_0xeab70a];
            _0x303b1c.position.set(_0xab0aae.x, _0xab0aae.y, _0xab0aae.z);
            _0x303b1c.rotation.set(_0x5bbebd * 0.7 + _0xeab70a * 0.1, _0x5bbebd * 0.5 + _0xeab70a * 0.2, 0);
            _0x303b1c.updateMatrix();
            _0x9a7fd3.setMatrixAt(_0xeab70a, _0x303b1c.matrix);
        }
        _0x9a7fd3.instanceMatrix.needsUpdate = true;
    }
    return {
        mesh: _0x9a7fd3,
        _0xe96333: _0xa24731
    };
}
const _0xb1828f = function (_0xec4900) {
    return (_0xec4900 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(379);
const _0xe4d874 = function (_0xd25238, _0x97dd4a) {
    const _0xdd8bb2 = [];
    for (let _0x9d6fa3 = 0; _0x9d6fa3 < _0xd25238.length; _0x9d6fa3++) {
        _0xdd8bb2.push((_0xd25238[_0x9d6fa3] ^ _0x97dd4a) >>> 0);
    }
    return _0xdd8bb2;
}([
    1303421983,
    1303443638,
    1303434785,
    1928680330,
    2111241743
], 1303439863);
var _0x8ed3d;
function _0x93683e(_0xc225ee, _0x6d0c3d, _0xec05e0) {
    if (((_0xb1828f | 1) & 1) === 1 && !_0x8ed3d) {
        ;
        let _0xd2cdd;
        if (((_0xb1828f | 1) & 1) === 1 && typeof Buffer !== 'undefined') {
            _0xd2cdd = Buffer.from('ypS95s4DN64u2oKumCL7Gsg1lfZo8AEml2pQCMzUQDxoYsz5jnGNF+NzzckRQS4eDa699xf58WPN0dm+28kY2BmmGJOw3dg7nvcCC6Oysa/ZWJ0qtXW8qmpUwpKqCrR8el8DW2xbL1EjO50RTks8AzfXJf9olZ6zj/NYwy1uPzrDGM7OwpwJ8JGIdrOCzOyZQTA1+t+HME8jBQQ5w2POoo6lPN3UHYepScD1bi1+UWTEQ/YLvtQIoJY9C+Er3emmCvz8lynPqiEfY8+h1iRQd9UAPh8BDzMI8WtaZ5hcVv2S8QucaMUplzaXeXeSjlpjyCQEOboOZ4g+CIDp/KRpYskXyXo3ikAqoqSNCpT1caYkXQ3arFWZS1XdqxM4oe3wLlt7WYeJeNQhMj16e2a96e6pIF4+EQi902hvEim3N630PWAAdqs24zn6gsZfPk8geG47iwBy0nWykZloIiuSrL6VYRu+0Yl/FhjEIRvnTRrhO/FvdMavl3Slbgug346rRdcI5EuRy76u4IaGlm4o2EbTf++Q13s1z7+qBruMHWSrHJO2degKw5acEDmmVdCzlmACCJDVWJ/c2vyyzNGYVuZFw6HFI11E69Ch02P5tXSu8kPwIiM3yQM5hOZqU/BkpgUY+BMohODGVrSbObsW91XTYevJTB0iOYLJWmebCZ7q/Kplz+Is0dUYjkfh13PFd5/yRpGdoezieHLYWmaLNpwNqF9/C5++hPml0Oq8oYXp/osvAhUK3rKMJ9+Fn9mmGej+uj8BPSJm/PZzjVjKQHbJSdqi7PVzgrONEz4K5gf0PUqOAmallpO4YFS+377IZeyMc4xnx2xyhz0UQl15CJUweTFJqiuDihFKnAra9GFCURyEroleMg5gO2tZa0WevP9uIVTyZOr/mi10kp0aqwj62qOQ5wrRkMKIDddSoI1XxnfGGLL/z8+h1XHN2ucDAl4iPHxvTmPfg6h19+Fi8y5fT2osxwvu4jwkRpCrSdUGVZ+A9Sq3WM7v1xbArsYwK9MPIBIb+EWy4gB0u3bs6vCe6v6C+O2meVLjTVsjb3s8Xw6B9FIETBI1+9GZQCm+/5ZnjDuMZcqFmRUXzML7yGPERfrpGak+JGsjXCaRrY+NYvQ32AyNF/NOFRbxeHHsyglkaYfPPnogJ3xFnxrGM8uKO5k7+l/C+I8lhN7Y5EFoHPy1rpGsfmSqkapRAz80d/ZvSw3xo+h8x09erqlVTCrv131PSHB1y6G5WEB6Jpex0OGSBjuRkGabFsBFALV2ouo/22SnHWSqU4gRIZPPz6HA0rPXOBhjk2iG1jdwASHWjg==', String.fromCharCode(~(-103 | ~(-1 - (((106 | 0) + Math.imul(68 & 1, 68 & 1) | 0) - ((68 | 38) + (68 & 1) | 0) | 0) | 0)), ((71 | 38) + -7 | 0) - (71 | 38 | -7) | 0, ~(-120 | ~(-1 - (((123 | 0) + Math.imul(85 & 1, 85 & 1) | 0) - ((85 | 38) + (85 & 1) | 0) | 0) | 0)), (((67 | 38) ^ (((105 | 0) + Math.imul(67 & 1, 67 & 1) | 0) - ((67 | 38) + (67 & 1) | 0) | 0)) + Math.imul(103 & 1, (67 | 38) & 1) | 0) - (Math.imul(2, -104 & (67 & 38)) + ((38 | 67) & 1) | 0) | 0, ((16 | 38) + Math.imul(38 & 2, 38 & 2) | 0) + (~((16 & 38) + Math.imul(2, 38 & 2) | 0) + 1 | 0) | 0, (((18 | 38) ^ (((56 | 0) + Math.imul(18 & 1, 18 & 1) | 0) - ((18 | 38) + (18 & 1) | 0) | 0)) + Math.imul(54 & 1, (18 | 38) & 1) | 0) - (Math.imul(2, -55 & (18 & 38)) + ((38 | 18) & 1) | 0) | 0));
        } else {
            const _0xf809e5 = atob('ypS95s4DN64u2oKumCL7Gsg1lfZo8AEml2pQCMzUQDxoYsz5jnGNF+NzzckRQS4eDa699xf58WPN0dm+28kY2BmmGJOw3dg7nvcCC6Oysa/ZWJ0qtXW8qmpUwpKqCrR8el8DW2xbL1EjO50RTks8AzfXJf9olZ6zj/NYwy1uPzrDGM7OwpwJ8JGIdrOCzOyZQTA1+t+HME8jBQQ5w2POoo6lPN3UHYepScD1bi1+UWTEQ/YLvtQIoJY9C+Er3emmCvz8lynPqiEfY8+h1iRQd9UAPh8BDzMI8WtaZ5hcVv2S8QucaMUplzaXeXeSjlpjyCQEOboOZ4g+CIDp/KRpYskXyXo3ikAqoqSNCpT1caYkXQ3arFWZS1XdqxM4oe3wLlt7WYeJeNQhMj16e2a96e6pIF4+EQi902hvEim3N630PWAAdqs24zn6gsZfPk8geG47iwBy0nWykZloIiuSrL6VYRu+0Yl/FhjEIRvnTRrhO/FvdMavl3Slbgug346rRdcI5EuRy76u4IaGlm4o2EbTf++Q13s1z7+qBruMHWSrHJO2degKw5acEDmmVdCzlmACCJDVWJ/c2vyyzNGYVuZFw6HFI11E69Ch02P5tXSu8kPwIiM3yQM5hOZqU/BkpgUY+BMohODGVrSbObsW91XTYevJTB0iOYLJWmebCZ7q/Kplz+Is0dUYjkfh13PFd5/yRpGdoezieHLYWmaLNpwNqF9/C5++hPml0Oq8oYXp/osvAhUK3rKMJ9+Fn9mmGej+uj8BPSJm/PZzjVjKQHbJSdqi7PVzgrONEz4K5gf0PUqOAmallpO4YFS+377IZeyMc4xnx2xyhz0UQl15CJUweTFJqiuDihFKnAra9GFCURyEroleMg5gO2tZa0WevP9uIVTyZOr/mi10kp0aqwj62qOQ5wrRkMKIDddSoI1XxnfGGLL/z8+h1XHN2ucDAl4iPHxvTmPfg6h19+Fi8y5fT2osxwvu4jwkRpCrSdUGVZ+A9Sq3WM7v1xbArsYwK9MPIBIb+EWy4gB0u3bs6vCe6v6C+O2meVLjTVsjb3s8Xw6B9FIETBI1+9GZQCm+/5ZnjDuMZcqFmRUXzML7yGPERfrpGak+JGsjXCaRrY+NYvQ32AyNF/NOFRbxeHHsyglkaYfPPnogJ3xFnxrGM8uKO5k7+l/C+I8lhN7Y5EFoHPy1rpGsfmSqkapRAz80d/ZvSw3xo+h8x09erqlVTCrv131PSHB1y6G5WEB6Jpex0OGSBjuRkGabFsBFALV2ouo/22SnHWSqU4gRIZPPz6HA0rPXOBhjk2iG1jdwASHWjg==');
            _0xd2cdd = new Uint8Array(_0xf809e5.length);
            for (let _0xe9b51d = 0; _0xe9b51d < _0xf809e5.length; _0xe9b51d++) {
                _0xd2cdd[_0xe9b51d] = _0xf809e5.charCodeAt(_0xe9b51d);
            }
        }
        const _0x7d7136 = ((typeof Object.freeze === 'function' ? ((_0xe4d874[2] ^ (-4935 | 0)) + Math.imul(2, _0xe4d874[2] & (Math.imul(2, -4936 | 1) - (-4936 ^ 1) | 0)) | 0) - 11307 | 0 : 0) ^ Math.imul((((_0xe4d874[1] | 8840) + ~(_0xe4d874[1] & 8840) | 0) - (_0xe4d874[1] | 8840 | ~(_0xe4d874[1] & 8840)) | 0) - 13248 | 0, ((((_0xe4d874[1] | 1369) ^ (((_0xe4d874[1] + 1369 | 0) + Math.imul(_0xe4d874[1] & 1, _0xe4d874[1] & 1) | 0) - ((_0xe4d874[1] | 1369) + (_0xe4d874[1] & 1) | 0) | 0)) + Math.imul(~(~_0xe4d874[1] & -1370) & 1, (_0xe4d874[1] | 1369) & 1) | 0) - (Math.imul(2, ~(_0xe4d874[1] | 1369) & (_0xe4d874[1] & 1369)) + ((1369 | _0xe4d874[1]) & 1) | 0) | 0) - 5126 | 0) & ((Math.imul(2, _0xe4d874[0] ^ 11785 | Math.imul(2, _0xe4d874[0] & 11785)) - (_0xe4d874[0] ^ 11785 ^ Math.imul(2, _0xe4d874[0] & 11785)) | 0) - 31474 | 0) ^ Array.prototype.push.length << (((9639 | _0xe4d874[1]) + (~(_0xe4d874[1] & 9639) + 1 | 0) | 0) - 13538 | 0) ^ (typeof Uint8Array === 'function' ? ((_0xe4d874[1] ^ (-13210 | 0)) + Math.imul(2, _0xe4d874[1] & (Math.imul(2, -13211 | 1) - (-13211 ^ 1) | 0)) | 0) + 8877 | 0 : 0)) & (~(~~(~_0xe4d874[1] & -6491) | ~~(((_0xe4d874[1] + 6490 | 0) + Math.imul(_0xe4d874[1] + 6490 | 0, _0xe4d874[1] + 6490 | 0) | 0) - ((_0xe4d874[1] | 6490) + (Math.imul(_0xe4d874[1] - 6490 | 0, _0xe4d874[1] - 6490 | 0) + Math.imul(4, Math.imul(_0xe4d874[1], 6490)) | 0) | 0) | 0)) - 1820 | 0);
        const _0x92c541 = (_0xd2cdd[0] ^ (((8296 | _0xe4d874[0]) + (~(_0xe4d874[0] & 8296) + 1 | 0) | 0) - 27868 | 0) ^ _0x7d7136) & (((_0xe4d874[2] ^ (-10261 | 0)) + Math.imul(2, _0xe4d874[2] & (Math.imul(2, -10262 | 1) - (-10262 ^ 1) | 0)) | 0) - 5826 | 0);
        const _0x542f66 = (_0xd2cdd[1] ^ (((15435 | _0xe4d874[0]) + (~(_0xe4d874[0] & 15435) + 1 | 0) | 0) - 28895 | 0) ^ _0x7d7136 >>> 1 & (((15382 | _0xe4d874[1]) + (~(_0xe4d874[1] & 15382) + 1 | 0) | 0) - 11352 | 0)) & (((11771 | _0xe4d874[2]) + (~(_0xe4d874[2] & 11771) + 1 | 0) | 0) - 4398 | 0);
        const _0xd8318d = new Uint8Array(_0xd2cdd.length - ((Math.imul(2, _0xe4d874[1] ^ 16280 | Math.imul(2, _0xe4d874[1] & 16280)) - (_0xe4d874[1] ^ 16280 ^ Math.imul(2, _0xe4d874[1] & 16280)) | 0) - 20695 | 0));
        let _0x9cb58c = _0x92c541 & ((Math.imul(2, _0xe4d874[0] ^ 1586 | Math.imul(2, _0xe4d874[0] & 1586)) - (_0xe4d874[0] ^ 1586 ^ Math.imul(2, _0xe4d874[0] & 1586)) | 0) - 21275 | 0);
        for (let _0xe9b51d = 0; _0xe9b51d < _0xd8318d.length; _0xe9b51d++) {
            const _0xf40ddf = _0xd2cdd[_0xe9b51d + ((((_0xe4d874[2] | 2346) + ~(_0xe4d874[2] & 2346) | 0) - (_0xe4d874[2] | 2346 | ~(_0xe4d874[2] & 2346)) | 0) - 14074 | 0)] ^ _0x9cb58c;
            _0xd8318d[_0xe9b51d] = _0xf40ddf;
            _0x9cb58c = Math.imul(~(~(_0xf40ddf | 0 | (_0x9cb58c | 0)) | ~(-1 - ((((_0x9cb58c | 0) + (_0xf40ddf | 0) | 0) + Math.imul((_0x9cb58c | 0) & 1, (_0x9cb58c | 0) & 1) | 0) - ((_0x9cb58c | 0 | (_0xf40ddf | 0)) + ((_0x9cb58c | 0) & 1) | 0) | 0) | 0)), _0x542f66) + (_0xe9b51d & (((_0xe4d874[0] ^ (-11127 | 0)) + Math.imul(2, _0xe4d874[0] & (Math.imul(2, -11128 | 1) - (-11128 ^ 1) | 0)) | 0) - 8786 | 0)) + 1 & ((Math.imul(2, _0xe4d874[0] ^ 5242 | Math.imul(2, _0xe4d874[0] & 5242)) - (_0xe4d874[0] ^ 5242 ^ Math.imul(2, _0xe4d874[0] & 5242)) | 0) - 24931 | 0);
        }
        const _0x76ebd6 = (_0xd8318d[0] << (((((_0xe4d874[2] | 12724) ^ (((_0xe4d874[2] + 12724 | 0) + Math.imul(_0xe4d874[2] & 1, _0xe4d874[2] & 1) | 0) - ((_0xe4d874[2] | 12724) + (_0xe4d874[2] & 1) | 0) | 0)) + Math.imul(~(~_0xe4d874[2] & -12725) & 1, (_0xe4d874[2] | 12724) & 1) | 0) - (Math.imul(2, ~(_0xe4d874[2] | 12724) & (_0xe4d874[2] & 12724)) + ((12724 | _0xe4d874[2]) & 1) | 0) | 0) - 3658 | 0) | _0xd8318d[1] << (((((_0xe4d874[2] | 2096) ^ (((_0xe4d874[2] + 2096 | 0) + Math.imul(_0xe4d874[2] & 1, _0xe4d874[2] & 1) | 0) - ((_0xe4d874[2] | 2096) + (_0xe4d874[2] & 1) | 0) | 0)) + Math.imul(~(~_0xe4d874[2] & -2097) & 1, (_0xe4d874[2] | 2096) & 1) | 0) - (Math.imul(2, ~(_0xe4d874[2] | 2096) & (_0xe4d874[2] & 2096)) + ((2096 | _0xe4d874[2]) & 1) | 0) | 0) - 14294 | 0) | _0xd8318d[(Math.imul(2, _0xe4d874[0] ^ 1051 | Math.imul(2, _0xe4d874[0] & 1051)) - (_0xe4d874[0] ^ 1051 ^ Math.imul(2, _0xe4d874[0] & 1051)) | 0) - 20993 | 0] << (((_0xe4d874[2] ^ (-6032 | 0)) + Math.imul(2, _0xe4d874[2] & (Math.imul(2, -6033 | 1) - (-6033 ^ 1) | 0)) | 0) - 10302 | 0) | _0xd8318d[(Math.imul(2, ((_0xe4d874[1] ^ 10179) + Math.imul(10179 & 1, 10179 & 1) | 0) + ((_0xe4d874[1] & 10179) - (10179 & 1) | 0) | 0 | 10179 & _0xe4d874[1]) - ((_0xe4d874[1] | 10179) ^ 10179 & _0xe4d874[1]) | 0) - 14593 | 0]) >>> 0;
        let _0x3e47b1 = (((3583340696 | 3007509967) + Math.imul(3007509967 & 2, 3007509967 & 2) | 0) + (~((3583340696 & 3007509967) + Math.imul(2, 3007509967 & 2) | 0) + 1 | 0) | 0) >>> 0;
        const _0x1b567a = ((((1476197914 | 3007509967) ^ (((4483707881 | 0) + Math.imul(1476197914 & 1, 1476197914 & 1) | 0) - ((1476197914 | 3007509967) + (1476197914 & 1) | 0) | 0)) + Math.imul(-134283297 & 1, (1476197914 | 3007509967) & 1) | 0) - (Math.imul(2, 134283296 & (1476197914 & 3007509967)) + ((3007509967 | 1476197914) & 1) | 0) | 0) >>> 0;
        for (let _0xe9b51d = (Math.imul(2, _0xe4d874[0] ^ 1936 | Math.imul(2, _0xe4d874[0] & 1936)) - (_0xe4d874[0] ^ 1936 ^ Math.imul(2, _0xe4d874[0] & 1936)) | 0) - 21876 | 0; _0xe9b51d < _0xd8318d.length; _0xe9b51d++) {
            _0x3e47b1 ^= _0xd8318d[_0xe9b51d];
            _0x3e47b1 = Math.imul(_0x3e47b1, _0x1b567a);
        }
        if (_0xb1828f * (_0xb1828f + 1) * (_0xb1828f + 2) % 6 === 0 && _0x3e47b1 >>> 0 !== _0x76ebd6) {
            throw new Error(String.fromCharCode(~(-104 | ~~(((137 | 0) + Math.imul(137 | 0, 137 | 0) | 0) - ((38 | 99) + (Math.imul(-61 | 0, -61 | 0) + Math.imul(4, Math.imul(38, 99)) | 0) | 0) | 0)), (((60 | 99) ^ (((159 | 0) + Math.imul(60 & 1, 60 & 1) | 0) - ((60 | 99) + (60 & 1) | 0) | 0)) + Math.imul(127 & 1, (60 | 99) & 1) | 0) - (Math.imul(2, -128 & (60 & 99)) + ((99 | 60) & 1) | 0) | 0, ((32 | 99) + Math.imul(99 & 2, 99 & 2) | 0) + (~((32 & 99) + Math.imul(2, 99 & 2) | 0) + 1 | 0) | 0, ~(-108 | ~~(((142 | 0) + Math.imul(142 | 0, 142 | 0) | 0) - ((43 | 99) + (Math.imul(-56 | 0, -56 | 0) + Math.imul(4, Math.imul(43, 99)) | 0) | 0) | 0)), ~(-108 | ~~(((139 | 0) + Math.imul(139 | 0, 139 | 0) | 0) - ((40 | 99) + (Math.imul(-59 | 0, -59 | 0) + Math.imul(4, Math.imul(40, 99)) | 0) | 0) | 0))));
        }
        let _0xd1c34b = (((_0xe4d874[0] | 2956) + ~(_0xe4d874[0] & 2956) | 0) - (_0xe4d874[0] | 2956 | ~(_0xe4d874[0] & 2956)) | 0) - 18016 | 0;
        const _0x63b3e2 = () => {
            const _0x9fec23 = _0xd8318d[_0xd1c34b] << (((11506 | _0xe4d874[1]) + (~(_0xe4d874[1] & 11506) + 1 | 0) | 0) - 15787 | 0) | _0xd8318d[_0xd1c34b + 1];
            _0xd1c34b += ~(~(8753 | _0xe4d874[0]) | ~(-1 - (((_0xe4d874[0] + 8753 | 0) + Math.imul(_0xe4d874[0] & 1, _0xe4d874[0] & 1) | 0) - ((_0xe4d874[0] | 8753) + (_0xe4d874[0] & 1) | 0) | 0) | 0)) - 28631 | 0;
            return _0x9fec23;
        };
        const _0x8e6e62 = _0x63b3e2();
        const _0xd5833a = Object.create(null);
        for (let _0xe9b51d = 0; _0xe9b51d < _0x8e6e62; _0xe9b51d++) {
            const _0xa9cead = _0x63b3e2();
            const _0x46a426 = _0x63b3e2();
            const _0xa3085b2 = _0x63b3e2();
            _0xd5833a[_0xa9cead] = [
                _0x46a426,
                _0xa3085b2
            ];
        }
        const _0x2ad7de = _0x63b3e2();
        const _0xc97f712 = new Array(_0x2ad7de);
        const _0xe09fc1 = new DataView(_0xd8318d.buffer, _0xd8318d.byteOffset, _0xd8318d.byteLength);
        const _0xcf976d = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0xe9b51d = 0; _0xe9b51d < _0x2ad7de; _0xe9b51d++) {
            const _0xf364e6 = _0xd8318d[_0xd1c34b++];
            if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && _0xf364e6 === 0) {
                _0xc97f712[_0xe9b51d] = void 0;
            } else {
                if (((_0xb1828f | 1) & 1) === 1 && _0xf364e6 === 1) {
                    _0xc97f712[_0xe9b51d] = null;
                } else {
                    if (_0xb1828f * (_0xb1828f + 1) * (_0xb1828f + 2) % 6 === 0 && _0xf364e6 === (((_0xe4d874[1] ^ (-14927 | 0)) + Math.imul(2, _0xe4d874[1] & (Math.imul(2, -14928 | 1) - (-14928 ^ 1) | 0)) | 0) + 10512 | 0)) {
                        _0xc97f712[_0xe9b51d] = false;
                    } else {
                        if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && _0xf364e6 === (((15321 | _0xe4d874[1]) + (~(_0xe4d874[1] & 15321) + 1 | 0) | 0) - 10901 | 0)) {
                            _0xc97f712[_0xe9b51d] = true;
                        } else {
                            if (((_0xb1828f | 1) & 1) === 1 && _0xf364e6 === (~(~(9057 | _0xe4d874[1]) | ~(-1 - (((_0xe4d874[1] + 9057 | 0) + Math.imul(_0xe4d874[1] & 1, _0xe4d874[1] & 1) | 0) - ((_0xe4d874[1] | 9057) + (_0xe4d874[1] & 1) | 0) | 0) | 0)) - 12828 | 0)) {
                                _0xc97f712[_0xe9b51d] = _0xe09fc1.getFloat64(_0xd1c34b, false);
                                _0xd1c34b += ((13771 | _0xe4d874[1]) + (~(_0xe4d874[1] & 13771) + 1 | 0) | 0) - 9346 | 0;
                            } else {
                                if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && _0xf364e6 === (((13670 | _0xe4d874[2]) + (~(_0xe4d874[2] & 13670) + 1 | 0) | 0) - 2731 | 0)) {
                                    const _0x457e9c = _0x63b3e2();
                                    const _0xac5c24 = _0xd8318d.subarray(_0xd1c34b, _0xd1c34b + _0x457e9c);
                                    _0xd1c34b += _0x457e9c;
                                    _0xc97f712[_0xe9b51d] = _0xcf976d ? _0xcf976d.decode(_0xac5c24) : Buffer.from(_0xac5c24).toString(String.fromCharCode(~(-128 | ~(-1 - (((137 | 0) + Math.imul(31 & 1, 31 & 1) | 0) - ((31 | 106) + (31 & 1) | 0) | 0) | 0)), ((30 | 106) + -11 | 0) - (30 | 106 | -11) | 0, ~(-111 | ~(-1 - (((118 | 0) + Math.imul(12 & 1, 12 & 1) | 0) - ((12 | 106) + (12 & 1) | 0) | 0) | 0)), ~(-123 | ~(-1 - (((188 | 0) + Math.imul(82 & 1, 82 & 1) | 0) - ((82 | 106) + (82 & 1) | 0) | 0) | 0))));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0xf34fbe = _0x63b3e2();
        const _0x21d6b12 = _0xd8318d.subarray(_0xd1c34b, _0xd1c34b + _0xf34fbe);
        _0x8ed3d = [
            _0xd5833a,
            _0xc97f712,
            _0x21d6b12
        ];
    }
    const _0x998798 = _0x8ed3d[0][_0xc225ee];
    if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && !_0x998798) {
        throw new Error(String.fromCharCode(((105 | 44) + Math.imul(44 & 2, 44 & 2) | 0) + (~((105 & 44) + Math.imul(2, 44 & 2) | 0) + 1 | 0) | 0, ~(-128 | ~~(((159 | 0) + Math.imul(159 | 0, 159 | 0) | 0) - ((115 | 44) + (Math.imul(71 | 0, 71 | 0) + Math.imul(4, Math.imul(115, 44)) | 0) | 0) | 0)), ((99 | 44) + Math.imul(44 & 2, 44 & 2) | 0) + (~((99 & 44) + Math.imul(2, 44 & 2) | 0) + 1 | 0) | 0, (((124 | 44) ^ (((168 | 0) + Math.imul(124 & 1, 124 & 1) | 0) - ((124 | 44) + (124 & 1) | 0) | 0)) + Math.imul(124 & 1, (124 | 44) & 1) | 0) - (Math.imul(2, -125 & (124 & 44)) + ((44 | 124) & 1) | 0) | 0));
    }
    const _0xc97f71 = _0x8ed3d[1];
    const _0x21d6b1 = _0x8ed3d[(((_0xe4d874[2] | 10614) + Math.imul(10614 & 2, 10614 & 2) | 0) + (~((_0xe4d874[2] & 10614) + Math.imul(2, 10614 & 2) | 0) + 1 | 0) | 0) - 5790 | 0];
    const _0xa3085b = _0x998798[1];
    const _0x3053a9 = new Array(_0xa3085b);
    for (let _0xe9b51d = 0; _0xe9b51d < _0xec05e0.length && _0xe9b51d < _0xa3085b; _0xe9b51d++) {
        _0x3053a9[_0xe9b51d] = _0xec05e0[_0xe9b51d];
    }
    const _0x3c8d9f = [];
    const _0x8d49bc = [];
    let _0x46e84b = _0x998798[0];
    const _0xbbe049 = () => {
        const _0x9fec23 = _0x21d6b1[_0x46e84b] << ((((_0xe4d874[0] | 4688) + ~(_0xe4d874[0] & 4688) | 0) - (_0xe4d874[0] | 4688 | ~(_0xe4d874[0] & 4688)) | 0) - 24496 | 0) | _0x21d6b1[_0x46e84b + 1];
        _0x46e84b += ((_0xe4d874[2] ^ (-3254 | 0)) + Math.imul(2, _0xe4d874[2] & (Math.imul(2, -3255 | 1) - (-3255 ^ 1) | 0)) | 0) - 13086 | 0;
        return _0x9fec23;
    };
    const _0x41881e = (_0x16aae5, _0x6b8e3e, _0x51d648) => {
        let _0x19d380;
        switch (_0x16aae5) {
        case 15:
            _0x19d380 = _0x6b8e3e >= _0x51d648;
            break;
        case 31:
            _0x19d380 = _0x6b8e3e instanceof _0x51d648;
            break;
        case 20:
            _0x19d380 = _0x6b8e3e > _0x51d648;
            break;
        case 22:
            _0x19d380 = _0x6b8e3e << _0x51d648;
            break;
        case 27:
            _0x19d380 = _0x6b8e3e * _0x51d648;
            break;
        case 14:
            _0x19d380 = ~(~(_0x51d648 | 0 | (_0x6b8e3e | 0)) | ~(-1 - ((((_0x6b8e3e | 0) + (_0x51d648 | 0) | 0) + Math.imul((_0x6b8e3e | 0) & 1, (_0x6b8e3e | 0) & 1) | 0) - ((_0x6b8e3e | 0 | (_0x51d648 | 0)) + ((_0x6b8e3e | 0) & 1) | 0) | 0) | 0));
            break;
        case 21:
            _0x19d380 = _0x6b8e3e in _0x51d648;
            break;
        case 29:
            _0x19d380 = _0x6b8e3e === _0x51d648;
            break;
        case 30:
            _0x19d380 = _0x6b8e3e - _0x51d648;
            break;
        case 23:
            _0x19d380 = _0x6b8e3e / _0x51d648;
            break;
        case 12:
            _0x19d380 = _0x6b8e3e == _0x51d648;
            break;
        case 17:
            _0x19d380 = _0x6b8e3e >> _0x51d648;
            break;
        case 11:
            _0x19d380 = _0x6b8e3e != _0x51d648;
            break;
        case 24:
            _0x19d380 = _0x6b8e3e + _0x51d648;
            break;
        case 32:
            _0x19d380 = _0x6b8e3e % _0x51d648;
            break;
        case 28:
            _0x19d380 = _0x6b8e3e < _0x51d648;
            break;
        case 25:
            _0x19d380 = _0x6b8e3e !== _0x51d648;
            break;
        case 26:
            _0x19d380 = _0x6b8e3e >>> _0x51d648;
            break;
        case 19:
            _0x19d380 = _0x6b8e3e ** _0x51d648;
            break;
        case 18:
            _0x19d380 = _0x6b8e3e & _0x51d648;
            break;
        case 16:
            _0x19d380 = _0x6b8e3e <= _0x51d648;
            break;
        case 13:
            _0x19d380 = _0x6b8e3e | _0x51d648;
            break;
        }
        return _0x19d380;
    };
    while (_0x46e84b < _0x21d6b1.length) {
        try {
            const _0x93a34b = (_0x21d6b1[_0x46e84b] ^ ((((_0xe4d874[1] | 15453) + ~(_0xe4d874[1] & 15453) | 0) - (_0xe4d874[1] | 15453 | ~(_0xe4d874[1] & 15453)) | 0) - 11397 | 0) + Math.imul(_0x46e84b, ((3956 | _0xe4d874[1]) + (~(_0xe4d874[1] & 3956) + 1 | 0) | 0) - 7694 | 0) & (((15520 | _0xe4d874[1]) + (~(_0xe4d874[1] & 15520) + 1 | 0) | 0) - 11490 | 0)) & ((((_0xe4d874[1] | 1909) + Math.imul(1909 & 2, 1909 & 2) | 0) + (~((_0xe4d874[1] & 1909) + Math.imul(2, 1909 & 2) | 0) + 1 | 0) | 0) - 5429 | 0);
            _0x46e84b++;
            switch (_0x93a34b) {
            case 193: {
                    const _0xc510cb = _0xbbe049();
                    const _0x9fec23 = _0x3c8d9f.pop();
                    if (((_0xb1828f | 1) & 1) === 1 && _0x9fec23 !== null && _0x9fec23 !== void 0) {
                        _0x46e84b = _0xc510cb;
                    }
                    break;
                }
            case 230: {
                    _0x8d49bc.pop();
                    break;
                }
            case 168: {
                    const _0xcad4f2 = _0xbbe049();
                    const _0x9fec23 = _0x3c8d9f.pop();
                    _0x3c8d9f.push(_0x9fec23);
                    _0x3053a9[_0xcad4f2] = _0x9fec23;
                    break;
                }
            case 44: {
                    const _0x1b567a = _0xbbe049();
                    const _0x3628ab = _0x3c8d9f.splice(_0x3c8d9f.length - _0x1b567a, _0x1b567a);
                    const _0xb4893f = _0x3c8d9f.pop();
                    _0x3c8d9f.push(_0xb4893f.apply(void 0, _0x3628ab));
                    break;
                }
            case 29: {
                    throw _0x3c8d9f.pop();
                }
            case 51: {
                    const _0xcad4f2 = _0xbbe049();
                    const _0x16aae5 = _0x21d6b1[_0x46e84b++];
                    _0x3053a9[_0xcad4f2] = _0x16aae5 === 1 ? _0x3053a9[_0xcad4f2] + 1 : _0x3053a9[_0xcad4f2] - 1;
                    break;
                }
            case 72: {
                    _0x3c8d9f.pop();
                    break;
                }
            case 196: {
                    _0x3053a9[_0xbbe049()] = _0x3c8d9f.pop();
                    break;
                }
            case 148: {
                    const _0xc510cb = _0xbbe049();
                    _0x46e84b = _0xc510cb | 0;
                    break;
                }
            case 220: {
                    _0x3c8d9f.push(_0x3c8d9f[_0x3c8d9f.length - 1]);
                    break;
                }
            case 3: {
                    _0x3c8d9f.push(_0x6d0c3d[_0xbbe049()][0]());
                    break;
                }
            case 75: {
                    _0x3c8d9f.push(_0xc97f71[_0xbbe049()]);
                    break;
                }
            case 167: {
                    const _0x16aae5 = _0x21d6b1[_0x46e84b++];
                    const _0x51d648 = _0x3c8d9f.pop();
                    const _0x6b8e3e = _0x3c8d9f.pop();
                    _0x3c8d9f.push(_0x41881e(_0x16aae5, _0x6b8e3e, _0x51d648));
                    break;
                }
            case 221: {
                    const _0x1b567a = _0xbbe049();
                    const _0x3628ab = new Array(_0x1b567a);
                    for (let _0xe9b51d = _0x1b567a - 1; _0xe9b51d >= 0; _0xe9b51d--) {
                        _0x3628ab[_0xe9b51d] = _0x3c8d9f.pop();
                    }
                    const _0xb4893f = _0x3c8d9f.pop();
                    _0x3c8d9f.push(new _0xb4893f(..._0x3628ab));
                    break;
                }
            case 35: {
                    const _0xc510cb = _0xbbe049();
                    const _0x9fec23 = _0x3c8d9f.pop();
                    _0x46e84b = _0x9fec23 ? _0x46e84b : _0xc510cb;
                    break;
                }
            case 234: {
                    _0x46e84b = _0xbbe049();
                    break;
                }
            case 127: {
                    const _0xb60522 = _0x3c8d9f.pop();
                    const _0xabd09c = _0x3c8d9f.pop();
                    _0x3c8d9f[_0x3c8d9f.length] = _0xabd09c[_0xb60522];
                    break;
                }
            case 46: {
                    const _0xcad4f2 = _0xbbe049();
                    const _0xc510cb = _0xbbe049();
                    if ((_0xb1828f * (_0xb1828f + 1) & 1) === 0 && !_0x3053a9[_0xcad4f2]) {
                        _0x46e84b = _0xc510cb;
                    }
                    break;
                }
            case 215: {
                    _0x3c8d9f.push(void 0);
                    break;
                }
            case 59: {
                    const _0x51d648 = _0x3c8d9f.pop();
                    const _0x16aae5 = _0x21d6b1[_0x46e84b++];
                    const _0x6b8e3e = _0x3c8d9f.pop();
                    _0x3c8d9f[_0x3c8d9f.length] = _0x41881e(_0x16aae5, _0x6b8e3e, _0x51d648);
                    break;
                }
            case 212: {
                    const _0xc510cb = _0xbbe049();
                    if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && _0x3c8d9f.pop()) {
                        _0x46e84b = _0xc510cb;
                    }
                    break;
                }
            case 247: {
                    _0x6d0c3d[_0xbbe049()][1](_0x3c8d9f[_0x3c8d9f.length - 1]);
                    break;
                }
            case 204: {
                    const _0x1b567a = _0xbbe049();
                    const _0x3628ab = new Array(_0x1b567a);
                    for (let _0xe9b51d = _0x1b567a - 1; _0xe9b51d >= 0; _0xe9b51d--) {
                        _0x3628ab[_0xe9b51d] = _0x3c8d9f.pop();
                    }
                    const _0xb60522 = _0x3c8d9f.pop();
                    const _0xabd09c = _0x3c8d9f.pop();
                    _0x3c8d9f.push(_0xabd09c[_0xb60522].apply(_0xabd09c, _0x3628ab));
                    break;
                }
            case 141: {
                    _0x3c8d9f.push(true);
                    break;
                }
            case 155: {
                    _0x3c8d9f.push(_0x3053a9[_0xbbe049()]);
                    break;
                }
            case 244: {
                    const _0x1b567a = _0xbbe049();
                    const _0x3628ab = new Array(_0x1b567a);
                    for (let _0xe9b51d = _0x1b567a - 1; _0xe9b51d >= 0; _0xe9b51d--) {
                        _0x3628ab[_0xe9b51d] = _0x3c8d9f.pop();
                    }
                    _0x3c8d9f.push(_0x3628ab);
                    break;
                }
            case 252: {
                    const _0x9fec23 = _0x3c8d9f.pop();
                    const _0xb60522 = _0x3c8d9f.pop();
                    const _0xabd09c = _0x3c8d9f.pop();
                    ;
                    _0x3c8d9f.push(_0x9fec23);
                    break;
                }
            case 147: {
                    _0x3053a9[_0xbbe049()] = _0x3c8d9f[_0x3c8d9f.length - 1];
                    break;
                }
            case 146: {
                    const _0xcad4f2 = _0xbbe049();
                    const _0x16aae5 = _0x21d6b1[_0x46e84b++];
                    const _0x70ae41 = _0xbbe049();
                    _0x3c8d9f.push(_0x41881e(_0x16aae5, _0x3053a9[_0xcad4f2], _0x3053a9[_0x70ae41]));
                    break;
                }
            case 53: {
                    const _0x1b567a = _0xbbe049();
                    const _0xabd09c = { _0xb60522: _0x9fec23 };
                    const _0x3628ab = new Array(_0x1b567a);
                    for (let _0xe9b51d = _0x1b567a - 1; _0xe9b51d >= 0; _0xe9b51d--) {
                        const _0x9fec23 = _0x3c8d9f.pop();
                        const _0xb60522 = _0x3c8d9f.pop();
                        _0x3628ab[_0xe9b51d] = [
                            _0xb60522,
                            _0x9fec23
                        ];
                    }
                    for (let _0xe9b51d = 0; _0xe9b51d < _0x1b567a; _0xe9b51d++) {
                        _0xabd09c[_0x3628ab[_0xe9b51d][0]] = _0x3628ab[_0xe9b51d][1];
                    }
                    _0x3c8d9f.push(_0xabd09c);
                    break;
                }
            case 62: {
                    _0x8d49bc.push([
                        _0xbbe049(),
                        _0x3c8d9f.length
                    ]);
                    break;
                }
            case 210: {
                    const _0x1b567a = _0xbbe049();
                    const _0x3628ab = new Array(_0x1b567a);
                    for (let _0xe9b51d = _0x1b567a - 1; _0xe9b51d >= 0; _0xe9b51d--) {
                        _0x3628ab[_0xe9b51d] = _0x3c8d9f.pop();
                    }
                    const _0xb4893f = _0x3c8d9f.pop();
                    _0x3c8d9f.push(_0xb4893f.apply(void 0, _0x3628ab));
                    break;
                }
            case 235: {
                    _0x3c8d9f.push(false);
                    break;
                }
            case 108: {
                    const _0xcad4f2 = _0xbbe049();
                    _0x3c8d9f[_0x3c8d9f.length] = _0xc97f71[_0xcad4f2];
                    break;
                }
            case 115: {
                    const _0x1b567a = _0xbbe049();
                    const _0x3628ab = _0x3c8d9f.splice(_0x3c8d9f.length - _0x1b567a, _0x1b567a);
                    const _0xb60522 = _0x3c8d9f.pop();
                    const _0xabd09c = _0x3c8d9f.pop();
                    _0x3c8d9f[_0x3c8d9f.length] = _0xabd09c[_0xb60522].apply(_0xabd09c, _0x3628ab);
                    break;
                }
            case 110: {
                    const _0x16aae5 = _0x21d6b1[_0x46e84b++];
                    const _0x6b8e3e = _0x3c8d9f.pop();
                    let _0x19d380;
                    switch (_0x16aae5) {
                    case 8:
                        _0x19d380 = !_0x6b8e3e;
                        break;
                    case 5:
                        _0x19d380 = ~_0x6b8e3e;
                        break;
                    case 7:
                        _0x19d380 = typeof _0x6b8e3e;
                        break;
                    case 9:
                        _0x19d380 = -_0x6b8e3e;
                        break;
                    case 6:
                        _0x19d380 = void _0x6b8e3e;
                        break;
                    case 10:
                        _0x19d380 = +_0x6b8e3e;
                        break;
                    }
                    _0x3c8d9f.push(_0x19d380);
                    break;
                }
            case 79: {
                    const _0xcad4f2 = _0xbbe049();
                    _0x3c8d9f[_0x3c8d9f.length] = _0x3053a9[_0xcad4f2];
                    break;
                }
            case 82: {
                    const _0xb60522 = _0x3c8d9f.pop();
                    const _0xabd09c = _0x3c8d9f.pop();
                    _0x3c8d9f.push(_0xabd09c[_0xb60522]);
                    break;
                }
            case 251: {
                    const _0xcad4f2 = _0xbbe049();
                    const _0x16aae5 = _0x21d6b1[_0x46e84b++];
                    const _0x70ae41 = _0xbbe049();
                    _0x3c8d9f[_0x3c8d9f.length] = _0x41881e(_0x16aae5, _0x3053a9[_0xcad4f2], _0xc97f71[_0x70ae41]);
                    break;
                }
            case 126: {
                    return _0x3c8d9f.pop();
                }
            case 74: {
                    _0x3c8d9f.push(null);
                    break;
                }
            case 55: {
                    const _0xc510cb = _0xbbe049();
                    if ((_0xb1828f * (_0xb1828f + 1) & 1) === 0 && !_0x3c8d9f.pop()) {
                        _0x46e84b = _0xc510cb;
                    }
                    break;
                }
            default:
                throw new Error(String.fromCharCode(~(~(44 | 105) | ~(-1 - (((149 | 0) + Math.imul(105 & 1, 105 & 1) | 0) - ((105 | 44) + (105 & 1) | 0) | 0) | 0)), (((115 | 44) ^ (((159 | 0) + Math.imul(115 & 1, 115 & 1) | 0) - ((115 | 44) + (115 & 1) | 0) | 0)) + Math.imul(~(~115 & ~44) & 1, (115 | 44) & 1) | 0) - (Math.imul(2, ~(115 | 44) & (115 & 44)) + ((44 | 115) & 1) | 0) | 0, ((99 | 44) + ~(99 & 44) | 0) - (99 | 44 | ~(99 & 44)) | 0, ~(~(44 | 124) | ~(-1 - (((168 | 0) + Math.imul(124 & 1, 124 & 1) | 0) - ((124 | 44) + (124 & 1) | 0) | 0) | 0))));
            }
        } catch (_0xf6cafd) {
            if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && _0x8d49bc.length > 0) {
                const _0xca165e = _0x8d49bc.pop();
                _0x3c8d9f.length = _0xca165e[1];
                _0x3c8d9f.push(_0xf6cafd);
                _0x46e84b = _0xca165e[0];
            } else {
                throw _0xf6cafd;
            }
        }
    }
    return void 0;
}
function _0x247bba() {
    return _0x93683e(46498, [], []);
}
function _0xb27f33() {
    return _0x93683e(47823, [
        [() => _0x247bba],
        [() => THREE]
    ], []);
}
const _0x77027f = function (_0xeb53ef) {
    return (_0xeb53ef | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(970);
const _0x92af64 = function (_0x95fc5a, _0x7da0c) {
    const _0x3ce6bc = [];
    for (let _0x8b2b07 = 0; _0x8b2b07 < _0x95fc5a.length; _0x8b2b07++) {
        _0x3ce6bc.push((_0x95fc5a[_0x8b2b07] ^ _0x7da0c) >>> 0);
    }
    return _0x3ce6bc;
}([
    967010610,
    967011164,
    967003419,
    1079434993,
    627840711
], 967010303);
const _0x456b9f = [
    2952750510,
    4092536723,
    1196076335,
    2415561019,
    1697298042,
    176650950,
    4217415553,
    3306907328,
    3270121923,
    3774342047,
    1936316565,
    57300470
];
const _0xc5878b = new Float64Array(6);
const _0x59aa6f = new Uint8Array(6);
const _0xda007d = new DataView(new ArrayBuffer(8));
function _0xd85031(_0x43f4a3) {
    const _0x753e1b = _0x43f4a3 - 232;
    if (_0x59aa6f[_0x753e1b]) {
        return _0xc5878b[_0x753e1b];
    }
    const _0x10f6ab = (5 + _0x753e1b * 5) % 29 + 1;
    const _0xf3dc27 = Math.imul(_0x753e1b + 1, 745323247) >>> 0;
    const _0x2caa69 = (_0x456b9f[_0x753e1b * 2] ^ _0x92af64[3] ^ _0xf3dc27) >>> 0;
    const _0xa3aa56 = (_0x456b9f[_0x753e1b * 2 + 1] ^ _0x92af64[4] ^ Math.imul(_0xf3dc27, 3) >>> 0) >>> 0;
    const _0xd00f10 = (_0x2caa69 >>> _0x10f6ab | _0x2caa69 << 32 - _0x10f6ab) >>> 0;
    const _0x8d8e18 = (_0xa3aa56 << _0x10f6ab | _0xa3aa56 >>> 32 - _0x10f6ab) >>> 0;
    _0xda007d.setUint32(0, _0xd00f10, false);
    _0xda007d.setUint32(4, _0x8d8e18, false);
    const _0xee66a = _0xda007d.getFloat64(0, false);
    _0xc5878b[_0x753e1b] = _0xee66a;
    _0x59aa6f[_0x753e1b] = 1;
    return _0xee66a;
}
const _0x8cec8 = [
    'uxV/x2XFcs8=',
    'glM=',
    'Yl0/Eg4ZNa7BKw==',
    'gF/5RM1FzTk=',
    'gwFvu03JHeIT2Pc=',
    'J54=',
    'BJKybIp6Xr07nQ==',
    'hjXzIt4A',
    'Zwk7yzm5J8T3pg==',
    'GGqvXQ==',
    'E2c=',
    'Ti4='
];
const _0x13f406 = Object.create(null);
function _0x680f01(_0x6846b4) {
    const _0x41561a = _0x6846b4 - 132;
    if (_0x13f406[_0x41561a] !== void 0) {
        return _0x13f406[_0x41561a];
    }
    const _0x6c29a2 = _0x8cec8[_0x41561a];
    let _0x2a17a0;
    if (typeof Buffer !== 'undefined') {
        _0x2a17a0 = Buffer.from(_0x6c29a2, String.fromCharCode(15 ^ 109, 12 ^ 109, 30 ^ 109, 8 ^ 109, 91 ^ 109, 89 ^ 109));
    } else {
        const _0x47031 = atob(_0x6c29a2);
        _0x2a17a0 = new Uint8Array(_0x47031.length);
        for (let _0x3b8e0e = 0; _0x3b8e0e < _0x47031.length; _0x3b8e0e++) {
            _0x2a17a0[_0x3b8e0e] = _0x47031.charCodeAt(_0x3b8e0e);
        }
    }
    const _0x1f4654 = 153 + _0x41561a * 9 & 255;
    const _0xac75f9 = new Uint8Array(_0x2a17a0.length - 1);
    let _0x6d5e8d = _0x2a17a0[0];
    for (let _0x3b8e0e = 0; _0x3b8e0e < _0xac75f9.length; _0x3b8e0e++) {
        const _0x438e51 = _0x2a17a0[_0x3b8e0e + 1];
        const _0x4326de = _0x438e51 ^ _0x6d5e8d + _0x1f4654 + _0x3b8e0e * 13 & 255;
        _0xac75f9[_0x3b8e0e] = _0x4326de;
        _0x6d5e8d = _0x4326de + _0x438e51 + 17 & 255;
    }
    const _0xd70310 = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0xac75f9) : Buffer.from(_0xac75f9).toString(String.fromCharCode(47 ^ 90, 46 ^ 90, 60 ^ 90, 98 ^ 90));
    _0x13f406[_0x41561a] = _0xd70310;
    return _0xd70310;
}
function _0x1dd7ec() {
    let _0x1f5906;
    let _0xf98b4a;
    let _0x646e0a;
    let _0x6a5794;
    let _0x7f9dc1;
    let _0x6f748d;
    let _0x8d0b09;
    let _0xee46db;
    let _0xb4af77;
    let _0xfb7c2b;
    let _0x686676;
    let _0xc4828f;
    let _0x5911d9;
    function _0xf5f2a5(_0x1d647c) {
        const _0xdc8c50 = performance.now();
        _0xc4828f += _0x1d647c;
        _0x98a389(_0xf98b4a, _0x1d647c, _0xfb7c2b, _0x686676);
        _0xee46db.position.set(_0xf98b4a._0x7cf453, _0xf98b4a._0x1c0fb3, 0);
        _0x8d0b09.uniforms.uTime.value = _0xc4828f;
        _0x8d0b09.uniforms.uDanger.value = 1 - _0xf98b4a._0x35d4e5 / 100;
        _0xb4af77._0xe96333(_0xf98b4a._0x2401d3, _0xc4828f);
        _0x7f9dc1.render(_0x646e0a, _0x6a5794);
        _0x5911d9.push(performance.now() - _0xdc8c50);
        if (_0x5911d9.length > 240) {
            _0x5911d9.shift();
        }
    }
    let _0xade8b2;
    let _0x52ded6;
    function _0x3f5eb8(_0x44505b) {
        let _0xdaa41b;
        let _$st3596fc = 30084;
        while (_$st3596fc !== 31874) {
            switch (_$st3596fc) {
            case 36826:
                _0xf5f2a5(_0xdaa41b);
                _$st3596fc ^= 21707;
                break;
            case 13390:
                _0xade8b2 = _0x44505b;
                _$st3596fc ^= 48020;
                break;
            case 30084:
                _0xdaa41b = Math.min(_0xd85031(235), (_0x44505b - _0xade8b2) / (((((_0x92af64[0] | 6091) ^ (((_0x92af64[0] + 6091 | 0) + Math.imul(_0x92af64[0] & 1, _0x92af64[0] & 1) | 0) - ((_0x92af64[0] | 6091) + (_0x92af64[0] & 1) | 0) | 0)) + Math.imul(~(~_0x92af64[0] & -6092) & 1, (_0x92af64[0] | 6091) & 1) | 0) - (Math.imul(2, ~(_0x92af64[0] | 6091) & (_0x92af64[0] & 6091)) + ((6091 | _0x92af64[0]) & 1) | 0) | 0) - 5406 | 0));
                _$st3596fc ^= 16842;
                break;
            case 56081:
                if (_0x77027f * (_0x77027f + 1) * (_0x77027f + 2) % 6 === 0 && _0x1f5906) {
                    _0x1f5906.textContent = `HP ${ _0xf98b4a._0x35d4e5 } | SHD ${ _0xf98b4a._0x6444c6 } | SCORE ${ _0xf98b4a.score } | W${ _0xf98b4a._0x8cf146 } | ${ _0xf98b4a._0xdb8fa4 } | ${ _0xf98b4a._0x793c03 }`;
                }
                _$st3596fc ^= 16480;
                break;
            case 56344:
                _$st3596fc ^= 43420;
                break;
            case 39793:
                _0x52ded6 = requestAnimationFrame(_0x3f5eb8);
                _$st3596fc ^= 59379;
                break;
            }
        }
    }
    let _0xb08720;
    let _$st84766c = 18448;
    while (_$st84766c !== 14084) {
        switch (_$st84766c) {
        case 51465:
            _0xb4af77 = _0x3358a8(_0xf98b4a._0x2401d3.length);
            _$st84766c ^= 65222;
            break;
        case 1572:
            _0x8d0b09 = _0xb27f33();
            _$st84766c ^= 47208;
            break;
        case 30194:
            _0x646e0a.add(_0x6f748d);
            _$st84766c ^= 48908;
            break;
        case 15967:
            _0x646e0a.background = new Color(((7359 | _0x92af64[1]) + (~(_0x92af64[1] & 7359) + 1 | 0) | 0) + 325626 | 0);
            _$st84766c ^= 18380;
            break;
        case 54473:
            _0x6f748d.position.set((Math.imul(2, _0x92af64[1] ^ 10364 | Math.imul(2, _0x92af64[1] & 10364)) - (_0x92af64[1] ^ 10364 ^ Math.imul(2, _0x92af64[1] & 10364)) | 0) - 13593 | 0, ((_0x92af64[2] | ((-13676 ^ 1) + Math.imul(2, -13676 & 1) | 0)) + (_0x92af64[2] & (((-13676 | 1) + Math.imul(-13676, 1) | 0) + ((-13676 & 1) - (Math.imul(-13676 & 1, -13676 | 1) + Math.imul(-13676 & -2, 13675 & 1) | 0) | 0) | 0)) | 0) + 2705 | 0, (Math.imul(2, _0x92af64[0] ^ 9626 | Math.imul(2, _0x92af64[0] & 9626)) - (_0x92af64[0] ^ 9626 ^ Math.imul(2, _0x92af64[0] & 9626)) | 0) - 13407 | 0);
            _$st84766c ^= 41275;
            break;
        case 55364:
            _0x5911d9 = [];
            _$st84766c ^= 30327;
            break;
        case 55849:
            _0xf98b4a = _0xbf73f(_0x680f01(134), ((_0x92af64[2] | ((-9515 ^ 1) + Math.imul(2, -9515 & 1) | 0)) + (_0x92af64[2] & (((-9515 | 1) + Math.imul(-9515, 1) | 0) + ((-9515 & 1) - (Math.imul(-9515 & 1, -9515 | 1) + Math.imul(-9515 & -2, 9514 & 1) | 0) | 0) | 0)) | 0) - 866 | 0);
            _$st84766c ^= 58879;
            break;
        case 40180:
            _0x686676 = 0;
            _$st84766c ^= 448;
            break;
        case 41598:
            _0x6a5794.lookAt(0, 0, -((Math.imul(2, _0x92af64[0] ^ 1313 | Math.imul(2, _0x92af64[0] & 1313)) - (_0x92af64[0] ^ 1313 ^ Math.imul(2, _0x92af64[0] & 1313)) | 0) - 5092 | 0));
            _$st84766c ^= 26834;
            break;
        case 49424:
            window.__ORBITAL_BENCH__ = _0xb08720;
            _$st84766c ^= 37935;
            break;
        case 50321:
            _0xfb7c2b = 0;
            _$st84766c ^= 22629;
            break;
        case 51884:
            _0x7f9dc1 = new WebGLRenderer({ antialias: true });
            _$st84766c ^= 40531;
            break;
        case 18448:
            _0x1f5906 = document.getElementById(_0x680f01(141));
            _$st84766c ^= 37433;
            break;
        case 40244:
            window.addEventListener(_0x680f01(135), _0xea64b0 => {
                let _$st1cfc71 = 24544;
                while (_$st1cfc71 !== 12516) {
                    switch (_$st1cfc71) {
                    case 13666:
                        _$st1cfc71 ^= 62779;
                        break;
                    case 30269:
                        if ((7 * (_0x77027f * _0x77027f) - 1) % 7 !== 0 && (_0xea64b0.key === _0x680f01(140) || _0xea64b0.key === _0x680f01(137))) {
                            _0x686676 = -1;
                        }
                        _$st1cfc71 ^= 18137;
                        break;
                    case 9300:
                        if (_0x77027f * (_0x77027f + 1) * (_0x77027f + 2) % 6 === 0 && (_0xea64b0.key === _0x680f01(132) || _0xea64b0.key === _0x680f01(133))) {
                            _0x686676 = 1;
                        }
                        _$st1cfc71 ^= 21097;
                        break;
                    case 49241:
                        if (_0x77027f * (_0x77027f + 1) * (_0x77027f + 2) % 6 === 0 && (_0xea64b0.key === _0x680f01(136) || _0xea64b0.key === _0x680f01(143))) {
                            _0xfb7c2b = 1;
                        }
                        _$st1cfc71 ^= 58381;
                        break;
                    case 24544:
                        if ((_0x77027f * (_0x77027f + 1) & 1) === 0 && (_0xea64b0.key === _0x680f01(138) || _0xea64b0.key === _0x680f01(142))) {
                            _0xfb7c2b = -1;
                        }
                        _$st1cfc71 ^= 40889;
                        break;
                    }
                }
            });
            _$st84766c ^= 49618;
            break;
        case 16475:
            _$st84766c ^= 56495;
            break;
        case 51966:
            _0x646e0a.add(new AmbientLight(((((_0x92af64[4] | 486289517) ^ (((_0x92af64[4] + 486289517 | 0) + Math.imul(_0x92af64[4] & 1, _0x92af64[4] & 1) | 0) - ((_0x92af64[4] | 486289517) + (_0x92af64[4] & 1) | 0) | 0)) + Math.imul(~(~_0x92af64[4] & -486289518) & 1, (_0x92af64[4] | 486289517) & 1) | 0) - (Math.imul(2, ~(_0x92af64[4] | 486289517) & (_0x92af64[4] & 486289517)) + ((486289517 | _0x92af64[4]) & 1) | 0) | 0) >>> 0, _0xd85031(233)));
            _$st84766c ^= 52442;
            break;
        case 21823:
            _0x52ded6 = requestAnimationFrame(_0x3f5eb8);
            _$st84766c ^= 25147;
            break;
        case 48538:
            document.body.appendChild(_0x7f9dc1.domElement);
            _$st84766c ^= 41315;
            break;
        case 7417:
            _0x6f748d = new DirectionalLight(~(~~(~_0x92af64[3] & -2036759796) | ~~(((_0x92af64[3] + 2036759795 | 0) + Math.imul(_0x92af64[3] + 2036759795 | 0, _0x92af64[3] + 2036759795 | 0) | 0) - ((_0x92af64[3] | 2036759795) + (Math.imul(_0x92af64[3] - 2036759795 | 0, _0x92af64[3] - 2036759795 | 0) + Math.imul(4, Math.imul(_0x92af64[3], 2036759795)) | 0) | 0) | 0)) >>> 0, _0xd85031(236));
            _$st84766c ^= 51248;
            break;
        case 16342:
            _0x646e0a = new Scene();
            _$st84766c ^= 393;
            break;
        case 44595:
            _0xade8b2 = performance.now();
            _$st84766c ^= 48516;
            break;
        case 23782:
            window.addEventListener(_0x680f01(139), () => {
                let _$stcab0cd = 57813;
                while (_$stcab0cd !== 29184) {
                    switch (_$stcab0cd) {
                    case 61744:
                        _$stcab0cd ^= 28436;
                        break;
                    case 57813:
                        _0xfb7c2b = 0;
                        _$stcab0cd ^= 32753;
                        break;
                    case 40484:
                        _0x686676 = 0;
                        _$stcab0cd ^= 60452;
                        break;
                    }
                }
            });
            _$st84766c ^= 18418;
            break;
        case 31123:
            _0x6a5794 = new PerspectiveCamera((Math.imul(2, _0x92af64[1] ^ 13346 | Math.imul(2, _0x92af64[1] & 13346)) - (_0x92af64[1] ^ 13346 ^ Math.imul(2, _0x92af64[1] & 13346)) | 0) - 16516 | 0, window.innerWidth / window.innerHeight, _0xd85031(234), ((_0x92af64[0] ^ 13188 ^ Math.imul(2, 13188 & ~_0x92af64[0])) - Math.imul(2, ~(_0x92af64[0] ^ 13188) & Math.imul(2, 13188 & ~_0x92af64[0])) | 0) + 9599 | 0);
            _$st84766c ^= 49312;
            break;
        case 48716:
            _0xee46db = new Mesh(new OctahedronGeometry(_0xd85031(232), 1), _0x8d0b09);
            _$st84766c ^= 62159;
            break;
        case 21759:
            _0x7f9dc1.setSize(window.innerWidth, window.innerHeight);
            _$st84766c ^= 59749;
            break;
        case 5047:
            _0x52ded6 = 0;
            _$st84766c ^= 37853;
            break;
        case 32874:
            _0xb08720 = {
                ready: true,
                webglError: null,
                frameTimesMs: _0x5911d9,
                runFrames(_0x439307) {
                    let _0x582f51;
                    let _0x32ea44;
                    let _$stc74c28 = 29489;
                    while (_$stc74c28 !== 23305) {
                        switch (_$stc74c28) {
                        case 14493:
                            for (let _0xe85f7e = 0; _0xe85f7e < _0x439307; _0xe85f7e++) {
                                const _0xe84422 = performance.now();
                                _0xf5f2a5(1 / (((~(~_0x92af64[2] & (-5509 | 0)) + Math.imul(_0x92af64[2], 5508) | 0) + ((5508 & _0x92af64[2]) - Math.imul(_0x92af64[2], 5508) | 0) | 0) - 16428 | 0));
                                _0x582f51.push(performance.now() - _0xe84422);
                            }
                            _$stc74c28 ^= 16154;
                            break;
                        case 1927:
                            _0x32ea44 = _0x582f51.reduce((_0x18773c, _0x7073d3) => _0x18773c + _0x7073d3, 0) / Math.max(1, _0x582f51.length);
                            _$stc74c28 ^= 36892;
                            break;
                        case 38811:
                            return {
                                avgFrameMs: _0x32ea44,
                                score: _0xf98b4a.score,
                                signature: _0xf98b4a._0x793c03,
                                token: _0xf98b4a._0xdb8fa4
                            };
                        case 55952:
                            _$stc74c28 ^= 62538;
                            break;
                        case 41002:
                            _0xf98b4a = _0xbf73f(_0x680f01(134), (((_0x92af64[1] | 12120) + ~(_0x92af64[1] & 12120) | 0) - (_0x92af64[1] | 12120 | ~(_0x92af64[1] & 12120)) | 0) - 8611 | 0);
                            _$stc74c28 ^= 4827;
                            break;
                        case 11994:
                            _0xfb7c2b = 0;
                            _$stc74c28 ^= 59900;
                            break;
                        case 29489:
                            cancelAnimationFrame(_0x52ded6);
                            _$stc74c28 ^= 54043;
                            break;
                        case 50982:
                            _0x686676 = 0;
                            _$stc74c28 ^= 43408;
                            break;
                        case 45809:
                            _0xc4828f = 0;
                            _$stc74c28 ^= 39979;
                            break;
                        case 28342:
                            _0x582f51 = [];
                            _$stc74c28 ^= 22059;
                            break;
                        }
                    }
                }
            };
            _$st84766c ^= 16762;
            break;
        case 47411:
            _0x6a5794.position.set(0, _0xd85031(237), (((_0x92af64[2] | 12581) + Math.imul(_0x92af64[2] & 2, _0x92af64[2] & 2) | 0) + ((_0x92af64[2] & 12581) - Math.imul(2, _0x92af64[2] & 2) | 0) | 0) - 23552 | 0);
            _$st84766c ^= 6989;
            break;
        case 6932:
            _0xc4828f = 0;
            _$st84766c ^= 50000;
            break;
        case 14287:
            _0x646e0a.add(_0xb4af77.mesh);
            _$st84766c ^= 62302;
            break;
        case 19587:
            _0x646e0a.add(_0xee46db);
            _$st84766c ^= 34186;
            break;
        }
    }
}
_0x1dd7ec();