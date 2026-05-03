
// Two Sum: Given an array of integers, return indices of the two numbers such that they add up to a specific target. You may assume that each input would have exactly one solution, and you may not use the same element twice.
// 2D-array(an array of an array)

// Nested loop - Brute force: O(n^2) time complexity, O(1) space complexity
// var twoSum = function(nums, target) {
//     for (let i = 0; i < nums.length; i++) {
//         for (let j = i + 1; j < nums.length; j++) {

//             if (nums[i] + nums[j] === target) {
//                 return [i, j]; 
//             }
//         }
//     }
// };

// TwoPointer pattern: O(n log n) time complexity, O(n) space complexity
// var twoSum = function(nums, target) {
// const arr = []

// for (let i =0; i < nums.length; i++)                                                                            
// console.log(arr)

//  arr.sort ((i, j) => i[0] - j[0])

//     let left = 0;
//     let right = nums.length - 1;

//     while (left < right) {
//         const currentSum = arr[left][0] + arr[right][0];

//         if (currentSum === target) {
//             return [arr[left][1], arr[right][1]]; 
//         } else if (currentSum < target) {
//             left++;
//         } else {
//             right--; 
//         }
//     }
//     return [];
// };

var twoSum = function (nums: number[], target: number): number[] {
    let arr: number[][] = []

    for (let i: number = 0; i < nums.length; i++) {
        arr.push([nums[i]!, i])
        // console.log(arr[i]![0])
        //2D before sort:  [
        //  [ 7, 0 ], 
        // [ 12, 1 ],
        //  [ 15, 2 ],
        //  [ 2, 3 ], 
        // [ 4, 4 ]
        //  ]
    }
    // sort by value 
    arr.sort((i, j) => i[0]! - j[0]!)
    //2D after sort:  [ 
    // [ 2, 3 ], 
    // [ 4, 4 ], 
    // [ 7, 0 ], 
    // [ 12, 1 ], 
    // [ 15, 2 ]
    //  ]

    //  Get the index position of these arrays 
    let left: number = 0;
    let right: number = nums.length - 1;

     // stops when pointers meet in the middle
    while (left < right) {    
        // grabs value for sum, ignoring index
        const currentSum = arr[left]![0]! + arr[right]![0]!;
        if (currentSum === target) {
       // grabs value's indexes if there is a match
            return [arr[left]![1]!, arr[right]![1]!]; 
        } else if (currentSum < target) {
            left++; // mone left forward 
        } else {
            right--; // move right backward
        }
    }
    return [];
};

console.log(twoSum([7, 12, 15, 2, 4], 9))

// come back and refactor to o(n): Space and time complexity, when you learn hash maps 