function sendToWhatsApp(event) {
    event.preventDefault(); 

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    // Replace with your WhatsApp number in international format (without + or 0)
    let whatsappNumber = "918248576676";

    let text = `New Contact Form Submission:
        Name: ${fname} ${lname}
        Email: ${email}
        Phone: ${phone}
        Message: ${message}`;

    let url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
}
