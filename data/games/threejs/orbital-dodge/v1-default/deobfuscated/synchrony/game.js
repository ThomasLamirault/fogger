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
function _0x8b4f89(_0x48ec95, _0x4f82a7, _0xce722e, _0x25da05, _0xa4da45) {
    let _0xf56ad;
    if (typeof Buffer !== 'undefined') {
        _0xf56ad = Buffer.from(_0x48ec95, 'base64');
    } else {
        const _0x72de54 = atob(_0x48ec95);
        _0xf56ad = new Uint8Array(_0x72de54.length);
        for (let _0xe41ff7 = 0; _0xe41ff7 < _0x72de54.length; _0xe41ff7++) {
            _0xf56ad[_0xe41ff7] = _0x72de54.charCodeAt(_0xe41ff7);
        }
    }
    const _0xa60931 = new Uint8Array(_0xf56ad.length);
    let _0x829026 = _0x4f82a7 & 255;
    for (let _0xe41ff7 = 0; _0xe41ff7 < _0xf56ad.length; _0xe41ff7++) {
        const _0x79d6ee = _0xf56ad[_0xe41ff7] ^ _0x829026;
        _0xa60931[_0xe41ff7] = _0x79d6ee;
        _0x829026 = Math.imul(_0x829026 ^ _0x79d6ee, _0xce722e) + (_0xe41ff7 & 31) + 1 & 255;
    }
    const _0x87fdf1 = (_0xa60931[0] << 24 | _0xa60931[1] << 16 | _0xa60931[2] << 8 | _0xa60931[3]) >>> 0;
    let _0x410e73 = (1378727272 ^ 4240401915) >>> 0;
    const _0x4724aa = (913121106 ^ 4240401915) >>> 0;
    for (let _0xe41ff7 = 4; _0xe41ff7 < _0xa60931.length; _0xe41ff7++) {
        _0x410e73 ^= _0xa60931[_0xe41ff7];
        _0x410e73 = Math.imul(_0x410e73, _0x4724aa);
    }
    if (_0x410e73 >>> 0 !== _0x87fdf1) {
        throw new Error('E_CHK');
    }
    let _0x64587c = 4;
    const _0xf1aac0 = () => {
        const _0x669f99 = _0xa60931[_0x64587c] << 8 | _0xa60931[_0x64587c + 1];
        _0x64587c += 2;
        return _0x669f99;
    };
    const _0x1275d6 = _0xf1aac0();
    const _0x2ff8e8 = _0xf1aac0();
    const _0x9e007c = new Array(_0x2ff8e8);
    const _0x87c8cc = new DataView(_0xa60931.buffer, _0xa60931.byteOffset, _0xa60931.byteLength);
    const _0x9d9391 = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
    for (let _0xe41ff7 = 0; _0xe41ff7 < _0x2ff8e8; _0xe41ff7++) {
        const _0x84e7bf = _0xa60931[_0x64587c++];
        if (_0x84e7bf === 0) {
            _0x9e007c[_0xe41ff7] = void 0;
        } else {
            if (_0x84e7bf === 1) {
                _0x9e007c[_0xe41ff7] = null;
            } else {
                if (_0x84e7bf === 2) {
                    _0x9e007c[_0xe41ff7] = false;
                } else {
                    if (_0x84e7bf === 3) {
                        _0x9e007c[_0xe41ff7] = true;
                    } else {
                        if (_0x84e7bf === 4) {
                            _0x9e007c[_0xe41ff7] = _0x87c8cc.getFloat64(_0x64587c, false);
                            _0x64587c += 8;
                        } else {
                            if (_0x84e7bf === 5) {
                                const _0x7371aa = _0xf1aac0();
                                const _0x2cfa04 = _0xa60931.subarray(_0x64587c, _0x64587c + _0x7371aa);
                                _0x64587c += _0x7371aa;
                                _0x9e007c[_0xe41ff7] = _0x9d9391 ? _0x9d9391.decode(_0x2cfa04) : Buffer.from(_0x2cfa04).toString('utf8');
                            }
                        }
                    }
                }
            }
        }
    }
    const _0x64560a = _0xf1aac0();
    const _0xa4c97a = _0xa60931.subarray(_0x64587c, _0x64587c + _0x64560a);
    const _0x7cab62 = new Array(_0x1275d6);
    for (let _0xe41ff7 = 0; _0xe41ff7 < _0xa4da45.length && _0xe41ff7 < _0x1275d6; _0xe41ff7++) {
        _0x7cab62[_0xe41ff7] = _0xa4da45[_0xe41ff7];
    }
    const _0x158305 = [];
    const _0x89c186 = [];
    let _0x77ac88 = 0;
    const _0xfc0907 = () => {
        const _0x669f99 = _0xa4c97a[_0x77ac88] << 8 | _0xa4c97a[_0x77ac88 + 1];
        _0x77ac88 += 2;
        return _0x669f99;
    };
    while (_0x77ac88 < _0xa4c97a.length) {
        try {
            const _0x2b120d = (_0xa4c97a[_0x77ac88] ^ 133 + Math.imul(_0x77ac88, 11) & 255) & 255;
            _0x77ac88++;
            switch (_0x2b120d) {
            case 9: {
                    _0x158305.push(_0x158305[_0x158305.length - 1]);
                    break;
                }
            case 3: {
                    const _0xfb53d6 = _0xfc0907();
                    const _0x669f99 = _0x158305.pop();
                    if (_0x669f99 !== null && _0x669f99 !== void 0) {
                        _0x77ac88 = _0xfb53d6;
                    }
                    break;
                }
            case 16: {
                    _0x158305.push(_0x7cab62[_0xfc0907()]);
                    break;
                }
            case 22: {
                    const _0x4724aa2 = _0xfc0907();
                    const _0xf56665 = new Array(_0x4724aa2);
                    for (let _0xe41ff7 = _0x4724aa2 - 1; _0xe41ff7 >= 0; _0xe41ff7--) {
                        _0xf56665[_0xe41ff7] = _0x158305.pop();
                    }
                    const _0x6cbd8e = _0x158305.pop();
                    _0x158305.push(_0x6cbd8e.apply(void 0, _0xf56665));
                    break;
                }
            case 14: {
                    const _0x4724aa2 = _0xfc0907();
                    const _0xf56665 = new Array(_0x4724aa2);
                    for (let _0xe41ff7 = _0x4724aa2 - 1; _0xe41ff7 >= 0; _0xe41ff7--) {
                        _0xf56665[_0xe41ff7] = _0x158305.pop();
                    }
                    const _0x6cbd8e = _0x158305.pop();
                    _0x158305.push(new _0x6cbd8e(..._0xf56665));
                    break;
                }
            case 5: {
                    _0x7cab62[_0xfc0907()] = _0x158305[_0x158305.length - 1];
                    break;
                }
            case 18: {
                    _0x158305.push(void 0);
                    break;
                }
            case 23: {
                    _0x158305.pop();
                    break;
                }
            case 11: {
                    throw _0x158305.pop();
                }
            case 2: {
                    _0x158305.push(true);
                    break;
                }
            case 27: {
                    const _0x669f99 = _0x158305.pop();
                    const _0xe9cd2f = _0x158305.pop();
                    const _0xf8d8a0 = _0x158305.pop();
                    ;
                    _0x158305.push(_0x669f99);
                    break;
                }
            case 8: {
                    _0x158305.push(_0x9e007c[_0xfc0907()]);
                    break;
                }
            case 28: {
                    _0x25da05[_0xfc0907()][1](_0x158305[_0x158305.length - 1]);
                    break;
                }
            case 26: {
                    _0x89c186.pop();
                    break;
                }
            case 10: {
                    const _0x4724aa2 = _0xfc0907();
                    const _0xf56665 = new Array(_0x4724aa2);
                    for (let _0xe41ff7 = _0x4724aa2 - 1; _0xe41ff7 >= 0; _0xe41ff7--) {
                        _0xf56665[_0xe41ff7] = _0x158305.pop();
                    }
                    const _0xe9cd2f = _0x158305.pop();
                    const _0xf8d8a0 = _0x158305.pop();
                    _0x158305.push(_0xf8d8a0[_0xe9cd2f].apply(_0xf8d8a0, _0xf56665));
                    break;
                }
            case 13: {
                    _0x158305.push(null);
                    break;
                }
            case 15: {
                    _0x158305.push(_0x25da05[_0xfc0907()][0]());
                    break;
                }
            case 25: {
                    const _0x9c2289 = _0xa4c97a[_0x77ac88++];
                    const _0xb847a5 = _0x158305.pop();
                    const _0xd6a4d2 = _0x158305.pop();
                    let _0x1e62;
                    switch (_0x9c2289) {
                    case 16:
                        _0x1e62 = _0xd6a4d2 !== _0xb847a5;
                        break;
                    case 15:
                        _0x1e62 = _0xd6a4d2 % _0xb847a5;
                        break;
                    case 18:
                        _0x1e62 = _0xd6a4d2 < _0xb847a5;
                        break;
                    case 24:
                        _0x1e62 = _0xd6a4d2 > _0xb847a5;
                        break;
                    case 23:
                        _0x1e62 = _0xd6a4d2 >> _0xb847a5;
                        break;
                    case 26:
                        _0x1e62 = _0xd6a4d2 * _0xb847a5;
                        break;
                    case 19:
                        _0x1e62 = _0xd6a4d2 instanceof _0xb847a5;
                        break;
                    case 21:
                        _0x1e62 = _0xd6a4d2 / _0xb847a5;
                        break;
                    case 31:
                        _0x1e62 = _0xd6a4d2 ^ _0xb847a5;
                        break;
                    case 28:
                        _0x1e62 = _0xd6a4d2 === _0xb847a5;
                        break;
                    case 11:
                        _0x1e62 = _0xd6a4d2 | _0xb847a5;
                        break;
                    case 29:
                        _0x1e62 = _0xd6a4d2 != _0xb847a5;
                        break;
                    case 25:
                        _0x1e62 = _0xd6a4d2 & _0xb847a5;
                        break;
                    case 30:
                        _0x1e62 = _0xd6a4d2 ** _0xb847a5;
                        break;
                    case 14:
                        _0x1e62 = _0xd6a4d2 in _0xb847a5;
                        break;
                    case 22:
                        _0x1e62 = _0xd6a4d2 >= _0xb847a5;
                        break;
                    case 27:
                        _0x1e62 = _0xd6a4d2 == _0xb847a5;
                        break;
                    case 32:
                        _0x1e62 = _0xd6a4d2 << _0xb847a5;
                        break;
                    case 20:
                        _0x1e62 = _0xd6a4d2 + _0xb847a5;
                        break;
                    case 13:
                        _0x1e62 = _0xd6a4d2 - _0xb847a5;
                        break;
                    case 17:
                        _0x1e62 = _0xd6a4d2 >>> _0xb847a5;
                        break;
                    case 12:
                        _0x1e62 = _0xd6a4d2 <= _0xb847a5;
                        break;
                    }
                    _0x158305.push(_0x1e62);
                    break;
                }
            case 6: {
                    const _0x4724aa2 = _0xfc0907();
                    const _0xf8d8a0 = { _0xe9cd2f: _0x669f99 };
                    const _0xf56665 = new Array(_0x4724aa2);
                    for (let _0xe41ff7 = _0x4724aa2 - 1; _0xe41ff7 >= 0; _0xe41ff7--) {
                        const _0x669f99 = _0x158305.pop();
                        const _0xe9cd2f = _0x158305.pop();
                        _0xf56665[_0xe41ff7] = [
                            _0xe9cd2f,
                            _0x669f99
                        ];
                    }
                    for (let _0xe41ff7 = 0; _0xe41ff7 < _0x4724aa2; _0xe41ff7++) {
                        _0xf8d8a0[_0xf56665[_0xe41ff7][0]] = _0xf56665[_0xe41ff7][1];
                    }
                    _0x158305.push(_0xf8d8a0);
                    break;
                }
            case 1: {
                    const _0x9c2289 = _0xa4c97a[_0x77ac88++];
                    const _0xd6a4d2 = _0x158305.pop();
                    let _0x1e62;
                    switch (_0x9c2289) {
                    case 5:
                        _0x1e62 = -_0xd6a4d2;
                        break;
                    case 10:
                        _0x1e62 = typeof _0xd6a4d2;
                        break;
                    case 8:
                        _0x1e62 = +_0xd6a4d2;
                        break;
                    case 9:
                        _0x1e62 = ~_0xd6a4d2;
                        break;
                    case 7:
                        _0x1e62 = !_0xd6a4d2;
                        break;
                    case 6:
                        _0x1e62 = void _0xd6a4d2;
                        break;
                    }
                    _0x158305.push(_0x1e62);
                    break;
                }
            case 17: {
                    _0x77ac88 = _0xfc0907();
                    break;
                }
            case 20: {
                    _0x158305.push(false);
                    break;
                }
            case 19: {
                    _0x89c186.push([
                        _0xfc0907(),
                        _0x158305.length
                    ]);
                    break;
                }
            case 12: {
                    const _0xfb53d6 = _0xfc0907();
                    if (_0x158305.pop()) {
                        _0x77ac88 = _0xfb53d6;
                    }
                    break;
                }
            case 21: {
                    const _0xfb53d6 = _0xfc0907();
                    if (!_0x158305.pop()) {
                        _0x77ac88 = _0xfb53d6;
                    }
                    break;
                }
            case 24: {
                    const _0x4724aa2 = _0xfc0907();
                    const _0xf56665 = new Array(_0x4724aa2);
                    for (let _0xe41ff7 = _0x4724aa2 - 1; _0xe41ff7 >= 0; _0xe41ff7--) {
                        _0xf56665[_0xe41ff7] = _0x158305.pop();
                    }
                    _0x158305.push(_0xf56665);
                    break;
                }
            case 7: {
                    const _0xe9cd2f = _0x158305.pop();
                    const _0xf8d8a0 = _0x158305.pop();
                    _0x158305.push(_0xf8d8a0[_0xe9cd2f]);
                    break;
                }
            case 4: {
                    return _0x158305.pop();
                }
            default:
                throw new Error('E_OP');
            }
        } catch (_0x426814) {
            if (_0x89c186.length > 0) {
                const _0x4e0129 = _0x89c186.pop();
                _0x158305.length = _0x4e0129[1];
                _0x158305.push(_0x426814);
                _0x77ac88 = _0x4e0129[0];
            } else {
                throw _0x426814;
            }
        }
    }
    return void 0;
}
const _0x2c21f5 = function (_0x6ecb3d, _0x5ed92f) {
    const _0x73904c = [];
    for (let _0xc82f91 = 0; _0xc82f91 < _0x6ecb3d.length; _0xc82f91++) {
        _0x73904c.push((_0x6ecb3d[_0xc82f91] ^ _0x5ed92f) >>> 0);
    }
    return _0x73904c;
}([
    254090570,
    254094929,
    254102463,
    472410904,
    1954102522
], 254083445);
const _0x69eacd = [
    'BQA=',
    'k/I=',
    'EAnk6ei8/aC0Q98B',
    'IyGFAJLFjexq8hLdOaY9TBZ1yVziBdUsvrxIKy8AKGeP',
    'LD++qA=='
];
const _0xe999cf = Object.create(null);
function _0xf58eb0(_0xe52f00) {
    const _0x5f513a = _0xe52f00 - 543;
    if (_0xe999cf[_0x5f513a] !== void 0) {
        return _0xe999cf[_0x5f513a];
    }
    const _0x24fa85 = _0x69eacd[_0x5f513a];
    let _0xe9a822;
    if (typeof Buffer !== 'undefined') {
        _0xe9a822 = Buffer.from(_0x24fa85, 'base64');
    } else {
        const _0x2d4400 = atob(_0x24fa85);
        _0xe9a822 = new Uint8Array(_0x2d4400.length);
        for (let _0xb58caa = 0; _0xb58caa < _0x2d4400.length; _0xb58caa++) {
            _0xe9a822[_0xb58caa] = _0x2d4400.charCodeAt(_0xb58caa);
        }
    }
    const _0xd980bb = 40 + _0x5f513a * 7 & 255;
    const _0xe84a90 = new Uint8Array(_0xe9a822.length - 1);
    let _0xde1d9b = _0xe9a822[0];
    for (let _0xb58caa = 0; _0xb58caa < _0xe84a90.length; _0xb58caa++) {
        const _0x49ae0a = _0xe9a822[_0xb58caa + 1];
        const _0xa2ac83 = _0x49ae0a ^ _0xde1d9b + _0xd980bb + _0xb58caa * 23 & 255;
        _0xe84a90[_0xb58caa] = _0xa2ac83;
        _0xde1d9b = _0xa2ac83 + _0x49ae0a + 17 & 255;
    }
    const _0x5afd8 = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0xe84a90) : Buffer.from(_0xe84a90).toString('utf8');
    _0xe999cf[_0x5f513a] = _0x5afd8;
    return _0x5afd8;
}
const _0xbbb1d4 = [
    2 * (_0x2c21f5[1] | 1329) - (_0x2c21f5[1] ^ 1329) - 13378,
    2 * (_0x2c21f5[2] | 14823) - (_0x2c21f5[2] ^ 14823) - 33926,
    (_0x2c21f5[0] ^ 9304) - 2 * (~_0x2c21f5[0] & 9304) + 2144,
    2 * (_0x2c21f5[1] | 3715) - (_0x2c21f5[1] ^ 3715) - 15676
];
const _0xd00d2f = _0xf58eb0(545);
const _0x9b667e = _0xf58eb0(546);
function _0xfc82ea(_0x610de7, _0x9e0d9e, _0xddb3a6) {
    return _0x8b4f89('pGdKIQNlQfyIvvyPXVC+ER/WvGopDIrN645Ik+lUShWrtgxzscXdyn5LH8zEiRTadlsX3LhZncqgecF64nsH+CjZSdpq24vYcCMnxMhFacYOgz0eth/XIPgkdmN1Lf9n7dyi4Yna7JvN3K4ZU6L9sp4zP7Tk8YiAGAE5AloHt6jjvgR/ZUDCxSqg6mHLoqznSTvZGjobWxx44ZWMkI0xDtJrt/l2j1eQeJGc7/XMrVGrtLdSZVQC7bBp0WryaxeoqZsH3KhdSduNFAakjFKI5pgNodI1A3MElAW1Ahr0M0xULXUukvPyVVMWtNcVnLIdawbMxy2IjBZXorjKkst8I12rTDes1K3YMNvLoGxFacaACAPW/tbWGPyHkadMUe7ai4dBrNgsKh2LdlQ3cz6QewEvyEsrYdXiOz6cnke2LPgxQfvPAfgOvCDktM3nGS2CzlMf0vwVoZEbQUoRKcc3yK30iGLKcuOEAx/SFqx0F3Le+60SgswtishYyVHrkf2YiH8VjjKQ+S6e5KYkgazrgbuk2DqGBJLEoZiG1FxB+IJz7tDlvyZGmG08SOy8iIdMOfgZhBAAqY5IDszP1MlzGTIP2W0ogaUActcTxgbB3REWawfmDt7u87mNHr307KZSGrYWKg4TUxSxeJbaZmQqJa4jTS+UATmdEJZEVxyBv5X+w5M3tNy+Kz1hm923LAycccBUiIevR7M3I1YOzy6z7vJKo8BGBILFfksZowANr7u+8nrYPFn6XV0LPF+Tj3AkcRDyXrYCgt/lyXrRWs8f0iozUyD0LYmo0j+70IQGN8ha4CIhIiNFL+SlFfkqtgL2zrO/JU+rPWCk6mMYAn5rQz1nH6qar6EkZCVXgGilDbcjR6tGp06Lvho5Ywmqs9nbpfxdRn60JYLV7aKXVVqs441UPpWBGP7KUh5+R110JZrSXmmONo5veIWrvyzJZCrg9bzApO8KTEnF9KZ7ATwCLrsmnPGD+83AhAjhShWNLE6Cza4llyxq7CNWhvbm8Z3/ASPDoGZDI11ooYjM1MXpQERZfun2', 92, 31, [
        [() => _0x2c21f5],
        [() => _0xbbb1d4],
        [() => _0xf58eb0],
        [() => _0xd00d2f]
    ], [
        _0x610de7,
        _0x9e0d9e,
        _0xddb3a6
    ]);
}
function _0x634452(_0x99b3d, _0x909195, _0xb5cf67) {
    return _0x8b4f89('e7LOW+FEYuXvTT/C/Bfp6A43c5g8OcUaDjsS2S554QkQA3PIfOmFSk7r18jEQGjnQfjaSTc2lCNttIaFX5IcznhJIQqKC7eobX68r7WgbtW8bxpOWGlv4VvJSTry+1v8hBmR0EDFCWaSR99EsURqNSNmnNN5S9v0RHXtNlLbrc1b3tRPDQTi3GjhUWL6I2eAVE3NTvaP3xHra2fMk4LvWEpH08vxvxLTEsdNhU8X5ycBO4ekECW0XBxehUuKI3dwDfxm1p4VXTKiMqiiBKnOqc+bX4xpCrDnTYjZaO4hJcNPColWqJ31nNPClb3Xy858r6Alts/vf3MAtIaDzmBqRaCTZ7WBrDmO4VnxwpxJNHX5tHNTuUO23H9mrWy8wYR5j8/0U6nEfjm1Obk4SlO7YuTK2PoBPDxjZ8rllc+g+1HAQe6BZWjf8JgwcmkCHT1azFFijY/fo+wFHnTHZybxyIxAwppdPRxTzgu3ESKKFBkSz5piAmIHL0EMx3PvhosknMReVfbRYc5mX5pziyIoOJg03wFsm8KkOV1FmcUg/WIOItCzSPMXiM5H0OmRSlTazCW029fWvt8Ox2ZWNliDGcTJ7PeizSWq6RU9V+Jj+iSy0hCELz/ufkpWYPKY', 55, 39, [
        [() => Math],
        [() => _0x2c21f5]
    ], [
        _0x99b3d,
        _0x909195,
        _0xb5cf67
    ]);
}
function _0xd6307a(_0xd1a935, _0xb70ea4) {
    return _0x8b4f89('QexNC1E0cjiUVV2WJhev2PjdXV9dIPbRz8JsT4JtGc7CTys0cBWZNoKXKziQvZwFM3ZMJyUcmo/1TC5dp67lYsgV8P2Iye2HuRLrEB2q978tKXBXcRNrBDSFvUYGQ7PPD2roW4GM3lnW8aFyKjNzMCBOpp1frtj/FexDFa/maPfhLHb89j+/QMiBlV5KRvjX8aiqvX8PZ+hwKTmqxscWpaN2PKeVHIoJLcRm1d8mHJPdafGquitD6DCx84CcYcWCqueSQlJD2wQkAVGZd86w3ykwZ+RWDAJEhoLcG5mLT8iYKSHqbkcl6zV8bg1n2kQslis/zKit1aoFHeVert83pNymsuErMmTDWThH7EDNqa7Szdh2Tjc+yZf1zbb5F79ZgoStpM+uyBaid84oJAjxucJSgqF5htTiRgIVrt50SiZZBzNsQcfOqadF7YVQNojDWGCRHr5HAk0+VXfYG2HFgWrsmTJguQtUV1hyKn0LW49tDGZwJBd2mVWebQ+daPb46F7OpYTARvARgI5XxXAcBTN2vkX/ErotWtHO6HRJbBOlE4e870TrnVNH4DJr4BmzuSD4p7GO4sR0QUPwrQQ6te+Ky4K6G8gnBmz+/YCN6f8JU+q0AB4XoZpVZvGTIgBPRJslav5s+t6+O6denl9B1uI3gZpHJBmO4FFRUtoTq2JyH9YRZDNm2PCXEHZnxD2ur8UHRPM4lZ5q/cCWNpTdK00UvTrfHttyXfKo+Uwh9ApWZAIh+hWps/bkVncd6HUiH6Bit7JAxnLvkguikgtYYbcSooGTRm4Z12TJD4XA76i43hSHsuls0sZj5F7fPMV/BTRvoHnGktHN2/XOuCYoNLDRuUj86RvEbG2v1MpJBvnFlB7lTz7AYYvmdhGMm1b46Eq7LeZVn2CpRuA/2i9XcGwFNeQoLUVyKZc7uONSXELug5okABFSXNniQ/TIhaQLUPfKWYOtIBay8qWebCpE7d8av0PZ9TaVsudeRzWAiDaK1+Zdn12hfdhuHMgFS6zJJP3to3lXligg/sdj4CCop7lWYSYP9cmQuzaU8rozenRMDGXZuyL03ROOZtXfgjN9txKJLk/cAB/80tgZml73wA1DUkHLMV2RNKqwwK3X6W4Sr9sQ3BnG963U/YKzqKwDIT+7PLHIcQErNofodSYYsXSigJC987s8eXyJ2hGQB2j56TugYcM/RQ==', 151, 7, [
        [() => _0x2c21f5],
        [() => _0xf58eb0],
        [() => _0x9b667e]
    ], [
        _0xd1a935,
        _0xb70ea4
    ]);
}
const _0x2c9e79 = function (_0x13c1ba) {
    return (_0x13c1ba | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(824);
const _0xf599f = function (_0xaf17ea, _0x7d59f8) {
    const _0xdbb8d8 = [];
    for (let _0x118d37 = 0; _0x118d37 < _0xaf17ea.length; _0x118d37++) {
        _0xdbb8d8.push((_0xaf17ea[_0x118d37] ^ _0x7d59f8) >>> 0);
    }
    return _0xdbb8d8;
}([
    1376169178,
    1376159584,
    1376184720,
    1140423565,
    590214135
], 1376185823);
function _0x7f4c4f(_0x75ad1b, _0x6c8c9a = (_0xf599f[0] | 9863) + (_0xf599f[0] & 9863) - 26444) {
    let _0xb06028;
    let _0x719dab;
    let _$std72481 = 22339;
    while (_$std72481 !== 32397) {
        switch (_$std72481) {
        case 48062:
            _0x719dab = (_0xf599f[3] ^ 44567949) >>> 0;
            _$std72481 ^= 60219;
            break;
        case 35137:
            return {
                playerId: _0x75ad1b,
                playerX: 0,
                playerY: 0,
                hp: (_0xf599f[0] ^ 12088) - 2 * (~_0xf599f[0] & 12088) - 4457,
                shield: 2 * (_0xf599f[2] | 5520) - (_0xf599f[2] ^ 5520) - 6583,
                score: 0,
                wave: 1,
                ticks: 0,
                hits: 0,
                obstacles: _0xb06028,
                sessionToken: _0xd6307a(_0x75ad1b, 1),
                scoreSignature: _0xfc82ea(0, 0, 0)
            };
        case 22339:
            _0xb06028 = [];
            _$std72481 ^= 60669;
            break;
        case 20613:
            for (let _0xad15f0 = 0; _0xad15f0 < _0x6c8c9a; _0xad15f0++) {
                _0x719dab = Math.imul(_0x719dab, (_0xf599f[3] ^ 300347487) >>> 0) + ((_0xf599f[4] ^ 1296428407) >>> 0) >>> 0;
                const _0x147473 = (_0x719dab % ((_0xf599f[2] ^ 15855) - 2 * (~_0xf599f[2] & 15855) + 16752) / ((_0xf599f[1] | 11212) + (_0xf599f[1] & 11212) - 37539) - 1) * ((_0xf599f[0] ^ 15216) + 2 * (_0xf599f[0] & 15216) - 31847);
                _0x719dab = Math.imul(_0x719dab, (_0xf599f[3] ^ 300347487) >>> 0) + ((_0xf599f[3] ^ 764503309) >>> 0) >>> 0;
                const _0xfd12df = (_0x719dab % ((_0xf599f[1] ^ 7826) + 2 * (_0xf599f[1] & 7826) - 33153) / ((_0xf599f[0] ^ 5759) + 2 * (_0xf599f[0] & 5759) - 21404) - 1) * (2 * (_0xf599f[1] | 2150) - (_0xf599f[1] ^ 2150) - 29469);
                const _0xa5b1e5 = -((_0xf599f[2] | 12833) + (_0xf599f[2] & 12833) - 13926) - _0xad15f0 % ((_0xf599f[0] | 9930) + (_0xf599f[0] & 9930) - 26535) * 1.8;
                const _0xd83214 = 2 * (_0xf599f[1] | 14231) - (_0xf599f[1] ^ 14231) - 41551 + _0xad15f0 % ((_0xf599f[1] ^ 3929) - 2 * (~_0xf599f[1] & 3929) - 23389);
                _0xb06028.push({
                    x: _0x147473,
                    y: _0xfd12df,
                    z: _0xa5b1e5,
                    speed: _0xd83214
                });
            }
            _$std72481 ^= 55748;
            break;
        case 14764:
            _$std72481 ^= 26921;
            break;
        }
    }
}
function _0xf28fc(_0x1877a9, _0x23ba09, _0x47aa24, _0x5b562f) {
    let _0xc605e;
    let _$staf3e6c = 58423;
    while (_$staf3e6c !== 33279) {
        switch (_$staf3e6c) {
        case 63932:
            for (let _0x13aef3 = 0; _0x13aef3 < _0x1877a9.obstacles.length; _0x13aef3++) {
                const _0xd3f9bb = _0x1877a9.obstacles[_0x13aef3];
                _0xd3f9bb.z += _0xd3f9bb.speed * _0x23ba09;
                if ((_0x2c9e79 * (_0x2c9e79 + 1) & 1) === 0 && _0xd3f9bb.z > (_0xf599f[2] ^ 3353) + 2 * (_0xf599f[2] & 3353) - 4452) {
                    _0xd3f9bb.z = -((_0xf599f[1] ^ 2717) - 2 * (~_0xf599f[1] & 2717) - 24538);
                    _0x1877a9.score += 2 * (_0xf599f[1] | 7871) - (_0xf599f[1] ^ 7871) - 35188;
                }
                const _0x8da8e = _0xd3f9bb.x - _0x1877a9.playerX;
                const _0xcb0110 = _0xd3f9bb.y - _0x1877a9.playerY;
                const _0x72e282 = _0xd3f9bb.z;
                const _0xdc6107 = Math.sqrt(_0x8da8e * _0x8da8e + _0xcb0110 * _0xcb0110 + _0x72e282 * _0x72e282);
                if ((7 * (_0x2c9e79 * _0x2c9e79) - 1) % 7 !== 0 && _0xdc6107 < 1.65) {
                    const _0xfa05c = _0x634452(_0xdc6107, _0xd3f9bb.speed, _0x1877a9.shield);
                    if (_0x2c9e79 * (_0x2c9e79 + 1) * (_0x2c9e79 + 2) % 6 === 0 && _0xfa05c > 0) {
                        _0x1877a9.hp = Math.max(0, _0x1877a9.hp - _0xfa05c);
                        _0x1877a9.shield = Math.max(0, _0x1877a9.shield - (2 * (_0xf599f[1] | 16056) - (_0xf599f[1] ^ 16056) - 43379));
                        _0x1877a9.hits += 1;
                        _0xd3f9bb.z = -(2 * (_0xf599f[0] | 1544) - (_0xf599f[0] ^ 1544) - 18117);
                    }
                }
            }
            _$staf3e6c ^= 20848;
            break;
        case 54271:
            _0x1877a9.scoreSignature = _0xfc82ea(_0x1877a9.score, _0x1877a9.ticks, _0x1877a9.hits);
            _$staf3e6c ^= 20992;
            break;
        case 37626:
            if ((_0x2c9e79 * (_0x2c9e79 + 1) & 1) === 0 && _0xc605e !== _0x1877a9.wave) {
                _0x1877a9.wave = _0xc605e;
                _0x1877a9.sessionToken = _0xd6307a(_0x1877a9.playerId, _0x1877a9.wave);
            }
            _$staf3e6c ^= 16645;
            break;
        case 24520:
            _0x1877a9.playerX = Math.max(-((_0xf599f[0] ^ 13196) + 2 * (_0xf599f[0] & 13196) - 29831), Math.min((_0xf599f[0] | 14315) + (_0xf599f[0] & 14315) - 30950, _0x1877a9.playerX + _0x47aa24 * (2 * (_0xf599f[1] | 6533) - (_0xf599f[1] ^ 6533) - 33851) * _0x23ba09));
            _$staf3e6c ^= 57859;
            break;
        case 34958:
            _$staf3e6c ^= 55110;
            break;
        case 48587:
            _0x1877a9.playerY = Math.max(-((_0xf599f[1] | 4849) + (_0xf599f[1] & 4849) - 32170), Math.min((_0xf599f[1] ^ 10351) - 2 * (~_0xf599f[1] & 10351) - 16970, _0x1877a9.playerY + _0x5b562f * (2 * (_0xf599f[0] | 8761) - (_0xf599f[0] ^ 8761) - 25397) * _0x23ba09));
            _$staf3e6c ^= 17527;
            break;
        case 58423:
            _0x1877a9.ticks += 1;
            _$staf3e6c ^= 48127;
            break;
        case 43212:
            _0xc605e = 1 + Math.floor(_0x1877a9.score / ((_0xf599f[0] ^ 11697) - 2 * (~_0xf599f[0] & 11697) - 4448));
            _$staf3e6c ^= 14902;
            break;
        }
    }
}
function _0xfdb4cf(_0x8dff9) {
    const _0x278676 = new IcosahedronGeometry(0.55, 0);
    const _0xc71a65 = new MeshStandardMaterial({
        color: 6583435,
        roughness: 0.65,
        metalness: 0.25
    });
    const _0xb98df9 = new InstancedMesh(_0x278676, _0xc71a65, _0x8dff9);
    const _0xd83e11 = new Object3D();
    function _0xe2ce37(_0xb89fff, _0x2656ce) {
        for (let _0x4e377b = 0; _0x4e377b < _0xb89fff.length; _0x4e377b++) {
            const _0x3b4fe9 = _0xb89fff[_0x4e377b];
            _0xd83e11.position.set(_0x3b4fe9.x, _0x3b4fe9.y, _0x3b4fe9.z);
            _0xd83e11.rotation.set(_0x2656ce * 0.7 + _0x4e377b * 0.1, _0x2656ce * 0.5 + _0x4e377b * 0.2, 0);
            _0xd83e11.updateMatrix();
            _0xb98df9.setMatrixAt(_0x4e377b, _0xd83e11.matrix);
        }
        _0xb98df9.instanceMatrix.needsUpdate = true;
    }
    return {
        mesh: _0xb98df9,
        updateInstances: _0xe2ce37
    };
}
const _0x19cbde = [
    'HU+MFX/ieNtBvtVMjy+eGmhYM4aqnZOUamkx+azjuMfI3XHCSacQd7PurvOF6n6V9Cb6HtysbgHbqtSMwD1VL9Mmshi06e/Xl9c3Zw7dP+RWxv6n25nfaITqJ84/oHuDNnMXWuMvQ0mrW4sNE4U0SXx9SUSi3jbbpjPrDHRFLYeav0vOP/ByIZYQ/O/r+sH1FXqX1zNrLTWH8Jagi8TBJUaUJZsf9sWIz3OzTKlS2SjeRNGxvpi+8ihMuCj/pklONzoxAl/LS+EbsGtWRVUhVhM8reg8Ftz/q+HR64ZEAzV8muljlizegStKBEzwZlernhTS8bXBnFxGf61Y6CPKHqAdluXMpYEDKvsfwjuWCLTOgRBT4lnJY7IkEqIWixt3E1nmDjXWG9b87F0loN+Y8Som5BDc5P6iH2hLBdfyN0hFqpo=',
    'mNcTYRZe41PMFnK6NJkHhBMgBKSBsXCKaX0S69Ov06/9n6COkHM/s3o6SVswIjVZBQTv4APgKUluCkcMTZvAp1aWMZQNk6YTXusUEVm1WD7JRk1DMj0MLlcKFPTw5o5jA5XGlqrT8I94ZWIxwsHPoZFfeAB76AbOHqBckPdj5C8UHl+xSt4hmhsmkOSB5oDP0zq4GY0U4KRRU8SanG/BOLsCrF4nUVhM+CimrxbqinZ5PNarp4qk6jxBroUskVs1nN2YtLyXfmZ1DLlBqdW95Mn+MFClLLQTixngn1kKIAwKZZUJL5sPwqcIRR8MARjiIKAzd38VzutG4x1jqdQPt2XeTj8hPhA7fZzRG6QlzjlcPWN5DDfOJsVMiQHiuc7F1HXQTPQ/tg69uHxDJFjtTu8dH90QuqQfovZr6lWO3x8cxBWqB962RQnM+C98kNIQqgu8LkcDWB8SDz30/cX687BabPB4gIjMLq49hXUs+plbZlJeqflgnz/xuUndiDsbDgBEXY2QAsTHy7Pq/druO0SgIbZNvQ=='
];
const _0xbf73f = Object.create(null);
function _0x98a389(_0x3c77b1) {
    const _0xbb6723 = _0x3c77b1 - 963;
    if (_0xbf73f[_0xbb6723] !== void 0) {
        return _0xbf73f[_0xbb6723];
    }
    const _0x5bbe4e = _0x19cbde[_0xbb6723];
    let _0x6a2be9;
    if (typeof Buffer !== 'undefined') {
        _0x6a2be9 = Buffer.from(_0x5bbe4e, 'base64');
    } else {
        const _0x90616a = atob(_0x5bbe4e);
        _0x6a2be9 = new Uint8Array(_0x90616a.length);
        for (let _0x412233 = 0; _0x412233 < _0x90616a.length; _0x412233++) {
            _0x6a2be9[_0x412233] = _0x90616a.charCodeAt(_0x412233);
        }
    }
    const _0xeb9e8c = 79 + _0xbb6723 * 13 & 255;
    const _0x75440f = new Uint8Array(_0x6a2be9.length - 1);
    let _0xd4a72b = _0x6a2be9[0];
    for (let _0x412233 = 0; _0x412233 < _0x75440f.length; _0x412233++) {
        const _0x793e12 = _0x6a2be9[_0x412233 + 1];
        const _0x401a34 = _0x793e12 ^ _0xd4a72b + _0xeb9e8c + _0x412233 * 19 & 255;
        _0x75440f[_0x412233] = _0x401a34;
        _0xd4a72b = _0x401a34 + _0x793e12 + 17 & 255;
    }
    const _0xa48116 = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0x75440f) : Buffer.from(_0x75440f).toString('utf8');
    _0xbf73f[_0xbb6723] = _0xa48116;
    return _0xa48116;
}
function _0x3358a8() {
    return {
        vertexShader: _0x98a389(963),
        fragmentShader: _0x98a389(964)
    };
}
function _0xb1828f() {
    let _0x88409;
    let _$st9fccb5 = 45649;
    while (_$st9fccb5 !== 16297) {
        switch (_$st9fccb5) {
        case 45649:
            _0x88409 = _0x3358a8();
            _$st9fccb5 ^= 57451;
            break;
        case 60465:
            _$st9fccb5 ^= 54168;
            break;
        case 21050:
            return new ShaderMaterial({
                transparent: true,
                uniforms: {
                    uTime: { value: 0 },
                    uDanger: { value: 0 }
                },
                vertexShader: _0x88409.vertexShader,
                fragmentShader: _0x88409.fragmentShader
            });
        }
    }
}
const _0xe4d874 = function (_0xaa4056) {
    return (_0xaa4056 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(189);
const _0x8ed3d = function (_0x8576ee, _0x97a1cc) {
    const _0x88800e = [];
    for (let _0x5d672c = 0; _0x5d672c < _0x8576ee.length; _0x5d672c++) {
        _0x88800e.push((_0x8576ee[_0x5d672c] ^ _0x97a1cc) >>> 0);
    }
    return _0x88800e;
}([
    1622578562,
    1622586843,
    1622583518,
    1969064907,
    445651730
], 1622581655);
const _0x93683e = [
    'vmlVZDJo',
    'j7bwtw==',
    'IRCIH3wIchA=',
    '0HRARC5YJHXnjw==',
    'EeU=',
    'erT6dOiI+3Y=',
    'rUQ=',
    'l0k=',
    'O6Q=',
    'xz4EXzcOYpOYjg==',
    'ohVS517bfMJSqg==',
    'BYPrS89flbZ5jnc='
];
const _0x247bba = Object.create(null);
function _0xb27f33(_0xe0206c) {
    const _0x58bd34 = _0xe0206c - 657;
    if (_0x247bba[_0x58bd34] !== void 0) {
        return _0x247bba[_0x58bd34];
    }
    const _0x9b178f = _0x93683e[_0x58bd34];
    let _0x8f6425;
    if (typeof Buffer !== 'undefined') {
        _0x8f6425 = Buffer.from(_0x9b178f, 'base64');
    } else {
        const _0x599daf = atob(_0x9b178f);
        _0x8f6425 = new Uint8Array(_0x599daf.length);
        for (let _0x4437bd = 0; _0x4437bd < _0x599daf.length; _0x4437bd++) {
            _0x8f6425[_0x4437bd] = _0x599daf.charCodeAt(_0x4437bd);
        }
    }
    const _0x5289a2 = 68 + _0x58bd34 * 11 & 255;
    const _0x43dbb6 = new Uint8Array(_0x8f6425.length - 1);
    let _0xcfd15a = _0x8f6425[0];
    for (let _0x4437bd = 0; _0x4437bd < _0x43dbb6.length; _0x4437bd++) {
        const _0x82e148 = _0x8f6425[_0x4437bd + 1];
        const _0xb6f54a = _0x82e148 ^ _0xcfd15a + _0x5289a2 + _0x4437bd * 7 & 255;
        _0x43dbb6[_0x4437bd] = _0xb6f54a;
        _0xcfd15a = _0xb6f54a + _0x82e148 + 17 & 255;
    }
    const _0x3be7a7 = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0x43dbb6) : Buffer.from(_0x43dbb6).toString('utf8');
    _0x247bba[_0x58bd34] = _0x3be7a7;
    return _0x3be7a7;
}
function _0xa0b0cb() {
    let _0xd682f;
    let _0x8e2ac4;
    let _0x45a4a4;
    let _0x282a5e;
    let _0x52b7cc;
    let _0x7ac1e3;
    let _0xf093be;
    let _0xd880b3;
    let _0xb5400f;
    let _0x754a7d;
    let _0xa54a10;
    let _0x5e2ed7;
    let _0x3b3274;
    function _0xee874a(_0x66a6d1) {
        const _0x262c19 = performance.now();
        _0x5e2ed7 += _0x66a6d1;
        _0xf28fc(_0x8e2ac4, _0x66a6d1, _0x754a7d, _0xa54a10);
        _0xd880b3.position.set(_0x8e2ac4.playerX, _0x8e2ac4.playerY, 0);
        _0xf093be.uniforms.uTime.value = _0x5e2ed7;
        _0xf093be.uniforms.uDanger.value = 1 - _0x8e2ac4.hp / 100;
        _0xb5400f.updateInstances(_0x8e2ac4.obstacles, _0x5e2ed7);
        _0x52b7cc.render(_0x45a4a4, _0x282a5e);
        _0x3b3274.push(performance.now() - _0x262c19);
        if (_0x3b3274.length > 240) {
            _0x3b3274.shift();
        }
    }
    let _0xa42645;
    let _0x5f6db7;
    function _0x9ce755(_0xa885e1) {
        let _0xceb9af;
        let _$st11cd9a = 48598;
        while (_$st11cd9a !== 21791) {
            switch (_$st11cd9a) {
            case 19909:
                _0xee874a(_0xceb9af);
                _$st11cd9a ^= 24004;
                break;
            case 4097:
                if ((7 * (_0xe4d874 * _0xe4d874) - 1) % 7 !== 0 && _0xd682f) {
                    _0xd682f.textContent = `HP ${ _0x8e2ac4.hp } | SHD ${ _0x8e2ac4.shield } | SCORE ${ _0x8e2ac4.score } | W${ _0x8e2ac4.wave } | ${ _0x8e2ac4.sessionToken } | ${ _0x8e2ac4.scoreSignature }`;
                }
                _$st11cd9a ^= 11206;
                break;
            case 34593:
                _$st11cd9a ^= 48358;
                break;
            case 48598:
                _0xceb9af = Math.min(0.05, (_0xa885e1 - _0xa42645) / ((_0x8ed3d[0] ^ 7947) - 2 * (~_0x8ed3d[0] & 7947) - 4386));
                _$st11cd9a ^= 38772;
                break;
            case 15303:
                _0x5f6db7 = requestAnimationFrame(_0x9ce755);
                _$st11cd9a ^= 28376;
                break;
            case 10914:
                _0xa42645 = _0xa885e1;
                _$st11cd9a ^= 26471;
                break;
            }
        }
    }
    let _0x18b865;
    let _$st7187df = 37594;
    while (_$st7187df !== 55288) {
        switch (_$st7187df) {
        case 3138:
            _0x282a5e.position.set(0, 2.5, (_0x8ed3d[1] ^ 1846) + 2 * (_0x8ed3d[1] & 1846) - 7033);
            _$st7187df ^= 15898;
            break;
        case 3791:
            _0xd880b3 = new Mesh(new OctahedronGeometry(0.8, 1), _0xf093be);
            _$st7187df ^= 19284;
            break;
        case 45276:
            document.body.appendChild(_0x52b7cc.domElement);
            _$st7187df ^= 34607;
            break;
        case 14323:
            _0x7ac1e3 = new DirectionalLight((_0x8ed3d[3] ^ 360247201) >>> 0, 2.2);
            _$st7187df ^= 44756;
            break;
        case 36048:
            _0x45a4a4.add(_0x7ac1e3);
            _$st7187df ^= 21162;
            break;
        case 33067:
            _0x45a4a4 = new Scene();
            _$st7187df ^= 23645;
            break;
        case 52141:
            window.addEventListener(_0xb27f33(659), _0x2f38dd => {
                let _$st7ac22d = 38060;
                while (_$st7ac22d !== 42368) {
                    switch (_$st7ac22d) {
                    case 55727:
                        if ((7 * (_0xe4d874 * _0xe4d874) - 1) % 7 !== 0 && (_0x2f38dd.key === _0xb27f33(667) || _0x2f38dd.key === _0xb27f33(665))) {
                            _0xa54a10 = -1;
                        }
                        _$st7ac22d ^= 31791;
                        break;
                    case 45900:
                        if (((_0xe4d874 | 1) & 1) === 1 && (_0x2f38dd.key === _0xb27f33(668) || _0x2f38dd.key === _0xb27f33(661))) {
                            _0x754a7d = 1;
                        }
                        _$st7ac22d ^= 38664;
                        break;
                    case 38060:
                        if (((_0xe4d874 | 1) & 1) === 1 && (_0x2f38dd.key === _0xb27f33(660) || _0x2f38dd.key === _0xb27f33(664))) {
                            _0x754a7d = -1;
                        }
                        _$st7ac22d ^= 10208;
                        break;
                    case 37778:
                        _$st7ac22d ^= 19005;
                        break;
                    case 9284:
                        if ((7 * (_0xe4d874 * _0xe4d874) - 1) % 7 !== 0 && (_0x2f38dd.key === _0xb27f33(662) || _0x2f38dd.key === _0xb27f33(663))) {
                            _0xa54a10 = 1;
                        }
                        _$st7ac22d ^= 65003;
                        break;
                    }
                }
            });
            _$st7187df ^= 366;
            break;
        case 20485:
            _0x8e2ac4 = _0x7f4c4f(_0xb27f33(666), 2 * (_0x8ed3d[0] | 7145) - (_0x8ed3d[0] ^ 7145) - 19878);
            _$st7187df ^= 53550;
            break;
        case 47495:
            _0x18b865 = {
                ready: true,
                webglError: null,
                frameTimesMs: _0x3b3274,
                runFrames(_0x7d8937) {
                    let _0x904e1f;
                    let _0x9c7b45;
                    let _$stc50d82 = 3238;
                    while (_$stc50d82 !== 50601) {
                        switch (_$stc50d82) {
                        case 47514:
                            _0x5e2ed7 = 0;
                            _$stc50d82 ^= 6837;
                            break;
                        case 41498:
                            for (let _0x7533a7 = 0; _0x7533a7 < _0x7d8937; _0x7533a7++) {
                                const _0x778d40 = performance.now();
                                _0xee874a(1 / ((_0x8ed3d[0] | 9174) + (_0x8ed3d[0] & 9174) - 22447));
                                _0x904e1f.push(performance.now() - _0x778d40);
                            }
                            _$stc50d82 ^= 62209;
                            break;
                        case 20763:
                            _0x9c7b45 = _0x904e1f.reduce((_0x8e009d, _0x7686d6) => _0x8e009d + _0x7686d6, 0) / Math.max(1, _0x904e1f.length);
                            _$stc50d82 ^= 26047;
                            break;
                        case 41775:
                            _0x754a7d = 0;
                            _$stc50d82 ^= 6998;
                            break;
                        case 3238:
                            cancelAnimationFrame(_0x5f6db7);
                            _$stc50d82 ^= 28386;
                            break;
                        case 47225:
                            _0xa54a10 = 0;
                            _$stc50d82 ^= 55507;
                            break;
                        case 25942:
                            _$stc50d82 ^= 56524;
                            break;
                        case 13476:
                            return {
                                avgFrameMs: _0x9c7b45,
                                score: _0x8e2ac4.score,
                                signature: _0x8e2ac4.scoreSignature,
                                token: _0x8e2ac4.sessionToken
                            };
                        case 24746:
                            _0x904e1f = [];
                            _$stc50d82 ^= 49840;
                            break;
                        case 25156:
                            _0x8e2ac4 = _0x7f4c4f(_0xb27f33(666), (_0x8ed3d[1] ^ 6165) + 2 * (_0x8ed3d[1] & 6165) - 10761);
                            _$stc50d82 ^= 56286;
                            break;
                        }
                    }
                }
            };
            _$st7187df ^= 57866;
            break;
        case 3620:
            _0x5f6db7 = requestAnimationFrame(_0x9ce755);
            _$st7187df ^= 55772;
            break;
        case 23437:
            window.__ORBITAL_BENCH__ = _0x18b865;
            _$st7187df ^= 21929;
            break;
        case 39207:
            _0x7ac1e3.position.set((_0x8ed3d[0] | 15191) + (_0x8ed3d[0] & 15191) - 28518, (_0x8ed3d[0] | 3776) + (_0x8ed3d[0] & 3776) - 17099, 2 * (_0x8ed3d[1] | 14929) - (_0x8ed3d[1] ^ 14929) - 20117);
            _$st7187df ^= 5623;
            break;
        case 41882:
            _0xa54a10 = 0;
            _$st7187df ^= 26679;
            break;
        case 51907:
            window.addEventListener(_0xb27f33(657), () => {
                let _$stb20ae7 = 43174;
                while (_$stb20ae7 !== 40931) {
                    switch (_$stb20ae7) {
                    case 1369:
                        _$stb20ae7 ^= 39610;
                        break;
                    case 43174:
                        _0x754a7d = 0;
                        _$stb20ae7 ^= 6424;
                        break;
                    case 45502:
                        _0xa54a10 = 0;
                        _$stb20ae7 ^= 11869;
                        break;
                    }
                }
            });
            _$st7187df ^= 28826;
            break;
        case 56694:
            _0x45a4a4.background = new Color(2 * (_0x8ed3d[1] | 7783) - (_0x8ed3d[1] ^ 7783) + 316771);
            _$st7187df ^= 53046;
            break;
        case 47705:
            _0x5e2ed7 = 0;
            _$st7187df ^= 9688;
            break;
        case 17819:
            _0x45a4a4.add(_0xd880b3);
            _$st7187df ^= 952;
            break;
        case 27086:
            _0x754a7d = 0;
            _$st7187df ^= 51796;
            break;
        case 58396:
            _0x52b7cc = new WebGLRenderer({ antialias: true });
            _$st7187df ^= 928;
            break;
        case 12888:
            _0x282a5e.lookAt(0, 0, -(2 * (_0x8ed3d[2] | 13838) - (_0x8ed3d[2] ^ 13838) - 16205));
            _$st7187df ^= 54852;
            break;
        case 17955:
            _0xb5400f = _0xfdb4cf(_0x8e2ac4.obstacles.length);
            _$st7187df ^= 57843;
            break;
        case 40833:
            _0x3b3274 = [];
            _$st7187df ^= 1011;
            break;
        case 40050:
            _0xa42645 = performance.now();
            _$st7187df ^= 37235;
            break;
        case 5988:
            _0xf093be = _0xb1828f();
            _$st7187df ^= 6571;
            break;
        case 3329:
            _0x5f6db7 = 0;
            _$st7187df ^= 46214;
            break;
        case 4672:
            _0x282a5e = new PerspectiveCamera(2 * (_0x8ed3d[1] | 15737) - (_0x8ed3d[1] ^ 15737) - 20868, window.innerWidth / window.innerHeight, 0.1, (_0x8ed3d[2] | 8795) + (_0x8ed3d[2] & 8795) - 10972);
            _$st7187df ^= 7682;
            break;
        case 7570:
            _$st7187df ^= 55121;
            break;
        case 37594:
            _0xd682f = document.getElementById(_0xb27f33(658));
            _$st7187df ^= 49887;
            break;
        case 56954:
            _0x45a4a4.add(new AmbientLight((_0x8ed3d[4] ^ 2048261072) >>> 0, 0.9));
            _$st7187df ^= 51486;
            break;
        case 42960:
            _0x45a4a4.add(_0xb5400f.mesh);
            _$st7187df ^= 52766;
            break;
        case 59324:
            _0x52b7cc.setSize(window.innerWidth, window.innerHeight);
            _$st7187df ^= 22368;
            break;
        }
    }
}
_0xa0b0cb();