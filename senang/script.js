const logo = document.querySelector(".nav-logo");

logo.addEventListener("click", function (event) {
    event.preventDefault();

    window.location.href = "../index.html";
});
