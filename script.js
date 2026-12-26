// 1. Hamburger menu
const menu = document.querySelector("#menu");
document.querySelector("#menuBtn").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => menu.classList.remove("open"));
});

// 2. Download CV: HTML ke "download" attribute se hota hai

// 3. Date & Time
function showTime() {
  document.querySelector("#clock").textContent = new Date().toLocaleString("en-IN");
}
showTime();
setInterval(showTime, 1000);

// 4. Animated counters
document.querySelectorAll(".counter").forEach((counter) => {
  const target = Number(counter.dataset.target);
  let count = 0;
  const timer = setInterval(() => {
    count++;
    counter.textContent = count;
    if (count >= target) clearInterval(timer);
  }, 2000 / target); // sab counters 2 second mein poore
});

// 5. Tabs
const tabs = document.querySelectorAll(".tab");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".content").forEach((c) => c.classList.remove("show"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.id).classList.add("show");
  });
});

// 6. FAQ
document.querySelectorAll(".question").forEach((question) => {
  question.addEventListener("click", () => {
    const isOpen = question.parentElement.classList.toggle("open");
    question.querySelector("b").textContent = isOpen ? "−" : "+";
  });
});

// 7. Slider
const slides = document.querySelectorAll(".slide");
let index = 0;
function showSlide(newIndex) {
  slides[index].classList.remove("show");
  index = (newIndex + slides.length) % slides.length;
  slides[index].classList.add("show");
}
document.querySelector("#next").addEventListener("click", () => showSlide(index + 1));
document.querySelector("#prev").addEventListener("click", () => showSlide(index - 1));

// 8. Form validation
const form = document.querySelector("#form");

// input ke neeche error dikhao, sahi ho to true lautao
function check(input, isOk, error) {
  input.nextElementSibling.textContent = isOk ? "" : error;
  return isOk;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");
  const result = document.querySelector("#result");
  const words = message.value.trim().split(/\s+/).filter(Boolean);

  const nameOk = check(name, name.value.trim() !== "", "Name is required");
  const emailOk = check(email, email.value.includes("@") && email.value.includes("."), "Valid email is required");
  const messageOk = check(message, words.length >= 10, "Minimum 10 words required");

  if (nameOk && emailOk && messageOk) {
    result.textContent = "✅ Form submitted successfully!";
    result.style.color = "green";
    form.reset();
  } else {
    result.textContent = "";
  }
});

// 9. Pop-up modal
const modal = document.querySelector("#modal");
document.querySelector("#openModal").addEventListener("click", () => modal.classList.add("open"));
document.querySelector("#closeModal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});