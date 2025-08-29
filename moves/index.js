
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelector('.movy');
  const slideCount = document.querySelectorAll('.movie').length;
  const nextBtn = document.getElementById('right');
  const prevBtn = document.getElementById('left');

  let currentSlide = 0;

  function updateSlider() {
    slides.style.transform = `translateX(${-currentSlide * 10}%)`;
    // Check if it's the last slide
    if (currentSlide === slideCount - 1) {
      nextBtn.style.display = 'none'; // Hide or disable the next button
    } else {
      nextBtn.style.display = 'block'; // Show the next button
    }
    // Check if it's the first slide
    if (currentSlide === 0) {
      prevBtn.style.display = 'none'; // Hide or disable the previous button
    } else {
      prevBtn.style.display = 'block'; // Show the previous button
    }
  }

  nextBtn.addEventListener('click', () => {
    // Only advance if it's not the last slide
    if (currentSlide < slideCount - 1) {
      currentSlide++;
      updateSlider();
    }
  });

  prevBtn.addEventListener('click', () => {
    // Only go back if it's not the first slide
    if (currentSlide > 0) {
      currentSlide--;
      updateSlider();
    }
  });

  // Initial call to set the correct state for the first slide
  updateSlider();
});



const NotificationPanel = document.querySelector('.notifica');
const NotificationIcons = document.querySelector('.notifications');
const NotificationIconsCLose = document.getElementById('close1');

NotificationIcons.addEventListener('click', () =>{
    NotificationPanel.style.opacity = '1';
    NotificationPanel.style.transform = 'translateX(0)';
});
NotificationIconsCLose.addEventListener('click', () =>{
    NotificationPanel.style.opacity = '0';
    NotificationPanel.style.transform = 'translateX(90%)';
});