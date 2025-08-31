// JavaScript for toggling active state on favorite cards (bottom-right section)
document.querySelectorAll('.bottom-right .card-sm').forEach(card => {
  card.addEventListener('click', () => {
    // Remove active class from all cards
    document.querySelectorAll('.bottom-right .card-sm').forEach(c => c.classList.remove('active'));
    // Add active class to the clicked card
    card.classList.add('active');
  });
});
