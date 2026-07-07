/* ops-demo.js — interactive === vs == comparison bench (Lesson 3) */
document.addEventListener('DOMContentLoaded', function () {
  var bench = document.getElementById('opsBench');
  if (!bench) return;

  var pairs = [
    { a: '5', b: '5', strict: true, loose: true, note: 'Same string — both true.' },
    { a: '5', b: 5, strict: false, loose: true, note: '=== false (types differ). == true (coercion).' },
    { a: 0, b: false, strict: false, loose: true, note: 'Loose == coerces — avoid in tests.' },
    { a: 'hello', b: 'hello', strict: true, loose: true, note: 'Same text — === true.' }
  ];

  var idx = 0;
  var cardA = bench.querySelector('[data-val-a]');
  var cardB = bench.querySelector('[data-val-b]');
  var outStrict = bench.querySelector('[data-out-strict]');
  var outLoose = bench.querySelector('[data-out-loose]');
  var note = bench.querySelector('[data-note]');

  function fmt(v) {
    return typeof v === 'string' ? "'" + v + "'" : String(v);
  }

  function render() {
    var p = pairs[idx];
    cardA.textContent = fmt(p.a) + ' (' + typeof p.a + ')';
    cardB.textContent = fmt(p.b) + ' (' + typeof p.b + ')';
    outStrict.textContent = String(p.strict);
    outStrict.className = 'ops-result ' + (p.strict ? 'is-true' : 'is-false');
    outLoose.textContent = String(p.loose);
    outLoose.className = 'ops-result ' + (p.loose ? 'is-true' : 'is-false');
    if (note) note.textContent = p.note;
  }

  bench.querySelector('[data-next]').addEventListener('click', function () {
    idx = (idx + 1) % pairs.length;
    render();
  });
  render();
});
