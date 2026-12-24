// ==========================================
// 来場者向け待合確認画面の設定
// ==========================================
window.APP_CONFIG = {
  // Firebase Realtime Database のURL（末尾スラッシュなし）
  FIREBASE_DB_URL: 'https://uketuke2027-default-rtdb.asia-southeast1.firebasedatabase.app',

  // GASの Code.gs に設定した HASH_SALT と完全に同じ文字列
  HASH_SALT: 'noda-consultation-2027-salt',

  // 事前回答アンケート（Googleフォーム）の回答者用URL
  SURVEY_FORM_URL: 'https://docs.google.com/forms/d/e/1FAIpQLSceP9rBZl02umGu5tcmQW0ixLd0e7HUTT2oMRH1E-mQSfCKPw/viewform?usp=dialog',
  SURVEY_ENTRY_EMAIL: 'entry.598013838', // 確認した値（標準収集なら 'emailAddress'）

  // 受付取消（Googleフォーム）の設定
  // フォームの「事前入力したURLを取得」で確認したURLと各entry番号を記入
  CANCEL_FORM_URL: 'https://docs.google.com/forms/d/e/1FAIpQLSes-gfDMbTzGOoVJ__7YckoGfSSqSSIHRO5InrTvRE1PIIF1Q/viewform?usp=preview',
  CANCEL_ENTRY_EMAIL:  'entry.1823421000', // メールアドレス欄のentry番号（未設定なら空欄 '' でも可）
  CANCEL_ENTRY_NUMBER: 'entry.1852114827', // 受付番号欄のentry番号（未設定なら空欄 '' でも可）

  // 相談完了・取消後に表示する学校ホームページのURL（空欄 '' にするとボタン非表示）
  SCHOOL_HP_URL: 'https://kobenoda-h.ed.jp/'
};
