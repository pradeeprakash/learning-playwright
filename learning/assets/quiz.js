/* ==========================================================================
   quiz.js — tiny self-contained quiz widget, reused by every lesson.
   Immediate feedback loop: click an answer → green/red + one-line why.

   Markup contract (author each quiz in HTML like this):

     <div class="quiz" data-answer="1">
       <p class="quiz-q">Question text?</p>
       <div class="quiz-options">
         <button class="quiz-option">Option A .....</button>
         <button class="quiz-option">Option B .....</button>   <-- index 1 = correct
         <button class="quiz-option">Option C .....</button>
       </div>
       <p class="quiz-feedback" data-ok="Nice — why it's right."
                                data-no="Not quite — the correct idea is …"></p>
     </div>

   - data-answer = zero-based index of the correct button.
   - Once answered, the whole question locks so the learner commits (retrieval
     practice, not trial-and-error).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.quiz').forEach(function (quiz) {
    var correct  = parseInt(quiz.getAttribute('data-answer'), 10);
    var options  = Array.prototype.slice.call(quiz.querySelectorAll('.quiz-option'));
    var feedback = quiz.querySelector('.quiz-feedback');

    options.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        // lock the question
        options.forEach(function (b) { b.disabled = true; });

        options[correct].classList.add('correct');
        var right = (i === correct);
        if (!right) btn.classList.add('incorrect');

        if (feedback) {
          feedback.textContent = right
            ? (feedback.getAttribute('data-ok') || 'Correct.')
            : (feedback.getAttribute('data-no') || 'Not quite.');
          feedback.classList.add('show', right ? 'ok' : 'no');
        }
      });
    });
  });
});
