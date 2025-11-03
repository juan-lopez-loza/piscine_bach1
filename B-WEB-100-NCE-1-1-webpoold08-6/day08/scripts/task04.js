const footer = document.getElementsByTagName("footer")[0];
const box = footer.getElementsByTagName("div")[0];
const span = box.getElementsByTagName("span")[0];
const indicator = span.getElementsByTagName("dot")[0];

document.addEventListener("DOMContentLoaded", () => {
    fetch("https://data-api.coindesk.com/spot/v1/latest/tick?market=coinbase&instruments=BTC-EUR")
        .then(response => response.json())
        .then(data => {
            const btcPrice = data.Data["BTC-EUR"].LAST_PROCESSED_TRADE_PRICE;
            const previus = localStorage.getItem("btc_price");
            if (!previus){
                localStorage.setItem("btc_price", btcPrice);
                span.style.backgroundColor = "green";
            }
            const oldPrice = parseFloat(previus);
            if (btcPrice > oldPrice) {
                span.style.backgroundColor = "green";
            } else if (btcPrice < oldPrice) {
                span.style.backgroundColor = "red";
            } else if (btcPrice === oldPrice) {
                span.style.backgroundColor = "orange";
            }
            localStorage.setItem("btc_price", btcPrice);
        })
})