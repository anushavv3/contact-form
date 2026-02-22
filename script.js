const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");
const charCount = document.getElementById("charCount");

// Email Regex
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Character Counter
messageInput.addEventListener("input", () => {
  charCount.textContent = messageInput.value.length;
});

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Clear old messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Full Name is required.";
    isValid = false;
  }

  // Email validation
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  // Message validation
  if (messageInput.value.trim() === "") {
    messageError.textContent = "Message is required.";
    isValid = false;
  }

  // If valid
  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    form.reset();
    charCount.textContent = "0";
  }
});