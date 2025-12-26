/*
Free Drinks
    - Burger more than 500tk: free Coke
    - Else Coke: 30tk
*/

let burgerPrice = 400;
let cokePrice;
if (burgerPrice > 500) {
  console.log("you have got a free coke");
} else {
  cokePrice = 30;
  console.log("you have to pay:", cokePrice + "tk for the coke");
}

/*** 

BMI Calculator and Health Category

Create a JavaScript program that calculates the Body Mass Index (BMI) and assigns a health category based on the BMI value. Use nested if-else statements to determine the health category.

    - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
    - BMI < 18.5, you are underweight.
    - BMI >= 18.5 and BMI <=24.9, you are normal.
    - BMI >=25 and BMI <= 29.9, you are overweight.
    - Otherwise, you are obese.

*/

let weight = 80; // in kg
let height = 68; // in inches
let bmi = (weight * 1550) / (height * height);

if (bmi < 18.5) {
  console.log("You are underweight.");
} else if (bmi >= 18.5 && bmi <= 24.9) {
  console.log("You are normal.");
} else if (bmi >= 25 && bmi <= 29.9) {
  console.log("You are overweight.");
} else {
  console.log("You are obese.");
}

/***

Grade Calculator

Create a simple JavaScript program that takes a student's score as input and returns their corresponding grade based on the following grading scale:

    A: 90-100
    B: 80-89
    C: 70-79
    D: 60-69
    F: 0-59

***/

let score = 95;
let grade;

if (score >= 90 && score <= 100) {
  grade = "A";
  console.log("Grade: " + grade);
} else if (score >= 80 && score < 90) {
  grade = "B";
  console.log("Grade: " + grade);
} else if (score >= 70 && score < 80) {
  grade = "C";
  console.log("Grade: " + grade);
} else if (score >= 60 && score < 70) {
  grade = "D";
  console.log("Grade: " + grade);
} else {
  grade = "F";
  console.log("Grade: " + grade);
}

/***

you have two numbers in two variables, called: num1, num2

now declare a variable called result. 
if num1 is bigger than num2 then result will be double of num1. if not, then the value of the variable result will be the sum of num1 and num2.

write a simple if-else. 

also, write it using ternary operator.

 */

let num1 = 30;
let num2 = 20;
let result;

result = num1 > num2 ? num1 * 2 : num1 + num2;
console.log(result);

/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/

let age = 8;
let isStudent = false;
let ticketFare = 800;
let finalFare;

if (age < 10) {
  finalFare = 0;
  console.log(finalFare);
} else if (isStudent) {
  finalFare = ticketFare - (ticketFare * 50) / 100;
  console.log(finalFare);
} else if (age >= 60) {
  finalFare = ticketFare - (ticketFare * 15) / 100;
  console.log(finalFare);
} else {
  finalFare = ticketFare;
  console.log(finalFare);
}
