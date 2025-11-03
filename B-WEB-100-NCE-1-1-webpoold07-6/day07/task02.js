const footer = document.getElementsByTagName("footer")[0];
const clicker = footer.getElementsByTagName("div")[0];

clicker.addEventListener("click", function(){
    let name = prompt("What is your name?");

    while (name == "" || name == null){
        name = prompt("What is your name?");
    }
    if (confirm("Are you sure that " + name + " is your name ?")){
        alert("Hello " + name + "!");
        clicker.textContent = "Hello " + name + "!";
    }
});