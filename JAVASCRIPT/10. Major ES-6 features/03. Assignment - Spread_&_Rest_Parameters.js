// Assignment - Spread(...) & Rest(...) operator in JS(ES6)
//========================================================================
// Spread with Arrays

// 1.
// Create a new array that is an exact copy of [10, 20, 30]
// using the spread operator. Then add the number 40 at the 
// end of the new array without changing the original.

let arr1 = [10,20,30]
let arr2 = [...arr1]
arr2 = [...arr1,40]
console.log(arr1)
console.log(arr2)

// 2.
// You have two arrays:
let frontend = ["HTML", "CSS"]
let backend = ["Node", "MongoDB"]
// Merge them into a single array called fullStack using spread.
let fullStack = [...frontend,...backend]
console.log(fullStack)

//3.
// Given the array 
let scores = [45, 67, 89, 32, 90]
// create a new array that contains 0 at the beginning,
// all the scores in the middle, and 100 at the end.
// Also convert the string "JavaScript" into an array of 
// individual characters using spread.
let updatedScore = [0,...scores,100]
console.log(updatedScore)

let string = "JavaScript"
console.log([...string])

//========================================================================
// Spread with Objects

// 1.
// Make a shallow copy of this object using spread:
let student = { name: "Arjun", age: 19 }
let newStudent = {...student}
console.log(student)
console.log(newStudent)

// 2.
// Merge these two objects into one:
let personal = { name: "Krishna", city: "Ahmedabad" }
let academic = { branch: "CSE", year: 2 }
let info = {...personal,...academic}
console.log(info)

// 3.
// Start with this object:
let user = { name: "Jenil", age: 20, city: "Surat" }
// Create a new object that keeps all existing properties,
// changes the age to 21, and adds a new property college:
// "CodingGita". Make sure the original object remains unchanged.
let newUser = {...user,college:"CodingGita"}
newUser.age = 21
console.log(user)
console.log(newUser)

//========================================================================
// Spread in Function Calls

// 1.
// Write a function multiply(a, b, c) that returns the product of 
// three numbers. Then call it by spreading the array [2, 4, 5].

function multiply(a, b, c){
    return a*b*c
}
let numbers = [2,3,4]
let result = multiply(...numbers)
console.log(result)

// 2.
// Use the spread operator with Math.max() to find the highest
// number from the array [78, 92, 65, 88, 95].

let array = [78, 92, 65, 88, 95]
result = (Math.max(...array))
console.log(result)

// 3.
// Create a function introduce(name, age, city) that prints a 
// sentence using the three parameters. Call this function by 
// spreading an array that contains a name, age, and city. 
// Also demonstrate what happens if the array has more or fewer
// than 3 elements.

function introduce(name, age, city) {
  console.log(`Hi, I'm ${name}, ${age} years old, from ${city}.`);
}

let person = ["Khushi", 19, "Ahmedabad"];
introduce(...person);

let incomplete = ["Khushi", 19];
introduce(...incomplete);

let extra = ["Khushi", 19, "Ahmedabad", "CSE", "Year 2"];
introduce(...extra);

//========================================================================
// Rest in Function Parameters

// 1.
// Write a function sumAll(...numbers) that accepts any number of arguments
// and returns their total sum.

function sumAll(...numbers) {
    let total = 0
    for (let num in numbers){
        total+=num
    }
    return total;
}

// 2.
// Create a function showDetails(firstName, ...otherInfo) that 
// prints the first name separately and the remaining values as 
// an array.

function showDetails(firstName, ...otherInfo) {
    console.log("First Name :", firstName);
    console.log("Details :", otherInfo);
}
showDetails("khushi", { Age: 18, course: "B.tech" });

// 3.
// Write a function calculateAverage(...marks) that takes any
// number of marks, calculates their average, and returns it. 
// If no marks are passed, return 0. Also handle the case
// where only one mark is given.

function calculateAverage(...marks) {
    if (marks.length === 0) {
        return 0;
    }
    let total = 0
    for (let i = 0;i < marks.length; i++ ){
        total += marks[i]
    }
    
    const average = total / marks.length;
    return average;
}

console.log(calculateAverage(80, 90, 100)); // 90
console.log(calculateAverage(75));          // 75 
console.log(calculateAverage());            // 0  

//========================================================================
// Rest in Array Destructuring

// 1.
// From this object:
let student123 = { name: "Arjun", age: 19, branch: "CSE" }
// Extract the name into a variable and put the remaining
// properties into a new object called details.

const { name, ...details } = student123;

console.log(name);   
console.log(details); 

// 2.
let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }
// Extract title and price into separate variables and
// collect the rest of the properties into an object 
// called info.

let {title, price, ...ExtraInfo}=product
console.log(title)
console.log(price)
console.log(ExtraInfo)

// 3.
// Start with this object:
let User = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }
// Extract name and skills. Put everything else into a new
// object called profile. Then create a function that
// accepts any number of additional skills using rest
// and returns a new skills array that combines the original
// skills with the new ones.

const { name_123, skills, ...profile } = User;

console.log(name_123);    
console.log(skills);  
console.log(profile); 

function addSkills(originalSkills, ...newSkills) {
    return [...originalSkills, ...newSkills];
}
const updatedSkills = addSkills(skills, "React", "Node.js");
console.log(updatedSkills); 
console.log(skills); 
//========================================================================
