import lock from "./lock.png";
const about = document.createElement("div");

const div = document.createElement("div");
div.textContent = "ABOUT US";
div.setAttribute(
  "style",
  "font-size:50px;text-align:center;width:100%;margin:20px;color:white;font-weight:bold;margin-bottom:20px;"
);
const div1 = document.createElement("div");
div1.textContent =
  "Born from a passion for great coffee and genuine connection, we create a cozy, inviting space where everyone can pause, chat, or unwind. Whether you're grabbing a quick brew or settling in with a good book, you're part of our community.";
div1.setAttribute(
  "style",
  "width:100%;text-align:center;color:white;font-size:30px;margin-right:30px;"
);
const contimage = document.createElement("div");
contimage.setAttribute(
  "style",
  "width:100%;display:flex;justify-content:center;align-items:center;color:white;margin-top:20px;"
);
const image = document.createElement("img");
image.src = lock;
image.classList.add("imagee");
contimage.appendChild(image);

const flex = document.createElement("div");
flex.setAttribute(
  "style",
  "width:100%;display:flex;height:400px;margin-top:20px;"
);
const miniflex1 = document.createElement("div");
miniflex1.textContent = "Our Location: 📍 123 Coffee Lane, Brewtown, Oran";
miniflex1.setAttribute(
  "style",
  "width:50%;height:60%;display:flex;justify-content:center;align-items:start;color:white;font-size:25px;"
);
const miniflex2 = document.createElement("div");
miniflex2.textContent =
  "Opening Hours:⏰ Mon-Fri: 7 AM-7 PM⌚ Sat-Sun: 8 AM-5 PM";
miniflex2.setAttribute(
  "style",
  "width:50%;height:60%;display:flex;justify-content:center;align-items:start;color:white;font-size:25px;"
);
flex.appendChild(miniflex1);
flex.appendChild(miniflex2);
about.appendChild(div);
about.appendChild(div1);
about.appendChild(contimage);
about.appendChild(flex);

export { about };
