// 일본어 단어 데이터 (일본어, 읽기, 한국어 뜻, level: 1=쉬움 2=보통 3=어려움)
const VOCABULARY = [
  { ja: "水", reading: "みず (mizu)", ko: "물", level: 1 },
  { ja: "火", reading: "ひ (hi)", ko: "불", level: 1 },
  { ja: "人", reading: "ひと (hito)", ko: "사람", level: 1 },
  { ja: "山", reading: "やま (yama)", ko: "산", level: 1 },
  { ja: "川", reading: "かわ (kawa)", ko: "강", level: 1 },
  { ja: "木", reading: "き (ki)", ko: "나무", level: 1 },
  { ja: "日", reading: "ひ (hi)", ko: "날, 해", level: 1 },
  { ja: "月", reading: "つき (tsuki)", ko: "달", level: 1 },
  { ja: "本", reading: "ほん (hon)", ko: "책", level: 1 },
  { ja: "車", reading: "くるま (kuruma)", ko: "자동차", level: 1 },
  { ja: "食べる", reading: "たべる (taberu)", ko: "먹다", level: 2 },
  { ja: "飲む", reading: "のむ (nomu)", ko: "마시다", level: 2 },
  { ja: "行く", reading: "いく (iku)", ko: "가다", level: 2 },
  { ja: "来る", reading: "くる (kuru)", ko: "오다", level: 2 },
  { ja: "見る", reading: "みる (miru)", ko: "보다", level: 2 },
  { ja: "聞く", reading: "きく (kiku)", ko: "듣다", level: 2 },
  { ja: "話す", reading: "はなす (hanasu)", ko: "말하다", level: 2 },
  { ja: "読む", reading: "よむ (yomu)", ko: "읽다", level: 2 },
  { ja: "書く", reading: "かく (kaku)", ko: "쓰다", level: 2 },
  { ja: "大きい", reading: "おおきい (ōkii)", ko: "크다", level: 2 },
  { ja: "小さい", reading: "ちいさい (chiisai)", ko: "작다", level: 2 },
  { ja: "新しい", reading: "あたらしい (atarashii)", ko: "새롭다", level: 3 },
  { ja: "古い", reading: "ふるい (furui)", ko: "오래되다", level: 3 },
  { ja: "暑い", reading: "あつい (atsui)", ko: "덥다", level: 2 },
  { ja: "寒い", reading: "さむい (samui)", ko: "춥다", level: 2 },
  { ja: "おいしい", reading: "おいしい (oishii)", ko: "맛있다", level: 2 },
  { ja: "きれい", reading: "きれい (kirei)", ko: "예쁘다, 깨끗하다", level: 2 },
  { ja: "元気", reading: "げんき (genki)", ko: "건강하다, 활기차다", level: 2 },
  { ja: "今日", reading: "きょう (kyō)", ko: "오늘", level: 2 },
  { ja: "明日", reading: "あした (ashita)", ko: "내일", level: 2 },
  { ja: "昨日", reading: "きのう (kinō)", ko: "어제", level: 2 },
  { ja: "今", reading: "いま (ima)", ko: "지금", level: 1 },
  { ja: "時", reading: "とき (toki)", ko: "때, 시간", level: 2 },
  { ja: "朝", reading: "あさ (asa)", ko: "아침", level: 2 },
  { ja: "晩", reading: "ばん (ban)", ko: "저녁", level: 2 },
  { ja: "友達", reading: "ともだち (tomodachi)", ko: "친구", level: 2 },
  { ja: "家族", reading: "かぞく (kazoku)", ko: "가족", level: 2 },
  { ja: "学校", reading: "がっこう (gakkō)", ko: "학교", level: 2 },
  { ja: "仕事", reading: "しごと (shigoto)", ko: "일, 직업", level: 2 },
  { ja: "名前", reading: "なまえ (namae)", ko: "이름", level: 1 },
  { ja: "国", reading: "くに (kuni)", ko: "나라", level: 1 },
  { ja: "日本語", reading: "にほんご (nihongo)", ko: "일본어", level: 2 },
  { ja: "英語", reading: "えいご (eigo)", ko: "영어", level: 2 },
  { ja: "ありがとう", reading: "ありがとう (arigatō)", ko: "감사합니다", level: 1 },
  { ja: "すみません", reading: "すみません (sumimasen)", ko: "죄송합니다, 실례합니다", level: 1 },
  { ja: "おはよう", reading: "おはよう (ohayō)", ko: "좋은 아침", level: 1 },
  { ja: "こんにちは", reading: "こんにちは (konnichiwa)", ko: "안녕하세요", level: 1 },
  { ja: "こんばんは", reading: "こんばんは (konbanwa)", ko: "안녕하세요 (저녁)", level: 3 },
  { ja: "さようなら", reading: "さようなら (sayōnara)", ko: "안녕히 가세요", level: 3 },
  { ja: "はい", reading: "はい (hai)", ko: "네, 예", level: 1 },
  { ja: "いいえ", reading: "いいえ (iie)", ko: "아니요", level: 1 },
  { ja: "好き", reading: "すき (suki)", ko: "좋아하다", level: 2 },
  { ja: "嫌い", reading: "きらい (kirai)", ko: "싫어하다", level: 2 },
  { ja: "上手", reading: "じょうず (jōzu)", ko: "잘하다", level: 2 },
  { ja: "下手", reading: "へた (heta)", ko: "서툴다", level: 2 },
  { ja: "難しい", reading: "むずかしい (muzukashii)", ko: "어렵다", level: 2 },
  { ja: "簡単", reading: "かんたん (kantan)", ko: "쉽다", level: 2 },
  { ja: "遅い", reading: "おそい (osoi)", ko: "늦다, 느리다", level: 2 },
  { ja: "速い", reading: "はやい (hayai)", ko: "빠르다", level: 2 },
  { ja: "安い", reading: "やすい (yasui)", ko: "싸다", level: 2 },
  { ja: "高い", reading: "たかい (takai)", ko: "비싸다, 높다", level: 2 },
  { ja: "近い", reading: "ちかい (chikai)", ko: "가깝다", level: 2 },
  { ja: "遠い", reading: "とおい (tōi)", ko: "멀다", level: 2 },
  { ja: "多い", reading: "おおい (ōi)", ko: "많다", level: 2 },
  { ja: "少ない", reading: "すくない (sukunai)", ko: "적다", level: 2 },
  { ja: "雨", reading: "あめ (ame)", ko: "비", level: 1 },
  { ja: "雪", reading: "ゆき (yuki)", ko: "눈", level: 1 },
  { ja: "天気", reading: "てんき (tenki)", ko: "날씨", level: 2 },
  { ja: "映画", reading: "えいが (eiga)", ko: "영화", level: 3 },
  { ja: "音楽", reading: "おんがく (ongaku)", ko: "음악", level: 3 },
  { ja: "旅行", reading: "りょこう (ryokō)", ko: "여행", level: 3 },
  { ja: "休み", reading: "やすみ (yasumi)", ko: "쉼, 휴일", level: 2 },
  { ja: "病院", reading: "びょういん (byōin)", ko: "병원", level: 3 },
  { ja: "薬", reading: "くすり (kusuri)", ko: "약", level: 2 },
  { ja: "電話", reading: "でんわ (denwa)", ko: "전화", level: 2 },
  { ja: "手", reading: "て (te)", ko: "손", level: 1 },
  { ja: "目", reading: "め (me)", ko: "눈", level: 1 },
  { ja: "口", reading: "くち (kuchi)", ko: "입", level: 1 },
  { ja: "心", reading: "こころ (kokoro)", ko: "마음", level: 2 },
  { ja: "道", reading: "みち (michi)", ko: "길", level: 2 },
  { ja: "駅", reading: "えき (eki)", ko: "역", level: 3 },
  { ja: "電車", reading: "でんしゃ (densha)", ko: "전철", level: 3 },
  { ja: "飛行機", reading: "ひこうき (hikōki)", ko: "비행기", level: 3 },
  { ja: "切符", reading: "きっぷ (kippu)", ko: "표", level: 3 },
  { ja: "お金", reading: "おかね (okane)", ko: "돈", level: 2 },
  { ja: "時間", reading: "じかん (jikan)", ko: "시간", level: 2 },
  { ja: "年", reading: "とし (toshi)", ko: "해, 나이", level: 2 },
  { ja: "春", reading: "はる (haru)", ko: "봄", level: 2 },
  { ja: "夏", reading: "なつ (natsu)", ko: "여름", level: 2 },
  { ja: "秋", reading: "あき (aki)", ko: "가을", level: 2 },
  { ja: "冬", reading: "ふゆ (fuyu)", ko: "겨울", level: 2 },
];

// 퀴즈 상태
let state = {
  totalCount: 10,
  direction: "ja-to-ko",
  currentIndex: 0,
  score: 0,
  words: [],
  selectedIndex: null,
  answered: false,
};

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const quizCountSelect = document.getElementById("quiz-count");
const difficultySelect = document.getElementById("quiz-difficulty");
const directionSelect = document.getElementById("quiz-direction");
const startBtn = document.getElementById("start-btn");
const progressFill = document.getElementById("progress-fill");
const currentNumEl = document.getElementById("current-num");
const totalNumEl = document.getElementById("total-num");
const questionText = document.getElementById("question-text");
const readingEl = document.getElementById("reading");
const choicesContainer = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const scoreText = document.getElementById("score-text");
const totalText = document.getElementById("total-text");
const resultMessage = document.getElementById("result-message");
const retryBtn = document.getElementById("retry-btn");

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.remove("active"));
  screen.classList.add("active");
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getWrongChoices(correctKo, count = 3) {
  const others = VOCABULARY.filter((w) => w.ko !== correctKo);
  const shuffled = shuffle(others);
  return shuffled.slice(0, count).map((w) => w.ko);
}

function getVocabularyByDifficulty() {
  const difficulty = difficultySelect.value;
  if (difficulty === "all") return VOCABULARY;
  const level = parseInt(difficulty, 10);
  return VOCABULARY.filter((w) => w.level === level);
}

function startQuiz() {
  const total = parseInt(quizCountSelect.value, 10);
  const direction = directionSelect.value;
  const pool = getVocabularyByDifficulty();
  state.totalCount = Math.min(total, pool.length);
  state.direction = direction;
  state.words = shuffle(pool).slice(0, state.totalCount);
  state.currentIndex = 0;
  state.score = 0;
  state.answered = false;
  state.selectedIndex = null;

  totalNumEl.textContent = state.totalCount;
  showScreen(quizScreen);
  showQuestion();
}

function showQuestion() {
  const item = state.words[state.currentIndex];
  const isJaToKo = state.direction === "ja-to-ko";

  state.answered = false;
  state.selectedIndex = null;
  nextBtn.disabled = true;

  currentNumEl.textContent = state.currentIndex + 1;
  progressFill.style.width = `${((state.currentIndex + 1) / state.totalCount) * 100}%`;

  if (isJaToKo) {
    questionText.textContent = item.ja;
    readingEl.textContent = item.reading;
    readingEl.classList.remove("hidden");
  } else {
    questionText.textContent = item.ko;
    readingEl.classList.add("hidden");
  }

  const correctAnswer = isJaToKo ? item.ko : item.ja;
  let wrongChoices;
  if (isJaToKo) {
    wrongChoices = getWrongChoices(item.ko);
  } else {
    const otherJa = [...new Set(VOCABULARY.filter((w) => w.ja !== item.ja).map((w) => w.ja))];
    wrongChoices = shuffle(otherJa).slice(0, 3);
  }
  while (wrongChoices.length < 3) {
    const extra = VOCABULARY[Math.floor(Math.random() * VOCABULARY.length)];
    const val = isJaToKo ? extra.ko : extra.ja;
    if (val !== correctAnswer && !wrongChoices.includes(val)) wrongChoices.push(val);
  }
  const options = shuffle([correctAnswer, ...wrongChoices]);

  choicesContainer.innerHTML = "";
  options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = opt;
    if (opt === correctAnswer) btn.dataset.correct = "true";
    btn.dataset.index = String(index);
    btn.addEventListener("click", () => handleChoice(btn, correctAnswer, options));
    choicesContainer.appendChild(btn);
  });
}

function handleChoice(clickedBtn, correctAnswer, options) {
  if (state.answered) return;
  state.answered = true;
  state.selectedIndex = Array.from(choicesContainer.children).indexOf(clickedBtn);

  const buttons = choicesContainer.querySelectorAll(".choice-btn");
  buttons.forEach((btn) => {
    btn.classList.add("disabled");
    if (btn.dataset.correct === "true") btn.classList.add("correct");
  });

  if (clickedBtn.textContent === correctAnswer) {
    state.score += 1;
    clickedBtn.classList.add("correct");
  } else {
    clickedBtn.classList.add("wrong");
  }

  nextBtn.disabled = false;
}

function nextQuestion() {
  state.currentIndex += 1;
  if (state.currentIndex >= state.totalCount) {
    showResult();
  } else {
    showQuestion();
  }
}

function showResult() {
  scoreText.textContent = state.score;
  totalText.textContent = state.totalCount;
  const pct = (state.score / state.totalCount) * 100;
  if (pct >= 90) resultMessage.textContent = "훌륭해요! 거의 다 맞추셨네요.";
  else if (pct >= 70) resultMessage.textContent = "잘했어요! 조금만 더 연습해 보세요.";
  else resultMessage.textContent = "다시 도전해 보세요. 꾸준히 하면 실력이 늘 거예요.";
  showScreen(resultScreen);
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
retryBtn.addEventListener("click", () => {
  showScreen(startScreen);
});

// 연락하기 (contact 서버: http://localhost:3000)
const CONTACT_API = "http://localhost:3000/api/contact";
const contactBtn = document.getElementById("contact-btn");
const contactModal = document.getElementById("contact-modal");
const contactForm = document.getElementById("contact-form");
const contactCancel = document.getElementById("contact-cancel");
const contactSubmit = document.getElementById("contact-submit");
const contactMessage = document.getElementById("contact-message");

function openContactModal() {
  contactModal.classList.remove("hidden");
  contactForm.reset();
  contactMessage.classList.add("hidden");
}

function closeContactModal() {
  contactModal.classList.add("hidden");
}

function showContactMessage(text, type) {
  contactMessage.textContent = text;
  contactMessage.className = "contact-message " + (type || "");
  contactMessage.classList.remove("hidden");
}

contactBtn.addEventListener("click", openContactModal);
contactCancel.addEventListener("click", closeContactModal);
contactModal.querySelector(".modal-backdrop").addEventListener("click", closeContactModal);

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(contactForm);
  const data = {
    name: fd.get("name").trim(),
    phone: fd.get("phone").trim(),
    email: fd.get("email").trim(),
  };

  contactSubmit.disabled = true;
  contactMessage.classList.add("hidden");

  try {
    const res = await fetch(CONTACT_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json().catch(() => ({}));

    if (!res.ok) {
      showContactMessage(result.error || "제출에 실패했습니다.", "error");
      contactSubmit.disabled = false;
      return;
    }

    showContactMessage("제출되었습니다. 감사합니다.", "success");
    contactForm.reset();
    contactSubmit.disabled = false;
  } catch (err) {
    showContactMessage("연락 서버에 연결할 수 없습니다. 서버가 실행 중인지 확인해 주세요.", "error");
    contactSubmit.disabled = false;
  }
});
