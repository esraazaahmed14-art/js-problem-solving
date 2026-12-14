
/*==================================== "JS Tasks" ============================================== */

// // Q:1 
// let userName = prompt("Enter Your Name");
// let userAge = Number(prompt("Enter Your Age"));
// let birthYear = 2026 - userAge;
// console.log(`"Hello ${userName}! You are ${userAge} years old and you were born around ${birthYear}."`);



// // Q:2
// let egp = Number(prompt("Enter Amount in EGP"));
// let usd = egp / 47.22;
// let eur = egp / 54.35;
// let gbp = egp / 61.95;
// console.log(`"${egp} EGP = $${usd.toFixed(2)} USD, €${eur.toFixed(2)} EUR, £${gbp.toFixed(2)} GBP"`);


// // // Q:3
// let num = Number(prompt("Enter Number"));
// if (num % 2 === 0) {
//     console.log(`"${num} is an even number."`);
// } else {
//     console.log(`"${num} is an odd number."`);
// }


// // // Q:4
// let hour = Number(prompt("Enter Hour (0-23)"));
// if (hour >= 0 && hour < 12) {
//     console.log(`"Good Morning!"`);
// } else if (hour >= 12 && hour < 18) {
//     console.log(`"Good Afternoon!"`);
// } else {
//     console.log(`"Good Evening!"`);
// }


// //Q:5
// let score1 = Number(prompt("Enter Score 1"));
// let score2 = Number(prompt("Enter Score 2"));
// let score3 = Number(prompt("Enter Score 3"));
// let average = (score1 + score2 + score3) / 3;

// let status = "Pass";
// if (average < 50) {
//     status = "Fail";
// }
// console.log(`"Average Score: ${average.toFixed(2)} , Status: ${status}"`);


// //Q:6
// let num1 = Number(prompt("Enter First Number"));
// let num2 = Number(prompt("Enter Second Number"));
// let operation = prompt("Enter Operation (+, -, *, /)");

// let result;
// switch (operation) {
//     case "+":
//         result = num1 + num2;
//         break;
//     case "-":
//         result = num1 - num2;
//         break;
//     case "*":
//         result = num1 * num2;
//         break;
//     case "/":
//         result = num1 / num2;
//         break;
//        default:
//         result = "Invalid Operation";
// }

// console.log(`"num1: ${num1}, operation: ${operation}, num2: ${num2}, = ${result}"`);


// //Q:7
// let num = Number(prompt("Enter a number"));

// for (let i = 1; i <= 10; i++) {
//     console.log(`"${num} x ${i} = ${num * i}"`);
// }


// //Q:8
// let nums= ""; 
// for (let i = 2; i <= 10; i+=2) {
//     nums += `${i} `;
// }
// console.log(`"${nums}"`);


// //Q:9
// let factorial = 1;

// for (let i = 1; i <= 5; i++) {
//     factorial *= i;
// }
// console.log(`"Factorial of 5 is ${factorial}"`);


// //Q:10
// let num = 1;
// while (num * num < 50) {
//     num++;
// }
// console.log(num);


// //Q:11
// let num1 = Number(prompt("Enter First Number"));
// let num2 = Number(prompt("Enter Second Number"));

// num1=num1+num2;
// num2=num1-num2;
// num1=num1-num2;
// confirm(`"After swapping: num1 = ${num1}, num2 = ${num2}"`);


// //Q:12
// let Age = Number(prompt("Enter Your Age"));
// let HasTicket = prompt("Do you have a ticket? (yes/no)");

// if (Age >= 18 && HasTicket.toLowerCase() === "yes") {
//     console.log("Access granted: true");
// }
//  else {
//   console.log("Access granted: false");
// }


// //Q:13
// let num1 = Number(prompt("Enter First Number"));
// let num2 = Number(prompt("Enter Second Number"));
// let num3 = Number(prompt("Enter Third Number"));

// let largest;

// if (num1 >= num2) {
//   if (num1 >= num3) {
//     largest = num1;
//   } else {
//     largest = num3;
//   }
// } else {
//   if (num2 >= num3) {
//     largest = num2;
//   } else {
//     largest = num3;
//   }
// }
// console.log(`"The largest number is ${largest}"`);


// //Q:14
// let hour = Number(prompt("Enter Hour Worked "));
// let rate = Number(prompt("Enter Rate Per Hour "));
// let overtimeRate ;
// let regularHours ; 

// if (hour > 40) {
//     regularHours = 40*rate;
//     overtimeRate = (hour - 40) * rate * 1.5;
// }
// else {
//     regularHours = hour*rate;
//     overtimeRate = 0;
// }
// let totalPay = regularHours + overtimeRate;
// console.log(`"Total Pay: $${totalPay.toFixed(2)}"`);


// //Q:15
// let weight = Number(prompt("Enter Your Weight in kg"));
// let height = Number(prompt("Enter Your Height in meters"));
// let bmi = weight / (height * height);
// let category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }
// console.log(`" BMI: ${bmi.toFixed(2)} - Category: ${category}."`);


// //Q:16
// let amount = Number(prompt("Enter Your Amount"));
// let taxRate = amount*0.10;
// let discount= 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }
// let finalAmount = amount + taxRate - discount;
// console.log(`Subtotal: $${amount.toFixed(2)}, Tax: $${taxRate.toFixed(2)}, Discount: $${discount.toFixed(2)}, Final: $${finalAmount.toFixed(2)}`);


// //Q:17
// let currentBalance = 500;
// let operation = Number(prompt("Choose: 1) Balance  2) Withdraw  3) Deposit"));
// let amount;

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case 2:
//         amount = Number(prompt("Enter amount to withdraw"));
//         if (amount > currentBalance) {
//             console.log("Insufficient balance");
//         } 
//         else {
//             currentBalance -= amount;
//             console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         }
//         break;
//     case 3:
//         amount = Number(prompt("Enter amount to deposit"));
//         currentBalance += amount;
//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;
//     default:
//         console.log("Invalid operation");
// }


// //Q:18
// for (let i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     }
//     else {
//         console.log(i);
//     }
// }


// //Q:19
// let rows = Number(prompt("Enter number of rows"));
// for (let i = 1; i <= rows; i++) {
//     let stars = "";

//     for (let j = 1; j <= i; j++) {
//         stars += "*";
//     }
//     console.log(stars);
// }


// //Q:20
// let num = prompt("Enter a number");
// let sum = 0;
// for (let i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);

