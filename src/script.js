import { home } from "./home.js"
import { contact } from "./contact.js";
import "./styles.css";

const content = document.querySelector("#content");
const homeLink = document.querySelector("#homeLink");
const contactLink= document.querySelector("#contactLink");

home.render();

homeLink.addEventListener("click", () => {
    content.innerHTML = "";
    home.render();
})

contactLink.addEventListener("click", () => {
    content.innerHTML = "";
    contact.render();
})
