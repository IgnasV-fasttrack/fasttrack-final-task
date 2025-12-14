numbers = [];
temp = 0;

function chooseCard() {
  let choice = Math.floor(Math.random() * 8 + 1);
  if (numbers.includes(choice) === false) {
    numbers.push(choice);
    return choice;
  } else {
    chooseCard();
  }
}

function randomizeCards() {
  for (let i = 1; i <= 4; i++) {
    while (numbers.includes(i + temp)) temp++;
    numbers.push(i + temp);
    chooseCard();
  }
  temp = 0;
}

function assignCards(divs) {
  for (let i = 0; i < divs.length; i + 2) {
    numbers.i;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  localStorage.clear();
  const divs = document.querySelectorAll("main div");

  randomizeCards();
  console.log(numbers);

  divs.forEach((div) => {
    div.addEventListener("click", (e) => {
      console.log(`Div with id "${div.id}" was clicked`);
    });
  });
});
