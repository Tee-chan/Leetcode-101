//Frequency Counter pattern
// Nested loop - Brute force: O(n^2) time complexity, O(1) space complexity






// Uses hashmap with time and space complexity: O(n)
function same(arr1: number[], arr2: number[]): boolean {
    // console.log("lengths", arr1.length, arr2.length)
    
    // check if both arrays are of the same length, else cut the program
    if (arr1.length !== arr2.length) return false;
    // console.log("length check passed")

    // lets count frequencies of these numbers 
    // first, Build 'key: value' pair order to store frequency(how many times each value appears)
    let counter_for_arr1: Record<number, number> = {}
    let counter_for_arr2: Record<number, number> = {}

    // loop through each array and check for their value frequencies
    for (let val of arr1) {
        counter_for_arr1[val] = (counter_for_arr1[val] || 0) + 1
        console.log("counter1: ", counter_for_arr1)
    }
    for (let val of arr2) {
        counter_for_arr2[val] = (counter_for_arr2[val] || 0) + 1
        console.log("counter2: ", counter_for_arr2)
    }

    // comparing squares: making sure each key in counter_arr2 are squares of keys in counter_arr1
    // check if the squares existing are correct
    for (let key in counter_for_arr1) {
        if (!(Number(key) ** 2 in counter_for_arr2)) {
            return false;
        }
        console.log(arr2)
        // if squares does exist and is correct, make sure it has the same frequency values in counter_for_arr1
        if (counter_for_arr2[(Number(key) ** 2)] !== counter_for_arr1[key]) {
            return false;
        }
        console.log(counter_for_arr1)
    }
    return true;
}
console.log(same([2, 3, 6, 3, 8, 5, 2], [25, 9, 4, 64, 4, 9, 36]))
