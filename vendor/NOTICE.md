# 同梱している第三者のファイル

## @mediapipe/tasks-vision 1.3.0（Apache-2.0）

- 取得元: https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-1.3.0.tgz
- npm registry の integrity: `sha512-o6WLaHNBATRfbPJxK/gtsE8qpl4FWyyXNnDBERwRWymZ7Ep+/IcDdvj9hq0OYxotTgW1g8c2HCPRJwkFRVD1qA==`
- ライセンス全文: vendor/mediapipe/LICENSE
- 同梱したのは SIMD 版の wasm だけ。Chrome 116 以降は SIMD に対応している

## face_landmarker.task（float16 v1、Apache-2.0）

- 取得元: https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task

## 各ファイルの SHA-256

```
3fafd86d571630b39ca04db9b4c86e78b08cee5aade8896f67e6adc806c058f6  mediapipe/vision_bundle.mjs
63ccda62678e13d5070d638e067406717c299a6e72936979d7c6efc4ae9c272d  mediapipe/wasm/vision_wasm_internal.js
c17c385bfc0000852dacf350f92c19a0e4bc353c2e17d96a866259bc9f68fe8e  mediapipe/wasm/vision_wasm_internal.wasm
64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff  models/face_landmarker.task
```

取得元のファイルと同じ内容であることは、取得元から改めて落として `shasum -a 256` を比べれば確認できる。
