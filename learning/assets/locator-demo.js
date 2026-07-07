/* ==========================================================================
   locator-demo.js — interactive locator playground for Lesson 13.
   Mini login form + buttons that highlight the matched element and show code.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var bench = document.getElementById('locatorBench');
  if (!bench) return;

  var page    = bench.querySelector('.loc-page');
  var codeOut = bench.querySelector('.loc-code-out');
  var hint    = bench.querySelector('.loc-hint');

  var strategies = {
    role: {
      label: 'getByRole',
      code: "page.getByRole('button', { name: 'Sign in' })",
      hint: 'User-facing role + visible name — Playwright default choice.',
      match: function () { return page.querySelector('[data-loc="signin-btn"]'); }
    },
    label: {
      label: 'getByLabel',
      code: "page.getByLabel('Username')",
      hint: 'Label text-ku attach aana input-a kandupidikkum.',
      match: function () { return page.querySelector('[data-loc="username"]'); }
    },
    text: {
      label: 'getByText',
      code: "page.getByText('Forgot password?')",
      hint: 'Visible text-a exact-a match pannum — links-ku useful.',
      match: function () { return page.querySelector('[data-loc="forgot"]'); }
    },
    xpath: {
      label: 'XPath',
      code: 'page.locator(\'xpath=//button[text()="Sign in"]\')',
      hint: 'DOM tree-la path — fallback; brittle paths avoid pannunga.',
      match: function () { return page.querySelector('[data-loc="signin-btn"]'); }
    },
    xpathAttr: {
      label: 'XPath @name',
      code: 'page.locator(\'xpath=//input[@name="username"]\')',
      hint: 'Attribute vachi find — legacy apps-la common.',
      match: function () { return page.querySelector('[data-loc="username"]'); }
    }
  };

  function clearHighlight() {
    page.querySelectorAll('.loc-hit').forEach(function (el) {
      el.classList.remove('loc-hit');
    });
  }

  bench.querySelectorAll('[data-strategy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-strategy');
      var s   = strategies[key];
      if (!s) return;

      clearHighlight();
      var el = s.match();
      if (el) el.classList.add('loc-hit');

      if (codeOut) codeOut.textContent = s.code;
      if (hint)    hint.textContent = s.hint;

      bench.querySelectorAll('[data-strategy]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
    });
  });

  // DOM tree explorer (xpath path visual)
  var treeHost = document.getElementById('domTree');
  if (treeHost) {
    treeHost.querySelectorAll('[data-tree-node]').forEach(function (node) {
      node.addEventListener('click', function () {
        var target = node.getAttribute('data-tree-node');
        treeHost.querySelectorAll('.is-tree-active').forEach(function (n) {
          n.classList.remove('is-tree-active');
        });
        node.classList.add('is-tree-active');

        clearHighlight();
        var el = page.querySelector('[data-loc="' + target + '"]');
        if (el) el.classList.add('loc-hit');

        var xpathMap = {
          form:     '//form[@id="login-form"]',
          username: '//input[@name="username"]',
          password: '//input[@name="password"]',
          signin:   '//button[text()="Sign in"]',
          forgot:   '//a[text()="Forgot password?"]'
        };
        var xpathOut = document.getElementById('xpathOut');
        if (xpathOut) xpathOut.textContent = xpathMap[target] || '';
      });
    });
  }
});
