import { JSDOM } from "jsdom";
const dom = new JSDOM();
try {
  dom.window.document.querySelectorAll(`
      section > div > h2, 
      section > div > p,
      .rounded-\\[24px\\],
      .rounded-\\[20px\\],
      .rounded-xl,
      img:not(header img):not(footer img)
    `);
  console.log("Success with original");
} catch(e) {
  console.log("Error original:", e.message);
}
