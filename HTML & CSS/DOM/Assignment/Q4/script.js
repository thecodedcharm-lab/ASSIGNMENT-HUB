const input = document.getElementById("input");
const count = document.getElementById("count");

input.addEventListener("input", countCharacters);
function countCharacters() {
    count.innerHTML = input.value.length;
}
