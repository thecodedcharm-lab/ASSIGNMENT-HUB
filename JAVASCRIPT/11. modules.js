// Assignment - JavaScript Modules
//========================================================================
// SECTION 1 => GUESS THE OUTPUT AND DEBUGGING
//========================================================================

// Q1. Guess the Output

// math.js

export const x = 10;

export function double(n) {
    return n * 2;
}

// main.js

import { x, double } from "./math.js";

console.log(double(x) + 5);

// Output:
// 25


//------------------------------------------------------------------------
// Q2. Guess the Output

// utils.js

export default function greet(name) {
    return `Hello ${name}`;
}

export const version = "1.0";

// app.js

import sayHello, { version } from "./utils.js";

console.log(sayHello("Amit"));
console.log(version);

// Output:
// Hello Amit
// 1.0


//------------------------------------------------------------------------
// Q3. Debug the Code

// student.js

export default class Student {
    constructor(name) {
        this.name = name;
    }
}

// main.js

// Incorrect:
// import { Student } from "./student.js";

// Correct:

import Student from "./student.js";

const s = new Student("Riya");

console.log(s.name);

// Output:
// Riya

// Explanation:
// Student is a default export.
// Default exports are imported without curly braces.


//------------------------------------------------------------------------
// Q4. Debug the Code

// config.js

const apiKey = "abc123";
const timeout = 5000;

export { apiKey, timeout };

// main.js

// Incorrect:
// import apiKey, timeout from "./config.js";

// Correct:

import { apiKey, timeout } from "./config.js";

console.log(apiKey, timeout);

// Output:
// abc123 5000

// Explanation:
// Both apiKey and timeout are named exports.
// Named exports must be imported using curly braces.


//------------------------------------------------------------------------
// Q5. Guess the Output / Error

// counter.js

export let count = 0;

export function increase() {
    count++;
}

// main.js

import { count, increase } from "./counter.js";

increase();

// Incorrect:
// count = 100;

// Output:
// TypeError (assignment to imported binding)

// Explanation:
// Imported values are read-only in the importing module.
// We can use increase() to change the exported variable
// through the exporting module, but cannot reassign count here.

console.log(count);

// Output:
// If the invalid assignment is removed: 1


//========================================================================
// SECTION 2 => THEORY
//========================================================================

// Q6. Difference between Named Export and Default Export

// Named Export:
// - A file can have multiple named exports.
// - Imported using curly braces.
// - Import name normally matches the exported name.

// Example:
// export const age = 20;
// import { age } from "./data.js";

// Default Export:
// - A file can have only one default export.
// - Imported without curly braces.
// - We can choose any name while importing.

// Example:
// export default function greet() {}
// import sayHello from "./data.js";

// When to use:
// Named exports are useful when exporting multiple functions or values.
// Default export is useful when a module has one main functionality.


//------------------------------------------------------------------------
// Q7. Answer in one or two lines

// a) Can a file have more than one default export?

// No. A JavaScript module can have only one default export.


// b) Are imported values read-only?

// Yes. Imported bindings cannot be reassigned in the importing module.
// Trying to reassign them causes a TypeError.


// c) Why do we write type="module"?

// It tells the browser to treat the JavaScript file as an ES module.
// It enables import and export syntax.


/* Example:
<script type="module" src="main.js"></script>
*/


// d) What does import * as tools do?

// It imports all named exports from a module into one namespace object.

// Example:
// import * as tools from "./utils.js";

// We can access:
// tools.add()
// tools.subtract()


//------------------------------------------------------------------------
// Q8. Three Important Rules of ES6 Modules

// 1. Every module has its own scope.
//    Variables declared inside a module are not automatically global.

// 2. A module can have multiple named exports but only one default export.

// 3. Imports must match the export type.
//    Named exports use curly braces.
//    Default exports do not use curly braces.


//========================================================================
// SECTION 3 => PRACTICAL QUESTIONS
//========================================================================

// Q9. Create calculator.js and main.js

// calculator.js

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}

// main.js

import { add, subtract, multiply } from "./calculator.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));

// Output:
// 15
// 5
// 50


//------------------------------------------------------------------------
// Q10. Create logger.js and app.js

// logger.js

export default function logMessage(message) {
    console.log("LOG: " + message);
}

export const LEVEL = "INFO";

// app.js

import logMessage, { LEVEL } from "./logger.js";

logMessage("Application started");

console.log(LEVEL);

// Output:
// LOG: Application started
// INFO


//------------------------------------------------------------------------
// Q11. Create user.js, settings.js and main.js

// user.js

const User = {
    name: "Rahul",
    age: 20,

    getInfo() {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
};

export default User;


// settings.js

export const theme = "dark";

export function getTheme() {
    return theme;
}


// main.js

import User from "./user.js";
import { theme, getTheme } from "./settings.js";

console.log(User.getInfo());
console.log(theme);
console.log(getTheme());

// Output:
// Name: Rahul, Age: 20
// dark
// dark


//------------------------------------------------------------------------
// Q12. Export multiple functions together

// helpers.js

function sayHi() {
    console.log("Hi!");
}

function sayBye() {
    console.log("Bye!");
}

function sayThanks() {
    console.log("Thank you!");
}

export { sayHi, sayBye, sayThanks };


// main.js - Method 1: Individual named imports

import { sayHi, sayBye, sayThanks } from "./helpers.js";

sayHi();
sayBye();
sayThanks();

// Output:
// Hi!
// Bye!
// Thank you!


// main.js - Method 2: Namespace import

import * as helpers from "./helpers.js";

helpers.sayHi();
helpers.sayBye();
helpers.sayThanks();


//------------------------------------------------------------------------
// Q13. Create a small project structure

/*
project/
|
|-- index.html
|
|-- js/
    |
    |-- math.js
    |
    |-- main.js
*/


// math.js

export default function square(num) {
    return num * num;
}

export const PI = 3.14;


// main.js

import square, { PI } from "./math.js";

console.log(square(5));
console.log(PI);

// Output:
// 25
// 3.14


// index.html

/*
<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Modules</title>
</head>
<body>

    <h1>JavaScript Modules</h1>

    <script type="module" src="./js/main.js"></script>

</body>
</html>
*/


//------------------------------------------------------------------------
// Q14. Default and Named Export

// messages.js

export default function welcome(name) {
    return "Welcome, " + name;
}

export const appName = "CodeMaster";


// main.js

import welcome, { appName } from "./messages.js";

console.log(welcome("Khushi"));
console.log(appName);

// Output:
// Welcome, Khushi
// CodeMaster


//------------------------------------------------------------------------
// Q15. Namespace Import

// mathUtils.js

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function divide(a, b) {
    return a / b;
}

export { add, subtract, divide };


// main.js

import * as calc from "./mathUtils.js";

console.log(calc.add(10, 5));
console.log(calc.subtract(10, 5));
console.log(calc.divide(10, 5));

// Output:
// 15
// 5
// 2


//------------------------------------------------------------------------
// Q16. Re-exporting Modules

// colors.js

export const primary = "blue";
export const secondary = "green";


// theme.js

export * from "./colors.js";


// app.js

import { primary, secondary } from "./theme.js";

console.log(primary);
console.log(secondary);

// Output:
// blue
// green


//------------------------------------------------------------------------
// Q17. Create a Utility Module

// validator.js

export function isEmail(email) {
    return email.includes("@");
}

export function isStrongPassword(password) {
    return password.length >= 6;
}


// main.js

import { isEmail, isStrongPassword } from "./validator.js";

console.log(isEmail("hello@gmail.com"));
console.log(isEmail("hello.com"));

console.log(isStrongPassword("coding123"));
console.log(isStrongPassword("abc"));

// Output:
// true
// false
// true
// false


//------------------------------------------------------------------------
// Q18. Create a Navbar using Modules

// navbar.js

export default function createNavbar() {
    return `
        <nav class="navbar">
            <div class="logo">
                <img src="https://placehold.co/50x50" alt="Logo">
                <h2>CodeMaster</h2>
            </div>

            <div class="buttons">
                <button>Login</button>
                <button>Signup</button>
            </div>
        </nav>

        <style>
            .navbar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px 30px;
                background: #222;
                color: white;
            }

            .logo {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .logo img {
                width: 40px;
                height: 40px;
                border-radius: 50%;
            }

            .buttons {
                display: flex;
                gap: 10px;
            }

            button {
                padding: 10px 20px;
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }
        </style>
    `;
}


// index.js

import createNavbar from "./navbar.js";

document.body.innerHTML = createNavbar();


// index.html

/*
<!DOCTYPE html>
<html>
<head>
    <title>Navbar using Modules</title>
</head>
<body>

    <script type="module" src="./index.js"></script>

</body>
</html>
*/


//========================================================================
// SECTION 4 => CLASS-BASED MODULE QUESTIONS
//========================================================================

// Q19. Create store.js and main.js

// store.js

export default class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}

export const discount = 10;

export function applyDiscount(price) {
    return price - (price * discount / 100);
}


// main.js

import Product, { discount, applyDiscount } from "./store.js";

const product = new Product("Laptop", 50000);

const finalPrice = applyDiscount(product.price);

console.log("Product:", product.name);
console.log("Original Price:", product.price);
console.log("Discount:", discount + "%");
console.log("Final Price:", finalPrice);

// Output:
// Product: Laptop
// Original Price: 50000
// Discount: 10%
// Final Price: 45000


//------------------------------------------------------------------------
// Q20. Create student.js, school.js and main.js

// student.js

export default class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    getResult() {
        if (this.marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
}


// school.js

export const schoolName = "CodingGita Public School";


// main.js

import Student from "./student.js";
import { schoolName } from "./school.js";

const student1 = new Student("Rahul", 85);
const student2 = new Student("Riya", 30);

console.log("School:", schoolName);

console.log(student1.name + " : " + student1.getResult());
console.log(student2.name + " : " + student2.getResult());

// Output:
// School: CodingGita Public School
// Rahul : Pass
// Riya : Fail
