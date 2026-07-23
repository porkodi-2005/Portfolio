// Terminal typing sequence on the hero. Respects prefers-reduced-motion.
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const typed1El = document.getElementById("typed1");
  const cursor1 = document.getElementById("cursor1");
  const whoamiOut = document.getElementById("whoamiOut");
  const line2 = document.getElementById("line2");
  const typed2El = document.querySelector(".typed2");
  const cursor2 = document.getElementById("cursor2");

  const cmd1 = "whoami";
  const cmd2 = "cat contact.txt";

  function typeInto(el, text, speed, done) {
    if (reduceMotion) {
      el.textContent = text;
      if (done) done();
      return;
    }
    let i = 0;
    (function step() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(step, speed);
      } else if (done) {
        done();
      }
    })();
  }

  function fadeIn(el) {
    el.style.opacity = "0";
    requestAnimationFrame(() => {
      el.style.transition = "opacity 0.6s ease";
      el.style.opacity = "1";
    });
  }

  if (!typed1El) return;

  typeInto(typed1El, cmd1, 70, () => {
    cursor1.style.display = "none";
    setTimeout(() => {
      fadeIn(whoamiOut);
      setTimeout(() => {
        fadeIn(line2);
        typeInto(typed2El, cmd2, 55, () => {
          cursor2.style.display = "none";
        });
      }, 500);
    }, 300);
  });
})();

// Reveal commit nodes and project cards as they scroll into view.
(function () {
  const targets = document.querySelectorAll(".commit, .project, .skillcard");
  if (!("IntersectionObserver" in window) || targets.length === 0) return;

  targets.forEach((t) => {
    t.style.opacity = "0";
    t.style.transform = "translateY(12px)";
    t.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((t) => io.observe(t));
})();
