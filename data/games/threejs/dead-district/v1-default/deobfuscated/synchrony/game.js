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
const _0x55fd41 = function (_0x47bd7) {
    return (_0x47bd7 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(728);
const _0x868e12 = function (_0xca3a36, _0x3e3fc3) {
    const _0x55a30e = [];
    for (let _0xeca75c = 0; _0xeca75c < _0xca3a36.length; _0xeca75c++) {
        _0x55a30e.push((_0xca3a36[_0xeca75c] ^ _0x3e3fc3) >>> 0);
    }
    return _0x55a30e;
}([
    889224322,
    889197967,
    889211229,
    762825020,
    1246249033
], 889221005);
var _0xa0c688;
function _0xf11c81() {
    if (((_0x55fd41 | 1) & 1) === 1 && _0xa0c688) {
        return _0xa0c688;
    }
    ;
    let _0x9c74b3;
    if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && typeof Buffer !== 'undefined') {
        _0x9c74b3 = Buffer.from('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', String.fromCharCode(-18 & (((81 ^ 51) + Math.imul(51 & 1, 51 & 1) | 0) + ((81 & 51) - (51 & 1) | 0) | 0), ~(~(((30 | 0) + Math.imul(82 & 1, 82 & 1) | 0) - ((82 | -52) + (82 & 1) | 0) | 0) & -34), ~(~(((12 | 0) + Math.imul(64 & 1, 64 & 1) | 0) - ((64 | -52) + (64 & 1) | 0) | 0) & -52), ((51 | 86) + (-1 - (((137 | 0) + Math.imul(137 | 0, 137 | 0) | 0) - ((86 | 51) + (Math.imul(35 | 0, 35 | 0) + Math.imul(4, Math.imul(86, 51)) | 0) | 0) | 0) | 0) | 0) - (86 | 51 | (-19 | 0)) | 0, ((51 | 5) + (-1 - (((56 | 0) + Math.imul(56 | 0, 56 | 0) | 0) - ((5 | 51) + (Math.imul(-46 | 0, -46 | 0) + Math.imul(4, Math.imul(5, 51)) | 0) | 0) | 0) | 0) | 0) - (5 | 51 | (-2 | 0)) | 0, ~(~(((-45 | 0) + Math.imul(7 & 1, 7 & 1) | 0) - ((7 | -52) + (7 & 1) | 0) | 0) & -49)));
    } else {
        const _0xc27101 = atob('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');
        _0x9c74b3 = new Uint8Array(_0xc27101.length);
        for (let _0xba9d06 = 0; _0xba9d06 < _0xc27101.length; _0xba9d06++) {
            _0x9c74b3[_0xba9d06] = _0xc27101.charCodeAt(_0xba9d06);
        }
    }
    const _0x255c94 = ((typeof Object.freeze === 'function' ? ((((-10265 | 1) + Math.imul(-10265 | 0, 1) | 0) + (((-10265 | 0) & 1) - (Math.imul(-10265 & 1, -10265 | 1) + Math.imul(-10265 & -2, 10264 & 1) | 0) | 0) | 0) + _0x868e12[2] | 0) + 416 | 0 : 0) ^ Math.imul((((3371 | _0x868e12[1]) ^ 3371 & _0x868e12[1]) + Math.imul(2, (_0x868e12[1] | 3371) & (_0x868e12[1] & 3371)) | 0) - 34594 | 0, ((((((_0x868e12[1] | 2046) + Math.imul(2046 & 2, 2046 & 2) | 0) - ((_0x868e12[1] & 2046) + Math.imul(2, 2046 & 2) | 0) | 0) + Math.imul(2046 & 1, 2046 & 1) | 0) + (~(~_0x868e12[1] | -2047) - (2046 & 1) | 0) | 0 | _0x868e12[1] & 2046) + ((2046 | _0x868e12[1]) & (_0x868e12[1] & 2046)) | 0) - 33272 | 0) & (((605 | _0x868e12[0]) - ~(~_0x868e12[0] | -606) | 0) - 4179 | 0) ^ Array.prototype.push.length << (((_0x868e12[0] ^ 8454 ^ Math.imul(2, _0x868e12[0] & 8454)) + Math.imul(2, (_0x868e12[0] ^ 8454) & Math.imul(2, _0x868e12[0] & 8454)) | 0) - 13329 | 0) ^ (typeof Uint8Array === 'function' ? ((_0x868e12[2] ^ 5828 ^ Math.imul(2, _0x868e12[2] & 5828)) + Math.imul(2, (_0x868e12[2] ^ 5828) & Math.imul(2, _0x868e12[2] & 5828)) | 0) - 15711 | 0 : 0)) & (((_0x868e12[0] ^ ((-16137 | 1) + (-16137 & 1) | 0)) + Math.imul(2, _0x868e12[0] & (-16136 | 0)) | 0) + 11512 | 0);
    const _0xbf87c1 = (_0x9c74b3[0] << ((((11974 | _0x868e12[1]) + (-1 - (((_0x868e12[1] + 11974 | 0) + Math.imul(_0x868e12[1] + 11974 | 0, _0x868e12[1] + 11974 | 0) | 0) - ((_0x868e12[1] | 11974) + (Math.imul(_0x868e12[1] - 11974 | 0, _0x868e12[1] - 11974 | 0) + Math.imul(4, Math.imul(_0x868e12[1], 11974)) | 0) | 0) | 0) | 0) | 0) - (_0x868e12[1] | 11974 | (-1 - ~(~_0x868e12[1] | -11975) | 0)) | 0) - 21676 | 0) | _0x9c74b3[1] << ((((_0x868e12[2] | 925) + Math.imul(_0x868e12[2] & 2, _0x868e12[2] & 2) | 0) + ((_0x868e12[2] & 925) - Math.imul(2, _0x868e12[2] & 2) | 0) | 0) - 10845 | 0) | _0x9c74b3[((((-12685 | 1) + Math.imul(-12685 | 0, 1) | 0) + (((-12685 | 0) & 1) - (Math.imul(-12685 & 1, -12685 | 1) + Math.imul(-12685 & -2, 12684 & 1) | 0) | 0) | 0) + _0x868e12[1] | 0) - 18548 | 0] << ((Math.imul(2, _0x868e12[1] | (-6610 | 0)) - (_0x868e12[1] ^ (-6610 | 0)) | 0) - 24616 | 0) | _0x9c74b3[(Math.imul(2, _0x868e12[1] | (-9945 | 0)) - (_0x868e12[1] ^ (-9945 | 0)) | 0) - 21286 | 0]) >>> 0;
    const _0x8c8e2e = new Uint8Array(_0x9c74b3.length - (((_0x868e12[1] ^ ((-6983 | 1) + (-6983 & 1) | 0)) + Math.imul(2, _0x868e12[1] & (-6982 | 0)) | 0) - 24248 | 0));
    for (let _0xba9d06 = 0; _0xba9d06 < _0x8c8e2e.length; _0xba9d06++) {
        _0x8c8e2e[_0xba9d06] = (_0x9c74b3[_0xba9d06 + ((((((11953 ^ _0x868e12[0]) + Math.imul(11953 & 1, 11953 & 1) | 0) + (~(~_0x868e12[0] | -11954) - (11953 & 1) | 0) | 0) + Math.imul(_0x868e12[0] & 2, _0x868e12[0] & 2) | 0) + (~(~_0x868e12[0] | (-11954 | 0)) - Math.imul(2, _0x868e12[0] & 2) | 0) | 0) - 16828 | 0)] ^ ((((((((_0x868e12[2] | 2384) + Math.imul(2384 & 2, 2384 & 2) | 0) - ((_0x868e12[2] & 2384) + Math.imul(2, 2384 & 2) | 0) | 0) + Math.imul(2384 & 1, 2384 & 1) | 0) + (~(~_0x868e12[2] | -2385) - (2384 & 1) | 0) | 0 | _0x868e12[2] & 2384) + ((2384 | _0x868e12[2]) & (_0x868e12[2] & 2384)) | 0) - 12123 | 0) + Math.imul(_0xba9d06, ((_0x868e12[1] ^ ((-1010 | 1) + (-1010 & 1) | 0)) + Math.imul(2, _0x868e12[1] & (-1009 | 0)) | 0) - 30202 | 0) ^ _0x255c94)) & ((((1044 | _0x868e12[2]) ^ 1044 & _0x868e12[2]) + Math.imul(2, (_0x868e12[2] | 1044) & (_0x868e12[2] & 1044)) | 0) - 10725 | 0);
    }
    let _0x7d62eb = ((285289633 | 826304574) - 285222944 | 0) >>> 0;
    const _0xce2f90 = (((285289633 | 4278200980) + (-1 - (((4563490613 | 0) + Math.imul(4563490613 | 0, 4563490613 | 0) | 0) - ((4278200980 | 285289633) + (Math.imul(3992911347 | 0, 3992911347 | 0) + Math.imul(4, Math.imul(4278200980, 285289633)) | 0) | 0) | 0) | 0) | 0) - (4278200980 | 285289633 | (-285223041 | 0)) | 0) >>> 0;
    for (let _0xba9d06 = 0; _0xba9d06 < _0x8c8e2e.length; _0xba9d06++) {
        _0x7d62eb ^= _0x8c8e2e[_0xba9d06];
        _0x7d62eb = Math.imul(_0x7d62eb, _0xce2f90);
    }
    if (_0x55fd41 * (_0x55fd41 + 1) * (_0x55fd41 + 2) % 6 === 0 && _0x7d62eb >>> 0 !== _0xbf87c1) {
        throw new Error(String.fromCharCode(-1 & (((5 ^ 64) + Math.imul(64 & 1, 64 & 1) | 0) + ((5 & 64) - (64 & 1) | 0) | 0), ((64 | 31) + (-1 - (((95 | 0) + Math.imul(95 | 0, 95 | 0) | 0) - ((31 | 64) + (Math.imul(-33 | 0, -33 | 0) + Math.imul(4, Math.imul(31, 64)) | 0) | 0) | 0) | 0) | 0) - (31 | 64 | (-1 | 0)) | 0, ((64 | 3) + (-1 - (((67 | 0) + Math.imul(67 | 0, 67 | 0) | 0) - ((3 | 64) + (Math.imul(-61 | 0, -61 | 0) + Math.imul(4, Math.imul(3, 64)) | 0) | 0) | 0) | 0) | 0) - (3 | 64 | (-1 | 0)) | 0, (64 | 8) - 0 | 0, ((64 | 11) + (-1 - (((75 | 0) + Math.imul(75 | 0, 75 | 0) | 0) - ((11 | 64) + (Math.imul(-53 | 0, -53 | 0) + Math.imul(4, Math.imul(11, 64)) | 0) | 0) | 0) | 0) | 0) - (11 | 64 | (-1 | 0)) | 0));
    }
    const _0xa27cae = new WebAssembly.Instance(new WebAssembly.Module(_0x8c8e2e)).exports;
    if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && !_0xa27cae.ev(_0x255c94)) {
        throw new Error(String.fromCharCode(((5 | 64) + Math.imul(5 & 1, 1 & 5) | 0) + (~(Math.imul(2, 5 & 64 | 5 & 1) - (64 & 5 ^ ((6 | 0) - (5 | 1) | 0)) | 0) + 1 | 0) | 0, (64 | 31) - 0 | 0, (64 | 3) - 0 | 0, -1 & (((8 ^ 64) + Math.imul(64 & 1, 64 & 1) | 0) + ((8 & 64) - (64 & 1) | 0) | 0), ~(~(((-54 | 0) + Math.imul(11 & 1, 11 & 1) | 0) - ((11 | -65) + (11 & 1) | 0) | 0) & -65)));
    }
    _0xa0c688 = _0xa27cae;
    return _0xa27cae;
}
var _0x80e036;
function _0x4b0d3b(_0x4e78be, _0x35e984, _0xcbe97c) {
    if (((_0x55fd41 | 1) & 1) === 1 && !_0x80e036) {
        const _0xa27cae = _0xf11c81();
        const _0xf8125b = new Uint8Array(_0xa27cae.qz.buffer, 0, (_0x868e12[1] + (((-4568 ^ 1) + Math.imul((-4568 | 0) & 1, -4568 & 1) | 0) + (Math.imul(2, (-4568 | 0) & 1) - ((-4568 | 0) & 1) | 0) | 0) | 0) - 26183 | 0);
        let _0xeee589 = ((((_0x868e12[1] ^ 11418) + (11418 & _0x868e12[1]) | 0) ^ 11418 & _0x868e12[1]) + Math.imul(2, ((11418 ^ _0x868e12[1]) + (((_0x868e12[1] + 11418 | 0) + Math.imul(_0x868e12[1] + 11418 | 0, _0x868e12[1] + 11418 | 0) | 0) - ((_0x868e12[1] | 11418) + (Math.imul(_0x868e12[1] - 11418 | 0, _0x868e12[1] - 11418 | 0) + Math.imul(4, Math.imul(_0x868e12[1], 11418)) | 0) | 0) | 0) | 0) & (_0x868e12[1] & 11418)) | 0) - 42648 | 0;
        const _0x81ba69 = () => {
            const _0x62d9c5 = _0xf8125b[_0xeee589] << ((((((3376 ^ _0x868e12[2]) + Math.imul(3376 & 1, 3376 & 1) | 0) + (~(~_0x868e12[2] | -3377) - (3376 & 1) | 0) | 0) + Math.imul(_0x868e12[2] & 2, _0x868e12[2] & 2) | 0) + (~(~_0x868e12[2] | (-3377 | 0)) - Math.imul(2, _0x868e12[2] & 2) | 0) | 0) - 13304 | 0) | _0xf8125b[_0xeee589 + 1];
            _0xeee589 += ((5835 | _0x868e12[2]) - ~(~_0x868e12[2] | -5836) | 0) - 12313 | 0;
            return _0x62d9c5;
        };
        const _0x683087 = _0x81ba69();
        const _0xcc4e3e = Object.create(null);
        for (let _0xba9d06 = 0; _0xba9d06 < _0x683087; _0xba9d06++) {
            const _0xc3071a = _0x81ba69();
            const _0x559a66 = _0x81ba69();
            const _0xe4cd812 = _0x81ba69();
            _0xcc4e3e[_0xc3071a] = [
                _0x559a66,
                _0xe4cd812
            ];
        }
        const _0xae0d63 = _0x81ba69();
        const _0x32f402 = new Array(_0xae0d63);
        const _0xce5b0 = new DataView(_0xf8125b.buffer, _0xf8125b.byteOffset, _0xf8125b.byteLength);
        const _0x7f65e8 = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0xba9d06 = 0; _0xba9d06 < _0xae0d63; _0xba9d06++) {
            const _0x2ad7bf = _0xf8125b[_0xeee589++];
            if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && _0x2ad7bf === 0) {
                _0x32f402[_0xba9d06] = void 0;
            } else {
                if (((_0x55fd41 | 1) & 1) === 1 && _0x2ad7bf === 1) {
                    _0x32f402[_0xba9d06] = null;
                } else {
                    if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && _0x2ad7bf === ((Math.imul(2, _0x868e12[2] | (-6735 | 0)) - (_0x868e12[2] ^ (-6735 | 0)) | 0) - 3199 | 0)) {
                        _0x32f402[_0xba9d06] = false;
                    } else {
                        if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && _0x2ad7bf === ((_0x868e12[1] + (((-10688 ^ 1) + Math.imul((-10688 | 0) & 1, -10688 & 1) | 0) + (Math.imul(2, (-10688 | 0) & 1) - ((-10688 | 0) & 1) | 0) | 0) | 0) - 20544 | 0)) {
                            _0x32f402[_0xba9d06] = true;
                        } else {
                            if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && _0x2ad7bf === ((_0x868e12[0] + (((-12834 ^ 1) + Math.imul((-12834 | 0) & 1, -12834 & 1) | 0) + (Math.imul(2, (-12834 | 0) & 1) - ((-12834 | 0) & 1) | 0) | 0) | 0) + 7958 | 0)) {
                                _0x32f402[_0xba9d06] = _0xce5b0.getFloat64(_0xeee589, false);
                                _0xeee589 += (((((3454 ^ _0x868e12[1]) + Math.imul(3454 & 1, 3454 & 1) | 0) + (~(~_0x868e12[1] | -3455) - (3454 & 1) | 0) | 0) + Math.imul(_0x868e12[1] & 2, _0x868e12[1] & 2) | 0) + (~(~_0x868e12[1] | (-3455 | 0)) - Math.imul(2, _0x868e12[1] & 2) | 0) | 0) - 34680 | 0;
                            } else {
                                if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && _0x2ad7bf === (((10982 | _0x868e12[0]) - ~(~_0x868e12[0] | -10983) | 0) - 14820 | 0)) {
                                    const _0xaee461 = _0x81ba69();
                                    const _0x1248b5 = _0xf8125b.subarray(_0xeee589, _0xeee589 + _0xaee461);
                                    _0xeee589 += _0xaee461;
                                    _0x32f402[_0xba9d06] = _0x7f65e8 ? _0x7f65e8.decode(_0x1248b5) : Buffer.from(_0x1248b5).toString(String.fromCharCode(117, ~(~(((-53 | 0) + Math.imul(34 & 1, 34 & 1) | 0) - ((34 | -87) + (34 & 1) | 0) | 0) & -85), -17 & (((48 ^ 86) + Math.imul(86 & 1, 86 & 1) | 0) + ((48 & 86) - (86 & 1) | 0) | 0), -71 & (((110 ^ 86) + Math.imul(86 & 1, 86 & 1) | 0) + ((110 & 86) - (86 & 1) | 0) | 0)));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0x8d9524 = _0x81ba69();
        const _0x3239fd2 = _0xf8125b.subarray(_0xeee589, _0xeee589 + _0x8d9524);
        _0x80e036 = [
            _0xcc4e3e,
            _0x32f402,
            _0x3239fd2,
            _0xa27cae.vt
        ];
    }
    const _0xb1ef89 = _0x80e036[0][_0x4e78be];
    if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && !_0xb1ef89) {
        throw new Error(String.fromCharCode(-49 & (((117 ^ 48) + Math.imul(48 & 1, 48 & 1) | 0) + ((117 & 48) - (48 & 1) | 0) | 0), 95, 79, 80));
    }
    const _0x32f40 = _0x80e036[1];
    const _0x3239fd = _0x80e036[(((2792 | _0x868e12[2]) ^ 2792 & _0x868e12[2]) + Math.imul(2, (_0x868e12[2] | 2792) & (_0x868e12[2] & 2792)) | 0) - 12726 | 0];
    const _0x4d5d99 = _0x80e036[(Math.imul(2, _0x868e12[1] | (-9551 | 0)) - (_0x868e12[1] ^ (-9551 | 0)) | 0) - 21680 | 0];
    const _0xe4cd81 = _0xb1ef89[1];
    const _0x403c0f = new Array(_0xe4cd81);
    for (let _0xba9d06 = 0; _0xba9d06 < _0xcbe97c.length && _0xba9d06 < _0xe4cd81; _0xba9d06++) {
        _0x403c0f[_0xba9d06] = _0xcbe97c[_0xba9d06];
    }
    const _0x53f62b = [];
    const _0x98a230 = [];
    let _0xbdc78b = _0xb1ef89[0];
    const _0x10df41 = () => {
        const _0x62d9c5 = _0x3239fd[_0xbdc78b] << (((_0x868e12[2] ^ ((-5450 | 1) + (-5450 & 1) | 0)) + Math.imul(2, _0x868e12[2] & (-5449 | 0)) | 0) - 4479 | 0) | _0x3239fd[_0xbdc78b + 1];
        _0xbdc78b += ((((-4928 | 1) + Math.imul(-4928 | 0, 1) | 0) + (((-4928 | 0) & 1) - (Math.imul(-4928 & 1, -4928 | 1) + Math.imul(-4928 & -2, 4927 & 1) | 0) | 0) | 0) + _0x868e12[0] | 0) + 50 | 0;
        return _0x62d9c5;
    };
    const _0xf1337e = (_0x1de9ae, _0x366c57, _0x4dd3c5) => {
        let _0xfcff65;
        switch (_0x1de9ae) {
        case 13:
            _0xfcff65 = _0x366c57 > _0x4dd3c5;
            break;
        case 25:
            _0xfcff65 = _0x366c57 <= _0x4dd3c5;
            break;
        case 32:
            _0xfcff65 = _0x366c57 == _0x4dd3c5;
            break;
        case 31:
            _0xfcff65 = _0x366c57 >>> _0x4dd3c5;
            break;
        case 23:
            _0xfcff65 = _0x366c57 << _0x4dd3c5;
            break;
        case 26:
            _0xfcff65 = _0x366c57 ** _0x4dd3c5;
            break;
        case 16:
            _0xfcff65 = _0x366c57 instanceof _0x4dd3c5;
            break;
        case 17:
            _0xfcff65 = _0x366c57 != _0x4dd3c5;
            break;
        case 21:
            _0xfcff65 = _0x366c57 >= _0x4dd3c5;
            break;
        case 28:
            _0xfcff65 = _0x366c57 * _0x4dd3c5;
            break;
        case 22:
            _0xfcff65 = _0x366c57 in _0x4dd3c5;
            break;
        case 18:
            _0xfcff65 = _0x366c57 + _0x4dd3c5;
            break;
        case 24:
            _0xfcff65 = _0x366c57 !== _0x4dd3c5;
            break;
        case 27:
            _0xfcff65 = _0x366c57 - _0x4dd3c5;
            break;
        case 12:
            _0xfcff65 = _0x366c57 | _0x4dd3c5;
            break;
        case 30:
            _0xfcff65 = _0x366c57 === _0x4dd3c5;
            break;
        case 15:
            _0xfcff65 = _0x366c57 & _0x4dd3c5;
            break;
        case 20:
            _0xfcff65 = _0x366c57 / _0x4dd3c5;
            break;
        case 29:
            _0xfcff65 = ~(~(_0x366c57 | 0 | (_0x4dd3c5 | 0)) | ~~((_0x366c57 | 0) & (_0x4dd3c5 | 0)));
            break;
        case 11:
            _0xfcff65 = _0x366c57 >> _0x4dd3c5;
            break;
        case 14:
            _0xfcff65 = _0x366c57 < _0x4dd3c5;
            break;
        case 19:
            _0xfcff65 = _0x366c57 % _0x4dd3c5;
            break;
        }
        return _0xfcff65;
    };
    while (_0xbdc78b < _0x3239fd.length) {
        try {
            const _0xa07b82 = _0x4d5d99(_0x3239fd[_0xbdc78b], _0xbdc78b);
            _0xbdc78b++;
            switch (_0xa07b82) {
            case 93: {
                    const _0x62d9c5 = _0x53f62b.pop();
                    const _0xf4b35d = _0x53f62b.pop();
                    const _0x6819d7 = _0x53f62b.pop();
                    ;
                    _0x53f62b.push(_0x62d9c5);
                    break;
                }
            case 36: {
                    _0x53f62b.push(_0x32f40[_0x10df41()]);
                    break;
                }
            case 201: {
                    const _0x4dd3c5 = _0x53f62b.pop();
                    const _0x1de9ae = _0x3239fd[_0xbdc78b++];
                    const _0x366c57 = _0x53f62b.pop();
                    _0x53f62b[_0x53f62b.length] = _0xf1337e(_0x1de9ae, _0x366c57, _0x4dd3c5);
                    break;
                }
            case 112: {
                    _0x53f62b.push(_0x35e984[_0x10df41()][0]());
                    break;
                }
            case 42: {
                    const _0x6fb2ac = _0x10df41();
                    const _0x27a1f = _0x10df41();
                    if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && !_0x403c0f[_0x6fb2ac]) {
                        _0xbdc78b = _0x27a1f;
                    }
                    break;
                }
            case 107: {
                    _0x53f62b.push(_0x53f62b[_0x53f62b.length - 1]);
                    break;
                }
            case 154: {
                    const _0x27a1f = _0x10df41();
                    if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && !_0x53f62b.pop()) {
                        _0xbdc78b = _0x27a1f;
                    }
                    break;
                }
            case 41: {
                    _0x98a230.pop();
                    break;
                }
            case 25: {
                    _0x98a230.push([
                        _0x10df41(),
                        _0x53f62b.length
                    ]);
                    break;
                }
            case 20: {
                    const _0xce2f90 = _0x10df41();
                    const _0x6819d7 = { _0xf4b35d: _0x62d9c5 };
                    const _0xe3f9bd = new Array(_0xce2f90);
                    for (let _0xba9d06 = _0xce2f90 - 1; _0xba9d06 >= 0; _0xba9d06--) {
                        const _0x62d9c5 = _0x53f62b.pop();
                        const _0xf4b35d = _0x53f62b.pop();
                        _0xe3f9bd[_0xba9d06] = [
                            _0xf4b35d,
                            _0x62d9c5
                        ];
                    }
                    for (let _0xba9d06 = 0; _0xba9d06 < _0xce2f90; _0xba9d06++) {
                        _0x6819d7[_0xe3f9bd[_0xba9d06][0]] = _0xe3f9bd[_0xba9d06][1];
                    }
                    _0x53f62b.push(_0x6819d7);
                    break;
                }
            case 110: {
                    const _0x1de9ae = _0x3239fd[_0xbdc78b++];
                    const _0x4dd3c5 = _0x53f62b.pop();
                    const _0x366c57 = _0x53f62b.pop();
                    _0x53f62b.push(_0xf1337e(_0x1de9ae, _0x366c57, _0x4dd3c5));
                    break;
                }
            case 183: {
                    _0x53f62b.push(void 0);
                    break;
                }
            case 51: {
                    const _0x27a1f = _0x10df41();
                    if (((_0x55fd41 | 1) & 1) === 1 && _0x53f62b.pop()) {
                        _0xbdc78b = _0x27a1f;
                    }
                    break;
                }
            case 127: {
                    throw _0x53f62b.pop();
                }
            case 1: {
                    _0x53f62b.push(null);
                    break;
                }
            case 70: {
                    const _0xf4b35d = _0x53f62b.pop();
                    const _0x6819d7 = _0x53f62b.pop();
                    _0x53f62b[_0x53f62b.length] = _0x6819d7[_0xf4b35d];
                    break;
                }
            case 166: {
                    const _0x27a1f = _0x10df41();
                    _0xbdc78b = _0x27a1f | 0;
                    break;
                }
            case 67: {
                    _0x403c0f[_0x10df41()] = _0x53f62b.pop();
                    break;
                }
            case 28: {
                    const _0xce2f90 = _0x10df41();
                    const _0xe3f9bd = new Array(_0xce2f90);
                    for (let _0xba9d06 = _0xce2f90 - 1; _0xba9d06 >= 0; _0xba9d06--) {
                        _0xe3f9bd[_0xba9d06] = _0x53f62b.pop();
                    }
                    const _0x39962e = _0x53f62b.pop();
                    _0x53f62b.push(new _0x39962e(..._0xe3f9bd));
                    break;
                }
            case 60: {
                    const _0xce2f90 = _0x10df41();
                    const _0xe3f9bd = _0x53f62b.splice(_0x53f62b.length - _0xce2f90, _0xce2f90);
                    const _0xf4b35d = _0x53f62b.pop();
                    const _0x6819d7 = _0x53f62b.pop();
                    _0x53f62b[_0x53f62b.length] = _0x6819d7[_0xf4b35d].apply(_0x6819d7, _0xe3f9bd);
                    break;
                }
            case 248: {
                    _0x53f62b.pop();
                    break;
                }
            case 16: {
                    const _0xce2f90 = _0x10df41();
                    const _0xe3f9bd = new Array(_0xce2f90);
                    for (let _0xba9d06 = _0xce2f90 - 1; _0xba9d06 >= 0; _0xba9d06--) {
                        _0xe3f9bd[_0xba9d06] = _0x53f62b.pop();
                    }
                    _0x53f62b.push(_0xe3f9bd);
                    break;
                }
            case 141: {
                    _0x35e984[_0x10df41()][1](_0x53f62b[_0x53f62b.length - 1]);
                    break;
                }
            case 158: {
                    const _0x6fb2ac = _0x10df41();
                    const _0x1de9ae = _0x3239fd[_0xbdc78b++];
                    const _0x266ade = _0x10df41();
                    _0x53f62b[_0x53f62b.length] = _0xf1337e(_0x1de9ae, _0x403c0f[_0x6fb2ac], _0x32f40[_0x266ade]);
                    break;
                }
            case 132: {
                    const _0xce2f90 = _0x10df41();
                    const _0xe3f9bd = _0x53f62b.splice(_0x53f62b.length - _0xce2f90, _0xce2f90);
                    const _0x39962e = _0x53f62b.pop();
                    _0x53f62b.push(_0x39962e.apply(void 0, _0xe3f9bd));
                    break;
                }
            case 5: {
                    const _0xce2f90 = _0x10df41();
                    const _0xe3f9bd = new Array(_0xce2f90);
                    for (let _0xba9d06 = _0xce2f90 - 1; _0xba9d06 >= 0; _0xba9d06--) {
                        _0xe3f9bd[_0xba9d06] = _0x53f62b.pop();
                    }
                    const _0x39962e = _0x53f62b.pop();
                    _0x53f62b.push(_0x39962e.apply(void 0, _0xe3f9bd));
                    break;
                }
            case 219: {
                    const _0x6fb2ac = _0x10df41();
                    _0x53f62b[_0x53f62b.length] = _0x403c0f[_0x6fb2ac];
                    break;
                }
            case 159: {
                    _0x53f62b.push(true);
                    break;
                }
            case 209: {
                    const _0xce2f90 = _0x10df41();
                    const _0xe3f9bd = new Array(_0xce2f90);
                    for (let _0xba9d06 = _0xce2f90 - 1; _0xba9d06 >= 0; _0xba9d06--) {
                        _0xe3f9bd[_0xba9d06] = _0x53f62b.pop();
                    }
                    const _0xf4b35d = _0x53f62b.pop();
                    const _0x6819d7 = _0x53f62b.pop();
                    _0x53f62b.push(_0x6819d7[_0xf4b35d].apply(_0x6819d7, _0xe3f9bd));
                    break;
                }
            case 111: {
                    const _0x27a1f = _0x10df41();
                    const _0x62d9c5 = _0x53f62b.pop();
                    _0xbdc78b = _0x62d9c5 ? _0xbdc78b : _0x27a1f;
                    break;
                }
            case 138: {
                    const _0x6fb2ac = _0x10df41();
                    const _0x1de9ae = _0x3239fd[_0xbdc78b++];
                    const _0x266ade = _0x10df41();
                    _0x53f62b.push(_0xf1337e(_0x1de9ae, _0x403c0f[_0x6fb2ac], _0x403c0f[_0x266ade]));
                    break;
                }
            case 176: {
                    const _0x6fb2ac = _0x10df41();
                    const _0x62d9c5 = _0x53f62b.pop();
                    _0x53f62b.push(_0x62d9c5);
                    _0x403c0f[_0x6fb2ac] = _0x62d9c5;
                    break;
                }
            case 231: {
                    _0xbdc78b = _0x10df41();
                    break;
                }
            case 12: {
                    _0x53f62b.push(_0x403c0f[_0x10df41()]);
                    break;
                }
            case 250: {
                    const _0xf4b35d = _0x53f62b.pop();
                    const _0x6819d7 = _0x53f62b.pop();
                    _0x53f62b.push(_0x6819d7[_0xf4b35d]);
                    break;
                }
            case 230: {
                    const _0x1de9ae = _0x3239fd[_0xbdc78b++];
                    const _0x366c57 = _0x53f62b.pop();
                    let _0xfcff65;
                    switch (_0x1de9ae) {
                    case 10:
                        _0xfcff65 = -_0x366c57;
                        break;
                    case 8:
                        _0xfcff65 = void _0x366c57;
                        break;
                    case 5:
                        _0xfcff65 = ~_0x366c57;
                        break;
                    case 9:
                        _0xfcff65 = +_0x366c57;
                        break;
                    case 7:
                        _0xfcff65 = typeof _0x366c57;
                        break;
                    case 6:
                        _0xfcff65 = !_0x366c57;
                        break;
                    }
                    _0x53f62b.push(_0xfcff65);
                    break;
                }
            case 74: {
                    return _0x53f62b.pop();
                }
            case 49: {
                    _0x53f62b.push(false);
                    break;
                }
            case 225: {
                    const _0x6fb2ac = _0x10df41();
                    _0x53f62b[_0x53f62b.length] = _0x32f40[_0x6fb2ac];
                    break;
                }
            case 160: {
                    const _0x6fb2ac = _0x10df41();
                    const _0x1de9ae = _0x3239fd[_0xbdc78b++];
                    _0x403c0f[_0x6fb2ac] = _0x1de9ae === 1 ? _0x403c0f[_0x6fb2ac] + 1 : _0x403c0f[_0x6fb2ac] - 1;
                    break;
                }
            case 204: {
                    const _0x27a1f = _0x10df41();
                    const _0x62d9c5 = _0x53f62b.pop();
                    if (_0x55fd41 * (_0x55fd41 + 1) * (_0x55fd41 + 2) % 6 === 0 && _0x62d9c5 !== null && _0x62d9c5 !== void 0) {
                        _0xbdc78b = _0x27a1f;
                    }
                    break;
                }
            case 114: {
                    _0x403c0f[_0x10df41()] = _0x53f62b[_0x53f62b.length - 1];
                    break;
                }
            default:
                throw new Error(String.fromCharCode(((117 | 48) + Math.imul(117 & 1, 1 & 117) | 0) + (~(Math.imul(2, 117 & 48 | 117 & 1) - (48 & 117 ^ ((118 | 0) - (117 | 1) | 0)) | 0) + 1 | 0) | 0, ((111 | 48) + Math.imul(111 & 1, 1 & 111) | 0) + (~(Math.imul(2, 111 & 48 | 111 & 1) - (48 & 111 ^ ((112 | 0) - (111 | 1) | 0)) | 0) + 1 | 0) | 0, (48 | 127) - ~(~127 | ~48) | 0, ((96 | 48) + Math.imul(96 & 1, 1 & 96) | 0) + (~(Math.imul(2, 96 & 48 | 96 & 1) - (48 & 96 ^ ((97 | 0) - (96 | 1) | 0)) | 0) + 1 | 0) | 0));
            }
        } catch (_0x810f38) {
            if (_0x55fd41 * (_0x55fd41 + 1) * (_0x55fd41 + 2) % 6 === 0 && _0x98a230.length > 0) {
                const _0x934930 = _0x98a230.pop();
                _0x53f62b.length = _0x934930[1];
                _0x53f62b.push(_0x810f38);
                _0xbdc78b = _0x934930[0];
            } else {
                throw _0x810f38;
            }
        }
    }
    return void 0;
}
function _0x8bfab3(_0x586014, _0xf77652, _0xe770d8, _0x7baed6) {
    return _0xf11c81().vb(_0x586014, _0xf77652, _0xe770d8, _0x7baed6);
}
function _0x72daa(_0x4ad749, _0x9c33c6, _0xf7882d, _0x14b7c0) {
    return _0xf11c81().bv(_0x4ad749, _0x9c33c6, _0xf7882d, _0x14b7c0);
}
function _0x3dc79(_0x580cf7, _0xebadd0, _0xd10ec0) {
    return _0xf11c81().em(_0x580cf7, _0xebadd0, _0xd10ec0);
}
function _0xd48a44(_0xcd32a1, _0xfef6b, _0xfe281b, _0x1c8e9f) {
    return _0x4b0d3b(49708, [], [
        _0xcd32a1,
        _0xfef6b,
        _0xfe281b,
        _0x1c8e9f
    ]);
}
const _0x2a2be1 = function (_0xad360a, _0xeec4c0) {
    const _0xe11e11 = [];
    for (let _0x6255a8 = 0; _0x6255a8 < _0xad360a.length; _0x6255a8++) {
        _0xe11e11.push((_0xad360a[_0x6255a8] ^ _0xeec4c0) >>> 0);
    }
    return _0xe11e11;
}([
    742200216,
    742195325,
    742216650,
    1587601842,
    1411646460
], 742225157);
const _0xcd812 = [
    1131011397,
    2524454941,
    147417354,
    23254387,
    3830115562,
    3129384156,
    1111226160,
    625488427,
    2569138130,
    3130253526,
    3780324603,
    949473004,
    4033829399,
    1623004650,
    2684917568,
    3625173468,
    896839066,
    2937420438,
    2372493601,
    1917874021,
    1968739205,
    3243242526,
    1706266273,
    674052515,
    2964680597,
    1283135694,
    2122953476,
    1115688112
];
const _0x3b3e5d = new Float64Array(14);
const _0xf6fb81 = new Uint8Array(14);
const _0x8ecc98 = new DataView(new ArrayBuffer(8));
function _0xf16a33(_0xe657db) {
    const _0x84f3fb = _0xe657db - 258;
    if (_0xf6fb81[_0x84f3fb]) {
        return _0x3b3e5d[_0x84f3fb];
    }
    const _0xe03985 = (3 + _0x84f3fb * 5) % 29 + 1;
    const _0x23b48c = Math.imul(_0x84f3fb + 1, 3367233505) >>> 0;
    const _0x955ade = (_0xcd812[_0x84f3fb * 2] ^ _0x2a2be1[3] ^ _0x23b48c) >>> 0;
    const _0x53220b = (_0xcd812[_0x84f3fb * 2 + 1] ^ _0x2a2be1[4] ^ Math.imul(_0x23b48c, 3) >>> 0) >>> 0;
    const _0x504862 = (_0x955ade >>> _0xe03985 | _0x955ade << 32 - _0xe03985) >>> 0;
    const _0xf79ede = (_0x53220b << _0xe03985 | _0x53220b >>> 32 - _0xe03985) >>> 0;
    _0x8ecc98.setUint32(0, _0x504862, false);
    _0x8ecc98.setUint32(4, _0xf79ede, false);
    const _0x4111f4 = _0x8ecc98.getFloat64(0, false);
    _0x3b3e5d[_0x84f3fb] = _0x4111f4;
    _0xf6fb81[_0x84f3fb] = 1;
    return _0x4111f4;
}
const _0x3508eb = [
    'LqKb+xZt4m+4BvPJ2f8=',
    'vMXGzj+oo2W8NKswSQ==',
    '/IWXoa1qvnKwLq0=',
    'lys21nCu',
    'ls4R',
    'tP8i3jeXZ1E=',
    'QhXdKObMUJ0cu+qf70A=',
    'WSqcMs0yoRup04Y=',
    'DXazBs3LzA==',
    'vLMH4A=='
];
const _0xebfd05 = Object.create(null);
function _0x70415f(_0x29951) {
    const _0xe63907 = _0x29951 - 651;
    if (_0xebfd05[_0xe63907] !== void 0) {
        return _0xebfd05[_0xe63907];
    }
    const _0xe16a1e = _0x3508eb[_0xe63907];
    let _0x213577;
    if (typeof Buffer !== 'undefined') {
        _0x213577 = Buffer.from(_0xe16a1e, String.fromCharCode(71 ^ 37, 68 ^ 37, 86 ^ 37, 64 ^ 37, 19 ^ 37, 17 ^ 37));
    } else {
        const _0x87f628 = atob(_0xe16a1e);
        _0x213577 = new Uint8Array(_0x87f628.length);
        for (let _0x8ea1c8 = 0; _0x8ea1c8 < _0x87f628.length; _0x8ea1c8++) {
            _0x213577[_0x8ea1c8] = _0x87f628.charCodeAt(_0x8ea1c8);
        }
    }
    const _0xf43537 = 193 + _0xe63907 * 11 & 255;
    const _0x8175af = new Uint8Array(_0x213577.length - 1);
    let _0xc0c868 = _0x213577[0];
    for (let _0x8ea1c8 = 0; _0x8ea1c8 < _0x8175af.length; _0x8ea1c8++) {
        const _0xf66a47 = _0x213577[_0x8ea1c8 + 1];
        const _0x57173a = _0xf66a47 ^ _0xc0c868 + _0xf43537 + _0x8ea1c8 * 15 & 255;
        _0x8175af[_0x8ea1c8] = _0x57173a;
        _0xc0c868 = _0x57173a + _0xf66a47 + 17 & 255;
    }
    const _0x83e6f0 = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0x8175af) : Buffer.from(_0x8175af).toString(String.fromCharCode(43 ^ 94, 42 ^ 94, 56 ^ 94, 102 ^ 94));
    _0xebfd05[_0xe63907] = _0x83e6f0;
    return _0x83e6f0;
}
const _0x47e932 = [
    {
        id: 0,
        name: _0x70415f(658),
        shortName: _0x70415f(655),
        damage: ((9782 | _0x2a2be1[0]) - ~(~_0x2a2be1[0] | -9783) | 0) - 16521 | 0,
        magSize: (Math.imul(2, _0x2a2be1[2] | (-14729 | 0)) - (_0x2a2be1[2] ^ (-14729 | 0)) | 0) + 4806 | 0,
        reloadSec: _0xf16a33(264),
        fireInterval: _0xf16a33(270),
        pellets: 1,
        spread: _0xf16a33(266),
        range: ((_0x2a2be1[2] ^ ((-13873 | 1) + (-13873 & 1) | 0)) + Math.imul(2, _0x2a2be1[2] & (-13872 | 0)) | 0) + 3999 | 0,
        auto: false,
        color: (((_0x2a2be1[3] | 1913206543) + Math.imul(_0x2a2be1[3] & 1, 1 & _0x2a2be1[3]) | 0) + (~(Math.imul(2, _0x2a2be1[3] & 1913206543 | _0x2a2be1[3] & 1) - (1913206543 & _0x2a2be1[3] ^ ((_0x2a2be1[3] + 1 | 0) - (_0x2a2be1[3] | 1) | 0)) | 0) + 1 | 0) | 0) >>> 0
    },
    {
        id: 1,
        name: _0x70415f(653),
        shortName: _0x70415f(660),
        damage: ~(~(_0x2a2be1[0] | 11780) | ~~(_0x2a2be1[0] & 11780)) - 18561 | 0,
        magSize: (((_0x2a2be1[2] | 15200) + Math.imul(_0x2a2be1[2] & 1, 1 & _0x2a2be1[2]) | 0) + (~(Math.imul(2, _0x2a2be1[2] & 15200 | _0x2a2be1[2] & 1) - (15200 & _0x2a2be1[2] ^ ((_0x2a2be1[2] + 1 | 0) - (_0x2a2be1[2] | 1) | 0)) | 0) + 1 | 0) | 0) - 7567 | 0,
        reloadSec: _0xf16a33(259),
        fireInterval: _0xf16a33(267),
        pellets: 1,
        spread: _0xf16a33(269),
        range: ((12853 | _0x2a2be1[2]) - ~(~_0x2a2be1[2] | -12854) | 0) - 5318 | 0,
        auto: true,
        color: (~(_0x2a2be1[4] & 2015480577) & (((_0x2a2be1[4] ^ 2015480577) + Math.imul(2015480577 & 1, 2015480577 & 1) | 0) + ((_0x2a2be1[4] & 2015480577) - (2015480577 & 1) | 0) | 0)) >>> 0
    },
    {
        id: (Math.imul(2, _0x2a2be1[0] | (-8363 | 0)) - (_0x2a2be1[0] ^ (-8363 | 0)) | 0) - 17904 | 0,
        name: _0x70415f(652),
        shortName: _0x70415f(656),
        damage: ((((((_0x2a2be1[1] | 14387) + Math.imul(14387 & 2, 14387 & 2) | 0) - ((_0x2a2be1[1] & 14387) + Math.imul(2, 14387 & 2) | 0) | 0) + Math.imul(14387 & 1, 14387 & 1) | 0) + (~(~_0x2a2be1[1] | -14388) - (14387 & 1) | 0) | 0 | _0x2a2be1[1] & 14387) + ((14387 | _0x2a2be1[1]) & (_0x2a2be1[1] & 14387)) | 0) - 44435 | 0,
        magSize: (_0x2a2be1[1] + (((-12891 ^ 1) + Math.imul((-12891 | 0) & 1, -12891 & 1) | 0) + (Math.imul(2, (-12891 | 0) & 1) - ((-12891 | 0) & 1) | 0) | 0) | 0) - 17176 | 0,
        reloadSec: _0xf16a33(260),
        fireInterval: _0xf16a33(265),
        pellets: ((7763 | _0x2a2be1[0]) - ~(~_0x2a2be1[0] | -7764) | 0) - 30920 | 0,
        spread: _0xf16a33(267),
        range: ~(~(_0x2a2be1[0] | 6464) | ~~(_0x2a2be1[0] & 6464)) - 32699 | 0,
        auto: false,
        color: (~(_0x2a2be1[4] & 2028792050) & (((_0x2a2be1[4] ^ 2028792050) + Math.imul(2028792050 & 1, 2028792050 & 1) | 0) + ((_0x2a2be1[4] & 2028792050) - (2028792050 & 1) | 0) | 0)) >>> 0
    },
    {
        id: ((((_0x2a2be1[0] ^ 5928) + (5928 & _0x2a2be1[0]) | 0) ^ 5928 & _0x2a2be1[0]) + Math.imul(2, ((5928 ^ _0x2a2be1[0]) + (((_0x2a2be1[0] + 5928 | 0) + Math.imul(_0x2a2be1[0] + 5928 | 0, _0x2a2be1[0] + 5928 | 0) | 0) - ((_0x2a2be1[0] | 5928) + (Math.imul(_0x2a2be1[0] - 5928 | 0, _0x2a2be1[0] - 5928 | 0) + Math.imul(4, Math.imul(_0x2a2be1[0], 5928)) | 0) | 0) | 0) | 0) & (_0x2a2be1[0] & 5928)) | 0) - 32194 | 0,
        name: _0x70415f(651),
        shortName: _0x70415f(654),
        damage: ((_0x2a2be1[2] ^ 11181 ^ Math.imul(2, _0x2a2be1[2] & 11181)) + Math.imul(2, (_0x2a2be1[2] ^ 11181) & Math.imul(2, _0x2a2be1[2] & 11181)) | 0) - 21078 | 0,
        magSize: ~(~(_0x2a2be1[1] | 3360) | ~~(_0x2a2be1[1] & 3360)) - 30780 | 0,
        reloadSec: _0xf16a33(268),
        fireInterval: _0xf16a33(271),
        pellets: 1,
        spread: _0xf16a33(258),
        range: (((10949 | _0x2a2be1[1]) ^ 10949 & _0x2a2be1[1]) + Math.imul(2, (_0x2a2be1[1] | 10949) & (_0x2a2be1[1] & 10949)) | 0) - 40947 | 0,
        auto: true,
        color: (((_0x2a2be1[4] | 2018748537) + Math.imul(_0x2a2be1[4] & 1, 1 & _0x2a2be1[4]) | 0) + (~(Math.imul(2, _0x2a2be1[4] & 2018748537 | _0x2a2be1[4] & 1) - (2018748537 & _0x2a2be1[4] ^ ((_0x2a2be1[4] + 1 | 0) - (_0x2a2be1[4] | 1) | 0)) | 0) + 1 | 0) | 0) >>> 0
    },
    {
        id: ((7750 | _0x2a2be1[0]) - ~(~_0x2a2be1[0] | -7751) | 0) - 30935 | 0,
        name: _0x70415f(657),
        shortName: _0x70415f(659),
        damage: (~(_0x2a2be1[2] & 1827) & (((_0x2a2be1[2] ^ 1827) + Math.imul(1827 & 1, 1827 & 1) | 0) + ((_0x2a2be1[2] & 1827) - (1827 & 1) | 0) | 0)) - 8618 | 0,
        magSize: (_0x2a2be1[1] + (((-13139 ^ 1) + Math.imul((-13139 | 0) & 1, -13139 & 1) | 0) + (Math.imul(2, (-13139 | 0) & 1) - ((-13139 | 0) & 1) | 0) | 0) | 0) - 16918 | 0,
        reloadSec: _0xf16a33(262),
        fireInterval: _0xf16a33(263),
        pellets: 1,
        spread: _0xf16a33(261),
        range: ((((((_0x2a2be1[0] | 1319) + Math.imul(1319 & 2, 1319 & 2) | 0) - ((_0x2a2be1[0] & 1319) + Math.imul(2, 1319 & 2) | 0) | 0) + Math.imul(1319 & 1, 1319 & 1) | 0) + (~(~_0x2a2be1[0] | -1320) - (1319 & 1) | 0) | 0 | _0x2a2be1[0] & 1319) + ((1319 | _0x2a2be1[0]) & (_0x2a2be1[0] & 1319)) | 0) - 27503 | 0,
        auto: true,
        color: (((_0x2a2be1[3] | 1920331086) + Math.imul(_0x2a2be1[3] & 1, 1 & _0x2a2be1[3]) | 0) + (~(Math.imul(2, _0x2a2be1[3] & 1920331086 | _0x2a2be1[3] & 1) - (1920331086 & _0x2a2be1[3] ^ ((_0x2a2be1[3] + 1 | 0) - (_0x2a2be1[3] | 1) | 0)) | 0) + 1 | 0) | 0) >>> 0
    }
];
const _0xc1ebf7 = function (_0x21f501) {
    return (_0x21f501 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(892);
const _0xb7cf3d = function (_0x81322, _0xdeb271) {
    const _0x5be71 = [];
    for (let _0x4ab144 = 0; _0x4ab144 < _0x81322.length; _0x4ab144++) {
        _0x5be71.push((_0x81322[_0x4ab144] ^ _0xdeb271) >>> 0);
    }
    return _0x5be71;
}([
    2112688947,
    2112716680,
    2112695052,
    1104258558,
    775241739
], 2112713525);
const _0xc86876 = [
    227803849,
    1162155568,
    3300707197,
    699419632,
    1689626917,
    1514417395,
    3494903251,
    4247883854,
    3869765825,
    632955353,
    4066204199,
    204259433,
    4232212743,
    4265222420,
    832457187,
    2764177269,
    1475212886,
    3874537128,
    3738355594,
    3930675364,
    1758162704,
    1391714487,
    2701492611,
    3917527496,
    413356042,
    403889966,
    2459250739,
    3631140515,
    2257750376,
    1674882111,
    1005553008,
    1582527525,
    3468895241,
    2759515221,
    3489982800,
    1785761264,
    917592523,
    771003858,
    1218782676,
    1285820858,
    2603726574,
    3696238953,
    2521587068,
    2926603218,
    1407024001,
    1041642734,
    131612096,
    98142968,
    1266101929,
    1006543269,
    681202176,
    2922089848,
    333089039,
    3379159495,
    1073814878,
    1699207043,
    921378570,
    2710921805,
    1274605589,
    1571253082,
    4068765647,
    3624508924,
    179740032,
    2386493970,
    3853006496,
    2109961232
];
const _0xa44737 = new Float64Array(33);
const _0xb42193 = new Uint8Array(33);
const _0x25461a = new DataView(new ArrayBuffer(8));
function _0xe6fb55(_0xa89cb1) {
    const _0xd9257e = _0xa89cb1 - 158;
    if (_0xb42193[_0xd9257e]) {
        return _0xa44737[_0xd9257e];
    }
    const _0x1729aa = (4 + _0xd9257e * 5) % 29 + 1;
    const _0x197f0d = Math.imul(_0xd9257e + 1, 3358444197) >>> 0;
    const _0x5a138c = (_0xc86876[_0xd9257e * 2] ^ _0xb7cf3d[3] ^ _0x197f0d) >>> 0;
    const _0x550696 = (_0xc86876[_0xd9257e * 2 + 1] ^ _0xb7cf3d[4] ^ Math.imul(_0x197f0d, 3) >>> 0) >>> 0;
    const _0x84c1e3 = (_0x5a138c >>> _0x1729aa | _0x5a138c << 32 - _0x1729aa) >>> 0;
    const _0x3a670f = (_0x550696 << _0x1729aa | _0x550696 >>> 32 - _0x1729aa) >>> 0;
    _0x25461a.setUint32(0, _0x84c1e3, false);
    _0x25461a.setUint32(4, _0x3a670f, false);
    const _0x22b7d3 = _0x25461a.getFloat64(0, false);
    _0xa44737[_0xd9257e] = _0x22b7d3;
    _0xb42193[_0xd9257e] = 1;
    return _0x22b7d3;
}
const _0xa126b5 = ~(~(_0xb7cf3d[1] | 2503) | ~~(_0xb7cf3d[1] & 2503)) - 1387 | 0;
const _0xe81680 = (((_0xb7cf3d[0] | 6814) + Math.imul(_0xb7cf3d[0] & 2, _0xb7cf3d[0] & 2) | 0) + ((_0xb7cf3d[0] & 6814) - Math.imul(2, _0xb7cf3d[0] & 2) | 0) | 0) - 31342 | 0;
const _0x6d5609 = _0xe6fb55(181);
const _0x45f8d1 = _0xe6fb55(185);
function _0xebb1ae(_0xf973b2) {
    let _$sta9d3c0 = 42069;
    while (_$sta9d3c0 !== 37761) {
        switch (_$sta9d3c0) {
        case 42069:
            _0xf973b2.rngState = Math.imul(_0xf973b2.rngState, ~(~(((_0xb7cf3d[4] + -1405179188 | 0) + Math.imul(_0xb7cf3d[4] & 1, _0xb7cf3d[4] & 1) | 0) - ((_0xb7cf3d[4] | -1405179188) + (_0xb7cf3d[4] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[4] | -1405179188)) >>> 0) + ((~(_0xb7cf3d[3] & 5383572) & (((_0xb7cf3d[3] ^ 5383572) + Math.imul(5383572 & 1, 5383572 & 1) | 0) + ((_0xb7cf3d[3] & 5383572) - (5383572 & 1) | 0) | 0)) >>> 0) >>> 0;
            _$sta9d3c0 ^= 15237;
            break;
        case 50822:
            _$sta9d3c0 ^= 21767;
            break;
        case 40912:
            return _0xf973b2.rngState / 4294967296;
        }
    }
}
function _0x999ee3() {
    let _0xaa84cb;
    let _0x146962;
    let _0x1cbd98;
    let _0x925143;
    let _0x2588f3;
    let _$st8fa3d8 = 38428;
    while (_$st8fa3d8 !== 1733) {
        switch (_$st8fa3d8) {
        case 30821:
            _0x925143 = (((_0xb7cf3d[2] | 13815) + Math.imul(_0xb7cf3d[2] & 1, 1 & _0xb7cf3d[2]) | 0) + (~(Math.imul(2, _0xb7cf3d[2] & 13815 | _0xb7cf3d[2] & 1) - (13815 & _0xb7cf3d[2] ^ ((_0xb7cf3d[2] + 1 | 0) - (_0xb7cf3d[2] | 1) | 0)) | 0) + 1 | 0) | 0) - 28090 | 0;
            _$st8fa3d8 ^= 2745;
            break;
        case 58054:
            return _0xaa84cb;
        case 25820:
            _0x1cbd98 = _0xe6fb55(183);
            _$st8fa3d8 ^= 7353;
            break;
        case 38428:
            _0xaa84cb = [];
            _$st8fa3d8 ^= 35081;
            break;
        case 29404:
            _0x2588f3 = 0;
            _$st8fa3d8 ^= 18819;
            break;
        case 9031:
            _$st8fa3d8 ^= 18331;
            break;
        case 7957:
            _0x146962 = [
                (((1405491717 | _0xb7cf3d[4]) + (-1 - (((_0xb7cf3d[4] + 1405491717 | 0) + Math.imul(_0xb7cf3d[4] + 1405491717 | 0, _0xb7cf3d[4] + 1405491717 | 0) | 0) - ((_0xb7cf3d[4] | 1405491717) + (Math.imul(_0xb7cf3d[4] - 1405491717 | 0, _0xb7cf3d[4] - 1405491717 | 0) + Math.imul(4, Math.imul(_0xb7cf3d[4], 1405491717)) | 0) | 0) | 0) | 0) | 0) - (_0xb7cf3d[4] | 1405491717 | (-1 - ~(~_0xb7cf3d[4] | -1405491718) | 0)) | 0) >>> 0,
                ~(~(((_0xb7cf3d[4] + -1409155706 | 0) + Math.imul(_0xb7cf3d[4] & 1, _0xb7cf3d[4] & 1) | 0) - ((_0xb7cf3d[4] | -1409155706) + (_0xb7cf3d[4] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[4] | -1409155706)) >>> 0,
                (~(_0xb7cf3d[3] & 1008792573) & (((_0xb7cf3d[3] ^ 1008792573) + Math.imul(1008792573 & 1, 1008792573 & 1) | 0) + ((_0xb7cf3d[3] & 1008792573) - (1008792573 & 1) | 0) | 0)) >>> 0,
                ~(~(((_0xb7cf3d[3] + -1008138634 | 0) + Math.imul(_0xb7cf3d[3] & 1, _0xb7cf3d[3] & 1) | 0) - ((_0xb7cf3d[3] | -1008138634) + (_0xb7cf3d[3] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[3] | -1008138634)) >>> 0,
                (((_0xb7cf3d[4] | 1406079758) + Math.imul(_0xb7cf3d[4] & 1, 1 & _0xb7cf3d[4]) | 0) + (~(Math.imul(2, _0xb7cf3d[4] & 1406079758 | _0xb7cf3d[4] & 1) - (1406079758 & _0xb7cf3d[4] ^ ((_0xb7cf3d[4] + 1 | 0) - (_0xb7cf3d[4] | 1) | 0)) | 0) + 1 | 0) | 0) >>> 0
            ];
            _$st8fa3d8 ^= 31689;
            break;
        case 15199:
            for (let _0x82663f = -(~(~(_0xb7cf3d[1] | 3367) | ~~(_0xb7cf3d[1] & 3367)) - 408 | 0); _0x82663f <= ((((7893 | _0xb7cf3d[0]) ^ 7893 & _0xb7cf3d[0]) + Math.imul(2, (_0xb7cf3d[0] | 7893) & (_0xb7cf3d[0] & 7893)) | 0) - 32473 | 0); _0x82663f++) {
                for (let _0xa59c14 = -(((_0xb7cf3d[1] ^ 4013 ^ Math.imul(2, _0xb7cf3d[1] & 4013)) + Math.imul(2, (_0xb7cf3d[1] ^ 4013) & Math.imul(2, _0xb7cf3d[1] & 4013)) | 0) - 7272 | 0); _0xa59c14 <= (~(~(_0xb7cf3d[1] | 5944) | ~~(_0xb7cf3d[1] & 5944)) - 7043 | 0); _0xa59c14++) {
                    if (((_0xc1ebf7 | 1) & 1) === 1 && _0x82663f === 0 && _0xa59c14 === 0) {
                        continue;
                    }
                    const _0x5fc1fe = _0x82663f * _0x925143;
                    const _0x5c17ef = _0xa59c14 * _0x925143;
                    const _0xc39786 = _0x1cbd98 * _0xe6fb55(175);
                    const _0x7590c3 = (((_0xb7cf3d[1] ^ ((-4134 | 1) + (-4134 & 1) | 0)) + Math.imul(2, _0xb7cf3d[1] & (-4133 | 0)) | 0) + 881 | 0) + (_0x2588f3 * (~(~(_0xb7cf3d[1] | 6302) | ~~(_0xb7cf3d[1] & 6302)) - 5148 | 0) + ((((11301 | _0xb7cf3d[2]) ^ 11301 & _0xb7cf3d[2]) + Math.imul(2, (_0xb7cf3d[2] | 11301) & (_0xb7cf3d[2] & 11301)) | 0) - 33881 | 0)) % (~(~(_0xb7cf3d[1] | 659) | ~~(_0xb7cf3d[1] & 659)) - 3612 | 0);
                    _0xaa84cb.push({
                        minX: _0x5fc1fe - _0xc39786,
                        maxX: _0x5fc1fe + _0xc39786,
                        minZ: _0x5c17ef - _0xc39786,
                        maxZ: _0x5c17ef + _0xc39786,
                        height: _0x7590c3,
                        color: _0x146962[_0x2588f3 % _0x146962.length]
                    });
                    _0x2588f3++;
                }
            }
            _$st8fa3d8 ^= 55705;
            break;
        }
    }
}
function _0xdfac7e() {
    let _0x43467b;
    let _0x5a1348;
    let _0x921a8e;
    let _$st60f23e = 14373;
    while (_$st60f23e !== 15603) {
        switch (_$st60f23e) {
        case 5069:
            _0x921a8e = {
                playerX: 0,
                playerY: 0,
                playerZ: 0,
                playerVy: 0,
                yaw: 0,
                pitch: 0,
                hp: (Math.imul(2, _0xb7cf3d[2] | (-12801 | 0)) - (_0xb7cf3d[2] ^ (-12801 | 0)) | 0) - 9684 | 0,
                alive: true,
                _0xe6d3ae: 0,
                unlockedWeapons: _0x5a1348,
                _0xd65a1a: _0x47e932[0].magSize,
                _0xb2bc1d: 0,
                _0xd9371a: 0,
                recoil: 0,
                elapsed: 0,
                wave: 1,
                _0x47268: 0,
                _0x8250fa: _0xe6fb55(167),
                score: 0,
                kills: 0,
                _0x806f5e: 0,
                combo: 0,
                _0x1c7dfa: 0,
                _0x8a4dce: _0xd48a44(0, 0, 1, 0),
                _0x764a1b: _0x43467b,
                _0xf12e82: [],
                _0x31dc84: [],
                nextEntityId: 1,
                rngState: ~(~(((_0xb7cf3d[3] + -1838880278 | 0) + Math.imul(_0xb7cf3d[3] & 1, _0xb7cf3d[3] & 1) | 0) - ((_0xb7cf3d[3] | -1838880278) + (_0xb7cf3d[3] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[3] | -1838880278)) >>> 0
            };
            _$st60f23e ^= 14670;
            break;
        case 936:
            _0x5a1348 = _0x47e932.map((_0x96953d, _0x379daa) => _0x379daa === 0);
            _$st60f23e ^= 4197;
            break;
        case 14373:
            _0x43467b = _0x999ee3();
            _$st60f23e ^= 15245;
            break;
        case 35124:
            return _0x921a8e;
        case 10883:
            for (let _0xc2cfe4 = 0; _0xc2cfe4 < ((((_0xb7cf3d[0] | 6477) + Math.imul(_0xb7cf3d[0] & 2, _0xb7cf3d[0] & 2) | 0) + ((_0xb7cf3d[0] & 6477) - Math.imul(2, _0xb7cf3d[0] & 2) | 0) | 0) - 31055 | 0); _0xc2cfe4++) {
                _0x2bfed3(_0x921a8e);
            }
            _$st60f23e ^= 41911;
            break;
        case 8096:
            _$st60f23e ^= 3181;
            break;
        }
    }
}
function _0x962c31(_0x94e69c, _0xce5c84, _0xb33707, _0x13597f) {
    let _0x8773e6;
    let _0xdb0e40;
    let _$st56f6fb = 53996;
    while (_$st56f6fb !== 25650) {
        switch (_$st56f6fb) {
        case 41796:
            return {
                x: _0x8773e6,
                z: _0xdb0e40
            };
        case 53996:
            _0x8773e6 = Math.max(-_0xe81680 + _0xb33707, Math.min(_0xe81680 - _0xb33707, _0x94e69c));
            _$st56f6fb ^= 52204;
            break;
        case 6400:
            _0xdb0e40 = Math.max(-_0xe81680 + _0xb33707, Math.min(_0xe81680 - _0xb33707, _0xce5c84));
            _$st56f6fb ^= 8994;
            break;
        case 30165:
            _$st56f6fb ^= 27861;
            break;
        case 14882:
            for (let _0x28a53 = 0; _0x28a53 < _0x13597f.length; _0x28a53++) {
                const _0xe7686 = _0x13597f[_0x28a53];
                const _0xd33064 = Math.max(_0xe7686.minX, Math.min(_0x8773e6, _0xe7686.maxX));
                const _0x5dcbf3 = Math.max(_0xe7686.minZ, Math.min(_0xdb0e40, _0xe7686.maxZ));
                const _0xf32c09 = _0x8773e6 - _0xd33064;
                const _0x485c51 = _0xdb0e40 - _0x5dcbf3;
                const _0x7888b5 = _0xf32c09 * _0xf32c09 + _0x485c51 * _0x485c51;
                if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0x7888b5 < _0xb33707 * _0xb33707) {
                    if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0x7888b5 > _0xe6fb55(164)) {
                        const _0x15c083 = Math.sqrt(_0x7888b5);
                        const _0x31dfa9 = _0xb33707 - _0x15c083;
                        _0x8773e6 += _0xf32c09 / _0x15c083 * _0x31dfa9;
                        _0xdb0e40 += _0x485c51 / _0x15c083 * _0x31dfa9;
                    } else {
                        const _0x1fe8d = Math.abs(_0x8773e6 - _0xe7686.minX);
                        const _0x8c607d = Math.abs(_0xe7686.maxX - _0x8773e6);
                        const _0x421c9d = Math.abs(_0xdb0e40 - _0xe7686.minZ);
                        const _0x64371d = Math.abs(_0xe7686.maxZ - _0xdb0e40);
                        const _0x409ae9 = Math.min(_0x1fe8d, _0x8c607d, _0x421c9d, _0x64371d);
                        if (((_0xc1ebf7 | 1) & 1) === 1 && _0x409ae9 === _0x1fe8d) {
                            _0x8773e6 = _0xe7686.minX - _0xb33707;
                        } else {
                            if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0x409ae9 === _0x8c607d) {
                                _0x8773e6 = _0xe7686.maxX + _0xb33707;
                            } else {
                                if (((_0xc1ebf7 | 1) & 1) === 1 && _0x409ae9 === _0x421c9d) {
                                    _0xdb0e40 = _0xe7686.minZ - _0xb33707;
                                } else {
                                    _0xdb0e40 = _0xe7686.maxZ + _0xb33707;
                                }
                            }
                        }
                    }
                }
            }
            _$st56f6fb ^= 39270;
            break;
        }
    }
}
function _0xe35915(_0x1e76b, _0x15ff11, _0x54319, _0xde7aab, _0xc7d3ba, _0x50261f, _0xdbdfcd, _0xf91212) {
    let _0x66cfda;
    let _0x3d4a2f;
    let _0x5ea41c;
    let _$st15f1c = 61292;
    while (_$st15f1c !== 1289) {
        switch (_$st15f1c) {
        case 61292:
            _0x66cfda = 0;
            _$st15f1c ^= 52206;
            break;
        case 15963:
            return _0x66cfda >= 0 && _0x66cfda <= _0xf91212 ? _0x66cfda : -1;
        case 27221:
            _$st15f1c ^= 28508;
            break;
        case 52354:
            _0x5ea41c = [
                [
                    _0x1e76b,
                    _0xde7aab,
                    _0xdbdfcd.minX,
                    _0xdbdfcd.maxX
                ],
                [
                    _0x15ff11,
                    _0xc7d3ba,
                    0,
                    _0xdbdfcd.height
                ],
                [
                    _0x54319,
                    _0x50261f,
                    _0xdbdfcd.minZ,
                    _0xdbdfcd.maxZ
                ]
            ];
            _$st15f1c ^= 11679;
            break;
        case 9346:
            _0x3d4a2f = _0xf91212;
            _$st15f1c ^= 59392;
            break;
        case 57629:
            for (let _0xe2e902 = 0; _0xe2e902 < (((((((_0xb7cf3d[2] | 14970) + Math.imul(14970 & 2, 14970 & 2) | 0) - ((_0xb7cf3d[2] & 14970) + Math.imul(2, 14970 & 2) | 0) | 0) + Math.imul(14970 & 1, 14970 & 1) | 0) + (~(~_0xb7cf3d[2] | -14971) - (14970 & 1) | 0) | 0 | _0xb7cf3d[2] & 14970) + ((14970 | _0xb7cf3d[2]) & (_0xb7cf3d[2] & 14970)) | 0) - 37552 | 0); _0xe2e902++) {
                const [_0x13f322, _0x293860, _0xa16efc, _0x816276] = _0x5ea41c[_0xe2e902];
                if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && Math.abs(_0x293860) < _0xe6fb55(174)) {
                    if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && (_0x13f322 < _0xa16efc || _0x13f322 > _0x816276)) {
                        return -1;
                    }
                } else {
                    let _0xcaf3ab = (_0xa16efc - _0x13f322) / _0x293860;
                    let _0x957182 = (_0x816276 - _0x13f322) / _0x293860;
                    if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0xcaf3ab > _0x957182) {
                        const _0x8f4c4c = _0xcaf3ab;
                        _0xcaf3ab = _0x957182;
                        _0x957182 = _0x8f4c4c;
                    }
                    _0x66cfda = Math.max(_0x66cfda, _0xcaf3ab);
                    _0x3d4a2f = Math.min(_0x3d4a2f, _0x957182);
                    if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0x66cfda > _0x3d4a2f) {
                        return -1;
                    }
                }
            }
            _$st15f1c ^= 57158;
            break;
        }
    }
}
function _0xce5f50(_0x5a3f7b) {
    return Math.min(((3003 | _0xb7cf3d[2]) - ~(~_0xb7cf3d[2] | -3004) | 0) - 21322 | 0, (((_0xb7cf3d[1] ^ ((-16023 | 1) + (-16023 & 1) | 0)) + Math.imul(2, _0xb7cf3d[1] & (-16022 | 0)) | 0) + 12767 | 0) + (_0x5a3f7b - 1) * ((((6469 | _0xb7cf3d[0]) ^ 6469 & _0xb7cf3d[0]) + Math.imul(2, (_0xb7cf3d[0] | 6469) & (_0xb7cf3d[0] & 6469)) | 0) - 31047 | 0));
}
function _0x69476(_0x5951ad) {
    return Math.max(_0xe6fb55(176), _0xe6fb55(182) - (_0x5951ad - 1) * _0xe6fb55(158));
}
function _0x2bfed3(_0x1d65d9) {
    let _0xaf2234;
    let _0x41756;
    let _0x78c84d;
    let _0x56fccd;
    let _0x38b6d2;
    let _0xc286f4;
    let _0xabfec0;
    let _0xf8ca84;
    let _$st286c46 = 56093;
    while (_$st286c46 !== 45836) {
        switch (_$st286c46) {
        case 12258:
            _0xf8ca84 = (_0x56fccd === 1 ? _0xe6fb55(184) : _0x56fccd === (((((-9435 | 1) + Math.imul(-9435 | 0, 1) | 0) + (((-9435 | 0) & 1) - (Math.imul(-9435 & 1, -9435 | 1) + Math.imul(-9435 & -2, 9434 & 1) | 0) | 0) | 0) + _0xb7cf3d[2] | 0) - 13149 | 0) ? _0xe6fb55(168) : _0xe6fb55(165)) + Math.min(_0xe6fb55(188), (_0x1d65d9.wave - 1) * _0xe6fb55(169));
            _$st286c46 ^= 34799;
            break;
        case 53198:
            _0xc286f4 = _0x56fccd === (~(~(((_0xb7cf3d[1] + -10329 | 0) + Math.imul(_0xb7cf3d[1] & 1, _0xb7cf3d[1] & 1) | 0) - ((_0xb7cf3d[1] | -10329) + (_0xb7cf3d[1] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[1] | -10329)) - 9443 | 0) ? (((_0xb7cf3d[1] | 8287) + Math.imul(_0xb7cf3d[1] & 2, _0xb7cf3d[1] & 2) | 0) + ((_0xb7cf3d[1] & 8287) - Math.imul(2, _0xb7cf3d[1] & 2) | 0) | 0) - 11358 | 0 : _0x56fccd === 1 ? ~(~(((_0xb7cf3d[2] + -12522 | 0) + Math.imul(_0xb7cf3d[2] & 1, _0xb7cf3d[2] & 1) | 0) - ((_0xb7cf3d[2] | -12522) + (_0xb7cf3d[2] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[2] | -12522)) - 26767 | 0 : ((9626 | _0xb7cf3d[2]) - ~(~_0xb7cf3d[2] | -9627) | 0) - 32068 | 0;
            _$st286c46 ^= 43140;
            break;
        case 55185:
            _0x56fccd = 0;
            _$st286c46 ^= 497;
            break;
        case 52674:
            _0x38b6d2 = 1 + (_0x1d65d9.wave - 1) * _0xe6fb55(186);
            _$st286c46 ^= 524;
            break;
        case 30654:
            _0x41756 = -((((10499 | _0xb7cf3d[1]) ^ 10499 & _0xb7cf3d[1]) + Math.imul(2, (_0xb7cf3d[1] | 10499) & (_0xb7cf3d[1] & 10499)) | 0) - 13736 | 0);
            _$st286c46 ^= 16597;
            break;
        case 64565:
            _$st286c46 ^= 11172;
            break;
        case 14187:
            for (let _0x6a5e0e = 0; _0x6a5e0e < (((_0xb7cf3d[1] ^ ((-13879 | 1) + (-13879 & 1) | 0)) + Math.imul(2, _0xb7cf3d[1] & (-13878 | 0)) | 0) + 10633 | 0); _0x6a5e0e++) {
                const _0x448970 = _0xebb1ae(_0x1d65d9) * Math.PI * (((11887 | _0xb7cf3d[0]) - ~(~_0xb7cf3d[0] | -11888) | 0) - 20071 | 0);
                const _0xd242b1 = (~(~(((_0xb7cf3d[1] + -2866 | 0) + Math.imul(_0xb7cf3d[1] & 1, _0xb7cf3d[1] & 1) | 0) - ((_0xb7cf3d[1] | -2866) + (_0xb7cf3d[1] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[1] | -2866)) - 1914 | 0) + _0xebb1ae(_0x1d65d9) * ((~(_0xb7cf3d[0] & 14568) & (((_0xb7cf3d[0] ^ 14568) + Math.imul(14568 & 1, 14568 & 1) | 0) + ((_0xb7cf3d[0] & 14568) - (14568 & 1) | 0) | 0)) - 22742 | 0);
                const _0xe7238f = _0x1d65d9.playerX + Math.cos(_0x448970) * _0xd242b1;
                const _0xe4bd6e = _0x1d65d9.playerZ + Math.sin(_0x448970) * _0xd242b1;
                if (((_0xc1ebf7 | 1) & 1) === 1 && (Math.abs(_0xe7238f) > _0xe81680 - (((((_0xb7cf3d[2] ^ 3309) + (3309 & _0xb7cf3d[2]) | 0) ^ 3309 & _0xb7cf3d[2]) + Math.imul(2, ((3309 ^ _0xb7cf3d[2]) + (((_0xb7cf3d[2] + 3309 | 0) + Math.imul(_0xb7cf3d[2] + 3309 | 0, _0xb7cf3d[2] + 3309 | 0) | 0) - ((_0xb7cf3d[2] | 3309) + (Math.imul(_0xb7cf3d[2] - 3309 | 0, _0xb7cf3d[2] - 3309 | 0) + Math.imul(4, Math.imul(_0xb7cf3d[2], 3309)) | 0) | 0) | 0) | 0) & (_0xb7cf3d[2] & 3309)) | 0) - 25892 | 0) || Math.abs(_0xe4bd6e) > _0xe81680 - (((_0xb7cf3d[1] ^ ((-4854 | 1) + (-4854 & 1) | 0)) + Math.imul(2, _0xb7cf3d[1] & (-4853 | 0)) | 0) + 1594 | 0))) {
                    continue;
                }
                let _0xf562a9 = false;
                for (let _0xa1ba09 = 0; _0xa1ba09 < _0x1d65d9._0x764a1b.length; _0xa1ba09++) {
                    const _0xdde2a3 = _0x1d65d9._0x764a1b[_0xa1ba09];
                    if (((_0xc1ebf7 | 1) & 1) === 1 && _0xe7238f > _0xdde2a3.minX - 1 && _0xe7238f < _0xdde2a3.maxX + 1 && _0xe4bd6e > _0xdde2a3.minZ - 1 && _0xe4bd6e < _0xdde2a3.maxZ + 1) {
                        _0xf562a9 = true;
                        break;
                    }
                }
                if (((_0xc1ebf7 | 1) & 1) === 1 && !_0xf562a9) {
                    _0xaf2234 = _0xe7238f;
                    _0x41756 = _0xe4bd6e;
                    break;
                }
            }
            _$st286c46 ^= 65198;
            break;
        case 43021:
            _0x1d65d9._0xf12e82.push({
                id: _0x1d65d9.nextEntityId++,
                kind: _0x56fccd,
                x: _0xaf2234,
                z: _0x41756,
                yaw: Math.atan2(_0x1d65d9.playerX - _0xaf2234, _0x1d65d9.playerZ - _0x41756),
                hp: _0xabfec0,
                maxHp: _0xabfec0,
                speed: _0xf8ca84,
                radius: _0x56fccd === ((_0xb7cf3d[0] + (((-9680 ^ 1) + Math.imul((-9680 | 0) & 1, -9680 & 1) | 0) + (Math.imul(2, (-9680 | 0) & 1) - ((-9680 | 0) & 1) | 0) | 0) | 0) - 14901 | 0) ? _0xe6fb55(171) : _0xe6fb55(177),
                height: _0x56fccd === (~(~(_0xb7cf3d[0] | 4534) | ~~(_0xb7cf3d[0] & 4534)) - 29102 | 0) ? _0xe6fb55(160) : _0xe6fb55(182),
                attackCooldown: 0,
                hitFlash: 0,
                stridePhase: _0xebb1ae(_0x1d65d9) * Math.PI * ((((13932 | _0xb7cf3d[2]) ^ 13932 & _0xb7cf3d[2]) + Math.imul(2, (_0xb7cf3d[2] | 13932) & (_0xb7cf3d[2] & 13932)) | 0) - 36515 | 0)
            });
            _$st286c46 ^= 6913;
            break;
        case 54880:
            if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0x1d65d9.wave >= ((((_0xb7cf3d[1] | 14105) + Math.imul(_0xb7cf3d[1] & 1, 1 & _0xb7cf3d[1]) | 0) + (~(Math.imul(2, _0xb7cf3d[1] & 14105 | _0xb7cf3d[1] & 1) - (14105 & _0xb7cf3d[1] ^ ((_0xb7cf3d[1] + 1 | 0) - (_0xb7cf3d[1] | 1) | 0)) | 0) + 1 | 0) | 0) - 15265 | 0) && _0x78c84d > _0xe6fb55(162)) {
                _0x56fccd = (Math.imul(2, _0xb7cf3d[0] | (-10988 | 0)) - (_0xb7cf3d[0] ^ (-10988 | 0)) | 0) - 13592 | 0;
            } else {
                if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0x1d65d9.wave >= ((Math.imul(2, _0xb7cf3d[0] | (-851 | 0)) - (_0xb7cf3d[0] ^ (-851 | 0)) | 0) - 23729 | 0) && _0x78c84d > _0xe6fb55(177)) {
                    _0x56fccd = 1;
                }
            }
            _$st286c46 ^= 7074;
            break;
        case 51653:
            _0x78c84d = _0xebb1ae(_0x1d65d9);
            _$st286c46 ^= 7764;
            break;
        case 56093:
            _0xaf2234 = 0;
            _$st286c46 ^= 44195;
            break;
        case 26442:
            _0xabfec0 = Math.round(_0xc286f4 * _0x38b6d2);
            _$st286c46 ^= 18600;
            break;
        }
    }
}
function _0x8669b6(_0xc94cf4) {
    let _0x46f4ab;
    let _$st13f75c = 44148;
    while (_$st13f75c !== 41847) {
        switch (_$st13f75c) {
        case 10743:
            _0xc94cf4._0xb2bc1d = _0x46f4ab.reloadSec;
            _$st13f75c ^= 35456;
            break;
        case 48392:
            if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0xc94cf4._0xb2bc1d > 0) {
                return;
            }
            _$st13f75c ^= 3630;
            break;
        case 44148:
            _0x46f4ab = _0x47e932[_0xc94cf4._0xe6d3ae];
            _$st13f75c ^= 4476;
            break;
        case 3550:
            _$st13f75c ^= 45270;
            break;
        case 45862:
            if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0xc94cf4._0xd65a1a >= _0x46f4ab.magSize) {
                return;
            }
            _$st13f75c ^= 39633;
            break;
        }
    }
}
function _0xcd9756(_0x67771b, _0x7413c6) {
    let _$st6ca262 = 32411;
    while (_$st6ca262 !== 57598) {
        switch (_$st6ca262) {
        case 12837:
            if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0x7413c6 === _0x67771b._0xe6d3ae) {
                return;
            }
            _$st6ca262 ^= 46786;
            break;
        case 34023:
            _0x67771b._0xe6d3ae = _0x7413c6;
            _$st6ca262 ^= 36131;
            break;
        case 29657:
            _0x67771b._0xd9371a = _0xe6fb55(179);
            _$st6ca262 ^= 25808;
            break;
        case 32411:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && (_0x7413c6 < 0 || _0x7413c6 >= _0x47e932.length)) {
                return;
            }
            _$st6ca262 ^= 17452;
            break;
        case 15031:
            if (((_0xc1ebf7 | 1) & 1) === 1 && !_0x67771b.unlockedWeapons[_0x7413c6]) {
                return;
            }
            _$st6ca262 ^= 2194;
            break;
        case 2500:
            _0x67771b._0xb2bc1d = 0;
            _$st6ca262 ^= 31261;
            break;
        case 7986:
            _$st6ca262 ^= 2107;
            break;
        case 5897:
            _0x67771b._0xd65a1a = _0x47e932[_0x7413c6].magSize;
            _$st6ca262 ^= 63479;
            break;
        }
    }
}
function _0x6a8ad9(_0x2e00c4, _0xebaaca) {
    let _0x5b325d;
    let _0x1e624a;
    let _0x3387a5;
    let _0x507755;
    let _0xdd780d;
    let _0x3664d5;
    let _0x5700ec;
    let _0x3f81bf;
    let _$st473b05 = 23804;
    while (_$st473b05 !== 47923) {
        switch (_$st473b05) {
        case 6166:
            for (let _0x855ca = 0; _0x855ca < _0x5b325d.pellets; _0x855ca++) {
                const _0x68aa84 = (_0xebb1ae(_0x2e00c4) - _0xe6fb55(175)) * (((_0xb7cf3d[2] ^ ((-7358 | 1) + (-7358 & 1) | 0)) + Math.imul(2, _0xb7cf3d[2] & (-7357 | 0)) | 0) - 15226 | 0) * _0x5b325d.spread;
                const _0x7ff70f = (_0xebb1ae(_0x2e00c4) - _0xe6fb55(175)) * (~(~(_0xb7cf3d[0] | 7354) | ~~(_0xb7cf3d[0] & 7354)) - 31930 | 0) * _0x5b325d.spread;
                const _0x5cb4a5 = (_0xebb1ae(_0x2e00c4) - _0xe6fb55(175)) * (((((((_0xb7cf3d[1] | 7151) + Math.imul(7151 & 2, 7151 & 2) | 0) - ((_0xb7cf3d[1] & 7151) + Math.imul(2, 7151 & 2) | 0) | 0) + Math.imul(7151 & 1, 7151 & 1) | 0) + (~(~_0xb7cf3d[1] | -7152) - (7151 & 1) | 0) | 0 | _0xb7cf3d[1] & 7151) + ((7151 | _0xb7cf3d[1]) & (_0xb7cf3d[1] & 7151)) | 0) - 10410 | 0) * _0x5b325d.spread;
                let _0x845d5e = _0x3664d5 + _0x68aa84;
                let _0x3355 = _0x5700ec + _0x7ff70f;
                let _0x72f89f = _0x3f81bf + _0x5cb4a5;
                const _0xf7f169 = 1 / Math.max(_0xe6fb55(174), Math.sqrt(_0x845d5e * _0x845d5e + _0x3355 * _0x3355 + _0x72f89f * _0x72f89f));
                _0x845d5e *= _0xf7f169;
                _0x3355 *= _0xf7f169;
                _0x72f89f *= _0xf7f169;
                let _0xd3f3ae = _0x5b325d.range;
                for (let _0xe3796c = 0; _0xe3796c < _0x2e00c4._0x764a1b.length; _0xe3796c++) {
                    const _0x93b8ac = _0xe35915(_0x1e624a, _0x3387a5, _0x507755, _0x845d5e, _0x3355, _0x72f89f, _0x2e00c4._0x764a1b[_0xe3796c], _0xd3f3ae);
                    if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x93b8ac >= 0 && _0x93b8ac < _0xd3f3ae) {
                        _0xd3f3ae = _0x93b8ac;
                    }
                }
                let _0xf17f63 = -1;
                let _0x7bae31 = _0xd3f3ae;
                let _0xf06461 = false;
                for (let _0x4c900a = 0; _0x4c900a < _0x2e00c4._0xf12e82.length; _0x4c900a++) {
                    const _0xdb4fde = _0x2e00c4._0xf12e82[_0x4c900a];
                    if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0xdb4fde.hp <= 0) {
                        continue;
                    }
                    const _0x4ded16 = _0xdb4fde.x - _0x1e624a;
                    const _0xfbf41 = _0xdb4fde.z - _0x507755;
                    const _0x5d8e6 = _0x845d5e * _0x845d5e + _0x72f89f * _0x72f89f;
                    const _0xaa1846 = _0x5d8e6 > _0xe6fb55(174) ? (_0x4ded16 * _0x845d5e + _0xfbf41 * _0x72f89f) / _0x5d8e6 : 0;
                    if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && (_0xaa1846 <= _0xe6fb55(180) || _0xaa1846 >= _0x7bae31)) {
                        continue;
                    }
                    const _0xc39603 = _0x1e624a + _0x845d5e * _0xaa1846;
                    const _0x587e9e = _0x3387a5 + _0x3355 * _0xaa1846;
                    const _0xd5458c = _0x507755 + _0x72f89f * _0xaa1846;
                    const _0xa1ad91 = (_0xc39603 - _0xdb4fde.x) * (_0xc39603 - _0xdb4fde.x) + (_0xd5458c - _0xdb4fde.z) * (_0xd5458c - _0xdb4fde.z);
                    const _0x615c51 = _0xdb4fde.radius * _0xe6fb55(190);
                    if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0xa1ad91 <= _0x615c51 * _0x615c51 && _0x587e9e >= 0 && _0x587e9e <= _0xdb4fde.height) {
                        _0x7bae31 = _0xaa1846;
                        _0xf17f63 = _0x4c900a;
                        _0xf06461 = _0x587e9e >= _0xdb4fde.height * _0xe6fb55(173);
                    }
                }
                const _0xd42031 = _0x1e624a + _0x845d5e * _0x7bae31;
                const _0x565757 = _0x3387a5 + _0x3355 * _0x7bae31;
                const _0x6c0b = _0x507755 + _0x72f89f * _0x7bae31;
                _0xebaaca.tracers.push({
                    x0: _0x1e624a + _0x3664d5 * _0xe6fb55(185),
                    y0: _0x3387a5 - _0xe6fb55(186),
                    z0: _0x507755 + _0x3f81bf * _0xe6fb55(185),
                    x1: _0xd42031,
                    y1: _0x565757,
                    z1: _0x6c0b,
                    color: _0x5b325d.color,
                    hit: _0xf17f63 !== -1
                });
                if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0xf17f63 !== -1) {
                    const _0x94ac89 = _0x2e00c4._0xf12e82[_0xf17f63];
                    const _0xcfe227 = _0x8bfab3(_0x5b325d.damage, _0x7bae31, _0xf06461 ? 1 : 0, _0x2e00c4.wave);
                    _0x94ac89.hp -= _0xcfe227;
                    _0x94ac89.hitFlash = _0xe6fb55(186);
                    _0xebaaca.hitMarker = true;
                    if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x94ac89.hp <= 0) {
                        _0x2e00c4.kills += 1;
                        if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0xf06461) {
                            _0x2e00c4._0x806f5e += 1;
                        }
                        _0x2e00c4.combo = _0x2e00c4._0x1c7dfa > 0 ? _0x2e00c4.combo + 1 : 1;
                        _0x2e00c4._0x1c7dfa = ((_0xb7cf3d[1] ^ ((-10023 | 1) + (-10023 & 1) | 0)) + Math.imul(2, _0xb7cf3d[1] & (-10022 | 0)) | 0) + 6765 | 0;
                        const _0x648194 = _0x72daa(_0x94ac89.kind, _0x2e00c4.combo, _0xf06461 ? 1 : 0, _0x2e00c4.wave);
                        _0x2e00c4.score += _0x648194;
                        _0x2e00c4._0x8a4dce = _0xd48a44(_0x2e00c4.score, _0x2e00c4.kills, _0x2e00c4.wave, _0x2e00c4._0x806f5e);
                        _0xebaaca.killedThisTick += 1;
                        const _0x222cf9 = _0x3dc79(_0x2e00c4.kills, _0x2e00c4.wave, _0x2e00c4._0xe6d3ae);
                        if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0x222cf9 >= 0 && _0x222cf9 < _0x47e932.length) {
                            _0x2e00c4._0x31dc84.push({
                                id: _0x2e00c4.nextEntityId++,
                                _0xe6d3ae: _0x222cf9,
                                x: _0x94ac89.x,
                                z: _0x94ac89.z,
                                ttl: ~(~(((_0xb7cf3d[1] + -14501 | 0) + Math.imul(_0xb7cf3d[1] & 1, _0xb7cf3d[1] & 1) | 0) - ((_0xb7cf3d[1] | -14501) + (_0xb7cf3d[1] & 1) | 0) | 0) & ~~(~~_0xb7cf3d[1] | -14501)) - 13317 | 0
                            });
                        }
                    }
                }
            }
            _$st473b05 ^= 21579;
            break;
        case 26292:
            _0xdd780d = Math.cos(_0x2e00c4.pitch);
            _$st473b05 ^= 46412;
            break;
        case 44747:
            _0x3387a5 = _0x2e00c4.playerY + _0x6d5609;
            _$st473b05 ^= 1945;
            break;
        case 35219:
            _0xebaaca.shotFired = true;
            _$st473b05 ^= 12674;
            break;
        case 23804:
            _0x5b325d = _0x47e932[_0x2e00c4._0xe6d3ae];
            _$st473b05 ^= 19641;
            break;
        case 13542:
            _0x2e00c4._0xd9371a = _0x5b325d.fireInterval;
            _$st473b05 ^= 41223;
            break;
        case 33697:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x2e00c4._0xd65a1a <= 0) {
                _0x8669b6(_0x2e00c4);
                return;
            }
            _$st473b05 ^= 37237;
            break;
        case 32226:
            _0x5700ec = Math.sin(_0x2e00c4.pitch);
            _$st473b05 ^= 63848;
            break;
        case 23988:
            _$st473b05 ^= 59015;
            break;
        case 38369:
            _0x2e00c4.recoil = Math.min(1, _0x2e00c4.recoil + (_0x5b325d.pellets > 1 ? _0xe6fb55(178) : _0xe6fb55(189)));
            _$st473b05 ^= 7282;
            break;
        case 4820:
            _0x2e00c4._0xd65a1a -= 1;
            _$st473b05 ^= 9778;
            break;
        case 33930:
            _0x3f81bf = -Math.cos(_0x2e00c4.yaw) * _0xdd780d;
            _$st473b05 ^= 40092;
            break;
        case 43346:
            _0x507755 = _0x2e00c4.playerZ;
            _$st473b05 ^= 53222;
            break;
        case 13866:
            if (((_0xc1ebf7 | 1) & 1) === 1 && _0x2e00c4._0xd65a1a === 0) {
                _0x8669b6(_0x2e00c4);
            }
            _$st473b05 ^= 36121;
            break;
        case 4165:
            if (((_0xc1ebf7 | 1) & 1) === 1 && (_0x2e00c4._0xb2bc1d > 0 || _0x2e00c4._0xd9371a > 0)) {
                return;
            }
            _$st473b05 ^= 37860;
            break;
        case 54264:
            _0x3664d5 = -Math.sin(_0x2e00c4.yaw) * _0xdd780d;
            _$st473b05 ^= 44570;
            break;
        case 47121:
            _0x1e624a = _0x2e00c4.playerX;
            _$st473b05 ^= 5850;
            break;
        case 19549:
            if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0xebaaca.killedThisTick > 0) {
                _0x2e00c4._0xf12e82 = _0x2e00c4._0xf12e82.filter(_0xc3f996 => _0xc3f996.hp > 0);
            }
            _$st473b05 ^= 31351;
            break;
        }
    }
}
function _0x2611ee(_0x89eb8a, _0x96c12f, _0x814f86) {
    let _0xd3091;
    let _0x3dd0ca;
    let _0x29f488;
    let _0x7a27a1;
    let _0xaa343d;
    let _0x91e5a1;
    let _0xf1574c;
    let _0x9d49b0;
    let _0xaa8a78;
    let _0xaceef;
    let _0xc90070;
    let _$st6057af = 8555;
    while (_$st6057af !== 49309) {
        switch (_$st6057af) {
        case 6100:
            _0xc90070 = _0xce5f50(_0x89eb8a.wave);
            _$st6057af ^= 52345;
            break;
        case 54673:
            _0xaa8a78 = Math.sqrt(_0xf1574c * _0xf1574c + _0x9d49b0 * _0x9d49b0);
            _$st6057af ^= 35448;
            break;
        case 33903:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x89eb8a.playerY < 0) {
                _0x89eb8a.playerY = 0;
                _0x89eb8a.playerVy = 0;
            }
            _$st6057af ^= 58925;
            break;
        case 8555:
            _0xd3091 = {
                tracers: [],
                hitMarker: false,
                killedThisTick: 0,
                pickedWeapon: -1,
                waveAdvanced: false,
                playerDamaged: false,
                shotFired: false
            };
            _$st6057af ^= 11778;
            break;
        case 25154:
            if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0x814f86.fire) {
                _0x6a8ad9(_0x89eb8a, _0xd3091);
            }
            _$st6057af ^= 31338;
            break;
        case 23910:
            _$st6057af ^= 53078;
            break;
        case 23087:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x814f86.jump && _0x89eb8a.playerY <= _0xe6fb55(166)) {
                _0x89eb8a.playerVy = _0xe6fb55(161);
            }
            _$st6057af ^= 14007;
            break;
        case 28203:
            for (let _0x654e71 = 0; _0x654e71 < _0x89eb8a._0xf12e82.length; _0x654e71++) {
                const _0x62adb8 = _0x89eb8a._0xf12e82[_0x654e71];
                if (((_0xc1ebf7 | 1) & 1) === 1 && _0x62adb8.hitFlash > 0) {
                    _0x62adb8.hitFlash = Math.max(0, _0x62adb8.hitFlash - _0x96c12f);
                }
                if (((_0xc1ebf7 | 1) & 1) === 1 && _0x62adb8.attackCooldown > 0) {
                    _0x62adb8.attackCooldown = Math.max(0, _0x62adb8.attackCooldown - _0x96c12f);
                }
                const _0x7299f4 = _0x89eb8a.playerX - _0x62adb8.x;
                const _0xf04892 = _0x89eb8a.playerZ - _0x62adb8.z;
                const _0x955f4 = Math.max(_0xe6fb55(166), Math.sqrt(_0x7299f4 * _0x7299f4 + _0xf04892 * _0xf04892));
                _0x62adb8.yaw = Math.atan2(_0x7299f4, _0xf04892);
                let _0xee8e0e = _0x7299f4 / _0x955f4 * _0x62adb8.speed * _0x96c12f;
                let _0xde71e9 = _0xf04892 / _0x955f4 * _0x62adb8.speed * _0x96c12f;
                for (let _0xdf7c19 = 0; _0xdf7c19 < _0x89eb8a._0xf12e82.length; _0xdf7c19++) {
                    if (((_0xc1ebf7 | 1) & 1) === 1 && _0x654e71 === _0xdf7c19) {
                        continue;
                    }
                    const _0x18356f = _0x89eb8a._0xf12e82[_0xdf7c19];
                    const _0x735b14 = _0x62adb8.x - _0x18356f.x;
                    const _0xf54820 = _0x62adb8.z - _0x18356f.z;
                    const _0xa87cec = _0x62adb8.radius + _0x18356f.radius + _0xe6fb55(179);
                    const _0xdb4495 = _0x735b14 * _0x735b14 + _0xf54820 * _0xf54820;
                    if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0xdb4495 > _0xe6fb55(159) && _0xdb4495 < _0xa87cec * _0xa87cec) {
                        const _0xa6651c = Math.sqrt(_0xdb4495);
                        const _0x1ceb67 = (_0xa87cec - _0xa6651c) * _0xe6fb55(172) * _0x96c12f;
                        _0xee8e0e += _0x735b14 / _0xa6651c * _0x1ceb67;
                        _0xde71e9 += _0xf54820 / _0xa6651c * _0x1ceb67;
                    }
                }
                if (((_0xc1ebf7 | 1) & 1) === 1 && _0x955f4 > _0x62adb8.radius + _0x45f8d1 + _0xe6fb55(189)) {
                    const _0xb2767b = _0x962c31(_0x62adb8.x + _0xee8e0e, _0x62adb8.z + _0xde71e9, _0x62adb8.radius, _0x89eb8a._0x764a1b);
                    _0x62adb8.x = _0xb2767b.x;
                    _0x62adb8.z = _0xb2767b.z;
                    _0x62adb8.stridePhase += _0x96c12f * _0x62adb8.speed * _0xe6fb55(168);
                } else {
                    if (((_0xc1ebf7 | 1) & 1) === 1 && _0x62adb8.attackCooldown <= 0) {
                        const _0xd77f7c = _0x62adb8.kind === ((((_0xb7cf3d[2] | 756) + Math.imul(_0xb7cf3d[2] & 1, 1 & _0xb7cf3d[2]) | 0) + (~(Math.imul(2, _0xb7cf3d[2] & 756 | _0xb7cf3d[2] & 1) - (756 & _0xb7cf3d[2] ^ ((_0xb7cf3d[2] + 1 | 0) - (_0xb7cf3d[2] | 1) | 0)) | 0) + 1 | 0) | 0) - 23243 | 0) ? (~(_0xb7cf3d[1] & 14255) & (((_0xb7cf3d[1] ^ 14255) + Math.imul(14255 & 1, 14255 & 1) | 0) + ((_0xb7cf3d[1] & 14255) - (14255 & 1) | 0) | 0)) - 15104 | 0 : _0x62adb8.kind === 1 ? (((16226 | _0xb7cf3d[1]) ^ 16226 & _0xb7cf3d[1]) + Math.imul(2, (_0xb7cf3d[1] | 16226) & (_0xb7cf3d[1] & 16226)) | 0) - 19477 | 0 : ((_0xb7cf3d[0] ^ ((-4505 | 1) + (-4505 & 1) | 0)) + Math.imul(2, _0xb7cf3d[0] & (-4504 | 0)) | 0) - 20066 | 0;
                        _0x89eb8a.hp = Math.max(0, _0x89eb8a.hp - _0xd77f7c);
                        _0x62adb8.attackCooldown = _0xe6fb55(178);
                        _0xd3091.playerDamaged = true;
                        if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0x89eb8a.hp <= 0) {
                            _0x89eb8a.alive = false;
                        }
                    }
                }
            }
            _$st6057af ^= 14263;
            break;
        case 27800:
            _0x89eb8a.playerVy -= (((((((_0xb7cf3d[1] | 1213) + Math.imul(1213 & 2, 1213 & 2) | 0) - ((_0xb7cf3d[1] & 1213) + Math.imul(2, 1213 & 2) | 0) | 0) + Math.imul(1213 & 1, 1213 & 1) | 0) + (~(~_0xb7cf3d[1] | -1214) - (1213 & 1) | 0) | 0 | _0xb7cf3d[1] & 1213) + ((1213 | _0xb7cf3d[1]) & (_0xb7cf3d[1] & 1213)) | 0) - 4456 | 0) * _0x96c12f;
            _$st6057af ^= 65192;
            break;
        case 27561:
            return _0xd3091;
        case 3945:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && !_0x89eb8a.alive) {
                return _0xd3091;
            }
            _$st6057af ^= 31632;
            break;
        case 42117:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x814f86.selectWeapon >= 0) {
                _0xcd9756(_0x89eb8a, _0x814f86.selectWeapon);
            }
            _$st6057af ^= 32967;
            break;
        case 9502:
            if ((7 * (_0xc1ebf7 * _0xc1ebf7) - 1) % 7 !== 0 && _0x89eb8a._0x1c7dfa > 0) {
                _0x89eb8a._0x1c7dfa = Math.max(0, _0x89eb8a._0x1c7dfa - _0x96c12f);
                if (((_0xc1ebf7 | 1) & 1) === 1 && _0x89eb8a._0x1c7dfa === 0) {
                    _0x89eb8a.combo = 0;
                }
            }
            _$st6057af ^= 7325;
            break;
        case 6184:
            _0x89eb8a._0x8250fa -= _0x96c12f;
            _$st6057af ^= 4092;
            break;
        case 10297:
            _0x3dd0ca = _0xe6fb55(170);
            _$st6057af ^= 36175;
            break;
        case 44519:
            _0xaceef = _0x962c31(_0x89eb8a.playerX + _0xf1574c * _0x3dd0ca * _0x96c12f, _0x89eb8a.playerZ + _0x9d49b0 * _0x3dd0ca * _0x96c12f, _0x45f8d1, _0x89eb8a._0x764a1b);
            _$st6057af ^= 14281;
            break;
        case 40475:
            _0x89eb8a.recoil = Math.max(0, _0x89eb8a.recoil - _0x96c12f * _0xe6fb55(187));
            _$st6057af ^= 15111;
            break;
        case 29945:
            _0x89eb8a.elapsed += _0x96c12f;
            _$st6057af ^= 63758;
            break;
        case 38455:
            _0xf1574c = _0x29f488 * _0x814f86.forward + _0xaa343d * _0x814f86.strafe;
            _$st6057af ^= 20047;
            break;
        case 42358:
            _0x29f488 = -Math.sin(_0x89eb8a.yaw);
            _$st6057af ^= 26009;
            break;
        case 1626:
            _0x91e5a1 = -Math.sin(_0x89eb8a.yaw);
            _$st6057af ^= 36973;
            break;
        case 56237:
            if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0x89eb8a._0x8250fa <= 0 && _0x89eb8a._0xf12e82.length < _0xc90070) {
                _0x2bfed3(_0x89eb8a);
                _0x89eb8a._0x8250fa = _0x69476(_0x89eb8a.wave);
            }
            _$st6057af ^= 46470;
            break;
        case 55416:
            _0x9d49b0 = _0x7a27a1 * _0x814f86.forward + _0x91e5a1 * _0x814f86.strafe;
            _$st6057af ^= 3561;
            break;
        case 14723:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x89eb8a._0x47268 >= _0xa126b5) {
                _0x89eb8a._0x47268 -= _0xa126b5;
                _0x89eb8a.wave += 1;
                _0xd3091.waveAdvanced = true;
                _0x89eb8a._0x8a4dce = _0xd48a44(_0x89eb8a.score, _0x89eb8a.kills, _0x89eb8a.wave, _0x89eb8a._0x806f5e);
            }
            _$st6057af ^= 40198;
            break;
        case 36343:
            _0x89eb8a._0x47268 += _0x96c12f;
            _$st6057af ^= 5100;
            break;
        case 24553:
            if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0xaa8a78 > 1) {
                _0xf1574c /= _0xaa8a78;
                _0x9d49b0 /= _0xaa8a78;
            }
            _$st6057af ^= 61966;
            break;
        case 37424:
            _0x89eb8a.playerY += _0x89eb8a.playerVy * _0x96c12f;
            _$st6057af ^= 5727;
            break;
        case 9282:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x814f86.reload) {
                _0x8669b6(_0x89eb8a);
            }
            _$st6057af ^= 4325;
            break;
        case 39956:
            _0xaa343d = Math.cos(_0x89eb8a.yaw);
            _$st6057af ^= 39502;
            break;
        case 42268:
            if (((_0xc1ebf7 | 1) & 1) === 1 && _0x89eb8a._0xd9371a > 0) {
                _0x89eb8a._0xd9371a = Math.max(0, _0x89eb8a._0xd9371a - _0x96c12f);
            }
            _$st6057af ^= 32770;
            break;
        case 13479:
            if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x89eb8a._0xb2bc1d > 0) {
                _0x89eb8a._0xb2bc1d -= _0x96c12f;
                if (_0xc1ebf7 * (_0xc1ebf7 + 1) * (_0xc1ebf7 + 2) % 6 === 0 && _0x89eb8a._0xb2bc1d <= 0) {
                    _0x89eb8a._0xb2bc1d = 0;
                    _0x89eb8a._0xd65a1a = _0x47e932[_0x89eb8a._0xe6d3ae].magSize;
                }
            }
            _$st6057af ^= 7326;
            break;
        case 39470:
            _0x89eb8a.playerX = _0xaceef.x;
            _$st6057af ^= 64095;
            break;
        case 22940:
            for (let _0xcf139b = _0x89eb8a._0x31dc84.length - 1; _0xcf139b >= 0; _0xcf139b--) {
                const _0xf5d47f = _0x89eb8a._0x31dc84[_0xcf139b];
                _0xf5d47f.ttl -= _0x96c12f;
                const _0xa5418d = _0x89eb8a.playerX - _0xf5d47f.x;
                const _0xbbb77e = _0x89eb8a.playerZ - _0xf5d47f.z;
                if (((_0xc1ebf7 | 1) & 1) === 1 && _0xa5418d * _0xa5418d + _0xbbb77e * _0xbbb77e <= _0xe6fb55(182) * _0xe6fb55(182)) {
                    _0x89eb8a.unlockedWeapons[_0xf5d47f._0xe6d3ae] = true;
                    _0x89eb8a._0xe6d3ae = _0xf5d47f._0xe6d3ae;
                    _0x89eb8a._0xd65a1a = _0x47e932[_0xf5d47f._0xe6d3ae].magSize;
                    _0x89eb8a._0xb2bc1d = 0;
                    _0x89eb8a._0xd9371a = _0xe6fb55(163);
                    _0xd3091.pickedWeapon = _0xf5d47f._0xe6d3ae;
                    _0x89eb8a._0x31dc84.splice(_0xcf139b, 1);
                    continue;
                }
                if ((_0xc1ebf7 * (_0xc1ebf7 + 1) & 1) === 0 && _0xf5d47f.ttl <= 0) {
                    _0x89eb8a._0x31dc84.splice(_0xcf139b, 1);
                }
            }
            _$st6057af ^= 12853;
            break;
        case 24689:
            _0x89eb8a.playerZ = _0xaceef.z;
            _$st6057af ^= 14942;
            break;
        case 49391:
            _0x7a27a1 = -Math.cos(_0x89eb8a.yaw);
            _$st6057af ^= 23803;
            break;
        }
    }
}
const _0x6afd84 = function (_0x3d0799) {
    return (_0x3d0799 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(727);
const _0x762402 = function (_0x11e71e, _0x282a9f) {
    const _0xfe4987 = [];
    for (let _0xa690d9 = 0; _0xa690d9 < _0x11e71e.length; _0xa690d9++) {
        _0xfe4987.push((_0x11e71e[_0xa690d9] ^ _0x282a9f) >>> 0);
    }
    return _0xfe4987;
}([
    1817331834,
    1817332904,
    1817325038,
    2121655133,
    328686386
], 1817331157);
var _0x6d903d;
function _0x812fb7() {
    if (((_0x6afd84 | 1) & 1) === 1 && _0x6d903d) {
        return _0x6d903d;
    }
    ;
    let _0xbebf5e;
    if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && typeof Buffer !== 'undefined') {
        _0xbebf5e = Buffer.from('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', String.fromCharCode(((47 | 77) + Math.imul(47 & 1, 1 & 47) | 0) + (~(Math.imul(2, 47 & 77 | 47 & 1) - (77 & 47 ^ ((48 | 0) - (47 | 1) | 0)) | 0) + 1 | 0) | 0, (77 | 44) - 12 | 0, ((77 | 62) + (-1 - (((139 | 0) + Math.imul(139 | 0, 139 | 0) | 0) - ((62 | 77) + (Math.imul(-15 | 0, -15 | 0) + Math.imul(4, Math.imul(62, 77)) | 0) | 0) | 0) | 0) | 0) - (62 | 77 | (-13 | 0)) | 0, ((40 | 77) + Math.imul(40 & 1, 1 & 40) | 0) + (~(Math.imul(2, 40 & 77 | 40 & 1) - (77 & 40 ^ ((41 | 0) - (40 | 1) | 0)) | 0) + 1 | 0) | 0, ((77 | 123) + (-1 - (((200 | 0) + Math.imul(200 | 0, 200 | 0) | 0) - ((123 | 77) + (Math.imul(46 | 0, 46 | 0) + Math.imul(4, Math.imul(123, 77)) | 0) | 0) | 0) | 0) | 0) - (123 | 77 | (-74 | 0)) | 0, ((121 | 77) + Math.imul(121 & 1, 1 & 121) | 0) + (~(Math.imul(2, 121 & 77 | 121 & 1) - (77 & 121 ^ ((122 | 0) - (121 | 1) | 0)) | 0) + 1 | 0) | 0));
    } else {
        const _0x4b6ba9 = atob('O67GooaUU3JLufQjH0G6lyNuTcSWJ28wu5YnEEy96SIRQLzqIB5CwOuYFEjA7JoXSbb82BQj2e3aCz7X7t0KJsvh3QHJseIUCXiynP0NfPej0ANw92VWveGoxdUNPaqn0EF+6+SVAj+o2dZDfO2alyJ3j5uXzNlCMLZoMnxmdKF10u+Kg4gWZbJVNUkfXdEJyJ/EO3enk8s/b6ObxR1s5gFG7qHe5oHgqK1gv1JMXLfEcPeZdD9LHHuPyDtlHIjqMmEdk7J0YXKK+XVzKv+5NU9RjLo+ESLO+QRkU/zcLSbNL0PnGHSEvi44VaP4bJ/OUXEtaHeD/CgRS8Twbj1Jxh8mU0aH1SE/S/j2STNNuNcgYm6/zCUQb7jJIGBuvoQHEwCjmkxUQdWrJhUyn+/4FgOwhvoXSbDk0SlC8j02grKxkv0NSrPrngp2v8PYTJNxQToKOnozOMIEieTzDjypjb5AfdqjznNerJXQCF6tNZXb5AdSbInaXkvJejFBXh7yjV9oTZMKJbvLeHWHnow5eKmTjDg2hZGO127rns8dbIeT7Dxr1dRD/YLo668faXiWgzAGepfJMGRRqcJyh5Ivbkwgrz985mR/jtkxJEX+2TFuU4e6NkhQj7vQZCCu/VsmrYCNCmQUgdIqGRVA/144V8PwWlqphIFcW7aFgg8eCYfTIDxNx3TPyMrGhwIYQbn8IhpMsLYlM0//7WQTRZ3pBxMAvYFKVEHO7plVQ7Hm+BdhsEua4L4OeKR6ZLLN3EpoO0ad16RMVKZ5Fd6iIQwJxKMuDQq97iYIe6ml0wWSr64FkLSCxz5w3rIpc5g2meKzztUjYDc7tyQIukgpWi12P7RPevW2oXv4d3reezo3steowpsN2BqwWnwemjpUUxRKZU2GHaWGP679FskkDy7cUdT6hgOY51r+MbcFJLMIgfPXZWFQo5HTlGia/NpOh8op+gCqgGZHP/+8Xxca3MKXV1Wkw5rKgg903sDN06taf6jxzpB46OMSS7ydWtV9NBFjzo3dIlnI4DYfi+fFJIE3eeiNb9lUlNyVl4cf1K2fip9cbO6QTI9VXuSZ4NWqW++4sST4a8WkrB9dswLZx5NjJRIEuJ9pzJq2zCDs4ag4ka41TwE4J864wfZrs4FsvYWQyPftb5mZN8iCkqJ3ZyZ6y/uOxQXAg7pnfMbjOKyXn1YRVAOwFm4RK03poilhsWkYmjwuS3zEJrgOsuL4tS2RI0ZDk507qgzKuoTj/JPFk0FKjSsxF34o8V7SNu4kKahcGWE8XWmRmaoaIbO9IMfD7EKBfHfhuXKB/hgUfJwGvioNPdkoC+nGYw5vE3gWSdHaaIdnAZ8TnEqsNHIi/M/mCZq/IJ8k9ClapEBFptXR6bheCvf2tKKFDwlxYOWT+IRQHKeedRRyllEFOkuHtNo4TZQzErvA2ex1mbdn3ZfTBXNYEyahhpCEGHI5PEUvx5+BHb1LFM/oxMSwUAlGKxbQ4OygZGAEggg1othFIe4/8F2iZVRhA4Gu6g2fGai8cgD4DFwC8rTxbVECzeHLKamcmAEeQ645/m28awbwkJ1vE6lQwFi6btI8o0AFYBx0GDhPUFxSv68ziXG5shO6zaUDS+HipjyjhqqlH4cmjKIJajEtB46/+bX0dGBPrtNuy9m+MycD8BUf6n2f3wf8VKqTrEVQZD9tAWEIEmrjdrhdwCejD3/W6MFpNE69/EHSuWgkk9bkMRidPTfeN2lKq4NTPKgWuqIE2s4kw5F6O4U3rz0HatM+cLcjxLDHymMFIkvCXgyJZUm+3giDynouFO8rha/Hh8L1aEUGBvVR7uY7lxAZjJDzuXCoy3knjBCAek08GdCL/nL0u0/CJeZJP7O35lHXk4iriSZDro9XdmAb77bMts4wNkHvczQzAS770Zhn5Lcntd+2UlqJX60nfLde2rzaf6kntrRARILfC6nqljdxlOgIXhiZilFPN3D/UOCPPt9/TcF2ysuKAVSMunwVbwUKx7Q7bBTgIV+nK89OyoqYNLk+RUaa0v8SFv5YSBnSgQ5WRXo8pL2GJbjV2yPeL9cIjOlTsidxc36btespMzzP4NQ65QbKdGc6KywrpMy0NdRMF0rdjSdVCuIXcsPn78atywz71KlXAhovVIJu');
        _0xbebf5e = new Uint8Array(_0x4b6ba9.length);
        for (let _0x5ade47 = 0; _0x5ade47 < _0x4b6ba9.length; _0x5ade47++) {
            _0xbebf5e[_0x5ade47] = _0x4b6ba9.charCodeAt(_0x5ade47);
        }
    }
    const _0x4121a8 = ((typeof Object.freeze === 'function' ? (Math.imul(2, _0x762402[1] | (-2615 | 0)) - (_0x762402[1] ^ (-2615 | 0)) | 0) + 276 | 0 : 0) ^ Math.imul(((_0x762402[1] ^ ((-4115 | 1) + (-4115 & 1) | 0)) + Math.imul(2, _0x762402[1] & (-4114 | 0)) | 0) + 1690 | 0, (~(_0x762402[0] & 13471) & (((_0x762402[0] ^ 13471) + Math.imul(13471 & 1, 13471 & 1) | 0) + ((_0x762402[0] & 13471) - (13471 & 1) | 0) | 0)) - 14625 | 0) & ((((_0x762402[0] | 6897) + Math.imul(_0x762402[0] & 2, _0x762402[0] & 2) | 0) + ((_0x762402[0] & 6897) - Math.imul(2, _0x762402[0] & 2) | 0) | 0) - 10145 | 0) ^ Array.prototype.push.length << (((((((_0x762402[0] | 4334) + Math.imul(4334 & 2, 4334 & 2) | 0) - ((_0x762402[0] & 4334) + Math.imul(2, 4334 & 2) | 0) | 0) + Math.imul(4334 & 1, 4334 & 1) | 0) + (~(~_0x762402[0] | -4335) - (4334 & 1) | 0) | 0 | _0x762402[0] & 4334) + ((4334 | _0x762402[0]) & (_0x762402[0] & 4334)) | 0) - 7833 | 0) ^ (typeof Uint8Array === 'function' ? ((_0x762402[2] ^ 5633 ^ Math.imul(2, _0x762402[2] & 5633)) + Math.imul(2, (_0x762402[2] ^ 5633) & Math.imul(2, _0x762402[2] & 5633)) | 0) - 32277 | 0 : 0)) & (((((_0x762402[1] ^ 9361) + (9361 & _0x762402[1]) | 0) ^ 9361 & _0x762402[1]) + Math.imul(2, ((9361 ^ _0x762402[1]) + (((_0x762402[1] + 9361 | 0) + Math.imul(_0x762402[1] + 9361 | 0, _0x762402[1] + 9361 | 0) | 0) - ((_0x762402[1] | 9361) + (Math.imul(_0x762402[1] - 9361 | 0, _0x762402[1] - 9361 | 0) + Math.imul(4, Math.imul(_0x762402[1], 9361)) | 0) | 0) | 0) | 0) & (_0x762402[1] & 9361)) | 0) - 11535 | 0);
    const _0xe4fd4a = (_0xbebf5e[0] << ((((8522 | _0x762402[0]) + (-1 - (((_0x762402[0] + 8522 | 0) + Math.imul(_0x762402[0] + 8522 | 0, _0x762402[0] + 8522 | 0) | 0) - ((_0x762402[0] | 8522) + (Math.imul(_0x762402[0] - 8522 | 0, _0x762402[0] - 8522 | 0) + Math.imul(4, Math.imul(_0x762402[0], 8522)) | 0) | 0) | 0) | 0) | 0) - (_0x762402[0] | 8522 | (-1 - ~(~_0x762402[0] | -8523) | 0)) | 0) - 11469 | 0) | _0xbebf5e[1] << (((_0x762402[2] ^ ((-4489 | 1) + (-4489 & 1) | 0)) + Math.imul(2, _0x762402[2] & (-4488 | 0)) | 0) - 22179 | 0) | _0xbebf5e[(((10527 | _0x762402[0]) ^ 10527 & _0x762402[0]) + Math.imul(2, (_0x762402[0] | 10527) & (_0x762402[0] & 10527)) | 0) - 14028 | 0] << (~(~(((_0x762402[2] + -6973 | 0) + Math.imul(_0x762402[2] & 1, _0x762402[2] & 1) | 0) - ((_0x762402[2] | -6973) + (_0x762402[2] & 1) | 0) | 0) & ~~(~~_0x762402[2] | -6973)) - 29439 | 0) | _0xbebf5e[(Math.imul(2, _0x762402[2] | (-5185 | 0)) - (_0x762402[2] ^ (-5185 | 0)) | 0) - 21495 | 0]) >>> 0;
    const _0x46b54a = new Uint8Array(_0xbebf5e.length - ((Math.imul(2, _0x762402[2] | (-4554 | 0)) - (_0x762402[2] ^ (-4554 | 0)) | 0) - 22125 | 0));
    for (let _0x5ade47 = 0; _0x5ade47 < _0x46b54a.length; _0x5ade47++) {
        _0x46b54a[_0x5ade47] = (_0xbebf5e[_0x5ade47 + ((((_0x762402[2] | 13931) + Math.imul(_0x762402[2] & 1, 1 & _0x762402[2]) | 0) + (~(Math.imul(2, _0x762402[2] & 13931 | _0x762402[2] & 1) - (13931 & _0x762402[2] ^ ((_0x762402[2] + 1 | 0) - (_0x762402[2] | 1) | 0)) | 0) + 1 | 0) | 0) - 24140 | 0)] ^ ((((1112 | _0x762402[1]) - ~(~_0x762402[1] | -1113) | 0) - 3205 | 0) + Math.imul(_0x5ade47, (((_0x762402[2] | 11579) + Math.imul(_0x762402[2] & 2, _0x762402[2] & 2) | 0) + ((_0x762402[2] & 11579) - Math.imul(2, _0x762402[2] & 2) | 0) | 0) - 38211 | 0) ^ _0x4121a8)) & (((7141 | _0x762402[1]) - ~(~_0x762402[1] | -7142) | 0) - 4505 | 0);
    }
    let _0x5a31fb = ~(~(((3809814398 | 0) + Math.imul(3832066244 & 1, 3832066244 & 1) | 0) - ((3832066244 | -22251846) + (3832066244 & 1) | 0) | 0) & -18024706) >>> 0;
    const _0xcb1643 = (((3427116250 | 22251845) + Math.imul(3427116250 & 1, 1 & 3427116250) | 0) + (~(Math.imul(2, 3427116250 & 22251845 | 3427116250 & 1) - (22251845 & 3427116250 ^ ((3427116251 | 0) - (3427116250 | 1) | 0)) | 0) + 1 | 0) | 0) >>> 0;
    for (let _0x5ade47 = 0; _0x5ade47 < _0x46b54a.length; _0x5ade47++) {
        _0x5a31fb ^= _0x46b54a[_0x5ade47];
        _0x5a31fb = Math.imul(_0x5a31fb, _0xcb1643);
    }
    if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && _0x5a31fb >>> 0 !== _0xe4fd4a) {
        throw new Error(String.fromCharCode((90 | 31) - 26 | 0, -1 & (((5 ^ 90) + Math.imul(90 & 1, 90 & 1) | 0) + ((5 & 90) - (90 & 1) | 0) | 0), (90 | 25) - 24 | 0, -19 & (((18 ^ 90) + Math.imul(90 & 1, 90 & 1) | 0) + ((18 & 90) - (90 & 1) | 0) | 0), -17 & (((17 ^ 90) + Math.imul(90 & 1, 90 & 1) | 0) + ((17 & 90) - (90 & 1) | 0) | 0)));
    }
    const _0xee94db = new WebAssembly.Instance(new WebAssembly.Module(_0x46b54a)).exports;
    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && !_0xee94db.zd(_0x4121a8)) {
        throw new Error(String.fromCharCode(((90 | 31) + (-1 - (((121 | 0) + Math.imul(121 | 0, 121 | 0) | 0) - ((31 | 90) + (Math.imul(-59 | 0, -59 | 0) + Math.imul(4, Math.imul(31, 90)) | 0) | 0) | 0) | 0) | 0) - (31 | 90 | (-27 | 0)) | 0, ((90 | 5) + (-1 - (((95 | 0) + Math.imul(95 | 0, 95 | 0) | 0) - ((5 | 90) + (Math.imul(-85 | 0, -85 | 0) + Math.imul(4, Math.imul(5, 90)) | 0) | 0) | 0) | 0) | 0) - (5 | 90 | (-1 | 0)) | 0, -25 & (((25 ^ 90) + Math.imul(90 & 1, 90 & 1) | 0) + ((25 & 90) - (90 & 1) | 0) | 0), 72, -17 & (((17 ^ 90) + Math.imul(90 & 1, 90 & 1) | 0) + ((17 & 90) - (90 & 1) | 0) | 0)));
    }
    _0x6d903d = _0xee94db;
    return _0xee94db;
}
var _0x1988ef;
function _0xc495a4(_0xdd0950, _0xe16de5, _0x43a096) {
    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && !_0x1988ef) {
        const _0xee94db = _0x812fb7();
        const _0xc3e092 = new Uint8Array(_0xee94db.fi.buffer, 0, (((9764 | _0x762402[1]) ^ 9764 & _0x762402[1]) + Math.imul(2, (_0x762402[1] | 9764) & (_0x762402[1] & 9764)) | 0) - 11188 | 0);
        let _0x273a58 = ((_0x762402[0] ^ 15728 ^ Math.imul(2, _0x762402[0] & 15728)) + Math.imul(2, (_0x762402[0] ^ 15728) & Math.imul(2, _0x762402[0] & 15728)) | 0) - 19227 | 0;
        const _0x9dd05a = () => {
            const _0xff83b6 = _0xc3e092[_0x273a58] << (((_0x762402[0] ^ 14487 ^ Math.imul(2, _0x762402[0] & 14487)) + Math.imul(2, (_0x762402[0] ^ 14487) & Math.imul(2, _0x762402[0] & 14487)) | 0) - 17982 | 0) | _0xc3e092[_0x273a58 + 1];
            _0x273a58 += ~(~(_0x762402[0] | 9161) | ~~(_0x762402[0] & 9161)) - 11876 | 0;
            return _0xff83b6;
        };
        const _0x114050 = _0x9dd05a();
        const _0x1133b2 = Object.create(null);
        for (let _0x5ade47 = 0; _0x5ade47 < _0x114050; _0x5ade47++) {
            const _0xe7ff99 = _0x9dd05a();
            const _0x535d2a = _0x9dd05a();
            const _0x71922 = _0x9dd05a();
            _0x1133b2[_0xe7ff99] = [
                _0x535d2a,
                _0x71922
            ];
        }
        const _0xa2b1e8 = _0x9dd05a();
        const _0xf425492 = new Array(_0xa2b1e8);
        const _0xd7544d = new DataView(_0xc3e092.buffer, _0xc3e092.byteOffset, _0xc3e092.byteLength);
        const _0x73c8b8 = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0x5ade47 = 0; _0x5ade47 < _0xa2b1e8; _0x5ade47++) {
            const _0xdf7430 = _0xc3e092[_0x273a58++];
            if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && _0xdf7430 === 0) {
                _0xf425492[_0x5ade47] = void 0;
            } else {
                if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && _0xdf7430 === 1) {
                    _0xf425492[_0x5ade47] = null;
                } else {
                    if (((_0x6afd84 | 1) & 1) === 1 && _0xdf7430 === ((_0x762402[1] + (((-4327 ^ 1) + Math.imul((-4327 | 0) & 1, -4327 & 1) | 0) + (Math.imul(2, (-4327 | 0) & 1) - ((-4327 | 0) & 1) | 0) | 0) | 0) + 1899 | 0)) {
                        _0xf425492[_0x5ade47] = false;
                    } else {
                        if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xdf7430 === (((12544 | _0x762402[0]) - ~(~_0x762402[0] | -12545) | 0) - 15532 | 0)) {
                            _0xf425492[_0x5ade47] = true;
                        } else {
                            if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && _0xdf7430 === (((_0x762402[2] ^ ((-11486 | 1) + (-11486 & 1) | 0)) + Math.imul(2, _0x762402[2] & (-11485 | 0)) | 0) - 15194 | 0)) {
                                _0xf425492[_0x5ade47] = _0xd7544d.getFloat64(_0x273a58, false);
                                _0x273a58 += (~(_0x762402[0] & 3282) & (((_0x762402[0] ^ 3282) + Math.imul(3282 & 1, 3282 & 1) | 0) + ((_0x762402[0] & 3282) - (3282 & 1) | 0) | 0)) - 373 | 0;
                            } else {
                                if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xdf7430 === (((_0x762402[0] ^ 10362 ^ Math.imul(2, _0x762402[0] & 10362)) + Math.imul(2, (_0x762402[0] ^ 10362) & Math.imul(2, _0x762402[0] & 10362)) | 0) - 13860 | 0)) {
                                    const _0x791c80 = _0x9dd05a();
                                    const _0x77bf0c = _0xc3e092.subarray(_0x273a58, _0x273a58 + _0x791c80);
                                    _0x273a58 += _0x791c80;
                                    _0xf425492[_0x5ade47] = _0x73c8b8 ? _0x73c8b8.decode(_0x77bf0c) : Buffer.from(_0x77bf0c).toString(String.fromCharCode(-3 & (((71 ^ 50) + Math.imul(50 & 1, 50 & 1) | 0) + ((71 & 50) - (50 & 1) | 0) | 0), -3 & (((70 ^ 50) + Math.imul(50 & 1, 50 & 1) | 0) + ((70 & 50) - (50 & 1) | 0) | 0), ((84 | 50) + Math.imul(84 & 1, 1 & 84) | 0) + (~(Math.imul(2, 84 & 50 | 84 & 1) - (50 & 84 ^ ((85 | 0) - (84 | 1) | 0)) | 0) + 1 | 0) | 0, ((50 | 10) + (-1 - (((60 | 0) + Math.imul(60 | 0, 60 | 0) | 0) - ((10 | 50) + (Math.imul(-40 | 0, -40 | 0) + Math.imul(4, Math.imul(10, 50)) | 0) | 0) | 0) | 0) | 0) - (10 | 50 | (-3 | 0)) | 0));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0xfe61da = _0x9dd05a();
        const _0x5efb3b2 = _0xc3e092.subarray(_0x273a58, _0x273a58 + _0xfe61da);
        _0x1988ef = [
            _0x1133b2,
            _0xf425492,
            _0x5efb3b2,
            _0xee94db.ay
        ];
    }
    const _0xbd694a = _0x1988ef[0][_0xdd0950];
    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && !_0xbd694a) {
        throw new Error(String.fromCharCode(69, 95, ((105 | 38) + (-1 - (((143 | 0) + Math.imul(143 | 0, 143 | 0) | 0) - ((38 | 105) + (Math.imul(-67 | 0, -67 | 0) + Math.imul(4, Math.imul(38, 105)) | 0) | 0) | 0) | 0) | 0) - (38 | 105 | (-33 | 0)) | 0, -42 & (((57 ^ 105) + Math.imul(105 & 1, 105 & 1) | 0) + ((57 & 105) - (105 & 1) | 0) | 0)));
    }
    const _0xf42549 = _0x1988ef[1];
    const _0x5efb3b = _0x1988ef[(_0x762402[1] + (((-16086 ^ 1) + Math.imul((-16086 | 0) & 1, -16086 & 1) | 0) + (Math.imul(2, (-16086 | 0) & 1) - ((-16086 | 0) & 1) | 0) | 0) | 0) + 13658 | 0];
    const _0xac5302 = _0x1988ef[(((6187 | _0x762402[0]) ^ 6187 & _0x762402[0]) + Math.imul(2, (_0x762402[0] | 6187) & (_0x762402[0] & 6187)) | 0) - 9687 | 0];
    const _0x7192 = _0xbd694a[1];
    const _0x3a1b96 = new Array(_0x7192);
    for (let _0x5ade47 = 0; _0x5ade47 < _0x43a096.length && _0x5ade47 < _0x7192; _0x5ade47++) {
        _0x3a1b96[_0x5ade47] = _0x43a096[_0x5ade47];
    }
    const _0x35a5de = [];
    const _0x9cb8d5 = [];
    let _0x74c54a = _0xbd694a[0];
    const _0xc38e33 = () => {
        const _0xff83b6 = _0x5efb3b[_0x74c54a] << (((_0x762402[1] ^ ((-10718 | 1) + (-10718 & 1) | 0)) + Math.imul(2, _0x762402[1] & (-10717 | 0)) | 0) + 8296 | 0) | _0x5efb3b[_0x74c54a + 1];
        _0x74c54a += ((7801 | _0x762402[1]) - ~(~_0x762402[1] | -7802) | 0) - 5890 | 0;
        return _0xff83b6;
    };
    const _0xf14c67 = (_0x7165c0, _0x99e25, _0x5df945) => {
        let _0xf820e6;
        switch (_0x7165c0) {
        case 19:
            _0xf820e6 = _0x99e25 * _0x5df945;
            break;
        case 27:
            _0xf820e6 = _0x99e25 == _0x5df945;
            break;
        case 14:
            _0xf820e6 = _0x99e25 | _0x5df945;
            break;
        case 15:
            _0xf820e6 = _0x99e25 / _0x5df945;
            break;
        case 30:
            _0xf820e6 = ~((_0x99e25 | 0) & (_0x5df945 | 0)) & ((((_0x99e25 | 0) ^ (_0x5df945 | 0)) + Math.imul((_0x5df945 | 0) & 1, (_0x5df945 | 0) & 1) | 0) + (((_0x99e25 | 0) & (_0x5df945 | 0)) - ((_0x5df945 | 0) & 1) | 0) | 0);
            break;
        case 26:
            _0xf820e6 = _0x99e25 >> _0x5df945;
            break;
        case 20:
            _0xf820e6 = _0x99e25 << _0x5df945;
            break;
        case 16:
            _0xf820e6 = _0x99e25 >= _0x5df945;
            break;
        case 29:
            _0xf820e6 = _0x99e25 != _0x5df945;
            break;
        case 32:
            _0xf820e6 = _0x99e25 === _0x5df945;
            break;
        case 25:
            _0xf820e6 = _0x99e25 > _0x5df945;
            break;
        case 24:
            _0xf820e6 = _0x99e25 - _0x5df945;
            break;
        case 17:
            _0xf820e6 = _0x99e25 % _0x5df945;
            break;
        case 12:
            _0xf820e6 = _0x99e25 !== _0x5df945;
            break;
        case 21:
            _0xf820e6 = _0x99e25 in _0x5df945;
            break;
        case 13:
            _0xf820e6 = _0x99e25 instanceof _0x5df945;
            break;
        case 22:
            _0xf820e6 = _0x99e25 + _0x5df945;
            break;
        case 31:
            _0xf820e6 = _0x99e25 & _0x5df945;
            break;
        case 11:
            _0xf820e6 = _0x99e25 <= _0x5df945;
            break;
        case 18:
            _0xf820e6 = _0x99e25 ** _0x5df945;
            break;
        case 23:
            _0xf820e6 = _0x99e25 < _0x5df945;
            break;
        case 28:
            _0xf820e6 = _0x99e25 >>> _0x5df945;
            break;
        }
        return _0xf820e6;
    };
    while (_0x74c54a < _0x5efb3b.length) {
        try {
            const _0x86bd4e = _0xac5302(_0x5efb3b[_0x74c54a], _0x74c54a);
            _0x74c54a++;
            switch (_0x86bd4e) {
            case 109: {
                    _0x74c54a = _0xc38e33();
                    break;
                }
            case 199: {
                    const _0xff83b6 = _0x35a5de.pop();
                    const _0x171e61 = _0x35a5de.pop();
                    const _0x7a47f6 = _0x35a5de.pop();
                    ;
                    _0x35a5de.push(_0xff83b6);
                    break;
                }
            case 170: {
                    const _0xcb1643 = _0xc38e33();
                    const _0x22e6f4 = new Array(_0xcb1643);
                    for (let _0x5ade47 = _0xcb1643 - 1; _0x5ade47 >= 0; _0x5ade47--) {
                        _0x22e6f4[_0x5ade47] = _0x35a5de.pop();
                    }
                    _0x35a5de.push(_0x22e6f4);
                    break;
                }
            case 127: {
                    _0x35a5de.push(null);
                    break;
                }
            case 186: {
                    _0x35a5de.pop();
                    break;
                }
            case 198: {
                    _0x35a5de.push(true);
                    break;
                }
            case 84: {
                    const _0x3cb6 = _0xc38e33();
                    _0x74c54a = _0x3cb6 | 0;
                    break;
                }
            case 144: {
                    _0x9cb8d5.push([
                        _0xc38e33(),
                        _0x35a5de.length
                    ]);
                    break;
                }
            case 162: {
                    const _0xa7076a = _0xc38e33();
                    _0x35a5de[_0x35a5de.length] = _0xf42549[_0xa7076a];
                    break;
                }
            case 143: {
                    _0xe16de5[_0xc38e33()][1](_0x35a5de[_0x35a5de.length - 1]);
                    break;
                }
            case 13: {
                    _0x35a5de.push(_0x3a1b96[_0xc38e33()]);
                    break;
                }
            case 102: {
                    _0x35a5de.push(_0xe16de5[_0xc38e33()][0]());
                    break;
                }
            case 64: {
                    const _0x3cb6 = _0xc38e33();
                    const _0xff83b6 = _0x35a5de.pop();
                    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && _0xff83b6 !== null && _0xff83b6 !== void 0) {
                        _0x74c54a = _0x3cb6;
                    }
                    break;
                }
            case 59: {
                    _0x9cb8d5.pop();
                    break;
                }
            case 244: {
                    const _0xa7076a = _0xc38e33();
                    const _0x7165c0 = _0x5efb3b[_0x74c54a++];
                    const _0x4d4ff2 = _0xc38e33();
                    _0x35a5de.push(_0xf14c67(_0x7165c0, _0x3a1b96[_0xa7076a], _0x3a1b96[_0x4d4ff2]));
                    break;
                }
            case 123: {
                    const _0xcb1643 = _0xc38e33();
                    const _0x22e6f4 = _0x35a5de.splice(_0x35a5de.length - _0xcb1643, _0xcb1643);
                    const _0xfc01bc = _0x35a5de.pop();
                    _0x35a5de.push(_0xfc01bc.apply(void 0, _0x22e6f4));
                    break;
                }
            case 87: {
                    _0x3a1b96[_0xc38e33()] = _0x35a5de[_0x35a5de.length - 1];
                    break;
                }
            case 14: {
                    throw _0x35a5de.pop();
                }
            case 36: {
                    const _0xa7076a = _0xc38e33();
                    const _0xff83b6 = _0x35a5de.pop();
                    _0x35a5de.push(_0xff83b6);
                    _0x3a1b96[_0xa7076a] = _0xff83b6;
                    break;
                }
            case 39: {
                    const _0x3cb6 = _0xc38e33();
                    if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && _0x35a5de.pop()) {
                        _0x74c54a = _0x3cb6;
                    }
                    break;
                }
            case 211: {
                    _0x35a5de.push(_0xf42549[_0xc38e33()]);
                    break;
                }
            case 155: {
                    const _0xcb1643 = _0xc38e33();
                    const _0x22e6f4 = new Array(_0xcb1643);
                    for (let _0x5ade47 = _0xcb1643 - 1; _0x5ade47 >= 0; _0x5ade47--) {
                        _0x22e6f4[_0x5ade47] = _0x35a5de.pop();
                    }
                    const _0x171e61 = _0x35a5de.pop();
                    const _0x7a47f6 = _0x35a5de.pop();
                    _0x35a5de.push(_0x7a47f6[_0x171e61].apply(_0x7a47f6, _0x22e6f4));
                    break;
                }
            case 128: {
                    _0x35a5de.push(void 0);
                    break;
                }
            case 75: {
                    const _0xcb1643 = _0xc38e33();
                    const _0x22e6f4 = _0x35a5de.splice(_0x35a5de.length - _0xcb1643, _0xcb1643);
                    const _0x171e61 = _0x35a5de.pop();
                    const _0x7a47f6 = _0x35a5de.pop();
                    _0x35a5de[_0x35a5de.length] = _0x7a47f6[_0x171e61].apply(_0x7a47f6, _0x22e6f4);
                    break;
                }
            case 191: {
                    const _0x5df945 = _0x35a5de.pop();
                    const _0x7165c0 = _0x5efb3b[_0x74c54a++];
                    const _0x99e25 = _0x35a5de.pop();
                    _0x35a5de[_0x35a5de.length] = _0xf14c67(_0x7165c0, _0x99e25, _0x5df945);
                    break;
                }
            case 122: {
                    return _0x35a5de.pop();
                }
            case 126: {
                    const _0x171e61 = _0x35a5de.pop();
                    const _0x7a47f6 = _0x35a5de.pop();
                    _0x35a5de[_0x35a5de.length] = _0x7a47f6[_0x171e61];
                    break;
                }
            case 153: {
                    const _0xa7076a = _0xc38e33();
                    const _0x7165c0 = _0x5efb3b[_0x74c54a++];
                    const _0x4d4ff2 = _0xc38e33();
                    _0x35a5de[_0x35a5de.length] = _0xf14c67(_0x7165c0, _0x3a1b96[_0xa7076a], _0xf42549[_0x4d4ff2]);
                    break;
                }
            case 85: {
                    const _0xa7076a = _0xc38e33();
                    _0x35a5de[_0x35a5de.length] = _0x3a1b96[_0xa7076a];
                    break;
                }
            case 51: {
                    _0x3a1b96[_0xc38e33()] = _0x35a5de.pop();
                    break;
                }
            case 214: {
                    const _0xa7076a = _0xc38e33();
                    const _0x7165c0 = _0x5efb3b[_0x74c54a++];
                    _0x3a1b96[_0xa7076a] = _0x7165c0 === 1 ? _0x3a1b96[_0xa7076a] + 1 : _0x3a1b96[_0xa7076a] - 1;
                    break;
                }
            case 180: {
                    _0x35a5de.push(_0x35a5de[_0x35a5de.length - 1]);
                    break;
                }
            case 76: {
                    const _0xcb1643 = _0xc38e33();
                    const _0x22e6f4 = new Array(_0xcb1643);
                    for (let _0x5ade47 = _0xcb1643 - 1; _0x5ade47 >= 0; _0x5ade47--) {
                        _0x22e6f4[_0x5ade47] = _0x35a5de.pop();
                    }
                    const _0xfc01bc = _0x35a5de.pop();
                    _0x35a5de.push(new _0xfc01bc(..._0x22e6f4));
                    break;
                }
            case 208: {
                    const _0x171e61 = _0x35a5de.pop();
                    const _0x7a47f6 = _0x35a5de.pop();
                    _0x35a5de.push(_0x7a47f6[_0x171e61]);
                    break;
                }
            case 37: {
                    const _0x3cb6 = _0xc38e33();
                    if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && !_0x35a5de.pop()) {
                        _0x74c54a = _0x3cb6;
                    }
                    break;
                }
            case 145: {
                    const _0x7165c0 = _0x5efb3b[_0x74c54a++];
                    const _0x5df945 = _0x35a5de.pop();
                    const _0x99e25 = _0x35a5de.pop();
                    _0x35a5de.push(_0xf14c67(_0x7165c0, _0x99e25, _0x5df945));
                    break;
                }
            case 111: {
                    const _0x7165c0 = _0x5efb3b[_0x74c54a++];
                    const _0x99e25 = _0x35a5de.pop();
                    let _0xf820e6;
                    switch (_0x7165c0) {
                    case 10:
                        _0xf820e6 = void _0x99e25;
                        break;
                    case 5:
                        _0xf820e6 = typeof _0x99e25;
                        break;
                    case 7:
                        _0xf820e6 = +_0x99e25;
                        break;
                    case 6:
                        _0xf820e6 = ~_0x99e25;
                        break;
                    case 9:
                        _0xf820e6 = !_0x99e25;
                        break;
                    case 8:
                        _0xf820e6 = -_0x99e25;
                        break;
                    }
                    _0x35a5de.push(_0xf820e6);
                    break;
                }
            case 70: {
                    const _0x3cb6 = _0xc38e33();
                    const _0xff83b6 = _0x35a5de.pop();
                    _0x74c54a = _0xff83b6 ? _0x74c54a : _0x3cb6;
                    break;
                }
            case 195: {
                    _0x35a5de.push(false);
                    break;
                }
            case 158: {
                    const _0xcb1643 = _0xc38e33();
                    const _0x7a47f6 = { _0x171e61: _0xff83b6 };
                    const _0x22e6f4 = new Array(_0xcb1643);
                    for (let _0x5ade47 = _0xcb1643 - 1; _0x5ade47 >= 0; _0x5ade47--) {
                        const _0xff83b6 = _0x35a5de.pop();
                        const _0x171e61 = _0x35a5de.pop();
                        _0x22e6f4[_0x5ade47] = [
                            _0x171e61,
                            _0xff83b6
                        ];
                    }
                    for (let _0x5ade47 = 0; _0x5ade47 < _0xcb1643; _0x5ade47++) {
                        _0x7a47f6[_0x22e6f4[_0x5ade47][0]] = _0x22e6f4[_0x5ade47][1];
                    }
                    _0x35a5de.push(_0x7a47f6);
                    break;
                }
            case 49: {
                    const _0xcb1643 = _0xc38e33();
                    const _0x22e6f4 = new Array(_0xcb1643);
                    for (let _0x5ade47 = _0xcb1643 - 1; _0x5ade47 >= 0; _0x5ade47--) {
                        _0x22e6f4[_0x5ade47] = _0x35a5de.pop();
                    }
                    const _0xfc01bc = _0x35a5de.pop();
                    _0x35a5de.push(_0xfc01bc.apply(void 0, _0x22e6f4));
                    break;
                }
            case 202: {
                    const _0xa7076a = _0xc38e33();
                    const _0x3cb6 = _0xc38e33();
                    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && !_0x3a1b96[_0xa7076a]) {
                        _0x74c54a = _0x3cb6;
                    }
                    break;
                }
            default:
                throw new Error(String.fromCharCode(~(~(((149 | 0) + Math.imul(44 & 1, 44 & 1) | 0) - ((44 | ~105) + (44 & 1) | 0) | 0) & ~~(~~44 | ~105)), (105 | 54) - ~(~54 | ~105) | 0, ~(~(38 | 105) | ~~(38 & 105)), ((105 | 57) + (-1 - (((162 | 0) + Math.imul(162 | 0, 162 | 0) | 0) - ((57 | 105) + (Math.imul(-48 | 0, -48 | 0) + Math.imul(4, Math.imul(57, 105)) | 0) | 0) | 0) | 0) | 0) - (57 | 105 | (-1 - ~(~57 | ~105) | 0)) | 0));
            }
        } catch (_0xf3f81) {
            if (((_0x6afd84 | 1) & 1) === 1 && _0x9cb8d5.length > 0) {
                const _0x72a8de = _0x9cb8d5.pop();
                _0x35a5de.length = _0x72a8de[1];
                _0x35a5de.push(_0xf3f81);
                _0x74c54a = _0x72a8de[0];
            } else {
                throw _0xf3f81;
            }
        }
    }
    return void 0;
}
function _0x569e51() {
    return _0xc495a4(46966, [], []);
}
function _0xedd642(_0x6d8949) {
    return _0xc495a4(12291, [
        [() => _0x569e51],
        [() => THREE]
    ], [_0x6d8949]);
}
function _0xcbc371(_0x2c38d1) {
    const _0x26d09b = new Group();
    const _0x3deafd = _0x2c38d1 === 2 ? 3874142 : _0x2c38d1 === 1 ? 8138002 : 2968118;
    const _0x76f89f = _0x2c38d1 === 2 ? 6061128 : _0x2c38d1 === 1 ? 9218156 : 7113816;
    const _0xfc8591 = _0x2c38d1 === 2 ? 1.24 : _0x2c38d1 === 1 ? 0.94 : 1;
    const _0xed23e4 = new MeshStandardMaterial({
        color: _0x3deafd,
        roughness: 0.85
    });
    const _0x26a794 = new MeshStandardMaterial({
        color: _0x76f89f,
        roughness: 0.75
    });
    const _0xf87379 = new MeshBasicMaterial({ color: _0x2c38d1 === 2 ? 15235577 : 16720452 });
    const _0x200446 = new Mesh(new BoxGeometry(0.62, 0.76, 0.34), _0xed23e4);
    _0x200446.position.y = 1.08;
    _0x26d09b.add(_0x200446);
    const _0x1025fe = new Mesh(new BoxGeometry(0.42, 0.42, 0.42), _0x26a794);
    _0x1025fe.position.y = 1.66;
    _0x26d09b.add(_0x1025fe);
    const _0x1cf61 = new Mesh(new BoxGeometry(0.08, 0.06, 0.04), _0xf87379);
    _0x1cf61.position.set(-0.1, 1.7, 0.21);
    const _0x50ca52 = _0x1cf61.clone();
    _0x50ca52.position.x = 0.1;
    _0x26d09b.add(_0x1cf61, _0x50ca52);
    const _0x28cd72 = new BoxGeometry(0.18, 0.18, 0.68);
    const _0x52735c = new Mesh(_0x28cd72, _0x26a794);
    _0x52735c.position.set(-0.4, 1.28, 0.34);
    const _0x34cebe = new Mesh(_0x28cd72, _0x26a794);
    _0x34cebe.position.set(0.4, 1.28, 0.34);
    _0x26d09b.add(_0x52735c, _0x34cebe);
    const _0x71392d = new BoxGeometry(0.22, 0.68, 0.24);
    const _0x2d027f = new Mesh(_0x71392d, _0xed23e4);
    _0x2d027f.position.set(-0.17, 0.34, 0);
    const _0x4a95 = new Mesh(_0x71392d, _0xed23e4);
    _0x4a95.position.set(0.17, 0.34, 0);
    _0x26d09b.add(_0x2d027f, _0x4a95);
    _0x26d09b.scale.setScalar(_0xfc8591);
    return {
        group: _0x26d09b,
        bodyMat: _0xed23e4,
        headMat: _0x26a794,
        leftArm: _0x52735c,
        rightArm: _0x34cebe,
        leftLeg: _0x2d027f,
        rightLeg: _0x4a95,
        baseBodyColor: _0x3deafd,
        baseHeadColor: _0x76f89f
    };
}
function _0x6ce4a2(_0xa85eb9, _0xc201d2) {
    const _0x94748 = new Mesh(new PlaneGeometry(_0xe81680 * 2.4, _0xe81680 * 2.4), new MeshStandardMaterial({
        color: 1119778,
        roughness: 0.95
    }));
    _0x94748.rotation.x = -Math.PI / 2;
    _0xa85eb9.add(_0x94748);
    const _0xc092a0 = new PlaneGeometry(0.35, 3.2);
    const _0x38cb03 = new MeshBasicMaterial({ color: 4674921 });
    const _0xa71bc5 = [];
    for (let _0x7558f2 = -40; _0x7558f2 <= 40; _0x7558f2 += 20) {
        for (let _0x1a9f74 = -48; _0x1a9f74 <= 48; _0x1a9f74 += 8) {
            _0xa71bc5.push([
                _0x7558f2,
                _0x1a9f74,
                0
            ]);
            _0xa71bc5.push([
                _0x1a9f74,
                _0x7558f2,
                Math.PI / 2
            ]);
        }
    }
    const _0x6f7da0 = new InstancedMesh(_0xc092a0, _0x38cb03, _0xa71bc5.length);
    const _0x3729f3 = new Object3D();
    _0xa71bc5.forEach(([_0x5ab64d, _0x107d9c, _0x38c4cd], _0x8a3abc) => {
        _0x3729f3.position.set(_0x5ab64d, 0.02, _0x107d9c);
        _0x3729f3.rotation.set(-Math.PI / 2, 0, _0x38c4cd);
        _0x3729f3.updateMatrix();
        _0x6f7da0.setMatrixAt(_0x8a3abc, _0x3729f3.matrix);
    });
    _0x6f7da0.instanceMatrix.needsUpdate = true;
    _0xa85eb9.add(_0x6f7da0);
    const _0xf0753d = new PlaneGeometry(1.1, 1.3);
    const _0xed9db9 = new MeshBasicMaterial({ color: 16707722 });
    const _0x620ca6 = [];
    _0xc201d2.forEach((_0x70a221, _0xc8714e) => {
        const _0x9db222 = _0x70a221.maxX - _0x70a221.minX;
        const _0xaad137 = _0x70a221.maxZ - _0x70a221.minZ;
        const _0x2029c1 = (_0x70a221.minX + _0x70a221.maxX) * 0.5;
        const _0x209ccc = (_0x70a221.minZ + _0x70a221.maxZ) * 0.5;
        const _0xb1e1dd = new Mesh(new BoxGeometry(_0x9db222, _0x70a221.height, _0xaad137), new MeshStandardMaterial({
            color: _0x70a221.color,
            roughness: 0.85,
            metalness: 0.15
        }));
        _0xb1e1dd.position.set(_0x2029c1, _0x70a221.height * 0.5, _0x209ccc);
        _0xa85eb9.add(_0xb1e1dd);
        const _0x68c9a2 = new Mesh(new BoxGeometry(_0x9db222 + 1.4, 0.16, _0xaad137 + 1.4), new MeshStandardMaterial({
            color: 2568514,
            roughness: 0.9
        }));
        _0x68c9a2.position.set(_0x2029c1, 0.08, _0x209ccc);
        _0xa85eb9.add(_0x68c9a2);
        const _0x1b066 = Math.floor((_0x70a221.height - 2) / 3);
        for (let _0xa39189 = 0; _0xa39189 < _0x1b066; _0xa39189++) {
            const _0x784c6d = 2.6 + _0xa39189 * 3;
            for (let _0x11a75 = -1; _0x11a75 <= 1; _0x11a75++) {
                if ((_0xc8714e * 13 + _0xa39189 * 7 + _0x11a75 * 5 & 3) === 0) {
                    _0x620ca6.push({
                        x: _0x2029c1 + _0x11a75 * 2.8,
                        y: _0x784c6d,
                        z: _0x70a221.maxZ + 0.04,
                        ry: 0
                    });
                }
                if ((_0xc8714e * 11 + _0xa39189 * 3 + _0x11a75 * 7 & 3) === 1) {
                    _0x620ca6.push({
                        x: _0x2029c1 + _0x11a75 * 2.8,
                        y: _0x784c6d,
                        z: _0x70a221.minZ - 0.04,
                        ry: Math.PI
                    });
                }
                if ((_0xc8714e * 17 + _0xa39189 * 5 + _0x11a75 * 3 & 3) === 2) {
                    _0x620ca6.push({
                        x: _0x70a221.maxX + 0.04,
                        y: _0x784c6d,
                        z: _0x209ccc + _0x11a75 * 2.8,
                        ry: Math.PI / 2
                    });
                }
                if ((_0xc8714e * 19 + _0xa39189 * 11 + _0x11a75 * 2 & 3) === 3) {
                    _0x620ca6.push({
                        x: _0x70a221.minX - 0.04,
                        y: _0x784c6d,
                        z: _0x209ccc + _0x11a75 * 2.8,
                        ry: -Math.PI / 2
                    });
                }
            }
        }
    });
    if (_0x620ca6.length > 0) {
        const _0x1d15d7 = new InstancedMesh(_0xf0753d, _0xed9db9, _0x620ca6.length);
        _0x620ca6.forEach((_0x1b8aa1, _0xc35987) => {
            _0x3729f3.position.set(_0x1b8aa1.x, _0x1b8aa1.y, _0x1b8aa1.z);
            _0x3729f3.rotation.set(0, _0x1b8aa1.ry, 0);
            _0x3729f3.updateMatrix();
            _0x1d15d7.setMatrixAt(_0xc35987, _0x3729f3.matrix);
        });
        _0x1d15d7.instanceMatrix.needsUpdate = true;
        _0xa85eb9.add(_0x1d15d7);
    }
    const _0x332273 = new MeshStandardMaterial({
        color: 988970,
        roughness: 0.95
    });
    const _0x4980c1 = _0xe81680 * 2;
    const _0xb0b150 = [
        [
            0,
            -_0xe81680 - 0.5,
            _0x4980c1,
            1
        ],
        [
            0,
            _0xe81680 + 0.5,
            _0x4980c1,
            1
        ],
        [
            -_0xe81680 - 0.5,
            0,
            1,
            _0x4980c1
        ],
        [
            _0xe81680 + 0.5,
            0,
            1,
            _0x4980c1
        ]
    ];
    for (const [wx, wz, ww, wd] of _0xb0b150) {
        const _0x898e6 = new Mesh(new BoxGeometry(ww, 5, wd), _0x332273);
        _0x898e6.position.set(wx, 2.5, wz);
        _0xa85eb9.add(_0x898e6);
    }
    const _0xea757c = new MeshStandardMaterial({
        color: 3359061,
        metalness: 0.6
    });
    const _0x12240b = new MeshBasicMaterial({ color: 16639626 });
    const _0xc088f1 = [
        [
            -11,
            -11
        ],
        [
            11,
            -11
        ],
        [
            -11,
            11
        ],
        [
            11,
            11
        ],
        [
            -31,
            0
        ],
        [
            31,
            0
        ],
        [
            0,
            -31
        ],
        [
            0,
            31
        ]
    ];
    for (const [lx, lz] of _0xc088f1) {
        const _0x42446 = new Mesh(new CylinderGeometry(0.12, 0.16, 6.2, 6), _0xea757c);
        _0x42446.position.set(lx, 3.1, lz);
        const _0x99b2a = new Mesh(new SphereGeometry(0.32, 8, 8), _0x12240b);
        _0x99b2a.position.set(lx, 6.3, lz);
        _0xa85eb9.add(_0x42446, _0x99b2a);
    }
}
function _0xacc83c(_0x3b82e2, _0xa6190f, _0x51fb1f) {
    _0x3b82e2.background = new Color(461588);
    _0x3b82e2.fog = new FogExp2(461588, 0.022);
    const _0xb8edd0 = new DirectionalLight(9684477, 1.55);
    _0xb8edd0.position.set(22, 36, 18);
    _0x3b82e2.add(_0xb8edd0);
    _0x3b82e2.add(new HemisphereLight(4674921, 988970, 1.05));
    _0x6ce4a2(_0x3b82e2, _0x51fb1f);
    const _0xcf0240 = new Group();
    const _0x4f71aa = new MeshStandardMaterial({
        color: 1976635,
        metalness: 0.7,
        roughness: 0.35
    });
    const _0x2f6b68 = new MeshStandardMaterial({
        color: _0x47e932[0].color,
        emissive: _0x47e932[0].color,
        emissiveIntensity: 0.45,
        roughness: 0.3
    });
    const _0xe59396 = new Mesh(new BoxGeometry(0.12, 0.14, 0.46), _0x4f71aa);
    const _0x1723b0 = new Mesh(new BoxGeometry(0.06, 0.06, 0.42), _0x4f71aa);
    _0x1723b0.position.set(0, 0.03, -0.34);
    const _0x69f49d = new Mesh(new BoxGeometry(0.13, 0.035, 0.24), _0x2f6b68);
    _0x69f49d.position.set(0, 0.05, -0.05);
    const _0xe0f972 = new PointLight(16707722, 0, 8);
    _0xe0f972.position.set(0, 0.04, -0.62);
    _0xcf0240.add(_0xe59396, _0x1723b0, _0x69f49d, _0xe0f972);
    _0xcf0240.position.set(0.28, -0.24, -0.48);
    _0xa6190f.add(_0xcf0240);
    _0x3b82e2.add(_0xa6190f);
    const _0x2209de = new Map();
    const _0x748412 = new Map();
    const _0xe1ffad = [];
    let _0x404881 = -1;
    function _0x8c7f1b(_0xf74874, _0x38f96e, _0x561725) {
        _0xa6190f.position.set(_0xf74874.playerX, _0xf74874.playerY + _0x6d5609, _0xf74874.playerZ);
        _0xa6190f.rotation.order = 'YXZ';
        _0xa6190f.rotation.y = _0xf74874.yaw;
        _0xa6190f.rotation.x = _0xf74874.pitch;
        if (_0xf74874._0xe6d3ae !== _0x404881) {
            _0x404881 = _0xf74874._0xe6d3ae;
            const _0x4603b4 = _0x47e932[_0xf74874._0xe6d3ae];
            _0x2f6b68.color.setHex(_0x4603b4.color);
            _0x2f6b68.emissive.setHex(_0x4603b4.color);
            _0x1723b0.scale.z = _0x4603b4.id === 0 ? 0.55 : _0x4603b4.id === 2 ? 1.25 : 1.05;
            _0xe59396.scale.x = _0x4603b4.id === 2 || _0x4603b4.id === 4 ? 1.25 : 1;
        }
        const _0x48c46 = _0xf74874._0xb2bc1d > 0 ? Math.sin(_0xf74874._0xb2bc1d / _0x47e932[_0xf74874._0xe6d3ae].reloadSec * Math.PI) : 0;
        _0xcf0240.position.set(0.28, -0.24 - _0x48c46 * 0.12, -0.48 + _0xf74874.recoil * 0.11);
        _0xcf0240.rotation.set(_0xf74874.recoil * 0.22 - _0x48c46 * 0.55, 0, _0x48c46 * 0.35);
        _0xe0f972.intensity = _0x38f96e.length > 0 ? 5 : Math.max(0, _0xe0f972.intensity - _0x561725 * 45);
        const _0xad76cd = new Set();
        for (let _0x23d06b = 0; _0x23d06b < _0xf74874._0xf12e82.length; _0x23d06b++) {
            const _0xc14e78 = _0xf74874._0xf12e82[_0x23d06b];
            _0xad76cd.add(_0xc14e78.id);
            let _0x665b93 = _0x2209de.get(_0xc14e78.id);
            if (!_0x665b93) {
                _0x665b93 = _0xcbc371(_0xc14e78.kind);
                _0x2209de.set(_0xc14e78.id, _0x665b93);
                _0x3b82e2.add(_0x665b93.group);
            }
            _0x665b93.group.position.set(_0xc14e78.x, 0, _0xc14e78.z);
            _0x665b93.group.rotation.y = _0xc14e78.yaw;
            const _0x5bbf47 = Math.sin(_0xc14e78.stridePhase);
            _0x665b93.leftLeg.rotation.x = _0x5bbf47 * 0.45;
            _0x665b93.rightLeg.rotation.x = -_0x5bbf47 * 0.45;
            _0x665b93.leftArm.rotation.x = _0x5bbf47 * 0.15;
            _0x665b93.rightArm.rotation.x = -_0x5bbf47 * 0.15;
            if (_0xc14e78.hitFlash > 0) {
                _0x665b93.bodyMat.color.setHex(15680580);
                _0x665b93.headMat.color.setHex(16557477);
            } else {
                _0x665b93.bodyMat.color.setHex(_0x665b93.baseBodyColor);
                _0x665b93.headMat.color.setHex(_0x665b93.baseHeadColor);
            }
        }
        for (const [id, vis] of _0x2209de.entries()) {
            if (!_0xad76cd.has(id)) {
                _0x3b82e2.remove(vis.group);
                _0x2209de.delete(id);
            }
        }
        const _0x45ca07 = new Set();
        for (let _0x765792 = 0; _0x765792 < _0xf74874._0x31dc84.length; _0x765792++) {
            const _0x9954e6 = _0xf74874._0x31dc84[_0x765792];
            _0x45ca07.add(_0x9954e6.id);
            let _0xa9cab2 = _0x748412.get(_0x9954e6.id);
            if (!_0xa9cab2) {
                const _0x81846c = _0x47e932[_0x9954e6._0xe6d3ae];
                const _0x9e8d7b = new Group();
                const _0x4d315 = _0xedd642(_0x81846c.color);
                const _0x2acd63 = new Mesh(new CylinderGeometry(0.42, 0.55, 2.2, 12, 1, true), _0x4d315);
                _0x2acd63.position.y = 1.1;
                const _0x8faaf8 = new Mesh(new BoxGeometry(0.22, 0.22, 0.72), new MeshStandardMaterial({
                    color: _0x81846c.color,
                    emissive: _0x81846c.color,
                    emissiveIntensity: 0.65
                }));
                _0x8faaf8.position.y = 0.75;
                _0x9e8d7b.add(_0x2acd63, _0x8faaf8);
                _0x9e8d7b.position.set(_0x9954e6.x, 0, _0x9954e6.z);
                _0xa9cab2 = {
                    group: _0x9e8d7b,
                    beaconMat: _0x4d315,
                    gunMesh: _0x8faaf8
                };
                _0x748412.set(_0x9954e6.id, _0xa9cab2);
                _0x3b82e2.add(_0x9e8d7b);
            }
            _0xa9cab2.beaconMat.uniforms.uTime.value = _0xf74874.elapsed;
            _0xa9cab2.gunMesh.rotation.y = _0xf74874.elapsed * 2.4;
            _0xa9cab2.gunMesh.position.y = 0.75 + Math.sin(_0xf74874.elapsed * 3.5) * 0.14;
        }
        for (const [id, vis] of _0x748412.entries()) {
            if (!_0x45ca07.has(id)) {
                _0x3b82e2.remove(vis.group);
                _0x748412.delete(id);
            }
        }
        for (let _0xab375d = 0; _0xab375d < _0x38f96e.length; _0xab375d++) {
            const _0x1509ba = _0x38f96e[_0xab375d];
            const _0xc6bfe0 = new BufferGeometry().setFromPoints([
                new Vector3(_0x1509ba.x0, _0x1509ba.y0, _0x1509ba.z0),
                new Vector3(_0x1509ba.x1, _0x1509ba.y1, _0x1509ba.z1)
            ]);
            const _0x43d471 = new LineBasicMaterial({
                color: _0x1509ba.hit ? 16638023 : _0x1509ba.color,
                transparent: true,
                opacity: 0.9
            });
            const _0xbe3db1 = new Line(_0xc6bfe0, _0x43d471);
            _0x3b82e2.add(_0xbe3db1);
            _0xe1ffad.push({
                line: _0xbe3db1,
                mat: _0x43d471,
                ttl: 0.08
            });
        }
        for (let _0x4184c2 = _0xe1ffad.length - 1; _0x4184c2 >= 0; _0x4184c2--) {
            const _0xa0f123 = _0xe1ffad[_0x4184c2];
            _0xa0f123.ttl -= _0x561725;
            if (_0xa0f123.ttl <= 0) {
                _0x3b82e2.remove(_0xa0f123.line);
                _0xa0f123.line.geometry.dispose();
                _0xa0f123.mat.dispose();
                _0xe1ffad.splice(_0x4184c2, 1);
            } else {
                _0xa0f123.mat.opacity = _0xa0f123.ttl / 0.08;
            }
        }
    }
    return { _0x19f59f: _0x8c7f1b };
}
const _0xd9c2cd = function (_0xd7c2e4) {
    return (_0xd7c2e4 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(433);
const _0x1a8f02 = function (_0x9f9ee4, _0x13507e) {
    const _0xa0b274 = [];
    for (let _0x2eb80 = 0; _0x2eb80 < _0x9f9ee4.length; _0x2eb80++) {
        _0xa0b274.push((_0x9f9ee4[_0x2eb80] ^ _0x13507e) >>> 0);
    }
    return _0xa0b274;
}([
    131139438,
    131147387,
    131145365,
    1590852343,
    302833534
], 131163581);
const _0x144e47 = [
    3680980246,
    720456874,
    1091005196,
    2806553309,
    1271796275,
    3315513804,
    1773010527,
    1895299582,
    1828828886,
    3807487514
];
const _0x45b31 = new Float64Array(5);
const _0xaeec9d = new Uint8Array(5);
const _0x5cb05f = new DataView(new ArrayBuffer(8));
function _0x2c6b45(_0xa0aaa0) {
    const _0x4ed9ba = _0xa0aaa0 - 772;
    if (_0xaeec9d[_0x4ed9ba]) {
        return _0x45b31[_0x4ed9ba];
    }
    const _0x2f2a25 = (8 + _0x4ed9ba * 5) % 29 + 1;
    const _0x48b95c = Math.imul(_0x4ed9ba + 1, 1784959523) >>> 0;
    const _0x4bcd73 = (_0x144e47[_0x4ed9ba * 2] ^ _0x1a8f02[3] ^ _0x48b95c) >>> 0;
    const _0x44256a = (_0x144e47[_0x4ed9ba * 2 + 1] ^ _0x1a8f02[4] ^ Math.imul(_0x48b95c, 3) >>> 0) >>> 0;
    const _0x808a30 = (_0x4bcd73 >>> _0x2f2a25 | _0x4bcd73 << 32 - _0x2f2a25) >>> 0;
    const _0x253f0a = (_0x44256a << _0x2f2a25 | _0x44256a >>> 32 - _0x2f2a25) >>> 0;
    _0x5cb05f.setUint32(0, _0x808a30, false);
    _0x5cb05f.setUint32(4, _0x253f0a, false);
    const _0x204412 = _0x5cb05f.getFloat64(0, false);
    _0x45b31[_0x4ed9ba] = _0x204412;
    _0xaeec9d[_0x4ed9ba] = 1;
    return _0x204412;
}
const _0xc38b81 = [
    'WOrF37I=',
    'BjZpJEAlW67JeLtQsw==',
    'BT9+HEw7KAs=',
    '2l4heOiC0Q==',
    'k6wOmPFwqw==',
    'Fw6EEXW80XfU',
    'y05aNVwVVQ==',
    'V8Lcs8aG1zc5zyzALQ==',
    'gKAWbup442A=',
    'jJMTdOtpj+Ei7A==',
    'qGcxQA==',
    'M+6O4YzYIFihaQ==',
    '2CZqE0AGJBEODw==',
    'caUSef1fmA==',
    'kkRo8nTcftNQq0Q=',
    'nn/njMp6',
    '3iBXCVf6Jqm5WLE3',
    'KdWMw4K1brRGqF6TJYk6eBV8',
    'zgaX10A=',
    'rHw3fcCnlA==',
    '3wtX4Hykmo4=',
    'LsSFyW7bTpy7X4A=',
    'Ae6c1Xyvdw==',
    'KtuCxmLD',
    'ZZvUcs9N3Ck=',
    'czc=',
    '7820mrw=',
    'oH4XKgYqqw==',
    'BcqB7JiNgw==',
    'yCxb8FLEDQ==',
    '+9WAwmY=',
    'MqqB00bRWvYztRTKHmoRZw==',
    'O7elkL17',
    'F7CUuWb+S4V2',
    'FamIrGe7WIRcfw==',
    'K/0zbTo=',
    'kQdttU+/HfD03A==',
    '6uOMm2aVbo5KfA==',
    'zvkq5TzoVJw9',
    'KZCGrkOWkV1o',
    'dl/aEzPeCg==',
    'kR4q/8E=',
    'HdU=',
    'di3pINAH+PLE8A==',
    '+qxvtF2YE/Lczw==',
    '/LtF3wy7fUM=',
    'HbSElHt4Fw==',
    'jw0et4hIiQ==',
    '+LBgsUGACfCmFQ==',
    'uPsexjmwP4pKgQd2'
];
const _0x92a49d = Object.create(null);
function _0xda79f5(_0x57fdf3) {
    const _0x31d1c7 = _0x57fdf3 - 496;
    if (_0x92a49d[_0x31d1c7] !== void 0) {
        return _0x92a49d[_0x31d1c7];
    }
    const _0x8973b0 = _0xc38b81[_0x31d1c7];
    let _0x5e2850;
    if (typeof Buffer !== 'undefined') {
        _0x5e2850 = Buffer.from(_0x8973b0, String.fromCharCode(65 ^ 35, 66 ^ 35, 80 ^ 35, 70 ^ 35, 21 ^ 35, 23 ^ 35));
    } else {
        const _0x106198 = atob(_0x8973b0);
        _0x5e2850 = new Uint8Array(_0x106198.length);
        for (let _0x5baf7f = 0; _0x5baf7f < _0x106198.length; _0x5baf7f++) {
            _0x5e2850[_0x5baf7f] = _0x106198.charCodeAt(_0x5baf7f);
        }
    }
    const _0x3d42e = 73 + _0x31d1c7 * 3 & 255;
    const _0x2e9af7 = new Uint8Array(_0x5e2850.length - 1);
    let _0x6186e2 = _0x5e2850[0];
    for (let _0x5baf7f = 0; _0x5baf7f < _0x2e9af7.length; _0x5baf7f++) {
        const _0x164447 = _0x5e2850[_0x5baf7f + 1];
        const _0x30397e = _0x164447 ^ _0x6186e2 + _0x3d42e + _0x5baf7f * 17 & 255;
        _0x2e9af7[_0x5baf7f] = _0x30397e;
        _0x6186e2 = _0x30397e + _0x164447 + 17 & 255;
    }
    const _0x804186 = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0x2e9af7) : Buffer.from(_0x2e9af7).toString(String.fromCharCode(107 ^ 30, 106 ^ 30, 120 ^ 30, 38 ^ 30));
    _0x92a49d[_0x31d1c7] = _0x804186;
    return _0x804186;
}
function _0x8a5da3() {
    let _0xa929e8;
    let _0x7c1a73;
    let _0x14498c;
    let _0x735fa2;
    let _0xc0dcc9;
    let _0xa03f22;
    let _0x1a8497;
    let _0x1c226b;
    let _0xca953c;
    let _0x19f36;
    let _0xfd446a;
    let _0x4fd1bd;
    let _0x223524;
    let _0x9cba97;
    let _0x43fcd4;
    let _0xd9c9fc;
    let _0x6f5f11;
    let _0xda312;
    let _0x13353e;
    let _0xa14042;
    let _0x2dc3c;
    let _0xdcb7a;
    let _0x631b65;
    let _0xb0aaf6;
    let _0x3b3b3d;
    let _0x5c3a8c;
    let _0x1b4db7;
    let _0x2953ab;
    let _0xa0d7a8;
    let _0x47cda3;
    let _0xa64467;
    let _0x27571a;
    let _0x3a993e;
    let _0x6c4050;
    let _0x17e958;
    function _0xd7a1aa(_0x187e72) {
        let _$st6d48b7 = 50983;
        while (_$st6d48b7 !== 42083) {
            switch (_$st6d48b7) {
            case 39361:
                _0xda312.style.opacity = _0xda79f5(538);
                _$st6d48b7 ^= 61098;
                break;
            case 35836:
                _$st6d48b7 ^= 53389;
                break;
            case 50983:
                if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && !_0xda312) {
                    return;
                }
                _$st6d48b7 ^= 40022;
                break;
            case 23409:
                _0xda312.textContent = _0x187e72;
                _$st6d48b7 ^= 49840;
                break;
            case 30571:
                _0x3a993e = _0x2c6b45(773);
                _$st6d48b7 ^= 54024;
                break;
            }
        }
    }
    function _0x49a586() {
        let _$st883d18 = 64812;
        while (_$st883d18 !== 35052) {
            switch (_$st883d18) {
            case 18201:
                _0x3a993e = 0;
                _$st883d18 ^= 17585;
                break;
            case 936:
                _0x6c4050 = 0;
                _$st883d18 ^= 25835;
                break;
            case 64695:
                _0xa64467 = -1;
                _$st883d18 ^= 48046;
                break;
            case 9105:
                _0xa0d7a8 = false;
                _$st883d18 ^= 726;
                break;
            case 15686:
                _$st883d18 ^= 49258;
                break;
            case 8519:
                _0x47cda3 = false;
                _$st883d18 ^= 56816;
                break;
            case 64812:
                _0xdcb7a = _0xdfac7e();
                _$st883d18 ^= 1294;
                break;
            case 63522:
                _0x2953ab = false;
                _$st883d18 ^= 56243;
                break;
            case 26435:
                _0x17e958 = 0;
                _$st883d18 ^= 61576;
                break;
            case 38859:
                if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0xda312) {
                    _0xda312.style.opacity = _0xda79f5(521);
                }
                _$st883d18 ^= 7975;
                break;
            }
        }
    }
    function _0xf04044() {
        let _0x12256;
        let _0x238632;
        let _0x3e4f05;
        let _0x4eadb6;
        let _0xd731e2;
        let _$ste37408 = 60972;
        while (_$ste37408 !== 36134) {
            switch (_$ste37408) {
            case 25055:
                _0xd731e2 = {
                    forward: _0x12256,
                    strafe: _0x238632,
                    jump: _0x1b4db7.has(_0xda79f5(528)),
                    fire: _0x4eadb6,
                    reload: _0x47cda3,
                    selectWeapon: _0xa64467
                };
                _$ste37408 ^= 33972;
                break;
            case 27920:
                _0x238632 = (_0x1b4db7.has(_0xda79f5(526)) || _0x1b4db7.has(_0xda79f5(510)) ? 1 : 0) - (_0x1b4db7.has(_0xda79f5(537)) || _0x1b4db7.has(_0xda79f5(532)) ? 1 : 0);
                _$ste37408 ^= 104;
                break;
            case 9369:
                _$ste37408 ^= 51893;
                break;
            case 31956:
                _0x4eadb6 = _0x3e4f05.auto ? _0x2953ab : _0xa0d7a8;
                _$ste37408 ^= 7435;
                break;
            case 15457:
                _0xa64467 = -1;
                _$ste37408 ^= 29488;
                break;
            case 58731:
                _0xa0d7a8 = false;
                _$ste37408 ^= 25612;
                break;
            case 28024:
                _0x3e4f05 = _0x47e932[_0xdcb7a._0xe6d3ae];
                _$ste37408 ^= 4524;
                break;
            case 33127:
                _0x47cda3 = false;
                _$ste37408 ^= 48390;
                break;
            case 20305:
                return _0xd731e2;
            case 60972:
                _0x12256 = (_0x1b4db7.has(_0xda79f5(496)) || _0x1b4db7.has(_0xda79f5(504)) ? 1 : 0) - (_0x1b4db7.has(_0xda79f5(514)) || _0x1b4db7.has(_0xda79f5(533)) ? 1 : 0);
                _$ste37408 ^= 33596;
                break;
            }
        }
    }
    function _0x43a047(_0x588245) {
        let _0x705637;
        let _$stb91fae = 36716;
        while (_$stb91fae !== 44018) {
            switch (_$stb91fae) {
            case 61275:
                if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0xa03f22) {
                    _0xa03f22.textContent = _0xdcb7a._0x8a4dce;
                }
                _$stb91fae ^= 22108;
                break;
            case 62930:
                if (((_0xd9c2cd | 1) & 1) === 1 && _0x6c4050 > 0) {
                    _0x6c4050 -= _0x588245;
                    if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0x6c4050 <= 0) {
                        _0xd9c9fc == null ? void 0 : _0xd9c9fc.classList.remove(_0xda79f5(506));
                    }
                }
                _$stb91fae ^= 64450;
                break;
            case 50205:
                if (((_0xd9c2cd | 1) & 1) === 1 && _0x1c226b) {
                    const _0x2cd20b = Math.max(0, _0xa126b5 - _0xdcb7a._0x47268);
                    _0x1c226b.textContent = `${ _0x2cd20b.toFixed(1) }s`;
                }
                _$stb91fae ^= 51037;
                break;
            case 46404:
                if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0xc0dcc9) {
                    _0xc0dcc9.textContent = String(_0xdcb7a._0xf12e82.length);
                }
                _$stb91fae ^= 23071;
                break;
            case 58671:
                if (((_0xd9c2cd | 1) & 1) === 1 && _0x19f36) {
                    _0x19f36.style.width = `${ _0xdcb7a.hp }%`;
                }
                _$stb91fae ^= 27498;
                break;
            case 40332:
                if (((_0xd9c2cd | 1) & 1) === 1 && _0x7c1a73) {
                    _0x7c1a73.textContent = _0xdcb7a.combo > 1 ? `×${ _0xdcb7a.combo }` : '';
                }
                _$stb91fae ^= 10720;
                break;
            case 37581:
                if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0x223524 && _0x9cba97) {
                    if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0xdcb7a._0xb2bc1d > 0) {
                        _0x223524.style.opacity = _0xda79f5(538);
                        const _0x1b64b2 = Math.max(0, Math.min(~(~(((_0x1a8f02[0] + -3914 | 0) + Math.imul(_0x1a8f02[0] & 1, _0x1a8f02[0] & 1) | 0) - ((_0x1a8f02[0] | -3914) + (_0x1a8f02[0] & 1) | 0) | 0) & ~~(~~_0x1a8f02[0] | -3914)) - 27958 | 0, (1 - _0xdcb7a._0xb2bc1d / _0x705637.reloadSec) * ((Math.imul(2, _0x1a8f02[0] | (-12747 | 0)) - (_0x1a8f02[0] ^ (-12747 | 0)) | 0) - 12452 | 0)));
                        _0x9cba97.style.width = `${ _0x1b64b2 }%`;
                    } else {
                        _0x223524.style.opacity = _0xda79f5(521);
                    }
                }
                _$stb91fae ^= 7059;
                break;
            case 21150:
                if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0xa929e8) {
                    _0xa929e8.textContent = String(_0xdcb7a.score);
                }
                _$stb91fae ^= 53010;
                break;
            case 53030:
                if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0x735fa2) {
                    _0x735fa2.textContent = String(_0xdcb7a._0x806f5e);
                }
                _$stb91fae ^= 31330;
                break;
            case 44285:
                if (((_0xd9c2cd | 1) & 1) === 1 && _0x4fd1bd) {
                    _0x4fd1bd.textContent = _0xdcb7a._0xb2bc1d > 0 ? _0xda79f5(515) : String(_0xdcb7a._0xd65a1a);
                }
                _$stb91fae ^= 15920;
                break;
            case 36716:
                _0x705637 = _0x47e932[_0xdcb7a._0xe6d3ae];
                _$stb91fae ^= 56818;
                break;
            case 51378:
                if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0x3a993e > 0) {
                    _0x3a993e -= _0x588245;
                    if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0x3a993e <= 0 && _0xda312) {
                        _0xda312.style.opacity = _0xda79f5(521);
                    }
                }
                _$stb91fae ^= 15712;
                break;
            case 35166:
                if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0x43fcd4) {
                    const _0xc8a2f0 = _0x47e932.filter((_0x8aec2b, _0x52afb8) => _0xdcb7a.unlockedWeapons[_0x52afb8]).map(_0xe67cc5 => _0xe67cc5.id === _0xdcb7a._0xe6d3ae ? `[${ _0xe67cc5.id + 1 }]*${ _0xe67cc5.shortName }*` : `[${ _0xe67cc5.id + 1 }] ${ _0xe67cc5.shortName }`).join(_0xda79f5(531));
                    _0x43fcd4.textContent = `${ _0xc8a2f0 } · [R] Recharger`;
                }
                _$stb91fae ^= 16876;
                break;
            case 36421:
                if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0xfd446a) {
                    _0xfd446a.textContent = _0x705637.name;
                }
                _$stb91fae ^= 8888;
                break;
            case 3600:
                if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0x17e958 > 0) {
                    _0x17e958 -= _0x588245;
                    if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0x17e958 <= 0 && _0x6f5f11) {
                        _0x6f5f11.style.opacity = _0xda79f5(521);
                    }
                }
                _$stb91fae ^= 42466;
                break;
            case 832:
                if ((7 * (_0xd9c2cd * _0xd9c2cd) - 1) % 7 !== 0 && _0xca953c) {
                    _0xca953c.textContent = String(_0xdcb7a.hp);
                }
                _$stb91fae ^= 58991;
                break;
            case 46188:
                if (((_0xd9c2cd | 1) & 1) === 1 && _0x14498c) {
                    _0x14498c.textContent = String(_0xdcb7a.kills);
                }
                _$stb91fae ^= 31562;
                break;
            case 47367:
                if ((7 * (_0xd9c2cd * _0xd9c2cd) - 1) % 7 !== 0 && _0x1a8497) {
                    _0x1a8497.textContent = String(_0xdcb7a.wave);
                }
                _$stb91fae ^= 32026;
                break;
            case 25051:
                _$stb91fae ^= 55516;
                break;
            }
        }
    }
    function _0xc41450(_0x6c891b, _0x530dd9) {
        var _a;
        const _0x156b67 = _0x2611ee(_0xdcb7a, _0x6c891b, _0x530dd9);
        _0x5c3a8c._0x19f59f(_0xdcb7a, _0x156b67.tracers, _0x6c891b);
        _0x3b3b3d.render(_0x631b65, _0xb0aaf6);
        if (_0x156b67.hitMarker) {
            _0xd9c9fc == null ? void 0 : _0xd9c9fc.classList.add('hit');
            _0x6c4050 = 0.1;
        }
        if (_0x156b67.playerDamaged && _0x6f5f11) {
            _0x6f5f11.style.opacity = '1';
            _0x17e958 = 0.18;
        }
        if (_0x156b67.waveAdvanced) {
            _0xd7a1aa(`VAGUE ${ _0xdcb7a.wave } — LA HORDE GROSSIT !`);
        } else {
            if (_0x156b67.pickedWeapon >= 0) {
                _0xd7a1aa(`ARME RAMASSÉE : ${ _0x47e932[_0x156b67.pickedWeapon].name }`);
            }
        }
        if (!_0xdcb7a.alive && _0x13353e && _0xa14042 && _0x2dc3c) {
            (_a = document.exitPointerLock) == null ? void 0 : _a.call(document);
            _0xa14042.innerHTML = `<strong>GAME OVER</strong><br/>Score : <strong>${ _0xdcb7a.score }</strong> · Kills : ${ _0xdcb7a.kills } · Vague : ${ _0xdcb7a.wave }<br/>Seal : <code>${ _0xdcb7a._0x8a4dce }</code>`;
            _0x2dc3c.textContent = 'REJOUER';
            _0x13353e.classList.remove('hidden');
        }
    }
    let _0x9a7614;
    let _0x1812df;
    function _0x51f1ba(_0x84ff8b) {
        let _0x71864a;
        let _$st2b7d73 = 63980;
        while (_$st2b7d73 !== 53861) {
            switch (_$st2b7d73) {
            case 63980:
                _0x71864a = Math.min(_0x2c6b45(775), (_0x84ff8b - _0x9a7614) / ((_0x1a8f02[2] + (((-11516 ^ 1) + Math.imul((-11516 | 0) & 1, -11516 & 1) | 0) + (Math.imul(2, (-11516 | 0) & 1) - ((-11516 | 0) & 1) | 0) | 0) | 0) - 19013 | 0));
                _$st2b7d73 ^= 19943;
                break;
            case 29108:
                _0x43a047(_0x71864a);
                _$st2b7d73 ^= 24159;
                break;
            case 46091:
                _0x9a7614 = _0x84ff8b;
                _$st2b7d73 ^= 47695;
                break;
            case 62272:
                _$st2b7d73 ^= 33524;
                break;
            case 3652:
                if (((_0xd9c2cd | 1) & 1) === 1 && _0x27571a && _0xdcb7a.alive) {
                    _0xc41450(_0x71864a, _0xf04044());
                } else {
                    _0x5c3a8c._0x19f59f(_0xdcb7a, [], _0x71864a);
                    _0x3b3b3d.render(_0x631b65, _0xb0aaf6);
                }
                _$st2b7d73 ^= 32752;
                break;
            case 12267:
                _0x1812df = requestAnimationFrame(_0x51f1ba);
                _$st2b7d73 ^= 64910;
                break;
            }
        }
    }
    let _0x7ad7a1;
    let _$st3be0d3 = 7145;
    while (_$st3be0d3 !== 58606) {
        switch (_$st3be0d3) {
        case 22135:
            _0x3b3b3d.setSize(window.innerWidth, window.innerHeight);
            _$st3be0d3 ^= 1489;
            break;
        case 39581:
            _0x735fa2 = document.getElementById(_0xda79f5(543));
            _$st3be0d3 ^= 18558;
            break;
        case 60613:
            _0x14498c = document.getElementById(_0xda79f5(540));
            _$st3be0d3 ^= 30296;
            break;
        case 6051:
            _0xda312 = document.getElementById(_0xda79f5(518));
            _$st3be0d3 ^= 39739;
            break;
        case 53987:
            _0xc0dcc9 = document.getElementById(_0xda79f5(544));
            _$st3be0d3 ^= 16444;
            break;
        case 22176:
            window.addEventListener(_0xda79f5(511), _0xf9c72c => {
                _0x1b4db7.delete(_0xf9c72c.code);
            });
            _$st3be0d3 ^= 25747;
            break;
        case 50587:
            _0x5c3a8c = _0xacc83c(_0x631b65, _0xb0aaf6, _0xdcb7a._0x764a1b);
            _$st3be0d3 ^= 16719;
            break;
        case 28054:
            _0x17e958 = 0;
            _$st3be0d3 ^= 5167;
            break;
        case 8374:
            _0x2dc3c = document.getElementById(_0xda79f5(534));
            _$st3be0d3 ^= 30617;
            break;
        case 47247:
            _0x3b3b3d.setPixelRatio(Math.min(window.devicePixelRatio || 1, (((((7992 ^ _0x1a8f02[1]) + Math.imul(7992 & 1, 7992 & 1) | 0) + (~(~_0x1a8f02[1] | -7993) - (7992 & 1) | 0) | 0) + Math.imul(_0x1a8f02[1] & 2, _0x1a8f02[1] & 2) | 0) + (~(~_0x1a8f02[1] | (-7993 | 0)) - Math.imul(2, _0x1a8f02[1] & 2) | 0) | 0) - 25340 | 0));
            _$st3be0d3 ^= 61176;
            break;
        case 64847:
            _0x223524 = document.getElementById(_0xda79f5(527));
            _$st3be0d3 ^= 54223;
            break;
        case 44176:
            window.addEventListener(_0xda79f5(520), _0xe323a8 => {
                if ((7 * (_0xd9c2cd * _0xd9c2cd) - 1) % 7 !== 0 && _0xe323a8.button === 0) {
                    _0x2953ab = false;
                }
            });
            _$st3be0d3 ^= 2581;
            break;
        case 12651:
            _0xd9c9fc = document.getElementById(_0xda79f5(508));
            _$st3be0d3 ^= 62143;
            break;
        case 44515:
            _0x47cda3 = false;
            _$st3be0d3 ^= 15576;
            break;
        case 32174:
            _$st3be0d3 ^= 62823;
            break;
        case 42629:
            window.addEventListener(_0xda79f5(530), _0x991890 => {
                let _0xbacc63;
                let _$stce14d = 13917;
                while (_$stce14d !== 39776) {
                    switch (_$stce14d) {
                    case 23152:
                        _$stce14d ^= 49424;
                        break;
                    case 47760:
                        _0xdcb7a.pitch = Math.max(-_0x2c6b45(772), Math.min(_0x2c6b45(772), _0xdcb7a.pitch - _0x991890.movementY * _0xbacc63));
                        _$stce14d ^= 8688;
                        break;
                    case 12798:
                        _0xdcb7a.yaw -= _0x991890.movementX * _0xbacc63;
                        _$stce14d ^= 35694;
                        break;
                    case 45286:
                        _0xbacc63 = _0x2c6b45(774);
                        _$stce14d ^= 33048;
                        break;
                    case 13917:
                        if (((_0xd9c2cd | 1) & 1) === 1 && (!_0x27571a || !_0xdcb7a.alive)) {
                            return;
                        }
                        _$stce14d ^= 34491;
                        break;
                    }
                }
            });
            _$st3be0d3 ^= 39428;
            break;
        case 53598:
            _0x7c1a73 = document.getElementById(_0xda79f5(505));
            _$st3be0d3 ^= 15771;
            break;
        case 56849:
            _0x9a7614 = performance.now();
            _$st3be0d3 ^= 39519;
            break;
        case 51400:
            _0x631b65 = new Scene();
            _$st3be0d3 ^= 46541;
            break;
        case 35992:
            _0x13353e = document.getElementById(_0xda79f5(516));
            _$st3be0d3 ^= 21168;
            break;
        case 37179:
            _0xa64467 = -1;
            _$st3be0d3 ^= 8053;
            break;
        case 30155:
            _0xa0d7a8 = false;
            _$st3be0d3 ^= 55336;
            break;
        case 18520:
            window.__DEAD_DISTRICT_BENCH__ = _0x7ad7a1;
            _$st3be0d3 ^= 65351;
            break;
        case 16574:
            _0xfd446a = document.getElementById(_0xda79f5(512));
            _$st3be0d3 ^= 18181;
            break;
        case 62142:
            _0x2953ab = false;
            _$st3be0d3 ^= 34677;
            break;
        case 34004:
            _0x1b4db7 = new Set();
            _$st3be0d3 ^= 30314;
            break;
        case 1979:
            _0x4fd1bd = document.getElementById(_0xda79f5(501));
            _$st3be0d3 ^= 64244;
            break;
        case 55370:
            _0x2dc3c == null ? void 0 : _0x2dc3c.addEventListener(_0xda79f5(519), () => {
                var _a, _b;
                let _$ste9379 = 1877;
                while (_$ste9379 !== 53420) {
                    switch (_$ste9379) {
                    case 64538:
                        _0x13353e == null ? void 0 : _0x13353e.classList.add(_0xda79f5(502));
                        _$ste9379 ^= 47012;
                        break;
                    case 1877:
                        if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && !_0xdcb7a.alive) {
                            _0x49a586();
                        }
                        _$ste9379 ^= 64335;
                        break;
                    case 55475:
                        _$ste9379 ^= 57318;
                        break;
                    case 19390:
                        (_b = (_a = _0x3b3b3d.domElement).requestPointerLock) == null ? void 0 : _b.call(_a);
                        _$ste9379 ^= 39698;
                        break;
                    }
                }
            });
            _$st3be0d3 ^= 1627;
            break;
        case 17486:
            _0x1812df = 0;
            _$st3be0d3 ^= 52390;
            break;
        case 35017:
            _0xca953c = document.getElementById(_0xda79f5(536));
            _$st3be0d3 ^= 16436;
            break;
        case 12851:
            window.addEventListener(_0xda79f5(539), _0xafa62 => {
                let _$st537f28 = 46004;
                while (_$st537f28 !== 40197) {
                    switch (_$st537f28) {
                    case 34393:
                        _$st537f28 ^= 24498;
                        break;
                    case 25628:
                        _0x2953ab = true;
                        _$st537f28 ^= 48631;
                        break;
                    case 46004:
                        if (((_0xd9c2cd | 1) & 1) === 1 && (_0xafa62.button !== 0 || !_0x27571a)) {
                            return;
                        }
                        _$st537f28 ^= 55208;
                        break;
                    case 55787:
                        _0xa0d7a8 = true;
                        _$st537f28 ^= 17646;
                        break;
                    }
                }
            });
            _$st3be0d3 ^= 40611;
            break;
        case 21414:
            document.body.appendChild(_0x3b3b3d.domElement);
            _$st3be0d3 ^= 38461;
            break;
        case 7145:
            _0xa929e8 = document.getElementById(_0xda79f5(507));
            _$st3be0d3 ^= 51895;
            break;
        case 31161:
            window.addEventListener(_0xda79f5(499), () => {
                let _$st760c36 = 13132;
                while (_$st760c36 !== 57493) {
                    switch (_$st760c36) {
                    case 33722:
                        _$st760c36 ^= 52088;
                        break;
                    case 7061:
                        _0xb0aaf6.updateProjectionMatrix();
                        _$st760c36 ^= 21335;
                        break;
                    case 18626:
                        _0x3b3b3d.setSize(window.innerWidth, window.innerHeight);
                        _$st760c36 ^= 43095;
                        break;
                    case 13132:
                        _0xb0aaf6.aspect = window.innerWidth / window.innerHeight;
                        _$st760c36 ^= 10457;
                        break;
                    }
                }
            });
            _$st3be0d3 ^= 3973;
            break;
        case 15489:
            document.addEventListener(_0xda79f5(513), () => {
                let _$st809c46 = 64968;
                while (_$st809c46 !== 16524) {
                    switch (_$st809c46) {
                    case 37753:
                        _$st809c46 ^= 54261;
                        break;
                    case 39065:
                        if (((_0xd9c2cd | 1) & 1) === 1 && !_0x27571a && _0x13353e && _0xdcb7a.alive) {
                            _0x13353e.classList.remove(_0xda79f5(502));
                        }
                        _$st809c46 ^= 55317;
                        break;
                    case 64968:
                        _0x27571a = document.pointerLockElement === _0x3b3b3d.domElement;
                        _$st809c46 ^= 25937;
                        break;
                    }
                }
            });
            _$st3be0d3 ^= 58571;
            break;
        case 36430:
            _0x27571a = false;
            _$st3be0d3 ^= 34906;
            break;
        case 50577:
            _0x1c226b = document.getElementById(_0xda79f5(541));
            _$st3be0d3 ^= 19800;
            break;
        case 37599:
            _0xa03f22 = document.getElementById(_0xda79f5(529));
            _$st3be0d3 ^= 49808;
            break;
        case 35754:
            _0x3b3b3d = new WebGLRenderer({ antialias: true });
            _$st3be0d3 ^= 13093;
            break;
        case 20559:
            _0x1a8497 = document.getElementById(_0xda79f5(535));
            _$st3be0d3 ^= 38366;
            break;
        case 1556:
            _0x3a993e = 0;
            _$st3be0d3 ^= 28503;
            break;
        case 26738:
            _0x43fcd4 = document.getElementById(_0xda79f5(503));
            _$st3be0d3 ^= 22809;
            break;
        case 26947:
            _0x6c4050 = 0;
            _$st3be0d3 ^= 1237;
            break;
        case 51453:
            _0x19f36 = document.getElementById(_0xda79f5(524));
            _$st3be0d3 ^= 34883;
            break;
        case 46879:
            _0x1812df = requestAnimationFrame(_0x51f1ba);
            _$st3be0d3 ^= 21489;
            break;
        case 11904:
            _0x9cba97 = document.getElementById(_0xda79f5(517));
            _$st3be0d3 ^= 18162;
            break;
        case 50132:
            _0x6f5f11 = document.getElementById(_0xda79f5(497));
            _$st3be0d3 ^= 54391;
            break;
        case 22319:
            _0xdcb7a = _0xdfac7e();
            _$st3be0d3 ^= 40935;
            break;
        case 35048:
            _0x7ad7a1 = {
                ready: true,
                webglError: null,
                runFrames(_0xfb1843) {
                    let _0x7f28b6;
                    let _0xeaef14;
                    let _0x87bb9;
                    let _$stb787f6 = 23641;
                    while (_$stb787f6 !== 64102) {
                        switch (_$stb787f6) {
                        case 65371:
                            _0x7f28b6 = {
                                forward: 0,
                                strafe: 0,
                                jump: false,
                                fire: false,
                                reload: false,
                                selectWeapon: -1
                            };
                            _$stb787f6 ^= 31374;
                            break;
                        case 57062:
                            _0x49a586();
                            _$stb787f6 ^= 8637;
                            break;
                        case 38523:
                            _0x87bb9 = _0xeaef14.reduce((_0x51d4f1, _0x23813b) => _0x51d4f1 + _0x23813b, 0) / Math.max(1, _0xeaef14.length);
                            _$stb787f6 ^= 45736;
                            break;
                        case 9427:
                            return {
                                avgFrameMs: _0x87bb9,
                                score: _0xdcb7a.score,
                                kills: _0xdcb7a.kills,
                                wave: _0xdcb7a.wave,
                                seal: _0xdcb7a._0x8a4dce
                            };
                        case 34261:
                            _0xeaef14 = [];
                            _$stb787f6 ^= 60050;
                            break;
                        case 23641:
                            cancelAnimationFrame(_0x1812df);
                            _$stb787f6 ^= 33471;
                            break;
                        case 32756:
                            _$stb787f6 ^= 4275;
                            break;
                        case 28487:
                            for (let _0xea1193 = 0; _0xea1193 < _0xfb1843; _0xea1193++) {
                                if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0xdcb7a._0xf12e82.length > 0) {
                                    const _0xa46ad9 = _0xdcb7a._0xf12e82[0];
                                    _0xdcb7a.yaw = Math.atan2(-(_0xa46ad9.x - _0xdcb7a.playerX), -(_0xa46ad9.z - _0xdcb7a.playerZ));
                                    _0xdcb7a.pitch = 0;
                                }
                                const _0x644622 = performance.now();
                                _0xc41450(1 / (~(~(_0x1a8f02[1] | 15826) | ~~(_0x1a8f02[1] & 15826)) - 32216 | 0), {
                                    ..._0x7f28b6,
                                    fire: _0xea1193 % (((((((_0x1a8f02[2] | 13472) + Math.imul(13472 & 2, 13472 & 2) | 0) - ((_0x1a8f02[2] & 13472) + Math.imul(2, 13472 & 2) | 0) | 0) + Math.imul(13472 & 1, 13472 & 1) | 0) + (~(~_0x1a8f02[2] | -13473) - (13472 & 1) | 0) | 0 | _0x1a8f02[2] & 13472) + ((13472 | _0x1a8f02[2]) & (_0x1a8f02[2] & 13472)) | 0) - 44992 | 0) === 0
                                });
                                _0xeaef14.push(performance.now() - _0x644622);
                            }
                            _$stb787f6 ^= 63804;
                            break;
                        }
                    }
                }
            };
            _$st3be0d3 ^= 49328;
            break;
        case 32005:
            _0xb0aaf6 = new PerspectiveCamera(~(~(_0x1a8f02[1] | 4678) | ~~(_0x1a8f02[1] & 4678)) - 20789 | 0, window.innerWidth / window.innerHeight, _0x2c6b45(776), ((_0x1a8f02[2] ^ 5502 ^ Math.imul(2, _0x1a8f02[2] & 5502)) + Math.imul(2, (_0x1a8f02[2] ^ 5502) & Math.imul(2, _0x1a8f02[2] & 5502)) | 0) - 36850 | 0);
            _$st3be0d3 ^= 63151;
            break;
        case 56872:
            _0xa14042 = document.getElementById(_0xda79f5(545));
            _$st3be0d3 ^= 65182;
            break;
        case 30268:
            window.addEventListener(_0xda79f5(498), _0xe541f0 => {
                let _$std33782 = 32764;
                while (_$std33782 !== 7043) {
                    switch (_$std33782) {
                    case 14482:
                        if ((7 * (_0xd9c2cd * _0xd9c2cd) - 1) % 7 !== 0 && _0xe541f0.code === _0xda79f5(523)) {
                            _0xa64467 = ~(~(_0x1a8f02[2] | 10841) | ~~(_0x1a8f02[2] & 10841)) - 20845 | 0;
                        }
                        _$std33782 ^= 8977;
                        break;
                    case 32764:
                        _0x1b4db7.add(_0xe541f0.code);
                        _$std33782 ^= 60305;
                        break;
                    case 37997:
                        if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0xe541f0.code === _0xda79f5(522)) {
                            _0x47cda3 = true;
                        }
                        _$std33782 ^= 25223;
                        break;
                    case 23795:
                        if ((7 * (_0xd9c2cd * _0xd9c2cd) - 1) % 7 !== 0 && _0xe541f0.code === _0xda79f5(500)) {
                            _0xa64467 = ((13070 | _0x1a8f02[1]) - ~(~_0x1a8f02[1] | -13071) | 0) - 28869 | 0;
                        }
                        _$std33782 ^= 25697;
                        break;
                    case 27311:
                        if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0xe541f0.code === _0xda79f5(525)) {
                            _0xa64467 = ((_0x1a8f02[0] ^ 10415 ^ Math.imul(2, _0x1a8f02[0] & 10415)) + Math.imul(2, (_0x1a8f02[0] ^ 10415) & Math.imul(2, _0x1a8f02[0] & 10415)) | 0) - 35712 | 0;
                        }
                        _$std33782 ^= 13916;
                        break;
                    case 63210:
                        if (_0xd9c2cd * (_0xd9c2cd + 1) * (_0xd9c2cd + 2) % 6 === 0 && _0xe541f0.code === _0xda79f5(509)) {
                            _0xa64467 = 0;
                        }
                        _$std33782 ^= 7737;
                        break;
                    case 56100:
                        _$std33782 ^= 11726;
                        break;
                    case 59603:
                        if ((_0xd9c2cd * (_0xd9c2cd + 1) & 1) === 0 && _0xe541f0.code === _0xda79f5(542)) {
                            _0xa64467 = 1;
                        }
                        _$std33782 ^= 33404;
                        break;
                    }
                }
            });
            _$st3be0d3 ^= 8348;
            break;
        }
    }
}
_0x8a5da3();