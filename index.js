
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
        "https://wa.me/919876543210?text=" + encodeURIComponent(message),
        "_blank"
    );

});
