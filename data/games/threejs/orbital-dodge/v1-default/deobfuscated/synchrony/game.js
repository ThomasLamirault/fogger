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
const _0x8b4f89 = function (_0xd4c181) {
    return (_0xd4c181 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(97);
const _0x2c21f5 = function (_0xcdcc63, _0x97eb1e) {
    const _0xc9a134 = [];
    for (let _0x99b35b = 0; _0x99b35b < _0xcdcc63.length; _0x99b35b++) {
        _0xc9a134.push((_0xcdcc63[_0x99b35b] ^ _0x97eb1e) >>> 0);
    }
    return _0xc9a134;
}([
    1511605157,
    1511597757,
    1511609562,
    1627686537,
    1661528284
], 1511595455);
var _0x69eacd;
function _0xe999cf() {
    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && _0x69eacd) {
        return _0x69eacd;
    }
    ;
    let _0x11ec4;
    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && typeof Buffer !== 'undefined') {
        _0x11ec4 = Buffer.from('IdLAtnAWCRR9Q0ZFSVxRMVUkXyJAJVVWLUxWNkRDfgB4CAoOEBYYHB/i5uTu5PCO9br+9r7GiMnH1MPR2rzIo6Spz9qwt7jLyIOHh+rhkpOeRJqe7mVrbBNQdnE4PkNOT2tObVAWWzMwYidULG9zMTswfz0tBwpI6RNlNRhsox7lms/vsfbX+fyCKsW779KQ1a2fIqHW2ehTsseUu/6CoIWJzo7Qt5vYCGUpaGlPc1F1OnwXbUdKaU4gdFFiXyIBJgsqXhA0Vhk9Qhl0Yk4Te1XkH2zB5crorfKc1PnzwsrPis7g0Nebwajip4ior/OhwMn/v62HisiE5+TUm7JiYRZKayzzy+HpeGJCBExuU1MUWB59IWa+L2M+NxU8HwMsBAt9TLel6f0cj8fhyO6z8J7a//HAzMHpyPPTktyf46GroI6tHfVVaRohXBgWI+rv1kxICe2WkfKwXPNReT5DZUQKT0Z+V3lZGSdmJSMPMxE1ej9XbEYLeAhTVxUXFMLhpSruzfG2w5WWgjnEubyTLtWq1UCipqzVj7Pzsfi/icM3dUtwWVQWUtchZOxLbvfOVXhefWBELGpMIlIVGr73yayCm6P19jp7GIolBI2wHRo0GD4dQcfpSs331vHY/oBYbmEDbmEHKtOely+GqSoNE/ZLFA5UUxBObjPp170WQWDh1M7P7FZ/WX4BtcfBt4nn8+YcHxWuCSipjJSpGTkiBCQNrywXNxtb2SIkTi0+IBvouet048ZPdqjXqfXanWAKb3p8Ryw9Ocb+oA+miQot8pHanpZDZxttLFNxN9Dz1p2Kx9uYNhVI0H8io5qIDTUrPxs5f6TSs52KmbjQ3h+g323I72hPk/6F3MTDh3BaN3R+Fn1scKfojyWQtzAHtI3DRiBfHEJ9BhMfHCRG4Uxz9MtwdeBGRkoITFjAU6ldb7khJrlhZ/ynx/C0xlBR1yrP4JuO2PJk/00aFiHXhA5ScLV5XH5np5zSw29m6MlkF7ufmyvvxYFcyvlVgFKvVzrM0Zk8ngOD7ozNeXIcnZUkCkOCBU8Qr+nrxitcoTaupTsM8Gex2m+KYb5OWfh5ccDuJ1uOGECQa1FOCrXLWAWkGgOX5hBdTd6cOaUgok+jtugt4UTmmxtyKKpm0SPw6Cv9wktKzPVVHNq/6zhKV1+SQPVMQw2WJ5anVLHeNAAYEOG0GoKiVonjrOj48/0uJpV7fLDX9U5O5QMc2KeZzzcZCFlg8+V+XsUTXChHbE3FlTn9ld3pBX0eR8yFHtAwuqoMBJ6WOPhSS7LXtsdeI3Il62yAx0Ha+nEyc6UTRfd9X6pXfmCu13fyuBXBTMajzn2Vto+wHYK69NKSAx4/3MRHHWLWiZJa3aOqScoi4wLG6WZNyzjHnPyiuIEiHWYGnpBJoFn8XyDeL20fArKAoQqrKdvZzNrGFqk/KG6kPkeFpBFiVhjUHUk6MAEyr4okbKJIzUs/CW48d/5Dv7cXhNh4RpssLuhU39rUUp7Xbe4zKAvS1m8hetnrUcuY51uVLcTdt8rw1tvLqyHKA4qC8+7T/7RoCi/b4ThtJ0MsoBEqUQ+1bHMr1M/jKcdu+SnZETCJe/5PditeE7ZA3DgHVMhKsusQ+/0FUx5J+gamz4wQ/PKacBcjo9OXVTIHzbfmjM9T82cFCDGMQQrAzN3sUGahg1H9TxBHs2HU0c2M1qKvkmcQehtds356KKUTVH5uBHfexNisEEnp2gAh9uPWKRCA8mt/K42M2sGUzbkVw0CMNx1QAaQdPz/udRIvY93LxpgnmO/7/Qt2wEm44k0yQzROJGu4z3puIfmEnhqzAVJPCvgvpZi3n0+saYZHWxX1Pi3gXtJs4hZ5S/Eo20JfGSFOLve65+yRL8D2KD0b6aolBw1n9XjqhNSsyHXWT/HjbvAut759/0L0nzVkcDnl5iD9DbUJnlvunNdAjT8DPejz1q8R+V23JaWJy5546lwaZ52jYYY=', String.fromCharCode(~(-104 | ~(-1 - (((108 | 0) + Math.imul(71 & 1, 71 & 1) | 0) - ((71 | 37) + (71 & 1) | 0) | 0) | 0)), ((68 | 37) + Math.imul(37 & 2, 37 & 2) | 0) + (~((68 & 37) + Math.imul(2, 37 & 2) | 0) + 1 | 0) | 0, ((86 | 37) + Math.imul(37 & 2, 37 & 2) | 0) + (~((86 & 37) + Math.imul(2, 37 & 2) | 0) + 1 | 0) | 0, (((64 | 37) ^ (((101 | 0) + Math.imul(64 & 1, 64 & 1) | 0) - ((64 | 37) + (64 & 1) | 0) | 0)) + Math.imul(101 & 1, (64 | 37) & 1) | 0) - (Math.imul(2, -102 & (64 & 37)) + ((37 | 64) & 1) | 0) | 0, ~(-56 | ~(-1 - (((56 | 0) + Math.imul(19 & 1, 19 & 1) | 0) - ((19 | 37) + (19 & 1) | 0) | 0) | 0)), ~(-54 | ~(-1 - (((54 | 0) + Math.imul(17 & 1, 17 & 1) | 0) - ((17 | 37) + (17 & 1) | 0) | 0) | 0))));
    } else {
        const _0x70b3c9 = atob('IdLAtnAWCRR9Q0ZFSVxRMVUkXyJAJVVWLUxWNkRDfgB4CAoOEBYYHB/i5uTu5PCO9br+9r7GiMnH1MPR2rzIo6Spz9qwt7jLyIOHh+rhkpOeRJqe7mVrbBNQdnE4PkNOT2tObVAWWzMwYidULG9zMTswfz0tBwpI6RNlNRhsox7lms/vsfbX+fyCKsW779KQ1a2fIqHW2ehTsseUu/6CoIWJzo7Qt5vYCGUpaGlPc1F1OnwXbUdKaU4gdFFiXyIBJgsqXhA0Vhk9Qhl0Yk4Te1XkH2zB5crorfKc1PnzwsrPis7g0Nebwajip4ior/OhwMn/v62HisiE5+TUm7JiYRZKayzzy+HpeGJCBExuU1MUWB59IWa+L2M+NxU8HwMsBAt9TLel6f0cj8fhyO6z8J7a//HAzMHpyPPTktyf46GroI6tHfVVaRohXBgWI+rv1kxICe2WkfKwXPNReT5DZUQKT0Z+V3lZGSdmJSMPMxE1ej9XbEYLeAhTVxUXFMLhpSruzfG2w5WWgjnEubyTLtWq1UCipqzVj7Pzsfi/icM3dUtwWVQWUtchZOxLbvfOVXhefWBELGpMIlIVGr73yayCm6P19jp7GIolBI2wHRo0GD4dQcfpSs331vHY/oBYbmEDbmEHKtOely+GqSoNE/ZLFA5UUxBObjPp170WQWDh1M7P7FZ/WX4BtcfBt4nn8+YcHxWuCSipjJSpGTkiBCQNrywXNxtb2SIkTi0+IBvouet048ZPdqjXqfXanWAKb3p8Ryw9Ocb+oA+miQot8pHanpZDZxttLFNxN9Dz1p2Kx9uYNhVI0H8io5qIDTUrPxs5f6TSs52KmbjQ3h+g323I72hPk/6F3MTDh3BaN3R+Fn1scKfojyWQtzAHtI3DRiBfHEJ9BhMfHCRG4Uxz9MtwdeBGRkoITFjAU6ldb7khJrlhZ/ynx/C0xlBR1yrP4JuO2PJk/00aFiHXhA5ScLV5XH5np5zSw29m6MlkF7ufmyvvxYFcyvlVgFKvVzrM0Zk8ngOD7ozNeXIcnZUkCkOCBU8Qr+nrxitcoTaupTsM8Gex2m+KYb5OWfh5ccDuJ1uOGECQa1FOCrXLWAWkGgOX5hBdTd6cOaUgok+jtugt4UTmmxtyKKpm0SPw6Cv9wktKzPVVHNq/6zhKV1+SQPVMQw2WJ5anVLHeNAAYEOG0GoKiVonjrOj48/0uJpV7fLDX9U5O5QMc2KeZzzcZCFlg8+V+XsUTXChHbE3FlTn9ld3pBX0eR8yFHtAwuqoMBJ6WOPhSS7LXtsdeI3Il62yAx0Ha+nEyc6UTRfd9X6pXfmCu13fyuBXBTMajzn2Vto+wHYK69NKSAx4/3MRHHWLWiZJa3aOqScoi4wLG6WZNyzjHnPyiuIEiHWYGnpBJoFn8XyDeL20fArKAoQqrKdvZzNrGFqk/KG6kPkeFpBFiVhjUHUk6MAEyr4okbKJIzUs/CW48d/5Dv7cXhNh4RpssLuhU39rUUp7Xbe4zKAvS1m8hetnrUcuY51uVLcTdt8rw1tvLqyHKA4qC8+7T/7RoCi/b4ThtJ0MsoBEqUQ+1bHMr1M/jKcdu+SnZETCJe/5PditeE7ZA3DgHVMhKsusQ+/0FUx5J+gamz4wQ/PKacBcjo9OXVTIHzbfmjM9T82cFCDGMQQrAzN3sUGahg1H9TxBHs2HU0c2M1qKvkmcQehtds356KKUTVH5uBHfexNisEEnp2gAh9uPWKRCA8mt/K42M2sGUzbkVw0CMNx1QAaQdPz/udRIvY93LxpgnmO/7/Qt2wEm44k0yQzROJGu4z3puIfmEnhqzAVJPCvgvpZi3n0+saYZHWxX1Pi3gXtJs4hZ5S/Eo20JfGSFOLve65+yRL8D2KD0b6aolBw1n9XjqhNSsyHXWT/HjbvAut759/0L0nzVkcDnl5iD9DbUJnlvunNdAjT8DPejz1q8R+V23JaWJy5546lwaZ52jYYY=');
        _0x11ec4 = new Uint8Array(_0x70b3c9.length);
        for (let _0x753349 = 0; _0x753349 < _0x70b3c9.length; _0x753349++) {
            _0x11ec4[_0x753349] = _0x70b3c9.charCodeAt(_0x753349);
        }
    }
    const _0x88c2fb = ((typeof Object.freeze === 'function' ? (Math.imul(2, _0x2c21f5[0] ^ 2892 | Math.imul(2, _0x2c21f5[0] & 2892)) - (_0x2c21f5[0] ^ 2892 ^ Math.imul(2, _0x2c21f5[0] & 2892)) | 0) - 26902 | 0 : 0) ^ Math.imul(((_0x2c21f5[2] ^ 16311 ^ Math.imul(2, 16311 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 16311) & Math.imul(2, 16311 & ~_0x2c21f5[2])) | 0) - 2465 | 0, (Math.imul(2, _0x2c21f5[2] ^ 4641 | Math.imul(2, _0x2c21f5[2] & 4641)) - (_0x2c21f5[2] ^ 4641 ^ Math.imul(2, _0x2c21f5[2] & 4641)) | 0) - 23418 | 0) & (((_0x2c21f5[2] ^ 10882 ^ Math.imul(2, 10882 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 10882) & Math.imul(2, 10882 & ~_0x2c21f5[2])) | 0) - 7652 | 0) ^ Array.prototype.push.length << (((((_0x2c21f5[0] | 3601) ^ (((_0x2c21f5[0] + 3601 | 0) + Math.imul(_0x2c21f5[0] & 1, _0x2c21f5[0] & 1) | 0) - ((_0x2c21f5[0] | 3601) + (_0x2c21f5[0] & 1) | 0) | 0)) + Math.imul(~(~_0x2c21f5[0] & -3602) & 1, (_0x2c21f5[0] | 3601) & 1) | 0) - (Math.imul(2, ~(_0x2c21f5[0] | 3601) & (_0x2c21f5[0] & 3601)) + ((3601 | _0x2c21f5[0]) & 1) | 0) | 0) - 20487 | 0) ^ (typeof Uint8Array === 'function' ? (((_0x2c21f5[0] ^ 14051) + Math.imul(14051 & 1, 14051 & 1) | 0) + (Math.imul(2, _0x2c21f5[0] & 14051) - (14051 & 1) | 0) | 0) - 38079 | 0 : 0)) & (((_0x2c21f5[0] ^ (((-4357 | 1) + Math.imul(1 & 2, 1 & 2) | 0) + ((-4357 & 1) - Math.imul(2, 1 & 2) | 0) | 0)) + Math.imul(2, _0x2c21f5[0] & (Math.imul(2, -4357 | 1) - (-4357 ^ 1) | 0)) | 0) - 19479 | 0);
    const _0x36818e = (_0x11ec4[0] << ((((_0x2c21f5[0] ^ 7859) + Math.imul(7859 & 1, 7859 & 1) | 0) + (Math.imul(2, _0x2c21f5[0] & 7859) - (7859 & 1) | 0) | 0) - 31925 | 0) | _0x11ec4[1] << ((Math.imul(2, ((_0x2c21f5[1] ^ 1574) + Math.imul(1574 & 1, 1574 & 1) | 0) + ((_0x2c21f5[1] & 1574) - (1574 & 1) | 0) | 0 | 1574 & _0x2c21f5[1]) - ((_0x2c21f5[1] | 1574) ^ 1574 & _0x2c21f5[1]) | 0) - 16664 | 0) | _0x11ec4[~(~~(~_0x2c21f5[0] & -7323) | ~~(((_0x2c21f5[0] + 7322 | 0) + Math.imul(_0x2c21f5[0] + 7322 | 0, _0x2c21f5[0] + 7322 | 0) | 0) - ((_0x2c21f5[0] | 7322) + (Math.imul(_0x2c21f5[0] - 7322 | 0, _0x2c21f5[0] - 7322 | 0) + Math.imul(4, Math.imul(_0x2c21f5[0], 7322)) | 0) | 0) | 0)) - 17022 | 0] << (~(~(10086 | _0x2c21f5[1]) | ~(-1 - (((_0x2c21f5[1] + 10086 | 0) + Math.imul(_0x2c21f5[1] & 1, _0x2c21f5[1] & 1) | 0) - ((_0x2c21f5[1] | 10086) + (_0x2c21f5[1] & 1) | 0) | 0) | 0)) - 7260 | 0) | _0x11ec4[((_0x2c21f5[1] ^ (-5403 | 0)) + Math.imul(2, _0x2c21f5[1] & (Math.imul(2, -5404 | 1) - (-5404 ^ 1) | 0)) | 0) - 9700 | 0]) >>> 0;
    const _0xb3bb80 = new Uint8Array(_0x11ec4.length - (((_0x2c21f5[2] | ((-10809 ^ 1) + Math.imul(2, -10809 & 1) | 0)) + (_0x2c21f5[2] & (((-10809 | 1) + Math.imul(-10809, 1) | 0) + ((-10809 & 1) - (Math.imul(-10809 & 1, -10809 | 1) + Math.imul(-10809 & -2, 10808 & 1) | 0) | 0) | 0)) | 0) - 7977 | 0));
    for (let _0x753349 = 0; _0x753349 < _0xb3bb80.length; _0x753349++) {
        _0xb3bb80[_0x753349] = (_0x11ec4[_0x753349 + (~(~(15066 | _0x2c21f5[1]) | ~(-1 - (((_0x2c21f5[1] + 15066 | 0) + Math.imul(_0x2c21f5[1] & 1, _0x2c21f5[1] & 1) | 0) - ((_0x2c21f5[1] | 15066) + (_0x2c21f5[1] & 1) | 0) | 0) | 0)) - 468 | 0)] ^ ((((_0x2c21f5[0] ^ 10782 ^ Math.imul(2, 10782 & ~_0x2c21f5[0])) - Math.imul(2, ~(_0x2c21f5[0] ^ 10782) & Math.imul(2, 10782 & ~_0x2c21f5[0])) | 0) - 13162 | 0) + Math.imul(_0x753349, (Math.imul(2, _0x2c21f5[2] ^ 9217 | Math.imul(2, _0x2c21f5[2] & 9217)) - (_0x2c21f5[2] ^ 9217 ^ Math.imul(2, _0x2c21f5[2] & 9217)) | 0) - 28003 | 0) ^ _0x88c2fb)) & (((_0x2c21f5[2] ^ 11570 ^ Math.imul(2, 11570 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 11570) & Math.imul(2, 11570 & ~_0x2c21f5[2])) | 0) - 6964 | 0);
    }
    let _0x64fea5 = (((1048058206 | 2121634727) + Math.imul(2121634727 & 2, 2121634727 & 2) | 0) + (~((1048058206 & 2121634727) + Math.imul(2, 2121634727 & 2) | 0) + 1 | 0) | 0) >>> 0;
    const _0xefa235 = ((((3793013688 | 2121634727) ^ (((5914648415 | 0) + Math.imul(3793013688 & 1, 3793013688 & 1) | 0) - ((3793013688 | 2121634727) + (3793013688 & 1) | 0) | 0)) + Math.imul(-25830465 & 1, (3793013688 | 2121634727) & 1) | 0) - (Math.imul(2, 25830464 & (3793013688 & 2121634727)) + ((2121634727 | 3793013688) & 1) | 0) | 0) >>> 0;
    for (let _0x753349 = 0; _0x753349 < _0xb3bb80.length; _0x753349++) {
        _0x64fea5 ^= _0xb3bb80[_0x753349];
        _0x64fea5 = Math.imul(_0x64fea5, _0xefa235);
    }
    if (((_0x8b4f89 | 1) & 1) === 1 && _0x64fea5 >>> 0 !== _0x36818e) {
        throw new Error(String.fromCharCode((((16 | 85) ^ (((101 | 0) + Math.imul(16 & 1, 16 & 1) | 0) - ((16 | 85) + (16 & 1) | 0) | 0)) + Math.imul(85 & 1, (16 | 85) & 1) | 0) - (Math.imul(2, -86 & (16 & 85)) + ((85 | 16) & 1) | 0) | 0, ((10 | 85) + -1 | 0) - (10 | 85 | -1) | 0, ~(-88 | ~~(((107 | 0) + Math.imul(107 | 0, 107 | 0) | 0) - ((22 | 85) + (Math.imul(-63 | 0, -63 | 0) + Math.imul(4, Math.imul(22, 85)) | 0) | 0) | 0)), ((29 | 85) + Math.imul(85 & 2, 85 & 2) | 0) + (~((29 & 85) + Math.imul(2, 85 & 2) | 0) + 1 | 0) | 0, ((30 | 85) + Math.imul(85 & 2, 85 & 2) | 0) + (~((30 & 85) + Math.imul(2, 85 & 2) | 0) + 1 | 0) | 0));
    }
    const _0xb41f8 = new WebAssembly.Instance(new WebAssembly.Module(_0xb3bb80)).exports;
    if (((_0x8b4f89 | 1) & 1) === 1 && !_0xb41f8.aw(_0x88c2fb)) {
        throw new Error(String.fromCharCode((((16 | 85) ^ (((101 | 0) + Math.imul(16 & 1, 16 & 1) | 0) - ((16 | 85) + (16 & 1) | 0) | 0)) + Math.imul(85 & 1, (16 | 85) & 1) | 0) - (Math.imul(2, -86 & (16 & 85)) + ((85 | 16) & 1) | 0) | 0, ((10 | 85) + -1 | 0) - (10 | 85 | -1) | 0, ~(-88 | ~~(((107 | 0) + Math.imul(107 | 0, 107 | 0) | 0) - ((22 | 85) + (Math.imul(-63 | 0, -63 | 0) + Math.imul(4, Math.imul(22, 85)) | 0) | 0) | 0)), ~(-94 | ~(-1 - (((114 | 0) + Math.imul(29 & 1, 29 & 1) | 0) - ((29 | 85) + (29 & 1) | 0) | 0) | 0)), (((30 | 85) ^ (((115 | 0) + Math.imul(30 & 1, 30 & 1) | 0) - ((30 | 85) + (30 & 1) | 0) | 0)) + Math.imul(95 & 1, (30 | 85) & 1) | 0) - (Math.imul(2, -96 & (30 & 85)) + ((85 | 30) & 1) | 0) | 0));
    }
    _0x69eacd = _0xb41f8;
    return _0xb41f8;
}
var _0xf58eb0;
function _0xfc82ea(_0xe3be6f, _0x7a3e79, _0x6f541b) {
    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && !_0xf58eb0) {
        const _0xb41f8 = _0xe999cf();
        const _0x2913e5 = new Uint8Array(_0xb41f8.cj.buffer, 0, ((_0x2c21f5[2] ^ 5794 ^ Math.imul(2, 5794 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 5794) & Math.imul(2, 5794 & ~_0x2c21f5[2])) | 0) - 12207 | 0);
        let _0x295020 = ~(~(8924 | _0x2c21f5[2]) | ~(-1 - (((_0x2c21f5[2] + 8924 | 0) + Math.imul(_0x2c21f5[2] & 1, _0x2c21f5[2] & 1) | 0) - ((_0x2c21f5[2] | 8924) + (_0x2c21f5[2] & 1) | 0) | 0) | 0)) - 27573 | 0;
        const _0xaf39f5 = () => {
            const _0xaae340 = _0x2913e5[_0x295020] << ((((_0x2c21f5[2] | 3336) + ~(_0x2c21f5[2] & 3336) | 0) - (_0x2c21f5[2] | 3336 | ~(_0x2c21f5[2] & 3336)) | 0) - 17509 | 0) | _0x2913e5[_0x295020 + 1];
            _0x295020 += (((_0x2c21f5[2] | 13784) + ~(_0x2c21f5[2] & 13784) | 0) - (_0x2c21f5[2] | 13784 | ~(_0x2c21f5[2] & 13784)) | 0) - 31931 | 0;
            return _0xaae340;
        };
        const _0xd16979 = _0xaf39f5();
        const _0x2dd911 = Object.create(null);
        for (let _0x753349 = 0; _0x753349 < _0xd16979; _0x753349++) {
            const _0x8c4cae = _0xaf39f5();
            const _0x82ac5 = _0xaf39f5();
            const _0xd31f322 = _0xaf39f5();
            _0x2dd911[_0x8c4cae] = [
                _0x82ac5,
                _0xd31f322
            ];
        }
        const _0x5ed6cc = _0xaf39f5();
        const _0x739b392 = new Array(_0x5ed6cc);
        const _0x8870c2 = new DataView(_0x2913e5.buffer, _0x2913e5.byteOffset, _0x2913e5.byteLength);
        const _0x554adb = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0x753349 = 0; _0x753349 < _0x5ed6cc; _0x753349++) {
            const _0x7f0eaa = _0x2913e5[_0x295020++];
            if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && _0x7f0eaa === 0) {
                _0x739b392[_0x753349] = void 0;
            } else {
                if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && _0x7f0eaa === 1) {
                    _0x739b392[_0x753349] = null;
                } else {
                    if (((_0x8b4f89 | 1) & 1) === 1 && _0x7f0eaa === (((_0x2c21f5[1] ^ 2520 ^ Math.imul(2, 2520 & ~_0x2c21f5[1])) - Math.imul(2, ~(_0x2c21f5[1] ^ 2520) & Math.imul(2, 2520 & ~_0x2c21f5[1])) | 0) - 12584 | 0)) {
                        _0x739b392[_0x753349] = false;
                    } else {
                        if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x7f0eaa === ((Math.imul(2, _0x2c21f5[0] ^ 15556 | Math.imul(2, _0x2c21f5[0] & 15556)) - (_0x2c21f5[0] ^ 15556 ^ Math.imul(2, _0x2c21f5[0] & 15556)) | 0) - 39643 | 0)) {
                            _0x739b392[_0x753349] = true;
                        } else {
                            if (((_0x8b4f89 | 1) & 1) === 1 && _0x7f0eaa === (((_0x2c21f5[1] ^ (((-13695 | 1) + Math.imul(1 & 2, 1 & 2) | 0) + ((-13695 & 1) - Math.imul(2, 1 & 2) | 0) | 0)) + Math.imul(2, _0x2c21f5[1] & (Math.imul(2, -13695 | 1) - (-13695 ^ 1) | 0)) | 0) - 1408 | 0)) {
                                _0x739b392[_0x753349] = _0x8870c2.getFloat64(_0x295020, false);
                                _0x295020 += (((_0x2c21f5[1] | 6425) + ~(_0x2c21f5[1] & 6425) | 0) - (_0x2c21f5[1] | 6425 | ~(_0x2c21f5[1] & 6425)) | 0) - 8723 | 0;
                            } else {
                                if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && _0x7f0eaa === ((((_0x2c21f5[0] | 11109) + ~(_0x2c21f5[0] & 11109) | 0) - (_0x2c21f5[0] | 11109 | ~(_0x2c21f5[0] & 11109)) | 0) - 30074 | 0)) {
                                    const _0x5759c = _0xaf39f5();
                                    const _0xe503b1 = _0x2913e5.subarray(_0x295020, _0x295020 + _0x5759c);
                                    _0x295020 += _0x5759c;
                                    _0x739b392[_0x753349] = _0x554adb ? _0x554adb.decode(_0xe503b1) : Buffer.from(_0xe503b1).toString(String.fromCharCode(((75 | 62) + Math.imul(62 & 2, 62 & 2) | 0) + (~((75 & 62) + Math.imul(2, 62 & 2) | 0) + 1 | 0) | 0, ((74 | 62) + Math.imul(62 & 2, 62 & 2) | 0) + (~((74 & 62) + Math.imul(2, 62 & 2) | 0) + 1 | 0) | 0, ((88 | 62) + Math.imul(62 & 2, 62 & 2) | 0) + (~((88 & 62) + Math.imul(2, 62 & 2) | 0) + 1 | 0) | 0, (((6 | 62) ^ (((68 | 0) + Math.imul(6 & 1, 6 & 1) | 0) - ((6 | 62) + (6 & 1) | 0) | 0)) + Math.imul(62 & 1, (6 | 62) & 1) | 0) - (Math.imul(2, -63 & (6 & 62)) + ((62 | 6) & 1) | 0) | 0));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0xdd8424 = _0xaf39f5();
        const _0xa607a92 = _0x2913e5.subarray(_0x295020, _0x295020 + _0xdd8424);
        _0xf58eb0 = [
            _0x2dd911,
            _0x739b392,
            _0xa607a92,
            _0xb41f8.rt
        ];
    }
    const _0x31e70f = _0xf58eb0[0][_0xe3be6f];
    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && !_0x31e70f) {
        throw new Error(String.fromCharCode((((118 | 51) ^ (((169 | 0) + Math.imul(118 & 1, 118 & 1) | 0) - ((118 | 51) + (118 & 1) | 0) | 0)) + Math.imul(119 & 1, (118 | 51) & 1) | 0) - (Math.imul(2, -120 & (118 & 51)) + ((51 | 118) & 1) | 0) | 0, (((108 | 51) ^ (((159 | 0) + Math.imul(108 & 1, 108 & 1) | 0) - ((108 | 51) + (108 & 1) | 0) | 0)) + Math.imul(127 & 1, (108 | 51) & 1) | 0) - (Math.imul(2, -128 & (108 & 51)) + ((51 | 108) & 1) | 0) | 0, ((124 | 51) + Math.imul(51 & 2, 51 & 2) | 0) + (~((124 & 51) + Math.imul(2, 51 & 2) | 0) + 1 | 0) | 0, (51 | 99) + (-35 | 0) | 0));
    }
    const _0x739b39 = _0xf58eb0[1];
    const _0xa607a9 = _0xf58eb0[((_0x2c21f5[0] ^ (-6320 | 0)) + Math.imul(2, _0x2c21f5[0] & (Math.imul(2, -6321 | 1) - (-6321 ^ 1) | 0)) | 0) - 17768 | 0];
    const _0xd9a43f = _0xf58eb0[(((_0x2c21f5[0] | 6235) + ~(_0x2c21f5[0] & 6235) | 0) - (_0x2c21f5[0] | 6235 | ~(_0x2c21f5[0] & 6235)) | 0) - 17982 | 0];
    const _0xd31f32 = _0x31e70f[1];
    const _0x562a91 = new Array(_0xd31f32);
    for (let _0x753349 = 0; _0x753349 < _0x6f541b.length && _0x753349 < _0xd31f32; _0x753349++) {
        _0x562a91[_0x753349] = _0x6f541b[_0x753349];
    }
    const _0x802c8b = [];
    const _0x12eed0 = [];
    let _0x371981 = _0x31e70f[0];
    const _0xcf4b36 = () => {
        const _0xaae340 = _0xa607a9[_0x371981] << ((Math.imul(2, _0x2c21f5[0] ^ 1001 | Math.imul(2, _0x2c21f5[0] & 1001)) - (_0x2c21f5[0] ^ 1001 ^ Math.imul(2, _0x2c21f5[0] & 1001)) | 0) - 25083 | 0) | _0xa607a9[_0x371981 + 1];
        _0x371981 += ((_0x2c21f5[2] ^ 13598 ^ Math.imul(2, 13598 & ~_0x2c21f5[2])) - Math.imul(2, ~(_0x2c21f5[2] ^ 13598) & Math.imul(2, 13598 & ~_0x2c21f5[2])) | 0) - 5189 | 0;
        return _0xaae340;
    };
    const _0x2c8011 = (_0x4597cf, _0xf5b9fe, _0xc77b8c) => {
        let _0x65591a;
        switch (_0x4597cf) {
        case 12:
            _0x65591a = _0xf5b9fe ** _0xc77b8c;
            break;
        case 16:
            _0x65591a = _0xf5b9fe >> _0xc77b8c;
            break;
        case 23:
            _0x65591a = _0xf5b9fe > _0xc77b8c;
            break;
        case 15:
            _0x65591a = _0xf5b9fe % _0xc77b8c;
            break;
        case 30:
            _0x65591a = (_0xc77b8c | 0 | (_0xf5b9fe | 0)) + (~((_0xf5b9fe | 0) & (_0xc77b8c | 0)) + 1 | 0) | 0;
            break;
        case 20:
            _0x65591a = _0xf5b9fe / _0xc77b8c;
            break;
        case 28:
            _0x65591a = _0xf5b9fe instanceof _0xc77b8c;
            break;
        case 21:
            _0x65591a = _0xf5b9fe * _0xc77b8c;
            break;
        case 11:
            _0x65591a = _0xf5b9fe < _0xc77b8c;
            break;
        case 22:
            _0x65591a = _0xf5b9fe >>> _0xc77b8c;
            break;
        case 27:
            _0x65591a = _0xf5b9fe - _0xc77b8c;
            break;
        case 17:
            _0x65591a = _0xf5b9fe in _0xc77b8c;
            break;
        case 14:
            _0x65591a = _0xf5b9fe << _0xc77b8c;
            break;
        case 18:
            _0x65591a = _0xf5b9fe != _0xc77b8c;
            break;
        case 13:
            _0x65591a = _0xf5b9fe === _0xc77b8c;
            break;
        case 25:
            _0x65591a = _0xf5b9fe >= _0xc77b8c;
            break;
        case 26:
            _0x65591a = _0xf5b9fe <= _0xc77b8c;
            break;
        case 29:
            _0x65591a = _0xf5b9fe + _0xc77b8c;
            break;
        case 32:
            _0x65591a = _0xf5b9fe == _0xc77b8c;
            break;
        case 19:
            _0x65591a = _0xf5b9fe & _0xc77b8c;
            break;
        case 31:
            _0x65591a = _0xf5b9fe | _0xc77b8c;
            break;
        case 24:
            _0x65591a = _0xf5b9fe !== _0xc77b8c;
            break;
        }
        return _0x65591a;
    };
    while (_0x371981 < _0xa607a9.length) {
        try {
            const _0x1e1df1 = _0xd9a43f(_0xa607a9[_0x371981], _0x371981);
            _0x371981++;
            switch (_0x1e1df1) {
            case 18: {
                    const _0xefa235 = _0xcf4b36();
                    const _0x2db309 = { _0xf3e05d: _0xaae340 };
                    const _0xdea806 = new Array(_0xefa235);
                    for (let _0x753349 = _0xefa235 - 1; _0x753349 >= 0; _0x753349--) {
                        const _0xaae340 = _0x802c8b.pop();
                        const _0xf3e05d = _0x802c8b.pop();
                        _0xdea806[_0x753349] = [
                            _0xf3e05d,
                            _0xaae340
                        ];
                    }
                    for (let _0x753349 = 0; _0x753349 < _0xefa235; _0x753349++) {
                        _0x2db309[_0xdea806[_0x753349][0]] = _0xdea806[_0x753349][1];
                    }
                    _0x802c8b.push(_0x2db309);
                    break;
                }
            case 122: {
                    throw _0x802c8b.pop();
                }
            case 243: {
                    _0x12eed0.push([
                        _0xcf4b36(),
                        _0x802c8b.length
                    ]);
                    break;
                }
            case 236: {
                    const _0x4597cf = _0xa607a9[_0x371981++];
                    const _0xc77b8c = _0x802c8b.pop();
                    const _0xf5b9fe = _0x802c8b.pop();
                    _0x802c8b.push(_0x2c8011(_0x4597cf, _0xf5b9fe, _0xc77b8c));
                    break;
                }
            case 207: {
                    _0x802c8b.pop();
                    break;
                }
            case 222: {
                    const _0xf3e05d = _0x802c8b.pop();
                    const _0x2db309 = _0x802c8b.pop();
                    _0x802c8b.push(_0x2db309[_0xf3e05d]);
                    break;
                }
            case 55: {
                    return _0x802c8b.pop();
                }
            case 82: {
                    const _0xefa235 = _0xcf4b36();
                    const _0xdea806 = _0x802c8b.splice(_0x802c8b.length - _0xefa235, _0xefa235);
                    const _0xdd65e5 = _0x802c8b.pop();
                    _0x802c8b.push(_0xdd65e5.apply(void 0, _0xdea806));
                    break;
                }
            case 250: {
                    const _0x3dd834 = _0xcf4b36();
                    const _0x4597cf = _0xa607a9[_0x371981++];
                    _0x562a91[_0x3dd834] = _0x4597cf === 1 ? _0x562a91[_0x3dd834] + 1 : _0x562a91[_0x3dd834] - 1;
                    break;
                }
            case 97: {
                    const _0xaae340 = _0x802c8b.pop();
                    const _0xf3e05d = _0x802c8b.pop();
                    const _0x2db309 = _0x802c8b.pop();
                    ;
                    _0x802c8b.push(_0xaae340);
                    break;
                }
            case 134: {
                    _0x802c8b.push(null);
                    break;
                }
            case 211: {
                    const _0x3dd834 = _0xcf4b36();
                    const _0x4597cf = _0xa607a9[_0x371981++];
                    const _0x35096 = _0xcf4b36();
                    _0x802c8b.push(_0x2c8011(_0x4597cf, _0x562a91[_0x3dd834], _0x562a91[_0x35096]));
                    break;
                }
            case 136: {
                    const _0x32b316 = _0xcf4b36();
                    if (_0x8b4f89 * (_0x8b4f89 + 1) * (_0x8b4f89 + 2) % 6 === 0 && _0x802c8b.pop()) {
                        _0x371981 = _0x32b316;
                    }
                    break;
                }
            case 86: {
                    _0x802c8b.push(void 0);
                    break;
                }
            case 230: {
                    _0x562a91[_0xcf4b36()] = _0x802c8b[_0x802c8b.length - 1];
                    break;
                }
            case 61: {
                    const _0xefa235 = _0xcf4b36();
                    const _0xdea806 = _0x802c8b.splice(_0x802c8b.length - _0xefa235, _0xefa235);
                    const _0xf3e05d = _0x802c8b.pop();
                    const _0x2db309 = _0x802c8b.pop();
                    _0x802c8b[_0x802c8b.length] = _0x2db309[_0xf3e05d].apply(_0x2db309, _0xdea806);
                    break;
                }
            case 49: {
                    const _0xefa235 = _0xcf4b36();
                    const _0xdea806 = new Array(_0xefa235);
                    for (let _0x753349 = _0xefa235 - 1; _0x753349 >= 0; _0x753349--) {
                        _0xdea806[_0x753349] = _0x802c8b.pop();
                    }
                    const _0xdd65e5 = _0x802c8b.pop();
                    _0x802c8b.push(_0xdd65e5.apply(void 0, _0xdea806));
                    break;
                }
            case 209: {
                    _0x7a3e79[_0xcf4b36()][1](_0x802c8b[_0x802c8b.length - 1]);
                    break;
                }
            case 161: {
                    const _0x32b316 = _0xcf4b36();
                    _0x371981 = _0x32b316 | 0;
                    break;
                }
            case 235: {
                    _0x562a91[_0xcf4b36()] = _0x802c8b.pop();
                    break;
                }
            case 33: {
                    const _0x32b316 = _0xcf4b36();
                    const _0xaae340 = _0x802c8b.pop();
                    if (((_0x8b4f89 | 1) & 1) === 1 && _0xaae340 !== null && _0xaae340 !== void 0) {
                        _0x371981 = _0x32b316;
                    }
                    break;
                }
            case 67: {
                    const _0x4597cf = _0xa607a9[_0x371981++];
                    const _0xf5b9fe = _0x802c8b.pop();
                    let _0x65591a;
                    switch (_0x4597cf) {
                    case 9:
                        _0x65591a = void _0xf5b9fe;
                        break;
                    case 7:
                        _0x65591a = typeof _0xf5b9fe;
                        break;
                    case 5:
                        _0x65591a = +_0xf5b9fe;
                        break;
                    case 6:
                        _0x65591a = !_0xf5b9fe;
                        break;
                    case 8:
                        _0x65591a = ~_0xf5b9fe;
                        break;
                    case 10:
                        _0x65591a = -_0xf5b9fe;
                        break;
                    }
                    _0x802c8b.push(_0x65591a);
                    break;
                }
            case 158: {
                    _0x371981 = _0xcf4b36();
                    break;
                }
            case 38: {
                    const _0xefa235 = _0xcf4b36();
                    const _0xdea806 = new Array(_0xefa235);
                    for (let _0x753349 = _0xefa235 - 1; _0x753349 >= 0; _0x753349--) {
                        _0xdea806[_0x753349] = _0x802c8b.pop();
                    }
                    const _0xdd65e5 = _0x802c8b.pop();
                    _0x802c8b.push(new _0xdd65e5(..._0xdea806));
                    break;
                }
            case 201: {
                    _0x802c8b.push(_0x802c8b[_0x802c8b.length - 1]);
                    break;
                }
            case 131: {
                    const _0x3dd834 = _0xcf4b36();
                    _0x802c8b[_0x802c8b.length] = _0x739b39[_0x3dd834];
                    break;
                }
            case 98: {
                    _0x12eed0.pop();
                    break;
                }
            case 170: {
                    const _0x3dd834 = _0xcf4b36();
                    const _0x4597cf = _0xa607a9[_0x371981++];
                    const _0x35096 = _0xcf4b36();
                    _0x802c8b[_0x802c8b.length] = _0x2c8011(_0x4597cf, _0x562a91[_0x3dd834], _0x739b39[_0x35096]);
                    break;
                }
            case 28: {
                    _0x802c8b.push(_0x7a3e79[_0xcf4b36()][0]());
                    break;
                }
            case 204: {
                    const _0xc77b8c = _0x802c8b.pop();
                    const _0x4597cf = _0xa607a9[_0x371981++];
                    const _0xf5b9fe = _0x802c8b.pop();
                    _0x802c8b[_0x802c8b.length] = _0x2c8011(_0x4597cf, _0xf5b9fe, _0xc77b8c);
                    break;
                }
            case 71: {
                    _0x802c8b.push(_0x562a91[_0xcf4b36()]);
                    break;
                }
            case 121: {
                    const _0xefa235 = _0xcf4b36();
                    const _0xdea806 = new Array(_0xefa235);
                    for (let _0x753349 = _0xefa235 - 1; _0x753349 >= 0; _0x753349--) {
                        _0xdea806[_0x753349] = _0x802c8b.pop();
                    }
                    _0x802c8b.push(_0xdea806);
                    break;
                }
            case 141: {
                    _0x802c8b.push(false);
                    break;
                }
            case 192: {
                    const _0xefa235 = _0xcf4b36();
                    const _0xdea806 = new Array(_0xefa235);
                    for (let _0x753349 = _0xefa235 - 1; _0x753349 >= 0; _0x753349--) {
                        _0xdea806[_0x753349] = _0x802c8b.pop();
                    }
                    const _0xf3e05d = _0x802c8b.pop();
                    const _0x2db309 = _0x802c8b.pop();
                    _0x802c8b.push(_0x2db309[_0xf3e05d].apply(_0x2db309, _0xdea806));
                    break;
                }
            case 58: {
                    const _0xf3e05d = _0x802c8b.pop();
                    const _0x2db309 = _0x802c8b.pop();
                    _0x802c8b[_0x802c8b.length] = _0x2db309[_0xf3e05d];
                    break;
                }
            case 135: {
                    const _0x3dd834 = _0xcf4b36();
                    const _0xaae340 = _0x802c8b.pop();
                    _0x802c8b.push(_0xaae340);
                    _0x562a91[_0x3dd834] = _0xaae340;
                    break;
                }
            case 27: {
                    const _0x3dd834 = _0xcf4b36();
                    const _0x32b316 = _0xcf4b36();
                    if ((7 * (_0x8b4f89 * _0x8b4f89) - 1) % 7 !== 0 && !_0x562a91[_0x3dd834]) {
                        _0x371981 = _0x32b316;
                    }
                    break;
                }
            case 173: {
                    _0x802c8b.push(true);
                    break;
                }
            case 240: {
                    _0x802c8b.push(_0x739b39[_0xcf4b36()]);
                    break;
                }
            case 99: {
                    const _0x32b316 = _0xcf4b36();
                    const _0xaae340 = _0x802c8b.pop();
                    _0x371981 = _0xaae340 ? _0x371981 : _0x32b316;
                    break;
                }
            case 234: {
                    const _0x32b316 = _0xcf4b36();
                    if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && !_0x802c8b.pop()) {
                        _0x371981 = _0x32b316;
                    }
                    break;
                }
            case 113: {
                    const _0x3dd834 = _0xcf4b36();
                    _0x802c8b[_0x802c8b.length] = _0x562a91[_0x3dd834];
                    break;
                }
            default:
                throw new Error(String.fromCharCode(~(~~(~118 & ~51) | ~~(((169 | 0) + Math.imul(169 | 0, 169 | 0) | 0) - ((118 | 51) + (Math.imul(67 | 0, 67 | 0) + Math.imul(4, Math.imul(118, 51)) | 0) | 0) | 0)), ~(~~(~108 & ~51) | ~~(((159 | 0) + Math.imul(159 | 0, 159 | 0) | 0) - ((108 | 51) + (Math.imul(57 | 0, 57 | 0) + Math.imul(4, Math.imul(108, 51)) | 0) | 0) | 0)), ((124 | 51) + Math.imul(51 & 2, 51 & 2) | 0) + (~((124 & 51) + Math.imul(2, 51 & 2) | 0) + 1 | 0) | 0, ((99 | 51) + ~(99 & 51) | 0) - (99 | 51 | ~(99 & 51)) | 0));
            }
        } catch (_0x4292ea) {
            if ((_0x8b4f89 * (_0x8b4f89 + 1) & 1) === 0 && _0x12eed0.length > 0) {
                const _0x7d8ed8 = _0x12eed0.pop();
                _0x802c8b.length = _0x7d8ed8[1];
                _0x802c8b.push(_0x4292ea);
                _0x371981 = _0x7d8ed8[0];
            } else {
                throw _0x4292ea;
            }
        }
    }
    return void 0;
}
function _0x634452(_0x7e8a38, _0x4bbc86, _0x5abcc9) {
    return _0xfc82ea(62744, [], [
        _0x7e8a38,
        _0x4bbc86,
        _0x5abcc9
    ]);
}
function _0xd6307a(_0x11c702, _0x306ba9, _0xecf547) {
    return _0xe999cf().bn(_0x11c702, _0x306ba9, _0xecf547);
}
function _0x2c9e79(_0xe8e3e7, _0xe934cc) {
    return _0xfc82ea(27995, [], [
        _0xe8e3e7,
        _0xe934cc
    ]);
}
const _0xf599f = function (_0x776354) {
    return (_0x776354 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(891);
const _0x7f4c4f = function (_0xeac1a3, _0x9a0f41) {
    const _0x43e5ea = [];
    for (let _0xd6d3bc = 0; _0xd6d3bc < _0xeac1a3.length; _0xd6d3bc++) {
        _0x43e5ea.push((_0xeac1a3[_0xd6d3bc] ^ _0x9a0f41) >>> 0);
    }
    return _0x43e5ea;
}([
    2029318267,
    2029320528,
    2029291739,
    687574638,
    172484621
], 2029302117);
const _0xf28fc = [
    1736423930,
    404655028,
    2484221763,
    4072532356
];
const _0xfdb4cf = new Float64Array(2);
const _0x19cbde = new Uint8Array(2);
const _0xbf73f = new DataView(new ArrayBuffer(8));
function _0x98a389(_0xf8f56a) {
    const _0x2d6790 = _0xf8f56a - 801;
    if (_0x19cbde[_0x2d6790]) {
        return _0xfdb4cf[_0x2d6790];
    }
    const _0x9c4aa6 = (18 + _0x2d6790 * 5) % 29 + 1;
    const _0x6381 = Math.imul(_0x2d6790 + 1, 1360099607) >>> 0;
    const _0xecb795 = (_0xf28fc[_0x2d6790 * 2] ^ _0x7f4c4f[3] ^ _0x6381) >>> 0;
    const _0xc867cb = (_0xf28fc[_0x2d6790 * 2 + 1] ^ _0x7f4c4f[4] ^ Math.imul(_0x6381, 3) >>> 0) >>> 0;
    const _0x1a208e = (_0xecb795 >>> _0x9c4aa6 | _0xecb795 << 32 - _0x9c4aa6) >>> 0;
    const _0xcc1501 = (_0xc867cb << _0x9c4aa6 | _0xc867cb >>> 32 - _0x9c4aa6) >>> 0;
    _0xbf73f.setUint32(0, _0x1a208e, false);
    _0xbf73f.setUint32(4, _0xcc1501, false);
    const _0x941af2 = _0xbf73f.getFloat64(0, false);
    _0xfdb4cf[_0x2d6790] = _0x941af2;
    _0x19cbde[_0x2d6790] = 1;
    return _0x941af2;
}
function _0x3358a8(_0x4b3972, _0x33e2b3 = ~(~~(~_0x7f4c4f[2] & -10451) | ~~(((_0x7f4c4f[2] + 10450 | 0) + Math.imul(_0x7f4c4f[2] + 10450 | 0, _0x7f4c4f[2] + 10450 | 0) | 0) - ((_0x7f4c4f[2] | 10450) + (Math.imul(_0x7f4c4f[2] - 10450 | 0, _0x7f4c4f[2] - 10450 | 0) + Math.imul(4, Math.imul(_0x7f4c4f[2], 10450)) | 0) | 0) | 0)) - 4396 | 0) {
    let _0x3a9fe8;
    let _0x9edd69;
    let _$st265420 = 29041;
    while (_$st265420 !== 14534) {
        switch (_$st265420) {
        case 9893:
            _0x9edd69 = ((((_0x7f4c4f[4] | 1642382007) ^ (((_0x7f4c4f[4] + 1642382007 | 0) + Math.imul(_0x7f4c4f[4] & 1, _0x7f4c4f[4] & 1) | 0) - ((_0x7f4c4f[4] | 1642382007) + (_0x7f4c4f[4] & 1) | 0) | 0)) + Math.imul(~(~_0x7f4c4f[4] & -1642382008) & 1, (_0x7f4c4f[4] | 1642382007) & 1) | 0) - (Math.imul(2, ~(_0x7f4c4f[4] | 1642382007) & (_0x7f4c4f[4] & 1642382007)) + ((1642382007 | _0x7f4c4f[4]) & 1) | 0) | 0) >>> 0;
            _$st265420 ^= 2896;
            break;
        case 19556:
            return {
                _0x384880: _0x4b3972,
                _0x7cf453: 0,
                _0x1c0fb3: 0,
                _0x35d4e5: ((_0x7f4c4f[2] ^ 9771 ^ Math.imul(2, 9771 & ~_0x7f4c4f[2])) - Math.imul(2, ~(_0x7f4c4f[2] ^ 9771) & Math.imul(2, 9771 & ~_0x7f4c4f[2])) | 0) - 4911 | 0,
                _0x6444c6: (Math.imul(2, _0x7f4c4f[2] ^ 10660 | Math.imul(2, _0x7f4c4f[2] & 10660)) - (_0x7f4c4f[2] ^ 10660 ^ Math.imul(2, _0x7f4c4f[2] & 10660)) | 0) - 25402 | 0,
                score: 0,
                _0x8cf146: 1,
                _0x4ead73: 0,
                _0xcfe11: 0,
                _0x2401d3: _0x3a9fe8,
                _0xdb8fa4: _0x2c9e79(_0x4b3972, 1),
                _0x793c03: _0x634452(0, 0, 0)
            };
        case 29041:
            _0x3a9fe8 = [];
            _$st265420 ^= 22484;
            break;
        case 11765:
            for (let _0x2c11c2 = 0; _0x2c11c2 < _0x33e2b3; _0x2c11c2++) {
                _0x9edd69 = Math.imul(_0x9edd69, ~(~~(~_0x7f4c4f[3] & -1343641863) | ~~(((_0x7f4c4f[3] + 1343641862 | 0) + Math.imul(_0x7f4c4f[3] + 1343641862 | 0, _0x7f4c4f[3] + 1343641862 | 0) | 0) - ((_0x7f4c4f[3] | 1343641862) + (Math.imul(_0x7f4c4f[3] - 1343641862 | 0, _0x7f4c4f[3] - 1343641862 | 0) + Math.imul(4, Math.imul(_0x7f4c4f[3], 1343641862)) | 0) | 0) | 0)) >>> 0) + (~(~~(~_0x7f4c4f[3] & -1818348629) | ~~(((_0x7f4c4f[3] + 1818348628 | 0) + Math.imul(_0x7f4c4f[3] + 1818348628 | 0, _0x7f4c4f[3] + 1818348628 | 0) | 0) - ((_0x7f4c4f[3] | 1818348628) + (Math.imul(_0x7f4c4f[3] - 1818348628 | 0, _0x7f4c4f[3] - 1818348628 | 0) + Math.imul(4, Math.imul(_0x7f4c4f[3], 1818348628)) | 0) | 0) | 0)) >>> 0) >>> 0;
                const _0x3501e2 = (_0x9edd69 % (((_0x7f4c4f[1] ^ 8200 ^ Math.imul(2, 8200 & ~_0x7f4c4f[1])) - Math.imul(2, ~(_0x7f4c4f[1] ^ 8200) & Math.imul(2, 8200 & ~_0x7f4c4f[1])) | 0) - 8285 | 0) / (((_0x7f4c4f[1] ^ (-7581 | 0)) + Math.imul(2, _0x7f4c4f[1] & (Math.imul(2, -7582 | 1) - (-7582 ^ 1) | 0)) | 0) - 9904 | 0) - 1) * ((Math.imul(2, _0x7f4c4f[2] ^ 10385 | Math.imul(2, _0x7f4c4f[2] & 10385)) - (_0x7f4c4f[2] ^ 10385 ^ Math.imul(2, _0x7f4c4f[2] & 10385)) | 0) - 25153 | 0);
                _0x9edd69 = Math.imul(_0x9edd69, ~(~~(~_0x7f4c4f[3] & -1343641863) | ~~(((_0x7f4c4f[3] + 1343641862 | 0) + Math.imul(_0x7f4c4f[3] + 1343641862 | 0, _0x7f4c4f[3] + 1343641862 | 0) | 0) - ((_0x7f4c4f[3] | 1343641862) + (Math.imul(_0x7f4c4f[3] - 1343641862 | 0, _0x7f4c4f[3] - 1343641862 | 0) + Math.imul(4, Math.imul(_0x7f4c4f[3], 1343641862)) | 0) | 0) | 0)) >>> 0) + (~(~(1323149879 | _0x7f4c4f[4]) | ~(-1 - (((_0x7f4c4f[4] + 1323149879 | 0) + Math.imul(_0x7f4c4f[4] & 1, _0x7f4c4f[4] & 1) | 0) - ((_0x7f4c4f[4] | 1323149879) + (_0x7f4c4f[4] & 1) | 0) | 0) | 0)) >>> 0) >>> 0;
                const _0x34f840 = (_0x9edd69 % ((Math.imul(2, _0x7f4c4f[0] ^ 2028 | Math.imul(2, _0x7f4c4f[0] & 2028)) - (_0x7f4c4f[0] ^ 2028 ^ Math.imul(2, _0x7f4c4f[0] & 2028)) | 0) - 16698 | 0) / ((((_0x7f4c4f[0] ^ 2900) + Math.imul(2900 & 1, 2900 & 1) | 0) + (Math.imul(2, _0x7f4c4f[0] & 2900) - (2900 & 1) | 0) | 0) - 18570 | 0) - 1) * (((Math.imul(2 & (2409 | _0x7f4c4f[1]), 2 | (2409 | _0x7f4c4f[1])) + Math.imul(2 & ~(_0x7f4c4f[1] | 2409), -3 & ((_0x7f4c4f[1] ^ 2409) + (_0x7f4c4f[1] & 2409) | 0)) | 0) - ((2409 | _0x7f4c4f[1]) & ~~(~_0x7f4c4f[1] | -2410)) | 0) - 20886 | 0);
                const _0x929a31 = -((((_0x7f4c4f[1] ^ 3883) + Math.imul(3883 & 1, 3883 & 1) | 0) + (Math.imul(2, _0x7f4c4f[1] & 3883) - (3883 & 1) | 0) | 0) - 22358 | 0) - _0x2c11c2 % (((_0x7f4c4f[0] | ((-12105 ^ 1) + Math.imul(2, -12105 & 1) | 0)) + (_0x7f4c4f[0] & (((-12105 | 1) + Math.imul(-12105, 1) | 0) + ((-12105 & 1) - (Math.imul(-12105 & 1, -12105 | 1) + Math.imul(-12105 & -2, 12104 & 1) | 0) | 0) | 0)) | 0) - 4526 | 0) * _0x98a389(801);
                const _0xdb5fbe = ((((_0x7f4c4f[2] ^ 15540) + Math.imul(15540 & 1, 15540 & 1) | 0) + (Math.imul(2, _0x7f4c4f[2] & 15540) - (15540 & 1) | 0) | 0) - 30315 | 0) + _0x2c11c2 % ((Math.imul(2, _0x7f4c4f[2] ^ 3495 | Math.imul(2, _0x7f4c4f[2] & 3495)) - (_0x7f4c4f[2] ^ 3495 ^ Math.imul(2, _0x7f4c4f[2] & 3495)) | 0) - 18268 | 0);
                _0x3a9fe8.push({
                    x: _0x3501e2,
                    y: _0x34f840,
                    z: _0x929a31,
                    _0x9a0c76: _0xdb5fbe
                });
            }
            _$st265420 ^= 24977;
            break;
        case 50269:
            _$st265420 ^= 46380;
            break;
        }
    }
}
function _0xb1828f(_0x5c99a1, _0xae8fb9, _0x9443af, _0xfa2980) {
    let _0x742481;
    let _$st1f736a = 41128;
    while (_$st1f736a !== 57465) {
        switch (_$st1f736a) {
        case 49173:
            _$st1f736a ^= 5358;
            break;
        case 2016:
            _0x742481 = 1 + Math.floor(_0x5c99a1.score / ((((_0x7f4c4f[0] | 16244) + ~(_0x7f4c4f[0] & 16244) | 0) - (_0x7f4c4f[0] | 16244 | ~(_0x7f4c4f[0] & 16244)) | 0) - 31862 | 0));
            _$st1f736a ^= 31606;
            break;
        case 41128:
            _0x5c99a1._0x4ead73 += 1;
            _$st1f736a ^= 47513;
            break;
        case 11096:
            for (let _0xbac7c8 = 0; _0xbac7c8 < _0x5c99a1._0x2401d3.length; _0xbac7c8++) {
                const _0xecb8e9 = _0x5c99a1._0x2401d3[_0xbac7c8];
                _0xecb8e9.z += _0xecb8e9._0x9a0c76 * _0xae8fb9;
                if (((_0xf599f | 1) & 1) === 1 && _0xecb8e9.z > ((Math.imul(2, ((_0x7f4c4f[1] ^ 14604) + Math.imul(14604 & 1, 14604 & 1) | 0) + ((_0x7f4c4f[1] & 14604) - (14604 & 1) | 0) | 0 | 14604 & _0x7f4c4f[1]) - ((_0x7f4c4f[1] | 14604) ^ 14604 & _0x7f4c4f[1]) | 0) - 33085 | 0)) {
                    _0xecb8e9.z = -(~(~(14861 | _0x7f4c4f[0]) | ~(-1 - (((_0x7f4c4f[0] + 14861 | 0) + Math.imul(_0x7f4c4f[0] & 1, _0x7f4c4f[0] & 1) | 0) - ((_0x7f4c4f[0] | 14861) + (_0x7f4c4f[0] & 1) | 0) | 0) | 0)) - 31435 | 0);
                    _0x5c99a1.score += ((_0x7f4c4f[2] ^ (-11557 | 0)) + Math.imul(2, _0x7f4c4f[2] & (Math.imul(2, -11558 | 1) - (-11558 ^ 1) | 0)) | 0) - 3215 | 0;
                }
                const _0x4e1c20 = _0xecb8e9.x - _0x5c99a1._0x7cf453;
                const _0xdf8feb = _0xecb8e9.y - _0x5c99a1._0x1c0fb3;
                const _0x2273bc = _0xecb8e9.z;
                const _0xb67e82 = Math.sqrt(_0x4e1c20 * _0x4e1c20 + _0xdf8feb * _0xdf8feb + _0x2273bc * _0x2273bc);
                if ((7 * (_0xf599f * _0xf599f) - 1) % 7 !== 0 && _0xb67e82 < _0x98a389(802)) {
                    const _0x9546f7 = _0xd6307a(_0xb67e82, _0xecb8e9._0x9a0c76, _0x5c99a1._0x6444c6);
                    if (((_0xf599f | 1) & 1) === 1 && _0x9546f7 > 0) {
                        _0x5c99a1._0x35d4e5 = Math.max(0, _0x5c99a1._0x35d4e5 - _0x9546f7);
                        _0x5c99a1._0x6444c6 = Math.max(0, _0x5c99a1._0x6444c6 - (((_0x7f4c4f[1] ^ (-5015 | 0)) + Math.imul(2, _0x7f4c4f[1] & (Math.imul(2, -5016 | 1) - (-5016 ^ 1) | 0)) | 0) - 13466 | 0));
                        _0x5c99a1._0xcfe11 += 1;
                        _0xecb8e9.z = -((((_0x7f4c4f[2] | 4212) + Math.imul(_0x7f4c4f[2] & 2, _0x7f4c4f[2] & 2) | 0) + ((_0x7f4c4f[2] & 4212) - Math.imul(2, _0x7f4c4f[2] & 2) | 0) | 0) - 18922 | 0);
                    }
                }
            }
            _$st1f736a ^= 11448;
            break;
        case 54523:
            _0x5c99a1._0x793c03 = _0x634452(_0x5c99a1.score, _0x5c99a1._0x4ead73, _0x5c99a1._0xcfe11);
            _$st1f736a ^= 13442;
            break;
        case 31894:
            if (_0xf599f * (_0xf599f + 1) * (_0xf599f + 2) % 6 === 0 && _0x742481 !== _0x5c99a1._0x8cf146) {
                _0x5c99a1._0x8cf146 = _0x742481;
                _0x5c99a1._0xdb8fa4 = _0x2c9e79(_0x5c99a1._0x384880, _0x5c99a1._0x8cf146);
            }
            _$st1f736a ^= 43117;
            break;
        case 18608:
            _0x5c99a1._0x1c0fb3 = Math.max(-((Math.imul(2, ((_0x7f4c4f[1] ^ 7959) + Math.imul(7959 & 1, 7959 & 1) | 0) + ((_0x7f4c4f[1] & 7959) - (7959 & 1) | 0) | 0 | 7959 & _0x7f4c4f[1]) - ((_0x7f4c4f[1] | 7959) ^ 7959 & _0x7f4c4f[1]) | 0) - 26438 | 0), Math.min((((_0x7f4c4f[2] | 6918) + ~(_0x7f4c4f[2] & 6918) | 0) - (_0x7f4c4f[2] | 6918 | ~(_0x7f4c4f[2] & 6918)) | 0) - 8882 | 0, _0x5c99a1._0x1c0fb3 + _0xfa2980 * (~(~~(~_0x7f4c4f[0] & -13123) | ~~(((_0x7f4c4f[0] + 13122 | 0) + Math.imul(_0x7f4c4f[0] + 13122 | 0, _0x7f4c4f[0] + 13122 | 0) | 0) - ((_0x7f4c4f[0] | 13122) + (Math.imul(_0x7f4c4f[0] - 13122 | 0, _0x7f4c4f[0] - 13122 | 0) + Math.imul(4, Math.imul(_0x7f4c4f[0], 13122)) | 0) | 0) | 0)) - 29267 | 0) * _0xae8fb9));
            _$st1f736a ^= 25576;
            break;
        case 6449:
            _0x5c99a1._0x7cf453 = Math.max(-((Math.imul(2, _0x7f4c4f[1] ^ 14763 | Math.imul(2, _0x7f4c4f[1] & 14763)) - (_0x7f4c4f[1] ^ 14763 ^ Math.imul(2, _0x7f4c4f[1] & 14763)) | 0) - 33238 | 0), Math.min(((_0x7f4c4f[0] ^ (-9301 | 0)) + Math.imul(2, _0x7f4c4f[0] & (Math.imul(2, -9302 | 1) - (-9302 ^ 1) | 0)) | 0) - 7359 | 0, _0x5c99a1._0x7cf453 + _0x9443af * (((3126 | _0x7f4c4f[2]) + (~(_0x7f4c4f[2] & 3126) + 1 | 0) | 0) - 13695 | 0) * _0xae8fb9));
            _$st1f736a ^= 20865;
            break;
        }
    }
}
function _0xe4d874(_0xd61c50) {
    const _0xc45dfd = new IcosahedronGeometry(0.55, 0);
    const _0x25ade5 = new MeshStandardMaterial({
        color: 6583435,
        roughness: 0.65,
        metalness: 0.25
    });
    const _0x79c779 = new InstancedMesh(_0xc45dfd, _0x25ade5, _0xd61c50);
    const _0xc8ddce = new Object3D();
    function _0x896dea(_0x957220, _0x20ba2a) {
        for (let _0x881bb = 0; _0x881bb < _0x957220.length; _0x881bb++) {
            const _0x368bee = _0x957220[_0x881bb];
            _0xc8ddce.position.set(_0x368bee.x, _0x368bee.y, _0x368bee.z);
            _0xc8ddce.rotation.set(_0x20ba2a * 0.7 + _0x881bb * 0.1, _0x20ba2a * 0.5 + _0x881bb * 0.2, 0);
            _0xc8ddce.updateMatrix();
            _0x79c779.setMatrixAt(_0x881bb, _0xc8ddce.matrix);
        }
        _0x79c779.instanceMatrix.needsUpdate = true;
    }
    return {
        mesh: _0x79c779,
        _0xe96333: _0x896dea
    };
}
const _0x8ed3d = function (_0xa0de4a) {
    return (_0xa0de4a | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(677);
const _0x93683e = function (_0xf8240e, _0x3628e) {
    const _0xbf757f = [];
    for (let _0xca5ac6 = 0; _0xca5ac6 < _0xf8240e.length; _0xca5ac6++) {
        _0xbf757f.push((_0xf8240e[_0xca5ac6] ^ _0x3628e) >>> 0);
    }
    return _0xbf757f;
}([
    1396959285,
    1396961505,
    1396964667,
    86799316,
    1295889297
], 1396949287);
var _0x247bba;
function _0xb27f33() {
    if (_0x8ed3d * (_0x8ed3d + 1) * (_0x8ed3d + 2) % 6 === 0 && _0x247bba) {
        return _0x247bba;
    }
    ;
    let _0x116c83;
    if (((_0x8ed3d | 1) & 1) === 1 && typeof Buffer !== 'undefined') {
        _0x116c83 = Buffer.from('6pf6jA5OPwCTs9DxFztWFZvE2YZ+PSMCo7zjAiRHZYCpyugIKERu8rOS8BpIVjaVsdzoGjw1DJ/C4XJCRmeGyqzrCSOPbY4i0PIVTnV3kPWb+hcyfn+8vaMCSi0nhtXBqkooRmXOrODyE3H1d+SU1Ylax1gPvr6cAw5AYcdjxZYqKwlo+O4z7GNAEY6XxvX2Wzt5eJz/370CQiFgoYjpBApKSIjvzYYgMlNQk8X18C86W1ibntuPPUEPoKCH+HVPC2ri6DHufQxQU5Hw1501NFZ7k7Kf/zE9YsK4tacGCUVqyri9nE4uYHKT8dmCZXVWV5u4q98afYoIfXbnJyMFYauqyqkNb2xs01LXvhs2dHG6uvX5HkwdqDU7RX9KZmClq4rpYw9OYI252NAVFlIzkfqa+BY1f3wwgGik2923CXQP43Zr0JJaUmxj/ZK4dxGR27oZHV4+nbbMAwNBI4PkxeErKWlvzq2nnlIxIHLX9dX1EBhZPwi9/QNiZw3s5jvke1gJlo/ex+b4NFFx17ffFh3FzmcLJ/bfqzdnDCqp0LSYDxTNs/apOhhng7A6qYHeERSPmNgqoLaEutA8GBfao7JohDyAVJ2IA2psLlgyysYObC1CGUoHWX+rXmEsZnTa3G7CQqzL0OplNbY1zWY/1sW2oVC/6mhxpBp2S9TTCt4Bz7nv4+95AfnZBXDWAj8Mooh0fJDUTUhtqkRUDBYDWlc+oARFfvrNMjN8Z5vHzTvU/W57H0bN24E84r/wh1zUgX5gjlFU2JAvRw0msWiHOhbsuj8Qk24xsBX/hLua5X8Rme3WnliE6ihnrdsBUi4sC3RMkMZcrf+pvs7H8y7SYMZp0mTvnhMjI6RlVkJBv9acAjkgdLrd2bPu129lKE3xZp25J3XsL/O0L1JgJAdUySVfYQ/8WxP2FCN30mTDk06UlhoutnLT/syJFTAqTISKdcn2+XjHaM3YJKXS/WM9goVgWFtmT5q4QlyrplVFcRybMjKtQ3s8PcIJM5mSVmehZ3yltjCpacijaaGiMLLdQsTCoYchvMDUHNP+eCgutzDa44ot59dPczWpsZ/nzxfoq9StEP1Wv5PIJ5Z+BP6PHXr0wfE+YxjR7h20Ve/BZso91xUQWH7kOGDA0tK0QXUlJk1JfymxbPxx1vOuGaZlOCMCpIEYavrL0PsuPTwapPLCu5aRjtSWSGb3ltgAq40Xjy2TPrkqt2HVfzsuzECVHgRFIYfZW4bEOPECduw/ysJBCnJuyGDGKc9xvKlHHe8xp+5bMMOEe+xJDY/8cM40ZxH0DturetAljzUJJ6mJ3FQTq+cOGDpMCgBs3ZAyx+q16eXhSBrDXy48qltTM6iJRdSDvCQgNuHpH1F/xCMeBBwR5wOoNC4o8euCFBJs43N0dHrvtRDpf5UM0IAdqpdIYIQgV2g1/qpGpA3Uhhu+kiV+uQGy7FmrZtgHE07jyp9jL8D9RVgrwAoUJL6jlKei0lD/cLCEmk1lE7UrZF7hCKvqMBq8Ecz/UoyTNKkGQIQBhh04Z/KMEk8pdCLPifCFxOr8lRWRx1urA0jZJdBkrA6GuVCRAaV+05VLwNX8Pa2I3nntmJxi1hTS5VdvoFvR3oPggXZw6akI1uSwullp7YLYkdIfpNQi3rnE6cTv3ncVkv13Mi48l9VKw8MjkcnFz4MCQ9iscmmRG2tL7ivTiD0ftjJ3xZ0FEtkUrdpcrANTdWFIFZvY9AGcbj6K4YgMP3GFnbYStxex/SDQQxnB6CWVJQGHYKPLm7U9luiyS4D9X+OvVqGAXC0Qj1omaYN3jp5j+cO29wqUa+lG2xTxaYLm+SevTSypvm5WaUPknueQzFbhyQ==', String.fromCharCode((((120 | 26) ^ (((146 | 0) + Math.imul(120 & 1, 120 & 1) | 0) - ((120 | 26) + (120 & 1) | 0) | 0)) + Math.imul(122 & 1, (120 | 26) & 1) | 0) - (Math.imul(2, -123 & (120 & 26)) + ((26 | 120) & 1) | 0) | 0, ((123 | 26) + Math.imul(26 & 2, 26 & 2) | 0) + (~((123 & 26) + Math.imul(2, 26 & 2) | 0) + 1 | 0) | 0, ((105 | 26) + -9 | 0) - (105 | 26 | -9) | 0, ~(-128 | ~(-1 - (((153 | 0) + Math.imul(127 & 1, 127 & 1) | 0) - ((127 | 26) + (127 & 1) | 0) | 0) | 0)), ~(-63 | ~~(((70 | 0) + Math.imul(70 | 0, 70 | 0) | 0) - ((44 | 26) + (Math.imul(18 | 0, 18 | 0) + Math.imul(4, Math.imul(44, 26)) | 0) | 0) | 0)), (((46 | 26) ^ (((72 | 0) + Math.imul(46 & 1, 46 & 1) | 0) - ((46 | 26) + (46 & 1) | 0) | 0)) + Math.imul(62 & 1, (46 | 26) & 1) | 0) - (Math.imul(2, -63 & (46 & 26)) + ((26 | 46) & 1) | 0) | 0));
    } else {
        const _0x27777b = atob('6pf6jA5OPwCTs9DxFztWFZvE2YZ+PSMCo7zjAiRHZYCpyugIKERu8rOS8BpIVjaVsdzoGjw1DJ/C4XJCRmeGyqzrCSOPbY4i0PIVTnV3kPWb+hcyfn+8vaMCSi0nhtXBqkooRmXOrODyE3H1d+SU1Ylax1gPvr6cAw5AYcdjxZYqKwlo+O4z7GNAEY6XxvX2Wzt5eJz/370CQiFgoYjpBApKSIjvzYYgMlNQk8X18C86W1ibntuPPUEPoKCH+HVPC2ri6DHufQxQU5Hw1501NFZ7k7Kf/zE9YsK4tacGCUVqyri9nE4uYHKT8dmCZXVWV5u4q98afYoIfXbnJyMFYauqyqkNb2xs01LXvhs2dHG6uvX5HkwdqDU7RX9KZmClq4rpYw9OYI252NAVFlIzkfqa+BY1f3wwgGik2923CXQP43Zr0JJaUmxj/ZK4dxGR27oZHV4+nbbMAwNBI4PkxeErKWlvzq2nnlIxIHLX9dX1EBhZPwi9/QNiZw3s5jvke1gJlo/ex+b4NFFx17ffFh3FzmcLJ/bfqzdnDCqp0LSYDxTNs/apOhhng7A6qYHeERSPmNgqoLaEutA8GBfao7JohDyAVJ2IA2psLlgyysYObC1CGUoHWX+rXmEsZnTa3G7CQqzL0OplNbY1zWY/1sW2oVC/6mhxpBp2S9TTCt4Bz7nv4+95AfnZBXDWAj8Mooh0fJDUTUhtqkRUDBYDWlc+oARFfvrNMjN8Z5vHzTvU/W57H0bN24E84r/wh1zUgX5gjlFU2JAvRw0msWiHOhbsuj8Qk24xsBX/hLua5X8Rme3WnliE6ihnrdsBUi4sC3RMkMZcrf+pvs7H8y7SYMZp0mTvnhMjI6RlVkJBv9acAjkgdLrd2bPu129lKE3xZp25J3XsL/O0L1JgJAdUySVfYQ/8WxP2FCN30mTDk06UlhoutnLT/syJFTAqTISKdcn2+XjHaM3YJKXS/WM9goVgWFtmT5q4QlyrplVFcRybMjKtQ3s8PcIJM5mSVmehZ3yltjCpacijaaGiMLLdQsTCoYchvMDUHNP+eCgutzDa44ot59dPczWpsZ/nzxfoq9StEP1Wv5PIJ5Z+BP6PHXr0wfE+YxjR7h20Ve/BZso91xUQWH7kOGDA0tK0QXUlJk1JfymxbPxx1vOuGaZlOCMCpIEYavrL0PsuPTwapPLCu5aRjtSWSGb3ltgAq40Xjy2TPrkqt2HVfzsuzECVHgRFIYfZW4bEOPECduw/ysJBCnJuyGDGKc9xvKlHHe8xp+5bMMOEe+xJDY/8cM40ZxH0DturetAljzUJJ6mJ3FQTq+cOGDpMCgBs3ZAyx+q16eXhSBrDXy48qltTM6iJRdSDvCQgNuHpH1F/xCMeBBwR5wOoNC4o8euCFBJs43N0dHrvtRDpf5UM0IAdqpdIYIQgV2g1/qpGpA3Uhhu+kiV+uQGy7FmrZtgHE07jyp9jL8D9RVgrwAoUJL6jlKei0lD/cLCEmk1lE7UrZF7hCKvqMBq8Ecz/UoyTNKkGQIQBhh04Z/KMEk8pdCLPifCFxOr8lRWRx1urA0jZJdBkrA6GuVCRAaV+05VLwNX8Pa2I3nntmJxi1hTS5VdvoFvR3oPggXZw6akI1uSwullp7YLYkdIfpNQi3rnE6cTv3ncVkv13Mi48l9VKw8MjkcnFz4MCQ9iscmmRG2tL7ivTiD0ftjJ3xZ0FEtkUrdpcrANTdWFIFZvY9AGcbj6K4YgMP3GFnbYStxex/SDQQxnB6CWVJQGHYKPLm7U9luiyS4D9X+OvVqGAXC0Qj1omaYN3jp5j+cO29wqUa+lG2xTxaYLm+SevTSypvm5WaUPknueQzFbhyQ==');
        _0x116c83 = new Uint8Array(_0x27777b.length);
        for (let _0xed4617 = 0; _0xed4617 < _0x27777b.length; _0xed4617++) {
            _0x116c83[_0xed4617] = _0x27777b.charCodeAt(_0xed4617);
        }
    }
    const _0x4e2401 = ((typeof Object.freeze === 'function' ? (((_0x93683e[2] | 12263) + ~(_0x93683e[2] & 12263) | 0) - (_0x93683e[2] | 12263 | ~(_0x93683e[2] & 12263)) | 0) - 5015 | 0 : 0) ^ Math.imul(~(~(2749 | _0x93683e[1]) | ~(-1 - (((_0x93683e[1] + 2749 | 0) + Math.imul(_0x93683e[1] & 1, _0x93683e[1] & 1) | 0) - ((_0x93683e[1] | 2749) + (_0x93683e[1] & 1) | 0) | 0) | 0)) - 15218 | 0, (Math.imul(2, _0x93683e[2] ^ 13104 | Math.imul(2, _0x93683e[2] & 13104)) - (_0x93683e[2] ^ 13104 ^ Math.imul(2, _0x93683e[2] & 13104)) | 0) - 28474 | 0) & ((((_0x93683e[2] ^ 9000) + Math.imul(9000 & 1, 9000 & 1) | 0) + (Math.imul(2, _0x93683e[2] & 9000) - (9000 & 1) | 0) | 0) - 24133 | 0) ^ Array.prototype.push.length << (~(~(14044 | _0x93683e[1]) | ~(-1 - (((_0x93683e[1] + 14044 | 0) + Math.imul(_0x93683e[1] & 1, _0x93683e[1] & 1) | 0) - ((_0x93683e[1] | 14044) + (_0x93683e[1] & 1) | 0) | 0) | 0)) - 1814 | 0) ^ (typeof Uint8Array === 'function' ? ((_0x93683e[1] | ((-8866 ^ 1) + Math.imul(2, -8866 & 1) | 0)) + (_0x93683e[1] & (((-8866 | 1) + Math.imul(-8866, 1) | 0) + ((-8866 & 1) - (Math.imul(-8866 & 1, -8866 | 1) + Math.imul(-8866 & -2, 8865 & 1) | 0) | 0) | 0)) | 0) - 3793 | 0 : 0)) & (((_0x93683e[1] ^ (-14083 | 0)) + Math.imul(2, _0x93683e[1] & (Math.imul(2, -14084 | 1) - (-14084 ^ 1) | 0)) | 0) + 1596 | 0);
    const _0xef4199 = (_0x116c83[0] << (((((_0x93683e[2] | 4285) ^ (((_0x93683e[2] + 4285 | 0) + Math.imul(_0x93683e[2] & 1, _0x93683e[2] & 1) | 0) - ((_0x93683e[2] | 4285) + (_0x93683e[2] & 1) | 0) | 0)) + Math.imul(~(~_0x93683e[2] & -4286) & 1, (_0x93683e[2] | 4285) & 1) | 0) - (Math.imul(2, ~(_0x93683e[2] | 4285) & (_0x93683e[2] & 4285)) + ((4285 | _0x93683e[2]) & 1) | 0) | 0) - 11401 | 0) | _0x116c83[1] << (~(~(879 | _0x93683e[2]) | ~(-1 - (((_0x93683e[2] + 879 | 0) + Math.imul(_0x93683e[2] & 1, _0x93683e[2] & 1) | 0) - ((_0x93683e[2] | 879) + (_0x93683e[2] & 1) | 0) | 0) | 0)) - 16227 | 0) | _0x116c83[(Math.imul(2, _0x93683e[2] ^ 12728 | Math.imul(2, _0x93683e[2] & 12728)) - (_0x93683e[2] ^ 12728 ^ Math.imul(2, _0x93683e[2] & 12728)) | 0) - 28114 | 0] << (((8597 | _0x93683e[2]) + (~(_0x93683e[2] & 8597) + 1 | 0) | 0) - 7553 | 0) | _0x116c83[((((_0x93683e[1] | 10980) ^ (((_0x93683e[1] + 10980 | 0) + Math.imul(_0x93683e[1] & 1, _0x93683e[1] & 1) | 0) - ((_0x93683e[1] | 10980) + (_0x93683e[1] & 1) | 0) | 0)) + Math.imul(~(~_0x93683e[1] & -10981) & 1, (_0x93683e[1] | 10980) & 1) | 0) - (Math.imul(2, ~(_0x93683e[1] | 10980) & (_0x93683e[1] & 10980)) + ((10980 | _0x93683e[1]) & 1) | 0) | 0) - 6943 | 0]) >>> 0;
    const _0x22f470 = new Uint8Array(_0x116c83.length - (((8356 | _0x93683e[0]) + (~(_0x93683e[0] & 8356) + 1 | 0) | 0) - 2482 | 0));
    for (let _0xed4617 = 0; _0xed4617 < _0x22f470.length; _0xed4617++) {
        _0x22f470[_0xed4617] = (_0x116c83[_0xed4617 + ((((_0x93683e[1] | 3170) + ~(_0x93683e[1] & 3170) | 0) - (_0x93683e[1] | 3170 | ~(_0x93683e[1] & 3170)) | 0) - 15776 | 0)] ^ ((((1269 | _0x93683e[0]) + (~(_0x93683e[0] & 1269) + 1 | 0) | 0) - 11611 | 0) + Math.imul(_0xed4617, ((3520 | _0x93683e[2]) + (~(_0x93683e[2] & 3520) + 1 | 0) | 0) - 12731 | 0) ^ _0x4e2401)) & (((_0x93683e[2] ^ (-10514 | 0)) + Math.imul(2, _0x93683e[2] & (Math.imul(2, -10515 | 1) - (-10515 ^ 1) | 0)) | 0) - 4619 | 0);
    }
    let _0xa4f0ac = ~(2360928 | ~(-1 - (((4315226669 | 0) + Math.imul(1977202846 & 1, 1977202846 & 1) | 0) - ((1977202846 | 2338023823) + (1977202846 & 1) | 0) | 0) | 0)) >>> 0;
    const _0x558340 = ((2338023823 | 201559858) + (-134416642 | 0) | 0) >>> 0;
    for (let _0xed4617 = 0; _0xed4617 < _0x22f470.length; _0xed4617++) {
        _0xa4f0ac ^= _0x22f470[_0xed4617];
        _0xa4f0ac = Math.imul(_0xa4f0ac, _0x558340);
    }
    if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && _0xa4f0ac >>> 0 !== _0xef4199) {
        throw new Error(String.fromCharCode(((122 | 63) + Math.imul(63 & 2, 63 & 2) | 0) + (~((122 & 63) + Math.imul(2, 63 & 2) | 0) + 1 | 0) | 0, ~(-128 | ~(-1 - (((159 | 0) + Math.imul(96 & 1, 96 & 1) | 0) - ((96 | 63) + (96 & 1) | 0) | 0) | 0)), ~(-128 | ~(-1 - (((187 | 0) + Math.imul(124 & 1, 124 & 1) | 0) - ((124 | 63) + (124 & 1) | 0) | 0) | 0)), ((119 | 63) + Math.imul(63 & 2, 63 & 2) | 0) + (~((119 & 63) + Math.imul(2, 63 & 2) | 0) + 1 | 0) | 0, ((116 | 63) + -53 | 0) - (116 | 63 | -53) | 0));
    }
    const _0xd06e36 = new WebAssembly.Instance(new WebAssembly.Module(_0x22f470)).exports;
    if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && !_0xd06e36.rc(_0x4e2401)) {
        throw new Error(String.fromCharCode(~(-128 | ~(-1 - (((185 | 0) + Math.imul(122 & 1, 122 & 1) | 0) - ((122 | 63) + (122 & 1) | 0) | 0) | 0)), ((96 | 63) + Math.imul(63 & 2, 63 & 2) | 0) + (~((96 & 63) + Math.imul(2, 63 & 2) | 0) + 1 | 0) | 0, ~(-128 | ~~(((187 | 0) + Math.imul(187 | 0, 187 | 0) | 0) - ((124 | 63) + (Math.imul(61 | 0, 61 | 0) + Math.imul(4, Math.imul(124, 63)) | 0) | 0) | 0)), (63 | 119) + (-55 | 0) | 0, ((116 | 63) + Math.imul(63 & 2, 63 & 2) | 0) + (~((116 & 63) + Math.imul(2, 63 & 2) | 0) + 1 | 0) | 0));
    }
    _0x247bba = _0xd06e36;
    return _0xd06e36;
}
var _0x77027f;
function _0x92af64(_0xcdf33, _0xef471e, _0xc697ec) {
    if (((_0x8ed3d | 1) & 1) === 1 && !_0x77027f) {
        const _0xd06e36 = _0xb27f33();
        const _0xb78fe7 = new Uint8Array(_0xd06e36.jp.buffer, 0, (Math.imul(2, _0x93683e[2] ^ 3978 | Math.imul(2, _0x93683e[2] & 3978)) - (_0x93683e[2] ^ 3978 ^ Math.imul(2, _0x93683e[2] & 3978)) | 0) - 18373 | 0);
        let _0x99f82c = (Math.imul(2, _0x93683e[2] ^ 3113 | Math.imul(2, _0x93683e[2] & 3113)) - (_0x93683e[2] ^ 3113 ^ Math.imul(2, _0x93683e[2] & 3113)) | 0) - 18497 | 0;
        const _0x67803d = () => {
            const _0xd096f3 = _0xb78fe7[_0x99f82c] << ((Math.imul(2, _0x93683e[2] ^ 8227 | Math.imul(2, _0x93683e[2] & 8227)) - (_0x93683e[2] ^ 8227 ^ Math.imul(2, _0x93683e[2] & 8227)) | 0) - 23607 | 0) | _0xb78fe7[_0x99f82c + 1];
            _0x99f82c += (Math.imul(2, _0x93683e[2] ^ 10189 | Math.imul(2, _0x93683e[2] & 10189)) - (_0x93683e[2] ^ 10189 ^ Math.imul(2, _0x93683e[2] & 10189)) | 0) - 25575 | 0;
            return _0xd096f3;
        };
        const _0xb45b66 = _0x67803d();
        const _0xd0c292 = Object.create(null);
        for (let _0xed4617 = 0; _0xed4617 < _0xb45b66; _0xed4617++) {
            const _0x280fb3 = _0x67803d();
            const _0x8bad3e = _0x67803d();
            const _0xf4a2c02 = _0x67803d();
            _0xd0c292[_0x280fb3] = [
                _0x8bad3e,
                _0xf4a2c02
            ];
        }
        const _0x9b1d9 = _0x67803d();
        const _0x7fde2d2 = new Array(_0x9b1d9);
        const _0x27cba3 = new DataView(_0xb78fe7.buffer, _0xb78fe7.byteOffset, _0xb78fe7.byteLength);
        const _0x354e47 = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0xed4617 = 0; _0xed4617 < _0x9b1d9; _0xed4617++) {
            const _0x2820f4 = _0xb78fe7[_0x99f82c++];
            if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && _0x2820f4 === 0) {
                _0x7fde2d2[_0xed4617] = void 0;
            } else {
                if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && _0x2820f4 === 1) {
                    _0x7fde2d2[_0xed4617] = null;
                } else {
                    if (((_0x8ed3d | 1) & 1) === 1 && _0x2820f4 === ((Math.imul(2, _0x93683e[2] ^ 7993 | Math.imul(2, _0x93683e[2] & 7993)) - (_0x93683e[2] ^ 7993 ^ Math.imul(2, _0x93683e[2] & 7993)) | 0) - 23379 | 0)) {
                        _0x7fde2d2[_0xed4617] = false;
                    } else {
                        if (_0x8ed3d * (_0x8ed3d + 1) * (_0x8ed3d + 2) % 6 === 0 && _0x2820f4 === (((_0x93683e[0] ^ 12900 ^ Math.imul(2, 12900 & ~_0x93683e[0])) - Math.imul(2, ~(_0x93683e[0] ^ 12900) & Math.imul(2, 12900 & ~_0x93683e[0])) | 0) + 2389 | 0)) {
                            _0x7fde2d2[_0xed4617] = true;
                        } else {
                            if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && _0x2820f4 === (((_0x93683e[1] ^ (-6884 | 0)) + Math.imul(2, _0x93683e[1] & (Math.imul(2, -6885 | 1) - (-6885 ^ 1) | 0)) | 0) - 5854 | 0)) {
                                _0x7fde2d2[_0xed4617] = _0x27cba3.getFloat64(_0x99f82c, false);
                                _0x99f82c += ((_0x93683e[1] | ((-12694 ^ 1) + Math.imul(2, -12694 & 1) | 0)) + (_0x93683e[1] & (((-12694 | 1) + Math.imul(-12694, 1) | 0) + ((-12694 & 1) - (Math.imul(-12694 & 1, -12694 | 1) + Math.imul(-12694 & -2, 12693 & 1) | 0) | 0) | 0)) | 0) - 41 | 0;
                            } else {
                                if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && _0x2820f4 === (((11246 | _0x93683e[1]) + (~(_0x93683e[1] & 11246) + 1 | 0) | 0) - 6691 | 0)) {
                                    const _0xc9a861 = _0x67803d();
                                    const _0x540d41 = _0xb78fe7.subarray(_0x99f82c, _0x99f82c + _0xc9a861);
                                    _0x99f82c += _0xc9a861;
                                    _0x7fde2d2[_0xed4617] = _0x354e47 ? _0x354e47.decode(_0x540d41) : Buffer.from(_0x540d41).toString(String.fromCharCode((((74 | 63) ^ (((137 | 0) + Math.imul(74 & 1, 74 & 1) | 0) - ((74 | 63) + (74 & 1) | 0) | 0)) + Math.imul(127 & 1, (74 | 63) & 1) | 0) - (Math.imul(2, -128 & (74 & 63)) + ((63 | 74) & 1) | 0) | 0, ~(-128 | ~~(((138 | 0) + Math.imul(138 | 0, 138 | 0) | 0) - ((75 | 63) + (Math.imul(12 | 0, 12 | 0) + Math.imul(4, Math.imul(75, 63)) | 0) | 0) | 0)), ~(-128 | ~~(((152 | 0) + Math.imul(152 | 0, 152 | 0) | 0) - ((89 | 63) + (Math.imul(26 | 0, 26 | 0) + Math.imul(4, Math.imul(89, 63)) | 0) | 0) | 0)), ~(-64 | ~(-1 - (((70 | 0) + Math.imul(7 & 1, 7 & 1) | 0) - ((7 | 63) + (7 & 1) | 0) | 0) | 0))));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0xfdf406 = _0x67803d();
        const _0x9691182 = _0xb78fe7.subarray(_0x99f82c, _0x99f82c + _0xfdf406);
        _0x77027f = [
            _0xd0c292,
            _0x7fde2d2,
            _0x9691182,
            _0xd06e36.of
        ];
    }
    const _0xe318ae = _0x77027f[0][_0xcdf33];
    if (_0x8ed3d * (_0x8ed3d + 1) * (_0x8ed3d + 2) % 6 === 0 && !_0xe318ae) {
        throw new Error(String.fromCharCode((((102 | 35) ^ (((137 | 0) + Math.imul(102 & 1, 102 & 1) | 0) - ((102 | 35) + (102 & 1) | 0) | 0)) + Math.imul(103 & 1, (102 | 35) & 1) | 0) - (Math.imul(2, -104 & (102 & 35)) + ((35 | 102) & 1) | 0) | 0, (((124 | 35) ^ (((159 | 0) + Math.imul(124 & 1, 124 & 1) | 0) - ((124 | 35) + (124 & 1) | 0) | 0)) + Math.imul(127 & 1, (124 | 35) & 1) | 0) - (Math.imul(2, -128 & (124 & 35)) + ((35 | 124) & 1) | 0) | 0, ~(-112 | ~(-1 - (((143 | 0) + Math.imul(108 & 1, 108 & 1) | 0) - ((108 | 35) + (108 & 1) | 0) | 0) | 0)), (((115 | 35) ^ (((150 | 0) + Math.imul(115 & 1, 115 & 1) | 0) - ((115 | 35) + (115 & 1) | 0) | 0)) + Math.imul(115 & 1, (115 | 35) & 1) | 0) - (Math.imul(2, -116 & (115 & 35)) + ((35 | 115) & 1) | 0) | 0));
    }
    const _0x7fde2d = _0x77027f[1];
    const _0x969118 = _0x77027f[(Math.imul(2, _0x93683e[2] ^ 4578 | Math.imul(2, _0x93683e[2] & 4578)) - (_0x93683e[2] ^ 4578 ^ Math.imul(2, _0x93683e[2] & 4578)) | 0) - 19964 | 0];
    const _0xc67a9f = _0x77027f[((_0x93683e[1] ^ 10334 ^ Math.imul(2, 10334 & ~_0x93683e[1])) - Math.imul(2, ~(_0x93683e[1] ^ 10334) & Math.imul(2, 10334 & ~_0x93683e[1])) | 0) - 2405 | 0];
    const _0xf4a2c0 = _0xe318ae[1];
    const _0xeced11 = new Array(_0xf4a2c0);
    for (let _0xed4617 = 0; _0xed4617 < _0xc697ec.length && _0xed4617 < _0xf4a2c0; _0xed4617++) {
        _0xeced11[_0xed4617] = _0xc697ec[_0xed4617];
    }
    const _0x56a66c = [];
    const _0xa5d0f4 = [];
    let _0x8b65c0 = _0xe318ae[0];
    const _0xc2ced1 = () => {
        const _0xd096f3 = _0x969118[_0x8b65c0] << ((((_0x93683e[1] | 5935) + ~(_0x93683e[1] & 5935) | 0) - (_0x93683e[1] | 5935 | ~(_0x93683e[1] & 5935)) | 0) - 9953 | 0) | _0x969118[_0x8b65c0 + 1];
        _0x8b65c0 += (Math.imul(2, ((_0x93683e[1] ^ 10944) + Math.imul(10944 & 1, 10944 & 1) | 0) + ((_0x93683e[1] & 10944) - (10944 & 1) | 0) | 0 | 10944 & _0x93683e[1]) - ((_0x93683e[1] | 10944) ^ 10944 & _0x93683e[1]) | 0) - 23684 | 0;
        return _0xd096f3;
    };
    const _0x7630ae = (_0xe42ceb, _0xeea979, _0xbc0e4f) => {
        let _0xc82e27;
        switch (_0xe42ceb) {
        case 19:
            _0xc82e27 = _0xeea979 ** _0xbc0e4f;
            break;
        case 18:
            _0xc82e27 = _0xeea979 & _0xbc0e4f;
            break;
        case 13:
            _0xc82e27 = _0xeea979 | _0xbc0e4f;
            break;
        case 12:
            _0xc82e27 = _0xeea979 == _0xbc0e4f;
            break;
        case 14:
            _0xc82e27 = ~(~(_0xbc0e4f | 0 | (_0xeea979 | 0)) | ~(-1 - ((((_0xeea979 | 0) + (_0xbc0e4f | 0) | 0) + Math.imul((_0xeea979 | 0) & 1, (_0xeea979 | 0) & 1) | 0) - ((_0xeea979 | 0 | (_0xbc0e4f | 0)) + ((_0xeea979 | 0) & 1) | 0) | 0) | 0));
            break;
        case 15:
            _0xc82e27 = _0xeea979 >= _0xbc0e4f;
            break;
        case 28:
            _0xc82e27 = _0xeea979 < _0xbc0e4f;
            break;
        case 24:
            _0xc82e27 = _0xeea979 + _0xbc0e4f;
            break;
        case 17:
            _0xc82e27 = _0xeea979 >> _0xbc0e4f;
            break;
        case 26:
            _0xc82e27 = _0xeea979 >>> _0xbc0e4f;
            break;
        case 11:
            _0xc82e27 = _0xeea979 != _0xbc0e4f;
            break;
        case 25:
            _0xc82e27 = _0xeea979 !== _0xbc0e4f;
            break;
        case 32:
            _0xc82e27 = _0xeea979 % _0xbc0e4f;
            break;
        case 29:
            _0xc82e27 = _0xeea979 === _0xbc0e4f;
            break;
        case 31:
            _0xc82e27 = _0xeea979 instanceof _0xbc0e4f;
            break;
        case 30:
            _0xc82e27 = _0xeea979 - _0xbc0e4f;
            break;
        case 20:
            _0xc82e27 = _0xeea979 > _0xbc0e4f;
            break;
        case 16:
            _0xc82e27 = _0xeea979 <= _0xbc0e4f;
            break;
        case 23:
            _0xc82e27 = _0xeea979 / _0xbc0e4f;
            break;
        case 21:
            _0xc82e27 = _0xeea979 in _0xbc0e4f;
            break;
        case 22:
            _0xc82e27 = _0xeea979 << _0xbc0e4f;
            break;
        case 27:
            _0xc82e27 = _0xeea979 * _0xbc0e4f;
            break;
        }
        return _0xc82e27;
    };
    while (_0x8b65c0 < _0x969118.length) {
        try {
            const _0x2bbb50 = _0xc67a9f(_0x969118[_0x8b65c0], _0x8b65c0);
            _0x8b65c0++;
            switch (_0x2bbb50) {
            case 75: {
                    _0x56a66c.push(_0x7fde2d[_0xc2ced1()]);
                    break;
                }
            case 46: {
                    const _0x66e738 = _0xc2ced1();
                    const _0xe459cc = _0xc2ced1();
                    if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && !_0xeced11[_0x66e738]) {
                        _0x8b65c0 = _0xe459cc;
                    }
                    break;
                }
            case 108: {
                    const _0x66e738 = _0xc2ced1();
                    _0x56a66c[_0x56a66c.length] = _0x7fde2d[_0x66e738];
                    break;
                }
            case 155: {
                    _0x56a66c.push(_0xeced11[_0xc2ced1()]);
                    break;
                }
            case 79: {
                    const _0x66e738 = _0xc2ced1();
                    _0x56a66c[_0x56a66c.length] = _0xeced11[_0x66e738];
                    break;
                }
            case 110: {
                    const _0xe42ceb = _0x969118[_0x8b65c0++];
                    const _0xeea979 = _0x56a66c.pop();
                    let _0xc82e27;
                    switch (_0xe42ceb) {
                    case 7:
                        _0xc82e27 = typeof _0xeea979;
                        break;
                    case 8:
                        _0xc82e27 = !_0xeea979;
                        break;
                    case 9:
                        _0xc82e27 = -_0xeea979;
                        break;
                    case 5:
                        _0xc82e27 = ~_0xeea979;
                        break;
                    case 10:
                        _0xc82e27 = +_0xeea979;
                        break;
                    case 6:
                        _0xc82e27 = void _0xeea979;
                        break;
                    }
                    _0x56a66c.push(_0xc82e27);
                    break;
                }
            case 55: {
                    const _0xe459cc = _0xc2ced1();
                    if ((7 * (_0x8ed3d * _0x8ed3d) - 1) % 7 !== 0 && !_0x56a66c.pop()) {
                        _0x8b65c0 = _0xe459cc;
                    }
                    break;
                }
            case 62: {
                    _0xa5d0f4.push([
                        _0xc2ced1(),
                        _0x56a66c.length
                    ]);
                    break;
                }
            case 212: {
                    const _0xe459cc = _0xc2ced1();
                    if ((_0x8ed3d * (_0x8ed3d + 1) & 1) === 0 && _0x56a66c.pop()) {
                        _0x8b65c0 = _0xe459cc;
                    }
                    break;
                }
            case 146: {
                    const _0x66e738 = _0xc2ced1();
                    const _0xe42ceb = _0x969118[_0x8b65c0++];
                    const _0x71f487 = _0xc2ced1();
                    _0x56a66c.push(_0x7630ae(_0xe42ceb, _0xeced11[_0x66e738], _0xeced11[_0x71f487]));
                    break;
                }
            case 210: {
                    const _0x558340 = _0xc2ced1();
                    const _0x20715a = new Array(_0x558340);
                    for (let _0xed4617 = _0x558340 - 1; _0xed4617 >= 0; _0xed4617--) {
                        _0x20715a[_0xed4617] = _0x56a66c.pop();
                    }
                    const _0x8df443 = _0x56a66c.pop();
                    _0x56a66c.push(_0x8df443.apply(void 0, _0x20715a));
                    break;
                }
            case 35: {
                    const _0xe459cc = _0xc2ced1();
                    const _0xd096f3 = _0x56a66c.pop();
                    _0x8b65c0 = _0xd096f3 ? _0x8b65c0 : _0xe459cc;
                    break;
                }
            case 168: {
                    const _0x66e738 = _0xc2ced1();
                    const _0xd096f3 = _0x56a66c.pop();
                    _0x56a66c.push(_0xd096f3);
                    _0xeced11[_0x66e738] = _0xd096f3;
                    break;
                }
            case 141: {
                    _0x56a66c.push(true);
                    break;
                }
            case 252: {
                    const _0xd096f3 = _0x56a66c.pop();
                    const _0xa65270 = _0x56a66c.pop();
                    const _0x8d11e6 = _0x56a66c.pop();
                    ;
                    _0x56a66c.push(_0xd096f3);
                    break;
                }
            case 147: {
                    _0xeced11[_0xc2ced1()] = _0x56a66c[_0x56a66c.length - 1];
                    break;
                }
            case 193: {
                    const _0xe459cc = _0xc2ced1();
                    const _0xd096f3 = _0x56a66c.pop();
                    if (_0x8ed3d * (_0x8ed3d + 1) * (_0x8ed3d + 2) % 6 === 0 && _0xd096f3 !== null && _0xd096f3 !== void 0) {
                        _0x8b65c0 = _0xe459cc;
                    }
                    break;
                }
            case 72: {
                    _0x56a66c.pop();
                    break;
                }
            case 221: {
                    const _0x558340 = _0xc2ced1();
                    const _0x20715a = new Array(_0x558340);
                    for (let _0xed4617 = _0x558340 - 1; _0xed4617 >= 0; _0xed4617--) {
                        _0x20715a[_0xed4617] = _0x56a66c.pop();
                    }
                    const _0x8df443 = _0x56a66c.pop();
                    _0x56a66c.push(new _0x8df443(..._0x20715a));
                    break;
                }
            case 204: {
                    const _0x558340 = _0xc2ced1();
                    const _0x20715a = new Array(_0x558340);
                    for (let _0xed4617 = _0x558340 - 1; _0xed4617 >= 0; _0xed4617--) {
                        _0x20715a[_0xed4617] = _0x56a66c.pop();
                    }
                    const _0xa65270 = _0x56a66c.pop();
                    const _0x8d11e6 = _0x56a66c.pop();
                    _0x56a66c.push(_0x8d11e6[_0xa65270].apply(_0x8d11e6, _0x20715a));
                    break;
                }
            case 3: {
                    _0x56a66c.push(_0xef471e[_0xc2ced1()][0]());
                    break;
                }
            case 244: {
                    const _0x558340 = _0xc2ced1();
                    const _0x20715a = new Array(_0x558340);
                    for (let _0xed4617 = _0x558340 - 1; _0xed4617 >= 0; _0xed4617--) {
                        _0x20715a[_0xed4617] = _0x56a66c.pop();
                    }
                    _0x56a66c.push(_0x20715a);
                    break;
                }
            case 220: {
                    _0x56a66c.push(_0x56a66c[_0x56a66c.length - 1]);
                    break;
                }
            case 115: {
                    const _0x558340 = _0xc2ced1();
                    const _0x20715a = _0x56a66c.splice(_0x56a66c.length - _0x558340, _0x558340);
                    const _0xa65270 = _0x56a66c.pop();
                    const _0x8d11e6 = _0x56a66c.pop();
                    _0x56a66c[_0x56a66c.length] = _0x8d11e6[_0xa65270].apply(_0x8d11e6, _0x20715a);
                    break;
                }
            case 74: {
                    _0x56a66c.push(null);
                    break;
                }
            case 53: {
                    const _0x558340 = _0xc2ced1();
                    const _0x8d11e6 = { _0xa65270: _0xd096f3 };
                    const _0x20715a = new Array(_0x558340);
                    for (let _0xed4617 = _0x558340 - 1; _0xed4617 >= 0; _0xed4617--) {
                        const _0xd096f3 = _0x56a66c.pop();
                        const _0xa65270 = _0x56a66c.pop();
                        _0x20715a[_0xed4617] = [
                            _0xa65270,
                            _0xd096f3
                        ];
                    }
                    for (let _0xed4617 = 0; _0xed4617 < _0x558340; _0xed4617++) {
                        _0x8d11e6[_0x20715a[_0xed4617][0]] = _0x20715a[_0xed4617][1];
                    }
                    _0x56a66c.push(_0x8d11e6);
                    break;
                }
            case 51: {
                    const _0x66e738 = _0xc2ced1();
                    const _0xe42ceb = _0x969118[_0x8b65c0++];
                    _0xeced11[_0x66e738] = _0xe42ceb === 1 ? _0xeced11[_0x66e738] + 1 : _0xeced11[_0x66e738] - 1;
                    break;
                }
            case 234: {
                    _0x8b65c0 = _0xc2ced1();
                    break;
                }
            case 29: {
                    throw _0x56a66c.pop();
                }
            case 82: {
                    const _0xa65270 = _0x56a66c.pop();
                    const _0x8d11e6 = _0x56a66c.pop();
                    _0x56a66c.push(_0x8d11e6[_0xa65270]);
                    break;
                }
            case 127: {
                    const _0xa65270 = _0x56a66c.pop();
                    const _0x8d11e6 = _0x56a66c.pop();
                    _0x56a66c[_0x56a66c.length] = _0x8d11e6[_0xa65270];
                    break;
                }
            case 196: {
                    _0xeced11[_0xc2ced1()] = _0x56a66c.pop();
                    break;
                }
            case 167: {
                    const _0xe42ceb = _0x969118[_0x8b65c0++];
                    const _0xbc0e4f = _0x56a66c.pop();
                    const _0xeea979 = _0x56a66c.pop();
                    _0x56a66c.push(_0x7630ae(_0xe42ceb, _0xeea979, _0xbc0e4f));
                    break;
                }
            case 44: {
                    const _0x558340 = _0xc2ced1();
                    const _0x20715a = _0x56a66c.splice(_0x56a66c.length - _0x558340, _0x558340);
                    const _0x8df443 = _0x56a66c.pop();
                    _0x56a66c.push(_0x8df443.apply(void 0, _0x20715a));
                    break;
                }
            case 235: {
                    _0x56a66c.push(false);
                    break;
                }
            case 126: {
                    return _0x56a66c.pop();
                }
            case 215: {
                    _0x56a66c.push(void 0);
                    break;
                }
            case 251: {
                    const _0x66e738 = _0xc2ced1();
                    const _0xe42ceb = _0x969118[_0x8b65c0++];
                    const _0x71f487 = _0xc2ced1();
                    _0x56a66c[_0x56a66c.length] = _0x7630ae(_0xe42ceb, _0xeced11[_0x66e738], _0x7fde2d[_0x71f487]);
                    break;
                }
            case 230: {
                    _0xa5d0f4.pop();
                    break;
                }
            case 247: {
                    _0xef471e[_0xc2ced1()][1](_0x56a66c[_0x56a66c.length - 1]);
                    break;
                }
            case 59: {
                    const _0xbc0e4f = _0x56a66c.pop();
                    const _0xe42ceb = _0x969118[_0x8b65c0++];
                    const _0xeea979 = _0x56a66c.pop();
                    _0x56a66c[_0x56a66c.length] = _0x7630ae(_0xe42ceb, _0xeea979, _0xbc0e4f);
                    break;
                }
            case 148: {
                    const _0xe459cc = _0xc2ced1();
                    _0x8b65c0 = _0xe459cc | 0;
                    break;
                }
            default:
                throw new Error(String.fromCharCode((((102 | 35) ^ (((137 | 0) + Math.imul(102 & 1, 102 & 1) | 0) - ((102 | 35) + (102 & 1) | 0) | 0)) + Math.imul(~(~102 & ~35) & 1, (102 | 35) & 1) | 0) - (Math.imul(2, ~(102 | 35) & (102 & 35)) + ((35 | 102) & 1) | 0) | 0, ~(~~(~124 & ~35) | ~~(((159 | 0) + Math.imul(159 | 0, 159 | 0) | 0) - ((124 | 35) + (Math.imul(89 | 0, 89 | 0) + Math.imul(4, Math.imul(124, 35)) | 0) | 0) | 0)), ~(~~(~108 & ~35) | ~~(((143 | 0) + Math.imul(143 | 0, 143 | 0) | 0) - ((108 | 35) + (Math.imul(73 | 0, 73 | 0) + Math.imul(4, Math.imul(108, 35)) | 0) | 0) | 0)), (((115 | 35) ^ (((150 | 0) + Math.imul(115 & 1, 115 & 1) | 0) - ((115 | 35) + (115 & 1) | 0) | 0)) + Math.imul(~(~115 & ~35) & 1, (115 | 35) & 1) | 0) - (Math.imul(2, ~(115 | 35) & (115 & 35)) + ((35 | 115) & 1) | 0) | 0));
            }
        } catch (_0xd82ab2) {
            if (((_0x8ed3d | 1) & 1) === 1 && _0xa5d0f4.length > 0) {
                const _0xbe574b = _0xa5d0f4.pop();
                _0x56a66c.length = _0xbe574b[1];
                _0x56a66c.push(_0xd82ab2);
                _0x8b65c0 = _0xbe574b[0];
            } else {
                throw _0xd82ab2;
            }
        }
    }
    return void 0;
}
function _0x456b9f() {
    return _0x92af64(22914, [], []);
}
function _0xc5878b() {
    return _0x92af64(17828, [
        [() => _0x456b9f],
        [() => THREE]
    ], []);
}
const _0x59aa6f = function (_0x556ab9) {
    return (_0x556ab9 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(975);
const _0xda007d = function (_0x3d3c7b, _0xe0a12e) {
    const _0x4ed12 = [];
    for (let _0xe212fd = 0; _0xe212fd < _0x3d3c7b.length; _0xe212fd++) {
        _0x4ed12.push((_0x3d3c7b[_0xe212fd] ^ _0xe0a12e) >>> 0);
    }
    return _0x4ed12;
}([
    1128663775,
    1128688655,
    1128682189,
    1510163529,
    1985425177
], 1128675303);
const _0xd85031 = [
    3611585564,
    2838798566,
    2671258827,
    4070936872,
    3955909128,
    4041847729,
    4136410109,
    278045129,
    1638949517,
    445155144,
    305739500,
    393861112
];
const _0x8cec8 = new Float64Array(6);
const _0x13f406 = new Uint8Array(6);
const _0x680f01 = new DataView(new ArrayBuffer(8));
function _0x1b9d9c(_0xe8dad) {
    const _0x818112 = _0xe8dad - 520;
    if (_0x13f406[_0x818112]) {
        return _0x8cec8[_0x818112];
    }
    const _0xf21654 = (23 + _0x818112 * 5) % 29 + 1;
    const _0xe3e7dc = Math.imul(_0x818112 + 1, 1463727659) >>> 0;
    const _0xf09f16 = (_0xd85031[_0x818112 * 2] ^ _0xda007d[3] ^ _0xe3e7dc) >>> 0;
    const _0xebaff3 = (_0xd85031[_0x818112 * 2 + 1] ^ _0xda007d[4] ^ Math.imul(_0xe3e7dc, 3) >>> 0) >>> 0;
    const _0x331135 = (_0xf09f16 >>> _0xf21654 | _0xf09f16 << 32 - _0xf21654) >>> 0;
    const _0xee4fe1 = (_0xebaff3 << _0xf21654 | _0xebaff3 >>> 32 - _0xf21654) >>> 0;
    _0x680f01.setUint32(0, _0x331135, false);
    _0x680f01.setUint32(4, _0xee4fe1, false);
    const _0x4673af = _0x680f01.getFloat64(0, false);
    _0x8cec8[_0x818112] = _0x4673af;
    _0x13f406[_0x818112] = 1;
    return _0x4673af;
}
const _0x36b4cf = [
    'g58XVREnw2aHXA==',
    'J/g=',
    'BBp5913MQaI=',
    'hr3sZcZXh4k=',
    'Z5E=',
    'GMiXsw==',
    'E+WTq2WtEfLL9Ks=',
    'ToPXYLpO',
    'CfxQMzHMDocu7A==',
    'dkM=',
    'xTsp4QvTwQyAAA==',
    'ljA='
];
const _0x8e98f3 = Object.create(null);
function _0x39509c(_0x626afd) {
    const _0xdde742 = _0x626afd - 222;
    if (_0x8e98f3[_0xdde742] !== void 0) {
        return _0x8e98f3[_0xdde742];
    }
    const _0x3d3f90 = _0x36b4cf[_0xdde742];
    let _0x8e1f3d;
    if (typeof Buffer !== 'undefined') {
        _0x8e1f3d = Buffer.from(_0x3d3f90, String.fromCharCode(93 ^ 63, 94 ^ 63, 76 ^ 63, 90 ^ 63, 9 ^ 63, 11 ^ 63));
    } else {
        const _0x4f39c9 = atob(_0x3d3f90);
        _0x8e1f3d = new Uint8Array(_0x4f39c9.length);
        for (let _0x619595 = 0; _0x619595 < _0x4f39c9.length; _0x619595++) {
            _0x8e1f3d[_0x619595] = _0x4f39c9.charCodeAt(_0x619595);
        }
    }
    const _0xad0982 = 91 + _0xdde742 * 9 & 255;
    const _0xa93a2c = new Uint8Array(_0x8e1f3d.length - 1);
    let _0x1e825e = _0x8e1f3d[0];
    for (let _0x619595 = 0; _0x619595 < _0xa93a2c.length; _0x619595++) {
        const _0x739593 = _0x8e1f3d[_0x619595 + 1];
        const _0xd43545 = _0x739593 ^ _0x1e825e + _0xad0982 + _0x619595 * 25 & 255;
        _0xa93a2c[_0x619595] = _0xd43545;
        _0x1e825e = _0xd43545 + _0x739593 + 17 & 255;
    }
    const _0x7b860c = typeof TextDecoder !== 'undefined' ? new TextDecoder().decode(_0xa93a2c) : Buffer.from(_0xa93a2c).toString(String.fromCharCode(37 ^ 80, 36 ^ 80, 54 ^ 80, 104 ^ 80));
    _0x8e98f3[_0xdde742] = _0x7b860c;
    return _0x7b860c;
}
function _0x44d1a2() {
    let _0xfa7e2;
    let _0x1ba93d;
    let _0xd87a46;
    let _0x54d81e;
    let _0xc93bfc;
    let _0xa23049;
    let _0x4e118f;
    let _0x32e587;
    let _0xc3cff9;
    let _0xe2d07;
    let _0xc9d589;
    let _0x71191c;
    let _0xeddf52;
    function _0xfd237b(_0xe5fceb) {
        const _0x24bc7b = performance.now();
        _0x71191c += _0xe5fceb;
        _0xb1828f(_0x1ba93d, _0xe5fceb, _0xe2d07, _0xc9d589);
        _0x32e587.position.set(_0x1ba93d._0x7cf453, _0x1ba93d._0x1c0fb3, 0);
        _0x4e118f.uniforms.uTime.value = _0x71191c;
        _0x4e118f.uniforms.uDanger.value = 1 - _0x1ba93d._0x35d4e5 / 100;
        _0xc3cff9._0xe96333(_0x1ba93d._0x2401d3, _0x71191c);
        _0xc93bfc.render(_0xd87a46, _0x54d81e);
        _0xeddf52.push(performance.now() - _0x24bc7b);
        if (_0xeddf52.length > 240) {
            _0xeddf52.shift();
        }
    }
    let _0x56d84e;
    let _0x2d779e;
    function _0xc1a38d(_0x7facea) {
        let _0x11f37;
        let _$st14c2f1 = 25712;
        while (_$st14c2f1 !== 24544) {
            switch (_$st14c2f1) {
            case 31025:
                _0x56d84e = _0x7facea;
                _$st14c2f1 ^= 26542;
                break;
            case 7948:
                if ((7 * (_0x59aa6f * _0x59aa6f) - 1) % 7 !== 0 && _0xfa7e2) {
                    _0xfa7e2.textContent = `HP ${ _0x1ba93d._0x35d4e5 } | SHD ${ _0x1ba93d._0x6444c6 } | SCORE ${ _0x1ba93d.score } | W${ _0x1ba93d._0x8cf146 } | ${ _0x1ba93d._0xdb8fa4 } | ${ _0x1ba93d._0x793c03 }`;
                }
                _$st14c2f1 ^= 16259;
                break;
            case 8335:
                _0x2d779e = requestAnimationFrame(_0xc1a38d);
                _$st14c2f1 ^= 32623;
                break;
            case 9300:
                _$st14c2f1 ^= 23909;
                break;
            case 25712:
                _0x11f37 = Math.min(_0x1b9d9c(520), (_0x7facea - _0x56d84e) / ((((_0xda007d[1] | 12120) + ~(_0xda007d[1] & 12120) | 0) - (_0xda007d[1] | 12120 | ~(_0xda007d[1] & 12120)) | 0) - 28872 | 0));
                _$st14c2f1 ^= 7489;
                break;
            case 7839:
                _0xfd237b(_0x11f37);
                _$st14c2f1 ^= 403;
                break;
            }
        }
    }
    let _0xf4e635;
    let _$st6f43de = 48538;
    while (_$st6f43de !== 6217) {
        switch (_$st6f43de) {
        case 55364:
            _0x32e587 = new Mesh(new OctahedronGeometry(_0x1b9d9c(524), 1), _0x4e118f);
            _$st6f43de ^= 30327;
            break;
        case 14084:
            window.addEventListener(_0x39509c(224), _0x4e8c87 => {
                let _$stdbd359 = 17345;
                while (_$stdbd359 !== 40484) {
                    switch (_$stdbd359) {
                    case 17345:
                        if ((_0x59aa6f * (_0x59aa6f + 1) & 1) === 0 && (_0x4e8c87.key === _0x39509c(232) || _0x4e8c87.key === _0x39509c(231))) {
                            _0xe2d07 = -1;
                        }
                        _$stdbd359 ^= 42455;
                        break;
                    case 28035:
                        if ((7 * (_0x59aa6f * _0x59aa6f) - 1) % 7 !== 0 && (_0x4e8c87.key === _0x39509c(225) || _0x4e8c87.key === _0x39509c(226))) {
                            _0xc9d589 = 1;
                        }
                        _$stdbd359 ^= 35926;
                        break;
                    case 57813:
                        if (((_0x59aa6f | 1) & 1) === 1 && (_0x4e8c87.key === _0x39509c(222) || _0x4e8c87.key === _0x39509c(223))) {
                            _0xc9d589 = -1;
                        }
                        _$stdbd359 ^= 32753;
                        break;
                    case 11719:
                        _$stdbd359 ^= 52242;
                        break;
                    case 58902:
                        if ((_0x59aa6f * (_0x59aa6f + 1) & 1) === 0 && (_0x4e8c87.key === _0x39509c(228) || _0x4e8c87.key === _0x39509c(233))) {
                            _0xe2d07 = 1;
                        }
                        _$stdbd359 ^= 35733;
                        break;
                    }
                }
            });
            _$st6f43de ^= 53407;
            break;
        case 51966:
            _0x54d81e = new PerspectiveCamera(((_0xda007d[0] ^ 13188 ^ Math.imul(2, 13188 & ~_0xda007d[0])) - Math.imul(2, ~(_0xda007d[0] ^ 13188) & Math.imul(2, 13188 & ~_0xda007d[0])) | 0) - 2419 | 0, window.innerWidth / window.innerHeight, _0x1b9d9c(522), (((_0xda007d[2] | 12581) + Math.imul(_0xda007d[2] & 2, _0xda007d[2] & 2) | 0) + ((_0xda007d[2] & 12581) - Math.imul(2, _0xda007d[2] & 2) | 0) | 0) - 38279 | 0);
            _$st6f43de ^= 52442;
            break;
        case 10999:
            _$st6f43de ^= 12990;
            break;
        case 1572:
            _0x54d81e.position.set(0, _0x1b9d9c(525), (Math.imul(2, _0xda007d[0] ^ 1313 | Math.imul(2, _0xda007d[0] & 1313)) - (_0xda007d[0] ^ 1313 ^ Math.imul(2, _0xda007d[0] & 1313)) | 0) - 16976 | 0);
            _$st6f43de ^= 47208;
            break;
        case 16475:
            _0x71191c = 0;
            _$st6f43de ^= 48819;
            break;
        case 50321:
            _0xa23049 = new DirectionalLight(~(~~(~_0xda007d[4] & -897768708) | ~~(((_0xda007d[4] + 897768707 | 0) + Math.imul(_0xda007d[4] + 897768707 | 0, _0xda007d[4] + 897768707 | 0) | 0) - ((_0xda007d[4] | 897768707) + (Math.imul(_0xda007d[4] - 897768707 | 0, _0xda007d[4] - 897768707 | 0) + Math.imul(4, Math.imul(_0xda007d[4], 897768707)) | 0) | 0) | 0)) >>> 0, _0x1b9d9c(521));
            _$st6f43de ^= 22629;
            break;
        case 54473:
            _0xd87a46 = new Scene();
            _$st6f43de ^= 41275;
            break;
        case 40758:
            _0x56d84e = performance.now();
            _$st6f43de ^= 33142;
            break;
        case 29769:
            window.__ORBITAL_BENCH__ = _0xf4e635;
            _$st6f43de ^= 28869;
            break;
        case 31392:
            _0xf4e635 = {
                ready: true,
                webglError: null,
                frameTimesMs: _0xeddf52,
                runFrames(_0x9a3d7e) {
                    let _0xa7f5c3;
                    let _0xee3a85;
                    let _$stc13d9a = 41002;
                    while (_$stc13d9a !== 39827) {
                        switch (_$stc13d9a) {
                        case 14493:
                            _0xa7f5c3 = [];
                            _$stc13d9a ^= 16154;
                            break;
                        case 1927:
                            for (let _0x9b9979 = 0; _0x9b9979 < _0x9a3d7e; _0x9b9979++) {
                                const _0xcfcb05 = performance.now();
                                _0xfd237b(1 / (((~(~_0xda007d[1] & (-12545 | 0)) + Math.imul(_0xda007d[1], 12544) | 0) + ((12544 & _0xda007d[1]) - Math.imul(_0xda007d[1], 12544) | 0) | 0) - 36012 | 0));
                                _0xa7f5c3.push(performance.now() - _0xcfcb05);
                            }
                            _$stc13d9a ^= 36892;
                            break;
                        case 11994:
                            _0x71191c = 0;
                            _$stc13d9a ^= 59900;
                            break;
                        case 31739:
                            _$stc13d9a ^= 17254;
                            break;
                        case 38811:
                            _0xee3a85 = _0xa7f5c3.reduce((_0x624eb9, _0x8d453f) => _0x624eb9 + _0x8d453f, 0) / Math.max(1, _0xa7f5c3.length);
                            _$stc13d9a ^= 52370;
                            break;
                        case 28342:
                            _0xc9d589 = 0;
                            _$stc13d9a ^= 22059;
                            break;
                        case 41002:
                            cancelAnimationFrame(_0x2d779e);
                            _$stc13d9a ^= 4827;
                            break;
                        case 50982:
                            _0xe2d07 = 0;
                            _$stc13d9a ^= 43408;
                            break;
                        case 23305:
                            return {
                                avgFrameMs: _0xee3a85,
                                score: _0x1ba93d.score,
                                signature: _0x1ba93d._0x793c03,
                                token: _0x1ba93d._0xdb8fa4
                            };
                        case 45809:
                            _0x1ba93d = _0x3358a8(_0x39509c(230), ((~(~_0xda007d[2] & (-5509 | 0)) + Math.imul(_0xda007d[2], 5508) | 0) + ((5508 & _0xda007d[2]) - Math.imul(_0xda007d[2], 5508) | 0) | 0) - 30806 | 0);
                            _$stc13d9a ^= 39979;
                            break;
                        }
                    }
                }
            };
            _$st6f43de ^= 3817;
            break;
        case 7744:
            _0x2d779e = 0;
            _$st6f43de ^= 25824;
            break;
        case 14287:
            document.body.appendChild(_0xc93bfc.domElement);
            _$st6f43de ^= 62302;
            break;
        case 51465:
            _0xc93bfc.setSize(window.innerWidth, window.innerHeight);
            _$st6f43de ^= 65222;
            break;
        case 19587:
            _0xc93bfc = new WebGLRenderer({ antialias: true });
            _$st6f43de ^= 34186;
            break;
        case 59291:
            window.addEventListener(_0x39509c(229), () => {
                let _$st483c4a = 43351;
                while (_$st483c4a !== 4331) {
                    switch (_$st483c4a) {
                    case 63084:
                        _$st483c4a ^= 24379;
                        break;
                    case 8132:
                        _0xc9d589 = 0;
                        _$st483c4a ^= 3887;
                        break;
                    case 43351:
                        _0xe2d07 = 0;
                        _$st483c4a ^= 46739;
                        break;
                    }
                }
            });
            _$st6f43de ^= 42944;
            break;
        case 32874:
            _0xd87a46.add(_0xc3cff9.mesh);
            _$st6f43de ^= 16762;
            break;
        case 48716:
            _0x54d81e.lookAt(0, 0, -(((_0xda007d[0] | ((-11325 ^ 1) + Math.imul(2, -11325 & 1) | 0)) + (_0xda007d[0] & (((-11325 | 1) + Math.imul(-11325, 1) | 0) + ((-11325 & 1) - (Math.imul(-11325 & 1, -11325 | 1) + Math.imul(-11325 & -2, 11324 & 1) | 0) | 0) | 0)) | 0) - 4338 | 0));
            _$st6f43de ^= 62159;
            break;
        case 30194:
            _0xd87a46.background = new Color(~(~(13346 | _0xda007d[1]) | ~(-1 - (((_0xda007d[1] + 13346 | 0) + Math.imul(_0xda007d[1] & 1, _0xda007d[1] & 1) | 0) - ((_0xda007d[1] | 13346) + (_0xda007d[1] & 1) | 0) | 0) | 0)) + 301132 | 0);
            _$st6f43de ^= 48908;
            break;
        case 23782:
            _0xd87a46.add(new AmbientLight(((((_0xda007d[4] | 891443627) ^ (((_0xda007d[4] + 891443627 | 0) + Math.imul(_0xda007d[4] & 1, _0xda007d[4] & 1) | 0) - ((_0xda007d[4] | 891443627) + (_0xda007d[4] & 1) | 0) | 0)) + Math.imul(~(~_0xda007d[4] & -891443628) & 1, (_0xda007d[4] | 891443627) & 1) | 0) - (Math.imul(2, ~(_0xda007d[4] | 891443627) & (_0xda007d[4] & 891443627)) + ((891443627 | _0xda007d[4]) & 1) | 0) | 0) >>> 0, _0x1b9d9c(523)));
            _$st6f43de ^= 18418;
            break;
        case 49424:
            _0xe2d07 = 0;
            _$st6f43de ^= 37935;
            break;
        case 6932:
            _0x4e118f = _0xc5878b();
            _$st6f43de ^= 50000;
            break;
        case 7417:
            _0x1ba93d = _0x3358a8(_0x39509c(230), (((_0xda007d[1] | 7359) + Math.imul(_0xda007d[1] & 2, _0xda007d[1] & 2) | 0) + ((_0xda007d[1] & 7359) - Math.imul(2, _0xda007d[1] & 2) | 0) | 0) - 30287 | 0);
            _$st6f43de ^= 51248;
            break;
        case 44595:
            _0xd87a46.add(_0x32e587);
            _$st6f43de ^= 48516;
            break;
        case 40180:
            _0xa23049.position.set(((_0xda007d[2] ^ (-13675 | 0)) + Math.imul(2, _0xda007d[2] & (Math.imul(2, -13676 | 1) - (-13676 ^ 1) | 0)) | 0) - 12217 | 0, ((((_0xda007d[0] | 9626) ^ (((_0xda007d[0] + 9626 | 0) + Math.imul(_0xda007d[0] & 1, _0xda007d[0] & 1) | 0) - ((_0xda007d[0] | 9626) + (_0xda007d[0] & 1) | 0) | 0)) + Math.imul(~(~_0xda007d[0] & -9627) & 1, (_0xda007d[0] | 9626) & 1) | 0) - (Math.imul(2, ~(_0xda007d[0] | 9626) & (_0xda007d[0] & 9626)) + ((9626 | _0xda007d[0]) & 1) | 0) | 0) - 6296 | 0, ~(~~(~_0xda007d[2] & -11831) | ~~(((_0xda007d[2] + 11830 | 0) + Math.imul(_0xda007d[2] + 11830 | 0, _0xda007d[2] + 11830 | 0) | 0) - ((_0xda007d[2] | 11830) + (Math.imul(_0xda007d[2] - 11830 | 0, _0xda007d[2] - 11830 | 0) + Math.imul(4, Math.imul(_0xda007d[2], 11830)) | 0) | 0) | 0)) - 19220 | 0);
            _$st6f43de ^= 448;
            break;
        case 65256:
            _0xeddf52 = [];
            _$st6f43de ^= 25054;
            break;
        case 48538:
            _0xfa7e2 = document.getElementById(_0x39509c(227));
            _$st6f43de ^= 41315;
            break;
        case 1164:
            _0x2d779e = requestAnimationFrame(_0xc1a38d);
            _$st6f43de ^= 7365;
            break;
        case 21823:
            _0xc9d589 = 0;
            _$st6f43de ^= 25147;
            break;
        case 5047:
            _0xc3cff9 = _0xe4d874(_0x1ba93d._0x2401d3.length);
            _$st6f43de ^= 37853;
            break;
        case 40244:
            _0xd87a46.add(_0xa23049);
            _$st6f43de ^= 49618;
            break;
        }
    }
}
_0x44d1a2();