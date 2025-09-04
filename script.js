// Dark Mode Toggle
const toggleBtn = document.getElementById("darkModeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Form Validation
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (name.length < 2 || message.length < 5) {
    formMsg.textContent = "Please enter a valid name and message.";
    formMsg.style.color = "red";
    return;
  }

  if (!validateEmail(email)) {
    formMsg.textContent = "Invalid email address.";
    formMsg.style.color = "red";
    return;
  }

  formMsg.textContent = "Message sent! ✅";
  formMsg.style.color = "green";
  form.reset();
});

function validateEmail(email) {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}
