Text=document.getElementById("text")
btn = document.getElementById("btn") 
btn.addEventListener("click", function () {
    Text.innerHTML = "Wow! The text has changed!";
})
