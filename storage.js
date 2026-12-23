// 前のページ（Bluetooth 版 ic705bt.・USB 版 ic705usb.）の設定を、初めて開いたときに 1 回だけこのページ（ic705ctrl.）へ写す。
// 両方にあれば Bluetooth 版を使い、無いもの（空のもの）は USB 版から取る（2026-12-23 ユーザーと決めた）。前のページの設定は消さない。
// 同じアドレス（nqf18003.github.io）で公開しているので読める。i18n.js が言語を読む前に動かすため、いちばん先に読み込む。
// Bluetooth の端末番号（ic705bt.clientId）は写さず、同じ名前のまま共通で使う（app.js の clientId）。
'use strict';
(() => {
  try {
    if (localStorage.getItem('ic705ctrl.migrated')) return;
    for (const k of ['lang', 'cols', 'hidden', 'stacks', 'cwmsg', 'cwtext', 'baud']) {
      if (localStorage.getItem('ic705ctrl.' + k) !== null) continue;
      const v = localStorage.getItem('ic705bt.' + k) || localStorage.getItem('ic705usb.' + k);
      if (v) localStorage.setItem('ic705ctrl.' + k, v);
    }
    localStorage.setItem('ic705ctrl.migrated', '1');
  } catch (e) { /* 保存できなくても動く */ }
})();
