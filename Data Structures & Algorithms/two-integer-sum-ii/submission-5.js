class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let arr = [];
        let left = 0;
        let right = numbers.length - 1;
        while (left < right) {
            let sum = numbers[left] + numbers[right];
            if (sum < target) left++;
            if (target < sum) right--;
            if (target === sum) {
                arr.push(left + 1, right + 1);
                break;
            }
        }
        return arr;
    }
}
