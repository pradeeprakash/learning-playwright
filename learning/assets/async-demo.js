/* async-demo.js — step-through async/await timeline (Lesson 10) */
document.addEventListener('DOMContentLoaded', function () {
  var bench = document.getElementById('asyncBench');
  if (!bench) return;

  var steps = bench.querySelectorAll('[data-step]');
  var btn = bench.querySelector('[data-run]');
  var log = bench.querySelector('[data-log]');
  var running = false;

  function reset() {
    steps.forEach(function (s) { s.classList.remove('is-active', 'is-done'); });
    if (log) log.textContent = 'Run pannunga…';
  }

  btn.addEventListener('click', function () {
    if (running) return;
    running = true;
    btn.disabled = true;
    reset();
    var i = 0;
    function tick() {
      if (i > 0) steps[i - 1].classList.remove('is-active');
      if (i > 0) steps[i - 1].classList.add('is-done');
      if (i < steps.length) {
        steps[i].classList.add('is-active');
        if (log) log.textContent = steps[i].getAttribute('data-step');
        i++;
        setTimeout(tick, 900);
      } else {
        if (log) log.textContent = 'Done! await each line finished in order.';
        running = false;
        btn.disabled = false;
      }
    }
    tick();
  });
});
