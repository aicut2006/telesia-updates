// The hero's progress line cycles through the same steps and symbols the app shows while it works.
(function () {
  var live = document.querySelector('.live');
  if (!live || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var glyph = live.querySelector('.glyph');
  var say = live.querySelector('.say');
  var g = {
    plan: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4.5V3h6v1.5"/><path d="m8.5 10 1.3 1.3L12 9"/><path d="M14 10.3h2"/><path d="m8.5 15.5 1.3 1.3L12 14.5"/><path d="M14 15.8h2"/>',
    read: '<path d="M3 6.5C5.5 5 8.5 5 12 7c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z"/><path d="M12 7v12.5"/>',
    write: '<path d="M15.5 4.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="m13.5 6.5 4 4"/>',
    test: '<path d="M9.5 3h5M10.5 3v6L5.2 18.3A1.8 1.8 0 0 0 6.8 21h10.4a1.8 1.8 0 0 0 1.6-2.7L13.5 9V3"/><path d="M7.8 15h8.4"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>'
  };
  var steps = [
    ['plan', '#8A5CFF', 'Working out a plan'],
    ['read', '#3DA5FF', 'Looking through your files'],
    ['write', '#22C55E', 'Writing budget/index.html'],
    ['test', '#22C55E', 'Checking the page'],
    ['web', '#FF9F1C', 'Searching the web']
  ];
  var i = 0;
  setInterval(function () {
    if (document.hidden) return;
    i = (i + 1) % steps.length;
    var s = steps[i];
    glyph.style.background = s[1];
    glyph.querySelector('svg').innerHTML = g[s[0]];
    say.textContent = s[2];
    live.classList.remove('swap');
    void live.offsetWidth;
    live.classList.add('swap');
  }, 2600);
})();
