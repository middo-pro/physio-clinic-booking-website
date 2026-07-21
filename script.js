document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-in");
  faders.forEach(el => el.classList.add("visible"));
});


const form = document.getElementById("whatsappForm");
form.addEventListener("submit", function(e) {
  e.preventDefault();
  const doctor = document.getElementById("doctor").value;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const date = document.getElementById("date").value;
  const notes = document.getElementById("notes").value;

  const message = `Hello, I want to book a session with ${doctor}.
Name: ${name}
Email: ${email}
Phone: ${phone}
Date: ${date}
Notes: ${notes}`;

  
  const url =`https://wa.me/201129000974?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});