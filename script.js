function submitName() {
  const name = document.getElementById("username").value;
  const massage = document.getElementById("massage");

  if (name === "") {
    massage.textContent = "Error: Name cannot be empty";
    massage.className = "error";
  } else {
    massage.textContent = "Hello," + name + "! welcome";
    massage.className = "success";
  }
}
