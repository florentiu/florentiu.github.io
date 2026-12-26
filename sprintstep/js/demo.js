// Repornește numai exemplul, inclusiv după închiderea ghidului din casetă.
const frame = document.querySelector('[data-demo]');
const replay = document.querySelector('[data-replay]');
frame.addEventListener('guide-stop', () => replay.focus());
replay.addEventListener('click', () => {
  frame.contentWindow.location.replace(frame.src);
  frame.scrollIntoView({ block: 'nearest' });
});
