function getPortfolio(uuid){
    fetch(`view_get?uuid=${uuid}`,
        {method: "GET"
        })
        .then(response => response.json())
        .then(data => {
            console.log(data)
            loadData(data);
        })
}

function updateStars(container, lvl) {
    const stars = container.querySelectorAll("svg.stars");
    stars.forEach((star, index) => {
        if (index < lvl) {
            star.classList.remove("stars_uncheck");
            star.classList.add("stars_check");
        } else {
            star.classList.remove("stars_check");
            star.classList.add("stars_uncheck");
        }
    });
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

function loadData(data_users){
    document.getElementById("name").value = data_users["users"]["info"]["name"];
    document.getElementById("first-name").value = data_users["users"]["info"]["first-name"];
    document.getElementById("email").value = data_users["users"]["info"]["email"];
    document.getElementById("phone").value = data_users["users"]["info"]["phone-number"];
    document.getElementById("photo").src = data_users["users"]["info"]["img"];

    for (const stage of data_users["experiences"]["stages"]){
        add_input("stage", "div_stage");
        const allStages = document.querySelectorAll("#div_stage .experience_container");
        const currentStage = allStages[allStages.length - 1];

        currentStage.querySelector(".name").value = stage["name"];
        currentStage.querySelector(".date_start[type=date]").value = stage["date_start"];
        currentStage.querySelector(".date_end[type=date]").value = stage["date_end"];
        currentStage.querySelector(".description").value = stage["description"];
    }
    for (const job of data_users["experiences"]["work-experience"]["jobs"]){
        add_input("job", "div_jobs");
        const allJobs = document.querySelectorAll("#div_jobs .experience_container");
        const currentJob = allJobs[allJobs.length - 1];

        currentJob.querySelector("input.name[type=text]").value = job["name"];
        currentJob.querySelector(".date_start[type=date]").value = job["date_start"];
        currentJob.querySelector(".date_end[type=date]").value = job["date_end"];
        currentJob.querySelector(".description").value = job["description"];
    }
    for (const benevolas of data_users["experiences"]["work-experience"]["benevola"]){
        add_input("benevolas", "div_benevola");
        const allBenevolas = document.querySelectorAll("#div_benevola .experience_container");
        const currentBenevola = allBenevolas[allBenevolas.length - 1];


        currentBenevola.querySelector("input.name[type=text]").value = benevolas["name"];
        currentBenevola.querySelector(".date_start[type=date]").value = benevolas["date_start"];
        currentBenevola.querySelector(".date_end[type=date]").value = benevolas["date_end"];
        currentBenevola.querySelector(".description").value = benevolas["description"];
    }

    for (const schools of data_users["educations"]["schools"]){
        add_input_school("div_schools");
        const allSchools = document.querySelectorAll("#div_schools .education_container");
        const currentSchool = allSchools[allSchools.length - 1];

        currentSchool.querySelector("input.name[type=text]").value = schools["name"];
        currentSchool.querySelector("input.city[type=text]").value = schools["city"];
        currentSchool.querySelector("input.categorie[type=text]").value = schools["categorie"];
    }
    for (const degrees of data_users["educations"]["degrees"]){
        add_degree("div_degrees");
        const allDegrees = document.querySelectorAll("#div_degrees .experience_container");
        const currentDegree = allDegrees[allDegrees.length - 1];

        currentDegree.querySelector("input.name[type=text]").value = degrees["name"];

    }

    for (const languages of data_users["skills"]["language"]){
        add_skill('language', 'div_language', languages["lvl"]);
        const allLanguages = document.querySelectorAll("#div_language .experience_container");
        const currentLanguage = allLanguages[allLanguages.length - 1];

        currentLanguage.querySelector("input.name[type=text]").value = languages["name"];
        updateStars(currentLanguage, languages["lvl"])
    }
    for (const disciplines of data_users["skills"]["discipline"]){
        add_skill('discipline', 'div_discipline',disciplines["lvl"]);
        const allDisciplines = document.querySelectorAll("#div_discipline .experience_container");
        const currentDiscipline = allDisciplines[allDisciplines.length - 1];

        currentDiscipline.querySelector("input.name[type=text]").value = disciplines["name"];
        updateStars(currentDiscipline, disciplines["lvl"])
    }
    for (const tools of data_users["skills"]["tools"]){
        add_skill('tools', 'div_tools', tools["lvl"]);
        const allTools = document.querySelectorAll("#div_tools .experience_container");
        const currentTool = allTools[allTools.length - 1];

        currentTool.querySelector("input.name[type=text]").value = tools["name"];
        updateStars(currentTool, tools["lvl"])

    }
}

document.addEventListener("DOMContentLoaded", (event) => {
    const params = new URLSearchParams(window.location.search);
    const uuid = params.get("uuid");

    if (uuid) {
        document.getElementById("photo").required = false;
        window.uuid = uuid;
        getPortfolio(uuid);
    } else{
        window.uuid = null;
    }

})

