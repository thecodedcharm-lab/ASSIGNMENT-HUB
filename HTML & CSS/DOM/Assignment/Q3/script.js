const box = document.getElementById("text");
const btn = document.getElementById("btn");


let a = 0;
btn.addEventListener("click", function () {
if (a % 2 == 0) {
box.innerHTML = "changed";
box.style.backgroundColor = "pink";
a++;
}
else{
box.innerHTML = "hello";
box.style.backgroundColor = "black";
box.style.color = "white";

a++
}})
