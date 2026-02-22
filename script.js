// EmailJS Integration in JavaScript

// Configure EmailJS
(function() {
    emailjs.init('YOUR_USER_ID'); // replace with your EmailJS user ID
})();

// Send email function
function sendEmail() {
    const templateParams = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value,
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            alert('Email sent successfully!');
        }, (error) => {
            console.log('FAILED...', error);
            alert('Failed to send email. Please try again.');
        });
}