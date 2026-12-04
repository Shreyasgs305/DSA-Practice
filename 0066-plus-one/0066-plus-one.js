/**
 * @param {number[]} digits
 * @return {number[]}
 */
var plusOne = function(digits) {

     for (let i = digits.length - 1; i >= 0; i--) {

        if (digits[i] < 9) {
            digits[i]++;
            return digits;
        }

        digits[i] = 0;
    }

    let result = [1];

    for (let i = 1; i <= digits.length; i++) {
        result[i] = 0;
    }

    return result;
};