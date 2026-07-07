/* loop-demo.js — for…of step highlight (Lesson 9) */
document.addEventListener('DOMContentLoaded', function () {
  var bench = document.getElementById('loopBench');
  if (!bench) return;

  var items = ['login', 'checkout', 'profile'];
  var chips = bench.querySelectorAll('.loop-chip');
  var out = bench.querySelector('[data-loop-out]');
  var btn = bench.querySelector('[data-loop-run]');
  var running = false;

  btn.addEventListener('click', function () {
    if (running) return;
    running = true;
    btn.disabled = true;
    chips.forEach(function (c) { c.classList.remove('is-hit'); });
    var i = 0;
    function step() {
      if (i < chips.length) {
        chips[i].classList.add('is-hit');
        if (out) out.textContent = "for (const pageName of pages) → '" + items[i] + "'";
        i++;
        setTimeout(step, 700);
      } else {
        if (out) out.textContent = 'Loop mudinjuchu — 3 items process aachu.';
        running = false;
        btn.disabled = false;
      }
    }
    step();
  });
});
