"use strict";

function getExpression(num) {
    if (num === 1) return 1;

    if (num < 1 || typeof num !== 'number' || Number.isNaN(num)) return null;

    if (num % 3 === 0) {
        let result = getExpression(num / 3);
        if (result !== null) {
            return `(${result} * 3)`;
        }
    }

    let result = getExpression(num - 5);
    if (result !== null) {
        return `(${result} + 5)`;
    }

    return null;
}

console.log(getExpression(18));
