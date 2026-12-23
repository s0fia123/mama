
document.addEventListener("DOMContentLoaded", () => {

    const modal = document.querySelector("#modal");
    const modalClose = document.querySelector("#modalClose");

    const buttons = document.querySelectorAll(
        ".header_container--boxs--btn, .header_container--boxs--image, .hero_container--content--boxs--btn"
    );

    buttons.forEach(button => {

        button.addEventListener("click", () => {
            modal.classList.add("active");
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

