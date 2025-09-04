import { menu } from "./menu.js";
import { about } from "./about.js";
import { homepage } from "./home.js";
import "./webpack.css";
const buttons = document.querySelectorAll("button");
const homee = document.querySelector("#content");
const firstpage = document.querySelector("nav").firstElementChild;
const click = new Event("click");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "HOME") {
      if (homee.childElementCount > 0) {
        homee.removeChild(homee.firstElementChild);
      }

      homee.appendChild(homepage);
      homepage.firstElementChild.lastElementChild.addEventListener(
        "click",
        () => {
          homee.removeChild(homee.firstElementChild);
          homee.appendChild(menu);
        }
      );
    } else if (btn.textContent === "MENU") {
      if (homee.childElementCount > 0) {
        homee.removeChild(homee.firstElementChild);
      }
      homee.appendChild(menu);
    } else if (btn.textContent === "ABOUT") {
      if (homee.childElementCount > 0) {
        homee.removeChild(homee.firstElementChild);
      }
      homee.appendChild(about);
    }
    homee.style.animation = "none";
    // 2. Trigger a reflow to force the browser to apply the change.
    void homee.offsetHeight;
    // 3. Add the animation style back to restart it.
    homee.style.animation = "spon 1s ease 1s 1 normal both";
  });
});
firstpage.dispatchEvent(click);
