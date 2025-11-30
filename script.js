const quotes = [
  "I'm sorry for my lack of manners, but I'm not used to escorting men - Albert Wesker",
  "Women - Leon S. Kennedy",
  "It's really powerful, especially against living things - Barry Burton",
  "1998... I'll never forget it - Leon S. Kennedy",
  "Stranger, stranger... Now that's a weapon - Merchant",
  "You're nothing, but a cheap knockoff at best! - Ada Wong"
];

const changingQuotes = document.getElementById("dynamic-quotes");
let currentIndex = 0;

function changeQuote() {
  changingQuotes.textContent = quotes[currentIndex];
  currentIndex = (currentIndex + 1) % quotes.length;
};

setInterval(changeQuote, 3000);
changeQuote();