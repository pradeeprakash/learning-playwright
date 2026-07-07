/* array-demo.js — push items into a visual array (Lesson 6) */
document.addEventListener('DOMContentLoaded', function () {
  var bench = document.getElementById('arrayBench');
  if (!bench) return;

  var items = ['login.spec.js', 'checkout.spec.js'];
  var host = bench.querySelector('[data-array-host]');
  var lenEl = bench.querySelector('[data-len]');

  function render() {
    host.innerHTML = '';
    items.forEach(function (name, i) {
      var chip = document.createElement('span');
      chip.className = 'arr-chip';
      chip.textContent = '[' + i + '] ' + name;
      host.appendChild(chip);
    });
    if (lenEl) lenEl.textContent = String(items.length);
  }

  bench.querySelector('[data-push]').addEventListener('click', function () {
    items.push('new-test-' + (items.length + 1) + '.spec.js');
    render();
  });
  render();
});
