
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

// Homework 7: Button Interaction
const messageButton = document.querySelector("#message-button");
const messageOutput = document.querySelector("#message-output");

if (messageButton && messageOutput) {
    messageButton.addEventListener("click", function () {
        messageOutput.textContent = "Welcome to my interactive portfolio! Thanks for visiting.";
    });
}

// Homework 7: Live Style Change
const nameInput = document.querySelector("#name-input");
const namePreview = document.querySelector("#name-preview");

if (nameInput && namePreview) {
    nameInput.addEventListener("input", function () {
        namePreview.textContent = nameInput.value
            ? "Hello, " + nameInput.value + "!"
            : "Your name will appear here.";

        namePreview.style.color = nameInput.value ? "blue" : "";
        namePreview.style.fontWeight = nameInput.value ? "bold" : "normal";
    });
}

// Homework 7: Dynamic List
const itemInput = document.querySelector("#item-input");
const addButton = document.querySelector("#add-button");
const itemList = document.querySelector("#item-list");

if (itemInput && addButton && itemList) {
    addButton.addEventListener("click", function () {
        const itemText = itemInput.value.trim();

        if (itemText !== "") {
            const newItem = document.createElement("li");

            newItem.textContent = itemText;

            itemList.appendChild(newItem);

            itemInput.value = "";
            itemInput.focus();
        }
    });
}
