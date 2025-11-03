const footer = document.getElementsByTagName("footer")[0];
const whitebox = footer.getElementsByTagName("div")[0];

const image = document.querySelector("a");
const link = image.getAttribute("href");
const myRequest = new Request(link)

fetch(myRequest)
    .then((response) => response.blob())
    .then((myBlob) => {
        const reader = new FileReader();

        reader.onloadend = () => {
            localStorage.setItem("task01_img", reader.result);

            const img = document.createElement("img");
            img.src = reader.result;
            img.style.maxWidth = "100%";
            whitebox.append(img);
        }

        reader.readAsDataURL(myBlob);
    })

