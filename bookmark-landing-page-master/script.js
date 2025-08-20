// Tabs
function showTab(index) {
  document.querySelectorAll('.tab').forEach((t, i) => {
    t.classList.toggle('active', i === index);
    document.querySelectorAll('.tab-content')[i].classList.toggle('active', i === index);
  });
}

// Accordion FAQ
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const body = header.nextElementSibling;
    body.style.display = body.style.display === 'block' ? 'none' : 'block';
  });
});
