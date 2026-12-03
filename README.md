# ENGLISH QUEST WORLD — PWA 1.1.0

## GitHub Pages 公開
1. GitHubで Public リポジトリ `english-quest-world` を作成。
2. ZIPを展開し、**中身の全ファイル**をリポジトリの直下へアップロード（ZIP自体やフォルダごとではない）。
3. Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save。
4. Pagesに表示される公開HTTPS URLをChromeで開く。
5. Chromeのメニューから「アプリをインストール」または「ホーム画面に追加」。アプリ内の設定にもインストールボタンあり。iPhoneではSafariの共有→ホーム画面に追加。

## セーブ
学習結果・レベル・所持金・装備・設定などは自動保存。設定で手動保存と保存時刻確認、JSON書き出し・読み込みが可能。LocalStorageの既存キーを維持し、予備キーおよびIndexedDBへの複製を追加。保存領域はブラウザのオリジン単位。同じURL・ブラウザの利用を推奨。別端末、別URL、サイトデータ削除に備えJSONを保管してください。クラウド同期は未実装。途中の問題画面そのものは再開しませんが、確定済み学習結果は保存されます。

## 更新
同じリポジトリのファイルを置き換え、URLを維持。Service WorkerのCACHE名を更新すると新しいアプリ資産を配信できます。セーブキーは変更しないこと。

## オフライン
初回オンライン読み込みとService Workerの登録が必要です。画面用CSSを同梱しています。外部フォント・Tone.js・音声認識・読み上げの一部は通信または端末機能に依存します。
