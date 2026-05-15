// 1. Calculate the sum of two numbers, and return the result
let a = 5;
let b = 10;
console.log("The sum of two numbers is: " + (a + b)); // The code calculates the sum of two numbers, a and b, and returns  the result to the consoleand my  output will be "The sum of two numbers is: 15".

// 2. Write a javascript function to square numbers
// ▪ For loop 1 to 10
// ▪ Pass each number as argument to square
// ▪ Return value of argument multiplied by itself
function square(k) {
    return k * k;
} 
// // The function takes a number k as an argument and returns the result of multiplying k by itself, which is the square of k.       
for (let n = 1; n <= 10; n++) {
    console.log("The square of " + n + " is: " + square(n));
}
// //my output will be:
// The square of 1 is: 1
// The square of 2 is: 4
// The square of 3 is: 9    
// The square of 4 is: 16
// The square of 5 is: 25
// The square of 6 is: 36   
// The square of 7 is: 49
// The square of 8 is: 64
// The square of 9 is: 81
// The square of 10 is: 100



// 3. Write a javascript function to return the maximum of 3 numbers.
// ▪ Prompt for 3 inputs
// ▪ Convert to numbers
// ▪ Pass to the function
// ▪ Use Math.max to get the maximum.
// End up with something like this in the UI.


function maxOfThreeNumbers(k , h , n) {
    return Math.max(k, h, n); // Math.max is a built-in function that returns the largest of the given numbers       
}
let num1 = parseFloat(prompt("Enter the first number:"));  // parseFloat is used to convert the input string to a floating-point number
let num2 = parseFloat(prompt("Enter the second number:"));
let num3 = parseFloat(prompt("Enter the third number:"));
console.log("the first number is: " + num1); //getting the first number from the user and printing it to the console
console.log("the second number is: " + num2); //getting the second number from the user and printing it to the console
console.log("the third number is: " + num3); //getting the third number from the user and printing it to the console
console.log("The maximum of the three numbers is: " + maxOfThreeNumbers(num1, num2, num3));     //getting the maximum of the three numbers by calling the maxOfThreeNumbers function and printing the result to the console

