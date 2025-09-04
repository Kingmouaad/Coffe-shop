import imagee from "./austin-park-xAS8pWGMMGA-unsplash.jpg";

const homepage = document.createElement("div");
homepage.classList.add("struct");
const home2 = document.createElement("div");
home2.classList.add("home2");
const img = document.createElement("img");
img.src = imagee;
img.classList.add("structimage");
const home = document.createElement("div");

home.classList.add("home");

const first = document.createElement("div");
const firsthalf = document.createElement("div");
const second = document.createElement("div");
const third = document.createElement("button");
first.textContent = "ARTISAN COFFEE";
firsthalf.textContent = "Crafted with Passion";
firsthalf.setAttribute(
  "style",
  "font-size:30px;color:#f1d8ad;align-self:start;"
);
first.setAttribute("style", "font-size:70px;color:white;font-weight:bold;");
second.textContent =
  "We are a new coffee shop willing to grind and be the best coffee experience in the world. Every cup tells a story of carefully selected beans, expert roasting, and passionate brewing. ";
second.setAttribute("style", "font-size:28px;color:white;");
third.textContent = "SEE MENU";
third.classList.add("btn");
home.appendChild(first);
home.appendChild(second);
home.insertBefore(firsthalf, second);
home.appendChild(third);
home2.appendChild(img);
homepage.appendChild(home);
homepage.appendChild(home2);

export { homepage };
