/* ==========================================================================
   var-demo.js — drives the interactive const/let sandbox (see diagrams.css).
   Reusable: any lesson can drop a .sandbox with the markup contract below.

     <div class="sandbox-cell for-const">
       <div class="var-box is-const" data-demo="const"> … <span class="var-chip">…</span></div>
       <button class="try-btn">Try to change it</button>
       <p class="err-ribbon">TypeError: Assignment to constant variable</p>
     </div>

     <div class="sandbox-cell for-let">
       <div class="var-box is-let" data-demo="let" data-values="0,1,2,3"> … </div>
       <button class="try-btn">Change the value (+1)</button>
     </div>

   const → clicking shakes the box and reveals the error ribbon (reassign is refused).
   let   → clicking swaps the chip to the next value in data-values (reassign is fine).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  function retrigger(el, cls) {          // restart a CSS animation
    el.classList.remove(cls);
    void el.offsetWidth;                 // force reflow
    el.classList.add(cls);
  }

  document.querySelectorAll('.sandbox-cell').forEach(function (cell) {
    var box    = cell.querySelector('.var-box');
    var chip   = cell.querySelector('.var-chip');
    var btn    = cell.querySelector('.try-btn');
    var ribbon = cell.querySelector('.err-ribbon');
    if (!box || !btn) return;

    var kind = box.getAttribute('data-demo');

    if (kind === 'const') {
      btn.addEventListener('click', function () {
        retrigger(box, 'shake');
        if (ribbon) ribbon.classList.add('show');
      });
    }

    if (kind === 'let') {
      var values = (box.getAttribute('data-values') || '').split(',');
      var i = 0;
      btn.addEventListener('click', function () {
        i = (i + 1) % values.length;
        chip.classList.add('swapping');
        setTimeout(function () {
          chip.textContent = values[i].trim();
          chip.classList.remove('swapping');
          retrigger(chip, 'var-chip-in');   // reuse the settle-in feel
          chip.style.animation = 'settle 0.4s cubic-bezier(.2,.8,.25,1) both';
        }, 170);
      });
    }
  });
});
