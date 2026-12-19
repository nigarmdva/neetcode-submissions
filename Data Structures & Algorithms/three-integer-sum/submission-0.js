class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let arr = [];
        const sortedNums = nums.sort((a, b) => a - b);
        console.log(sortedNums);
        for (let i = 0; i < sortedNums.length; i++) {
            let left = i + 1;
            let right = sortedNums.length - 1;

            while (left < right) {
                let sum = sortedNums[i] + sortedNums[left] + sortedNums[right];
                if (sum < 0) left++;
                else if (sum > 0) right--;
                else if (sum === 0) {
                    arr.push([sortedNums[i], sortedNums[left], sortedNums[right]]);
                }
            }
        }
        return arr;
    }
}
