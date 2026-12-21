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
const _0x8b4f89 = function (_0xac1b36) {
    return (_0xac1b36 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(473);
const _0x2c21f5 = function (_0x7872a4, _0x8c8413) {
    const _0x8ede45 = [];
    for (let _0x7cbb1b = 0; _0x7cbb1b < _0x7872a4.length; _0x7cbb1b++) {
        _0x8ede45.push((_0x7872a4[_0x7cbb1b] ^ _0x8c8413) >>> 0);
    }
    return _0x8ede45;
}([
    1617513738,
    1617521357,
    1617495988,
    1606350927,
    1881567824
], 1617504559);
var _0x69eacd;
function _0xe999cf(_0x9ad94d, _0x2989f3, _0x8d4e3a) {
    if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && !_0x69eacd) {
        ;
        let _0xb0a4d4;
        if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && typeof Buffer !== 'undefined') {
            _0xb0a4d4 = Buffer.from('2jqyCN3DuTfJZpJLdysjZ77Wqv/SZp7TOxxcOvQHHGHlAm7Dt+FLeuyaGqxKMC57z9jSD1vwpBGtdlJ0APtZrFKdDwq6WZNqLLuFSEIm1qd/aOhpFQb2j98QiNHx1vbNmW7ib+vQsfxsF+yTCDcF1BoRp4LgM9kklrHReCJJOxoUL3YLr6w4jYGujpRMfnnSGM2q8vCgO1YdhsKUpmV/dhjHdK1WUtD3+JlmzE2DQIGw3ykR66OtNW9HoeqLBPU+wA4QImRqfL6gPiDbVOOUr4C3yIxmnOhpVU+hoHqxEwJotzmw0gErkkRn+dC6YdMyrENBuMhUIPVpFnJz30VflvjnUVhuhXcm0LfpiMKdt85wH8mw4oG/bpoNE/7ML0WlQQBDXjVkAVhrVNz5lrayWfRVZEkOz/s0ZDVNsjx/SBVRdhr3o92vq3W2rQvFCtI/p4CQATnCp4aBk3mI0hnr6sT7XSlB4Ee+mSTHNXkfhF09GhoHI2jsCXXuGn9jMGyRNTK6F6Umzme36GCtJe7Ob/ew4DGLLBNNlnLUmlfTI/7MsnlwEtRQLFOsPUHxwBnCZ8BF7kry8tIL29t2F++FQXXy+hZcAwuyKgEvIF02UEyiuoLfD+TQzXw7Ht8Tu1PCosm/CCbNKY2BqUt2ANpCH7amWsIltsrIjrJDTt0aHxefzAg5sqiczBPs/qZU0dayiyEZ4DKsSAnFGiuUs/yeHYnfuBZo22LY7v3hUDnwnNRPGLHSC7uRLewLxxebpVrGvyaXAnHOeTUZ1dRV+fvR5OcOMqxQQ2gnBzPIkSZIFCiOwYYOJGendhFi9oG91qAPV19EbY2KBw0RqFm17dASUZdnFIU6MJp/0L7s/ZYPVQEg711GojnD65zEOu+BkTPDQ1TvC6+vOwJULLyl1Ntiw8LIsi87yIxLF5hD8KoA3u+Dakap1E8r/98E22aVqxn/ABL5ABG/LfLr+Y6laRozjG2lQzSLMFdHyswRDQXD8xLJgJADkSpbw8sCE/7t7Td9WIeyFA49lJA3xQuw96xDV08RC74Fsi8IUKiw7PV9RaB5/asL8wgsw7ueXlvg9oZ2TwXFFBsysjU/sO4PYzZYhWhvF8dToi8wRYovcAw0+NNi/Zg4tH4sguTWYPGx6gW1limKpAw+SCMQdw8bRhZmixssx8djKDUoLV1CzaGi6/9/eGtV9Vbe18RzmX0VOoeeIEgIV9twICW5R/x9IXFT0WIQse2C0draPC6j3txsgJPSDQlldermH86eKnntNlPZLfxi72xlZ7fwlx2za1qC5pleYLpo9KLBMQhQTuFiCsrk3CNWGzdlSUyZDLR2AiI549DAWtD9CTCeNw60FsWgXgxz', String.fromCharCode((2 * (_0x2c21f5[0] | 7282) - (_0x2c21f5[0] ^ 7282) - 32853 | (_0x2c21f5[2] ^ 10639) - 2 * (~_0x2c21f5[2] & 10639) - 1260) & ~((_0x2c21f5[0] ^ 8581) + 2 * (_0x2c21f5[0] & 8581) - 34152 & 2 * (_0x2c21f5[0] | 3198) - (_0x2c21f5[0] ^ 3198) - 28803), ((_0x2c21f5[2] | 14535) + (_0x2c21f5[2] & 14535) - 26401 | (_0x2c21f5[1] | 6121) + (_0x2c21f5[1] & 6121) - 23467) & ~((_0x2c21f5[0] ^ 2283) - 2 * (~_0x2c21f5[0] & 2283) - 23289 & (_0x2c21f5[0] | 12070) + (_0x2c21f5[0] & 12070) - 37675), ((_0x2c21f5[2] ^ 4608) + 2 * (_0x2c21f5[2] & 4608) - 16456 | 2 * (_0x2c21f5[0] | 10561) - (_0x2c21f5[0] ^ 10561) - 36166) & ~((_0x2c21f5[0] ^ 7747) + 2 * (_0x2c21f5[0] & 7747) - 33301 & (_0x2c21f5[2] | 14286) + (_0x2c21f5[2] & 14286) - 26185), ((_0x2c21f5[2] | 5262) + (_0x2c21f5[2] & 5262) - 17124 | (_0x2c21f5[2] ^ 5673) + 2 * (_0x2c21f5[2] & 5673) - 17572) & ~((_0x2c21f5[2] ^ 1955) + 2 * (_0x2c21f5[2] & 1955) - 13817 & (_0x2c21f5[1] ^ 830) + 2 * (_0x2c21f5[1] & 830) - 18176), ((_0x2c21f5[2] ^ 4178) + 2 * (_0x2c21f5[2] & 4178) - 16087 | (_0x2c21f5[0] | 4031) + (_0x2c21f5[0] & 4031) - 29636) & ~(2 * (_0x2c21f5[0] | 8487) - (_0x2c21f5[0] ^ 8487) - 34102 & (_0x2c21f5[1] ^ 6854) + 2 * (_0x2c21f5[1] & 6854) - 24200), ((_0x2c21f5[2] | 16311) + (_0x2c21f5[2] & 16311) - 28222 | (_0x2c21f5[2] | 11625) + (_0x2c21f5[2] & 11625) - 23524) & ~((_0x2c21f5[1] ^ 2674) - 2 * (~_0x2c21f5[1] & 2674) - 14684 & (_0x2c21f5[2] | 8411) + (_0x2c21f5[2] & 8411) - 20310)));
        } else {
            const _0xc9edb9 = atob('2jqyCN3DuTfJZpJLdysjZ77Wqv/SZp7TOxxcOvQHHGHlAm7Dt+FLeuyaGqxKMC57z9jSD1vwpBGtdlJ0APtZrFKdDwq6WZNqLLuFSEIm1qd/aOhpFQb2j98QiNHx1vbNmW7ib+vQsfxsF+yTCDcF1BoRp4LgM9kklrHReCJJOxoUL3YLr6w4jYGujpRMfnnSGM2q8vCgO1YdhsKUpmV/dhjHdK1WUtD3+JlmzE2DQIGw3ykR66OtNW9HoeqLBPU+wA4QImRqfL6gPiDbVOOUr4C3yIxmnOhpVU+hoHqxEwJotzmw0gErkkRn+dC6YdMyrENBuMhUIPVpFnJz30VflvjnUVhuhXcm0LfpiMKdt85wH8mw4oG/bpoNE/7ML0WlQQBDXjVkAVhrVNz5lrayWfRVZEkOz/s0ZDVNsjx/SBVRdhr3o92vq3W2rQvFCtI/p4CQATnCp4aBk3mI0hnr6sT7XSlB4Ee+mSTHNXkfhF09GhoHI2jsCXXuGn9jMGyRNTK6F6Umzme36GCtJe7Ob/ew4DGLLBNNlnLUmlfTI/7MsnlwEtRQLFOsPUHxwBnCZ8BF7kry8tIL29t2F++FQXXy+hZcAwuyKgEvIF02UEyiuoLfD+TQzXw7Ht8Tu1PCosm/CCbNKY2BqUt2ANpCH7amWsIltsrIjrJDTt0aHxefzAg5sqiczBPs/qZU0dayiyEZ4DKsSAnFGiuUs/yeHYnfuBZo22LY7v3hUDnwnNRPGLHSC7uRLewLxxebpVrGvyaXAnHOeTUZ1dRV+fvR5OcOMqxQQ2gnBzPIkSZIFCiOwYYOJGendhFi9oG91qAPV19EbY2KBw0RqFm17dASUZdnFIU6MJp/0L7s/ZYPVQEg711GojnD65zEOu+BkTPDQ1TvC6+vOwJULLyl1Ntiw8LIsi87yIxLF5hD8KoA3u+Dakap1E8r/98E22aVqxn/ABL5ABG/LfLr+Y6laRozjG2lQzSLMFdHyswRDQXD8xLJgJADkSpbw8sCE/7t7Td9WIeyFA49lJA3xQuw96xDV08RC74Fsi8IUKiw7PV9RaB5/asL8wgsw7ueXlvg9oZ2TwXFFBsysjU/sO4PYzZYhWhvF8dToi8wRYovcAw0+NNi/Zg4tH4sguTWYPGx6gW1limKpAw+SCMQdw8bRhZmixssx8djKDUoLV1CzaGi6/9/eGtV9Vbe18RzmX0VOoeeIEgIV9twICW5R/x9IXFT0WIQse2C0draPC6j3txsgJPSDQlldermH86eKnntNlPZLfxi72xlZ7fwlx2za1qC5pleYLpo9KLBMQhQTuFiCsrk3CNWGzdlSUyZDLR2AiI549DAWtD9CTCeNw60FsWgXgxz');
            _0xb0a4d4 = new Uint8Array(_0xc9edb9.length);
            for (let _0x76a929 = 0; _0x76a929 < _0xc9edb9.length; _0x76a929++) {
                _0xb0a4d4[_0x76a929] = _0xc9edb9.charCodeAt(_0x76a929);
            }
        }
        const _0x36b4b5 = ((typeof Object.freeze === 'function' ? (_0x2c21f5[0] | 3601) + (_0x2c21f5[0] & 3601) - 29158 : 0) ^ Math.imul((_0x2c21f5[2] ^ 5038) - 2 * (~_0x2c21f5[2] & 5038) - 6880, 2 * (_0x2c21f5[1] | 5887) - (_0x2c21f5[1] ^ 5887) - 23253) & (_0x2c21f5[0] ^ 1088) - 2 * (~_0x2c21f5[0] & 1088) - 24294 ^ Array.prototype.push.length << 2 * (_0x2c21f5[0] | 7859) - (_0x2c21f5[0] ^ 7859) - 33492 ^ (typeof Uint8Array === 'function' ? 2 * (_0x2c21f5[2] | 15604) - (_0x2c21f5[2] ^ 15604) - 27473 : 0)) & (_0x2c21f5[0] | 14232) + (_0x2c21f5[0] & 14232) - 39614;
        const _0x4b15dd = (_0xb0a4d4[0] ^ (_0x2c21f5[0] | 10935) + (_0x2c21f5[0] & 10935) - 36471 ^ _0x36b4b5) & (_0x2c21f5[1] | 10086) + (_0x2c21f5[1] & 10086) - 27209;
        const _0x25f8e2 = (_0xb0a4d4[1] ^ (_0x2c21f5[1] ^ 1123) - 2 * (~_0x2c21f5[1] & 1123) - 16147 ^ _0x36b4b5 >>> 1 & (_0x2c21f5[2] | 8493) + (_0x2c21f5[2] & 8493) - 20169) & 2 * (_0x2c21f5[1] | 7656) - (_0x2c21f5[1] ^ 7656) - 24779;
        const _0xb29d31 = new Uint8Array(_0xb0a4d4.length - (2 * (_0x2c21f5[1] | 15066) - (_0x2c21f5[1] ^ 15066) - 32442));
        let _0x794b66 = _0x4b15dd & 2 * (_0x2c21f5[2] | 14174) - (_0x2c21f5[2] ^ 14174) - 25850;
        for (let _0x76a929 = 0; _0x76a929 < _0xb29d31.length; _0x76a929++) {
            const _0xc48a78 = _0xb0a4d4[_0x76a929 + (2 * (_0x2c21f5[1] | 14784) - (_0x2c21f5[1] ^ 14784) - 32160)] ^ _0x794b66;
            _0xb29d31[_0x76a929] = _0xc48a78;
            _0x794b66 = Math.imul((_0x794b66 | _0xc48a78) & ~(_0x794b66 & _0xc48a78), _0x25f8e2) + (_0x76a929 & (_0x2c21f5[2] ^ 1931) + 2 * (_0x2c21f5[2] & 1931) - 13831) + 1 & (_0x2c21f5[2] | 11570) + (_0x2c21f5[2] & 11570) - 23246;
        }
        const _0x1dd6ed = (_0xb29d31[0] << 2 * (_0x2c21f5[1] | 5882) - (_0x2c21f5[1] ^ 5882) - 23236 | _0xb29d31[1] << (_0x2c21f5[1] ^ 5187) - 2 * (~_0x2c21f5[1] & 5187) - 12175 | _0xb29d31[(_0x2c21f5[2] ^ 13785) + 2 * (_0x2c21f5[2] & 13785) - 25714] << (_0x2c21f5[2] ^ 3336) + 2 * (_0x2c21f5[2] & 3336) - 15259 | _0xb29d31[(_0x2c21f5[1] ^ 3249) + 2 * (_0x2c21f5[1] & 3249) - 20624]) >>> 0;
        let _0x7604be = (((_0x2c21f5[4] ^ 1800957983) >>> 0 | (_0x2c21f5[3] ^ 113648643) >>> 0) & ~((_0x2c21f5[4] ^ 1800957983) >>> 0 & (_0x2c21f5[3] ^ 113648643) >>> 0)) >>> 0;
        const _0xe95ebe = (((_0x2c21f5[4] ^ 633501499) >>> 0 | (_0x2c21f5[3] ^ 113648643) >>> 0) & ~((_0x2c21f5[4] ^ 633501499) >>> 0 & (_0x2c21f5[3] ^ 113648643) >>> 0)) >>> 0;
        for (let _0x76a929 = (_0x2c21f5[1] | 4121) + (_0x2c21f5[1] & 4121) - 21495; _0x76a929 < _0xb29d31.length; _0x76a929++) {
            _0x7604be ^= _0xb29d31[_0x76a929];
            _0x7604be = Math.imul(_0x7604be, _0xe95ebe);
        }
        if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x7604be >>> 0 !== _0x1dd6ed) {
            throw new Error(String.fromCharCode(((_0x2c21f5[0] | 870) + (_0x2c21f5[0] & 870) - 26466 | (_0x2c21f5[1] ^ 6425) + 2 * (_0x2c21f5[1] & 6425) - 23695) & ~((_0x2c21f5[0] | 5430) + (_0x2c21f5[0] & 5430) - 31026 & 2 * (_0x2c21f5[0] | 2564) - (_0x2c21f5[0] ^ 2564) - 28093), ((_0x2c21f5[0] | 1038) + (_0x2c21f5[0] & 1038) - 26624 | 2 * (_0x2c21f5[0] | 6235) - (_0x2c21f5[0] ^ 6235) - 31764) & ~((_0x2c21f5[2] | 9320) + (_0x2c21f5[2] & 9320) - 21200 & 2 * (_0x2c21f5[0] | 3559) - (_0x2c21f5[0] ^ 3559) - 29088), ((_0x2c21f5[1] | 14449) + (_0x2c21f5[1] & 14449) - 31780 | 2 * (_0x2c21f5[1] | 3188) - (_0x2c21f5[1] ^ 3188) - 20458) & ~(2 * (_0x2c21f5[0] | 6769) - (_0x2c21f5[0] ^ 6769) - 32359 & (_0x2c21f5[0] ^ 12606) + 2 * (_0x2c21f5[0] & 12606) - 38135), ((_0x2c21f5[2] ^ 5128) - 2 * (~_0x2c21f5[2] & 5128) - 6767 | (_0x2c21f5[2] ^ 4511) - 2 * (~_0x2c21f5[2] & 4511) - 7312) & ~(2 * (_0x2c21f5[2] | 12758) - (_0x2c21f5[2] ^ 12758) - 24653 & 2 * (_0x2c21f5[2] | 16065) - (_0x2c21f5[2] ^ 16065) - 27888), ((_0x2c21f5[0] ^ 3151) + 2 * (_0x2c21f5[0] & 3151) - 28749 | (_0x2c21f5[2] ^ 15927) + 2 * (_0x2c21f5[2] & 15927) - 27750) & ~(2 * (_0x2c21f5[0] | 6332) - (_0x2c21f5[0] ^ 6332) - 31930 & (_0x2c21f5[1] ^ 10269) - 2 * (~_0x2c21f5[1] & 10269) - 7001)));
        }
        let _0x3b3e07 = 2 * (_0x2c21f5[0] | 3916) - (_0x2c21f5[0] ^ 3916) - 29549;
        const _0xe14516 = () => {
            const _0x8d6363 = _0xb29d31[_0x3b3e07] << (_0x2c21f5[1] | 8036) + (_0x2c21f5[1] & 8036) - 25406 | _0xb29d31[_0x3b3e07 + 1];
            _0x3b3e07 += (_0x2c21f5[1] | 16375) + (_0x2c21f5[1] & 16375) - 33751;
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
                    if (((_0x8b4f89 | 1) & 1) === 1 && _0x6486e2 === (_0x2c21f5[0] | 14150) + (_0x2c21f5[0] & 14150) - 39785) {
                        _0x66e7472[_0x76a929] = false;
                    } else {
                        if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x6486e2 === (_0x2c21f5[0] ^ 9568) - 2 * (~_0x2c21f5[0] & 9568) - 16066) {
                            _0x66e7472[_0x76a929] = true;
                        } else {
                            if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x6486e2 === (_0x2c21f5[2] ^ 8748) + 2 * (_0x2c21f5[2] & 8748) - 20675) {
                                _0x66e7472[_0x76a929] = _0xbb1a9c.getFloat64(_0x3b3e07, false);
                                _0x3b3e07 += 2 * (_0x2c21f5[2] | 4655) - (_0x2c21f5[2] ^ 4655) - 16578;
                            } else {
                                if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x6486e2 === (_0x2c21f5[1] ^ 12012) + 2 * (_0x2c21f5[1] & 12012) - 29385) {
                                    const _0xb65c65 = _0xe14516();
                                    const _0xf7c925 = _0xb29d31.subarray(_0x3b3e07, _0x3b3e07 + _0xb65c65);
                                    _0x3b3e07 += _0xb65c65;
                                    _0x66e7472[_0x76a929] = _0x8dedcd ? _0x8dedcd.decode(_0xf7c925) : Buffer.from(_0xf7c925).toString(String.fromCharCode(((_0x2c21f5[2] | 5276) + (_0x2c21f5[2] & 5276) - 17112 | (_0x2c21f5[1] ^ 1708) - 2 * (~_0x2c21f5[1] & 1708) - 15628) & ~((_0x2c21f5[2] | 14048) + (_0x2c21f5[2] & 14048) - 25884 & (_0x2c21f5[0] ^ 12859) - 2 * (~_0x2c21f5[0] & 12859) - 12736), (2 * (_0x2c21f5[1] | 4261) - (_0x2c21f5[1] ^ 4261) - 21545 | (_0x2c21f5[1] ^ 8715) + 2 * (_0x2c21f5[1] & 8715) - 26051) & ~((_0x2c21f5[1] | 9361) + (_0x2c21f5[1] & 9361) - 26645 & (_0x2c21f5[1] ^ 2760) - 2 * (~_0x2c21f5[1] & 2760) - 14576), ((_0x2c21f5[2] | 7180) + (_0x2c21f5[2] & 7180) - 19035 | (_0x2c21f5[0] ^ 1291) + 2 * (_0x2c21f5[0] & 1291) - 26886) & ~(2 * (_0x2c21f5[2] | 7430) - (_0x2c21f5[2] ^ 7430) - 19285 & (_0x2c21f5[2] ^ 2362) - 2 * (~_0x2c21f5[2] & 2362) - 9527), ((_0x2c21f5[1] | 6653) + (_0x2c21f5[1] & 6653) - 24013 | 2 * (_0x2c21f5[1] | 6028) - (_0x2c21f5[1] ^ 6028) - 23364) & ~((_0x2c21f5[2] | 5601) + (_0x2c21f5[2] & 5601) - 17514 & (_0x2c21f5[0] ^ 5825) - 2 * (~_0x2c21f5[0] & 5825) - 19770)));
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
    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && !_0xeb7fb5) {
        throw new Error(String.fromCharCode(((_0x2c21f5[0] | 7450) + (_0x2c21f5[0] & 7450) - 32992 | (_0x2c21f5[0] ^ 5743) + 2 * (_0x2c21f5[0] & 5743) - 31354) & ~(2 * (_0x2c21f5[2] | 5347) - (_0x2c21f5[2] ^ 5347) - 17183 & 2 * (_0x2c21f5[2] | 9386) - (_0x2c21f5[2] ^ 9386) - 21291), (2 * (_0x2c21f5[0] | 12570) - (_0x2c21f5[0] ^ 12570) - 38138 | (_0x2c21f5[1] ^ 4755) + 2 * (_0x2c21f5[1] & 4755) - 22107) & ~((_0x2c21f5[1] ^ 9280) + 2 * (_0x2c21f5[1] & 9280) - 26589 & (_0x2c21f5[1] | 4239) + (_0x2c21f5[1] & 4239) - 21591), ((_0x2c21f5[1] | 10681) + (_0x2c21f5[1] & 10681) - 27974 | (_0x2c21f5[2] ^ 12119) + 2 * (_0x2c21f5[2] & 12119) - 24024) & ~((_0x2c21f5[2] | 12297) + (_0x2c21f5[2] & 12297) - 24143 & 2 * (_0x2c21f5[0] | 8286) - (_0x2c21f5[0] ^ 8286) - 33897), (2 * (_0x2c21f5[2] | 13584) - (_0x2c21f5[2] ^ 13584) - 25441 | (_0x2c21f5[0] ^ 6924) - 2 * (~_0x2c21f5[0] & 6924) - 18687) & ~((_0x2c21f5[2] ^ 13319) - 2 * (~_0x2c21f5[2] & 13319) + 1462 & (_0x2c21f5[1] ^ 7848) - 2 * (~_0x2c21f5[1] & 7848) - 9504)));
    }
    const _0x66e747 = _0x69eacd[1];
    const _0x923a84 = _0x69eacd[(_0x2c21f5[1] ^ 10403) + 2 * (_0x2c21f5[1] & 10403) - 27779];
    const _0xd72bdb = _0xeb7fb5[1];
    const _0xefcb93 = new Array(_0xd72bdb);
    for (let _0x76a929 = 0; _0x76a929 < _0x8d4e3a.length && _0x76a929 < _0xd72bdb; _0x76a929++) {
        _0xefcb93[_0x76a929] = _0x8d4e3a[_0x76a929];
    }
    const _0x4fec42 = [];
    const _0x6d0f58 = [];
    let _0xff256e = _0xeb7fb5[0];
    const _0x89ede1 = () => {
        const _0x8d6363 = _0x923a84[_0xff256e] << 2 * (_0x2c21f5[1] | 2284) - (_0x2c21f5[1] ^ 2284) - 19654 | _0x923a84[_0xff256e + 1];
        _0xff256e += (_0x2c21f5[0] | 803) + (_0x2c21f5[0] & 803) - 26438;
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
            _0x3eeed8 = (_0x540c60 | _0xfda462) & ~(_0x540c60 & _0xfda462);
            break;
        case 13:
            _0x3eeed8 = _0x540c60 === _0xfda462;
            break;
        }
        return _0x3eeed8;
    };
    while (_0xff256e < _0x923a84.length) {
        try {
            const _0x4be745 = (_0x923a84[_0xff256e] ^ (_0x2c21f5[2] ^ 16328) - 2 * (~_0x2c21f5[2] & 16328) + 4462 + Math.imul(_0xff256e, (_0x2c21f5[1] ^ 7956) - 2 * (~_0x2c21f5[1] & 7956) - 9365) & (_0x2c21f5[2] ^ 10570) + 2 * (_0x2c21f5[2] & 10570) - 22246) & (_0x2c21f5[0] | 11075) + (_0x2c21f5[0] & 11075) - 36457;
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
                    if (((_0x8b4f89 | 1) & 1) === 1 && !_0x4fec42.pop()) {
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
                    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && _0x4fec42.pop()) {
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
                    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x8d6363 !== null && _0x8d6363 !== void 0) {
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
                    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && !_0xefcb93[_0xd2cbcd]) {
                        _0xff256e = _0xd69024;
                    }
                    break;
                }
            case 71: {
                    _0x4fec42.push(_0xefcb93[_0x89ede1()]);
                    break;
                }
            default:
                throw new Error(String.fromCharCode((2 * (_0x2c21f5[2] | 4677) - (_0x2c21f5[2] ^ 4677) - 16513 | (_0x2c21f5[0] | 3826) + (_0x2c21f5[0] & 3826) - 29437) & ~((_0x2c21f5[2] | 6193) + (_0x2c21f5[2] & 6193) - 18029 & (_0x2c21f5[1] ^ 15191) - 2 * (~_0x2c21f5[1] & 15191) - 2161), (2 * (_0x2c21f5[0] | 12368) - (_0x2c21f5[0] ^ 12368) - 37936 | (_0x2c21f5[0] ^ 12064) - 2 * (~_0x2c21f5[0] & 12064) - 13547) & ~((_0x2c21f5[1] | 8936) + (_0x2c21f5[1] & 8936) - 26245 & (_0x2c21f5[2] ^ 8265) + 2 * (_0x2c21f5[2] & 8265) - 20170), ((_0x2c21f5[0] | 2122) + (_0x2c21f5[0] & 2122) - 27674 | 2 * (_0x2c21f5[2] | 6260) - (_0x2c21f5[2] ^ 6260) - 18165) & ~((_0x2c21f5[1] | 7427) + (_0x2c21f5[1] & 7427) - 24720 & (_0x2c21f5[2] ^ 619) - 2 * (~_0x2c21f5[2] & 619) - 11286), (2 * (_0x2c21f5[1] | 6200) - (_0x2c21f5[1] ^ 6200) - 23504 | (_0x2c21f5[1] | 6045) + (_0x2c21f5[1] & 6045) - 23397) & ~((_0x2c21f5[2] ^ 12614) + 2 * (_0x2c21f5[2] & 12614) - 24471 & (_0x2c21f5[2] ^ 3971) + 2 * (_0x2c21f5[2] & 3971) - 15876)));
            }
        } catch (_0x5a5591) {
            if (((_0x8b4f89 | 1) & 1) === 1 && _0x6d0f58.length > 0) {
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
const _0xd6307a = function (_0x9d7a96) {
    return (_0x9d7a96 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(938);
const _0x2c9e79 = function (_0x571157, _0xa0ca8f) {
    const _0xb77f18 = [];
    for (let _0x96437 = 0; _0x96437 < _0x571157.length; _0x96437++) {
        _0xb77f18.push((_0x571157[_0x96437] ^ _0xa0ca8f) >>> 0);
    }
    return _0xb77f18;
}([
    1936002664,
    1936000235,
    1936022755,
    1701776430,
    723101403
], 1936014277);
const _0xf599f = [
    141002363,
    2303100597,
    1081863115,
    2925395741
];
const _0x7f4c4f = new Float64Array(2);
const _0xf28fc = new Uint8Array(2);
const _0xfdb4cf = new DataView(new ArrayBuffer(8));
function _0x19cbde(_0xa3199e) {
    const _0xd4e705 = _0xa3199e - 802;
    if (_0xf28fc[_0xd4e705]) {
        return _0x7f4c4f[_0xd4e705];
    }
    const _0x5dd797 = (8 + _0xd4e705 * 5) % 29 + 1;
    const _0x4db42c = Math.imul(_0xd4e705 + 1, 3891538415) >>> 0;
    const _0x9a0e48 = (_0xf599f[_0xd4e705 * 2] ^ _0x2c9e79[3] ^ _0x4db42c) >>> 0;
    const _0x31235d = (_0xf599f[_0xd4e705 * 2 + 1] ^ _0x2c9e79[4] ^ Math.imul(_0x4db42c, 3) >>> 0) >>> 0;
    const _0xc7e552 = (_0x9a0e48 >>> _0x5dd797 | _0x9a0e48 << 32 - _0x5dd797) >>> 0;
    const _0x9775b = (_0x31235d << _0x5dd797 | _0x31235d >>> 32 - _0x5dd797) >>> 0;
    _0xfdb4cf.setUint32(0, _0xc7e552, false);
    _0xfdb4cf.setUint32(4, _0x9775b, false);
    const _0xad2e5d = _0xfdb4cf.getFloat64(0, false);
    _0x7f4c4f[_0xd4e705] = _0xad2e5d;
    _0xf28fc[_0xd4e705] = 1;
    return _0xad2e5d;
}
function _0xbf73f(_0xb5fb51, _0xc04cd1 = (_0x2c9e79[2] ^ 14270) - 2 * (~_0x2c9e79[2] & 14270) - 12072) {
    let _0x98e623;
    let _0x90666e;
    let _$ste47e03 = 52297;
    while (_$ste47e03 !== 59339) {
        switch (_$ste47e03) {
        case 49019:
            return {
                _0x384880: _0xb5fb51,
                _0x7cf453: 0,
                _0x1c0fb3: 0,
                _0x35d4e5: 2 * (_0x2c9e79[1] | 2409) - (_0x2c9e79[1] ^ 2409) - 18483,
                _0x6444c6: (_0x2c9e79[1] ^ 14286) - 2 * (~_0x2c9e79[1] & 14286) - 1848,
                score: 0,
                _0x8cf146: 1,
                _0x4ead73: 0,
                _0xcfe11: 0,
                _0x2401d3: _0x98e623,
                _0xdb8fa4: _0x634452(_0xb5fb51, 1),
                _0x793c03: _0xf58eb0(0, 0, 0)
            };
        case 52297:
            _0x98e623 = [];
            _$ste47e03 ^= 56125;
            break;
        case 4680:
            for (let _0x2c5f81 = 0; _0x2c5f81 < _0xc04cd1; _0x2c5f81++) {
                _0x90666e = Math.imul(_0x90666e, (_0x2c9e79[3] ^ 370364902) >>> 0) + ((_0x2c9e79[3] ^ 711247028) >>> 0) >>> 0;
                const _0xce917a = (_0x90666e % ((_0x2c9e79[2] ^ 8730) - 2 * (~_0x2c9e79[2] & 8730) - 15676) / ((_0x2c9e79[0] ^ 13630) + 2 * (_0x2c9e79[0] & 13630) - 26371) - 1) * ((_0x2c9e79[2] ^ 11396) - 2 * (~_0x2c9e79[2] & 11396) - 14996);
                _0x90666e = Math.imul(_0x90666e, (_0x2c9e79[3] ^ 370364902) >>> 0) + ((_0x2c9e79[4] ^ 1678929473) >>> 0) >>> 0;
                const _0x760583 = (_0x90666e % ((_0x2c9e79[0] | 8607) + (_0x2c9e79[0] & 8607) - 20348) / ((_0x2c9e79[2] | 14790) + (_0x2c9e79[2] & 14790) - 40196) - 1) * ((_0x2c9e79[2] ^ 9565) - 2 * (~_0x2c9e79[2] & 9565) - 16833);
                const _0xaa2262 = -((_0x2c9e79[1] ^ 5948) - 2 * (~_0x2c9e79[1] & 5948) - 10216) - _0x2c5f81 % ((_0x2c9e79[1] ^ 11847) + 2 * (_0x2c9e79[1] & 11847) - 27981) * _0x19cbde(802);
                const _0x68aef3 = (_0x2c9e79[2] | 7512) + (_0x2c9e79[2] & 7512) - 33911 + _0x2c5f81 % ((_0x2c9e79[2] ^ 4543) + 2 * (_0x2c9e79[2] & 4543) - 30940);
                _0x98e623.push({
                    x: _0xce917a,
                    y: _0x760583,
                    z: _0xaa2262,
                    _0x9a0c76: _0x68aef3
                });
            }
            _$ste47e03 ^= 44339;
            break;
        case 6004:
            _0x90666e = (_0x2c9e79[3] ^ 90025012) >>> 0;
            _$ste47e03 ^= 1340;
            break;
        case 56343:
            _$ste47e03 ^= 52067;
            break;
        }
    }
}
function _0x98a389(_0xe5bf96, _0xe1611, _0xad21f1, _0xb95d80) {
    let _0x66b54f;
    let _$std16c58 = 16378;
    while (_$std16c58 !== 977) {
        switch (_$std16c58) {
        case 35194:
            _0xe5bf96._0x1c0fb3 = Math.max(-((_0x2c9e79[1] ^ 15867) - 2 * (~_0x2c9e79[1] & 15867) - 301), Math.min((_0x2c9e79[1] | 15024) + (_0x2c9e79[1] & 15024) - 31192, _0xe5bf96._0x1c0fb3 + _0xb95d80 * ((_0x2c9e79[1] ^ 13536) + 2 * (_0x2c9e79[1] & 13536) - 29701) * _0xe1611));
            _$std16c58 ^= 28487;
            break;
        case 54885:
            _0xe5bf96._0x793c03 = _0xf58eb0(_0xe5bf96.score, _0xe5bf96._0x4ead73, _0xe5bf96._0xcfe11);
            _$std16c58 ^= 54708;
            break;
        case 19917:
            _0x66b54f = 1 + Math.floor(_0xe5bf96.score / ((_0x2c9e79[1] ^ 4770) - 2 * (~_0x2c9e79[1] & 4770) - 10904));
            _$std16c58 ^= 5797;
            break;
        case 6451:
            _$std16c58 ^= 16987;
            break;
        case 23400:
            if ((_0xd6307a * (_0xd6307a + 1) & 1) === 0 && _0x66b54f !== _0xe5bf96._0x8cf146) {
                _0xe5bf96._0x8cf146 = _0x66b54f;
                _0xe5bf96._0xdb8fa4 = _0x634452(_0xe5bf96._0x384880, _0xe5bf96._0x8cf146);
            }
            _$std16c58 ^= 36109;
            break;
        case 16378:
            _0xe5bf96._0x4ead73 += 1;
            _$std16c58 ^= 25513;
            break;
        case 58941:
            for (let _0xf40af5 = 0; _0xf40af5 < _0xe5bf96._0x2401d3.length; _0xf40af5++) {
                const _0x43830a = _0xe5bf96._0x2401d3[_0xf40af5];
                _0x43830a.z += _0x43830a._0x9a0c76 * _0xe1611;
                if ((7 * (_0xd6307a * _0xd6307a) - 1) % 7 !== 0 && _0x43830a.z > (_0x2c9e79[2] ^ 10660) - 2 * (~_0x2c9e79[2] & 10660) - 15742) {
                    _0x43830a.z = -((_0x2c9e79[1] ^ 8146) - 2 * (~_0x2c9e79[1] & 8146) - 7956);
                    _0xe5bf96.score += (_0x2c9e79[1] ^ 15735) - 2 * (~_0x2c9e79[1] & 15735) - 429;
                }
                const _0x18ad29 = _0x43830a.x - _0xe5bf96._0x7cf453;
                const _0xfd043d = _0x43830a.y - _0xe5bf96._0x1c0fb3;
                const _0x181160 = _0x43830a.z;
                const _0xa4d0f5 = Math.sqrt(_0x18ad29 * _0x18ad29 + _0xfd043d * _0xfd043d + _0x181160 * _0x181160);
                if (((_0xd6307a | 1) & 1) === 1 && _0xa4d0f5 < _0x19cbde(803)) {
                    const _0x4fcf66 = _0xfc82ea(_0xa4d0f5, _0x43830a._0x9a0c76, _0xe5bf96._0x6444c6);
                    if (((_0xd6307a | 1) & 1) === 1 && _0x4fcf66 > 0) {
                        _0xe5bf96._0x35d4e5 = Math.max(0, _0xe5bf96._0x35d4e5 - _0x4fcf66);
                        _0xe5bf96._0x6444c6 = Math.max(0, _0xe5bf96._0x6444c6 - ((_0x2c9e79[1] ^ 8150) + 2 * (_0x2c9e79[1] & 8150) - 24320));
                        _0xe5bf96._0xcfe11 += 1;
                        _0x43830a.z = -((_0x2c9e79[2] ^ 3126) + 2 * (_0x2c9e79[2] & 3126) - 29460);
                    }
                }
            }
            _$std16c58 ^= 44016;
            break;
        case 23635:
            _0xe5bf96._0x7cf453 = Math.max(-(2 * (_0x2c9e79[2] | 15490) - (_0x2c9e79[2] ^ 15490) - 41886), Math.min((_0x2c9e79[0] ^ 14354) + 2 * (_0x2c9e79[0] & 14354) - 28085, _0xe5bf96._0x7cf453 + _0xad21f1 * (2 * (_0x2c9e79[2] | 15540) - (_0x2c9e79[2] ^ 15540) - 41937) * _0xe1611));
            _$std16c58 ^= 54569;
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
const _0xb1828f = function (_0xa102e3) {
    return (_0xa102e3 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(890);
const _0xe4d874 = function (_0xabe794, _0xd73d14) {
    const _0xddb195 = [];
    for (let _0x65ca46 = 0; _0x65ca46 < _0xabe794.length; _0x65ca46++) {
        _0xddb195.push((_0xabe794[_0x65ca46] ^ _0xd73d14) >>> 0);
    }
    return _0xddb195;
}([
    93678231,
    93664830,
    93657257,
    986750210,
    905130119
], 93661055);
var _0x8ed3d;
function _0x93683e(_0xc225ee, _0x6d0c3d, _0xec05e0) {
    if (((_0xb1828f | 1) & 1) === 1 && !_0x8ed3d) {
        ;
        let _0xd2cdd;
        if (((_0xb1828f | 1) & 1) === 1 && typeof Buffer !== 'undefined') {
            _0xd2cdd = Buffer.from('ypS95s4DN64u2oKumCL7Gsg1lfZo8AEml2pQCMzUQDxoYsz5jnGNF+NzzckRQS4eDa699xf58WPN0dm+28kY2BmmGJOw3dg7nvcCC6Oysa/ZWJ0qtXW8qmpUwpKqCrR8el8DW2xbL1EjO50RTks8AzfXJf9olZ6zj/NYwy1uPzrDGM7OwpwJ8JGIdrOCzOyZQTA1+t+HME8jBQQ5w2POoo6lPN3UHYepScD1bi1+UWTEQ/YLvtQIoJY9C+Er3emmCvz8lynPqiEfY8+h1iRQd9UAPh8BDzMI8WtaZ5hcVv2S8QucaMUplzaXeXeSjlpjyCQEOboOZ4g+CIDp/KRpYskXyXo3ikAqoqSNCpT1caYkXQ3arFWZS1XdqxM4oe3wLlt7WYeJeNQhMj16e2a96e6pIF4+EQi902hvEim3N630PWAAdqs24zn6gsZfPk8geG47iwBy0nWykZloIiuSrL6VYRu+0Yl/FhjEIRvnTRrhO/FvdMavl3Slbgug346rRdcI5EuRy76u4IaGlm4o2EbTf++Q13s1z7+qBruMHWSrHJO2degKw5acEDmmVdCzlmACCJDVWJ/c2vyyzNGYVuZFw6HFI11E69Ch02P5tXSu8kPwIiM3yQM5hOZqU/BkpgUY+BMohODGVrSbObsW91XTYevJTB0iOYLJWmebCZ7q/Kplz+Is0dUYjkfh13PFd5/yRpGdoezieHLYWmaLNpwNqF9/C5++hPml0Oq8oYXp/osvAhUK3rKMJ9+Fn9mmGej+uj8BPSJm/PZzjVjKQHbJSdqi7PVzgrONEz4K5gf0PUqOAmallpO4YFS+377IZeyMc4xnx2xyhz0UQl15CJUweTFJqiuDihFKnAra9GFCURyEroleMg5gO2tZa0WevP9uIVTyZOr/mi10kp0aqwj62qOQ5wrRkMKIDddSoI1XxnfGGLL/z8+h1XHN2ucDAl4iPHxvTmPfg6h19+Fi8y5fT2osxwvu4jwkRpCrSdUGVZ+A9Sq3WM7v1xbArsYwK9MPIBIb+EWy4gB0u3bs6vCe6v6C+O2meVLjTVsjb3s8Xw6B9FIETBI1+9GZQCm+/5ZnjDuMZcqFmRUXzML7yGPERfrpGak+JGsjXCaRrY+NYvQ32AyNF/NOFRbxeHHsyglkaYfPPnogJ3xFnxrGM8uKO5k7+l/C+I8lhN7Y5EFoHPy1rpGsfmSqkapRAz80d/ZvSw3xo+h8x09erqlVTCrv131PSHB1y6G5WEB6Jpex0OGSBjuRkGabFsBFALV2ouo/22SnHWSqU4gRIZPPz6HA0rPXOBhjk2iG1jdwASHWjg==', String.fromCharCode(((_0xe4d874[2] ^ 969) + 2 * (_0xe4d874[2] & 969) - 17243 | (_0xe4d874[0] | 720) + (_0xe4d874[0] & 720) - 20626) & ~((_0xe4d874[2] ^ 6002) - 2 * (~_0xe4d874[2] & 6002) - 10272 & 2 * (_0xe4d874[2] | 2893) - (_0xe4d874[2] ^ 2893) - 19197), ((_0xe4d874[1] | 7017) + (_0xe4d874[1] & 7017) - 11363 | 2 * (_0xe4d874[0] | 2378) - (_0xe4d874[0] ^ 2378) - 22284) & ~(2 * (_0xe4d874[1] | 7600) - (_0xe4d874[1] ^ 7600) - 11946 & (_0xe4d874[0] ^ 14876) - 2 * (~_0xe4d874[0] & 14876) - 5030), (2 * (_0xe4d874[2] | 4848) - (_0xe4d874[2] ^ 4848) - 21105 | (_0xe4d874[2] ^ 11967) - 2 * (~_0xe4d874[2] & 11967) - 4337) & ~((_0xe4d874[0] | 14625) + (_0xe4d874[0] & 14625) - 34484 & (_0xe4d874[2] | 5996) + (_0xe4d874[2] & 5996) - 22300), ((_0xe4d874[2] | 1779) + (_0xe4d874[2] & 1779) - 18054 | (_0xe4d874[2] ^ 11112) - 2 * (~_0xe4d874[2] & 11112) - 5192) & ~((_0xe4d874[2] | 7234) + (_0xe4d874[2] & 7234) - 23509 & (_0xe4d874[1] | 10633) + (_0xe4d874[1] & 10633) - 15012), ((_0xe4d874[2] | 6854) + (_0xe4d874[2] & 6854) - 23180 | (_0xe4d874[0] | 7585) + (_0xe4d874[0] & 7585) - 27491) & ~((_0xe4d874[2] ^ 4935) + 2 * (_0xe4d874[2] & 4935) - 21261 & (_0xe4d874[0] ^ 5270) + 2 * (_0xe4d874[0] & 5270) - 25176), (2 * (_0xe4d874[2] | 15667) - (_0xe4d874[2] ^ 15667) - 31991 | 2 * (_0xe4d874[1] | 8948) - (_0xe4d874[1] ^ 8948) - 13327) & ~((_0xe4d874[0] | 11785) + (_0xe4d874[0] & 11785) - 31711 & (_0xe4d874[1] ^ 11634) - 2 * (~_0xe4d874[1] & 11634) + 7255)));
        } else {
            const _0xf809e5 = atob('ypS95s4DN64u2oKumCL7Gsg1lfZo8AEml2pQCMzUQDxoYsz5jnGNF+NzzckRQS4eDa699xf58WPN0dm+28kY2BmmGJOw3dg7nvcCC6Oysa/ZWJ0qtXW8qmpUwpKqCrR8el8DW2xbL1EjO50RTks8AzfXJf9olZ6zj/NYwy1uPzrDGM7OwpwJ8JGIdrOCzOyZQTA1+t+HME8jBQQ5w2POoo6lPN3UHYepScD1bi1+UWTEQ/YLvtQIoJY9C+Er3emmCvz8lynPqiEfY8+h1iRQd9UAPh8BDzMI8WtaZ5hcVv2S8QucaMUplzaXeXeSjlpjyCQEOboOZ4g+CIDp/KRpYskXyXo3ikAqoqSNCpT1caYkXQ3arFWZS1XdqxM4oe3wLlt7WYeJeNQhMj16e2a96e6pIF4+EQi902hvEim3N630PWAAdqs24zn6gsZfPk8geG47iwBy0nWykZloIiuSrL6VYRu+0Yl/FhjEIRvnTRrhO/FvdMavl3Slbgug346rRdcI5EuRy76u4IaGlm4o2EbTf++Q13s1z7+qBruMHWSrHJO2degKw5acEDmmVdCzlmACCJDVWJ/c2vyyzNGYVuZFw6HFI11E69Ch02P5tXSu8kPwIiM3yQM5hOZqU/BkpgUY+BMohODGVrSbObsW91XTYevJTB0iOYLJWmebCZ7q/Kplz+Is0dUYjkfh13PFd5/yRpGdoezieHLYWmaLNpwNqF9/C5++hPml0Oq8oYXp/osvAhUK3rKMJ9+Fn9mmGej+uj8BPSJm/PZzjVjKQHbJSdqi7PVzgrONEz4K5gf0PUqOAmallpO4YFS+377IZeyMc4xnx2xyhz0UQl15CJUweTFJqiuDihFKnAra9GFCURyEroleMg5gO2tZa0WevP9uIVTyZOr/mi10kp0aqwj62qOQ5wrRkMKIDddSoI1XxnfGGLL/z8+h1XHN2ucDAl4iPHxvTmPfg6h19+Fi8y5fT2osxwvu4jwkRpCrSdUGVZ+A9Sq3WM7v1xbArsYwK9MPIBIb+EWy4gB0u3bs6vCe6v6C+O2meVLjTVsjb3s8Xw6B9FIETBI1+9GZQCm+/5ZnjDuMZcqFmRUXzML7yGPERfrpGak+JGsjXCaRrY+NYvQ32AyNF/NOFRbxeHHsyglkaYfPPnogJ3xFnxrGM8uKO5k7+l/C+I8lhN7Y5EFoHPy1rpGsfmSqkapRAz80d/ZvSw3xo+h8x09erqlVTCrv131PSHB1y6G5WEB6Jpex0OGSBjuRkGabFsBFALV2ouo/22SnHWSqU4gRIZPPz6HA0rPXOBhjk2iG1jdwASHWjg==');
            _0xd2cdd = new Uint8Array(_0xf809e5.length);
            for (let _0xe9b51d = 0; _0xe9b51d < _0xf809e5.length; _0xe9b51d++) {
                _0xd2cdd[_0xe9b51d] = _0xf809e5.charCodeAt(_0xe9b51d);
            }
        }
        const _0x7d7136 = ((typeof Object.freeze === 'function' ? (_0xe4d874[2] | 13262) + (_0xe4d874[2] & 13262) - 29504 : 0) ^ Math.imul((_0xe4d874[0] | 4050) + (_0xe4d874[0] & 4050) - 23985, 2 * (_0xe4d874[1] | 6490) - (_0xe4d874[1] ^ 6490) - 10889) & (_0xe4d874[1] ^ 4892) + 2 * (_0xe4d874[1] & 4892) - 9054 ^ Array.prototype.push.length << (_0xe4d874[1] ^ 8118) + 2 * (_0xe4d874[1] & 8118) - 12531 ^ (typeof Uint8Array === 'function' ? 2 * (_0xe4d874[2] | 12263) - (_0xe4d874[2] ^ 12263) - 28521 : 0)) & (_0xe4d874[0] | 15435) + (_0xe4d874[0] & 15435) - 35124;
        const _0x92c541 = (_0xd2cdd[0] ^ 2 * (_0xe4d874[2] | 10258) - (_0xe4d874[2] ^ 10258) - 26436 ^ _0x7d7136) & (_0xe4d874[1] | 1125) + (_0xe4d874[1] & 1125) - 5287;
        const _0x542f66 = (_0xd2cdd[1] ^ (_0xe4d874[2] ^ 9000) + 2 * (_0xe4d874[2] & 9000) - 25146 ^ _0x7d7136 >>> 1 & (_0xe4d874[1] ^ 16280) + 2 * (_0xe4d874[1] & 16280) - 20442) & 2 * (_0xe4d874[0] | 1062) - (_0xe4d874[0] ^ 1062) - 20751;
        const _0xd8318d = new Uint8Array(_0xd2cdd.length - ((_0xe4d874[2] | 11601) + (_0xe4d874[2] & 11601) - 27941));
        let _0x9cb58c = _0x92c541 & (_0xe4d874[1] | 14083) + (_0xe4d874[1] & 14083) - 18245;
        for (let _0xe9b51d = 0; _0xe9b51d < _0xd8318d.length; _0xe9b51d++) {
            const _0xf40ddf = _0xd2cdd[_0xe9b51d + ((_0xe4d874[0] | 11127) + (_0xe4d874[0] & 11127) - 31069)] ^ _0x9cb58c;
            _0xd8318d[_0xe9b51d] = _0xf40ddf;
            _0x9cb58c = Math.imul((_0x9cb58c | _0xf40ddf) & ~(_0x9cb58c & _0xf40ddf), _0x542f66) + (_0xe9b51d & 2 * (_0xe4d874[2] | 13483) - (_0xe4d874[2] ^ 13483) - 29794) + 1 & (_0xe4d874[2] | 5517) + (_0xe4d874[2] & 5517) - 21604;
        }
        const _0x76ebd6 = (_0xd8318d[0] << (_0xe4d874[2] ^ 12728) + 2 * (_0xe4d874[2] & 12728) - 29046 | _0xd8318d[1] << (_0xe4d874[2] | 2096) + (_0xe4d874[2] & 2096) - 18422 | _0xd8318d[(_0xe4d874[1] ^ 5781) - 2 * (~_0xe4d874[1] & 5781) + 1366] << (_0xe4d874[1] ^ 5524) - 2 * (~_0xe4d874[1] & 5524) + 1115 | _0xd8318d[(_0xe4d874[0] ^ 8356) + 2 * (_0xe4d874[0] & 8356) - 28297]) >>> 0;
        let _0x3e47b1 = (((_0xe4d874[4] ^ 3857934176) >>> 0 | (_0xe4d874[4] ^ 2200232503) >>> 0) & ~((_0xe4d874[3] ^ 3939551973) >>> 0 & (_0xe4d874[4] ^ 2200232503) >>> 0)) >>> 0;
        const _0x1b567a = (((_0xe4d874[3] ^ 1756972135) >>> 0 | (_0xe4d874[3] ^ 2349289394) >>> 0) & ~((_0xe4d874[4] ^ 1738205666) >>> 0 & (_0xe4d874[4] ^ 2200232503) >>> 0)) >>> 0;
        for (let _0xe9b51d = (_0xe4d874[0] ^ 2956) + 2 * (_0xe4d874[0] & 2956) - 22896; _0xe9b51d < _0xd8318d.length; _0xe9b51d++) {
            _0x3e47b1 ^= _0xd8318d[_0xe9b51d];
            _0x3e47b1 = Math.imul(_0x3e47b1, _0x1b567a);
        }
        if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && _0x3e47b1 >>> 0 !== _0x76ebd6) {
            throw new Error(String.fromCharCode((2 * (_0xe4d874[0] | 15526) - (_0xe4d874[0] ^ 15526) - 35432 | 2 * (_0xe4d874[1] | 5415) - (_0xe4d874[1] ^ 5415) - 9733) & ~((_0xe4d874[2] | 3978) + (_0xe4d874[2] & 3978) - 20282 & (_0xe4d874[1] | 14927) + (_0xe4d874[1] & 14927) - 19245), ((_0xe4d874[0] | 15240) + (_0xe4d874[0] & 15240) - 35124 | (_0xe4d874[1] ^ 14076) + 2 * (_0xe4d874[1] & 14076) - 18394) & ~((_0xe4d874[2] ^ 10189) - 2 * (~_0xe4d874[2] & 10189) - 6093 & (_0xe4d874[1] | 13771) + (_0xe4d874[1] & 13771) - 18089), (2 * (_0xe4d874[1] | 2826) - (_0xe4d874[1] ^ 2826) - 7211 | (_0xe4d874[1] ^ 15796) - 2 * (~_0xe4d874[1] & 15796) + 11478) & ~((_0xe4d874[1] | 6884) + (_0xe4d874[1] & 6884) - 11269 & (_0xe4d874[0] | 4688) + (_0xe4d874[0] & 4688) - 24533), (2 * (_0xe4d874[0] | 4180) - (_0xe4d874[0] ^ 4180) - 24081 | (_0xe4d874[2] ^ 6418) - 2 * (~_0xe4d874[2] & 6418) - 9825) & ~((_0xe4d874[2] ^ 4578) - 2 * (~_0xe4d874[2] & 4578) - 11721 & 2 * (_0xe4d874[1] | 3956) - (_0xe4d874[1] ^ 3956) - 8274), ((_0xe4d874[0] ^ 13314) + 2 * (_0xe4d874[0] & 13314) - 33218 | (_0xe4d874[1] ^ 6448) - 2 * (~_0xe4d874[1] & 6448) + 2130) & ~(2 * (_0xe4d874[1] | 10944) - (_0xe4d874[1] ^ 10944) - 15321 & (_0xe4d874[1] | 7202) + (_0xe4d874[1] & 7202) - 11520)));
        }
        let _0xd1c34b = (_0xe4d874[1] ^ 3214) + 2 * (_0xe4d874[1] & 3214) - 7627;
        const _0x63b3e2 = () => {
            const _0x9fec23 = _0xd8318d[_0xd1c34b] << (_0xe4d874[0] | 11911) + (_0xe4d874[0] & 11911) - 31847 | _0xd8318d[_0xd1c34b + 1];
            _0xd1c34b += (_0xe4d874[1] | 2167) + (_0xe4d874[1] & 2167) - 6582;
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
                    if (((_0xb1828f | 1) & 1) === 1 && _0xf364e6 === 2 * (_0xe4d874[2] | 2703) - (_0xe4d874[2] ^ 2703) - 19043) {
                        _0xc97f712[_0xe9b51d] = false;
                    } else {
                        if ((_0xb1828f * (_0xb1828f + 1) & 1) === 0 && _0xf364e6 === (_0xe4d874[2] ^ 10215) + 2 * (_0xe4d874[2] & 10215) - 26554) {
                            _0xc97f712[_0xe9b51d] = true;
                        } else {
                            if (_0xb1828f * (_0xb1828f + 1) * (_0xb1828f + 2) % 6 === 0 && _0xf364e6 === 2 * (_0xe4d874[0] | 13752) - (_0xe4d874[0] ^ 13752) - 33692) {
                                _0xc97f712[_0xe9b51d] = _0xe09fc1.getFloat64(_0xd1c34b, false);
                                _0xd1c34b += (_0xe4d874[2] ^ 9103) - 2 * (~_0xe4d874[2] & 9103) - 7231;
                            } else {
                                if (((_0xb1828f | 1) & 1) === 1 && _0xf364e6 === 2 * (_0xe4d874[0] | 2046) - (_0xe4d874[0] ^ 2046) - 21985) {
                                    const _0x457e9c = _0x63b3e2();
                                    const _0xac5c24 = _0xd8318d.subarray(_0xd1c34b, _0xd1c34b + _0x457e9c);
                                    _0xd1c34b += _0x457e9c;
                                    _0xc97f712[_0xe9b51d] = _0xcf976d ? _0xcf976d.decode(_0xac5c24) : Buffer.from(_0xac5c24).toString(String.fromCharCode(((_0xe4d874[1] ^ 7226) - 2 * (~_0xe4d874[1] & 7226) + 2840 | 2 * (_0xe4d874[0] | 4989) - (_0xe4d874[0] ^ 4989) - 24827) & ~(2 * (_0xe4d874[1] | 14510) - (_0xe4d874[1] ^ 14510) - 18896 & (_0xe4d874[0] | 14843) + (_0xe4d874[0] & 14843) - 34681), ((_0xe4d874[1] ^ 7179) - 2 * (~_0xe4d874[1] & 7179) + 2792 | (_0xe4d874[0] ^ 2790) + 2 * (_0xe4d874[0] & 2790) - 22628) & ~(2 * (_0xe4d874[0] | 8359) - (_0xe4d874[0] ^ 8359) - 28273 & (_0xe4d874[1] | 12729) + (_0xe4d874[1] & 12729) - 17040), ((_0xe4d874[1] | 1221) + (_0xe4d874[1] & 1221) - 5626 | (_0xe4d874[2] ^ 10727) + 2 * (_0xe4d874[2] & 10727) - 26963) & ~(2 * (_0xe4d874[2] | 14453) - (_0xe4d874[2] ^ 14453) - 30783 & (_0xe4d874[1] ^ 721) + 2 * (_0xe4d874[1] & 721) - 5032), ((_0xe4d874[2] ^ 3976) + 2 * (_0xe4d874[2] & 3976) - 20236 | (_0xe4d874[2] | 10507) + (_0xe4d874[2] & 10507) - 26743) & ~(2 * (_0xe4d874[2] | 8694) - (_0xe4d874[2] ^ 8694) - 24954 & (_0xe4d874[1] ^ 7538) + 2 * (_0xe4d874[1] & 7538) - 11849)));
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
    if (((_0xb1828f | 1) & 1) === 1 && !_0x998798) {
        throw new Error(String.fromCharCode(((_0xe4d874[2] ^ 12760) + 2 * (_0xe4d874[2] & 12760) - 28997 | (_0xe4d874[2] | 14529) + (_0xe4d874[2] & 14529) - 30827) & ~((_0xe4d874[0] ^ 2435) + 2 * (_0xe4d874[0] & 2435) - 22274 & (_0xe4d874[1] | 1515) + (_0xe4d874[1] & 1515) - 5888), ((_0xe4d874[0] ^ 9758) + 2 * (_0xe4d874[0] & 9758) - 29587 | (_0xe4d874[0] ^ 6734) - 2 * (~_0xe4d874[0] & 6734) - 13166) & ~((_0xe4d874[0] ^ 1248) + 2 * (_0xe4d874[0] & 1248) - 21077 & (_0xe4d874[0] | 15950) + (_0xe4d874[0] & 15950) - 35850), (2 * (_0xe4d874[1] | 13921) - (_0xe4d874[1] ^ 13921) - 18239 | 2 * (_0xe4d874[2] | 10806) - (_0xe4d874[2] ^ 10806) - 27104) & ~((_0xe4d874[1] | 6394) + (_0xe4d874[1] & 6394) - 10712 & (_0xe4d874[0] ^ 988) - 2 * (~_0xe4d874[0] & 988) - 18912), (2 * (_0xe4d874[2] | 16178) - (_0xe4d874[2] ^ 16178) - 32396 | (_0xe4d874[1] | 8142) + (_0xe4d874[1] & 8142) - 12515) & ~((_0xe4d874[0] ^ 10258) - 2 * (~_0xe4d874[0] & 10258) - 9562 & 2 * (_0xe4d874[2] | 12864) - (_0xe4d874[2] ^ 12864) - 29162)));
    }
    const _0xc97f71 = _0x8ed3d[1];
    const _0x21d6b1 = _0x8ed3d[(_0xe4d874[1] ^ 4049) + 2 * (_0xe4d874[1] & 4049) - 8464];
    const _0xa3085b = _0x998798[1];
    const _0x3053a9 = new Array(_0xa3085b);
    for (let _0xe9b51d = 0; _0xe9b51d < _0xec05e0.length && _0xe9b51d < _0xa3085b; _0xe9b51d++) {
        _0x3053a9[_0xe9b51d] = _0xec05e0[_0xe9b51d];
    }
    const _0x3c8d9f = [];
    const _0x8d49bc = [];
    let _0x46e84b = _0x998798[0];
    const _0xbbe049 = () => {
        const _0x9fec23 = _0x21d6b1[_0x46e84b] << (_0xe4d874[2] | 2753) + (_0xe4d874[2] & 2753) - 19087 | _0x21d6b1[_0x46e84b + 1];
        _0x46e84b += (_0xe4d874[0] ^ 16198) + 2 * (_0xe4d874[0] & 16198) - 36140;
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
            _0x19d380 = (_0x6b8e3e | _0x51d648) & ~(_0x6b8e3e & _0x51d648);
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
            const _0x93a34b = (_0x21d6b1[_0x46e84b] ^ (_0xe4d874[0] ^ 13096) + 2 * (_0xe4d874[0] & 13096) - 32889 + Math.imul(_0x46e84b, (_0xe4d874[2] ^ 4258) + 2 * (_0xe4d874[2] & 4258) - 20561) & (_0xe4d874[1] ^ 5831) - 2 * (~_0xe4d874[1] & 5831) + 1669) & 2 * (_0xe4d874[1] | 10738) - (_0xe4d874[1] ^ 10738) - 14900;
            _0x46e84b++;
            switch (_0x93a34b) {
            case 193: {
                    const _0xc510cb = _0xbbe049();
                    const _0x9fec23 = _0x3c8d9f.pop();
                    if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && _0x9fec23 !== null && _0x9fec23 !== void 0) {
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
                    if ((7 * (_0xb1828f * _0xb1828f) - 1) % 7 !== 0 && !_0x3c8d9f.pop()) {
                        _0x46e84b = _0xc510cb;
                    }
                    break;
                }
            default:
                throw new Error(String.fromCharCode(((_0xe4d874[1] ^ 8203) - 2 * (~_0xe4d874[1] & 8203) + 3891 | (_0xe4d874[2] | 8862) + (_0xe4d874[2] & 8862) - 25160) & ~((_0xe4d874[0] | 2929) + (_0xe4d874[0] & 2929) - 22768 & (_0xe4d874[0] ^ 1853) + 2 * (_0xe4d874[0] & 1853) - 21753), ((_0xe4d874[1] ^ 15455) + 2 * (_0xe4d874[1] & 15455) - 19757 | (_0xe4d874[0] ^ 4313) + 2 * (_0xe4d874[0] & 4313) - 24213) & ~(2 * (_0xe4d874[1] | 5921) - (_0xe4d874[1] ^ 5921) - 10223 & (_0xe4d874[0] ^ 8414) + 2 * (_0xe4d874[0] & 8414) - 28314), ((_0xe4d874[2] ^ 15076) - 2 * (~_0xe4d874[2] & 15076) - 1167 | (_0xe4d874[2] ^ 15369) - 2 * (~_0xe4d874[2] & 15369) - 929) & ~(2 * (_0xe4d874[0] | 5971) - (_0xe4d874[0] ^ 5971) - 25816 & (_0xe4d874[0] ^ 10471) - 2 * (~_0xe4d874[0] & 10471) - 9429), ((_0xe4d874[2] | 9795) + (_0xe4d874[2] & 9795) - 26013 | (_0xe4d874[1] ^ 3571) - 2 * (~_0xe4d874[1] & 3571) - 802) & ~(2 * (_0xe4d874[1] | 11331) - (_0xe4d874[1] ^ 11331) - 15624 & (_0xe4d874[0] ^ 11858) + 2 * (_0xe4d874[0] & 11858) - 31758)));
            }
        } catch (_0xf6cafd) {
            if (_0xb1828f * (_0xb1828f + 1) * (_0xb1828f + 2) % 6 === 0 && _0x8d49bc.length > 0) {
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
const _0x77027f = function (_0x62231) {
    return (_0x62231 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(238);
const _0x92af64 = function (_0xd813d0, _0x609fa8) {
    const _0x81ba67 = [];
    for (let _0x92edde = 0; _0x92edde < _0xd813d0.length; _0x92edde++) {
        _0x81ba67.push((_0xd813d0[_0x92edde] ^ _0x609fa8) >>> 0);
    }
    return _0x81ba67;
}([
    88743362,
    88743852,
    88750571,
    2092935681,
    428171831
], 88740623);
const _0x456b9f = [
    766383909,
    3619318773,
    3609497689,
    280812858,
    3003486915,
    1028759560,
    3899139950,
    3370444016,
    3942876522,
    3475149801,
    2159355435,
    3982014962
];
const _0xc5878b = new Float64Array(6);
const _0x59aa6f = new Uint8Array(6);
const _0xda007d = new DataView(new ArrayBuffer(8));
function _0xd85031(_0xb458b5) {
    const _0x6feea2 = _0xb458b5 - 624;
    if (_0x59aa6f[_0x6feea2]) {
        return _0xc5878b[_0x6feea2];
    }
    const _0x971efa = (8 + _0x6feea2 * 5) % 29 + 1;
    const _0x3e962a = Math.imul(_0x6feea2 + 1, 1466473643) >>> 0;
    const _0xc5ebbc = (_0x456b9f[_0x6feea2 * 2] ^ _0x92af64[3] ^ _0x3e962a) >>> 0;
    const _0xb91020 = (_0x456b9f[_0x6feea2 * 2 + 1] ^ _0x92af64[4] ^ Math.imul(_0x3e962a, 3) >>> 0) >>> 0;
    const _0xc491c8 = (_0xc5ebbc >>> _0x971efa | _0xc5ebbc << 32 - _0x971efa) >>> 0;
    const _0xdb0680 = (_0xb91020 << _0x971efa | _0xb91020 >>> 32 - _0x971efa) >>> 0;
    _0xda007d.setUint32(0, _0xc491c8, false);
    _0xda007d.setUint32(4, _0xdb0680, false);
    const _0x65243c = _0xda007d.getFloat64(0, false);
    _0xc5878b[_0x6feea2] = _0x65243c;
    _0x59aa6f[_0x6feea2] = 1;
    return _0x65243c;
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
function _0x36f6ee() {
    let _0xe7cdf7;
    let _0xd98c14;
    let _0x61e15d;
    let _0xf79def;
    let _0xd683cb;
    let _0xeb8018;
    let _0xd4ce0b;
    let _0x645c6f;
    let _0xde3cf7;
    let _0xbf9a44;
    let _0x391c0a;
    let _0x160b08;
    let _0xe972d1;
    function _0x3fbd78(_0x76342f) {
        const _0x57cce3 = performance.now();
        _0x160b08 += _0x76342f;
        _0x98a389(_0xd98c14, _0x76342f, _0xbf9a44, _0x391c0a);
        _0x645c6f.position.set(_0xd98c14._0x7cf453, _0xd98c14._0x1c0fb3, 0);
        _0xd4ce0b.uniforms.uTime.value = _0x160b08;
        _0xd4ce0b.uniforms.uDanger.value = 1 - _0xd98c14._0x35d4e5 / 100;
        _0xde3cf7._0xe96333(_0xd98c14._0x2401d3, _0x160b08);
        _0xd683cb.render(_0x61e15d, _0xf79def);
        _0xe972d1.push(performance.now() - _0x57cce3);
        if (_0xe972d1.length > 240) {
            _0xe972d1.shift();
        }
    }
    let _0x62170;
    let _0xf0e49c;
    function _0x9336b8(_0x86a3db) {
        let _0xf69d69;
        let _$stf84376 = 3296;
        while (_$stf84376 !== 42410) {
            switch (_$stf84376) {
            case 38309:
                _0xf0e49c = requestAnimationFrame(_0x9336b8);
                _$stf84376 ^= 12303;
                break;
            case 5180:
                _0x3fbd78(_0xf69d69);
                _$stf84376 ^= 41859;
                break;
            case 3296:
                _0xf69d69 = Math.min(_0xd85031(629), (_0x86a3db - _0x62170) / ((_0x92af64[1] ^ 12835) - 2 * (~_0x92af64[1] & 12835) + 10600));
                _$stf84376 ^= 13726;
                break;
            case 47039:
                if (((_0x77027f | 1) & 1) === 1 && _0xe7cdf7) {
                    _0xe7cdf7.textContent = `HP ${ _0xd98c14._0x35d4e5 } | SHD ${ _0xd98c14._0x6444c6 } | SCORE ${ _0xd98c14.score } | W${ _0xd98c14._0x8cf146 } | ${ _0xd98c14._0xdb8fa4 } | ${ _0xd98c14._0x793c03 }`;
                }
                _$stf84376 ^= 8730;
                break;
            case 43813:
                _$stf84376 ^= 3727;
                break;
            case 14718:
                _0x62170 = _0x86a3db;
                _$stf84376 ^= 11586;
                break;
            }
        }
    }
    let _0x72ffc6;
    let _$stb853fe = 27978;
    while (_$stb853fe !== 19587) {
        switch (_$stb853fe) {
        case 47411:
            _0xbf9a44 = 0;
            _$stb853fe ^= 6989;
            break;
        case 14287:
            _$stb853fe ^= 11062;
            break;
        case 2732:
            _0xd683cb = new WebGLRenderer({ antialias: true });
            _$stb853fe ^= 44429;
            break;
        case 50430:
            _0xd98c14 = _0xbf73f(_0x680f01(134), 2 * (_0x92af64[2] | 9514) - (_0x92af64[2] ^ 9514) - 19894);
            _$stb853fe ^= 29557;
            break;
        case 30194:
            _0xf0e49c = 0;
            _$stb853fe ^= 48908;
            break;
        case 35471:
            _0xf79def = new PerspectiveCamera((_0x92af64[2] ^ 2191) + 2 * (_0x92af64[2] & 2191) - 13106, window.innerWidth / window.innerHeight, _0xd85031(626), (_0x92af64[0] ^ 12833) + 2 * (_0x92af64[0] & 12833) - 16422);
            _$stb853fe ^= 51308;
            break;
        case 16342:
            _0x61e15d.add(_0x645c6f);
            _$stb853fe ^= 393;
            break;
        case 41598:
            _0x391c0a = 0;
            _$stb853fe ^= 26834;
            break;
        case 31123:
            _0x61e15d.add(_0xde3cf7.mesh);
            _$stb853fe ^= 49312;
            break;
        case 13212:
            _0x61e15d.add(_0xeb8018);
            _$stb853fe ^= 13877;
            break;
        case 7417:
            _0xe972d1 = [];
            _$stb853fe ^= 51248;
            break;
        case 59929:
            document.body.appendChild(_0xd683cb.domElement);
            _$stb853fe ^= 13075;
            break;
        case 58510:
            _0x61e15d.background = new Color((_0x92af64[1] ^ 6152) - 2 * (~_0x92af64[1] & 6152) + 332667);
            _$stb853fe ^= 28161;
            break;
        case 17123:
            _0xf79def.position.set(0, _0xd85031(625), 2 * (_0x92af64[0] | 13188) - (_0x92af64[0] ^ 13188) - 16968);
            _$stb853fe ^= 62537;
            break;
        case 2745:
            _0xeb8018.position.set((_0x92af64[1] | 2842) + (_0x92af64[1] & 2842) - 6071, 2 * (_0x92af64[1] | 4663) - (_0x92af64[1] ^ 4663) - 7888, (_0x92af64[1] ^ 15344) + 2 * (_0x92af64[1] & 15344) - 18571);
            _$stb853fe ^= 14629;
            break;
        case 48716:
            _0xf0e49c = requestAnimationFrame(_0x9336b8);
            _$stb853fe ^= 62159;
            break;
        case 15967:
            _0xde3cf7 = _0x3358a8(_0xd98c14._0x2401d3.length);
            _$stb853fe ^= 18380;
            break;
        case 42785:
            _0xd683cb.setSize(window.innerWidth, window.innerHeight);
            _$stb853fe ^= 19768;
            break;
        case 51884:
            window.addEventListener(_0x680f01(135), _0xbd4721 => {
                let _$st51b1db = 30084;
                while (_$st51b1db !== 39793) {
                    switch (_$st51b1db) {
                    case 56081:
                        if (_0x77027f * (_0x77027f + 1) * (_0x77027f + 2) % 6 === 0 && (_0xbd4721.key === _0x680f01(140) || _0xbd4721.key === _0x680f01(137))) {
                            _0x391c0a = -1;
                        }
                        _$st51b1db ^= 16480;
                        break;
                    case 36826:
                        if ((_0x77027f * (_0x77027f + 1) & 1) === 0 && (_0xbd4721.key === _0x680f01(132) || _0xbd4721.key === _0x680f01(133))) {
                            _0x391c0a = 1;
                        }
                        _$st51b1db ^= 21707;
                        break;
                    case 13390:
                        if (_0x77027f * (_0x77027f + 1) * (_0x77027f + 2) % 6 === 0 && (_0xbd4721.key === _0x680f01(136) || _0xbd4721.key === _0x680f01(143))) {
                            _0xbf9a44 = 1;
                        }
                        _$st51b1db ^= 48020;
                        break;
                    case 30084:
                        if ((7 * (_0x77027f * _0x77027f) - 1) % 7 !== 0 && (_0xbd4721.key === _0x680f01(138) || _0xbd4721.key === _0x680f01(142))) {
                            _0xbf9a44 = -1;
                        }
                        _$st51b1db ^= 16842;
                        break;
                    case 42324:
                        _$st51b1db ^= 32325;
                        break;
                    }
                }
            });
            _$stb853fe ^= 40531;
            break;
        case 55849:
            _0x645c6f = new Mesh(new OctahedronGeometry(_0xd85031(628), 1), _0xd4ce0b);
            _$stb853fe ^= 58879;
            break;
        case 55562:
            _0xeb8018 = new DirectionalLight((_0x92af64[3] ^ 2036759795) >>> 0, _0xd85031(624));
            _$stb853fe ^= 54195;
            break;
        case 1449:
            _0x61e15d.add(new AmbientLight((_0x92af64[4] ^ 486289517) >>> 0, _0xd85031(627)));
            _$stb853fe ^= 19897;
            break;
        case 18448:
            _0xd4ce0b = _0xb27f33();
            _$stb853fe ^= 37433;
            break;
        case 46987:
            _0x61e15d = new Scene();
            _$stb853fe ^= 21253;
            break;
        case 46762:
            _0xf79def.lookAt(0, 0, -((_0x92af64[1] | 5218) + (_0x92af64[1] & 5218) - 8443));
            _$stb853fe ^= 48134;
            break;
        case 54473:
            _0x62170 = performance.now();
            _$stb853fe ^= 41275;
            break;
        case 21759:
            window.addEventListener(_0x680f01(139), () => {
                let _$sta63653 = 7948;
                while (_$sta63653 !== 24544) {
                    switch (_$sta63653) {
                    case 8335:
                        _0x391c0a = 0;
                        _$sta63653 ^= 32623;
                        break;
                    case 7948:
                        _0xbf9a44 = 0;
                        _$sta63653 ^= 16259;
                        break;
                    case 9300:
                        _$sta63653 ^= 1243;
                        break;
                    }
                }
            });
            _$stb853fe ^= 59749;
            break;
        case 27978:
            _0xe7cdf7 = document.getElementById(_0x680f01(141));
            _$stb853fe ^= 43444;
            break;
        case 51966:
            _0x72ffc6 = {
                ready: true,
                webglError: null,
                frameTimesMs: _0xe972d1,
                runFrames(_0x394dd) {
                    let _0x679e24;
                    let _0xdc6b3d;
                    let _$st9a7a8b = 13666;
                    while (_$st9a7a8b !== 11719) {
                        switch (_$st9a7a8b) {
                        case 13666:
                            cancelAnimationFrame(_0xf0e49c);
                            _$st9a7a8b ^= 54527;
                            break;
                        case 58902:
                            _0x391c0a = 0;
                            _$st9a7a8b ^= 35733;
                            break;
                        case 17345:
                            _0xbf9a44 = 0;
                            _$st9a7a8b ^= 42455;
                            break;
                        case 28035:
                            _0x679e24 = [];
                            _$st9a7a8b ^= 35926;
                            break;
                        case 57813:
                            for (let _0x50c907 = 0; _0x50c907 < _0x394dd; _0x50c907++) {
                                const _0xcd2adb = performance.now();
                                _0x3fbd78(1 / ((_0x92af64[0] ^ 13008) + 2 * (_0x92af64[0] & 13008) - 16737));
                                _0x679e24.push(performance.now() - _0xcd2adb);
                            }
                            _$st9a7a8b ^= 32753;
                            break;
                        case 40484:
                            _0xdc6b3d = _0x679e24.reduce((_0xa64360, _0x4a6664) => _0xa64360 + _0x4a6664, 0) / Math.max(1, _0x679e24.length);
                            _$st9a7a8b ^= 60452;
                            break;
                        case 56132:
                            _$st9a7a8b ^= 63107;
                            break;
                        case 32346:
                            _0x160b08 = 0;
                            _$st9a7a8b ^= 15771;
                            break;
                        case 57757:
                            _0xd98c14 = _0xbf73f(_0x680f01(134), (_0x92af64[0] ^ 16019) + 2 * (_0x92af64[0] & 16019) - 19208);
                            _$st9a7a8b ^= 40903;
                            break;
                        case 29184:
                            return {
                                avgFrameMs: _0xdc6b3d,
                                score: _0xd98c14.score,
                                signature: _0xd98c14._0x793c03,
                                token: _0xd98c14._0xdb8fa4
                            };
                        }
                    }
                }
            };
            _$stb853fe ^= 52442;
            break;
        case 1572:
            window.__ORBITAL_BENCH__ = _0x72ffc6;
            _$stb853fe ^= 47208;
            break;
        case 48538:
            _0x160b08 = 0;
            _$stb853fe ^= 41315;
            break;
        }
    }
}
_0x36f6ee();