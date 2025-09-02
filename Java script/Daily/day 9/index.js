// Do while
let i  = 1;
do {
    console.log("Hello" ,i);
    i++
} while (i <= 10);


// find the total no of even and odd 
// let arr = [4,3,4,5,6,7,0]

// let even = 0;

// let odd = 0;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 == 0) {
// even++;
//     } else {
//         odd++;
//     }

// }
// console.log(even);

// console.log(odd);


// find no of zeros and ones and find sum also

  let arr = [0,1,0,1,0,0,1,0,1,1,0,0,0,1,1,1,0,0,0];

let zeros = 0;
let ones = 0;
let sum = 0;

for (let num of arr) {
    if (num === 0) {
        zeros++;
    } else if (num === 1) {
        ones++;
    }
    sum += num; // since only 0 or 1, sum is just total ones
}

console.log("Number of Zeros:", zeros);
console.log("Number of Ones:", ones);
console.log("Sum of Elements:", sum);

    

    


