class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let arr = [];
        for (let i = 0; i < numbers.length; i++) {
            for (let j = i + 1; j < numbers.length; j++) {
                let left = numbers[i];
                let right = numbers[j];
                if (left + right === target) {
                    arr.push(i + 1, j + 1);
                }
            }
        }
        return arr;
    }
}
