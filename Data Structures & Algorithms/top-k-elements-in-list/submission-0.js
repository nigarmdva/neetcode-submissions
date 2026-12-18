class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map();

        for (const num of nums) {
            if (!map.has(num)) {
                map.set(num, 1);
            } else map.set(num, map.get(num) + 1);
        }

        const values = Array.from(map.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, k)
            .map((item) => item[0]);
        return values;
    }
}
