
// 選択肢
const choices = [
  "お前今日生理だろ",
  "お前は違うな"
];

// 解説
const explanations = {
  correct1: "正解！なんでわかったの～(*ﾉωﾉ)",
  incorrect1: "いいえ、生理です。",
  correct2: "すばらしい",
  incorrect2: "残念！生理じゃないよ"
};

// 問題
const questions = [
  { description: "今日はなんだか顔が赤い。そしてムズムズしているようだ。", answer: 1 },
  { description: "今日はなんだか顔が赤い。そしてよくおなかの辺りをさすっている。", answer: 1 },
  { description: "あれ？おっぱいデカくなった？", answer: 1 },
  { description: "あれ？おっぱいデカくなった？", answer: 2 },
  { description: "今日はいつもどおり元気に過ごしている。", answer: 1 },
  { description: "今日はいつもどおり元気に過ごしている。", answer: 2 },
  { description: "彼女が座っていた椅子に血がついている。", answer: 1 },
  { description: "今日は頻繁にトイレに行っている。", answer: 1 },
  { description: "おなかの辺りをさすりながら友達と楽しそうに話している。", answer: 2 },
  { description: "今日はセックスしたくないらしい。", answer: 1 },
  { description: "体育の授業は見学していたらしい。", answer: 1 },
  { description: "水泳の授業は見学していたらしい。", answer: 2 },
  { description: "頭痛がするようだ。", answer: 1 },
  { description: "頭痛がするようだ。", answer: 1 },
  { description: "頭痛がするようだ。", answer: 2 },
  { description: "頭痛がするようだ。", answer: 2 },
  { description: "頭痛がするようだ。", answer: 2 },
  { description: "キレッキレなダンスを披露している。", answer: 1 },
  { description: "ん？血の匂い...", answer: 1 },
  { description: "顔を見つめただけで怒ってきた。情緒不安定じゃん。", answer: 2 },
  { description: "顔を見つめただけで怒ってきた。", answer: 1 },
  { description: "なんか目がいつもよりエロい", answer: 2 },
  { description: "今日はよく下ネタに反応するなあ。", answer: 2 },
  { description: "フェロモンの香りがする(´ω`)", answer: 2 },
  { description: "新しいニキビができてる。", answer: 1 },
  { description: "何かを我慢しているように歩いている。", answer: 2 },
  { description: "声がいつもより低い？", answer: 1 },
];

// 現在の問題番号
let currentQuestion = 1;

// 現在表示している問題
let currentQuestionData;

// ゲーム終了状態かどうか
let gameOver = false;

// HTMLの要素を取得
const description = document.getElementById("description");
const questionNumber = document.getElementById("question-number");
const answer1 = document.getElementById("answer-1");
const answer2 = document.getElementById("answer-2");
const result = document.getElementById("result");
const nextButton = document.getElementById("next-button");
const gameOverNumber = document.getElementById("game-over-number");


// ランダムな問題を表示する
function showQuestion() {

  // 問題をランダムに1つ選ぶ
  const randomIndex = Math.floor(Math.random() * questions.length);
  currentQuestionData = questions[randomIndex];

  // 問題文を表示
  description.textContent = currentQuestionData.description;

  // 右上の問題番号を表示
  questionNumber.textContent = `QUESTION ${String(currentQuestion).padStart(2, "0")}`;

  // 選択肢を表示
  answer1.textContent = choices[0];
  answer2.textContent = choices[1];

  // 表示をリセット
  result.textContent = "";
  gameOverNumber.hidden = true;
  nextButton.hidden = true;

  // ボタンを押せる状態にする
  answer1.disabled = false;
  answer2.disabled = false;

  // ゲーム終了状態を解除
  gameOver = false;
}


// 回答を判定する
function checkAnswer(choice) {

  // すでにゲーム終了していたら何もしない
  if (gameOver) return;

  // 正解かどうかを判定
  const isCorrect = choice === currentQuestionData.answer;

  // 解説を取得
  const explanationKey =
    (isCorrect ? "correct" : "incorrect") + currentQuestionData.answer;

  result.textContent = explanations[explanationKey];

  // 回答ボタンを押せなくする
  answer1.disabled = true;
  answer2.disabled = true;

  // 正解の場合
  if (isCorrect) {
    nextButton.textContent = "次の問題へ";
    nextButton.hidden = false;
  }

  // 不正解の場合
  else {
    gameOver = true;

    // 何問目で終了したかを大きく表示
    gameOverNumber.textContent = `記録: ${currentQuestion}回`;
    gameOverNumber.hidden = false;

    // ボタンを再スタート用に変更
    nextButton.textContent = "最初からやり直す";
    nextButton.hidden = false;
  }
}


// 回答ボタンのクリックイベント
answer1.addEventListener("click", () => checkAnswer(1));
answer2.addEventListener("click", () => checkAnswer(2));


// 次の問題・再スタートボタン
nextButton.addEventListener("click", () => {

  // ゲーム終了後なら最初からやり直す
  if (gameOver) {
    currentQuestion = 1;
    showQuestion();
  }

  // 正解していたら次の問題へ
  else {
    currentQuestion++;
    showQuestion();
  }
});


// 最初の問題を表示
showQuestion();
