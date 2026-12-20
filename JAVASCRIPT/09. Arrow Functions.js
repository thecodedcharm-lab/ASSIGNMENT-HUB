// Assignment - Arrow Functions in JavaScript
//========================================================================
// SECTION 1 => WHAT ARE ARROW FUNCTIONS?
//========================================================================

// 1. Guess the output

const greet = () => {
    console.log("Hello Students!");
};

greet();

// Output:
// Hello Students!


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// function welcome = () => {
//     console.log("Welcome to JavaScript");
// }

// Correct:

const welcome = () => {
    console.log("Welcome to JavaScript");
};

welcome();

// Output:
// Welcome to JavaScript


//------------------------------------------------------------------------
// 3. What is an arrow function?

// An arrow function is a shorter way of writing a function in JavaScript.
// It uses the => symbol instead of the function keyword.

// Normal function:
// function greet() {
//     console.log("Hello");
// }

// Arrow function:
const greetStudent = () => {
    console.log("Hello");
};


//------------------------------------------------------------------------
// 4. Write an arrow function named sayHello

const sayHello = () => {
    console.log("Hello Students!");
};

sayHello();

// Output:
// Hello Students!


//------------------------------------------------------------------------
// 5. Convert normal function into arrow function

const introduce = () => {
    console.log("I am learning arrow functions");
};

introduce();


//========================================================================
// SECTION 2 => ARROW FUNCTION SYNTAX
//========================================================================

// 1. Guess the output

const add = (a, b) => {
    console.log(a + b);
};

add(15, 25);

// Output:
// 40


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const multiply = a, b => {
//     console.log(a * b);
// };

// Correct:

const multiply = (a, b) => {
    console.log(a * b);
};

multiply(4, 5);

// Output:
// 20


//------------------------------------------------------------------------
// 3. Explain the basic syntax

// const       -> Used to declare the function variable.
// parameters -> Values accepted by the function.
// =>          -> Arrow function symbol.
// {}          -> Contains the function body.

// Example:

const greetPerson = (name) => {
    console.log("Hello " + name);
};

greetPerson("Rahul");

// Output:
// Hello Rahul


//------------------------------------------------------------------------
// 4. Write an arrow function named subtract

const subtract = (a, b) => {
    console.log(a - b);
};

subtract(20, 8);

// Output:
// 12


//------------------------------------------------------------------------
// 5. Arrow function with three parameters

const sum = (a, b, c) => {
    console.log(a + b + c);
};

sum(10, 20, 30);

// Output:
// 60


//========================================================================
// SECTION 3 => ARROW FUNCTIONS WITH DIFFERENT PARAMETERS
//========================================================================

// 1. Guess the output

const square = num => {
    console.log(num * num);
};

square(6);

// Output:
// 36


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const greet = name {
//     console.log("Hello " + name);
// };

// Correct:

const greetName = name => {
    console.log("Hello " + name);
};

greetName("Rahul");

// Output:
// Hello Rahul


//------------------------------------------------------------------------
// 3. When are parentheses optional?

// Parentheses are optional when an arrow function has exactly one parameter.

// Example:
const cube = num => {
    return num * num * num;
};

// Parentheses are compulsory when:
// 1. There are no parameters.
// 2. There are two or more parameters.

// Examples:

const hello = () => {
    console.log("Hello");
};

const multiplyNumbers = (a, b) => {
    console.log(a * b);
};


//------------------------------------------------------------------------
// 4. Arrow function without parameters

const learning = () => {
    console.log("Learning JavaScript is fun!");
};

learning();

// Output:
// Learning JavaScript is fun!


//------------------------------------------------------------------------
// 5. Three arrow functions

// No parameters
const message = () => {
    console.log("Welcome to JavaScript");
};

message();

// Single parameter - Cube
const findCube = num => {
    console.log(num * num * num);
};

findCube(3);

// Two parameters - Product
const findProduct = (a, b) => {
    console.log(a * b);
};

findProduct(5, 4);

// Output:
// Welcome to JavaScript
// 27
// 20


//========================================================================
// SECTION 4 => ARROW FUNCTION WITH RETURN
//========================================================================

// 1. Guess the output

const multiplyResult = (a, b) => {
    return a * b;
};

console.log(multiplyResult(7, 8));

// Output:
// 56


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const divide = (a, b) => {
//     a / b;
// };

// Correct:

const divide = (a, b) => {
    return a / b;
};

console.log(divide(20, 5));

// Output:
// 4


//------------------------------------------------------------------------
// 3. Purpose of return

// The return keyword sends a value back from a function.
// If we forget return inside curly braces, the function returns undefined.

// Example:

const example = () => {
    10 + 20;
};

console.log(example());

// Output:
// undefined


//------------------------------------------------------------------------
// 4. Arrow function that returns square

const findSquare = num => {
    return num * num;
};

console.log(findSquare(5));

// Output:
// 25


//------------------------------------------------------------------------
// 5. Pass or Fail

const checkResult = marks => {
    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
};

console.log(checkResult(75));
console.log(checkResult(30));

// Output:
// Pass
// Fail


//========================================================================
// SECTION 5 => IMPLICIT RETURN
//========================================================================

// 1. Guess the output

const double = num => num * 2;

console.log(double(12));

// Output:
// 24


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const add = (a, b) => return a + b;

// Correct:

const addNumbers = (a, b) => a + b;

console.log(addNumbers(10, 15));

// Output:
// 25


//------------------------------------------------------------------------
// 3. What is implicit return?

// Implicit return means returning a value without writing the return keyword.
// It is used when the function contains only one expression.

// With curly braces:
const square1 = num => {
    return num * num;
};

// Without curly braces:
const square2 = num => num * num;


//------------------------------------------------------------------------
// 4. Convert into implicit return

const square3 = num => num * num;

console.log(square3(6));

// Output:
// 36


//------------------------------------------------------------------------
// 5. Average using implicit return

const average = (a, b) => (a + b) / 2;

console.log(average(10, 20));

// Output:
// 15


//========================================================================
// SECTION 6 => RETURNING AN OBJECT IN ARROW FUNCTIONS
//========================================================================

// 1. Guess the output

const getStudent = () => ({
    name: "Rahul",
    age: 20
});

console.log(getStudent());

// Output:
// { name: 'Rahul', age: 20 }


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const getStudent = () => {
//     name: "Rahul",
//     age: 20
// };

// Correct:

const getStudentDetails = () => ({
    name: "Rahul",
    age: 20
});

console.log(getStudentDetails());

// Output:
// { name: 'Rahul', age: 20 }


//------------------------------------------------------------------------
// 3. Why do we wrap an object in parentheses?

// Parentheses tell JavaScript that the curly braces represent an object.
// Without parentheses, JavaScript treats the curly braces as the function body.

// Correct:
const getDetails = () => ({
    name: "Krishna",
    age: 20
});


//------------------------------------------------------------------------
// 4. Create a book object

const createBook = () => ({
    title: "JavaScript Basics",
    author: "Rahul"
});

console.log(createBook());

// Output:
// { title: 'JavaScript Basics', author: 'Rahul' }


//------------------------------------------------------------------------
// 5. Convert normal function into arrow function

const getUser = () => ({
    id: 101,
    name: "Krishna"
});

console.log(getUser());

// Output:
// { id: 101, name: 'Krishna' }


//========================================================================
// SECTION 7 => ARROW FUNCTIONS WITH DEFAULT PARAMETERS
//========================================================================

// 1. Guess the output

const greetDefault = (name = "Guest") => {
    console.log("Hello " + name);
};

greetDefault();
greetDefault("Arjun");

// Output:
// Hello Guest
// Hello Arjun


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const greet = (name = "Guest") {
//     console.log("Hello " + name);
// };

// Correct:

const greetWithDefault = (name = "Guest") => {
    console.log("Hello " + name);
};

greetWithDefault();

// Output:
// Hello Guest


//------------------------------------------------------------------------
// 3. What are default parameters?

// Default parameters are values assigned to function parameters.
// They are used when no argument is provided or undefined is passed.

// Example:

const welcomeStudent = (name = "Student") => {
    console.log("Welcome, " + name + "!");
};

welcomeStudent();

// Output:
// Welcome, Student!


//------------------------------------------------------------------------
// 4. Welcome function with default value

const welcome = (name = "Student") => {
    console.log("Welcome, " + name + "!");
};

welcome();
welcome("Krishna");

// Output:
// Welcome, Student!
// Welcome, Krishna!


//------------------------------------------------------------------------
// 5. Sum with default parameter

const sumDefault = (a, b = 10) => {
    return a + b;
};

console.log(sumDefault(5));
console.log(sumDefault(5, 20));

// Output:
// 15
// 25


//========================================================================
// SECTION 8 => ARROW FUNCTIONS WITH ARRAY METHODS
//========================================================================


//------------------------------------------------------------------------
// A. forEach()
//------------------------------------------------------------------------

// 1. Guess the output

const numbers1 = [10, 20, 30, 40];

numbers1.forEach(num => {
    console.log(num);
});

// Output:
// 10
// 20
// 30
// 40


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// numbers.forEach(num {
//     console.log(num * 2);
// });

// Correct:

const numbers2 = [5, 10, 15];

numbers2.forEach(num => {
    console.log(num * 2);
});

// Output:
// 10
// 20
// 30


//------------------------------------------------------------------------
// 3. Purpose of forEach()

// forEach() is used to perform an operation on every array element.
// It does not return a new array.
// Its return value is undefined.


//------------------------------------------------------------------------
// 4. Print each fruit

const fruits = ["Apple", "Banana", "Mango"];

fruits.forEach(fruit => {
    console.log(fruit);
});

// Output:
// Apple
// Banana
// Mango


//------------------------------------------------------------------------
// 5. Print square of every number

const numbers3 = [2, 4, 6, 8];

numbers3.forEach(num => {
    console.log(num * num);
});

// Output:
// 4
// 16
// 36
// 64


//------------------------------------------------------------------------
// 6. Print student names and marks

const students1 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

students1.forEach(student => {
    console.log(student.name + " scored " + student.marks + " marks");
});

// Output:
// Jenil scored 85 marks
// Krishna scored 92 marks
// Arjun scored 78 marks
// Rahul scored 95 marks


//------------------------------------------------------------------------
// 7. Print total price of each product

const cart1 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};

cart1.items.forEach(item => {
    console.log(item.product + " : " + item.price * item.quantity);
});

// Output:
// Laptop : 45000
// Mouse : 1600
// Keyboard : 1500


//------------------------------------------------------------------------
// B. map()
//------------------------------------------------------------------------

// 1. Guess the output

const numbers4 = [1, 2, 3, 4];

const squares = numbers4.map(num => num * num);

console.log(squares);

// Output:
// [1, 4, 9, 16]


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const result = numbers.map(num => {
//     num + 5;
// });

// Correct:

const numbers5 = [10, 20, 30];

const result = numbers5.map(num => {
    return num + 5;
});

console.log(result);

// Output:
// [15, 25, 35]


//------------------------------------------------------------------------
// 3. Difference between map() and forEach()

// forEach():
// Used to perform an operation on each array element.
// Does not return a new array.

// map():
// Used to transform each array element.
// Returns a new array containing the transformed values.


//------------------------------------------------------------------------
// 4. Increase every number by 10

const numbers6 = [5, 10, 15, 20];

const increasedNumbers = numbers6.map(num => num + 10);

console.log(increasedNumbers);

// Output:
// [15, 20, 25, 30]


//------------------------------------------------------------------------
// 5. Convert names into uppercase

const names = ["rahul", "krishna", "arjun"];

const upperNames = names.map(name => name.toUpperCase());

console.log(upperNames);

// Output:
// ['RAHUL', 'KRISHNA', 'ARJUN']


//------------------------------------------------------------------------
// 6. Convert movie titles into uppercase

const movies1 = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const movieTitles = movies1.map(movie => movie.title.toUpperCase());

console.log(movieTitles);

// Output:
// ['INCEPTION', 'INTERSTELLAR', 'THE DARK KNIGHT', 'TENET']


//------------------------------------------------------------------------
// 7. Add 5 bonus marks to every student

const students2 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

const updatedStudents = students2.map(student => ({
    name: student.name,
    updatedMarks: student.marks + 5
}));

console.log(updatedStudents);

// Output:
// [
//   { name: 'Jenil', updatedMarks: 90 },
//   { name: 'Krishna', updatedMarks: 97 },
//   { name: 'Arjun', updatedMarks: 83 },
//   { name: 'Rahul', updatedMarks: 100 }
// ]


//------------------------------------------------------------------------
// C. filter()
//------------------------------------------------------------------------

// 1. Guess the output

const numbers7 = [10, 15, 20, 25, 30];

const filteredNumbers = numbers7.filter(num => num >= 20);

console.log(filteredNumbers);

// Output:
// [20, 25, 30]


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const result = numbers.filter(num => {
//     num > 10;
// });

// Correct:

const numbers8 = [5, 12, 18, 7, 25];

const filteredResult = numbers8.filter(num => {
    return num > 10;
});

console.log(filteredResult);

// Output:
// [12, 18, 25]


//------------------------------------------------------------------------
// 3. Purpose of filter()

// filter() checks every array element against a condition.
// It returns a new array containing only the elements
// that satisfy the condition.


//------------------------------------------------------------------------
// 4. Get all even numbers

const numbers9 = [11, 14, 17, 20, 23, 26];

const evenNumbers = numbers9.filter(num => num % 2 === 0);

console.log(evenNumbers);

// Output:
// [14, 20, 26]


//------------------------------------------------------------------------
// 5. Get marks greater than 80

const marks = [75, 88, 92, 60, 85, 70];

const passedMarks = marks.filter(mark => mark > 80);

console.log(passedMarks);

// Output:
// [88, 92, 85]


//------------------------------------------------------------------------
// 6. Filter movies with rating 8.5 or higher

const movies2 = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const highRatedMovies = movies2.filter(movie => movie.rating >= 8.5);

console.log(highRatedMovies);

// Output:
// [
//   { title: 'Inception', rating: 8.8 },
//   { title: 'Interstellar', rating: 8.6 },
//   { title: 'The Dark Knight', rating: 9 }
// ]


//------------------------------------------------------------------------
// 7. Filter cart products with total price greater than 2000

const cart2 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

const expensiveItems = cart2.items.filter(item => {
    return item.price * item.quantity > 2000;
});

console.log(expensiveItems);

// Output:
// [
//   { product: 'Laptop', price: 45000, quantity: 1 },
//   { product: 'Headphones', price: 2500, quantity: 1 }
// ]


//------------------------------------------------------------------------
// D. reduce()
//------------------------------------------------------------------------

// 1. Guess the output

const fruits1 = ["Apple", "Banana", "Mango", "Apple", "Orange"];

const fruitResult = fruits1.reduce((acc, fruit) => {
    return acc + fruit + " ";
}, "");

console.log(fruitResult);

// Output:
// Apple Banana Mango Apple Orange


//------------------------------------------------------------------------
// 2. Debug the code

// Incorrect:
// const total = numbers.reduce((sum, num) => {
//     sum + num;
// }, 0);

// Correct:

const numbers10 = [5, 10, 15, 20];

const total = numbers10.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);

// Output:
// 50


//------------------------------------------------------------------------
// 3. Purpose of reduce()

// reduce() processes all array elements and combines them
// into one final value.
// It can return a number, string, object, array, or another value.


//------------------------------------------------------------------------
// 4. Count the frequency of each character

const str = "CodingGita";

const frequency = str.split("").reduce((acc, char) => {
    if (acc[char]) {
        acc[char]++;
    } else {
        acc[char] = 1;
    }

    return acc;
}, {});

Object.entries(frequency).forEach(([char, count]) => {
    console.log(char + " : " + count);
});

// Output:
// C : 1
// o : 1
// d : 1
// i : 2
// n : 1
// g : 1
// G : 1
// t : 1
// a : 1


//------------------------------------------------------------------------
// 5. Calculate the product of all numbers

const numbers11 = [2, 3, 4, 5];

const product = numbers11.reduce((acc, num) => {
    return acc * num;
}, 1);

console.log(product);

// Output:
// 120


//------------------------------------------------------------------------
// 6. Calculate total cart amount

const cart3 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

const cartTotal = cart3.items.reduce((total, item) => {
    return total + item.price * item.quantity;
}, 0);

console.log(cartTotal);

// Output:
// 50600


//------------------------------------------------------------------------
// 7. Group movies by release year

const data = {
    movies: [
        { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
        { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
        { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
        { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
        { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
    ]
};

const groupedMovies = data.movies.reduce((acc, movie) => {
    const year = movie.yearOfRelease;

    if (!acc[year]) {
        acc[year] = [];
    }

    acc[year].push(movie.name);

    return acc;
}, {});

Object.keys(groupedMovies)
    .sort()
    .forEach(year => {
        console.log(year + " : " + groupedMovies[year].join(", "));
    });

// Output:
// 2009 : 3 Idiots, Avatar
// 2010 : Inception
// 2014 : Interstellar
// 2016 : Dangal
