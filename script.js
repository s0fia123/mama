
document.addEventListener("DOMContentLoaded", () => {

    const modal = document.querySelector("#modal");
    const modalClose = document.querySelector("#modalClose");

    const buttons = document.querySelectorAll(
        ".header_container--boxs--btn, .header_container--boxs--image, .hero_container--content--boxs--btn"
    );

    const maxClicks = 9;
    let clickCount = 0;

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            if (clickCount < maxClicks) {
                clickCount++;

                const maxX = window.innerWidth - button.offsetWidth;
                const maxY = window.innerHeight - button.offsetHeight;

                button.style.position = "fixed";
                button.style.zIndex = "9999";

                button.style.left = Math.random() * Math.max(0, maxX) + "px";
                button.style.top = Math.random() * Math.max(0, maxY) + "px";

            } else {

                modal.classList.add("active");

                clickCount = 0;

                buttons.forEach(btn => {
                    btn.style.position = "";
                    btn.style.left = "";
                    btn.style.top = "";
                    btn.style.zIndex = "";
                });
            }

        });

    });

    modalClose.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });

});
