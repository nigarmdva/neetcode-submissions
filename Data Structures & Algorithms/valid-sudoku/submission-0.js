class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        for (const row of board) {
            //1
            let map = new Map();
            for (let i = 0; i < row.length; i++) {
                if (row[i] === ".") continue;
                let key = row[i];
                if (!map.has(key)) {
                    map.set(key, 1);
                } else return false;
            }
        }

        for (let i = 0; i < board.length; i++) {
            let map = new Map();
            for (let j = 0; j < board.length; j++) {
                let key = board[j][i];
                if (key === ".") continue;
                if (!map.has(key)) {
                    map.set(key, 1);
                } else return false;
            }
        }
    }
}
