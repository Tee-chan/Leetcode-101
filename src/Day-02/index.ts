// Rotate String: Given two strings s and goal, return true if and only if s can become goal after some number of shifts on s. A shift on s consists of moving the leftmost character of s to the rightmost position.
// Nested loop - Brute force: O(n^2) time complexity, O(1) space complexity

// var rotateString = function(s, goal) {
//     if (s.length !== goal.length) return false;
//     for(let i = 0; i < s.length; i++){
//         s = s.slice(1) + s[0]
//         if(s === goal){
//             return true
//         }
//     }
//     return false
// }

// Optimized solution: O(n) time complexity, O(1) space complexity
function rotateString(s: string, goal: string): boolean {
    if (s.length !== goal.length) return false;
    for(let i = 0; i < s.length; i++){
        s = s.slice(1) + s[0]
        if(s === goal){
            return true
        }
    }
    return false
}
console.log(rotateString("abcde", "aebcd")) 
console.log(rotateString("abcde", "abced")) 