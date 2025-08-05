export default function CustomScript() {
  useEffect(() => {
    // ==== Header Theme Changer Switcher Buttons Js Start ====
    const themeLinks = document.querySelectorAll('.theme_changer a');
    themeLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        themeLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        if (link.classList.contains('dark_btn')) {
          document.body.classList.remove('light_theme');
          document.body.classList.add('dark_theme');
        } else {
          document.body.classList.remove('dark_theme');
          document.body.classList.add('light_theme');
        }
      });
    });

    // ==== Header Fixed Class Add Js Start ====
    const header = document.querySelector('.custom_header');
    const onScroll = () => {
      if (window.scrollY > 50) {
        header?.classList.add('fixed_header');
      } else {
        header?.classList.remove('fixed_header');
      }
    };
    window.addEventListener('scroll', onScroll);

  
    

    // ==== Counter section js in About us page ====
    function animateCounters() {
      const counters = document.querySelectorAll('.counter');

      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
          if (current < target) {
            current += increment;
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }
        };

        updateCounter();
      });
    }

    window.addEventListener('load', animateCounters);


    // ==== Clean up event listeners ====
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return null;
}