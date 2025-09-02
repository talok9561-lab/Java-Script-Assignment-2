// Q1. Find the Product
function Find_Prod(arr) {
  let product = 1;
  for (let num of arr) {
    product *= num;
  }
  return product;
}

// Q2. Find the Sum
function Find_Sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

// Q3. Count Occurrences
function findCount(arr, K) {
  let count = 0;
  for (let num of arr) {
    if (num === K) count++;
  }
  return count;
}

// Q4. Even Odd
function findEvenOdd(arr) {
  let evenSum = 0, oddSum = 0;
  for (let num of arr) {
    if (num % 2 === 0) evenSum += num;
    else oddSum += num;
  }
  return [evenSum, oddSum];
}

// Q5. Find whether the number is present or not
function Find_Num(arr, M) {
  return arr.includes(M) ? "YES" : "NO";
}

// Q6. Higher Age
function highAge(arr) {
  return arr.filter(age => age >= 18);
}

// Q7. Increment the Array Elements
function Inc_Arr(arr) {
  return arr.map(x => x + 1);
}

// Q8. Pass or Fail
function isAllPass(arr) {
  for (let marks of arr) {
    if (marks < 32) return "NO";
  }
  return "YES";
}

// Q9. Unique Color Shirt
function uniqueShirts(arr) {
  let freq = {};
  for (let color of arr) {
    freq[color] = (freq[color] || 0) + 1;
  }
  let uniqueCount = 0;
  for (let key in freq) {
    if (freq[key] === 1) uniqueCount++;
  }
  return uniqueCount;
}

// Q10. Min and Max
function Min_Max(arr) {
  let min = Math.min(...arr);
  let max = Math.max(...arr);
  return [min, max];
}

// -------------------
// Example Usage:
// -------------------
console.log("Q1:", Find_Prod([1,2,3,4,5]));          // 120
console.log("Q2:", Find_Sum([1,2,3,4,5]));           // 15
console.log("Q3:", findCount([3,3,1,2], 3));         // 2
console.log("Q4:", findEvenOdd([1,2,3,4,5,6,7]));    // [12, 16]
console.log("Q5:", Find_Num([1,2,3,4,5], 2));        // YES
console.log("Q6:", highAge([11,23,3,45,72,68]));     // [23,45,72,68]
console.log("Q7:", Inc_Arr([1,2,3,4,5]));            // [2,3,4,5,6]
console.log("Q8:", isAllPass([13,89,45,98,67,45,54])); // NO
console.log("Q9:", uniqueShirts([3,2,4,1,2,3]));     // 2
console.log("Q10:", Min_Max([66,33,11,44,66,22,77])); // [11, 77]
