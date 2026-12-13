/** Hangman: guess the video game character one letter at a time. */

export interface Character {
  name: string;
  image: string;
}

type State = 'idle' | 'playing' | 'won' | 'lost';

const MAX_GUESSES = 10;
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

export function initHangman(root: HTMLElement, characters: Character[]) {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const instructions = $('[data-instructions]');
  const board = $('[data-board]');
  const winsEl = $('[data-wins]');
  const wordEl = $('[data-word]');
  const guessesEl = $('[data-guesses]');
  const wrongEl = $('[data-wrong]');
  const portrait = $<HTMLImageElement>('[data-portrait]');
  const startBtn = $<HTMLButtonElement>('[data-start]');
  const keyboard = $('[data-keyboard]');

  const sound = {
    theme: new Audio('/music/mario.mp3'),
    win: new Audio('/music/win.mp3'),
    lose: new Audio('/music/lose.mp3'),
  };

  let state: State = 'idle';
  let wins = 0;
  let guessesLeft = MAX_GUESSES;
  let answer: Character = characters[0];
  let correct = new Set<string>();
  let wrong: string[] = [];

  // On-screen keyboard, so the game also works on phones.
  const keys = new Map<string, HTMLButtonElement>();
  for (const letter of ALPHABET) {
    const key = document.createElement('button');
    key.type = 'button';
    key.textContent = letter;
    key.setAttribute('aria-label', `Guess ${letter.toUpperCase()}`);
    key.addEventListener('click', () => guess(letter));
    keyboard.append(key);
    keys.set(letter, key);
  }

  const play = (audio: HTMLAudioElement) => {
    audio.currentTime = 0;
    // Browsers may still block audio; the game works without it.
    audio.play().catch(() => {});
  };

  const stopMusic = () => Object.values(sound).forEach((a) => a.pause());

  function render() {
    winsEl.textContent = `Wins: ${wins}`;
    guessesEl.textContent = `Guesses left: ${guessesLeft}`;
    wrongEl.textContent = `Letters guessed: ${wrong.join(' ').toUpperCase() || '—'}`;

    const reveal = state === 'lost';
    // One group per word, so long names wrap between words rather than mid-word.
    wordEl.replaceChildren(
      ...answer.name
        .toLowerCase()
        .split(' ')
        .map((w) => {
          const group = document.createElement('span');
          group.className = 'word';
          group.textContent = [...w].map((ch) => (correct.has(ch) || reveal ? ch : '_')).join('');
          return group;
        }),
    );
    wordEl.setAttribute('aria-label', reveal || state === 'won' ? answer.name : `${answer.name.length} characters`);

    for (const [letter, key] of keys) {
      key.disabled = state !== 'playing' || correct.has(letter) || wrong.includes(letter);
    }
  }

  function newRound() {
    answer = characters[Math.floor(Math.random() * characters.length)];
    correct = new Set();
    wrong = [];
    guessesLeft = MAX_GUESSES;
    state = 'playing';
    portrait.hidden = true;
    board.hidden = false;
    keyboard.hidden = false;
    startBtn.textContent = 'Restart';
    instructions.textContent = 'Guess a letter! Press Space or Esc to restart.';
    stopMusic();
    play(sound.theme);
    render();
  }

  function guess(letter: string) {
    if (state !== 'playing' || correct.has(letter) || wrong.includes(letter)) return;

    if (answer.name.toLowerCase().includes(letter)) {
      correct.add(letter);
      const solved = [...answer.name.toLowerCase()].every((ch) => ch === ' ' || correct.has(ch));
      if (solved) {
        state = 'won';
        wins++;
        stopMusic();
        play(sound.win);
        instructions.textContent = `You won! It was ${answer.name}. Press Space to play again.`;
        portrait.src = answer.image;
        portrait.alt = answer.name;
        portrait.hidden = false;
      }
    } else {
      wrong.push(letter);
      guessesLeft--;
      if (guessesLeft === 0) {
        state = 'lost';
        stopMusic();
        play(sound.lose);
        instructions.textContent = 'You lost! Press Space to try again.';
      }
    }
    render();
  }

  startBtn.addEventListener('click', newRound);

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    // Let Space/Enter activate whichever button has focus.
    if (event.target instanceof HTMLButtonElement && (event.key === ' ' || event.key === 'Enter')) return;

    if (event.key === ' ' || event.key === 'Escape') {
      event.preventDefault();
      newRound();
    } else if (/^[a-z]$/i.test(event.key)) {
      guess(event.key.toLowerCase());
    }
  });
}
