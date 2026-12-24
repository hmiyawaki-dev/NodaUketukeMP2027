// ==========================================
// 来場者向け待合確認画面の設定
// ==========================================
window.APP_CONFIG = {
  // Firebase Realtime Database のURL（末尾スラッシュなし）
  FIREBASE_DB_URL: 'https://あなたのプロジェクトID-default-rtdb.asia-southeast1.firebasedatabase.app',

  // GASの Code.gs に設定した HASH_SALT と完全に同じ文字列
  HASH_SALT: 'noda-consultation-2027-salt',

  // 事前回答アンケート（Googleフォーム）の回答者用URL
  SURVEY_FORM_URL: 'https://docs.google.com/forms/d/e/1FAIpQLSceP9rBZl02umGu5tcmQW0ixLd0e7HUTT2oMRH1E-mQSfCKPw/viewform?usp=dialog',



  // 相談完了・取消後に表示する学校ホームページのURL（空欄 '' にするとボタン非表示）
  SCHOOL_HP_URL: 'https://kobenoda-h.ed.jp/'
};
