let today = new Date();

// get hte day of thr month
let dd = today.getDate();

let mm = today.getMonth() + 1; // Month is zero-indexed
let yyyy = today.getFullYear();
// Add leading zero to the day of the month if it is less than 10
if(dd< 10) {
    dd = '0'+ dd;
}
if(mm < 10){
    mm = '0' + mm;
    
}


today = mm + '/' + dd + '/' + yyyy;
console.log(today);
//