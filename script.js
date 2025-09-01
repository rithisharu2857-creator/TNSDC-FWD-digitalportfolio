

// Contact form handling

document.getElementById("contactForm").addEventListener("submit", function (e) {

  e.preventDefault();

  document.getElementById("formResponse").innerText =

    "Thank you! Your message has been sent.";

  document.getElementById("contactForm").reset();

});

// Smooth scrolling for navigation

document.querySelectorAll("nav a").forEach(function (anchor) {

  anchor.addEventListener("click", function (e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth",

    });

  });

});


