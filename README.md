# 원작이 낫다던데?

한국 콘텐츠의 OSMU 전개 양상 — 매체별 추이와 댓글을 중심으로

- 메인 사이트: `index.html` (작품 성단 지도 · 작품 행성계)
- 질문 상자: `question/index.html`

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 전체 화면을 맡는 껍데기. `app.html`을 띄움 |
| `app.html` | 메인 사이트 화면과 동작 |
| `data.json` | 작품·매체·댓글 자료 |
| `img/nw/` | 매체 썸네일 |
| `question/index.html` | 질문 상자 화면, 질문과 답, 크레딧 |
| `question/img/` | 답 화면 그림 (`img/slot/01~45.jpg`을 바꾸면 자동 표시) |
| `question/clips/` | 화면 조작법 영상 |

## 메모

- LG webOS 브라우저(스탠바이미 등)에서는 자동으로 절전 모드(초당 30장)로 돕니다. 다른 기기에서는 `app.html?lite`로 확인할 수 있습니다.
- 다른 성단(일본·미국·폴란드)은 숨겨 두었습니다. `app.html`의 `SHOW_GAL=false`와 `class="galWrap off"`를 바꾸면 다시 보입니다.
- 질문 상자의 안내 음성은 기기에 들어 있는 한국어 음성으로 답변을 읽습니다. `question/audio/<질문 코드>.m4a`를 넣으면 그 파일이 먼저 재생됩니다. 질문별 영상은 `question/videos/<질문 코드>.mp4`를 넣으면 재생됩니다.
