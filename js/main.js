const reminderBtn = document.getElementById("reminderBtn");
const navLinks = document.querySelectorAll(".nav a");
const cards = document.querySelectorAll(".card");

reminderBtn.addEventListener("click", function () {
  if (reminderBtn.textContent === "Remind me") {
    reminderBtn.textContent = "Reminder saved ✓";
    reminderBtn.style.background = "#b6a7ff";
  } else {
    reminderBtn.textContent = "Remind me";
    reminderBtn.style.background = "#8fd3ff";
  }
});

navLinks.forEach(link => {
  link.addEventListener("click", function () {
    navLinks.forEach(item => {
      item.style.background = "";
    });

    this.style.background = "#263b63";
  });
});

cards.forEach(card => {
  card.addEventListener("mouseenter", function () {
    card.style.transform = "scale(1.03)";
    card.style.transition = "0.3s";
  });

  card.addEventListener("mouseleave", function () {
    card.style.transform = "scale(1)";
  });
});