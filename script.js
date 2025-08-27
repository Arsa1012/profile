// Typing effect
const typing = document.getElementById("typing");
if (typing) {
  const words = ["Designer", "Student",];
  let i = 0, j = 0, currentWord = "", isDeleting = false;

  function type() {
    currentWord = words[i];
    typing.textContent = currentWord.substring(0, j);

    if (!isDeleting && j < currentWord.length) {
      j++;
      setTimeout(type, 150);
    } else if (isDeleting && j > 0) {
      j--;
      setTimeout(type, 100);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) i = (i + 1) % words.length;
      setTimeout(type, 1000);
    }
  }
  type();
}

// Portfolio card toggle
document.querySelectorAll(".toggle-btn")?.forEach(btn => {
  btn.addEventListener("click", () => {
    const desc = btn.previousElementSibling;
    if (desc.style.display === "block") {
      desc.style.display = "none";
      btn.textContent = "Lihat Detail";
    } else {
      desc.style.display = "block";
      btn.textContent = "Tutup";
    }
  });
});

// EmailJS contact form
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  emailjs.init("2e6VOUv8zszMC4vLF");

  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const emailField = contactForm.querySelector("input[name='email']");
    const emailValue = emailField.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
      alert("Email tidak valid! Mohon masukkan email yang benar.");
      return;
    }

    emailjs.sendForm("service_kzt49rk", "template_ot8phd4", this)
      .then(() => {
        alert("Pesan berhasil dikirim dari: " + emailValue);
        contactForm.reset();
      }, (err) => {
        alert("Error: " + JSON.stringify(err));
      });
  });
}

// Scroll reveal effect
document.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});
// Modal project
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".project-img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
    captionText.innerHTML = img.alt;
  });
});

closeBtn.onclick = function() {
  modal.style.display = "none";
};

window.onclick = function(e) {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};
