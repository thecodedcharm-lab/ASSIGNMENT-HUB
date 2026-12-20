// Assignment - Destructuring in JavaScript (ES6)
//========================================================================
// SECTION 1 => ARRAY DESTRUCTURING
//========================================================================

// Q1. What is array destructuring?

// Array destructuring is an ES6 feature that allows us to
// extract values from an array and store them in separate variables.

// We use it to write shorter and cleaner code.

// Example:

let student = ["Riya", 20, "Computer Science"];

let [name, age, branch] = student;

console.log(name, age, branch);


//------------------------------------------------------------------------
// Q2. Predict the output

let employee = ["Riya", 25, "Developer"];

let [empName, empAge, role] = employee;

console.log(empName);
console.log(empAge);
console.log(role);

// Output:
// Riya
// 25
// Developer


//------------------------------------------------------------------------
// Q3. Find and correct the error

let colors = ["Red", "Green", "Blue"];

// Incorrect:
// let { first, second, third } = colors;

// Correct:

let [first, second, third] = colors;

console.log(first, second, third);

// Output:
// Red Green Blue

// Explanation:
// Arrays use square brackets [] for destructuring.
// Curly braces {} are used for object destructuring.


//------------------------------------------------------------------------
// Q4. Product details

let product = ["Laptop", 50000, 2];

let [productName, price, quantity] = product;

console.log("Product:", productName);
console.log("Price:", price);
console.log("Quantity:", quantity);

// Output:
// Product: Laptop
// Price: 50000
// Quantity: 2


//------------------------------------------------------------------------
// Q5. Extract first three programming languages

let languages = ["JavaScript", "Python", "Java", "C++", "PHP"];

let [language1, language2, language3] = languages;

console.log(language1);
console.log(language2);
console.log(language3);

// Output:
// JavaScript
// Python
// Java


//------------------------------------------------------------------------
// Q6. Extract name, salary and city

let employeeDetails = ["Karan", "IT", 25000, "Ahmedabad"];

let [employeeName, , employeeSalary, employeeCity] = employeeDetails;

console.log(employeeName);
console.log(employeeSalary);
console.log(employeeCity);

// Output:
// Karan
// 25000
// Ahmedabad


//------------------------------------------------------------------------
// Q7. Book details

let book = ["Atomic Habits", "James Clear", 450, 2018];

let [title, author, bookPrice, year] = book;

console.log(`${title} was written by ${author}. Its price is Rs.${bookPrice} and it was published in ${year}.`);

// Output:
// Atomic Habits was written by James Clear.
// Its price is Rs.450 and it was published in 2018.


//========================================================================
// SECTION 2 => SKIP VALUES IN ARRAY DESTRUCTURING
//========================================================================

// Q1. How can we skip elements?

// We can skip array elements by leaving an empty space
// between commas during destructuring.

// Example:

let numbers = [10, 20, 30, 40];

let [a, , c] = numbers;

console.log(a);
console.log(c);

// Output:
// 10
// 30


//------------------------------------------------------------------------
// Q2. Predict the output

let numbers1 = [10, 20, 30, 40, 50];

let [firstNumber, , thirdNumber, , fifthNumber] = numbers1;

console.log(firstNumber);
console.log(thirdNumber);
console.log(fifthNumber);

// Output:
// 10
// 30
// 50


//------------------------------------------------------------------------
// Q3. Find and correct the mistake

let fruits = ["Apple", "Mango", "Orange"];

// Incorrect:
// let [firstFruit, thirdFruit] = fruits;

// Correct:

let [firstFruit, , thirdFruit] = fruits;

console.log(firstFruit);
console.log(thirdFruit);

// Output:
// Apple
// Orange


//------------------------------------------------------------------------
// Q4. Extract first and fourth subjects

let subjects = ["Maths", "Science", "English", "Computer", "Physics"];

let [firstSubject, , , fourthSubject] = subjects;

console.log(firstSubject);
console.log(fourthSubject);

// Output:
// Maths
// Computer


//------------------------------------------------------------------------
// Q5. Extract name, city and profession

let person = ["Amit", 22, "Male", "Ahmedabad", "Developer"];

let [personName, , , city, profession] = person;

console.log(personName);
console.log(city);
console.log(profession);

// Output:
// Amit
// Ahmedabad
// Developer


//------------------------------------------------------------------------
// Q6. Extract product name, brand and category

let details = ["Laptop", 45000, "Dell", 2, "Electronics"];

let [nameOfProduct, , brand, , category] = details;

console.log(nameOfProduct);
console.log(brand);
console.log(category);

// Output:
// Laptop
// Dell
// Electronics


//------------------------------------------------------------------------
// Q7. Extract first, third, fifth and seventh days

let days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
];

let [day1, , day3, , day5, , day7] = days;

console.log(day1);
console.log(day3);
console.log(day5);
console.log(day7);

// Output:
// Monday
// Wednesday
// Friday
// Sunday


//========================================================================
// SECTION 3 => DEFAULT VALUES IN ARRAY DESTRUCTURING
//========================================================================

// Q1. What are default values?

// Default values are values assigned to variables during destructuring.
// JavaScript uses them when the array element is missing
// or its value is undefined.


//------------------------------------------------------------------------
// Q2. Predict the output

let employee1 = ["Amit"];

let [name1, department = "IT"] = employee1;

console.log(name1);
console.log(department);

// Output:
// Amit
// IT


//------------------------------------------------------------------------
// Q3. Find and correct the mistake

let product1 = ["Mobile"];

let [mobileName, mobilePrice = 15000] = product1;

console.log(mobileName);
console.log(mobilePrice);

// Output:
// Mobile
// 15000

// Explanation:
// The original code was already correct.
// The default value is used because the second array element is missing.


//------------------------------------------------------------------------
// Q4. Name, age and city with default values

let person1 = ["Riya"];

let [personName1, age = 20, personCity = "Surat"] = person1;

console.log(personName1);
console.log(age);
console.log(personCity);

// Output:
// Riya
// 20
// Surat


//------------------------------------------------------------------------
// Q5. Laptop details with default values

let laptop = ["HP", 55000];

let [laptopBrand, laptopPrice, ram = "8GB", storage = "512GB"] = laptop;

console.log(laptopBrand);
console.log(laptopPrice);
console.log(ram);
console.log(storage);

// Output:
// HP
// 55000
// 8GB
// 512GB


//------------------------------------------------------------------------
// Q6. Predict the output

let data = ["JavaScript", undefined, null];

let [language, version = "ES6", category = "Programming"] = data;

console.log(language);
console.log(version);
console.log(category);

// Output:
// JavaScript
// ES6
// null

// Explanation:
// Default values are used when an element is missing or undefined.
// null is an actual value, so the default value is not used.


//------------------------------------------------------------------------
// Q7. Student details with default grade

let studentDetails = ["Rahul", 85];

let [studentName, marks, grade = "Not Assigned"] = studentDetails;

console.log(studentName);
console.log(marks);
console.log(grade);

// Output:
// Rahul
// 85
// Not Assigned


//========================================================================
// SECTION 4 => SWAP VARIABLES USING DESTRUCTURING
//========================================================================

// Q1. What is variable swapping?

// Variable swapping means exchanging the values of two variables.
// Array destructuring allows us to swap values without using a third variable.

// Example:

let x = 10;
let y = 20;

[x, y] = [y, x];


//------------------------------------------------------------------------
// Q2. Predict the output

let x1 = 50;
let y1 = 100;

[x1, y1] = [y1, x1];

console.log(x1);
console.log(y1);

// Output:
// 100
// 50


//------------------------------------------------------------------------
// Q3. Find and correct the error

let a1 = 15;
let b1 = 25;

// Incorrect:
// [a1, b1] = [a1, b1];

// Correct:

[a1, b1] = [b1, a1];

console.log(a1, b1);

// Output:
// 25 15


//------------------------------------------------------------------------
// Q4. Swap firstName and lastName

let firstName = "Rahul";
let lastName = "Sharma";

[firstName, lastName] = [lastName, firstName];

console.log(firstName);
console.log(lastName);

// Output:
// Sharma
// Rahul


//------------------------------------------------------------------------
// Q5. Rotate three variables

let a2 = 10;
let b2 = 20;
let c2 = 30;

[a2, b2, c2] = [c2, a2, b2];

console.log(a2);
console.log(b2);
console.log(c2);

// Output:
// 30
// 10
// 20


//------------------------------------------------------------------------
// Q6. Swap x and z without changing y

let x2 = 5;
let y2 = 10;
let z2 = 15;

[x2, z2] = [z2, x2];

console.log(x2);
console.log(y2);
console.log(z2);

// Output:
// 15
// 10
// 5


//------------------------------------------------------------------------
// Q7. Rotate player scores

let player1 = 80;
let player2 = 90;
let player3 = 100;

[player1, player2, player3] = [player3, player1, player2];

console.log("Player 1:", player1);
console.log("Player 2:", player2);
console.log("Player 3:", player3);

// Output:
// Player 1: 100
// Player 2: 80
// Player 3: 90


//========================================================================
// SECTION 5 => REST OPERATOR IN ARRAY DESTRUCTURING
//========================================================================

// Q1. What is the rest operator?

// The rest operator (...) collects the remaining array elements
// and stores them inside a new array.

// Example:

let values = [10, 20, 30, 40];

let [firstValue, ...remainingValues] = values;

console.log(firstValue);
console.log(remainingValues);

// Output:
// 10
// [20, 30, 40]


//------------------------------------------------------------------------
// Q2. Predict the output

let numbers2 = [5, 10, 15, 20, 25];

let [firstNumber1, secondNumber, ...remaining] = numbers2;

console.log(firstNumber1);
console.log(secondNumber);
console.log(remaining);

// Output:
// 5
// 10
// [15, 20, 25]


//------------------------------------------------------------------------
// Q3. Find and correct the error

let subjects1 = ["Maths", "English", "Science", "Computer"];

// Incorrect:
// let [...remainingSubjects, firstSubject1] = subjects1;

// Correct:

let [firstSubject1, ...remainingSubjects] = subjects1;

console.log(firstSubject1);
console.log(remainingSubjects);

// Output:
// Maths
// ['English', 'Science', 'Computer']

// Explanation:
// The rest element must always be the last element
// in an array destructuring pattern.


//------------------------------------------------------------------------
// Q4. Extract first two cities and remaining cities

let cities = [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Mumbai",
    "Pune"
];

let [city1, city2, ...otherCities] = cities;

console.log(city1);
console.log(city2);
console.log(otherCities);

// Output:
// Ahmedabad
// Surat
// ['Vadodara', 'Rajkot', 'Mumbai', 'Pune']


//------------------------------------------------------------------------
// Q5. Extract first mark and remaining marks

let marks1 = [85, 90, 78, 92, 88, 95];

let [firstMark, ...remainingMarks] = marks1;

console.log(firstMark);
console.log(remainingMarks);

// Output:
// 85
// [90, 78, 92, 88, 95]


//------------------------------------------------------------------------
// Q6. Extract first three students and remaining students

let students = [
    "Rahul",
    "Riya",
    "Amit",
    "Priya",
    "Karan",
    "Neha",
    "Arjun",
    "Mehul"
];

let [student1, student2, student3, ...remainingStudents] = students;

console.log(student1);
console.log(student2);
console.log(student3);
console.log(remainingStudents);

// Output:
// Rahul
// Riya
// Amit
// ['Priya', 'Karan', 'Neha', 'Arjun', 'Mehul']


//------------------------------------------------------------------------
// Q7. Extract products

let products = [
    "Laptop",
    "Mobile",
    "Tablet",
    "Keyboard",
    "Mouse",
    "Monitor"
];

let [mainProduct, secondaryProduct, ...otherProducts] = products;

console.log(mainProduct);
console.log(secondaryProduct);
console.log(otherProducts);

// Output:
// Laptop
// Mobile
// ['Tablet', 'Keyboard', 'Mouse', 'Monitor']


//========================================================================
// SECTION 6 => OBJECT DESTRUCTURING
//========================================================================

// Q1. What is object destructuring?

// Object destructuring is an ES6 feature that allows us to
// extract properties from an object and store them in variables.

// Difference:
// Array destructuring uses position and square brackets [].
// Object destructuring uses property names and curly braces {}.


//------------------------------------------------------------------------
// Q2. Predict the output

let car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};

let { brand, model, year } = car;

console.log(brand);
console.log(model);
console.log(year);

// Output:
// Toyota
// Fortuner
// 2024


//------------------------------------------------------------------------
// Q3. Find and correct the error

let employee2 = {
    name: "Rohan",
    salary: 35000,
    department: "Sales"
};

// Incorrect:
// let { employeeName, salary, department } = employee2;

// Correct:

let { name: employeeName, salary, department } = employee2;

console.log(employeeName, salary, department);

// Output:
// Rohan 35000 Sales

// Explanation:
// The object property is named name, not employeeName.
// We use name: employeeName to rename it.


//------------------------------------------------------------------------
// Q4. Mobile details

let mobile = {
    brand: "Samsung",
    model: "Galaxy S24",
    price: 75000,
    color: "Black"
};

let { brand: mobileBrand, model: mobileModel, price: mobilePrice, color } = mobile;

console.log(mobileBrand);
console.log(mobileModel);
console.log(mobilePrice);
console.log(color);

// Output:
// Samsung
// Galaxy S24
// 75000
// Black


//------------------------------------------------------------------------
// Q5. Extract name and city

let person2 = {
    name: "Neha",
    age: 22,
    city: "Vadodara",
    profession: "Designer",
    country: "India"
};

let { name: personName2, city: personCity2 } = person2;

console.log(personName2);
console.log(personCity2);

// Output:
// Neha
// Vadodara


//------------------------------------------------------------------------
// Q6. Extract courseName, fees and mode

let course = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online"
};

let { fees, mode, courseName } = course;

console.log(courseName);
console.log(fees);
console.log(mode);

// Output:
// Full Stack Development
// 30000
// Online


//------------------------------------------------------------------------
// Q7. Movie details

let movie = {
    name: "Interstellar",
    director: "Christopher Nolan",
    rating: 8.7,
    releaseYear: 2014
};

let { name: movieName, director, rating, releaseYear } = movie;

console.log(`${movieName} was directed by ${director}. It has a rating of ${rating} and was released in ${releaseYear}.`);

// Output:
// Interstellar was directed by Christopher Nolan.
// It has a rating of 8.7 and was released in 2014.


//========================================================================
// SECTION 7 => RENAME VARIABLES IN OBJECT DESTRUCTURING
//========================================================================

// Q1. What is variable renaming?

// Variable renaming allows us to give a different variable name
// to an object property while destructuring.

// Syntax:
// let { propertyName: newVariableName } = object;

// We use it to avoid naming conflicts and make variable names clearer.


//------------------------------------------------------------------------
// Q2. Predict the output

let user = {
    name: "Dhruv",
    age: 24
};

let { name: userName, age: userAge } = user;

console.log(userName);
console.log(userAge);

// Output:
// Dhruv
// 24


//------------------------------------------------------------------------
// Q3. Find and correct the error

let product2 = {
    name: "Keyboard",
    price: 1200
};

let { name: productName, price: productPrice } = product2;

console.log(productName);
console.log(productPrice);

// Output:
// Keyboard
// 1200

// Explanation:
// After renaming name to productName,
// we must use productName instead of name.


//------------------------------------------------------------------------
// Q4. Rename customer properties

let customer = {
    name: "Priya",
    city: "Rajkot",
    age: 25
};

let { name: customerName, city: customerCity } = customer;

console.log(customerName);
console.log(customerCity);

// Output:
// Priya
// Rajkot


//------------------------------------------------------------------------
// Q5. Rename teacher properties

let teacher = {
    name: "Anjali",
    subject: "JavaScript",
    experience: 5
};

let {
    name: teacherName,
    subject: subjectName,
    experience: yearsOfExperience
} = teacher;

console.log(teacherName);
console.log(subjectName);
console.log(yearsOfExperience);

// Output:
// Anjali
// JavaScript
// 5


//------------------------------------------------------------------------
// Q6. Rename laptop properties

let laptop1 = {
    brand: "Lenovo",
    price: 65000,
    processor: "Intel i7",
    ram: "16GB"
};

let {
    brand: laptopBrand,
    price: laptopPrice,
    processor: cpu,
    ram: memory
} = laptop1;

console.log(laptopBrand);
console.log(laptopPrice);
console.log(cpu);
console.log(memory);

// Output:
// Lenovo
// 65000
// Intel i7
// 16GB


//------------------------------------------------------------------------
// Q7. Extract names from two objects

let student1 = {
    name: "Rahul"
};

let teacher1 = {
    name: "Meena"
};

let { name: studentName1 } = student1;
let { name: teacherName1 } = teacher1;

console.log(studentName1);
console.log(teacherName1);

// Output:
// Rahul
// Meena


//========================================================================
// SECTION 8 => DEFAULT VALUES IN OBJECT DESTRUCTURING
//========================================================================

// Q1. What are default values?

// Default values are values assigned to variables during object
// destructuring when a property is missing or undefined.


//------------------------------------------------------------------------
// Q2. Predict the output

let employee3 = {
    name: "Kunal"
};

let { name: employeeName3, salary = 25000 } = employee3;

console.log(employeeName3);
console.log(salary);

// Output:
// Kunal
// 25000


//------------------------------------------------------------------------
// Q3. Find and correct the mistake

let user1 = {
    username: "admin"
};

// Incorrect:
// let { username, role = "User" } = user1;

// Correct:

let { username, role = "Admin" } = user1;

console.log(username);
console.log(role);

// Output:
// admin
// Admin


//------------------------------------------------------------------------
// Q4. Student details with default semester

let student2 = {
    name: "Riya",
    branch: "Computer Science"
};

let { name: studentName2, branch, semester = 3 } = student2;

console.log(studentName2);
console.log(branch);
console.log(semester);

// Output:
// Riya
// Computer Science
// 3


//------------------------------------------------------------------------
// Q5. Order details with default delivery status

let order = {
    product: "Headphones",
    quantity: 2
};

let {
    product: orderProduct,
    quantity: orderQuantity,
    deliveryStatus = "Pending"
} = order;

console.log(orderProduct);
console.log(orderQuantity);
console.log(deliveryStatus);

// Output:
// Headphones
// 2
// Pending


//------------------------------------------------------------------------
// Q6. Predict the output

let user2 = {
    name: "Aarav",
    city: null
};

let { name: userName2, city = "Ahmedabad", country = "India" } = user2;

console.log(userName2);
console.log(city);
console.log(country);

// Output:
// Aarav
// null
// India

// Explanation:
// city has the value null, so the default value is not used.
// country is missing, so its default value "India" is used.


//------------------------------------------------------------------------
// Q7. Event details with default values

let event = {
    eventName: "Tech Fest",
    location: "Ahmedabad"
};

let {
    eventName,
    location,
    date = "Not Announced",
    organizer = "College Committee"
} = event;

console.log(eventName);
console.log(location);
console.log(date);
console.log(organizer);

// Output:
// Tech Fest
// Ahmedabad
// Not Announced
// College Committee


//========================================================================
// SECTION 9 => NESTED OBJECT DESTRUCTURING
//========================================================================

// Q1. What is nested object destructuring?

// Nested object destructuring allows us to extract properties
// from objects that are inside another object.

// It is useful when working with objects containing multiple levels
// of nested information.


//------------------------------------------------------------------------
// Q2. Predict the output

let employee4 = {
    name: "Mehul",
    address: {
        city: "Surat",
        state: "Gujarat"
    }
};

let { address: { city: employeeCity1, state } } = employee4;

console.log(employeeCity1);
console.log(state);

// Output:
// Surat
// Gujarat


//------------------------------------------------------------------------
// Q3. Find and correct the error

let company = {
    name: "Tech Solutions",
    location: {
        city: "Pune",
        country: "India"
    }
};

// Incorrect:
// let { location: city } = company;

// Correct:

let {
    location: { city: companyCity }
} = company;

console.log(companyCity);

// Output:
// Pune

// Explanation:
// location: city extracts the complete location object
// and stores it in the variable city.
// To extract its city property, we need nested destructuring.


//------------------------------------------------------------------------
// Q4. Extract employee street and city

let employee5 = {
    name: "Ravi",
    address: {
        street: "MG Road",
        city: "Ahmedabad"
    }
};

let {
    address: { street, city: employeeCity2 }
} = employee5;

console.log(street);
console.log(employeeCity2);

// Output:
// MG Road
// Ahmedabad


//------------------------------------------------------------------------
// Q5. Extract principal name and school city

let school = {
    schoolName: "Bright Future School",

    principal: {
        name: "Anjali",
        experience: 15
    },

    location: {
        city: "Ahmedabad",
        state: "Gujarat"
    }
};

let {
    principal: { name: principalName },
    location: { city: schoolCity }
} = school;

console.log(principalName);
console.log(schoolCity);

// Output:
// Anjali
// Ahmedabad


//------------------------------------------------------------------------
// Q6. Extract nested product details

let product3 = {
    name: "Smart TV",

    specifications: {
        screen: "55 inches",
        resolution: "4K",

        connectivity: {
            wifi: true,
            bluetooth: true
        }
    }
};

let {
    name: smartTVName,
    specifications: {
        screen,
        resolution,
        connectivity: { wifi, bluetooth }
    }
} = product3;

console.log(smartTVName);
console.log(screen);
console.log(resolution);
console.log(wifi);
console.log(bluetooth);

// Output:
// Smart TV
// 55 inches
// 4K
// true
// true


//------------------------------------------------------------------------
// Q7. Extract all college details

let college = {
    collegeName: "CodingGita College",

    department: {
        departmentName: "Computer Science",
        hod: "Dr. Sharma"
    },

    contact: {
        email: "college@example.com",
        phone: "9876543210"
    }
};

let {
    collegeName,
    department: {
        departmentName,
        hod
    },
    contact: {
        email,
        phone
    }
} = college;

console.log(collegeName);
console.log(departmentName);
console.log(hod);
console.log(email);
console.log(phone);

// Output:
// CodingGita College
// Computer Science
// Dr. Sharma
// college@example.com
// 9876543210


//========================================================================
// SECTION 10 => DESTRUCTURING IN FUNCTION PARAMETERS
//========================================================================

// Q1. What is destructuring in function parameters?

// It allows us to extract object properties directly inside
// the function's parameter list.

// It makes code shorter and avoids repeatedly writing object.property.


//------------------------------------------------------------------------
// Q2. Predict the output

function display({ name, city }) {
    console.log(`${name} lives in ${city}`);
}

display({
    name: "Ishita",
    city: "Mumbai"
});

// Output:
// Ishita lives in Mumbai


//------------------------------------------------------------------------
// Q3. Find and correct the error

function showProduct({ name, price }) {
    console.log(name);
    console.log(price);
}

// Incorrect:
// showProduct("Laptop", 50000);

// Correct:

showProduct({
    name: "Laptop",
    price: 50000
});

// Output:
// Laptop
// 50000

// Explanation:
// The function expects one object containing name and price.
// We must pass an object instead of two separate arguments.


//------------------------------------------------------------------------
// Q4. Create showEmployee() function

function showEmployee({ name, department, salary }) {
    console.log("Name:", name);
    console.log("Department:", department);
    console.log("Salary:", salary);
}

showEmployee({
    name: "Rahul",
    department: "IT",
    salary: 35000
});

// Output:
// Name: Rahul
// Department: IT
// Salary: 35000


//------------------------------------------------------------------------
// Q5. Create displayBook() function

function displayBook({ title, author, price }) {
    console.log("Title:", title);
    console.log("Author:", author);
    console.log("Price:", price);
}

displayBook({
    title: "Atomic Habits",
    author: "James Clear",
    price: 450
});

// Output:
// Title: Atomic Habits
// Author: James Clear
// Price: 450


//------------------------------------------------------------------------
// Q6. Calculate bill using parameter destructuring

function calculateBill({ price, quantity, discount }) {
    let total = price * quantity;
    let finalAmount = total - discount;

    return finalAmount;
}

console.log(calculateBill({
    price: 1000,
    quantity: 2,
    discount: 200
}));

// Output:
// 1800

// Explanation:
// Total = 1000 * 2 = 2000
// Final Amount = 2000 - 200 = 1800


//------------------------------------------------------------------------
// Q7. Nested destructuring in function parameters

function displayStudent({
    name,
    branch,
    address: { city, state }
}) {
    console.log("Name:", name);
    console.log("Branch:", branch);
    console.log("City:", city);
    console.log("State:", state);
}

displayStudent({
    name: "Riya",
    branch: "Computer Science",

    address: {
        city: "Ahmedabad",
        state: "Gujarat"
    }
});

// Output:
// Name: Riya
// Branch: Computer Science
// City: Ahmedabad
// State: Gujarat
