// Form validation
document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  let errors = "";

  if (name.length < 2) errors += "Name must be at least 2 characters.\n";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors += "Enter a valid email.\n";

  alert(errors || "Form submitted successfully! 🎉");
});

// Change background color
document.getElementById("changeColorBtn").addEventListener("click", () => {
  document.body.style.backgroundColor =
    "#" + Math.floor(Math.random() * 16777215).toString(16);
});

// Show hidden message
document.getElementById("showMessageLink").addEventListener("click", e => {
  e.preventDefault();
  document.getElementById("message").textContent = "✨ Surprise! You clicked the link!";
});
