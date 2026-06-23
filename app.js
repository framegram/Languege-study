const content = {
  english: {
    name: "English",
    speech: "en-US",
    daily: "英語で考え、声に出し、書く",
    plans: [
      "短文ライティング + 音読 + ディクテーション",
      "AI対話3往復 + 単語5語 + 文法1点",
      "雑誌風記事を音読 + 要約ライティング"
    ],
    writing: [
      "Write 5 sentences about how you want to use English in your daily life.",
      "Describe a recent challenge and explain what you learned from it.",
      "Write a short opinion: Should people study with AI every day?"
    ],
    listening: [
      "I am building a habit of studying English for a few minutes every day.",
      "When I read aloud, I notice rhythm, stress, and useful expressions.",
      "Small practice sessions can become strong language skills over time."
    ],
    readings: [
      {
        title: "A Better Morning Routine",
        passage: "Many learners improve faster when they connect English to a daily routine. Reading one short article, saying three sentences aloud, and writing a quick reflection can make practice feel natural.",
        grammar: ["when + 主語 + 動詞で条件や時を表す", "connect A to B: AをBに結びつける", "can + 動詞の原形で可能性を表す"],
        vocab: ["routine: 習慣", "reflection: 振り返り", "natural: 自然な"],
        steps: ["1文ずつ意味を確認", "音声を聞くつもりで区切って音読", "最後に自分の生活へ置き換えて1文追加"]
      },
      {
        title: "Magazine Reading Practice",
        passage: "A travel magazine often uses vivid verbs and practical adjectives. Try reading a paragraph aloud, then mark words that describe places, feelings, and movement.",
        grammar: ["形容詞は名詞の前に置くことが多い", "that節で説明を追加する", "try + 動名詞で試してみる"],
        vocab: ["vivid: 生き生きした", "practical: 実用的な", "movement: 動き"],
        steps: ["内容語を強く読む", "場所・感情・動作の語に印をつける", "同じ型で自分の町を説明"]
      }
    ],
    dictation: [
      "Practice makes listening easier.",
      "I want to speak more naturally.",
      "Reading aloud helps my pronunciation."
    ],
    scenarios: [
      "You are ordering coffee before work. Ask for one drink and make small talk.",
      "You are meeting an online language partner for the first time.",
      "You are discussing a magazine article about travel."
    ],
    micro: [
      { type: "Vocabulary", q: "「習慣」を英語で？", a: "habit", tip: "routine も日課の意味で使えます。" },
      { type: "Grammar", q: "I am interested ___ learning English.", a: "in", tip: "be interested in + 名詞/動名詞。" },
      { type: "Speaking", q: "Say it aloud: I can improve step by step.", a: "i can improve step by step", tip: "can は弱く、improve を少し強めます。" }
    ]
  },
  spanish: {
    name: "Español",
    speech: "es-ES",
    daily: "スペイン語の基本表現を声に出す",
    plans: ["挨拶会話 + 単語5語 + 短文作文", "音読 + ディクテーション + AI対話", "文法1点 + 旅行場面ロールプレイ"],
    writing: ["Escribe cinco frases sobre tu día.", "Describe tu comida favorita.", "Explica por qué quieres aprender español."],
    listening: ["Estudio español un poco cada día.", "Quiero hablar con más confianza.", "Leer en voz alta me ayuda mucho."],
    readings: [
      {
        title: "Un Día Pequeño",
        passage: "Aprender un idioma no necesita muchas horas. Una práctica corta, clara y constante ayuda a recordar palabras y usar frases con confianza.",
        grammar: ["no necesita: 必要としない", "形容詞は名詞の後ろに来ることが多い", "ayuda a + 不定詞"],
        vocab: ["idioma: 言語", "constante: 継続的な", "confianza: 自信"],
        steps: ["母音をはっきり読む", "名詞と形容詞の組を探す", "自分の学習文を1つ作る"]
      }
    ],
    dictation: ["Quiero aprender español.", "Practico cada mañana.", "Hablo un poco más cada día."],
    scenarios: ["You are greeting a new friend in Madrid.", "You are buying fruit at a market.", "You are asking for directions near a station."],
    micro: [
      { type: "Vocabulary", q: "「ありがとう」をスペイン語で？", a: "gracias", tip: "Muchas gracias で「本当にありがとう」。" },
      { type: "Grammar", q: "Yo ___ japonés. (speak)", a: "hablo", tip: "hablar の yo 形は hablo。" },
      { type: "Phrase", q: "「元気です」をスペイン語で？", a: "estoy bien", tip: "Estoy bien, gracias. が自然です。" }
    ]
  },
  chinese: {
    name: "中文",
    speech: "zh-CN",
    daily: "中国語の声調と短文に慣れる",
    plans: ["声調音読 + 基本文法 + 単語5語", "短文作文 + AI対話 + 聞き取り", "ディクテーション + 旅行表現"],
    writing: ["用中文写三句介绍自己。", "写一写你今天做了什么。", "说明你为什么想学中文。"],
    listening: ["我每天学习一点中文。", "我想说得更自然。", "朗读可以帮助我的发音。"],
    readings: [
      {
        title: "每天一点",
        passage: "学习语言的时候，每天一点练习很重要。你可以读一个短文，听一句话，然后说出自己的想法。",
        grammar: ["的时候: 〜する時", "可以 + 動詞: 〜できる", "然后: それから"],
        vocab: ["学习: 学ぶ", "重要: 大切", "想法: 考え"],
        steps: ["ピンインを意識して読む", "声調をゆっくり確認", "最後に自分の考えを1文で言う"]
      }
    ],
    dictation: ["我想学习中文。", "每天练习很重要。", "请再说一遍。"],
    scenarios: ["You are introducing yourself to a classmate in Beijing.", "You are ordering noodles.", "You are asking someone to repeat a sentence."],
    micro: [
      { type: "Vocabulary", q: "「ありがとう」を中国語で？", a: "谢谢", tip: "発音は xie xie に近い音です。" },
      { type: "Grammar", q: "「私は日本人です」= 我___日本人。", a: "是", tip: "A 是 B で「AはBです」。" },
      { type: "Phrase", q: "「もう一度言ってください」= 请___说一遍。", a: "再", tip: "请再说一遍。" }
    ]
  },
  korean: {
    name: "한국어",
    speech: "ko-KR",
    daily: "韓国語の基本文型を話して覚える",
    plans: ["ハングル音読 + 単語5語 + 短文", "AI対話 + ディクテーション + 文法", "旅行表現 + 発音練習"],
    writing: ["한국어로 자기소개를 세 문장 쓰세요.", "오늘 한 일을 짧게 쓰세요.", "왜 한국어를 배우고 싶은지 쓰세요."],
    listening: ["저는 매일 한국어를 조금 공부해요.", "더 자연스럽게 말하고 싶어요.", "소리 내어 읽으면 발음에 도움이 돼요."],
    readings: [
      {
        title: "매일 조금씩",
        passage: "언어 공부는 매일 조금씩 하는 것이 좋아요. 짧은 글을 읽고, 한 문장을 듣고, 자신의 생각을 말해 보세요.",
        grammar: ["-고: 〜して、そして", "-고 싶어요: 〜したいです", "것이 좋아요: 〜するのが良いです"],
        vocab: ["언어: 言語", "짧은 글: 短い文章", "생각: 考え"],
        steps: ["パッチムを意識して読む", "語尾を自然に下げる", "自分の考えを1文足す"]
      }
    ],
    dictation: ["한국어를 배우고 싶어요.", "매일 조금씩 연습해요.", "다시 말해 주세요."],
    scenarios: ["You are introducing yourself in Seoul.", "You are ordering food at a cafe.", "You are asking someone to speak slowly."],
    micro: [
      { type: "Vocabulary", q: "「こんにちは」を韓国語で？", a: "안녕하세요", tip: "丁寧な基本挨拶です。" },
      { type: "Grammar", q: "「学びたいです」= 배우고 ___.", a: "싶어요", tip: "-고 싶어요 で「〜したいです」。" },
      { type: "Phrase", q: "「ゆっくり話してください」= 천천히 말해 ___.", a: "주세요", tip: "주세요 は「ください」。" }
    ]
  }
};

function expandLearningContent() {
  const englishListening = [
    "Could you tell me a little more about your plan?",
    "I usually review new words before I go to sleep.",
    "This article explains why small habits are powerful.",
    "If I make a mistake, I try to say the sentence again.",
    "I would like to speak more clearly during meetings.",
    "The train was crowded, but I found time to read.",
    "She has been studying English for almost two years.",
    "I am not sure whether this expression sounds natural.",
    "Could you repeat the last part more slowly?",
    "I agree with your idea, but I have one question.",
    "The more I practice, the easier listening becomes.",
    "I should have prepared a few examples before class.",
    "This word is common in magazines and daily conversation.",
    "I want to describe my opinion without translating from Japanese.",
    "Reading aloud helps me notice where the sentence breathes.",
    "After listening twice, I write down the words I can hear.",
    "The speaker compared online learning with traditional classes.",
    "I need a simple way to remember difficult grammar points.",
    "Even when I am busy, I can study for five minutes.",
    "Let me explain the reason in a different way.",
    "The report was easier to understand than I expected.",
    "I have never tried shadowing with a news article before.",
    "Please give me feedback on my pronunciation and word choice.",
    "I used to avoid speaking, but now I practice every day.",
    "What would you do if you had more free time?",
    "The book that I bought yesterday is surprisingly useful.",
    "I am looking for phrases that native speakers often use.",
    "It is important to learn words in context.",
    "I can understand the main idea even if I miss a few words.",
    "Let's practice one sentence until it feels smooth."
  ];

  const englishDictation = [
    "Could you speak a little more slowly?",
    "I have been learning English online.",
    "This sentence sounds more natural.",
    "The article was written for beginners.",
    "I need to explain my opinion clearly.",
    "She asked me whether I had finished.",
    "I would rather practice every day.",
    "The meeting starts at half past nine.",
    "He is good at asking simple questions.",
    "I found the answer after reading twice.",
    "Learning words in context is useful.",
    "I forgot to check the pronunciation.",
    "This grammar point is common in emails.",
    "Please correct my writing gently.",
    "I want to sound confident in English.",
    "The more I listen, the better I understand.",
    "I was surprised by the final sentence.",
    "If possible, send me the details later.",
    "I have already seen that expression.",
    "Let's move on to the next example."
  ];

  const englishWritingPrompts = [
    "[Basic] Write three sentences introducing yourself.",
    "[Basic] Write five sentences about your daily routine.",
    "[Basic] Describe your room using there is and there are.",
    "[Basic] Write about what you did yesterday.",
    "[Basic] Write about what you are doing this week.",
    "[Basic] Write three questions you can ask a new friend.",
    "[Basic] Compare two hobbies using easier, more interesting, and better.",
    "[Basic] Write a short message asking someone to speak more slowly.",
    "[Basic] Describe your favorite food with three adjectives.",
    "[Basic] Write about your next weekend plan using be going to.",
    "[Grammar] Write five sentences using present perfect: I have...",
    "[Grammar] Write a paragraph using because, although, and when.",
    "[Grammar] Write advice for a beginner using should and should not.",
    "[Grammar] Write about an imaginary day using If I had...",
    "[Grammar] Rewrite your opinion using passive voice at least once.",
    "[Grammar] Write a paragraph with one relative clause using who, which, or that.",
    "[Grammar] Write a short story using past simple and past continuous.",
    "[Grammar] Explain your study habit using gerunds and infinitives.",
    "[Vocabulary] Use these words in one paragraph: habit, improve, confident, mistake.",
    "[Vocabulary] Write about learning English without using the word study more than once.",
    "[Vocabulary] Describe a city using vivid adjectives.",
    "[Vocabulary] Write a paragraph with three phrasal verbs: look up, write down, keep up.",
    "[Email] Write a polite email asking to reschedule a meeting.",
    "[Email] Write a reply thanking someone for helpful feedback.",
    "[Email] Write a short follow-up email after an online lesson.",
    "[Conversation] Write a natural response when someone asks, What do you do in your free time?",
    "[Conversation] Write a small-talk conversation before an online meeting.",
    "[Conversation] Write how to ask for clarification politely.",
    "[Opinion] Do you think daily practice is better than weekend-only study? Give two reasons.",
    "[Opinion] Should learners use AI every day? Explain your view with an example.",
    "[Opinion] Is speaking more important than grammar? Give a balanced answer.",
    "[Opinion] What is the best way to remember vocabulary?",
    "[Summary] Summarize a short article you read recently in two sentences.",
    "[Summary] Read the current reading passage and summarize the main idea.",
    "[Summary] Explain the main point, one detail, and your reaction.",
    "[Reflection] Write what you learned today and what you will review tomorrow.",
    "[Reflection] Write about a mistake you made and how you corrected it.",
    "[Reflection] Write a weekly learning report in six sentences.",
    "[Advanced] Explain a social issue you care about in one clear paragraph.",
    "[Advanced] Write a magazine-style introduction to a place you want to visit.",
    "[Advanced] Write a persuasive paragraph with a claim, reason, example, and conclusion.",
    "[Advanced] Compare online learning and classroom learning.",
    "[Advanced] Write a product review with pros, cons, and a recommendation.",
    "[Advanced] Write a short speech opening for a presentation.",
    "[Advanced] Write a story that includes a problem, a choice, and a result.",
    "[Advanced] Paraphrase this idea: Small habits create big changes over time.",
    "[Test Prep] Write an IELTS-style opinion paragraph about technology and education.",
    "[Test Prep] Write a TOEIC-style business message confirming details.",
    "[Test Prep] Write a concise answer to: Describe a person who influenced you.",
    "[Creative] Write a diary entry from the perspective of your future fluent self."
  ];

  const advancedEnglishDictation = [
    "I usually write down new expressions after each lesson.",
    "Could you explain the difference between these two words?",
    "The most useful phrase was hidden in the second paragraph.",
    "I have been trying to speak without translating every sentence.",
    "Although the article was short, it included several new ideas.",
    "If I had more time, I would record my voice every morning.",
    "The presentation was postponed because the speaker was sick.",
    "This email confirms that the meeting has been moved to Friday.",
    "Please let me know whether the new schedule works for you.",
    "The more carefully I listen, the more details I can catch.",
    "I should not worry too much about making small mistakes.",
    "Learning pronunciation requires patience, repetition, and feedback.",
    "The teacher pointed out a phrase that sounded unnatural.",
    "I was able to summarize the article in my own words.",
    "This expression is common in casual conversation but not in formal writing.",
    "A good paragraph needs a clear topic sentence and supporting details.",
    "I used to memorize single words, but now I learn full sentences.",
    "The article compares traditional schools with online courses.",
    "She suggested that I read aloud for ten minutes every day.",
    "I would appreciate it if you could check my final draft.",
    "The instructions were confusing until I saw a simple example.",
    "Instead of avoiding difficult sounds, I practice them slowly.",
    "The conversation became easier once I learned how to ask follow-up questions.",
    "He reminded me to focus on rhythm rather than perfect pronunciation.",
    "I need to choose words that match the situation and the listener.",
    "The report was written clearly enough for beginners to understand.",
    "I am interested in learning how native speakers connect sounds.",
    "Even advanced learners benefit from reviewing basic grammar.",
    "The speaker emphasized that consistency matters more than intensity.",
    "Before writing a long essay, I make a simple outline.",
    "My goal is to explain complex ideas in simple English.",
    "Could you give me an example of how to use this phrase naturally?",
    "The podcast mentioned several habits that successful learners share.",
    "I noticed that my pronunciation improves when I slow down.",
    "The article was not only informative but also easy to read.",
    "If possible, I would like to receive feedback by tomorrow.",
    "The phrase can be used in both business emails and daily conversation.",
    "I compared my recording with the model audio and found two weak points.",
    "A short daily review prevents me from forgetting important expressions.",
    "The writer argues that language learning should feel practical and personal."
  ];

  const grammarTopics = [
    ["Present Simple", "I work from home twice a week. The present simple is useful for routines, facts, and repeated actions. It helps you explain your normal life clearly.", ["現在形は習慣・事実・繰り返しに使う", "頻度副詞 often / usually / sometimes と相性が良い", "三単現の -s に注意"], ["routine: 習慣", "twice: 2回", "clearly: 明確に"]],
    ["Present Continuous", "I am preparing for a short presentation today. The present continuous shows actions happening now or temporary situations around now.", ["be + 動詞ing で進行中の動作", "一時的な状況にも使える", "now / today / this week が手がかり"], ["prepare: 準備する", "temporary: 一時的な", "presentation: 発表"]],
    ["Past Simple", "Yesterday I joined an online lesson and asked three questions. The past simple tells completed events in the past.", ["過去の完了した出来事を表す", "規則動詞は -ed", "時を表す語 yesterday / last week と使う"], ["joined: 参加した", "completed: 完了した", "event: 出来事"]],
    ["Present Perfect", "I have learned many useful phrases this month. The present perfect connects past experience with the present result.", ["have + 過去分詞", "経験・継続・完了に使う", "過去と現在のつながりを見る"], ["phrase: 表現", "connect: つなぐ", "result: 結果"]],
    ["Future Forms", "I am going to review vocabulary tonight, and I will practice speaking tomorrow. Future forms show plans, predictions, and decisions.", ["be going to は予定・意図", "will はその場の判断や予測", "未来表現は場面で選ぶ"], ["review: 復習する", "prediction: 予測", "decision: 決定"]],
    ["Modal Verbs", "You should write short sentences first. You can add details after your main idea is clear.", ["can / should / must などは助動詞", "助動詞の後は動詞の原形", "助言や可能性を柔らかく表せる"], ["modal: 助動詞", "detail: 詳細", "main idea: 主旨"]],
    ["Questions", "What did you learn from the article? Asking clear questions makes conversation easier.", ["疑問詞 + 助動詞 + 主語 + 動詞", "be動詞の疑問文は語順に注意", "会話では短い質問が便利"], ["article: 記事", "conversation: 会話", "clear: 明確な"]],
    ["Negatives", "I do not understand every word, but I can follow the main idea. Negative sentences help you explain limits honestly.", ["do not / does not / did not", "not every は「すべてではない」", "否定文でできない範囲を伝える"], ["follow: 理解についていく", "limit: 限界", "honestly: 正直に"]],
    ["Articles", "I read an article about a musician. The article explained the history of the instrument.", ["a/an は初登場の単数名詞", "the は特定できる名詞", "冠詞は名詞の見え方を決める"], ["musician: 音楽家", "instrument: 楽器", "specific: 特定の"]],
    ["Countable Nouns", "I learned three new words and one useful expression. Countable nouns need singular or plural forms.", ["数えられる名詞は単数/複数を意識", "one の後は単数", "many / a few は複数名詞"], ["countable: 数えられる", "plural: 複数", "expression: 表現"]],
    ["Prepositions", "I am interested in language learning, and I am good at making small routines. Prepositions often belong to fixed phrases.", ["interested in", "good at", "depend on など塊で覚える", "前置詞は日本語直訳しすぎない"], ["preposition: 前置詞", "fixed phrase: 決まり文句", "depend: 依存する"]],
    ["Comparatives", "Speaking is more difficult than reading for many learners. Comparing skills helps you choose the right practice.", ["比較級 + than", "more + 形容詞", "the right + 名詞 で適切な"], ["compare: 比較する", "skill: 技能", "practice: 練習"]],
    ["Superlatives", "The most important habit is continuing even on busy days. Superlatives help you point to the top choice.", ["the most + 形容詞", "the + -est", "最上級は範囲と一緒に使うことが多い"], ["important: 重要な", "continue: 続ける", "choice: 選択"]],
    ["Gerunds", "Reading aloud improves rhythm. Using a verb as a noun is called a gerund.", ["動名詞は動詞ingを名詞として使う", "主語にも目的語にもなる", "practice / enjoy / finish の後に来やすい"], ["gerund: 動名詞", "rhythm: リズム", "improve: 改善する"]],
    ["Infinitives", "I want to explain my idea clearly. Infinitives often show purpose, plans, or hopes.", ["to + 動詞の原形", "目的・計画・希望を表す", "want / need / decide と相性が良い"], ["purpose: 目的", "hope: 希望", "explain: 説明する"]],
    ["Relative Clauses", "The podcast that I listened to yesterday was easy to follow. Relative clauses add information about a noun.", ["that / which / who で名詞を説明", "直前の名詞に情報を足す", "長い文を読む時は主語と動詞を探す"], ["podcast: ポッドキャスト", "relative: 関係の", "add: 加える"]],
    ["Conjunctions", "I studied for ten minutes because I wanted to keep my streak. Conjunctions connect reasons, contrast, and time.", ["because は理由", "although は対比", "when / before / after は時"], ["conjunction: 接続詞", "contrast: 対比", "reason: 理由"]],
    ["Conditionals", "If I practice speaking every day, I will become more confident. Conditionals connect a condition with a result.", ["if + 現在形, will + 動詞", "条件と結果をつなぐ", "仮定の話にも使える"], ["condition: 条件", "result: 結果", "confident: 自信がある"]],
    ["Second Conditional", "If I had more time, I would read an English magazine every morning. This form talks about imaginary situations.", ["if + 過去形, would + 動詞", "現実とは違う仮定", "丁寧な提案にも応用できる"], ["imaginary: 仮想の", "situation: 状況", "magazine: 雑誌"]],
    ["Passive Voice", "This article was written for language learners. Passive voice focuses on the action or result more than the doer.", ["be + 過去分詞", "行為者より出来事に焦点", "ニュースや説明文でよく使う"], ["passive: 受け身", "focus: 焦点を当てる", "doer: 行為者"]],
    ["Reported Speech", "She said that the lesson was useful. Reported speech helps you tell someone else's words.", ["said that + 文", "時制が一つ過去にずれることがある", "会話の内容を伝える時に便利"], ["reported speech: 間接話法", "lesson: 授業", "useful: 役に立つ"]],
    ["Phrasal Verbs", "I looked up a new word and wrote it down. Phrasal verbs are common in everyday English.", ["look up: 調べる", "write down: 書き留める", "動詞 + 副詞/前置詞で意味が変わる"], ["phrasal verb: 句動詞", "common: 一般的な", "everyday: 日常の"]],
    ["Linking Words", "First, I listened to the audio. Then I read the text. Finally, I summarized the main point.", ["first / then / finally で順序", "however / therefore で論理", "文章の流れを見せる"], ["summarize: 要約する", "main point: 要点", "therefore: したがって"]],
    ["Email English", "Thank you for your message. I will check the schedule and get back to you soon.", ["Thank you for + 名詞", "will で対応予定を伝える", "get back to you: 後で返事する"], ["schedule: 予定", "message: 連絡", "soon: すぐに"]],
    ["Opinion Writing", "In my opinion, short daily practice is better than one long study session. It is easier to continue.", ["In my opinion で意見を始める", "理由を次の文で支える", "better than で比較する"], ["opinion: 意見", "session: 学習時間", "support: 支える"]],
    ["Summarizing", "The article says that small habits are effective because they reduce pressure. The main point is simple: continue every day.", ["The article says that...", "main point で要点", "because で根拠を加える"], ["effective: 効果的な", "reduce: 減らす", "pressure: プレッシャー"]],
    ["Magazine Reading", "A lifestyle magazine often mixes personal stories with practical advice. Notice adjectives that describe feelings and places.", ["often で頻度", "that節で名詞を説明", "形容詞が雰囲気を作る"], ["lifestyle: 生活様式", "practical: 実用的な", "advice: 助言"]],
    ["Discussion", "Some people prefer studying alone, while others learn better with a partner. Both styles can work if the learner stays active.", ["while は対比", "both で両方", "if節で条件を加える"], ["prefer: 好む", "partner: 相手", "active: 能動的な"]]
  ];

  content.english.listening.push(...englishListening);
  content.english.writing.push(...englishWritingPrompts);
  content.english.dictation.push(...englishDictation, ...advancedEnglishDictation);
  content.english.readings.push(
    ...grammarTopics.map(([title, passage, grammar, vocab]) => ({
      title,
      passage,
      grammar,
      vocab,
      steps: ["意味の切れ目で区切る", "文法ポイントを1つ声に出して説明", "本文を見ずに要点を1文で言う"]
    }))
  );

  const microEnglish = [
    ["Vocabulary", "「明確に」を英語で？", "clearly", "explain clearly でよく使います。"],
    ["Grammar", "She ___ studied English for two years.", "has", "現在完了は has/have + 過去分詞。"],
    ["Phrase", "「折り返し連絡します」= I will get ___ to you.", "back", "get back to you はメールで便利です。"],
    ["Grammar", "If I have time, I ___ practice speaking.", "will", "現実的な条件は if + 現在, will。"],
    ["Vocabulary", "「要約する」を英語で？", "summarize", "summary は名詞です。"],
    ["Grammar", "I am good ___ making routines.", "at", "good at + 名詞/動名詞。"],
    ["Phrase", "「もう少しゆっくりお願いします」= A little more ___, please.", "slowly", "聞き返しで使いやすい表現です。"],
    ["Grammar", "The book ___ I bought is useful.", "that", "that で名詞 book を説明します。"],
    ["Vocabulary", "「自信がある」を英語で？", "confident", "feel confident とも言えます。"],
    ["Grammar", "I decided ___ study every morning.", "to", "decide to + 動詞の原形。"],
    ["Phrase", "「私の意見では」= In my ___.", "opinion", "意見文の始めに便利です。"],
    ["Grammar", "This article was ___ for learners.", "written", "受け身は be + 過去分詞。"],
    ["Basic", "I ___ from Japan.", "am", "be動詞の基本です。"],
    ["Basic", "She ___ English every day.", "studies", "三単現は studies。"],
    ["Basic", "I went to school ___.", "yesterday", "過去形と相性が良い時の語です。"],
    ["Basic", "There ___ a book on the desk.", "is", "単数なら there is。"],
    ["Basic", "I am ___ breakfast now.", "eating", "現在進行形は be + ing。"],
    ["Basic", "「週に2回」を英語で？", "twice a week", "頻度表現です。"],
    ["Basic", "Can you ___ that again?", "say", "聞き返しの基本表現です。"],
    ["Basic", "I don't ___ this word.", "understand", "don't の後は動詞の原形。"],
    ["Grammar", "I have ___ this movie before.", "seen", "現在完了の経験です。"],
    ["Grammar", "She was cooking when I ___.", "arrived", "過去進行形と過去形の組み合わせ。"],
    ["Grammar", "This is the person ___ helped me.", "who", "人を説明する関係代名詞。"],
    ["Grammar", "I will call you ___ I arrive.", "when", "時を表す接続詞です。"],
    ["Grammar", "Although it was raining, we ___ out.", "went", "although は対比を作ります。"],
    ["Grammar", "If I were you, I ___ practice daily.", "would", "仮定法の基本です。"],
    ["Grammar", "The room is cleaned ___ Monday.", "every", "頻度の表現です。"],
    ["Grammar", "I am looking forward ___ meeting you.", "to", "look forward to + 名詞/動名詞。"],
    ["Grammar", "I avoided ___ the same mistake.", "making", "avoid の後は動名詞。"],
    ["Grammar", "She asked me ___ I was ready.", "whether", "whether は「〜かどうか」。"],
    ["Vocabulary", "「改善する」を英語で？", "improve", "skills improve と使えます。"],
    ["Vocabulary", "「説明する」を英語で？", "explain", "explain the reason。"],
    ["Vocabulary", "「発音」を英語で？", "pronunciation", "動詞は pronounce。"],
    ["Vocabulary", "「流暢な」を英語で？", "fluent", "speak fluently もセットで。"],
    ["Vocabulary", "「継続性」を英語で？", "consistency", "学習ではとても重要な語です。"],
    ["Vocabulary", "「下書き」を英語で？", "draft", "final draft で最終稿。"],
    ["Vocabulary", "「要点」を英語で？", "main point", "summary でよく使います。"],
    ["Vocabulary", "「根拠」を英語で？", "evidence", "意見文で使えます。"],
    ["Vocabulary", "「説得力のある」を英語で？", "persuasive", "persuasive paragraph。"],
    ["Phrase", "「確認させてください」= Let me ___.", "confirm", "ビジネスでも便利です。"],
    ["Phrase", "「詳しく教えてください」= Could you tell me more ___ it?", "about", "tell me more about..."],
    ["Phrase", "「つまり」= In other ___.", "words", "言い換えに使います。"],
    ["Phrase", "「たとえば」= For ___.", "example", "理由のあとに例を足します。"],
    ["Phrase", "「一方で」= On the other ___.", "hand", "対比表現です。"],
    ["Phrase", "「〜に関して」= in terms ___", "of", "比較や観点整理に便利です。"],
    ["Phrase", "「結論として」= In ___.", "conclusion", "意見文の締め。"],
    ["Phrase", "「ご都合がよければ」= If it works ___ you", "for", "日程調整で便利です。"],
    ["Writing", "A paragraph starts with a topic ___.", "sentence", "段落の中心文です。"],
    ["Writing", "Use ___ to support your opinion.", "examples", "意見には例を足すと強くなります。"],
    ["Writing", "Avoid repeating the same ___ too often.", "word", "語彙の重複を減らしましょう。"],
    ["Writing", "A summary should be short and ___.", "clear", "要約は短く明確に。"],
    ["Writing", "Use however to show ___.", "contrast", "however は対比です。"],
    ["Listening", "Listen for stressed words, not every ___.", "word", "全部を拾おうとしすぎないこと。"],
    ["Listening", "Connected speech can make words sound ___.", "shorter", "音がつながると短く聞こえます。"],
    ["Listening", "Shadowing means speaking almost at the same ___.", "time", "音声を追いかける練習です。"],
    ["Advanced", "The writer ___ that daily practice is effective.", "argues", "argue は「主張する」。"],
    ["Advanced", "This approach is practical ___ it saves time.", "because", "理由を加えます。"],
    ["Advanced", "The issue is more complex ___ it first appears.", "than", "比較の than。"],
    ["Advanced", "I would appreciate it ___ you could reply soon.", "if", "丁寧な依頼表現。"],
    ["Advanced", "Not only grammar but also context ___ important.", "is", "主語は context に近い構造ですが全体で単数扱い。"]
  ];
  content.english.micro.push(...microEnglish.map(([type, q, a, tip]) => ({ type, q, a, tip })));

  const languageBoosts = {
    spanish: {
      writing: ["[Básico] Escribe tres frases para presentarte.", "[Básico] Describe tu rutina diaria.", "[Gramática] Escribe cinco frases con voy a.", "[Opinión] Explica por qué quieres aprender español.", "[Email] Escribe un mensaje corto para cambiar una cita.", "[Resumen] Resume un texto corto en dos frases.", "[Avanzado] Compara estudiar solo y estudiar con un compañero."],
      listening: ["¿Podrías hablar un poco más despacio?", "Hoy quiero practicar una conversación corta.", "Me gusta aprender palabras en contexto.", "Después de escuchar, repito la frase en voz alta.", "Tengo una pregunta sobre esta expresión.", "Estoy mejorando poco a poco.", "Ayer leí un artículo breve.", "Si tengo tiempo, estudiaré diez minutos.", "Quiero pedir café con confianza.", "Esta palabra aparece mucho en conversaciones.", "Voy a escribir tres frases sobre mi día.", "Necesito revisar la pronunciación.", "¿Puedes darme un ejemplo sencillo?", "Prefiero practicar todos los días.", "La lección fue más fácil de lo que esperaba.", "Estoy buscando frases naturales.", "Primero escucho y luego escribo.", "Me interesa la cultura española.", "Quisiera hablar con más fluidez.", "Vamos a pasar al siguiente ejemplo."],
      dictation: ["Quiero hablar más despacio.", "Leo un artículo corto.", "Tengo una pregunta.", "Practico todos los días.", "Esta frase es útil.", "Voy a estudiar esta noche.", "Me gusta aprender idiomas.", "Repito la frase en voz alta.", "Necesito un ejemplo.", "Hablo con más confianza.", "Estoy aprendiendo palabras nuevas.", "¿Puedes repetir la última parte?", "La clase empieza a las nueve.", "Quiero escribir una respuesta natural.", "Este artículo es fácil de entender.", "Si tengo tiempo, voy a leer más.", "Gracias por tu ayuda.", "Me gustaría reservar una mesa.", "Estoy de acuerdo con tu idea.", "Necesito practicar la pronunciación."],
      micro: [["Vocabulary", "「質問」をスペイン語で？", "pregunta", "Tengo una pregunta. が便利です。"], ["Grammar", "Voy ___ estudiar.", "a", "ir a + 不定詞で未来。"], ["Phrase", "「ゆっくりお願いします」= Más ___, por favor.", "despacio", "会話で聞き返す時に使えます。"], ["Vocabulary", "「例」をスペイン語で？", "ejemplo", "un ejemplo sencillo。"], ["Grammar", "Yo ___ japonés.", "hablo", "hablar の yo 形。"], ["Phrase", "「同意します」= Estoy de ___.", "acuerdo", "意見交換で便利です。"]]
    },
    chinese: {
      writing: ["[基础] 用中文写三句自我介绍。", "[基础] 写一写你的日常习惯。", "[语法] 用会写五个句子。", "[意见] 说明你为什么想学中文。", "[信息] 写一条短信息，请对方改时间。", "[总结] 用两句话总结一篇短文。", "[高级] 比较一个人学习和跟朋友学习。"],
      listening: ["请说慢一点。", "我想练习一个短对话。", "我喜欢在句子里学习单词。", "听完以后，我大声重复。", "我有一个关于这个表达的问题。", "我每天进步一点。", "昨天我读了一篇短文。", "如果有时间，我会学习十分钟。", "我想自信地点咖啡。", "这个词在会话里很常见。", "我要写三句关于今天的事。", "我需要复习发音。", "请给我一个简单的例子。", "我更喜欢每天练习。", "这节课比我想的容易。", "我在找自然的表达。", "我先听，然后写。", "我对中国文化感兴趣。", "我想说得更流利。", "我们看下一个例子吧。"],
      dictation: ["请说慢一点。", "我有一个问题。", "我每天练习。", "这个句子很有用。", "我想学习中文。", "请给我一个例子。", "我先听然后写。", "昨天我读了短文。", "我想说得更自然。", "我们继续练习。", "我正在学习新单词。", "请再说最后一部分。", "课九点开始。", "我想写一个自然的回答。", "这篇文章容易理解。", "如果有时间，我会多读一点。", "谢谢你的帮助。", "我想订一个位子。", "我同意你的想法。", "我需要练习发音。"],
      micro: [["Vocabulary", "「質問」を中国語で？", "问题", "我有一个问题。"], ["Grammar", "我___学习十分钟。", "会", "会 + 動詞で未来や可能性。"], ["Phrase", "「ゆっくり話してください」= 请说___一点。", "慢", "请说慢一点。"], ["Vocabulary", "「例」を中国語で？", "例子", "请给我一个例子。"], ["Grammar", "我___日本人。", "是", "A 是 B。"], ["Phrase", "「賛成です」= 我___你的想法。", "同意", "意見を言う時に便利です。"]]
    },
    korean: {
      writing: ["[기초] 한국어로 자기소개를 세 문장 쓰세요.", "[기초] 일상 습관에 대해 쓰세요.", "[문법] -고 싶어요를 사용해서 다섯 문장을 쓰세요.", "[의견] 왜 한국어를 배우고 싶은지 설명하세요.", "[메시지] 약속 시간을 바꾸는 짧은 메시지를 쓰세요.", "[요약] 짧은 글을 두 문장으로 요약하세요.", "[고급] 혼자 공부하기와 친구와 공부하기를 비교하세요."],
      listening: ["천천히 말해 주세요.", "오늘은 짧은 대화를 연습하고 싶어요.", "문장 속에서 단어를 배우는 것을 좋아해요.", "듣고 나서 큰 소리로 따라 말해요.", "이 표현에 대해 질문이 있어요.", "저는 매일 조금씩 나아지고 있어요.", "어제 짧은 글을 읽었어요.", "시간이 있으면 십 분 공부할 거예요.", "자신 있게 커피를 주문하고 싶어요.", "이 단어는 대화에서 자주 나와요.", "오늘 일에 대해 세 문장을 쓸 거예요.", "발음을 다시 연습해야 해요.", "쉬운 예문을 하나 주세요.", "저는 매일 연습하는 것을 더 좋아해요.", "수업은 생각보다 쉬웠어요.", "자연스러운 표현을 찾고 있어요.", "먼저 듣고 그다음에 써요.", "한국 문화에 관심이 있어요.", "더 유창하게 말하고 싶어요.", "다음 예문으로 넘어가요."],
      dictation: ["천천히 말해 주세요.", "질문이 있어요.", "매일 연습해요.", "이 문장은 유용해요.", "한국어를 배우고 싶어요.", "예문을 하나 주세요.", "먼저 듣고 써요.", "어제 짧은 글을 읽었어요.", "더 자연스럽게 말하고 싶어요.", "계속 연습해요.", "새 단어를 배우고 있어요.", "마지막 부분을 다시 말해 주세요.", "수업은 아홉 시에 시작해요.", "자연스러운 대답을 쓰고 싶어요.", "이 글은 이해하기 쉬워요.", "시간이 있으면 더 읽을 거예요.", "도와줘서 고마워요.", "자리를 예약하고 싶어요.", "당신의 생각에 동의해요.", "발음을 연습해야 해요."],
      micro: [["Vocabulary", "「質問」を韓国語で？", "질문", "질문이 있어요. が便利です。"], ["Grammar", "공부할 ___예요.", "거", "動詞未来連体形 + 거예요。"], ["Phrase", "「例文をください」= 예문을 하나 ___.", "주세요", "주세요 は「ください」。"], ["Vocabulary", "「例文」を韓国語で？", "예문", "예문을 하나 주세요。"], ["Grammar", "저는 일본 사람___.", "이에요", "名詞 + 이에요/예요。"], ["Phrase", "「同意します」= 당신의 생각에 ___.", "동의해요", "意見交換で便利です。"]]
    }
  };

  Object.entries(languageBoosts).forEach(([lang, data]) => {
    content[lang].writing.push(...data.writing);
    content[lang].listening.push(...data.listening);
    content[lang].dictation.push(...data.dictation);
    content[lang].micro.push(...data.micro.map(([type, q, a, tip]) => ({ type, q, a, tip })));
    content[lang].readings.push(
      ...data.listening.slice(0, 12).map((sentence, index) => ({
        title: `${content[lang].name} Practice ${index + 1}`,
        passage: sentence,
        grammar: ["語順と助詞/前置詞を確認", "動詞の形を確認", "自分の状況に置き換える"],
        vocab: sentence.replace(/[。.,?¿]/g, "").split(/\s+/).slice(0, 3).map((word) => `${word}: 重要語`),
        steps: ["ゆっくり音読", "見ずにもう一度言う", "1語だけ入れ替えて話す"]
      }))
    );
  });

  Object.values(content).forEach((data) => {
    data.writing.push(
      "Write or say three sentences about today's study goal.",
      "Describe one thing you found difficult and one thing you did well.",
      "Summarize a short article in two sentences.",
      "Make a polite request in the target language.",
      "Explain your opinion with one reason and one example."
    );
    data.scenarios.push(
      "You are asking a teacher how to improve your pronunciation.",
      "You are talking about your weekend plan with a language partner.",
      "You are summarizing a short magazine article.",
      "You are asking for help when you did not understand a sentence.",
      "You are explaining your study routine to a friend.",
      "You are making small talk before an online lesson.",
      "You are comparing two ways of learning languages.",
      "You are giving your opinion about daily practice."
    );
  });
}

function buildLevelContent() {
  const titleCase = (value) => value.charAt(0).toUpperCase() + value.slice(1);
  const microTheme = (i) => i % 5;
  const levels = {
    junior: {
      label: "Junior High",
      jp: "中学英語",
      topics: [
        "be動詞 am are is",
        "一般動詞の現在形",
        "三人称単数の s",
        "疑問文と否定文",
        "代名詞 I my me mine",
        "名詞の複数形",
        "冠詞 a an the",
        "前置詞 in on under by",
        "There is と There are",
        "命令文",
        "can の文",
        "現在進行形",
        "過去形 was were",
        "一般動詞の過去形",
        "未来表現 will be going to",
        "助動詞 must have to should",
        "比較級と最上級",
        "不定詞 to do",
        "動名詞 doing",
        "接続詞 when if because",
        "受け身",
        "現在完了",
        "関係代名詞 who which that",
        "間接疑問文"
      ],
      connectors: ["and", "but", "because", "when", "if"],
      goals: ["中1の基本文を作る", "中2の時制と助動詞を使う", "中3の受け身・現在完了・関係代名詞を読む", "短い英文を正確に音読する"],
      writingTasks: ["中1レベルで自己紹介を書く", "be動詞を使って3文書く", "一般動詞を使って日課を書く", "canを使ってできることを書く", "過去形で昨日のことを書く", "未来表現で予定を書く", "比較を使って2つのものを比べる", "不定詞を使って目的を書く", "現在完了を使って経験を書く", "関係代名詞を含む短文を作る"],
      sentenceFrames: ["I am a student.", "I play soccer after school.", "She studies English every day.", "Can you help me?", "I went to the library yesterday.", "I will study English tonight.", "This book is easier than that one.", "I want to learn {topic}.", "I have studied English for three years.", "This is a book that I like."],
      readingPatterns: ["This lesson reviews {topic}. First, find the subject and the verb. Then read the sentence aloud and check the meaning in Japanese.", "{topic} is an important point in junior high school English. Practice one short sentence, one question, and one negative sentence.", "When you study {topic}, do not rush. Read the example, copy the word order, and make your own simple sentence."],
      grammarPoints: ["中1: be動詞・一般動詞・代名詞・複数形・疑問文", "中2: 過去形・未来表現・助動詞・不定詞・動名詞・比較", "中3: 受け身・現在完了・関係代名詞・間接疑問文", "主語 + 動詞 の語順を必ず確認する"],
      microTypes: ["中1 Grammar", "中1 Vocabulary", "中2 Grammar", "中3 Grammar", "Word Order"]
    },
    beginner: {
      label: "Beginner",
      jp: "初心者",
      connectors: ["and", "but", "because", "when"],
      goals: ["make short correct sentences", "learn daily phrases", "ask simple questions", "describe familiar things"],
      writingTasks: ["introduce yourself", "describe your day", "write about your family", "describe your room", "write a short diary", "ask for help", "describe your favorite food", "write about your weekend", "make simple questions", "write a short thank-you message"],
      sentenceFrames: ["I want to learn {topic}.", "I usually practice {topic} after work.", "This {topic} is useful for my daily life.", "I can explain {topic} in simple words.", "Please help me with {topic}."],
      readingPatterns: ["A learner practices {topic} every day. The goal is simple: understand one idea and use it in one short sentence.", "This lesson focuses on {topic}. Read slowly, find the verb, and say the sentence aloud.", "When you learn {topic}, start with easy examples. Small steps make the next lesson easier."],
      grammarPoints: ["主語と動詞を確認する", "短い文で正確に言う", "現在形・過去形・未来表現を区別する", "疑問文と否定文を作る"],
      microTypes: ["Basic", "Vocabulary", "Grammar", "Phrase"]
    },
    intermediate: {
      label: "Intermediate",
      jp: "中級者",
      connectors: ["although", "while", "therefore", "however", "so that"],
      goals: ["connect ideas naturally", "summarize short passages", "explain opinions with reasons", "handle practical conversations"],
      writingTasks: ["write an opinion paragraph", "summarize an article", "compare two choices", "write a polite email", "explain a problem", "give advice", "describe a graph in words", "write a learning reflection", "paraphrase a sentence", "prepare a short presentation"],
      sentenceFrames: ["Although {topic} can be difficult, it becomes easier with focused practice.", "I chose {topic} because it helps me communicate more clearly.", "One advantage of {topic} is that it gives learners practical confidence.", "Could you explain how {topic} works in a real conversation?", "The article suggests that {topic} is useful when learners review it regularly."],
      readingPatterns: ["Many learners struggle with {topic} because they know the rule but cannot use it quickly. A practical approach is to notice examples, repeat them aloud, and write your own version.", "The article explains how {topic} supports communication. It gives one clear reason, one example, and a short conclusion that learners can reuse.", "A common mistake with {topic} is translating directly. Instead, learners should focus on word order, natural chunks, and context."],
      grammarPoints: ["接続詞で理由・対比・条件をつなぐ", "関係詞や不定詞で情報を追加する", "自然な語順とコロケーションを確認する", "理由と例で意見を支える"],
      microTypes: ["Grammar", "Vocabulary", "Phrase", "Writing", "Listening"]
    },
    advanced: {
      label: "Advanced",
      jp: "上級者",
      connectors: ["nevertheless", "whereas", "provided that", "as a result", "in contrast"],
      goals: ["discuss abstract ideas", "write persuasive arguments", "understand nuance and register", "speak with precision and flexibility"],
      writingTasks: ["write a persuasive essay paragraph", "evaluate two arguments", "write a professional email", "summarize and critique an article", "explain a social issue", "write a nuanced opinion", "rephrase formal and casual expressions", "build a presentation opening", "write a magazine-style review", "analyze a learning strategy"],
      sentenceFrames: ["A more nuanced way to discuss {topic} is to separate the principle from the practical consequence.", "While {topic} may appear straightforward, its real value depends on context, audience, and purpose.", "The argument for {topic} is persuasive only if the writer provides specific evidence and acknowledges limitations.", "I would appreciate a more precise explanation of how {topic} affects long-term communication.", "This passage illustrates how {topic} can shift the tone from casual explanation to formal analysis."],
      readingPatterns: ["The passage presents {topic} as a practical skill rather than a fixed rule. It argues that advanced learners need flexibility, audience awareness, and the ability to revise their language choices.", "A sophisticated understanding of {topic} requires more than memorizing forms. Learners must notice register, implication, emphasis, and the relationship between grammar and intention.", "The writer uses {topic} to build a balanced argument. First, the claim is introduced; then evidence is evaluated; finally, a limitation is acknowledged."],
      grammarPoints: ["抽象的な内容を正確に説明する", "譲歩・対比・条件を自然につなぐ", "文体・ニュアンス・読み手を意識する", "主張・根拠・反論・結論を整理する"],
      microTypes: ["Advanced", "Nuance", "Academic", "Business", "Test Prep"]
    }
  };

  const profiles = {
    english: {
      topics: ["daily routines", "self-introduction", "pronunciation", "grammar accuracy", "vocabulary review", "email writing", "small talk", "online lessons", "travel conversations", "work meetings", "article summaries", "opinion writing", "presentation skills", "shadowing", "dictation", "news listening", "magazine reading", "AI learning", "cultural differences", "problem solving", "asking questions", "giving advice", "describing experiences", "future plans", "study habits"],
      ask: (task, topic, level, i) => `[${level.label} ${i + 1}] ${titleCase(task)} about ${topic}. Add ${level.label === "Junior High" ? "1-3 very short junior-high sentences" : level.label === "Beginner" ? "2-4 short sentences" : level.label === "Intermediate" ? "one reason and one example" : "a clear claim, evidence, and a refined conclusion"}.`,
      sentence: (frame, topic) => frame.replace("{topic}", topic),
      question: (type, topic, level, i) => {
        const templates = {
          junior: [
            { type: "中1 Grammar", q: `[Junior High ${i + 1}] Fill in: I ___ a student.`, a: "am", tip: "中1: I am / You are / He is のbe動詞を確認します。" },
            { type: "中1 Vocabulary", q: `[Junior High ${i + 1}] 「毎日」を英語で？`, a: "every day", tip: "I study English every day. の形で使えます。" },
            { type: "中2 Grammar", q: `[Junior High ${i + 1}] Fill in: I ___ to the library yesterday.`, a: "went", tip: "中2: go の過去形は went です。" },
            { type: "中3 Grammar", q: `[Junior High ${i + 1}] Fill in: This is the book ___ I bought yesterday.`, a: "that", tip: "中3: 先行詞を説明する関係代名詞 that です。" },
            { type: "Word Order", q: `[Junior High ${i + 1}] 並べ替え: play / I / tennis / after school → ___`, a: "i play tennis after school", tip: "主語 I + 動詞 play + 目的語 tennis + 時 after school。" }
          ],
          beginner: [
            { type: "Grammar Basics", q: `[Beginner ${i + 1}] Fill in: I practice ${topic} ___ day.`, a: "every", tip: "every day で「毎日」。基礎頻度表現です。" },
            { type: "Daily Vocabulary", q: `[Beginner ${i + 1}] 「練習する」を英語で？`, a: "practice", tip: "practice + 名詞 / practice speaking の形で使えます。" },
            { type: "Survival Phrase", q: `[Beginner ${i + 1}] Fill in: Could you say that ___?`, a: "again", tip: "聞き返しの基本表現です。" },
            { type: "Word Order", q: `[Beginner ${i + 1}] Complete: I want to learn ${topic} ___.`, a: "today", tip: "短い文では 主語 + 動詞 + 目的語 + 時 の順を意識します。" },
            { type: "Mini Paraphrase", q: `[Beginner ${i + 1}] 「I like ${topic}.」を少し丁寧に: I am interested ___ ${topic}.`, a: "in", tip: "be interested in は基礎の言い換え表現です。" }
          ],
          intermediate: [
            { type: "Grammar Link", q: `[Intermediate ${i + 1}] Fill in: I review ${topic} ___ I can use it naturally.`, a: "so that", tip: "so that は目的「〜するために」を表します。" },
            { type: "Collocation", q: `[Intermediate ${i + 1}] Complete the phrase: make ___ progress in ${topic}.`, a: "steady", tip: "steady progress で「着実な進歩」。" },
            { type: "Situation Response", q: `[Intermediate ${i + 1}] You did not understand. Fill in: Could you ___ what you mean?`, a: "clarify", tip: "clarify は「明確にする」。丁寧な確認に便利です。" },
            { type: "Sentence Builder", q: `[Intermediate ${i + 1}] Connect with although: ${topic} is difficult, ___ it is useful.`, a: "although", tip: "Although A, B の形で対比を作れます。" },
            { type: "Paraphrase", q: `[Intermediate ${i + 1}] Replace “very useful”: This expression is highly ___.`, a: "practical", tip: "practical は実用的という意味で、語彙を一段上げられます。" }
          ],
          advanced: [
            { type: "Nuance Grammar", q: `[Advanced ${i + 1}] Fill in: Working on ${topic} is valuable, ___ learners apply it flexibly.`, a: "provided that", tip: "provided that は「〜という条件で」。上級の条件表現です。" },
            { type: "Academic Vocabulary", q: `[Advanced ${i + 1}] Complete: The writer ___ the importance of ${topic}.`, a: "emphasizes", tip: "emphasize は論説・要約で使いやすい動詞です。" },
            { type: "Register Shift", q: `[Advanced ${i + 1}] Make it formal: “Can you check this?” = I would ___ it if you could review this.`, a: "appreciate", tip: "I would appreciate it if... は丁寧な依頼表現です。" },
            { type: "Argument Builder", q: `[Advanced ${i + 1}] Add contrast: Practicing ${topic} is efficient; ___, it requires consistency.`, a: "nevertheless", tip: "nevertheless は硬めの「それでもなお」。" },
            { type: "Precision Paraphrase", q: `[Advanced ${i + 1}] Replace “good for learning”: ${titleCase(topic)} is ___ to long-term development.`, a: "beneficial", tip: "beneficial to は「〜に有益」。精密な言い換えです。" }
          ]
        };
        return templates[level.label === "Junior High" ? "junior" : level.label.toLowerCase()][microTheme(i)];
      }
    },
    spanish: {
      topics: ["la rutina diaria", "la presentación personal", "la pronunciación", "la gramática", "el vocabulario", "los mensajes", "las conversaciones cortas", "las clases en línea", "los viajes", "el trabajo", "los resúmenes", "las opiniones", "las presentaciones", "la lectura en voz alta", "el dictado"],
      ask: (task, topic, level, i) => `[${level.label} ${i + 1}] Escribe sobre ${topic}: ${task}.`,
      sentence: (frame, topic) => frame.replace("{topic}", topic).replace("I want to learn", "Quiero aprender").replace("I usually practice", "Normalmente practico").replace("This", "Este tema de").replace("I can explain", "Puedo explicar").replace("Please help me with", "Ayúdame con"),
      question: (type, topic, level, i) => {
        const templates = {
          Beginner: [
            { type: "Gramática básica", q: `[Beginner ${i + 1}] Voy ___ practicar ${topic}.`, a: "a", tip: "ir a + 不定詞で予定を表します。" },
            { type: "Vocabulario", q: `[Beginner ${i + 1}] 「質問」をスペイン語で？`, a: "pregunta", tip: "Tengo una pregunta. が便利です。" },
            { type: "Frase útil", q: `[Beginner ${i + 1}] Más ___, por favor.`, a: "despacio", tip: "ゆっくりお願いします。" },
            { type: "Orden de palabras", q: `[Beginner ${i + 1}] Yo ___ ${topic}.`, a: "practico", tip: "Yo practico... で「私は練習します」。" },
            { type: "Paráfrasis", q: `[Beginner ${i + 1}] Me interesa ___ ${topic}.`, a: "aprender", tip: "me interesa aprender... で「学ぶことに興味がある」。" }
          ],
          Intermediate: [
            { type: "Conector", q: `[Intermediate ${i + 1}] Practico ${topic} ___ quiero hablar mejor.`, a: "porque", tip: "porque で理由を加えます。" },
            { type: "Colocación", q: `[Intermediate ${i + 1}] Quiero ganar más ___.`, a: "confianza", tip: "ganar confianza で自信をつける。" },
            { type: "Situación", q: `[Intermediate ${i + 1}] ¿Puedes ___ la última parte?`, a: "repetir", tip: "聞き返しに使います。" },
            { type: "Construcción", q: `[Intermediate ${i + 1}] Aunque es difícil, ___ útil.`, a: "es", tip: "aunque で対比を作ります。" },
            { type: "Paráfrasis", q: `[Intermediate ${i + 1}] Replace “muy útil”: Es muy ___.`, a: "práctico", tip: "práctico は実用的。" }
          ],
          Advanced: [
            { type: "Matiz", q: `[Advanced ${i + 1}] Es útil siempre ___ se practique con contexto.`, a: "que", tip: "siempre que で「〜する限り」。" },
            { type: "Vocabulario avanzado", q: `[Advanced ${i + 1}] El autor ___ la importancia de ${topic}.`, a: "destaca", tip: "destacar は強調する。" },
            { type: "Registro", q: `[Advanced ${i + 1}] Le ___ que revise este texto.`, a: "agradecería", tip: "丁寧な依頼です。" },
            { type: "Argumento", q: `[Advanced ${i + 1}] Es eficiente; ___, requiere constancia.`, a: "sin embargo", tip: "sin embargo はしかしながら。" },
            { type: "Precisión", q: `[Advanced ${i + 1}] Es ___ para el desarrollo a largo plazo.`, a: "beneficioso", tip: "beneficioso は有益な。" }
          ]
        };
        return (templates[level.label] || templates.Beginner)[microTheme(i)];
      }
    },
    chinese: {
      topics: ["日常习惯", "自我介绍", "发音", "语法", "词汇", "短信", "简短对话", "在线课程", "旅行", "工作", "文章总结", "表达意见", "演讲", "朗读", "听写"],
      ask: (task, topic, level, i) => `[${level.label} ${i + 1}] 用中文写关于「${topic}」的短文：${task}.`,
      sentence: (_frame, topic) => `我想练习${topic}，因为这个内容对交流很有用。`,
      question: (type, topic, level, i) => {
        const templates = {
          Beginner: [
            { type: "基础语法", q: `[Beginner ${i + 1}] 我___练习${topic}。`, a: "想", tip: "想 + 動詞で「〜したい」。" },
            { type: "词汇", q: `[Beginner ${i + 1}] 「質問」を中国語で？`, a: "问题", tip: "我有一个问题。" },
            { type: "实用短语", q: `[Beginner ${i + 1}] 请再___一遍。`, a: "说", tip: "もう一度言ってください。" },
            { type: "语序", q: `[Beginner ${i + 1}] 我每天___${topic}。`, a: "练习", tip: "主語 + 時間 + 動詞 + 目的語。" },
            { type: "换句话说", q: `[Beginner ${i + 1}] 我对${topic}很___。`, a: "感兴趣", tip: "〜に興味がある。" }
          ],
          Intermediate: [
            { type: "连接词", q: `[Intermediate ${i + 1}] 我练习${topic}，___我想说得更自然。`, a: "因为", tip: "因为 で理由。" },
            { type: "搭配", q: `[Intermediate ${i + 1}] 提高___能力。`, a: "表达", tip: "表达能力 で表現力。" },
            { type: "场景表达", q: `[Intermediate ${i + 1}] 请___一下最后一部分。`, a: "重复", tip: "重复 は繰り返す。" },
            { type: "造句", q: `[Intermediate ${i + 1}] 虽然很难，___很有用。`, a: "但是", tip: "虽然...但是...。" },
            { type: "改写", q: `[Intermediate ${i + 1}] Replace “很好”: 这个方法很___。`, a: "有效", tip: "有效 は効果的。" }
          ],
          Advanced: [
            { type: "语气细节", q: `[Advanced ${i + 1}] 只要坚持练习，${topic}___带来长期效果。`, a: "就能", tip: "只要...就能...。" },
            { type: "高级词汇", q: `[Advanced ${i + 1}] 作者___了${topic}的重要性。`, a: "强调", tip: "强调 は強調する。" },
            { type: "正式表达", q: `[Advanced ${i + 1}] 麻烦您___一下这段文字。`, a: "确认", tip: "丁寧な確認依頼。" },
            { type: "论证", q: `[Advanced ${i + 1}] 这个方法有效；___，也需要持续练习。`, a: "不过", tip: "不过 はただし/しかし。" },
            { type: "精确改写", q: `[Advanced ${i + 1}] 这对长期发展很___。`, a: "有益", tip: "有益 は有益な。" }
          ]
        };
        return (templates[level.label] || templates.Beginner)[microTheme(i)];
      }
    },
    korean: {
      topics: ["일상 습관", "자기소개", "발음", "문법", "어휘", "메시지", "짧은 대화", "온라인 수업", "여행", "일", "글 요약", "의견 말하기", "발표", "소리 내어 읽기", "받아쓰기"],
      ask: (task, topic, level, i) => `[${level.label} ${i + 1}] 한국어로 「${topic}」에 대해 쓰세요: ${task}.`,
      sentence: (_frame, topic) => `저는 ${topic}을 연습하고 싶어요. 이 표현은 실제 대화에 도움이 돼요.`,
      question: (type, topic, level, i) => {
        const templates = {
          Beginner: [
            { type: "기초 문법", q: `[Beginner ${i + 1}] ${topic}을 연습하고 ___.`, a: "싶어요", tip: "-고 싶어요 で「〜したいです」。" },
            { type: "어휘", q: `[Beginner ${i + 1}] 「質問」を韓国語で？`, a: "질문", tip: "질문이 있어요。" },
            { type: "실용 표현", q: `[Beginner ${i + 1}] 다시 말해 ___.`, a: "주세요", tip: "もう一度言ってください。" },
            { type: "어순", q: `[Beginner ${i + 1}] 저는 매일 ${topic}을 ___.`, a: "연습해요", tip: "저는 + 時 + 目的語 + 動詞。" },
            { type: "바꿔 말하기", q: `[Beginner ${i + 1}] 저는 ${topic}에 ___ 있어요.`, a: "관심이", tip: "〜に興味があります。" }
          ],
          Intermediate: [
            { type: "연결 표현", q: `[Intermediate ${i + 1}] ${topic}을 연습해요. ___ 더 자연스럽게 말하고 싶어요.`, a: "왜냐하면", tip: "왜냐하면 は理由説明。" },
            { type: "연어", q: `[Intermediate ${i + 1}] ___을 키우고 싶어요.`, a: "자신감", tip: "자신감을 키우다 で自信をつける。" },
            { type: "상황 표현", q: `[Intermediate ${i + 1}] 마지막 부분을 다시 ___ 주세요.`, a: "말해", tip: "聞き返し表現です。" },
            { type: "문장 만들기", q: `[Intermediate ${i + 1}] 어렵지만 ___ 있어요.`, a: "도움이", tip: "도움이 있어요 で役に立つ。" },
            { type: "바꿔 쓰기", q: `[Intermediate ${i + 1}] Replace “좋아요”: 이 방법은 ___.`, a: "효과적이에요", tip: "효과적 は効果的。" }
          ],
          Advanced: [
            { type: "뉘앙스", q: `[Advanced ${i + 1}] 꾸준히 연습한다면 ${topic}은 장기적으로 ___ 돼요.`, a: "도움이", tip: "条件と結果を自然につなぎます。" },
            { type: "고급 어휘", q: `[Advanced ${i + 1}] 글쓴이는 ${topic}의 중요성을 ___.`, a: "강조해요", tip: "강조하다 は強調する。" },
            { type: "격식 표현", q: `[Advanced ${i + 1}] 이 글을 ___해 주시면 감사하겠습니다.`, a: "검토", tip: "丁寧な依頼表現。" },
            { type: "논리 전개", q: `[Advanced ${i + 1}] 효율적이에요. ___ 꾸준함이 필요해요.`, a: "하지만", tip: "対比を作ります。" },
            { type: "정확한 표현", q: `[Advanced ${i + 1}] 장기적인 발전에 ___.`, a: "유익해요", tip: "유익하다 は有益だ。" }
          ]
        };
        return (templates[level.label] || templates.Beginner)[microTheme(i)];
      }
    }
  };

  Object.entries(content).forEach(([lang, data]) => {
    const profile = profiles[lang];
    data.levelContent = {};

    Object.entries(levels).forEach(([levelKey, level]) => {
      const writing = [];
      const listening = [];
      const dictation = [];
      const readings = [];
      const micro = [];
      const scenarios = [];

      const targetCount = 50;
      for (let i = 0; i < targetCount; i += 1) {
        const topicSource = level.topics || profile.topics;
        const topic = topicSource[i % topicSource.length];
        const task = level.writingTasks[i % level.writingTasks.length];
        const frame = level.sentenceFrames[i % level.sentenceFrames.length];
        const readingPattern = level.readingPatterns[i % level.readingPatterns.length];
        const connector = level.connectors[i % level.connectors.length];
        const microType = level.microTypes[i % level.microTypes.length];
        const goal = level.goals[i % level.goals.length];
        const sentence = profile.sentence(frame, topic);

        writing.push(profile.ask(task, topic, level, i));
        listening.push(sentence);
        dictation.push(sentence);
        scenarios.push(`[${level.label} ${i + 1}] Practice ${goal} through a conversation about ${topic}.`);
        readings.push({
          title: `${level.label} Reading ${i + 1}: ${titleCase(String(topic))}`,
          passage: readingPattern.replaceAll("{topic}", topic),
          grammar: [
            `${level.jp}: ${level.grammarPoints[i % level.grammarPoints.length]}`,
            `接続・展開: ${connector} を使って文を広げる`,
            `応用: ${goal}`
          ],
          vocab: [
            `${topic}: 重要テーマ`,
            `${connector}: つなぎ表現`,
            `${goal}: 学習ゴール`
          ],
          steps: [
            "1回目は意味を確認する",
            "2回目は音のつながりを意識して音読する",
            "最後に自分の例文を1つ作る"
          ]
        });
        micro.push(profile.question(microType, topic, level, i));
      }

      data.levelContent[levelKey] = {
        writing,
        listening,
        dictation,
        readings,
        micro,
        scenarios
      };
    });
  });
}

localStorage.removeItem("lingolift_plan");
expandLearningContent();
buildLevelContent();

const state = {
  language: "english",
  level: "junior",
  listeningIndex: 0,
  readingIndex: 0,
  dictationIndex: 0,
  microIndex: 0,
  recognition: null,
  chatRecognition: null,
  chatMode: "writing",
  reviewAnswer: null,
  aiAvailable: false,
  usePuterAi: true,
  isPro: false
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const todayKey = () => new Date().toISOString().slice(0, 10);
const storageKey = "lingolift_pro_progress_v1";
const continueKey = "lingolift_continue_v1";

const progress = loadProgress();
let timerRunning = false;
let timerStartedAt = null;
let lastWritingReview = null;

function defaultProgress() {
  return {
    days: {},
    events: [],
    wrongQueue: [],
    corrections: [],
    vocab: [],
    courses: {},
    settings: { goalMinutes: 15, purpose: "general", course: "beginner30" },
    weakness: {
      grammar: { attempts: 0, misses: 0 },
      vocabulary: { attempts: 0, misses: 0 },
      listening: { attempts: 0, misses: 0 },
      speaking: { attempts: 0, misses: 0 }
    }
  };
}

function loadProgress() {
  try {
    return { ...defaultProgress(), ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
  } catch {
    return defaultProgress();
  }
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function activeModuleId() {
  return document.querySelector(".module-panel.active")?.id || "writing";
}

function switchModule(moduleName) {
  const target = $(`#${moduleName}`);
  if (!target) return;
  $$(".nav-button[data-module]").forEach((item) => item.classList.toggle("active", item.dataset.module === moduleName));
  $$(".module-panel").forEach((item) => item.classList.toggle("active", item.id === moduleName));
  saveStudyPosition();
}

function saveStudyPosition() {
  const snapshot = {
    language: state.language,
    level: state.level,
    module: activeModuleId(),
    listeningIndex: state.listeningIndex,
    readingIndex: state.readingIndex,
    dictationIndex: state.dictationIndex,
    microIndex: state.microIndex,
    chatMode: state.chatMode,
    savedAt: new Date().toISOString(),
    drafts: {
      writingPrompt: $("#writingPrompt")?.textContent || "",
      writingInput: $("#writingInput")?.value || "",
      dictationInput: $("#dictationInput")?.value || "",
      microAnswer: $("#microAnswer")?.value || "",
      chatInput: $("#chatInput")?.value || ""
    }
  };
  localStorage.setItem(continueKey, JSON.stringify(snapshot));
}

function loadStudyPosition() {
  try {
    return JSON.parse(localStorage.getItem(continueKey) || "null");
  } catch {
    return null;
  }
}

function restoreDrafts(drafts = {}) {
  if (drafts.writingPrompt) $("#writingPrompt").textContent = drafts.writingPrompt;
  if ($("#writingInput")) $("#writingInput").value = drafts.writingInput || "";
  if ($("#dictationInput")) $("#dictationInput").value = drafts.dictationInput || "";
  if ($("#microAnswer")) $("#microAnswer").value = drafts.microAnswer || "";
  if ($("#chatInput")) $("#chatInput").value = drafts.chatInput || "";
}

function continueStudy() {
  const saved = loadStudyPosition();
  if (!saved) {
    alert("まだ再開できる学習位置がありません。学習を始めると自動で保存されます。");
    return;
  }
  state.language = saved.language || state.language;
  state.level = state.isPro ? (saved.level || state.level) : "junior";
  $("#languageSelect").value = state.language;
  $("#levelSelect").value = state.level;
  refreshLanguage();
  state.listeningIndex = saved.listeningIndex || 0;
  state.readingIndex = saved.readingIndex || 0;
  state.dictationIndex = saved.dictationIndex || 0;
  state.microIndex = saved.microIndex || 0;
  state.chatMode = saved.chatMode || state.chatMode;
  setListening();
  setReading();
  setDictation();
  setMicro();
  restoreDrafts(saved.drafts);
  const proOnly = ["dashboard", "review", "vocab", "export"];
  const moduleName = !state.isPro && proOnly.includes(saved.module) ? "writing" : (saved.module || "writing");
  switchModule(moduleName);
}

function ensureToday() {
  const key = todayKey();
  if (!progress.days[key]) {
    progress.days[key] = { problems: 0, correct: 0, seconds: 0, completedTasks: {} };
  }
  if (!progress.days[key].completedTasks) progress.days[key].completedTasks = {};
  return progress.days[key];
}

function addDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function recordActivity({ area, correct = true, prompt = "", answer = "", expected = "", detail = "" }) {
  const today = ensureToday();
  today.problems += 1;
  if (correct) {
    today.correct += 1;
    markTaskProgress(area);
    markCourseProgress();
  }

  if (progress.weakness[area]) {
    progress.weakness[area].attempts += 1;
    if (!correct) progress.weakness[area].misses += 1;
  }

  const event = {
    date: todayKey(),
    time: new Date().toLocaleTimeString(),
    language: state.language,
    level: state.level,
    area,
    correct,
    prompt,
    answer,
    expected,
    detail
  };
  progress.events.push(event);
  if (progress.events.length > 2000) progress.events.shift();

  if (!correct) {
    [1, 3, 7].forEach((days) => {
      progress.wrongQueue.push({ ...event, answer: expected || answer, userAnswer: answer, due: addDays(days), interval: days });
    });
    if (progress.wrongQueue.length > 1000) {
      progress.wrongQueue = progress.wrongQueue.slice(-1000);
    }
  }

  saveProgress();
  updateDashboard();
}

function currentStreak() {
  let streak = 0;
  const date = new Date();
  while (true) {
    const key = date.toISOString().slice(0, 10);
    if (!progress.days[key] || progress.days[key].problems === 0) break;
    streak += 1;
    date.setDate(date.getDate() - 1);
  }
  return streak;
}

function weaknessRatio(area) {
  const item = progress.weakness[area];
  if (!item || item.attempts === 0) return 0;
  return Math.round((item.misses / item.attempts) * 100);
}

function updateStudyTime() {
  if (!timerRunning || !timerStartedAt) return;
  const today = ensureToday();
  const now = Date.now();
  today.seconds += Math.max(0, Math.round((now - timerStartedAt) / 1000));
  timerStartedAt = now;
  saveProgress();
}

function startStudyTimer() {
  if (timerRunning) return;
  timerRunning = true;
  timerStartedAt = Date.now();
  $("#timerStatus").textContent = "学習中";
  updateDashboard();
}

function pauseStudyTimer() {
  updateStudyTime();
  timerRunning = false;
  timerStartedAt = null;
  $("#timerStatus").textContent = "休憩中";
  updateDashboard();
}

function stopStudyTimer() {
  updateStudyTime();
  timerRunning = false;
  timerStartedAt = null;
  $("#timerStatus").textContent = "終了";
  updateDashboard();
}

function markTaskProgress(area) {
  const today = ensureToday();
  const map = {
    grammar: ["writing", "micro"],
    vocabulary: ["reading", "vocab", "micro"],
    listening: ["dictation", "listening"],
    speaking: ["speaking", "conversation"]
  };
  (map[area] || [area]).forEach((key) => {
    today.completedTasks[key] = true;
  });
}

function markCourseProgress() {
  const course = progress.settings.course || "beginner30";
  if (!progress.courses) progress.courses = {};
  if (!progress.courses[course]) progress.courses[course] = { completedDays: 0, lastCompleted: "" };
  const item = progress.courses[course];
  if (item.lastCompleted === todayKey()) return;
  item.completedDays = Math.min(30, (item.completedDays || 0) + 1);
  item.lastCompleted = todayKey();
}

function current() {
  const base = content[state.language];
  const levelData = base.levelContent?.[state.level];
  return levelData ? { ...base, ...levelData } : base;
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[.,!?¿¡。！？、]/g, "")
    .replace(/\s+/g, " ");
}

function speak(text, onEnd) {
  if (!("speechSynthesis" in window)) {
    alert("このブラウザは音声読み上げに対応していません。");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = current().speech;
  utterance.rate = 0.88;
  if (onEnd) utterance.onend = onEnd;
  window.speechSynthesis.speak(utterance);
}

function extractAiText(response) {
  if (!response) return "";
  if (typeof response === "string") return response;
  if (response.message?.content) return response.message.content;
  if (response.text) return response.text;
  return String(response);
}

function setAiStatus(message, available = state.aiAvailable) {
  const status = $("#aiStatus");
  if (!status) return;
  state.aiAvailable = available;
  status.textContent = message;
}

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      window.setTimeout(() => reject(new Error("AI connection timed out.")), ms);
    })
  ]);
}

async function callAi(messages) {
  if (!window.puter?.ai?.chat) {
    setAiStatus("内蔵AI", false);
    throw new Error("Puter.js is not available.");
  }

  const response = await withTimeout(
    window.puter.ai.chat(messages, {
      temperature: 0.4,
      max_tokens: 450
    }),
    12000
  );
  const text = extractAiText(response).trim();
  if (!text) throw new Error("Empty AI response.");
  setAiStatus("Puter AI 接続済み", true);
  return text;
}

function languageInstruction() {
  const labels = {
    english: "English",
    spanish: "Spanish",
    chinese: "Simplified Chinese",
    korean: "Korean"
  };
  return labels[state.language];
}

function setList(element, items) {
  element.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    element.appendChild(li);
  });
}

function setDailyPlan() {
  $("#dailyPlan").textContent = pick(current().plans);
}

function fillPrompt() {
  $("#writingPrompt").textContent = pick(current().writing);
}

function setListening() {
  const items = current().listening;
  const index = state.listeningIndex % items.length;
  $("#listeningText").textContent = items[index];
  $("#listeningCounter").textContent = `${index + 1} / ${items.length} - 正解すると自動で進みます。手動では「次の文章」を押してください。`;
  $("#speechResult").textContent = "まだ録音されていません。";
  $("#speechFeedback").textContent = "モデル文を聞いてから、同じリズムで話してみましょう。";
}

function nextListening() {
  state.listeningIndex = (state.listeningIndex + 1) % current().listening.length;
  setListening();
  saveStudyPosition();
}

function setReading() {
  const data = current().readings[state.readingIndex % current().readings.length];
  $("#readingTitle").textContent = data.title;
  $("#readingPassage").textContent = data.passage;
  setList($("#grammarList"), data.grammar);
  setList($("#vocabList"), data.vocab);
  setList($("#readingSteps"), data.steps);
}

function setDictation() {
  $("#dictationInput").value = "";
  $("#dictationFeedback").className = "feedback empty";
  $("#dictationFeedback").textContent = "採点結果がここに表示されます。";
}

function setScenario() {
  $("#scenario").textContent = pick(current().scenarios);
  $("#chatLog").innerHTML = "";
  addMessage("ai", starterMessage());
}

function starterMessage() {
  const starts = {
    english: "Hi! Let's start. Please answer in English with one or two sentences.",
    spanish: "¡Hola! Vamos a practicar. Responde en español con una o dos frases.",
    chinese: "你好！我们开始练习吧。请用中文回答一两句话。",
    korean: "안녕하세요! 연습을 시작해요. 한국어로 한두 문장으로 답해 주세요."
  };
  return starts[state.language];
}

function setMicro() {
  const item = current().micro[state.microIndex % current().micro.length];
  $("#microType").textContent = item.type;
  $("#microQuestion").textContent = item.q;
  $("#microAnswer").value = "";
  state.reviewAnswer = null;
  $("#microFeedback").className = "feedback empty";
  $("#microFeedback").textContent = "短時間で1つだけ覚えます。";
}

function updateDashboard() {
  updateStudyTime();
  const today = ensureToday();
  const minutes = Math.floor(today.seconds / 60);
  const tasks = taskSuggestions();
  const completed = taskCompletionCount(tasks);
  const percent = tasks.length ? Math.min(100, Math.round((completed / tasks.length) * 100)) : 0;

  $("#todayProblems").textContent = today.problems;
  $("#todayCorrect").textContent = today.correct;
  $("#studyTime").textContent = `${minutes}分`;
  $("#streakStat").textContent = `${currentStreak()}日`;
  $("#streakDays").textContent = currentStreak() || (state.level === "advanced" ? "21" : state.level === "intermediate" ? "14" : "7");
  $("#goalProgressText").textContent = `${percent}% (${completed}/${tasks.length})`;
  $("#goalProgressBar").style.width = `${percent}%`;
  $("#goalSelect").value = String(progress.settings.goalMinutes || 15);
  $("#purposeSelect").value = progress.settings.purpose || "general";
  $("#courseSelect").value = progress.settings.course || "beginner30";

  renderTodayTasks(tasks);
  renderWeaknessCards();
  renderCourseTask();
  renderCourseProgress();
  renderCharts();
  renderReviewLists();
  renderVocabList();
}

function taskSuggestions() {
  const purpose = progress.settings.purpose;
  const common = ["Writingを1問", "Dictationを1問", "5-Minute Practiceを3問"];
  if (purpose === "exam") return ["要約Writingを1問", "Reading教材を1つ", "間違えた問題を復習"].concat(common.slice(2));
  if (purpose === "travel") return ["旅行場面でAI Conversation", "Listening / Speakingを3文", "旅行表現を単語帳へ保存"];
  return common.concat(["Listening / Speakingを1文"]);
}

function taskKey(label) {
  if (["Writing", "要約Writing", "意見"].some((word) => label.includes(word))) return "writing";
  if (label.includes("Dictation")) return "dictation";
  if (["5-Minute", "5分"].some((word) => label.includes(word))) return "micro";
  if (["Listening", "Speaking", "音読"].some((word) => label.includes(word))) return "listening";
  if (["Conversation", "会話"].some((word) => label.includes(word))) return "conversation";
  if (["Reading", "教材"].some((word) => label.includes(word))) return "reading";
  if (["単語帳", "旅行表現"].some((word) => label.includes(word))) return "vocab";
  if (["復習", "間違えた"].some((word) => label.includes(word))) return "review";
  return label;
}

function taskCompletionCount(tasks) {
  const completedTasks = ensureToday().completedTasks || {};
  return tasks.filter((task) => completedTasks[taskKey(task)]).length;
}

function renderTodayTasks(tasks) {
  const element = $("#todayTasks");
  element.innerHTML = "";
  const completedTasks = ensureToday().completedTasks || {};
  tasks.forEach((task) => {
    const li = document.createElement("li");
    const done = completedTasks[taskKey(task)];
    li.textContent = `${done ? "✓ " : "□ "}${task}`;
    li.style.color = done ? "var(--good)" : "inherit";
    element.appendChild(li);
  });
}

function renderWeaknessCards() {
  const labels = {
    grammar: "文法",
    vocabulary: "語彙",
    listening: "リスニング",
    speaking: "スピーキング"
  };
  const container = $("#weaknessCards");
  container.innerHTML = "";
  Object.entries(labels).forEach(([key, label]) => {
    const ratio = weaknessRatio(key);
    const node = document.createElement("div");
    node.className = "weakness-card";
    node.innerHTML = `<strong>${label}</strong><span>ミス率 ${ratio}%</span><div class="weakness-meter"><span style="width:${ratio}%"></span></div>`;
    container.appendChild(node);
  });
}

function renderCourseTask() {
  const course = progress.settings.course || "beginner30";
  const day = Math.min(30, courseCompletedDays() + 1);
  const tasks = {
    beginner30: `Beginner Day ${day}: 短文Writing、基礎Dictation、5分練習を各1つ。`,
    intermediate30: `Intermediate Day ${day}: 意見文、要約Reading、会話練習を各1つ。`,
    advanced30: `Advanced Day ${day}: 論証Writing、上級Reading、言い換え練習を各1つ。`,
    interview: `英語面接 Day ${day}: 自己紹介、強み、経験説明を1つずつ練習。`,
    travel: `旅行英会話 Day ${day}: 注文、道案内、トラブル対応を練習。`,
    business: `ビジネス英語 Day ${day}: メール、会議、依頼表現を練習。`
  };
  $("#courseTask").textContent = tasks[course];
}

function courseCompletedDays() {
  const course = progress.settings.course || "beginner30";
  const item = progress.courses?.[course];
  return Math.min(30, item?.completedDays || 0);
}

function renderCourseProgress() {
  const completed = courseCompletedDays();
  const percent = Math.round((completed / 30) * 100);
  $("#courseProgressText").textContent = `${percent}% (${completed}/30 Days)`;
  $("#courseProgressBar").style.width = `${percent}%`;
}

function renderReviewLists() {
  const today = todayKey();
  const due = progress.wrongQueue.filter((item) => item.due <= today).slice(-20).reverse();
  const weak = progress.wrongQueue.slice(-20).reverse();
  renderReviewList($("#reviewDueList"), due, "今日の復習はありません。");
  renderReviewList($("#weakProblemList"), weak, "苦手問題はまだありません。");
}

function renderReviewList(container, items, empty) {
  container.innerHTML = "";
  if (!items.length) {
    container.innerHTML = `<p class="feedback empty">${empty}</p>`;
    return;
  }
  items.forEach((item) => {
    const node = document.createElement("div");
    node.className = "review-item";
    node.innerHTML = `<strong>${item.area} / ${item.due}</strong><span>${escapeHtml(item.prompt || item.detail || "復習問題")}</span><br><small>答え: ${escapeHtml(item.answer || "-")}</small><br><button class="secondary-button review-practice" type="button">この問題を再出題</button>`;
    node.querySelector(".review-practice").addEventListener("click", () => {
      state.reviewAnswer = item.answer || "";
      $("#microType").textContent = `Review / ${item.area}`;
      $("#microQuestion").textContent = item.prompt || item.detail || "復習問題";
      $("#microAnswer").value = "";
      $("#microFeedback").className = "feedback empty";
      $("#microFeedback").textContent = "苦手問題をもう一度解いてください。";
      $$(".nav-button").forEach((button) => button.classList.toggle("active", button.dataset.module === "micro"));
      $$(".module-panel").forEach((panel) => panel.classList.toggle("active", panel.id === "micro"));
    });
    container.appendChild(node);
  });
}

function renderVocabList() {
  const container = $("#myVocabList");
  container.innerHTML = "";
  if (!progress.vocab.length) {
    container.innerHTML = `<p class="feedback empty">保存した単語はまだありません。</p>`;
    return;
  }
  progress.vocab.slice().reverse().forEach((item) => {
    const node = document.createElement("div");
    node.className = "vocab-item";
    node.innerHTML = `<strong>${escapeHtml(item.word)}</strong><span>${escapeHtml(item.example || "例文なし")}</span><br><small>misses: ${item.misses || 0}</small>`;
    container.appendChild(node);
  });
}

function saveVocabItem() {
  const word = $("#vocabWord").value.trim();
  const example = $("#vocabExample").value.trim();
  if (!word) return;
  progress.vocab.push({ word, example, misses: 0, created: todayKey() });
  $("#vocabWord").value = "";
  $("#vocabExample").value = "";
  saveProgress();
  markTaskProgress("vocabulary");
  recordActivity({ area: "vocabulary", correct: true, prompt: "My Vocabulary", answer: word, detail: example || "Saved word" });
  renderVocabList();
}

function showVocabQuiz() {
  if (!progress.vocab.length) {
    $("#vocabQuiz").className = "feedback warn";
    $("#vocabQuiz").textContent = "先に単語を保存してください。";
    return;
  }
  const sorted = progress.vocab.slice().sort((a, b) => (b.misses || 0) - (a.misses || 0));
  const item = sorted[0];
  $("#vocabQuiz").className = "feedback good";
  $("#vocabQuiz").textContent = `苦手単語: ${item.word} / 例文: ${item.example || "自分で例文を作ってみましょう。"}`;
}

function downloadCsv(filename, rows) {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportHistoryCsv() {
  downloadCsv("lingolift-history.csv", [["date", "time", "language", "level", "area", "correct", "prompt", "answer", "expected", "detail"]].concat(progress.events.map((e) => [e.date, e.time, e.language, e.level, e.area, e.correct, e.prompt, e.answer, e.expected, e.detail])));
}

function exportCorrectionsCsv() {
  downloadCsv("lingolift-corrections.csv", [["date", "language", "level", "prompt", "input", "feedback"]].concat(progress.corrections.map((e) => [e.date, e.language, e.level, e.prompt, e.input, e.feedback])));
}

function exportReviewCsv() {
  downloadCsv("lingolift-review.csv", [["due", "interval", "area", "prompt", "expected", "userAnswer", "detail"]].concat(progress.wrongQueue.map((e) => [e.due, e.interval, e.area, e.prompt, e.answer, e.userAnswer, e.detail])));
}

function exportBackupJson() {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `lingolift-backup-${todayKey()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importBackupJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      localStorage.setItem(storageKey, JSON.stringify({ ...defaultProgress(), ...data }));
      alert("バックアップを読み込みました。ページを再読み込みします。");
      location.reload();
    } catch {
      alert("JSONバックアップを読み込めませんでした。");
    }
  };
  reader.readAsText(file);
}

function resetLearningData() {
  if (!confirm("学習履歴、復習、単語帳、添削保存を削除します。よろしいですか？")) return;
  localStorage.removeItem(storageKey);
  localStorage.removeItem(continueKey);
  alert("学習データを削除しました。ページを再読み込みします。");
  location.reload();
}

function applyPlanMode() {
  state.isPro = false;
  localStorage.removeItem("lingolift_plan");
  document.body.classList.toggle("plan-pro", state.isPro);
  document.body.classList.toggle("plan-free", !state.isPro);
  state.usePuterAi = true;
  $("#usePuterAi").checked = false;
  $("#usePuterAi").title = "未チェックでもPuter AIを自動で試します。接続できない場合は内蔵AIに戻ります。";

  $$("#levelSelect option").forEach((option) => {
    option.disabled = !state.isPro && option.value !== "junior";
  });
  if (!state.isPro && state.level !== "junior") {
    state.level = "junior";
    $("#levelSelect").value = "junior";
    refreshLanguage();
  }

  const lockedModules = ["dashboard", "review", "vocab", "export"];
  $$(".nav-button").forEach((button) => {
    if (lockedModules.includes(button.dataset.module)) {
      button.classList.toggle("locked-nav", !state.isPro);
    }
  });

  $$(".pro-only").forEach((node) => node.classList.toggle("locked", !state.isPro));
}

function requirePro(moduleName) {
  const proOnly = ["dashboard", "review", "vocab", "export"];
  if (state.isPro || !proOnly.includes(moduleName)) return true;
  alert("この機能はPro版で利用できます。無料公開版では中学英語の練習のみ利用できます。");
  return false;
}

function renderCharts() {
  renderDailyChart();
  renderAccuracyChart();
  renderWeaknessTrend();
}

function renderDailyChart() {
  const entries = Object.entries(progress.days).slice(-7);
  const max = Math.max(1, ...entries.map(([, day]) => day.problems || 0));
  renderBars($("#dailyChart"), entries.map(([date, day]) => ({ label: date.slice(5), value: day.problems || 0, max })));
}

function renderAccuracyChart() {
  const entries = Object.entries(progress.days).slice(-7);
  renderBars($("#accuracyChart"), entries.map(([date, day]) => {
    const value = day.problems ? Math.round((day.correct / day.problems) * 100) : 0;
    return { label: date.slice(5), value, max: 100 };
  }));
}

function renderWeaknessTrend() {
  const values = ["grammar", "vocabulary", "listening", "speaking"].map((area) => ({ label: area.slice(0, 3), value: weaknessRatio(area), max: 100 }));
  renderBars($("#weaknessTrend"), values);
}

function renderBars(container, bars) {
  if (!container) return;
  container.innerHTML = "";
  bars.forEach((bar) => {
    const span = document.createElement("span");
    span.style.height = `${Math.max(6, Math.round((bar.value / bar.max) * 100))}%`;
    span.title = `${bar.label}: ${bar.value}`;
    container.appendChild(span);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

async function reviewWriting() {
  const input = $("#writingInput").value.trim();
  const feedback = $("#writingFeedback");
  if (!input) {
    feedback.className = "feedback warn";
    feedback.textContent = "まずは2〜5文で書いてみましょう。短くても十分に練習になります。";
    return;
  }

  feedback.className = "feedback empty";
  feedback.textContent = "AIが添削中です...";

  try {
    const aiText = await callAi([
      {
        role: "system",
        content: `You are a friendly language tutor for Japanese learners. Give concise feedback in Japanese. The learner is studying ${languageInstruction()} at ${state.level} level. Correct grammar, natural wording, vocabulary, and provide one improved version.`
      },
      {
        role: "user",
        content: `Prompt: ${$("#writingPrompt").textContent}\nLearner writing:\n${input}`
      }
    ]);
    feedback.className = "feedback good";
    feedback.innerHTML = `<strong>Puter AI 添削</strong><br>${aiText.replace(/\n/g, "<br>")}`;
    saveCorrection(input, aiText);
    recordActivity({ area: "grammar", correct: true, prompt: $("#writingPrompt").textContent, answer: input, detail: "Puter AI writing review" });
    return;
  } catch (error) {
    setAiStatus("内蔵AIで添削", false);
  }

  const words = input.split(/\s+/).filter(Boolean).length;
  const sentences = input.split(/[.!?。！？]+/).filter((part) => part.trim()).length;
  const suggestions = [];

  if (words < 18 && state.language === "english") suggestions.push("理由を because で1文足すと、説得力が出ます。");
  if (sentences < 2) suggestions.push("文を2つ以上に分けると、読みやすくなります。");
  if (!/[.!?。！？]$/.test(input)) suggestions.push("最後に句点やピリオドを付けて、文の終わりを明確にしましょう。");
  suggestions.push("次は同じ内容を声に出して読み、言いにくい箇所を短く直してみてください。");

  const cefr = words < 25 ? "A1-A2" : words < 70 ? "B1" : "B2+";
  const improved = buildImprovedExample(input);
  const savedFeedback = `CEFR目安: ${cefr}\n文法修正: 文末・語順・理由の追加を確認\n自然な表現: ${improved}\n理由: 読み手が状況と理由を追いやすくなるため`;
  feedback.className = "feedback good";
  feedback.innerHTML = `<strong>AIフィードバック</strong><br>CEFR目安: ${cefr}<br>内容は伝わっています。語数: ${words} / 文数: ${sentences}<br><strong>自然な言い換え例</strong><br>${improved}<br><strong>日本語で理由説明</strong><br>${suggestions.join("<br>")}`;
  saveCorrection(input, savedFeedback);
  recordActivity({ area: "grammar", correct: true, prompt: $("#writingPrompt").textContent, answer: input, detail: `Writing review ${cefr}` });
}

function buildImprovedExample(input) {
  if (state.language === "english") {
    return input.length < 80
      ? `${input.replace(/[.!?。！？]*$/, "")}. I want to explain this more clearly because it is important to me.`
      : "Your idea is clear. To make it more natural, add a topic sentence, one reason, and one concrete example.";
  }
  return "内容は伝わります。より自然にするには、短い主文、理由、具体例の順に整理して書いてみましょう。";
}

function saveCorrection(input, feedback) {
  lastWritingReview = { input, feedback };
  progress.corrections.push({
    date: todayKey(),
    language: state.language,
    level: state.level,
    prompt: $("#writingPrompt").textContent,
    input,
    feedback
  });
  if (progress.corrections.length > 500) progress.corrections.shift();
  saveProgress();
}

function setupSpeechRecognition() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    $("#startSpeech").disabled = true;
    $("#chatVoiceInput").disabled = true;
    $("#speechFeedback").textContent = "このブラウザは音声入力に対応していません。ChromeやEdgeで試してください。";
    return;
  }

  state.recognition = new Recognition();
  state.recognition.lang = current().speech;
  state.recognition.interimResults = true;
  state.recognition.continuous = false;

  state.recognition.onresult = (event) => {
    const text = Array.from(event.results)
      .map((result) => result[0].transcript)
      .join("");
    $("#speechResult").textContent = text;
    const latest = event.results[event.results.length - 1];
    if (!latest.isFinal) return;
    const model = $("#listeningText").textContent;
    const score = Math.round(similarity(normalize(text), normalize(model)) * 100);
    const correct = score >= 60;
    const rhythm = text.length > 25 ? "リズムは安定しています。強く読む語を1つ決めるとさらに自然です。" : "短めです。モデル文の最後まで言い切るとリズムが整います。";
    $("#speechFeedback").textContent = correct
      ? `正解です。文字起こし: ${text} / モデル文一致率: ${score}% / 発音・リズム: ${rhythm} 次の文章へ進みます。`
      : `もう一度挑戦しましょう。文字起こし: ${text} / モデル文一致率: ${score}% / 発音・リズム: ${rhythm}`;
    recordActivity({ area: "speaking", correct, prompt: model, answer: text, detail: `Speaking match ${score}%` });
    if (correct) window.setTimeout(nextListening, 900);
  };

  state.recognition.onerror = () => {
    $("#speechFeedback").textContent = "音声入力でエラーが出ました。マイク許可とブラウザ設定を確認してください。";
  };

  state.chatRecognition = new Recognition();
  state.chatRecognition.lang = current().speech;
  state.chatRecognition.interimResults = false;
  state.chatRecognition.continuous = false;

  state.chatRecognition.onresult = (event) => {
    const text = Array.from(event.results)
      .map((result) => result[0].transcript)
      .join("");
    $("#chatInput").value = text;
    $("#conversationHint").textContent = "音声を入力欄に入れました。内容を確認して送信してください。";
  };

  state.chatRecognition.onerror = () => {
    $("#conversationHint").textContent = "音声入力でエラーが出ました。マイク許可とブラウザ設定を確認してください。";
  };
}

function checkDictation() {
  const answer = current().dictation[state.dictationIndex % current().dictation.length];
  const input = normalize($("#dictationInput").value);
  const target = normalize(answer);
  const feedback = $("#dictationFeedback");

  if (!input) {
    feedback.className = "feedback warn";
    feedback.textContent = "聞こえた単語だけでも入力してみましょう。";
    return;
  }

  const score = Math.round(similarity(input, target) * 100);
  const analysis = dictationAnalysis(input, target);
  feedback.className = score >= 80 ? "feedback good" : "feedback warn";
  feedback.innerHTML = `<strong>${score}% match</strong><br>聞き取れた語: ${analysis.hitCount} / ${analysis.total}<br>ミスした語: ${analysis.missed.join(", ") || "なし"}<br>苦手音の傾向: ${analysis.soundHint}<br>正解: ${answer}<br>自分の答え: ${$("#dictationInput").value}`;
  recordActivity({ area: "listening", correct: score >= 80, prompt: answer, answer: $("#dictationInput").value, expected: answer, detail: `Dictation ${score}% missed: ${analysis.missed.join(" ")}` });
}

function dictationAnalysis(input, target) {
  const targetWords = target.includes(" ") ? target.split(/\s+/).filter(Boolean) : [...target].filter((char) => char.trim());
  const inputWords = new Set(input.includes(" ") ? input.split(/\s+/).filter(Boolean) : [...input].filter((char) => char.trim()));
  const missed = targetWords.filter((word) => !inputWords.has(word));
  const hitCount = targetWords.length - missed.length;
  const soundHint = missed.some((word) => /[rl]/i.test(word))
    ? "r / l を含む語を重点復習"
    : missed.some((word) => /th/i.test(word))
      ? "th 音を重点復習"
      : missed.length > 3
        ? "弱く短く発音される機能語を重点復習"
        : "大きな偏りはありません";
  return { hitCount, total: targetWords.length, missed: missed.slice(0, 8), soundHint };
}

function similarity(a, b) {
  if (!a.includes(" ") && !b.includes(" ")) {
    const aChars = new Set([...a].filter((char) => char.trim()));
    const bChars = new Set([...b].filter((char) => char.trim()));
    if (!aChars.size || !bChars.size) return 0;
    let charHits = 0;
    aChars.forEach((char) => {
      if (bChars.has(char)) charHits += 1;
    });
    return charHits / Math.max(aChars.size, bChars.size);
  }

  const aWords = new Set(a.split(/\s+/).filter(Boolean));
  const bWords = new Set(b.split(/\s+/).filter(Boolean));
  if (!aWords.size || !bWords.size) return 0;
  let hits = 0;
  aWords.forEach((word) => {
    if (bWords.has(word)) hits += 1;
  });
  return hits / Math.max(aWords.size, bWords.size);
}

function addMessage(role, text) {
  const node = document.createElement("div");
  node.className = `message ${role}`;
  node.textContent = text;
  $("#chatLog").appendChild(node);
  $("#chatLog").scrollTop = $("#chatLog").scrollHeight;
}

function aiReply(userText) {
  const replies = {
    english: [
      `Nice. You said: "${userText}" Try adding one detail with because.`,
      "Good answer. What happened next?",
      "That sounds natural. Can you say it again using a past tense verb?"
    ],
    spanish: [
      `Bien. Has escrito: "${userText}" Añade una razón con porque.`,
      "Muy bien. ¿Qué pasó después?",
      "Suena natural. Intenta usar una palabra nueva."
    ],
    chinese: [
      `很好。你说：“${userText}”。请用“因为”再说一个理由。`,
      "不错。接下来发生了什么？",
      "很自然。请试着用一个新词。"
    ],
    korean: [
      `좋아요. "${userText}"라고 말했어요. 왜 그런지 한 문장 더 말해 보세요.`,
      "잘했어요. 그다음에는 무슨 일이 있었어요?",
      "자연스러워요. 새 단어를 하나 넣어 다시 말해 보세요."
    ]
  };
  return pick(replies[state.language]);
}

async function getConversationReply(userText) {
  try {
    return await callAi([
      {
        role: "system",
        content: `You are a supportive conversation partner and language tutor. The learner is Japanese and is practicing ${languageInstruction()} at ${state.level} level. The current mode is ${state.chatMode}. If the mode is speaking, use short spoken-style sentences and include one pronunciation tip in Japanese. If the mode is writing, correct wording and include one concise writing tip in Japanese. Keep the conversation in the target language, add one short Japanese learning tip, and ask one follow-up question. Scenario: ${$("#scenario").textContent}`
      },
      {
        role: "user",
        content: userText
      }
    ]);
  } catch (error) {
    setAiStatus("内蔵AI", false);
    return aiReply(userText);
  }
}

function checkMicro() {
  const item = current().micro[state.microIndex % current().micro.length];
  const answer = normalize($("#microAnswer").value);
  const target = normalize(state.reviewAnswer || item.a);
  const feedback = $("#microFeedback");
  if (!answer) {
    feedback.className = "feedback warn";
    feedback.textContent = "まず答えを入れてみましょう。";
    return;
  }
  const ok = answer === target || answer.includes(target);
  feedback.className = ok ? "feedback good" : "feedback warn";
  feedback.textContent = ok ? `正解です。${item.tip || "復習完了です。"}` : `惜しいです。答えは「${state.reviewAnswer || item.a}」。${item.tip || "もう一度復習しましょう。"}`;
  recordActivity({ area: state.reviewAnswer ? "grammar" : areaFromMicroType(item.type), correct: ok, prompt: $("#microQuestion").textContent, answer: $("#microAnswer").value, expected: state.reviewAnswer || item.a, detail: item.tip || "Review practice" });
}

function areaFromMicroType(type) {
  const value = String(type).toLowerCase();
  if (value.includes("vocab") || value.includes("語彙") || value.includes("어휘") || value.includes("词")) return "vocabulary";
  if (value.includes("listening")) return "listening";
  if (value.includes("phrase") || value.includes("speaking") || value.includes("survival")) return "speaking";
  return "grammar";
}

function refreshLanguage() {
  const data = current();
  $("#dailyTitle").textContent = data.daily;
  setupSpeechRecognition();
  setDailyPlan();
  fillPrompt();
  state.listeningIndex = 0;
  setListening();
  state.readingIndex = 0;
  state.dictationIndex = 0;
  state.microIndex = 0;
  setReading();
  setDictation();
  setScenario();
  setMicro();
}

$$(".nav-button").forEach((button) => {
  button.addEventListener("click", () => {
    if (!button.dataset.module) return;
    const moduleName = button.dataset.module;
    if (!requirePro(moduleName)) return;
    switchModule(moduleName);
  });
});

$("#continueStudy").addEventListener("click", continueStudy);

$$("[data-module-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    const moduleName = button.dataset.moduleJump;
    if (!requirePro(moduleName)) return;
    switchModule(moduleName);
  });
});

$("#languageSelect").addEventListener("change", (event) => {
  state.language = event.target.value;
  refreshLanguage();
  saveStudyPosition();
});

$("#levelSelect").addEventListener("change", (event) => {
  state.level = event.target.value;
  $("#streakDays").textContent = event.target.value === "advanced" ? "21" : event.target.value === "intermediate" ? "14" : "7";
  refreshLanguage();
  saveStudyPosition();
});

$("#shufflePlan").addEventListener("click", () => {
  setDailyPlan();
  saveStudyPosition();
});
document.querySelector("[data-fill-prompt]").addEventListener("click", () => {
  fillPrompt();
  saveStudyPosition();
});
$("#reviewWriting").addEventListener("click", reviewWriting);
$("#clearWriting").addEventListener("click", () => {
  $("#writingInput").value = "";
  $("#writingFeedback").className = "feedback empty";
  $("#writingFeedback").textContent = "文章を書くと、構成・自然さ・語彙の観点でフィードバックします。";
});

$("#speakListening").addEventListener("click", () => {
  speak($("#listeningText").textContent);
});
$("#nextListening").addEventListener("click", nextListening);
$("#startSpeech").addEventListener("click", () => state.recognition && state.recognition.start());
$("#stopSpeech").addEventListener("click", () => state.recognition && state.recognition.stop());

$("#nextReading").addEventListener("click", () => {
  const data = current().readings[state.readingIndex % current().readings.length];
  recordActivity({ area: "vocabulary", correct: true, prompt: data.title, answer: "read", detail: data.passage });
  state.readingIndex += 1;
  setReading();
  saveStudyPosition();
});

$("#playDictation").addEventListener("click", () => speak(current().dictation[state.dictationIndex % current().dictation.length]));
$("#checkDictation").addEventListener("click", checkDictation);
$("#newDictation").addEventListener("click", () => {
  state.dictationIndex += 1;
  setDictation();
  saveStudyPosition();
});

$("#newScenario").addEventListener("click", () => {
  setScenario();
  saveStudyPosition();
});
$$(".mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".mode-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.chatMode = button.dataset.chatMode;
    const isSpeaking = state.chatMode === "speaking";
    $("#chatVoiceInput").style.display = isSpeaking ? "inline-block" : "none";
    $("#conversationHint").textContent = isSpeaking
      ? "音声で返答できます。認識後、内容を確認して送信してください。"
      : "入力欄に書いて送信します。";
    saveStudyPosition();
  });
});
$("#chatForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = $("#chatInput");
  const text = input.value.trim();
  if (!text) return;
  addMessage("user", text);
  input.value = "";
  addMessage("ai", "Thinking...");
  const pending = $("#chatLog .message.ai:last-child");
  pending.textContent = await getConversationReply(text);
  recordActivity({ area: state.chatMode === "speaking" ? "speaking" : "grammar", correct: true, prompt: $("#scenario").textContent, answer: text, detail: `AI Conversation ${state.chatMode}` });
  if (state.chatMode === "speaking") speak(pending.textContent);
  saveStudyPosition();
});

$("#chatVoiceInput").addEventListener("click", () => {
  if (!state.chatRecognition) {
    $("#conversationHint").textContent = "このブラウザは音声入力に対応していません。";
    return;
  }
  $("#conversationHint").textContent = "話してください。認識が終わると入力欄に入ります。";
  state.chatRecognition.start();
});

$("#testAi").addEventListener("click", async () => {
  state.usePuterAi = true;
  $("#usePuterAi").checked = false;
  setAiStatus("接続確認中", false);
  try {
    const text = await callAi("Reply in Japanese in one short sentence: AI language tutor is ready.");
    setAiStatus("Puter AI 接続済み", true);
    addMessage("ai", text);
  } catch (error) {
    setAiStatus("内蔵AI", false);
    addMessage("ai", "Puter AIに接続できませんでした。ログイン、ネットワーク、または利用枠を確認してください。内蔵AIで練習は続けられます。");
  }
});

$("#usePuterAi").addEventListener("change", () => {
  state.usePuterAi = true;
  $("#usePuterAi").checked = false;
  setAiStatus("AI接続可", false);
});

$("#newMicroTask").addEventListener("click", () => {
  state.microIndex += 1;
  setMicro();
  saveStudyPosition();
});
$("#checkMicro").addEventListener("click", checkMicro);
$("#revealMicro").addEventListener("click", () => {
  const item = current().micro[state.microIndex % current().micro.length];
  $("#microFeedback").className = "feedback good";
  $("#microFeedback").textContent = `答え: ${item.a}。${item.tip}`;
  recordActivity({ area: areaFromMicroType(item.type), correct: false, prompt: item.q, answer: "revealed", detail: item.tip });
});

refreshLanguage();
applyPlanMode();
$("#languageSelect").value = state.language;
$("#levelSelect").value = state.level;

$("#goalSelect").addEventListener("change", (event) => {
  progress.settings.goalMinutes = Number(event.target.value);
  saveProgress();
  updateDashboard();
});

$("#purposeSelect").addEventListener("change", (event) => {
  progress.settings.purpose = event.target.value;
  saveProgress();
  updateDashboard();
});

$("#courseSelect").addEventListener("change", (event) => {
  progress.settings.course = event.target.value;
  saveProgress();
  updateDashboard();
});

$("#resetTodayGoal").addEventListener("click", updateDashboard);
$("#startTimer").addEventListener("click", startStudyTimer);
$("#pauseTimer").addEventListener("click", pauseStudyTimer);
$("#stopTimer").addEventListener("click", stopStudyTimer);
$("#loadReview").addEventListener("click", renderReviewLists);
$("#saveVocab").addEventListener("click", saveVocabItem);
$("#newVocabQuiz").addEventListener("click", showVocabQuiz);
$("#exportHistory").addEventListener("click", exportHistoryCsv);
$("#exportCorrections").addEventListener("click", exportCorrectionsCsv);
$("#exportReview").addEventListener("click", exportReviewCsv);
$("#exportBackup").addEventListener("click", exportBackupJson);
$("#importBackup").addEventListener("change", importBackupJson);
$("#resetData").addEventListener("click", resetLearningData);

["#writingInput", "#dictationInput", "#microAnswer", "#chatInput"].forEach((selector) => {
  const element = $(selector);
  if (element) element.addEventListener("input", saveStudyPosition);
});

window.addEventListener("beforeunload", saveStudyPosition);

window.addEventListener("load", () => {
  window.setTimeout(() => {
    setAiStatus(window.puter?.ai?.chat ? "AI接続可" : "内蔵AI", false);
    applyPlanMode();
    updateDashboard();
  }, 800);
});

window.setInterval(updateDashboard, 30000);
