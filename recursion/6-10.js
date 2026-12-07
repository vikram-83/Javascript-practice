// sum of digits of 
// input- 1234
function sumOFDigits(n){
    if(n == 0){
        return 0;
    }
    let lastDigit = n % 10;
    let remainingNumber = Math.floor(n / 10);
    let p = sumOFDigits(remainingNumber);
    let sum = lastDigit + p;
    return sum;
}
let s = sumOFDigits(1234);
console.log("sum of digits of 1234 is: " + s); // output: 10
// sumDigits(1234)
// = 4 + sumDigits(123)
// = 4 + 3 + sumDigits(12)
// = 4 + 3 + 2 + sumDigits(1)
// = 4 + 3 + 2 + 1 + sumDigits(0)
// = 10

//7 .==== count the digits 
function countDigits(n){
    if(n == 0){
        return 0;
    }
    let remainingNumber = Math.floor(n / 10);
    return 1 + countDigits(remainingNumber);
}
let n = 12345;
console.log("count of digits in 12345 is: " + countDigits(n)); // output: 5

// loops in same program
function countDigitsUsingLoop(n){
    let count = 0;

    while(n > 0){
        n = Math.floor(n / 10);
        count++;
    }
    return count;
}
let h = countDigitsUsingLoop(12345);
console.log("count of digits in 12345 using loop is: " + h); // output: 5

// 8.==== reverse a number using recursion
// Write a C++ program to reverse a number using recursion.
// input- 1234 ,4321
function reverseNumber(n, rev = 0) {
     if (n == 0){
        return rev;
     }
     let lastDigit = n % 10;  // 4
     rev = rev * 10 +  lastDigit; // 0*10 + 4 = 4 , 4*10 + 3 =43, 43*10+2=432, 432*10+1=4321
     let remain = Math.floor(n / 10); // 123 , 12 , 1
     return reverseNumber(remain, rev);

}
let r = reverseNumber(1234);
console.log("reverse of 1234 is: " + r); // output: 4321

// palindrome number using recursion
function ispalindrome(n, rev = 0) {
    if(n == 0){
        return rev;
    }
    let lastdigit = n % 10;
    rev = rev * 10 + lastdigit;//0*10+1=1, 1*10+2=12, 12*10+3 =123, 123*10 + 2=1232, 1232*10+1=12321
    let remain = Math.floor(n / 10);
    let p = ispalindrome(remain, rev);
    return p;
}
let num = 12321; // madam
let reversedNum = ispalindrome(num);
if(num == reversedNum){
    console.log(num + " is a palindrome number");
}
else{
    console.log(num + " is not a palindrome number");
}

// 9.FIBONACCI Series using 
// Write a C++ program to print the Fibonacci series using recursion
// input - 7
// 0 , 1 ,1 ,2 ,3 , 5 , 8
function fibonacciSeries(n){
    if(n == 0){
        return 0;// if number is 0 then return 0
    }
    if(n == 1){
        return 1;
    }
    return fibonacciSeries(n - 1) + fibonacciSeries(n - 2);
    // if number not 0 or 1 then return sum of previous two numbers
}
let fib = 7;
console.log("Fibonacci series of " + fib + " is: ");
for(let i = 0; i < fib; i++){
    console.log(fibonacciSeries(i));
}