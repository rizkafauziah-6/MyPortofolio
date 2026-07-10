document.addEventListener('DOMContentLoaded', () => {


  /* --- REVEAL ON SCROLL --- */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, we don't need to track it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // trigger when 10% of the element is visible
    rootMargin: '0px 0px -50px 0px' // offset to trigger slightly before/after viewport edge
  });
  
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  /* --- STATS COUNTER ANIMATION --- */
  const countUpElements = document.querySelectorAll('.count-up');
  
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetElement = entry.target;
        const targetValue = parseInt(targetElement.getAttribute('data-target'), 10);
        animateCounter(targetElement, targetValue);
        observer.unobserve(targetElement);
      }
    });
  }, {
    threshold: 0.5
  });
  
  countUpElements.forEach(element => {
    counterObserver.observe(element);
  });
  
  function animateCounter(element, target) {
    let start = 0;
    const duration = 1500; // 1.5 seconds duration
    const startTime = performance.now();
    const suffix = element.hasAttribute('data-suffix') ? element.getAttribute('data-suffix') : '+';
    
    function updateCounter(currentTime) {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);
      
      element.innerText = currentValue + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.innerText = target + suffix;
      }
    }
    
    requestAnimationFrame(updateCounter);
  }

});
