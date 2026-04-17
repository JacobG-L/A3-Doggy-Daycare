const contactPage = document.getElementById("contact-page");
const form = contactPage.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    contactPage.innerHTML = "<p id='thank-you'>Thank you for your message!</p>";

    const thankYou = document.getElementById("thank-you");
    thankYou.style.fontSize = "24px";
    thankYou.style.textAlign = "center";
    thankYou.style.marginTop = "2rem";
});
