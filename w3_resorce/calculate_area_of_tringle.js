// \[
// s = \frac{a+b+c}/{2}
// \]

// \[
// Area = \sqrt{s(s-a)(s-b)(s-c)}
// \]
let a = 5;
let b = 6;
let c = 7;

let s =(a+b+c)/2;

let area = Math.sqrt(s*(s-a)*(s-b)*(s-c));
console.log(area);