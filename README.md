# Tan Phat & Hong Ngoc - Wedding Invitation Website (v15)

## Moi nhat trong ban v15
- Da them thu muc `image/` de ban bo anh vao voi ten tu `1` den `10`.
- Website tu dong nhan cac anh `image/1..10` voi cac duoi: `jpg`, `jpeg`, `png`, `webp`.
- Da them section **cuon chieu / thu quyen anh** phong cach co trang Trung Hoa de show 10 anh nhu mot truong quyen dien anh co phong.
- Story va Gallery cung tu dong uu tien lay anh tu thu muc `image/`.
- Neu thieu anh, website se tu fallback ve `assets/images/couple-main.png`.
- Da bo sung hieu ung **rung nhe / lung linh / chuyen dong** cho rong, phuong, long ma va thien ma o hai ben.
- Fix lai bug JS gay loi cho mo rem.

## Cach bo anh
Bo anh vao thu muc:
- `image/1.jpg`
- `image/2.jpg`
- ...
- `image/10.jpg`

Hoac co the la:
- `image/1.png`
- `image/2.webp`
- `image/3.jpeg`

Khong can dong bo cung mot duoi file. Website se tu tim file phu hop.

## Ghi chu
- Story section uu tien anh 1 -> 4
- Gallery section uu tien anh 5 -> 8
- Cuon chieu anh su dung toan bo anh 1 -> 10
- Neu ban muon dep nhat, nen dung anh cung ti le va chat luong tot

## Cach dung
1. Giai nen file zip.
2. Them nhac vao `assets/music/wedding-song.mp3`.
3. Them anh vao thu muc `image/`.
4. Mo `index.html` de chay local hoac deploy online.

## Wedding Film V5.2 — website video (December 2026)

The Royal Vertical V5.2 wedding video is embedded **after the Album section and before Event** in [`demo/index.html`](demo/index.html), under the nav label **Phim cưới**. Direct Pages link: https://trinhtanphat.github.io/wedding_tan_phat_hong_ngoc/demo/#film . MP4: [`assets/videos/phat-ngoc-royal-wedding-v52.mp4`](assets/videos/phat-ngoc-royal-wedding-v52.mp4), 40 seconds at 1080×1920, with separate JPEG poster. The section uses `demo/film-v52.css` and `demo/film-v52.js` (background invitation audio pauses when the video starts; no autoplay and video is lazy-loaded with preload=none). Run `node tools/verify-film-v52.mjs` before publishing. Video source: approved Wedding Film Studio V5.2 demo using the existing couple portrait and wedding song. This remains a one-photo preview, not the official full wedding film. Only this specific MP4/poster was copied from the private film repository; its remaining sources and unreleased movies stay private.
