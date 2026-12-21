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
const _0x55fd41 = function (_0x1595e5) {
    return (_0x1595e5 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(641);
const _0x868e12 = function (_0x2a6055, _0x6b0890) {
    const _0x53fa5f = [];
    for (let _0xb741b0 = 0; _0xb741b0 < _0x2a6055.length; _0xb741b0++) {
        _0x53fa5f.push((_0x2a6055[_0xb741b0] ^ _0x6b0890) >>> 0);
    }
    return _0x53fa5f;
}([
    1796206213,
    1796209190,
    1796202008,
    487618154,
    374867625
], 1796206919);
var _0xa0c688;
function _0xf11c81() {
    if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && _0xa0c688) {
        return _0xa0c688;
    }
    ;
    let _0xf8c5a7;
    if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && typeof Buffer !== 'undefined') {
        _0xf8c5a7 = Buffer.from('KYjXV0LK45QnD3Rdu/jMUR84reqS2X8WV8CEyVZvBN2Pi7wGHjfMmLosEnhagurTPWJPtJL6JgJ0IIWsyjhmQOyX9yIdbVLSkM00Hx/CiPHccxlVs5m2SxZ9pviS0ztjK9ycwSiKfFwJ7dU4ZWColb5mDXpZm+DpNl5Fx+ay2XBqF/3lzSBReYuP9JzgYzuRnrRt6nMqoeuXPklNqtJ5IH1XXMTjvXHmR97nvCUCGXC9pswUE3ngirb/BSyTsNfMLzd9hYOq0lNLT7S9+FAqdWSH7PUwO0TatvxILWsSp5Ckdh0v43TxqCdtdLzbwkIwf6uM/tl6YGS2n4U1fjJZrO7XfXU22dH7Cw90HLKXunAdaqyVgPoFKOVeTQZSMnzgitbdByJI8LnHbs1+FY7p8TpHTZiS+1NIg7cPdrZfOUWOlr0kaEpRtebEPz1+g4222kctVb2Q4Cm7PVFAUhO5ittzKLpcSZS/Q2ZEmrH4oxTaJk10druhyD0xRI6KttxBblyc5OIqUXjM47XcS2cI8J7IJzVyGh7o9j4lesb5ud4PBi/EHcpBErGtlfSmIGgUuqfMPlChbjR0OriKn3KYgyWeX6QHVPE9JJIjVWuhqc3A4q7xuzhBLCneIU/otnB4HPao2FmLsvmPTFU4JeIuMX+HiJHxOxFN9r/FDQ7SGlhBFrex0x0KrWQZ/X67ZneTP0CMktLeZG0q/SIBu57cSldQDAUgYDm6x6qrXV8i7ZPw2s5QWmLyyMIgxv9DEBnEEbf7hAlJVqPt7zZf628rcje9mtwm5IIEn1ylCFW3PB0McQoSrO/ZuB9dq38eyouQe5gJN7Y3CWns0fkvb/OaLud0vWB9IDFx5CxuFezQhxEH9W4t+3iBbGkfZw8+MB7piKWpafGJFZBlrhFCe0G9kAp6N7HYyu7LylYnbM8MPIPK/vYcD0IbwEkNrhTZIo3O/CfN3BIbYK803yyvSloafe89PE/gB2l6nKeCDlVjV1NULq/0V4QETcq/zihIya4IenTarcT50umvLHXYBejHc8fgfBkTR5qhAP3xRAkS/R6FGd4EZTeTmYMrVH1RwU8B8qqQL1otk3Y0Qw3Oy7anYKq3/GfU2J8Zf33yqercyvxXJG3QDfrjKWd75M9mAOT7hmEvCoJ0MnMPzNW4pWGsi/sHDDfPQGQDp9PvLmPzmhDndL1gfUozedeLtJ+qzq8vX3XA55hbwuxfHGXIFbH8OwV8fISgfqC0oTFVTw7waBOAbu80l8TEjYqd1pimIDAHlLlx54pi8zjj8LG9+ygpdBw6bjD6gpJoImJbT3Pam+BLiDxA4AJuWNS31T8WsmoU94SNcG2ZwGiwv8ZvvuP1ZnAWjuGxq9LHryx12AWHzE1c40dMVQuM9PWlpsqjMHkkMfKe7Ni9OQ1lydx7GIph8j/i876z/GK966QAJ1uAvMLR1fasIWrVBsbMdo7SZURgU6OHDPCGSQoX+hssqA6PhasSPwDN03Abq2b3PJ/8CjHfLyxxcr1C6TG9ZKUob9dDzo1yWEDOmJ/3zfBUGWLNDpUSLxR3J6PpkzskTaGz+GPYxJMlexWJrNbQ1vBTIGnUAUcwM7U5PXJoDd6y4TBxwWwG9YaDbm/FYOjYKtoiStaOCwkJqNOWGum9OIRJUj1ebssa4uBWJC6Rj4QWGSooU28ur/RXhJxPEfNzjfZ1/8NnQ5/9hS1CDEpNatSZ4k2O4kEL40r6BivlcERUsarNMSOInhHraLEceQ4TXVyj7vE5xNGVlVmBKHV/ha9Tgd71Pjobu8NrEpBv7DWYxcKMjZzSreEvYETjnzfmsWPwOeTxst54oO78vVMuYKBlAbEY3SaJylma5Ok1P0DLqfOpBS4VVUUY5a37Q0ftnwfqa7AbeLYaeRkMAHblqvAodrBjOP5/hGd0EBkEEhYYcuW9kAp6s3cL8oOIc2CmTUvxC2nootIoJgCJe3vGl5x/nKrRfoRMKTS8Ak9HPpCQkddy8IwClWajDk8lAMgiBbvFar/zA2csdevsoLbd/aQpct0+z9AcY2KtsP6FklRaGEJoEBtnqbXwuiNpJ7ukj4f05mA8E1DsQgm8EOUukcJ6hsnXfI3sb1xGouy+OcbQQxAZxBG2+wUES1aZ4WypPX0BKVHRDExQvdlQhPHhZT9uINBhDLIV5iOOz1KNDdc8GgKomiUkNc8ROpVH9AmkOr0sGf0G9bk5gj470MCtKNfXPvIVsup/f2hwZVniZifPbCxZ9Q56fytMBAktLhLPV4ycybUeWq/POMR5ehmTNmQz2Zn1RtKG2MTYjIRLAAnAKk64ylEDrmRLefDayOw1zaJCe6IJ3fizugVU5imzDjxbwUR25VLXRikLkthLFeQKTRvu8OGjnmR7mYS6qYPmJMOZbG5JC4YsMzF8tu1DxvNc/CmlPsoLO0ejCkS/WegKPSZva9iURSWm7msPjFDpkS66o/v4RCX1Yhp+yMO5p+y/d+8FiQucfzNqlZ27dYXdMm53xnIeggTb8E9u2j5ZjVLt8gl3KUL4+pqrzupSo6twpQhbEr7mfiFCRP4QqKF4g9mhe+jUMvhjCaQkOH3yOTZVYpQCyg/O0NggNA95l2+kvNkgVOMOAhbeynswbOsjzRF6tOe1B2ekCyLq5tpECA9hZtRnq/pwv59mtQr+BULXfdBQizEhjAI6mnf4N3rMcFAx9LftLR2cWL0qFiFFnTNLWt6F55GhKgcTmVKnrP6XrVSEB1zc4t1jZ+uEB5r5WuqFoglfAXHHrVikWj7YnHvtx3MyfQQVRg4faPvC/m5oyCIoYSnA6h2F3jtlFxkSOw==', String.fromCharCode(((80 | 50) + (-1 - (((130 | 0) + Math.imul(130 | 0, 130 | 0) | 0) - ((50 | 80) + (Math.imul(-30 | 0, -30 | 0) + Math.imul(4, Math.imul(50, 80)) | 0) | 0) | 0) | 0) | 0) - (50 | 80 | (-17 | 0)) | 0, ~(~(((-32 | 0) + Math.imul(49 & 1, 49 & 1) | 0) - ((49 | -81) + (49 & 1) | 0) | 0) & -65), ~(~(((-46 | 0) + Math.imul(35 & 1, 35 & 1) | 0) - ((35 | -81) + (35 & 1) | 0) | 0) & -81), -17 & (((53 ^ 80) + Math.imul(80 & 1, 80 & 1) | 0) + ((53 & 80) - (80 & 1) | 0) | 0), -65 & (((102 ^ 80) + Math.imul(80 & 1, 80 & 1) | 0) + ((102 & 80) - (80 & 1) | 0) | 0), ~(~(((19 | 0) + Math.imul(100 & 1, 100 & 1) | 0) - ((100 | -81) + (100 & 1) | 0) | 0) & -17)));
    } else {
        const _0xed9129 = atob('KYjXV0LK45QnD3Rdu/jMUR84reqS2X8WV8CEyVZvBN2Pi7wGHjfMmLosEnhagurTPWJPtJL6JgJ0IIWsyjhmQOyX9yIdbVLSkM00Hx/CiPHccxlVs5m2SxZ9pviS0ztjK9ycwSiKfFwJ7dU4ZWColb5mDXpZm+DpNl5Fx+ay2XBqF/3lzSBReYuP9JzgYzuRnrRt6nMqoeuXPklNqtJ5IH1XXMTjvXHmR97nvCUCGXC9pswUE3ngirb/BSyTsNfMLzd9hYOq0lNLT7S9+FAqdWSH7PUwO0TatvxILWsSp5Ckdh0v43TxqCdtdLzbwkIwf6uM/tl6YGS2n4U1fjJZrO7XfXU22dH7Cw90HLKXunAdaqyVgPoFKOVeTQZSMnzgitbdByJI8LnHbs1+FY7p8TpHTZiS+1NIg7cPdrZfOUWOlr0kaEpRtebEPz1+g4222kctVb2Q4Cm7PVFAUhO5ittzKLpcSZS/Q2ZEmrH4oxTaJk10druhyD0xRI6KttxBblyc5OIqUXjM47XcS2cI8J7IJzVyGh7o9j4lesb5ud4PBi/EHcpBErGtlfSmIGgUuqfMPlChbjR0OriKn3KYgyWeX6QHVPE9JJIjVWuhqc3A4q7xuzhBLCneIU/otnB4HPao2FmLsvmPTFU4JeIuMX+HiJHxOxFN9r/FDQ7SGlhBFrex0x0KrWQZ/X67ZneTP0CMktLeZG0q/SIBu57cSldQDAUgYDm6x6qrXV8i7ZPw2s5QWmLyyMIgxv9DEBnEEbf7hAlJVqPt7zZf628rcje9mtwm5IIEn1ylCFW3PB0McQoSrO/ZuB9dq38eyouQe5gJN7Y3CWns0fkvb/OaLud0vWB9IDFx5CxuFezQhxEH9W4t+3iBbGkfZw8+MB7piKWpafGJFZBlrhFCe0G9kAp6N7HYyu7LylYnbM8MPIPK/vYcD0IbwEkNrhTZIo3O/CfN3BIbYK803yyvSloafe89PE/gB2l6nKeCDlVjV1NULq/0V4QETcq/zihIya4IenTarcT50umvLHXYBejHc8fgfBkTR5qhAP3xRAkS/R6FGd4EZTeTmYMrVH1RwU8B8qqQL1otk3Y0Qw3Oy7anYKq3/GfU2J8Zf33yqercyvxXJG3QDfrjKWd75M9mAOT7hmEvCoJ0MnMPzNW4pWGsi/sHDDfPQGQDp9PvLmPzmhDndL1gfUozedeLtJ+qzq8vX3XA55hbwuxfHGXIFbH8OwV8fISgfqC0oTFVTw7waBOAbu80l8TEjYqd1pimIDAHlLlx54pi8zjj8LG9+ygpdBw6bjD6gpJoImJbT3Pam+BLiDxA4AJuWNS31T8WsmoU94SNcG2ZwGiwv8ZvvuP1ZnAWjuGxq9LHryx12AWHzE1c40dMVQuM9PWlpsqjMHkkMfKe7Ni9OQ1lydx7GIph8j/i876z/GK966QAJ1uAvMLR1fasIWrVBsbMdo7SZURgU6OHDPCGSQoX+hssqA6PhasSPwDN03Abq2b3PJ/8CjHfLyxxcr1C6TG9ZKUob9dDzo1yWEDOmJ/3zfBUGWLNDpUSLxR3J6PpkzskTaGz+GPYxJMlexWJrNbQ1vBTIGnUAUcwM7U5PXJoDd6y4TBxwWwG9YaDbm/FYOjYKtoiStaOCwkJqNOWGum9OIRJUj1ebssa4uBWJC6Rj4QWGSooU28ur/RXhJxPEfNzjfZ1/8NnQ5/9hS1CDEpNatSZ4k2O4kEL40r6BivlcERUsarNMSOInhHraLEceQ4TXVyj7vE5xNGVlVmBKHV/ha9Tgd71Pjobu8NrEpBv7DWYxcKMjZzSreEvYETjnzfmsWPwOeTxst54oO78vVMuYKBlAbEY3SaJylma5Ok1P0DLqfOpBS4VVUUY5a37Q0ftnwfqa7AbeLYaeRkMAHblqvAodrBjOP5/hGd0EBkEEhYYcuW9kAp6s3cL8oOIc2CmTUvxC2nootIoJgCJe3vGl5x/nKrRfoRMKTS8Ak9HPpCQkddy8IwClWajDk8lAMgiBbvFar/zA2csdevsoLbd/aQpct0+z9AcY2KtsP6FklRaGEJoEBtnqbXwuiNpJ7ukj4f05mA8E1DsQgm8EOUukcJ6hsnXfI3sb1xGouy+OcbQQxAZxBG2+wUES1aZ4WypPX0BKVHRDExQvdlQhPHhZT9uINBhDLIV5iOOz1KNDdc8GgKomiUkNc8ROpVH9AmkOr0sGf0G9bk5gj470MCtKNfXPvIVsup/f2hwZVniZifPbCxZ9Q56fytMBAktLhLPV4ycybUeWq/POMR5ehmTNmQz2Zn1RtKG2MTYjIRLAAnAKk64ylEDrmRLefDayOw1zaJCe6IJ3fizugVU5imzDjxbwUR25VLXRikLkthLFeQKTRvu8OGjnmR7mYS6qYPmJMOZbG5JC4YsMzF8tu1DxvNc/CmlPsoLO0ejCkS/WegKPSZva9iURSWm7msPjFDpkS66o/v4RCX1Yhp+yMO5p+y/d+8FiQucfzNqlZ27dYXdMm53xnIeggTb8E9u2j5ZjVLt8gl3KUL4+pqrzupSo6twpQhbEr7mfiFCRP4QqKF4g9mhe+jUMvhjCaQkOH3yOTZVYpQCyg/O0NggNA95l2+kvNkgVOMOAhbeynswbOsjzRF6tOe1B2ekCyLq5tpECA9hZtRnq/pwv59mtQr+BULXfdBQizEhjAI6mnf4N3rMcFAx9LftLR2cWL0qFiFFnTNLWt6F55GhKgcTmVKnrP6XrVSEB1zc4t1jZ+uEB5r5WuqFoglfAXHHrVikWj7YnHvtx3MyfQQVRg4faPvC/m5oyCIoYSnA6h2F3jtlFxkSOw==');
        _0xf8c5a7 = new Uint8Array(_0xed9129.length);
        for (let _0x214fb2 = 0; _0x214fb2 < _0xed9129.length; _0x214fb2++) {
            _0xf8c5a7[_0x214fb2] = _0xed9129.charCodeAt(_0x214fb2);
        }
    }
    const _0xa9a126 = ((typeof Object.freeze === 'function' ? (~(_0x868e12[0] & 11541) & (((_0x868e12[0] ^ 11541) + Math.imul(11541 & 1, 11541 & 1) | 0) + ((_0x868e12[0] & 11541) - (11541 & 1) | 0) | 0)) - 12927 | 0 : 0) ^ Math.imul(((_0x868e12[1] ^ ((-14851 | 1) + (-14851 & 1) | 0)) + Math.imul(2, _0x868e12[1] & (-14850 | 0)) | 0) + 11948 | 0, ((((_0x868e12[2] ^ 5930) + (5930 & _0x868e12[2]) | 0) ^ 5930 & _0x868e12[2]) + Math.imul(2, ((5930 ^ _0x868e12[2]) + (((_0x868e12[2] + 5930 | 0) + Math.imul(_0x868e12[2] + 5930 | 0, _0x868e12[2] + 5930 | 0) | 0) - ((_0x868e12[2] | 5930) + (Math.imul(_0x868e12[2] - 5930 | 0, _0x868e12[2] - 5930 | 0) + Math.imul(4, Math.imul(_0x868e12[2], 5930)) | 0) | 0) | 0) | 0) & (_0x868e12[2] & 5930)) | 0) - 18049 | 0) & ((Math.imul(2, _0x868e12[0] | (-15434 | 0)) - (_0x868e12[0] ^ (-15434 | 0)) | 0) + 7559 | 0) ^ Array.prototype.push.length << (((((((_0x868e12[1] | 8488) + Math.imul(8488 & 2, 8488 & 2) | 0) - ((_0x868e12[1] & 8488) + Math.imul(2, 8488 & 2) | 0) | 0) + Math.imul(8488 & 1, 8488 & 1) | 0) + (~(~_0x868e12[1] | -8489) - (8488 & 1) | 0) | 0 | _0x868e12[1] & 8488) + ((8488 | _0x868e12[1]) & (_0x868e12[1] & 8488)) | 0) - 11397 | 0) ^ (typeof Uint8Array === 'function' ? ((_0x868e12[1] ^ 5497 ^ Math.imul(2, _0x868e12[1] & 5497)) + Math.imul(2, (_0x868e12[1] ^ 5497) & Math.imul(2, _0x868e12[1] & 5497)) | 0) - 8357 | 0 : 0)) & (((_0x868e12[1] ^ 1720 ^ Math.imul(2, _0x868e12[1] & 1720)) + Math.imul(2, (_0x868e12[1] ^ 1720) & Math.imul(2, _0x868e12[1] & 1720)) | 0) - 4378 | 0);
    const _0x7bec7c = (_0xf8c5a7[0] << ((Math.imul(2, _0x868e12[1] | (-3653 | 0)) - (_0x868e12[1] ^ (-3653 | 0)) | 0) + 764 | 0) | _0xf8c5a7[1] << (((_0x868e12[1] ^ 857 ^ Math.imul(2, _0x868e12[1] & 857)) + Math.imul(2, (_0x868e12[1] ^ 857) & Math.imul(2, _0x868e12[1] & 857)) | 0) - 3754 | 0) | _0xf8c5a7[~(~(_0x868e12[2] | 14983) | ~~(_0x868e12[2] & 14983)) - 5590 | 0] << (~(~(_0x868e12[1] | 12591) | ~~(_0x868e12[1] & 12591)) - 14918 | 0) | _0xf8c5a7[(((14712 | _0x868e12[0]) ^ 14712 & _0x868e12[0]) + Math.imul(2, (_0x868e12[0] | 14712) & (_0x868e12[0] & 14712)) | 0) - 22839 | 0]) >>> 0;
    const _0x4dd766 = new Uint8Array(_0xf8c5a7.length - (~(~(_0x868e12[0] | 2402) | ~~(_0x868e12[0] & 2402)) - 5788 | 0));
    for (let _0x214fb2 = 0; _0x214fb2 < _0x4dd766.length; _0x214fb2++) {
        _0x4dd766[_0x214fb2] = (_0xf8c5a7[_0x214fb2 + (((8892 | _0x868e12[2]) - ~(~_0x868e12[2] | -8893) | 0) - 3551 | 0)] ^ ((((_0x868e12[0] ^ ((-13576 | 1) + (-13576 & 1) | 0)) + Math.imul(2, _0x868e12[0] & (-13575 | 0)) | 0) + 5548 | 0) + Math.imul(_0x214fb2, ((((-11462 | 1) + Math.imul(-11462 | 0, 1) | 0) + (((-11462 | 0) & 1) - (Math.imul(-11462 & 1, -11462 | 1) + Math.imul(-11462 & -2, 11461 & 1) | 0) | 0) | 0) + _0x868e12[0] | 0) + 3370 | 0) ^ _0xa9a126)) & ((Math.imul(2, _0x868e12[2] | (-2286 | 0)) - (_0x868e12[2] ^ (-2286 | 0)) | 0) - 9586 | 0);
    }
    let _0x7dcb2a = ~(~(((-1375809916 | 0) + Math.imul(592936122 & 1, 592936122 & 1) | 0) - ((592936122 | -1968746038) + (592936122 & 1) | 0) | 0) & -1409843718) >>> 0;
    const _0x7cdd8c = ~(~(((-264682610 | 0) + Math.imul(1704063428 & 1, 1704063428 & 1) | 0) - ((1704063428 | -1968746038) + (1704063428 & 1) | 0) | 0) & -273157682) >>> 0;
    for (let _0x214fb2 = 0; _0x214fb2 < _0x4dd766.length; _0x214fb2++) {
        _0x7dcb2a ^= _0x4dd766[_0x214fb2];
        _0x7dcb2a = Math.imul(_0x7dcb2a, _0x7cdd8c);
    }
    if (((_0x55fd41 | 1) & 1) === 1 && _0x7dcb2a >>> 0 !== _0x7bec7c) {
        throw new Error(String.fromCharCode(-1 & (((0 ^ 69) + Math.imul(69 & 1, 69 & 1) | 0) + ((0 & 69) - (69 & 1) | 0) | 0), ((26 | 69) + Math.imul(26 & 1, 1 & 26) | 0) + (~(Math.imul(2, 26 & 69 | 26 & 1) - (69 & 26 ^ ((27 | 0) - (26 | 1) | 0)) | 0) + 1 | 0) | 0, ((6 | 69) + Math.imul(6 & 1, 1 & 6) | 0) + (~(Math.imul(2, 6 & 69 | 6 & 1) - (69 & 6 ^ ((7 | 0) - (6 | 1) | 0)) | 0) + 1 | 0) | 0, ((13 | 69) + Math.imul(13 & 1, 1 & 13) | 0) + (~(Math.imul(2, 13 & 69 | 13 & 1) - (69 & 13 ^ ((14 | 0) - (13 | 1) | 0)) | 0) + 1 | 0) | 0, -5 & (((14 ^ 69) + Math.imul(69 & 1, 69 & 1) | 0) + ((14 & 69) - (69 & 1) | 0) | 0)));
    }
    const _0xcbda33 = new WebAssembly.Instance(new WebAssembly.Module(_0x4dd766)).exports;
    if (_0x55fd41 * (_0x55fd41 + 1) * (_0x55fd41 + 2) % 6 === 0 && !_0xcbda33.ea(_0xa9a126)) {
        throw new Error(String.fromCharCode(-1 & (((0 ^ 69) + Math.imul(69 & 1, 69 & 1) | 0) + ((0 & 69) - (69 & 1) | 0) | 0), ((69 | 26) + (-1 - (((95 | 0) + Math.imul(95 | 0, 95 | 0) | 0) - ((26 | 69) + (Math.imul(-43 | 0, -43 | 0) + Math.imul(4, Math.imul(26, 69)) | 0) | 0) | 0) | 0) | 0) - (26 | 69 | (-1 | 0)) | 0, ((69 | 6) + (-1 - (((75 | 0) + Math.imul(75 | 0, 75 | 0) | 0) - ((6 | 69) + (Math.imul(-63 | 0, -63 | 0) + Math.imul(4, Math.imul(6, 69)) | 0) | 0) | 0) | 0) | 0) - (6 | 69 | (-5 | 0)) | 0, -6 & (((13 ^ 69) + Math.imul(69 & 1, 69 & 1) | 0) + ((13 & 69) - (69 & 1) | 0) | 0), ((69 | 14) + (-1 - (((83 | 0) + Math.imul(83 | 0, 83 | 0) | 0) - ((14 | 69) + (Math.imul(-55 | 0, -55 | 0) + Math.imul(4, Math.imul(14, 69)) | 0) | 0) | 0) | 0) | 0) - (14 | 69 | (-5 | 0)) | 0));
    }
    _0xa0c688 = _0xcbda33;
    return _0xcbda33;
}
var _0x80e036;
function _0x4b0d3b(_0x3236b5, _0xbcb529, _0x77bd83) {
    if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && !_0x80e036) {
        const _0xcbda33 = _0xf11c81();
        const _0xc99938 = new Uint8Array(_0xcbda33.kv.buffer, 0, ((11643 | _0x868e12[1]) - ~(~_0x868e12[1] | -11644) | 0) - 9281 | 0);
        let _0xd86604 = ((_0x868e12[2] ^ 13386 ^ Math.imul(2, _0x868e12[2] & 13386)) + Math.imul(2, (_0x868e12[2] ^ 13386) & Math.imul(2, _0x868e12[2] & 13386)) | 0) - 25509 | 0;
        const _0x2798af = () => {
            const _0x698e59 = _0xc99938[_0xd86604] << (((_0x868e12[1] ^ 7287 ^ Math.imul(2, _0x868e12[1] & 7287)) + Math.imul(2, (_0x868e12[1] ^ 7287) & Math.imul(2, _0x868e12[1] & 7287)) | 0) - 10192 | 0) | _0xc99938[_0xd86604 + 1];
            _0xd86604 += (((16014 | _0x868e12[2]) ^ 16014 & _0x868e12[2]) + Math.imul(2, (_0x868e12[2] | 16014) & (_0x868e12[2] & 16014)) | 0) - 28139 | 0;
            return _0x698e59;
        };
        const _0xc1f68b = _0x2798af();
        const _0x38aeb3 = Object.create(null);
        for (let _0x214fb2 = 0; _0x214fb2 < _0xc1f68b; _0x214fb2++) {
            const _0x2cd74a = _0x2798af();
            const _0x4697e4 = _0x2798af();
            const _0x50d6bb2 = _0x2798af();
            _0x38aeb3[_0x2cd74a] = [
                _0x4697e4,
                _0x50d6bb2
            ];
        }
        const _0x726f55 = _0x2798af();
        const _0xb20a272 = new Array(_0x726f55);
        const _0x3c471c = new DataView(_0xc99938.buffer, _0xc99938.byteOffset, _0xc99938.byteLength);
        const _0x1a055d = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0x214fb2 = 0; _0x214fb2 < _0x726f55; _0x214fb2++) {
            const _0xe8d087 = _0xc99938[_0xd86604++];
            if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && _0xe8d087 === 0) {
                _0xb20a272[_0x214fb2] = void 0;
            } else {
                if ((7 * (_0x55fd41 * _0x55fd41) - 1) % 7 !== 0 && _0xe8d087 === 1) {
                    _0xb20a272[_0x214fb2] = null;
                } else {
                    if (((_0x55fd41 | 1) & 1) === 1 && _0xe8d087 === (((_0x868e12[0] ^ ((-7327 | 1) + (-7327 & 1) | 0)) + Math.imul(2, _0x868e12[0] & (-7326 | 0)) | 0) - 802 | 0)) {
                        _0xb20a272[_0x214fb2] = false;
                    } else {
                        if (((_0x55fd41 | 1) & 1) === 1 && _0xe8d087 === (((7561 | _0x868e12[0]) - ~(~_0x868e12[0] | -7562) | 0) - 584 | 0)) {
                            _0xb20a272[_0x214fb2] = true;
                        } else {
                            if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && _0xe8d087 === (((_0x868e12[2] ^ ((-5836 | 1) + (-5836 & 1) | 0)) + Math.imul(2, _0x868e12[2] & (-5835 | 0)) | 0) - 6288 | 0)) {
                                _0xb20a272[_0x214fb2] = _0x3c471c.getFloat64(_0xd86604, false);
                                _0xd86604 += (((((2169 ^ _0x868e12[2]) + Math.imul(2169 & 1, 2169 & 1) | 0) + (~(~_0x868e12[2] | -2170) - (2169 & 1) | 0) | 0) + Math.imul(_0x868e12[2] & 2, _0x868e12[2] & 2) | 0) + (~(~_0x868e12[2] | (-2170 | 0)) - Math.imul(2, _0x868e12[2] & 2) | 0) | 0) - 14288 | 0;
                            } else {
                                if (_0x55fd41 * (_0x55fd41 + 1) * (_0x55fd41 + 2) % 6 === 0 && _0xe8d087 === (((((-12848 | 1) + Math.imul(-12848 | 0, 1) | 0) + (((-12848 | 0) & 1) - (Math.imul(-12848 & 1, -12848 | 1) + Math.imul(-12848 & -2, 12847 & 1) | 0) | 0) | 0) + _0x868e12[0] | 0) + 4722 | 0)) {
                                    const _0xb32576 = _0x2798af();
                                    const _0xa221bf = _0xc99938.subarray(_0xd86604, _0xd86604 + _0xb32576);
                                    _0xd86604 += _0xb32576;
                                    _0xb20a272[_0x214fb2] = _0x1a055d ? _0x1a055d.decode(_0xa221bf) : Buffer.from(_0xa221bf).toString(String.fromCharCode((70 | 51) - 2 | 0, ((70 | 50) + (-1 - (((120 | 0) + Math.imul(120 | 0, 120 | 0) | 0) - ((50 | 70) + (Math.imul(-20 | 0, -20 | 0) + Math.imul(4, Math.imul(50, 70)) | 0) | 0) | 0) | 0) | 0) - (50 | 70 | (-3 | 0)) | 0, ~(~(((-39 | 0) + Math.imul(32 & 1, 32 & 1) | 0) - ((32 | -71) + (32 & 1) | 0) | 0) & -71), ((126 | 70) + Math.imul(126 & 1, 1 & 126) | 0) + (~(Math.imul(2, 126 & 70 | 126 & 1) - (70 & 126 ^ ((127 | 0) - (126 | 1) | 0)) | 0) + 1 | 0) | 0));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0x2ce500 = _0x2798af();
        const _0x42d5f42 = _0xc99938.subarray(_0xd86604, _0xd86604 + _0x2ce500);
        _0x80e036 = [
            _0x38aeb3,
            _0xb20a272,
            _0x42d5f42,
            _0xcbda33.tu
        ];
    }
    const _0xd862c9 = _0x80e036[0][_0x3236b5];
    if (((_0x55fd41 | 1) & 1) === 1 && !_0xd862c9) {
        throw new Error(String.fromCharCode(-25 & (((24 ^ 93) + Math.imul(93 & 1, 93 & 1) | 0) + ((24 & 93) - (93 & 1) | 0) | 0), ((93 | 2) + (-1 - (((95 | 0) + Math.imul(95 | 0, 95 | 0) | 0) - ((2 | 93) + (Math.imul(-91 | 0, -91 | 0) + Math.imul(4, Math.imul(2, 93)) | 0) | 0) | 0) | 0) | 0) - (2 | 93 | (-1 | 0)) | 0, ((93 | 18) + (-1 - (((111 | 0) + Math.imul(111 | 0, 111 | 0) | 0) - ((18 | 93) + (Math.imul(-75 | 0, -75 | 0) + Math.imul(4, Math.imul(18, 93)) | 0) | 0) | 0) | 0) | 0) - (18 | 93 | (-17 | 0)) | 0, ~(~(((-81 | 0) + Math.imul(13 & 1, 13 & 1) | 0) - ((13 | -94) + (13 & 1) | 0) | 0) & -81)));
    }
    const _0xb20a27 = _0x80e036[1];
    const _0x42d5f4 = _0x80e036[~(~(_0x868e12[1] | 9004) | ~~(_0x868e12[1] & 9004)) - 10315 | 0];
    const _0xad1cca = _0x80e036[~(~(_0x868e12[1] | 10145) | ~~(_0x868e12[1] & 10145)) - 11453 | 0];
    const _0x50d6bb = _0xd862c9[1];
    const _0x23c876 = new Array(_0x50d6bb);
    for (let _0x214fb2 = 0; _0x214fb2 < _0x77bd83.length && _0x214fb2 < _0x50d6bb; _0x214fb2++) {
        _0x23c876[_0x214fb2] = _0x77bd83[_0x214fb2];
    }
    const _0xc51fb9 = [];
    const _0x10b55d = [];
    let _0xa23373 = _0xd862c9[0];
    const _0xd7b593 = () => {
        const _0x698e59 = _0x42d5f4[_0xa23373] << (((_0x868e12[0] ^ 2890 ^ Math.imul(2, _0x868e12[0] & 2890)) + Math.imul(2, (_0x868e12[0] ^ 2890) & Math.imul(2, _0x868e12[0] & 2890)) | 0) - 11012 | 0) | _0x42d5f4[_0xa23373 + 1];
        _0xa23373 += ((_0x868e12[1] ^ 10853 ^ Math.imul(2, _0x868e12[1] & 10853)) + Math.imul(2, (_0x868e12[1] ^ 10853) & Math.imul(2, _0x868e12[1] & 10853)) | 0) - 13764 | 0;
        return _0x698e59;
    };
    const _0x5e7789 = (_0x87b9a1, _0xf09a32, _0x2f6157) => {
        let _0x78a442;
        switch (_0x87b9a1) {
        case 16:
            _0x78a442 = _0xf09a32 instanceof _0x2f6157;
            break;
        case 17:
            _0x78a442 = _0xf09a32 != _0x2f6157;
            break;
        case 24:
            _0x78a442 = _0xf09a32 !== _0x2f6157;
            break;
        case 18:
            _0x78a442 = _0xf09a32 + _0x2f6157;
            break;
        case 25:
            _0x78a442 = _0xf09a32 <= _0x2f6157;
            break;
        case 13:
            _0x78a442 = _0xf09a32 > _0x2f6157;
            break;
        case 14:
            _0x78a442 = _0xf09a32 < _0x2f6157;
            break;
        case 27:
            _0x78a442 = _0xf09a32 - _0x2f6157;
            break;
        case 32:
            _0x78a442 = _0xf09a32 == _0x2f6157;
            break;
        case 31:
            _0x78a442 = _0xf09a32 >>> _0x2f6157;
            break;
        case 26:
            _0x78a442 = _0xf09a32 ** _0x2f6157;
            break;
        case 30:
            _0x78a442 = _0xf09a32 === _0x2f6157;
            break;
        case 21:
            _0x78a442 = _0xf09a32 >= _0x2f6157;
            break;
        case 15:
            _0x78a442 = _0xf09a32 & _0x2f6157;
            break;
        case 12:
            _0x78a442 = _0xf09a32 | _0x2f6157;
            break;
        case 11:
            _0x78a442 = _0xf09a32 >> _0x2f6157;
            break;
        case 22:
            _0x78a442 = _0xf09a32 in _0x2f6157;
            break;
        case 19:
            _0x78a442 = _0xf09a32 % _0x2f6157;
            break;
        case 28:
            _0x78a442 = _0xf09a32 * _0x2f6157;
            break;
        case 29:
            _0x78a442 = ~((_0xf09a32 | 0) & (_0x2f6157 | 0)) & ((((_0xf09a32 | 0) ^ (_0x2f6157 | 0)) + Math.imul((_0x2f6157 | 0) & 1, (_0x2f6157 | 0) & 1) | 0) + (((_0xf09a32 | 0) & (_0x2f6157 | 0)) - ((_0x2f6157 | 0) & 1) | 0) | 0);
            break;
        case 20:
            _0x78a442 = _0xf09a32 / _0x2f6157;
            break;
        case 23:
            _0x78a442 = _0xf09a32 << _0x2f6157;
            break;
        }
        return _0x78a442;
    };
    while (_0xa23373 < _0x42d5f4.length) {
        try {
            const _0xf295d2 = _0xad1cca(_0x42d5f4[_0xa23373], _0xa23373);
            _0xa23373++;
            switch (_0xf295d2) {
            case 230: {
                    const _0x87b9a1 = _0x42d5f4[_0xa23373++];
                    const _0xf09a32 = _0xc51fb9.pop();
                    let _0x78a442;
                    switch (_0x87b9a1) {
                    case 7:
                        _0x78a442 = typeof _0xf09a32;
                        break;
                    case 10:
                        _0x78a442 = -_0xf09a32;
                        break;
                    case 5:
                        _0x78a442 = ~_0xf09a32;
                        break;
                    case 8:
                        _0x78a442 = void _0xf09a32;
                        break;
                    case 6:
                        _0x78a442 = !_0xf09a32;
                        break;
                    case 9:
                        _0x78a442 = +_0xf09a32;
                        break;
                    }
                    _0xc51fb9.push(_0x78a442);
                    break;
                }
            case 158: {
                    const _0x8b6ad1 = _0xd7b593();
                    const _0x87b9a1 = _0x42d5f4[_0xa23373++];
                    const _0xf595c3 = _0xd7b593();
                    _0xc51fb9[_0xc51fb9.length] = _0x5e7789(_0x87b9a1, _0x23c876[_0x8b6ad1], _0xb20a27[_0xf595c3]);
                    break;
                }
            case 219: {
                    const _0x8b6ad1 = _0xd7b593();
                    _0xc51fb9[_0xc51fb9.length] = _0x23c876[_0x8b6ad1];
                    break;
                }
            case 36: {
                    _0xc51fb9.push(_0xb20a27[_0xd7b593()]);
                    break;
                }
            case 166: {
                    const _0xe59dc7 = _0xd7b593();
                    _0xa23373 = _0xe59dc7 | 0;
                    break;
                }
            case 204: {
                    const _0xe59dc7 = _0xd7b593();
                    const _0x698e59 = _0xc51fb9.pop();
                    if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && _0x698e59 !== null && _0x698e59 !== void 0) {
                        _0xa23373 = _0xe59dc7;
                    }
                    break;
                }
            case 107: {
                    _0xc51fb9.push(_0xc51fb9[_0xc51fb9.length - 1]);
                    break;
                }
            case 209: {
                    const _0x7cdd8c = _0xd7b593();
                    const _0x1b369c = new Array(_0x7cdd8c);
                    for (let _0x214fb2 = _0x7cdd8c - 1; _0x214fb2 >= 0; _0x214fb2--) {
                        _0x1b369c[_0x214fb2] = _0xc51fb9.pop();
                    }
                    const _0x715be0 = _0xc51fb9.pop();
                    const _0x60c39f = _0xc51fb9.pop();
                    _0xc51fb9.push(_0x60c39f[_0x715be0].apply(_0x60c39f, _0x1b369c));
                    break;
                }
            case 160: {
                    const _0x8b6ad1 = _0xd7b593();
                    const _0x87b9a1 = _0x42d5f4[_0xa23373++];
                    _0x23c876[_0x8b6ad1] = _0x87b9a1 === 1 ? _0x23c876[_0x8b6ad1] + 1 : _0x23c876[_0x8b6ad1] - 1;
                    break;
                }
            case 112: {
                    _0xc51fb9.push(_0xbcb529[_0xd7b593()][0]());
                    break;
                }
            case 25: {
                    _0x10b55d.push([
                        _0xd7b593(),
                        _0xc51fb9.length
                    ]);
                    break;
                }
            case 70: {
                    const _0x715be0 = _0xc51fb9.pop();
                    const _0x60c39f = _0xc51fb9.pop();
                    _0xc51fb9[_0xc51fb9.length] = _0x60c39f[_0x715be0];
                    break;
                }
            case 41: {
                    _0x10b55d.pop();
                    break;
                }
            case 28: {
                    const _0x7cdd8c = _0xd7b593();
                    const _0x1b369c = new Array(_0x7cdd8c);
                    for (let _0x214fb2 = _0x7cdd8c - 1; _0x214fb2 >= 0; _0x214fb2--) {
                        _0x1b369c[_0x214fb2] = _0xc51fb9.pop();
                    }
                    const _0xd79727 = _0xc51fb9.pop();
                    _0xc51fb9.push(new _0xd79727(..._0x1b369c));
                    break;
                }
            case 111: {
                    const _0xe59dc7 = _0xd7b593();
                    const _0x698e59 = _0xc51fb9.pop();
                    _0xa23373 = _0x698e59 ? _0xa23373 : _0xe59dc7;
                    break;
                }
            case 225: {
                    const _0x8b6ad1 = _0xd7b593();
                    _0xc51fb9[_0xc51fb9.length] = _0xb20a27[_0x8b6ad1];
                    break;
                }
            case 49: {
                    _0xc51fb9.push(false);
                    break;
                }
            case 42: {
                    const _0x8b6ad1 = _0xd7b593();
                    const _0xe59dc7 = _0xd7b593();
                    if (((_0x55fd41 | 1) & 1) === 1 && !_0x23c876[_0x8b6ad1]) {
                        _0xa23373 = _0xe59dc7;
                    }
                    break;
                }
            case 12: {
                    _0xc51fb9.push(_0x23c876[_0xd7b593()]);
                    break;
                }
            case 231: {
                    _0xa23373 = _0xd7b593();
                    break;
                }
            case 93: {
                    const _0x698e59 = _0xc51fb9.pop();
                    const _0x715be0 = _0xc51fb9.pop();
                    const _0x60c39f = _0xc51fb9.pop();
                    ;
                    _0xc51fb9.push(_0x698e59);
                    break;
                }
            case 250: {
                    const _0x715be0 = _0xc51fb9.pop();
                    const _0x60c39f = _0xc51fb9.pop();
                    _0xc51fb9.push(_0x60c39f[_0x715be0]);
                    break;
                }
            case 67: {
                    _0x23c876[_0xd7b593()] = _0xc51fb9.pop();
                    break;
                }
            case 20: {
                    const _0x7cdd8c = _0xd7b593();
                    const _0x60c39f = { _0x715be0: _0x698e59 };
                    const _0x1b369c = new Array(_0x7cdd8c);
                    for (let _0x214fb2 = _0x7cdd8c - 1; _0x214fb2 >= 0; _0x214fb2--) {
                        const _0x698e59 = _0xc51fb9.pop();
                        const _0x715be0 = _0xc51fb9.pop();
                        _0x1b369c[_0x214fb2] = [
                            _0x715be0,
                            _0x698e59
                        ];
                    }
                    for (let _0x214fb2 = 0; _0x214fb2 < _0x7cdd8c; _0x214fb2++) {
                        _0x60c39f[_0x1b369c[_0x214fb2][0]] = _0x1b369c[_0x214fb2][1];
                    }
                    _0xc51fb9.push(_0x60c39f);
                    break;
                }
            case 201: {
                    const _0x2f6157 = _0xc51fb9.pop();
                    const _0x87b9a1 = _0x42d5f4[_0xa23373++];
                    const _0xf09a32 = _0xc51fb9.pop();
                    _0xc51fb9[_0xc51fb9.length] = _0x5e7789(_0x87b9a1, _0xf09a32, _0x2f6157);
                    break;
                }
            case 132: {
                    const _0x7cdd8c = _0xd7b593();
                    const _0x1b369c = _0xc51fb9.splice(_0xc51fb9.length - _0x7cdd8c, _0x7cdd8c);
                    const _0xd79727 = _0xc51fb9.pop();
                    _0xc51fb9.push(_0xd79727.apply(void 0, _0x1b369c));
                    break;
                }
            case 141: {
                    _0xbcb529[_0xd7b593()][1](_0xc51fb9[_0xc51fb9.length - 1]);
                    break;
                }
            case 110: {
                    const _0x87b9a1 = _0x42d5f4[_0xa23373++];
                    const _0x2f6157 = _0xc51fb9.pop();
                    const _0xf09a32 = _0xc51fb9.pop();
                    _0xc51fb9.push(_0x5e7789(_0x87b9a1, _0xf09a32, _0x2f6157));
                    break;
                }
            case 176: {
                    const _0x8b6ad1 = _0xd7b593();
                    const _0x698e59 = _0xc51fb9.pop();
                    _0xc51fb9.push(_0x698e59);
                    _0x23c876[_0x8b6ad1] = _0x698e59;
                    break;
                }
            case 248: {
                    _0xc51fb9.pop();
                    break;
                }
            case 60: {
                    const _0x7cdd8c = _0xd7b593();
                    const _0x1b369c = _0xc51fb9.splice(_0xc51fb9.length - _0x7cdd8c, _0x7cdd8c);
                    const _0x715be0 = _0xc51fb9.pop();
                    const _0x60c39f = _0xc51fb9.pop();
                    _0xc51fb9[_0xc51fb9.length] = _0x60c39f[_0x715be0].apply(_0x60c39f, _0x1b369c);
                    break;
                }
            case 16: {
                    const _0x7cdd8c = _0xd7b593();
                    const _0x1b369c = new Array(_0x7cdd8c);
                    for (let _0x214fb2 = _0x7cdd8c - 1; _0x214fb2 >= 0; _0x214fb2--) {
                        _0x1b369c[_0x214fb2] = _0xc51fb9.pop();
                    }
                    _0xc51fb9.push(_0x1b369c);
                    break;
                }
            case 154: {
                    const _0xe59dc7 = _0xd7b593();
                    if (((_0x55fd41 | 1) & 1) === 1 && !_0xc51fb9.pop()) {
                        _0xa23373 = _0xe59dc7;
                    }
                    break;
                }
            case 51: {
                    const _0xe59dc7 = _0xd7b593();
                    if ((_0x55fd41 * (_0x55fd41 + 1) & 1) === 0 && _0xc51fb9.pop()) {
                        _0xa23373 = _0xe59dc7;
                    }
                    break;
                }
            case 5: {
                    const _0x7cdd8c = _0xd7b593();
                    const _0x1b369c = new Array(_0x7cdd8c);
                    for (let _0x214fb2 = _0x7cdd8c - 1; _0x214fb2 >= 0; _0x214fb2--) {
                        _0x1b369c[_0x214fb2] = _0xc51fb9.pop();
                    }
                    const _0xd79727 = _0xc51fb9.pop();
                    _0xc51fb9.push(_0xd79727.apply(void 0, _0x1b369c));
                    break;
                }
            case 138: {
                    const _0x8b6ad1 = _0xd7b593();
                    const _0x87b9a1 = _0x42d5f4[_0xa23373++];
                    const _0xf595c3 = _0xd7b593();
                    _0xc51fb9.push(_0x5e7789(_0x87b9a1, _0x23c876[_0x8b6ad1], _0x23c876[_0xf595c3]));
                    break;
                }
            case 127: {
                    throw _0xc51fb9.pop();
                }
            case 183: {
                    _0xc51fb9.push(void 0);
                    break;
                }
            case 159: {
                    _0xc51fb9.push(true);
                    break;
                }
            case 1: {
                    _0xc51fb9.push(null);
                    break;
                }
            case 74: {
                    return _0xc51fb9.pop();
                }
            case 114: {
                    _0x23c876[_0xd7b593()] = _0xc51fb9[_0xc51fb9.length - 1];
                    break;
                }
            default:
                throw new Error(String.fromCharCode(~(24 & 93) & (((24 ^ 93) + Math.imul(93 & 1, 93 & 1) | 0) + ((24 & 93) - (93 & 1) | 0) | 0), ((93 | 2) + (-1 - (((95 | 0) + Math.imul(95 | 0, 95 | 0) | 0) - ((2 | 93) + (Math.imul(-91 | 0, -91 | 0) + Math.imul(4, Math.imul(2, 93)) | 0) | 0) | 0) | 0) | 0) - (2 | 93 | (-1 - ~(~2 | ~93) | 0)) | 0, (93 | 18) - ~(~18 | ~93) | 0, ~(~(((106 | 0) + Math.imul(13 & 1, 13 & 1) | 0) - ((13 | ~93) + (13 & 1) | 0) | 0) & ~~(~~13 | ~93))));
            }
        } catch (_0xf681fb) {
            if (((_0x55fd41 | 1) & 1) === 1 && _0x10b55d.length > 0) {
                const _0x740ac3 = _0x10b55d.pop();
                _0xc51fb9.length = _0x740ac3[1];
                _0xc51fb9.push(_0xf681fb);
                _0xa23373 = _0x740ac3[0];
            } else {
                throw _0xf681fb;
            }
        }
    }
    return void 0;
}
function _0x8bfab3(_0x54d2e7, _0xc9b1d8, _0x1779e0, _0xf26c5b) {
    return _0xf11c81().vb(_0x54d2e7, _0xc9b1d8, _0x1779e0, _0xf26c5b);
}
function _0x72daa(_0xb52936, _0x8e4380, _0x90e35d, _0x806b94) {
    return _0xf11c81().ux(_0xb52936, _0x8e4380, _0x90e35d, _0x806b94);
}
function _0x3dc79(_0x10128c, _0x8c992a, _0x72508a) {
    return _0xf11c81().ek(_0x10128c, _0x8c992a, _0x72508a);
}
function _0xd48a44(_0x177488, _0x750340, _0x168ce2, _0xaf65de) {
    return _0x4b0d3b(27760, [], [
        _0x177488,
        _0x750340,
        _0x168ce2,
        _0xaf65de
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
const _0x6afd84 = function (_0xb1bef2) {
    return (_0xb1bef2 | 0) + (typeof globalThis === 'object' ? 2 : 4);
}(298);
const _0x762402 = function (_0x528f6d, _0x3e73da) {
    const _0xeff6af = [];
    for (let _0x9e23 = 0; _0x9e23 < _0x528f6d.length; _0x9e23++) {
        _0xeff6af.push((_0x528f6d[_0x9e23] ^ _0x3e73da) >>> 0);
    }
    return _0xeff6af;
}([
    1541330654,
    1541311943,
    1541339090,
    6683592,
    1640111065
], 1541329215);
var _0x6d903d;
function _0x812fb7() {
    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && _0x6d903d) {
        return _0x6d903d;
    }
    ;
    let _0x1b85c9;
    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && typeof Buffer !== 'undefined') {
        _0x1b85c9 = Buffer.from('eVtnP/60W2JjeVyzl+HCRztudTTOh+eA01YPYERdsZLpwCQ6GH5K0IPY/NhIDCJHUbaE6MxDUR1yS9bn5v3SVnNhRVF/l+pfIDgZDHWthKe70DsATkV4v9Popk9HHAFT6sDk9NV0CEJCWf1q9r4AB2kwq6r/xPqeMyRsQ+d+kYTqIUUaCBRXjpOKncwXHGGk+5HVyixFGz9yqM0OwZI9FkpAhLrf96ICAhlcUcWv5P3aMTRpbqHLv/GlDAInYiHdy+CumsEUGW6gmZ2y10chZnZRv4CvxfU/EihU18ec3dcqQHQPLPSKwsLZfRsCP+GEt/HUWS9gOcAcNiC9BzlRc2ughtv9lQgOI5Rb/Jvs4CMaEFlLrvbZfBDBvRwqfLS364AlUT90RK+JktzXFggnQxrwlOTFBTiyMJA5KC9HXJ37sEQl/HorGdfG4ofQOP9i3tB1CkpFGb6ZxMwABlh0F6qKxPr+NEluKDX9kofJYEYafl+LjqTX/zNIRy/M/G/2u1JF5H8ko4QU/t0zV21LSL3YI1rmLDmUIgiUU2FGeCMQJWgfEQ4pEcWS7iD61xR3ZAnShaibCEsprpFAzKX0TQBBzohpI8bwgizahOiEmgkGvEMHVLPbLO342+zbesGUrsdysLTths2oSFctt1p90pPFMS8zvh37AUIOoO6EAH14vxzK2K54LQ0JGsXlpJIYhSFzbpE0NChdovi63w3l4I0+VwSiFvbJYP1aB+grM24DVahHD0znIrJg+bH1G+r7he+Ox533Sn7u4zEdbWpjxZhpeiY8PjIlhwjCY/KLZOGdLhduyoXbjl6pOymwpwlJcRP0Tupx16ZIYKoa/r/mwiM404VzFjmkijdQ8UE/ImeX5u49v8FnM2UepOiwqSmciF1dRPdr3qnI0ZpcUcbizY1gd57R3qiEQ32r07D3r8vbjvx23GViLhTOqCiQRnt3g9VgCUEzRQDenJx+8aJdf+HX7McZ3wlU2kc4SISQ6vO6av8rbrPX+0t8fBuh4249cXqkSw5Z/9NAd1iC5sLS3KxcK/eLhvVDlLUoFQGmWPMjTM5NVW+BOe78Sq7A3LKV9D/8dfLxmh57DEJ6V3gbq1suOEAF2KpIt3mv6xJbXaKWpjrtTNtq2EQHI8BZ2XpgStsyeSBV3vMew/8t1aNZCRdFvll0Tzj6Vs4UAy4bYT0tF/t3OTrRgvYyFsr7+GXMwpbKajbO+iha44SiV/+ghQLLBK9mDx2r3FzrBatW8igSzmqW0JwKGz8H5PfzFefTLg5nVLGAJxRfys2cgi5TNQFfdoqKFBB47vVm/3JCuqJK2fYWYFGxGXvH3yihxAN/EX0HqPTSHex4c3m9NNLs89iny838keffxoLG1VxtIBHLyBXtUV7rtbiruaUVIhoQYTrjmlZRcysTvvTwUYj2B9IRxcWtuFYrO2Koh+6fHMPasvWcFh8Gdw9BeK0b9GXZQcqOXGgMenAccuVraGVLjd2roSDh0G6d0XLWXXgdy/hZ9LhG24v31Aze5fBocFoVmRNJDfXs6wJ38KBvo1Co4YVmP0bCXUfa+h1fXZ7OzsC/qr8auZBs3sn5JL9Ut3HppdA3HUHmFWN0FUi1RaiuYV0gqvw8Hiir3QWSqXOQNYuKkcL99RuhHIAMr6W/ebINLEwakE1HOZxG9iIYbXVnMIQBl9665uByS1w3dSUusapSGdgVDWPfHPg9LJumMvSmBxkjwJUaxcZGNgcltfWB9DgcPv6LUFts6GQZiKQAFhIL5OfEhCvE1vbrYB+qCxVZbLmxQn7HTVgVB9Xk6QslcyHK6aoGlJusGCJBwDly5R6+IpOefvlU93+RM5BQabwZ9dkg55niRb57gWQgPQrMlA==', String.fromCharCode(-6 & (((39 ^ 69) + Math.imul(69 & 1, 69 & 1) | 0) + ((39 & 69) - (69 & 1) | 0) | 0), ((36 | 69) + Math.imul(36 & 1, 1 & 36) | 0) + (~(Math.imul(2, 36 & 69 | 36 & 1) - (69 & 36 ^ ((37 | 0) - (36 | 1) | 0)) | 0) + 1 | 0) | 0, ((54 | 69) + Math.imul(54 & 1, 1 & 54) | 0) + (~(Math.imul(2, 54 & 69 | 54 & 1) - (69 & 54 ^ ((55 | 0) - (54 | 1) | 0)) | 0) + 1 | 0) | 0, 101, -66 & (((115 ^ 69) + Math.imul(69 & 1, 69 & 1) | 0) + ((115 & 69) - (69 & 1) | 0) | 0), ~(~(((43 | 0) + Math.imul(113 & 1, 113 & 1) | 0) - ((113 | -70) + (113 & 1) | 0) | 0) & -5)));
    } else {
        const _0x463a71 = atob('eVtnP/60W2JjeVyzl+HCRztudTTOh+eA01YPYERdsZLpwCQ6GH5K0IPY/NhIDCJHUbaE6MxDUR1yS9bn5v3SVnNhRVF/l+pfIDgZDHWthKe70DsATkV4v9Popk9HHAFT6sDk9NV0CEJCWf1q9r4AB2kwq6r/xPqeMyRsQ+d+kYTqIUUaCBRXjpOKncwXHGGk+5HVyixFGz9yqM0OwZI9FkpAhLrf96ICAhlcUcWv5P3aMTRpbqHLv/GlDAInYiHdy+CumsEUGW6gmZ2y10chZnZRv4CvxfU/EihU18ec3dcqQHQPLPSKwsLZfRsCP+GEt/HUWS9gOcAcNiC9BzlRc2ughtv9lQgOI5Rb/Jvs4CMaEFlLrvbZfBDBvRwqfLS364AlUT90RK+JktzXFggnQxrwlOTFBTiyMJA5KC9HXJ37sEQl/HorGdfG4ofQOP9i3tB1CkpFGb6ZxMwABlh0F6qKxPr+NEluKDX9kofJYEYafl+LjqTX/zNIRy/M/G/2u1JF5H8ko4QU/t0zV21LSL3YI1rmLDmUIgiUU2FGeCMQJWgfEQ4pEcWS7iD61xR3ZAnShaibCEsprpFAzKX0TQBBzohpI8bwgizahOiEmgkGvEMHVLPbLO342+zbesGUrsdysLTths2oSFctt1p90pPFMS8zvh37AUIOoO6EAH14vxzK2K54LQ0JGsXlpJIYhSFzbpE0NChdovi63w3l4I0+VwSiFvbJYP1aB+grM24DVahHD0znIrJg+bH1G+r7he+Ox533Sn7u4zEdbWpjxZhpeiY8PjIlhwjCY/KLZOGdLhduyoXbjl6pOymwpwlJcRP0Tupx16ZIYKoa/r/mwiM404VzFjmkijdQ8UE/ImeX5u49v8FnM2UepOiwqSmciF1dRPdr3qnI0ZpcUcbizY1gd57R3qiEQ32r07D3r8vbjvx23GViLhTOqCiQRnt3g9VgCUEzRQDenJx+8aJdf+HX7McZ3wlU2kc4SISQ6vO6av8rbrPX+0t8fBuh4249cXqkSw5Z/9NAd1iC5sLS3KxcK/eLhvVDlLUoFQGmWPMjTM5NVW+BOe78Sq7A3LKV9D/8dfLxmh57DEJ6V3gbq1suOEAF2KpIt3mv6xJbXaKWpjrtTNtq2EQHI8BZ2XpgStsyeSBV3vMew/8t1aNZCRdFvll0Tzj6Vs4UAy4bYT0tF/t3OTrRgvYyFsr7+GXMwpbKajbO+iha44SiV/+ghQLLBK9mDx2r3FzrBatW8igSzmqW0JwKGz8H5PfzFefTLg5nVLGAJxRfys2cgi5TNQFfdoqKFBB47vVm/3JCuqJK2fYWYFGxGXvH3yihxAN/EX0HqPTSHex4c3m9NNLs89iny838keffxoLG1VxtIBHLyBXtUV7rtbiruaUVIhoQYTrjmlZRcysTvvTwUYj2B9IRxcWtuFYrO2Koh+6fHMPasvWcFh8Gdw9BeK0b9GXZQcqOXGgMenAccuVraGVLjd2roSDh0G6d0XLWXXgdy/hZ9LhG24v31Aze5fBocFoVmRNJDfXs6wJ38KBvo1Co4YVmP0bCXUfa+h1fXZ7OzsC/qr8auZBs3sn5JL9Ut3HppdA3HUHmFWN0FUi1RaiuYV0gqvw8Hiir3QWSqXOQNYuKkcL99RuhHIAMr6W/ebINLEwakE1HOZxG9iIYbXVnMIQBl9665uByS1w3dSUusapSGdgVDWPfHPg9LJumMvSmBxkjwJUaxcZGNgcltfWB9DgcPv6LUFts6GQZiKQAFhIL5OfEhCvE1vbrYB+qCxVZbLmxQn7HTVgVB9Xk6QslcyHK6aoGlJusGCJBwDly5R6+IpOefvlU93+RM5BQabwZ9dkg55niRb57gWQgPQrMlA==');
        _0x1b85c9 = new Uint8Array(_0x463a71.length);
        for (let _0xa6cd13 = 0; _0xa6cd13 < _0x463a71.length; _0xa6cd13++) {
            _0x1b85c9[_0xa6cd13] = _0x463a71.charCodeAt(_0xa6cd13);
        }
    }
    const _0xc2e084 = ((typeof Object.freeze === 'function' ? ~(~(_0x762402[1] | 13001) | ~~(_0x762402[1] & 13001)) - 28119 | 0 : 0) ^ Math.imul(((_0x762402[2] ^ ((-11511 | 1) + (-11511 & 1) | 0)) + Math.imul(2, _0x762402[2] & (-11510 | 0)) | 0) + 1550 | 0, ((_0x762402[1] ^ 16347 ^ Math.imul(2, _0x762402[1] & 16347)) + Math.imul(2, (_0x762402[1] ^ 16347) & Math.imul(2, _0x762402[1] & 16347)) | 0) - 40132 | 0) & ((((11170 | _0x762402[2]) ^ 11170 & _0x762402[2]) + Math.imul(2, (_0x762402[2] | 11170) & (_0x762402[2] & 11170)) | 0) - 20880 | 0) ^ Array.prototype.push.length << (~(~(((_0x762402[2] + -5217 | 0) + Math.imul(_0x762402[2] & 1, _0x762402[2] & 1) | 0) - ((_0x762402[2] | -5217) + (_0x762402[2] & 1) | 0) | 0) & ~~(~~_0x762402[2] | -5217)) - 12937 | 0) ^ (typeof Uint8Array === 'function' ? ((_0x762402[0] ^ ((-12479 | 1) + (-12479 & 1) | 0)) + Math.imul(2, _0x762402[0] & (-12478 | 0)) | 0) + 10500 | 0 : 0)) & ((((10681 | _0x762402[1]) ^ 10681 & _0x762402[1]) + Math.imul(2, (_0x762402[1] | 10681) & (_0x762402[1] & 10681)) | 0) - 34226 | 0);
    const _0x9e674e = (_0x1b85c9[0] << (~(~(_0x762402[2] | 9945) | ~~(_0x762402[2] & 9945)) - 28 | 0) | _0x1b85c9[1] << (((_0x762402[1] ^ 15871 ^ Math.imul(2, _0x762402[1] & 15871)) + Math.imul(2, (_0x762402[1] ^ 15871) & Math.imul(2, _0x762402[1] & 15871)) | 0) - 39655 | 0) | _0x1b85c9[((_0x762402[1] ^ 2405 ^ Math.imul(2, _0x762402[1] & 2405)) + Math.imul(2, (_0x762402[1] ^ 2405) & Math.imul(2, _0x762402[1] & 2405)) | 0) - 26203 | 0] << (((_0x762402[1] ^ ((-6111 | 1) + (-6111 & 1) | 0)) + Math.imul(2, _0x762402[1] & (-6110 | 0)) | 0) - 17682 | 0) | _0x1b85c9[((2527 | _0x762402[0]) - ~(~_0x762402[0] | -2528) | 0) - 3643 | 0]) >>> 0;
    const _0x35caa1 = new Uint8Array(_0x1b85c9.length - (~(~(_0x762402[0] | 12920) | ~~(_0x762402[0] & 12920)) - 13717 | 0));
    for (let _0xa6cd13 = 0; _0xa6cd13 < _0x35caa1.length; _0xa6cd13++) {
        _0x35caa1[_0xa6cd13] = (_0x1b85c9[_0xa6cd13 + (((16237 | _0x762402[0]) - ~(~_0x762402[0] | -16238) | 0) - 14472 | 0)] ^ (((((((5574 ^ _0x762402[2]) + Math.imul(5574 & 1, 5574 & 1) | 0) + (~(~_0x762402[2] | -5575) - (5574 & 1) | 0) | 0) + Math.imul(_0x762402[2] & 2, _0x762402[2] & 2) | 0) + (~(~_0x762402[2] | (-5575 | 0)) - Math.imul(2, _0x762402[2] & 2) | 0) | 0) - 15323 | 0) + Math.imul(_0xa6cd13, (Math.imul(2, _0x762402[2] | (-10934 | 0)) - (_0x762402[2] ^ (-10934 | 0)) | 0) + 996 | 0) ^ _0xc2e084)) & (((_0x762402[2] ^ ((-7706 | 1) + (-7706 & 1) | 0)) + Math.imul(2, _0x762402[2] & (-7705 | 0)) | 0) - 2005 | 0);
    }
    let _0x8fdb55 = (-1093017651 & (((3307643378 ^ 2042571827) + Math.imul(2042571827 & 1, 2042571827 & 1) | 0) + ((3307643378 & 2042571827) - (2042571827 & 1) | 0) | 0)) >>> 0;
    const _0x48bdb = (-430974995 & (((431012630 ^ 2042571827) + Math.imul(2042571827 & 1, 2042571827 & 1) | 0) + ((431012630 & 2042571827) - (2042571827 & 1) | 0) | 0)) >>> 0;
    for (let _0xa6cd13 = 0; _0xa6cd13 < _0x35caa1.length; _0xa6cd13++) {
        _0x8fdb55 ^= _0x35caa1[_0xa6cd13];
        _0x8fdb55 = Math.imul(_0x8fdb55, _0x48bdb);
    }
    if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && _0x8fdb55 >>> 0 !== _0x9e674e) {
        throw new Error(String.fromCharCode(((25 | 92) + (-1 - (((117 | 0) + Math.imul(117 | 0, 117 | 0) | 0) - ((92 | 25) + (Math.imul(67 | 0, 67 | 0) + Math.imul(4, Math.imul(92, 25)) | 0) | 0) | 0) | 0) | 0) - (92 | 25 | (-25 | 0)) | 0, ~(~(((44 | 0) + Math.imul(70 & 1, 70 & 1) | 0) - ((70 | -26) + (70 & 1) | 0) | 0) & -26), ((25 | 90) + (-1 - (((115 | 0) + Math.imul(115 | 0, 115 | 0) | 0) - ((90 | 25) + (Math.imul(65 | 0, 65 | 0) + Math.imul(4, Math.imul(90, 25)) | 0) | 0) | 0) | 0) | 0) - (90 | 25 | (-25 | 0)) | 0, ((81 | 25) + Math.imul(81 & 1, 1 & 81) | 0) + (~(Math.imul(2, 81 & 25 | 81 & 1) - (25 & 81 ^ ((82 | 0) - (81 | 1) | 0)) | 0) + 1 | 0) | 0, ((25 | 82) + (-1 - (((107 | 0) + Math.imul(107 | 0, 107 | 0) | 0) - ((82 | 25) + (Math.imul(57 | 0, 57 | 0) + Math.imul(4, Math.imul(82, 25)) | 0) | 0) | 0) | 0) | 0) - (82 | 25 | (-17 | 0)) | 0));
    }
    const _0xd78c1c = new WebAssembly.Instance(new WebAssembly.Module(_0x35caa1)).exports;
    if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && !_0xd78c1c.zd(_0xc2e084)) {
        throw new Error(String.fromCharCode(69, ((25 | 70) + (-1 - (((95 | 0) + Math.imul(95 | 0, 95 | 0) | 0) - ((70 | 25) + (Math.imul(45 | 0, 45 | 0) + Math.imul(4, Math.imul(70, 25)) | 0) | 0) | 0) | 0) | 0) - (70 | 25 | (-1 | 0)) | 0, -25 & (((90 ^ 25) + Math.imul(25 & 1, 25 & 1) | 0) + ((90 & 25) - (25 & 1) | 0) | 0), (25 | 81) - 17 | 0, ((82 | 25) + Math.imul(82 & 1, 1 & 82) | 0) + (~(Math.imul(2, 82 & 25 | 82 & 1) - (25 & 82 ^ ((83 | 0) - (82 | 1) | 0)) | 0) + 1 | 0) | 0));
    }
    _0x6d903d = _0xd78c1c;
    return _0xd78c1c;
}
var _0x1988ef;
function _0xc495a4(_0x14e168, _0xd40f23, _0x870cbb) {
    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && !_0x1988ef) {
        const _0xd78c1c = _0x812fb7();
        const _0xedbebb = new Uint8Array(_0xd78c1c.fi.buffer, 0, (((15321 | _0x762402[0]) ^ 15321 & _0x762402[0]) + Math.imul(2, (_0x762402[0] | 15321) & (_0x762402[0] & 15321)) | 0) - 16333 | 0);
        let _0x30bfe6 = (((860 | _0x762402[2]) ^ 860 & _0x762402[2]) + Math.imul(2, (_0x762402[2] | 860) & (_0x762402[2] & 860)) | 0) - 10821 | 0;
        const _0x74969b = () => {
            const _0x39e6a = _0xedbebb[_0x30bfe6] << (((_0x762402[0] ^ ((-1890 | 1) + (-1890 & 1) | 0)) + Math.imul(2, _0x762402[0] & (-1889 | 0)) | 0) - 120 | 0) | _0xedbebb[_0x30bfe6 + 1];
            _0x30bfe6 += ((_0x762402[2] ^ 15595 ^ Math.imul(2, _0x762402[2] & 15595)) + Math.imul(2, (_0x762402[2] ^ 15595) & Math.imul(2, _0x762402[2] & 15595)) | 0) - 25558 | 0;
            return _0x39e6a;
        };
        const _0xf7e17 = _0x74969b();
        const _0x6f9153 = Object.create(null);
        for (let _0xa6cd13 = 0; _0xa6cd13 < _0xf7e17; _0xa6cd13++) {
            const _0x1a39aa = _0x74969b();
            const _0xb277ad = _0x74969b();
            const _0xe9dc822 = _0x74969b();
            _0x6f9153[_0x1a39aa] = [
                _0xb277ad,
                _0xe9dc822
            ];
        }
        const _0xb5653 = _0x74969b();
        const _0x928e912 = new Array(_0xb5653);
        const _0xc693c1 = new DataView(_0xedbebb.buffer, _0xedbebb.byteOffset, _0xedbebb.byteLength);
        const _0xdf9420 = typeof TextDecoder !== 'undefined' ? new TextDecoder() : null;
        for (let _0xa6cd13 = 0; _0xa6cd13 < _0xb5653; _0xa6cd13++) {
            const _0xb5cf57 = _0xedbebb[_0x30bfe6++];
            if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && _0xb5cf57 === 0) {
                _0x928e912[_0xa6cd13] = void 0;
            } else {
                if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xb5cf57 === 1) {
                    _0x928e912[_0xa6cd13] = null;
                } else {
                    if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xb5cf57 === ((Math.imul(2, _0x762402[0] | (-6781 | 0)) - (_0x762402[0] ^ (-6781 | 0)) | 0) + 4766 | 0)) {
                        _0x928e912[_0xa6cd13] = false;
                    } else {
                        if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xb5cf57 === (((_0x762402[1] ^ ((-13897 | 1) + (-13897 & 1) | 0)) + Math.imul(2, _0x762402[1] & (-13896 | 0)) | 0) - 9901 | 0)) {
                            _0x928e912[_0xa6cd13] = true;
                        } else {
                            if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xb5cf57 === ((Math.imul(2, _0x762402[1] | (-15216 | 0)) - (_0x762402[1] ^ (-15216 | 0)) | 0) - 8580 | 0)) {
                                _0x928e912[_0xa6cd13] = _0xc693c1.getFloat64(_0x30bfe6, false);
                                _0x30bfe6 += ((_0x762402[1] ^ ((-6841 | 1) + (-6841 & 1) | 0)) + Math.imul(2, _0x762402[1] & (-6840 | 0)) | 0) - 16952 | 0;
                            } else {
                                if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xb5cf57 === (((_0x762402[0] ^ ((-12235 | 1) + (-12235 & 1) | 0)) + Math.imul(2, _0x762402[0] & (-12234 | 0)) | 0) + 10222 | 0)) {
                                    const _0xab0ff8 = _0x74969b();
                                    const _0x54145d = _0xedbebb.subarray(_0x30bfe6, _0x30bfe6 + _0xab0ff8);
                                    _0x30bfe6 += _0xab0ff8;
                                    _0x928e912[_0xa6cd13] = _0xdf9420 ? _0xdf9420.decode(_0x54145d) : Buffer.from(_0x54145d).toString(String.fromCharCode((52 | 65) - 0 | 0, ((52 | 64) + (-1 - (((116 | 0) + Math.imul(116 | 0, 116 | 0) | 0) - ((64 | 52) + (Math.imul(12 | 0, 12 | 0) + Math.imul(4, Math.imul(64, 52)) | 0) | 0) | 0) | 0) | 0) - (64 | 52 | (-1 | 0)) | 0, 102, (52 | 12) - 4 | 0));
                                }
                            }
                        }
                    }
                }
            }
        }
        const _0x4f025d = _0x74969b();
        const _0x4096552 = _0xedbebb.subarray(_0x30bfe6, _0x30bfe6 + _0x4f025d);
        _0x1988ef = [
            _0x6f9153,
            _0x928e912,
            _0x4096552,
            _0xd78c1c.ay
        ];
    }
    const _0x27c1b1 = _0x1988ef[0][_0x14e168];
    if (((_0x6afd84 | 1) & 1) === 1 && !_0x27c1b1) {
        throw new Error(String.fromCharCode(((75 | 14) + (-1 - (((89 | 0) + Math.imul(89 | 0, 89 | 0) | 0) - ((14 | 75) + (Math.imul(-61 | 0, -61 | 0) + Math.imul(4, Math.imul(14, 75)) | 0) | 0) | 0) | 0) | 0) - (14 | 75 | (-11 | 0)) | 0, -1 & (((20 ^ 75) + Math.imul(75 & 1, 75 & 1) | 0) + ((20 & 75) - (75 & 1) | 0) | 0), -1 & (((4 ^ 75) + Math.imul(75 & 1, 75 & 1) | 0) + ((4 & 75) - (75 & 1) | 0) | 0), ((27 | 75) + Math.imul(27 & 1, 1 & 27) | 0) + (~(Math.imul(2, 27 & 75 | 27 & 1) - (75 & 27 ^ ((28 | 0) - (27 | 1) | 0)) | 0) + 1 | 0) | 0));
    }
    const _0x928e91 = _0x1988ef[1];
    const _0x409655 = _0x1988ef[(((_0x762402[2] | 2786) + Math.imul(_0x762402[2] & 1, 1 & _0x762402[2]) | 0) + (~(Math.imul(2, _0x762402[2] & 2786 | _0x762402[2] & 1) - (2786 & _0x762402[2] ^ ((_0x762402[2] + 1 | 0) - (_0x762402[2] | 1) | 0)) | 0) + 1 | 0) | 0) - 11277 | 0];
    const _0xfc2b14 = _0x1988ef[(((1880 | _0x762402[0]) ^ 1880 & _0x762402[0]) + Math.imul(2, (_0x762402[0] | 1880) & (_0x762402[0] & 1880)) | 0) - 3894 | 0];
    const _0xe9dc82 = _0x27c1b1[1];
    const _0xd00194 = new Array(_0xe9dc82);
    for (let _0xa6cd13 = 0; _0xa6cd13 < _0x870cbb.length && _0xa6cd13 < _0xe9dc82; _0xa6cd13++) {
        _0xd00194[_0xa6cd13] = _0x870cbb[_0xa6cd13];
    }
    const _0x5af25 = [];
    const _0xd1a39f = [];
    let _0xd067eb = _0x27c1b1[0];
    const _0x7174c = () => {
        const _0x39e6a = _0x409655[_0xd067eb] << ((((12321 | _0x762402[0]) + (-1 - (((_0x762402[0] + 12321 | 0) + Math.imul(_0x762402[0] + 12321 | 0, _0x762402[0] + 12321 | 0) | 0) - ((_0x762402[0] | 12321) + (Math.imul(_0x762402[0] - 12321 | 0, _0x762402[0] - 12321 | 0) + Math.imul(4, Math.imul(_0x762402[0], 12321)) | 0) | 0) | 0) | 0) | 0) - (_0x762402[0] | 12321 | (-1 - ~(~_0x762402[0] | -12322) | 0)) | 0) - 14264 | 0) | _0x409655[_0xd067eb + 1];
        _0xd067eb += ((_0x762402[1] ^ 13709 ^ Math.imul(2, _0x762402[1] & 13709)) + Math.imul(2, (_0x762402[1] ^ 13709) & Math.imul(2, _0x762402[1] & 13709)) | 0) - 37507 | 0;
        return _0x39e6a;
    };
    const _0x866a4a = (_0x8f1f27, _0xad8938, _0xee3f4f) => {
        let _0xeb4991;
        switch (_0x8f1f27) {
        case 32:
            _0xeb4991 = _0xad8938 === _0xee3f4f;
            break;
        case 23:
            _0xeb4991 = _0xad8938 < _0xee3f4f;
            break;
        case 16:
            _0xeb4991 = _0xad8938 >= _0xee3f4f;
            break;
        case 24:
            _0xeb4991 = _0xad8938 - _0xee3f4f;
            break;
        case 31:
            _0xeb4991 = _0xad8938 & _0xee3f4f;
            break;
        case 17:
            _0xeb4991 = _0xad8938 % _0xee3f4f;
            break;
        case 11:
            _0xeb4991 = _0xad8938 <= _0xee3f4f;
            break;
        case 15:
            _0xeb4991 = _0xad8938 / _0xee3f4f;
            break;
        case 14:
            _0xeb4991 = _0xad8938 | _0xee3f4f;
            break;
        case 30:
            _0xeb4991 = ((_0xad8938 | 0 | (_0xee3f4f | 0)) + Math.imul((_0xad8938 | 0) & 1, 1 & (_0xad8938 | 0)) | 0) + (~(Math.imul(2, (_0xad8938 | 0) & (_0xee3f4f | 0) | (_0xad8938 | 0) & 1) - ((_0xee3f4f | 0) & (_0xad8938 | 0) ^ (((_0xad8938 | 0) + 1 | 0) - (_0xad8938 | 0 | 1) | 0)) | 0) + 1 | 0) | 0;
            break;
        case 20:
            _0xeb4991 = _0xad8938 << _0xee3f4f;
            break;
        case 27:
            _0xeb4991 = _0xad8938 == _0xee3f4f;
            break;
        case 13:
            _0xeb4991 = _0xad8938 instanceof _0xee3f4f;
            break;
        case 18:
            _0xeb4991 = _0xad8938 ** _0xee3f4f;
            break;
        case 21:
            _0xeb4991 = _0xad8938 in _0xee3f4f;
            break;
        case 12:
            _0xeb4991 = _0xad8938 !== _0xee3f4f;
            break;
        case 26:
            _0xeb4991 = _0xad8938 >> _0xee3f4f;
            break;
        case 29:
            _0xeb4991 = _0xad8938 != _0xee3f4f;
            break;
        case 19:
            _0xeb4991 = _0xad8938 * _0xee3f4f;
            break;
        case 28:
            _0xeb4991 = _0xad8938 >>> _0xee3f4f;
            break;
        case 25:
            _0xeb4991 = _0xad8938 > _0xee3f4f;
            break;
        case 22:
            _0xeb4991 = _0xad8938 + _0xee3f4f;
            break;
        }
        return _0xeb4991;
    };
    while (_0xd067eb < _0x409655.length) {
        try {
            const _0xa2fabd = _0xfc2b14(_0x409655[_0xd067eb], _0xd067eb);
            _0xd067eb++;
            switch (_0xa2fabd) {
            case 127: {
                    _0x5af25.push(null);
                    break;
                }
            case 162: {
                    const _0x235ed9 = _0x7174c();
                    _0x5af25[_0x5af25.length] = _0x928e91[_0x235ed9];
                    break;
                }
            case 102: {
                    _0x5af25.push(_0xd40f23[_0x7174c()][0]());
                    break;
                }
            case 244: {
                    const _0x235ed9 = _0x7174c();
                    const _0x8f1f27 = _0x409655[_0xd067eb++];
                    const _0x640842 = _0x7174c();
                    _0x5af25.push(_0x866a4a(_0x8f1f27, _0xd00194[_0x235ed9], _0xd00194[_0x640842]));
                    break;
                }
            case 126: {
                    const _0x92583c = _0x5af25.pop();
                    const _0xa3f747 = _0x5af25.pop();
                    _0x5af25[_0x5af25.length] = _0xa3f747[_0x92583c];
                    break;
                }
            case 155: {
                    const _0x48bdb = _0x7174c();
                    const _0xab86d6 = new Array(_0x48bdb);
                    for (let _0xa6cd13 = _0x48bdb - 1; _0xa6cd13 >= 0; _0xa6cd13--) {
                        _0xab86d6[_0xa6cd13] = _0x5af25.pop();
                    }
                    const _0x92583c = _0x5af25.pop();
                    const _0xa3f747 = _0x5af25.pop();
                    _0x5af25.push(_0xa3f747[_0x92583c].apply(_0xa3f747, _0xab86d6));
                    break;
                }
            case 128: {
                    _0x5af25.push(void 0);
                    break;
                }
            case 109: {
                    _0xd067eb = _0x7174c();
                    break;
                }
            case 37: {
                    const _0xddcd84 = _0x7174c();
                    if (((_0x6afd84 | 1) & 1) === 1 && !_0x5af25.pop()) {
                        _0xd067eb = _0xddcd84;
                    }
                    break;
                }
            case 51: {
                    _0xd00194[_0x7174c()] = _0x5af25.pop();
                    break;
                }
            case 13: {
                    _0x5af25.push(_0xd00194[_0x7174c()]);
                    break;
                }
            case 198: {
                    _0x5af25.push(true);
                    break;
                }
            case 84: {
                    const _0xddcd84 = _0x7174c();
                    _0xd067eb = _0xddcd84 | 0;
                    break;
                }
            case 87: {
                    _0xd00194[_0x7174c()] = _0x5af25[_0x5af25.length - 1];
                    break;
                }
            case 85: {
                    const _0x235ed9 = _0x7174c();
                    _0x5af25[_0x5af25.length] = _0xd00194[_0x235ed9];
                    break;
                }
            case 49: {
                    const _0x48bdb = _0x7174c();
                    const _0xab86d6 = new Array(_0x48bdb);
                    for (let _0xa6cd13 = _0x48bdb - 1; _0xa6cd13 >= 0; _0xa6cd13--) {
                        _0xab86d6[_0xa6cd13] = _0x5af25.pop();
                    }
                    const _0xf5534d = _0x5af25.pop();
                    _0x5af25.push(_0xf5534d.apply(void 0, _0xab86d6));
                    break;
                }
            case 153: {
                    const _0x235ed9 = _0x7174c();
                    const _0x8f1f27 = _0x409655[_0xd067eb++];
                    const _0x640842 = _0x7174c();
                    _0x5af25[_0x5af25.length] = _0x866a4a(_0x8f1f27, _0xd00194[_0x235ed9], _0x928e91[_0x640842]);
                    break;
                }
            case 191: {
                    const _0xee3f4f = _0x5af25.pop();
                    const _0x8f1f27 = _0x409655[_0xd067eb++];
                    const _0xad8938 = _0x5af25.pop();
                    _0x5af25[_0x5af25.length] = _0x866a4a(_0x8f1f27, _0xad8938, _0xee3f4f);
                    break;
                }
            case 36: {
                    const _0x235ed9 = _0x7174c();
                    const _0x39e6a = _0x5af25.pop();
                    _0x5af25.push(_0x39e6a);
                    _0xd00194[_0x235ed9] = _0x39e6a;
                    break;
                }
            case 211: {
                    _0x5af25.push(_0x928e91[_0x7174c()]);
                    break;
                }
            case 64: {
                    const _0xddcd84 = _0x7174c();
                    const _0x39e6a = _0x5af25.pop();
                    if ((_0x6afd84 * (_0x6afd84 + 1) & 1) === 0 && _0x39e6a !== null && _0x39e6a !== void 0) {
                        _0xd067eb = _0xddcd84;
                    }
                    break;
                }
            case 39: {
                    const _0xddcd84 = _0x7174c();
                    if (((_0x6afd84 | 1) & 1) === 1 && _0x5af25.pop()) {
                        _0xd067eb = _0xddcd84;
                    }
                    break;
                }
            case 59: {
                    _0xd1a39f.pop();
                    break;
                }
            case 180: {
                    _0x5af25.push(_0x5af25[_0x5af25.length - 1]);
                    break;
                }
            case 202: {
                    const _0x235ed9 = _0x7174c();
                    const _0xddcd84 = _0x7174c();
                    if ((7 * (_0x6afd84 * _0x6afd84) - 1) % 7 !== 0 && !_0xd00194[_0x235ed9]) {
                        _0xd067eb = _0xddcd84;
                    }
                    break;
                }
            case 195: {
                    _0x5af25.push(false);
                    break;
                }
            case 122: {
                    return _0x5af25.pop();
                }
            case 75: {
                    const _0x48bdb = _0x7174c();
                    const _0xab86d6 = _0x5af25.splice(_0x5af25.length - _0x48bdb, _0x48bdb);
                    const _0x92583c = _0x5af25.pop();
                    const _0xa3f747 = _0x5af25.pop();
                    _0x5af25[_0x5af25.length] = _0xa3f747[_0x92583c].apply(_0xa3f747, _0xab86d6);
                    break;
                }
            case 145: {
                    const _0x8f1f27 = _0x409655[_0xd067eb++];
                    const _0xee3f4f = _0x5af25.pop();
                    const _0xad8938 = _0x5af25.pop();
                    _0x5af25.push(_0x866a4a(_0x8f1f27, _0xad8938, _0xee3f4f));
                    break;
                }
            case 186: {
                    _0x5af25.pop();
                    break;
                }
            case 170: {
                    const _0x48bdb = _0x7174c();
                    const _0xab86d6 = new Array(_0x48bdb);
                    for (let _0xa6cd13 = _0x48bdb - 1; _0xa6cd13 >= 0; _0xa6cd13--) {
                        _0xab86d6[_0xa6cd13] = _0x5af25.pop();
                    }
                    _0x5af25.push(_0xab86d6);
                    break;
                }
            case 111: {
                    const _0x8f1f27 = _0x409655[_0xd067eb++];
                    const _0xad8938 = _0x5af25.pop();
                    let _0xeb4991;
                    switch (_0x8f1f27) {
                    case 5:
                        _0xeb4991 = typeof _0xad8938;
                        break;
                    case 9:
                        _0xeb4991 = !_0xad8938;
                        break;
                    case 7:
                        _0xeb4991 = +_0xad8938;
                        break;
                    case 10:
                        _0xeb4991 = void _0xad8938;
                        break;
                    case 6:
                        _0xeb4991 = ~_0xad8938;
                        break;
                    case 8:
                        _0xeb4991 = -_0xad8938;
                        break;
                    }
                    _0x5af25.push(_0xeb4991);
                    break;
                }
            case 199: {
                    const _0x39e6a = _0x5af25.pop();
                    const _0x92583c = _0x5af25.pop();
                    const _0xa3f747 = _0x5af25.pop();
                    ;
                    _0x5af25.push(_0x39e6a);
                    break;
                }
            case 70: {
                    const _0xddcd84 = _0x7174c();
                    const _0x39e6a = _0x5af25.pop();
                    _0xd067eb = _0x39e6a ? _0xd067eb : _0xddcd84;
                    break;
                }
            case 214: {
                    const _0x235ed9 = _0x7174c();
                    const _0x8f1f27 = _0x409655[_0xd067eb++];
                    _0xd00194[_0x235ed9] = _0x8f1f27 === 1 ? _0xd00194[_0x235ed9] + 1 : _0xd00194[_0x235ed9] - 1;
                    break;
                }
            case 144: {
                    _0xd1a39f.push([
                        _0x7174c(),
                        _0x5af25.length
                    ]);
                    break;
                }
            case 14: {
                    throw _0x5af25.pop();
                }
            case 208: {
                    const _0x92583c = _0x5af25.pop();
                    const _0xa3f747 = _0x5af25.pop();
                    _0x5af25.push(_0xa3f747[_0x92583c]);
                    break;
                }
            case 76: {
                    const _0x48bdb = _0x7174c();
                    const _0xab86d6 = new Array(_0x48bdb);
                    for (let _0xa6cd13 = _0x48bdb - 1; _0xa6cd13 >= 0; _0xa6cd13--) {
                        _0xab86d6[_0xa6cd13] = _0x5af25.pop();
                    }
                    const _0xf5534d = _0x5af25.pop();
                    _0x5af25.push(new _0xf5534d(..._0xab86d6));
                    break;
                }
            case 123: {
                    const _0x48bdb = _0x7174c();
                    const _0xab86d6 = _0x5af25.splice(_0x5af25.length - _0x48bdb, _0x48bdb);
                    const _0xf5534d = _0x5af25.pop();
                    _0x5af25.push(_0xf5534d.apply(void 0, _0xab86d6));
                    break;
                }
            case 158: {
                    const _0x48bdb = _0x7174c();
                    const _0xa3f747 = { _0x92583c: _0x39e6a };
                    const _0xab86d6 = new Array(_0x48bdb);
                    for (let _0xa6cd13 = _0x48bdb - 1; _0xa6cd13 >= 0; _0xa6cd13--) {
                        const _0x39e6a = _0x5af25.pop();
                        const _0x92583c = _0x5af25.pop();
                        _0xab86d6[_0xa6cd13] = [
                            _0x92583c,
                            _0x39e6a
                        ];
                    }
                    for (let _0xa6cd13 = 0; _0xa6cd13 < _0x48bdb; _0xa6cd13++) {
                        _0xa3f747[_0xab86d6[_0xa6cd13][0]] = _0xab86d6[_0xa6cd13][1];
                    }
                    _0x5af25.push(_0xa3f747);
                    break;
                }
            case 143: {
                    _0xd40f23[_0x7174c()][1](_0x5af25[_0x5af25.length - 1]);
                    break;
                }
            default:
                throw new Error(String.fromCharCode((75 | 14) - ~(~14 | ~75) | 0, ((20 | 75) + Math.imul(20 & 1, 1 & 20) | 0) + (~(Math.imul(2, 20 & 75 | 20 & 1) - (75 & 20 ^ ((21 | 0) - (20 | 1) | 0)) | 0) + 1 | 0) | 0, ~(4 & 75) & (((4 ^ 75) + Math.imul(75 & 1, 75 & 1) | 0) + ((4 & 75) - (75 & 1) | 0) | 0), ~(~(((102 | 0) + Math.imul(27 & 1, 27 & 1) | 0) - ((27 | ~75) + (27 & 1) | 0) | 0) & ~~(~~27 | ~75))));
            }
        } catch (_0xe02233) {
            if (_0x6afd84 * (_0x6afd84 + 1) * (_0x6afd84 + 2) % 6 === 0 && _0xd1a39f.length > 0) {
                const _0x564ebd = _0xd1a39f.pop();
                _0x5af25.length = _0x564ebd[1];
                _0x5af25.push(_0xe02233);
                _0xd067eb = _0x564ebd[0];
            } else {
                throw _0xe02233;
            }
        }
    }
    return void 0;
}
function _0x569e51() {
    return _0xc495a4(46966, [], []);
}
function _0xedd642(_0x707582) {
    return _0xc495a4(12291, [
        [() => _0x569e51],
        [() => THREE]
    ], [_0x707582]);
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