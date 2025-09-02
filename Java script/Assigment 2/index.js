// Q1. Count Characters
function countCharacters(S) {
  let countA = 0, countD = 0;
  for (let i = 0; i < S.length; i++) {
    if (S[i] === 'A') countA++;
    if (S[i] === 'D') countD++;
  }
  return [countA, countD];
}

// Q2. Count the Heads
function Count_Head(S) {
  let freq = {};
  for (let ch of S) {
    freq[ch] = (freq[ch] || 0) + 1;
  }
  let keys = Object.keys(freq).sort();
  let result = "";
  for (let k of keys) {
    if (freq[k] > 1) result += k + freq[k];
  }
  return result;
}

// Q3. Count the Vowels
function Count_Vowel(S) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let ch of S) {
    if (vowels.includes(ch)) count++;
  }
  return count;
}

// Q4. Concatenate the Strings
function Concatenate_Strings(S1, S2) {
  return S1 + S2;
}

// Q5. Find Length (without length property)
function findLength(S) {
  let count = 0;
  for (let _ of S) count++;
  return count;
}

// Q6. Find the Winner
function Game_Winner(S) {
  let a = 0, d = 0;
  for (let ch of S) {
    if (ch === 'A') a++;
    else if (ch === 'D') d++;
  }
  if (a > d) return "Aditya";
  else if (d > a) return "Danish";
  else return "Draw";
}

// Q7. Join Strings
function joinStrings(S, P) {
  return S + P;
}

// Q8. Palindrome Check
function Plain_Check(S) {
  let rev = S.split("").reverse().join("");
  return (S === rev) ? "True" : "False";
}

// Q9. Reverse the String
function Reverse_String(S) {
  return S.split("").reverse().join("");
}

// Q10. Match the Strings
function String_Match(S1, S2) {
  return (S1 === S2) ? "YES" : "NO";
}

// Q11. String Replace
function Replace(S) {
  // Replace "You" with "Prepbytes"
  return S.replace(/You/g, "Prepbytes");
}

// Q12. Split the String
function Split_the_String(S) {
  return S.split(" ");
}

// Q13. Count Vowels and Consonants
function Count_Vowels(S) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let ch of S) {
    if (vowels.includes(ch)) count++;
  }
  return count;
}

function Count_Consonants(S) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let ch of S) {
    if (/[a-zA-Z]/.test(ch) && !vowels.includes(ch)) count++;
  }
  return count;
}
console.log(countCharacters("AbaDd")); // [1,1]
console.log(Count_Head("prepbytes")); // e2p2
console.log(Count_Vowel("Prepbytes")); // 2
console.log(Concatenate_Strings("Prep","bytes")); // Prepbytes
console.log(findLength("CeDqe")); // 5
console.log(Game_Winner("ADDAAADDDDD")); // Danish
console.log(joinStrings("PrepBytes","Technologies")); // PrepBytesTechnologies
console.log(Plain_Check("naman")); // True
console.log(Reverse_String("I am utkarsh raj")); // jar hsraktu ma I
console.log(String_Match("Prepbytes","Prepbytes")); // YES
console.log(Replace("Hi, I am You. You Prepbytes")); // Hi, I am Prepbytes. Prepbytes Prepbytes
console.log(Split_the_String("I am utkarsh raj")); // [ 'I', 'am', 'utkarsh', 'raj' ]
console.log(Count_Vowels("Prepbytes"), Count_Consonants("Prepbytes")); // 2 7


