// Template Literals – Assignment

// [1] Insert Variables (Interpolation)
//-----------------------------------------------------------

// 1. What is the purpose of ${} in template literals?
//    Explain with a simple example.

// -> It evaluates variables and inserts their values
//    directly into the string.

let name = "Riya";
console.log(`Hello, ${name}!`); // Hello, Riya!


// 2. Predict the output of the following code.

// -> Output:
//    My name is Rahul and I live in Ahmedabad.

let firstName = "Rahul";
let city = "Ahmedabad";

console.log(`My name is ${firstName} and I live in ${city}.`);


// 3. Find and correct the error in the following code.

// -> Error: Double quotes are used instead of backticks.
//    Correct code:

let product = "Laptop";
let price = 45000;

let message = `The ${product} costs Rs. ${price}`;
console.log(message); // The Laptop costs Rs. 45000


// 4. Create variables studentName, collegeName, and semester.
//    Print the required message using template literals.

let studentName = "Priya";
let collegeName = "ABC College";
let semester = 2;

console.log(`My name is ${studentName}. I study at ${collegeName} in semester ${semester}.`);


// 5. Create variables movieName, actor, and releaseYear.
//    Print a sentence using all three variables.

let movieName = "3 Idiots";
let actor = "Aamir Khan";
let releaseYear = 2009;

console.log(`${movieName} starring ${actor} was released in ${releaseYear}.`);


// 6. Difference between the following two statements.

// -> First statement inserts the value of the variable name.
// -> Second statement prints the word "name" directly.

let name2 = "Amit";

console.log(`Hello ${name2}`); // Hello Amit
console.log(`Hello name`);     // Hello name


// 7. Calculate the total amount and print the message.

let itemName = "notebooks";
let quantity = 3;
let price2 = 50;

let total = quantity * price2;

console.log(`You purchased ${quantity} ${itemName} at Rs. ${price2} each. Total amount: Rs. ${total}.`);


// [2] Insert Expressions
//-----------------------------------------------------------

// 1. What is an expression in JavaScript?
//    How can we use an expression inside ${}?

// -> An expression is a combination of values, variables,
//    and operators that produces a result.
//    We can directly perform calculations inside ${}.

let a1 = 10;
let b1 = 20;

console.log(`Sum: ${a1 + b1}`); // Sum: 30


// 2. Predict the output.

// -> Output:
//    Addition: 20
//    Division: 3
//    Remainder: 0

let x = 15;
let y = 5;

console.log(`Addition: ${x + y}`);
console.log(`Division: ${x / y}`);
console.log(`Remainder: ${x % y}`);


// 3. Predict the output.

// -> Output:
//    Result: 28
//    Result: 40

let a = 12;
let b = 8;

console.log(`Result: ${a + b * 2}`);
console.log(`Result: ${(a + b) * 2}`);


// 4. Calculate the area and perimeter of a rectangle.

let length = 10;
let width = 5;

console.log(`Area: ${length * width}`);
console.log(`Perimeter: ${2 * (length + width)}`);


// 5. Calculate simple interest using the formula.

let principal = 10000;
let rate = 5;
let time = 2;

console.log(`Simple Interest: Rs. ${(principal * rate * time) / 100}`);


// 6. Find and correct the error.

// -> Error: Brackets are missing.
//    Division happens before addition.
//    Correct code:

let num1 = 20;
let num2 = 10;

console.log(`Average: ${(num1 + num2) / 2}`); // Average: 15


// 7. Calculate average marks.

let totalMarks = 425;
let totalSubjects = 5;

console.log(`You scored an average of ${totalMarks / totalSubjects} marks.`);


// [3] Multiline Strings
//-----------------------------------------------------------

// 1. What is a multiline string?
//    How do template literals make it easier?

// -> A multiline string is a string that contains text
//    on multiple lines.
//    Template literals allow us to write multiline strings
//    directly using backticks without using \n.


// 2. Predict the output.

// -> Output:
//    JavaScript
//    Python
//    Java

let message2 = `
JavaScript
Python
Java
`;

console.log(message2);


// 3. Find and correct the error.

// -> Error: Double quotes cannot directly contain multiline strings.
//    Correct code: Use backticks.

let details = `Name: Riya
Age: 20
Course: B.Tech`;

console.log(details);


// 4. Create a multiline string for employee details.

let employeeName = "Karan";
let department = "Development";
let salary = 30000;

let employeeDetails = `
Employee Details
Name: ${employeeName}
Department: ${department}
Salary: ${salary}
`;

console.log(employeeDetails);


// 5. Create a multiline restaurant menu.

let menu = `
Restaurant Menu
----------------
Pizza - Rs. 250
Burger - Rs. 120
Pasta - Rs. 180
Sandwich - Rs. 100
`;

console.log(menu);


// 6. Create a university notice using multiline strings.

let notice = `
IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.
`;

console.log(notice);


// 7. Create a multiline invoice using variables.

let customerName = "Rahul";
let productName = "Keyboard";
let quantity2 = 2;
let price3 = 800;
let totalAmount = quantity2 * price3;

let invoice = `
INVOICE
----------------
Customer Name: ${customerName}
Product: ${productName}
Quantity: ${quantity2}
Price: Rs. ${price3}
Total Amount: Rs. ${totalAmount}
`;

console.log(invoice);


// [4] HTML Templates
//-----------------------------------------------------------

// 1. What are HTML templates in JavaScript?
//    Why are template literals useful?

// -> HTML templates are HTML structures created using JavaScript.
//    Template literals make it easier to insert dynamic values
//    into HTML without using string concatenation.


// 2. Predict the output.

// -> Output:
//    <div>
//        <h2>Smartphone</h2>
//        <p>Price: Rs. 25000</p>
//    </div>

let product2 = "Smartphone";
let price4 = 25000;

let html = `
<div>
    <h2>${product2}</h2>
    <p>Price: Rs. ${price4}</p>
</div>
`;

console.log(html);


// 3. Find and correct the mistake.

// -> Error: Double quotes are used instead of backticks.
//    Correct code:

let course = "Full Stack Development";
let duration = "6 Months";

let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;

console.log(card);


// 4. Create an HTML template for a book card.

let bookName = "Atomic Habits";
let author = "James Clear";
let bookPrice = 450;

let bookCard = `
<div>
    <h2>${bookName}</h2>
    <p>Author: ${author}</p>
    <p>Price: Rs. ${bookPrice}</p>
</div>
`;

console.log(bookCard);


// 5. Create an HTML template for a restaurant menu item.

let dishName = "Chicken Biryani";
let category = "Main Course";
let dishPrice = 250;

let menuItem = `
<div>
    <h2>${dishName}</h2>
    <p>Category: ${category}</p>
    <p>Price: Rs. ${dishPrice}</p>
</div>
`;

console.log(menuItem);


// 6. Create an HTML template for an employee profile.

let employeeName2 = "Sneha";
let designation = "Frontend Developer";
let department2 = "IT";
let experience = 2;

let profile = `
<div>
    <h2>${employeeName2}</h2>
    <p>Designation: ${designation}</p>
    <p>Department: ${department2}</p>
    <span>Experience: ${experience} years</span>
</div>
`;

console.log(profile);


// 7. Create a shopping product card with discounted price.

let productName2 = "Headphones";
let price5 = 2000;
let discount = 10;
let stockStatus = "In Stock";

let productCard = `
<div>
    <h2>${productName2}</h2>
    <p>Original Price: Rs. ${price5}</p>
    <p>Discount: ${discount}%</p>
    <p>Discounted Price: Rs. ${price5 - (price5 * discount / 100)}</p>
    <p>Status: ${stockStatus}</p>
</div>
`;

console.log(productCard);


// [5] Ternary Operator Inside Template Literals
//-----------------------------------------------------------

// 1. What is the purpose of using a ternary operator inside ${}?

// -> A ternary operator is used for conditional checking.
//    It returns one value if the condition is true
//    and another value if the condition is false.

let age = 20;

console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);


// 2. Predict the output.

// -> Output: Entry: Not Allowed

let age2 = 17;

console.log(`Entry: ${age2 >= 18 ? "Allowed" : "Not Allowed"}`);


// 3. Predict the output.

// -> Output: Weather: Hot

let temperature = 38;

let weather = `Weather: ${
    temperature > 40 ? "Very Hot" :
    temperature >= 30 ? "Hot" : "Pleasant"
}`;

console.log(weather);


// 4. Check the account balance.

let balance = 600;

console.log(`Status: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`);


// 5. Check attendance eligibility.

let attendance = 80;

console.log(`Result: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);


// 6. Check whether a number is positive, negative, or zero.

let number = -5;

console.log(`Number is ${
    number > 0 ? "Positive" :
    number < 0 ? "Negative" : "Zero"
}`);


// 7. Display the student's result using nested ternary operators.

let marks = 85;
let studentName2 = "Priya";

console.log(`${studentName2}'s Result: ${
    marks >= 90 ? "Excellent" :
    marks >= 75 ? "Very Good" :
    marks >= 50 ? "Pass" : "Fail"
}`);


// [6] Objects & Arrays Inside Template Literals
//-----------------------------------------------------------

// 1. How can we access object properties and array elements
//    inside a template literal?

// -> We can access object properties using dot notation.
//    We can access array elements using their index numbers.

let student = {
    name: "Riya",
    age: 20
};

let colors2 = ["Red", "Blue", "Green"];

console.log(`Student Name: ${student.name}`);
console.log(`First Color: ${colors2[0]}`);


// 2. Predict the output.

// -> Output:
//    Employee: Meera
//    Department: HR

let employee = {
    name: "Meera",
    department: "HR"
};

console.log(`Employee: ${employee.name}`);
console.log(`Department: ${employee.department}`);


// 3. Predict the output.

// -> Output:
//    First Color: Red
//    Last Color: Green

let colors = ["Red", "Blue", "Green"];

console.log(`First Color: ${colors[0]}`);
console.log(`Last Color: ${colors[colors.length - 1]}`);


// 4. Create an object car and display its details.

let car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};

console.log(`My car is a ${car.brand} ${car.model} launched in ${car.year}.`);


// 5. Create an array of five cities and display them using join().

let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];

console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`);


// 6. Create an order object and calculate the total price.

let order = {
    customerName: "Amit",
    product: "Notebook",
    quantity: 3
};

let productPrice = 50;
let orderTotal = order.quantity * productPrice;

console.log(`
Order Summary
Customer: ${order.customerName}
Product: ${order.product}
Quantity: ${order.quantity}
Price per item: Rs. ${productPrice}
Total Price: Rs. ${orderTotal}
`);


// 7. Create an array of three student objects and display
//    the details of the second student.

let students = [
    {
        name: "Rahul",
        branch: "CS",
        marks: 85
    },
    {
        name: "Ananya",
        branch: "IT",
        marks: 88
    },
    {
        name: "Priya",
        branch: "EC",
        marks: 92
    }
];

console.log(`
Student Name: ${students[1].name}
Branch: ${students[1].branch}
Marks: ${students[1].marks}
`);


// [7] Common Mistakes in Template Literals
//-----------------------------------------------------------

// 1. Which symbol is used to create template literals?
//    Why can't we use single or double quotes for interpolation?

// -> Backticks (` `) are used to create template literals.
//    Single and double quotes do not support ${} interpolation.
//    They treat it as normal text.


// 2. Predict the output.

// -> Output:
//    Hello name
//    Hello Rohit

let name3 = "Rohit";

console.log(`Hello name`);
console.log(`Hello ${name3}`);


// 3. Find and correct the errors.

// -> Error: Double quotes are used instead of backticks.
//    Correct code:

let price6 = 500;

console.log(`The price is ${price6}`); // The price is 500


// 4. Write the correct syntax to insert courseName
//    into a template literal.

// -> Correct syntax:

let courseName = "JavaScript";

console.log(`Course: ${courseName}`);


// 5. Find and correct all the mistakes.

// -> Error: Double quotes are used instead of backticks.
//    Backticks are required for multiline strings and interpolation.
//    Correct code:

let name4 = "Sneha";
let age3 = 21;

let message3 = `My name is ${name4}
I am ${age3} years old.`;

console.log(message3);


// 6. Identify the mistake and rewrite the correct statement.

// -> Error: Variables are written as normal text.
//    ${} is required to evaluate the expression.
//    Correct code:

let a2 = 40;
let b2 = 60;

console.log(`Total: ${a2 + b2}`); // Total: 100


// 7. Display product details using template literals.

let productName3 = "Headphones";
let quantity3 = 2;
let price7 = 1500;

console.log(`
Product: ${productName3}
Quantity: ${quantity3}
Price per item: Rs. ${price7}
Total Amount: Rs. ${quantity3 * price7}
`);


