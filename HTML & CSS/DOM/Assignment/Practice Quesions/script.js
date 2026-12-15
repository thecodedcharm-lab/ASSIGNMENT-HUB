// ASSIGNMENTS 1–10

// 1. Change Text on Click

document.getElementById("q1Btn").addEventListener("click", function () {
    document.getElementById("q1Text").innerHTML = "Button was clicked!";
});


// 2. Change Style on Click

document.getElementById("q2Btn").addEventListener("click", function () {
    let heading = document.getElementById("q2Text");

    heading.style.color = "purple";
    heading.style.fontSize = "28px";
    heading.style.backgroundColor = "lightyellow";
});


// 3. Toggle Text and Color

let q3Open = false;

document.getElementById("q3Btn").addEventListener("click", function () {
    let box = document.getElementById("q3Box");

    if (q3Open) {
        box.innerHTML = "Hello There!";
        box.style.backgroundColor = "#f4eaf2";
    } else {
        box.innerHTML = "Text Changed!";
        box.style.backgroundColor = "lightblue";
    }

    q3Open = !q3Open;
});


// 4. Live Character Counter

document.getElementById("q4Input").addEventListener("input", function () {
    let count = document.getElementById("q4Count");

    count.innerHTML = this.value.length;

    count.style.color = this.value.length > 40 ? "red" : "black";
});


// 5. Form Submission Message

document.getElementById("q5Form").addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("q5Message").innerHTML =
        "Thank you, " + document.getElementById("q5Name").value + "!";

    document.getElementById("q5Name").value = "";
});


// 6. Keyboard Color Changer

function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        document.getElementById("q6Box").style.backgroundColor = randomColor();
        document.getElementById("q36Box").style.backgroundColor = randomColor();
    }
});


// 7. Counter App

let q7Number = 0;

function updateQ7() {
    let item = document.getElementById("q7Count");

    item.innerHTML = q7Number;

    item.style.color = q7Number > 0 ? "green" :
                       q7Number < 0 ? "red" : "black";
}

document.getElementById("q7Plus").addEventListener("click", function () {
    q7Number++;
    updateQ7();
});

document.getElementById("q7Minus").addEventListener("click", function () {
    q7Number--;
    updateQ7();
});

document.getElementById("q7Reset").addEventListener("click", function () {
    q7Number = 0;
    updateQ7();
});


// 8. Light / Dark Mode Toggle

document.getElementById("q8Btn").addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    this.innerHTML = document.body.classList.contains("dark-mode")
        ? "Light Mode"
        : "Dark Mode";
});


// 9. Random Quote Generator

let quotes = [
    "Believe in yourself.",
    "Small steps matter.",
    "Keep learning every day.",
    "Make today count."
];

document.getElementById("q9Btn").addEventListener("click", function () {
    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("q9Quote").innerHTML = quotes[random];
});


// 10. Mini Todo List

document.getElementById("q10Add").addEventListener("click", function () {
    let input = document.getElementById("q10Input");

    if (input.value.trim() !== "") {
        let li = document.createElement("li");

        li.innerHTML = input.value;

        let del = document.createElement("button");

        del.innerHTML = "Delete";

        del.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(del);

        document.getElementById("q10List").appendChild(li);

        input.value = "";
    }
});


// ASSIGNMENTS 11–20

// 11. Change Text on Click

document.getElementById("q11Btn").addEventListener("click", function () {
    document.getElementById("q11Text").innerHTML = "Button was clicked!";
});


// 12. Update Heading Text

document.getElementById("q12Btn").addEventListener("click", function () {
    document.getElementById("q12Text").innerHTML = "New Title Updated";
});


// 13. Insert Text into Empty Div

document.getElementById("q13Btn").addEventListener("click", function () {
    document.getElementById("q13Text").innerHTML = "Content loaded successfully";
});


// 14. Copy Text Between Paragraphs

document.getElementById("q14Btn").addEventListener("click", function () {
    document.getElementById("q14First").innerHTML =
        document.getElementById("q14Second").innerHTML;
});


// 15. Change Status Message

document.getElementById("q15Btn").addEventListener("click", function () {
    document.getElementById("q15Text").innerHTML = "Process completed";
});


// 16. Change Multiple Styles

document.getElementById("q16Btn").addEventListener("click", function () {
    let item = document.getElementById("q16Text");

    item.style.color = "purple";
    item.style.fontSize = "28px";
    item.style.backgroundColor = "lightyellow";
});


// 17. Update Box Border and Padding

document.getElementById("q17Btn").addEventListener("click", function () {
    let item = document.getElementById("q17Box");

    item.style.border = "3px solid green";
    item.style.padding = "30px";
});


// 18. Change Font and Text Color

document.getElementById("q18Btn").addEventListener("click", function () {
    let item = document.getElementById("q18Text");

    item.style.fontFamily = "Courier New";
    item.style.color = "darkblue";
});


// 19. Add Shadow and Background

document.getElementById("q19Btn").addEventListener("click", function () {
    let item = document.getElementById("q19Card");

    item.style.boxShadow = "0 4px 12px gray";
    item.style.backgroundColor = "lightgray";
});


// 20. Change Body Background

document.getElementById("q20Btn").addEventListener("click", function () {
    document.body.style.backgroundColor = "lightpink";
});


// ASSIGNMENTS 21–30

// 21. Toggle Text and Background

let q21State = false;

document.getElementById("q21Btn").addEventListener("click", function () {
    let box = document.getElementById("q21Box");

    box.innerHTML = q21State ? "Locked" : "Unlocked";

    box.style.backgroundColor = q21State ? "#f4eaf2" : "lightgreen";

    q21State = !q21State;
});


// 22. Toggle Button Text and Color

let q22State = false;

document.getElementById("q22Btn").addEventListener("click", function () {
    this.innerHTML = q22State ? "Show" : "Hide";

    this.style.backgroundColor = q22State ? "#d9b8d0" : "lightblue";

    q22State = !q22State;
});


// 23. Toggle Success and Error Message

let q23State = false;

document.getElementById("q23Btn").addEventListener("click", function () {
    let item = document.getElementById("q23Message");

    item.innerHTML = q23State ? "Success!" : "Error!";

    item.style.backgroundColor = q23State ? "lightgreen" : "lightcoral";

    q23State = !q23State;
});


// 24. Online / Offline Indicator

let q24State = false;

document.getElementById("q24Btn").addEventListener("click", function () {
    let item = document.getElementById("q24Status");

    item.innerHTML = q24State ? "● Offline" : "● Online";

    item.style.color = q24State ? "gray" : "green";

    q24State = !q24State;
});


// 25. Toggle Text Color and Background

let q25State = false;

document.getElementById("q25Btn").addEventListener("click", function () {
    let item = document.getElementById("q25Text");

    item.style.color = q25State ? "black" : "white";

    item.style.backgroundColor = q25State ? "white" : "black";

    q25State = !q25State;
});


// 26. Live Character Counter

function liveCounter(inputId, countId, limit) {
    document.getElementById(inputId).addEventListener("input", function () {
        let count = document.getElementById(countId);

        count.innerHTML = this.value.length;

        count.style.color = this.value.length > limit ? "red" : "black";
    });
}

liveCounter("q26Input", "q26Count", 35);


// 27. Characters Remaining Counter

document.getElementById("q27Input").addEventListener("input", function () {
    let remaining = 80 - this.value.length;

    let count = document.getElementById("q27Count");

    count.innerHTML = "Characters remaining: " + remaining;

    count.style.color = remaining < 15 ? "red" : "black";
});


// 28. Input Border Color on Length

document.getElementById("q28Input").addEventListener("input", function () {
    document.getElementById("q28Count").innerHTML = this.value.length;

    this.style.border = this.value.length >= 25
        ? "2px solid orange"
        : "1px solid #cdb9ca";
});


// 29. Password Length Indicator

document.getElementById("q29Input").addEventListener("input", function () {
    let count = document.getElementById("q29Count");

    count.innerHTML = this.value.length;

    count.style.color = this.value.length >= 8 ? "green" : "black";
});


// 30. Search Box Character Count

document.getElementById("q30Input").addEventListener("input", function () {
    let count = document.getElementById("q30Count");

    count.innerHTML = this.value.length;

    count.style.color = this.value.length > 40 ? "red" : "black";

    count.style.fontWeight = this.value.length > 40 ? "bold" : "normal";
});


// ASSIGNMENTS 31–40

// 31. Form Thank You Message

document.getElementById("q31Form").addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("q31Message").innerHTML =
        "Thank you, " + document.getElementById("q31Name").value + "!";

    document.getElementById("q31Name").value = "";
});


// 32. Form with Email and Message

document.getElementById("q32Form").addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("q32Message").innerHTML =
        "Email: " + document.getElementById("q32Email").value +
        "<br>Message: " + document.getElementById("q32Text").value;
});


// 33. Feedback Form Replacement

document.getElementById("q33Form").addEventListener("submit", function (event) {
    event.preventDefault();

    this.style.display = "none";

    document.getElementById("q33Message").innerHTML = "Feedback received";
});


// 34. Age Eligibility Check

document.getElementById("q34Form").addEventListener("submit", function (event) {
    event.preventDefault();

    let age = Number(document.getElementById("q34Age").value);

    document.getElementById("q34Message").innerHTML =
        age >= 18 ? "Eligible" : "Not eligible";
});


// 35. Add Comment to List

document.getElementById("q35Form").addEventListener("submit", function (event) {
    event.preventDefault();

    let input = document.getElementById("q35Input");

    if (input.value.trim() !== "") {
        let li = document.createElement("li");

        li.innerHTML = input.value;

        document.getElementById("q35List").appendChild(li);

        input.value = "";
    }
});


// 36–40. Keyboard Assignments

document.addEventListener("keydown", function (event) {

    // 36. Space Key Random Color

    if (event.code === "Space") {
        document.getElementById("q36Box").style.backgroundColor = randomColor();
    }

    // 37. Enter Key Text Change

    if (
        event.code === "Enter" &&
        document.activeElement.tagName !== "BUTTON" &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
    ) {
        let box = document.getElementById("q37Box");

        box.innerHTML = "Enter key detected";

        box.style.backgroundColor = "teal";
    }

    // 38. Arrow Key Move Box

    if (event.code === "ArrowRight") {
        let box = document.getElementById("q38Box");

        box.style.marginLeft =
            (parseInt(box.style.marginLeft) || 0) + 20 + "px";
    }

    // 39. Escape Key Exit Mode

    if (event.code === "Escape") {
        document.body.style.backgroundColor = "black";

        document.body.style.color = "white";

        document.getElementById("q39Text").innerHTML = "Exit mode";
    }

    // 40. Number Key Random Color

    if (event.key >= "0" && event.key <= "9") {
        document.getElementById("q40Box").style.backgroundColor = randomColor();
    }
});


// ASSIGNMENTS 41–50

// 41. Basic Counter App

let q41Number = 0;

function updateQ41() {
    let item = document.getElementById("q41Count");

    item.innerHTML = q41Number;

    item.style.color = q41Number > 0 ? "green" :
                       q41Number < 0 ? "red" : "black";
}

document.getElementById("q41Plus").addEventListener("click", function () {
    q41Number++;
    updateQ41();
});

document.getElementById("q41Minus").addEventListener("click", function () {
    q41Number--;
    updateQ41();
});

document.getElementById("q41Reset").addEventListener("click", function () {
    q41Number = 0;
    updateQ41();
});


// 42. Step Counter

let q42Number = 0;

function updateQ42() {
    let item = document.getElementById("q42Count");

    item.innerHTML = q42Number;

    item.style.color = q42Number > 50 ? "green" :
                       q42Number < 0 ? "red" : "black";
}

document.getElementById("q42Plus").addEventListener("click", function () {
    q42Number += 10;
    updateQ42();
});

document.getElementById("q42Minus").addEventListener("click", function () {
    q42Number -= 10;
    updateQ42();
});


// 43. Points Counter

let q43Number = 0;

document.getElementById("q43Btn").addEventListener("click", function () {
    q43Number++;

    let item = document.getElementById("q43Count");

    item.innerHTML = q43Number;

    item.style.color = q43Number >= 20 ? "goldenrod" : "black";
});


// 44. Two Team Score Board

let q44A = 0;
let q44B = 0;

function updateQ44() {
    let a = document.getElementById("q44A");
    let b = document.getElementById("q44B");

    a.innerHTML = q44A;
    b.innerHTML = q44B;

    a.style.color = q44A > q44B ? "blue" : "black";
    b.style.color = q44B > q44A ? "blue" : "black";
}

document.getElementById("q44AddA").addEventListener("click", function () {
    q44A++;
    updateQ44();
});

document.getElementById("q44AddB").addEventListener("click", function () {
    q44B++;
    updateQ44();
});


// 45. Countdown Timer

let q45Number = 15;

document.getElementById("q45Btn").addEventListener("click", function () {

    if (q45Number > 0) {
        q45Number--;
    }

    document.getElementById("q45Count").innerHTML = q45Number;

    if (q45Number === 0) {
        document.getElementById("q45Message").innerHTML = "Finished!";

        document.getElementById("q45Message").style.color = "red";
    }
});


// 46. Cycle Background Colors

let q46Colors = ["beige", "mint", "lavender"];

let q46Names = ["Beige", "Mint", "Lavender"];

let q46Index = 0;

document.getElementById("q46Btn").addEventListener("click", function () {
    q46Index = (q46Index + 1) % q46Colors.length;

    document.body.style.backgroundColor = q46Colors[q46Index];

    this.innerHTML = "Current color: " + q46Names[q46Index];
});


// 47. Reading Mode Toggle

document.getElementById("q47Btn").addEventListener("click", function () {
    document.body.classList.toggle("reading-mode");

    this.innerHTML = document.body.classList.contains("reading-mode")
        ? "Exit Reading Mode"
        : "Reading Mode";
});


// 48. High Contrast Toggle

document.getElementById("q48Btn").addEventListener("click", function () {
    document.body.classList.toggle("high-contrast");

    this.innerHTML = document.body.classList.contains("high-contrast")
        ? "Normal View"
        : "High Contrast View";
});


// 49. Focus Mode Button

let q49State = false;

document.getElementById("q49Btn").addEventListener("click", function () {
    document.body.style.backgroundColor = q49State ? "#fff8f5" : "#e8e2ee";

    let heading = document.getElementById("q49Heading");

    heading.style.fontSize = q49State ? "24px" : "36px";

    this.innerHTML = q49State ? "Focus Mode" : "Remove Focus";

    q49State = !q49State;
});


// 50. Warm / Cool Theme Toggle

let q50State = false;

document.getElementById("q50Btn").addEventListener("click", function () {
    document.body.style.backgroundColor = q50State ? "#fff1df" : "#e4f2ff";

    document.body.style.color = q50State ? "#75421d" : "#17466b";

    this.innerHTML = q50State ? "Cool Theme" : "Warm Theme";

    q50State = !q50State;
});


// ASSIGNMENTS 51–60

// 51. Random Quote Display

document.getElementById("q51Btn").addEventListener("click", function () {
    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("q51Quote").innerHTML = quotes[random];
});


// 52. Random Color from Array

let q52Colors = [
    "pink",
    "lightblue",
    "lightgreen",
    "lavender",
    "peachpuff"
];

document.getElementById("q52Btn").addEventListener("click", function () {
    let random = Math.floor(Math.random() * q52Colors.length);

    document.getElementById("q52Box").style.backgroundColor = q52Colors[random];
});


// 53. Random City Generator

let cities = [
    "Tokyo",
    "Paris",
    "London",
    "Seoul",
    "New York",
    "Singapore"
];

document.getElementById("q53Btn").addEventListener("click", function () {
    let random = Math.floor(Math.random() * cities.length);

    document.getElementById("q53Text").innerHTML =
        "Your next destination: " + cities[random];
});


// 54. Random Animal Generator

let animals = [
    "Cat",
    "Dog",
    "Panda",
    "Elephant",
    "Rabbit",
    "Fox"
];

document.getElementById("q54Btn").addEventListener("click", function () {
    let random = Math.floor(Math.random() * animals.length);

    document.getElementById("q54Text").innerHTML =
        "Your animal: " + animals[random];
});


// 55. Quote with Author

let quoteObjects = [
    {
        quote: "Believe in yourself.",
        author: "Unknown"
    },
    {
        quote: "Small steps lead to big changes.",
        author: "Unknown"
    },
    {
        quote: "Learning never stops.",
        author: "Unknown"
    }
];

document.getElementById("q55Btn").addEventListener("click", function () {
    let random = Math.floor(Math.random() * quoteObjects.length);

    document.getElementById("q55Quote").innerHTML =
        quoteObjects[random].quote;

    document.getElementById("q55Author").innerHTML =
        "— " + quoteObjects[random].author;
});


// 56–58. List Assignments

function addListItem(inputId, listId, buttonId, buttonText) {

    document.getElementById(buttonId).addEventListener("click", function () {

        let input = document.getElementById(inputId);

        if (input.value.trim() !== "") {

            let li = document.createElement("li");

            li.innerHTML = input.value;

            let button = document.createElement("button");

            button.innerHTML = buttonText;

            button.addEventListener("click", function () {
                li.remove();
            });

            li.appendChild(button);

            document.getElementById(listId).appendChild(li);

            input.value = "";
        }
    });
}


// 56. Simple Todo List

addListItem("q56Input", "q56List", "q56Add", "Delete");


// 57. Shopping List with Remove

addListItem("q57Input", "q57List", "q57Add", "Remove");


// 58. Goals List

addListItem("q58Input", "q58List", "q58Add", "Delete");


// 59. Notes List with Boxes

document.getElementById("q59Add").addEventListener("click", function () {

    let input = document.getElementById("q59Input");

    if (input.value.trim() !== "") {

        let box = document.createElement("div");

        box.className = "note";

        let text = document.createElement("p");

        text.innerHTML = input.value;

        let button = document.createElement("button");

        button.innerHTML = "Delete";

        button.addEventListener("click", function () {
            box.remove();
        });

        box.appendChild(text);

        box.appendChild(button);

        document.getElementById("q59List").appendChild(box);

        input.value = "";
    }
});


// 60. Task List with Complete Button

document.getElementById("q60Add").addEventListener("click", function () {

    let input = document.getElementById("q60Input");

    if (input.value.trim() !== "") {

        let li = document.createElement("li");

        let text = document.createElement("span");

        text.innerHTML = input.value;

        let button = document.createElement("button");

        button.innerHTML = "Complete";

        button.addEventListener("click", function () {

            text.style.textDecoration = "line-through";

            text.style.color = "gray";
        });

        li.appendChild(text);

        li.appendChild(button);

        document.getElementById("q60List").appendChild(li);

        input.value = "";
    }
});
