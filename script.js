function nextSlide() {

    document
        .getElementById("slide1")
        .classList.remove("active");

    document
        .getElementById("slide2")
        .classList.add("active");

}

function backSlide() {

    document
        .getElementById("slide2")
        .classList.remove("active");

    document
        .getElementById("slide1")
        .classList.add("active");

}