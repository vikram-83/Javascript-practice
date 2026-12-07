// Write a JavaScript program to display the current day and time in the following forma
//get the cureent dtae of time
let today = new Date();
let day = today.getDay();
// array name of the days of the week
let daylist = ["Sunday", "Monday", "Tuesday", "Wednesday ", "Thursday", "Friday", "Saturday"];
// display the current day
console.log("Today is : " + daylist[day] + ".");
// get the current hour, minute and second
let hour = today.getHours();
let minute = today.getMinutes();
let second = today.getSeconds();
// display the current time in 12 hour format
let prepand = (hour >= 12) ? " PM " : " AM ";
hour = (hour >= 12) ? hour - 12 : hour;
// 5. Handle Noon
if (hour === 0 && prepand === " PM ") {
    if (minute === 0 && second === 0) {
        hour = 12;
        prepand = " Noon";
    } else {
        hour = 12;
        prepand = " PM";
    }
}

// 6. Handle Midnight
if (hour === 0 && prepand === " AM ") {
    if (minute === 0 && second === 0) {
        hour = 12;
        prepand = " Midnight";
    } else {
        hour = 12;
        prepand = " AM";
    }
}

// 7. Display time
console.log(
    "Current Time : " +
    hour + prepand +
    " : " + minute +
    " : " + second
);