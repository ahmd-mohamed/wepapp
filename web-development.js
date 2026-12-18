document.addEventListener("DOMContentLoaded", () => {
  const tipText = document.getElementById("webdev-tip-text");
  const toggleBtn = document.getElementById("toggle-webdev-tip");
  if (!tipText || !toggleBtn) return;

  const tips = [
    tipText.textContent,
    "Tip: Use a real button for actions and a link for navigation so both work with a keyboard.",
    "Tip: Test the layout at a narrow screen width as well as on a desktop.",
    "Tip: Use the browser's developer tools to inspect styles and look for JavaScript errors."
  ];

  let currentIndex = 0;
  toggleBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % tips.length;
    tipText.textContent = tips[currentIndex];
  });
  toggleBtn.hidden = false;
});
