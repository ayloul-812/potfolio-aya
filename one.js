// Talar om för CSS att JavaScript fungerar
document.documentElement.classList.add("js");

//          Mörkt o ljust tema 
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  if (document.documentElement.dataset.theme === "light") {
    document.documentElement.removeAttribute("data-theme");
    themeBtn.textContent = "Ljust tema";
  } else {
    document.documentElement.dataset.theme = "light";
    themeBtn.textContent = "Mörkt tema";
  }
});

//       Mobilmeny      
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");

  if (nav.classList.contains("open")) {
    menuBtn.setAttribute("aria-expanded", "true");
  } else {
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

//        Formulär 
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stoppar att sidan laddas om

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const msgInput = document.getElementById("msg");

  let allOk = true;

  if (nameInput.value === "") {
    document.getElementById("nameError").textContent = "Fyll i ditt namn.";
    allOk = false;
  } else {
    document.getElementById("nameError").textContent = "";
  }

  if (emailInput.value.includes("@") === false) {
    document.getElementById("emailError").textContent = "Fyll i en giltig e-postadress.";
    allOk = false;
  } else {
    document.getElementById("emailError").textContent = "";
  }

  if (msgInput.value === "") {
    document.getElementById("msgError").textContent = "Skriv ett meddelande.";
    allOk = false;
  } else {
    document.getElementById("msgError").textContent = "";
  }

  if (allOk === true) {
    document.getElementById("formStatus").textContent = "Tack! Det här är en demo, så inget meddelande har skickats.";
    form.reset();
  } else {
    document.getElementById("formStatus").textContent = "";
  }
});