 
        let lastScrollTop = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScrollTop && currentScroll > 80) {
    // Scrolling down
    header.style.transform = "translateY(-100%)";
  } else {
    // Scrolling up
    header.style.transform = "translateY(0)";
  }

  // Shadow effect
  if (currentScroll > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  lastScrollTop = currentScroll;
});
 



 
const sections = document.querySelectorAll('.case-section, .case-section1');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-up');
            const img = entry.target.querySelector('img');
            if (img) {
                img.classList.add('slide-right');
            }
        }
    });
}, { threshold: 0.2 });

sections.forEach(sec => observer.observe(sec));







document.addEventListener('DOMContentLoaded', function() {
  const elements = document.querySelectorAll('.messages, .messages1, .messages2, .messages3, .messages4, .messages5');
  
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});

const hamburger = document.getElementById("hamburger");
const navItems = document.getElementById("navItems");

hamburger.addEventListener("click", () => {
  navItems.classList.toggle("show");

  if (navItems.classList.contains("show")) {
    hamburger.innerHTML = "&times;"; // close icon
  } else {
    hamburger.innerHTML = "&#9776;"; // menu icon
  }
});



















 
document.addEventListener('DOMContentLoaded', function () {
  const servicesLi = document.getElementById('services-link');
  const serviceModel = document.getElementById('service-model');
  if (!servicesLi || !serviceModel) return;

  let hideTimer = null;

  function measureModelWidth() {
    let w = serviceModel.offsetWidth;
    if (!w) {
      
      serviceModel.style.visibility = 'hidden';
      serviceModel.style.display = 'block';
      w = serviceModel.offsetWidth || 940;
      serviceModel.style.display = 'none';
      serviceModel.style.visibility = '';
    }
    return w || 940;
  }

  function positionModel() {
   
    const anchor = servicesLi.querySelector('a') || servicesLi;
    const aRect = anchor.getBoundingClientRect();
    const modelWidth = measureModelWidth();

 
    let left = aRect.left + aRect.width / 2 - modelWidth / 2 + window.scrollX;
    const minLeft = 8 + window.scrollX;
    const maxLeft = Math.max(window.innerWidth - modelWidth - 8 + window.scrollX, minLeft);
    left = Math.min(Math.max(left, minLeft), maxLeft);

    const top = aRect.bottom + 8 + window.scrollY;  

    serviceModel.style.position = 'absolute';
    serviceModel.style.left = left + 'px';
    serviceModel.style.top = top + 'px';
    serviceModel.style.zIndex = 9999;
  }

  function showModel() {
    clearTimeout(hideTimer);
    positionModel();
    serviceModel.style.display = 'block';
  }

  function hideModelSoon() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      serviceModel.style.display = 'none';
    }, 160);  
  }

  servicesLi.addEventListener('mouseenter', showModel);
  servicesLi.addEventListener('mouseleave', hideModelSoon);

  serviceModel.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  serviceModel.addEventListener('mouseleave', hideModelSoon);

 
  window.addEventListener('resize', () => {
    if (serviceModel.style.display === 'block') positionModel();
  });
  window.addEventListener('scroll', () => {
    if (serviceModel.style.display === 'block') positionModel();
  });
});
 

 
 
document.addEventListener('DOMContentLoaded', function () {
  const servicesLi = document.getElementById('services-link1');
  const serviceModel = document.getElementById('service-model1');
  if (!servicesLi || !serviceModel) return;

  let hideTimer = null;

  function measureModelWidth() {
    let w = serviceModel.offsetWidth;
    if (!w) {
      
      serviceModel.style.visibility = 'hidden';
      serviceModel.style.display = 'block';
      w = serviceModel.offsetWidth || 940;
      serviceModel.style.display = 'none';
      serviceModel.style.visibility = '';
    }
    return w || 940;
  }

  function positionModel() {
   
    const anchor = servicesLi.querySelector('a') || servicesLi;
    const aRect = anchor.getBoundingClientRect();
    const modelWidth = measureModelWidth();

 
    let left = aRect.left + aRect.width / 2 - modelWidth / 2 + window.scrollX;
    const minLeft = 8 + window.scrollX;
    const maxLeft = Math.max(window.innerWidth - modelWidth - 8 + window.scrollX, minLeft);
    left = Math.min(Math.max(left, minLeft), maxLeft);

    const top = aRect.bottom + 8 + window.scrollY;  

    serviceModel.style.position = 'absolute';
    serviceModel.style.left = left + 'px';
    serviceModel.style.top = top + 'px';
    serviceModel.style.zIndex = 9999;
  }

  function showModel() {
    clearTimeout(hideTimer);
    positionModel();
    serviceModel.style.display = 'block';
  }

  function hideModelSoon() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      serviceModel.style.display = 'none';
    }, 160);  
  }

  servicesLi.addEventListener('mouseenter', showModel);
  servicesLi.addEventListener('mouseleave', hideModelSoon);

  serviceModel.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  serviceModel.addEventListener('mouseleave', hideModelSoon);

 
  window.addEventListener('resize', () => {
    if (serviceModel.style.display === 'block') positionModel();
  });
  window.addEventListener('scroll', () => {
    if (serviceModel.style.display === 'block') positionModel();
  });
});
 

 