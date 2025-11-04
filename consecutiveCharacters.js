/*The power of the string is the maximum length of a non-empty substring that contains only one unique character.

Given a string s, return the power of s.*/
class Solution{
    consecutiveChar(s){
        let maxLength = 0;
        let maxCount = 1;

        for(let i=0; i < s.length; i++){
            if(s[i] === s[i + 1]){
                maxCount += 1;
            }
            else{
                maxLength = Math.max(maxLength, maxCount);
                maxCount = 1;
            }

        }
        maxLength = Math.max(maxLength, maxCount);
        return maxLength;
    }
}

const sol = new Solution();
console.log(sol.consecutiveChar("leetcode"));
console.log(sol.consecutiveChar("abbcccddddeeeeedcba"));