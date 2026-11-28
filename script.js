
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
