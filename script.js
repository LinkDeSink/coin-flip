const flipbtn = document.querySelector(".flip-btn");
const coins = document.querySelectorAll(".coin");
const result = document.querySelector(".result-text");

const src = [
  { img: "resources/heads.svg", result: "Heads" },
  { img: "resources/tails.svg", result: "Tails" }
];

function randomFlip() {
  const randomNum = Math.floor(Math.random() * src.length);
  return src[randomNum];
}
let spinCount = 0;

flipbtn.addEventListener("click", () => {
  coins.forEach((coin) => {
    spinCount += 10800; 
    coin.style.transition = "transform 3s ease-in-out";
    coin.style.transform = `rotateY(${spinCount}deg)`;

    setTimeout(() => {
      const choice = randomFlip();
      coin.src = choice.img;
      result.textContent += ` ,${choice.result}`;
    }, 3000);
  });
});





