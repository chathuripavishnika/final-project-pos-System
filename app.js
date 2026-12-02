document.addEventListener("DOMContentLoaded", function () {

    
    let carouselElement = document.getElementById("carouselStackedBottom");

   
    let myCarousel = new bootstrap.Carousel(carouselElement, {
        interval: 3000,
        ride: "carousel",
        wrap: true
    });

});
