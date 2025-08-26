/*---- DOM参照 ---------------------------*/
const numInputEl = document.getElementById('numInput');
const btnEl = document.getElementById('btn');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');


/*---- 定数（表示テキスト） ---------------------------*/
const statusOkTextValue = '👌 OK';
const statusErrorTextValue = '⚠️ エラー: 入力が数値ではありません';
const statusInitTextValue = '-';
const resultInitTextValue = '-';

const getInputTextFunc = () => {
  // 1) 入力取得
  const textNumValue = numInputEl.value;
  return textNumValue;
};

const toNumberFunc = (textNumValue) => {
  // 2) 数値変換
  const numNumValue = Number(textNumValue);
  return numNumValue;
};

const isValidNumberFunc = (numNumValue) => {
  // 3) 入力検証（妥当性チェック
  const isValidFlag = Number.isFinite(numNumValue);
  return isValidFlag;
};

// 4) 判定（正/負/ゼロ）
const decideSignTextFunc = (numNumValue) => {
  let resultTextValue = "";

  if (numNumValue > 0) {
    // 正の数の場合 → "正の数です"
    resultTextValue = "🙆⭕️🙆 正の数です";
  } else if (numNumValue < 0) {
    // 負の数 → "負の数です"
    resultTextValue = "🙅❌🙅 負の数です";
  } else {
    // 0 → "ゼロです"
    resultTextValue = "😎0️⃣😎 ゼロです";
  }

  return resultTextValue;
};

// 5) 表示（updateUIFunc）
const updateUIFunc = (statusTextValue, resultTextValue) => {
  statusEl.textContent = statusTextValue;
  resultEl.textContent = resultTextValue;
};


/*---- メイン処理 ---------------------------*/
const mainFlowFunc = () => {
  // 1) 入力取得
  const textNumValue = getInputTextFunc();

  // 2) 数値変換
  const numNumValue = toNumberFunc(textNumValue);

  // 3) 入力検証
  const isValidFlag = isValidNumberFunc(numNumValue);

  // 4) if判定
  if (isValidFlag  === true) {
    //   - OKなら 判定 → 表示
    const resultTextValue = decideSignTextFunc(numNumValue);
    updateUIFunc(statusOkTextValue, resultTextValue);
  } else {
    //   - NGなら 表示のみ
    updateUIFunc(statusErrorTextValue, '');
  }
};


/*---- イベント登録 ---------------------------*/
const registerEventsFunc = () => {
  // TODO: btnEl に mainFlowFunc を結びつける
  // 関数を呼ぶのではなく参照として渡す
  btnEl.addEventListener ('click', mainFlowFunc);
};


/*---- 初期化 ---------------------------*/
const initFunc = () => {
  // 1) 初期表示（例: "—", "—"）
  updateUIFunc(statusInitTextValue, resultInitTextValue);

  // 2) イベント登録を呼ぶ
  registerEventsFunc();
};

// ページ読み込み時に一度だけ呼ぶ
initFunc();


/*
[DOM要素]HTML要素そのもの（document.getElementById で取得）
numInputEl => 入力ボックス
btnEl => 判定ボタン
statusEl => ステータスメッセージ
resultEl => 結果

[処理の途中でだけ使う定数]
statusOkTextValue => 判定結果：OK
statusErrorTextValue => 判定結果：エラー
textNumValue => 文字列を代入
numNumValue => 数値化
resultTextValue => 判定結果を表示する値
statusTextValue => 「OK」やエラーメッセージ
resultTextValue => 判定メッセージ

[判定]
isValidFlag => 有効な入力値か

[自分で定義した関数]
getInputTextFunc => 入力取得
toNumberFunc => 数値変換
isValidNumberFunc => 入力検証（妥当性チェック）
decideSignTextFunc => 判定（正/負/ゼロ）
updateUIFunc => 表示
mainFlowFunc => メイン処理
registerEventsFunc => イベント登録
initFunc => 初期化

[核となる定数]
Core => 

*/
