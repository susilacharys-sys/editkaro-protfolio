
function filterVideos(category){

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        if(category === "all"){
            card.style.display = "block";
        }

        else if(card.classList.contains(category)){
            card.style.display = "block";
        }

        else{
            card.style.display = "none";
        }

    });
}

/* Contact Form */

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");

    if(contactForm){

        contactForm.addEventListener("submit", async function(e){

            e.preventDefault();

            const data = {
                name: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                phone: contactForm.querySelector('input[type="tel"]').value,
                message: contactForm.querySelector('textarea').value
            };

            await fetch("https://script.google.com/macros/s/AKfycbyMtPiPPxDjPWzUiiTSLoGWknYlUU4-YUhtmaMqp7v2q_buZHx4kPSf7Tyaw4AOs8tf/exec", {
                method: "POST",
                body: JSON.stringify(data)
            });

            alert("Message Submitted Successfully");

            contactForm.reset();

        });

    }

});



/* Email Subscription */

const emailForm =
document.querySelector(".email-form");

if(emailForm){

    emailForm.addEventListener("submit",
    function(e){

        e.preventDefault();

        alert(
        "Thank you for subscribing!"
        );

        emailForm.reset();

    });

}