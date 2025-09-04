const btn = document.getElementById("myBtn");

btn.addEventListener("mouseover", function () {
    btn.style.backgroundColor = "orange";
});

btn.addEventListener("mouseout", function () {
    btn.style.backgroundColor = "lightblue";
});