const footer = document.getElementsByTagName("footer")[0];
const box = footer.getElementsByTagName("div")[0];
const plus = box.getElementsByTagName("button")[0];
const minus = box.getElementsByTagName("button")[1];
const select = box.getElementsByTagName("select")[0];

let fontSize = 16;
document.body.style.fontSize = fontSize + "px";

plus.addEventListener("click", function(){
    fontSize += 2;
    document.body.style.fontSize = fontSize + "px";
})
minus.addEventListener("click", function(){
    fontSize -= 2;
    document.body.style.fontSize = fontSize + "px";
})
select.addEventListener("change", function(){
    document.body.style.background = select.value;
})