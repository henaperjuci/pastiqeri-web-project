let slides = [
  {
    title: "Fresh Cakes",
    text: "Enjoy our delicious homemade cakes.",
  },
  {
    title: "Sweet Cupcakes",
    text: "Try our tasty and colorful cupcakes.",
  },
  {
    title: "Fresh Pastries",
    text: "Discover our freshly baked pastries.",
  },
];

let currentSlide = 0;

function nextSlide() {
  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  showSlide();
}

function previousSlide() {
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }

  showSlide();
}

function showSlide() {
  document.getElementById("slide-title").innerText = slides[currentSlide].title;

  document.getElementById("slide-text").innerText = slides[currentSlide].text;
}

function registerUser(event) {
  event.preventDefault();

  alert("Registration successful! Welcome to Sweet Bakery.");
}

function changeTheme() {
  document.body.classList.toggle("dark-mode");
}

function welcomeMessage() {
  alert("Welcome to Sweet Bakery! Enjoy our delicious sweets.");
}

function showOffer(product) {
  alert("Special offer for " + product + "!");
}
