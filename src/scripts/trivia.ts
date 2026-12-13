/** Totally Trivia Time: ten questions, ten seconds each. */

interface Question {
  question: string;
  answers: [string, string, string, string];
  correct: string;
}

const SECONDS_PER_QUESTION = 10;
const WIN_THRESHOLD = 5;

const QUESTIONS: Question[] = [
  {
    question: 'Who killed Archduke Franz Ferdinand, sparking the First World War?',
    answers: ['Gavrilo Princip', 'Lee Harvey Oswald', 'Che Guevara', 'Vladimir Lenin'],
    correct: 'Gavrilo Princip',
  },
  {
    question: 'Which of these actors/actresses have appeared as different superheroes from both Marvel and DC?',
    answers: ['Gal Gadot', 'Robert Downey Jr.', 'Scarlett Johansson', 'Ryan Reynolds'],
    correct: 'Ryan Reynolds',
  },
  {
    question: 'Who performs the song "Losing My Edge"?',
    answers: ['Arcade Fire', 'Radiohead', 'LCD Soundsystem', 'Animal Collective'],
    correct: 'LCD Soundsystem',
  },
  {
    question: 'FromSoftware, the creators of Dark Souls, are known for creating which mech-based video game series?',
    answers: ['Armored Core', 'MechWarrior', 'MechAssault', 'Gundam Versus'],
    correct: 'Armored Core',
  },
  {
    question: 'Which of these Roman emperors was one of the Antonine emperors?',
    answers: ['Marcus Aurelius', 'Nero', 'Augustus', 'Diocletian'],
    correct: 'Marcus Aurelius',
  },
  {
    question: 'Who wrote the book The Dharma Bums?',
    answers: ['Allen Ginsberg', 'Jack Kerouac', 'Hunter S. Thompson', 'Kurt Vonnegut'],
    correct: 'Jack Kerouac',
  },
  {
    question:
      'This great mathematician and computing scientist has a test that examines artificial intelligence named after him. Who is he?',
    answers: ['Albert Einstein', 'Max Planck', 'Alan Turing', 'Ada Lovelace'],
    correct: 'Alan Turing',
  },
  {
    question: 'Which studio developed the Halo and Destiny video game franchises?',
    answers: ['Naughty Dog', 'Bungie', 'Activision', 'Microsoft'],
    correct: 'Bungie',
  },
  {
    question: 'Who won the Golden Boot for the 2016–2017 English Premier League season?',
    answers: ['Romelu Lukaku', 'Alexis Sánchez', 'Diego Costa', 'Harry Kane'],
    correct: 'Harry Kane',
  },
  {
    question: 'Which club did Christian Pulisic, the American wonderkid, play for in 2017?',
    answers: ['Manchester United', 'Real Madrid', 'Borussia Dortmund', 'Liverpool F.C.'],
    correct: 'Borussia Dortmund',
  },
];

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function initTrivia(root: HTMLElement) {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const startBtn = $<HTMLButtonElement>('[data-start]');
  const stats = $('[data-stats]');
  const timeEl = $('[data-time]');
  const correctEl = $('[data-correct]');
  const incorrectEl = $('[data-incorrect]');
  const questionView = $('[data-question-view]');
  const questionEl = $('[data-question]');
  const answersEl = $('[data-answers]');
  const endView = $('[data-end]');

  const sound = {
    theme: new Audio('/music/mario.mp3'),
    win: new Audio('/music/win.mp3'),
    lose: new Audio('/music/lose.mp3'),
  };
  const play = (audio: HTMLAudioElement) => {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  let queue: Question[] = [];
  let current: Question | undefined;
  let correct = 0;
  let incorrect = 0;
  let secondsLeft = 0;
  let timer: number | undefined;

  const renderStats = () => {
    timeEl.textContent = `Time left: ${secondsLeft}`;
    correctEl.textContent = `Correct: ${correct}`;
    incorrectEl.textContent = `Incorrect: ${incorrect}`;
  };

  function nextQuestion() {
    window.clearInterval(timer);
    current = queue.shift();
    if (!current) return end();

    questionEl.textContent = current.question;
    answersEl.replaceChildren(
      ...current.answers.map((answer) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = answer;
        btn.addEventListener('click', () => answerWith(answer));
        return btn;
      }),
    );
    (answersEl.firstElementChild as HTMLElement).focus();

    secondsLeft = SECONDS_PER_QUESTION;
    renderStats();
    timer = window.setInterval(() => {
      secondsLeft--;
      renderStats();
      if (secondsLeft <= 0) answerWith(null); // out of time counts as wrong
    }, 1000);
  }

  function answerWith(answer: string | null) {
    if (!current) return;
    if (answer === current.correct) correct++;
    else incorrect++;
    nextQuestion();
  }

  function start() {
    queue = shuffle(QUESTIONS).map((q) => ({ ...q, answers: shuffle(q.answers) as Question['answers'] }));
    correct = 0;
    incorrect = 0;
    startBtn.hidden = true;
    endView.hidden = true;
    stats.hidden = false;
    questionView.hidden = false;
    sound.win.pause();
    sound.lose.pause();
    play(sound.theme);
    nextQuestion();
  }

  function end() {
    window.clearInterval(timer);
    sound.theme.pause();
    play(correct >= WIN_THRESHOLD ? sound.win : sound.lose);
    questionView.hidden = true;
    stats.hidden = true;
    endView.hidden = false;
    $('[data-end-correct]').textContent = `You got ${correct} correct answers`;
    $('[data-end-incorrect]').textContent = `You gave ${incorrect} wrong answers`;
    startBtn.textContent = 'Play again';
    startBtn.hidden = false;
    startBtn.focus();
  }

  startBtn.addEventListener('click', start);
}
