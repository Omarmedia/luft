const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
})

document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
  hamburger.classList.remove("active");
  navMenu.classList.remove("active");
}))


// for the hero sections JS
document.addEventListener("DOMContentLoaded", function() {
  const elements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Slutt å observere etter at animasjonen er trigget
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(element => {
    observer.observe(element);
  });
});


document.addEventListener("DOMContentLoaded", function() {
  const elements = document.querySelectorAll('.hidden');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Slutt å observere etter at animasjonen er trigget
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(element => {
    observer.observe(element);
  });
});


document.addEventListener("DOMContentLoaded", function() {
  const elements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 200); // 200ms forsinkelse mellom hver animasjon
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(element => {
    observer.observe(element);
  });
});




const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Forsink hver synlig kort basert på index
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 200); // 200ms delay mellom kortene
      observer.unobserve(entry.target); // Unngå gjentatte triggere
    }
  });
}, {
  threshold: 0.2 // Trigger når 20% av elementet er synlig
});

document.querySelectorAll('.beh-flex').forEach((el) => {
  observer.observe(el);
});


document.addEventListener("DOMContentLoaded", function () {
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Legg til .visible når elementet er synlig
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Unobserve etter første visning
      }
    });
  }, {
    threshold: 0.2 // hvor mye av elementet må være synlig
  });

  // Finn alle elementer med .lazy-load
  const lazyElements = document.querySelectorAll(".lazy-load");
  lazyElements.forEach(el => observer.observe(el));
});



  const scrollContainer = document.getElementById('testimonial-scroll');
  const scrollAmount = scrollContainer.offsetWidth / 2; // scroll 50% of visible area

  document.getElementById('scroll-left').addEventListener('click', () => {
    scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  document.getElementById('scroll-right').addEventListener('click', () => {
    scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }); 



  


  const events = [
  {
    date: "2026-04-12",
    title: "Vårtur i marka",
    time: "11:00 - 14:00",
    location: "Sognsvann, Oslo",
    description: "Bli med på en sosial og frisk vårtur i marka med enkel servering og hyggelig fellesskap."
  },
  {
    date: "2026-04-18",
    title: "Pust og bevegelse i parken",
    time: "18:00 - 19:30",
    location: "Frognerparken",
    description: "En rolig samling med fokus på pust, bevegelse og tilstedeværelse ute i naturen."
  },
  {
    date: "2026-04-25",
    title: "Familiedag ute",
    time: "12:00 - 15:00",
    location: "Ekebergparken",
    description: "Aktiviteter for hele familien med lek, enkel mat og sosialt samvær i grønne omgivelser."
  },
  {
    date: "2026-05-03",
    title: "Morgentur med kaffe",
    time: "08:00 - 09:30",
    location: "Bygdøy",
    description: "Start dagen ute med en lett morgentur og kaffe i godt selskap."
  }
];







//KALENDEN

