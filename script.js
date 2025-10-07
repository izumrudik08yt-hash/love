const quotes = [
  "Ты — моё вдохновение каждый день.",
  "С тобой мир становится ярче.",
  "Ты — лучшее, что со мной случалось."
];

let i = 0;
function showQuote() {
  document.body.insertAdjacentHTML("beforeend", `<p>${quotes[i]}</p>`);
  i = (i + 1) % quotes.length;
}
setInterval(showQuote, 4000);
