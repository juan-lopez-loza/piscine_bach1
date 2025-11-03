const footer = document.getElementsByTagName("footer")[0];
const box = footer.getElementsByTagName("div")[0];
const button = box.getElementsByTagName("button")[0];

button.addEventListener("click", (e) => {
    fetch("https://jsonplaceholder.typicode.com/posts/")
        .then((response) => response.json())
        .then((data) => {
            const textData = new Blob([JSON.stringify(data)]);
            const file = new File([textData], "text.txt")
            const a = document.createElement("a");
            a.download = file.name;
            a.href = URL.createObjectURL(file);
            a.click();
            a.remove()
        })
})