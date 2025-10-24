document.addEventListener("DOMContentLoaded", () => {

const items = document.querySelectorAll(".menu li");

items.forEach((item, index) => {
  item.addEventListener("click", () => {
    // Remove all previous classes
    items.forEach(i => i.classList.remove("active", "underlined"));

    // Add active to clicked item
    item.classList.add("active");

    // Add underline to all items after
    for (let i = index + 1; i < items.length; i++) {
      items[i].classList.add("underlined");
    }
  });
});

// For hamburger

const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");
const menuLinks = document.querySelectorAll(".menu li a");

// Toggle menu on hamburger click
hamburger.addEventListener("click", () => {
  menu.classList.toggle("open");
  hamburger.classList.toggle("active");
});

// Close menu when a link is clicked
menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    hamburger.classList.remove("active");
  });
});

// Optional: Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (
    menu.classList.contains("open") &&
    !menu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    menu.classList.remove("open");
    hamburger.classList.remove("active");
  }
});

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);


var swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  centeredSlides: true,
  loop: true,
  spaceBetween:20,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
    // Animate counting from 0 to target number
    function animateCount(el, duration = 5000) {
      const target = +el.getAttribute('data-target');
      let start = 0;
      const startTime = performance.now();
      function update(currentTime) {
        const elapsed = currentTime - startTime;
        if (elapsed < duration) {
          // Ease out cubic function for smooth animation
          const progress = elapsed / duration;
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          const currentCount = Math.floor(easedProgress * target);
          el.textContent = currentCount.toLocaleString() + '+';
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toLocaleString() + '+';
        }
      }
        requestAnimationFrame(update);
    }
    window.addEventListener('load', () => {
      const counters = document.querySelectorAll('.counter');
      counters.forEach(counter => animateCount(counter));
    });

    // Optional: dynamically adjust width based on text length
    const typewriter = document.querySelector('.typewriter');
    const textLength = typewriter.textContent.length;
    typewriter.style.width = '0ch'; // start at 0 width
    // Update typing animation width to match text length
    typewriter.style.animation = `typing 3s steps(${textLength}, end) forwards, blink 0.75s step-end infinite`;

            // Content data for different views
        const contentData = {
            overview: {
                title: "Company Overview",
                text1: "We're a forward-thinking company that believes in the power of simplicity and innovation. Our approach combines clean design with meaningful interactions to create experiences that truly matter.",
                text2: "Founded in 2019, we've grown from a small startup to a trusted partner for businesses worldwide. We focus on delivering solutions that are not just functional, but delightful to use.",
                image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            values: {
                title: "Our Core Values",
                text1: "Integrity, innovation, and excellence drive everything we do. We believe in transparent communication, continuous learning, and putting our clients' success at the heart of our mission.",
                text2: "We foster a culture of creativity and collaboration, where every team member is empowered to contribute their best ideas and grow professionally in a supportive environment.",
                image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            mission: {
                title: "Mission & Vision",
                text1: "Our mission is to simplify complex challenges through innovative design and technology, making digital experiences accessible and enjoyable for everyone.",
                text2: "We envision a future where technology serves humanity seamlessly, creating connections and opportunities that improve lives and drive positive change in communities worldwide.",
                image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            }
        };

        // Handle view toggle
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Get content
                const view = btn.dataset.view;
                const content = contentData[view];

                // Update content with animation
                updateContent(content);
            });
        });

        function updateContent(content) {
            const title = document.getElementById('dynamic-title');
            const text1 = document.getElementById('dynamic-text-1');
            const text2 = document.getElementById('dynamic-text-2');
            const image = document.getElementById('main-image');

            // Fade out
            [title, text1, text2, image].forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
            });

            // Update content after fade out
            setTimeout(() => {
                title.textContent = content.title;
                text1.textContent = content.text1;
                text2.textContent = content.text2;
                image.src = content.image;

                // Fade in
                [title, text1, text2, image].forEach((el, index) => {
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }, 300);
        }

      

        // Team card interactions
        document.querySelectorAll('.team-card').forEach(card => {
            card.addEventListener('click', () => {
                // Add pulse effect
                card.style.animation = 'pulse 0.3s ease';
                setTimeout(() => {
                    card.style.animation = '';
                }, 300);
            });
        });
        // Add CSS for pulse animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: translateY(-10px) scale(1); }
                50% { transform: translateY(-10px) scale(1.05); }
                100% { transform: translateY(-10px) scale(1); }
            }
        `;
        document.head.appendChild(style);

        // Initialize stats animation on page load
        setTimeout(() => {
            document.querySelectorAll('.stat-box').forEach(box => {
                const number = box.querySelector('.stat-number');
                const target = parseInt(number.dataset.target);
                animateCounter(number, target);
            });
        }, 1000);
});

