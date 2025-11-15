// ----------------------------------------------
// 1. クイズデータ (全15問) の定義
// ----------------------------------------------
const quizData = [
    {
        question: "日本で一番高い山は何ですか?",
        options: ["富士山", "北岳", "奥穂高岳", "槍ヶ岳"],
        answer: "富士山"
    },
    {
        question: "日本の最も北にある都道府県はどこですか?",
        options: ["北海道", "青森県", "樺太", "沖縄県"],
        answer: "北海道"
    },
    {
        question: "世界で一番大きな大陸は何大陸ですか?",
        options: ["ヨーロッパ大陸", "アフリカ大陸", "アジア大陸", "オーストラリア大陸"],
        answer: "アジア大陸"
    },
    {
        question: "世界で最も長い川は何川ですか?",
        options: ["アマゾン川", "ナイル川", "長江", "ミシシッピ川"],
        answer: "ナイル川"
    },
    {
        question: "日本の首都はどこですか?",
        options: ["大阪", "京都", "東京", "神奈川"],
        answer: "東京"
    },
    {
        question: "地球上で最も深い海溝は何ですか?",
        options: ["プエルトリコ海溝", "マリアナ海溝", "日本海溝", "フィリピン海溝"],
        answer: "マリアナ海溝"
    },
    {
        question: "日本の南西部に位置し、独特な文化を持つ大きな島は何ですか?",
        options: ["四国", "九州", "本州", "沖縄本島"],
        answer: "九州"
    },
    {
        question: "世界遺産に登録されている日本の巨大な木造建築物はどれですか?",
        options: ["姫路城", "法隆寺", "清水寺", "東大寺"],
        answer: "東大寺"
    },
    {
        question: "サハラ砂漠がある大陸はどこですか?",
        options: ["アジア", "ヨーロッパ", "アフリカ", "南アメリカ"],
        answer: "アフリカ"
    },
    {
        question: "「万里の長城」がある国はどこですか?",
        options: ["日本", "インド", "中国", "モンゴル"],
        answer: "中国"
    },
    {
        question: "日本で一番面積が小さい都道府県はどこですか?",
        options: ["香川県", "大阪府", "東京都", "鳥取県"],
        answer: "香川県"
    },
    {
        question: "地球上で最も大きな湖はどれですか?",
        options: ["バイカル湖", "カスピ海", "スペリオル湖", "ビクトリア湖"],
        answer: "カスピ海"
    },
    {
        question: "ヨーロッパとアジアの境にある山脈は何ですか?",
        options: ["アルプス山脈", "ヒマラヤ山脈", "ウラル山脈", "アンデス山脈"],
        answer: "ウラル山脈"
    },
    {
        question: "時差の基準となる経線は、イギリスのどの町を通っていますか?",
        options: ["ロンドン", "グリニッジ", "マンチェスター", "リバプール"],
        answer: "グリニッジ"
    },
    {
        question: "オーストラリアの象徴的な巨大な一枚岩の名前は何ですか?",
        options: ["エアーズロック", "マウント・クック", "グランドキャニオン", "エベレスト"],
        answer: "エアーズロック"
    }
];

// ----------------------------------------------
// 2. 状態管理変数とDOM要素の取得
// ----------------------------------------------
let currentQuestionIndex = 0;
let score = 0;
const totalQuestions = quizData.length;

// HTMLの要素を取得
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreValue = document.getElementById('score-value');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');


// ----------------------------------------------
// 3. 質問表示機能
// ----------------------------------------------
function loadQuestion() {
    const currentQuiz = quizData[currentQuestionIndex];
    
    // 画面の情報を更新
    questionText.innerText = currentQuiz.question;
    currentQuestionSpan.innerText = currentQuestionIndex + 1;
    totalQuestionsSpan.innerText = totalQuestions;
    optionsContainer.innerHTML = ''; // 選択肢をクリア

    // 選択肢ボタンを生成
    currentQuiz.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.innerText = option;
        
        // ボタンがクリックされたら checkAnswer を呼び出す
        button.addEventListener('click', () => checkAnswer(button, option, currentQuiz.answer));
        
        optionsContainer.appendChild(button);
    });
}


// ----------------------------------------------
// 4. 回答判定機能
// ----------------------------------------------
function checkAnswer(selectedButton, selectedOption, correctAnswer) {
    
    // 1. 全ての選択肢ボタンを一時的に無効にする
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.classList.add('disabled'));
    
    // 2. 正解・不正解を判定し、ボタンに色を付ける
    if (selectedOption === correctAnswer) {
        // 正解の場合
        score++;
        scoreValue.innerText = score; 
        selectedButton.classList.add('correct');
    } else {
        // 不正解の場合
        selectedButton.classList.add('incorrect');
        // 正しい答えのボタンを緑色で見えるようにする
        allButtons.forEach(btn => {
            if (btn.innerText === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    // 3. 1.5秒後に次の質問に進む
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < totalQuestions) {
            loadQuestion(); // 次の質問を表示
        } else {
            // 全ての質問が終わった場合
            showResult();
        }
    }, 1500); // 1.5秒待機
}

// ----------------------------------------------
// 5. 終了画面表示機能
// ----------------------------------------------
function showResult() {
    questionText.innerText = '結果発表';
    optionsContainer.innerHTML = `
        <div class="quiz-finished">
            <h2>✨ クイズ終了！✨</h2>
            <p style="font-size:1.5em; margin: 20px 0;">あなたのスコアは 
                <span style="font-weight: bold; color: #f44336;">${score}</span> / ${totalQuestions} です。
            </p>
            <p>お疲れ様でした！</p>
        </div>
    `;
    // スコアボードの問題数を最終結果に変更
    currentQuestionSpan.innerText = totalQuestions;
}

// ----------------------------------------------
// アプリ起動
// ----------------------------------------------
loadQuestion();