// function printNaturalNumbers(n) {
//     if (n < 0){
//         return;
//     }
//     console.log(n);
//     printNaturalNumbers(n - 1);

// }
// printNaturalNumbers(10);// 
// output:10,9,8,7,6,5,4,3,2,1
function printNaturalNumbersAscending(n) {
    if(n > 10){
        return;
    }
   
    console.log(n);
     printNaturalNumbersAscending(n + 1);
}
printNaturalNumbersAscending(1);
// Output:1,2,3,4,5,6,7,8,9,10

//----- find the sum of first naural numbers 
function sumOfNaturalNumbers(n) {
    if(n == 0){
        return 0;
    }
    return n + sumOfNaturalNumbers(n - 1);

}
let p =sumOfNaturalNumbers(5);
console.log("sum of first five natural numbers is: " + p); // output: 55
// sum(5)
// = 5 + sum(4)
// = 5 + 4 + sum(3)
// = 5 + 4 + 3 + sum(2)
// = 5 + 4 + 3 + 2 + sum(1)
// = 5 + 4 + 3 + 2 + 1 + sum(0)
// = 15
  
//===== factorial of a number using recursion
function factorial(n){
    if(n == 0 || n == 1){
        return 1;
    }
    return n * factorial(n - 1);

}
let q = factorial(5);
console.log("Factorial of 5 is: " + q); // output: 120

// 5.====power of number
function powerOfNumber(base, exponent){
    if(exponent == 0){
        return 1;
    }

    return base * powerOfNumber(base, exponent - 1);

}
let r = powerOfNumber(2 , 4);
console.log("2 raised to the power 4 is: " + r); // output: 16
power(2, 4)
// = 2 * power(2, 3)
// = 2 * 2 * power(2, 2)
// = 2 * 2 * 2 * power(2, 1)
// = 2 * 2 * 2 * 2 * power(2, 0)
// = 16