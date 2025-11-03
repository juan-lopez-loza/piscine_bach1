function setup() {
    const image_local = localStorage.getItem("task01_img");
    const footer = document.getElementsByTagName("footer")[0];
    const div = footer.getElementsByTagName("div")[0];

    if (image_local) {
        let image = document.createElement("img");

        image.id = "image";
        image.style.maxWidth = "100%";
        image.style.maxHeight = "100%";
        image.style.width = "100%";

        image.src = image_local;
        div.appendChild(image);

        const originalwidth = image.clientWidth;
        let currentwidth = image.clientWidth;

        const originalheight = image.clientHeight;
        let currentheight = image.clientHeight;

        function reduce_image() {
            console.log(currentheight, currentwidth)
            currentwidth = currentwidth * 0.95;
            currentheight = currentheight * 0.95;

            image.style.width = `${currentwidth}px`;
            image.style.height = `${currentheight}px`;
        }

        let timer = null;
        div.addEventListener("mouseenter", function(e) {
            if (timer) return;

            timer = setInterval(reduce_image, 1000);
        });

        div.addEventListener("mouseleave", function(e) {
            clearInterval(timer);
            timer = null;

            image.style.width = `${originalwidth}px`;
            image.style.height = `${originalheight}px`;
        });

        image.addEventListener("click", function(e) {
            localStorage.removeItem("task01_img");
        });
    }
}
document.addEventListener("DOMContentLoaded", setup);