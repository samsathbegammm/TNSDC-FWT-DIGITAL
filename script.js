// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact Form (demo only)
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill all fields.");
    return;
  }
  alert(`✅ Thanks ${name}! Your message is recorded (demo).`);
  e.target.reset();
});