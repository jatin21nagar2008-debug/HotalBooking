
const form = document.querySelector("#booking-form");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    const date = form.querySelector('input[type="date"]').value;
    const room = form.querySelector("select").value;

    const message = `Hello, I want to book a room.

Name: ${name}
Phone: ${phone}
Date: ${date}
Room: ${room}`;

    window.open(
        "https://wa.me/917489809824?text=" + encodeURIComponent(message),
        "_blank"
    );

});

const roomCards = document.querySelectorAll(".room-card");

roomCards.forEach(function(card) {
    function toggleCard() {
        roomCards.forEach(function(otherCard) {
            if (otherCard !== card) {
                otherCard.classList.remove("is-active");
            }
        });

        card.classList.toggle("is-active");
    }

    card.addEventListener("click", function(e) {
        if (!e.target.closest("a")) {
            toggleCard();
        }
    });

    card.addEventListener("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleCard();
        }
    });
});
