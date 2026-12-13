let form = document.getElementById("form");
let name = document.getElementById("name");
let msg = document.getElementById("ThankyouMessage");

form.addEventListener("submit", submitHandler);

function submitHandler(event) {
    event.preventDefault();
    msg.textContent = "Thank you, " + name.value + "!";
}
