document.addEventListener("DOMContentLoaded", () => {
  const mainContainer = document.querySelector(".ai-main");
  if (!mainContainer) return;

  const extraSection = document.createElement("section");
  extraSection.className = "ai-card";
  extraSection.innerHTML = `
    <h2>Quick Interactive Check</h2>
    <p id="ai-tip-text">
      Tip: Break AI workflows into small steps—data preparation, model testing, and evaluation.
    </p>
    <button type="button" id="toggle-ai-tip" class="ai-btn">Switch Tip</button>
  `;

  mainContainer.appendChild(extraSection);

  const tips = [
    "Tip: Break AI workflows into small steps—data preparation, model testing, and evaluation.",
    "Tip: Always verify model outputs and keep training data clean and well-organized."
  ];

  let currentIndex = 0;
  const tipText = document.getElementById("ai-tip-text");
  const toggleBtn = document.getElementById("toggle-ai-tip");

  toggleBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % tips.length;
    tipText.textContent = tips[currentIndex];
  });
});
