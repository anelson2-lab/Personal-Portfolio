
const menuToggle = document.querySelector("#menu-toggle");
const mainMenu = document.querySelector("#main-menu");

if (menuToggle && mainMenu) {
    menuToggle.addEventListener("click", function () {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        mainMenu.hidden = isExpanded;

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        menuToggle.textContent = isExpanded
            ? "Show Navigation"
            : "Hide Navigation";
    });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const fields = ["name", "email", "message"];

    fields.forEach(function (fieldName) {
        const field = document.querySelector("#" + fieldName);
        const error = document.querySelector("#" + fieldName + "-error");

        error.hidden = true;

        field.addEventListener("input", function () {
            if (field.checkValidity()) {
                error.hidden = true;
                field.removeAttribute("aria-invalid");
            }
        });
    });

    contactForm.addEventListener("submit", function (event) {
        let formIsValid = true;

        fields.forEach(function (fieldName) {
            const field = document.querySelector("#" + fieldName);
            const error = document.querySelector("#" + fieldName + "-error");

            if (!field.checkValidity()) {
                error.hidden = false;
                field.setAttribute("aria-invalid", "true");
                formIsValid = false;
            }
        });

        if (!formIsValid) {
            event.preventDefault();
        }
    });
}
