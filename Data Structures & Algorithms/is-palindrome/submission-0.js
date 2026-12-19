class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let string = s.toLowerCase().replace(/[^a-z0-9]/g, "");

        let left;
        let right;
        for (let i = 0; i < string.length; i++) {
            left = string[i];
            right = string[string.length - 1 - i];
            if (left !== right) return false;
        }
        return true;
    }
}
