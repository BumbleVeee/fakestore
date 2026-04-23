/* itt példányosítsuk a Termekek osztályt constructorban kap: LISTA, SZULOELEM */

import Services from "./Services.js"
import  Termekek  from "./Termekek.js";

const SZULOELEM = document.querySelector(".szuloelem");
const VEGPONT = 'https://fakestoreapi.com/products';
const termekekGOMB = document.querySelector("#termekek");
const felhasznalokGOMB = document.querySelector("#felhasznalok");

/* rooting */
const services = new Services()
termekekGOMB.addEventListener("click", () => {
    services.getData(VEGPONT, termekAdatok);
})

felhasznalokGOMB.addEventListener("click", () => {
    services.getData("https://fakestoreapi.com/users", felhasznaloAdatok);
})

services.getData(VEGPONT, termekAdatok)

function termekAdatok(data) {
    console.log(data);
    new Termekek(data, SZULOELEM)
}