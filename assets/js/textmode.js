/**
 * TextMode - Progressive Enhancement
 *
 * All features are progressive - the site works fully without JS.
 * Text browsers (links, lynx, w3m) ignore this entirely.
 *
 * Features:
 *   1. Boot animation (blue screen reveal + cursor fly-by)
 *   2. Dismissible alerts (click X to remove)
 *   3. DOS block cursor following the mouse
 *   4. Typewriter effect on elements with [data-typewriter]
 *   5. Code copy buttons (block + line)
 *   6. Colour scheme picker (saved to localStorage)
 *   7. DOS-style scrollbars
 *
 * Boot animation and typewriter are skipped when the visitor has
 * prefers-reduced-motion set.
 *
 * Configuration via window.dosTui object:
 *   dosTui.fastLoad    = true   // skip boot animation
 *   dosTui.onePass     = true   // skip the cursor fly-by (second pass)
 *   dosTui.speedFactor = 1.5    // animation speed multiplier
 *   dosTui.cursor      = false  // disable DOS cursor
 * 
 *  Many thanks to BOOTSTRA.386 for the inspiration on the boot animation and cursor.
 */

(function () {
  'use strict';

  var config = window.dosTui || {};
  var CHAR_W = 12.4;
  var CHAR_H = 20;
  var reduceMotion = !!(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function bootAnimation() {
    if (config.fastLoad || reduceMotion) {
      document.body.style.visibility = 'visible';
      return;
    }

    var speedFactor = 1 / (config.speedFactor || 1) * 165000;
    var height = window.innerHeight;
    var width = window.innerWidth;
    var rounds = (height * width / speedFactor);
    var column = width;
    var row = height - CHAR_H;
    var pass = 0;

    var bodyHidden = getComputedStyle(document.body).visibility === 'hidden';

    if (!bodyHidden) {
      pass = 1;
      rounds /= 2;
    }

    var wrap, bar, cursor;

    if (pass === 0) {
      wrap = document.createElement('div');
      wrap.id = 'dos-boot-wrap';
      bar = document.createElement('div');
      bar.id = 'dos-boot-bar';
      bar.innerHTML = '\u2584';
      wrap.appendChild(bar);
      document.body.appendChild(wrap);
      document.body.style.visibility = 'visible';
    } else {
      cursor = createCursorEl();
      document.body.appendChild(cursor);
    }

    var ival = setInterval(function () {
      for (var m = 0; m < rounds; m++) {
        column -= CHAR_W;

        if (column <= 0) {
          column = width;
          row -= (pass === 0 ? CHAR_H : CHAR_H * 4);
        }

        if (row <= 0) {
          pass++;
          row = height - CHAR_H;

          if (pass === 2) {
            if (cursor && cursor.parentNode) cursor.parentNode.removeChild(cursor);
            clearInterval(ival);
            return;
          } else {
            if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
            if (config.onePass) {
              clearInterval(ival);
              return;
            }
            cursor = createCursorEl();
            document.body.appendChild(cursor);
            rounds /= 2;
          }
        }

        if (pass === 0 && wrap) {
          bar.style.width = column + 'px';
          wrap.style.height = row + 'px';
        } else if (cursor) {
          cursor.style.right = column + 'px';
          cursor.style.bottom = row + 'px';
        }
      }
    }, 1);
  }

  function createCursorEl() {
    var el = document.createElement('div');
    el.id = 'dos-boot-cursor';
    el.innerHTML = '\u2584';
    return el;
  }

  function initDismissible() {
    var closeBtns = document.querySelectorAll('.alert .close, .close[data-dismiss]');
    for (var i = 0; i < closeBtns.length; i++) {
      closeBtns[i].style.display = '';
      closeBtns[i].addEventListener('click', function (e) {
        e.preventDefault();
        var target = this.closest('.alert') || this.parentElement;
        if (target) {
          target.style.display = 'none';
        }
      });
    }
  }

  function initDosCursor() {
    if (config.cursor === false) return;

    if ('ontouchstart' in window) return;

    var cursor = document.createElement('div');
    cursor.className = 'dos-cursor';
    document.body.appendChild(cursor);
    document.body.classList.add('dos-cursor-active');

    document.addEventListener('mousemove', function (e) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    document.addEventListener('mouseleave', function () {
      cursor.style.display = 'none';
    });
    document.addEventListener('mouseenter', function () {
      cursor.style.display = '';
    });
  }

  function initTypewriter() {
    if (reduceMotion) return;
    var elements = document.querySelectorAll('[data-typewriter]');
    for (var i = 0; i < elements.length; i++) {
      typewrite(elements[i]);
    }
  }

  function typewrite(el) {
    var text = el.textContent;
    var speed = parseInt(el.getAttribute('data-typewriter'), 10) || 50;
    var idx = 0;

    el.textContent = '';
    el.style.visibility = 'visible';

    var timer = setInterval(function () {
      el.textContent += text.charAt(idx);
      idx++;
      if (idx >= text.length) {
        clearInterval(timer);
      }
    }, speed);
  }

  function initCodeCopy() {
    var blocks = document.querySelectorAll('.highlight pre, pre > code');
    var seen = [];

    for (var i = 0; i < blocks.length; i++) {
      var pre = blocks[i].tagName === 'PRE' ? blocks[i] : blocks[i].parentElement;
      if (seen.indexOf(pre) !== -1) continue;
      seen.push(pre);

      pre.style.position = 'relative';

      var btn = document.createElement('button');
      btn.className = 'code-copy-btn';
      btn.textContent = '[ COPY ]';
      btn.setAttribute('aria-label', 'Copy code to clipboard');
      btn.addEventListener('click', makeBlockCopyHandler(pre));
      pre.appendChild(btn);

      addLineCopy(pre);
    }
  }

  function makeBlockCopyHandler(pre) {
    return function (e) {
      e.preventDefault();
      var code = getCodeText(pre);
      copyToClipboard(code, this);
    };
  }

  function addLineCopy(pre) {
    var code = pre.querySelector('code') || pre;

    var spans = code.children;
    for (var j = 0; j < spans.length; j++) {
      var span = spans[j];
      if (span.tagName === 'SPAN' && getComputedStyle(span).display === 'flex') {
        span.classList.add('code-line');
      }
    }

    code.addEventListener('click', function (e) {
      var target = e.target;

      while (target && target !== code && !target.classList.contains('code-line')) {
        target = target.parentElement;
      }

      if (target && target.classList.contains('code-line')) {
        var lineText = target.textContent;
        if (lineText.trim()) {
          copyToClipboard(lineText.replace(/\n$/, ''), target);
        }
      }
    });
  }

  function getCodeText(pre) {
    var code = pre.querySelector('code');
    if (code) return code.textContent;
    var clone = pre.cloneNode(true);
    var btns = clone.querySelectorAll('.code-copy-btn');
    for (var i = 0; i < btns.length; i++) btns[i].remove();
    return clone.textContent;
  }

  function copyToClipboard(text, feedbackEl) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () {
        showCopyFeedback(feedbackEl);
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showCopyFeedback(feedbackEl); }
      catch (e) { /* yolo fail */ }
      document.body.removeChild(ta);
    }
  }

  function showCopyFeedback(el) {
    if (el.classList.contains('code-copy-btn')) {
      var orig = el.textContent;
      el.textContent = '[ OK! ]';
      setTimeout(function () { el.textContent = orig; }, 1500);
    } else {
      el.classList.add('line-copied');
      var tip = document.createElement('span');
      tip.className = 'line-copied-tip';
      tip.textContent = 'COPIED';
      el.appendChild(tip);
      setTimeout(function () {
        el.classList.remove('line-copied');
        if (tip.parentNode) tip.parentNode.removeChild(tip);
      }, 1200);
    }
  }

  function initSchemePicker() {
    var saved = null;
    try { saved = localStorage.getItem('textmode-scheme'); } catch (e) { /* storage blocked */ }
    if (saved !== null) {
      applyScheme(saved);
    }

    var pickers = document.querySelectorAll('.scheme-picker');
    for (var i = 0; i < pickers.length; i++) {
      pickers[i].style.display = '';
    }

    var links = document.querySelectorAll('[data-scheme]');
    for (var j = 0; j < links.length; j++) {
      links[j].addEventListener('click', function (e) {
        e.preventDefault();
        var scheme = this.getAttribute('data-scheme');
        applyScheme(scheme);
        try { localStorage.setItem('textmode-scheme', scheme); } catch (err) { /* storage blocked */ }

        var details = this.closest('details');
        if (details) details.removeAttribute('open');
      });
    }
  }

  function applyScheme(scheme) {
    // Schemes live on <html> so they apply before <body> is parsed.
    var targets = [document.documentElement, document.body];
    for (var t = 0; t < targets.length; t++) {
      var list = targets[t].classList;
      for (var i = list.length - 1; i >= 0; i--) {
        if (list[i].indexOf('scheme-') === 0) list.remove(list[i]);
      }
    }
    if (scheme) document.documentElement.classList.add('scheme-' + scheme);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function initDosScrollbars() {
    var containers = document.querySelectorAll('.dos-page-scroll, .dos-window-scroll');
    for (var i = 0; i < containers.length; i++) {
      buildScrollbar(containers[i]);
    }
  }

  function buildScrollbar(container) {
    var wrapper = document.createElement('div');
    wrapper.className = 'dos-scroll-wrapper';

    var content = document.createElement('div');
    content.className = 'dos-scroll-content';
    while (container.firstChild) content.appendChild(container.firstChild);

    var bar = document.createElement('div');
    bar.className = 'dos-scroll-bar';

    var btnUp = document.createElement('div');
    btnUp.className = 'dos-scroll-btn dos-scroll-up';
    btnUp.textContent = '\u25B2';

    var track = document.createElement('div');
    track.className = 'dos-scroll-track';

    var thumb = document.createElement('div');
    thumb.className = 'dos-scroll-thumb';
    thumb.textContent = '\u2588';

    var trackFill = document.createElement('div');
    trackFill.className = 'dos-scroll-track-fill';

    var btnDown = document.createElement('div');
    btnDown.className = 'dos-scroll-btn dos-scroll-down';
    btnDown.textContent = '\u25BC';

    track.appendChild(trackFill);
    track.appendChild(thumb);
    bar.appendChild(btnUp);
    bar.appendChild(track);
    bar.appendChild(btnDown);
    wrapper.appendChild(content);
    wrapper.appendChild(bar);
    container.appendChild(wrapper);
    container.classList.add('dos-scroll-active');
    if (container.classList.contains('dos-page-scroll')) {
      document.body.style.overflow = 'hidden';
    }

    function updateThumb() {
      var ratio = content.clientHeight / content.scrollHeight;
      if (ratio >= 1) {
        bar.style.display = 'none';
        return;
      }
      bar.style.display = '';
      var trackH = track.clientHeight;
      var thumbH = Math.max(20, trackH * ratio);
      var scrollRatio = content.scrollTop / (content.scrollHeight - content.clientHeight);
      var thumbTop = scrollRatio * (trackH - thumbH);
      thumb.style.height = thumbH + 'px';
      thumb.style.top = thumbTop + 'px';
    }

    content.addEventListener('scroll', updateThumb);
    window.addEventListener('resize', updateThumb);
    updateThumb();

    btnUp.addEventListener('mousedown', function () {
      var id = setInterval(function () { content.scrollTop -= 20; }, 50);
      document.addEventListener('mouseup', function stop() { clearInterval(id); document.removeEventListener('mouseup', stop); });
    });

    btnDown.addEventListener('mousedown', function () {
      var id = setInterval(function () { content.scrollTop += 20; }, 50);
      document.addEventListener('mouseup', function stop() { clearInterval(id); document.removeEventListener('mouseup', stop); });
    });

    track.addEventListener('click', function (e) {
      if (e.target === thumb) return;
      var rect = track.getBoundingClientRect();
      var clickRatio = (e.clientY - rect.top) / rect.height;
      content.scrollTop = clickRatio * (content.scrollHeight - content.clientHeight);
    });

    var dragging = false, dragStartY, dragStartScroll;
    thumb.addEventListener('mousedown', function (e) {
      dragging = true;
      dragStartY = e.clientY;
      dragStartScroll = content.scrollTop;
      e.preventDefault();
    });
    document.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      var dy = e.clientY - dragStartY;
      var trackH = track.clientHeight;
      var ratio = content.clientHeight / content.scrollHeight;
      var thumbH = Math.max(20, trackH * ratio);
      var scrollRange = content.scrollHeight - content.clientHeight;
      content.scrollTop = dragStartScroll + (dy / (trackH - thumbH)) * scrollRange;
    });
    document.addEventListener('mouseup', function () { dragging = false; });
  }

  function init() {
    bootAnimation();
    initDismissible();
    initDosCursor();
    initTypewriter();
    initCodeCopy();
    initSchemePicker();
    initDosScrollbars();
  }

})();
