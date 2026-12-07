// • Sum of digits mein jab n == 0hota tha, toh hum 0return karte the (kyunki kisi bhi number mein 0jodne se answer nahi badalta).
// • Product of digits mein jab n == 0hoga, toh humein 1return karna hoga! (Kyunki agar aapne 0return kar diya, toh 0se multiply hokar poora answer 0ban jayega).
function productOfDigits(n) {
    if(n == 0){
        return 1;
    }
    let lastdigit = n % 10;
    let remain = Math.floor(n / 10);
    let product = lastdigit * productOfDigits(remain);
    return product;
}
let n = 1234;
 // output: 24
let ans = (n === 0) ? 1 : productOfDigits(n);
console.log("product of digits of 1234 is: " + productOfDigits(n));

// 2.==== Find the largest digit in a number using recursion.
// Input: 58321
// Output: 8
function largestDigit(n) {
    if(n == 0){
        return 0;
    }
}