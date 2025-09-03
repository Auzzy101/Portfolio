// Dark Mode Toggle
const toggleBtn = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark-mode");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});

// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#navbar ul");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("active")));

// Hero Parallax
const hero = document.querySelector(".hero");
const profilePic = document.querySelector(".hero .profile-pic");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  profilePic.style.transform = `translateY(${scrollY * 0.3}px)`;
  hero.style.backgroundPosition = `center ${-scrollY * 0.1}px`;
});

// 3D Tilt ONLY for Skill Cards
const tiltElements = document.querySelectorAll('.skill-card');
tiltElements.forEach(el => {
  const inner = el.querySelector('.skill-card-inner');
  
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;
    inner.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  });

  el.addEventListener('mouseleave', () => inner.style.transform = 'rotateX(0deg) rotateY(0deg)');
});

// Project Filtering
const filterButtons = document.querySelectorAll('.project-filters button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const type = btn.dataset.type;
    projectCards.forEach(card => {
      if (type === 'all' || card.classList.contains(type)) card.style.display = 'block';
      else card.style.display = 'none';
    });
  });
});
