const footer = document.getElementsByTagName("footer")[0];
const box = footer.getElementsByTagName("div")[0];

let key = []

document.addEventListener("keydown", function(e){
    key.push(e.key);
    box.textContent = key ;
    if (key.length > 42){
        key.splice(0,1);
    }
    box.textContent = key.join("");
});