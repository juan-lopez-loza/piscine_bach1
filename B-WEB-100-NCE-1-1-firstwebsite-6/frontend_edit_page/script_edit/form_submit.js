function setup() {
    const form_portfolio = document.getElementById('form_portfolio');

    form_portfolio.addEventListener('submit', async (e) => {
        e.preventDefault();

        let result = {
            "users": {
                "info": {}
            },
            "experiences": {
                "stages": [],
                "work-experience": {
                    "jobs": [],
                    "benevola": []
                }
            },
            "educations": {
                "schools": [],
                "degrees": []
            },
            "skills": {
                "language": [],
                "discipline": [],
                "tools": []
            }
        };

        const name = document.getElementById('name').value;
        const first_name = document.getElementById('first-name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const photo = document.getElementById('photo');

        result["users"]["info"] = {"name": name, "first-name": first_name, "email": email, "phone-number": phone, "img": photo.files[0] ? await get_file(photo.files[0]) : null};
        result["experiences"]["stages"] = get_form("div_stage");
        result["experiences"]["work-experience"]["jobs"] = get_form("div_jobs");
        result["experiences"]["benevola"] = get_form("div_benevola");

        result["educations"]["schools"] = get_school("div_schools");
        result["educations"]["degrees"] = get_degrees("div_degrees");

        result["skills"]["language"] = get_skills("div_language");
        result["skills"]["discipline"] = get_skills("div_discipline");
        result["skills"]["tools"] = get_skills("div_tools");

        if (window.uuid){
            await fetch("update", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({"form": result, "uuid": window.uuid})
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error("Le form n'a pas peu être mis à jour !");
                    }
                    return response.json();
                })
                .then(response => {
                    window.location.href = response["redirect"];
                })
                .catch(erreur => {
                    alert("Erreur");
                })
        } else {
            await fetch("editor_save", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({"form": result})
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error("Le form n'a pas peu être enregistré !");
                    }
                    return response.json();
                })
                .then(response => {
                    window.location.href = response["redirect"];
                })
                .catch(erreur => {
                    alert("Erreur");
                })
        }
    })
}

function get_file(file_select) {
    return new Promise((solve) => {
        let file = new FileReader()

        file.onload = () => {
            solve(file.result);
        }

        file.readAsDataURL(file_select);
    })
}

function get_skills(div_id) {
    const div_select = document.getElementById(div_id);
    const all_div = div_select.querySelectorAll("div.experience_container");

    let result = [];
    for (const div of all_div) {
        const name = div.getElementsByClassName("name")[0];
        const star = div.querySelector("div[data-number_stars]");

        result.push({
            "name": name.value,
            "lvl": star.getAttribute('data-number_stars')
        })
    }

    return result;
}

function get_degrees(div_id) {
    const div_select = document.getElementById(div_id);
    const all_div = div_select.getElementsByTagName("div");

    let result = [];
    for (const div of all_div) {
        const name = div.getElementsByClassName("name")[0];
        result.push({"name": name.value});
    }
    return result;
}

function get_school(div_id) {
    const div_select = document.getElementById(div_id);
    const all_div = div_select.getElementsByTagName("div");

    let result = [];
    for (const div of all_div) {
        const name_school = div.getElementsByClassName("name")[0];
        const city = div.getElementsByClassName("city")[0];
        const categories = div.getElementsByClassName("categorie")[0];

        result.push({
            "name": name_school.value,
            "city": city.value,
            "categorie": categories.value
        })
    }
    return result;
}

function get_form(div_id) {
    const div_select = document.getElementById(div_id);

    const all_name = div_select.getElementsByClassName('name');
    const date_start = div_select.getElementsByClassName('date_start');
    const date_end = div_select.getElementsByClassName('date_end');
    const description = div_select.getElementsByClassName('description');

    let result = [];
    for (let i = 0; i < all_name.length; i++) {
        result.push({"name": all_name[i].value,
            "description": description[i].value,
            "date-start": date_start[i].value,
            "date-end": date_end[i].value,
        });
    }
    return result;
}

document.addEventListener('DOMContentLoaded', setup);