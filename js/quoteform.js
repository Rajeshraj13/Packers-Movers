document.addEventListener("DOMContentLoaded", function () {
    document.getElementById('requestquoteForm').addEventListener('submit', function (e) {
        e.preventDefault();

        let name = document.getElementById('name').value;
        let email = document.getElementById('email').value;
        let phone = document.getElementById('phone').value;
        let date = document.getElementById('date').value;
        let distance = document.getElementById('distance').value;
        let packagetype = document.getElementById('packagetype').value;
        let services = document.getElementById('services').value;

        let whatsappNumber = "918248576676";

        let message = `Hello, I want to request a moving quote.%0A
        Name: ${name}%0A
        Email: ${email}%0A
        Phone: ${phone}%0A
        Date: ${date}%0A
        Distance: ${distance}%0A
        Package Type: ${packagetype}%0A
        Service Type: ${services}`;

        // Open WhatsApp
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');

        // ✅ Reset the form after submission
        this.reset();
    });
});
