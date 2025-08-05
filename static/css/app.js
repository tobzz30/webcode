
//   const toggle = document.getElementById('menu-toggle');
//   const nav = document.getElementById('nav-links');

//   toggle.addEventListener('click', () => {
//     nav.classList.toggle('active');
//     nav.style.display = nav.classList.contains('active') ? 'flex' : 'none';
//   });
// document.addEventListener('DOMContentLoaded', function () {
//     const menuToggle = document.getElementById('mobile-menu');
//     const navLinks = document.getElementById('nav-links');

//     menuToggle.addEventListener('click', () => {
//       navLinks.classList.toggle('active');
//     });
//   });

// document.addEventListener('DOMContentLoaded', function () {
//   const slides = document.querySelectorAll('.slide');
//   let index = 0;
//   let previousIndex = 0;

//   function showSlide(i) {
//     slides[previousIndex].classList.remove('active');
//     slides[previousIndex].classList.remove('prev-exit');

//     // Add exit class to previous
//     if (i > previousIndex) {
//       slides[previousIndex].classList.add('prev-exit');
//     }

//     slides[i].classList.add('active');
//     previousIndex = i;
//   }

//   function nextSlide() {
//     const nextIndex = (index + 1) % slides.length;
//     index = nextIndex;
//     showSlide(index);
//   }

//   function prevSlide() {
//     const prevIndex = (index - 1 + slides.length) % slides.length;
//     index = prevIndex;
//     showSlide(index);
//   }

//   document.getElementById('next').addEventListener('click', nextSlide);
//   document.getElementById('prev').addEventListener('click', prevSlide);

//   setInterval(nextSlide, 6000); // auto-slide
//   showSlide(index);
// });

document.addEventListener('DOMContentLoaded', function () {
  const slides = document.querySelectorAll('.slide');
  let index = 0;

  function showSlide(i) {
    slides.forEach((slide, idx) => {
      slide.classList.remove('active');
    });
    slides[i].classList.add('active');
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  }

  document.getElementById('next').addEventListener('click', nextSlide);
  document.getElementById('prev').addEventListener('click', prevSlide);

  setInterval(nextSlide, 6000); // optional auto-slide
});