# 同梱している第三者のファイル

## @mediapipe/tasks-vision 1.5.0（Apache-2.0）

- 取得元: https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-1.5.0.tgz
- npm registry の integrity: `sha512-xO/MMBsBGxJAdFMWOh4B95tPC4sP1p7qIYL3M3Is69r/h7/Vc0dfYAj4+MQRXQDG8TwwPzflgldiH/2FGrX6EQ==`
- ライセンス全文: vendor/mediapipe/LICENSE
- 同梱したのは SIMD 版の wasm だけ。Chrome 116 以降は SIMD に対応している

## face_landmarker.task（float16 v1、Apache-2.0）

- 取得元: https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task

## 各ファイルの SHA-256

```
841243fae6e875aabc14ee1578edb8ca3eb718aaa2914685dedb9ad198a5e43e  mediapipe/vision_bundle.mjs
67b4ad679449712b3711f2979a580f893980e05e6ccec74c89149094387ed8b4  mediapipe/wasm/vision_wasm_internal.js
19a52123f13011bc106556d5c40f5deda922e01220ebb9acca9b2c7292bd0122  mediapipe/wasm/vision_wasm_internal.wasm
64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff  models/face_landmarker.task
```

取得元のファイルと同じ内容であることは、取得元から改めて落として `shasum -a 256` を比べれば確認できる。
