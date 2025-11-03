function importPortfolio(data) {
    console.log(data);
    const container = document.getElementById("all-portfolio");
    container.innerHTML = "";

    for (const portfolio of data) {
        const uuid = portfolio["portfolio_uuid"];
        const fullname = `${portfolio["firstname"]} ${portfolio["name"]}`;

        const portfolioSection = document.createElement("section");

        portfolioSection.innerHTML = `
        <div class="portfolio-box">
            <h3>${fullname}</h3>
            <div class="portfolio-view">
                <button class="view-btn" data-uuid="${uuid}">View</button>
                <button class="edit-btn" data-uuid="${uuid}">Edit</button>
                <button class="delete-btn" data-uuid="${uuid}">Delete</button>
            </div>
        </div>`;
        portfolioSection.querySelector(".view-btn").addEventListener("click", (event) => {
            const uuid = event.target.getAttribute("data-uuid");
            window.location.href = `view?uuid=${uuid}`
        });
        portfolioSection.querySelector(".edit-btn").addEventListener("click", (event) => {
            const uuid = event.target.getAttribute("data-uuid");
            window.location.href = `editor?uuid=${uuid}`
        });
        portfolioSection.querySelector(".delete-btn").addEventListener("click", (event) => {
            const uuid = event.target.getAttribute("data-uuid");
            fetch(`remove`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ "uuid": uuid })
            })
                .then(res => {
                    if (res.ok) {
                        portfolioSection.remove();
                    } else {
                        alert("Erreur lors de la suppression.");
                    }
                });
        });


        container.appendChild(portfolioSection);
    }
}
fetch("view_get")
    .then(res => res.json())
    .then(data => importPortfolio(data))
    .catch(err => console.error("Erreur lors du fetch view_get :", err));
