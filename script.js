const header = document.querySelector(".site-header");
const year = document.querySelector("#year");
const placeholderLinks = document.querySelectorAll('a[aria-disabled="true"]');

year.textContent = new Date().getFullYear();

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

placeholderLinks.forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});
