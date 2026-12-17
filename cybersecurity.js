document.addEventListener("DOMContentLoaded", () => {
  const mainContainer = document.querySelector(".cyber-main");
  if (!mainContainer) return;

  const extraSection = document.createElement("section");
  extraSection.className = "cyber-card";
  extraSection.innerHTML = `
    <h2>Quick Interactive Check</h2>
    <p id="cyber-tip-text">
      Tip: Turn on multi-factor authentication everywhere it is offered - a stolen password alone then stops being enough.
    </p>
    <button type="button" id="toggle-cyber-tip" class="cyber-btn">Switch Tip</button>
  `;

  mainContainer.appendChild(extraSection);

  const tips = [
    "Tip: Turn on multi-factor authentication everywhere it is offered - a stolen password alone then stops being enough.",
    "Tip: Never reuse a password across sites; one leaked database should not unlock your other accounts.",
    "Tip: Check the sender address and the link destination before you click, especially when a message feels urgent.",
    "Tip: Keep offline backups of important files so ransomware becomes an inconvenience instead of a disaster."
  ];

  let currentIndex = 0;
  const tipText = document.getElementById("cyber-tip-text");
  const toggleBtn = document.getElementById("toggle-cyber-tip");

  toggleBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % tips.length;
    tipText.textContent = tips[currentIndex];
  });
});
