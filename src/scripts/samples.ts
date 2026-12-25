// Behaviour for <SampleButton>: every button on the site shares one audio element,
// so only one sample plays at a time. The buttons are found by a listener on the
// document, so this keeps working when pages change without a full reload.

const audio = new Audio();
audio.preload = 'none';
let active: HTMLButtonElement | null = null;
let raf = 0;

type State = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

function set(button: HTMLButtonElement | null, state: State) {
  if (!button) return;
  const on = state === 'playing' || state === 'loading';
  button.dataset.state = state;
  button.setAttribute('aria-pressed', String(on));
  if (state === 'idle') button.style.removeProperty('--progress');
  if (state === 'error') button.querySelector('[data-sample-hint]')!.textContent = ', this sample could not be played';
}

function tick() {
  if (active && audio.duration) active.style.setProperty('--progress', String(audio.currentTime / audio.duration));
  raf = requestAnimationFrame(tick);
}

document.addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>('[data-sample]');
  if (!button || button.dataset.state === 'error') return;
  if (button === active && !audio.paused) return audio.pause();
  if (button !== active) {
    set(active, 'idle');
    active = button;
    audio.src = button.dataset.sample!;
  }
  // Any longer demo on the page stops first.
  document.querySelectorAll('audio').forEach((other) => other.pause());
  set(button, 'loading');
  audio.play().catch((error: Error) => {
    // Pressing another button while this one loads aborts it: not an error.
    if (error.name !== 'AbortError' && active === button) set(button, 'error');
  });
});

audio.addEventListener('playing', () => {
  set(active, 'playing');
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(tick);
});
audio.addEventListener('waiting', () => set(active, 'loading'));
audio.addEventListener('pause', () => {
  if (!audio.paused) return; // already on to the next sample
  cancelAnimationFrame(raf);
  if (active?.dataset.state !== 'error') set(active, 'paused');
});
audio.addEventListener('ended', () => {
  cancelAnimationFrame(raf);
  set(active, 'idle');
  active = null;
});

// A demo in <AudioPlayer> started: stop the sample.
document.addEventListener('play', () => audio.pause(), true);
// Leaving the page: stop, and forget the old page's button.
document.addEventListener('astro:before-swap', () => {
  audio.pause();
  active = null;
});
