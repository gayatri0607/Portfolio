const text = document.querySelector(".typing");
const words = ["Full Stack Developer", "Java Developer", "Web Designer"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
    currentWord = words[i];

    if (!isDeleting) {
        text.textContent = currentWord.substring(0, j + 1);
        j++;
        if (j === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 1200);
            return;
        }
    } else {
        text.textContent = currentWord.substring(0, j - 1);
        j--;
        if (j === 0) {
            isDeleting = false;
            i = (i + 1) % words.length;
        }
    }
    setTimeout(type, 150);
}

type();
function scrollNext(){
  document.getElementById("next").scrollIntoView({
    behavior:"smooth"
  });
}




document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let subject = document.getElementById('subject').value;
    let message = document.getElementById('message').value;

    // For now, we just show a response message
    let response = `Thank you ${name}! Your message has been submitted.`;
    document.getElementById('responseMessage').textContent = response;

    // Reset form
    this.reset();
});

const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
    });
    
    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});


// Navbar links ani sections select kara
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

function highlightNav() {
  const scrollPos = window.scrollY + 100; // thoda offset for bg etc

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (scrollPos >= top && scrollPos < bottom) {
      const id = section.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Scroll ani load event listener
window.addEventListener('scroll', highlightNav);
window.addEventListener('load', highlightNav);

