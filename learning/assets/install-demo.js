/* install-demo.js — simulated terminal for Lesson 11 */
document.addEventListener('DOMContentLoaded', function () {
  var bench = document.getElementById('termBench');
  if (!bench) return;

  var scripts = {
    install: [
      { type: 'prompt', text: '$ npm install' },
      { type: 'out', text: 'added @playwright/test …' },
      { type: 'prompt', text: '$ npx playwright install chromium' },
      { type: 'out', text: 'Chromium downloaded ✓' },
      { type: 'done', text: 'Ready to run tests!' }
    ],
    run: [
      { type: 'prompt', text: '$ npx playwright test' },
      { type: 'out', text: 'Running 2 tests using 2 workers' },
      { type: 'out', text: '  2 passed (2.4s)' },
      { type: 'done', text: 'Tests mudinjuchu — green = pass ✓' }
    ],
    ui: [
      { type: 'prompt', text: '$ npx playwright test --ui' },
      { type: 'out', text: 'Opening Playwright UI…' },
      { type: 'out', text: 'Browser window + test list — click to run/debug' },
      { type: 'done', text: 'Best mode for learning!' }
    ]
  };

  var screen = bench.querySelector('[data-term-screen]');
  var btns = bench.querySelectorAll('[data-term-cmd]');

  function runScript(key) {
    var lines = scripts[key];
    if (!lines || !screen) return;
    screen.innerHTML = '';
    var i = 0;
    function next() {
      if (i >= lines.length) return;
      var line = lines[i];
      var el = document.createElement('div');
      el.className = 'term-line term-' + line.type;
      el.textContent = line.text;
      screen.appendChild(el);
      i++;
      setTimeout(next, line.type === 'prompt' ? 400 : 550);
    }
    next();
  }

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      runScript(btn.getAttribute('data-term-cmd'));
    });
  });

  runScript('run');
});
