import Espresso from "./pngtree-espresso-cup-with-a-rich-dark-coffee-shot-png-image_15473319-2291382982.png";
import Ristretto from "./ristretto.jpg";
import Americano from "./Americano.jpg";
import Macchiato from "./Macchiato.jpg";
import Latte from "./Latte.jpg";
import Breve from "./Breve.jpg";
import Affogato from "./Affogato.jpg";
import flatwhite from "./flatwhite.jpg";
const menu = document.createElement("div");
menu.classList.add("menu");
const coffee = {
  images: [
    Espresso,
    Ristretto,
    Americano,
    Macchiato,
    Latte,
    Breve,
    Affogato,
    flatwhite,
  ],
  name: [
    "Espresso",
    "Ristretto",
    "Americano",
    "Macchiato",
    "Latte",
    "Breve",
    "Affogato",
    "flat white",
  ],
  price: ["8$", "10$", "15$", "20$", "17$", "14$", "25$", "12$"],
  description: [
    "A strong concentrated coffee drink typically served in a small espresso cup. It is commonly used as a base for many coffee drinks such as lattes, cappuccinos, and macchiatos.",
    "Ristretto is a type of espresso that is more concentrated, using half the amount of water and a shorter extraction time than an espresso. Ristretto is typically thicker, rich in flavor, and less bitter.",
    "A coffee drink typically made from equal parts espresso and hot water and is enjoyed black or with a small amount of cream. Americanos typically have strong flavor with less bitterness",
    "Espresso 'stained' with a small amount of steamed milk or foam; strong and slightly mellowed.",
    "A coffee drink made by mixing steamed milk and espresso with a layer of foam added to the top. Latte is known for its mild and creamy taste and can be served hot or cold.",
    "A richer, creamier coffee made with half-and-half instead of regular milk.",
    "hey are made by pouring a shot of espresso over a scoop of vanilla ice cream to create a sweet after-meal treat.",
    "Similar to latte but made with microfoam and less froth, resulting in a velvety texture.",
  ],
};
for (let i = 0; i < coffee.name.length; i++) {
  const div = document.createElement("img");
  div.src = coffee.images[i];
  div.classList.add("images");
  const div1 = document.createElement("div");
  div1.classList.add("grid2");
  const min1 = document.createElement("div");
  min1.textContent = coffee.name[i];
  min1.setAttribute("style", "grid-area:name;color:white;font-size:27px;");
  const min2 = document.createElement("div");
  min2.textContent = coffee.price[i];
  min2.setAttribute(
    "style",
    "grid-area:price;color:white;justify-self:center;font-size:27px;"
  );
  const min3 = document.createElement("div");
  min3.textContent = coffee.description[i];
  min3.setAttribute(
    "style",
    "grid-area:des;color:white;font-size:27px;width:80%;"
  );
  div1.appendChild(min1);
  div1.appendChild(min2);
  div1.appendChild(min3);
  menu.appendChild(div);
  menu.appendChild(div1);
}
export { menu };
