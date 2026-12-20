// Assignment - Error Handling and Debugging in JavaScript
//========================================================================
// Section 1: What is an Error?

// 1.
// What will be the output?

console.log("Start");
console.log(studentName);
console.log("End");

// Output:
// Start
// ReferenceError: studentName is not defined
// "End" will not execute because the program stops at the error.

// 2.
// What is an error in JavaScript?
// An error is a problem in a program that prevents it from
// executing correctly.
//
// It is important to learn error handling because it helps us
// find mistakes, fix bugs, and make programs work correctly.

// 3.
// Print Application started, use undeclared variable score,
// and then print Application ended.

console.log("Application started");
console.log(score);
console.log("Application ended");

// Output:
// Application started
// ReferenceError: score is not defined
// Application ended will not execute.

// 4.
// Store your name in a variable and print it with wrong spelling.
// Then correct it.

let myName = "Khushi";

// Wrong version
// console.log(myname);

// Error:
// ReferenceError: myname is not defined

// Correct version
console.log(myName);

// Output:
// Khushi

// 5.
// Call a function that does not exist and then fix it.

// Wrong version
// displayResult();

// Error:
// ReferenceError: displayResult is not defined

// Correct version
function displayResult() {
    console.log("Result displayed successfully");
}

displayResult();

// Output:
// Result displayed successfully

//========================================================================
// Section 2: Types of Errors

// 1.
// What will be the output?

let a = 10;
let b = 20;
let average = a + b / 2;

console.log(average);

// Output:
// 20

// Explanation:
// Division has higher precedence than addition.
// 10 + (20 / 2) = 20

// 2.
// Difference between Syntax Error, Runtime Error, and Logical Error.
//
// Syntax Error:
// Occurs when JavaScript grammar or syntax is incorrect.
//
// Example:
// let a = 10
// if (a > 5 {
//     console.log(a);
// }
//
// Runtime Error:
// Occurs while the program is executing.
//
// Example:
// console.log(studentName);
//
// Logical Error:
// Program runs without an error but produces an incorrect result.
//
// Example:
let x = 10;
let y = 20;

let wrongSum = x - y;
console.log(wrongSum);

// Output: -10
// Expected: 30

// 3.
// One program producing Syntax Error and one ReferenceError.

// Syntax Error:
// Uncomment to test.
// let = 10;
//
// Error:
// SyntaxError: Unexpected token '='

// ReferenceError:
// Uncomment to test.
// console.log(myAge);
//
// Error:
// ReferenceError: myAge is not defined

// 4.
// TypeError using null and RangeError using toFixed().

// TypeError:
try {
    let value = null;
    console.log(value.name);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// TypeError
// Cannot read properties of null (reading 'name')

// RangeError:
try {
    let number = 10.5;
    console.log(number.toFixed(200));
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:
// RangeError
// toFixed() digits argument must be between 0 and 100

// 5.
// Loop that skips the first element and its correction.

let numbers = [10, 20, 30, 40];

// Wrong version
for (let i = 1; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Wrong Output:
// 20
// 30
// 40

// Correct version
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Correct Output:
// 10
// 20
// 30
// 40

//========================================================================
// Section 3: Reading Error Messages

// 1.
// Error message:
// Uncaught ReferenceError: discount is not defined
//     at script.js:9
//
// Error Type: ReferenceError
// Problem: discount variable is not defined.
// Line Number: 9

// 2.
// Why should we read the full error message?
//
// It helps us understand where and why the error occurred.
//
// Three important pieces of information:
// 1. Error Type - tells what kind of error occurred.
// 2. Description - explains what went wrong.
// 3. Location - tells the file name and line number.

// 3.
// Program causing ReferenceError.

try {
    console.log(studentAge);
} catch (error) {
    console.log(error);
}

// Typical error:
// ReferenceError: studentAge is not defined
//
// Error Type: ReferenceError
// Description: studentAge is not declared.
// Location: The line containing console.log(studentAge).

// 4.
// Cause TypeError by reading a property from null.

try {
    let user = null;
    console.log(user.name);
} catch (error) {
    console.log(error);
}

// Typical error:
// TypeError: Cannot read properties of null (reading 'name')
//
// Explanation:
// TypeError: Type of error.
// Cannot read properties: Cannot access a property.
// null: The variable contains null.
// reading 'name': The property being accessed.

// 5.
// Program producing an error and its correction.

// Wrong version:
// let marks = 90;
// console.log(totalMarks);
//
// Error:
// ReferenceError: totalMarks is not defined

// Correct version:
let marks = 90;
let totalMarks = marks;

console.log(totalMarks);

// Output:
// 90

//========================================================================
// Section 4: try...catch (Basic)

// 1.
// What will be the output?

try {
    console.log(studentName);
    console.log("This line will not run");
} catch (error) {
    console.log("Something went wrong");
}

console.log("Program continues");

// Output:
// Something went wrong
// Program continues

// 2.
// Purpose of try...catch:
//
// try: Contains code that may produce an error.
// catch: Handles the error if it occurs.
//
// When an error occurs inside try, the remaining statements
// inside try are skipped and control moves to catch.

// 3.
// Print an undeclared variable username using try...catch.

try {
    console.log(username);
} catch (error) {
    console.log("Username is not defined");
}

// Output:
// Username is not defined

// 4.
// Set a variable to null and call a method on it.
// Handle the error using try...catch.

try {
    let value = null;
    value.toString();
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot read properties of null (reading 'toString')

// 5.
// Use parseInt("Hello").
// If result is NaN, throw an error and catch it.

try {
    let number = parseInt("Hello");

    if (isNaN(number)) {
        throw new Error("Please enter a valid number");
    }

    console.log(number);

} catch (error) {
    console.log(error.message);
}

console.log("Program continues");

// Output:
// Please enter a valid number
// Program continues

//========================================================================
// Section 5: try...catch...finally

// 1.
// What will be the output?

function test() {
    try {
        return "From try";
    } finally {
        console.log("Finally runs");
    }
}

console.log(test());

// Output:
// Finally runs
// From try

// 2.
// Why do we use finally?
//
// finally always executes whether an error occurs or not.
//
// If return is used inside try, finally executes before
// the function actually returns its value.
//
// If an error is re-thrown inside catch, finally still executes
// before the error moves to the outer code.

// 3.
// Return a value from try and print Cleanup done from finally.

function getResult() {
    try {
        return "Task completed";
    } finally {
        console.log("Cleanup done");
    }
}

console.log(getResult());

// Output:
// Cleanup done
// Task completed

// 4.
// Catch block re-throws the error.
// Finally still executes.

try {
    try {
        throw new Error("Something went wrong");
    } catch (error) {
        console.log("Error caught");
        throw error;
    } finally {
        console.log("Finally executed");
    }

} catch (error) {
    console.log("Outer catch:", error.message);
}

// Output:
// Error caught
// Finally executed
// Outer catch: Something went wrong

// 5.
// Print Task started, cause an error, catch it,
// and always print Task finished.

try {
    console.log("Task started");

    throw new Error("Task failed");

} catch (error) {
    console.log(error.message);

} finally {
    console.log("Task finished");
}

// Output:
// Task started
// Task failed
// Task finished

//========================================================================
// Section 6: throw - Creating Your Own Errors

// 1.
// What will be the output?

try {
    throw "Invalid input";
} catch (error) {
    console.log("Caught:", error);
}

// Output:
// Caught: Invalid input

// 2.
// Purpose of throw:
//
// throw is used to create and generate our own errors.
//
// We use it when a condition is invalid and we want to stop
// normal execution and handle the problem using catch.

// 3.
// Convert ABC using parseInt.
// If result is NaN, throw Invalid marks.

try {
    let marks = parseInt("ABC");

    if (isNaN(marks)) {
        throw new Error("Invalid marks");
    }

    console.log(marks);

} catch (error) {
    console.log(error.message);
}

// Output:
// Invalid marks

// 4.
// Create divide(a, b) that throws an error when b is 0.

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot divide by zero

// 5.
// Create checkAge(age) that throws an error if age is
// less than 0 or greater than 120.

function checkAge(age) {
    if (age < 0 || age > 120) {
        throw new Error("Invalid age");
    }

    return "Valid age";
}

try {
    console.log(checkAge(-5));
} catch (error) {
    console.log(error.message);
}

// Output:
// Invalid age

try {
    console.log(checkAge(150));
} catch (error) {
    console.log(error.message);
}

// Output:
// Invalid age

//========================================================================
// Section 7: The Error Object

// 1.
// What will be the output?

try {
    console.log(x);
} catch (e) {
    console.log(e.name);
    console.log(e.message);
}

// Output:
// ReferenceError
// x is not defined

// 2.
// Main properties of Error object:
//
// name: Tells the type or name of the error.
// message: Gives a description of what went wrong.
// stack: Shows the error and the call stack/location
//         where the error occurred.

// 3.
// Cause an error and print error.name and error.message.

try {
    console.log(user);
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: ReferenceError
// Error Message: user is not defined

// 4.
// Cause RangeError using toFixed(200).

try {
    let number = 10.5;
    console.log(number.toFixed(200));
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: RangeError
// Error Message: toFixed() digits argument must be between 0 and 100

// 5.
// Two separate try...catch blocks.

// ReferenceError
try {
    console.log(userName123);
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: ReferenceError
// Error Message: userName123 is not defined

// TypeError
try {
    let data = null;
    console.log(data.name);
} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: TypeError
// Error Message: Cannot read properties of null (reading 'name')

//========================================================================
// Section 8: Debugging Techniques

// 1.
// What will be shown in the console?

console.log("Total calculated");
console.warn("Value is missing");
console.error("Calculation failed");

// Output:
// Total calculated
// Warning: Value is missing
// Error: Calculation failed

// 2.
// Difference between console.log(), console.warn(),
// console.error(), and debugger.
//
// console.log(): Displays normal information.
// console.warn(): Displays warning messages.
// console.error(): Displays error messages.
// debugger: Pauses code execution when DevTools is open,
//           allowing us to inspect variables.

// 3.
// Calculate the sum of 45, 55, and 65.
// Use three console.log() statements.

let num1 = 45;
let num2 = 55;
let num3 = 65;

console.log("First Number:", num1);
console.log("Second Number:", num2);

let total = num1 + num2;

console.log("Total after adding two numbers:", total);

total += num3;

console.log("Final Total:", total);

// Output:
// First Number: 45
// Second Number: 55
// Total after adding two numbers: 100
// Final Total: 165

// 4.
// Use console.warn() when a value is missing
// and console.error() when a serious problem occurs.

let username1 = "";
let calculationResult = null;

if (username1 === "") {
    console.warn("Warning: Username is missing");
}

if (calculationResult === null) {
    console.error("Error: Calculation failed");
}

// Output:
// Warning: Username is missing
// Error: Calculation failed

// 5.
// Use debugger inside a function.

function calculateTotal(price, quantity) {
    debugger;

    let total = price * quantity;

    console.log("Total:", total);
}

calculateTotal(500, 3);

// Steps to use Chrome DevTools:
//
// 1. Open your HTML file in Google Chrome.
// 2. Right-click anywhere on the page.
// 3. Click Inspect.
// 4. Open the Sources tab.
// 5. Run your JavaScript program.
// 6. When execution reaches debugger, it pauses.
// 7. Check the Scope section to inspect variables.
// 8. Use Step Over to execute the next line.
// 9. Use Resume to continue execution.

// Output after resuming:
// Total: 1500

//========================================================================
// Section 9: Common Beginner Mistakes

// 1.
// What will be the output or error?

let userName = "Aarav";
console.log(username);

// Output:
// Aarav will not be printed.
// ReferenceError: username is not defined

// 2.
// Common beginner mistakes:
//
// 1. Spelling mistakes:
//    Using a different variable name causes ReferenceError.
//
// 2. Missing brackets:
//    Incorrect brackets cause SyntaxError.
//
// 3. Incorrect operators:
//    Using - instead of + produces a wrong result.
//
// 4. Incorrect loop conditions:
//    May skip elements or cause an infinite loop.
//
// 5. Forgetting semicolons:
//    Usually JavaScript handles them automatically,
//    but missing semicolons can sometimes cause problems.
//
// 6. Using undeclared variables:
//    Causes ReferenceError.
//
// 7. Accessing null or undefined:
//    Can cause TypeError.

// 3.
// Correct the following code.

// Wrong version:
// let firstName = "Aarav";
// console.log(firstname);

// Correct version:
let firstName = "Aarav";
console.log(firstName);

// Output:
// Aarav

// 4.
// Fix the loop so it prints every element correctly.

let scores = [70, 80, 90];

// Wrong version:
for (let i = 1; i <= scores.length; i++) {
    console.log(scores[i]);
}

// Wrong Output:
// 80
// 90
// undefined

// Correct version:
for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
}

// Correct Output:
// 70
// 80
// 90

// 5.
// Program containing two common mistakes:
// One spelling mistake and one missing bracket.

// Wrong version:
// let student = "Khushi";
// console.log(studnt;
// 
// Errors:
// ReferenceError: studnt is not defined
// SyntaxError: missing ) after argument list

// Correct version:
let student = "Khushi";
console.log(student);

// Output:
// Khushi

//========================================================================
// Section 10: Debugging Strategy & Best Practices

// 1.
// What should a programmer do first when an error appears?
//
// Read the complete error message carefully.
// Identify the error type, description, and line number.

// 2.
// Five steps of a good debugging strategy:
//
// 1. Identify the error:
//    Read the console error message.
//
// 2. Locate the error:
//    Find the file name and line number.
//
// 3. Understand the problem:
//    Check the variable, function, or statement causing it.
//
// 4. Fix the error:
//    Correct the code and run it again.
//
// 5. Test the program:
//    Check whether the program works correctly
//    with different inputs.

// 3.
// Fix the following broken code.

// Wrong version:
// console.log(totalMarks);
//
// Error:
// ReferenceError: totalMarks is not defined

// Correct version:
let totalMarks = 450;
console.log(totalMarks);

// Output:
// 450

// 4.
// Marks validation program.
// If marks are less than 0 or greater than 100,
// throw an error and handle it using try...catch.

function validateMarks(marks) {
    if (marks < 0 || marks > 100) {
        throw new Error("Marks must be between 0 and 100");
    }

    return "Valid marks";
}

try {
    console.log(validateMarks(120));
} catch (error) {
    console.log(error.message);
}

// Output:
// Marks must be between 0 and 100

// 5.
// Age checking program.
// If age is less than 16 or greater than 60,
// throw an error, display it using console.error(),
// and always print Process finished using finally.

function checkStudentAge(age) {
    if (age < 16 || age > 60) {
        throw new Error("Invalid age. Age must be between 16 and 60");
    }

    console.log("Valid age");
}

try {
    checkStudentAge(65);

} catch (error) {
    console.error(error.message);

} finally {
    console.log("Process finished");
}

// Output:
// Invalid age. Age must be between 16 and 60
// Process finished

