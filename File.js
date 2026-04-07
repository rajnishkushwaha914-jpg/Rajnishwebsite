let elements = document.querySelectorAll('.hidden');

window.addEventListener('scroll', () => {
  elements.forEach(el => {
    let pos = el.getBoundingClientRect().top;
    let screen = window.innerHeight;
    if(pos < screen - 100){
      el.classList.add('show');
    }
  });
});