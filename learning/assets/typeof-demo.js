/* ==========================================================================
   typeof-demo.js — reusable "typeof detector" (see diagrams.css .typeof-bench).
   Click the button on a value card → reveal what type JavaScript sees.

     <div class="typeof-card is-string">
       <code class="tval">'Playwright'</code>
       <button class="typeof-btn">typeof?</button>
       <span class="typeof-result">"string"</span>
     </div>

   The result text is authored in the HTML (explicit + correct); this just reveals it.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.typeof-card').forEach(function (card) {
    var btn    = card.querySelector('.typeof-btn');
    var result = card.querySelector('.typeof-result');
    if (!btn || !result) return;

    btn.addEventListener('click', function () {
      result.classList.add('show');
      btn.disabled = true;
      btn.style.opacity = 0.5;
      btn.style.cursor = 'default';
    });
  });
});
