function add_input(name_placeholder, div_id) {
    const div = document.getElementById(div_id);
    const new_div = document.createElement("div");
    new_div.classList.add("experience_container", "reveal", "active");
    new_div.innerHTML = `
            <input class="name" type="text" required placeholder="Name ${name_placeholder}">
            <input type="date" class="date_start" required>
            <input type="date" class="date_end" required>
            <button type="button" onclick="remove_input(this.parentElement)">-</button>
            <br>
            <textarea class="description" placeholder="Description" required></textarea>
    `;

    div.appendChild(new_div);
}

function add_degree(div_id) {
    const div = document.getElementById(div_id);
    const new_div = document.createElement("div");
    new_div.classList.add("experience_container", "reveal", "active");
    new_div.innerHTML = `
    <input class="name" type="text" required placeholder="Degree">
    <button type="button" onclick="remove_input(this.parentElement)">-</button>
`;
    div.appendChild(new_div);
}

function add_input_school(div_id) {
    const div = document.getElementById(div_id);
    const new_div = document.createElement("div");
    new_div.classList.add("education_container", "reveal", "active");
    new_div.innerHTML = `
        <input class="name" type="text" required placeholder="School">
        <input type="text" class="city" required placeholder="City">
        <input type="text" class="categorie" required placeholder="Categorie">
        <button type="button" onclick="remove_input(this.parentElement)">-</button>
    `;
    div.appendChild(new_div);
}

function remove_input(event) {
    event.remove();
    revealOnScroll();
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function add_skill(name_placeholder, div_id, lvl = 1) {
    const div = document.getElementById(div_id);
    const new_div = document.createElement("div");

    new_div.classList.add("experience_container", "reveal", "active");
    new_div.innerHTML = `
        <input type="text" class="name" required placeholder="Name ${name_placeholder}">
        <button type="button" onclick="remove_input(this.parentElement)">-</button>
        <div data-number_stars="${lvl}">
            <svg class="stars stars_check" width="80px" height="80px" viewBox="-2 -2 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin">
                <path d='M10 16.207l-6.173 3.246 1.179-6.874L.01 7.71l6.902-1.003L10 .453l3.087 6.254 6.902 1.003-4.995 4.869 1.18 6.874z' />
            </svg>
            <svg class="stars stars_uncheck" width="80px" height="80px" viewBox="-2 -2 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin">
                <path d='M10 16.207l-6.173 3.246 1.179-6.874L.01 7.71l6.902-1.003L10 .453l3.087 6.254 6.902 1.003-4.995 4.869 1.18 6.874z' />
            </svg>
            <svg class="stars stars_uncheck" width="80px" height="80px" viewBox="-2 -2 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin">
                <path d='M10 16.207l-6.173 3.246 1.179-6.874L.01 7.71l6.902-1.003L10 .453l3.087 6.254 6.902 1.003-4.995 4.869 1.18 6.874z' />
            </svg>
            <svg class="stars stars_uncheck" width="80px" height="80px" viewBox="-2 -2 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin">
                <path d='M10 16.207l-6.173 3.246 1.179-6.874L.01 7.71l6.902-1.003L10 .453l3.087 6.254 6.902 1.003-4.995 4.869 1.18 6.874z' />
            </svg>
            <svg class="stars stars_uncheck" width="80px" height="80px" viewBox="-2 -2 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin">
                <path d='M10 16.207l-6.173 3.246 1.179-6.874L.01 7.71l6.902-1.003L10 .453l3.087 6.254 6.902 1.003-4.995 4.869 1.18 6.874z' />
            </svg>
        </div>
    `;
    new_div.addEventListener('click', animation_stars);
    div.appendChild(new_div);
}

async function animation_stars(event) {
    let number_stars = 0;
    let stop = false;

    const all_svg = event.target.parentElement.parentElement.querySelectorAll('svg');
    event.target.parentElement.classList.add("clicked");
    let new_number = 0;

    const number_star_now = event.target.parentElement.parentElement.getAttribute("data-number_stars");
    if (number_star_now) {

        for await (const svg of all_svg) {
            if (stop) break;
            if (svg.classList.contains('clicked')) stop = true;
            new_number++;
        }

        if (new_number > number_star_now) {
            stop=false;
            for await (const svg of all_svg) {
                if (stop) break;
                if (svg.classList.contains('clicked')) stop = true;
                svg.classList.remove("stars_uncheck");
                svg.classList.add("stars_check");
                number_stars++;
                await sleep(200);
            }
        } else if (new_number < number_star_now) {
            for await (const svg of Array.from(all_svg).reverse()) {
                if (svg.classList.contains('clicked')) break;

                svg.classList.remove("stars_check");
                svg.classList.add("stars_uncheck");
                number_stars++;
                await sleep(200);
            }
        }

    }
    event.target.parentElement.parentElement.setAttribute('data-number_stars', `${number_stars}`);
    event.target.parentElement.classList.remove("clicked");
}

function setup_listener() {
    const stars = document.getElementsByClassName('stars');

    for (const star of stars) {
        star.addEventListener('click', animation_stars);
    }
}

document.addEventListener('DOMContentLoaded', () => {setup_listener()})