const box = document.getElementById("box");

box.style.width = "200px";
box.style.height = "200px";          
box.style.border = "3px solid black";

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        event.preventDefault();
        box.style.backgroundColor = getRandomColor();
    }
});
