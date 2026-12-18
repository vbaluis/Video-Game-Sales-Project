window.addEventListener("load", function() {

    const swiper = new Swiper(".swiper", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,

        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },

        breakpoints: {
            600: {
                slidesPerView: 2
            },

            900: {
                slidesPerView: 3
            }
        }
    });

    const chart = document.getElementById("gameChart");

    new Chart(chart, {
        type: "bar",

        data: {
            labels: ["Elden Ring", "Cyberpunk 2077", "God of War"],

            datasets: [{
                label: "Regular Game Price ($)",
                data: [59.99, 49.99, 39.99]
            }]
        },

        options: {
            responsive: true,

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

});