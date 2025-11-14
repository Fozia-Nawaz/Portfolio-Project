const moreBtn = document.getElementById("moreBtn");
const moreText = document.getElementById("moreText");

moreBtn.addEventListener("click", () => {
  if (moreText.style.display === "none") {
    moreText.style.display = "block";
    moreText.style.opacity = 0;
    let opacity = 0;
    const fadeIn = setInterval(() => {
      opacity += 0.05;
      moreText.style.opacity = opacity;
      if (opacity >= 1) clearInterval(fadeIn);
    }, 30);
    moreBtn.textContent = "Read Less";
  } else {
    moreText.style.display = "none";
    moreBtn.textContent = "Read More";
  }
});

const navLinks = document.querySelectorAll("header nav a");
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

const contactForm = document.getElementById("contactForm");
const status = document.getElementById("status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    status.textContent = " Please fill in all fields!";
    status.style.color = "red";
  } else if (!email.includes("@")) {
    status.textContent = " Please enter a valid email!";
    status.style.color = "red";
  } else {
    status.textContent = " Message sent successfully!";
    status.style.color = "green";
    contactForm.reset();
  }
});


const sections = document.querySelectorAll("section");

const fadeInSections = () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add("section-visible");
    }
  });
};

window.addEventListener("scroll", fadeInSections);
fadeInSections();
