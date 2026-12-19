class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let arr = [];
        for (let i = 0; i < numbers.length; i++) {
            let left = numbers[i];
            let right = numbers[i + 1];
            if (left + right === target) {
                arr.push(i + 1, i + 2);
            }
            right++;
        }
        return arr;
    }
}
