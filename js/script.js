// Enhanced click interactions for cards (optional, links work without this)
document.addEventListener('DOMContentLoaded', function() {
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Prevent if clicking a child link
      if (e.target.tagName === 'A') return;
      
      // Smooth navigation (for non-link cards if needed)
      const link = this.querySelector('a');
      if (link) {
        link.click();
      }
    });
  });
  
  // Add loading effect on click
  cards.forEach(card => {
    card.addEventListener('transitionend', function() {
      if (this.style.transform === 'translateY(-8px)') {
        this.style.transform = 'translateY(0)';
      }
    });
  });
});

