console.log("Welcome to Game Deal Finder!");

const currentYear = new Date().getFullYear();

const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent = currentYear + " Game Deal Finder";
}
