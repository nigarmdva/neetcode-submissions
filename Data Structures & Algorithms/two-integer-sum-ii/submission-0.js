class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let arr = [];
        for (let i = 0; i < numbers.length; i++) {
            if (numbers[i] + numbers[i + 1] === target) {
                arr.push(i + 1, i + 2);
            }
        }
        return arr;
    }
}
