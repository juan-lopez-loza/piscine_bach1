function loadPortfolio(data) {
    loadAbout(data["users"])
    loadExperiences(data["experiences"])
    loadEducations(data["educations"])
    loadskills(data["skills"])

}

function loadAbout(data_users) {
    const about = document.getElementById('info-perso');
    const infoDiv = document.createElement('div');

    infoDiv.innerHTML = `
        <h4>Name: ${data_users["info"]["name"]}</h4>
        <h4>First name: ${data_users["info"]["first-name"]}</h4>
        <h4>Email: ${data_users["info"]["email"]}</h4>
        <h4>Phone-number: ${data_users["info"]["phone-number"]}</h4>
        ${data_users["info"]['img'] ? `<img src="${data_users['info']['img']}" id ="user-img">` : ""}`;

    about.appendChild(infoDiv);
}

function loadExperiences(data_users) {
    const stage = document.getElementById('stage-box');
    const work = document.getElementById('work-box');
    const volunteer = document.getElementById('volunteer-box');

    for (const stage_element of data_users["stages"]) {
        const experienceDiv = document.createElement('div');
        experienceDiv.innerHTML += `
        <h4>${stage_element["name"]}</h4>
        <h5>${stage_element["date_start"].replaceAll("-", "/")} - ${stage_element["date_end"].replaceAll("-", "/")}</h5>
        <h5>${stage_element["description"]}</h5>`
        stage.appendChild(experienceDiv);
    }

    for (const work_element of data_users["work-experience"]["jobs"]) {
        const experienceDiv = document.createElement('div');
        experienceDiv.innerHTML += `
        <h4>${work_element["name"]}</h4>
        <h5>${work_element["date_start"].replaceAll("-", "/")} - ${work_element["date_end"].replaceAll("-", "/")}</h5>
        <h5>${work_element["description"]}</h5>`
        work.appendChild(experienceDiv);
    }

    for (const volunteer_element of data_users["work-experience"]["benevola"]) {
        const experienceDiv = document.createElement('div');
        experienceDiv.innerHTML += `
        <h4>${volunteer_element["name"]}</h4>
        <h5>${volunteer_element["date_start"].replaceAll("-", "/")} - ${volunteer["date_end"].replaceAll("-", "/")}</h5>
        <h5>${volunteer_element["description"]}</h5>`
        volunteer.appendChild(experienceDiv);
    }
}

function loadEducations(data_users) {
    const school = document.getElementById('school-box');
    const degree = document.getElementById('degree-box');

    for (const school_element of data_users["schools"]) {
        const educationDiv = document.createElement('div');
        educationDiv.innerHTML += `
        <h4>${school_element["name"]}</h4>
        <h5>City: ${school_element["city"]}</h5>
        <h5>Categories: ${school_element["categorie"]}</h5>`
        school.appendChild(educationDiv);
    }

    for (const degree_element of data_users["degrees"]) {
        const educationDiv = document.createElement('div');
        educationDiv.innerHTML += `
        <h4>${degree_element["name"]}</h4>`
        degree.appendChild(educationDiv);
    }
}

function loadskills(data_users) {
    const language = document.getElementById('language-box');
    const discipline = document.getElementById('discipline-box');
    const tools = document.getElementById('tools-box');

    for (const skill_element of data_users["language"]) {
        const skillDiv = document.createElement('div');
        skillDiv.innerHTML += `
        <h4>${skill_element["name"]}: ${"⭐".repeat(skill_element["lvl"])}</h4>`
        language.appendChild(skillDiv);
    }

    for (const discipline_element of data_users["discipline"]) {
        const skillDiv = document.createElement('div');
        skillDiv.innerHTML += `
        <h4>${discipline_element["name"]}: ${"⭐".repeat(discipline_element["lvl"])}</h4>`
        discipline.appendChild(skillDiv);
    }

    for (const tools_element of data_users["tools"]) {
        const skillDiv = document.createElement('div');
        skillDiv.innerHTML += `
        <h4>${tools_element["name"]}: ${"⭐".repeat(tools_element["lvl"])}</h4>`
        tools.appendChild(skillDiv);
    }
}

export { loadPortfolio };