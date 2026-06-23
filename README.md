# LingoLift AI

ブラウザだけで動く言語学習AIアプリです。

このフォルダはGitHub公開用です。無料版は教材数と一部機能を抑え、Pro版では学習履歴、弱点分析、復習、バックアップ、可視化、コース進捗などを開放する構成にしています。

## exeで起動する

- `LingoLiftAI-fixed.exe` をダブルクリックします。
- 黒い画面が開き、ローカルサーバーが起動します。
- 自動で `http://127.0.0.1:8000/` がブラウザで開きます。
- アプリを使っている間は、黒い画面を閉じないでください。
- 終了するときは、黒い画面を閉じるか `Ctrl + C` を押してください。
- このexeは同じフォルダ内の `server.js`、`index.html`、`app.js`、`styles.css` を使います。exeだけを別の場所へ移動しないでください。
- Node.js が必要です。このPCでは `C:\Program Files\nodejs\node.exe` が見つかっています。
- 古い `LingoLiftAI.exe` が開いたままの場合は、先に黒い画面を閉じてから修正版を起動してください。

## AI連携

- `https://js.puter.com/v2/` から Puter.js を読み込みます。
- Puter.js が利用できる場合、ライティング添削とAI会話は `puter.ai.chat()` を使います。
- 未ログイン、通信不可、利用枠制限などでAI接続できない場合は、内蔵の練習AIロジックに自動で戻ります。
- APIキーはHTMLやJavaScriptに保存していません。
- Puter AIはチェックを入れなくても自動で接続を試します。
- 接続できない場合は、内蔵の練習AIロジックに自動で戻ります。
- 「AI確認」を押すと、Puter AIの接続確認ができます。

## 主な機能

- 英語、スペイン語、中国語、韓国語の切り替え
- ライティング添削
- リスニング読み上げ
- Listening / Speaking の文章は「次の文章」で更新できます。
- Speakingは正解すると自動で次の文章に進みます。手動では「次の文章」で進めます。
- スピーキング音声入力
- 文法、単語、読解、音読練習
- ディクテーション
- AI会話
- AI Conversation は「ライティングで会話」と「スピーキングで会話」を切り替えできます。
- 隙間時間の5分練習
- 左メニュー最下部の `Continue / 再開` から、最後に中断した学習位置へ戻れます。

## 教材追加

- 英語のListening / Speaking、Dictation、Grammar / Vocabulary教材を大幅に追加しました。
- 英語の読解教材は、時制、助動詞、疑問文、否定文、冠詞、名詞、前置詞、比較、動名詞、不定詞、関係詞、接続詞、仮定法、受け身、間接話法、句動詞、メール表現、意見文、要約、雑誌読解まで広く回せます。
- スペイン語、中国語、韓国語も音読、ディクテーション、短時間練習の教材を追加しました。
- AIライティング添削のお題を、Basic、Grammar、Vocabulary、Email、Conversation、Opinion、Summary、Reflection、Advanced、Test Prep、Creative まで拡張しました。
- Dictationは基礎文、日常会話、メール、要約、発音練習、応用構文まで増やしました。
- 隙間時間トレーニングは、基礎文法、語彙、定型表現、ライティング、リスニング、応用問題まで増やしました。
- 中国語や韓国語のディクテーションは、スペース区切りではなく文字単位でも採点できるようにしました。
- Beginner / Intermediate / Advanced の選択に応じて、教材の難易度と内容が切り替わります。
- 無料版は `Junior High / 中学英語` のみ利用でき、各要素の生成教材数を約50問に抑えています。
- Pro版では `Junior High / 中学英語`、Beginner、Intermediate、Advanced をすべて利用できます。
- Pro版では各言語・各レベルごとに、Writing、Listening / Speaking、Reading、Dictation、AI Conversation、5-Minute Practice をそれぞれ2500件ずつ生成します。
- Beginnerは短く正確な基礎文、Intermediateは理由・例・要約・実用表現、Advancedは抽象表現・論証・文体・ニュアンスまで扱います。
- 5-Minute Practice は固定文だけでなく、5つのテーマで出題されます。
- 英語では、Grammar Basics / Daily Vocabulary / Survival Phrase / Word Order / Mini Paraphrase から始まり、Intermediateでは Collocation や Situation Response、Advancedでは Nuance Grammar、Academic Vocabulary、Register Shift、Argument Builder、Precision Paraphrase に発展します。

## Pro機能

- GitHub公開版ではPro有効化機能を入れていません。
- Pro版を販売する場合は、別配布ファイルまたはサーバー側の購入者認証で管理してください。
- ブラウザの `localStorage` に学習履歴を保存します。
- 今日やった問題数、正解数、学習時間、連続学習日数をDashboardで確認できます。
- 学習時間は手動タイマーで記録します。Dashboardの「学習開始」「休憩」「終了」を使います。
- 今日の達成率は時間だけではなく、本日のタスクに対して正解・完了した項目数で増えます。
- 文法、語彙、リスニング、スピーキングの弱点をミス率で表示します。
- 間違えた問題は1日後、3日後、7日後の復習キューに入ります。
- Review画面から苦手問題を5-Minute Practiceへ再出題できます。
- Writing添削結果を保存し、CSVで出力できます。
- 内蔵Writing添削ではCEFR目安、自然な言い換え例、改善理由を表示します。
- Speakingでは文字起こし、モデル文一致率、発音・リズムの簡易評価を表示します。
- Dictationでは聞き取れた語数、ミスした語、苦手音の傾向を表示します。
- Beginner / Intermediate / Advancedの30日コース、英語面接、旅行英会話、ビジネス英語コースを選べます。
- 1日5分、15分、30分の学習目標と、試験対策・旅行準備などの目的を設定できます。
- マイ単語帳に単語と例文を保存し、苦手単語から復習できます。
- 学習履歴、添削結果、復習リストをCSVでエクスポートできます。
- JSONバックアップとインポートで、別PCへの移行に使えるデータ出力ができます。
- 日別学習数、正答率、弱点推移を簡易グラフで確認できます。
- 学習データ削除ボタンで、localStorageの記録をリセットできます。
- 中断位置、問題番号、書きかけの入力内容はブラウザのlocalStorageに自動保存されます。

## Pro版ドキュメント

- Pro版の詳しい案内は `PRO_README.md` を確認してください。
- 利用規約・免責は `TERMS.md` を確認してください。

## 注意

音声入力はブラウザの対応状況に依存します。ChromeまたはEdgeでの利用がおすすめです。

## Puterの画面が白い場合

- Puterのポップアップを閉じます。
- `start-local-server.bat` をダブルクリックします。
- 表示された黒い画面は閉じずに残します。
- `LingoLift AI is running at http://localhost:8000` と出れば起動成功です。
- ChromeまたはEdgeで `http://localhost:8000` を開きます。
- アプリはチェックなしでもPuter AIへの接続を自動で試します。
- 必要に応じて「AI確認」を押します。
- Puterのログインまたは認証画面が表示されたら、案内に従ってログインします。
- 認証後、もう一度「AI確認」を押します。
- それでも白い場合はポップアップを閉じてください。接続できない場合でも内蔵AIで使えます。
