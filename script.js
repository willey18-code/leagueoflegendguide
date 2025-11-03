document.querySelector('.hook').addEventListener('click', () => {
  const cardsSection = document.querySelector('#cards');
  const yOffset = -window.innerHeight / 2.8; // adjust how much higher or lower it stops
  const y = cardsSection.getBoundingClientRect().top + window.pageYOffset + yOffset;

  window.scrollTo({ top: y, behavior: 'smooth' });
});

document.addEventListener("DOMContentLoaded", () => {
  // Add fade-in when the page loads
  document.body.classList.add("fade-in");

  // Add fade-out before navigating away
  const links = document.querySelectorAll("a[href]");
  links.forEach(link => {
    const url = link.getAttribute("href");

    // Ignore in-page anchors like #cards
    if (url.startsWith("#") || url.startsWith("mailto:") || url.startsWith("tel:")) return;

    link.addEventListener("click", e => {
      e.preventDefault();
      document.body.classList.add("fade-out");
      setTimeout(() => {
        window.location.href = url;
      }, 400); // Wait for fade-out animation
    });
  });
});