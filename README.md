# IC-705 USB/Bluetooth コントローラー (for CW)

**▶ 使う（公開ページ）: https://nqf18003.github.io/ic705-controller/**

> **試験中です。実機での確認はまだ終わっていません。** 送信（CW の文章など）もできるページなので、試すときはご注意ください。
> 実機で確かめてある版は [USB 版](https://nqf18003.github.io/ic705-usb-controller/) と [Bluetooth 版](https://nqf18003.github.io/ic705-bt-controller/) です。

[English is below](#ic-705-usbbluetooth-controller-for-cw)

Icom IC-705 に USB か Bluetooth でつなぎ、ブラウザーから操作するシンプルなウェブページです。USB 版と Bluetooth 版を 1 つにまとめました。

## 使えるもの
- パソコンの Chrome・Edge、Android の Chrome
- Firefox・Safari・iPhone・iPad では使えません。

## できること
- 周波数の表示・コピー、つまみで周波数を合わせる、ダイヤルロック、バンドの切り替え
- RIT・ΔTX、CW（スピード・キーの種類・ブレークイン・モールスの文章。本当に電波が出ます）
- 送信出力、モード・フィルター、受信（P.AMP・NOTCH・NB・NR）

## 接続方法
リストから「USB」か「Bluetooth」を選択して「接続」を押します。初回はページの「初回接続の手順」を参照してください。
「デモ」は無線機なしで動作します。

## データの扱い
- 通信先は無線機（CI-V）だけです。外部サービスへの送信はありません。
- 定型文・表示設定・Bluetooth のクライアント ID は、ブラウザーの localStorage に保存します。
  USB 版・Bluetooth 版の設定は、初回に引き継ぎます。

個人が作ったもので、Icom とは関係ありません。使うときは自己責任でお願いします。

## 参考にしたもの
Bluetooth（BLE）の接続手順は、公開されている [SatHunter](https://github.com/brills/SatHunter) と [K7MDL2 の IC-705-BLE-Serial-Example](https://github.com/K7MDL2/IC-705-BLE-Serial-Example) を参考にしました。コードは含んでいません。

## ライセンス
MIT License（[LICENSE](LICENSE)）

---

# IC-705 USB/Bluetooth Controller (for CW)

**▶ Open the page: https://nqf18003.github.io/ic705-controller/**

> **Under test. It has not been verified with a real radio yet.** This page can make the radio transmit (CW messages etc.), so please be careful.
> Versions verified with a real radio: [USB](https://nqf18003.github.io/ic705-usb-controller/) and [Bluetooth](https://nqf18003.github.io/ic705-bt-controller/).

A simple web page to control the Icom IC-705 over USB or Bluetooth from Chrome/Edge on a PC or Chrome on Android
(Firefox, Safari, iPhone and iPad are not supported).
Select "USB" or "Bluetooth" from the list and press "Connect". See "First-time setup" on the page. "Demo" works without a radio.

The page only sends CI-V commands to the radio. Nothing is sent to any other service; settings stay in your browser.
This is a personal project and is not affiliated with Icom. Use at your own risk.

## References
The Bluetooth (BLE) connection procedure is based on the public [SatHunter](https://github.com/brills/SatHunter) and [K7MDL2 IC-705-BLE-Serial-Example](https://github.com/K7MDL2/IC-705-BLE-Serial-Example) projects. No code from them is included.

## License
MIT License ([LICENSE](LICENSE))
