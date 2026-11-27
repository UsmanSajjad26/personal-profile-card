
const infoBtn = document.getElementById("infoBtn");
const additionalInfo = document.getElementById("additionalInfo");
const themeBtn = document.getElementById("themeBtn");

infoBtn.addEventListener("click", function () {

    additionalInfo.classList.toggle("show");

    if (additionalInfo.classList.contains("show")) {
        infoBtn.textContent = "Show Less";
    } else {
        infoBtn.textContent = "Show More";
    }

});

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }

});
