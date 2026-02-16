const form = document.getElementById("basicForm");

function setError(id, message) {
  const el = document.getElementById(id);
  el.textContent = message;
}

function clearErrors() {
  setError("nameError", "");
  setError("ageError", "");
  setError("dobError", "");
  setError("mobileError", "");
  setError("emailError", "");
  setError("addressError", "");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const dob = document.getElementById("dob").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();

  let valid = true;

  if (name.length < 2) {
    setError("nameError", "Please enter name");
    valid = false;
  }

  const ageNum = Number(age);
  if (!age || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
    setError("ageError", "Enter valid age");
    valid = false;
  }

  if (!dob) {
    setError("dobError", "Select DOB");
    valid = false;
  }

  if (!/^\d{10}$/.test(mobile)) {
    setError("mobileError", "Enter 10 digit mobile");
    valid = false;
  }

  if (!email || !email.includes("@")) {
    setError("emailError", "Enter valid email");
    valid = false;
  }

  if (address.length < 5) {
    setError("addressError", "Enter address");
    valid = false;
  }

  if (valid) {
    window.location.href = "submitted.html";
  }
});
