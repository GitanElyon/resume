document.addEventListener('DOMContentLoaded', () => {
  // Download PDF functionality - uses print.css via window.print()
  // (text-selectable, ATS-friendly; use Save as PDF in the print dialog)
  const downloadBtn = document.querySelector('.download-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Scroll visibility
  const buttons = document.querySelectorAll('.download-btn, .website-btn');
  let isScrolling;

  window.addEventListener('scroll', () => {
    buttons.forEach(btn => btn.classList.add('hidden'));
    
    window.clearTimeout(isScrolling);
    isScrolling = setTimeout(() => {
      buttons.forEach(btn => btn.classList.remove('hidden'));
    }, 200);
  });
});
