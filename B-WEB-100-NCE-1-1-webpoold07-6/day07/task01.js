const footer = document.getElementsByTagName("footer")[0];
const clicker = footer.getElementsByTagName("div")[0];

let count = 0;

clicker.textContent = count;

clicker.addEventListener("click", function(){
    count++;
    clicker.textContent = count;
});
