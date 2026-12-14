const instruments = {
  "EUR/USD": { name: "Euro / US Dollar", currency: "€", price: "1.08426", buy: "1.08426", sell: "1.08412", change: "+0.00142 (0.13%)", positive: true },
  "GBP/USD": { name: "British Pound / US Dollar", currency: "£", price: "1.27148", buy: "1.27148", sell: "1.27134", change: "+0.00102 (0.08%)", positive: true },
  "USD/JPY": { name: "US Dollar / Japanese Yen", currency: "¥", price: "149.362", buy: "149.362", sell: "149.347", change: "−0.312 (0.21%)", positive: false },
  "XAU/USD": { name: "Gold / US Dollar", currency: "Au", price: "2,648.30", buy: "2,648.30", sell: "2,647.90", change: "+11.10 (0.42%)", positive: true },
  "BTC/USD": { name: "Bitcoin / US Dollar", currency: "₿", price: "97,482.15", buy: "97,482.15", sell: "97,461.80", change: "+1,210.40 (1.26%)", positive: true },
  "US500": { name: "US 500 Index", currency: "500", price: "6,051.25", buy: "6,051.25", sell: "6,050.75", change: "−3.63 (0.06%)", positive: false },
};

const rangeShapes = {
  "1D": [177, 166, 173, 145, 151, 132, 144, 109, 119, 96, 107, 86, 104, 73, 83, 59, 72, 45, 56, 35, 49, 25, 43, 28, 36, 17, 23],
  "1W": [146, 155, 130, 141, 118, 130, 103, 113, 90, 98, 75, 91, 65, 77, 50, 63, 42, 52, 33, 40, 26, 34, 18, 30, 20, 26, 16],
  "1M": [193, 176, 184, 155, 168, 139, 151, 120, 136, 108, 121, 93, 110, 82, 95, 67, 83, 54, 68, 43, 57, 32, 49, 25, 40, 20, 28],
  "1Y": [214, 200, 206, 173, 187, 162, 176, 143, 159, 130, 144, 114, 131, 98, 116, 87, 103, 72, 91, 61, 77, 48, 65, 35, 51, 26, 34],
};

const toast = document.querySelector("#toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateChart(range) {
  const values = rangeShapes[range];
  const points = values.map((y, index) => {
    const x = (index / (values.length - 1)) * 760;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y}`;
  }).join(" ");
  const area = `${points} L760 250 L0 250Z`;
  document.querySelector("#chartLine").setAttribute("d", points);
  document.querySelector("#chartArea").setAttribute("d", area);
  const lastY = values.at(-1);
  document.querySelector("#priceGuide").setAttribute("y1", lastY);
  document.querySelector("#priceGuide").setAttribute("y2", lastY);
  document.querySelector("#priceDot").setAttribute("cy", lastY);
}

function chooseInstrument(symbol) {
  const instrument = instruments[symbol];
  if (!instrument) return;
  document.querySelector("#instrumentName").textContent = symbol.replace("/", " / ");
  document.querySelector("#instrumentMeta").innerHTML = `${instrument.name} <span class="market-open"><i></i> Market open</span>`;
  document.querySelector("#currencyIcon").textContent = instrument.currency;
  document.querySelector("#instrumentPrice").textContent = instrument.price;
  const change = document.querySelector("#instrumentChange");
  change.textContent = instrument.change;
  change.classList.toggle("positive", instrument.positive);
  change.classList.toggle("negative", !instrument.positive);
  document.querySelector("#orderCurrency").textContent = instrument.currency;
  document.querySelector("#orderSymbol").textContent = symbol;
  document.querySelector('[data-side="buy"] span').textContent = instrument.buy;
  document.querySelector('[data-side="sell"] span').textContent = instrument.sell;
  document.querySelectorAll(".asset-row").forEach((row) => row.classList.toggle("active", row.dataset.symbol === symbol));
  document.querySelector(".price-tag-text").textContent = instrument.price;
  document.querySelector(".price-tag-text").setAttribute("x", "720");
  document.querySelector("#favoriteButton").classList.remove("selected");
}

document.querySelectorAll(".asset-row").forEach((row) => {
  row.addEventListener("click", () => chooseInstrument(row.dataset.symbol));
});

document.querySelectorAll(".timeframes button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".timeframes button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    updateChart(button.dataset.range);
  });
});

document.querySelectorAll(".side-choice").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".side-choice").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelector("#favoriteButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  button.classList.toggle("selected");
  button.textContent = button.classList.contains("selected") ? "★" : "☆";
  notify(button.classList.contains("selected") ? "Added to favorites (preview only)." : "Removed from favorites.");
});

document.querySelector("#watchlistButton").addEventListener("click", () => {
  notify("Watchlist editing is not connected in this preview.");
});
document.querySelector("#editWatchlist").addEventListener("click", () => {
  notify("Watchlist editing is not connected in this preview.");
});
document.querySelector(".view-markets").addEventListener("click", () => {
  notify("Market discovery is not connected in this preview.");
});
document.querySelector("#dismissNotice").addEventListener("click", () => {
  document.querySelector(".notice").remove();
});

const menuToggle = document.querySelector("#menuToggle");
menuToggle.addEventListener("click", () => {
  const sidebar = document.querySelector("#sidebar");
  const isOpen = sidebar.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
document.addEventListener("click", (event) => {
  const sidebar = document.querySelector("#sidebar");
  if (sidebar.classList.contains("open") && !sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
    sidebar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const selectedMarket = sessionStorage.getItem("northstar-selected-market");
if (selectedMarket && instruments[selectedMarket]) {
  chooseInstrument(selectedMarket);
  sessionStorage.removeItem("northstar-selected-market");
}
