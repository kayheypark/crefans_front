# 익명 질문함 — 디자인 폴리싱 인계 (2026-12-08)

다른 세션에서 **디자인만 다듬기** 위한 인계 문서다. 기능·API는 완성되어 개발 서버(www-dev)에 배포됐고, 운영에는 배포하지 않았다.

## 1. 기능 한 줄
NGL·Peing 방식의 익명 질문함. 누구나(비회원 포함) 크리에이터 프로필에서 익명으로 질문한다. 크리에이터는 스튜디오에서 답하거나 삭제하고, **답한 질문만** 프로필에 공개된다. 서버는 질문자 정보(회원 ID·IP)를 저장하지 않는다.

## 2. 현재 화면 (이 폴더의 jpg, 모바일 430px 기준)
| 파일 | 화면 |
|---|---|
| 1-profile-question-tab.jpg | 프로필 '질문' 탭 — 질문 입력 카드 |
| 2-profile-typing.jpg | 입력 중(글자 수 표시, 보내기 버튼 활성) |
| 3-profile-sent-and-answered.jpg | 보낸 뒤 안내 문구 + 답변한 질문 목록(질문 굵게, 답변은 연한 파란 박스) |
| 4-studio-menu.jpg | 스튜디오 메뉴 '구독자 관리 > 익명 질문' |
| 5-studio-pending.jpg | 스튜디오 질문함 '답변 전 N' 탭 |
| 6-studio-answering.jpg | 답변 입력 |
| 7-studio-after-answer.jpg | 답변하면 '답변 전' 목록에서 빠짐 |
| 8-studio-delete-confirm.jpg | 삭제 확인창 |
| 9-studio-answered-tab.jpg | '답변함' 탭(답변 수정 가능) |

## 3. 수정할 파일 (디자인은 프론트만)
- `components/crefans/CreatorQuestions.tsx` — `ProfileQuestions`(프로필), `StudioQuestionsPage`(스튜디오) 둘 다 여기 있다.
- `components/crefans/creator-questions.module.css` — 이 기능 전용 스타일. 색은 기존 `--cf-color-*` 토큰만 사용.
- 연결부(필요할 때만): `components/crefans/CreatorPages.tsx`(프로필 탭 목록 `['질문',null]`, 목업 미리보기에서는 숨김), `components/crefans/studio/StudioShell.tsx`(메뉴 항목), `components/service/StudioRouter.tsx`(화면 연결), `app/service/studio/[[...screen]]/page.tsx`(허용 경로 `questions` — 빠지면 404).
- 같은 톤의 참고 화면: 스튜디오 댓글 관리 `components/crefans/studio/CommunityPages.tsx` + `community.module.css`.

## 4. 바꾸면 안 되는 것 (기능 계약)
- API 경로·필드: `POST/GET /creators/{id}/questions`, `GET /studio/questions?status=pending|answered`, `POST /studio/questions/{id}/answer`, `DELETE /studio/questions/{id}`. 응답 항목: `id, body, answer, answeredAt, createdAt`, 스튜디오는 `pending` 수 추가.
- 길이 제한: 질문 300자, 답변 1000자(서버도 검사).
- 문구 의미: "누가 보냈는지 크리에이터에게 알려지지 않아요. 답변한 질문만 공개돼요."는 개인정보·익명성 약속이므로 뜻을 바꾸지 말 것(표현 다듬기는 가능).
- 삭제는 확인창을 거친다(되돌릴 수 없음 안내 유지).
- 테스트 `tests/creator-questions.test.cjs`가 위 연결부·API 호출 문자열을 정규식으로 검사한다. 구조를 바꾸면 테스트도 같이 고칠 것.

## 5. 보이는 다듬을 거리 (기능 담당이 본 것, 결정은 디자인 세션)
- 프로필 입력 카드가 화면을 크게 차지함(textarea 3줄 + 안내 + 버튼). 접힌 상태 → 눌러서 펼치기 등 고려.
- 안내 문구가 모바일에서 "요." 한 글자만 줄바꿈됨(3번 화면).
- 답변 카드에 크리에이터 아바타·이름이 없어 "누가 답했는지" 시각적으로 약함.
- '질문' 탭에 개수 배지가 없음(피드·미디어는 있음).
- 스튜디오: 모든 질문 카드에 큰 답변 입력칸이 항상 펼쳐져 있어 길어짐. '답변 전' 숫자가 '답변함' 탭으로 가면 사라짐.
- 빈 상태: 프로필 "아직 답변한 질문이 없어요", 스튜디오 "새 질문이 없어요"가 일러스트 없이 텍스트만.
- 질문 보낸 뒤 안내가 카드 안 파란 글씨뿐(스낵바/토스트로 바꿀지).

## 6. 로컬에서 띄우는 법 (스튜디오는 로그인 필요)
1. 서버: `crefans_server-hourly-dev`에서 `npm run build` 후 `set -a; . .local/platform.env; set +a; CREFANS_E2E=true node dist/src/platform/main.js` (3001, 로컬 DB 127.0.0.1:3307).
2. 프론트: `crefans_front-hourly-dev`에서 `npx next dev -p 3010`. `/api/v1`은 `PLATFORM_API_ORIGIN`(기본 127.0.0.1:3001)로 프록시된다.
   - 주의: 이 작업본의 `node_modules`는 `../crefans_front/node_modules` 심볼릭 링크이고 `posthog-js`, `@portone/browser-sdk`가 없어 페이지가 500 난다. 2026-12-08 촬영 때는 별도 폴더에 두 패키지를 설치해 임시 링크했다가 지웠다.
3. 테스트 데이터: 로컬 DB에 `members`+`creators` 한 쌍과 `creator_questions` 몇 건을 만든다(서버 `tests/platform-creator-questions.integration.test.cjs`의 before 참고). 로그인은 그 테스트 계정으로. 끝나면 지운다.
4. 개발 DB(www-dev)에는 크리에이터가 0명이라 화면 확인용 계정이 없다.

## 7. 관련 기록
- 서버 구현·검증: `crefans_server` `PROGRESS.md` 2026-12-08 "익명 질문함", `src/platform/creator-questions.ts`.
- 프론트: `PROGRESS.md` 2026-12-08 "익명 질문함".
- 커밋: server 725d9af(기능), front 232e342e(기능)·062dcd09(404 수정).
- 미구현(기능 범위 밖): 신고·차단, 금칙어 필터, 질문함 끄기, 새 질문 알림.
