import {loadPortfolio} from "./load-portfolio.js";

function getPortfolio(uuid){
    fetch(`view_get?uuid=${uuid}`,
        {method: "GET"
        })
    .then(response => response.json())
    .then(data => {
        loadPortfolio(data);
    })
}

function setup() {
    const url = new URLSearchParams(document.location.search);
    const uuid = url.get("uuid");

    if (uuid) getPortfolio(uuid);
    else window.location.href = "selector";
}


document.addEventListener("DOMContentLoaded", setup);
