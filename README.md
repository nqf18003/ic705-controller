# IC-705 USB/Bluetooth コントローラー (for CW)

**▶ 使う（公開ページ）: https://nqf18003.github.io/ic705-controller/**

**⬇ ダウンロード（パソコン用 zip。オフラインで使用可）: https://github.com/nqf18003/ic705-controller/releases/latest**

> パソコンと Android の USB・Bluetooth、iPad（Bluefy）の Bluetooth で、実機での動作を確認しています。
> 送信（CW の文章など）もできるページなので、使うときはご注意ください。

[English is below](#ic-705-usbbluetooth-controller-for-cw)

Icom IC-705 に USB か Bluetooth でつなぎ、ブラウザーから操作するシンプルなウェブページです。USB 版と Bluetooth 版を 1 つにまとめました。

## 使えるもの
- パソコンの Chrome・Edge、Android の Chrome
- iPad は [Bluefy](https://apps.apple.com/app/id1492822055)（Web Bluetooth 対応ブラウザー）で使えます（Bluetooth 接続のみ）。周波数・各種設定の切り替え、CW の定型文送信を実機で確認しました。iPhone の Bluefy は未確認です。
- Firefox・Safari では使えません。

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

**⬇ Download (zip for PC, works offline): https://github.com/nqf18003/ic705-controller/releases/latest**

> Tested with a real IC-705 over USB and Bluetooth on a PC and on Android, and over Bluetooth on iPad (Bluefy).
> This page can make the radio transmit (CW messages etc.), so please be careful.

A simple web page to control the Icom IC-705 over USB or Bluetooth from Chrome/Edge on a PC or Chrome on Android
(Firefox and Safari are not supported).
On iPad, it works with the [Bluefy](https://apps.apple.com/app/id1492822055) browser (Bluetooth only). Frequency and settings control and sending CW messages were tested with a real IC-705. Bluefy on iPhone is untested.
Select "USB" or "Bluetooth" from the list and press "Connect". See "First-time setup" on the page. "Demo" works without a radio.

The page only sends CI-V commands to the radio. Nothing is sent to any other service; settings stay in your browser.
This is a personal project and is not affiliated with Icom. Use at your own risk.

## References
The Bluetooth (BLE) connection procedure is based on the public [SatHunter](https://github.com/brills/SatHunter) and [K7MDL2 IC-705-BLE-Serial-Example](https://github.com/K7MDL2/IC-705-BLE-Serial-Example) projects. No code from them is included.

## License
MIT License ([LICENSE](LICENSE))
