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
const _0x8b4f89 = function (_0xb0b8c3) {
    return (_0xb0b8c3 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(801);
const _0x2c21f5 = function (_0x979488, _0x4a3828) {
    const _0x9f5fd9 = [];
    for (let _0x2969a5 = 0; _0x2969a5 < _0x979488.length; _0x2969a5++) {
        _0x9f5fd9.push((_0x979488[_0x2969a5] ^ _0x4a3828) >>> 0);
    }
    return _0x9f5fd9;
}([
    1023722904,
    1023725123,
    1023728646,
    16955010,
    60192740
], 1023715191);
function _0x69eacd(_0x1f2a39, _0x21f67d, _0x3f29d9) {
    let _0xee75a5;
    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && typeof Buffer !== 'undefined') {
        _0xee75a5 = Buffer.from(_0x1f2a39, String.fromCharCode(((_0x2c21f5[0] ^ 7627) + 2 * (_0x2c21f5[0] & 7627) - 32920 | (_0x2c21f5[1] | 1233) + (_0x2c21f5[1] & 1233) - 28101) & ~((_0x2c21f5[2] | 15335) + (_0x2c21f5[2] & 15335) - 46902 & (_0x2c21f5[2] ^ 5231) + 2 * (_0x2c21f5[2] & 5231) - 36768), ((_0x2c21f5[2] | 4011) + (_0x2c21f5[2] & 4011) - 35579 | (_0x2c21f5[0] ^ 6699) + 2 * (_0x2c21f5[0] & 6699) - 31962) & ~((_0x2c21f5[0] ^ 3540) - 2 * (~_0x2c21f5[0] & 3540) - 21754 & (_0x2c21f5[2] ^ 11952) + 2 * (_0x2c21f5[2] & 11952) - 43489), ((_0x2c21f5[0] | 793) + (_0x2c21f5[0] & 793) - 26069 | (_0x2c21f5[2] ^ 1398) - 2 * (~_0x2c21f5[2] & 1398) - 30139) & ~(2 * (_0x2c21f5[2] | 3317) - (_0x2c21f5[2] ^ 3317) - 34867 & 2 * (_0x2c21f5[0] | 11425) - (_0x2c21f5[0] ^ 11425) - 36688), (2 * (_0x2c21f5[0] | 15943) - (_0x2c21f5[0] ^ 15943) - 41233 | 2 * (_0x2c21f5[2] | 4660) - (_0x2c21f5[2] ^ 4660) - 36197) & ~((_0x2c21f5[2] | 1249) + (_0x2c21f5[2] & 1249) - 32813 & (_0x2c21f5[0] ^ 3432) + 2 * (_0x2c21f5[0] & 3432) - 28695), (2 * (_0x2c21f5[1] | 14854) - (_0x2c21f5[1] ^ 14854) - 41668 | (_0x2c21f5[0] | 12736) + (_0x2c21f5[0] & 12736) - 37999) & ~((_0x2c21f5[0] | 12821) + (_0x2c21f5[0] & 12821) - 38030 & (_0x2c21f5[0] ^ 15430) - 2 * (~_0x2c21f5[0] & 15430) - 9833), ((_0x2c21f5[1] | 3679) + (_0x2c21f5[1] & 3679) - 30495 | (_0x2c21f5[2] | 5007) + (_0x2c21f5[2] & 5007) - 36544) & ~((_0x2c21f5[2] | 6173) + (_0x2c21f5[2] & 6173) - 37658 & (_0x2c21f5[0] ^ 15825) - 2 * (~_0x2c21f5[0] & 15825) - 9438)));
    } else {
        const _0x3f02f8 = atob(_0x1f2a39);
        _0xee75a5 = new Uint8Array(_0x3f02f8.length);
        for (let _0x9f6f85 = 0; _0x9f6f85 < _0x3f02f8.length; _0x9f6f85++) {
            _0xee75a5[_0x9f6f85] = _0x3f02f8.charCodeAt(_0x9f6f85);
        }
    }
    const _0x2ff700 = (_0xee75a5[0] ^ (_0x2c21f5[0] ^ 14510) - 2 * (~_0x2c21f5[0] & 14510) - 10698) & (_0x2c21f5[0] | 12050) + (_0x2c21f5[0] & 12050) - 37122;
    const _0x5e96fd = (_0xee75a5[1] ^ 2 * (_0x2c21f5[2] | 14389) - (_0x2c21f5[2] ^ 14389) - 45818) & (_0x2c21f5[2] ^ 4075) - 2 * (~_0x2c21f5[2] & 4075) - 27271;
    const _0x972c5c = new Uint8Array(_0xee75a5.length - ((_0x2c21f5[2] ^ 3498) - 2 * (~_0x2c21f5[2] & 3498) - 28101));
    let _0x262286 = _0x2ff700 & (_0x2c21f5[1] ^ 1965) - 2 * (~_0x2c21f5[1] & 1965) - 24712;
    for (let _0x9f6f85 = 0; _0x9f6f85 < _0x972c5c.length; _0x9f6f85++) {
        const _0xd5ac92 = _0xee75a5[_0x9f6f85 + ((_0x2c21f5[1] ^ 12324) + 2 * (_0x2c21f5[1] & 12324) - 39254)] ^ _0x262286;
        _0x972c5c[_0x9f6f85] = _0xd5ac92;
        _0x262286 = Math.imul((_0x262286 | _0xd5ac92) & ~(_0x262286 & _0xd5ac92), _0x5e96fd) + (_0x9f6f85 & (_0x2c21f5[2] ^ 8531) + 2 * (_0x2c21f5[2] & 8531) - 40101) + 1 & 2 * (_0x2c21f5[0] | 4074) - (_0x2c21f5[0] ^ 4074) - 29146;
    }
    const _0xa86590 = (_0x972c5c[0] << (_0x2c21f5[0] | 3845) + (_0x2c21f5[0] & 3845) - 29148 | _0x972c5c[1] << (_0x2c21f5[0] | 12195) + (_0x2c21f5[0] & 12195) - 37506 | _0x972c5c[(_0x2c21f5[0] | 806) + (_0x2c21f5[0] & 806) - 26131] << 2 * (_0x2c21f5[0] | 5357) - (_0x2c21f5[0] ^ 5357) - 30676 | _0x972c5c[(_0x2c21f5[1] ^ 9047) - 2 * (~_0x2c21f5[1] & 9047) - 17882]) >>> 0;
    let _0xc63a81 = (((_0x2c21f5[4] ^ 2314308701) >>> 0 | (_0x2c21f5[3] ^ 3658246824) >>> 0) & ~((_0x2c21f5[4] ^ 2314308701) >>> 0 & (_0x2c21f5[3] ^ 3658246824) >>> 0)) >>> 0;
    const _0x854e07 = (((_0x2c21f5[3] ^ 3172555719) >>> 0 | (_0x2c21f5[4] ^ 3633884110) >>> 0) & ~((_0x2c21f5[3] ^ 3172555719) >>> 0 & (_0x2c21f5[3] ^ 3658246824) >>> 0)) >>> 0;
    for (let _0x9f6f85 = (_0x2c21f5[0] ^ 10754) - 2 * (~_0x2c21f5[0] & 10754) - 14569; _0x9f6f85 < _0x972c5c.length; _0x9f6f85++) {
        _0xc63a81 ^= _0x972c5c[_0x9f6f85];
        _0xc63a81 = Math.imul(_0xc63a81, _0x854e07);
    }
    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0xc63a81 >>> 0 !== _0xa86590) {
        throw new Error(String.fromCharCode(((_0x2c21f5[0] | 3219) + (_0x2c21f5[0] & 3219) - 28422 | 2 * (_0x2c21f5[2] | 16015) - (_0x2c21f5[2] ^ 16015) - 47559) & ~((_0x2c21f5[2] | 5343) + (_0x2c21f5[2] & 5343) - 36820 & (_0x2c21f5[2] ^ 12497) - 2 * (~_0x2c21f5[2] & 12497) - 19047), ((_0x2c21f5[0] | 6338) + (_0x2c21f5[0] & 6338) - 31563 | (_0x2c21f5[0] | 15223) + (_0x2c21f5[0] & 15223) - 40493) & ~((_0x2c21f5[0] | 10238) + (_0x2c21f5[0] & 10238) - 35463 & (_0x2c21f5[0] ^ 3088) + 2 * (_0x2c21f5[0] & 3088) - 28358), (2 * (_0x2c21f5[1] | 5349) - (_0x2c21f5[1] ^ 5349) - 32159 | (_0x2c21f5[2] | 7367) + (_0x2c21f5[2] & 7367) - 38911) & ~((_0x2c21f5[1] ^ 4473) + 2 * (_0x2c21f5[1] & 4473) - 31283 & 2 * (_0x2c21f5[1] | 8134) - (_0x2c21f5[1] ^ 8134) - 35009), ((_0x2c21f5[1] ^ 13414) + 2 * (_0x2c21f5[1] & 13414) - 40233 | (_0x2c21f5[0] | 12141) + (_0x2c21f5[0] & 12141) - 37411) & ~((_0x2c21f5[2] ^ 16321) - 2 * (~_0x2c21f5[2] & 16321) - 15167 & 2 * (_0x2c21f5[2] | 993) - (_0x2c21f5[2] ^ 993) - 32537), ((_0x2c21f5[1] | 12824) + (_0x2c21f5[1] & 12824) - 39642 | (_0x2c21f5[0] ^ 14629) - 2 * (~_0x2c21f5[0] & 14629) - 10641) & ~((_0x2c21f5[0] ^ 10288) - 2 * (~_0x2c21f5[0] & 10288) - 14925 & (_0x2c21f5[2] | 8965) + (_0x2c21f5[2] & 8965) - 40509)));
    }
    let _0x5ad1c4 = (_0x2c21f5[1] | 15660) + (_0x2c21f5[1] & 15660) - 42588;
    const _0x864d01 = () => {
        const _0x1108cc = _0x972c5c[_0x5ad1c4] << 2 * (_0x2c21f5[2] | 5096) - (_0x2c21f5[2] ^ 5096) - 36689 | _0x972c5c[_0x5ad1c4 + 1];
        _0x5ad1c4 += (_0x2c21f5[2] ^ 14718) + 2 * (_0x2c21f5[2] & 14718) - 46317;
        return _0x1108cc;
    };
    const _0x4992b8 = _0x864d01();
    const _0x4509a8 = _0x864d01();
    const _0x74c5f8 = new Array(_0x4509a8);
    const _0x4c07a1 = new DataView(_0x972c5c.buffer, _0x972c5c.byteOffset, _0x972c5c.byteLength);
    const _0x8263f7 = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
    for (let _0x9f6f85 = 0; _0x9f6f85 < _0x4509a8; _0x9f6f85++) {
        const _0x7a1194 = _0x972c5c[_0x5ad1c4++];
        if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && _0x7a1194 === 0) {
            _0x74c5f8[_0x9f6f85] = void 0;
        } else {
            if (((_0x8b4f89 | 1) & 1) === 1 && _0x7a1194 === 1) {
                _0x74c5f8[_0x9f6f85] = null;
            } else {
                if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x7a1194 === (_0x2c21f5[2] ^ 6352) + 2 * (_0x2c21f5[2] & 6352) - 37951) {
                    _0x74c5f8[_0x9f6f85] = false;
                } else {
                    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && _0x7a1194 === (_0x2c21f5[0] ^ 1386) + 2 * (_0x2c21f5[0] & 1386) - 26710) {
                        _0x74c5f8[_0x9f6f85] = true;
                    } else {
                        if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && _0x7a1194 === 2 * (_0x2c21f5[0] | 918) - (_0x2c21f5[0] ^ 918) - 26241) {
                            _0x74c5f8[_0x9f6f85] = _0x4c07a1.getFloat64(_0x5ad1c4, false);
                            _0x5ad1c4 += (_0x2c21f5[1] ^ 10560) + 2 * (_0x2c21f5[1] & 10560) - 37484;
                        } else {
                            if (((_0x8b4f89 | 1) & 1) === 1 && _0x7a1194 === (_0x2c21f5[2] ^ 8624) + 2 * (_0x2c21f5[2] & 8624) - 40220) {
                                const _0xa3c8c9 = _0x864d01();
                                const _0x9aa1e3 = _0x972c5c.subarray(_0x5ad1c4, _0x5ad1c4 + _0xa3c8c9);
                                _0x5ad1c4 += _0xa3c8c9;
                                _0x74c5f8[_0x9f6f85] = _0x8263f7 ? _0x8263f7.decode(_0x9aa1e3) : Buffer.from(_0x9aa1e3).toString(String.fromCharCode((2 * (_0x2c21f5[0] | 7437) - (_0x2c21f5[0] ^ 7437) - 32694 | 2 * (_0x2c21f5[2] | 1753) - (_0x2c21f5[2] ^ 1753) - 33303) & ~((_0x2c21f5[2] ^ 14563) + 2 * (_0x2c21f5[2] & 14563) - 46094 & (_0x2c21f5[0] ^ 2195) - 2 * (~_0x2c21f5[0] & 2195) - 23081), ((_0x2c21f5[0] ^ 12385) + 2 * (_0x2c21f5[0] & 12385) - 37641 | (_0x2c21f5[1] | 11905) + (_0x2c21f5[1] & 11905) - 38786) & ~(2 * (_0x2c21f5[2] | 10615) - (_0x2c21f5[2] ^ 10615) - 42145 & (_0x2c21f5[2] | 5841) + (_0x2c21f5[2] & 5841) - 37391), ((_0x2c21f5[0] ^ 10605) + 2 * (_0x2c21f5[0] & 10605) - 35847 | (_0x2c21f5[2] ^ 3327) - 2 * (~_0x2c21f5[2] & 3327) - 28223) & ~((_0x2c21f5[2] ^ 12025) - 2 * (~_0x2c21f5[2] & 12025) - 19491 & (_0x2c21f5[2] ^ 735) + 2 * (_0x2c21f5[2] & 735) - 32285), (2 * (_0x2c21f5[2] | 4007) - (_0x2c21f5[2] ^ 4007) - 35597 | (_0x2c21f5[1] | 11862) + (_0x2c21f5[1] & 11862) - 38743) & ~(2 * (_0x2c21f5[0] | 899) - (_0x2c21f5[0] ^ 899) - 26215 & (_0x2c21f5[1] ^ 5714) + 2 * (_0x2c21f5[1] & 5714) - 32595)));
                            }
                        }
                    }
                }
            }
        }
    }
    const _0x8e6047 = _0x864d01();
    const _0x4e7eb6 = _0x972c5c.subarray(_0x5ad1c4, _0x5ad1c4 + _0x8e6047);
    const _0xd4cc10 = new Array(_0x4992b8);
    for (let _0x9f6f85 = 0; _0x9f6f85 < _0x3f29d9.length && _0x9f6f85 < _0x4992b8; _0x9f6f85++) {
        _0xd4cc10[_0x9f6f85] = _0x3f29d9[_0x9f6f85];
    }
    const _0x2983eb = [];
    const _0x3c8162 = [];
    let _0xc2c8a8 = 0;
    const _0x6b1cc8 = () => {
        const _0x1108cc = _0x4e7eb6[_0xc2c8a8] << (_0x2c21f5[0] ^ 6229) + 2 * (_0x2c21f5[0] & 6229) - 31548 | _0x4e7eb6[_0xc2c8a8 + 1];
        _0xc2c8a8 += (_0x2c21f5[0] ^ 12606) - 2 * (~_0x2c21f5[0] & 12606) - 12719;
        return _0x1108cc;
    };
    while (_0xc2c8a8 < _0x4e7eb6.length) {
        try {
            const _0x7d2474 = (_0x4e7eb6[_0xc2c8a8] ^ 2 * (_0x2c21f5[1] | 4845) - (_0x2c21f5[1] ^ 4845) - 31543 + Math.imul(_0xc2c8a8, (_0x2c21f5[2] ^ 6596) + 2 * (_0x2c21f5[2] & 6596) - 38190) & (_0x2c21f5[1] ^ 1223) - 2 * (~_0x2c21f5[1] & 1223) - 25454) & (_0x2c21f5[1] ^ 1719) - 2 * (~_0x2c21f5[1] & 1719) - 24958;
            _0xc2c8a8++;
            switch (_0x7d2474) {
            case 15: {
                    const _0x387c51 = _0x4e7eb6[_0xc2c8a8++];
                    const _0xeeb58e = _0x2983eb.pop();
                    let _0x51e749;
                    switch (_0x387c51) {
                    case 8:
                        _0x51e749 = typeof _0xeeb58e;
                        break;
                    case 10:
                        _0x51e749 = void _0xeeb58e;
                        break;
                    case 7:
                        _0x51e749 = -_0xeeb58e;
                        break;
                    case 9:
                        _0x51e749 = +_0xeeb58e;
                        break;
                    case 6:
                        _0x51e749 = ~_0xeeb58e;
                        break;
                    case 5:
                        _0x51e749 = !_0xeeb58e;
                        break;
                    }
                    _0x2983eb.push(_0x51e749);
                    break;
                }
            case 19: {
                    _0x2983eb.push(void 0);
                    break;
                }
            case 4: {
                    _0x2983eb.push(true);
                    break;
                }
            case 12: {
                    _0x3c8162.pop();
                    break;
                }
            case 1: {
                    _0x3c8162.push([
                        _0x6b1cc8(),
                        _0x2983eb.length
                    ]);
                    break;
                }
            case 23: {
                    _0x2983eb.push(_0xd4cc10[_0x6b1cc8()]);
                    break;
                }
            case 9: {
                    const _0xdb8c8e = _0x6b1cc8();
                    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x2983eb.pop()) {
                        _0xc2c8a8 = _0xdb8c8e;
                    }
                    break;
                }
            case 3: {
                    _0xc2c8a8 = _0x6b1cc8();
                    break;
                }
            case 17: {
                    throw _0x2983eb.pop();
                }
            case 6: {
                    _0x2983eb.push(_0x21f67d[_0x6b1cc8()][0]());
                    break;
                }
            case 25: {
                    const _0x854e072 = _0x6b1cc8();
                    const _0xc52a47 = new Array(_0x854e072);
                    for (let _0x9f6f85 = _0x854e072 - 1; _0x9f6f85 >= 0; _0x9f6f85--) {
                        _0xc52a47[_0x9f6f85] = _0x2983eb.pop();
                    }
                    _0x2983eb.push(_0xc52a47);
                    break;
                }
            case 5: {
                    const _0x854e072 = _0x6b1cc8();
                    const _0xc52a47 = new Array(_0x854e072);
                    for (let _0x9f6f85 = _0x854e072 - 1; _0x9f6f85 >= 0; _0x9f6f85--) {
                        _0xc52a47[_0x9f6f85] = _0x2983eb.pop();
                    }
                    const _0x641450 = _0x2983eb.pop();
                    _0x2983eb.push(_0x641450.apply(void 0, _0xc52a47));
                    break;
                }
            case 21: {
                    _0x2983eb.pop();
                    break;
                }
            case 24: {
                    _0x2983eb.push(null);
                    break;
                }
            case 22: {
                    _0x2983eb.push(false);
                    break;
                }
            case 16: {
                    const _0xe3d134 = _0x2983eb.pop();
                    const _0x4cfda8 = _0x2983eb.pop();
                    _0x2983eb.push(_0x4cfda8[_0xe3d134]);
                    break;
                }
            case 28: {
                    const _0xdb8c8e = _0x6b1cc8();
                    const _0x1108cc = _0x2983eb.pop();
                    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && _0x1108cc !== null && _0x1108cc !== void 0) {
                        _0xc2c8a8 = _0xdb8c8e;
                    }
                    break;
                }
            case 8: {
                    const _0xdb8c8e = _0x6b1cc8();
                    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && !_0x2983eb.pop()) {
                        _0xc2c8a8 = _0xdb8c8e;
                    }
                    break;
                }
            case 14: {
                    _0x2983eb.push(_0x74c5f8[_0x6b1cc8()]);
                    break;
                }
            case 10: {
                    const _0x854e072 = _0x6b1cc8();
                    const _0x4cfda8 = { _0xe3d134: _0x1108cc };
                    const _0xc52a47 = new Array(_0x854e072);
                    for (let _0x9f6f85 = _0x854e072 - 1; _0x9f6f85 >= 0; _0x9f6f85--) {
                        const _0x1108cc = _0x2983eb.pop();
                        const _0xe3d134 = _0x2983eb.pop();
                        _0xc52a47[_0x9f6f85] = [
                            _0xe3d134,
                            _0x1108cc
                        ];
                    }
                    for (let _0x9f6f85 = 0; _0x9f6f85 < _0x854e072; _0x9f6f85++) {
                        _0x4cfda8[_0xc52a47[_0x9f6f85][0]] = _0xc52a47[_0x9f6f85][1];
                    }
                    _0x2983eb.push(_0x4cfda8);
                    break;
                }
            case 20: {
                    const _0x854e072 = _0x6b1cc8();
                    const _0xc52a47 = new Array(_0x854e072);
                    for (let _0x9f6f85 = _0x854e072 - 1; _0x9f6f85 >= 0; _0x9f6f85--) {
                        _0xc52a47[_0x9f6f85] = _0x2983eb.pop();
                    }
                    const _0xe3d134 = _0x2983eb.pop();
                    const _0x4cfda8 = _0x2983eb.pop();
                    _0x2983eb.push(_0x4cfda8[_0xe3d134].apply(_0x4cfda8, _0xc52a47));
                    break;
                }
            case 18: {
                    return _0x2983eb.pop();
                }
            case 11: {
                    _0x21f67d[_0x6b1cc8()][1](_0x2983eb[_0x2983eb.length - 1]);
                    break;
                }
            case 7: {
                    const _0x387c51 = _0x4e7eb6[_0xc2c8a8++];
                    const _0x958602 = _0x2983eb.pop();
                    const _0xeeb58e = _0x2983eb.pop();
                    let _0x51e749;
                    switch (_0x387c51) {
                    case 14:
                        _0x51e749 = (_0xeeb58e | _0x958602) & ~(_0xeeb58e & _0x958602);
                        break;
                    case 13:
                        _0x51e749 = _0xeeb58e <= _0x958602;
                        break;
                    case 19:
                        _0x51e749 = _0xeeb58e | _0x958602;
                        break;
                    case 21:
                        _0x51e749 = _0xeeb58e === _0x958602;
                        break;
                    case 24:
                        _0x51e749 = _0xeeb58e >> _0x958602;
                        break;
                    case 27:
                        _0x51e749 = _0xeeb58e - _0x958602;
                        break;
                    case 20:
                        _0x51e749 = _0xeeb58e < _0x958602;
                        break;
                    case 15:
                        _0x51e749 = _0xeeb58e ** _0x958602;
                        break;
                    case 11:
                        _0x51e749 = _0xeeb58e & _0x958602;
                        break;
                    case 31:
                        _0x51e749 = _0xeeb58e >>> _0x958602;
                        break;
                    case 17:
                        _0x51e749 = _0xeeb58e << _0x958602;
                        break;
                    case 16:
                        _0x51e749 = _0xeeb58e + _0x958602;
                        break;
                    case 25:
                        _0x51e749 = _0xeeb58e > _0x958602;
                        break;
                    case 18:
                        _0x51e749 = _0xeeb58e % _0x958602;
                        break;
                    case 12:
                        _0x51e749 = _0xeeb58e != _0x958602;
                        break;
                    case 26:
                        _0x51e749 = _0xeeb58e >= _0x958602;
                        break;
                    case 23:
                        _0x51e749 = _0xeeb58e == _0x958602;
                        break;
                    case 30:
                        _0x51e749 = _0xeeb58e !== _0x958602;
                        break;
                    case 28:
                        _0x51e749 = _0xeeb58e instanceof _0x958602;
                        break;
                    case 32:
                        _0x51e749 = _0xeeb58e in _0x958602;
                        break;
                    case 22:
                        _0x51e749 = _0xeeb58e / _0x958602;
                        break;
                    case 29:
                        _0x51e749 = _0xeeb58e * _0x958602;
                        break;
                    }
                    _0x2983eb.push(_0x51e749);
                    break;
                }
            case 26: {
                    _0xd4cc10[_0x6b1cc8()] = _0x2983eb[_0x2983eb.length - 1];
                    break;
                }
            case 13: {
                    const _0x854e072 = _0x6b1cc8();
                    const _0xc52a47 = new Array(_0x854e072);
                    for (let _0x9f6f85 = _0x854e072 - 1; _0x9f6f85 >= 0; _0x9f6f85--) {
                        _0xc52a47[_0x9f6f85] = _0x2983eb.pop();
                    }
                    const _0x641450 = _0x2983eb.pop();
                    _0x2983eb.push(new _0x641450(..._0xc52a47));
                    break;
                }
            case 27: {
                    _0x2983eb.push(_0x2983eb[_0x2983eb.length - 1]);
                    break;
                }
            case 2: {
                    const _0x1108cc = _0x2983eb.pop();
                    const _0xe3d134 = _0x2983eb.pop();
                    const _0x4cfda8 = _0x2983eb.pop();
                    ;
                    _0x2983eb.push(_0x1108cc);
                    break;
                }
            default:
                throw new Error(String.fromCharCode(((_0x2c21f5[2] ^ 4514) - 2 * (~_0x2c21f5[2] & 4514) - 27077 | 2 * (_0x2c21f5[0] | 3983) - (_0x2c21f5[0] ^ 3983) - 29231) & ~((_0x2c21f5[0] | 11804) + (_0x2c21f5[0] & 11804) - 37121 & 2 * (_0x2c21f5[2] | 650) - (_0x2c21f5[2] ^ 650) - 32172), ((_0x2c21f5[2] ^ 8645) + 2 * (_0x2c21f5[2] & 8645) - 40230 | 2 * (_0x2c21f5[0] | 12009) - (_0x2c21f5[0] ^ 12009) - 37257) & ~((_0x2c21f5[1] | 13455) + (_0x2c21f5[1] & 13455) - 40371 & (_0x2c21f5[1] ^ 15608) - 2 * (~_0x2c21f5[1] & 15608) - 11245), (0 | (_0x2c21f5[0] ^ 1831) + 2 * (_0x2c21f5[0] & 1831) - 27079) & ~(0 & 2 * (_0x2c21f5[1] | 14755) - (_0x2c21f5[1] ^ 14755) - 41608), (2 * (_0x2c21f5[0] | 10046) - (_0x2c21f5[0] ^ 10046) - 35342 | 2 * (_0x2c21f5[2] | 512) - (_0x2c21f5[2] ^ 512) - 32034) & ~((_0x2c21f5[1] ^ 2657) - 2 * (~_0x2c21f5[1] & 2657) - 24244 & 2 * (_0x2c21f5[2] | 16120) - (_0x2c21f5[2] ^ 16120) - 47642)));
            }
        } catch (_0x2c81ef) {
            if (((_0x8b4f89 | 1) & 1) === 1 && _0x3c8162.length > 0) {
                const _0xf1598e = _0x3c8162.pop();
                _0x2983eb.length = _0xf1598e[1];
                _0x2983eb.push(_0x2c81ef);
                _0xc2c8a8 = _0xf1598e[0];
            } else {
                throw _0x2c81ef;
            }
        }
    }
    return void 0;
}
function _0xe999cf(_0xfc4a1d, _0x6bdd0d, _0xdadaf0) {
    return _0x69eacd('V69CQdLhp/39680w2BNF3KL179rgmd+yLJvp1JKRHavfvFT9+erCS+e8PL1BznIjRNuh9O7dqxIMfhJPBzCsIYXuu/LYi6X04qlDiGIxn+rMc2xVFzTV+mM03KkqaVcihKshZCrBT/Lcm9mUxllXNKoNN7Y0ryXEdnmDogAbbWB+pAwlcVYGF07x0/aDxxU+oZyDnqwnibAmibMytTrCEzalXGFEvU/2qN+l+PLhrxpZGl8eaU71uxUUC2xvN5KWoU4PLo2HmS1wVw3BTfLx/TCf7OzWlJv7Wiv/Fl5PB7dD60bA9uWww4uoA9ePvKEcYjG9SO729vLYn/OzM7NI9fl9l87yS/FzX+h2a087vUE9xmTEXiqHqhBxa14Sdn6Sk5bio4uk+XRp3Z/lGEZiMzF8hJ4lgp8WWB1pVBx1a3JpZFxF0XYtjK5nLeGtGcREf4Ioia7fojKsGJ0cbt6lDEHs5KjakbtyQZzHFkzutSyQMbOzK5l0bOfCmOG+j9paLKAVUPLdnPTipMt6JHd1IgNyZmRXGF+vI4MOXJbdvZHRnQMKIZ3bhpzbiLAaS810aBRM86CY3Lowpxnszg9J/q02EOVt', [], [
        _0xfc4a1d,
        _0x6bdd0d,
        _0xdadaf0
    ]);
}
function _0xf58eb0(_0x51b618, _0x1df05d, _0x2ec43b) {
    return _0x69eacd('EId0KgGAhDmZsJwCmo93bFRNmcBS2YfCrPtBBMPcFcLYCBes4rklPBpl/95UI60kGm1fBhRvvetVv2pJSSTJ5CoF934sZ1Gg4r3z2qhDTfxigfsL64yYnXW+BiTWDUu2sK+FWGifuRjrgItjpxgUTijEvuGGlQ0izFpZn8/jsy7YzqGnD4uLSNvQ/LxjrPBDT1awoRlrDUXsu4KMg2A8NYVm0OwR3k/o/rSc7y/wu3bi7LRPSoG6fPe2qqatKiz0au3qJA5b29VIHzpmgItkBzv+WMC6o3XATNq2qVjjOpxGpy0b/9hL6P65kXQHOHP7l2wzYDJ42qpDWHz+xAAGH8xDYUXIwtk=', [[() => Math]], [
        _0x51b618,
        _0x1df05d,
        _0x2ec43b
    ]);
}
function _0xfc82ea(_0x9c8ab7, _0xec2e5) {
    return _0x69eacd('yrV6/Dv+0o/9remKZ9xoNTvSklfRDFDlc1IaowE0MM0jipoLFRURqAJcagQa/cQx3ccXManXfFUG7FDtf8KO+6HYOHnXQmpfTYy0nV9WMsVLYqLjPQjYEij//wAapTmr0Yv82R71sW7EKzvM9hGxFiAvp2ByNUFqMPhQ6dt+ane4F38pQR9P+RH3b6rvLscyoP6M7gQiMJIATuwXakFAa6Zt/JjaSzRxbremS1n8oK3zysrL5XQoIwm4EKmbPitT3bS0fTdjtbJpZuMEYCAsW6zI6usHqiSZBRdXm4aTd78Yd7950529hgjOJsibLoq6OIOE9fzmio6cUzfqbcDeZhQW+U9oKzPM8qiO55+QATLg2UFpa4YtNkEuhk/fmQ1g88lDjKx3AAWAVYucTktPLXNJLEcUB97mjMqIYZaB/usThR3UN3235EzPgaLeZgI8JVraWFIVK0SuBHzImz4sPRP5J9BZ3q9w9gyj5NcE0o8JNl3zzR/qE/GlO9ybJbkgA2p9HdcDHNEXRtsOASSWLoy0Czt0ZyV3tc+okMMo9iOZBrjoqp+44kBH8dAT5oHOWKdXGHp6/uBRrCfoU/TwiJ5vHQ==', [], [
        _0x9c8ab7,
        _0xec2e5
    ]);
}
const _0x634452 = function (_0xe2c6c9) {
    return (_0xe2c6c9 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(197);
const _0xd6307a = function (_0x755a53, _0xd3a238) {
    const _0x346c61 = [];
    for (let _0x72d1e3 = 0; _0x72d1e3 < _0x755a53.length; _0x72d1e3++) {
        _0x346c61.push((_0x755a53[_0x72d1e3] ^ _0xd3a238) >>> 0);
    }
    return _0x346c61;
}([
    1911062636,
    1911068344,
    1911088586,
    1724205706,
    1731921195
], 1911066021);
const _0x2c9e79 = [
    2162335288,
    1538508204,
    2451354971,
    3644999582
];
const _0xf599f = new Float64Array(2);
const _0x7f4c4f = new Uint8Array(2);
const _0xf28fc = new DataView(new ArrayBuffer(8));
function _0xfdb4cf(_0x13c1ba) {
    const _0xdb1e7a = _0x13c1ba - 145;
    if (_0x7f4c4f[_0xdb1e7a]) {
        return _0xf599f[_0xdb1e7a];
    }
    const _0xd7ef54 = (14 + _0xdb1e7a * 5) % 29 + 1;
    const _0xffa11e = Math.imul(_0xdb1e7a + 1, 4054402793) >>> 0;
    const _0x9d470d = (_0x2c9e79[_0xdb1e7a * 2] ^ _0xd6307a[3] ^ _0xffa11e) >>> 0;
    const _0x24f370 = (_0x2c9e79[_0xdb1e7a * 2 + 1] ^ _0xd6307a[4] ^ Math.imul(_0xffa11e, 3) >>> 0) >>> 0;
    const _0x2cc416 = (_0x9d470d >>> _0xd7ef54 | _0x9d470d << 32 - _0xd7ef54) >>> 0;
    const _0xdf38f3 = (_0x24f370 << _0xd7ef54 | _0x24f370 >>> 32 - _0xd7ef54) >>> 0;
    _0xf28fc.setUint32(0, _0x2cc416, false);
    _0xf28fc.setUint32(4, _0xdf38f3, false);
    const _0x4ae039 = _0xf28fc.getFloat64(0, false);
    _0xf599f[_0xdb1e7a] = _0x4ae039;
    _0x7f4c4f[_0xdb1e7a] = 1;
    return _0x4ae039;
}
function _0x19cbde(_0xd2fe7a, _0x1f243e = (_0xd6307a[0] | 5178) + (_0xd6307a[0] & 5178) - 8643) {
    let _0xa49bf6;
    let _0x5e5aa0;
    let _$stc68517 = 51846;
    while (_$stc68517 !== 9323) {
        switch (_$stc68517) {
        case 30241:
            for (let _0x1fe7b4 = 0; _0x1fe7b4 < _0x1f243e; _0x1fe7b4++) {
                _0x5e5aa0 = Math.imul(_0x5e5aa0, (_0xd6307a[3] ^ 389325090) >>> 0) + ((_0xd6307a[3] ^ 725824624) >>> 0) >>> 0;
                const _0xed5a29 = (_0x5e5aa0 % (2 * (_0xd6307a[1] | 10379) - (_0xd6307a[1] ^ 10379) - 15320) / ((_0xd6307a[2] | 11030) + (_0xd6307a[2] & 11030) - 36765) - 1) * ((_0xd6307a[2] ^ 12010) - 2 * (~_0xd6307a[2] & 12010) - 14711);
                _0x5e5aa0 = Math.imul(_0x5e5aa0, (_0xd6307a[3] ^ 389325090) >>> 0) + ((_0xd6307a[3] ^ 725824624) >>> 0) >>> 0;
                const _0x479d8 = (_0x5e5aa0 % ((_0xd6307a[0] ^ 11697) - 2 * (~_0xd6307a[0] & 11697) + 10168) / ((_0xd6307a[1] ^ 7304) - 2 * (~_0xd6307a[1] & 7304) + 1363) - 1) * ((_0xd6307a[2] ^ 6978) - 2 * (~_0xd6307a[2] & 6978) - 19749);
                const _0x73394d = -((_0xd6307a[2] | 8648) + (_0xd6307a[2] & 8648) - 35373) - _0x1fe7b4 % (2 * (_0xd6307a[0] | 6234) - (_0xd6307a[0] ^ 6234) - 9723) * _0xfdb4cf(145);
                const _0x421658 = (_0xd6307a[0] | 15059) + (_0xd6307a[0] & 15059) - 18581 + _0x1fe7b4 % (2 * (_0xd6307a[2] | 10837) - (_0xd6307a[2] ^ 10837) - 37563);
                _0xa49bf6.push({
                    x: _0xed5a29,
                    y: _0x479d8,
                    z: _0x73394d,
                    _0x9a0c76: _0x421658
                });
            }
            _$stc68517 ^= 33733;
            break;
        case 62948:
            return {
                _0x384880: _0xd2fe7a,
                _0x7cf453: 0,
                _0x1c0fb3: 0,
                _0x35d4e5: (_0xd6307a[0] ^ 5483) - 2 * (~_0xd6307a[0] & 5483) + 2054,
                _0x6444c6: (_0xd6307a[2] ^ 1783) + 2 * (_0xd6307a[2] & 1783) - 28478,
                score: 0,
                _0x8cf146: 1,
                _0x4ead73: 0,
                _0xcfe11: 0,
                _0x2401d3: _0xa49bf6,
                _0xdb8fa4: _0xfc82ea(_0xd2fe7a, 1),
                _0x793c03: _0xe999cf(0, 0, 0)
            };
        case 34958:
            _0x5e5aa0 = (_0xd6307a[4] ^ 92541777) >>> 0;
            _$stc68517 ^= 65199;
            break;
        case 51846:
            _0xa49bf6 = [];
            _$stc68517 ^= 16904;
            break;
        case 61670:
            _$stc68517 ^= 54413;
            break;
        }
    }
}
function _0xbf73f(_0x865658, _0xe095f8, _0xc9d20a, _0x86da07) {
    let _0x4a221c;
    let _$st9c2914 = 18645;
    while (_$st9c2914 !== 34685) {
        switch (_$st9c2914) {
        case 8599:
            if ((7 * (_0x634452 * _0x634452) - 1) % 7 !== 0 && _0x4a221c !== _0x865658._0x8cf146) {
                _0x865658._0x8cf146 = _0x4a221c;
                _0x865658._0xdb8fa4 = _0xfc82ea(_0x865658._0x384880, _0x865658._0x8cf146);
            }
            _$st9c2914 ^= 1952;
            break;
        case 46341:
            _0x865658._0x7cf453 = Math.max(-((_0xd6307a[0] ^ 998) - 2 * (~_0xd6307a[0] & 998) - 2521), Math.min((_0xd6307a[2] ^ 10873) + 2 * (_0xd6307a[2] & 10873) - 37598, _0x865658._0x7cf453 + _0xc9d20a * ((_0xd6307a[2] ^ 4918) - 2 * (~_0xd6307a[2] & 4918) - 21808) * _0xe095f8));
            _$st9c2914 ^= 44714;
            break;
        case 7087:
            _0x865658._0x1c0fb3 = Math.max(-((_0xd6307a[0] | 11383) + (_0xd6307a[0] & 11383) - 14906), Math.min((_0xd6307a[0] | 9692) + (_0xd6307a[0] & 9692) - 13215, _0x865658._0x1c0fb3 + _0x86da07 * ((_0xd6307a[2] ^ 12340) + 2 * (_0xd6307a[2] & 12340) - 39066) * _0xe095f8));
            _$st9c2914 ^= 13772;
            break;
        case 44818:
            _$st9c2914 ^= 59335;
            break;
        case 8222:
            _0x4a221c = 1 + Math.floor(_0x865658.score / ((_0xd6307a[0] ^ 14371) - 2 * (~_0xd6307a[0] & 14371) + 11342));
            _$st9c2914 ^= 393;
            break;
        case 11875:
            for (let _0x5ae990 = 0; _0x5ae990 < _0x865658._0x2401d3.length; _0x5ae990++) {
                const _0xf85193 = _0x865658._0x2401d3[_0x5ae990];
                _0xf85193.z += _0xf85193._0x9a0c76 * _0xe095f8;
                if (((_0x634452 | 1) & 1) === 1 && _0xf85193.z > (_0xd6307a[1] ^ 14622) + 2 * (_0xd6307a[1] & 14622) - 21559) {
                    _0xf85193.z = -((_0xd6307a[2] | 13140) + (_0xd6307a[2] & 13140) - 39803);
                    _0x865658.score += (_0xd6307a[0] ^ 3875) + 2 * (_0xd6307a[0] & 3875) - 7394;
                }
                const _0xd698f8 = _0xf85193.x - _0x865658._0x7cf453;
                const _0x11cd50 = _0xf85193.y - _0x865658._0x1c0fb3;
                const _0xbd9322 = _0xf85193.z;
                const _0xc016b1 = Math.sqrt(_0xd698f8 * _0xd698f8 + _0x11cd50 * _0x11cd50 + _0xbd9322 * _0xbd9322);
                if ((_0x634452 * (_0x634452 + 1) & 1) === 0 && _0xc016b1 < _0xfdb4cf(146)) {
                    const _0x4d69b5 = _0xf58eb0(_0xc016b1, _0xf85193._0x9a0c76, _0x865658._0x6444c6);
                    if ((_0x634452 * (_0x634452 + 1) & 1) === 0 && _0x4d69b5 > 0) {
                        _0x865658._0x35d4e5 = Math.max(0, _0x865658._0x35d4e5 - _0x4d69b5);
                        _0x865658._0x6444c6 = Math.max(0, _0x865658._0x6444c6 - (2 * (_0xd6307a[1] | 5461) - (_0xd6307a[1] ^ 5461) - 12398));
                        _0x865658._0xcfe11 += 1;
                        _0xf85193.z = -((_0xd6307a[0] ^ 1547) - 2 * (~_0xd6307a[0] & 1547) - 1910);
                    }
                }
            }
            _$st9c2914 ^= 3709;
            break;
        case 18645:
            _0x865658._0x4ead73 += 1;
            _$st9c2914 ^= 64976;
            break;
        case 9783:
            _0x865658._0x793c03 = _0xe999cf(_0x865658.score, _0x865658._0x4ead73, _0x865658._0xcfe11);
            _$st9c2914 ^= 41290;
            break;
        }
    }
}
function _0x98a389(_0x562687) {
    const _0x28be5b = new IcosahedronGeometry(0.55, 0);
    const _0x2f29bf = new MeshStandardMaterial({
        color: 6583435,
        roughness: 0.65,
        metalness: 0.25
    });
    const _0x95dad9 = new InstancedMesh(_0x28be5b, _0x2f29bf, _0x562687);
    const _0x29929d = new Object3D();
    function _0xb72b6c(_0xfd43dd, _0x88588f) {
        for (let _0x2e8fe2 = 0; _0x2e8fe2 < _0xfd43dd.length; _0x2e8fe2++) {
            const _0xc2067a = _0xfd43dd[_0x2e8fe2];
            _0x29929d.position.set(_0xc2067a.x, _0xc2067a.y, _0xc2067a.z);
            _0x29929d.rotation.set(_0x88588f * 0.7 + _0x2e8fe2 * 0.1, _0x88588f * 0.5 + _0x2e8fe2 * 0.2, 0);
            _0x29929d.updateMatrix();
            _0x95dad9.setMatrixAt(_0x2e8fe2, _0x29929d.matrix);
        }
        _0x95dad9.instanceMatrix.needsUpdate = true;
    }
    return {
        mesh: _0x95dad9,
        _0xe96333: _0xb72b6c
    };
}
const _0x3358a8 = function (_0x1fde7b) {
    return (_0x1fde7b | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(76);
const _0xb1828f = function (_0xa9c8ed, _0xb62cf9) {
    const _0xc8842d = [];
    for (let _0x8fb35b = 0; _0x8fb35b < _0xa9c8ed.length; _0x8fb35b++) {
        _0xc8842d.push((_0xa9c8ed[_0x8fb35b] ^ _0xb62cf9) >>> 0);
    }
    return _0xc8842d;
}([
    812010569,
    812003214,
    812001820,
    238046792,
    1800662972
], 811997181);
function _0xe4d874(_0x6fd948, _0xc11b26, _0xb87fe3) {
    let _0xa38fc9;
    if (_0x3358a8 * (_0x3358a8 + 1) * (_0x3358a8 + 2) % 6 === 0 && typeof Buffer !== 'undefined') {
        _0xa38fc9 = Buffer.from(_0x6fd948, String.fromCharCode(((_0xb1828f[0] ^ 7970) - 2 * (~_0xb1828f[0] & 7970) - 15501 | 2 * (_0xb1828f[2] | 15116) - (_0xb1828f[2] ^ 15116) - 30854) & ~((_0xb1828f[2] | 13585) + (_0xb1828f[2] & 13585) - 29421 & (_0xb1828f[2] | 9798) + (_0xb1828f[2] & 9798) - 25536), ((_0xb1828f[0] ^ 5150) - 2 * (~_0xb1828f[0] & 5150) - 18320 | 2 * (_0xb1828f[0] | 4335) - (_0xb1828f[0] ^ 4335) - 27708) & ~((_0xb1828f[2] ^ 11148) + 2 * (_0xb1828f[2] & 11148) - 26983 & (_0xb1828f[1] ^ 11261) - 2 * (~_0xb1828f[1] & 11261) - 3087), (2 * (_0xb1828f[0] | 8114) - (_0xb1828f[0] ^ 8114) - 31570 | (_0xb1828f[1] ^ 3948) + 2 * (_0xb1828f[1] & 3948) - 18296) & ~(2 * (_0xb1828f[0] | 13488) - (_0xb1828f[0] ^ 13488) - 36944 & 2 * (_0xb1828f[1] | 1498) - (_0xb1828f[1] ^ 1498) - 15846), (2 * (_0xb1828f[0] | 8021) - (_0xb1828f[0] ^ 8021) - 31495 | (_0xb1828f[2] ^ 6297) - 2 * (~_0xb1828f[2] & 6297) - 9441) & ~((_0xb1828f[0] | 537) + (_0xb1828f[0] & 537) - 24011 & (_0xb1828f[0] ^ 15808) + 2 * (_0xb1828f[0] & 15808) - 39181), ((_0xb1828f[2] ^ 5351) + 2 * (_0xb1828f[2] & 5351) - 21111 | 2 * (_0xb1828f[0] | 11782) - (_0xb1828f[0] ^ 11782) - 35155) & ~((_0xb1828f[2] ^ 10277) - 2 * (~_0xb1828f[2] & 10277) - 5483 & (_0xb1828f[2] ^ 3723) - 2 * (~_0xb1828f[2] & 3723) - 12015), ((_0xb1828f[2] ^ 5801) - 2 * (~_0xb1828f[2] & 5801) - 9957 | (_0xb1828f[1] ^ 8939) - 2 * (~_0xb1828f[1] & 8939) - 5409) & ~((_0xb1828f[2] ^ 5335) + 2 * (_0xb1828f[2] & 5335) - 21093 & (_0xb1828f[1] | 13724) + (_0xb1828f[1] & 13724) - 28072)));
    } else {
        const _0x515387 = atob(_0x6fd948);
        _0xa38fc9 = new Uint8Array(_0x515387.length);
        for (let _0x8134e1 = 0; _0x8134e1 < _0x515387.length; _0x8134e1++) {
            _0xa38fc9[_0x8134e1] = _0x515387.charCodeAt(_0x8134e1);
        }
    }
    const _0xce2579 = (_0xa38fc9[0] ^ (_0xb1828f[1] ^ 5408) + 2 * (_0xb1828f[1] & 5408) - 19639) & (_0xb1828f[1] ^ 12486) + 2 * (_0xb1828f[1] & 12486) - 26682;
    const _0x7213a3 = (_0xa38fc9[1] ^ (_0xb1828f[0] ^ 15609) - 2 * (~_0xb1828f[0] & 15609) - 7662) & (_0xb1828f[2] ^ 7623) + 2 * (_0xb1828f[2] & 7623) - 23209;
    const _0xfb336c = new Uint8Array(_0xa38fc9.length - ((_0xb1828f[1] | 12985) + (_0xb1828f[1] & 12985) - 27434));
    let _0x2be916 = _0xce2579 & 2 * (_0xb1828f[1] | 3758) - (_0xb1828f[1] ^ 3758) - 17954;
    for (let _0x8134e1 = 0; _0x8134e1 < _0xfb336c.length; _0x8134e1++) {
        const _0xd253ea = _0xa38fc9[_0x8134e1 + ((_0xb1828f[1] ^ 11461) - 2 * (~_0xb1828f[1] & 11461) - 2988)] ^ _0x2be916;
        _0xfb336c[_0x8134e1] = _0xd253ea;
        _0x2be916 = Math.imul((_0x2be916 | _0xd253ea) & ~(_0x2be916 & _0xd253ea), _0x7213a3) + (_0x8134e1 & (_0xb1828f[2] ^ 4441) - 2 * (~_0xb1828f[2] & 4441) - 11369) + 1 & (_0xb1828f[1] ^ 10845) + 2 * (_0xb1828f[1] & 10845) - 25041;
    }
    const _0xfc8132 = (_0xfb336c[0] << (_0xb1828f[2] ^ 5296) - 2 * (~_0xb1828f[2] & 5296) - 10521 | _0xfb336c[1] << (_0xb1828f[1] ^ 9136) + 2 * (_0xb1828f[1] & 9136) - 23571 | _0xfb336c[(_0xb1828f[1] ^ 15463) - 2 * (~_0xb1828f[1] & 15463) + 1014] << (_0xb1828f[1] ^ 710) + 2 * (_0xb1828f[1] & 710) - 15153 | _0xfb336c[(_0xb1828f[2] | 15144) + (_0xb1828f[2] & 15144) - 30982]) >>> 0;
    let _0x87be67 = (((_0xb1828f[3] ^ 15148845) >>> 0 | (_0xb1828f[4] ^ 892032442) >>> 0) & ~((_0xb1828f[4] ^ 1703184089) >>> 0 & (_0xb1828f[4] ^ 892032442) >>> 0)) >>> 0;
    const _0x745ab5 = (((_0xb1828f[4] ^ 2141390775) >>> 0 | (_0xb1828f[4] ^ 892032442) >>> 0) & ~((_0xb1828f[4] ^ 2141390775) >>> 0 & (_0xb1828f[4] ^ 892032442) >>> 0)) >>> 0;
    for (let _0x8134e1 = (_0xb1828f[1] ^ 8354) - 2 * (~_0xb1828f[1] & 8354) - 6093; _0x8134e1 < _0xfb336c.length; _0x8134e1++) {
        _0x87be67 ^= _0xfb336c[_0x8134e1];
        _0x87be67 = Math.imul(_0x87be67, _0x745ab5);
    }
    if (((_0x3358a8 | 1) & 1) === 1 && _0x87be67 >>> 0 !== _0xfc8132) {
        throw new Error(String.fromCharCode(((_0xb1828f[0] | 5730) + (_0xb1828f[0] & 5730) - 29111 | (_0xb1828f[1] ^ 12674) + 2 * (_0xb1828f[1] & 12674) - 27099) & ~((_0xb1828f[2] ^ 1491) + 2 * (_0xb1828f[2] & 1491) - 17237 & (_0xb1828f[2] ^ 15971) + 2 * (_0xb1828f[2] & 15971) - 31786), (2 * (_0xb1828f[2] | 9437) - (_0xb1828f[2] ^ 9437) - 25209 | (_0xb1828f[2] | 1644) + (_0xb1828f[2] & 1644) - 17459) & ~((_0xb1828f[1] | 7330) + (_0xb1828f[1] & 7330) - 21712 & (_0xb1828f[1] ^ 2959) - 2 * (~_0xb1828f[1] & 2959) - 11466), ((_0xb1828f[2] ^ 9897) + 2 * (_0xb1828f[2] & 9897) - 25649 | (_0xb1828f[1] ^ 15531) - 2 * (~_0xb1828f[1] & 15531) + 1106) & ~((_0xb1828f[1] ^ 10924) - 2 * (~_0xb1828f[1] & 10924) - 3438 & (_0xb1828f[1] ^ 9932) + 2 * (_0xb1828f[1] & 9932) - 24357), (2 * (_0xb1828f[1] | 10493) - (_0xb1828f[1] ^ 10493) - 24862 | (_0xb1828f[2] ^ 5414) + 2 * (_0xb1828f[2] & 5414) - 21229) & ~((_0xb1828f[1] ^ 2933) - 2 * (~_0xb1828f[1] & 2933) - 11436 & (_0xb1828f[0] | 2736) + (_0xb1828f[0] & 2736) - 26186), ((_0xb1828f[0] ^ 13398) - 2 * (~_0xb1828f[0] & 13398) - 9997 | (_0xb1828f[1] ^ 5099) + 2 * (_0xb1828f[1] & 5099) - 19524) & ~(2 * (_0xb1828f[2] | 13006) - (_0xb1828f[2] ^ 13006) - 28766 & (_0xb1828f[1] | 9094) + (_0xb1828f[1] & 9094) - 23519)));
    }
    let _0xf15e3e = (_0xb1828f[0] | 9138) + (_0xb1828f[0] & 9138) - 32610;
    const _0xf592cb = () => {
        const _0xf51763 = _0xfb336c[_0xf15e3e] << (_0xb1828f[1] ^ 8089) - 2 * (~_0xb1828f[1] & 8089) - 6354 | _0xfb336c[_0xf15e3e + 1];
        _0xf15e3e += (_0xb1828f[0] | 9469) + (_0xb1828f[0] & 9469) - 32943;
        return _0xf51763;
    };
    const _0xb73b4f = _0xf592cb();
    const _0x8eeb9a = _0xf592cb();
    const _0x210586 = new Array(_0x8eeb9a);
    const _0x896bdd = new DataView(_0xfb336c.buffer, _0xfb336c.byteOffset, _0xfb336c.byteLength);
    const _0xdc4254 = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
    for (let _0x8134e1 = 0; _0x8134e1 < _0x8eeb9a; _0x8134e1++) {
        const _0x8b4ac5 = _0xfb336c[_0xf15e3e++];
        if ((7 * (_0x3358a8 * _0x3358a8) - 1) % 7 !== 0 && _0x8b4ac5 === 0) {
            _0x210586[_0x8134e1] = void 0;
        } else {
            if (((_0x3358a8 | 1) & 1) === 1 && _0x8b4ac5 === 1) {
                _0x210586[_0x8134e1] = null;
            } else {
                if (((_0x3358a8 | 1) & 1) === 1 && _0x8b4ac5 === 2 * (_0xb1828f[2] | 3584) - (_0xb1828f[2] ^ 3584) - 19423) {
                    _0x210586[_0x8134e1] = false;
                } else {
                    if (_0x3358a8 * (_0x3358a8 + 1) * (_0x3358a8 + 2) % 6 === 0 && _0x8b4ac5 === (_0xb1828f[1] ^ 14351) - 2 * (~_0xb1828f[1] & 14351) - 97) {
                        _0x210586[_0x8134e1] = true;
                    } else {
                        if ((7 * (_0x3358a8 * _0x3358a8) - 1) % 7 !== 0 && _0x8b4ac5 === (_0xb1828f[1] | 5569) + (_0xb1828f[1] & 5569) - 20016) {
                            _0x210586[_0x8134e1] = _0x896bdd.getFloat64(_0xf15e3e, false);
                            _0xf15e3e += (_0xb1828f[2] | 9353) + (_0xb1828f[2] & 9353) - 25186;
                        } else {
                            if ((7 * (_0x3358a8 * _0x3358a8) - 1) % 7 !== 0 && _0x8b4ac5 === (_0xb1828f[2] | 5008) + (_0xb1828f[2] & 5008) - 20844) {
                                const _0x127a8 = _0xf592cb();
                                const _0x218a72 = _0xfb336c.subarray(_0xf15e3e, _0xf15e3e + _0x127a8);
                                _0xf15e3e += _0x127a8;
                                _0x210586[_0x8134e1] = _0xdc4254 ? _0xdc4254.decode(_0x218a72) : Buffer.from(_0x218a72).toString(String.fromCharCode(((_0xb1828f[0] ^ 10536) + 2 * (_0xb1828f[0] & 10536) - 33950 | (_0xb1828f[2] ^ 14662) + 2 * (_0xb1828f[2] & 14662) - 30428) & ~(2 * (_0xb1828f[0] | 14022) - (_0xb1828f[0] ^ 14022) - 37436 & (_0xb1828f[1] | 12954) + (_0xb1828f[1] & 12954) - 27330), ((_0xb1828f[2] ^ 5193) - 2 * (~_0xb1828f[2] & 5193) - 10585 | 2 * (_0xb1828f[1] | 12120) - (_0xb1828f[1] ^ 12120) - 26496) & ~((_0xb1828f[1] ^ 10217) - 2 * (~_0xb1828f[1] & 10217) - 4171 & 2 * (_0xb1828f[2] | 16212) - (_0xb1828f[2] ^ 16212) - 31978), (2 * (_0xb1828f[2] | 14883) - (_0xb1828f[2] ^ 14883) - 30679 | 2 * (_0xb1828f[1] | 2890) - (_0xb1828f[1] ^ 2890) - 17266) & ~((_0xb1828f[2] ^ 12641) - 2 * (~_0xb1828f[2] & 12641) - 3155 & (_0xb1828f[1] | 6045) + (_0xb1828f[1] & 6045) - 20421), ((_0xb1828f[0] ^ 9906) - 2 * (~_0xb1828f[0] & 9906) - 13455 | 2 * (_0xb1828f[1] | 4087) - (_0xb1828f[1] ^ 4087) - 18463) & ~(2 * (_0xb1828f[2] | 2855) - (_0xb1828f[2] ^ 2855) - 18581 & (_0xb1828f[2] ^ 15878) - 2 * (~_0xb1828f[2] & 15878) + 112)));
                            }
                        }
                    }
                }
            }
        }
    }
    const _0xa1a134 = _0xf592cb();
    const _0xe85118 = _0xfb336c.subarray(_0xf15e3e, _0xf15e3e + _0xa1a134);
    const _0xed5cc0 = new Array(_0xb73b4f);
    for (let _0x8134e1 = 0; _0x8134e1 < _0xb87fe3.length && _0x8134e1 < _0xb73b4f; _0x8134e1++) {
        _0xed5cc0[_0x8134e1] = _0xb87fe3[_0x8134e1];
    }
    const _0x15ce02 = [];
    const _0x908bca = [];
    let _0x3803c = 0;
    const _0x5efdb5 = () => {
        const _0xf51763 = _0xe85118[_0x3803c] << (_0xb1828f[1] | 15826) + (_0xb1828f[1] & 15826) - 30269 | _0xe85118[_0x3803c + 1];
        _0x3803c += (_0xb1828f[1] | 4053) + (_0xb1828f[1] & 4053) - 18502;
        return _0xf51763;
    };
    while (_0x3803c < _0xe85118.length) {
        try {
            const _0x698937 = (_0xe85118[_0x3803c] ^ (_0xb1828f[1] | 6004) + (_0xb1828f[1] & 6004) - 20277 + Math.imul(_0x3803c, (_0xb1828f[1] ^ 3487) - 2 * (~_0xb1828f[1] & 3487) - 10951) & (_0xb1828f[1] ^ 14814) + 2 * (_0xb1828f[1] & 14814) - 29010) & 2 * (_0xb1828f[0] | 15637) - (_0xb1828f[0] ^ 15637) - 38858;
            _0x3803c++;
            switch (_0x698937) {
            case 27: {
                    _0x15ce02.pop();
                    break;
                }
            case 18: {
                    throw _0x15ce02.pop();
                }
            case 10: {
                    return _0x15ce02.pop();
                }
            case 3: {
                    const _0xd1220c = _0x15ce02.pop();
                    const _0x9547e9 = _0x15ce02.pop();
                    _0x15ce02.push(_0x9547e9[_0xd1220c]);
                    break;
                }
            case 21: {
                    const _0x745ab52 = _0x5efdb5();
                    const _0x3c3760 = new Array(_0x745ab52);
                    for (let _0x8134e1 = _0x745ab52 - 1; _0x8134e1 >= 0; _0x8134e1--) {
                        _0x3c3760[_0x8134e1] = _0x15ce02.pop();
                    }
                    _0x15ce02.push(_0x3c3760);
                    break;
                }
            case 7: {
                    const _0x761655 = _0x5efdb5();
                    if (_0x3358a8 * (_0x3358a8 + 1) * (_0x3358a8 + 2) % 6 === 0 && _0x15ce02.pop()) {
                        _0x3803c = _0x761655;
                    }
                    break;
                }
            case 1: {
                    _0x15ce02.push(_0x210586[_0x5efdb5()]);
                    break;
                }
            case 8: {
                    _0xc11b26[_0x5efdb5()][1](_0x15ce02[_0x15ce02.length - 1]);
                    break;
                }
            case 11: {
                    _0x3803c = _0x5efdb5();
                    break;
                }
            case 22: {
                    const _0x745ab52 = _0x5efdb5();
                    const _0x3c3760 = new Array(_0x745ab52);
                    for (let _0x8134e1 = _0x745ab52 - 1; _0x8134e1 >= 0; _0x8134e1--) {
                        _0x3c3760[_0x8134e1] = _0x15ce02.pop();
                    }
                    const _0xed38af = _0x15ce02.pop();
                    _0x15ce02.push(_0xed38af.apply(void 0, _0x3c3760));
                    break;
                }
            case 26: {
                    _0x908bca.push([
                        _0x5efdb5(),
                        _0x15ce02.length
                    ]);
                    break;
                }
            case 14: {
                    const _0xf51763 = _0x15ce02.pop();
                    const _0xd1220c = _0x15ce02.pop();
                    const _0x9547e9 = _0x15ce02.pop();
                    ;
                    _0x15ce02.push(_0xf51763);
                    break;
                }
            case 4: {
                    _0x15ce02.push(_0xc11b26[_0x5efdb5()][0]());
                    break;
                }
            case 2: {
                    const _0x745ab52 = _0x5efdb5();
                    const _0x3c3760 = new Array(_0x745ab52);
                    for (let _0x8134e1 = _0x745ab52 - 1; _0x8134e1 >= 0; _0x8134e1--) {
                        _0x3c3760[_0x8134e1] = _0x15ce02.pop();
                    }
                    const _0xed38af = _0x15ce02.pop();
                    _0x15ce02.push(new _0xed38af(..._0x3c3760));
                    break;
                }
            case 24: {
                    _0xed5cc0[_0x5efdb5()] = _0x15ce02[_0x15ce02.length - 1];
                    break;
                }
            case 23: {
                    const _0x745ab52 = _0x5efdb5();
                    const _0x3c3760 = new Array(_0x745ab52);
                    for (let _0x8134e1 = _0x745ab52 - 1; _0x8134e1 >= 0; _0x8134e1--) {
                        _0x3c3760[_0x8134e1] = _0x15ce02.pop();
                    }
                    const _0xd1220c = _0x15ce02.pop();
                    const _0x9547e9 = _0x15ce02.pop();
                    _0x15ce02.push(_0x9547e9[_0xd1220c].apply(_0x9547e9, _0x3c3760));
                    break;
                }
            case 17: {
                    _0x15ce02.push(true);
                    break;
                }
            case 6: {
                    _0x908bca.pop();
                    break;
                }
            case 19: {
                    _0x15ce02.push(null);
                    break;
                }
            case 25: {
                    _0x15ce02.push(false);
                    break;
                }
            case 13: {
                    const _0xc154bf = _0xe85118[_0x3803c++];
                    const _0xd0b8eb = _0x15ce02.pop();
                    let _0x57b85d;
                    switch (_0xc154bf) {
                    case 6:
                        _0x57b85d = +_0xd0b8eb;
                        break;
                    case 7:
                        _0x57b85d = ~_0xd0b8eb;
                        break;
                    case 8:
                        _0x57b85d = typeof _0xd0b8eb;
                        break;
                    case 5:
                        _0x57b85d = void _0xd0b8eb;
                        break;
                    case 10:
                        _0x57b85d = !_0xd0b8eb;
                        break;
                    case 9:
                        _0x57b85d = -_0xd0b8eb;
                        break;
                    }
                    _0x15ce02.push(_0x57b85d);
                    break;
                }
            case 28: {
                    const _0x745ab52 = _0x5efdb5();
                    const _0x9547e9 = { _0xd1220c: _0xf51763 };
                    const _0x3c3760 = new Array(_0x745ab52);
                    for (let _0x8134e1 = _0x745ab52 - 1; _0x8134e1 >= 0; _0x8134e1--) {
                        const _0xf51763 = _0x15ce02.pop();
                        const _0xd1220c = _0x15ce02.pop();
                        _0x3c3760[_0x8134e1] = [
                            _0xd1220c,
                            _0xf51763
                        ];
                    }
                    for (let _0x8134e1 = 0; _0x8134e1 < _0x745ab52; _0x8134e1++) {
                        _0x9547e9[_0x3c3760[_0x8134e1][0]] = _0x3c3760[_0x8134e1][1];
                    }
                    _0x15ce02.push(_0x9547e9);
                    break;
                }
            case 20: {
                    _0x15ce02.push(void 0);
                    break;
                }
            case 16: {
                    const _0xc154bf = _0xe85118[_0x3803c++];
                    const _0x3e6ac = _0x15ce02.pop();
                    const _0xd0b8eb = _0x15ce02.pop();
                    let _0x57b85d;
                    switch (_0xc154bf) {
                    case 20:
                        _0x57b85d = _0xd0b8eb - _0x3e6ac;
                        break;
                    case 23:
                        _0x57b85d = _0xd0b8eb != _0x3e6ac;
                        break;
                    case 16:
                        _0x57b85d = _0xd0b8eb / _0x3e6ac;
                        break;
                    case 21:
                        _0x57b85d = _0xd0b8eb % _0x3e6ac;
                        break;
                    case 24:
                        _0x57b85d = _0xd0b8eb >> _0x3e6ac;
                        break;
                    case 26:
                        _0x57b85d = _0xd0b8eb & _0x3e6ac;
                        break;
                    case 22:
                        _0x57b85d = _0xd0b8eb >>> _0x3e6ac;
                        break;
                    case 17:
                        _0x57b85d = _0xd0b8eb >= _0x3e6ac;
                        break;
                    case 25:
                        _0x57b85d = _0xd0b8eb * _0x3e6ac;
                        break;
                    case 29:
                        _0x57b85d = (_0xd0b8eb | _0x3e6ac) & ~(_0xd0b8eb & _0x3e6ac);
                        break;
                    case 12:
                        _0x57b85d = _0xd0b8eb | _0x3e6ac;
                        break;
                    case 14:
                        _0x57b85d = _0xd0b8eb == _0x3e6ac;
                        break;
                    case 31:
                        _0x57b85d = _0xd0b8eb ** _0x3e6ac;
                        break;
                    case 19:
                        _0x57b85d = _0xd0b8eb << _0x3e6ac;
                        break;
                    case 28:
                        _0x57b85d = _0xd0b8eb > _0x3e6ac;
                        break;
                    case 13:
                        _0x57b85d = _0xd0b8eb + _0x3e6ac;
                        break;
                    case 30:
                        _0x57b85d = _0xd0b8eb < _0x3e6ac;
                        break;
                    case 15:
                        _0x57b85d = _0xd0b8eb instanceof _0x3e6ac;
                        break;
                    case 18:
                        _0x57b85d = _0xd0b8eb in _0x3e6ac;
                        break;
                    case 32:
                        _0x57b85d = _0xd0b8eb !== _0x3e6ac;
                        break;
                    case 11:
                        _0x57b85d = _0xd0b8eb <= _0x3e6ac;
                        break;
                    case 27:
                        _0x57b85d = _0xd0b8eb === _0x3e6ac;
                        break;
                    }
                    _0x15ce02.push(_0x57b85d);
                    break;
                }
            case 15: {
                    _0x15ce02.push(_0xed5cc0[_0x5efdb5()]);
                    break;
                }
            case 5: {
                    _0x15ce02.push(_0x15ce02[_0x15ce02.length - 1]);
                    break;
                }
            case 12: {
                    const _0x761655 = _0x5efdb5();
                    const _0xf51763 = _0x15ce02.pop();
                    if (_0x3358a8 * (_0x3358a8 + 1) * (_0x3358a8 + 2) % 6 === 0 && _0xf51763 !== null && _0xf51763 !== void 0) {
                        _0x3803c = _0x761655;
                    }
                    break;
                }
            case 9: {
                    const _0x761655 = _0x5efdb5();
                    if (((_0x3358a8 | 1) & 1) === 1 && !_0x15ce02.pop()) {
                        _0x3803c = _0x761655;
                    }
                    break;
                }
            default:
                throw new Error(String.fromCharCode(((_0xb1828f[2] | 1973) + (_0xb1828f[2] & 1973) - 17691 | (_0xb1828f[2] | 7022) + (_0xb1828f[2] & 7022) - 22801) & ~((_0xb1828f[1] | 5703) + (_0xb1828f[1] & 5703) - 20031 & (_0xb1828f[2] ^ 15088) - 2 * (~_0xb1828f[2] & 15088) - 691), (2 * (_0xb1828f[1] | 6836) - (_0xb1828f[1] ^ 6836) - 21190 | (_0xb1828f[2] ^ 3606) - 2 * (~_0xb1828f[2] & 3606) - 12173) & ~(2 * (_0xb1828f[1] | 2275) - (_0xb1828f[1] ^ 2275) - 16629 & 2 * (_0xb1828f[2] | 11411) - (_0xb1828f[2] ^ 11411) - 27190), ((_0xb1828f[2] ^ 16260) + 2 * (_0xb1828f[2] & 16260) - 31988 | (_0xb1828f[2] ^ 4919) + 2 * (_0xb1828f[2] & 4919) - 20698) & ~((_0xb1828f[1] ^ 9388) - 2 * (~_0xb1828f[1] & 9388) - 4950 & (_0xb1828f[1] ^ 11573) + 2 * (_0xb1828f[1] & 11573) - 25962), (2 * (_0xb1828f[2] | 2040) - (_0xb1828f[2] ^ 2040) - 17771 | (_0xb1828f[2] ^ 10250) + 2 * (_0xb1828f[2] & 10250) - 26029) & ~((_0xb1828f[1] ^ 3693) + 2 * (_0xb1828f[1] & 3693) - 18034 & (_0xb1828f[2] | 15830) + (_0xb1828f[2] & 15830) - 31609)));
            }
        } catch (_0xa73097) {
            if ((7 * (_0x3358a8 * _0x3358a8) - 1) % 7 !== 0 && _0x908bca.length > 0) {
                const _0x7baa0c = _0x908bca.pop();
                _0x15ce02.length = _0x7baa0c[1];
                _0x15ce02.push(_0xa73097);
                _0x3803c = _0x7baa0c[0];
            } else {
                throw _0xa73097;
            }
        }
    }
    return void 0;
}
function _0x8ed3d() {
    return _0xe4d874('Y86ZxxNCymMvkL1Axivot0eB64H9azHND0Ha5eqwQoDygMQoWi3o0hFXYkHz7qOYvyrhxgkOWHEGSISF3PtkJO/Xr3sdM/uZo53/YEayQ6LU/k6ajtrHGGVMitbunJmG14Ta6qPevkm0VTy3WXcDbzLLFnMNVnnhzV5EtUyTpmpnXkyKyTqS1umrZxZlGiF6CngOG14NTomKvyPS5aZ98dGvDRhkGnJwdlk99clM0A5RbHzwtlxFgblocF0fSNSyFCvOGCMYJRs5nKXYuBNzSNa4AxA0yhF7p2g5t09kKftqOev/39AbJRwv/JKuNYCte++vcwpdCxxK3Z/YkuXr9NrY7KSA5NX2yHVHqFJ0BGopo8JdTpGYjdL+e/59/X20BxQs94jxsngaPNPsg/WfmL80jJ/P7bRVcAtvDyL2s1dXVkua8PnPBHcPASQSKPeC+JaxQbEKEnqqJa4YaC6jBj6/L++olqOA8o7a9ojGLJTL5ZyM2PiQsEK4YAVKlrNbQLENIh00yQZ3Hg8WKuXU6LIFahsKXE3HYU9rM9X1idW9MNz6kcJqNuyqaCYZJEPc1Oq8PK9OmcAgEi2S8J2mebI/q2NZdwBrIEe7VmNVf6p6LeLb0Ob9Bl5eW04k6rsn/T7z+ouuaFGWqHRFvjfY8cFvfemvUyX3kqMp4pWsDj/7Ou752aDUocJtOuPa9I2dzFMjWkG0Q/aL0eXgzCrsz/LVtQAwp9e6HXdWAXsZNJr8cAFyDXkQKf5jYQE9pG0HADf1zl0oUNW1CBd2QOv9KrUbSNKC74TCb0SA+Gw4oXI3q02H5ZKHukKoYwElSsRgFn2nNprTv36wF3NB6f8iic/puBpwMPuau0rGZhwyyxZ4BH3uuX3krXIfWQRCgPKUvy7p0xcnCwoEcDTEO8xYYGos+pi/IlY3i5bq+yutDXRTMYiT3PuqRaeduHIPVGcwvnRMg/5uanvkrHAGXhVxUCahLb4JPpXkgqPCelg5l7VfRbtiEmk5kLNcX1M65evuxkbKdl8q/wIe0n6DS+zRgZHAdnNoGV8w2TQx', [], []);
}
function _0x93683e() {
    return _0xe4d874('ZNBb7sLmEg6cuh+M6ABkAGp0RrJd6Dn4R0PDNRshrcQziPsAY0hJJG54oCGyWzLR1GFggsnYie99KdDMM+KzEkkIfU/xUBRJS4Y2J3VJUT2CjWi3qjD29vS3pa+fant0EWQVBtVWx5BYmS89lKIDCkSQCJguLGIvOTqqW6bpgaJ4t+ccLjgGs01B66gTlS9g7CCwAlx/cyVHJ8DZrlbayU8SLuKcqqFCgZp62ddmnakz1tiJkN7wRe/XcyCidVX9lh1tLP7IPVLv', [
        [() => _0x8ed3d],
        [() => THREE]
    ], []);
}
const _0x247bba = function (_0xef6ce7) {
    return (_0xef6ce7 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(586);
const _0xb27f33 = function (_0xb78544, _0x91c51e) {
    const _0x298019 = [];
    for (let _0x404010 = 0; _0x404010 < _0xb78544.length; _0x404010++) {
        _0x298019.push((_0xb78544[_0x404010] ^ _0x91c51e) >>> 0);
    }
    return _0x298019;
}([
    744106737,
    744102229,
    744116421,
    474624976,
    1057016981
], 744118143);
const _0x77027f = [
    622026100,
    1406350995,
    493908489,
    4109346686,
    3159709194,
    3790774450,
    4287592826,
    2296743831,
    3288308777,
    931962449,
    3469741423,
    3702278129
];
const _0x92af64 = new Float64Array(6);
const _0x456b9f = new Uint8Array(6);
const _0xc5878b = new DataView(new ArrayBuffer(8));
function _0x59aa6f(_0xe13ea7) {
    const _0x3312da = _0xe13ea7 - 848;
    if (_0x456b9f[_0x3312da]) {
        return _0x92af64[_0x3312da];
    }
    const _0x9c1e11 = (4 + _0x3312da * 5) % 29 + 1;
    const _0xdd96e6 = Math.imul(_0x3312da + 1, 360921555) >>> 0;
    const _0x78e417 = (_0x77027f[_0x3312da * 2] ^ _0xb27f33[3] ^ _0xdd96e6) >>> 0;
    const _0x12880 = (_0x77027f[_0x3312da * 2 + 1] ^ _0xb27f33[4] ^ Math.imul(_0xdd96e6, 3) >>> 0) >>> 0;
    const _0xe180fe = (_0x78e417 >>> _0x9c1e11 | _0x78e417 << 32 - _0x9c1e11) >>> 0;
    const _0xdd4799 = (_0x12880 << _0x9c1e11 | _0x12880 >>> 32 - _0x9c1e11) >>> 0;
    _0xc5878b.setUint32(0, _0xe180fe, false);
    _0xc5878b.setUint32(4, _0xdd4799, false);
    const _0xbb0ebf = _0xc5878b.getFloat64(0, false);
    _0x92af64[_0x3312da] = _0xbb0ebf;
    _0x456b9f[_0x3312da] = 1;
    return _0xbb0ebf;
}
const _0xda007d = [
    'HqxF8970g6eZ9g==',
    '6IqSSH4SZgsi+w==',
    'LHyLXw==',
    'lMBSdiZgKFfCR6I=',
    '5ZaJMmUsB3muaw==',
    'NUe+FI3+',
    't8A=',
    '7Ik=',
    'wLE=',
    'JlpnUy9c+zo=',
    'WQg=',
    '6r40fBhG3W4='
];
const _0xd85031 = Object.create(null);
function _0x8cec8(_0x1d868d) {
    const _0x6d893f = _0x1d868d - 481;
    if (_0xd85031[_0x6d893f] !== void 0) {
        return _0xd85031[_0x6d893f];
    }
    const _0x483887 = _0xda007d[_0x6d893f];
    let _0x92ed96;
    if (typeof Buffer !== 'undefined') {
        _0x92ed96 = Buffer.from(_0x483887, String.fromCharCode(32 ^ 66, 35 ^ 66, 49 ^ 66, 39 ^ 66, 116 ^ 66, 118 ^ 66));
    } else {
        const _0xcd1dac = atob(_0x483887);
        _0x92ed96 = new Uint8Array(_0xcd1dac.length);
        for (let _0x118d19 = 0; _0x118d19 < _0xcd1dac.length; _0x118d19++) {
            _0x92ed96[_0x118d19] = _0xcd1dac.charCodeAt(_0x118d19);
        }
    }
    const _0xbeffce = 222 + _0x6d893f * 5 & 255;
    const _0x2c64f = new Uint8Array(_0x92ed96.length - 1);
    let _0x5e14ef = _0x92ed96[0];
    for (let _0x118d19 = 0; _0x118d19 < _0x2c64f.length; _0x118d19++) {
        const _0x94da43 = _0x92ed96[_0x118d19 + 1];
        const _0xfd57de = _0x94da43 ^ _0x5e14ef + _0xbeffce + _0x118d19 * 33 & 255;
        _0x2c64f[_0x118d19] = _0xfd57de;
        _0x5e14ef = _0xfd57de + _0x94da43 + 17 & 255;
    }
    const _0xc2249e = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0x2c64f) : Buffer.from(_0x2c64f).toString(String.fromCharCode(106 ^ 31, 107 ^ 31, 121 ^ 31, 39 ^ 31));
    _0xd85031[_0x6d893f] = _0xc2249e;
    return _0xc2249e;
}
function _0xc79689() {
    let _0xcf661b;
    let _0xddf994;
    let _0x147ce9;
    let _0x10c902;
    let _0x46ec7f;
    let _0x8c76fe;
    let _0x994057;
    let _0x2e84e9;
    let _0xf46650;
    let _0xb8ff1f;
    let _0x10b515;
    let _0xd8f230;
    let _0x3d5f2c;
    function _0x4d0abd(_0x1363bf) {
        const _0xaa7d13 = performance.now();
        _0xd8f230 += _0x1363bf;
        _0xbf73f(_0xddf994, _0x1363bf, _0xb8ff1f, _0x10b515);
        _0x2e84e9.position.set(_0xddf994._0x7cf453, _0xddf994._0x1c0fb3, 0);
        _0x994057.uniforms.uTime.value = _0xd8f230;
        _0x994057.uniforms.uDanger.value = 1 - _0xddf994._0x35d4e5 / 100;
        _0xf46650._0xe96333(_0xddf994._0x2401d3, _0xd8f230);
        _0x46ec7f.render(_0x147ce9, _0x10c902);
        _0x3d5f2c.push(performance.now() - _0xaa7d13);
        if (_0x3d5f2c.length > 240) {
            _0x3d5f2c.shift();
        }
    }
    let _0x43871d;
    let _0xe62347;
    function _0x2fd215(_0x7116a5) {
        let _0x73cd9;
        let _$st9540ed = 3238;
        while (_$st9540ed !== 24746) {
            switch (_$st9540ed) {
            case 41775:
                if (_0x247bba * (_0x247bba + 1) * (_0x247bba + 2) % 6 === 0 && _0xcf661b) {
                    _0xcf661b.textContent = `HP ${ _0xddf994._0x35d4e5 } | SHD ${ _0xddf994._0x6444c6 } | SCORE ${ _0xddf994.score } | W${ _0xddf994._0x8cf146 } | ${ _0xddf994._0xdb8fa4 } | ${ _0xddf994._0x793c03 }`;
                }
                _$st9540ed ^= 6998;
                break;
            case 25156:
                _0x43871d = _0x7116a5;
                _$st9540ed ^= 56286;
                break;
            case 47225:
                _0xe62347 = requestAnimationFrame(_0x2fd215);
                _$st9540ed ^= 55507;
                break;
            case 47514:
                _0x4d0abd(_0x73cd9);
                _$st9540ed ^= 6837;
                break;
            case 3238:
                _0x73cd9 = Math.min(_0x59aa6f(851), (_0x7116a5 - _0x43871d) / ((_0xb27f33[1] ^ 1155) + 2 * (_0xb27f33[1] & 1155) - 20165));
                _$st9540ed ^= 28386;
                break;
            case 20763:
                _$st9540ed ^= 59521;
                break;
            }
        }
    }
    let _0xf2f967;
    let _$stc01377 = 3329;
    while (_$stc01377 !== 16165) {
        switch (_$stc01377) {
        case 24454:
            _0x8c76fe = new DirectionalLight((_0xb27f33[3] ^ 813932882) >>> 0, _0x59aa6f(849));
            _$stc01377 ^= 21762;
            break;
        case 37294:
            document.body.appendChild(_0x46ec7f.domElement);
            _$stc01377 ^= 52776;
            break;
        case 35688:
            window.__ORBITAL_BENCH__ = _0xf2f967;
            _$stc01377 ^= 13621;
            break;
        case 48733:
            _0xe62347 = requestAnimationFrame(_0x2fd215);
            _$stc01377 ^= 33144;
            break;
        case 23437:
            _0x147ce9 = new Scene();
            _$stc01377 ^= 21929;
            break;
        case 2692:
            _0x8c76fe.position.set((_0xb27f33[1] ^ 11835) - 2 * (~_0xb27f33[1] & 11835) - 8169, (_0xb27f33[1] ^ 8299) + 2 * (_0xb27f33[1] & 8299) - 28299, 2 * (_0xb27f33[1] | 13980) - (_0xb27f33[1] ^ 13980) - 33982);
            _$stc01377 ^= 49084;
            break;
        case 57415:
            _0x10c902.position.set(0, _0x59aa6f(848), (_0xb27f33[2] ^ 753) - 2 * (~_0xb27f33[2] & 753) - 1216);
            _$stc01377 ^= 64981;
            break;
        case 16791:
            _0x147ce9.add(_0xf46650.mesh);
            _$stc01377 ^= 14481;
            break;
        case 24958:
            _0x10b515 = 0;
            _$stc01377 ^= 32322;
            break;
        case 21211:
            _$stc01377 ^= 40501;
            break;
        case 3620:
            _0x147ce9.background = new Color((_0xb27f33[0] ^ 11679) + 2 * (_0xb27f33[0] & 11679) + 285929);
            _$stc01377 ^= 55772;
            break;
        case 30982:
            _0xb8ff1f = 0;
            _$stc01377 ^= 6264;
            break;
        case 15268:
            _0x43871d = performance.now();
            _$stc01377 ^= 32412;
            break;
        case 10016:
            _0x46ec7f.setSize(window.innerWidth, window.innerHeight);
            _$stc01377 ^= 46734;
            break;
        case 7996:
            window.addEventListener(_0x8cec8(490), _0x3b552a => {
                let _$st9fd653 = 27654;
                while (_$st9fd653 !== 29721) {
                    switch (_$st9fd653) {
                    case 27654:
                        if ((7 * (_0x247bba * _0x247bba) - 1) % 7 !== 0 && (_0x3b552a.key === _0x8cec8(485) || _0x3b552a.key === _0x8cec8(491))) {
                            _0xb8ff1f = -1;
                        }
                        _$st9fd653 ^= 42835;
                        break;
                    case 17425:
                        _$st9fd653 ^= 3763;
                        break;
                    case 52053:
                        if ((7 * (_0x247bba * _0x247bba) - 1) % 7 !== 0 && (_0x3b552a.key === _0x8cec8(484) || _0x3b552a.key === _0x8cec8(488))) {
                            _0xb8ff1f = 1;
                        }
                        _$st9fd653 ^= 58251;
                        break;
                    case 10462:
                        if (_0x247bba * (_0x247bba + 1) * (_0x247bba + 2) % 6 === 0 && (_0x3b552a.key === _0x8cec8(492) || _0x3b552a.key === _0x8cec8(489))) {
                            _0x10b515 = 1;
                        }
                        _$st9fd653 ^= 25212;
                        break;
                    case 19106:
                        if (((_0x247bba | 1) & 1) === 1 && (_0x3b552a.key === _0x8cec8(482) || _0x3b552a.key === _0x8cec8(487))) {
                            _0x10b515 = -1;
                        }
                        _$st9fd653 ^= 16059;
                        break;
                    }
                }
            });
            _$stc01377 ^= 54226;
            break;
        case 52462:
            window.addEventListener(_0x8cec8(486), () => {
                let _$stffe0d9 = 1369;
                while (_$stffe0d9 !== 37289) {
                    switch (_$stffe0d9) {
                    case 47058:
                        _0x10b515 = 0;
                        _$stffe0d9 ^= 9851;
                        break;
                    case 1369:
                        _0xb8ff1f = 0;
                        _$stffe0d9 ^= 45707;
                        break;
                    case 50978:
                        _$stffe0d9 ^= 49787;
                        break;
                    }
                }
            });
            _$stc01377 ^= 12480;
            break;
        case 7570:
            _0x10c902.lookAt(0, 0, -(2 * (_0xb27f33[1] | 9478) - (_0xb27f33[1] ^ 9478) - 29478));
            _$stc01377 ^= 61094;
            break;
        case 39878:
            _0x147ce9.add(new AmbientLight((_0xb27f33[4] ^ 325704383) >>> 0, _0x59aa6f(852)));
            _$stc01377 ^= 36848;
            break;
        case 5174:
            _0x994057 = _0x93683e();
            _$stc01377 ^= 21672;
            break;
        case 45828:
            _0xf46650 = _0x98a389(_0xddf994._0x2401d3.length);
            _$stc01377 ^= 62099;
            break;
        case 9879:
            _0xf2f967 = {
                ready: true,
                webglError: null,
                frameTimesMs: _0x3d5f2c,
                runFrames(_0x14eb37) {
                    let _0x22b4b;
                    let _0xc10b00;
                    let _$steca1f4 = 35357;
                    while (_$steca1f4 !== 61760) {
                        switch (_$steca1f4) {
                        case 56461:
                            _0xd8f230 = 0;
                            _$steca1f4 ^= 2010;
                            break;
                        case 3291:
                            _$steca1f4 ^= 34502;
                            break;
                        case 35357:
                            cancelAnimationFrame(_0xe62347);
                            _$steca1f4 ^= 14972;
                            break;
                        case 43239:
                            for (let _0x963596 = 0; _0x963596 < _0x14eb37; _0x963596++) {
                                const _0x28e968 = performance.now();
                                _0x4d0abd(1 / ((_0xb27f33[2] | 7002) + (_0xb27f33[2] & 7002) - 8920));
                                _0x22b4b.push(performance.now() - _0x28e968);
                            }
                            _$steca1f4 ^= 36248;
                            break;
                        case 44333:
                            return {
                                avgFrameMs: _0xc10b00,
                                score: _0xddf994.score,
                                signature: _0xddf994._0x793c03,
                                token: _0xddf994._0xdb8fa4
                            };
                        case 9599:
                            _0xc10b00 = _0x22b4b.reduce((_0x567dd9, _0xe22e19) => _0x567dd9 + _0xe22e19, 0) / Math.max(1, _0x22b4b.length);
                            _$steca1f4 ^= 34898;
                            break;
                        case 28058:
                            _0x10b515 = 0;
                            _$steca1f4 ^= 40609;
                            break;
                        case 45153:
                            _0xddf994 = _0x19cbde(_0x8cec8(481), (_0xb27f33[2] | 3375) + (_0xb27f33[2] & 3375) - 4753);
                            _$steca1f4 ^= 27884;
                            break;
                        case 56151:
                            _0xb8ff1f = 0;
                            _$steca1f4 ^= 46797;
                            break;
                        case 62267:
                            _0x22b4b = [];
                            _$steca1f4 ^= 23516;
                            break;
                        }
                    }
                }
            };
            _$stc01377 ^= 44543;
            break;
        case 62260:
            _0x46ec7f = new WebGLRenderer({ antialias: true });
            _$stc01377 ^= 54292;
            break;
        case 3329:
            _0xcf661b = document.getElementById(_0x8cec8(483));
            _$stc01377 ^= 46214;
            break;
        case 47495:
            _0xddf994 = _0x19cbde(_0x8cec8(481), (_0xb27f33[1] ^ 10967) + 2 * (_0xb27f33[1] & 10967) - 30377);
            _$stc01377 ^= 57866;
            break;
        case 64558:
            _0xd8f230 = 0;
            _$stc01377 ^= 39176;
            break;
        case 25894:
            _0x3d5f2c = [];
            _$stc01377 ^= 24194;
            break;
        case 46392:
            _0x147ce9.add(_0x8c76fe);
            _$stc01377 ^= 12030;
            break;
        case 55288:
            _0x10c902 = new PerspectiveCamera(2 * (_0xb27f33[2] | 10484) - (_0xb27f33[2] ^ 10484) - 12397, window.innerWidth / window.innerHeight, _0x59aa6f(850), (_0xb27f33[2] | 15500) + (_0xb27f33[2] & 15500) - 17278);
            _$stc01377 ^= 14271;
            break;
        case 16542:
            _0x2e84e9 = new Mesh(new OctahedronGeometry(_0x59aa6f(853), 1), _0x994057);
            _$stc01377 ^= 5415;
            break;
        case 21945:
            _0x147ce9.add(_0x2e84e9);
            _$stc01377 ^= 59069;
            break;
        case 17720:
            _0xe62347 = 0;
            _$stc01377 ^= 25519;
            break;
        }
    }
}
_0xc79689();