export function romanToInteger(str) {
    let values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let digits = Object.keys(values);

    str = str.toUpperCase();
    let result = 0;

    for (let q = 0; q < str.length; ++q) {
        if (digits.indexOf(str[q]) < digits.indexOf(str[q + 1])) {
            result -= values[str[q]];
        } else {
            result += values[str[q]];
        }
    }
    return result;
}
