document.addEventListener("DOMContentLoaded", () => {
  const tipText = document.getElementById("forensics-tip-text");
  const toggleBtn = document.getElementById("toggle-forensics-tip");
  if (!tipText || !toggleBtn) return;

  const tips = [
    tipText.textContent,
    "Tip: Record the chain of custody before evidence changes hands or moves between locations.",
    "Tip: Use write-blocking tools and calculate a hash to verify that copied evidence remains unchanged.",
    "Tip: Keep investigation notes detailed enough that another examiner can repeat the process.",
    "Tip: Report uncertainty and limitations alongside your findings instead of overstating the conclusion."
  ];

  let currentIndex = 0;
  toggleBtn.hidden = false;

  toggleBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % tips.length;
    tipText.textContent = tips[currentIndex];
  });
});
