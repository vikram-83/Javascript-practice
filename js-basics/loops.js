// let i = 0;
// for (i = 0; i < 10; i++) {
//     console.log(i);
// }

// let j = 0
// let aman = 50
// while (j != aman) {
//     j = j + 1 ;
//    console.log('step token ' + j)
// }

// do while
// pahle code ko run karega pir check karega 
// do {
//     j = j + 1;
//     console.log("step token" + j)
// }
// while(j <= aman)

    // step token 51
    
    


for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


let employee = {
    name: "Rahul",
    age: 23,
    salary: 35000,
    department: "IT"
};

let count = 0;

for (let key in employee) {
    count++;
}

console.log("Properties =", count);


let numbers = [10,20,30,40,50];
for(let num  of numbers){
    if(num === 30) {
        console.log("Number found");
        break;
    }
    console.log("checking", num);
}
//countinue
for(let i = 1; i <= 20; i++){
    if(i%2 === 0) {
        continue;
    }
    console.log(i);

}
//nested
for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}

// nested - number pattern
for (let i = 1; i <= 5; i++) {

    let result = "";

    for (let j = 1; j <= i; j++) {
        result += j;
    }

    console.log(result);
}

// multiplication
for (let i = 2; i <= 5; i++) {

    console.log("Table of", i);

    for (let j = 1; j <= 10; j++) {
        console.log(i + " x " + j + " = " + (i * j));
    }

    console.log("----------------");
}
// 5 x 3 = 15
// 5 x 4 = 20
// 5 x 5 = 25
// 5 x 6 = 30
// 5 x 7 = 35
// 5 x 8 = 40
// 5 x 9 = 45
// 5 x 10 = 50
// smallest number 
let number = [25, 10, 78,45,90,32];
let smallest =number[0];

for(let i =1;i< numbers.length;i++){
    if(numbers[i] < smallest) {
        smallest = number[i];
    }
}
console.log("smallest" , smallest);

// latrgest number
let numbers = [25, 10, 78, 45, 90, 32];

let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {

    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}

console.log("Largest =", largest);