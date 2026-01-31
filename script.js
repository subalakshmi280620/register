document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();
  let valid = true;

  const name = nameField("name", "nameErr");
  const email = emailField("email", "emailErr");
  const pass = document.getElementById("pass").value;
  const cpass = document.getElementById("cpass").value;

  if (pass === "") {
    show("passErr", "Password required");
    valid = false;
  }

  if (pass !== cpass) {
    show("cpassErr", "Passwords do not match");
    valid = false;
  }

  if (valid) alert("Registered Successfully!");
});

function nameField(id, err) {
  let val = document.getElementById(id).value;
  if (val === "") {
    show(err, "Required");
    return false;
  }
  show(err, "");
  return true;
}

function emailField(id, err) {
  let val = document.getElementById(id).value;
  let regex = /\S+@\S+\.\S+/;
  if (!regex.test(val)) {
    show(err, "Invalid Email");
    return false;
  }
  show(err, "");
  return true;
}

function show(id, msg) {
  document.getElementById(id).innerText = msg;
}
