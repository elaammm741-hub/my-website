document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let message = document.getElementById("message");

  if (password.length < 6) {
    message.style.color = "red";
    message.innerText = "Password must be at least 6 characters!";
    return;
  }

  message.style.color = "green";
  message.innerText = "Account created successfully 🎉";

  console.log("User Data:", { username, email, password });
});