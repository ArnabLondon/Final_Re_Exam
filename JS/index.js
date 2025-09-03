
  let currentSlide = 0;
  const slides = document.querySelectorAll('.testimonial-slide');

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  // Auto-slide every 5 seconds
  setInterval(nextSlide, 5000);

