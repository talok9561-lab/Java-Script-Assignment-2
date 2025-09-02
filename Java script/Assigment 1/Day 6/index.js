// Q1.Find Grades
function findGrades(M) {
  let grade;
  switch (true) {
    case (M <= 10):
      grade = "E";
      break;
    case (M <= 20):
      grade = "D";
      break;
    case (M <= 30):
      grade = "C";
      break;
    case (M <= 40):
      grade = "B";
      break;
    case (M <= 50):
      grade = "A";
      break;
  }
  return grade;
}

// Example:
console.log(findGrades(1));  // Output: E

// Q2.Get Value

function getvalue (c) {
let value;
switch (c) {
    case 'p':
        case 'p':
            value  = "prepbytes";
            break ;
            case 'z':
                case 'z':
                    value = "Zenith";
                    break;
                case 'E':
               case 'e':
              value = "Expert Coder"
              break;
              case 'D':
              case 'd':
                value = "Data Structure";
                break ;
        
}
return value;
}
// example:
console.log(getvalue('E'));

// Q3.Find Maximum out of Three

function Max_out_of_three(A, B, C) {
  if (A === B && B === C) {
    return -1;
  } else {
    return Math.max(A, B, C);
  }
}

// Example:
console.log(Max_out_of_three(2, 5, 4));
console.log(Max_out_of_three(7, 7, 7,));

// Q4. Second Smallest

function findSndSmallest(X, Y, Z) {
    let arr = [X, Y, Z ];
    arr .sort((a,b)=> a-b );
 return arr [1];
}
// Example:
console.log(findSndSmallest(2, 9, 23));

// Q5. Triangle Check

function Triangle_check(A, B, C) {
    if (A + B + C !== 180) {
        return "Not a valid triangle";
    }
    if (A < 90 && B < 90 && C < 90) { 
        return "acute";
} else {
    return "obtuse";
 }
}

// Example:
console.log(Triangle_Check(60, 100 , 20));
console.log(Triangle_Check(60 , 60 , 60));


