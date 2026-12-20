// Assignment - Enhanced Object Literals (ES6)
//========================================================================
// 1. What Are Enhanced Object Literals?

// 1.
// Create a book object containing title, author, price, and pages.
// Use modern JavaScript object literal syntax.

let book = {
    title: "Atomic Habits",
    author: "James Clear",
    price: 450,
    pages: 320
};

console.log(book);

// 2.
// Create a function createEmployee() that accepts name, age,
// department, and salary as parameters and returns an employee object.
// Avoid unnecessary repetition.

function createEmployee(name, age, department, salary) {
    return {
        name,
        age,
        department,
        salary
    };
}

let employee = createEmployee("Khushi", 19, "IT", 30000);
console.log(employee);

// 3.
// Create a function createProduct() that accepts product details
// and returns an object containing:
// - Product information.
// - A method to calculate the discount price.
// - A dynamically generated property for category-wise rating.

function createProduct(name, price, discount, category, rating) {
    return {
        name,
        price,
        discount,

        calculateDiscountPrice() {
            return price - (price * discount / 100);
        },

        [`${category}Rating`]: rating
    };
}

let product1 = createProduct("Laptop", 50000, 10, "Electronics", 4.5);

console.log(product1);
console.log(product1.calculateDiscountPrice());

//========================================================================
// 2. Property Shorthand

// 1.
// Create three variables: name, age, and city.
// Create a student object using property shorthand.

let name = "Khushi";
let age = 19;
let city = "Ahmedabad";

let student1 = {
    name,
    age,
    city
};

console.log(student1);

// 2.
// Create a function createMobile() that accepts brand, model,
// and price as parameters and returns an object using property shorthand.

function createMobile(brand, model, price) {
    return {
        brand,
        model,
        price
    };
}

let mobile = createMobile("Apple", "iPhone 16", 75000);
console.log(mobile);

// 3.
// Create a function createEmployee() that accepts name, age,
// salary, and department.
//
// Return an object containing:
// - All input properties.
// - isPermanent with default value true.
// - joiningYear with current year.
// - annualSalary calculated from monthly salary.

function createEmployee(name, age, salary, department, isPermanent = true) {
    let joiningYear = new Date().getFullYear();
    let annualSalary = salary * 12;

    return {
        name,
        age,
        salary,
        department,
        isPermanent,
        joiningYear,
        annualSalary
    };
}

let employee2 = createEmployee("Arjun", 21, 30000, "CSE");

console.log(employee2);

//========================================================================
// 3. Method Shorthand

// 1.
// Create a calculator object with two properties, a and b.
// Add a method add() that prints their sum using method shorthand.

let calculator = {
    a: 10,
    b: 20,

    add() {
        console.log(this.a + this.b);
    }
};

calculator.add();

// 2.
// Create a student object with name, age, and marks.
//
// Add methods:
// - showDetails() prints student details.
// - checkResult() prints Pass if marks >= 40, otherwise Fail.

let student2 = {
    name: "Krishna",
    age: 20,
    marks: 85,

    showDetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Marks:", this.marks);
    },

    checkResult() {
        if (this.marks >= 40) {
            console.log("Pass");
        } else {
            console.log("Fail");
        }
    }
};

student2.showDetails();
student2.checkResult();

// 3.
// Create a bankAccount object with accountHolder, balance,
// and accountNumber.
//
// Add methods:
// - deposit(amount)
// - withdraw(amount)
// - checkBalance()
// - transfer(amount, anotherAccount)
//
// Use this to access and update object properties.

let bankAccount = {
    accountHolder: "Khushi",
    balance: 10000,
    accountNumber: 123456,

    deposit(amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
    },

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
        } else {
            console.log("Insufficient Balance");
        }
    },

    checkBalance() {
        console.log("Current Balance:", this.balance);
    },

    transfer(amount, anotherAccount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            anotherAccount.balance += amount;
            console.log("Transfer Successful");
        } else {
            console.log("Insufficient Balance");
        }
    }
};

let anotherAccount = {
    accountHolder: "Arjun",
    balance: 5000,
    accountNumber: 654321
};

bankAccount.deposit(2000);
bankAccount.withdraw(1000);
bankAccount.checkBalance();

bankAccount.transfer(3000, anotherAccount);

bankAccount.checkBalance();
console.log(anotherAccount);

//========================================================================
// 4. Computed Property Names

// 1.
// Given the variable key, create an object where its value
// becomes the property value.

const key = "marks";

let marksObject = {
    [key]: 95
};

console.log(marksObject);

// 2.
// Given subject1, subject2, and subject3,
// create a studentMarks object using computed property names.

const subject1 = "Maths";
const subject2 = "Science";
const subject3 = "English";

let studentMarks = {
    [subject1]: 90,
    [subject2]: 85,
    [subject3]: 92
};

console.log(studentMarks);

// 3.
// Create a function createReport() that accepts studentName,
// year, and marks.
//
// Return an object containing:
// - name
// - year
// - Dynamic property marks_<year>
// - Dynamic property result_<year>

function createReport(studentName, year, marks) {
    return {
        name: studentName,
        year,

        [`marks_${year}`]: marks,

        [`result_${year}`]: marks >= 40 ? "Pass" : "Fail"
    };
}

let report = createReport("Arjun", 2025, 85);

console.log(report);

//========================================================================
// 5. Combining All Three Features

// 1.
// Create a student object using:
// - Property shorthand for name and age.
// - Method shorthand for showDetails().
// - Computed property name to store marks under "Maths".

let studentName = "Khushi";
let studentAge = 19;
let subject = "Maths";

let student3 = {
    studentName,
    studentAge,

    [subject]: 95,

    showDetails() {
        console.log("Name:", this.studentName);
        console.log("Age:", this.studentAge);
        console.log("Maths Marks:", this[subject]);
    }
};

student3.showDetails();

// 2.
// Create a product object using:
// - Property shorthand for name, price, and quantity.
// - Method shorthand for calculateTotal().
// - Computed property name to store available stock under
//   a dynamically provided warehouse or store location.

let productName = "Laptop";
let productPrice = 50000;
let quantity = 2;
let location = "Ahmedabad";

let product2 = {
    name: productName,
    price: productPrice,
    quantity,

    calculateTotal() {
        return this.price * this.quantity;
    },

    [location]: 50
};

console.log(product2);
console.log("Total Price:", product2.calculateTotal());

// 3.
// Create a function createEmployee() that accepts name, age,
// department, salary, and joiningYear.
//
// Return an object containing:
// - All input details using property shorthand.
// - Computed property experience_<joiningYear>.
// - Method showDetails().
// - Method calculateBonus() that returns 10% of annual salary.

function createEmployee(name, age, department, salary, joiningYear) {
    let experience = new Date().getFullYear() - joiningYear;

    return {
        name,
        age,
        department,
        salary,
        joiningYear,

        [`experience_${joiningYear}`]: experience,

        showDetails() {
            console.log("Name:", this.name);
            console.log("Age:", this.age);
            console.log("Department:", this.department);
            console.log("Salary:", this.salary);
            console.log("Joining Year:", this.joiningYear);
            console.log("Experience:", this[`experience_${joiningYear}`]);
        },

        calculateBonus() {
            return (this.salary * 12) * 0.10;
        }
    };
}

let employee3 = createEmployee("Khushi", 19, "IT", 30000, 2024);

employee3.showDetails();

console.log("Annual Bonus:", employee3.calculateBonus());

//========================================================================
// 6. Practical Use Cases

// 1.
// Returning Objects from Functions
//
// Create a function getStudent() that declares name, age,
// and branch variables and returns an object using property shorthand.

function getStudent() {
    let name = "Arjun";
    let age = 19;
    let branch = "CSE";

    return {
        name,
        age,
        branch
    };
}

let student4 = getStudent();

console.log(student4);

// 2.
// Dynamic Form Fields
//
// Create a function createFormData() that accepts a field name
// and its value.
//
// Return an object that stores the value using the given
// field name as a dynamic property.

function createFormData(fieldName, value) {
    return {
        [fieldName]: value
    };
}

let formData = createFormData("email", "student@gmail.com");

console.log(formData);

// 3.
// API Response Formatting
//
// Create a function sendResponse(statusCode, data, message)
// that returns an object containing:
// - statusCode
// - data
// - message
// - timestamp using Date.now()
// - Computed property http_<statusCode> storing a boolean.

function sendResponse(statusCode, data, message) {
    return {
        statusCode,
        data,
        message,
        timestamp: Date.now(),

        [`http_${statusCode}`]: statusCode < 400
    };
}

let response = sendResponse(200, { name: "Khushi" }, "Success");

console.log(response);

//========================================================================
