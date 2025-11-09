// Fade-in animations using GSAP
window.addEventListener("load", () => {
  gsap.from(".fade", { duration: 1.2, y: 30, opacity: 0, stagger: 0.2 });
  gsap.from("nav", { duration: 1, y: -50, opacity: 0 });
});

// Scroll animation for cards
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.3 });

document.querySelectorAll('.card').forEach(card => observer.observe(card));

// Contact form
document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = document.getElementById("msg");
  msg.textContent = "🎉 Message sent successfully!";
  msg.style.color = "#ffeb3b";
  gsap.fromTo(msg, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1 });
  e.target.reset();
});
