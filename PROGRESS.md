## 2026-12-07 아시아 밈 첫 여성 의상 (진행 중)
- 사용자 요청: 코스프레에 아시아 밈 분류 신설, 참고 사진 두 장의 동일 의상 1세트, 개발만 배포. 여성·Seedream 최대 5회(재시도 포함) 명시 승인.
- 합격: 카테고리/카드 노출, 여성 선택과 남성 거부, 서버 참조 디코드/해시, 원본 포즈 유지 1차 여성 모델+서로 다른 가상 성인 2명 육안 검증 후 승인 등록, 컴파일 실제 선택/폴백, dev 통합·개발 배포 소스와 HTTP 응답 확인. 운영 제외.
- 기준 front origin/prod a2627ac2 / server origin/prod e06455d, 별도 feat/asia-meme 작업본. 기본 작업본의 기존 미커밋 변경 보존.
- ID a80e17, asia-meme-mint-stockings. 블랙 하트넥 튜브톱·쇼츠/민트 허벅지 스타킹/검정 뾰족코 힐/은색 목걸이. 인물 사진 공급사 전송 없음, 의상 설명으로 서비스용 마네킹 신규 제작. 포즈·소파 배경은 추가 안 함.
- 일반 복식 자체 제작 카테고리: 일반(general) 활성 상태를 상속하고 게임/애니 상업이용 제한 메타 대상에서 제외. 별도 프랜차이즈 계약 체결로 기록하지 않음.
- 01:50 KST 검증: front `node --test tests/asia-meme-costume.test.cjs tests/costume-license-lock.test.cjs tests/ai-photo-costume-desktop.test.cjs` 13/13, `npx tsc --noEmit`·`npm run build`·`npm run check:presets` 종료0. server `npx prisma generate && npm run build` 종료0, asia-meme+costume-licenses 3/3. 각 성별 거부 조건을 임시 제거하면 신규 테스트 종료1, 복원 후 통과(대조). 초기 공유 node_modules는 프론트 의존성 누락/서버 Prisma 스키마 불일치로 타입 검사 실패 → 별도 npm ci/서버 Prisma generate 후 해결.
- 컴파일된 server 모듈: 여성은 마네킹 SHA-256 `4c96f395e7e2f9a12190af973c087bc2fa71ec58536da8a4dbed89e343917fe5`, 남성 거부, 여성/남성/미지정 모두 승인 1차 모델 없음(null) 확인. 프론트 카드와 서버 마네킹은 동일 960×1280 WebP.
- Seedream `dola-seedream-5-5-261028` 5/5회 HTTP200, 960×1280 마네킹2 + 1024×1280 베이스1·두 얼굴2. 영수증/원본/결과 `.local/asia-meme/`(서버 작업본), 후보 `.local/ai-photo-composite-candidates/a80e17-*`. 실존 참고 인물은 전송 안 함.
- 원본 대조: 하트넥/허리 틈/쇼츠/민트 상단 밴드·시스루/검정 힐·붉은 밑창/은색 펜던트 재현. 첫 마네킹의 불필요한 팔찌·살색 허리 틈 수정. 원본 사진은 옆/앉은 자세라 등·잠금장치·굽 높이는 확정 못 함. 포즈·소파는 미등록.
- **1차 모델 승인 보류/매핑 미완료**: 베이스 자체는 옷·자세 유지, jiwoo와 moka 재사용 결과에서 갈색/분홍 머리→검정·베이스 얼굴 영향. 얼굴·머리 보존 실패로 approve 미실행, 기존 approved.json 불변. 두 테스트 원본은 상반신이라 하의/신발 재사용은 미검증. 후보는 선택 경로 밖, 개발에는 마네킹 폴백만 배포한다. 호출 한도 소진, 추가 과금 없음.
- 비용 근거(2026-12-07 확인): https://docs.byteplus.com/en/docs/modelark/model-pricing?redirect=1 Seedream5.5 입력 장당 $0.008·이 크기 출력 $0.020. 총 출력5/입력7 → 공개 단가 합계 **$0.156**(실제 청구서/환율 미조회).
- `npm run check:docs` 종료1: 기존 리뷰 출처 누락/PROGRESS 링크/생성 계약 stale. 잘못된 기본 server 경로도 포함되어 CREFANS_SERVER_DIR를 현 작업본으로 지정해 재검사 예정. 현 작업본 지정 재검사도 종료1(API 설명 누락·생성 계약 stale). 문서 전체 정합성 통과로 보고하지 않음. 서버 승인 레지스트리·등록기 기존 테스트 15/15 통과.
- 다음: dev 통합·개발 배포/응답 확인. 추가 생성은 별도 예산 필요.

- 통합: prod/dev의 기존 AI동영상 제외·독립 이력 때문에 전체 merge 충돌이 많아 취소, 기존 작업 방식대로 이번 기능 커밋만 cherry-pick. 충돌은 dev 원문 보존+이번 의상 줄만 삽입.

## 2026-11-30 초세기 도전 하루 5회·공유 시 +3 운영 배포

- 사용자 "운영에도 배포하라". 서버 prod 4d0f763(origin·github 일치) → devbox-release api timing-attempts-1130 12:33 KST OK, 이어서 프론트 prod 364720d(cde75f5+제목 수정 364720d) → front timing-attempts-1130 12:36 KST OK. 둘 다 뒷정리 완료.
- 확인: 배포 이미지에 서버 ai-photo-timing(TIMING_SHARE_MAX)·프론트 "오늘 도전 끝" 포함, 운영 /service/try 200, 쿠키 없는 hearts 요청은 GUEST_SESSION_REQUIRED. 운영 데이터에 테스트 비회원을 만들지 않으려고 운영 실측(차감·공유 +3)은 미실행(개발에서 실측). 운영 카카오 키는 기존 그대로.
- 미결 유지: 카카오 운영정책상 보상형 공유 허용 여부 직접 확인, 약관·처리방침 문구는 사용자 수기 개정.

## 2026-11-30 초세기 도전 화면 단계별 캡처·추가 안내 제목 수정·개발 카카오 공유 확인

- 개발 화면 캡처(iPhone 13, 비회원): 게임 선택 → 남은 도전 5/5 → 첫 도전 후 4/5 → 5번 소진(오늘 도전 끝·공유 안내) → 결과 공유 창 → 공유 후 추가 안내. 실제 서버: 세션·하트 게임·timing-status/start/stop(5→0 차감 확인). 대역: AI 생성 작업은 브라우저에서 붙잡았다가 샘플 원본을 결과로 응답(유료 생성 없음), /media/result-shares와 timing-share 응답은 샘플이 진짜 AI 결과가 아니라 대역. 스크립트 scratchpad timing-shots/shots.cjs(세션 임시 폴더).
- 수정: 추가 안내 제목 "초세기 도전 3번이 추가됐어요"가 모바일에서 잘려 "도전 3번 추가!"로 줄이고 본문에 "초세기 도전이 늘었어요" 추가. dev ae2e2e5 → deploy-dev front 실패0(20261130-122344.log), 기능 브랜치 feat/timing-daily-attempts에도 364720d로 반영(운영 승격 시 포함).
- 개발 카카오 공유: 결과 공유 창에서 카카오톡 버튼 활성('준비하지 못했어요' 안내 없음), PC에서 누르면 accounts.kakao.com 로그인 → sharer.kakao.com/picker 로 이어지는 새 창 확인(테스트 앱 키). 카카오 로그인 후 실제 메시지 전송은 미실행.

## 2026-11-30 아케이드 초세기 도전 하루 5회 + 공유 시 3회 추가 (개발만 배포)

- 사용자 요청: 초세기 도전 하루 5회, 공유하면 3회씩 추가, 주변 코드 분석 후 업계 표준 추천 시나리오로 개발에만 배포. 카톡 공유 개발 테스트 키 제공.
- 추천 시나리오(적용): ① 도전 횟수는 서버가 셈(행위자=회원 id 또는 비회원 쿠키 id, 보상일 오전 9시 KST 초기화). 클라 숫자는 표시용. ② timing-start 때 1회 차감, 진행 중 중복 start는 차감 안 함, 6번째는 429 TIMING_ATTEMPTS. ③ 공유 보너스: 본인 완료 AI 사진의 공유 완료(기기 공유 시트 완료·링크 복사·카카오 선택창 열림)를 신고하면 +3. 공유는 증명할 수 없으므로 신뢰 대신 상한: 하루 3번(최대 5+9=14회)·같은 사진은 하루 1번. ④ 기존 보상(정확히 10.00초 → 5장, 하루 1회, 비회원은 네트워크 상한)은 그대로. 도전 횟수는 시도 빈도만 제한.
- 서버(crefans_server): ai-photo-timing.ts TIMING_DAILY_ATTEMPTS=5·TIMING_SHARE_ATTEMPTS=3·TIMING_SHARE_MAX=3, timingAttempts/timingShareBonus(auth_rate_buckets 일일 키, lockHeartUser 트랜잭션, 감사 ai-photo.timing_share_bonus). 하트 API(회원 studio·비회원 guest)에 action timing-status·timing-share(mediaId). openapi enum 갱신. 기능 4d0f763(기준 prod 783c036) → dev 028b5dd.
- 프론트(crefans_front): 게임 시작 시 timing-status 조회, start마다 낙관적 차감 후 서버 값으로 보정, 소진 시 버튼 "오늘 도전 끝"·"결과 사진을 공유하면 3번 더"(보너스 소진 시 "내일 오전 9시"), 결과 공유 완료 시 timing-share 호출·"초세기 도전 3번이 추가됐어요" 안내(비회원 이용권 안내가 먼저). 편집기 하단 공유(ManagementPages)도 조용히 적립. 기능 cde75f5(기준 prod 80151a5) → dev cfd2f88.
- 개발 카카오: devbox ~/crefans-dev/.env KAKAO_JS_KEY(테스트 앱 JS 키, 저장소 미커밋) + compose.yml frontend build args NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY. 백업 compose.yml/.env .bak-kakao-20261130. 개발 번들에 키 포함 확인. 카카오 개발자 콘솔에 www-dev.crefans.com 웹 도메인 등록은 사용자 확인 필요(미확인).
- 검증: 서버 tests/ai-photo-timing-reward.test.cjs 13/13(원래 코드 6 실패), 프론트 tests/ai-photo-timing-attempts.test.cjs 4/4(원래 코드 3 실패), game-flow 1/1(timing-status 순서 반영), timing-game 7/7·heart-game 3/3, typecheck 0. deploy-dev server 115109·front 115215 실패0. 개발 실측(비회원 Playwright): status 5/5 → start 1~5 남은 4..0 → 6번째 TIMING_ATTEMPTS, 없는 사진 공유 TIMING_SHARE_NOT_FOUND. 실제 공유로 +3 적립은 유료 생성이 필요해 단위 테스트로만 확인. 서버 MySQL 통합 테스트(ai-photo-timing-mysql.cjs) 미실행.
- 미확인/결정 필요: 카카오 운영정책에서 보상형 공유 허용 여부(2026-11-30 검색으로 명시 조항 확인 못함, https://developers.kakao.com/terms/ko/site-policies-20231115 직접 확인 필요). 메타 App Development Guidelines는 플랫폼에 해가 없으면 공유 보상 허용(https://developers.facebook.com/docs/development/terms-and-policies/app-dev-guidelines/). 약관·처리방침 문구 반영은 사용자 수기 개정 사안. 운영 배포 미실시.

## 2026-11-30 라이선스 확인 중 의상 이용 차단 + 안내 알림 (운영 배포 완료)

- 사용자 요청: 라이선스 확인 중 카테고리/프리셋 클릭 시 "현재 라이선스 확인 중이며 이용이 불가합니다" 안내와 함께 실제로 사용 불가, 크리스마스·일반 의상 권유 간단 알림. 기준은 서버 /guest/costume-licenses(운영 christmas·general, 개발 DB는 빈 목록이라 개발에선 전 카테고리 잠김).
- useCostumeLicenseOptions → {options,isLocked}: 목록 로드 후 서명 목록 밖만 잠금(조회 실패 시 아무것도 잠그지 않음). 새 CostumeLicenseAlert(닫기 / 크리스마스 의상 보기). AiPhotoDialog: 카테고리 변경·의상 선택·랜딩 인계(handoff)·생성(generate) 시작 시 잠긴 의상이면 알림 후 중단. AiPhotoLanding 프리셋 브라우저: 카테고리 변경·의상 선택 차단, 기본 카테고리 nikke→christmas. 서버 생성 API 차단은 미구현(프론트 차단).
- 기능 80151a5(기준 prod 1b047a5), dev a9713f8 → deploy-dev 실패0(20261130-111556.log). prod 80151a5 origin·github 일치, devbox-release front license-lock-1130 11:21 KST OK.
- 검증: tests/costume-license-lock.test.cjs 4/4(원래 훅으로 되돌리면 2건 실패), typecheck 0. ai-photo-landing 5번 테스트는 기본 카테고리 변경으로 모더니아→산타걸로 수정. 관련 15개 테스트 파일 결과 prod 원본과 동일(기존 실패 유지, ai-photo-churn-fixes·guest-watermark는 원본에서도 멈춤). 운영 Playwright(iPhone 13, 크리스마스 랜딩): 기본 크리스마스, 블루 아카이브 선택 시 알림·카테고리 유지, '아스나' 검색 후 클릭 시 알림·미선택, 크리스마스 의상 보기로 닫힘, 산타걸 선택·만들기 안내 정상. 편집기(AiPhotoDialog) 실제 화면 확인은 미실행.

## 2026-11-30 홍보용 짧은 유입 링크 /go/<코드> (운영 배포 완료)

- 사용자 요청 "유입 링크 숏 링크로 만들어서 잘 올려야": app/go/[code]/route.ts 고정 매핑, 302·no-store·noindex, 대소문자 무시, 모르는 코드는 /service/landing-ai-image-generation(utm 없음). xmas → /service/landing-ai-image-generation/christmas?utm_source=instagram&utm_medium=social&utm_campaign=christmas_carousel&utm_content=caption. 새 홍보 링크는 이 표에 코드를 추가.
- 주의: Next route.ts는 GET/HEAD 등 규정 이름 외 export 불가 → 처음 SHORT_LINKS export로 개발 빌드 실패(tsc --noEmit은 통과, next build만 검사). 수정 후 통과.
- 기능 df2e2e2+1b047a5(기준 prod 93e174f), dev 3a101a9+9ee8c86 → deploy-dev 실패0(20261130-095847.log). prod 1b047a5 origin·github 일치, devbox-release front go-links-1130 10:05 KST OK. 운영 curl: /go/xmas 302→위 주소, 최종 200; /go/zzz 302→AI 랜딩. tests/go-short-links.test.cjs 2/2, 매핑 제거 시 실패(대조).
- 인스타 11/30 크리스마스 캐러셀 캡션의 긴 URL을 crefans.com/go/xmas로 수정(비즈니스 스위트 'Your post has been edited').

## 2026-11-30 하트 게임: 사진 완성 시 30개 전이라도 종료 (운영 배포 완료)

- 사용자 제보(캡처: 하트 18개, '사진이 준비됐어요. 이번 게임을 마치면 보여드릴게요'): 하트 게임은 30개를 채울 때까지 onGameActive(true)를 유지해 결과가 붙잡혔음. AiPhotoWaiting에서 generating=false(사진 준비)면 하트 게임을 끝냄: 생성 중단·onGameActive(false)·클릭/빈칸 감점 무시·'사진이 완성됐어요! 하트 N개를 모았어요' 표시. 10초 맞추기는 변경 없음.
- 기능 93e174f(기준 prod 2cdff60), dev f156995 → deploy-dev 실패0(20261130-094005.log). prod 93e174f origin·github 일치, devbox-release front heart-end-1130 --allow-prod-only 09:45 KST OK, 뒷정리 OK, 배포 이미지 정적 번들에 새 문구 확인.
- 검증: 새 테스트(30개 미만에서 사진 준비 시 active=false·조각 0·감점 없음) 포함 heart/game-flow/timing 11/11, 원본 코드로 되돌리면 새 테스트 실패, typecheck 0. 실제 생성으로 화면 확인은 미실행(유료 생성).

## 2026-11-30 라이선스 확인 중 안내로 의상 분류·페이지네이션 세로 정렬 어긋남 수정 (운영 배포 완료)

- 사용자 제보(모바일 캡처): 블루 아카이브 선택 시 아래 '라이선스 확인 중'이 왼쪽 묶음 높이를 늘려 오른쪽 페이지네이션과 세로 중앙이 다름. ai-photo.module.css에서 .costumeCategoryBar 안의 상태 small을 선택칸 아래 absolute로 두고, 상태가 있을 때만 줄에 padding-bottom 20px 확보(편집기·체험·랜딩 공통 클래스).
- 기능 2cdff60(기준 prod c5736b2), dev 251c0fe → deploy-dev 실패0(20261130-090842.log). prod 2cdff60 origin·github 일치, devbox-release front license-align-1130 --allow-prod-only 09:14 KST OK, 뒷정리 OK.
- 검증(Playwright iPhone 13, 크리스마스 랜딩 블루 아카이브 선택): 선택칸·페이지네이션 중앙 차이 운영 수정 전 9.7px → 개발·운영 수정 후 0px. 상태 문구 하단 371px < 첫 카드 382px로 겹침 없음. 편집기·체험 화면 실측은 미실행(같은 CSS 클래스).

## 2026-11-30 푸터 AI 사진 편집 → 크리스마스 랜딩, 기존 랜딩 안내 후 이동 (운영 배포 완료)

- 사용자 요청: 푸터·사이드바 공용 링크(ServiceLinks 'AI 사진 편집')를 /service/landing-ai-image-generation/christmas로. 기존 /service/landing-ai-image-generation은 ChristmasLandingNotice가 안내 2.5초 후 쿼리(utm 등) 유지해 location.replace, '바로 이동하기' 제공. 기존 페이지 메타데이터·JSON-LD·sitemap·내부 링크(/service/landing 302, /s 공유, LandingPage 등)는 그대로 두어 안내를 거쳐 이동(SEO 정리는 미결).
- 기능 7d66667(기준 prod a39a79f). dev ee49d42(cherry-pick) → deploy-dev.sh front 실패0(deploy-logs/20261130-085409.log). prod는 다른 세션 배포 a4f8103 위에 병합 c5736b2, devbox-release front xmas-redirect-1130 --allow-prod-only(prod 전용 변경은 이미 운영 중인 a4f8103분) 09:00 KST OK, 복구본 수거·finalize OK.
- 검증: 새 테스트 3/3, 대조(쿼리 제거·링크 원복) 2건 실패, typecheck 0, crefans-account 4건 실패는 수정 전 prod와 동일. 개발·운영 모바일 Playwright: 안내 표시→약 2.7~2.9초 후 christmas?utm_source=qa_check… 이동, 푸터 링크 christmas 확인. 운영 확인 시 qa_check utm 방문 1건이 분석에 남음.
- 주의: 실수로 github prod에 7d66667이 먼저 fast-forward 푸시됨(당시 github prod가 뒤처져 있어 손실 없음), 이후 c5736b2로 origin·github 일치.

## 2026-11-28 언어 변경 간단 확인 모달·개발 전용
## 2026-11-28 가입 이탈 분석 구조

- 기존 signup_view/completed 사이의 단계/인증요청/가입요청 공백 보완. 화면 단계·고정 blockers·요청 성공/실패·시간구간 추가. API 성공만 완료로 인정, 가입 녹화 제외·개인정보 전송 금지 유지. 초기 퍼널24h/빠른관측30m는 분석권장값, 관찰중/완료/미완료 구분. docs/signup-funnel.md에 수집계약·대시보드6종·실수신 확인절차와 공식근거(11/28) 기록.
- 합격: 실제 SignupPage 단계/실패이벤트, 원문/민감값 배제 대조검사, 분석오류가 가입에 영향없음, 기존 가입검사·타입 통과. 기준 prod ce7ef22, feat/signup-funnel. 개발만 반영, 동영상 운영금지 유지. 다음: 검사/개발 통합. 외부 PostHog 대시보드 생성/실수신 검증·과거원인 분석 미실행.
## 2026-11-28 사진·워터마크 확대 흐림 수정

- 원인확인: lib/analytics/posthog.ts inlineReplayImage가 동의한비회원사진을720px JPEG로 live img.src에도대입. 확대이미지도축소본을선택해워터마크까지흐림. 생성설정만검사했던이전범위부족. ReplaySafePhoto picture/source로 live원본선택, source는ph-no-capture로기록제외·기존img축소본만녹화. 미리보기/마스크/결과/확대/생성전확인에적용. 개발만배포.
- 합격: 녹화대역src전환후실제currentSrc/자연크기1728×3072유지, 기존img대조720재현, 타입/관련검사·개발소스일치. 근거11/28 MDN picture https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture 및 PostHog blocking https://posthog.com/docs/session-replay/privacy. 실제PostHog수신/재생은미검증. 다음:대조·개발배포.
## 2026-11-28 앱전환 생성 복구 클라이언트
- 긴POST응답대신회원/비회원동일작업접수→상태조회. 통신오류는결과조회재시도, 접수응답유실은같은UUID만재요청. document hidden때대기/복귀후조회. sessionStorage에작업UUID·sourceId·시각만24h기억하여같은원본재시도시기존영수증복구(자동탭재생성/편집기전체상태복원아님). 운영미배포.
- 합격:조회연결유실후POST1회·접수유실동일UUID·이전영수증조회만·hidden조회0/복귀완료·API실패표시·타입검사. 기준prod ce7ef22. 다음:검사/개발통합배포, 서버선행배포필수.
## 2026-11-28 안전검사 차단 안내 원인 단정 제거
- 반복캡처 사용자 요청에 따라 UNSAFE_INPUT을 사진문제로단정하던문구제거. 개발에만있던AI재편집단정도같이대체. 사진/요청공동검사 차단·원인분리확인불가·요청/사진변경대안으로안내통일. 기존원본복귀버튼/차감안내/안전검사동작유지. 개발만반영.
- 합격: 기존단정문구없음/공동검사안내표시·diff문구만, 개발배포소스확인. 다음:타입/개발통합배포.
## 2026-11-28 게시 안내 버튼 부담 완화
- 사용자 요청: 게시 안내 모달의 게시글 작성하기를 게시도 생각이 있어요로변경. 문구1곳만, 작성화면이동동작유지·자동게시없음. 개발만반영. 합격: 정확한버튼문구/핸들러불변·배포파일일치. 다음:diff확인·개발통합배포.

## 2026-11-28 사진 편집 운영 선별 배포

- 사용자 요청: 언어 버튼을 누르면 현재 입력 내용을 선택 언어로 바꿀지 확인하고 원본으로 복원 가능함을 안내. 취소/변경하기. 원본 복원 버튼은 기존 즉시복원 동작 유지.
- 합격 조건: 언어 클릭 시 API0회/문장유지,4언어별안내, 취소/닫기 API0, 확인시 선택언어로1회만호출, 중복/늦은응답/복원 회귀. 기존portal Dialog/Action으로 단순모달을 추가하고 disabled/닫힘시 확인상태 해제. 기준 origin/prod8b2e6a9, feat/prompt-translation-confirm. 기존 지시대로 dev만배포/운영불변.
- 다음: 단위·편집기 검사, dev통합/브라우저 확인 후 개발배포. 증거 `.local/translation-confirm`.

## 2026-11-28 커스텀 프롬프트 제목 오른쪽 언어·원본 복원

- 사용자 요청 순서: 원본→일본어→중국어→영어→한국어. 언어 선택을 textarea 아래에서 제목 오른쪽 공간으로 이동. 모바일은 제목/안내를 고정하고 오른쪽 영역만 가로 스크롤, PC는 한 줄. 이전 SVG 국기 유지(제목행에서16×12px).
- TextAreaField의 선택적 labelAction 슬롯은 label/tooltip과 형제이며 버튼을 HTML label에 넣지 않는다. AiPhotoPromptTools renderPrompt로 같은 상태에서 제목행과 입력을 렌더링. 원본은 성공 번역 전 문장, 연속번역 시 최초 원문, 직접 수정 후 재번역은 새 원문을 보존. 복원은API없이 적용하며 진행중 번역의 늦은 응답은 무효화. 입력이 비면 이전 원문 상태를 지움.
- 합격 조건:5버튼 순서/제목 같은행·입력상단/모바일overflow와마지막버튼접근·SVG보존, 원문복원/지연응답/번역·회원보관 회귀, label 버튼중첩없음. 기준 origin/prod8b2e6a9, feat/prompt-title-languages. 기존 지시에 따라 dev만배포·운영불변. 다음: 테스트/개발통합/브라우저검증. 증거 `.local/title-languages`.

## 2026-11-28 언어 버튼 ‘로 변경’ 문구 삭제·개발 전용

- 사용자 요청: 언어 버튼은 국기 이미지+일본어/중국어/한국어/영어만 표시. 완료안내 문구/번역동작은 유지. 진행 중에도 언어이름은 고정하고 기존 aria-busy/disabled로 상태를 표시.
- 기준 origin/prod8b2e6a9, style/prompt-language-labels. 합격 조건: 네버튼의 접근성/표시이름이 언어만이고 SVG·한줄배치 유지. 기존 테스트의 버튼 선택 이름만 맞춰 회귀 확인. 직전 지시대로 개발에만 배포, 운영미변경. 다음: dev통합/배포·실제텍스트 확인. 증거 `.local/language-labels`.

## 2026-11-28 프롬프트 국기 이모지→SVG 이미지·개발 전용

- 사용자 요청: 국가 버튼의 이모지를 업계에서 사용하는 이미지로 대체. 공식 단일 업계표준이라고 단정하지 않으며 널리 사용되는 lipis/flag-icons의 공식 v7.3.2 4:3 SVG4개(JP/CN/KR/US)를 채택. MIT LICENSE를 public/flags에 동봉, 공식 https://github.com/lipis/flag-icons 및 해당태그 LICENSE를2026-11-28 확인. 출처/HTTP/SHA는 `.local/flag-images/sources.json`.
- 외부CDN 의존 없이 자체 제공,20×15px 동일크기,alt빈값/aria-hidden으로 접근성 언어이름 유지. 기존 미국/일본/중국/한국 대응과 한줄 스와이프 유지. 기준 origin/prod8b2e6a9 기능브랜치, 이전 사용자 지시에 따라 dev만 배포하고 운영미변경.
- 합격 조건: 국기 이모지 제거·4개 SVG 정상로드/국가대응/20×15/동일행·모바일 스와이프·영어변환 보존, 라이선스/출처 기록. 다음: 테스트/통합dev 배포·실제 개발사이트 검증. 증거 `.local/flag-images`.

## 2026-11-28 신도시 코스튬 쿠팡 검색어 수정

- 사용자 지정 검색어 ‘동탄 미시룩’. ca7e53의 표시명/프롬프트/이미지/순서는 유지하고 파트너스 링크와 링크 미등록시 검색어만 변경. 기준 origin/prod8b2e6a9, fix/newtown-coupang-query.
- 쿠팡 파트너스의 기존 로그인 간편링크 화면에서 검색URL q=동탄%20미시룩 입력→생성 결과 https://link.coupang.com/a/i2A3OJJ3jE 확인. 기존링크 i0wiN8Yy28 대체. 구매/결제/외부메시지 없음.
- 합격 조건: 카탈로그 표시 신도시 코스튬 유지, 실제 제공 링크 새파트너스URL/affiliate=true, fallback query 정확히 동탄 미시룩. 기존 전체 매핑 검사. 사용자 직전 개발전용 배포 지시를 유지해 dev에만 반영, 운영미변경. 다음: 검증·개발배포. 증거 `.local/newtown-query`.

## 2026-11-28 프롬프트 국가 버튼 한 줄 스와이프·개발 전용 배포 진행

- 사용자 요청: 2열 언어 버튼을 한 줄 가로 스와이프 목록으로 변경하고 개발에만 배포. 기준 origin/prod8b2e6a9, feat/prompt-language-swipe. 운영 변경 금지.
- 합격 조건:390px에서4개 버튼이 줄바꿈 없이 한 줄, 행만 가로스크롤되어 마지막 영어버튼에 도달·클릭 가능, 페이지 가로넘침 없음, 국기/번역 동작 유지. PC도 한 줄 유지. native overflow 사용, 별도 제스처/상태코드 추가 없음.
- 검증/다음: 브라우저 좌표·스크롤·영어 번역 및 타입 확인 후 dev통합·개발 프론트 배포. 증거 `.local/language-swipe`. 운영 prod와 운영 컨테이너 불변 확인 예정.
## 2026-11-28 NEW 프리셋 안내 문구 제거

- 요청: NEW 관련 새 프리셋을 찾아보세요 문구 제거. 편집 모달/체험 화면의 같은 안내 두 곳만 삭제하며 배지·정렬·카테고리 순서 유지. 개발만 배포.
- 합격 조건: 두 렌더 경로 문구 없음, diff가 안내 삭제만 포함, 타입 검사 통과. 기준 origin/prod, feat/remove-new-preset-hint. 다음: 개발 통합·배포 및 소스 검증.
## 2026-11-28 의상 분류 오른쪽 페이지네이션

- 게임·103종 등 분류/개수 문구를 편집·체험에서 제거하고 그 자리에 기존 의상 페이지네이션 이동. 공통 Wardrobe가 전달받은 분류 선택기와 페이지네이션을 한 행에 렌더링. 빈 검색도 선택기 유지. 개발만 배포.
- 합격 조건: 선택기와 페이지네이션 같은행, 개수 문구 없음, 다음/이전/선택페이지 초기화·검색 회귀 유지, 모바일 너비 내 배치. 기준 origin/prod. 다음: 타입·관련 테스트와 개발 화면 확인.
## 2026-11-28 블러 여백 밝기 낮춤

- 사용자 요청: 블러 배경을 더 어둡게. editPhotoBackdrop에 brightness(.45)만 추가, 전경 원본 filter 없음 유지. 개발만 반영. 합격: 배경 blur20px/brightness0.45·전경 필터없음, 배포소스 일치. 다음: diff 확인·개발 배포/화면 검증.

## 2026-11-28 편집 사진 블러 레터박스

- 현재 사진 미리보기와 마스크 편집 여백에 같은 src의 장식 이미지를 cover/blur20px로 표시. 선명한 전경 contain·비율·좌표 유지, 배경은 접근성/포인터 제외. 기준 origin/prod, 개발만 반영.
- 합격 조건: 전경과 배경 src 동일, 배경 blur/cover·전경 선명, 편집/확대 버튼 유지, 사진변경 동기화. 완료: feature 1375c1f, dev 4762f9440faaa99b7b3a185e2db5f20a34214406 개발 배포 종료0/스모크 실패0. feature/dev 타입검사·diff 검사 종료0. 배포 소스3개 SHA-256 일치. 실제 개발 브라우저에서 동일src·배경blur20px/cover/pointer-events:none·전경contain/filter:none/로드 완료 확인. 캡처에서 흐린 양옆·선명한 원본 확인 및 확대 보기 정상. 마스크는 현재 숨겨진 옷 세부지정이라 소스 검증만, 실사진 업로드/생성 미실행. check:docs 기존 참조/API설명 누락 등 종료1. 증거 `.local/blur-letterbox/verification.json`, 원격로그 `deploy-logs/20261128-161504.log`. 운영 미배포. 다음: 추가 요청 대기.

## 2026-11-28 결과 보관 시 편집 유실·소품 제거 시 자세 변경 수정·로컬 검증

- 기준 origin/prod fac3bb2, fix/result-save-prompt-scope. 합격 조건: 실제 ContentEditor 안에서 결과 보관 버튼/Enter 저장 시 게시물 submit·페이지 이동0, 입력/결과 유지, 보관 성공/실패 정확히 표시. 계속 보정의 소스는 직전 결과이며 이전 프리셋 지시가 남지 않을 것.
- 원인: AiPhotoSaveToLibrary의 form이 게시물 form 안에 있고 React submit 전파도 미차단. 프롬프트 보관함처럼 body portal로 분리하고 submit 전파 차단. 서버의 기본pose분류는 총 제거 요청에도 무조건 자세 변경 지시가 붙으므로 명시 요청일 때만 변경하도록 보정.
- 검증 결과: 타입 검사 종료0, 보관 컴포넌트5건·생성결과 저장/계속 보정2건 통과. 실제 ContentEditor Chromium390px 버튼 저장·1280px Enter 저장 모두 중첩form 없음, 게시물submit0, URL/제목/본문/결과선택 유지. 운영 기준3049 대조 검사에서는 보관 후 페이지가 초기화되어 제목/본문 빈 값으로 재현(검사 종료1). 공급사/보관함은 preview 대역이며 운영 쓰기 없음.
- check:docs는 기존 누락 설명/깨진 과거 참조/증거 만료로 종료1. 전체 문서 검사 통과 주장 없음. 실행·시각·기준·SHA와 캡처는 `.local/result-fix/verification.json`. 실제 사용자 원본/결과로 생성 품질 확인은 미실행. 다음: 운영 배포 요청 시 서버와 함께 반영. 운영 미배포.


## 2026-11-26 게시물 검색 노출 운영 배포·뒷정리 실패 원인

- 운영 배포: API 566c818(06:27Z)·프론트 60ad399(06:30Z), 서버 먼저. 실측: sitemap 게시물 22·사진 28, 체험 '수줍은 코스프레 무드'·일반회원·크리에이터 글 index, '야호/♡' noindex, 서버 HTML 대체본문·사진 확인. 공개 피드 20건 모두 searchIndexable true.
- 뒷정리 실패 원인(확인됨): 오늘 프론트 배포 3건(replayfix·cosplayhome·postseo)의 --checks 스크립트가 `sudo docker exec -i`를 써서, `bash -s`로 넘긴 원격 배포 스크립트의 나머지 줄(`$B/deployed` 기록·OK 출력)을 표준입력으로 먹음. 교체·검사는 끝났지만 deployed 표시가 없어 post.sh 복구본수거의 `tar ... deployed`가 실패. 운영에 /opt/crefans-backup-front-{replayfix,cosplayhome,postseo}-20261126(.env만)과 이전 front 이미지 2개(cosplayhome, post-title-category)가 남음. 운영 디스크 33%.
- 교훈: 릴리스 --checks 안에서 stdin을 읽는 명령(docker exec -i, ssh, cat 등) 금지. 재발 방지(원격 스크립트 끝 표시 확인) 미적용.
- 정리 완료(사용자 승인 "정리 진행", 06:48Z): postseo 백업에 deployed 표시(실제 교체 시각 06:30:23Z)를 쓰고 post.sh 재실행 → 복구본 devbox 보관·이전 이미지(cosplayhome, post-title-category) 삭제·백업 폴더 삭제. cosplayhome·replayfix 백업(.env)은 devbox ~/crefans-recovery/20261126/<tag>-front 에 tar+SHA256 검증(운영 원본과 해시 일치) 후 운영 사본 삭제. 운영 front 이미지는 postseo 1개, 디스크 30%. 이전부터 남은 front-nolanding-20261122·front-xpixel-20261121 등 다른 백업 폴더는 미처리.

## 2026-11-26 게시물 검색 노출(색인·사이트맵·서버 HTML)

- 사용자 지시 "1~3번 진행": ① 체험·일반회원 공개 게시물도 색인 ② 사이트맵에 게시물 ③ 게시물 본문을 서버 HTML에 그리기.
- 색인 기준(`lib/seo/service-metadata.ts` `postIndexable`): 익명 열람 가능 + 서버 `searchIndexable`(서버 00596aa) + 사진 1장 이상 + 제목+본문 공백 제외 10자 이상. 10자 기준은 "야호/♡" 같은 빈약한 글이 사이트 품질을 떨어뜨리지 않게 둔 추천값(구글 UGC 가이드: 평판 없는 글은 noindex 권장).
- 사이트맵(`app/sitemap.ts`): 공개 피드 커서 최대 50쪽에서 같은 기준의 게시물 + 사진(image:loc). 서버 HTML: `PostSeoFallback`이 앱 로딩 전까지 제목·작성자·사진·본문을 그림(ServiceRouter `fallback`).
- 검증: tsc 0, `tests/seo-metadata.test.cjs` 7/7, 대조(글자 기준 제거·서버 플래그 무시·대체본문 제거 → 각각 실패). 전체 npm test 실패 71건은 수정 전과 이름까지 동일. check:docs는 devbox에서 Mac 경로 의존으로 미실행. dev b79f1b8·개발서버에서 게시물 HTML index/h1/사진 2장, sitemap 게시물 1·사진 2 확인. 브라우저 화면 전환(대체본문→실제 화면) 수동 확인은 미실시.
- 배포 순서 주의: 서버(searchIndexable)를 먼저 운영 배포해야 함. 프론트만 먼저 나가면 크리에이터 게시물까지 noindex가 됨.
- 미결(사용자 결정): 체험 게시물 색인은 처리방침 17항("전체 피드와 홈에 계속 공개")·체험 동의 화면에 검색엔진 노출 언급이 없음. 처리방침은 사용자가 수기 개정. 운영 배포 미실시.

## 2026-11-26 홈 첫 카테고리 코스프레

- 사용자 지시: 홈(/service/feed) 첫 진입 시 선택 카테고리를 전체→코스프레로 변경(`features/service/useServiceModel.ts` feedCategory 초기값). 다른 화면은 기존대로 전체.
- 검증: tsc 0, 새 테스트 `tests/home-default-category.test.cjs` 통과(수정 되돌리면 실패). 전체 npm test 실패 71건은 수정 전과 이름까지 동일(window 미정의 등 기존 환경 문제). dev 79393ef·dev 서버 번들 확인, prod dcfeca2 운영 배포 05:12Z OK(번들 useState("코스프레") 확인, 운영 /api/v1/bootstrap categories에 코스프레 존재). 운영 화면 수동 클릭은 미실시.
## 2026-11-28 프롬프트 카드 수정·삭제 왼쪽 배치

- 최신 사용자 요청으로 수정·삭제를 푸터 왼쪽, 불러오기를 오른쪽으로 변경. DOM도 수정→삭제→불러오기 순서로 맞춰 키보드 순서와 화면 순서를 일치시킴. 이전 푸터 배치 결정을 대체한다.
- 로컬 Chromium390/1280px에서 수정.x < 삭제.x < 불러오기.x와 동일 행 배치 및 저장·재열기·불러오기 교체 확인 통과(대역 모델). `git diff --check` 종료0. 증거 `.local/prompt-tools/footer-left-verification.json`, 캡처 `footer-left-library-390.png`.
- 다음: 배포 요청 시 프롬프트 기능과 함께 반영. 운영 미배포.

## 2026-11-28 프롬프트 카드 불러오기 푸터 배치

- 사용자 요청대로 카드 본문의 불러오기를 독립 버튼으로 푸터 왼쪽에 배치. 수정·삭제는 오른쪽 유지. 본문은 제목과 미리보기만 표시. 기존 문장 교체 확인 유지.
- 검증: 타입검사 종료0, 프롬프트 도구8건 통과. 로컬 Chromium390/1280px에서 같은 푸터 행의 불러오기→수정→삭제 좌표 및 저장/재열기/불러오기 확인 동선 통과(대역 모델). `git diff --check` 종료0. 증거 `.local/prompt-tools/footer-verification.json`, 캡처 `footer-library-390.png`.
- 다음: 운영 배포 요청 시 기존 프롬프트 도구와 함께 반영. 운영 미배포.

## 2026-11-28 프롬프트 언어 버튼 국기 추가

- 네 언어 버튼의 왼쪽에 🇯🇵 일본어·🇨🇳 중국어·🇰🇷 한국어·🇺🇸 영어 국기를 추가. 6px 간격, 모바일2열/PC4열 유지. 장식 국기는 aria-hidden으로 기존 접근성 이름 유지.
- 합격 조건/검증: Chromium390/1280px 네 국기 순서·표시 및 번역 적용 확인(로컬 대역), 타입검사 종료0, 관련 도구8건·편집기2건 통과. 테스트의 버튼 텍스트 탐색도 aria-hidden 장식을 제외하도록 맞춤. 증거 `.local/prompt-tools/flags-verification.json`, 화면 `flags-tools-390.png`.
- 다음: 운영 배포 요청 시 기존 번역·회원 보관함과 함께 반영. 운영 미배포, 대 카테고리 순서 변경 없음.

## 2026-11-28 커스텀 프롬프트 언어 변경·자주 쓰는 프롬프트 구현·로컬 검증

- 기준 origin/prod cfa0ea3, feat/prompt-tools. 서버 작업은 /Users/ethan/repository/crefans_server-prompt-tools(feat/prompt-tools, 기준 a81d48a), 기존 작업트리의 자료는 보존.
- 합격 조건: ja/zh(간체)/ko/en 버튼이 입력된 커스텀 문장을 실제 번역 API로 변경; 빈 입력/중복 요청 차단, 실패·과다 길이·지연 응답은 원문/새 입력 보존. 자주 쓰는 프롬프트는 회원별 서버 보관·검색·수정·삭제·불러오기와 교체 확인, 비회원은 동일 버튼에서 워터마크 해제와 같은 디자인의 회원 전용 모달.
- 새 PromptToolsModel을 표시 컴포넌트에 주입한다. 서비스는 lib/api/prompt-tools.ts → platformRequest, 회원 useStudioModel/StudioRouter에 owner를 주입하여 계정 전환 시 저장 목록 캐시를 remount로 격리한다. 게스트는 translate만 제공하며 보관 버튼은 서버 호출 없이 안내. preview/디자인 카탈로그는 별도 대역 모델.
- 번역은 기존 AI 글 도우미 설정/한도를 재사용하고 이미지 생성 이용권을 건드리지 않는다. 문장/목표 언어만 공급사 전송. 저장 자체는 공급사 전송/공개/운영 알림 없음. 기술 상한 이름60자/내용2000자/100개, 실제 영구 보관·권한·동시성은 서버 PROGRESS와 provider-contracts 참고.
- 최종 검증: 타입 검사 종료0, 도구/워터마크16건 및 편집기 번역→생성·계정 캐시 격리2건 통과. Chromium 390/1280px에서 버튼4개·번역 반영·저장 후 재열기·교체 확인·비회원 모달/문장 유지 확인(로컬 대역 모델). 별도 실제 ContentEditor에서 Enter 저장·검색 시 게시물 submit 0, 중첩 form 없음, 편집기 유지 확인. 캡처/명령/시각/해시는 `.local/prompt-tools/verification.json`.
- 기존 게시물 form과 충돌하지 않도록 보관함 모달을 body portal에 두고 저장 submit 이벤트 전파를 차단했다. 공통 Dialog는 자식 close 이벤트와 재열기 전 지연 close 이벤트를 무시하도록 한 줄 보정(브라우저에서 닫기→즉시 재열기 검증).
- 조사(2026-11-28): https://html.spec.whatwg.org/multipage/form-control-infrastructure.html 및 https://html.spec.whatwg.org/dev/forms.html 의 form owner/중첩 금지에 맞춰 적용. 컴포넌트 동작은 위 브라우저 검사로 별도 확인.
- check:layers의 기존7건은 prod 기준과 동일. check:docs는 기존 누락 API 설명/깨진 과거 링크/만료 증거로 실패하며, 이번4개 API 설명은 서버 platform-api에 추가하고 생성 계약을 갱신했다. 기존 OpenAPI5건 실패도 서버 기준 비교 기록. 전체 검사 통과 주장 없음.
- 실공급자 번역 호출·운영 계정 저장·운영 배포 미실행. 운영 배포 요청 시 front/server 함께 릴리스 필요. 대 카테고리 순서와 중간 카테고리 NEW 배지 변경 없음.

## 2026-11-28 중간 카테고리 NEW 배지 표현 정정

- 사용자 요청: 앉기·서기 등의 NEW는 텍스트 접미사 대신 배지로 표시한다. 기준 origin/prod 1d81896, 브랜치 fix/preset-subcategory-badge.
- 합격 조건: 편집기와 체험 랜딩의 자세/배경, 편집기 옷 부위/메이크업 성별 NEW를 분리된 분홍 배지로 표시. 기존 선택 상자의 NEW 배지와 동일한 색·크기·모서리 사용. 대분류 순서·7일 만료·분류 내부 NEW 우선 노출 불변.
- 변경은 JSX의 ` · NEW`를 span으로 바꾸고 ai-photo.module.css에 배지 스타일을 추가하는 범위. 기존 자세 선택 회귀의 문구 파서만 새 표현에 맞춘다. 중간 배지 때문에 카테고리 순서를 바꾸지 않는다.
- 확인 범위: 기존 자세 선택/생성 요청 회귀·NEW/순서 회귀·typecheck, 모바일/PC 선택·비선택 배지 모양을 브라우저로 확인. 운영 중 화면 표현에 대한 후속 정정으로 기존 릴리스 절차로 선별 반영. 증거 .local/subcategory-badge.

## 2026-11-28 대분류 순서 고정 수정

- 사용자 정정: 대분류 오더는 변경하지 않는다. 합격 기준은 원래 옷→메이크업→렌즈→피부→표정→포즈→(숨긴 신체 보정)→구도→촬영컨셉→배경 순서가 NEW 유무/만료와 무관하게 유지되고 분류 내부 NEW 우선 정렬은 유지되는 것이다.
- 기준 origin/prod 52fb1f0, 브랜치 fix/preset-category-order. aiPhotoKinds 모듈 정렬 및 편집기/랜딩 렌더 시 대분류 정렬만 제거한다. NEW 표시·7일 만료·하위 선택 상자·프리셋 인기 정렬은 그대로 유지한다.
- 범위 검증: 새 항목 유무를 바꾼 대분류 고정 회귀, 기존 NEW/인기순 회귀, 타입 검사. 검증 후 기존 운영 기능의 정정으로 선별 배포하고 운영 양쪽 탭 순서를 확인한다. 증거는 .local/category-order에 기록한다.

## 2026-11-28 생성 결과를 내 보관함에 저장 (로컬 구현·검증 완료)

- 기준 origin/prod `52b2f84007a1d24fa3edd363f0f80786d313c717`, 브랜치 `feat/generated-photo-library`. 기존 작업/배포 기록은 별도 작업트리에 보존했다.
- 합격 조건: 생성 결과→보관함 추가→이름/분류→서버 성공 뒤 완료→보관함 재조회; 중복 클릭 차단, 실패 입력 유지·재시도, 취소 미저장, 비회원 안내. 게시물 사진 결정·계속 보정과 독립적으로 유지한다.
- 결과의 공유 버튼 위에 보조 저장 동작을 두었다. `AiPhotoSaveToLibrary`는 기존 `PhotoLibraryModel.save`에 생성 media ID·이름·분류만 보내며 재업로드하지 않는다. 성공한 결과 ID는 세션 내 재저장 대신 보관함 열기로 전환한다. 결과에서 열면 관리 모드로 조회하여 참고사진/편집 대상을 실수로 바꾸지 않는다.
- 비회원은 보관함 회원가입 안내와 현재 공유 저장 경로를 제공한다. 가입 후 자동 보관을 약속하거나 비회원에게 회원 저장 API를 호출하지 않는다.
- 백엔드 변경 없음. 서버 prod `a81d48a55122f0ce736a818cb98e2fa80677b8e3`의 `src/platform/ai-photo-library.ts` savePhotoLibrary를 직접 확인: 본인 user_sub·완료 IMAGE·미삭제 확인, 게시물 첨부 사본 거절, 기존 metadata(AI/작품 제한) 보존, 같은 ID 업데이트로 중복 항목 생성 없음. 현재 사용자/매체 권한을 새로 확장하지 않는다.
- 디자인 카탈로그에 정상 저장/완료·저장 중·실패를 연결하고 기존 프리뷰 생성 매체 레지스트리를 보관함 대역이 재사용하도록 했다.
- 현재 검증: 저장 컴포넌트/프리뷰 연계 4건, 결과 회원/비회원 흐름 2건, 기존 보관함 회귀 2건 및 타입 검사 통과. 390/1280px Chromium에서 생성→저장 입력→완료→보관함 재조회 시나리오와 저장한 이미지 렌더를 확인했다. 모든 화면은 같은 제품 컴포넌트에 대역 모델을 주입한 디자인 카탈로그이며 실계정 저장 검증이 아니다. 실계정 저장·실공급자 생성·운영 배포는 미실행.
- 브라우저 첫 시도는 hydration 완료 전 클릭하여 카탈로그로 전환되지 않아 실패했고, networkidle 이후 상호작용하도록 검사 준비를 고쳐 통과했다. 렌더된 결과·입력창·보관함 PNG를 육안 확인했다. 최종 명령·시각·종료 코드·파일 해시는 `.local/generated-library/verification.json`, 화면은 같은 디렉터리의 PNG에 보관한다.
- 다음: 사용자 검토 후 개발 통합/실계정 검증/운영 배포. 이번 턴은 새 기능 구현 범위이며 앞선 프리셋 배포와 구분하여 미배포 상태다. 기존 레이어/문서 검사 실패는 이번 기능의 성공 증거로 치환하지 않는다.

## 2026-11-28 프리셋 등록일·7일 NEW 자동화

- 작업 브랜치 `feat/preset-new-priority`, 기준 `origin/prod` fb5f7ab94bab1460b138ff0c9e76d4e1a8f192b2. 기존 dev 작업트리의 미커밋 파일은 보존했다.
- 합격 조건: 모든 카테고리 등록 이력, 7×24시간 미만 NEW, NEW 우선·그 안에서 기존 인기순, 상위 탭→하위 선택→카드 안내, 열린 화면의 만료 갱신. 운영 배포·실제 이미지 생성은 범위 밖이다.
- `lib/crefans/ai-photo-releases.ts`에 680개(숨겨진 신체 보정 6개 포함)를 기록했다. 기존 날짜는 Git 현재 이력에서 식별자가 처음 추가된 커밋의 author 시각이다. 실제 운영 공개 시각을 증명하지 않는다. 신규는 `presets:sync` 최초 실행 UTC 시각이며 재실행·카테고리 이동·삭제/복귀 때 날짜를 보존한다.
- 식별자는 의상/배경/일반 옷의 고정 ID, 나머지는 카테고리 내 제목이다. 제목을 바꿀 때는 이력의 key도 함께 옮겨 기존 날짜를 보존해야 한다. 프롬프트·이미지 수정은 등록일을 바꾸지 않는다.
- `predev`·`prebuild` 자동 등록, `npm run check:presets` 누락/하위 카테고리/활성상태 검사. 신규 프리셋과 생성된 이력 파일을 함께 커밋한다. 운영 카탈로그 JSON에도 addedAt을 제공한다.
- `ai-photo-new.ts` 공통 판정: 미래/누락/잘못된 날짜는 NEW 아님, 정확히 7일 경과 시 해제. 카드 및 탭·의상 SelectField·자세/배경/성별/옷 부위 안내를 연결했다. `useAiPhotoNewExpiry`는 다음 시작/만료 시각 및 창 포커스에서 갱신한다.
- 검증: 11개 핵심 자동 검사(경계 ±1ms, 전 카테고리 전파, 인기 역전/복귀, 날짜 보존, 누락/카테고리 불일치 대조, 화면 만료/타이머 해제) 통과. 관련 UI 선택·요청 회귀는 별도 선별 실행. 최종 명령·시각·종료 코드·파일 SHA-256은 `.local/preset-new/verification.json`에 기록한다.
- 전체 관련 회귀는 기존 fb5f7ab 대조에서 확인된 실패가 남아 전체 통과로 보고하지 않는다. 정렬 변경으로 오래된 페이지/순서 기대값이 어긋난 검사는 수정 후 해당 항목을 재검사했다. `check:docs`는 기존 누락 문서/근거·계약 만료로 실패한다. 실제 브라우저 시각 검사·운영 공개일 확인·배포는 미실행.
- 최종 확인: 핵심 11건 + 영향을 받은 편집기 UI 6건 + 체험 NEW 탭 1건 = 18건 통과, typecheck·등록 누락 검사·diff 공백 검사 통과. check:layers는 기준 커밋에서도 같은 7개 위반으로 실패했다. 전체 관련 회귀는 기존 실패와 날짜/페이지 기대값 수정 이력을 구분했고, 수정 항목은 선별 재실행했다.
- 다음: 브랜치 검토·개발 통합 후 실제 브라우저에서 NEW 선택 경로를 확인하고, 별도 배포 요청에 따라 운영 반영한다. 이번 요청의 NEW 정책에 대한 미결정 사항은 없다.

## 2026-11-26 게시물 제목 카테고리

- 피드·게시물 상세·미디어 상세 패널에 게시물 자체 카테고리 이름과 아이콘 표시. 미분류는 제목만 표시. 로컬 tsc와 피드·상세 아이콘 및 표시 순서 회귀 검사 통과. 운영 반영 예정.

## 2026-11-26 스튜디오 글쓰기 운영 배포 완료

- 12:15 KST API 2d95860·프론트 b72397c 공식 릴리스 성공(exit 0). 운영 CDN JS/CSS studioBody HTTP 200. Chrome 390·1280px 본문 2줄 실측, AI 작성은 공급자 대역으로 검증.

## 2026-11-26 스튜디오 두 줄 본문과 AI 작성

- AI 사진 없이도 카테고리 기반 제목·본문 작성. 기존 작성 내용은 확인 후 다듬기. 스튜디오 본문 두 줄. 프론트와 API 타입 검사 및 컴포넌트 2건, 공급자 대역 작성 검사 통과. 운영 반영 예정.

## 2026-11-26 게시물 카테고리 운영 배포

- 개발 API 5a2bb4f·프론트 87e5eba 스모크 통과, 운영 API d2e1c09·프론트 9dbc718 배포 완료 12:09 KST(exit 0). 공개 피드 20건 category 필드, 선택 UI 스크립트 및 코스프레·일상 PNG HTTP 200 확인. 운영 쓰기 검사는 수행하지 않음.

## 2026-11-26 게시물 카테고리 선택

- 카테고리 설정란에 기존 SelectField와 플랫 아이콘을 연결. 코스프레 기본값, 일상 선택, 비회원 수정·임시저장 반영. 로컬 tsc 통과. 선택 전후 및 펼친 목록 아이콘 검사 통과. 연관 프론트 검사 50/51 통과(기존 비회원 안내 문구 기대값 불일치). 미배포.

## 2026-11-26 피부 NEW 개발 배포 확인

- 개발 프론트 90f235b 배포 성공. devbox 20261126-114534.log 스모크 실패 0건, 실행 중인 frontend에서 skinNew 포함 JS·CSS 4개 HTTP 200 및 빌드 파일 일치 확인.

## 2026-11-26 피부 카테고리 NEW 말풍선

- AiPhotoDialog의 피부 탭 위에 NEW 표시. 의상 말풍선 움직임을 두 차례 재사용하고 모션 줄이기 설정에서는 고정. 로컬 Chrome CSS 검증용 탭 화면 375px·1024px에서 최대 이동 위치 잘림·라벨 겹침 없음 및 모션 줄이기 확인(종료 0). 운영 미배포.

## 2026-11-26 운영 배포 확인

- 11:18 KST 운영 프론트 1a2a83b 배포 완료(exit 0). 운영 정적 파일 3801-7accb75d2ac8524a.js HTTP 200, NSFW 카테고리 이용 안내·피드 공지·숨김 버튼 문구 대조 통과.

## 2026-11-26 NSFW 카테고리 표기 통일

- 피드 공지와 동의 모달에서 사용자에게 보이는 명칭을 변경했다. 소스 대조로 두 문구와 기존 필터 식별자 유지를 확인했다.

## 2026-11-26 피드 공지 30분 숨김

- GuestPostNotice 버튼 문구와 만료 시각을 30분으로 통일. 기존 저장 키와 만료값은 유지. 로컬 컴포넌트 모의 시계 검사에서 최초 표시, 클릭 직후 숨김, 29:59.999 재진입 숨김, 30:00 재진입 표시 통과. 운영 미배포.

## 2026-11-26 NSFW 분야 관리

- 고정 NSFW 탭 대신 서버에서 제공한 이름·아이콘·순서·활성 상태로 표시. 기존 동의 절차를 사용. 운영 배포 검증 예정.

## 2026-11-26 피부 원본 유지 카드 배경 투명화

- 피부 탭의 여성·남성 원본 유지 카드에 전용 384×384 WebP 연결. 두 파일 모두 알파 채널·상단 양 모서리 0·얼굴 중앙 253 확인, 육안 검수. 배포 후 모바일 카탈로그 선택과 파일 일치 확인 예정.

## 2026-11-26 피부 탭 아이콘 배경 투명화

- 사용자 지정 범위는 피부 탭 아이콘. 기존 물방울을 참조해 skin-v3.png로 연결. sharp로 96×96 RGBA, 네 모서리 투명 및 중앙 물방울 확인. 운영 배포 후 실제 파일 대조 예정.

## 2026-11-26 결과 화면 설정 수정 버튼 제거

- 결과 제목의 보조 버튼 제거. 확대 보기 복귀 시 결과 제목에 포커스를 돌린다. 원본으로·계속 보정·사진 결정과 설정 수정 미노출을 로컬 결과 화면 테스트에서 확인.

## 2026-11-26 피부 카드 모델 통일

- 피부 원본 유지 카드는 여성 데일리 메이크업·남성 피부 톤 정돈 카드 원본을 사용한다. 효과 5종은 같은 얼굴을 참조해 각 성별로 제작했다. 원본 유지 재선택과 효과 적용 등 대상 테스트 3개 통과, 합본 육안 확인. 운영 미배포.

## 2026-11-26 X 좋아요 증분 전수 재확인

- 11월 24일 수집분까지 건수 상한 없이 X 공식 API 2페이지, 서로 다른 게시물 198건 확인. 최근 미디어 19건, 이전 수집 178건, 첨부 없는 글 1건. 추가 파일 0개, 기존 분류 25장으로 확정.

## 2026-11-26 피부 프리셋과 X 좋아요 분류

- d3db8b7 기준. X 공식 API의 좋아요 증분 19게시물·25사진을 시각 분류하고 해시를 docs/audit/x-likes-presets-20261126.json에 기록했다. 옵션 100이었으나 X의 마지막 페이지 최소 크기로 104건 조회. 원본은 devbox /data/x-down/liked. 네온 칵테일 바 신규, 기존 배경 14종·포즈 13종 재사용. 피부 5종과 카드·아이콘 추가. TypeScript, 대상 편집 테스트 4개, Chromium 390×844에서 카드 로드 및 은색페인트 선택 통과. 전체 편집 테스트 87통과·20실패·3건너뜀(기준 버전에서도 동일 20건 실패). check:docs는 기존 API 설명·스냅샷 불일치. 생성 에셋은 ImageGen으로 제작, 원본 외부 전송 없음. 실공급자 편집·운영 배포 미실행.

## 2026-11-26 콩 충전 국민은행 무통장입금 전용

- TypeScript 검사 및 콩 충전·내역·무통장입금 관련 테스트 18개 통과. 콩 충전 화면과 내역에서 카드 결제 진입을 제거했다. 운영 계좌 등록 및 배포 대기.

## 2026-11-24 AI 사진 품질 안내 위치 수정

- bd3a852 기반 로컬 변경. 세 품질 버튼의 안내를 수동 popover로 표시해 편집창 스크롤과 분리하고 같은 버튼 재선택도 지원. WebKit 레이아웃 재현에서 390×844, 844×390, 1280×800 각각 스크롤 3곳의 중심 오차 0.15 CSS px 이하. 관련 단위 테스트 8개와 tsc --noEmit 통과. 운영 배포 전.

## 2026-11-24 내 보관함 운영 출시

- 23시 운영 배포 후 integration/library-upload-dev와 운영 릴리스의 보관함 전용 파일을 대조함. 운영 배포 결과 api/front/admin 종료 코드 모두 0.
- 프로필·글쓰기 보관함, 사진/동영상 탭, 관리·추출·가져오기. 개발판에서 보관함 외 편집 닫기 모달과 AI 말풍선 수정은 제외. tsc 통과, 보관함 관련 9건 및 리플레이 23건 통과.

## 2026-11-24 내 프로필 보유 이용권

- 23:03 KST profile-tickets-20261124 운영 배포 완료. API eec5e59, front 2aa3f01. 390px WebKit 운영 번들 + 테스트 계정 응답으로 30콩·9.5장 동일 높이 44px, 간격 6px, 가로 넘침 없음 확인.

- 콩 오른쪽에 기존 이용권 이미지·동일 버튼 스타일 적용. 0·소수점 표시, 복귀 시 갱신. 타입 검사 및 콩 지갑 2건 통과. 기존 프로필 테스트 3건은 변경 전후 동일한 window/router 환경 오류.

## 2026-11-24 상점 AI 이용권 구매 내역 정리

- 22:56 KST 운영 62dadb2 배포 성공. 운영 프론트에 테스트 주문 세 건을 표시한 390px WebKit 검사에서 금액 한 줄, 가로 넘침 없음, 주문번호 상세 토글, 결제 확인 링크를 확인했다.

- 카드 목록을 구분선 목록으로 바꾸고 상품명·금액, 상태·날짜를 정렬했다. 지급 완료 주문만 잔여 수량을 표시한다. 주문번호와 일시는 주문 상세에서 제공하며 환불·결제 확인·입금 안내 동작을 유지한다. 타입 검사와 상점 회귀 테스트 9개 통과.

## 2026-11-24 이용권 구매 완료 화면

- 운영 4a61e88, shop-paid-check-20261124 배포 22:52 KST 종료 0. iPhone 13 WebKit에서 운영 번들에 paid 주문 대역을 연결해 88px 체크, 금액, 상점 링크, 가로 넘침 없음 확인. 타입 검사 통과.

- 서버 주문 상태 paid에 회원가입 완료 GuardPage를 사용한다. 원형 체크, 상품 이용권 수량, 결제 금액, 상점 복귀와 새 탭 편집 복귀를 표시한다.

## 2026-11-24 모바일 KG이니시스 결제창 수정

- 22:44 KST 운영 frontend cb25006 배포 종료 0. 배포된 화면과 iPhone 13 WebKit, 회원·주문 API 대역으로 이름 입력 전 결제 비활성, 입력 후 활성, 가로 넘침 없음 및 실 KG 카드사 목록·2,200원 표시를 확인했다. 결제 승인 시도 없음.

- 운영 주문 2건은 사전등록 READY, 해당 구매자 이름 비어 있음(개인정보 값 미출력). iPhone 13 WebKit에서 실 SDK의 이름 누락 오류를 재현했고, 이름 입력 시 이니시스 모바일 화면으로 이동함을 확인했다. 카드 입력·승인 없음. 결제 전 누락 이름(PC는 전화번호 포함) 입력, 모바일 같은 탭 이동, 주문 요약·결제 금액·버튼 배치 개선. tsc --noEmit 종료 0.

## 2026-11-24 22:37 KST 운영 배포 확인

- portone-shop-20261124 890b25d 배포 종료 0. frontend 교체 및 정적 리소스 200 확인. 2,200원 1회 승인받았으며 구매자 로그인 대기. 실거래 미실행.

## 2026-11-24 포트원 결제창 운영 연결 작업

- 운영 기준 075bf6c에서 AI 이용권 단건 화면에 서버가 portone을 지정한 주문용 V2 카드 결제창 및 모바일 복귀 경로를 추가했다. npx tsc --noEmit 성공. 서버 경로와 실거래 검증 전이며 운영 미배포.

## 2026-11-24 KG이니시스 실연동 출시 준비

- 10회 단건 상품에 서버 응답에 따른 카드 결제 선택과 KG이니시스 구매자 정보, 데스크톱·모바일 복귀 처리를 연결했다. 타입 검사 통과.

## 2026-11-24 체인소맨 공식 등재 21종 제작·검수

- 사용자가 63회 상한을 승인했다. 그 산정에 사용한 [TV판](https://www.chainsawman.dog/tvseries/character/)·[극장판 레제편](https://chainsawman.dog/movie_reze/character/) 공식 등재분을 기준으로 덴지와 변신형을 각각 분리해 21종을 연결했다. 20개 마네킹 WebP를 ImageGen으로 신규 제작하고 기존 덴지 카드와 분류 배너를 재사용했다. 포치타·악마·변신형은 얼굴이 보이는 착용형 코스튬으로 디자인했다. 별도 신규 포즈·배경은 추가하지 않았다.
- 기존 니케 절차로 Seedream 5.5 `dola-seedream-5-5-261028` 1024×1280, 가상 성인 원본과 참조 2장을 순서대로 사용했다. 바닥 착석 베이스 21회, 검수 후보 17종의 얼굴 34회, 원본 자세 유지 비교 8회로 총 63회. 출력 및 해시 검증 57장, 공급사 저작권 제한 가능성 차단 5회, 응답 전송 중 잘림 1회. 실제 청구서는 확인하지 않았다. 호출 마커·영수증·육안 판정은 서버 작업본 `.local/chainsaw-fit/`에 보관한다.
- 원본 자세 유지 경로에서 빔(`ea4443`) 1종이 두 얼굴 검수를 통과해 착용 베이스를 등록했다. 지우의 눈매와 숲 배경, 모카의 눈매와 밝은 배경에 같은 상어 후드·집업이 적용됐다. 나머지 20종과 빔 착석 조합은 차단·응답 누락·얼굴/배경/의상 품질 이유로 착용 베이스 등록을 보류했다. 기능 브랜치 기준이며 운영 배포는 미실행이다.
- 프런트 기준 `13d09ac`, macOS/Node v22.7.0, 2026-11-24 KST. `lib/crefans/ai-photo-costumes.ts` 카탈로그·이미지와 요청 ID 연결. 의상 대상 `node --test` 5/5, `NEXT_TELEMETRY_DISABLED=1 npm run build` 종료 0. 서버와 교차 검사로 체인소맨 21종의 512×512 WebP 바이트 일치·식별자·애니메이션 분류를 확인했다.


- 개발 배포 요청에 따라 `origin/dev`에 의상 패치만 옮겼다. 기존 개발 커밋과 진행 기록을 보존한다.

## 2026-11-24 '카메라 뒷면'→'뒷모습' 통합 (feat/rejoin-withdrawn) — dev까지, 운영 배포는 사용자

- 사용자 설명 "카메라 뒷면은 모델의 뒷모습": `lib/crefans/photo-library.ts`·`types/crefans-photo-library.ts`에서 rear_camera 제거(저장 선택지·보관함 분류 줄·편집 항목 연결). 예전 저장분은 서버가 back_view로 돌려줌(서버 짝 커밋).
- 재가입 허용(서버 짝): 프론트 변경 없음. 화면 문구 충돌(수정 안 함): `lib/content/events.ts`:138·144·151·155(100콩 '계정당 한 번' — 이제 같은 사람의 이전 계정이 받았으면 'ineligible'), `components/crefans/PromotionClaim.tsx`:13 '전체 회원이 계정당 한 번'.
- 검증(맥 2026-11-24, worktree npm ci): typecheck 0, studio-ai-photo 85/104(실패 19는 변경 stash한 origin/dev와 같은 목록, 수정 2건), npm test 893건 실패 52(기존 기준선 52).

## 2026-11-24 AI 사진 내 보관함 새 분류 (feat/ai-photo-library-ext) — dev까지, 운영·devbox 배포 안 함

- 서버 짝: crefans_server 같은 브랜치(분류·편집 항목 연결·최대 6장·소프트 삭제·콘솔 열람).
- 팬 접근: 변경 없음. 크리에이터가 아닌 회원도 스튜디오 게시물 작성(memberMode의 content 화면)에서 AI 편집·내 보관함을 이미 씀(aiQuota.allowed = 서버 회원 전체).
- `lib/crefans/photo-library.ts`: 분류 내 얼굴·포즈·배경·옷·카메라 뒷면·거울샷·셀카·뒷모습 + legacy 구도·촬영 컨셉·메이크업·표정(목록·필터에 보이고 새 저장 선택지에서는 숨김, 그 분류 사진 수정 때만). `photoAssetKind`(서버 LIBRARY_KIND와 같음), `PHOTO_LIBRARY_REFERENCE_MAX`=6.
- `AiPhotoDialog`: editKinds·문구·프리셋 교체를 분류 대신 편집 항목 기준으로(거울샷·셀카·카메라 뒷면은 서로, 뒷모습은 포즈와 교체), 최대 6장. 보관함 행 요청 8→12개. 디자인 시스템 대역에 거울샷·뒷모습 예시.
- 검증(맥, 2026-11-24 KST, worktree npm ci): typecheck 0, studio-ai-photo 85/104(실패 19는 origin/prod 동일, 새 테스트 1·수정 2), npm test 836/888 실패 52 = origin/prod 기준선 52(새 실패 0). /design-system 대역 화면 390px 확인(보관함 '옷·거울샷·뒷모습' 행, 저장 분류 8개).
## 2026-11-24 'AI로 내용 작성' 기존 글 다듬기 (feat/ai-caption-polish) — dev까지, 운영 배포는 사용자

- 사용자 결정(2026-11-24): 비회원·회원 모두 제목·본문에 글이 있으면 '쓴 글을 AI로 다듬을까요?' 확인 → '다듬기'면 기존 제목·본문을 함께 보내 서버가 다듬은 글로 채움, 취소면 그대로. 비어 있으면 기존처럼 바로 새로 작성. 회원의 'AI 글로 바꿀까요?'를 대체. 서버 짝 커밋(title/body 입력, 실패는 오류).
- `ManagementPages.tsx` ContentEditor `askCaption`/`writeCaption(polish)`: 실패 시 서버 오류 문구만 표시하고 글 유지. 비회원은 칸이 보일 때(captionReady)만 '쓴 글'로 봄. 타입: `types/crefans-studio-management.ts`, `useGuestTrialModel.ts` 입력에 title?/body?.
- 동의 문구 충돌(수정 안 함): `components/crefans/GuestTrialConsent.tsx:31` '고른 항목 이름과 요청 문장만 OpenAI(해외)로 보내' — 다듬기는 쓴 제목·본문도 보냄. 처리방침 충돌 목록은 서버 PROGRESS 같은 날 항목.
- 검증(맥, 2026-11-24 02:53 KST, worktree npm ci): typecheck 0, npm test 892건 중 실패 52(같은 worktree에서 변경 stash한 origin/dev 기준 892건 실패 52, 실패 목록 diff 동일). 대조: ManagementPages 변경만 되돌리면 갱신한 테스트 2건(guest caption fields, member editor AI caption) 실패.

## 2026-11-24 AI 가이드 질문을 회원·체험·리플레이에 연결 (feat/advisor-log) — dev까지, 운영 배포는 사용자

- 사용자 지시: 서버가 AI 가이드 질문·답변을 저장해 콘솔에서 본다. `lib/api/advisor.ts`가 credentials omit→same-origin(로그인 회원 access_token·비회원 체험 cf_guest가 서버로 가서 기록에 연결), PostHog 세션·방문자 번호(replaySessionId/replayVisitorId, 키 없으면 생략)를 `replay`로 함께 보냄.
- 안내 문구(AdvisorChat.tsx 166 '대화는 이 브라우저에 남아요')와 처리방침 15조는 수정 안 함(사용자 수기 개정 예정).
- 검증(맥, 2026-11-24): typecheck 0, support-advisor 11/11(새 1, credentials omit 되돌린 대조 실패), npm test 892건 중 실패 52(기준선 52, advisor 관련 없음). ESLint 설정 없음(기존).

## 2026-11-24 회원도 'AI로 내용 작성' (feat/member-ai-caption) — dev까지, 운영 배포는 사용자

- 사용자 지시(2026-11-24): 로그인 회원(크리에이터 스튜디오·일반 회원 memberMode, 새 글·수정)도 AI 사진(aiGenerated)이 있으면 'AI로 내용 작성'. 서버 짝 POST `/studio/content/caption`.
- `useStudioModel.ts` actions.writeCaption(PostHog caption_written/caption_failed actor=member) → `ManagementPages.tsx` ContentEditor 회원 분기 제목 위에 비회원과 같은 `s.captionBar` + Action secondary. 넛지는 비회원만.
- 회원은 제목·본문에 이미 글이 있으면 'AI 글로 바꿀까요?' 확인 후 덮어씀(취소 시 유지). 비회원은 기존대로 바로 덮어씀. captionItems/captionPrompt는 회원 분기 AiPhotoDialog onAdd에서 이미 채워짐.
- 검증(맥, 2026-11-24, worktree npm ci): typecheck 0, npm test 891건 중 실패 52(origin/dev 890건 실패 52, 같은 목록), 새 테스트 1건 통과(확인창 제거한 대조에서 실패). check:layers 실패 1건(PostHogAnalytics.tsx)은 origin/dev도 같음. check:docs 미실행.

## 2026-11-24 일반 팬과도 메시지 주고받기 (fix/fan-messages) — dev까지, 운영 배포는 사용자

- 사용자 지시(2026-11-24): "지금 왜 일반 팬인 사람한테는 메시지 전송이 안 되지?" → "응, 고쳐서 배포해". 서버 짝 crefans_server fix/fan-messages(bootstrap `messageContacts`).
- `SocialPages.tsx` MessagesPage: 대화 목록 = data.creators(크리에이터 프로필 우선) + `messageContacts`(팬·탈퇴 회원). 팬은 '회원', 탈퇴 회원은 '탈퇴한 사용자'·입력창 대신 안내·프로필 링크 없음. `startWith`(?to=)로 아직 대화 없는 회원과 첫 대화.
- 진입점: `PublicMemberPage.tsx`(회원 공개 프로필) 팔로우 옆 **메시지** → `/service/messages?to=<id>`(본인·내가 차단·체험 작성자면 숨김). `useServiceModel`이 ?to 회원 프로필을 불러옴. 스튜디오 메시지도 같은 연락처 정보(팬 '회원', 탈퇴 표시).
- 검증(맥, 2026-11-24, worktree npm ci): 새 테스트 5건 통과(대조: messageContacts·startWith 없으면 팬 안 보임), 전체 829 통과·52 실패(origin/dev 824·52, 실패 목록 동일), typecheck 0, build 0.
- 미확인: 실제 브라우저·휴대폰 화면, 상대가 나를 차단한 경우는 보내기 때 서버 오류 문구로만 안내.

## 2026-11-24 회원 세션 리플레이: 사진·영상·입력 표시 (feat/member-replay-ai-history) — dev까지

- 사용자 지시: 로그인 회원도 비회원 체험처럼 리플레이에 사진·이미지·입력이 보이게. 처리방침 짝 crefans_server 2026-11-24.generic.5(9조 ④).
- `lib/analytics/posthog.ts`: html[data-ph-member](로그인+녹화 허용 경로일 때 `PostHogAnalytics`가 켬)면 미디어 차단 해제·입력 마스킹 해제, 비공개 사진(/api/v1/media·blob:)은 1080px JPEG 사본으로 교체(비회원 720px 유지), 비공개 영상은 첫 프레임 poster. `sensitiveReplayInput`: 비밀번호·이메일·전화·file·hidden 타입, autocomplete(one-time-code·cc-*·email·tel·name·bday·주소), inputmode tel/email/numeric, name/id(pass·pin·code·card·account·bank·resident·birth 등)는 회원·비회원·글쓰기 필드 모두 계속 가림.
- 다른 크리에이터의 멤버십 전용 미디어: `replayBlocksPost`가 참이면 `data-ph-paid`(항상 차단)를 게시물 미디어(SocialPages PostMedia·오버레이 stage·PostMediaTile)에 붙이고, 로드된 게시물에서 만든 제한 목록으로 사본 생성도 거부. 본인 소유·공개 미디어만 사본. 녹화 제외 경로 목록은 그대로.
- 추가(같은 날 사용자 확인 요구): 회원 AI 사진 편집기(AiPhotoDialog·자르기·보관함, 글쓰기 화면 ManagementPages)는 녹화 허용 경로(/service/studio/content/new, /:id/edit)라 회원 모드가 그대로 적용(편집기에 차단 표식 없음을 테스트로 고정). 회원 모드일 때 페이지마다 PostHog 세션·방문자 번호를 POST /studio/replay-session으로 서버에 보고(회원 id 연결은 서버 DB에만, PostHog identify 없음). 테스트 885건 중 실패 52(목록 동일), 대조: 보고 호출 제거 시 새 테스트 실패.
- 확인 못 함: 실제 PostHog 녹화 재생(키 있는 빌드·운영)에서의 표시, 사진 교체로 피드 화질이 1080px로 낮아지는 체감.
- 검증(맥, 2026-11-24): node --test 880건 중 실패 52(origin/dev 876건 실패 52, 실패 목록 동일), typecheck 0, posthog 19/19. 대조: 제한 검사·민감 입력 검사·유료 판정을 각각 끄면 새 테스트 실패.
## 2026-11-24 공식 계정 로그인 시 AI 체험 게시물 댓글 입력창 (feat/official-comment-service) — dev까지

- 사용자 지시(2026-11-24): "여기서 쓸 수 있게 하라고", "모든 유저가 댓글은 확인할 수 있어야지". 서버 짝 crefans_server 같은 브랜치(Post.canComment).
- `SocialPages.tsx`: 작성자 guest:… 체험 게시물은 회색 닫힘 배지 대신 모든 사용자에게 댓글 버튼 활성(91187be는 onComments만 바꿔 배지가 여전히 회색이었음). 목록은 공식 댓글만 읽기 전용, 닫힘 안내 없음, 0개면 '댓글이 없습니다'. canComment=true(공식 계정)면 입력창·본인 수정/삭제, 답글·댓글 좋아요는 없음. 크리에이터가 닫은 일반 게시물은 기존 그대로.
- 검증(맥, 2026-11-24, worktree npm ci): 새 테스트 2건 통과, 전체 879건 실패 52(origin/dev 이전 876건 실패 52, 실패 목록 동일), typecheck 0, build 0. 대조: origin/dev(91187be 포함) SocialPages로 되돌리면 새 테스트 2건 실패.
- 미확인: 실제 브라우저·휴대폰 화면.

## 2026-11-24 댓글 닫힌 게시물(AI 체험)에 공식 계정 댓글 표시 (feat/official-trial-comment) — dev까지

- 사용자 지시: AI 체험 게시물에 운영자가 '크레팬스 공식 계정'으로 쓴 댓글을 보여 주되 일반 입력창은 계속 숨김. 서버 짝 crefans_server feat/official-trial-comment(댓글 official:true).
- `SocialPages.tsx` CommentsSection: 댓글 닫힌 게시물은 댓글 수가 있으면 목록을 불러와 official 댓글만 읽기 전용(입력·답글·좋아요·메뉴 없음)으로 보이고, 아래 기존 닫힘 안내 유지. 작성자 표시는 기존 CreatorName(인증 배지) 그대로. 피드 카드 댓글 수는 서버 comment_count 그대로.
- 보고만: 체험 동의 화면 '댓글·후원·멤버십은 없고'와 처리방침 17항 '댓글·후원·멤버십을 쓸 수 없습니다'는 공식 댓글이 보이게 되면서 문구가 사실과 어긋남(수정 안 함, 사용자 결정 필요).
- 검증(맥, 2026-11-24): node --test 875건 중 실패 52(origin/dev 874건 실패 52, 실패 목록 동일), typecheck 0. 대조: 기존 SocialPages로·official 필터 빼면 새 테스트 실패. check:docs는 형제 저장소 경로가 없어 worktree에서 실행 못 함.
## 2026-11-24 알림센터 'AI 이용권' 알림 (feat/admin-grant-tickets) — dev까지

- 사용자 지시(2026-11-24): 운영자가 보낸 AI 사진 이용권을 회원이 알림센터에서 확인. 서버 짝 crefans_server 같은 브랜치(type ai_credit → 라벨 'AI 이용권', href /service/studio/content/new).
- `SocialPages.tsx` 알림 행 아이콘: 'AI 이용권'이면 새 `ticket` 아이콘(`Icon.tsx`), 그 외 시스템 알림은 기존 card. 필터 칩은 기존 로직으로 자동. 미리보기 fixture에 예시 1건.
- 검증(맥, 2026-11-24 00:3x KST, worktree npm ci): typecheck 0, 새 테스트 1건 통과(티켓 아이콘·칩·링크·메시지), `npm test` 875건 820 통과·52 실패 — origin/dev 874건 52 실패와 실패 목록 동일. check:docs 오류는 origin/dev보다 줄어듦(새 라우트 설명 추가, stale 해소).
- 미확인: 실제 브라우저·휴대폰 화면 확인 안 함.

## 2026-11-23 비회원 '워터마크 넣기' 체크박스(해제 불가)·해제 시 회원가입 안내 (feat/guest-watermark-option) — dev까지

- 사용자 결정(2026-11-23, 11-18 '비회원 AI 결과는 워터마크 없이' 대체): 비회원 편집기에 '워터마크 넣기'(기본 체크). 같은 날 변경: "비회원은 체크박스를 볼 수 있지만 해제할 수 없다. 체크를 풀려고 하면 체크는 그대로 두고 회원가입 유도 안내 창" + 승인 시안(scratchpad/notice-mock).
- 변경: 새 `components/crefans/studio/GuestWatermark.tsx`(GuestWatermarkOption 체크박스+'해제는 회원 전용' 배지, GuestWatermarkOffer 창, 문구는 GUEST_WATERMARK_COPY 한 곳), `AiPhotoDialog.tsx`(noHearts일 때만 만들기 위에 표시), `useGuestTrialModel.ts`(guestAiPhotoEditBody: 항상 watermark=true), css .watermark* (publishOffer 계열 재사용). 회원 편집기·요청 변경 없음. '매일 10장'은 서버 AI_PHOTO_DAILY_LIMIT=10과 일치.
- 검증(맥, 2026-11-23 23:2x KST, worktree npm ci): typecheck 0, build 0, 새 테스트 4/4(비회원 체크 표시·기본 체크, 해제 시도 → 체크 유지+창 열림·가입 링크·계속하기로 닫힘, 회원 없음, 전송값 비회원 true·회원 없음). 대조: 체크 해제 허용으로 바꾸면 2건 실패. `npm test` 870건 52 실패 — origin/dev 866건 52 실패와 목록 동일. churn-fixes 테스트의 aiPhotoEditBody 대역을 FormData 반환으로 수정.

## 2026-11-23 입력 사진 거절 전용 안내 (feat/input-blocked-notice) — dev까지

- 사용자 승인 시안(2026-11-23): 서버 PROVIDER_INPUT_BLOCKED / INPUT_BLOCKED_LIMIT(서버 PROGRESS 같은 날) 이면 'AI 사진 편집 안내' 대화상자를 전용 레이아웃으로 — 작은 제목+닫기, 연보라 그림(`public/brand/ai-photo/input-blocked-v1.webp`), 큰 제목 '이 원본 사진은 이미 인형 같아서 / 코스프레 할 이유가 없어 보이는데요?', 서버 문구, '다른 사진 고르기'(대상 변경과 같은 경로: 사진 2장 이상이면 고르기, 1장이면 업로드 안내)·'닫기', PROVIDER_INPUT_BLOCKED일 때만 '이번 시도로 기회는 차감되지 않았어요.'. 다른 오류는 그대로.
- 변경: `AiPhotoDialog.tsx`(inputBlocked 상태), `ai-photo.module.css`(.inputBlocked 계열, publishOfferArt·publishOfferActions 재사용), 새 테스트 `tests/ai-photo-input-blocked.test.cjs`.
- 검증(맥, 2026-11-23 22:5x KST, worktree npm ci): typecheck 0, 새 테스트 5/5, `npm test` 865건 810 통과·52 실패 — origin/dev 기준 860건 52 실패와 실패 목록 동일. 대조: origin/dev 화면에 새 테스트를 돌리면 4건 실패(다른 오류 대조 1건만 통과).
- 미확인: 실제 브라우저·휴대폰 화면 확인 안 함(시안 대비 픽셀 비교 없음).

## 2026-11-23 AI 사진 리뷰 개편 화면 (feat/review-reward-tiers) — dev까지

- 사용자 결정: 별 5·'좋아요' 기본 선택, 제출 시 defaultsKept(별점·평가를 건드리지 않았으면 true), 보상 안내 '별점만 하트 10 · 한마디까지 쓰면 하트 30'(비회원 '별점만 체험 이용권 0.5장 · 한마디까지 쓰면 1장', 서버 status.reward 값으로 표시). 입력란 이름 '한마디', 'OpenAI(해외)로 보내요·개인정보 쓰지 마세요' 즉시 안내. 서버가 REVIEW_COMMENT_UNCLEAR로 거부하면 안내 문구 표시·초안 유지. 근거: FTC 16 CFR 465.4(리뷰 내용(긍정·부정)을 조건으로 한 보상 금지, Cornell LII 원문 2026-11-23 확인), 공정위 「추천·보증 등에 관한 표시·광고 심사지침」(사용자 인용, 이번 작업에서 원문 재확인 안 함) → 보상은 점수 무관, '한마디 작성 여부'로만 차등(사용자 선택).
- 변경: `AiPhotoReview.tsx`(defaultReviewDraft, reviewRewardText), `AiPhotoDialog.tsx`(status.reward 전달), 타입 AiReviewReward/defaultsKept, css .reviewReward.
- 검증(맥, 2026-11-23 16:3x KST, worktree npm ci): typecheck 0, `npm test` 860건 805 통과·52 실패 — origin/dev 기준 859건 52 실패와 실패 목록 동일(diff 없음), 새 테스트 1건(비회원 문구·기본값 플래그·거부 후 초안 유지). 대조: defaultsKept 항상 true로 바꾸면 1 실패, 보상 문구 제거 시 1 실패.
- 미확인: 실제 브라우저 화면 확인 안 함, 비회원 체험 동의 화면 문구는 그대로(동의 판 올림 여부 사용자 결정).

## 2026-11-23 의상 '성공률 낮음' 태그를 서버 일일 계산값으로 (feat/costume-low-success-batch) — dev까지

- 사용자 결정: 서버 워커가 매일 최근 14일 기록으로 다시 계산(서버 PROGRESS 같은 날짜 항목). 프론트는 `GET /api/v1/ai-photo/low-success-costumes`의 ids를 쓰고, null·오류·형식 이상이면 정적 `AI_PHOTO_LOW_SUCCESS_COSTUME_IDS`(7개) 폴백.
- 변경: `lib/api/ai-costume-low-success.ts`(쿠키 없이 페이지당 1회 요청, 결과 공유), `features/service/useLowSuccessCostumeIds.ts`(첫 화면은 정적 목록, 응답 오면 교체), `AiPhotoWardrobe.tsx`가 훅 사용(편집기·랜딩 공통). 인기순 정렬(ai-photo-popularity.ts) 손대지 않음.
- 검증(맥, 2026-11-23 15:3x KST, node_modules는 같은 lock 체크아웃 복제): `tests/ai-photo-costume-desktop.test.cjs` 6/6(새 2건: 서버 목록이 태그 대체·null이면 정적 7개·빈 목록이면 태그 없음, API 클라이언트 성공·null·실패 envelope·잘못된 id·네트워크 오류·요청 1회·credentials omit). 대조: 훅이 응답을 무시하게 바꾸면 1건 실패 확인 후 복원. 전체 node --test 859건 중 실패 52(변경 전 857건 실패 52, 실패 목록 동일), typecheck 0, check:layers 통과.

## 2026-11-23 비회원 체험 동의 화면 보상 문구 (/pilot-work 문서·문구 동기화) — dev까지

- 사용자 합의(/pilot-work 2026-11-23): 체험에도 이용권 보상(첫 게시·첫 공유, 처리방침 17항·약관 13조)이 있으므로 GuestTrialConsent '…댓글, 후원, 멤버십이 없고, 하트 같은 보상은 주지 않아요.' → '…댓글·후원·멤버십은 없고, 체험 이용권 보상은 개인정보 처리방침 17항과 이용약관 13조를 따라요.' '서버 보안키로 바꾼 값' 문구는 사용자 결정으로 유지.
- 프론트 전체 검색('보상은 주지/보상이 없/하트 같은 보상' 등): 다른 '보상 없음' 표현 없음(ReferralCard의 월 상한 초과 '보상하지 않아요'는 친구 초대 규칙이라 해당 없음). 기존 테스트 중 이 문구를 검사하는 것은 없어 tests/guest-trial-consent-copy.test.cjs 추가.
- 검증(맥, 2026-11-23, npm ci 후): npm run typecheck 0, node --test tests/guest-trial-consent-copy.test.cjs 2/2. 대조: 컴포넌트를 이전 문구로 되돌리면 1번 테스트 실패(1/2), 검사기는 이전 문장에서 '보상 규칙 없음·보상은 주지 않·하트 같은 보상' 3건을 잡음.

## 2026-11-21 쿠팡 의상 카드 2안 운영 승격

- 승인 범위는 개발 `904b11d`에서 확인한 쿠팡 파트너스 의상 카드 2안의 프론트 적용. GitLab·GitHub 운영 기준 `0383b21`에 쿠팡 변경만 옮겼으며 다른 개발 브랜치 변경은 승격 범위에 포함하지 않았다. 추가 사용자 지시에 따라 카탈로그 전 의상에 확대했다. 세일러 1종의 기존 제휴 연결은 유지하고, 나머지 의상은 쿠팡 일반 검색을 연다. 게임·애니메이션 의상의 후원 및 유료 공개 제한은 유지한다.
- macOS `npm run typecheck`, `node --test tests/costume-shop-links.test.cjs` 1/1, `git diff --check` 종료 0. 운영 빌드는 devbox 여유 공간 8GiB 및 Docker 검사 통과 후 기존 릴리스 도구로 진행한다. 맥은 복구본 수거에 사용한다. 운영 완료 검증 대기.
## 2026-11-21 전 코스튬 의상 카드 확대

- 일반·게임·애니메이션 카탈로그 353개 전부 의상 카드를 연결한다. 일반 세일러 1종은 기존 발급 파트너스 링크·수수료 고지를 유지하고, 그 외 코스튬은 의상명(작품 의상에는 작품명 포함)으로 쿠팡 일반 검색을 연다. 작품 의상은 기존 정책대로 제휴 수수료가 붙지 않고, 게시물 후원 및 유료 공개 제한도 유지한다. 검색 결과의 상품 재고·정품·라이선스는 보장하지 않는다. [쿠팡 파트너스 공식 안내](https://partners.coupang.com/) 2026-11-21 확인.
- `904b11d` 위의 macOS `npm run typecheck`, `node --test tests/costume-shop-links.test.cjs` 2/2(353개 전체 순회), `git diff --check` 종료 0. 먼저 개발 서버에서 배포·확인 후 운영 승격한다.

## 2026-11-21 쿠팡 의상 카드 2안 개발 반영

- 확정 2안으로 결과 행동 버튼 아래에 의상 카드를 배치했다. 등록된 프리셋 사진 56px와 우하단 쿠팡 아이콘 25px, 오른쪽 ‘쿠팡에서 보기’, 아래 기존 수수료 고지를 연결한다. 링크는 생성 성공한 결과에만 대응하며 새 탭 제휴 속성 유지. 쿠팡 아이콘 출처는 [쿠팡 앱의 App Store 등록 정보](https://apps.apple.com/kr/app/id454434967), 확인일 2026-11-21. 3안 코드는 `.local/coupang-design/shopping-bar-option3.patch`에 보존.
- `9a9ee43` 위 변경에 대한 macOS `npm run typecheck`, `node --test tests/costume-shop-links.test.cjs` 1/1 및 `git diff --check` 종료 0. 사용자가 개발 배포만 승인. `904b11d` GitLab·GitHub dev 동기화. 개발 자동 배포가 바로 시작되지 않아 devbox `~/crefans-dev/deploy-dev.sh` 직접 실행, 프론트만 교체, 종료 0·점검 실패 0건(`deploy-logs/20261121-095512.log`), 마지막 성공 SHA `904b11d`. 09:58 KST 개발 HTTPS 쿠팡 아이콘 파일 바이트 일치, macOS Chromium `CREFANS_CARD_TEST_ORIGIN=https://www-dev.crefans.com node .local/coupang-design/verify-costume-card.cjs` 종료 0. 실제 개발 UI 320/390px, 썸네일·아이콘·고지·실패 시 이전 링크 유지·미등록 숨김 검증. 생성 응답 대역, 제휴 링크 호출 0회. 이미지 `.local/coupang-design/costume-card-dev.png`, SHA-256 `cbb86f308af1cb1426d4af5a8f831d79c8a7203d6300f2d53ef8cabc12c7b0f0`. 운영 변경 없음.

## 2026-11-21 쿠팡 의상 카드 2안 · 썸네일 배지 시안

- 사용자가 멤버십 썸네일과 같은 방식의 배치를 요청했다. `components/crefans/MembershipThumb.tsx`와 `membership-thumb.module.css`의 썸네일 56px 및 우하단 작성자 배지 패턴을 참고해 2안을 별도 제작했다. 의상 썸네일 우하단에 쿠팡 앱 아이콘을 겹치고, 오른쪽 링크 버튼과 하단 제휴 고지를 둔다. [쿠팡 공식 App Store 등록 정보](https://apps.apple.com/kr/app/id454434967) 2026-11-21 확인. 앱 아이콘은 시안에만 사용했다.
- 09:49 KST 프론트 `9a9ee43` 기준, 기존 3안 미커밋 코드를 유지했다. macOS Chromium `node .local/coupang-design/render-card-badge.cjs` 종료 0, 390px 너비·썸네일 우하단 겹침·정확한 고지·외부 요청 0회 및 육안 확인. `.local/coupang-design/card-badge-mobile.png`, SHA-256 `3d694c29a1eb0d5599d50c35f7ac0f4d78966fee09b5104635428564aeed4fac`. 2안은 디자인 시안 단계.

## 2026-11-21 AI 사진 결과 쿠팡 링크 3안 구현

- 결과 이미지 그룹 아래 진한 보라색 쇼핑 바를 붙이고 쇼핑백·의상명·제휴 링크·‘쿠팡에서 보기’를 한 영역으로 표시했다. 공유·사진 결정보다 앞에 위치한다. 고지 문구 원문과 기존 일반 의상 매핑·새 탭 동작 유지. 새 생성에 성공했을 때만 링크를 갱신해, 재생성이 실패해 이전 결과가 살아나면 이전 의상 링크도 그대로 보인다.
- 09:48 KST 프론트 `9a9ee43` 위 로컬 미커밋 변경. macOS `npm run typecheck`, `node --test tests/costume-shop-links.test.cjs` 1/1, `git diff --check` 종료 0. 실제 로컬 Next.js를 Chromium 390×844에서 가상 생성 응답으로 실행해 결과 사진과 쇼핑 바 사이 1px 미만, 링크 높이 44px 이상, 고지 연결, 실패 시 이전 링크 유지, 미매핑 의상 숨김, 외부 요청 0회 확인했다(`node .local/coupang-design/verify-shopping-bar.cjs`, 종료 0). 캡처 `.local/coupang-design/shopping-bar-mobile.png` SHA-256 `35f467e7e429aeb3a7144ef42587545df6aecf4f9d0e8f17290872c55ced55e7`. 커밋·푸시·배포 전.

## 2026-11-21 AI 사진 결과 화면 쿠팡 파트너스 디자인 시안

- 09:42 KST `feat/coupang-costume-link` 작업본은 확인 시 clean. 프론트 변경은 `b8e4c15`와 `9a9ee43`에 커밋됐으며 개발 서버 마지막 성공 SHA는 `9a9ee4323218`. 개발 PC의 운영 브랜치 참조 `ae0979c`에서 링크 모듈 미포함 확인. 결과 행동 버튼 아래 일반 의상의 등록된 제휴 링크만 표시하며 현재 매핑은 세일러 코스튬 1종. 링크는 일치 상품 하나가 아닌 의상 검색으로 연결되는 것으로 소스에 기록돼 있다. 실제 제휴 링크 호출·운영 변경 없음.
- 보유 세일러 프리셋 예시로 1안 핑크 버튼, 2안 의상 카드, 3안 사진 아래 쇼핑 바를 제작했다. 기존 고지 문구 유지. macOS Chromium `node .local/coupang-design/render.cjs` 종료 0, 시안 3장·390px 넘침 없음·고지 문구·외부 전송 0회 및 합본 육안 확인. `node --test tests/costume-shop-links.test.cjs` 1/1. 합본 `.local/coupang-design/coupang-link-concepts.png` SHA-256 `13302829788937fa65751dcd0c8eff72b1c3f5463c3c5f292313b7ee92569fef`. 시안만 제작, 앱 코드 수정·배포 전.

## 2026-11-21 하트 미니게임 빗나감 피드백(−1·빨간 피격 비네트) — 개발만 (feat/heart-miss-feedback)

- 사용자 지시(02:0x KST): 하트 게임에서 빈 공간이나 하트가 아닌 아이콘을 누르면 마이너스 표시, 또는 동시에 FPS 피격처럼 화면 상하좌우 빨간 그라데이션. 개발에만 배포.
- 기존: 별사탕·달은 −1 터짐이 이미 있었고, 빈 공간 터치는 하트 1개를 조용히 차감(표시 없음).
- 변경(`components/crefans/studio/AiPhotoWaiting.tsx`, `ai-photo.module.css`): 빈 공간 터치 시 누른 자리에 빨간 「−1」이 떠오르며 0.65초 뒤 사라짐(최근 5개까지). 감점(빈 공간·별사탕·달)마다 화면 전체 가장자리 빨간 비네트 0.45초(HitVignette — manual popover로 모달 다이얼로그 위 최상위 레이어, pointer-events 없음, document.body로 portal). 하트는 비네트 없음. 점수 규칙·서버 기록은 그대로. 감소 동작 설정에서는 −1 고정 표시·비네트 짧게.
- 검증(맥): `node --test tests/ai-photo-heart-game.test.cjs` 2/2(새 테스트: 탭 좌표에 −1, 감점마다 flash 증가, 하트는 증가 없음), 대조: 변경 전 컴포넌트로는 새 테스트 실패. `tsc --noEmit` 오류 없음. 로컬 next dev(/preview/studio/content/new, 목업 대기 시간만 브라우저에서 늘림)에서 하트 게임 실제 클릭: −1이 탭 위치(빨강)에, 비네트는 body 직속·:popover-open·fixed 1024×768·투명도 0→0.94(0.1초)→0.08(0.4초)→닫힘(0.6초). 체험 기본값 표준 선택도 화면에서 확인.

## 2026-11-21 AI 사진 생성 방식 기본값 빠르게→표준 (feat/ai-photo-default-standard)

- 사용자 지시(01:3x KST): 랜딩 이후 체험하기의 생성 방식 기본값을 라이트(느낌만 빠르게, 0.5장)에서 표준(1장)으로. 맥 빌드로 운영까지 배포.
- 변경: `lib/crefans/ai-photo.ts` AI_PHOTO_DEFAULT_METHOD(standard) 추가·주석, `components/crefans/studio/AiPhotoDialog.tsx` 초기 선택을 목록 첫 항목(fast) 대신 이 값으로(회원 편집기·비회원 체험 공용). 버튼 순서·소모량(0.5/1/2)·서버 차감은 그대로.
- 검증(맥, node --test tests/studio-ai-photo.test.cjs): 95개 중 74 통과·18 실패·3 기타, 실패 18개는 변경 전 origin/dev에서도 동일 목록(기존 실패, 이번 변경과 무관 — 원인 미조사). 기본값 테스트를 standard로 바꿔 통과, 대조: 기존 기대(fast)로 되돌리면 실패 1개 추가.
- 주의: 잔액 0.5장인 비회원은 표준이 기본이라 처음부터 부족 안내가 보임(빠르게로 바꾸면 사용 가능, 기존 부족 안내 흐름 그대로).
- 운영 배포(2026-11-21 01:37~01:41 KST, 사용자 지시 "맥에서라도 이미지 빌드해서 운영까지"): prod 78633be(이 커밋만 cherry-pick, import 줄 충돌만 해소, prod 트리 테스트 결과 동일). 맥에서 git archive 깨끗한 트리 + devbox frontend-build.env(NEXT_PUBLIC 3개) → `infra/platform/Dockerfile` buildx linux/amd64(Next는 맥 네이티브 빌드) 1분 49초 → 검사(카카오·PostHog 키 번들, linux/amd64, revision 라벨, /app 읽기, server.js·static·public·sharp-linux-x64, 번들에 `find(e=>"standard"===e.value)`) → `docker save|gzip -1` 스트림 sha256 일치·load·레이어 일치 → devbox remote/deploy-front.sh(sha256 2a778296…) 운영 bash -s rc=0: frontend `crefans-front:defaultstd-20261121`, feed·landing·terms·health·redirect·static·image·try·landing-ai-image-generation 정상, standard 기본값 번들 2개, 다른 컨테이너 불변.
- 복구본 /Users/ethan/crefans-recovery/20261121/defaultstd-20261121-front(이전 method-copy2-20261120 태그·ID·SHA256SUMS OK) 후 운영 이전 이미지·백업 삭제. 맥 Docker 빌드 캐시 12.3GB 정리. 미실행: 개발 서버 배포(devbox 루트 XFS 손상 수리 후), 실제 체험 화면에서 표준 선택 상태 눈으로 확인.

## 2026-11-19 비로그인 체험 이용권과 첫 게시 보상

- 개발 웹 `4ece774` 배포 실패 0건. 14:35 KST Chromium 390×844에서 버튼 내부가 “만들기”, “3장 보유” 두 항목뿐인 것을 확인했다. 생성과 게시 보상 흐름도 대역으로 통과했다. 근거 `.local/create-button-label/`.

- AI 사진 편집 공용 생성 버튼은 모든 잔액에서 “만들기”와 “n장 보유” 두 텍스트만 표시한다. 생성 방식 카드에서 비용을 확인하며, 만들기 클릭의 잔액 부족 안내와 상점·게시 보상 경로는 기존 동작을 따른다. 집중 검사 11/11, 타입과 diff 검사 통과.

- 개발 웹 `267e89e` 배포 점검 실패 0건. 14:31 KST 개발 Chromium 390×844에서 입력란이 없을 때와 제목·본문이 빈 상태에서 스크롤 후에도 말풍선이 화면과 버튼 위에 보이는 것을 확인했다. 빈 입력에서는 버튼이 비활성, 입력 후 게시와 보상 경로는 공급사 및 게시 대역으로 통과. 캡처와 로그 `.local/persistent-publish-reward/`.

- 보상을 받기 전 게시 작성 화면에서 말풍선과 게시 버튼을 화면 하단에 고정한다. 제목과 본문이 비어 있어도 말풍선이 보이며 버튼은 기존 검증을 따른다. 비회원 편집기 관련 검사 2/2, 타입·diff 검사 통과.

- 14:22 KST 개발 웹 `c2cb37a`의 모바일 Chromium 390×844 캡처 8장. 랜딩·동의·초기 3장·부족 표시와 모달 재개·보상 모달·게시 말풍선·수령 완료·편집 재진입을 확인했다. 캡처와 실행 증거는 `.local/guest-reward/screenshots/`. 생성·게시 대역을 사용하고 실제 게시 및 유료 호출은 0회였다.

- 개발 배포 `c2cb37a`, 종료 0·실패 0건. 14:20 KST 개발 사이트 Chromium 390×844에서 공급사·게시 대역으로 정밀하게 3→1, 자동 모달과 아이콘, 작성 화면의 말풍선, AI 결과만 첨부, 게시 후 1→4, 편집 재진입 잔액 4 확인. 증거 `.local/guest-reward/{deploy.log,result.json,offer.png,composer.png}`. 실제 보상은 서버 격리 DB 거래로 확인. 운영 배포 없음.

- 비회원은 기본 3장. 잔액 1장 이하 또는 선택한 방식의 비용 부족 시 한 번 모달을 보여 주고 부족 버튼으로 다시 열 수 있다. 게시 확인은 직접 하며, 생성 결과가 있으면 첨부하고 결과가 없으면 글을 직접 작성할 수 있다. 게시 화면 버튼 바로 위에 보상 말풍선과 게시 완료 화면에 남은 잔액·편집 계속 버튼을 표시한다. 새 이용권 아이콘은 알파 포함 WebP이며 타입 및 편집기 핵심 검사 11/11.

- 개발 웹 4ece774의 이번 기능 변경만 운영 웹 기준 984552d에 이식했다. 비로그인 보상, 고정 말풍선, 만들기 버튼 관련 운영 후보 검사 13/13 및 타입 검사 통과.

## 2026-11-19 사진 생성 방식 운영 승격

- 개발 fbdeb67에서 확인한 바로 선택 화면과 상점 문구를 운영 기준 1349682 위로 승격한다. 운영 웹에 필요한 기능 커밋만 적용한다. 빠르게 0.5개가 기본이다. 재배포 직후 모바일 화면을 공급사 대역으로 확인한다.

## 2026-11-19 — AI 사진 1장당 생성 방식 바로 선택

- 회원 편집기와 비회원 체험 공용 하단에서 빠르게(기본, 0.5개), 표준(1개), 정밀하게(2개)를 고른다. 버튼에 소모량과 소수 잔액을 표시한다. 부족한 방식은 생성 요청 없이 회원은 상점, 비회원은 가입 안내로 연결하며, 잔액에 맞는 방식으로 다시 선택할 수 있다.
- 공용 multipart의 `generationMethod`에 선택한 값만 보내며 비용과 모델은 서버에서 결정한다. 성공 응답의 잔액을 그대로 표시하고 부족 오류에서는 잔액을 다시 조회한다. 프리뷰 대역도 0.5개를 계산한다.
- 2026-11-19 12:50 KST, macOS/Node 22.7.0, 기준 `origin/prod@1349682`. `node --test --test-name-pattern='generation methods|single-image flow|compact stages|zero available|guest with no tries|create availability|mock edit:|reset ticket:|heart game' tests/studio-ai-photo.test.cjs` 11/11, `node_modules/.bin/tsc --noEmit --incremental false`, `git diff --check` 종료 0. 회원·비회원 각각 3.5→1.5→0.5→0, 0.5 잔액에서 2개 선택 시 부족 1.5 및 생성 0건, 실패 후 잔액 유지 확인. 공급사 대역을 사용했다.
- 편집기 하단 실제 마크업·CSS를 격리한 Chromium에서 뷰포트 320×568, 390×844, 667×375 모두 버튼 문구·잔액 겹침과 가로 넘침이 없고, 라디오 높이 47px·키보드 화살표 이동을 확인했다. 위 테스트 전체는 72/88로 실패 16건 모두 기준 커밋에서 재현(기준 66/86, 실패 20). `npm run check:docs`는 기준과 동일하게 연결된 서버 문서 누락 및 계약 증거 만료로 실패했다. 개발 서버 확인은 배포 후 수행한다.

- 상점은 구독·횟수권 잔액을 이용권 개수로 표시하고 잔여 0.5개도 환불 가능하다. 1개당 209원일 때 0.5개 예상 환불액 104원과 기존 결제/환불 화면을 로컬 대역으로 확인했다. 관련 상점·무통장·경로 검사 21/21. 랜딩과 도움말의 체험 안내도 이용권 10개로 일치시켰다.

## 2026-11-19 비회원 AI 사진 체험 기본 원본 교체

- 비회원 체험에 처음 자동 첨부하는 사진을 얼굴이 보이는 회색 후드 정면 원본으로 교체했다. 기존 공개 파일 `public/illustrations/landing/ai-photo/base-v1.webp`를 재사용한다. 호시노 교복이 두 번 실제 생성된 실험의 첫 입력 PNG와 이 파일의 720×900 RGB 픽셀 SHA-256이 `2f8e72a712030fc8d63384049ab01bfee06a74d8fbe39ea964a6ab475c40c7d5`로 일치했다. 두 실험 모두 결과 1장, HTTP 200. 이번 작업 중 새 유료 생성은 0회다.
- 기준 `origin/prod@66a4e6c`, macOS arm64 Node 22.7.0. `node --test --test-name-pattern='guest trial editor|AI photo decision|guest caption fields' tests/content-post-preview.test.cjs` 3/3. 실제 GuestTrialPage에서 정적 파일을 요청해 업로드하는 바이트와 편집 화면이 여는 첨부 ID를 검증했다. 종전 버전은 예전 거울 사진 URL로 대조 검사에 실패했다. `tsc --noEmit --incremental false`, `git diff --check` 종료 0. 해당 테스트 파일 전체는 14/15였고, 운영자 숨김 게시물 행 수 기대값 오류 1건은 변경 전에도 재현됐다. 근거는 `.local/front-sample/`에 보관했다.

## 2026-11-19 — 미츠리 하오리 의상 선택 복구

- 공용 의상 카탈로그에서 기존 미츠리 하오리(`6ee320`)를 다시 표시한다. 귀멸의 칼날 31종, 전체 353종이며 원래 카드 이미지와 가발·소품 참조를 유지한다.
- 로컬 Node 22.7.0, 기준 `origin/prod@48d3ba0`. 10:08 KST 랜딩 검색·선택과 편집기 선택·요청 ID 검사는 변경 전 두 건 모두 카드 미발견으로 실패, 변경 후 통과했다. 관련 카탈로그·성별·요청을 포함한 6건, 타입 검사, diff 검사 종료 0.
- `node --test --test-name-pattern='Mitsuri Haori|costume categories:|catalog request IDs|every costume card|complete cosplay look' tests/ai-photo-landing.test.cjs tests/studio-ai-photo.test.cjs`로 재현한다. 편집 요청은 대역으로 검증했다. `npm run check:docs`는 종전부터 있던 문서 증거 만료 항목을 포함해 실패했다.

## 2026-11-19 — 모바일 AI 본문 입력란 두 줄 높이

- 767px 이하에서 체험 captionFields 본문만 line-height1.5·높이3em+패딩/테두리26px로 조정(내용2줄). 공용120px 최소 높이 해제, 긴 내용 내부 세로 스크롤. 데스크톱 및 일반 작성 입력란 유지.
- 실제 CSS 격리 Chromium390px: 글자16px·줄24px·전체74px, 긴 내용 scrollHeight768>clientHeight72. 1280px: 기존12줄 높이333px 유지. 소스 assertion·diff 검사 종료0. 증거 `.local/body-icons/caption-mobile-height.json`(시각·커밋·CSS해시).
- 로컬 미커밋·미배포. 앞선 변경·개발 배포 차단 상태 유지.

## 2026-11-19 — AI 내용 작성 후 입력란 공개

- 체험 captionMode의 ‘AI로 내용 작성’ 오른쪽 설명 제거, 미사용 captionHint CSS 제거. 제목/본문은 captionReady(작성 성공 시 true) 이후에만 렌더. 일반 게시물 편집 입력란은 유지.
- 최초 작성 전·작성 중·최초 실패는 입력란 숨김, 성공 후 값과 함께 공개·수정 가능. 재작성 실패 시 이전 내용/입력란 보존. 실패 기본 문구를 직접 입력 안내에서 재시도 안내로 변경.
- 실제 React 편집기 대역 caption 테스트 통과(미노출/로딩/실패/성공/수동수정/재실패), 타입 검사·diff 검사 종료0. 증거 `.local/body-icons/caption-reveal.log`, `caption-reveal-verification.json` 시각·커밋·해시. 브라우저 시각·실공급사 검증 미실행.
- 이전 변경과 함께 로컬 미커밋·개발/운영 미배포. 기존 개발 배포 차단 미해소.

## 2026-11-19 — 사진 결정 시 최초 원본 자동 교체

- AiPhotoDialog의 기존 sourceOrigins 계보로 확정 결과의 최초 원본ID를 부모에 전달. 계속 보정/자르기 계보 유지, 현재 images에 있는 원본만 대상으로 중복 제거. 결정 전에는 원본 제거 없음.
- ManagementPages 양쪽 레이아웃의 onAdd가 해당 원본만 기존 removeMedia로 제거 후 결과 추가. 다른 사진/동영상 보존. 새 업로드는 기존 draftMedia 폐기 규칙 사용; 이미 저장된 게시물 사진 파일은 직접 폐기하지 않음. 첨부 상한에 원본 교체 자리 포함, 가득 찬 상태에서도 편집 진입 가능.
- 실제 React 테스트: 가득 찬 첨부 교체·반복 보정 최초 원본 추적2건, 부모 일반/회원 레이아웃 첨부 보존1건 통과. 타입 검사·diff 검사 종료0. 증거 `.local/body-icons/photo-replacement-verification.json`, `photo-replace-dialog.log`, `photo-replace-parent.log`. 대역 생성이며 실제 공급사/운영 파일 삭제 검증 아님.
- 로컬 미커밋·개발/운영 미배포. 기존 개발 배포 차단 미해소. 앞선 신체 독립 조절/랜딩 문구/말풍선 변경도 포함된 작업본.

## 2026-11-19 — 신체 보정 슬라이더 독립 조절 버그 수정

- 원인: bodySelection이 단일 key/value이며 changeBody가 기존 body 요청 전체를 제거. 항목별 값 맵으로 변경하고 전체 활성 신체 보정 요청을 재구성. 한 슬라이더를0으로 되돌려도 다른 값/요청 유지. 요청 길이 초과로 적용 거절 시 값도 유지. 성별 계열 변경·새 결과 편집·사진 결정 시 기존 전체 초기화 유지.
- 여성3종/남성4종 독립 값 및 요청 누적, 한 항목 원본 복귀, 다른 프리셋 보존을 테스트. 실제 React 대화상자의 연속 조절·대역 생성 요청 및 성별 초기화 포함 집중4건 통과. 단일 선택 동작을 재주입한 대조 검사 실패 확인. 타입 검사·diff 검사 종료0.
- 관련 기존 테스트 전체는87건 중65통과22실패. HEAD 변경 전에도 같은22건 실패(이전 마스크/카테고리/화면 요구사항 불일치); 새 실패0. 이전 단일 선택 기대 테스트2건은 새 요구사항으로 갱신. 증거 `.local/body-icons/body-independent-verification.json`, `body-focused.log`, `body-baseline-tests.log`, `body-updated-tests.log`, `body-independent-negative.log`.
- 대상 파일 AiPhotoDialog.tsx, AiBodyAdjustments.tsx, lib/crefans/ai-photo.ts 및 회귀 테스트. AGENTS 단일 선택 규약 수정. 로컬 미커밋, 개발/운영 배포·실제 AI 공급사 검증 없음. 앞선 개발 배포 차단 미해소.

## 2026-11-19 — 랜딩 100억+가지 조합 확정

- 사용자 확인에 따라 섹션 제목을 ‘100억+가지 조합’으로 교체.
- 카탈로그 실측: 여성 메이크업16종 다중선택(미선택 포함2^16) × 표정16 × 포즈60 × 배경142 × 구도9 × 촬영컨셉4 =321,619,230,720가지 설정 조합. 원본 유지 제외·프롬프트 중복 제거. 가장 긴 조합은 실제 buildAiPhotoPrompt 여성 요청 기준838자(상한2000). 의상·신체 보정은 산식 제외. 실제 생성 성공/서로 다른 결과 사진 수 보장 아님.
- node assertion·git diff --check 종료0. 증거 `.local/body-icons/landing-100-billion-verification.json`에 시각·기준커밋·파일해시·계산 기록. 로컬 미커밋·미배포, 이전 개발 배포 차단 유지.

## 2026-11-19 — 1만 이상 조합 문구 근거 확인

- 실제 ai-photo-presets 카탈로그를 TS loader로 읽고 원본 유지 제외·정규화 프롬프트 중복 제거: 표정16×포즈60×배경142=136,320개 선택 조합. 의상·메이크업·구도 등은 계산에서 제외. 세 항목 요청 합산 최대153자로2000자 제한 이내.
- 랜딩 pick의 카테고리별 선택 보존과 편집기 selectedPresets 누적·combined 요청 코드를 확인. 선택 가능한 설정 조합 수이며 실제 서로 다른 결과 사진 수나 모든 생성 성공을 의미하지 않음.
- 로컬 node 계산 종료0, 시각·기준 커밋·결과 `.local/body-icons/preset-combination-count.json`. 배포/실공급사 호출 없음. 10,000+ 문구 변경 전에는 미계산 상태였으며 이번에 근거를 확인함.

## 2026-11-19 — 모더니아 추천 말풍선 빨강·애니메이션

- 랜딩/편집기 초기 니케 유지 확인. 공용 모더니아 말풍선 ‘가장 인기 있어요’를 빨강#dc2626·흰색으로 변경, 꼬리도 빨강. 1.8초 주기로4px 위아래 이동하며 모션 감소 설정이면 정지. 모더니아 선택 시 숨김 유지.
- 실제 컴포넌트 SSR(니케 초기값·말풍선1개·선택 시 숨김), CSS 소스 assertion, diff 검사 통과. `.local/body-icons/modernia-red-animation-verification.json` 시각·커밋·CSS해시 기록. Chromium은 환경 권한으로 기동 실패하여 브라우저 시각 검증 미완료.
- 이전 문구 수정과 함께 로컬 미커밋·미배포. 개발 배포 차단은 아직 해소되지 않음.

## 2026-11-19 — 랜딩 유의사항 제목 간소화

- AiPhotoLanding.tsx의 ‘꼭 지켜 주세요’를 ‘유의사항’으로 변경. 안내 본문·구조·스타일 유지.
- 정확한 제목 교체·이전 제목 미존재 assertion 및 git diff --check 종료0. 증거 `.local/body-icons/landing-rules-copy-verification.json`에 시각·기준 커밋·파일SHA256 기록. 소스 검증만 수행.
- 앞선 조합 수 제목 변경과 함께 로컬 미커밋·미배포. 개발 배포 차단 상태 유지.

## 2026-11-19 — 랜딩 편집 섹션 제목 변경

- AiPhotoLanding.tsx의 ‘고를 수 있는 편집’을 사용자 지정 ‘10,000+개 이상의 조합’으로 변경. 구조·스타일 유지.
- 정확한 제목 교체·이전 문구 미존재 assertion, git diff --check 종료0. 증거 `.local/body-icons/landing-combinations-copy-verification.json`에 시각·기준 커밋·파일SHA256 기록. 문구 변경 범위 소스 검증이며 브라우저 검증 미실행.
- 로컬 미커밋·미배포. 이전 개발 배포 차단 상태 유지.

## 2026-11-19 — 니케 추천·모바일 스크롤 개발 배포 차단

- 사용자 명시적 개발 배포 요청에 따라 기능29c3505를 개발 통합 브랜치에 병합 완료. SSR 검사와 git diff --check 종료0.
- origin/dev·github/dev push 및 deploy-dev.sh front 실행은 자동 승인 검토에서 승인 근거 부족이라는 이유로 거부되어 실행되지 않음. 우회하지 않음. 실제 개발 서버는 이전602e555 상태이며 새 변경 배포·실제 화면 검증 미완료.
- 다음: 사용자 재승인 후 두 원격 dev 동기화 → 개발 배포 → 니케 초기값/모더니아 말풍선 선택 전후/모바일 가장자리 스크롤 실제 화면 확인. 운영 배포 범위 아님.

## 2026-11-19 — 의상 초기 니케·모더니아 선택 유도

- 랜딩/편집기 의상 초기 카테고리를 니케로 통일. 모더니아4a0c8f 카드 이미지 하단에 사용자 지정 ‘가장 인기 있어요’ 핑크 말풍선 표시. 자동 선택 없음, 선택하면 말풍선 숨김. 인기 문구는 사용자 지정 고정 카피이며 실시간 통계 기반 아님.
- 실제 공용 컴포넌트 SSR로 첫 페이지 말풍선1개, 선택 시 제거 확인. 양쪽 초기값 소스 검사·타입 검사·diff 검사 통과. 증거 `.local/body-icons/check-modernia-hint.cjs`, `modernia-hint-verification.json`(시각·커밋·해시). 브라우저 상호작용 미검증.
- 모바일 랜딩 가장자리 스크롤 개선과 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 모바일 랜딩 코스튬 스크롤을 화면 양끝까지 확장

- 검색 카테고리 ChipRow의 여백 상쇄·내부 패딩 방식 참고. 767px이하 looks를100vw로 확장, 가운데 기준 음수 마진과 내부 여백으로 첫 카드 기존 위치 유지. 넓은 모바일에서도440px 기준 기존 시작점 유지, heroDemo min-width0로 페이지 가로 넘침 방지. 데스크톱 유지.
- 실제 개발 랜딩에 로컬 CSS override를 적용한 Chromium390/600/1280px 검사: 첫 카드 좌표 전후 동일, 모바일 스크롤 영역 x0·폭viewport, 가로 이동 가능, 문서 overflow 없음, 데스크톱 변화 없음. 종료0. diff 검사 종료0.
- 증거 `.local/body-icons/check-landing-edge-scroll.cjs`, `landing-edge-scroll-verification.json`(시각·기준커밋·CSS해시), `landing-edge-scroll-mobile.png`. 개발 서버 변경 배포는 미실행, 로컬 코드/문서 미커밋.

## 2026-11-19 — 랜딩52px·0원 체험·사진 카드 개발 배포 완료

- 기능c32639f → dev602e5555e436b889209154c2f72afd4ea83384cc. origin/dev·github/dev push, last-success SHA 일치. deploy-dev.sh front 종료0, 빌드·타입 검사·기동·스모크 통과. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-025341.log`.
- 실제 개발 랜딩 Chromium390/1280px: 로그인 없이0원 체험2곳·무료 체험 미존재, 사진 카드 padding0·사진 너비 꽉 채움·이름 absolute, 원본 유지6종52×52px 확인. 모바일 카드 스크린샷 시각 확인.
- 증거 기능 작업본 `.local/body-icons/verify-dev-landing.cjs`, `dev-landing-verification.json`, `dev-landing-cards-390.png`, `dev-landing-original-390.png` 및1280px판. AI 생성 요청 없음. 운영 배포 없음. 이 완료 기록만 로컬 미커밋.

## 2026-11-19 — 랜딩 코스튬 선택 카드 사진 꽉 채우기

- look 카드84×105px·padding0, 사진100% cover, 하단 흰색 이름+어두운 그라데이션 오버레이. 긴 이름 줄바꿈, 선택 상태 핑크 안쪽 테두리, 포커스 유지. 기존168×210 썸네일 사용.
- 실제 CSS·실제 썸네일 격리 Chromium390/1280에서 카드 padding0·사진 너비 일치·라벨 카드 내부 확인. 모바일 시각 확인, diff 검사 종료0. 증거 `.local/body-icons/preview-landing-look.cjs`, `landing-look-verification.json`(시각·커밋·CSS해시), `landing-look-390.png`.
- 랜딩52px·0원 체험 문구와 함께 미커밋·개발/운영 미배포. 전체 앱 검증 미실행.

## 2026-11-19 — 랜딩 무료 체험을0원 체험으로 통일

- AI 사진 랜딩 CTA4곳 무료 체험→0원 체험. 메인/하단 ‘로그인 없이0원 체험’, 헤더 ‘0원 체험’, 프리셋 CTA ‘이 프리셋으로0원 체험’(실제 문구 띄어쓰기 유지). 링크·체험 전달 동작 유지.
- 소스 assertion으로4곳 교체·기존 문구 미존재 확인, diff 검사 종료0. 증거 `.local/body-icons/landing-zero-won-copy.json`(시각·커밋·SHA256). 브라우저 미실행. 랜딩52px 변경과 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 랜딩 원본 유지 아이콘도52px 적용

- AiPhotoLanding의 원본 유지6종에 편집기와 동일 keepOriginalPreview 공용 래퍼 및52px 이미지 적용. 기존 랜딩 프리셋 높이 변수·다른 카드 유지.
- 소스 연결 assertion, 타입 검사·diff 검사 종료0. 공용 CSS52px 검증은 앞선 증거 재사용. 증거 `.local/body-icons/landing-original-52-verification.json`(시각·커밋·파일SHA256). 랜딩 전체 브라우저 검증 및 개발/운영 배포 미실행, 미커밋.

## 2026-11-19 — 원본 유지52px 개발 배포 완료

- 기능552a25f → dev7daf1b2ea1cbc362260c31e3077164878fd238a3. origin/dev·github/dev push, last-success SHA 일치. deploy-dev.sh front 종료0, 빌드·타입·기동·스모크 통과. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-024801.log`.
- 실제 개발 카탈로그 Chromium390/1280px에서6종 원본 유지 렌더52×52px·원본96px 확인. 기존 간격/미노출/의상 순서 검사도 통과. 증거 기능 작업본 `.local/body-icons/verify-dev-original-52.cjs`, `dev-original-52-verification.json`.
- 카탈로그 대역 데이터 검증, 실제 AI 요청 없음. 운영 배포 없음. 이 완료 기록만 로컬 미커밋.

## 2026-11-19 — 원본 유지 아이콘 52px로 조정

- 사용자 지정52px를 JSX width/height 및 CSS에 반영. 카드 높이·중앙 배치·이미지 자산 유지.
- 실제 CSS 격리 Chromium390/1280px에서6종52×52px 확인, diff 검사 종료0. 증거 `.local/body-icons/check-keep-original-52.cjs`, `keep-original-52-verification.json`(시각·커밋·해시). 전체 앱 검증·개발/운영 배포 미실행, 미커밋.

## 2026-11-19 — 원본 유지 48px 아이콘 개발 배포 완료

- 기능796afcf → dev0f2a1a9dde0f0d471e5864d2515b01550ed34cb1. origin/dev·github/dev push 및 last-success 일치 확인. 공식 deploy-dev.sh front 종료0, 빌드·타입 검사·기동·스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-024316.log`.
- 실제 개발 도메인 Chromium390/1280px 공용 편집 모달에서 원본 유지6종 모두 렌더48×48px·원본96px 확인. 기존24px 섹션 간격·세부 지정/중복 횟수 숨김·버튼 잔여 표시·모더니아 위치 검사도 통과.
- 증거 기능 작업본 `.local/body-icons/verify-dev-small-original.cjs`, `dev-small-original-verification.json`. 카탈로그 대역 데이터, 실제 AI 생성 요청 없음. 운영 배포 없음. 이 결과 기록만 로컬 미커밋.

## 2026-11-19 — 원본 유지 카드 아이콘 크기 축소

- 원본 유지6종을 전용 프리뷰 래퍼로 감싸 기존 카드 이미지 영역 높이 유지, 중앙48×48px 표시. 96px 투명 원본을 사용하므로2x 해상도 지원. 다른 실제 프리셋 이미지 크기는 유지.
- npm run typecheck·git diff --check 종료0. 실제 CSS 격리 Chromium390/1280에서6종 모두48px·원본96px·프레임144px 확인. 증거 `.local/body-icons/check-keep-original-size.cjs`, `keep-original-size-verification.json`(시각·커밋·해시), `keep-original-small.png`. 전체 앱 검증·개발/운영 배포 미실행, 미커밋.

## 2026-11-19 — 프리셋·간격·미노출 누적 변경 개발 배포 완료

- 기능9f2b665 → dev38e9d998b22c97f51a8c3e067a0eebda7642afc1, origin/dev·github/dev push 및 last-success 일치. 타입 검사·diff 검사 종료0. deploy-dev.sh front 종료0, 빌드·기동·스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-023731.log`.
- 실제 개발 도메인 카탈로그 Chromium390/1280px: 옷 세부 지정 스위치 없음, 중복 남은 생성 횟수 없음·버튼 남은10회 유지, 니케 모더니아4번째(누아르의 기존 자리), 6개 탭 원본 유지 소프트3D 이미지, 비율 아래24px 간격 확인. 모바일 스크린샷 시각 확인.
- 증거 기능 작업본 `.local/body-icons/verify-dev-cleanup.cjs`, `dev-cleanup-verification.json`, `dev-cleanup-390.png`, `dev-cleanup-1280.png`. 카탈로그 대역 데이터, AI 생성·적립 요청 없음. 운영 배포 없음. 이 결과 기록만 로컬 미커밋, 아래 미배포 기록을 대체함.

## 2026-11-19 — 니케 모더니아·누아르 바니 위치 교환

- 공용 의상 카탈로그의 모더니아4a0c8f와 누아르 바니ce1f18 항목 위치만 교환. ID·프롬프트·이미지 및 다른 항목 순서 유지.
- 실제 카탈로그 로딩 전후 전체 항목 비교로 두 위치만 교환·나머지 데이터 동일 확인, diff 검사 종료0. 증거 `.local/body-icons/nikke-order-verification.json`(시각·커밋·SHA256·니케 최종 순서). 브라우저 미실행. 기존 미배포 수정과 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 원본 유지 프리셋도 승인 소프트3D로 교체

- 공용 aiPhotoPresetImage의 KEEP_ORIGINAL 분기를 category-soft3d/{kind}-v2.png로 변경. 메이크업·표정·포즈·배경·구도·촬영컨셉 전체6종에 동일 적용, 성별/포즈/배경 하위분류도 공용 함수 사용. 원본 유지 선택 동작·제목 유지.
- 실제 TypeScript 이미지 결정 함수 호출: 6종×3성별18건 경로 일치·파일 존재·제목 유지 통과. diff 검사 종료0. 증거 `.local/body-icons/keep-original-3d-verification.json`(시각·기준 커밋·소스SHA256·검사목록). 브라우저 미실행. 기존 섹션 간격·세부 지정 미노출·중복 잔여 횟수 제거와 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 하단 중복 생성 잔여 횟수 제거

- AiPhotoDialog 하단 ‘남은 생성 횟수 N회’ 삭제, 만들기 버튼 오른쪽 ‘남은 N회’와 접근성 연결 유지. 리셋권 보유 시 사용 컨트롤 유지, 미보유 시 빈 quota 행도 숨김.
- 소스 assertion으로 문구 제거·버튼 표시·리셋권 기능 보존 확인. 증거 `.local/body-icons/quota-duplicate-removal.json`(시각·기준 커밋·파일 SHA256). 앞선 섹션 간격·옷 세부 지정 미노출과 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 옷 세부 지정 임시 미노출

- 사용자 ‘당분간 미노출 또는 문구 축소’에서 미노출 선택. OUTFIT_DETAIL_ENABLED=false로 문구·스위치, 마스크 편집기, 마스크 요청 조건 차단. 재활성화를 위해 기존 편집 코드는 보존.
- 소스 assertion·npm run typecheck·git diff --check 통과. 증거 `.local/body-icons/outfit-detail-hidden.json`(시각·커밋·파일 SHA256). 브라우저/개발·운영 배포 미실행. 앞선 섹션 여백 수정과 함께 미커밋.

## 2026-11-19 — 비율·커스텀 프롬프트 섹션 간격 재정리

- 비율 제목과 버튼들을 ratioSection으로 묶어 내부8px, composer의 섹션 사이24px로 분리. 기존 비율 버튼 margin10px 방식 제거. 보관함이 있으면 동일24px 간격 적용. 자르기 화면 비율 선택 유지.
- 타입 검사·diff 검사 종료0. 실제 CSS 격리 Chromium390/1280px에서 비율 버튼 끝↔다음 필드24px, 자르기 비율 margin0 확인. 증거 `.local/body-icons/check-ratio-sections.cjs`, `ratio-section-spacing-verification.json`(시각·커밋·파일 SHA256). 전체 앱 검증·개발/운영 배포 미실행. 코드/기록 미커밋.

## 2026-11-19 — 투명 카테고리 아이콘·누적 화면 정리 개발 배포 완료

- 기능96e9d62 → dev3e878964500b99a5d88bc71af39a028b0e97c4c3. origin/dev·github/dev 동기화, last-success SHA 일치. deploy-dev.sh front 종료0, 빌드·기동·스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-022828.log`. 운영 배포 없음.
- 실제 개발 도메인 Chromium390/1280px 카탈로그 공용 편집기 확인: 아이콘8개 로딩, 원본/의상 제목·코디 안내 미노출, 옷 세부 지정 토글 on/off와 캔버스 표시/해제, 두 상태 프레임 오른쪽/아래10px, 비율 아래16px 통과. 공개 아이콘8개 HTTP200·원본 SHA256 일치·alpha 확인. 스크린샷 시각 확인.
- 증거 기능 작업본 `.local/body-icons/verify-dev-alpha.cjs`, `dev-alpha-verification.json`, `dev-alpha-390.png`, `dev-alpha-1280.png`. 카탈로그 대역 데이터 사용, 실제 AI 생성/적립 요청 없음. 체험 첫 화면 안내 제거는 소스 및 빌드 확인 범위. 이 결과 기록만 로컬 미커밋, 아래 미배포 기록을 대체함.

## 2026-11-19 — 승인 카테고리 소프트3D 투명 아이콘 적용

- 승인 v2 시트의 흰 배경을 이미지 편집 도구로 제거, RGBA 마스터 보존. 알파를 유지한 8개96px PNG로 내보내기, 공용 AiPhotoCategoryIcon24px 연결. master-v2.png 및 manifest.json(셀/크롭/알파 개수/SHA256)을 public/brand/ai-photo/category-soft3d에 보관.
- 8개 모두 완전 투명 픽셀과 불투명 픽셀 존재 검사 통과. 회색/파란 배경24px 시각 검사에서 흰 박스 없음. 증거 `.local/body-icons/export-category-alpha.cjs`, `category-alpha-preview.png`. 타입 검사·diff 검사 종료0.
- 이전 미배포 문구 삭제·비율 아래16px 간격·원본 제목 제거·미리보기 오른쪽 아래 스위치 이동·체험 첫 화면 안내 제거를 함께 개발 배포. 다음: dev 통합·배포 후 실제 화면/마스크 토글 확인. 운영 배포 안 함.

## 2026-11-19 — 카테고리 아이콘 시안 v2 색상·포즈 수정

- 사용자 피드백: 포즈 로봇 느낌 제거, 보라색 비중 축소, 립스틱 유지. Seedream 참조 편집1장 HTTP200·종료0. 포즈 피치 둥근 캐릭터, 신체 코랄, 구도 민트, 카메라 하늘색. 립스틱 기존 외형 유지 지시 및 육안 확인(픽셀 동일성 보장 아님).
- `.local/body-icons/seedream/category-soft3d-set-v2.png`, `category-set-v2-manifest.json`에 산출물·프롬프트·requestId·시각·SHA256. 24px 미리보기 `category-small-preview-v2.png` 육안 확인. 제품 코드 적용·배포 없음. 다음: 사용자 선택 후 연결. 기존 미배포 수정 보존.

## 2026-11-19 — 카테고리 소프트3D 아이콘 8종 세트 시안

- 옷·메이크업·표정·포즈·신체 보정·구도·촬영컨셉·배경 8개를 4×2 한 장으로 Seedream5.5 생성. 기존 2안 참조, 핑크/라벤더·매트 클레이 스타일. HTTP200·생성기 종료0, 추가 생성 없음.
- 출력 `.local/body-icons/seedream/category-soft3d-set-v1.png`; 생성 메타데이터+분류 `category-set-manifest.json`. 8개 순서 육안 확인 및 Chromium24px 탭 미리보기 `.local/body-icons/category-small-preview.png` 확인. 실제 제품 적용·배포 없음.
- 다음: 사용자 선택 후 실제 카테고리 자산으로 연결. 기존 미배포 수정 보존. 이 기록은 로컬 미커밋.

## 2026-11-19 — AI 체험 첫 화면 안내 두 문단 제거

- ManagementPages의 가상 인물 샘플 사전 입력 안내 전체 문단 및 ‘AI 사진을 만들면 제목과 내용을 쓸 수 있어요.’ 안내 제거. 샘플 입력·사진 편집·생성 후 제목/본문 작성 기능 유지.
- 지정한 두 문구 미존재 소스 assertion 통과. 증거 `.local/body-icons/trial-copy-removal.json`(시각·기준 커밋·파일 SHA256). 브라우저 검증 미실행. 기존 UI 수정과 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 원본 제목 제거·옷 세부 지정 스위치 미리보기 안으로 이동

- 편집 미리보기 위 제목 제거. 여러 장이면 사진 선택 버튼만 오른쪽 유지, 한 장이면 빈 제목 행 없음. 이미지 대체텍스트·확대 화면 명칭 유지.
- 옷 세부 지정 버튼을 previewFrame 오른쪽/아래10px에 불투명 배경으로 배치. AiPhotoMask에 선택적 overlay를 전달해 활성화 후에도 사진 프레임 동일 위치에 스위치 유지(하단 붓 도구와 분리). 원래 토글·disabled 로직 유지.
- npm run typecheck, git diff --check 종료0. 실제 CSS 격리 Chromium390/1280px에서 previewFrame/maskFrame 모두 오른쪽·아래10px, 확대 버튼과 비겹침, 클릭·키보드 포커스 검사 통과. 모바일 시각 확인. 전체 React 마스크 전환 통합 검증은 미실행.
- 증거 `.local/body-icons/check-preview-switch.cjs`, `preview-switch-verification.json`(시각·기준 커밋·파일 SHA256), `preview-switch-mobile.png`. 기존 미배포 수정과 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 의상 선택 제목 삭제

- 랜딩 AiPhotoLanding 및 편집기 AiPhotoDialog에서 ‘어떤 의상을 입어볼까요?’ 제목과 해당 래퍼 삭제. 말풍선·카테고리 선택 유지.
- 양쪽 정확히 한 곳 삭제 및 요청 문구 미존재 assertion 통과. git diff --check 종료0. 증거 `.local/body-icons/wardrobe-title-removal.json`(시각·기준 커밋·파일 SHA256). 브라우저 미실행. 기존 코디 안내 삭제·프롬프트 간격 변경과 함께 미커밋, 개발/운영 미배포.

## 2026-11-19 — 비율 프리셋과 커스텀 프롬프트 간격 조정

- composer 직속 비율 프리셋에 하단10px 추가해 기존 flex gap6px와 합쳐 다음 제목까지16px 확보. 비율 제목↔버튼 간격과 별도 자르기 화면 비율 선택은 유지.
- 실제 CSS 격리 Chromium390/1280px에서 다음 필드 간격16px·자르기 비율 margin0 확인, 종료0. git diff --check 종료0. 증거 `.local/body-icons/check-ratio-spacing.cjs`, `ratio-spacing-verification.json`(시각·커밋·CSS SHA256). 전체 앱 시각 검증 미실행. 코디 안내 삭제와 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 코디 참조 이미지 안내 문구 삭제

- AiPhotoDialog 의상 목록 아래 사용자가 지정한 ‘선택한 코디 사진을 … 결과는 달라질 수 있어요.’ 문단 하나 삭제. 이미지 참조 전송 기능 및 다른 안내 유지.
- 정확한 단일 문단 삭제·요청 문구 미존재 assertion 통과. 증거 `.local/body-icons/costume-note-removal.json`(시각·기준 커밋·파일 SHA256). 브라우저 미실행. 코드 및 기록 미커밋, 개발/운영 미배포.

## 2026-11-19 — 키 비율 3D 아이콘 개발 배포 완료

- 기능74e244e → dev bdc3246f8e58683828d330d886c4566e66d0f49f. origin/dev·github/dev push, devbox last-success 일치 확인. 공식 deploy-dev.sh front 종료0, 빌드·기동·스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-021303.log`.
- 실제 개발 도메인 Chromium 카탈로그 편집기에서 가슴·힙·키 3개 이미지 연결, 새 키 이미지 HTTP200 및 로컬 원본 SHA256 일치 확인. 스크린샷 시각 확인. 기존 문구 및 하트 확장 CSS 검사도 통과. 증거 기능 작업본 `.local/body-icons/verify-dev-height.cjs`, `dev-height-verification.json`, `dev-height-3d.png`. AI 생성/적립 기능 실요청 없음.
- 운영 배포 없음. 이 완료 기록만 로컬 미커밋. 다음 할 일 없음.

## 2026-11-19 — 키 비율 3D 아이콘 제작·개발 배포 준비

- 기존 2안 가슴·힙 이미지를 스타일 참고로 Seedream5.5 한 장 생성. 보라색 둥근 사람+키 측정자·핑크 상단 막대. 공급사 HTTP200, 생성기 종료0. 메타데이터 `public/brand/ai-photo/body-icons/height-manifest.json`에 모델·시각·SHA256·프롬프트 보관.
- 키 비율의 기존 벡터를 새 정적 이미지로 교체, 24px 및 슬라이더 동작 유지. 원본 이미지 및 실제 컴포넌트 미리보기 육안 확인(`.local/body-icons/preview-height-3d.png`). `npm run typecheck`, `git diff --check` 종료0. 다음: dev 통합·배포 후 실화면 확인. 운영 배포 없음.

## 2026-11-19 — 3D 아이콘 및 대기 UI 변경 개발 배포 완료

- 기능 dcdf166 → dev ebdde38baa5743a8d7a508bd9d3a3d4881186331. origin/dev·github/dev 동기화, 서버 last-success SHA 일치. 통합 타입 검사 종료0.
- `bash ~/crefans-dev/deploy-dev.sh front` 종료0, 빌드·기동·스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-020823.log`. 운영 배포 없음.
- 실제 개발 도메인 카탈로그 편집 모달 검증 종료0: 새 작품명·흰색 말풍선, 디아블로 마지막, 배경 프리셋 예시 문단 없음, 가슴/힙 3D 자산 HTTP200 및 선택한 원본 SHA256 일치, 하트 클릭 영역 확장 CSS 확인. 스크린샷 육안 확인. `.local/body-icons/verify-dev-3d.cjs`, `dev-3d-verification.json`, `dev-icons-3d.png`(기능 작업본). 최초 검사는 브라우저 CSS 선택자 따옴표 정규화 때문에 실패, 검사 선택자만 보정 후 통과.
- 하트 실제 포인터 동작은 앞선 격리 브라우저 검증 범위. 카탈로그 대역 데이터 사용, 실제 AI 생성·서버 적립 요청 없음. 이 배포 결과 기록만 로컬 미커밋이며 아래 미배포 기록을 대체함.

## 2026-11-19 — 선택한 2안 3D 아이콘 적용·개발 배포 준비

- 가슴/힙은 Seedream 2안 원본 PNG를 공용 정적 자산으로 보존하고 SVG viewBox로 각각 표시. 재생성·변형 없이 선택한 시안 사용. 24px 크기·슬라이더 동작·다른 아이콘 유지.
- `npm run typecheck`, `git diff --check` 종료0. 실제 컴포넌트 SSR+Chromium 24px/확대 미리보기 육안 확인(`.local/body-icons/preview-3d.png`). 하트 클릭 확대 검증은 앞선 기록 참고.
- 프리셋 안내 제거·말풍선 작품명 변경·하트 클릭 영역 확대와 함께 개발 배포 요청 수락. 다음: dev 통합→배포→실화면 확인. 운영 배포 범위 아님.

## 2026-11-19 — 미니게임 하트만 클릭 영역 확대

- 하트 버튼의 비가시 ::before 영역을 사방12px 확장(64×64 → 클릭88×88). 외관·이동 속도·점수 로직 그대로. 별사탕/달은 기존64×64, 터진 하트는 확장 제외 및 기존 pointer-events:none 유지.
- 실제 CSS 격리 Chromium 클릭 검증 종료0: 하트 경계 밖8px 상하좌우는 하트, 별사탕/달 경계 밖은 빈 공간, 중앙은 각 항목, 터진 하트는 클릭 안 됨. 확장 규칙 제거 대조검사 종료1(하트 주변4곳 empty)로 검증 유효성 확인.
- 증거 `.local/body-icons/check-heart-hit.cjs`, `heart-hit-verification.json`(시각·커밋·CSS SHA256). 실제 움직이는 게임/서버 적립 미검증. 기존 문구 변경과 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 의상 안내 말풍선 작품명 변경

- 공통 AI_PHOTO_COSTUME_HINT에서 진격거 제거, 귀칼·주술회전·오버워치 추가. 최종 ‘니케, 원신, 블루아카이브, 귀칼, 주술회전, 오버워치’. 랜딩·편집기 공통 적용, 실제 카테고리 목록은 유지.
- 정확한 문자열 교체 소스 assertion 통과. 증거 `.local/body-icons/costume-hint-copy-verification.json`(시각·기준 커밋·SHA256). 브라우저 미실행. 기존 프리셋 안내 제거와 함께 미커밋·개발/운영 미배포.

## 2026-11-19 — 프리셋 하단 AI 예시 안내 미노출

- AiPhotoDialog 프리셋 하단 ‘사진은 AI로 만든 예시예요. 선택한 요청을 내 사진에 적용해요.’ 안내 문단 제거. 별도 AI 생성 표시 및 이용 안내와 사진 사용권 안내 유지.
- 단일 JSX 문단 삭제 확인, 요청 문구 미존재·별도 안내 보존 소스 assertion 통과. 증거 `.local/body-icons/preset-caption-verification.json`(시각·기준 커밋·파일 SHA256). 브라우저 미실행. 코드와 기록 미커밋, 개발/운영 미배포.

## 2026-11-19 — Seedream 가슴·힙 아이콘 3종 시안

- 사용자 CDM 요청을 대화 맥락상 시드림으로 해석해 안내 후 Seedream 5.5로 3장 생성(각 장 가슴·힙 한 쌍). 1안 플랫, 2안 클레이3D, 3안 라인. 핑크·보라 유지, 불투명 운동복 도식.
- 공급사 3건 모두 종료0·HTTP200, 실제 출력 이미지 육안 확인. 산출물 `.local/body-icons/seedream/variant-{1,2,3}.png`, 프롬프트·모델·requestId·시각·SHA256·usage는 `manifest.json`에 보관. 키 기록 없음.
- 디자인 시안만 생성. 코드 변경·배포 없음. 이미지와 이 기록은 로컬 자료. 다음: 사용자 선택 후 아이콘별 분리·배경 처리 및 실제 24px 가독성 확인 후 적용.

## 2026-11-19 — 의상 말풍선·카테고리·신체 아이콘 개발 배포 완료

- 기능 커밋 706484e → dev 통합 bc82cc61299b85a1f46083ec2cfcfe753b0a25d8. origin/dev와 github/dev push 완료. 통합 타입 검사·diff 검사 종료0.
- devbox 공식 `bash ~/crefans-dev/deploy-dev.sh front` 종료0, 빌드·기동·스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-015756.log`. last-success SHA와 통합 커밋 일치 확인.
- 배포된 https://www-dev.crefans.com/design-system 의 서비스 UI 편집 모달 Chromium 검증 종료0: 말풍선 computed color 흰색, 의상 카테고리 마지막 디아블로, 가슴/힙 슬라이더 및 신규 SVG 확인. 스크린샷 시각 확인. 카탈로그 대역 데이터 사용, 실제 AI 생성·결제는 실행하지 않음.
- 증거: 기능 작업본 `.local/body-icons/verify-dev.cjs`, `dev-verification.json`, `dev-icons.png`. 운영 배포 없음. 이 결과가 아래 미배포 기록의 개발 상태를 대체함. 이 배포 결과 기록은 로컬 미커밋 문서임.

## 2026-11-19 — 가슴·힙 보정 아이콘 재디자인 (미배포)

- AiBodyAdjustments의 가슴 아이콘은 앞면 상체+핑크 가슴 강조, 힙 아이콘은 뒷면 골반+보라색 곡선 강조로 교체. 기존 24px 플랫 SVG 방식 유지해 확대 시 선명하며 신규 이미지 생성 비용 없음. 키/근육/어깨 아이콘·슬라이더 동작 유지.
- 검증: `npm run typecheck` 종료0. 실제 컴포넌트를 SSR 렌더링한 격리 Chromium 미리보기에서 24px 및 확대 아이콘 수동 확인. `.local/body-icons/preview.png`, `preview.cjs`, `verification.json`. 실제 편집 모달 전체 흐름 검증은 아님.
- 말풍선 흰색·디아블로 마지막 순서 변경과 함께 개발/운영 미배포.

## 2026-11-19 — 의상 셀렉트박스 디아블로 맨 아래 이동 (미배포)

- 공용 aiPhotoCostumeCategories의 디아블로 항목을 마지막으로 이동. 편집기·랜딩 셀렉트박스에 공통 적용. 다른 8개 순서·카테고리 값·의상 데이터 유지.
- 소스 검사: 전체9개 유지, 디아블로 마지막, 나머지 상대 순서 동일 assertion 통과. 증거 `.local/consent-pink/category-order-verification.json`. 단순 순서 변경으로 브라우저 검사 추가 없음. 말풍선 흰색 수정과 함께 개발/운영 미배포.

## 2026-11-19 — 의상 안내 말풍선 흰색 글자 수정 (미배포)

- ‘어떤 의상을 입어볼까요?’ 아래 파란 말풍선은 기존 costumeHint 흰색보다 `.editor .wardrobe p` 회색 규칙의 우선순위가 높아 편집기에서 회색으로 표시됨. 해당 말풍선 선택자만 우선순위를 높여 흰색을 유지. 일반 설명·랜딩 글자색은 유지.
- 실제 ai-photo.module.css를 사용한 격리 Chromium DOM 검사: 수정 전 editor rgb(100,116,139) 재현, 수정 후 editor·landing rgb(255,255,255), 일반 설명 rgb(100,116,139) 보존. 종료0. 전체 앱/운영 검증은 아님.
- 증거 `.local/consent-pink/hint-color-verification.json`, 실행 `.local/consent-pink/check-hint-color.cjs`. 개발/운영 미배포.

## 2026-11-19 01:50 KST — 0원체험 문구·당겨 새로고침 개발 반영 완료

- 기능f38e532 → dev 통합a35bb805c3b0720acd14a1cf01af9b20d993ed59. origin/dev·github/dev 동기화, 통합 타입 검사 종료0. 공식 devbox deploy-dev.sh front 직접 실행 종료0, 빌드/스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-014741.log`, last-success SHA 일치.
- 실제 https://www-dev.crefans.com/service/try Chromium390×844·터치 환경에서 ‘동의하고 0원체험’ 문구 및 기존 비노출/하단 버튼 확인. 합성 당김→안내→release 후 navigation type reload 검증 통과. 최초 검사는 체크박스 포커스로 공통 입력 보호가 작동해 실패했고 blur 후 재검증 통과(제품 변경 없음). 실물 손가락 제스처는 미검증.
- 증거 `.local/consent-pink/dev-refresh-check.json`, `dev-refresh.png` 및 `verify-refresh.cjs`(기능 작업본). AI 생성·결제 요청 없음. 운영 배포 안 함. Jenkins 정기 실행과 동일 스크립트 직접 배포이며 별도 Jenkins 결과는 확인하지 않음.

## 2026-11-19 01:15~01:52 KST 처리방침 posthog.2·PostHog 화면 오류 수집 — 운영 API privacy2-20261119, 프론트 errors-20261119
- 사용자 결정("응 허용", 운영 게시 "오늘 시행으로 배포"): 처리방침 2026-11-19.posthog.2(2026-11-19 시행) — 9조 ④ PostHog 항목에 "화면 오류 정보(화면에서 난 오류의 종류·메시지와 오류가 난 서비스 코드 위치. 주소 뒤 검색어·인증값, 이메일 주소, 긴 숫자는 지우고 보냄)" 추가, 다른 조항 불변(테스트로 확인). 시행 방식은 posthog.1과 같은 게시일 즉시 시행.
- 프론트: capture_exceptions 켬. beforeSend가 $exception 이벤트의 모든 문자열에서 주소 검색어·해시 제거, 이메일→<email>, 6자리 이상 숫자→<number>, 500자 제한. 다른 이벤트는 기존 그대로. 콘솔 기록은 계속 끔.
- 순서: 서버(처리방침) 운영 게시 확인(/api/v1/common privacy 2026-11-19.posthog.2, 화면 오류 정보 포함) 후 프론트 배포. 운영 번들 capture_exceptions:!0 확인.
- 검증: server platform-legal 36/36(posthog.2 신규 1건), front posthog 10/10(오류 정리 신규 1건), 대조: 이전 posthog.ts로 2건 실패. 개발 서버 처리방침 페이지 문구·"2026.11.19 시행" 확인.
- 이탈 분석 fetch.py: $exception_list 첫 항목의 종류·메시지도 timeline에 넣도록 보강.
## 2026-11-19 — 버튼 문구 정정: 동의하고 0원체험 (미배포)

- 사용자 최종 문구 ‘동의하고 0원체험’으로 버튼 및 E2E 선택자 변경. 이전 ‘영원 체험’ 기록을 대체. 처리 중 문구와 동작 유지.
- 소스 assertion 통과: 새 문구·처리 중 문자열 보존 및 테스트 선택자 일치. 단순 문구 정정이라 브라우저 검사 재실행 없음. `.local/consent-pink/zero-won-label-verification.json`에 시각·해시 기록. 당겨 새로고침 변경과 함께 개발/운영 미배포.

## 2026-11-19 — 체험 동의 공통 당겨 새로고침 연결 (미배포)

- 기존 PullToRefresh를 GuestTrialConsent 내부 본문 scrollRef에 직접 연결. 별도 제스처 로직 없음. 공통 96px 임계값, 최상단·모바일 coarse pointer·단일 터치·놓을 때 reload 규칙 유지. 시간 기준 새 동작은 만들지 않음.
- 체험 시작 pending 중 비활성. 동의 컴포넌트에서만 사용하므로 편집 화면으로 확장하지 않음. 고정 동의 버튼·모바일 내비게이션 숨김 유지.
- 검증: `npm run typecheck` 종료0; Chromium4+WebKit4 총8건 통과. API 대역 및 합성 TouchEvent: 짧은 당김·본문 스크롤 중 reload 없음, 최상단 130px 당김 시 안내·놓은 뒤 navigation type reload 확인. 실물 기기 제스처/AI 생성 미검증.
- 증거 `.local/consent-pink/pull-refresh-verification.json`; 테스트 `e2e/guest-consent-pink.spec.ts`. 현재 버튼 문구 변경 포함 개발/운영 미배포.

## 2026-11-19 — 체험 시작 버튼 문구 변경 (미배포)

- 사용자 지정 문구 그대로 ‘동의하고 영원 체험’으로 변경. 처리 중 ‘준비 중…’ 및 동의/요청 동작 유지. E2E 버튼 이름 선택자 동기화.
- 소스 assertion으로 요청 문자열과 처리 중 문자열 보존 확인(종료0). 단순 문구 변경으로 브라우저 검사 재실행 없음. `.local/consent-pink/button-label-verification.json` 기록. 개발/운영 미배포.

## 2026-11-19 01:43 KST — 보조 링크·모바일 내비게이션 비노출 개발 배포 완료

- 사용자 배포 지시. 기능30f8f9c → dev 통합6b99f1118278aefb10e2d6cbc7f2d7a127765086. origin/dev·github/dev 동기화 완료, 통합 타입 검사 종료0.
- 공식 devbox `deploy-dev.sh front` 직접 실행 종료0, 이미지 빌드·스모크 실패0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-014121.log`. last-success SHA와 통합 SHA 일치. 이번 실행은 Jenkins 정기 실행과 동일 스크립트의 직접 배포이며 별도 Jenkins 완료 확인은 하지 않음.
- 실제 https://www-dev.crefans.com/service/try Chromium390×844 검증 종료0: 처리방침17항·기존회원 로그인 보조 링크 없음, 모바일 하단 nav 숨김, 동의 버튼 유지 및 체크 후 활성, 기존 비교 이미지·안내 유지. 생성 요청 안 함. 증거 기능 작업본 `.local/consent-pink/dev-cleanup-check.json`, `dev-cleanup.png`.
- 운영 미반영. 동의 체크박스의 처리방침 문구는 유지. 다음: 개발 확인 후 별도 운영 배포 지시 대기.

## 2026-11-19 — 모바일 체험 동의 화면 하단 내비게이션 숨김 (미배포)

- 사용자 요청: 모바일(767px 이하) 동의 화면의 하단 내비게이션만 숨김. `[data-guest-consent]`가 셸에 있을 때만 적용하므로 편집/완료 등 동의 화면을 벗어나면 기존 내비게이션 표시. PC 사이드 메뉴 및 동의·시작 버튼 유지. 버튼 하단 safe-area 여백 추가.
- 검증: Chromium3/WebKit3 총6건 통과(320×568,390×844,1280×900; API 대역). 모바일 nav 숨김, 동의 상태 표식 제거 시 nav 복원, PC 메뉴 유지, 버튼 접근·체크/대기/실패 상태 확인. 표식 제거는 CSS 대조 검사이며 실제 생성 성공/전체 편집 흐름 검증은 아님. 390 화면 수동 확인.
- 증거 `.local/consent-pink/mobile-nav-verification.json`, `no-mobile-nav-390.png`. 직전 보조 링크 제거 포함 작업본 상태이며 개발/운영 미배포.

## 2026-11-19 — 체험 동의 보조 링크 비노출 (작업본 반영)

- 사용자 요청: ‘개인정보 처리방침 17항’ 및 ‘이미 회원이라면 로그인’ 보조 링크 제거. 해당 Link import·전용 links 스타일 제거. 동의 체크박스의 처리방침 17항 문구 유지.
- 검증: 두 링크 부재·체크박스 문구 보존 소스 assertion 통과. 증거 `.local/consent-pink/links-hidden-verification.json`. 단순 링크 삭제로 브라우저 테스트 추가 없음. 이번 수정은 개발/운영 서버에 아직 반영하지 않음.

## 2026-11-19 01:31 KST — AI 체험 동의 개선 개발 배포 완료

- 사용자 개발 배포 지시. 기능 커밋 `563b549`, 최신 origin/dev 통합 `796b2b737df100c107351ad650589b2bc84382a0`. 충돌은 PROGRESS.md만 발생해 양쪽 기록 보존. GitLab origin/dev와 GitHub github/dev 동일 커밋 push 완료. prod/main 미변경.
- 통합본 `npm run typecheck` 종료 0. devbox 공식 `bash ~/crefans-dev/deploy-dev.sh front` 직접 실행: 이미지 빌드·타입 검사·컨테이너 기동·스모크 테스트 실패 0, 종료 0. 로그 `/home/khpark/crefans-dev/deploy-logs/20261119-012822.log`. 마지막 성공 SHA `796b2b7` 확인.
- Jenkins `crefans-dev-user-front` #69 SUCCESS(01:31:01). 직접 배포 후 정기 실행에서 동일 SHA 변경 없음 확인. 최초 HTTP 빌드 트리거는 인증 부족 403으로 실행되지 않아 공식 SSH 배포를 사용했음.
- 실제 개발 `http://172.30.1.16/service/try`, 390×844 Chromium 검증 통과: 타이틀·비교 이미지 유지, 무료 배지/단계/예시 문구 없음, ‘피드에서 사라져요’ rgb(220,38,38), 미동의 비활성·체크 후 활성, 버튼 화면 내 노출. 시작/이미지 생성 요청은 하지 않음. `.local/consent-pink/dev-live-check.json`, `dev-deployed.png`(기능 작업본 경로) 증거. 화면 수동 확인.
- 운영 배포 안 함. 다음: 사용자 개발 확인 후 명시적 운영 배포 요청 시 검증된 작업만 prod 승격. 전체 문서 증거 만료는 이전 기록의 별도 제한으로 유지.

## 2026-11-19 — 게시 공개 기간 안내 문구·빨간색 강조 (미배포)

- 사용자 선택 확정: 현재 비공개 전환 동작 유지. 안내를 ‘게시하면 피드에 공개돼요. 하지만 하루가 지나면 피드에서 사라져요.’로 변경하고 ‘피드에서 사라져요’만 공통 danger 빨간색 토큰으로 강조.
- 삭제를 의미하는 ‘완벽히 사라져요’는 사용하지 않음. 아래 비공개 전환·같은 브라우저 가입 후 게시물 연결 설명은 보존.
- 검증: 원문 치환·강조 span/CSS 소스 assertion 통과(종료 0). 단순 문구·색상 수정으로 브라우저 검사 재실행 없음. 증거 `.local/consent-pink/feed-notice-verification.json`. 이전 시안은 변경 전 문구이며 운영 미배포.

## 2026-11-19 — 비교 이미지 하단 예시 문구 삭제 (미배포)

- 사용자 요청으로 ‘가상 인물 · AI 생성 예시’ 표시 문단과 미사용 heroNote 스타일만 제거. 타이틀·사진+코스튬 비교·하단 동의 버튼 유지.
- 검증: Python 원문 제거/미사용 스타일 부재 assertion 통과(종료 0). 단순 표시 문구 삭제라 브라우저 검사 재실행 없음. 증거 `.local/consent-pink/note-removal-verification.json`. 기존 스크린샷에는 삭제 전 문구가 있어 현재 시안으로 재사용하지 않음. 운영 미배포.

## 2026-11-19 — 정정: 타이틀 유지·무료 배지 제거 (미배포)

- 직전 ‘소제목’ 해석이 잘못됐음. 최종 사용자 의도: **AI 사진 체험 타이틀 유지**, **로그인 없이 10회 무료 배지 삭제**, 단계 안내 삭제 유지. PageTitle 복원, 사용하지 않는 limit prop 및 배지 스타일 제거. 비교 히어로와 하단 동의 버튼 유지.
- 검증: `npm run typecheck` 종료 0, Chromium E2E 320/390/1280 3건 통과(API 대역), `title-restored-390.png` 수동 확인. 실행 증거 `.local/consent-pink/title-restored-verification.json`. 운영 미배포. 다음 배포 절차/문서 검사 제한은 이전 기록 참조.

## 2026-11-19 — 상단 소제목·단계 제거 (미배포)

- 사용자 요청으로 맨 위 ‘AI 사진 체험’ 소제목과 01~03 단계 제거. 뒤로 가기와 무료 횟수 배지는 한 줄로 배치, 메인 문구는 h1로 유지. 사진+코스튬→결과 및 핑크 하단 동의 버튼 유지.
- 검증: `npm run typecheck` 종료 0; `npx playwright test --config .local/consent-pink/playwright.config.cjs` Chromium 320/390/1280 3건 통과(API 대역). 수정 화면 수동 확인. 시안 `.local/consent-pink/simplified-390.png`, 증거 `.local/consent-pink/simplified-verification.json`. 운영 미배포, 전체 문서 증거 만료는 이전 기록 참조.

## 2026-11-19 — 사용자 피드백: 변환 전후 히어로 복원 (미배포)

- 단일 모더니아 사진 대신 **내 사진 + 코스튬 → 코스어가 된 내 모습!** 구성을 복원. 원본 사진 오른쪽 아래에 모더니아 코스튬을 겹치고 오른쪽에 적용 결과를 배치. 기존 랜딩 원본·모더니아 결과와 공용 의상 에셋 재사용(신규 생성 비용 없음).
- 핑크 강조색, 동의 문구, 하단 고정 버튼 유지. `GuestTrialConsent.tsx`, 전용 CSS 및 기존 E2E의 3개 이미지 로딩·비교 라벨 검사를 갱신.
- 검증: `npm run typecheck` 종료 0, `npx playwright test --config .local/consent-pink/playwright.config.cjs` Chromium 3/3(320·390·1280), `git diff --check` 종료 0. 실제 로컬 화면 수동 확인. API 대역이며 실운영·실기기 검증 아님. 이번 개정 WebKit 재실행은 하지 않았으며 앞 기록은 이전 단일 히어로 기준.
- 증거 `.local/consent-pink/comparison-verification.json`, 시안 `.local/consent-pink/comparison-390.png`. 기존 문서 증거 만료는 미해결. 다음: 사용자 배포 요청 시 dev/Jenkins → prod → 운영.

## 2026-11-19 — AI 체험 동의 1안 · 핑크 (로컬 적용, 미배포)

- `feat/consent-pink`, 기준 `6dfbbacbbba18a03d86aa4a43711f002075e2f18`. 모더니아 기존 에셋 재사용, 동의 화면 강조색 #be185d. 본문만 스크롤하고 체크·시작 버튼은 셸 안에서 하단 유지. 동의 원문 4항·버전·요청 계약 유지.
- `GuestTrialConsent` 공용 화면을 실제 페이지와 AI 사진 카탈로그(기본/시작 중/실패)에서 재사용. 기존 완료 화면은 유지. 시작 예외도 오류 표시 후 재시도 가능.
- 합격 조건: 320×568·390×844·1280×900에서 버튼 접근 가능, 안내 펼침/스크롤에도 위치 유지, 가로 넘침 없음, 미동의 차단·처리 중 잠금·실패 후 동의 보존, 모더니아 로드 및 핑크 버튼/체크.
- 검증: Chromium 3건 + WebKit 3건 통과(API 대역). `npm run typecheck`, `npm run check:layers`, 기존 `guest-claim-dialog` 1건, `git diff --check` 통과. 초기 타입 검사는 기존 node_modules의 posthog-js 누락으로 실패했으며, 해당 의존성이 있는 기존 작업본 node_modules를 연결한 후 통과.
- `check:docs`: 기본 서버 작업본에 파일 누락. `CREFANS_SERVER_DIR=/Users/ethan/repository/crefans_server-prod-20261118`로 확인하면 파일/계약 누락은 없으나 기존 서버 및 변경 프론트 증거 해시가 만료되어 실패. 광범위 문서 검증 완료로 간주하지 않음.
- 실행시각·파일 SHA-256·명령 결과: `.local/consent-pink/verification.json`; 화면 증거 `.local/consent-pink/verified-{320,390,1280}.png`. 실제 공급사·운영·실물 휴대폰 검증 아님. 배포 요청 시 dev/Jenkins 검증 → prod → 운영 순서.

## 2026-11-19 01:00~01:13 KST 계층 규칙 정리·AI 퍼널 단계 — 운영 프론트 layer-20261119
- 사용자 지시 "고칠점 다 배포까지". 원인: 공유 보고 연결(share-20261119)이 AiPhotoDialog에서 lib/api를 직접 import(AGENTS 136·tests/crefans-contract 위반), 기존에도 AiPhotoDialog·ManagementPages가 fetch 직접 호출. 계약 테스트를 전체로 돌리지 않아 놓침.
- 변경: types에 reportShare·trackAiPhoto 액션(AiPhotoFunnelStep), useStudioModel(actor member)·useGuestTrialModel(actor guest)·GuestTrialPage가 공급, ManagementPages가 AiPhotoDialog에 props로 전달. 이미지 다운로드는 lib/browser/media-file.ts(fetchImageBlob). 이탈 분석 자동 수정안(replay-fix/20261119-0016, 계층 위반이라 보류)의 퍼널 이벤트 ai_editor_opened·photo_decided·ai_result_shared를 규칙에 맞게 반영(actor·mode만).
- 검증: crefans-contract 2/2(이전 실패 해소), share-report 3/3, post-share 10/10, posthog 9/9, studio-ai-photo 84/84, 전체 762 중 실패 17(기준선 19, 새 실패 0, 해소 2). 개발 서버 체험 샘플 자동 등록·AI 편집 열림·콘솔 오류 없음. 운영 복사 공유 알림 텔레그램 전달(01:13).
- 이탈 분석 fix.sh 보강: PROGRESS.md 자동 수정 제외, 계층 규칙 프롬프트, dev가 바뀌면 재기반 후 tsc.
## 2026-11-19 00:00~00:51 KST 공유 버튼 알림·이탈 분석 자동화·랜딩 말풍선 — 운영 API share-20261119, 프론트 hint-20261119
- 공유 버튼 알림(사용자 지시 "공유하기 버튼 누른 것도 텔레그램으로 추적"): 서버 src/platform/share-alert.ts + POST /telemetry/share(허용 라벨만, 봇 제외, IP당 분당 30, 하루 200건 상한), 운영 알림 share.clicked(위치·방식·결과·게시물·기기·오늘 공유·접속 IP, 랜딩처럼 (집) 표시). 프론트 lib/api/share-report.ts를 AiPhotoDialog 공유(native|download)·usePostShare(kakao|copy|more)에 연결. 테스트 server platform-share 3/3·openapi 14/14·operations 11/11, front share-report 2/2·post-share 10/10. 대조: 컨트롤러 라우트 제거 시 2건 실패. 개발·운영 각각 복사 1회로 알림 행 확인, 운영 텔레그램 전달(00:45).
- 프론트(사용자 지시): 랜딩 결과 순서 모더니아·고딕·메이드·아이돌·마법사(아이돌 4번째). 의상 카테고리 선택 위 말풍선 "니케, 원신, 블루아카이브, 진격거"(AI_PHOTO_COSTUME_HINT, 랜딩·편집기, 떠오르는 애니메이션, reduced-motion이면 정지). PostHog capture_dead_clicks 켬(클릭 범위, 텍스트·속성 가림 유지). 예외(capture_exceptions)는 처리방침 PostHog 항목에 오류 정보가 없어 끔 — 켜려면 처리방침 개정 필요(사용자 결정 대기). 운영 랜딩에서 순서·말풍선 애니메이션 확인.
- prod 병합은 확인한 dev 커밋(3962a0d)만 사용(자동 수정 커밋이 섞이지 않게).
- 이탈 분석 자동화(devbox ~/crefans-replay, 사용자 결정: 개발까지 자동·Claude Code·매일 09:00+즉시·30일 보관): fetch.py(PostHog 의미 있는 세션, blob_v2 압축 해제), render.js(Playwright 도커 webm), summarize.py(클릭 문구는 프론트 UI 문구만), Claude 분석(읽기 전용)→텔레그램, fix.sh(작은 수정→tsc·기준선 대비 새 실패 없음→replay-fix 브랜치·dev→개발 서버), 30일 삭제. GitLab replay-bot(Developer)+쓰기 키, prod 보호(Maintainer·강제 푸시 금지) — 실제 푸시로 prod 거부 확인. 즉시 실행 스킬 ~/.claude/skills/posthog-report. 첫 실행 보고 전달, 첫 자동 수정은 작업 폴더 권한 문제로 0건 → --add-dir로 고쳐 재실행 중.
- 개발 PC: 운영 AI 키 3개·텔레그램 키를 devbox ~/.crefans(600)로 복사(값 미출력). deploy-dev.sh 잠금 대기.
## 2026-11-18 21:3x~22:03 KST 랜딩 알림 utm_medium·utm_campaign 표시 (feat/landing-utm) — 운영 API·프론트 utm-20261118
- 사용자 지시(2026-11-18): "당근에 새롭게 캠페인 시작…텔레그램 알림에서도 해당 파라미터 읽을 수 있게 개선", 운영 배포 승인(클릭 "지금 배포").
- 링크 규칙(구글 GA 캠페인 URL 안내·PostHog UTM 문서 확인): 당근 `?utm_source=daangn&utm_medium=cpc&utm_campaign=daangn_202611`(무료 소식은 medium=social), X `utm_source=x&utm_medium=social&utm_campaign=launch_202611`, 인스타 `utm_source=instagram&utm_medium=social&utm_campaign=bio|launch_202611`. 소문자 고정.
- 서버: `src/platform/funnel-stats.ts` landingSource가 utmMedium·utmCampaign도 같은 패턴(`^[A-Za-z0-9_.-]{1,40}$`)으로 받고 형식이 틀리면 버림. landingFrom: 알려진 출처 이름(daangn→당근, x→X, instagram→인스타그램) + 호스트 + utm_source·utm_medium·utm_campaign. 다른 필드(utm_term 등)는 400 유지. openapi 설명 갱신.
- 프론트: `lib/api/funnel.ts` landing_view에 utm_medium·utm_campaign 전송(같은 패턴). utm_content는 PostHog에만.
- 검증: 서버 tsc 0·build 0, platform-funnel 12/12, test:openapi 14/14, test:operations 62/1skip(격리 3307 e2e). 대조: funnel-stats.ts를 origin/prod 판으로 되돌리면 새 테스트 포함 2건 실패. 프론트 tests/funnel 5/5·posthog 통과, lib/api/funnel.ts 되돌리면 새 테스트 실패. 프론트 tsc는 빌린 node_modules에 posthog-js 없어 미확인(Jenkins 빌드 통과).
- 통합: server 7280ed6 → dev bac57a6 → prod fc5b963, front c78e9b9 → dev a8e2637 → prod 45c66b0(문서 증거 재기록, check:docs 0). dev는 prod로 fast-forward.
- dev(devbox Jenkins): deploy-logs 20261118-214001·214101 실패 0. 개발 서버 실제 브라우저 방문 → 알림 행 유입 "당근 · utm_source=daangn · utm_medium=cpc · utm_campaign=daangn_202611".
- 운영(devbox 빌드): api 21:53~22:00, front ~22:02 deploy OK, 복구본 /Users/ethan/crefans-recovery/20261118/utm-20261118-{api,front} 검증. 운영 컨테이너 api·worker·frontend utm-20261118 확인. 운영 확인: deploy_test 방문 1회 → funnel.landing_test 행 유입 "utm_source=deploy_test_utm · utm_medium=cpc · utm_campaign=daangn_202611", 텔레그램 전달 완료, 오늘 랜딩 집계 불변(80).
- 참고: 같은 브라우저 탭은 sessionStorage로 랜딩을 1회만 보냄(확인 때 플래그 지우고 재방문).
- X: 같은 날 21:34 @crefans_app 최신글을 UTM 링크로 재게시(사용자 선택 "맥 Chrome으로 올려", 기존 글 유지). 인스타는 미변경.
## 2026-11-18 앱 FAQ·배지 문구 동기화 (fix/copy-sync-20261118)
- 사용자 결정(/pilot-work 2026-11-18, .local/pilot-work/2026-11-18-consistency.md 1·6·8항). 서버 약관 2026-11-18.beans.1(server feat/terms-bean-fee-expiry)과 같은 날 배포.
- FAQ(lib/crefans/support.ts): 콩 유효기간 — 100콩과 '광고성 정보 수신에 처음 동의해 받은 프로모션 10콩'은 30일·7일 전 안내 / 수수료·출금 — '후원받은 콩은 출금할 때 20%를 공제하고 최소 1,000콩부터, 은행 이체 수수료는 플랫폼 부담' 추가 / 광고 메일 — '설정에서 광고 메일 수신을 끄거나' → '설정 → 알림 설정에서 '광고성 정보 수신'을 끄거나'.
- 배지 명칭 '오픈 기념 한정판 배지'로 통일: FoundingBadgeClaim 제목, CreatorName 설명 버튼·툴팁·title, events.ts 요약 2곳(코드 식별자 그대로).
- 고치지 않음: SignUpModal.tsx(/home 리다이렉트로 미도달)·creator-center/settings(307)·preview legal-fixtures의 '마케팅' 문구, landing.ts '의상 300종' 홍보 줄(수익화 약속 없음).
- 검증: tsc 0, npm test 738/756(실패 18 = 기존 기준 목록과 동일, 새 실패 0; support-faq-policy에 새 문구·'마케팅' 없음 단언 추가), docs:record·check:docs PASS(server 작업트리 기준, snapshot-only), 대조: 기록 후 support.ts 변경 시 check:docs 'Evidence expired' 실패.
## 2026-11-18 PostHog 녹화 흰 화면 — Safari에서 랜딩 → /service/try 이동 후 화면 누락 (fix/replay-blank-trial, 운영 미배포)
- 증상(사용자 녹화): /service/landing-ai-image-generation 에서 '로그인 없이 무료 체험'(클라이언트 이동) 직후부터 /service/try 녹화가 모바일 폭 전체 흰 화면, 이후 일부 모달만 보임.
- 원인(재현 확정): posthog-js 1.445.1 녹화기(rrweb 포크, 1.450.1도 동일 코드)가 WebKit/Safari에서 ShadowRoot.getSelection 부재로 프로토타입을 '오염'으로 판정 → 숨은 iframe[__rrwebUntaintedPrototype](rr-block ph-no-capture)을 body 끝에 남기고, 이 iframe은 녹화 미러에 없음(id -1). 이동 시 새 페이지 루트(service_root)가 이 iframe 바로 앞에 삽입되면 다음 형제를 못 찾아 하위 노드 전체를 버림(콘솔 `[rrweb] dropped 146 node(s) with unresolved parent at emit`, 이후 변경도 연쇄 누락) → 다음 전체 스냅숏(무활동 후 재개 등) 전까지 흰 화면. Chrome에서는 iframe이 제거돼 재현 안 됨.
- 배제: 가설 (a) dialog top layer — Chrome·WebKit 모두 모달 재생 정상, (c) 차단 선택자 — /service/try 초기·동의 후·편집기에서 화면을 덮는 일치 요소 없음(일치는 102×102 API 미디어 1개뿐), (d) 마스킹 무관, (b) syncReplay — 두 경로 모두 허용 목록이라 stop/start 없음(startSessionRecording()은 설정만 갱신).
- 수정: app/service/layout.tsx — 서비스 레이아웃 전체를 서버 렌더 `<div data-service-root style="display:contents">`로 감쌈. /service 이동 동안 유지되므로 새 페이지 루트가 body 직속(iframe 옆)이 아니라 이 래퍼 안에 삽입됨. display:contents라 배치 변화 없음. 개인정보 설정(blockSelector·maskAllInputs·허용 경로)은 변경 없음.
- 검증: (1) 운영 페이지 + 실제 posthog-js(Playwright WebKit iPhone 13, PostHog POST는 페이지 안에서 가로채 미전송) — 수정 전 /service/try 재생 전체 흰색 재현, 같은 녹화기를 load 후 시작하는 주입 방식으로도 재현. (2) 로컬 next dev(수정 전/후) 같은 경로 — 수정 전 dropped 153 node(s)·재생 흰색, 수정 후 경고 0·이동 변경 +184 노드·재생에 화면 표시. 대조: iframe을 body 앞으로 옮기면 경고 사라짐(원인 확인용, 수정에는 미사용). (3) tests/posthog.test.cjs 새 테스트(래퍼 위치·display:contents), 레이아웃을 되돌리면 실패. tsc 0, npm test 757 중 739 통과·18 실패(기준선 fail-base2 18건과 동일, 새 실패 0).
- dev 검증(2026-11-18 19:5x KST, Jenkins 배포 b7c05be, dev는 PostHog 키 없음 → 같은 녹화기 1.445.1을 load 후 주입): WebKit 랜딩 → /service/try 이동 시 dropped 경고 0·이동 변경 +179/+4/+85 노드(같은 시각 운영은 dropped 146/4/85), 재생에 체험 화면 표시. 레이아웃 동일(WebKit iPhone 13 기준 service_root 0,0,390×664·h1 y=30.4, dev/운영 같음, 래퍼 display:contents).
- 참고: PostHog 문제 해결 문서의 CSS crossorigin·CORS 항목은 이번 원인이 아님(노드 자체가 녹화에서 빠졌고 스타일 누락이면 화면이 흰색이 아니라 서식 없는 글자로 보임).
- 남은 일: 운영 배포는 사용자 승인 후. 실제 iPhone Safari·PostHog 클라우드 재생 확인은 운영 배포 뒤 가능.

## 2026-11-18 18:38~18:41 KST 운영 배포 front-franchise-r2-20261118 (게임·애니 의상 제한, prod 085b22a)
- devbox 빌드(`devbox-release.sh front`): check-transfer OK → 1차 태그 franchise-20261118은 릴리스 검사 문구 grep 불일치(번들에서 가운뎃점이 \xb7로 바뀜)로 자동 롤백 → 검사 수정 후 franchise-r2-20261118 교체 OK(주요 URL·정적·이미지, 안내 문구 3개 번들 포함). 복구본 /Users/ethan/crefans-recovery/20261118/franchise-r2-20261118-front(이전 front-mktreward-20261118), finalize 완료. 실패 시도 이미지·백업 폴더는 운영에서 삭제. API는 먼저 franchise-20261118 배포(서버 PROGRESS).
- 운영 화면 확인(읽기 전용, 비로그인): 의상 게시물 상세에 후원 버튼 없음·'후원 불가' 안내, 고객센터 FAQ 새 문항 표시. 운영 보정 결과 제한 게시물 8개(모두 공개), 기존 멤버십 전용 의상 게시물 0개.

## 2026-11-18 게임·애니메이션 의상 AI 사진 — 후원 버튼 숨김·공개 범위 잠금 (feat/franchise-costume-commercial-block)
- 사용자 결정(2026-11-18): 게임·애니메이션 의상(카탈로그 general 외)으로 만든 사진이 들어간 게시물은 게시물 후원·멤버십 전용 불가(전체 공개만). 서버 짝: crefans_server 같은 브랜치(서버가 판정·강제, 응답 commercialRestricted·미디어 franchiseCostume).
- 변경: BeanPages TipButton — commercialRestricted면 버튼 대신 흐린 아이콘+'후원 불가'(aria-label·title '게임·애니메이션 의상을 사용한 게시물은 저작권 문제로 후원을 받을 수 없어요.', 콩 기능 꺼짐이면 숨김). ManagementPages 편집기 — 첨부에 franchiseCostume이 있으면 공개 범위를 '전체 공개'로 표시·잠금(hint '게임·애니메이션 의상 사진이 있어 전체 공개로만 올릴 수 있어요.'), 저장 시 accessPlanId·accessLevel null, 후원 체크박스 해제·잠금(설명 문구), 사진을 빼면 원래 선택 복원. ContentPostPreview도 반영. AiPhotoDialog — 게임·애니 의상 선택 시 한 줄 안내 '게임·애니 의상으로 만든 사진은 후원·멤버십 전용 게시물에 쓸 수 없어요.'. lib/crefans/ai-photo-costumes.ts isFranchiseCostume·안내 문구, support.ts FAQ 1줄. 타입 StudioMedia/StudioContent/PostMediaItem/Post 필드 추가.
- 검증: tsc 0, build 0, npm test 756 중 738 통과·18 실패(기준선 fail-base2 18건과 동일 목록, 새 실패 0). 새 테스트 3개(편집기 잠금·저장값과 일반 사진 대조, 후원 안내·일반 게시물 버튼 유지·콩 꺼짐 숨김, 의상 안내 표시·기본 의상 미표시·해제 시 사라짐). 대조(소스 변형 후 원복): 잠금 제거·안내 분기 제거·의상 판정 무시 각각 해당 테스트 실패.

## 2026-11-18 가입 시 광고성 정보 수신 동의 혜택 모달·설정 안내 (feat/marketing-consent-reward)
- 사용자 지시(2026-11-18): 체크 해제 후 가입하면 한 번 콩 이미지 모달('프로모션 콩 10개를 바로 드려요'), 설정에서 언제든 켜고 끄기. 서버 짝: crefans_server feat/marketing-consent-reward(첫 동의 1회 10콩·30일).
- SignupPage: bootstrap `marketingReward`(서버, 콩 꺼짐이면 null)가 있을 때만 체크박스 아래 '동의 시 프로모션 콩 10개' 표시. 미체크로 제출하면 가입 흐름당 1회 Dialog(illustration /brand/events/open-beta-v2/beans.webp, 본문: 전송자·광고성 정보 수신·30일·출금/환불 불가·설정에서 끌 수 있고 꺼도 콩 유지·거부해도 제한 없음, 동의 전문 펼치기) — '동의 없이 가입'(marketing:false로 진행)과 '동의하고 10콩 받기'(체크 후 marketing:true로 진행)를 같은 크기 버튼으로 나란히. 닫기·재제출 시 다시 묻지 않음. 기본 체크 없음 유지.
- 문구: KISA 안내서 7차(동의는 '광고성 정보 수신동의'로 명확히, '마케팅 동의' 형태는 명시적 동의로 보지 않음)에 따라 가입 체크박스 '마케팅 정보 수신 동의 (선택)'→'광고성 정보 수신 동의 (선택)', 전체 동의 설명·동의 전문 창 제목, 설정 토글 '마케팅 알림'→'광고성 정보 수신'(설명에 '광고 메일 발송'). 설정 토글은 원래 있었고(PUT /me/settings notifications, marketingVersion), 서버가 eligible일 때만 '처음 켜면 프로모션 콩 10개를 드려요(30일 사용)' 추가. 지급 토스트는 서버 메시지('…프로모션 콩 10개를 넣어드렸어요.')를 기존 Toast로 표시. e2e 스펙 2곳 라벨 갱신(실행 안 함).
- 검증: tsc 0, build 0, npm test 753 중 735 통과·18 실패(기준선 fail-base2 18건과 동일, 신규 0), crefans-account 새 2건(미체크 시 1회 모달·거절은 marketing false·수락은 true·재제출 시 재표시 없음·체크 시 모달 없음·콩 꺼짐이면 힌트·모달 없음 / 설정 토글 항상 존재·eligible일 때만 콩 안내·토스트). 대조(소스 변형 후 원복): 1회 조건 제거·콩 꺼짐 조건 제거·체크 조건 제거·거절이 동의 전송·힌트 상시·설정 eligible 무시 각각 해당 테스트 실패.

## 2026-11-18 15:55 KST 운영 배포 front-landingalert-20261118 (랜딩 방문 알림 유입 출처)
- prod 124f817(ship-image.sh exit 0, 빌드 54s, PostHog 키 번들 포함, 레이어 일치, 스모크 통과). front-replayimg-20261118 → front-landingalert-20261118. API는 먼저 landingalert-20261118 배포(서버 PROGRESS).
- 운영 테스트 알림 1건(utm_source=deploy_test) outbox 전송 완료(delivered_at 15:55:58 KST). 복구본 /Users/ethan/crefans-recovery/20261118/front-landingalert-20261118.

## 2026-11-18 랜딩 방문 텔레그램 알림 — 유입 출처 전송 (feat/landing-visit-alert)
- 사용자 지시 "랜딩페이지에 누가 들어오면 텔레그램으로 알림" + "배포해". 서버(feat/landing-visit-alert)가 landing_view 집계 시 운영 텔레그램 '랜딩 방문'을 보냄.
- 변경: lib/api/funnel.ts — landing_view에만 외부 referrer의 호스트 이름(`new URL(document.referrer).hostname`, 같은 사이트·비http 제외, 전체 URL·경로·쿼리 안 보냄)과 utm_source(`^[A-Za-z0-9_.-]{1,40}$`만)를 함께 보냄. 탭(세션)당 1회·오류 무시는 그대로, 다른 단계는 step만.
- 검증: tests/funnel.test.cjs 4/4(외부 호스트·utm 전송, 같은 사이트·잘못된 utm·깨진 referrer 미전송, 다른 단계 step만). 대조: funnel.ts를 되돌리면 새 테스트 실패. tsc 0, npm test 733/751(실패 18건 = 기존 기준선과 동일 목록).

## 2026-11-18 14:4x KST dev 통합 — feat/posthog (PostHog 분석·세션 리플레이)
- 사용자 승인(2026-11-18) 직접 통합. origin/dev babd2a8에서 분리 HEAD 작업 트리(crefans_front-dev-posthog)로 --no-ff 병합(0134480). 충돌은 PROGRESS(양쪽 절 유지)·docs/audit/evidence.json(dev 쪽 유지 후 재기록).
- 검증(2026-11-18 14:4x KST): tsc --noEmit 0, npm test 750 중 732 통과·18 실패(기준선 fail-base2 18건과 동일, 새 실패 0), next build 0(키 없음). CREFANS_SERVER_DIR=서버 dev 트리(2bec901 이전 병합 d04ee06 내용)로 docs:contracts(변경 없음)·docs:record·check:docs PASS(문서 82·라우트 286). 기록 전 check:docs는 병합 변경 파일 17건 증거 만료로 실패(예상된 원인).
- dev 서버 빌드에는 PostHog 키가 없어 PostHog 미로드가 정상.
## 2026-11-18 PostHog 녹화에서 공개 이미지 표시 (feat/replay-public-images, 미배포)
- 사용자 요청: 녹화에서 프리셋 썸네일·랜딩 예시까지 회색 상자로 보여 어떤 프리셋을 골랐는지 알 수 없음.
- 변경: `/brand/`·`/illustrations/` 공개 파일(및 next/image 변환 URL)만 녹화에 보이게, 회원 미디어(API·blob·data)는 계속 차단. lib/analytics/posthog.ts REPLAY_BLOCK_SELECTOR.
- 검증: posthog 테스트 8/8(회원 미디어 URL 차단·공개 URL 허용 대조), 운영 랜딩 이미지 27개 모두 공개 경로로 판정(실브라우저 selector 검사), tsc 0, npm test 실패 18건 기준선 동일.

## 2026-11-18 14:5x KST prod 승격 feat/posthog — 운영 프론트 배포는 디스크 부족으로 보류
- 사용자 승인(2026-11-18). origin/prod에서 분리 HEAD 작업 트리(crefans_front-prod-posthog)로 --no-ff 병합(e29683f, 충돌 없음) + 문서 증거 재기록(a8a064a). git diff origin/dev HEAD: 코드 차이 0(PROGRESS·evidence.json만).
- 검증: tsc 0, npm test 750 중 732 통과·18 실패(fail-base2와 동일, 새 실패 0), next build 0, CREFANS_SERVER_DIR=서버 prod 트리로 docs:contracts(변경 없음)·docs:record·check:docs PASS(문서 82·라우트 286).
- dev: Jenkins #38 SUCCESS(front 491b252), 헤드리스 Chrome으로 dev 랜딩(?utm 포함) 로드 시 posthog.com 요청 0·ph_ 쿠키 0(키 없는 빌드).
- 선행 조건 충족: 서버 처리방침 2026-11-18.posthog.1이 14:57:14 KST 운영 공개·시행(서버 PROGRESS).
- 보류: deploy-preflight --required-gib 8 → 여유 5.9GB로 미달. 승인된 정리(image-retention --keep 3 --apply: 4개 태그 삭제, builder prune until=24h: 0B) 후 6.5GB로 여전히 미달, API 배포 후 2.8GB. 추가 정리는 사용자 승인 필요하므로 ship-image.sh(front-posthog-20261118) 미실행 → 운영 PostHog 수집은 아직 시작 안 됨.

## 2026-11-18 PostHog 분석·세션 리플레이 준비 (feat/posthog, 배포·dev 통합 없음)
- 사용자 결정(11-18): PostHog Cloud US(프로젝트 745445), 쿠키 저장 + 세션 리플레이, 목적은 퍼널 이탈 파악. 수집은 개인정보처리방침 문안 승인·공개 후 시작(server feat/posthog-policy 초안, 미공개).
- 구현: `posthog-js` 1.445.1 정확 고정(2026-11-03 배포, 2주 경과; 하위 의존성도 `--before=2026-11-04`로 해석). `lib/analytics/posthog.ts`(설정·허용 경로·URL 정리·이벤트), `components/service/PostHogAnalytics.tsx`를 `/service` 레이아웃에만 장착. /preview·디자인 시스템·명함·관리자 콘솔에는 없음. 빌드 시 `NEXT_PUBLIC_POSTHOG_KEY`가 없으면 posthog-js를 import하지 않음(동적 import), 이벤트도 버림. `NEXT_PUBLIC_POSTHOG_HOST` 기본 https://us.i.posthog.com. 키 하드코딩 없음.
- 개인정보 보호 설정(공식 문서 https://posthog.com/docs/session-replay/privacy, https://posthog.com/docs/libraries/js/config 및 설치본 @posthog/types 주석, 확인일 2026-11-18): identify 안 함(person_profiles identified_only → 익명 쿠키 ID만; 회원 UUID·이메일·닉네임 미전송), 브라우저 Do Not Track이면 수집 안 함(respect_dnt, 처리방침 초안의 거부 방법), maskAllInputs + 모든 입력 유형 마스킹, `img,picture,video,audio,canvas,svg image,iframe,[style*="url("],input[type=file|hidden]` blockSelector(업로드 원본·AI 결과·보관함·게시물·아바타·유료 미디어 전부 같은 크기 빈 상자), 휴대폰 확인 대화상자에 `ph-no-capture`. 리플레이는 허용 경로만(랜딩·체험·피드·탐색·게시물/크리에이터 상세·이벤트/공지·스튜디오 글쓰기): 결제·지갑/콩·출금/정산·설정·로그인/가입/비밀번호·메시지·내 정보·기타 스튜디오는 꺼짐, 경로 이동 시 layout effect로 중지/재개. 자동수집은 a/button 클릭만, 텍스트·속성 미수집. 네트워크·콘솔·성능·히트맵·데드클릭·예외·설문 끔. before_send가 모든 절대 URL의 query·hash 제거, 리플레이 페이지 URL은 maskCapturedNetworkRequestFn으로 제거.
- 이벤트(서버 퍼널 표와 동일 단계, 속성은 actor guest/member·mode·kind·preset_kinds·error_code만): landing_view, guest_consent_view, signup_view(useFunnelStep에서 서버 전송과 함께), guest_consent_agreed, ai_generation_started/succeeded/failed(브라우저 관찰), caption_written, post_published, signup_completed. 서버 집계(lib/api/funnel.ts)는 변경 없음.
- 빌드 키 전달: `infra/platform/Dockerfile`에 NEXT_PUBLIC_POSTHOG_KEY/HOST ARG·ENV 추가, `ship-image.sh`는 FRONTEND_BUILD_ENV의 모든 NEXT_PUBLIC_* 줄을 같은 이름 --build-arg로(값은 환경 변수로만) 넘기고, Dockerfile에 ARG가 없으면 중단, PostHog 키가 있으면 번들 포함을 검사. 파서는 실제 env 파일(이름만 출력)·미등록 이름 파일로 대조 확인, 실제 docker 빌드는 미실행.
- 검증 2026-11-18(Node 22, macOS): `tsc --noEmit` 0; `node --test tests/posthog.test.cjs` 8/8, 변이 대조(beans 허용·URL 정리 제거·키 검사 제거·img 차단 제거) 각각 실패 확인; `npm test` 749 중 731 통과·18 실패 = 기준 18건과 동일(신규 0); `npm run check:layers`의 AiPhotoDialog/ManagementPages 2건은 기존(미수정 파일). `next build` 키 없음·임시 더미 키 모두 0. 실행 확인(로컬 next start, posthog.com 요청은 브라우저에서 차단): 키 없음 → PostHog 요청·청크·ph_ 쿠키 0, 더미 키 → config/flags 요청 시도·ph_ 쿠키 생성. 번들: 첫 로드 +약1.3KB(gzip, 레이아웃 기준; 랜딩 +2.6KB), posthog-js 청크 117.6KB gzip은 키가 있을 때만 로드, 리플레이 허용 경로에서 PostHog CDN recorder 약68KB gzip 추가. 실 PostHog 수신·리플레이 화면은 미검증(키 적용 배포 전).
- `docs/posthog-setup.md`는 `check:docs` 문서 인벤토리 미등록 오류를 추가하므로 만들지 않고 아래 체크리스트로 둠(check:docs는 작업 전에도 server 쪽 문서 원인으로 실패 중).
- PostHog 프로젝트 UI 체크리스트(운영자): ① Settings > Project > General "IP data capture configuration"을 Discard로(원하면 GeoIP 변환도 끔 — 끄지 않으면 IP 폐기 후에도 국가·도시 추정값 저장) ② Session replay 켜기, Data retention 확인(무료 최대 30일, 종량제 최대 90일) ③ 이벤트 보존은 무료 1년 고정/유료 기본 2년 — 요금제를 처리방침 보유기간과 일치 확인 ④ Authorized domains/URLs에 https://crefans.com(필요 시 www) 등록, Toolbar 허용 도메인 동일 ⑤ Replay "Privacy and masking"을 코드와 같이(입력 마스킹) 유지 — 코드 설정이 우선 ⑥ 선택: Replay URL blocklist에 /service/(beans|payment|checkout|billing|payment-methods|subscriptions|settings|login|signup|reset-password|messages|me)·/service/studio 이중 차단 ⑦ Product analytics > New insight > Funnel: landing_view → guest_consent_view → guest_consent_agreed → ai_generation_started → ai_generation_succeeded → caption_written → post_published → signup_view → signup_completed(breakdown actor) ⑧ 데이터 처리 계약(DPA)·국외이전 근거 확인.

## 2026-11-18 13:27 KST 운영 프론트 배포 front-today-20261118 (prod f8c0204)
- ship-image.sh: 사전 검사 12.5GB 여유, 빌드 55s, 레이어 일치, front-gap-20261118 → front-today-20261118, 스모크(feed·landing·legal·health·static·image) 통과. 확인: / 302→/service/feed, /service/landing-ai-image-generation 200, /brand/mail/welcome-base-v1.jpg 200(Cache-Control public, max-age=31536000, immutable). 직전 이미지 복구본 /Users/ethan/crefans-recovery/20261118/front-today-20261118(SHA256SUMS), 서버 이전 태그 삭제.
- 같은 날 API 배포는 검사 스크립트(Origin 헤더 누락) 실패로 자동 롤백되어 운영 API는 ordertg-20261117. 새 프론트의 유입 집계 호출(telemetry/funnel)은 API 반영 전까지 404(집계 안 됨).

## 2026-11-18 13:2x KST prod 승격 — fix/help-text-sync·feat/funnel-stats·feat/landing-perf-seo·feat/signup-autologin-welcome
- 사용자 승인(2026-11-18, dev 서버 검증 후). origin/prod ae0979c에서 --no-ff 병합(PROGRESS 충돌만, 모두 유지). git diff origin/dev HEAD: 코드 차이 0(PROGRESS·docs/audit/evidence.json만).
- 검증: tsc 0, npm test 724 통과·18 실패(기준선 fail-base2 18건과 동일, 새 실패 0), build 0. CREFANS_SERVER_DIR=서버 prod 트리로 docs:contracts·docs:record·check:docs PASS(라우트 286·마이그레이션 69).

## 2026-11-18 dev 통합 — 오늘 프론트 작업 4개 병합 (dev, 미배포·prod 미반영)
- 병합 순서(--no-ff): fix/help-text-sync → feat/funnel-stats → feat/landing-perf-seo → feat/signup-autologin-welcome. 충돌은 PROGRESS.md 상단 기록뿐(모두 유지).
- 검증(2026-11-18 11:4x~11:5x KST): tsc 0, npm test 742 중 724 통과·18 실패(기존 기준선 18건과 동일, 새 실패 0), npm run build 0. 문서: 서버 dev 통합 트리(311af28) 기준 docs:contracts·docs:record·check:docs PASS, docs/audit/evidence.json 갱신. 실제 화면·운영 검증 없음.

## 2026-11-18 앱 FAQ·이벤트 문구 현행화 (fix/help-text-sync, 미배포)
- 사용자 결정(2026-11-18): 앱 FAQ+가이드 일괄 정정. 근거 `.local/night-work/2026-11-18-1016/notes-guide.md`, 서버 origin/prod d0637d3(phone-verification.ts, beans.service.ts:98 100콩 휴대폰 확인, bank-transfer.ts 입금했어요, beans.service.ts:165 입금 확인일 기산).
- lib/crefans/support.ts: 결제 FAQ(무통장입금 실제 결제, 멤버십 카드만 테스트), 가입 FAQ(휴대폰 번호 확인·번호당 1계정), 콩 유효기간(입금 확인일 기산, 이벤트 100콩 30일·7일 전 알림), '유료 결제 시작' FAQ를 멤버십 카드로 한정, FAQ 3개 추가(휴대폰 확인, 무통장 미반영·입금했어요, AI 하루 무료 횟수). lib/content/events.ts: 2배 이벤트 schedule을 11/16~12/31로(같은 파일 note와 일치), 100콩 참여 방법에 휴대폰 확인.
- 테스트: tests/support-faq-policy·crefans-events 갱신(옛 문구로 되돌리면 2건 실패 확인), e2e/beta-policy FAQ 정규식 갱신(e2e 미실행). 운영 DB FAQ '베타서비스 준비중'(E4)은 운영 데이터라 미변경.
- 검증: npx tsc --noEmit 0, npm test 736건 중 718 통과·18 실패(기존 18건과 동일 목록). 운영 배포·dev/prod 병합 안 함.

## 2026-11-18 11:3x KST AI 사진 체험 유입 단계 화면 집계 (feat/funnel-stats, 미배포)
- 사용자 결정 "방법 1 서버 집계": 랜딩(/service/landing-ai-image-generation)·체험 동의 화면(비로그인, 세션 비활성)·실서비스 회원가입 화면(비로그인, complete 제외)에서 POST /api/v1/telemetry/funnel {step}. 탭(sessionStorage)당 단계별 한 번만 보내는 대략값, 저장소 차단 시에도 전송·오류 무시.
- 파일: lib/api/funnel.ts, features/service/useFunnelStep.ts(레이어 규칙상 뷰는 훅만 사용), AiPhotoLanding·GuestTrialPage·ServiceRouter. 서버 단계(동의 완료·AI·글 작성·게시·가입 완료)는 서버가 직접 셈.
- 검증: tsc 0, tests/funnel.test.cjs 3/3(대조: 세션 플래그 제거 시 1실패), npm test 738 중 720 pass/18 fail(실패 목록 기준선 fail-base2와 동일). check:layers의 AiPhotoDialog·ManagementPages 실패는 기존.
- 미실행: 브라우저 실행 확인, 통합·배포.

## 2026-11-18 AI 랜딩 성능·SEO 빠른 수정 4건 (feat/landing-perf-seo, 미배포)
- 근거: `.local/night-work/2026-11-18-1016/notes-seo-perf.md` 우선순위 1·2·3·9. 사용자 결정 "빠른 수정 하고 배포"(배포·dev/prod 병합은 이 브랜치에서 하지 않음).
- ① LCP: AI 랜딩 원본 사진(`base-v1.webp`)에 `fetchPriority="high"`(Link 헤더 preload 에도 반영), "이 사진에 고른 프리셋" 카드는 `loading="lazy"` 로 바꿔 HTML preload 4건(코스튬·메이크업·포즈·108KB PNG) 제거.
- ② 크기 맞춤: 결과 고르기 56×70 썸네일을 720px 원본 대신 `thumb-<id>-v1.webp`(168×210, 4.4~6.7KB) 사용. 의상 카테고리 '일반' 아이콘을 108KB PNG 대신 `category-logos/general-v1.webp`(96px, 3.2KB). 프리셋 ID·카탈로그 의미 변경 없음(카테고리 이미지는 표시 전용 확인).
- ③ 캐시: `next.config.js` `headers()` 로 `/illustrations|brand|og/…-vN.확장자` 만 `public, max-age=31536000, immutable`. 버전 없는 파일은 기존 `max-age=0`. **이후 버전 파일은 같은 이름으로 내용 교체 금지(번호 올리기)** — 과거 이력상 제자리 수정 0건 확인(`git log --diff-filter=M`).
- ④ 내부 링크: 공용 `ServiceLinks` 에 'AI 사진 편집'(피드 사이드바·모든 서비스 푸터, SSR), `/service/landing` AI 사진 편집 섹션에 '자세히 보기', 피드 비로그인 배너 아래 'AI 사진 편집 더 알아보기'. 모바일 피드는 사이드바가 숨겨지므로 배너 아래 링크로 노출.
- 검증 2026-11-18 11:26~11:40 KST, 기준 origin/prod `ae0979c`: `npx tsc --noEmit` 0, `npm test` 실패 18(기준선 목록과 동일, 신규 0; 서비스 링크 목록 고정 테스트 1건은 의도된 항목 추가로 갱신), 썸네일 크기 테스트 추가(파일 제거 대조 시 실패 확인), `npm run build` 0.
- 로컬 실측(`next start` :3199, 헤드리스 Chrome 390px DPR3 캐시 끔, 같은 perf.mjs): 전송 975,131B→701,748B(−28%), 이미지 491,765B→218,271B. LCP 요소 base-v1.webp 동일, LCP 무스로틀 396~420→92~400ms, 스로틀 1,304/1,304→1,312/960ms(로컬은 FCP 에 묶여 편차 범위, 운영 개선폭은 배포 후 재측정 필요). curl 대조: 버전 파일 3종 immutable, 버전 없는 `crefans-logo.svg`·`logo.png`·`advisor-chat-search.png`·`*-v1.generation.json` 은 max-age=0 유지. SSR href: 피드 0→1, /service/landing 0→2. 390px 캡처(피드·랜딩·AI 랜딩) 육안 확인. 원자료: 세션 스크래치 `perf-local/`.
- 미확인: 운영 프록시(Caddy)가 Cache-Control 을 그대로 전달하는지, 실기기·운영 LCP. 썸네일 전환으로 다른 결과 사진(35~74KB)은 클릭 시점에 받음.

## 2026-11-18 가입 후 자동 로그인·시작 화면 복귀 + 축하 메일 이미지 (feat/signup-autologin-welcome, 미배포)
- 서버(같은 브랜치명)가 가입 성공 시 로그인 쿠키를 발급(autoLogin). 회원가입 링크(헤더·로그인 필요 안내·AI 사진 체험 횟수 소진 안내·로그인 화면 하단)가 `?next=현재 경로`를 붙이고(`signupHref`, loginHref와 같은 검증), 가입 완료 화면은 로그인 상태면 '계속하기'(next 검증, 없거나 잘못되면 피드), 아니면 '로그인하러 가기'(next 유지). 세션 확인 중에는 버튼을 그리지 않음.
- 체험 게시물 연동: 완료 화면 이동 시 bootstrap이 로그인 상태를 받으면 기존 GuestClaimDialog 흐름(hasGuestTrial)이 그대로 뜸(코드 변경 없음, 실제 브라우저 확인은 미실행). 체험 완료 화면의 '가입하고 연동하기'는 next 없이 피드로 복귀(로그인 상태에서 완료 화면 재표시 방지).
- 메일 이미지: `public/brand/mail/welcome-{base,maid,gothic,idol}-v1.jpg`(500×625, 기존 webp에서 sharp), `welcome-popper-v1.png`(176px, 배경 순백 보정). 서버 `WELCOME_MAIL_ENABLED`는 이 프론트 배포 후에만 켤 것.
- 검증(11:3x KST): tsc 0, 신규 tests/signup-autologin 3/3, prompt-layout(회원가입 링크 next 반영으로 기대값 갱신) 2/2, creator-guard 9/9, npm test 738 중 실패 18 = 기준선 18과 동일 목록(신규 실패 0). 대조: SignupCompletePage를 origin/prod로 되돌리면 2건 실패.

## 2026-11-18 가입 완료·가드 화면 아이콘-제목 여백 복구 (fix/signup-complete-spacing, 미배포)
- 증상: 가입 화면에서 완료 화면으로 이동하면 체크 아이콘과 제목이 붙음(직접 열면 정상).
- 원인: `.service_root h1{margin-top:0}`이 `.page h1`과 같은 우선순위이고 클라이언트 이동 시 나중에 로드되어 24px 여백을 덮음(devbox 실측 margin 0 → 미리보기 24px).
- 수정: GuardPage 제목에 `s.title` 클래스, CSS `.page .title`로 우선순위 상향. tsc 통과, creator-guard 테스트 9/9.

## 2026-11-17 체험 'AI로 내용 작성'·게시하기 강조 (feat/caption-publish-nudge, 운영 front-nudge-20261117)
- 사용자 요청: 체험에서 AI 사진을 만든 뒤 'AI로 내용 작성'을 아직 안 눌렀으면 그 버튼 위에 말풍선 '여기를 눌러 빠르게 작성하세요'와 분홍 테두리 맥동·빛줄기(한 번 누르면 사라짐). 제목·본문이 모두 채워지면(AI·직접 입력 무관) '지금 게시하기'에 같은 강조와 오른쪽 정렬 말풍선 '이제 게시하기를 눌러 올려 보세요'. 강조는 한 번에 하나(제목·본문이 채워지면 게시 강조가 우선). 회원 편집기는 그대로.
- CSS: `.aiWide.aiNudge`를 공용 `.aiNudge`로 일반화(키프레임·reduced-motion 재사용), 게시 말풍선용 `.aiNudgeHintRow` 추가.
- 검증: crefans-studio-management 29/29(대조: 기능 코드 제거 시 실패 확인), npm test 실패 18(기준선 동일 목록), typecheck 0, 로컬 WebKit 390 임시 화면에서 두 말풍선·분홍 테두리 계산 스타일·캡처(.local/caption-nudge-390.png, .local/publish-nudge-390.png). 운영 체험 전체 흐름은 미확인.

## 2026-11-17 입금했어요 버튼 (feat/deposit-reported, 운영 front-deposit-20261117)
- 입금 안내(BankTransferInstructions)에 '입금했어요' 버튼: 누르면 서버가 운영 텔레그램에 주문당 1회 알림, 버튼은 '입금 알림을 보냈어요'로 바뀌고 스낵바 안내. 상점·콩 충전·콩 내역·광고상품 입금 안내에 연결(model.reportDeposit), 동작이 없으면 버튼 숨김.
- 서버 feat/order-telegram(주문 알림 상품명 + deposited API)과 함께 배포해야 함.
- 검증: bank-transfer 11/11(1회 전송·보낸 상태·동작 없으면 숨김), npm test 실패 18(기준선 동일), typecheck 0.

## 2026-11-17 성별 선택 아이콘 (feat/gender-icons, 운영 front-gender-20261117)
- AI 사진 편집 첫 화면 '남성인가요, 여성인가요?'의 ♂/♀ 기호를 Seedream으로 만든 컬러 플랫 상반신 아이콘(public/brand/ai-photo/gender-{male,female}-v1.webp, 256px, 생성 기록 .local/gender-icons/*.png.json)으로 교체. 흰 원 배경.
- 검증: studio-ai-photo 83/83, typecheck 0, WebKit 390 디자인 시스템 화면 두 아이콘 디코드·캡처.

## 2026-11-17 체험 다음 단계 강조 + 랜딩 프리셋 이어받기 (fix/trial-next-step, 운영 front-trial-20261117)
- 사용자 피드백: 샘플 사진 다음에 뭘 눌러야 할지 모름 → 샘플이 들어가 있고 AI 편집을 아직 안 열었으면 'AI 사진 편집' 버튼에 분홍 테두리 맥동·빛줄기와 말풍선 '이제 여기를 눌러 의상·포즈를 골라 보세요'(한 번 열면 사라짐, reduced-motion 정지).
- 사용자 피드백: 랜딩 '이 프리셋으로 무료 체험' 후 선택이 안 남음 → 클릭 시 고른 프리셋 문구를 이 브라우저 localStorage(1시간, lib/crefans/ai-photo-handoff.ts)에 저장, AI 편집기가 처음 열릴 때 한 번 적용하고 지움(의상이 있으면 코스어 모드, 첫 프리셋 탭).
- 검증: content-post-preview(안내 표시·열면 사라짐), studio-ai-photo(이어받기 적용·1회 소비·1시간 만료), 로컬 WebKit 랜딩 저장(outfit,pose), npm test 실패 18(기준선 동일), typecheck 0. 운영 체험 전체 흐름은 미확인.

## 2026-11-17 비교선 드래그와 클릭 구분 (fix/compare-drag-vs-click, 운영 front-drag-20261117)
- 사용자 지적: 드래그 중에는 클릭으로 인정하면 안 됨. 누를 때는 움직이지 않고, 가로 6px 넘게 움직이면 드래그(손가락을 따라감, 핸들 60px 안에서 잡으면 오프셋 유지), 세로가 더 크면 스크롤로 보고 무시, 움직임 없이 뗄 때만 클릭으로 그 자리 이동.
- 검증: 로컬 WebKit 390(누름만=그대로, 세로 끌기=그대로·안내 유지, 가로 끌기=따라감·놓아도 추가 이동 없음, 탭=이동), ai-photo-landing 테스트, typecheck 0.

## 2026-11-17 AI 랜딩 비교 안내 (feat/compare-hint, 운영 front-compare-20261117)
- 진입 시 비교선이 100%(원본 전체)에서 20%까지 1.4초 ease-in-out으로 이동, 그 뒤 핸들 위 위아래로 떠다니는 말풍선('밀거나 눌러서 비교해 보세요')과 양쪽 검지 아이콘(Lucide pointer, 흰 원)+하트 게임식 터짐 효과. 사진 아무 곳이나 누르거나 끌면 비교선 이동, 한 번 움직이면 안내는 사라짐. 핸들은 보이는 크기 그대로, 선 기준 좌우 30px(60px) 안을 누르면 튀지 않고 바로 끌림. 범위 입력은 키보드용(pointer-events none). reduced-motion이면 애니메이션 끔.
- 검증: ai-photo-landing(100%→20%, 안내 표시·이동 후 사라짐), 로컬 WebKit 390 탭 이동(오른쪽 75%·왼쪽 10%)·시간별 위치(100→20) 측정, npm test 실패 18(기준선 동일), typecheck 0.

## 2026-11-17 모바일 푸터 글자 크기·홈 링크 (fix/footer-size-home, 운영 front-footer3-20261117)
- 랜딩처럼 서비스 셸 밖 화면은 --cf-mobile-font-min이 없어 푸터 글자가 12px로 작았음 → 푸터가 모바일에서 직접 본문 크기(14px)를 지정해 설정 화면 푸터와 같게.
- 모바일 푸터 첫 링크로 '홈'(basePath/feed) 추가, PC(≥768px)에서는 숨김.
- 검증: 로컬 WebKit 390(첫 링크 홈·링크/주소 14px), 1280에서 홈 숨김, crefans-account·official-social-links 갱신, npm test 실패 18(기준선 동일 목록), typecheck 0.

## 2026-11-17 AI 랜딩 모바일 푸터를 서비스 랜딩과 맞춤 (fix/ai-landing-footer, 운영 front-footer2-20261117)
- 운영 비교(WebKit 390): 링크 배치·글자·폭은 같고 배경(AI 랜딩만 canvas #FAFBFD)과 공식 계정 아이콘 색(서비스 랜딩은 .page a{color:inherit}로 진한 색)이 달랐음. AI 랜딩 .page 배경을 surface(#FFF)로, 푸터 공식 계정 링크 색을 inherit로.
- 검증: 로컬 WebKit 계산 스타일(배경 #FFF, 아이콘 rgb(32,35,51) = 서비스 랜딩과 같음), ai-photo-landing·official-social-links 테스트 통과.

## 2026-11-17 체험 버튼 빛줄기 애니메이션 (feat/cta-shine, 운영 front-shine-20261117)
- AI 사진 랜딩 주 버튼(.primary)과 피드 상단 체험 배너 버튼(.action)에 3.2초 주기로 빛줄기가 지나가는 ::after 애니메이션. reduced-motion이면 끔. CSS만 변경.
- 검증: WebKit 390 계산 스타일(애니메이션 적용·overflow hidden·reduced-motion에서 display none), 중간 프레임 캡처 확인, ai-photo-landing 테스트 통과.

## 2026-11-17 체험 샘플 자동 등록 스낵바 (feat/sample-snackbar, 미배포)
- 샘플 사진이 자동으로 올라가면 공용 하단 스낵바로 '샘플 원본을 등록해드렸어요.'(useSnackbarMessage, 공용 호스트 없을 땐 같은 Toast).
- 검증: content-post-preview 샘플 테스트(스낵바 문구 제거 시 실패 대조), npm test 실패 18(기준선 동일), typecheck 0.

## 2026-11-17 비회원 체험 기본 샘플 사진 (feat/guest-sample-photo, 운영 front-sample-20261117)
- 사용자 결정: 사진이 없는 방문자도 바로 해 볼 수 있게, 체험 편집 화면이 열리면 AI 생성 가상 인물 샘플(guest-sample-v1.webp: 사용자가 준 AI 생성 코스프레 사진을 같은 자세·방에서 평범한 회색 잠옷으로 Seedream 편집, 기록 .local/guest-sample/pajama-1.png.json)을 일반 체험 업로드 경로로 한 번 올려 둔다(서버 변경 없음, 소유권·입력 안전검사 그대로). 안내 '가상 인물 샘플 사진이 미리 들어가 있어요…'. 지우고 내 사진을 올리면 기존과 같음.
- 사용자 확인: 원본 사진은 AI 생성물이라 권리 문제 없음.
- 검증: content-post-preview 새 테스트(1회 업로드·안내 표시·재렌더 반복 없음), npm test 실패 18(기준선 동일), typecheck 0. 실제 운영 체험 흐름은 미확인.

## 2026-11-17 AI 프리셋 사용 집계 전송 (feat/preset-usage-stats, 미배포)
- 생성 요청에 고른 프리셋 카드 제목(presetKeys: [{kind,key}])을 함께 보냄. 의상과 참조 배경은 기존 costumeIds·backgroundId로 서버가 집계. 서버 표 ai_preset_usage_daily(집계만, 개인정보 없음).
- 나중에 HOT 배지·정렬은 이 집계를 보고 프론트에 하드코딩(사용자 계획). 데이터는 배포 후부터 쌓임.
- 검증: studio-ai-photo 새 테스트, npm test 실패 18(기준선 동일), typecheck 0.

## 2026-11-17 미츠리 하오리 숨김 + /ask-me 결정 (fix/hide-mitsuri, 운영 front-mitsuri-20261117, API crefans-api:mitsuri-20261117)
- 6ee320(미츠리 하오리)을 카탈로그에서 숨김(hiddenCostumeIds, 원본 항목은 기록용 유지). 귀멸의 칼날 31→30종, 전체 353→352종. 서버도 COSTUME_UNAVAILABLE로 거절.
- 결정: 무통장 계좌는 사용자가 콘솔에서 직접 등록 / 랜딩·OG 모더니아는 현행 유지(IP 위험 인지) / 복구 묶음 24개(약 13.1GB) 삭제.
- 검증: studio-ai-photo·ai-photo-landing 83/83, npm test 실패 18(기준선 동일), typecheck 0.

## 2026-11-17 night-work 조사·후속 수정 (fix/guest-exhausted-signup, 운영 front-night-20261117)
- 조사 문서: .local/night-work/2026-11-17-1418.md(70건, 상위 10, 결정 질문). 사용자 결정 반영: 서버 crefans-api:night-20261117(보관함 정리 제외, 성인 차단 스위치 ADULT_CONTENT_BLOCKED, AI 잠금 members 행, 차단 반환 하루 5회), 콘솔 crefans-admin:night-20261117(우대 종료일 하루 끝까지).
- 프론트: 비회원이 체험 10회를 다 쓰면 회원용 '오전 9시' 대신 가입 안내 + 회원가입 버튼(AiPhotoDialog noHearts). 공식 계정 링크로 깨진 crefans-account 설정 링크 기대값 갱신(공식 링크는 따로 검사).
- 검증: studio-ai-photo 81/81, npm test 731 중 실패 18(기준선과 동일 목록, 새 실패 0), typecheck 0.
- 남은 결정: 문서 '결정 필요' 11~13번(결제 수단, 홍보물 첫 이미지, 미츠리·복구 묶음·비회원 연령·휴대폰 열람 권한 등).

## 2026-11-17 랜딩 OG 이미지 가로 모더니아 버전 (feat/landing-og-modernia, 운영 front-og-20261117)
- /service/landing-ai-image-generation openGraph·twitter·JSON-LD 이미지를 og-modernia-v1.jpg(1200×630, 원본 썸네일+모더니아 결과, 현재 로고·히어로 문구)로 교체. 세로 cos1이 링크 미리보기에서 얼굴이 잘리는 문제 대응. 사용자 시안 승인 후 배포.
- 검증: ai-photo-landing 2/2(이미지 경로·크기 확인 추가), typecheck 0. X 카드 캐시는 기존 게시물에 바로 반영되지 않을 수 있음.

## 2026-11-17 푸터·PC 사이드바 공식 계정 링크 (feat/footer-social-links, 운영 front-social-20261117)
- X https://x.com/crefans_app, 인스타그램 https://www.instagram.com/crefans.official, 디스코드 https://discord.gg/DupBW53n6(사용자 제공). 단일 출처 lib/content/business.ts officialSocialLinks, 표시 components/crefans/OfficialSocialLinks.tsx(모노 아이콘, 새 탭, noopener). ServiceFooter 맨 아래와 PC 사이드바 사업자 정보 아래.
- 검증: tests/official-social-links 1/1, prompt-layout 2/2, typecheck 0, WebKit 390 푸터·1280 사이드바 링크 3개·가로 넘침 없음.
- 같은 배포에 fix/ai-photo-tab-nowrap(편집 카테고리 이름 한 줄 고정)과 서버 소품·의상 디테일 프롬프트(crefans-api:detail-20261117)를 포함.

## 2026-11-17 AI 사진 랜딩 실제 프리셋 버전 (feat/landing-real-presets, 운영 front-landing-20261117)
- 히어로 결과 5장을 실제 프리셋으로 다시 생성: 모더니아+지뢰계+의자에 앉기 / 고딕 오프숄더+코스프레 베이스+거울샷 / 리본 메이드+인형 메이크업+손하트 / 판타지 마법사+환한 미소+양팔 벌려 서기 / 아이돌 무대복+브이+로우 앵글. 편집기와 같은 요청문(buildAiPhotoPrompt→서버 aiPhotoPrompt, 의상 참조 이미지)으로 가상 인물 base-v1에 Seedream 생성. 결과 아래에 쓴 프리셋 카드 표시.
- 사용자 요청 '디바'는 카탈로그에 없어 니케 다른 의상으로 대체하기로 했으나 라피·아니스 모두 공급사 저작권 거절 → 재시도 없이 고딕 오프숄더로 대체(세일러는 거울샷 구도 오류·앳된 인상으로 제외).
- '고를 수 있는 편집'을 편집기 코스어 모드와 같은 탭·옷장·필터·검색·3×3 페이지(LandingPresetBrowser, 편집기 CSS/컴포넌트 재사용)로 교체. 선택은 카드 표시만, 생성 없음. 세 단계·이용 방법(요금) 섹션 삭제(사용자 선택). 공개 랜딩의 의상 노출 제한(일반 5종)은 이번 요청으로 폐기.
- 검증: tests/ai-photo-landing 2/2(되돌리면 실패 대조), typecheck 0, WebKit 390/320 이미지 깨짐·가로 넘침·JS 오류 없음. 생성 기록 .local/landing-hero/(requests.json, *.png.json).

## 2026-11-17 X 좋아요 2차 배치 공용 배경 94종·포즈 13종 (feat/x-likes-presets2, 서버 feat/x-likes-backgrounds2, 운영 crefans-api:xpresets-20261117·front-xpresets-20261117)
- 새 좋아요 사진 557장(1차 배치 게시물·해시 제외)을 배경·포즈로 분류. 같은 공간은 묶고 기존 카탈로그와 같은 것은 재사용해 배경 111→94종, 포즈 15→13종으로 정리. 선정적 자세 55장은 옷 입은 비성적 자세로 대체(기록 있음), 일러스트·콜라주는 미확인.
- Seedream 109회(재생성 2회 포함) 성공, 추정 $2.28(실제 청구 미대조). 배경 ID fb5001~fb5094(1024×1536 WebP, 프론트·서버 동일 바이트), 포즈 pose-48~60(384 WebP, 앉기 6·서기 7). 포즈 그림은 선택 UI용이고 생성 요청엔 자세 문구만 간다.
- 검증: AI 사진 테스트 80/80, typecheck 0, 서버 platform-ai-photo 39/39(ID 목록 되돌림 대조 실패 확인), WebKit 390/320 신규 107종 디코드·검색·선택/해제. 실제 합성 생성·운영 배포는 안 함. 증거 docs/audit/x-likes-presets-20261117.json, 작업 자료 .local/x-presets2/.
- 다음: 사용자 배포 지시 시 서버(API 이미지)→프론트 순서로 dev→prod 승격·배포. 배경 카드가 실내 98·아웃도어 44로 늘어 탐색 부담이 커졌으니 필요하면 정리 여부 확인.

## 2026-11-17 입력칸 채움형 디자인 (feat/filled-input, 운영 front-input-20261117)
- 공통 Field(components/ui/field.module.css)만 수정: 연회색 채움(surfaceSubtle), 테두리 투명(오류 시 빨강), 좌우 16px. 입력·여러 줄 입력 전체에 적용. 선택 상자(SelectField)는 아직 테두리형.
- 검증: npm test 711/18(기준선 동일), 디자인 시스템·운영 로그인 화면 확인.

## 2026-11-17 비로그인 상점 둘러보기 (feat/phone-console-shop, 운영 front-phone-20261117)
- /service/studio/shop: 로그인 없이 상품 목록(GET /shop/products), 상품을 누르면 '로그인하고 구매하기'(로그인 후 상점으로 복귀). 구매 내역 버튼·뒤로가기 숨김. 크리에이터가 아닌 회원도 상점 접근(가드 예외에 shop 추가).
- 휴대폰 확인 문구: '번호는 암호화해 안전하게 보관합니다.'(처리방침 phone.3).
- 검증: tsc, npm test 711 통과·실패 18(기준선과 동일, 새 실패 0), 로컬 e2e에서 비로그인 목록·로그인 안내 화면 확인.

## 2026-11-16 대표 서비스를 'AI 사진 편집'으로 (feat/ai-photo-positioning, 운영 front-ai-positioning-20261116)
- SITE_DESCRIPTION·키워드·OG alt, 프로필/탐색 SEO 문구, llms.txt(소개·AI 절 맨 앞), /service/landing(hero·CTA 체험·AI 절과 이용 순서를 크리에이터보다 앞), 루트 랜딩(hero·구간 문구, 도파민·라텍스·충성 고객·활동 팬 표현 제거). 테스트 고정 원문(tests/fixtures/landing-content-original.json)을 새 문구로 갱신.
- 검증: npm test 711/18(기준선 동일), 운영 /service/feed meta description·llms.txt·/service/landing 새 문구 확인.
- 남음: 통신판매중개 문장(business.ts)은 약관 개정 시행 때 함께(서버 docs/terms-amendment-ai-positioning-draft-20261116.md). crefans.com/ → /service/feed 이동은 그대로.

## 2026-11-16 포트원 작업 보관·브랜치 분리
- 사용자 결정: 포트원(KG이니시스 V2) 연동은 연습으로 보고 보관, 이니시스 직접 계약(11/14 신청, 사전심사 대기)을 기다림.
- 보관 브랜치 archive/portone-inicis-practice (서버·프론트 로컬): 단건결제 PG 스위치(ONE_TIME_PAYMENT_PROVIDER), 광고상품 카드 결제·대사, 결제자 휴대폰 입력. 로컬 실결제 2,200원 결제·환불 검증 기록 포함. 운영 배포 안 함.
- 포트원과 무관한 작업은 origin/prod 기준 새 브랜치로 분리(cherry-pick -x): 서버 feat/guest-edit-claim(비로그인 글 제목·내용 수정, 연동 전 개수 조회), 프론트 feat/guest-edit-shop(수정 메뉴, 상점 콩 충전 칩·구매 내역 버튼·섹션 아이콘 제거, 로그인 후 연동 확인 창). 미배포.
- 검증: 프론트 npm test 711/18(기준선 동일), 서버 guest·openapi 22/24 — 실패 2건은 e2e DB의 비회원 하루 한도(200) 소진으로 보관 브랜치에서도 같음.
- 로컬 테스트 자료(로컬 DB만): portone-local@crefans.test 계정, 테스트 상품 2개. ~/.crefans/portone.env 에 테스트 상점 키.

## 2026-11-16 비밀번호 안내·미리보기 키보드·'AI 필터' (fix/phone-button-nowrap)
- 가입: 비밀번호 8자 이상이면 초록 체크 '사용할 수 있는 비밀번호입니다.'(VerifiedNote).
- 문자 미리보기: 아이폰 한글 키보드 윗줄이 살짝 보이게(.smsKeyboard), '이렇게 채워져 있어요' 문구 삭제.
- 게시물(SocialPages·PostMediaTile) AI 표시 → 아이콘 없이 'AI 필터'. 편집 창·체험/소개 페이지의 'AI 생성'과 alt 문구는 유지.
- 검증: npm test 709/18(기준선 동일), 목업 캡처 3장.

## 2026-11-16 가입 화면 휴대폰 번호 바로 입력·인증 완료 표시 (fix/phone-button-nowrap)
- 가입 폼에 '휴대폰 번호' 칸 + '인증하기'(이메일 인증·번호 형식 충족 시) → 확인 창이 번호를 다시 묻지 않고 바로 문자 미리보기(`initialPhone`). 인증 완료 시 오른쪽 표시 없이 초록 체크 문구, 칸은 전체 폭.
- 확인 창에서 '아래 문자를 …에서 보내면 확인돼요'·문자 요금 안내 삭제, 보관 문구는 '번호는 단방향 암호화 값으로만 저장됩니다.'(CI 아님: OCTOMO는 연계정보를 주지 않고 HMAC만 저장).
- 검증: npm test 709/18(기준선과 동일), 목업 아이폰14 캡처, 운영 /service/signup 에서 번호 칸·인증하기 확인. 운영 이미지 front-signup-inline-20261116.
- 사고: 같은 태그(front-signup-phone-20261116) 재사용 시 ship-image.sh 가 옛 tar.gz 를 재사용(`[ -s "$TAR" ]`) → 서버 레이어 대조에서 중단(운영 무영향). 서버의 잘못 적재된 이미지·임시 폴더 삭제 후 새 태그로 재배포. **태그는 매번 새 이름**.

## 2026-11-16 휴대폰 확인 버튼 크게 (fix/phone-big-buttons)
- 사용자: '문자 앱 열기가 너무 작았다'. 모바일은 미리보기 바로 아래 전체 너비 52px '인증하러 가기' → 다녀온 뒤 '보냈어요'·'메시지 앱 다시 열기'(둘 다 전체 너비), '번호 다시 입력'은 아래 보조. 작은 밑줄 링크 제거. iPhone 13 에뮬레이션에서 버튼이 스크롤 없이 보임(하단 524px<812) 확인.
- 검증: tsc 0, phone-check-dialog 2/2, npm test 709/18(기준선 동일).

## 2026-11-16 휴대폰 번호 확인: 문자 미리보기 + 메시지 앱 열기 (feat/phone-sms-preview, 서버 feat/phone-sms-preview)
- 사용자 지시: 업계 표준처럼 보낼 문자를 미리보기로 인지시키고 '인증하러 가기'로 안드로이드·아이폰 메시지 앱이 열려야 함. 웹 조사(2026-11-16): sms: 본문 구분자는 표준이 없고 Android '?body=', iOS 8+ '&body='(sms-href 라이브러리 상수, west-wind 정리; '?&body=' 혼합형은 일부 안드로이드 앱에서 본문 누락 보고). OCTOMO QR API(/public/message/qr-code {text,width}→{qrCode}) 공식 문서 확인.
- 변경: lib/crefans/sms-link.ts(smsPlatform: iPhone/iPad·터치 Mac=ios, Android, 그 외 desktop / smsHref 플랫폼별), PhoneCheckDialog 재설계(번호 입력→'다음'→받는 사람 1666-3538 + 파란 말풍선 코드 미리보기→모바일 '인증하러 가기'(메시지 앱 열기, 못 열면 '다시 열기')→'보냈어요', 앱에서 돌아오면 1회 조용히 자동 확인 / PC는 서버가 OCTOMO QR을 받아 표시+수동 안내). 서버 start에 qr:true면 qrCode(PNG data URL만 통과).
- 사용자 참조 이미지(iPhone 메시지 작성 화면)와 같은 수준으로 미리보기 재디자인: 프로필 원+'+82 1666-3538 ›' 알약, '문자 메시지 · SMS', 입력창에 코드+커서, 초록 전송 버튼, '초록 전송 버튼만 누르세요' 안내.
- 검증: tsc 0, sms-link 1/1, phone-check-dialog 2/2(대조: 인증하러 가기 제거 시 실패), crefans-account·promotion-claim 통과, npm test 709/18(기준선 동일). 로컬 dev+iPhone 13 에뮬레이션: 미리보기 화면 캡처, '인증하러 가기' 클릭 시 sms:16663538&body=482913 이동 확인. 서버 platform-phone-verification 4/4, 실제 OCTOMO QR 응답 형식 확인. 실기기(안드로이드·아이폰) 메시지 앱 열림은 미확인.

## 2026-11-16 회원가입 휴대폰 번호 확인 화면 (feat/signup-phone)
- 서버 signupRequirements.phoneRequired일 때 이메일 인증 아래 '휴대폰 번호 확인' 행 → PhoneCheckDialog(가입용 안내 문구)로 1666-3538 문자 확인 → 완료해야 가입 버튼 활성. 이메일을 바꾸면 확인 초기화. 가입 요청에 phone·phoneProof 동봉(useServiceModel proofs). 미리보기 목업은 signupPhone 없음 → 표시 안 함.
- 검증: tsc 0, crefans-account 새 테스트 통과(대조: 조건 제거 시 실패), npm test 706/18(기준선 동일).

## 2026-11-16 프로모션 100콩 휴대폰 번호 확인 화면 (feat/octomo-phone, 서버 feat/octomo-phone)
- 서버가 phoneRequired(=OCTOMO 키 설정)일 때만 '휴대폰 확인하고 100콩 받기' → PhoneCheckDialog(번호 입력→보낼 문자: 1666-3538·6자리 코드·문자 앱 열기→'보냈어요' 확인)→확인 성공 시 자동으로 한 번 수령. 수령 409 PHONE_VERIFICATION_REQUIRED도 같은 단계로. 키가 없으면 화면은 기존과 동일. 미리보기 목업은 변경 없음.
- 문구: 번호 소유만 확인, 되돌릴 수 없는 값으로만 보관(성인 인증 아님).
- 검증: tsc 0, promotion-claim 8/8(대조: 409 처리 제거 시 실패), npm test 705/18(기준선 동일). 대화상자 화면은 서버 키 미설정이라 운영에서 미표시·미확인.

## 2026-11-16 체험 단계 아이콘 3D (feat/try-steps-3d)
- 사용자 "3D로 만드는 게 좋을 것 같아": 1·2·3 단계 아이콘을 연동 아이콘(link-v3)과 같은 광택 3D 파랑으로 Seedream 재생성(step1~3-v3, 배경 투명, 52px). 3번 종이비행기 시안은 텔레그램 로고와 닮아 버리고 '게시물 카드+하트'로 재생성. v2 삭제.
- 검증: tsc 0, npm test 704/18(기준선 동일), 375px 화면 확인.

## 2026-11-16 체험 완료 모달 연동 아이콘 3D (feat/try-link-3d)
- 사용자 지시 "콩 왼쪽 아이콘 3D로": 이벤트 콩 이미지를 참조로 Seedream 생성한 광택 3D 파란 사진 아이콘+링크 배지(link-v3.webp, 배경 투명), link-v2 삭제, 116px.
- 검증: tsc 0, npm test 704/18(기준선 동일), 375px 화면 확인.

## 2026-11-16 체험 완료 모달 연동 아이콘 v2·제목 두 줄 (feat/try-link-icon)
- 사용자 지시("시댄스"→이미지 생성은 Seedream 사용): 기존 체크 아이콘(단색 파란 원+흰 체크)과 같은 톤, 사진 아이콘 오른쪽 아래에 링크 아이콘 겹침. Seedream 2안 중 A 채택 → link-v2.webp(배경 투명), link-v1 삭제.
- 모달 제목이 공용 Dialog 마퀴(가로 스크롤)로 잘려 보임 → 이 모달만 마퀴 해제·pre-line으로 '방금 만드신 사진,\n하루 뒤면 사라져요.' 두 줄.
- 검증: tsc 0, npm test 704/18(기준선 동일), 375px 화면 확인.

## 2026-11-16 AI 사진 체험 완료 시 질문 모달 (feat/try-done-modal)
- 사용자 지시: 등록 후 '게시물 연동 이미지(심플) + 프로모션콩 100개 이미지'가 있는 질문 모달. /service/try/done 진입 시 공용 Dialog(illustration)로 표시: 연동 아이콘(Seedream link-v1, 배경 투명) + 이벤트 콩 이미지(brand/events/open-beta-v2/beans.webp)+'100콩' 배지, 제목 '방금 만드신 사진, 하루 뒤면 사라져요.', 본문 '가입하고 등록한 게시물 연동할까요?', 보조 '가입하면 프로모션 100콩도 받을 수 있어요. 계정당 한 번, 받은 날부터 30일 동안 후원에 쓸 수 있어요.'(이벤트 promotion-beans 조건: 전체 회원·계정당 1회·30일·종료일 없음과 일치), 버튼 [나중에]/[가입하고 연동하기].
- 검증: tsc 0, npm test 704/18(기준선 동일), 로컬 화면(대화상자 1개) 확인.

## 2026-11-16 AI 사진 체험 완료 화면 문구 (feat/try-done-copy)
- 사용자 지시: 등록하면 "방금 만드신 사진, 하루 뒤면 사라져요. / 가입하고 등록한 게시물 연동할까요?". /service/try/done 제목·본문 교체, 주 버튼 '가입하고 연동하기'(→/service/signup, 기존 연결 동작 동일), 상세 고지 박스 유지.
- 검증: tsc 0, npm test 704/18(기준선 동일), 로컬 화면 확인.

## 2026-11-16 AI 사진 체험 히어로 v3 (feat/try-hero-v3)
- 사용자 지시: '모델 원본(오른쪽 아래에 의상 겹치게) → 입은 모습', 라벨 '내 사진 + 코스튬' / '코스어가 된 내 모습!'. 원본은 랜딩 base-v1(같은 가상 인물) 재인코딩 try/base-v1.webp, 의상 썸네일 52×65 겹침.
- 검증: tsc 0, npm test 704/18(기준선 동일), 로컬 화면 확인.

## 2026-11-16 AI 사진 체험 히어로·아이콘 v2 (feat/try-polish-simple)
- 사용자 지시: 이미지가 너무 화려함 → 심플하게, 히어로에 여자 모델, '의상 → 의상 입은 모습'.
- 변경: 히어로 휴대폰 일러스트 삭제 → '의상(costume-v1, Seedream으로 랜딩 cos1-v1 가상 인물 사진의 의상만 옷걸이에 단 이미지) → 입은 모습(model-v1 = 랜딩 cos1-v1 재인코딩)' 2장+화살표, '가상 인물, AI 생성 예시' 표기. 단계 아이콘을 2색 플랫(step1~3-v2, 배경 투명 처리)으로 교체, 44px. 제목 두 줄. v1 이미지 삭제.
- 검증: tsc 0, npm test 704/18(기준선 동일), 로컬+운영 API GET 프록시 iPhone 13 화면 확인.

## 2026-11-16 AI 사진 체험(/service/try) 동의 화면 다듬기 (feat/try-polish)
- 사용자 요청: 구분점(목록 점) 색을 다른 페이지처럼 회색 계열, 가운뎃점(·)→콤마, Seedream 에셋으로 디자인 폴리싱, 소제목 삭제, 운영 배포.
- 변경: GuestTrialPage 문구의 '·' 4곳 → ', ', 히어로 설명 문장(소제목) 삭제(배지 유지), .checks li::before를 currentColor 4px 점(다른 페이지 목록 점 규칙), 히어로 티셔츠 아이콘 → Seedream 히어로 일러스트, 단계 1·2·3에 Seedream 아이콘(번호는 작은 검정 원). 이미지는 Seedream 5.5(dola-seedream-5-5-261028) 생성 → 브라우저 캔버스로 가장자리 흰 배경 투명 처리 → WebP(public/illustrations/try/*-v1.webp, 생성 기록 *-v1.generation.json). 사람·문자·로고 없음.
- 검증: tsc 0, npm test 704/18(기준선 동일), 로컬 dev(3132)+운영 API GET 프록시 Playwright iPhone 13 화면 확인(목록 점 rgb(84,91,112)=본문색, 화면에 '·' 0개).

## 2026-11-16 AI 이용권 목록을 광고상품 디자인으로 통일 + 주목할 크리에이터 불꽃 아이콘 (feat/shop-card-consistency, origin/prod df0fe00 기반)
- 사용자 요청: "광고상품처럼 횟수권과 구독형도 디자인 일관성", "주목할 크리에이터 아이콘은 스파클 말고 불꽃". 불꽃은 오늘 09:07 다른 세션(crefans_front-shop-icons, 미커밋)이 만든 사용자 채택 `public/brand/featured-creators-flame-v1.webp`(sha256 81386d31…, 사용자가 같은 그림 재첨부)를 복사. 그 작업 트리는 건드리지 않음(옛 prod 기반이라 이번 작업으로 대체).
- 변경: 탐색 주목할 크리에이터·광고상품 행/특가 제목/구매 안내 제목 → 불꽃. AI 이용권(구독형·횟수형)은 광고상품과 같은 섹션 제목·행(아이콘·이름·설명·가격·셰브론, 행 클릭=안내 창)·가격 블록. 비교가 = 횟수형 중 최고 1회 단가 × 횟수(취소선+할인율, 안내 창에 '기준가: … × N회 (VAT 포함)' 근거). 스파클은 AI 이용권에 유지.
- 검증: tsc 0, shop-subscription 7/7(새: 11,000원 취소선+5%/20%, 기준 상품 할인 없음; 대조: 할인 조건 제거 시 실패), bank-transfer 10/10(구매 버튼→행 셰브론으로 테스트 갱신), npm test 704/18(기준선 동일). /preview/studio/shop 모바일 375px 화면 확인(목업 상품에 횟수 없으면 '1회 0원' 숨김 수정).

## 2026-11-16 카드 진입점 점검 알림 + 구독 주문 환불 안내 (feat/ai-subscription-ui 이어서, 미배포)
- 사용자 결정 '카드 진입점 전부': 공용 components/crefans/CardMaintenance.tsx(CARD_MAINTENANCE=true, useCardMaintenance, 공용 Dialog '점검 중입니다'·'카드 결제 점검 중입니다. 잠시 후 다시 이용해 주세요.')를 상점 구독 신청·멤버십 결제(결제하고 가입/다시 결제하기/한 달만 결제하기/카드 등록, MembershipCheckout cardMaintenance prop, 서비스 CheckoutPage만 켬)·결제수단 관리 '결제수단 등록'(실서비스 분기만)·카드 등록 결과 '다시 등록하기'가 같이 씀. 버튼은 평소 규칙대로 활성, 누르면 토스 SDK·서버 호출 없음. '결제 결과 확인'(진행 중 주문 결과 조회)은 새 결제가 아니라 그대로 둠. 미리보기 목업·무료/콩 경로·숨긴 카드 선택지는 변경 없음. 카드 재개는 CARD_MAINTENANCE=false 한 줄.
- 상점 구매 내역: subscription===true 주문은 '잔여 횟수 환불' 대신 '구독 관리에서 환불할 수 있어요.'(필드 없으면 기존 동작).
- 기존 테스트 수정(삭제 없음): checkout-page '결제하고 가입 클릭 시 약관 버전 전송' → 점검 알림 표시·결제/한 달 결제/카드 등록 호출 0, crefans-common '결제수단 등록이 PG 액션 1회 호출' → 호출 0·점검 대화상자 표시.
- 검증: tsc 0, shop-subscription 6/6, checkout-page·crefans-common 12/12. 대조: subscription 분기 제거·CheckoutPage cardMaintenance 제거·결제수단 등록 점검 분기 제거 각각 1건 실패 후 원복. npm test 721 중 703 pass/18 fail(기준선 목록과 동일).
- 미실행: e2e. 영향 가능 스펙(실서비스 결제/카드 등록 클릭): e2e/service.spec.ts, qa-journey.spec.ts, membership-complete.spec.ts, membership-checkout-layout.spec.ts, legal-notices.spec.ts, billing-complete.spec.ts, billing-recovery.spec.ts. 구형 경로 app/subscription/[creatorId]·components/modals/MembershipJoinModal(토스 requestBillingAuth 직접 호출)은 범위 밖이라 그대로.

## 2026-11-16 AI 이용권 구독형/횟수형 상점 구역·구독 신청·관리 UI (feat/ai-subscription-ui, origin/prod 기반, 미배포)
- 서버 계약: server feat/ai-subscription(미배포) 상품 kind/kindLabel/unitPrice, /studio/shop/subscriptions(GET·POST·:id/cancel·:id/refund). kind 없으면 횟수형, 구독 API 실패(구서버 404)면 구독 구역 숨김.
- ShopPage: 'AI 이용권 구독형'(상품 카드 이름·월 금액·월 횟수·1회 단가, 내 구독 카드: 상태·카드·이번 기간·다음 결제일·남은 횟수·[해지 예약]·[남은 횟수 환불]) / 'AI 이용권 횟수형'(기존 구매 흐름, kind!=='subscription'만). 해지·환불은 확인 창 후 실행. 해지 예약 상태에서는 [해지 예약] 숨김(이미 예약됨), 종료·환불된 구독은 목록에서 제외.
- 구독 신청 창: 자동결제 조건 5개 + 동의 체크 전 버튼 비활성. 서버 window가 있으면 lib/crefans/payment-window.ts가 숨은 POST 폼(https만)으로 같은 창 이동. 사용자 추가 지시: available=false여도 버튼은 활성, 누르면 공용 Dialog '점검 중입니다'(서버 호출 없음), BILLING_UNAVAILABLE·window 없음도 같은 알림. '준비 중' 표기 없음.
- 검증: tsc 0, 새 tests/shop-subscription.test.cjs 5/5. 대조: kind 필터 제거·available 검사 제거·동의 조건 제거 각각 해당 테스트 1건 실패 후 원복. npm test 720 중 702 pass/18 fail, 실패 목록 기준선과 동일(comm 신규·해소 0).
- 남은 일: 실서버 연동·KG이니시스 카드 등록 창 실호출 미실행. 구독 결제로 생긴 ai_shop_orders가 구매 내역에 '잔여 횟수 환불' 버튼과 함께 보이는데 서버는 SUBSCRIPTION_ORDER로 거부함(구독 주문 표시 구분 필요, 서버 주문 응답에 구독 표식 필요). 디자인 시스템 상점 견본에 구독 상태 미추가. check:docs·docs:record 미실행(병합 시 실행).

## 2026-11-16 피드 사진 비율 유동화 + AI 랜딩 검색 노출 (feat/feed-ratio-seo, origin/prod 기반)
- 사용자 요청: "피드에서는 항상 정방형이 아니라 19:6으로 세로로 길게" → 9:16으로 해석. `components/crefans/social.module.css` `.mediaWrap{container-type:inline-size}`, `.mediaWrap .postImage`를 고유 비율로 두고 가로 1.25:1(min-height 80cqw)~세로 9:16(max-height 177.8cqw)로 제한. 범위 밖은 기존처럼 cover 크롭. 갤러리는 가장 긴 슬라이드 높이에 맞춰 나머지를 cover로 채움. 잠긴 미디어(.lockedMedia) 비율은 변경 없음.
- 브라우저 하네스(같은 CSS 규칙, 360px 카드): 9:16→360x640 전체 표시, 1:3→9:16으로 제한, 4:5·1:1 원비율, 16:9→1.25 크롭, 갤러리(16:9+9:16) 둘 다 640.
- 랜딩 SEO: sitemap에 `/service/landing-ai-image-generation`(priority .9) 추가. `/service/try`는 noindex라 sitemap에서 제외. `public/llms.txt`에 'AI 사진 편집' 절(랜딩·체험). 페이지 openGraph에 type/siteName/locale/url 보강(페이지 openGraph가 루트를 덮어써 누락됐음), twitter, keywords, JSON-LD(WebPage·WebApplication 무료 체험 Offer·BreadcrumbList).
- 검증: tsc 0, `node --test tests/ai-photo-landing.test.cjs` 2/2(사이트맵 줄 삭제 대조 시 실패 확인), npm test 697 pass/18 fail(기준선 18과 동일, 신규 실패 0).
- 남은 일: 구글 Search Console·네이버 서치어드바이저에 사이트맵 제출/URL 검사는 사용자 계정 작업.

## 2026-11-16 무통장입금 회원 화면 (feat/bank-transfer, origin/prod 2b6dc1d 기반, 운영 미배포)
- 사용자 결정: 콩 충전·AI 이용권·광고상품만 무통장입금(멤버십 그대로), 입금 기한 24시간 후 자동 취소, 운영자가 금액 일치 시 수동 확인. 카드(토스, 테스트 키)는 GET /payments/methods 의 card:true일 때만 표시. 현금영수증 선택(소득공제 휴대폰/지출증빙 사업자번호 10자리). 무통장 구매 환불은 회원 환불 계좌(은행·계좌번호·예금주) 입력, 운영자가 영업일 3일 안에 이체. 서버 계약은 server feat/bank-transfer(미배포)의 /payments/methods, /payments/bank-transfer/:kind/:orderId.
- 공용: types/crefans-payments.ts, lib/api/payments.ts, features/service/usePaymentMethods.ts, lib/crefans/bank-transfer.ts(서버 bank-transfer.ts와 같은 검사 규칙·KST 기한 표기), components/crefans/BankTransfer.tsx(PaymentMethodChoice·PaymentPreparing·BankTransferFields·BankTransferInstructions(계좌번호 복사)·RefundAccountFields). 디자인 시스템 상점 견본에 무통장입금 상태 8종·'결제 준비 중' 추가.
- 콩: BeanChargePage 무통장이면 method·depositorName·cashReceipt로 주문 생성 후 결제창 없이 입금 안내 표시, 두 방법이 다 닫히면 '결제 준비 중'. 충전 내역 입금 대기/주문 취소·입금 기한·'입금 안내 보기', 카드 '결제 계속'은 card:true일 때만. 무통장 충전 환불은 환불 계좌 필수·영업일 3일 안내. 목업 콩 모델에 무통장(예시 계좌) 추가.
- AI 이용권: ShopPage 구매 창에서 무통장 주문(팝업 없음)→입금 안내, 구매 내역 '입금 안내 보기', 무통장 환불은 계좌 입력·환불 이체 대기 안내. ShopPayment(결제 탭)는 무통장 주문이면 입금 안내, 카드 결제 버튼은 card:true일 때만.
- 광고상품: purchaseReady=methods.bankTransfer(기존 하드코딩 false 제거), 구매 창에 입금자명·현금영수증·확인 동의, POST /studio/advertising/orders, 구매 내역 statusLabel·입금 안내·'사용'은 useStatus==='ready'일 때만·refundable이면 환불 신청(계좌). 목업 AdvertisingPreview도 입금 대기 주문으로 변경.
- 테스트 결제 문구: 해당 세 상품 화면에는 '테스트 결제' 문구가 없었음(멤버십 MembershipCheckout 문구 유지). BeanBalanceSummary의 '미입금·보류·동결·테스트 결제…' 출금 제외 설명은 기존 카드 시험 결제에도 해당해 그대로 둠.
- 검증(2026-11-16 15:2x KST, 미커밋 상태 기준): npx tsc --noEmit -p . exit0. 새 tests/bank-transfer.test.cjs 10/10(카드 숨김·결제 준비 중, 입금자명/현금영수증 검사, 충전 생성 본문, 입금 안내 표시·복사, 충전 내역, 콩/AI 이용권 환불 계좌 필수, 광고 purchaseReady·주문 본문, 광고 내역 동작, 실서비스 콩 모델 요청 본문). 대조: 카드 항상 표시로 바꾸면 2건, 환불 계좌 필수 제거 시 1건, purchaseReady false 복원 시 1건 실패 후 원복. 기존 bean-charge-page·bean-continue-payment 테스트는 card:true 모델로 갱신. npm test 713 중 695 pass/18 fail, 실패 18건 목록은 변경 전 기준선(685/18)과 동일(comm 비교 신규·해소 0). check:layers는 기존 AiPhotoDialog 1건만(변경 무관). 로컬 dev(3141, 종료함) /preview/beans/charge 375px: 무통장 선택→입금 안내, 충전 내역 '입금 대기'·'입금 안내 보기' 육안 확인.
- 미실행/남은 일: 실서버 연동(서버 미배포) 및 실제 입금 확인 흐름, Playwright e2e 미실행 — e2e/advertising.spec.ts 목업 구매 단계('구매하기'→'사용 전')는 무통장(입금자명·동의·'… 무통장입금 주문'→입금 대기)으로 갱신 필요. check:docs·docs:record 미실행(상위 작업에서 실행). 운영 배포 안 함.

## 2026-11-16 AI 랜딩 다듬기: 소제목 삭제·여백 통일·굵은 강조 (feat/ai-landing)
- 사용자 요청. 상단 작은 글씨(크레팬스 AI 사진 편집)·편집 섹션 설명 삭제. 섹션 패딩 모바일 40px/PC 64px, 제목→내용 16px로 통일(측정), 섹션 사이 구분선, 헤더를 본문 폭에 정렬, h1·h2 굵기 800, 핵심 문구 <strong> 25곳, 결과 썸네일 라벨 줄바꿈 방지.
- 검증: tsc 0, ai-photo-landing 1/1, 로컬 390·1280px 넘침 0·깨진 이미지 0·오류 0.

## 2026-11-16 AI 사진 편집 랜딩 /service/landing-ai-image-generation (feat/ai-landing)
- 사용자 요청: 실제 동작하는 컴포넌트·화면 기반 랜딩 + 운영 배포, 경로 landing-ai-image-generation. components/service/AiPhotoLanding.tsx(+module.css), app/service/landing-ai-image-generation/page.tsx(메타·OG).
- 구성: 원본/결과 비교 슬라이더(range 입력, 가상 인물 Seedream 결과 5종 public/illustrations/landing/ai-photo/*.webp, 'AI 생성' 표시), 편집 종류 탭(aiPhotoKinds에서 신체 보정 제외, aiPhotoPresetTitles 실제 프리셋 이름), 옷 탭은 aiPhotoCostumes 일반 카테고리 중 5종(게임·애니 캐릭터·노출 의상 제외), 3단계 안내, 이용 방법(비회원 10회·크리에이터 하루 10회·AI 이용권 무통장입금), 지켜 주세요, CTA 모두 /service/try.
- 검증: tsc 0, tests/ai-photo-landing.test.cjs 1/1(대조: 비치 투피스 포함 시 실패), npm test 696/18(실패 목록 동일). 로컬 Playwright 390·1280px: 200, 가로 넘침 없음, 깨진 이미지 0, 페이지 오류 0, 결과 전환·탭·슬라이더 동작.

## 2026-11-16 체험 동의 판 2026-11-16.guest.5 (fix/guest-consent-5, 미배포)
- 서버 처리방침 2026-11-16.prompt.1(7·17항: AI 사진 요청 문구·옵션을 성공한 요청도 30일 암호화 보관)로 17항이 바뀌어 동의 판만 올림(화면 문구 변경 없음). 서버와 같은 판으로 함께 배포해야 체험 시작 가능.

## 2026-11-16 댓글 닫힌 게시물: '닫힘' 대신 실제 댓글 수 + 반투명 (fix/comment-closed-count)
- 사용자 요청. PostActions의 commentsClosed: 텍스트 '닫힘' → 실제 댓글 수(toLocaleString), 스타일 opacity .45·cursor default, aria-label '댓글 N개, 댓글 닫힘'·title 유지(클릭 불가 그대로).
- 검증: tsc 0, crefans-social 35 pass/5 fail(5건은 기존 실패 목록), 대조('닫힘'으로 되돌리면 1건 추가 실패), npm test 695/18(실패 목록 동일).

## 2026-11-16 15:4x KST 무통장입금 화면·체험 'AI로 내용 작성' 운영 배포 (prod 7ed0e9d, front-bank-transfer-20261116)
- 포함: feat/bank-transfer(콩·AI 이용권·광고상품 무통장입금, 카드는 payments/methods.card일 때만, 광고 2배 이벤트 11-16~12-31 안내), feat/guest-caption-button. 합친 트리 tsc 0, npm test 695/18(실패 목록 기준선과 동일), check:docs PASS.
- API(bank-transfer-20261116)를 먼저 배포한 직후 배포. 복구 crefans-recovery/20261116/front-bank-transfer-20261116. 운영 미리보기 /preview/beans/charge에 무통장입금·입금자명 노출, 카드 미노출 확인.
- 남은 일: e2e/advertising.spec.ts 목업 구매 단계가 새 흐름(입금자명→입금 대기)과 맞지 않을 가능성(미실행), 운영자 입금 계좌 저장 전에는 세 상품 '결제 준비 중'.

## 2026-11-16 11:15 KST 코스어 체험 배너·비회원 하트 게임 운영 배포 완료
- 사용자 운영배포 요청. 운영 소스 769f0c0, 이미지 crefans-front:front-guest-cosplay-20261116 (sha256:3303ba3db9a88db9ec52005b168844826382ee19108eb6f3984b95c2f3b90829). 동시 소개서 배포 기록 f5c8850 보존. dev 푸시 경합 후 prod 푸시가 먼저 진행되어 dev를 같은 이력으로 동기화한 뒤 소스 동등성 확인, 그 이후 운영배포. 강제 푸시 없음.
- 통합 typecheck exit0·관련82/82. Docker linux/amd64 next build 성공, 이미지 커밋·레이어 대조. 초기에 작업 Docker 설정 플러그인 경로 오류와 로컬 shasum locale 오류가 있었으나 운영 변경 전 중단, 작업 설정·LC_ALL=C로 해결 후 ship-image exit0.
- 운영 프론트만 교체: feed/landing/legal/health·정적CSS·이미지 HTTP200, 리다이렉트301. 다른 컨테이너 불변. Playwright 신규 비로그인 세션에서 배너 노출·/service/try 이동·사전동의 화면 확인, 390px 캡처 육안확인. 실AI 생성·운영 게임 클릭은 미실행(대역 단위테스트82개로 검증).
- 복구: /Users/ethan/crefans-recovery/20261116/front-guest-cosplay-20261116/ 이미지·설정 아카이브 SHA256, OCI blob15개 해시·이전 이미지ID 확인. 서버 이전 태그·설정백업·전송임시파일 정리 완료. 활성 이미지·DB·업로드 보존. 복구 저장소 보관본 삭제 없음.
- 증거 .local/ship-front-guest-cosplay-20261116/{ship,build,deploy}.log 및 .local/guest-cosplay/{live-check.json,live-banner.png,integrated-tests.log,integrated-typecheck.log}. 이전 문서·계층 검사 제한은 아래 기록 참고.

## 2026-11-16 체험 제목·내용: AI 사진 후 노출 + 'AI로 내용 작성' 버튼 (feat/guest-caption-button, 미배포)
- 사용자 정정: 비워 두면 게시 때 작성하는 방식이 아니라, AI 사진을 만든 뒤(aiGenerated 미디어가 있을 때)에만 제목·내용 칸이 보이고 그 옆 'AI로 내용 작성' 버튼으로 채운다. 게시 시 자동 작성·확인 창 제거, 게시는 제목·내용 필수(기존 규칙). 고지는 버튼 옆 문구.
- 체험 동의 안내 문구 변경 → GUEST_CONSENT_VERSION 2026-11-16.guest.4(서버도 같은 판으로 올려야 함: 서버 feat/bank-transfer에 포함해 함께 배포).
- 검증: tsc 0, crefans-studio-management 29/29(체험 흐름 테스트 교체, 대조: 칸 항상 노출 시 1실패), npm test 685/18(실패 목록 동일).

## 2026-11-16 비회원 체험: 사진 먼저, 제목·본문은 게시 때 AI 작성 (feat/guest-ai-caption → prod 8c8e9b2, 운영 배포)
- 운영 배포: front-ai-caption-20261116(API ai-caption-20261116 직후), 운영 번들에 guest.3·/guest/content/caption·확인하고 게시 확인, 복구 crefans-recovery/20261116/front-ai-caption-20261116. 운영 caption 실호출 source=ai 정상.
- 사용자 결정: 체험(/service/try)만. 편집 화면에서 파일 업로드·AI 사진 편집을 제목·본문보다 위로, 제목·본문은 비워 둬도 게시 가능. 게시 시 비어 있는 칸만 서버 /guest/content/caption(고른 항목 이름 + 직접 입력한 요청 문장)으로 채우고 확인 창 '확인하고 게시'/'직접 고치기'. 사진 없으면 요청 전 안내. 회원 스튜디오 글쓰기는 그대로.
- 구현: lib/crefans/ai-photo-labels.ts(aiPhotoSelectionLabels: 코스튬·일반 의상·프리셋 제목·보관함 이름), AiPhotoDialog onAdd(images,context), ManagementPages GuestEditor.caption·captionMode·publishWithCaption·save(text?)→saveWith, management.module.css captionHint/captionReview, useGuestTrialModel caption·GUEST_CONSENT_VERSION 2026-11-16.guest.3, GuestTrialPage 동의 안내 문구.
- 검증: tsc 0, crefans-studio-management 29/29(체험 흐름·회원 유지 2건 추가, 대조: 확인 흐름 제거 시 1실패), npm test 685 pass/18 fail(실패 목록 기존과 동일), check:docs PASS. Playwright(API 모의, 390px): 업로드→AI 편집→제목 순서, 빈 칸 게시 시 caption 요청 1회·확인 창 표시.

## 2026-11-16 AI 사진 결과 공유 문구 (feat/ai-photo-share-text)
- 사용자 결정(추천 4안): 결과 공유 시트에 PNG와 함께 문구 '이거 AI로 옷만 바꾼 거임 😳 / 나도 해 보기 → https://crefans.com/service/try / (AI 생성 이미지)'. 링크는 미리보기 환경에서도 운영 체험 주소로 고정. 파일 공유 미지원 브라우저(PC 저장 폴백)는 문구 없음.
- 검증: tsc 0, studio-ai-photo 80/80(공유 text 단언 추가), 대조(문구 제거 시 1건 실패), npm test 683/18(실패 목록 동일). 실기기 공유 시트에서 앱별(인스타·카톡 등) 문구 표시 여부는 미확인(앱마다 파일과 함께 온 text를 버리기도 함).

## 2026-11-16 같은 주소 단계 전환 시 스크롤 맨 위 (fix/guest-trial-scroll-top)
- 사용자 요청: '동의하고 체험 시작' 뒤 다음 화면이 스크롤 아래에서 시작 → 맨 위로, 비슷한 구간 전수조사 후 운영 배포.
- 원인: 경로가 바뀌면 Next(창)·ServiceShell(모바일 [data-service-scroll], scrollKey=경로)이 맨 위로 보내지만, 같은 경로에서 state로 화면 전체를 바꾸는 흐름은 스크롤을 유지함.
- 전수조사(useState step/stage/result/requested 등 grep): 수정 4곳 — GuestTrialPage(동의→편집기), CreatorStartPage(1→2단계→완료), WithdrawalPage(금액→요청 확인→접수 결과), PasswordResetPage(이메일→코드→완료). 제외: AiPhotoDialog(이미 결과 단계에서 body scrollTop=0), 회원가입 인증코드(같은 폼 안 펼침), 출금 PIN 설정 enter→confirm(같은 키패드 자리), 카드 등록·콩 후원 확인(대화상자), 경로 이동 흐름(라우터가 처리).
- 구현: lib/design/scroll-top.ts useScrollTopOnChange(key) — 첫 렌더는 건너뛰고 key가 바뀌면 window와 [data-service-scroll]을 0으로.
- 검증: tsc 0, tests/scroll-top.test.cjs 2건(훅 동작+4곳 연결), 대조(스크롤 코드 제거 시 1건 실패), npm test 683 pass/18 fail(실패 목록 변경 전과 동일). Playwright: 체험(API 모의) 모바일 shell 488→0·PC 창 479→0, 수정 전 코드는 467·444로 남음(대조). 크리에이터 시작 모바일 450→0·PC 558→0, 비밀번호 재설정 26→0·106→0. 출금은 미리보기가 PIN 설정 화면이라 브라우저 흐름 미실행(단위 테스트로 연결만 확인).

## 2026-11-16 비로그인 코스어 배너 문구·색 변경 (feat/cosplay-banner-title)
- 사용자 결정: 제목 '나도 코스어'(코스어 46px 확대) → '내가 코스어가 된다면?'(코스어는 제목과 같은 크기, 분홍 강조), 설명 문장 삭제, 버튼 '로그인 없이 무료 체험'(비회원 10회 무료, server GUEST_AI_LIMIT=10). 색은 남색 배경 → 흰 배경+분홍 테두리, 강조 #ec4899, 버튼 #db2777(흰 글씨 대비 4.5 이상), 위쪽 작은 글씨 #be185d. 380px 이하에서도 의상 카드 표시(기존엔 숨김), 340px 이하 규칙 추가.
- 검증: tsc 0, npm test 681 pass/18 fail — 변경 전후 실패 목록 동일(18건 모두 기존). Playwright로 /service/feed 비로그인 1280·390·360·320px 캡처, 배너 scrollWidth=clientWidth(넘침 없음), 제목 1줄.
- 1차 운영 배포(front-cos-banner2-20261116, prod db17366) 후 실제 피드 칸이 PC에서 478px라 세 번째 카드가 잘림 확인 → 배너에 container-type:inline-size, 540px 이하 컨테이너에서 카드 축소. 478·520·700px 컨테이너 넘침 0 확인 후 재배포.
- 추가 결정: 배너 위 작은 글씨(로그인 없이 AI 사진 체험) 삭제, 카테고리 칩과 배너 사이 여백 16px(margin:16px 0). 로컬 측정 gap 16px, 4개 폭 넘침 0.

## 2026-11-16 서비스 소개에 AI 사진 편집 + 소개서 PDF 링크 (feat/ai-photo-intro, 운영 미배포)
- 사용자 요청: 서비스·가이드·소개서 PDF에 AI 사진 편집 내용.
- 랜딩(LandingPage·lib/content/landing.ts aiPhoto): 'AI 사진 편집' 섹션(가상 인물 AI 생성 이미지 /illustrations/landing/ai-photo-costume-v1.webp, 기능 4줄, '로그인 없이 체험하기' /service/try, '서비스 소개서 PDF' 가이드 다운로드 링크). ServiceLinks(사이드바·푸터·설정)에 '서비스 소개서 PDF ↗'.
- 검증: tsc 0, npm test 698 중 681/17(기준선 동일, 링크 목록 고정 테스트 갱신), 로컬 dev /preview/landing WebKit 모바일·PC 캡처 확인.

## 2026-11-16 비로그인 코스어 배너·하트 체험 게임 (로컬 완료, 미배포)
- 최신 origin/prod 16db2f5에서 feat/guest-cosplay-banner 격리 작업. 기존 메인 미커밋 보존.
- 선택한 3안 기반 GuestCosplayBanner 공용 컴포넌트: 네이비 배경, 나도 코스어 제목(코스어 46px/모바일38~40px), 실제 의상 프리셋3종, 기존 /service/try 연결. 비로그인 실제 피드에만 노출, 디자인 시스템도 동일 컴포넌트 사용. 320px에서는 장식을 생략해 제목 가독성 유지.
- noHearts는 게임 숨김이 아니라 보상 미지급을 뜻함. 비회원 생성 중 로컬 게임·30개 상한·차감·가속 유지. 보상 API 시작 차단, 생성 요청에 heartGameId 없음. 완료 점수와 비적립 안내, 잘못된 /100·10회권 안내 제거. 회원 보상 경로 유지. 카탈로그 비로그인 대기 상태 추가. 기존 비회원 보상 미지급 정책 유지(GuestTrialPage 명시).
- 검증: 관련 node --test 82/82, npm run typecheck exit0. 대조검사에서 게임 숨김을 복원하면 새 비회원 테스트 실패(exit1), 원복 후82/82. Playwright 공용 컴포넌트 정적 렌더 720/390/320px 이미지로드·가로넘침0 및 제목 크기 확인, 캡처 육안 검수. 실AI 호출·운영검증 아님. 증거 .local/guest-cosplay/.
- npm run check:docs exit1: 형제 서버 누락 소스·기존 계약 문서 stale. check:layers exit1: 기존 AiPhotoDialog photoFile fetch(기준HEAD에도 동일). 범위 밖이라 변경하지 않음.
- 다음: 승인된 배포 요청 시 dev 통합/검증→prod 및 운영배포. 이번 요청에는 배포 수행하지 않음.

## 2026-11-16 11:10 KST 서비스 소개 AI 사진 편집 운영 배포 (feat/ai-photo-intro → prod c46c684)
- 사용자 승인(/pilot-work "가이드+서비스 랜딩 둘 다 배포"). check:docs PASS(docs:record 후), ship-image front-ai-intro-20261116 exit0: 레이어 일치, front-partner-sync-20261116 → front-ai-intro-20261116, 복구 crefans-recovery/20261116/front-ai-intro-20261116 검증 OK.
- 운영 확인: /service/landing에 #ai-photo·'로그인 없이 체험하기'·'서비스 소개서 PDF' 링크 존재, 이미지·가이드 PDF·/api/v1/common 200. 루트(/)는 /service/feed로 이동하므로 랜딩은 /service/landing.
- 가이드도 같은 시각 배포(crefans_guide prod b84197f, 소개서 14쪽 기준일 11-16, PDF sha256 a7d84560…).

## 2026-11-16 파트너·상점 정합성 (/pilot-work, feat/partner-sync)
- 멤버십: 계약 전(membershipPartner false)에는 중지한 멤버십 스위치 비활성, 숨기기 확인창 '다시 공개하려면 파트너 계약 필요', 빈 화면 안내 분기. 광고 화면 제목 '상점'(service·preview), 목업 목록 '상점(광고상품)'. 'AI 이용권' 통일(AI 편집 창 제목·결제 완료·무료 소진 안내·디자인 시스템).
- 검증: tsc 0, 새 테스트(중지 멤버십 재공개 스위치) + 대조, npm test 698 중 681/17(기준선 동일).
- 운영 배포: 상점 한 페이지·메뉴·푸터 front-shop-20261116(prod 829766e, 2026-11-16 09:1x KST) → 이어서 front-partner-sync-20261116(prod 5b24b43, 09:3x). 둘 다 ship-image exit 0·복구 검증 OK.

## 2026-11-16 상점 한 페이지(AI 이용권 | 광고상품) + 구매 내역 오른쪽 + 메뉴·푸터 (feat/shop-ads-tabs)
- 추가 요청("스튜디오 메뉴는 상점, 팬 화면 푸터에서도 상점, 배포"): 스튜디오 메뉴 그룹 '상점·홍보(상점·광고상품)' → '상점' 하나(/studio/advertising도 상점 메뉴 활성), 대시보드 바로가기 '광고 상품' → '상점', ServiceLinks(사이드바·팬 푸터·설정 서비스 안내 공용)에 '상점'(/service/studio/shop) 추가. 크리에이터가 아니면 스튜디오 공통 안내(크리에이터 전환) 화면이 보임. 설정 링크 목록 고정 테스트 기대값 갱신. npm test 697 중 680/17(기준선과 같은 17건).
- 사용자 요청: 상점과 광고상품을 한 페이지에서, 구매 내역은 탭과 같은 줄 오른쪽.
- ShopPage: 카테고리 칩(AI 이용권·광고상품) 왼쪽, '구매 내역' 토글 버튼 오른쪽(margin-left:auto, aria-pressed). 광고상품은 AdvertisingPage embedded(자체 제목·탭 없이 상점 view를 따름). /studio/advertising은 상점의 광고상품 카테고리로 열림. 옛 '광고상품 보기' 링크·AdvertisingContainer 제거. 디자인 시스템 상점 견본에 광고 견본 추가.
- 검증: tsc 0, 새 tests/shop-ads-tabs.test.cjs 2/2(행 구성·전환·embedded 제목 1개·구매 내역 토글·초기 광고 카테고리), 대조(구매 내역을 왼쪽으로 옮기면 실패), npm test 697 중 680/17(기준선 17). 로컬 dev(3132) 디자인 시스템 WebKit iPhone14 캡처 3장 확인. 서버 변경 없음.

## 2026-11-16 멤버십은 파트너 계약 크리에이터만 (feat/membership-partner)
- 스튜디오 멤버십 화면: membershipPartner===false(= /studio/finance payoutPartner false)면 '멤버십 만들기' 비활성 + MembershipPartnerNotice(안내·파트너 계약 요청하기). 서버 MEMBERSHIP_PARTNER_REQUIRED가 최종 차단.
- 검증: tsc 0, crefans-studio-management 26/26(새 테스트: 잠김/열림), 대조(disabled 제거 시 실패), npm test 678/17(기준선 동일).

## 2026-11-15 홍보물 정정·인스타 재게시 (night-work 후속 결정 '이미지 수정+캡션 단서')
- 불일치: insta-4 '사이버 아이돌'·'벚꽃 한복 드레스', insta-7 '벚꽃 한복 드레스·화사한 메이크업·봄 정원 배경'은 실제 프리셋에 없음, insta-6 자르기는 비회원 불가.
- 수정: 실제 프리셋 문구(아이돌 무대복 e614f6·사이버 슈트 b4bf5d·인형 메이크업·벚꽃길 background-05)와 참고 이미지로 Seedream dola-seedream-5-5 3장 재생성(cos-idol·cos-cyber·mix-idol, 가상 인물 base 참조, 요청 3건, 추정 약 $0.12). insta-4 이름 '판타지 마법사·아이돌 무대복·사이버 슈트', insta-7 칩 '아이돌 무대복·인형 메이크업·벚꽃길', insta-6 라벨에 '자르기는 회원 기능'. 해시 .local/promo-20261115/out/sha256-launch-fix.txt.
- 인스타(crefans.official, 23:0x KST): 기존 기능 소개 캐러셀(p/Dfwu9vCH6Sa) 삭제(사용자 승인 '재게시 필요, 삭제 포함') → 수정본 8장 재게시 p/Dfw7JB2n1Z5(4:5, AI 라벨 켬, 캡션에 '자르기는 회원 기능'·'브라우저당 10회, 하루 이용량이 많으면 일찍 마감' 단서, 프로필 링크 대신 주소 직접 표기) + 링크 댓글. 카테고리 캐러셀(p/DfwvGRHn1bV)은 캡션만 편집해 같은 단서 추가. 그리드 2건만 확인(캡처 .local/promo-20261115/ig-reposted-20261115.jpg).
- X는 수정 불가(무료 계정)라 그대로 둠(이미지 속 가짜 프리셋 이름은 X 글에는 없음: x-1·hero만 사용).
- 남은 것: insta-6 화면 속 하트 '0/100' 안내(비회원 결과 화면 버그) 미수정, 인스타 프로필 링크 미설정.

## 2026-11-15 가입·체험·출금 안내 동기화 (night-work 후속, feat/launch-hardening)
- FAQ '누가 가입할 수 있나요?' → 만 19세 이상 누구나 이메일 인증(서버 약관 2026-11-15.open.1과 일치).
- 비회원 체험 동의 화면: IP는 서버 보안키 변환값·체험 시작 기록에 접속 IP, 체험 게시물은 AI 사진만. 동의 버전 2026-11-15.guest.2(서버와 같이 배포해야 함).
- 출금 안내(PartnerPayoutNotice): '서명이 끝나면 바로 출금' → '서명 후 운영자가 확인하면 인증 배지가 붙어 출금'.
- 검증: tsc 0, npm test 677/17(기준선 동일), check:docs PASS(CREFANS_SERVER_DIR=서버 병합본, 증거 재생성).
- 운영 배포(2026-11-15 22:4x KST): prod 8df42b4 → crefans-front:front-launch-20261115(ship-image exit 0, 레이어 일치, 복구 crefans-recovery/20261115/front-launch-20261115 검증 OK). 운영 JS에서 새 동의 문구·guest.2·FAQ·출금 안내 문자열 확인(읽기만). API launch-hardening과 함께 배포.
- 가이드: crefans_guide feat/launch-copy(가입 4쪽·출금 2쪽·크리에이터 시작) → dev c05036a → prod 9aea39f(운영 소스 docs/sync-20261115 포함, 메인 체크아웃은 다른 세션 미커밋 PROGRESS 때문에 HEAD 분리). 빌드(Node 22.23.4, 109파일)·check:search·check:advisor PASS.

## 2026-11-15 AI 체험·코스튬 홍보물 (인스타·X, 미게시)
- 사용자 지시: 인스타·X 홍보물(AI 체험·코스튬·나만의 의상·의상 체인지). 형태는 인스타 캐러셀 5장(1080×1350)+X 1장(1600×900)+문구 초안. 가입 오픈 공지·홍보 문구는 넣지 않음.
- 산출물: .local/promo-20261115/out/(insta-1~5.png, x-1.png, captions.md, manifest.json). Seedream 4장(가상 인물 원본 1+참조 편집 3, 오리지널 의상), 레이아웃은 slides.html→render.cjs. 이미지에 '가상 인물 · AI 생성 이미지' 표기. 실제 게시는 하지 않음.

## 2026-11-15 파트너 계약 요청 버튼 (프론트)
- 사용자 지시: 가입 전체 개방(서버 SIGNUP_OPEN), 크리에이터 전환 즉시, 출금은 모두싸인 전자계약 후. 계약 시작은 "요청 버튼+텔레그램".
- PartnerPayoutNotice(콩·멤버십 출금 화면 공통): 모두싸인 전자계약 안내 + '파트너 계약 요청하기'(POST /studio/partner-request, features/service/usePartnerRequest.ts) → 서버 안내 문구로 바뀜, '계약 문의하기' 링크 유지. 목업은 서버 호출 없이 안내.
- 검증: tsc 통과, bean-studio-pages 7/7(새 요청 테스트, 옛 안내로 되돌리면 1 fail), npm test 677 pass/17 fail(기준선 17), check:layers 기존 1건.
- 운영 배포(2026-11-15 15:07 KST): prod 3b1ea98 → crefans-front:front-partner-request-20261115(ship exit 0, 복구 검증 OK). 운영 /service/signup 200, 초대 안내 문구 없음(iPhone 14 WebKit 읽기만). 계약 요청 버튼의 운영 클릭은 미실행.

## 2026-11-15 원작 성별 배지·일반 모드 상의/하의 운영 배포 완료
- prod 6945a87 → 이미지 `crefans-front:front-outfit-parts-20261115`(sha256:cb8139c5…), 직전 `front-terms-sync-20261115`. ship-image.sh exit 0(16:42:52Z~16:44:43Z), 레이어 일치, 복구 보관 `/Users/ethan/crefans-recovery/20261115/front-outfit-parts-20261115` 검증 OK.
- 운영 확인: frontend 컨테이너 Up·재시작 0, 새 옷 그림 36개 운영 URL SHA-256 전부 로컬과 일치(불일치 0/36). 운영 화면 육안 확인은 로그인 필요로 미실행(로컬 dev 375폭 확인만).

## 2026-11-15 일반 모드 상의/하의 프리셋 + 남녀 옷 구분
- 요청: "일반모드에서 상의 하의 만들어주고 남여옷 구분 적용 후 배포".
- 일반 모드 옷 탭에 `상의/하의` 토글(`aria-label="옷 부위"`). 단일 출처 `lib/crefans/ai-photo-outfits.ts`: 여성 상의9·하의9, 남성 상의9·하의9(36). 생성 인물(여성/남성)에 맞는 옷만 표시, 성별을 바꾸면 반대 성별 옷 선택 해제.
- 상의 1개 + 하의 1개 동시 선택 가능(같은 부위는 교체). 코스튬을 고르면 상의·하의 해제, 상의·하의를 고르면 코스튬 해제. 요청 문구 예: "상의를 …로 바꿔줘. 하의와 얼굴·체형·자세는 그대로 유지해줘."
- 기존 일반 모드 옷 문구 12종("하늘색 상의" 등)은 새 36종으로 교체. 옛 이미지(`presets/outfit-*-v1.webp`)는 저장소에 남김.
- 카드 그림: Seedream dola-seedream-5-5-261028 텍스트 전용 제품 사진 1024² → 384² WebP(`public/brand/ai-photo/outfit-parts/`, 324KB). 요청 37건 모두 200(트랙 팬츠 1건 재생성: 흰 줄 3개가 상표처럼 보여 단일 파이핑으로), 추정 $0.74. 원본·원장·해시: `.local/outfits/`(originals, ledger.jsonl, SHA256SUMS). 남성 중복 이름은 트러커 재킷·스트레이트 진·블랙 조거로 구분.
- 검증: 새 테스트 2건(부위·성별 9종씩, 상의+하의 동시 선택·같은 부위 교체·요청 문구, 남성 전환 시 해제) 통과. 대조: 부위 유지 규칙 제거 시 실패, 성별 필터 제거 시 실패. 이미지 총계 고정값 154→178(옷 12→36). typecheck 통과, npm test 17 실패=기준선 동일. check:docs는 dev 원본도 같은 이유로 실패(형제 저장소 경로). 로컬 dev 375폭에서 여성 상의/하의·남성 상의/하의 확인.

## 2026-11-15 의상 카드에 원작 성별 표시 (운영 미배포)
- 요청: 코스튬 프리셋에 원작 캐릭터 성별 표시. 여성 분홍(♀), 남성 파랑(♂), 무형·미표기·성별 없음·밝혀지지 않음은 둘 다.
- 단일 출처: `lib/crefans/ai-photo-costumes.ts`의 `aiPhotoCostumeGender()`. 카테고리 기본값(일반·디아블로=둘 다, 블루 아카이브·니케=여성) + 나머지는 id 목록. 화면은 `AiPhotoWardrobe` 카드 왼쪽 위 배지(`title`에 "원작 여성/남성/성별 무관·미표기").
- 분류 353종: 여성 275(블루아카 116·니케 103·오버워치 28·귀칼 16·원신 7·주술 4·진격 가비 1), 남성 59(오버워치 24·귀칼 15·주술 11·원신 9), 둘 다 19(일반 8·디아블로 4·진격 제복 4·바스티온·벤처·호시 키라라).
- 판단: 직업·계급 제복(디아블로, 진격 조사병단·헌병단·검정 전투복·병단장 망토복)은 특정 캐릭터가 아니라 둘 다. 바스티온(옴닉, 성별 없음), 벤처(they/them), 호시 키라라(원작에서 명시하지 않음)는 둘 다.
- 2026 신규 캐릭터 확인(2026-11-15 웹검색, 공식/위키): 오버워치 독트린 남·D.Mon 여·도미나 여·미즈키 남·벤데타 여·시에라 여·시온 여·안란 여·엠레 남·우양 남·제트팩 캣 여·에코 여(Blizzard 표기 she); 원신 알료샤·두린·로엔·미탸·발레리 남, 니콜·오데트·베스나·보댜니차 여; 귀칼 토미·후쿠(애니 오리지널 할머니·손녀) 여.
- 검증: 새 테스트(전 의상 분류 누락 0·중복 0·없는 id 0, 대표 12건, 카드 배지 렌더) 통과. 대조: 호시 키라라를 목록에서 빼면 실패. typecheck 통과. npm test 684 중 667 통과·17 실패(기존 기준선 17건과 동일, AI 사진 무관). check:layers는 기존 AiPhotoDialog 직접 fetch로 실패(변경 무관). 로컬 dev(3125) 모바일 375폭에서 오버워치 9장·벤처(♀♂) 육안 확인.
- 미실행: 운영 배포.

## 2026-11-15 약관·화면·가이드 동기화 운영 배포 완료 (/pilot-work)
- 결정: 콩 한도·AI 사진 이용조건을 약관·화면·가이드에 지금 반영(배포 승인), 결제 조건 버전 유지, 계약 초안은 코드에 맞춤(종료 후 출금 불가·30일 협의·미합의 시 전액 지급), 서명 완료 계약 없음.
- 배포: server prod 85523e9 → crefans-api:terms-sync-20261115(legal-documents.js 해시 로컬 prod 빌드와 일치), front prod 1f8606a → crefans-front:front-terms-sync-20261115, 가이드 docs/sync-20261115(3cab2db, 운영 소스 2daf72b 기반) 정적 109파일 교체.
- 운영 확인: /api/v1/common terms 2026-11-15.sync.1(11조 900콩, 13조 AI 사진), API/worker/frontend Running·재시작0·health ready·비로그인401. 가이드 /, /fans/beans/("한 번에 900콩(99,000원)…"), /creators/ai-photo/, /help/policies/ 200, html·json 40개 바이트 SHA 일치. 업로드 tar의 macOS ._ 파일 154개는 즉시 삭제(서버 109파일=빌드와 동일).
- 복구: crefans-recovery/20261115/{terms-sync-api, front-terms-sync-20261115, guide-prev(107파일, SHA256SUMS OK)}; 서버 guide.old·임시본 정리. 서버 sites/에 다른 날짜의 guide-before-* 백업 24개가 남아 있음(기존, 정리는 사용자 승인 필요).
- 계약 초안 v2.38(docs/contract-payout-after-term e339433, 미병합): 12조② 30일 협의·미합의 시 확정 미정산 전액 정산 계좌 지급. 남은 일: 배지 해제 후 수동 지급이 코드에서 막힘(payout()/manualResult의 requirePartnerCreator) — 운영 절차·코드 정리 필요, 30일 후 지급 기한·미수금 상계 미정, 법률 검토 전.

## 2026-11-15 콩 한도·AI 소진 안내 화면 동기화 (운영 미배포)
- /pilot-work 결정. 콩 충전 한도 문구를 lib/crefans/bean-pricing.ts beanChargeLimitNote 하나로 모아 충전 화면과 미결제 충전 "이어서 결제" 화면(BeanWalletPages) 결제 조건에 함께 표시. AI 횟수 소진 문구를 서버와 같은 "무료 횟수를 모두 썼어요. 매일 오전 9시에 다시 채워지고, 횟수권을 구매하면 계속 만들 수 있어요."로 통일(lib/crefans/ai-photo.ts, 미리보기 픽스처).
- 결제 조건 버전은 유지(서버 PROGRESS 참조). 약관 2026-11-15.sync.1은 서버.
- 검증: typecheck 0, bean·AI 테스트(bean-charge-page·studio-ai-photo 80/80, legal-notices·continue·wallet 19/19), 이어서 결제 한도 항목 제거 대조 실행 실패 확인.

## 2026-11-14 3×3 프리셋·시스템 공유 운영 배포 완료
- 사용자 승인(추천안): 맥 로컬 crefans 이미지 정리 image-retention.py --keep 3 --apply → 83개 삭제(오류0), 여유 7.1GB→43GB. 남김 9개(종류별 최신3). 운영 직전 이미지는 crefans-recovery 보관분 유지.
- prod 334ea9c(=feat/ai-photo-share, 3×3 포함) → frontend=crefans-front:front-share-grid9-20261114. API/worker 변경 없음(x-presets).
- 운영 확인: 컨테이너 Running·재시작0, health ready. 운영 도메인 /design-system WebKit: 포즈 그리드 9칸 3열3행·옷장 3열·넘침 없음, "결과 1 공유" 클릭 시 PNG(89 50 4E 47) File이 navigator.share로 전달(share 캡처 대역, 실제 iOS 공유 시트 미확인). 복구 /Users/ethan/crefans-recovery/20261114/front-share-grid9-20261114 검증 OK.

## 2026-11-14 AI 사진 결과 다운로드 → 시스템 공유 (운영 미배포)
- 사용자 요청 "다운로드 말고 공유하기, 시스템 공유". 결과 카드·크게 보기의 다운로드 버튼을 "공유"로 교체. 저장 이미지를 브라우저에서 PNG File로 만들어 navigator.share({files})로 시스템 공유 시트를 연다. 결과가 뜰 때 PNG를 미리 준비해 탭 직후 바로 공유를 호출(iOS Safari 사용자 활성화 제한 대응).
- 파일 공유 미지원 브라우저(대부분 데스크톱)는 같은 PNG를 저장으로 대체. 사용자가 공유 시트를 닫으면(AbortError) 오류를 띄우지 않음. 실패 시 "사진을 공유하지 못했어요" 공용 오류. 서버 변경 없음.
- 검증: AI 사진 테스트 75/75(공유 PNG File·취소 무시·저장 대체·실패 안내 신규), 공유 경로를 끈 대조 실행 실패 확인, typecheck 통과. WebKit iPhone 디자인시스템 미리보기에서 "결과 1 공유" 클릭 시 실제 이미지가 PNG(서명 89 50 4E 47)로 변환돼 navigator.share에 전달됨(share는 캡처용 대역, 실제 iOS 공유 시트는 미확인).
- 3×3 프리셋(prod ef160c3)은 맥 디스크 부족(6.5GB<8GB)으로 운영 배포 대기. 오래된 로컬 이미지 정리는 사용자 승인 필요.

## 2026-11-14 AI 사진 프리셋 3×3(9개) 페이지 (운영 미배포)
- 사용자 요청 "3*3으로 프리셋을 보여줘". AI_PHOTO_PRESET_PAGE_SIZE 6→9, 프리셋 그리드·의상 옷장 grid-template-rows 2→3, 옷장 페이지 계산이 같은 상수를 쓰도록 변경. 선택·검색·스와이프·카테고리 동작은 그대로.
- 검증: AI 사진 관련 3개 테스트 74/74(6개 기준 고정값을 9개 기준으로 갱신: 일반 의상 8종 한 페이지, 오버워치 6페이지, 실내 배경 4페이지 등), 페이지 크기를 6으로 되돌린 대조 실행에서 8건 실패 확인, typecheck 통과. WebKit390/320 디자인시스템 미리보기에서 포즈 그리드 9칸·3열·3행, 옷장 3열, 가로 넘침/JS오류 없음(.local/grid9/mobile.png).
- AGENTS.md의 3×2·6개 규칙을 3×3·9개로 갱신.

## 2026-11-14 배경16·포즈8 운영 배포 완료
- 사용자 지시(운영배포까지). prod front fd493b6 / server 6ade65b(기능 브랜치와 소스 동일). API/worker=crefans-api:x-presets-20261114(costume-expansion 위 src·dist 덮어쓰기, 이미지 내 배경 참조 JS 해시가 로컬 빌드와 일치), frontend=crefans-front:front-x-presets-20261114.
- 검증: 컨테이너 Running·재시작0, health ready, API 배경 참조 38개·비로그인401·다른 컨테이너 불변, 운영 신규 에셋 24개 HTTP 바이트 SHA-256 전부 일치, 운영 도메인 /design-system WebKit390/320 신규 24종 디코드·검색·선택/해제·탭 이동 유지·JS오류/넘침 없음(실생성 없음).
- 복구: /Users/ethan/crefans-recovery/20261114/{x-presets-api,front-x-presets-20261114} 직전 이미지·설정 검증 후 서버 이전 태그·임시본 정리. 맥 디스크 부족으로 Docker 빌드 캐시와 서버 적재·검증이 끝난 내 임시 api.tar.gz 2개만 삭제.

## 2026-11-14 X 좋아요 사진 기반 공용 프리셋 추가: 배경16·포즈8 (/add-preset)
- 원본: ~/x-likes/likes 사진235장(게시물63, 영상3 제외), 전부 배경·포즈 분류. 배경 신규44장/재사용175/미확인16, 포즈 신규32/재사용175/대안19/미확인9. 성적 자세 19장은 비성적 대안으로 분류·기록. 원본·게시물ID는 .local에만.
- 신규 배경16(실내11·아웃도어5, id ead401~ead416, 1024x1536 WebP): Seedream 텍스트만으로 사람 없는 새 공간 생성(원본 미전송). 프론트·서버 바이트 동일, 서버 IDS 추가.
- 신규 포즈8(서기6·앉기2, index39~46, pose-40~47-v1.webp 384): 기존 pose-07 마스코트 참고. 앉기 index45·46. 런지는 생성 그림에 맞춰 요청문 수정. 포즈 그림은 UI 전용, 요청에는 자세 텍스트(전송 방식 변경 없음).
- 생성 24/24 성공, 추정 $0.544(실청구는 BytePlus에서 별도 확인).
- 검증: 프론트 AI 사진 테스트 73/73(포즈47·배경 실내35/아웃도어13·이미지154 고정값 갱신), 타입0. 서버 build0, platform-ai-photo 38/38(신규 배경 전체 ID 1024x1536 판독 테스트 추가, 파일 제거 대조 실패 확인). WebKit390/320 16배경+8포즈 디코드·검색·선택/해제·탭 이동 유지·넘침/JS오류 없음(미리보기 픽스처, 실생성 없음).
- 증거 front docs/audit/x-likes-presets-20261114.json, .local/x-presets(classification·items·ledger·originals·review·mobile.png).

## 2026-11-14 의상 확장·메타 설명·PNG 다운로드 운영 배포 완료
- 사용자 결정(/ask-me) 운영 배포. prod front 8b0d0a1 / server 9eaa463(기능 브랜치와 소스 동일). API/worker=crefans-api:costume-expansion-20261114(기존 ai-presets 위 src·dist 덮어쓰기, 이미지 내 해시 로컬 빌드와 일치), frontend=crefans-front:front-costume-expansion-20261114.
- 검증: API/worker healthy·재시작0·353 의상 참조·AI 엔드포인트 비로그인401·다른 컨테이너 불변, 운영 의상 WebP 4종 HTTP200·3종 바이트 일치, 홈/피드 description "코스어와 팬의 연결고리", health ready.
- 복구: /Users/ethan/crefans-recovery/20261114/{costume-expansion-api,front-costume-expansion-20261114} 직전 이미지·설정 보관·SHA256/태그/ID 검증 후 서버 이전 태그·임시본 정리. 맥 Docker 빌드캐시(1시간 이상 미사용)만 정리해 사전검사 통과.
- 남은 일: 실제 생성 결과·이름 피드백 반영, OG 이미지 글자·llms.txt 문구 변경 여부(사용자 확인 대기).

## 2026-11-14 게임·애니 의상 프리셋 확장 263종
- 사용자 요청: 오버워치·디아블로 제외 6분류 후보(.local/costume-roster-20261114, 617행)를 공식 외형과 대조해 Seedream으로 캐릭터당 기본 의상 1종 제작·등록. 운영 배포는 별도 요청. 미성년 캐릭터는 제외하지 않되 노출 강화 금지(사용자 지시).
- 작업: front/server feat/costume-catalog-expansion(origin/prod 8c5074e / 53b1983). 결과 등록263 = 블루 아카이브112·니케99·귀멸27·주술회전12·원신12·진격1. 카탈로그 90→353, 분류 [일반8,블루116,원신16,니케103,오버워치54,디아블로4,진격5,귀멸31,주술16].
- 상태 합계 623행(초안617+주술 후보6) = 등록263+재사용20+보류112(콜라보30·비인간형20·단역22·참조없음29·미확인8·중복2·고정외형없음1)+공급사 거절219+검수탈락9.
- 원신·진격·귀멸·주술 다수가 400 OutputImageSensitiveContentDetected. 오버워치 원요청 재생은 같은 시각 성공 → 작품/캐릭터 단위 공급사 정책 추정. 이름 제거·다른 모델 등 우회 안 함(사용자 지시). 원신은 사용자 결정(/ask-me)으로 미시도 96명도 1회씩 시도해 11명 추가 통과(총 118중 12).
- 생성: 공식 참고1+overwatch-ashe-v2 스타일1, 1024 출력→512 WebP q90. 노출 큰 의상은 불투명 이너 보정, 검수 탈락 24건만 무문자·보정 지시로 1회 재생성(그 후에도 노출·문자 남은 9건 제외). 비용 추정 $14.33(요청526·성공296·거절230). 실제 청구 조회(원신 추가 전) 11월 누계 $15.86 중 이번 작업분 약 $10.26, 거절 요청은 과금되지 않은 것으로 보임.
- 검증: verify.cjs 프론트353=서버353·6자리 sha256(file)·바이트 동일·WebP512 디코딩·고아0, 파일 제거/바이트 변경 대조 실패 확인. 서버 build0·platform-ai-photo 37/37. 프론트 typecheck0, 의상 테스트 74/74, 전체 682중 17 실패는 origin/prod 기준선과 동일. check:docs는 형제 저장소 경로 누락으로 기존과 같이 실패(미검증).
- 증거 front docs/audit/costume-catalog-expansion-20261114.json, front .local/costume-all(items·references·originals·ledger.jsonl·review.json·review 시트). 결정(/ask-me): 운영 배포 진행, 콜라보 계속 제외, 이름·작은 오류는 배포 후 피드백 수정. 같은 브랜치에 메타 설명 "코스어와 팬의 연결고리"(OG 이미지 글자·llms.txt는 유지)와 AI 사진 다운로드 브라우저 PNG 변환 포함.

## 2026-11-14 AI 프리셋·사진 편집 운영 배포 완료
- 사용자 운영배포 요청. dev→prod 동일소스통합: front d50a993 / server bb1d60c. 운영 front=front-ai-presets-20261114, API/worker=ai-presets-20261114. 신규배경22(전체32:실내24/야외8), 신규포즈9(전체39:앉기13/서기26), 기존미배포 비율/자르기·사진중심완료화면·개인보관함 포함.
- 검증: feature대비merge소스diff없음, 기존프론트73/서버51테스트·타입/빌드통과. 운영31새이미지HTTP200·SHA256일치, API22배경바이트동일, 비로그인보관함/쿼터401. WebKit390/320 운영도메인예시화면의22배경+9포즈검색/분류/선택/해제/로딩, JS오류/가로넘침없음. 실제로그인편집/유료Seedream생성은미실행.
- 운영 frontend/API/worker Running,재시작0,OOM없음,health ready. 관리자/DB/proxy보존. 스키마/의존성변경없어migration미실행. 로컬shasum locale오류는서버교체전발생, LC_ALL=C로재실행하여해결.
- 복구: /Users/ethan/crefans-recovery/20261114/{ai-presets-api,front-ai-presets-20261114}에직전이미지와설정보관, SHA256·tar내용·태그/ID·레이어검증뒤서버이전태그/임시백업정리. 활성이미지/DB/업로드보존. 과거로컬복구본삭제없음.
- 증거 front docs/audit/ai-presets-release-20261114.json, 양쪽 .local/ai-presets-release, front .local/ship-front-ai-presets-20261114. 다음: 사용자 실제생성피드백에따라확인. 아래각절의미배포표기는당시작업시점기록이며본배포에포함됨.

## 2026-11-14 첨부33장 포즈분류·9종 추가 (운영 미배포)
- 사용자수정: 배경뿐아니라포즈도분류. 3묶음9+10+14장 전부 docs/audit/pose-source-classification-20261114.json에 원본번호·SHA256·포즈번호매핑. 기존30종재사용+누락9종추가. 노출중심사진은옷을갖춰입은중립대안(무릎모으기/발내리기)으로분류.
- 신규31무릎꿇기/32옆앉기/33손뻗기/34이마손/35뒤로손짚기/36한발뒤로접기/37소품들기/38무릎안기/39앉아서팔올리기. 기존코없는라벤더마스코트스타일로image_gen제작,384정사각WebP. 전체39종:앉기13/서기26. 기존검색·페이징·선택취소·카테고리누적 유지.
- 검증: 프론트73/73(33장매핑·9신규선택→요청문구·분류·파일치수·고유성), 타입통과. WebKit390/320 9종검색/분류/선택/해제/이미지로딩·오류/넘침없음. 9종육안검수완료. 최초테스트앉기버튼의부분일치선택자를그룹내정확일치로수정하여재검사통과. 프론트빌드통과. 문서검증별도로그참조.
- 증거 .local/pose-classification, output/design/pose-classification-20261114/manifest.json·preview.png, docs/audit/pose-source-classification-20261114.json. 서버변경없음; 포즈이미지는선택용설명그림, 생성은기존프롬프트방식유지. 실공급자합성/운영미검증·미배포.

## 2026-11-14 추가14장 배경6종 신규·2종 재사용 (운영 미배포)
- 원본1~4 기존c8b209 야경난간,7~9 기존b7a102 전시장. 신규5/6소프트블루스튜디오,10햇살석조테라스,11내추럴거울방,12다크이벤트홀,13노을자갈해변,14웜베이지호텔룸. 전체14장누락없이매핑, 인물/UI/로고없는 새공간·좌우배치재구성. 공용배경만등록, 원본비공개.
- 신규실내4/아웃도어2, 전체실내24/아웃도어8. 고정참고ID6개추가, 기존보안/첨부/추적동작유지.
- 검증: 프론트72/72, 서버37+OpenAPI14=51/51(격리DB·공급사대역) 신규6장 전송바이트대조. WebKit390/320 6종분류/검색/선택/해제/이미지로딩·JS오류/넘침없음. 6파일1024x1536 WebP 앞뒤SHA256동일, 육안검수완료. 프론트타입·양쪽빌드통과. 문서검증별도로그참조.
- 증거 front docs/audit/public-backgrounds-batch3-20261114.json, output/design/public-backgrounds-batch3-20261114/preview.png·manifest.json, 양쪽 .local/public-backgrounds-batch3*. 실Seedream합성·운영미검증, 배포요청대기. 기존후속기능브랜치유지.

## 2026-11-14 추가 첨부10장 배경9종 등록 (운영 미배포)
- 이전요청 연속으로 배경만공용등록. 1햇살거울룸/2화이트벤치룸/3세이지스파룸/4버건디벨벳/5핑크오간자/6옐로팝업/7쿨톤복도/8·9도심광장야경/10야경테라스난간. 인물/UI/브랜드/입간판 제외, 새공간·좌우배치재구성. 원본공개안함.
- 신규실내7/아웃도어2, 전체실내20/아웃도어6. 카탈로그 category 명시하여 야경2종이실내로분류되지않도록수정. 서버고정ID9개추가, 기존첨부·안전검사·추적동작유지.
- 검증: 프론트72/72, 서버36+OpenAPI14=50/50(격리DB·공급사대역) 신규9장 실제전송바이트비교. WebKit390/320에서9종분류/검색/선택/해제/로딩·오류/넘침없음. 9종1024x1536 WebP 프론트/서버SHA256동일, 이미지육안검수완료. 프론트타입·양쪽빌드통과. 문서검증은별도로그참조.
- 증거 front docs/audit/public-backgrounds-batch2-20261114.json, output/design/public-backgrounds-batch2-20261114/preview.png·manifest.json, 양쪽 .local/public-backgrounds-batch2*. 실Seedream합성/운영미검증, 배포요청대기. 기존후속기능브랜치유지.

## 2026-11-14 첨부9장 기반 공용 배경7종 등록 (운영 미배포)
- 1침실,2/8/9그레이전시장,3네온스튜디오,4민트테이블,5웜톤행사장,6형광등로비,7퍼플파티션. image_gen으로 인물/UI/문자 없이 공간·가구·조명을 새로 구성하고 좌우 특징 배치 반영. 원본 스크린샷은 공용에 복사하지 않음. 반전만으로 저작권 면책된다고 판단하지 않음.
- 실내 공용프리셋13종(기존6+신규7), 아웃도어4종 유지. 신규7종은 카드/검색/선택취소와 서버 실제참고이미지 연결. backgroundId 고정허용목록, 개인배경 중복거절, 개별안전검사·총10장한도·요청추적 유지. 서버빌드에 배경파일 포함.
- 검증: 프론트72/72, 서버35+OpenAPI14=49/49(격리DB·공급사대역), WebKit390/320에서7종 로딩/검색/선택/해제/페이징·JS오류/가로넘침없음. 프론트/서버7파일 SHA256동일. 초기테스트의 기존384px/99개 가정과 검색결과1개 가정을 새고해상도7종/복수단어검색에 맞춰 변경 후통과.
- 빌드/타입: 양쪽 npm run build와 프론트 npx tsc --noEmit 종료0. check:docs 통과(문서79/API243, 해시스냅샷은 제품검증과 별개).
- 증거: front docs/audit/public-backgrounds-20261114.json, output/design/public-backgrounds-20261114/manifest.json·preview.png, 양쪽 .local/public-background*. 실Seedream합성/운영미검증·미배포. 기존미배포기능에 의존하여 동일기능브랜치에서 후속작업.
- 조사2026-11-14: https://www.copyright.gov/eco/help-limitation.html 및 https://www.gov.uk/government/publications/copyright-notice-digital-images-photographs-and-the-internet/copyright-notice-digital-images-photographs-and-the-internet — 단순변형은 권리허가보장이 아님. 한국법적권리판정/클리어런스는 수행하지않음.

## 2026-11-14 내 보관함 구현 완료·공용 사진 수신 대기 (미배포)
- 사용자 확정: 대화에서 제공할 사진은 공용 프리셋에만 등록. 이번 새사진 없음, 과거 UI스크린샷은 수집대상 아님. 개인 보관함은 서비스사용자가 직접 업로드한 사진 전용으로 별도구현.
- 구조: 포즈/배경/구도/촬영컨셉(+의상·메이크업·표정) 분류·이름검색·사진카드, 기존 업로드와 비공개 미디어 소유권 재사용. 합성 시 사진바이트를 참고이미지로 첨부, 분류별 효과만 적용. 안전검사·총10장한도·차감규칙 유지.
- 검증: 프론트71/71·서버34/34·OpenAPI14/14(243경로), 양쪽빌드·프론트타입 통과. WebKit390/320 사진업로드·분류·저장·검색·선택·수정·보관해제·넘침/JS오류없음. 서버 타인차단·보관해제거절·개별안전검사·실제바이트대조·의상/가이드와참고번호 일치. 사진없어 공용등록은 대기, 실Seedream/S3/운영검증미실행. 다음: 사용자가 사진첨부하면 공용프리셋 분류·에셋화; 배포는 요청시 진행.
- 증거: front docs/audit/photo-library-20261114.json, 양쪽 .local/photo-library. 개인보관함 metadata만추가하여 DB스키마변경없음. 초기에 MySQL JSON path를 배열로사용한조회오류 수정; 안전차단차감 테스트는 기존정책(차감)에맞추어 수정, 최종재검사통과.
- 조사2026-11-14: OWASP File Upload Cheat Sheet(본인권한·파일검증·비공개저장) https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html ; Seedream 다중참고이미지 https://docs.byteplus.com/en/docs/modelark/seedream-5-5 . 기존미배포비율/자르기/1안 보존하여 같은기능브랜치에 후속작업.

## 2026-11-14 하트100 달성 축하 모달 시안
- 사용자 디자인 제안 요청. 선택된 완료1안 위 흰 축하모달: 분홍하트·100개달성·AI사진생성 +10회·지급완료·좋아요! 확인. built-in image_gen, output/design/heart-celebration-20261114/heart-100-success.png 및 prompt.json/verification.json.
- 실제 지급성공 응답 이후에만 표시하는 제안. 재수령 버튼 없이 확인으로 닫기, 닫은뒤 지급완료 안내 유지 권장. 초과적립 시 실제 converted 값 표시(100개→10회는 예시). 배경 지급안내는 모달에 가려져 이 이미지로 확인불가.
- 1024x1536 렌더 육안 확인: 달성/보상/지급상태/확인버튼 모두 존재. 구현·배포 없음. 다음: 사용자 선택 시 서버보상성공·중복표시 방지와 연결. 앞선 완료1안/비율·자르기는 미배포 유지.

## 2026-11-14 AI 완료 화면 1안 적용 완료 (미배포)
- 사용자 1안 사진 중심형 선택. 기존 비율/자르기 작업브랜치에 후속 구현. 사진 위 자르기·다운로드, 좌상단 선택/우상단 확대, 사진 아래 작은 하트 안내, 하단3버튼 유지. 원본 비율과 전체 사진을 유지하며 표시.
- 합격: 모바일 도구 겹침/가로넘침 없음, 사진선택·자르기·다운로드·계속보정·사진결정 기존동작, 관련69/69·타입검사 통과. WebKit390/320 사진내도구/하트위치/3버튼한줄·자르기취소·다운로드·선택·모드유지 확인, JS오류/가로넘침 없음. 증거 docs/audit/photo-first-20261114.json 및 .local/photo-first. 운영 미배포, 실공급자 호출 없음. 다음: 배포 요청 시 앞선 비율/자르기 API와 함께 dev→prod 승격.

## 2026-11-14 AI 완료 화면 폴리싱 시안 3종
- 요청은 디자인 제안만. built-in image_gen으로 기존 결과 스크린샷을 참고해 01 사진중심형/02 균형형/03 미니멀형 각각 제작. 3안 추천: 박스 최소화·사진 밖 도구바·결정 버튼 강조.
- 기존 자르기/다운로드/확대/AI 표시/하트100안내/하단 원본으로·계속보정·사진결정 유지. 24/100은 예시. 이미지 생성 특성상 인물·프레이밍은 조금 다름. 실제 구현/배포 없음.
- 산출물 output/design/ai-result-polish-20261114: PNG3개, 최종 prompts.json, verification.json(실제치수·SHA256·기준커밋). 렌더3장 육안검토 완료. 다음: 사용자 선택 후 동일 화면에 적용; 앞선 비율·자르기 구현은 미배포 상태 유지.

## 2026-11-14 비율 프리셋·결과 자르기 구현 완료 (미배포)
- 합격: 생성 요청에 6종 비율 반영, 결과 비율/위치 조정 후 실제 저장 이미지 교체, 다운로드/계속보정/사진결정 연결, 타인·범위밖 자르기 거절, AI 횟수 미차감. 프론트69/69·서버32/32·OpenAPI14/14, 양쪽빌드·프론트타입·WebKit390 드래그/저장/다운로드 파일치수/계속보정 확인. 운영 미배포·실공급자생성 미실행. 기존 프론트 check:layers는 기존 downloadPhoto의 직접fetch 1건으로 실패(HEAD에도 존재, 이번 범위외).
- 증거: front docs/audit/ratio-crop-20261114.json, 양쪽 .local/ratio-crop. 새프리셋선택만으로 생성하지 않고 자르기취소/실패시 기존사진 유지. 다음: 사용자 요청 시 dev→prod·운영 배포.
- 근거(2026-11-14): https://docs.byteplus.com/en/docs/modelark/seedream-5-5 명시적 size 범위921600~4624220픽셀; https://sharp.pixelplumbing.com/api-resize/ extract 정수영역 사용.

## 2026-11-14 AI 결과 화면 개선 운영 배포 완료
- 기능소스3601118, dev→prod승격, 운영front-ai-result-polish-20261114. 계속보정모드유지·누적하트아이콘/개수100안내·원본으로/계속보정/사진결정3버튼·기존스파클4곳 반영. API/worker ai-hearts-v2-20261114 유지,DB변경없음.
- 검증:관련66/66, 프로덕션빌드성공, 로컬/운영WebKit390px 세버튼동일행·아이콘14px·정확한문구·코스어유지·가로넘침/JS오류없음. 운영3컨테이너Running/재시작0/OOM없음,health ready. 실사용자유료생성은미실행(디자인예시검증).
- 복구: /Users/ethan/crefans-recovery/20261114/front-ai-result-polish-20261114 해시/이전이미지/설정검증후서버임시백업/이전비활성프론트이미지정리. 로컬복구보관본삭제없음. 증거 docs/audit/result-polish-release-20261114.json 및 .local/result-polish-release. 다음:실사용피드백확인.

## 2026-11-14 AI 생성 표시 기존 스파클 추가
- featured-creators-v1.png 기존스파클14px를 AI생성 텍스트 왼쪽에재사용. 편집결과/확대뷰/피드/게시물타일 동일적용. 장식아이콘은alt빈값·aria-hidden,기존표시조건불변.
- 합격:4표시위치기존에셋재사용·14px정렬, 정적대조4곳·타입검사통과. 증거 docs/audit/ai-sparkle-20261114.json. 앞선미배포수정보존, 운영미배포.

## 2026-11-14 결과 세 버튼·원본 복귀
- 원본으로/계속 보정/사진 결정 한줄3열. 생성사진의 최초입력사진계보를기록해 여러차례보정후에도해당원본으로복귀(여러업로드지원). 선택모드유지·자동생성없음. 기존 결과/다운로드보존.
- 합격:세버튼순서,2번사진보정2회후2번원본복귀,모드유지/자동생성없음. 이전미배포모드/하트표시포함. 관련66/66·타입검사 통과·미배포. 증거 docs/audit/original-action-20261114.json. 다음 요청 시 앞선 미배포 수정과 함께 배포.

## 2026-11-14 누적 하트 표시 개선
- 결과 안내를 하트아이콘+계정미전환잔액/100 및 “100개가 모이면 10번의 기회가 생겨요”로 변경. 전환성공/지연안내 유지, 이전계속보정모드유지 변경 보존.
- 합격: 계정잔액5/100(해당게임획득30과구분), 아이콘접근성, 정확한안내문구, 기존전환안내. 관련65/65·타입검사 통과·미배포. 증거 docs/audit/heart-balance-display-20261114.json. 다음 요청 시 계속보정 수정과 함께 배포.

## 2026-11-14 계속 보정 모드 유지
- 요청: 코스어 선택 상태에서 계속 보정을 눌러도 코스어 유지. 일반 모드도 그대로 유지. editResult의 일반모드 강제전환만 제거.
- 합격: 두 모드 각각 재편집 UI선택·후속생성mode 일치, 결과사진을 새소스로사용, 자동생성없음. 관련65/65 및 타입검사 통과·미배포. 증거 docs/audit/continue-mode-20261114.json. 다음 요청 시 운영 배포.

## 2026-11-14 AI 사진 개선·하트 보상 운영 배포 완료
- 기능 소스 front 78c5bf0 / server 26d6359(dev→prod). 운영 frontend=front-ai-hearts-v2-20261114, API/worker=ai-hearts-v2-20261114. 오버워치54종·촬영컨셉4종·배경실내/야외·다운로드/핀치줌허용·게임난이도/30상한·계정누적100하트전환 반영. 신규3테이블 migration 적용, 관리자/DB/proxy/업로드 보존.
- 초기 API 부팅 실패: hearts OpenAPI 계약누락으로일시502. 이전정상API로복구 후계약등록·전체초기화14/14검증하여재배포. 현재API/worker/frontend Running·재시작0·OOM없음,health ready. 기존검증 서버30/프론트65, 실운영WebKit390 예시화면다운로드파일저장·pinch-zoom스타일·JS오류/넘침없음, 프리셋62개 HTTP이미지 SHA256일치.
- 실제로그인사용자의유료AI생성/물리iPhone핀치제스처는미실행. 공급자대역검증과구분. 보상API 비로그인401. 배포중로컬빌드환경의카카오키불일치는운영번들키로복원후빌드해기존값유지. 맥공간부족은이번중복전송파일/재생성가능캐시정리로해결.
- 복구: /Users/ethan/crefans-recovery/20261114/ai-hearts (이전API이미지·DB덤프2개·설정, SHA256/이미지ID/태그/덤프완결검증), /Users/ethan/crefans-recovery/20261114/front-ai-hearts-v2-20261114. 검증후운영백업/임시파일/비활성이미지사본만정리; 로컬복구보관본삭제없음.
- 증거: front docs/audit/heart-release-20261114.json, 양쪽 .local/heart-release. 문서후속커밋은런타임변경없음. 다음: 실제이용피드백에따른난이도/모바일줌확인.

## 2026-11-14 누적 하트 보상 구현·검증 완료 (미배포)
- 사용자 확정: 계정 누적100개부터10개당AI1회, 나머지이월. 115개→11회+5개. 한게임30상한. 기존 AI 접근권한 유지; 무료→보상→유료 순서, 유료환불과 별도.
- 로그인 게임의 조각종류 서버발급, 활성 생성대기중 클릭ID/이벤트ID/소유/시간창 검증 후 점수산출. 생성성공/실패시 인정점수자동정산. 사용자행잠금으로중복정산/보상사용 보호. 클라이언트전달 점수는 받지 않음. 끊긴미정산게임은 다음시작시복구.
- 변경: 서버3테이블+hearts API+생성쿼터/사용연계, 프론트 게임콜백/결과 누적및전환안내. 합격:99/100/109/110/115, 위조·중복·타인·미래조각거절,동시정산1회,사용실패1회복구,실제생성서비스대역경로. 현재 서버30/30·프론트65/65·빌드/타입통과; 문서/최종점검중. 운영미배포.

## 2026-11-14 하트 게임 난이도·30개 종료 완료 (미배포)
- 방해물 초기속도 우대(하트5초/기타3.2초), 누적 하트획득5개마다 다음 조각 속도증가(차감되어도 난이도 유지). 빈공간/방해물 -1, 0미만 방지. 순점수30에서 즉시 게임종료·입력잠금·생성대기는 계속.
- 합격:5개 경계, 초기속도, 중복/빈클릭/0바닥, 29→30 및 초과입력 차단, 타이머 정리·기존 생성흐름 테스트. 누적100하트 보상요청은 유지하되 이번 변경은 게임 동작; 보상 미구현 상태 명시.

## 2026-11-14 하트 → AI 생성 횟수 조사 (정책 답변 대기)
- 요청: 로그인 사용자 하트가 100개 이상일 때 10개당 생성1회로 전환. 미확정: 계정 누적100개인지 생성대기1회 내100개인지. 비동기 질문 전송, 답변 전 지급 로직 구현/배포하지 않음.
- 현황: AiPhotoWaiting은 브라우저 임시 점수, 900ms 간격 로컬 랜덤 조각; 종료시 서버 저장 없음. AI 편집은 인증된 동기 POST /studio/ai-photo/edit, 현재 크리에이터+AI 허용권한 필요. 무료 일일횟수와 유료 aiShopOrder.remaining 사용 중. 보상은 유료주문/환불 잔액과 분리 필요.
- 조사 근거(2026-11-14): https://cheatsheetseries.owasp.org/cheatsheets/Business_Logic_Security_Cheat_Sheet.html — 클라이언트 점수 신뢰 금지, 서버 재검증 및 잠금/트랜잭션/멱등 지급. 생성 세션별 서버 검증 가능한 조각/클릭과 회원별 보상 잔액 설계 필요.
- 다음: 답변 확정 후 프론트/서버 새 작업브랜치에서 적립·전환·사용·실패복구 연결. 합격:99/100/109/110 경계, 인증/소유권, 재요청·동시지급, 점수위조/중복클릭 거절, 기존 유료환불 잔액 분리, 생성실패시 보상횟수 복구. 현재 코드변경/검증/운영배포 없음.

## 2026-11-14 결과 다운로드·모바일 확대 완료 (미배포)
- 결과 카드/확대뷰 다운로드, 브라우저 기본 핀치줌 허용·멀티터치/확대 중 스와이프 충돌 방지. 기존 계속보정/사진결정 유지.
- 합격: 원본 바이트 다운로드·실패 안내, 선택 영향 없음, 핀치 CSS·포인터취소/멀티터치 회귀검사, 타입검사. 미배포.

## 2026-11-14 배경 하위 카테고리 완료 (미배포)
- 실내6종(내방 밤형광등/낮형광등끔, 거실, 코믹월드, 흰/검정스튜디오), 기존 야외4종 아웃도어. 이전 실내 대체, 기존 야외 이미지/요청 보존.
- 합격: 6/4 분류, 이미지 실존, 선택 유지/해제, 검색·페이지 초기화, 타입/관련 회귀검사. 미배포.

## 2026-11-14 렌즈 → 촬영컨셉 완료 (미배포)
- 요청: 기존 렌즈 선택 제거, 촬영컨셉 4종(셀카 폰카(정면), 거울샷, DSLR, 대포카메라). 내부 lens 키는 열린 클라이언트 호환을 위해 유지하고 화면·프리셋·생성 지시를 교체. 기존 오버워치 미배포 변경 보존.
- 합격: 구형 캐논 선택/설명 미노출, 4개 타이틀·이미지·서로 다른 요청 의미, 서버 단독/복합 프롬프트 촬영 방식 반영, 모바일 선택·해제/다른 항목 유지. 예시는 기존 코없는 보라 캐릭터로 시드림 제작.

## 2026-11-14 오버워치 전체54명 코스튬 준비·검증 완료 (미배포)
- 공식 한국어 영웅 목록54명(2026-11-14 조회)과 일대일: 기존4종 보존 + 신규50종. 로드호그 방독면·갈고리·체인·가발 포함. 전체 의상카탈로그90종, 오버워치54종/6장×9페이지. 프론트와 서버 참조512×512 WebP54개 SHA256 동일, ID6자리 유지.
- 신규49종 Seedream dola-seedream-5-5-261028, 트레이서1종은 Seedream 일반 의상/배치형 출력3회거절 후 사용자 기존 필요시 이미지젠 허용에 따라 built-in image_gen으로 보완. 솜브라/아나 각1회거절 후 완성. 공식 참고 이미지는 .local에만, 공개 에셋은 생성본.
- 검증: 프론트60/60·타입·계층462파일, 서버build 및 AI27/27(격리DB/대역), WebKit390px54개 이미지 로딩·9페이지·검색/선택유지·가로넘침/JS오류없음. 누락 서버참조를 넣은 대조검사 예상대로 실패1. 새50종 시각검수, 모든스킨/실제사용자사진합성 품질 보장은 아님.
- 서버 기존 ai-shop reservePaidPhoto 요청ID의 crypto.randomUUID 템플릿 추론이 string 요청ID와 충돌해 build실패: 명시적 string 타입 한곳 보완, 런타임 동작 불변.
- 증거 front docs/audit/overwatch-costumes-20261114.json, 각리포 .local/overwatch-all. 다운로드 /Users/ethan/Downloads/crefans-overwatch-costumes-54-20261114.{jpg,zip}. 작업 feat/overwatch-all-costumes. 운영 배포는 이번 요청 범위 밖으로 실행하지 않음; 다음 배포는 프론트+서버 매핑·에셋을 함께 반영.

## 2026-11-14 오버워치 전체 기본 코스튬 준비 시작
- 공식 한국어 영웅 페이지 실조회 54명(2026-11-14), 기존4종(D.Va·메르시·위도우메이커·애쉬) 유지, 누락50종 추가. 로드호그 우선. 모든 스킨이 아닌 캐릭터별 기본 코디1종.
- 합격: 공식 명단54명과 프리셋 일대일,6자리ID충돌없음, 모든썸네일/서버참조존재·동일해시, 시드림 생성이미지의 가발·머리장식·소품·신발 시각검수, 검색·페이지·기존선택회귀.
- 이미지 생성은 기존 사용자 시드림 지정 유지. 공식 이미지는 비공개 조사/생성 참고로만 쓰고 생성한 코스튬 에셋을 등록. 작업 .local/overwatch-all. 운영 배포는 이번 요청에 없으므로 준비·검증까지.

## 2026-11-14 횟수권 상점 운영 배포 완료
- 기능 소스 front 26b7aa6, server db9f91e, admin 4618585를 dev→prod 통합. 운영 API/worker/admin ai-shop-20261114, frontend front-ai-shop-routes-20261114. 새 테이블3개 적용, 기존 DB/proxy·결제 설정 보존.
- 운영 health/feed/admin/login/console/shop 정상, 새 API 비로그인401, 4컨테이너 실행·재시작0·OOM없음. 운영 상품/주문/사용0건. 판매가·횟수·유효기간 미정으로 상품을 임의 등록하지 않음.
- 첫 운영 점검에서 shop/pay·preview/shop 허용 경로 누락 발견→회귀 검사(정상3·거절3) 추가 후 재배포. 최종 WebKit390px 프리뷰 상점 표시·넘침/JS오류없음, 실제 상점/결제 경로 로그인 안내 확인. 실제 인증 구매/PG승인/환불은 실행하지 않음.
- 서버53·프론트58+경로1·콘솔18 및 브라우저2, 타입/계층·문서 계약 통과. 문서 snapshot은 제품 전체 테스트 증거가 아님. PG웹훅 콘솔 등록 미실행, 기존 실결제/베타 제한 유지.
- 복구 /Users/ethan/crefans-recovery/20261114/ai-shop: 이전API/콘솔 이미지94blob·태그/ID·SHA256, DBgzip완료·서버해시 일치, 설정tar검증 후 서버 이전이미지·덤프·설정·업로드tmp만 정리. 프론트는 ship-helper 별도복구검증. 외부보관본은 삭제하지 않음. 상세 front docs/audit/ai-ticket-shop-20261114.json.

## 2026-11-14 상점 경로 운영 점검 보완
- 첫 배포 후 프리뷰 상점이 notFound, 실서비스 shop/pay도 허용 목록에서 빠진 사실을 발견. 프리뷰 shop 및 실서비스 shop/pay만 허용하고 임의 하위 경로 거절 유지. tests/shop-routes.test.cjs 정상3·거절3 경로와 타입 검사 통과. 판매 상품 미등록 상태. 프론트 재배포 진행.

## 2026-11-14 횟수권 상점 최종 로컬 검증
- 서버53/53, 프론트58/58 및 계층462파일·타입, 운영콘솔18/18 및 브라우저2/2 통과. 모바일 WebKit 390px 0회 구매 진입·구매동의·실패 안내·편집 초안 유지 확인. 운영 결제는 실행하지 않음.
- 서버 공식 Toss/OWASP 근거와 사용자 잔여 비례 환불 결정을 구현에 대조. 계약 생성/누락 문서 보완 완료. 문서 evidence 갱신은 snapshot-only-not-test-proof로 기록하며 제품 테스트 증거와 구분.
- 검증 상세: 프론트 docs/audit/ai-ticket-shop-20261114.json. 가격·수량·유효기간 미결정으로 초기 상품 없음. 운영 기존 결제 제한 보존.

## 2026-11-14 횟수권 상점 구현·검증 (배포 준비)
- 사용자 결정: 리셋권이 아닌 1회 생성권, 미사용 잔여 횟수 비례 환불. 가격·묶음·유효기간은 아직 미지정: 운영콘솔에서 설정, 운영 상품 임의 등록/판매 개시 안 함. 1회 단가 정수 원(총액÷횟수)으로 환불 반올림 모호성 방지.
- 0회 만들기→상점 모달, 새 결제 탭으로 편집 상태 유지, 복귀 focus 시 quota 재조회. 상점/구매내역·결제확인·동의·잔여환불. 무료 우선, 유료 1회 예약→성공차감/실패복구, 예약 ID=AI 요청ID. 기존 무료 안전검사·총비용한도·리셋권 유지.
- 서버 주문별 스냅샷·클라이언트금액 무시·버전/소유권·동일 요청/PG 멱등·조회복구·동시사용/환불 잠금·감사. 새 테이블 ai_shop_products/orders/uses(20261114140000). worker 불명결제/환불 대사, 외부취소는 review로 차단, 1시간지난 생성예약 복구. 상품 아카이브·shop 독립권한. 운영콘솔 상품/주문/사용이력.
- 검증: 서버 53/53(격리 MySQL+PG/AI 대역), 프론트58/58·타입, WebKit390px 구매동의/대역실패/0회진입·초안유지, 콘솔 타입18/18·PC/모바일2/2. 실제 PG 승인/실AI/운영자 로그인 조작 미실행. 문서 검사는 별도 결과 확인. 서버 .local/ai-shop, 프론트 .local/ai-shop*, 콘솔 .local/ai-shop 및 /tmp/crefans-shop-admin-*.
- 배포 계획: 현재API optional-region-20261114와 콘솔 admin-ai-attempt-tracing-20261114를 외부 /Users/ethan/crefans-recovery/20261114/ai-shop 에 백업(이미지545MB), 같은 API 위 변경 파일만 오버레이. DB덤프→추가마이그레이션→API/worker/admin→프론트. 기능 플래그·실결제/베타 설정 변경 안 함. 가격 미정이라 판매 상품 없음.

## 2026-11-14 AI 이용권 상점 진행 (미배포)
- 요청: AI 잔여0에서 만들기→이용권 구매, 상점·운영콘솔 구현 및 운영 배포. 기존 광고상품은 카탈로그/사용만 존재하고 신규 결제 미구현. 기존 토스 PaymentProvider 및 카드 전용·베타 제한·Origin/권한·감사를 재사용할 계획.
- 사용자 결정 대기: 유료 이용권이 리셋권(10회 초기화)인지 1회 생성권인지, VAT 포함 가격·수량·유효기간. 무료 관리자 지급 리셋권의 30일 정책을 유료 판매에 임의 적용하지 않는다. 환불 조건·PG 판매 범위도 확인 후 확정. 질문 발송 완료, 답변 전 의존하는 판매/지급 로직은 확정하지 않음.
- 합격 조건: 잔여0 구매 진입/편집 초안 보존, 서버 가격·소유권 검증, 승인 후 단1회 지급, 불명 승인 재청구 금지, 환불-사용 경합 및 재시도, 콘솔 권한/동시편집/감사, 모바일·오류·빈 상태, 대역 결제 검증과 실제 PG 검증 구분.
- 작업 공간: crefans_front-preset-expansion, crefans_server-ai-shop, crefans_admin-ai-shop, 모두 feat/ai-ticket-shop. 서버base be4af6a, 관리자20702fa, 프론트77af869. 기존 작업 공간/미커밋 변경 보존. 다음: 독립 상품관리·UI부터 준비, 결정 후 결제/지급/사용과 검증·배포.

## 2026-11-14 성별 선택 첫 화면 운영 배포 완료
- 796839f dev→prod, front-gender-entry-20261114 04:45:36UTC 운영 적용. 컨테이너 실행·첫 화면 문구/스타일 번들 확인, 배포 헬스 통과. 복구 이미지·설정 외부 저장 및 검증 후 서버 사본 정리.
- 증거 .local/gender-entry/{verification.json,ship.log,production.log}. 57테스트·타입·모바일 흐름 통과. check:docs는 기존 형제 서버 참조 누락으로 종료1. 공급사 실생성 미실행. 미해결 기능 항목 없음.

## 2026-11-14 AI 편집 첫 진입 성별 선택 검증
- 사진이 있는 최초 진입에는 남성인가요, 여성인가요?와 큰 선택 버튼 두 개를 표시. 선택 전 편집/생성 UI 숨김, 선택은 기존 생성 성별·프리셋과 연결. 사진 없음은 기존 업로드 안내 유지. 사진 결정 후 다음 편집은 다시 선택, 닫았다 재개하면 진행 중 선택 유지. 선택 후 성별 버튼으로 포커스 이동.
- 합격: 선택 전 생성 불가, 남/녀 요청값·UI 반영, 기존 흐름 회귀. 단위57/57·타입 검사 종료0, WebKit 320px 큰 버튼 160px 이상·양쪽 성별 진입 검증. 실제 공급사 호출 없음. .local/gender-entry/{unit.log,types.log,browser.log,entry-남성.png,edit-남성.png}. 다음: 운영 반영 및 번들 검증.

## 2026-11-14 흐르는 하트 게임 운영 배포 완료
- 86b00ff dev→prod, front-flowing-hearts-20261114 04:40:31UTC 적용. 운영 컨테이너 실행·새 게임/완료 문구 번들 확인, 배포 헬스 검사 통과. 이전 이미지·설정 외부 복구 검증 및 서버 임시 정리는 ship.log 참조.
- .local/flowing-hearts/{ship.log,production.log,verification.json}. 단위56/56·타입·계층·WebKit 모바일 대역 검증 통과. 문서 검사는 기존 형제 서버 참조 파일 누락으로 실패. 실제 공급사 생성은 호출하지 않음.

## 2026-11-14 흐르는 하트 게임 검증 완료
- 단위56/56·타입·계층455 통과. WebKit 모바일에서 왼쪽→오른쪽 이동, 키보드 수집, 차감/0하한, 터짐 후 제거, 모션 감소, 320px, 성공 점수1개/완료문구 확인. 공급사 대역 사용, 실제 생성 미호출. 증거 .local/flowing-hearts/{unit.log,types.log,layers.log,browser.log,mobile.png,completed.png}.

## 2026-11-14 흐르는 하트·차감 아이템 게임 진행
- 왼쪽→오른쪽8초이동·0.9초생성,하트70%/별사탕15%/달15%(초기종류혼합). 하트+1/별사탕·달-1·최소0,클릭즉시중복차단/폭발후제거·화면밖만료·언마운트타이머정리. 키보드포커스정지·모션감소시정적위치.
- 성공시최종점수스냅샷과생성되었어요/모은하트는좋은일이생길지도몰라요표시. 실패후이전결과점수보존·재시도게임0점. 추가요금/보상/서버저장/API변경없음. 합격:이동방향·폭발제거·차감/0하한·중복방지·성공점수·실패/재시도·모바일/키보드/모션감소.

## 2026-11-14 만들기 버튼 횟수 운영 배포 완료
- bd973a2 dev→prod, front-create-quota-20261114 04:31:39UTC 적용. 운영컨테이너/횟수배지번들확인·주요페이지/헬스정상. 기존56테스트·타입·WebKit320px/10→9갱신통과. .local/create-quota/{production.json,ship.log,verification.json,mobile.png}.
- 이전이미지/설정은 /Users/ethan/crefans-recovery/20261114/front-create-quota-20261114 SHA/OCI/15blobs검증후서버사본·임시정리. 로컬개발/전송캐시와30분지난미사용빌드캐시정리후공간28.6GB확인. 이미지·복구·볼륨보존.

## 2026-11-14 만들기 버튼 횟수 검증 완료
- 버튼오른쪽남은N회배지,기존remaining재사용. 제목중앙/접근성이름유지·설명으로횟수전달. 기존본문리셋권동작보존. WebKit 10→9·320px오른쪽배치/영역내표시확인,스크린샷눈검사. 기존기대텍스트검사2개갱신후56/56·타입0통과.
- .local/create-quota/{verification.json,unit-final.log,types.log,browser.log,mobile.png}. 공급사실호출없음. 운영배포준비중,캐시정리후공간재확인예정.

## 2026-11-14 만들기 버튼 남은 횟수 표시 진행
- 기존remaining상태를버튼내부오른쪽남은N회배지로표시. 제목중앙유지,aria-describedby로횟수전달. 생성/리셋권/서버quota동기화기존상태재사용. 기존본문횟수/리셋권동작보존. 합격:모바일위치/10→9갱신/기존AI회귀·타입/운영번들.

## 2026-11-14 신체 연속 슬라이더 운영 배포 완료
- 607417c dev→prod, front-body-slider-20261114 04:26:11UTC 적용. 운영컨테이너/보정강도표시·소수강도프롬프트·기준점스타일번들확인,주요페이지·헬스정상·다른컨테이너유지. 56/56·타입·계층455·WebKit실포인터/터치/키보드검증통과. docs기존형제참조누락실패,공급사실생성정밀효과미검증.
- 이전이미지/설정은 /Users/ethan/crefans-recovery/20261114/front-body-slider-20261114 SHA/OCI/15blobs검증후서버사본·임시정리. .local/body-slider/{production.json,ship.log,verification.json,mobile.png,male.png}. 신체사진프리셋은UI미노출,기존이미지파일은보존.

## 2026-11-14 신체 연속 슬라이더 검증 완료
- 공용AiBodyAdjustments,여성3/남성4라벨왼쪽플랫아이콘·step any·5기준점스냅. 몸사진카드/검색/페이징미노출. 소수강도를내부프롬프트에반영·화면은보정강도표시,신체치수%가아님. 기존신체1항목/성별초기화유지.
- 단위56/56·타입0·계층455통과,WebKit실드래그/터치중간값유지·1.04→1스냅·방향키1.02탈출·Home·성별초기화·320px통과. 최종플랫트랙/썸모바일직접검토. docs기존형제서버참조누락실패. 실생성정밀효과미검증.
- 근거 .local/body-slider/{verification.json,unit.log,types.log,layers.log,browser-final.log,mobile.png,male.png}. 공간확보는자체.next개발캐시와Docker이미지·SHA확인된전송압축3개만정리,운영/복구/볼륨보존. 운영배포예정.

## 2026-11-14 신체 보정 연속 슬라이더 진행
- 신체탭사진프리셋/검색/페이징제거,라벨왼쪽컬러플랫SVG. native range step=any,기존-2/-1/0/1/2에서±0.08스냅(전체트랙2%,제품판단),나머지연속값보존. 방향키1%강도미세조절은스냅없이이동해기준점탈출보장. 기존신체1항목선택/성별초기화유지.
- 소수강도도프롬프트반영,표시는신체치수아닌보정강도. 합격:중간값/스냅/키보드/프리셋미노출/성별·선택회귀/모바일터치·키보드/운영.
- 근거2026-11-14 MDN https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/range (step any),WAI https://www.w3.org/WAI/ARIA/apg/patterns/slider/ (방향키/Home/End/valuetext). 수치효과의실AI정확도는보장하지않음.

## 2026-11-14 하트 모으기 운영 배포 완료
- 93f22ed dev→prod, front-waiting-hearts-20261114 04:18:39UTC 운영교체. 운영게임/점수/모션감소번들·캐릭터HTTP200/SHA확인,주요페이지/헬스정상·다른컨테이너유지. 단위55/55·타입·계층454·WebKit모바일통과,docs기존형제참조누락실패. 공급사실생성은재호출하지않음.
- 이전이미지/설정은 /Users/ethan/crefans-recovery/20261114/front-waiting-hearts-20261114 SHA/OCI/태그/15blobs검증후서버사본·임시정리. 증거 .local/waiting-hearts/{production.json,ship.log,verification.json,mobile.png}. 게임추가과금/API호출/보상/저장없음.

## 2026-11-14 생성 대기 하트 게임 검증 완료
- 공용AiPhotoWaiting:클릭/키보드하트5개·위치변경·점수,기존라벤더캐릭터재사용. 생성요청과독립,실패/완료게임제거·재시도0점·결과제목포커스. 실제경과/평균시간유지,가상퍼센트/플레이스홀더/중복버튼제거. 모션감소지원. 디자인카탈로그30초대기상태등록.
- 단위55/55(게임조작요청불변·실패/성공/초기화포함),타입0,계층454파일통과. WebKit모바일터치/Enter/Space·320px·reduced-motion·완료포커스통과. 최종화면직접눈검사,docs기존형제서버참조누락실패. 공급사/운영실생성미실행.
- 근거 .local/waiting-hearts/{verification.json,unit-final.log,types-final.log,layers.log,browser-final.log,mobile.png,mobile-320.png}. 새이미지생성없음. 운영배포예정.

## 2026-11-14 생성 대기 하트 모으기 구현 진행
- 승인시안적용:대기중라벤더캐릭터+클릭가능하트5개+로컬점수,완료/실패시언마운트·재시도0점. 요청/크레딧/프롬프트와독립. 실제경과·기존평균시간표시유지,가상진행률·회색플레이스홀더·중복만드는중버튼제거.
- 합격:터치/키보드점수·API추가호출없음·성공/실패전환·재시도초기화·모바일/감소모션·타입/회귀·운영번들. 기존캐릭터에셋재사용,추가이미지생성없음.

## 2026-11-14 앉기·서기 필터 운영 배포 완료
- 961482c dev→prod, front-pose-posture-20261114 04:05:01UTC 적용. 운영컨테이너/포즈자세번들/pose-20-v2 HTTP200·WebP·SHA확인. 주요페이지·헬스정상,API등다른컨테이너유지. 54/54·타입·WebKit통과,docs기존참조누락실패.
- 이전이미지/설정은 /Users/ethan/crefans-recovery/20261114/front-pose-posture-20261114 SHA/OCI/15blobs검증후서버사본·임시정리. 증거 .local/pose-posture/{production.json,ship.log,verification.json}. 대기화면은Seedream시안만제작,하트게임실구현없음.

## 2026-11-14 포즈 자세 필터 검증 / 대기 시안 완료
- 앉기9/서기21,앉기기본,포즈탭만버튼표시. 필터전환검색·페이지초기화/기존프롬프트선택보존·다른포즈선택시교체. 기존대화스냅의서있는썸네일불일치를앉은벤치그림 pose-20-v2로수정,프롬프트유지.
- 단위54/54·타입0·WebKit모바일필터/검색/선택유지/타탭숨김통과,30프리셋누락중복없음. docs기존형제참조누락실패. .local/pose-posture/{verification.json,unit-final.log,types-final.log,browser.log,sitting.png,standing.png}, design/pose-posture-20261114/manifest.json. 운영배포예정.
- Seedream실API2회HTTP200:대기UX시안1장1024×1536 /Users/ethan/Downloads/crefans-ai-waiting-concept.png(하트터치게임),앉은대화썸네일1장. 두이미지직접시각검토. 대기게임은시안만제작·제품미구현.

## 2026-11-14 포즈 앉기·서기 필터 / 생성대기 시안 진행
- 포즈탭에컴팩트앉기·서기버튼,앉기기본·9종/서기21종. 필터전환은검색·페이지초기화,기존선택과타카테고리프롬프트보존. 검색은선택자세안에서수행. 합격:30항목누락중복없음/필터·페이지·검색·선택누적/모바일UI.
- 사용자시댄스이미지요청은기존이미지모델Seedream으로대기화면시안1장제작으로해석. 하트터치미니게임+진행안내콘셉트,시안만제작하고대기UI실구현은별도.

## 2026-11-14 포즈·표정·구도 운영 배포 완료
- a1cb094 dev→prod, front-preset-expansion-20261114 03:52:18UTC 운영교체. 포즈30/표정16/구도9,신규12에셋HTTP200/WebP/SHA전부일치. 주요서비스/헬스/정적이미지검사통과,다른컨테이너유지.
- 단위52/52·타입·WebKit모바일검증통과;문서검사기존참조누락실패. Seedream16회HTTP200은썸네일생성검증이며사용자사진보정실생성과구분. 증거 .local/preset-expansion/{verification.json,ship.log,public-assets.json}, design/preset-expansion-20261114/manifest.json.
- 복구 /Users/ethan/crefans-recovery/20261114/front-preset-expansion-20261114 SHA/OCI태그·설정·15blobs검증후서버이전태그/임시정리. 로컬공간부족은미사용빌드캐시및Docker이미지·SHA확인된과거전송압축10개(2.74GB)만정리해해소,복구본/이미지/볼륨보존. 작업트리의기존미커밋시안은원래worktree에보존.

## 2026-11-14 포즈·표정·구도 확장 검증 완료
- 포즈6(뒤돌아보기/다리넓혀서기/양팔머리위/의자거꾸로/다리꼬아앉기/한쪽무릎),표정3(도도/자신감미소/턱들기),구도3(뒤45도/측면전신/어깨중심) 추가. 기존3×2·검색·누적선택·무표정기본유지.
- Seedream16회HTTP200(12+의미보정4),최종12개384WebP·컨택트시트눈검사. tests/studio-ai-photo{,-binding}.test.cjs 52/52,typecheck0,WebKit모바일3종검색/선택누적/이미지/페이지통과. check:docs는기존형제서버참조누락실패. 실사용자사진편집재호출없음.
- 근거 design/preset-expansion-20261114/manifest.json 및 .local/preset-expansion/{verification.json,unit-final.log,types-final.log,browser-final.log,contact.png,mobile-*.png}. 운영배포예정.

## 2026-11-14 포즈·표정·구도 확장 진행
- 요청범위3카테고리: 포즈6/표정3/구도3 추가. 기존 항목·무표정기본·3×2페이징·검색·카테고리누적 유지. 기존Seedream코없는라벤더캐릭터로신규12썸네일생성. 의상/메이크업/생성서버변경없음.
- 합격:12실생성·시각의미일치/전체이미지매핑/검색선택·복합프롬프트·페이징/타입·회귀/운영에셋SHA·서비스상태. 실제사용자사진편집품질은별도검증.

## 2026-11-14 표정 캐릭터 운영 배포 완료
- 프론트682dd83 dev→prod, front-expression-mascot-20261114 03:12:31UTC 운영적용. Seedream5.5 최종표정13종384WebP(총71,156bytes). 무표정기본·프리셋프롬프트/검색/3×2페이징유지.
- 단위51/51·타입·WebKit모바일검사통과, 최종13개운영HTTP200/image-webp/SHA일치. 기존docs누락실패유지. 실제Seedream18호출성공은썸네일생성검증이며사용자사진편집재시험과구분. manifest에최종프롬프트/요청ID/SHA.
- 직전front-optional-region이미지·설정은 `/Users/ethan/crefans-recovery/20261114/front-expression-mascot-20261114` 외부보관·SHA/OCI검증후서버사본·배포임시정리. 로컬브라우저가자동수정한next-env경로는원복후배포. 서버/API/DB변경없음. 근거 `.local/expression-mascot/{ship.log,public-assets.json,verification.json}` 및 design/expression-mascot-20261114/manifest.json.

## 2026-11-14 표정 캐릭터 13종 검증 완료
- Seedream5.5 실생성18회 모두HTTP200:13종+눈/표정일관성보정5종. 최종무표정·미소·눈웃음·편안함·놀람·윙크·웃기·차분함·반가움·수줍음·힘뺀미소·장난표정13개,384WebP. 전체컨택트시트눈검사완료(코없음/복숭아얼굴/라벤더어깨). manifest에프롬프트·실요청ID·생성시각·SHA보존.
- 단위51/51·타입0·WebKit iPhone13 로딩/검색선택통과. 최종에셋교체후단위·브라우저재검사. docs는기존형제소스누락실패. 기존13요청문·무표정기본·3×2/검색유지. 근거 design/expression-mascot-20261114/manifest.json 및 `.local/expression-mascot/`. 프론트만운영배포예정.

## 2026-11-14 표정 시드림 캐릭터 생성·적용 진행
- 사용자요청: 표정프리셋도Seedream생성후운영배포. 기존13표정/무표정기본/선택프롬프트유지. 승인된코없는복숭아색얼굴·밝은라벤더옷클로즈업을참조하여13장생성,384WebP로교체. 합격:13장실생성/표정의미·스타일눈검사/매핑·검색·선택테스트/운영에셋SHA. UI용썸네일이며사용자편집참조로추가하지않음.

## 2026-11-14 옷 세부 지정 운영 배포 완료
- 서버 f9bffd8 / 프론트77fab97 dev통합→prod승격. 별도콩한도운영변경1379870/99fb8be 보존통합후서버40/40·프론트58/58·빌드/타입재통과. API/worker optional-region-20261114, front front-optional-region-20261114 (02:36:18UTC).
- 운영서버4파일SHA일치, 실제런타임의무가이드/가이드/복합3경로참조번호검사통과(공급사·DB대역,실생성없음). 프론트번들스위치/조건부마스크확인,3서비스실행/restarts0·HTTP/권한검사통과. 브라우저실생성미실행,문서검사기존참조누락유지.
- 프론트1차빌드후맥C.UTF-8로케일해시명령실패(운영전송전);LC_ALL=C로같은이미지재개성공. 직전서버bean-cap/프론트front-bean-cap 이미지·설정은외부복구 optional-region-api-20261114/front-optional-region-20261114 SHA·OCI검증후서버사본/임시자료정리. 외부보관본삭제없음. 증거 `.local/optional-clothing-region/deployment.json` 및실행로그.

## 2026-11-14 옷 세부 지정 구현·검증 완료 (미배포)
- 기본OFF/원본+의상참조, ON칠하기필수, OFF전환시기존스트로크전송제외 구현. 새사진/계속보정은OFF로초기화. 의상참조는가이드없으면2번부터/있으면3번부터. 표시/안전검사유지.
- 프론트51/51·타입0, 서버빌드0·격리DB/공급사대역40/40 통과. 잘못된빈마스크거절과ON미칠하기차단 포함. 최초서버검사는샌드박스로로컬DB접속실패→허용환경재실행통과; 프론트새테스트의메이드기대ID수정후통과. check:docs는기존형제저장소참조누락으로실패. 코드 diff검사통과, 실공급자/운영/시각검증미실행. 증거 `.local/optional-clothing-region/verification.json` 및로그.
- 다음: 운영반영 시 서버를먼저배포하고프론트배포(구형서버는무마스크거절).

## 2026-11-14 옷 세부 지정 선택화 진행
- 기본OFF: 원본+의상참조만 전송. ON: 영역도구 표시·칠하기필수·분홍가이드 추가. OFF 전환 시 기존칠하기를 전송하지않음. 참조번호는 가이드유무별2/3번부터. 합격: 기본무마스크/ON빈영역거절/ON칠하기전송/OFF재전송제외/서버참조순서·기존검사회귀.

## 2026-11-14 의상6자리해시ID 운영 완료
- 서버3821e07·프론트5419698 dev→prod, API/worker `crefans-api:costume-hash-20261114`, 프론트 `crefans-front:front-costume-hash-20261114`. 라피313a28 포함40고정ID. 운영서버40정규ID/40별칭/40동일파일/40혼합중복거절·프론트번들40해시확인. 기존표시/에셋/생성검사유지.
- 서버39/39·프론트50/50·빌드/타입통과, 전체문서검사는 기존참조누락으로실패. 실공급자재호출없음. 근거 서버 `docs/costume-hash-ids-20261114.json`, 양리포 `.local/costume-hash/`.
- 외부복구 costume-hash-api-20261114(73blobs)/front-costume-hash-20261114(15blobs) SHA/OCI/설정검증후서버직전태그·임시자료정리. 프론트빌드전1시간지난미사용빌드캐시12.96GB정리(이미지/컨테이너/볼륨/복구본보존). 추가요구대기.

## 2026-11-14 의상6자리해시ID 검증 완료
- 라피ID313a28,40종모두고유6자리. 서버빌드0·격리DB/공급사대역39/39·프론트단위/전송50/50·타입0. 프론트/서버40매핑과에셋bytes일치. 이전ID/새ID동일이미지·혼합중복/미등록/경로/프로토타입키거절 검사. 증거 양리포 `.local/costume-hash/`, 서버catalog-check.json. 실제공급사재호출없음. 서버먼저배포예정.

## 2026-11-14 의상6자리해시ID 전환 진행
- 사용자요청: nikke-rapi 등 의미있는 의상ID를 고정6자리SHA256앞부분으로 교체. 40종충돌없음. 프론트새ID전송, 서버명시매핑으로기존에셋읽기. 이전ID는기존열린화면호환을위해정규화후중복검사. 화면명·이미지·프롬프트·공급사안전검사변경없음.
- 합격:40고유6자리ID/프론트서버매핑일치/기존에셋bytes동일/이전ID정규화/혼합중복·미등록ID거절/기존회귀. 서버먼저배포후프론트반영예정.

## 2026-11-14 구도 캐릭터 운영 완료
- sourceb6202c5 dev→prod, `crefans-front:front-camera-mascot-20261114`, 01:56:51UTC 배포. 승인시안5개+눈높이정면 총6구도WebP 운영HTTP200/Content-Type/SHA일치. 단위48/48·타입·WebKit 모바일로딩/검색선택통과. 기존문서참조누락으로check:docs실패.
- 증거 `.local/camera-mascot/verification.json`, public-assets.json,ship.log,mobile.png. 복구 `/Users/ethan/crefans-recovery/20261114/front-camera-mascot-20261114` SHA/OCI/설정검증후서버직전이미지·임시자료정리. 프롬프트/생성로직/서버변경없음.

## 2026-11-14 구도 캐릭터 검증 완료
- 승인5시안+눈높이정면6WebP 매핑/384decode,단위48/48·타입0·WebKit iPhone13 로딩/검색/선택유지 통과. 증거 `.local/camera-mascot/` unit/types/browser로그와mobile.png, `design/camera-mascot-20261114/manifest.json` 원본/자산SHA. check:docs 종료1 기존 서버참조누락. 운영배포예정.

## 2026-11-14 구도 캐릭터 승인안 적용 진행
- 승인5시안+기존캐릭터정면서기를 구도6항목에 매핑. 기존명칭/프롬프트/검색/선택 동작 보존. 384WebP·contain으로 표시하며 UI썸네일만 교체. 합격:6파일정상decode/명칭일치·모바일로딩/검색선택·기존회귀. 추가이미지생성 없음.

## 2026-11-14 구도 프리셋 Seedream 시안5종
- 사용자 요청에 따라 포즈캐릭터 정면서기 원본을 참조, 클로즈업/상반신/전신/하이앵글/로우앵글5장 생성. Seedream5.5 각HTTP200,1024×1024PNG. 직접열람으로 코없는라벤더캐릭터와 크롭/카메라높이 차이 확인. 시안만 제작, 운영교체/배포없음.
- 결과 `/Users/ethan/Downloads/crefans-camera-{1-closeup,2-half,3-full,4-high,5-low}.png`. 프롬프트·모델·요청ID·시간·SHA 증거 `.local/seedream-camera-five/*.json`, 실행 generate.py.

## 2026-11-14 캐릭터 포즈·프리셋 검색 운영 완료
- source025f6b5 dev→prod, `crefans-front:front-pose-mascot-search-20261114`, 배포01:40:21UTC. 24포즈WebP 운영HTTP200/Content-Type/SHA일치. 주요페이지/헬스/정적자산 정상, API·worker·admin 등 다른컨테이너 유지.
- 단위48/48·타입·계층·WebKit 모바일검색/24이미지 확인. 문서검사는 기존참조누락으로실패. 증거 `.local/pose-mascot-search/verification.json`, public-assets.json,ship.log 및 모바일스크린샷.
- 외부복구 `/Users/ethan/crefans-recovery/20261114/front-pose-mascot-search-20261114` SHA/OCI/설정검증 후 서버직전이미지·임시자료정리. 생성이미지는프리셋썸네일전용, 기존시드림사진보정·의상참조 로직변경없음.

## 2026-11-14 라벤더 캐릭터 포즈24종·프리셋 검색 검증 완료
- 사용자 승인 코없는 얼굴·미소·밝은라벤더 캐릭터로 기존24포즈 교체. Seedream5.5 실생성23장 HTTP200 + 쪼그려앉기 승인본 재사용. 전체24이미지 시각검토,384WebP변환. 소스/프롬프트/해시 `design/pose-mascot-20261114/manifest.json`. UI 썸네일이며 실제 인물사진 보정요청에 캐릭터를 첨부하지 않음.
- 카테고리 아래 검색창, 현재탭 이름/요청키워드 필터, 의상은 작품명/이름/설명으로 전체카테고리 검색. 입력시첫페이지, 탭/모드변경시검색초기화, 선택·마스크·커스텀보존. 3×2/순환페이징 유지, 빈결과안내/지우기/성별필터 반영.
- 합격/검증: 단위48/48, typecheck0, layers453파일0, WebKit iPhone13에서24이미지로딩/검색·선택유지/빈결과/의상작품명/가로넘침없음 통과. 증거 `.local/pose-mascot-search/` unit/types/layers/browser로그와 모바일스크린샷,contact.png. 서버 변경없음. check:docs 종료1(기존 서버 문서/소스 참조누락). 운영배포예정.

## 2026-11-14 표정·포즈·구도 심플 도식 운영 완료
- source `ba59e0d`, 이미지 `crefans-front:front-simple-presets-20261114`, 배포2026-11-14 00:59:49UTC. 표정13·포즈24·구도6종 교체, 운영43SVG HTTP200/Content-Type/SHA-256 모두 로컬과 일치. 주요경로·헬스·정적자산 정상, 다른서비스 컨테이너 유지.
- 단위46/46·타입·계층·WebKit 모바일검사 통과. 문서검사는 기존 서버 참조 누락으로 실패. 실공급자 생성 미실행. 증거 `.local/simple-preset-illustrations/verification.json`, `public-assets.json`, `ship.log`, 모바일 스크린샷.
- 복구본 `/Users/ethan/crefans-recovery/20261114/front-simple-presets-20261114` SHA/OCI15blobs/설정 검증 후 서버 이전 이미지·임시자료 정리 완료(01:00:11UTC).

## 2026-11-14 표정·포즈·구도 심플 도식 검증 완료
- 실사 썸네일을 표정13·포즈24·구도6종 SVG로 교체. 공통 색상/선과 성별 중립 인물, 표정은 얼굴·포즈는 전신·구도는 카메라 높이와 촬영 프레임으로 표시한다. 생성기 `scripts/generate-ai-preset-illustrations.cjs`, 자산 `public/brand/ai-photo/pictograms/`, 매핑 `lib/crefans/ai-photo-presets.ts`. 실제 생성 프롬프트·성별·누적 선택·3×2 페이징 유지. 도식 카드 contain 적용, 실사 예시 안내 숨김.
- 합격 조건/확인: 43개 SVG 모두384×384·정상 디코딩·다른분류 WebP 유지, WebKit iPhone13 모든 페이지 로딩·선택·카테고리간 유지 통과. 단위46/46, typecheck, check:layers(453파일), diff 통과. 직접 검토한 모바일 표정/포즈/구도 스크린샷과 명령 로그는 `.local/simple-preset-illustrations/`. AI 공급사 실제 생성은 미실행(생성 로직 변경 없음).
- check:docs 종료1: 기존 서버 founding-badge/이벤트/backup-alerts 등 참조 누락. 기능 검사 통과와 구분. 배포 전 상태.

## 2026-11-14 프리셋 카테고리 누적 선택 운영 완료
- `crefans-front:front-preset-preserve-20261114`, source80531e5. 다른카테고리선택/탭전환시기존프리셋·마스크유지,같은카테고리만교체/토글해제. 옷+메이크업+표정+포즈+배경복합요청확인. 코스어만Seedream분기유지,서버변경없음.
- 변경전회귀2실패→47/47통과·타입/계층·WebKit iPhone13왕복선택/부분해제통과. 실이미지생성미실행. check:docs 종료1(서버founding-badge/이벤트/backup-alerts등누락참조),이번기능검증통과와구분.
- 배포완료2026-11-13 23:46:37UTC. 주요HTTP/헬스/정적자산확인,외부복구 `/Users/ethan/crefans-recovery/20261114/front-preset-preserve-20261114` SHA/OCI15blobs/설정검증후서버직전이미지·임시자료정리. 증거 `.local/ai-preset-category-preserve-20261114/verification.json`, before/unit/types/layers/browser/docs/ship.log, mobile.png.

## 2026-11-14 프리셋 누적 선택 검증 완료
- 변경전회귀2건실패재현,수정후47/47·tsc·계층453파일·diff종료0. WebKit iPhone13에서의상+메이크업선택후탭왕복유지,메이크업재클릭해제시의상유지확인. 서버복합API변경없음. 증거 .local/ai-preset-category-preserve-20261114/{before,unit,types,layers,browser}.log 및 mobile.png.

## 2026-11-14 프리셋 카테고리 간 선택 유지 수정 진행
- 원인: changeKind가전체선택·마스크삭제,applyPresets가slice(-1)로마지막1개만유지. 최신요청에따라다른카테고리누적/같은카테고리교체·토글로변경. 마스크/커스텀/코스어모드분기유지. 합격:의상+메이크업복합전송/부분해제/마스크유지/2000자상한/기존기능. 먼저변경테스트2개가구현전실패하는것확인.

## 2026-11-14 코스어 전용 Seedream 프론트 운영 완료
- `crefans-front:front-seedream-cosplay-mode-20261114`, sourcecb78316. 현재탭mode전달,코스어만Seedream5.5/일반GPT image2. 서버81d4cf9동시반영. 47/47·타입/계층·운영번들탭분기/multipart필드검증통과. 전체사용자브라우저실생성미실행; 서버실제키/코드입출력검사+Seedream합성샘플성공21.655초.
- 완료2026-11-13 23:38:25UTC,주요HTTP/헬스/정적자산배포검사통과. 외부복구 `/Users/ethan/crefans-recovery/20261114/front-seedream-cosplay-mode-20261114` SHA/OCI15blobs/설정검증후서버직전이미지·임시자료정리. 증거 `.local/seedream-cosplay-mode-20261114/verification.json`, ship.log,bundle.log,unit/types/layers.log.
- 주의: Seedream원신진참조는저작권정책거절실측,서버정책안내처리. 모든의상생성보장하지않음. 기존안전검사유지,샘플워터마크true유지.

## 2026-11-14 코스어 전용 Seedream 프론트 검증 완료
- mode=cosplay/general을현재탭에서별도전달. 일반모드에서의상style이cosplay로남아도mode=general. 단위47/47·tsc·계층453파일 종료0. 증거 .local/seedream-cosplay-mode-20261114/{unit,types,layers}.log. 서버배포후프론트배포예정.

## 2026-11-14 코스어 전용 Seedream 모드 전달 진행
- 선택한탭을 mode=cosplay/general로전달, style과분리. 일반탭으로돌아가도의상때문에style=cosplay가남는경우일반모델유지. 합격:탭별mode·multipart전달·기존47검사·타입/계층. 서버먼저배포후프론트전환.

## 2026-11-14 블루 아카이브 프론트 운영 완료
- `crefans-front:front-bluearchive-costumes-20261114`, sourcee1a7403. 시로코/호시노/유우카/아리스4종·공식로고 추가, 원신과스와이프수정보존. 단위47/47·타입/계층·WebKit카드로딩/선택·운영신규5파일HTTP200/SHA일치. 실제AI생성품질미검증.
- 배포완료2026-11-13 22:56:04UTC. 외부복구본 `/Users/ethan/crefans-recovery/20261114/front-bluearchive-costumes-20261114` SHA/OCI15blobs/설정검증후서버직전이미지·임시자료정리. 증거 `.local/bluearchive-costumes-20261114/verification.json`, ship.log, public-assets.json, browser.log/mobile.png. 프롬프트 `design/bluearchive-costumes-20261114/prompts.json`.

## 2026-11-14 프리셋 아이폰 스와이프 수정 운영 배포
- 사용자 승인 "지금 배포". 맥북 여유 5.4GB로 ship-image가 빌드 전 중단(8GB 필요) → 사용자 승인으로 저장소 .local의 지난 배포 전송 파일 31개(11-08~11-14, 약 8.2GB) 삭제, 최신 1개(cosplay-pink-hearts) 유지. 목록 `.local/preset-swipe-20261114/deleted-tarballs.txt`. 복구 저장소는 건드리지 않음.
- 1차 배포(07:45 KST, abf0289 → `crefans-front:front-preset-swipe-20261114`)는 직전에 다른 세션이 올린 원신 의상(00c1da6)을 빠뜨린 채 나감. 스크립트 경고(HEAD≠origin/prod)를 확인하고 즉시 origin/prod 24dc49f(스와이프 수정+원신 포함)로 다시 빌드해 07:48 KST `crefans-front:front-preset-swipe-genshin-20261114` 배포. 원신 의상이 프론트에서 빠진 시간 약 2분 13초.
- 확인: 운영 .env FRONTEND_IMAGE와 실행 컨테이너가 새 이미지, 프리셋 페이지 청크에 passive:false touchmove 포함, 원신 문자열 포함. 이전 이미지 2개는 `crefans-recovery/20261114/front-preset-swipe-20261114`(원신 이미지), `.../front-preset-swipe-genshin-20261114`(1차 이미지)에 검증 보관.
- 교훈: 배포 직전 origin/prod를 다시 가져와 빌드 원본이 prod 최신과 같은지 확인한다(ship 스크립트는 경고만 하고 진행함).
- 미검증: 실제 아이폰 사파리 스와이프(사용자 확인 필요).

## 2026-11-14 블루 아카이브 프론트 검증 완료
- 단위47/47, tsc/layers(453파일)/diff 종료0, WebKit iPhone13에서4카드 이미지decode·선택통과. 공식출처 https://bluearchive.jp/character (확인2026-11-14). 이미지젠프롬프트 design/bluearchive-costumes-20261114/prompts.json, 증거 .local/bluearchive-costumes-20261114. 실제AI생성품질미검증.

## 2026-11-14 블루 아카이브 의상 진행
- 시로코/호시노/유우카/아리스 기본교복4종,가발/헤일로/가방/신발포함. 공식로고+이미지젠4장512pxWebP. 프론트40종/9분류,서버허용ID40종. 합격:카드로딩/선택/참조파일SHA동일/공급사대역첨부/기존검사유지. 실제생성품질미검증.

## 2026-11-14 원신 카테고리 운영 완료
- 프론트 `crefans-front:front-genshin-costumes-20261114` source00c1da6,API/worker `crefans-api:genshin-costumes-20261114` source8860f49. 원신4종·공식로고·512px생성참조4장. 통합프론트47/47·타입/레이어·WebKit카드로딩선택,서버30/30·빌드·운영6파일SHA/프론트공개5파일SHA동일. 실제AI보정품질미검증. 동시스와이프수정abf0289보존통합.
- 프론트완료2026-11-13 22:44:59 UTC,HTTP주요경로200/redirect301. 외부복구본 `/Users/ethan/crefans-recovery/20261114/front-genshin-costumes-20261114` SHA·OCI15blobs검증후서버직전이미지/임시자료정리. API복구본genshin-costumes-api-20261114도57blobs검증/정리완료. 로컬Docker미사용1시간빌드캐시16.67GB정리(이미지/볼륨보존). 증거 `.local/genshin-costumes-20261114/verification.json`, `ship.log`, `browser.json`; 프롬프트 `design/genshin-costumes-20261114/prompts.json`.

## 2026-11-14 AI 사진 편집 프리셋 아이폰 스와이프 수정 (미배포)
- 사용자 제보: 아이폰에서 프리셋·의상 목록이 버튼으로는 넘어가는데 가로 스와이프로는 안 넘어감.
- 원인: iOS 사파리는 touch-action:pan-y 영역에서도 손가락이 조금 위아래로 흔들린 가로 드래그를 세로 스크롤로 시작하고 pointercancel을 보냄(WebKit bug 203335, W3C pointer events 논의 2019). 기존 `AiPresetPager`는 pointercancel에서 제스처를 버림.
- 수정: `AiPresetPager`에 passive:false touchmove 리스너. 첫 움직임이 가로 우세면 그 터치의 touchmove를 preventDefault(네이티브 스크롤 시작 차단), 세로 우세·두 손가락·한 페이지(disabled)는 건드리지 않음. 포인터 기반 페이지 넘김 로직은 그대로. 프리셋과 코스프레 의상 목록이 같은 컴포넌트를 씀.
- 검증: 단위 테스트 1건 추가(가로·대각 가로 차단, 세로·핀치·비활성 미차단), preventDefault 제거 시 실패 확인. AI 사진 테스트 46/46, 전체 635 통과/16 실패(기존 기준선과 같음), tsc 통과. 목업 화면(모바일 375px, Chromium)에서 실제 DOM 터치 이벤트로 가로만 차단되는 것과 드래그로 1/4→2/4 넘어가는 것을 확인.
- 미검증: 실제 아이폰 사파리. 이 맥에 iOS 시뮬레이터 런타임이 없고 디스크 여유(약 6.7GB)로 설치 불가. 배포 후 실기기 확인 필요.

## 2026-11-14 원신 프론트 검증 완료
- 기능46/46·타입·레이어 통과,WebKit390×844 원신로고/4카드 로딩·선택 확인. 새4종프론트/서버참조SHA동일. 공식캐릭터페이지/공식번들로고확인2026-11-14,프롬프트 `design/genshin-costumes-20261114/prompts.json`. 실제사용자사진생성품질미검증. 다음서버확인후프론트배포. 증거 `.local/genshin-costumes-20261114/`.

## 2026-11-14 원신 의상 카테고리 진행
- 원신4종(라이덴쇼군/진/종려/다이루크),공식사이트로고와 이미지젠 참조사진512pxWebP. 프론트36종/8분류,서버허용ID36종/동일파일연결. 합격:선택/짧은참조요청/파일SHA동일/공급사대역첨부/기존검사유지. 실제생성품질미검증. 서버기존미커밋조사보존위해별도worktree사용.

## 2026-11-14 분홍 하트 코스어 탭 운영 완료
- 운영 `crefans-front:front-cosplay-pink-hearts-20261114`,source `a58cc9faa759dd159fb524f35b79bd208d0973ff`. 분홍#e00078/흰글씨·SVG하트12개지속이동. 타입/WebKit색·하트수·움직임·모션감소·비선택제거 통과. 실기기미검증.
- 최초배포 로컬공간8199806976<8589934592 중단,종료한검증서버 `.next-e2e/cache`786344041bytes제거후재시도0. 완료2026-11-13 22:26:22 UTC,feed/landing/terms/health/static/image200·redirect301. 복구본 `/Users/ethan/crefans-recovery/20261114/front-cosplay-pink-hearts-20261114` SHA·OCI15blobs·설정검증후서버이전이미지/임시자료정리. 완료로컬배포임시압축본7개검증후정리,외부복구본보존. 증거 `.local/cosplay-pink-hearts-20261114/verification.json`, `browser.json`, `ship-retry.log`, `temp-cleanup.json`, `cache-cleanup.json`.

## 2026-11-14 분홍 하트 탭 검증 완료
- 타입0·diff통과,WebKit390×844 실제분홍rgb224,0,120/흰색·하트12개·0.5초위치변화/infinite·reduced-motion정지·일반모드하트제거 확인. 화면육안확인. 기능로직변경없음. 증거 `.local/cosplay-pink-hearts-20261114/`. 다음운영배포.

## 2026-11-14 코스어 분홍 하트 탭 진행
- 선택배경 #e00078·흰글씨,별12개→SVG하트12개. 좌우이동/약한기울기,선택시에만표시,모션감소정지. 합격:실제색/하트수/시간별위치/모션감소/비선택제거,기능불변.

## 2026-11-14 원본 보관 안내 문구 삭제 운영 완료
- 운영 `crefans-front:front-remove-original-note-20261114`,source `19d4659af16eca9c102a915a08f852dee8e62930`. 문구/전용CSS삭제 단언·diff확인·운영빌드통과. 추가제품테스트없음.
- 2026-11-13 22:21:49 UTC 배포0,feed/landing/terms/health/static/image200·redirect301. 복구본 `/Users/ethan/crefans-recovery/20261114/front-remove-original-note-20261114` SHA·OCI15blobs·설정검증후서버이전이미지/임시자료정리. 증거 `.local/remove-original-note-20261114/verification.json`, `check.log`, `ship.log`.

## 2026-11-14 원본 보관 안내 문구 삭제
- 사용자 요청대로 결과 화면 문구와 전용CSS만 제거. 사진보존/두액션 동작불변. 합격:해당문구/스타일참조없음,diff확인. 단순문구삭제로 추가제품테스트없음. 다음운영배포.

## 2026-11-14 결과 액션2개 운영 완료
- 운영 `crefans-front:front-result-two-actions-20261114`,source `2a843666591dea8146c248e6fd897932762ecbb5`. 계속보정/사진결정 두버튼동일너비한줄,재생성/개별이미지편집제거. 기능46/46·타입·WebKit배치/편집전환 통과. 실제생성미검증.
- 2026-11-13 22:18:49 UTC 배포0,feed/landing/terms/health/static/image200·redirect301. 복구본 `/Users/ethan/crefans-recovery/20261114/front-result-two-actions-20261114` SHA·OCI15blobs·설정검증후서버이전이미지/임시자료정리. 로컬완료배포임시압축본8개만로그/SHA/이미지확인후정리,외부복구본보존. 증거 `.local/result-two-actions-20261114/verification.json`, `browser.json`, `ship.log`, `temp-cleanup.json`.

## 2026-11-14 결과 액션2개 검증 완료
- 관련46/46·타입0·diff검사 통과. WebKit390×844 두버튼각175×46 동일행,계속보정 편집전환 확인. 대역생성/실제생성미실행. 증거 `.local/result-two-actions-20261114/`. 다음운영배포.

## 2026-11-14 결과 액션2개 진행
- 사용자확정:계속 보정/사진 결정 한줄2개. 계속보정=선택결과로편집,사진결정=기존게시물추가. 재생성/개별편집 제거. 합격:2액션/동일행/현재결과편집/추가동작/실패시결과보존. 기존상단설정수정은 유지.

## 2026-11-13 성별 원본 유지 버튼 제거 운영 완료
- 운영 `crefans-front:front-gender-remove-original-20261113`,source `6e8222ed59a590cd56ec7fd266b5515b3f4615ba`. 성별UI 여성/남성만표시. 관련45/45·타입통과. 최초미선택내부원본유지,신체중앙원본유지불변. 별도브라우저/실생성미실행.
- 13:58:15 UTC 배포0,feed/landing/terms/health/static/image200·redirect301. 외부복구본 `/Users/ethan/crefans-recovery/20261113/front-gender-remove-original-20261113` SHA·OCI15blobs·설정검증후서버이전이미지/임시자료정리. 로컬완료배포임시압축본4개만로그/SHA/이미지확인후정리,외부복구본보존. 증거 `.local/gender-remove-original-20261113/verification.json`, `ship.log`, `temp-cleanup.json`.

## 2026-11-13 성별 버튼 제거 검증 완료
- 관련 기능45/45·타입0·diff검사 통과. 성별그룹 여성/남성2개만 렌더링/초기임의선택없음 검증. 단순UI제거로 별도브라우저/실생성검사 없음. 증거 `.local/gender-remove-original-20261113/`. 다음 운영 배포.

## 2026-11-13 성별 원본 유지 버튼 제거 진행
- 사용자 명시 요청대로 성별 선택에서 원본 유지 버튼만 제거. 여성/남성2개 표시. 최초 미선택은 내부 original 유지(임의성별변경/추론 없음). 신체슬라이더 중앙의 원본유지는 별개로 유지. 합격:2버튼만표시,선택/생성계약회귀검사.

## 2026-11-13 남성 신체 보정4종 운영 완료
- 운영 `crefans-front:front-male-body-presets-20261113`,source `434018d1f5e78553bd6833a5f3a2a61ab0adaf9e`. 남성 상체/하체근육·어깨너비·키비율4종5단계,내장이미지젠4장384pxWebP,프롬프트design기록. 기능44/44·타입·레이어·WebKit사진로딩/선택/성별초기화 통과. 실제사용자사진생성품질/실기기 미검증.
- 13:54:19 UTC 배포0,feed/landing/terms/health/static/image200·redirect301. 외부복구본 `/Users/ethan/crefans-recovery/20261113/front-male-body-presets-20261113` SHA·OCI15blobs·설정 검증 후 서버이전이미지/임시자료정리. 로컬완료배포임시압축본4개만로그/SHA/이미지확인후정리,외부복구본보존. 증거 `.local/male-body-presets-20261113/verification.json`, `browser.json`, `ship.log`, `temp-cleanup.json`.

## 2026-11-13 남성 신체 보정4종 검증 완료
- 기능44/44,타입0,레이어453개 통과. WebKit390×844 남성4컨트롤/4사진 로딩·카드선택→슬라이더1·성별전환초기화 통과,화면 육안확인. 4개 이미지384×384 WebP,이미지젠내장모드 개별생성. 실제 사용자사진 보정품질/실기기 미검증. 증거 `.local/male-body-presets-20261113/`. 다음 운영 배포.

## 2026-11-13 남성 신체 보정4종 진행
- 합의:상체 근육·하체 근육·어깨 너비·키 비율,각5단계(중앙원본). 기존 단일 선택 유지. 남성 명시선택 시 전용4개 사진/컨트롤,여성·원본 유지 기존. 성별 전환 시 숨겨진 신체선택 해제. 이미지젠4회 생성 후384px WebP로프로젝트 저장.
- 합격:4종사진/남성컨트롤/양방향문구/중앙해제/단일선택/성별전환/기존여성흐름,자동안전검사우회없음. 실제사진보정품질은별도. 프롬프트 `design/male-body-presets-20261113/prompts.json`.

## 2026-11-13 카드 보기 단일화 운영 완료
- 운영 `crefans-front:front-wardrobe-card-only-20261113`,source `8f8ce1212f9508aa3a74ac5afdb745fe3f6aee9c`. 카드만 유지,보기 메뉴/네 대체 형식 제거. 기능42/42·타입·레이어·WebKit/Chromium3열2행/스와이프/선택 보존 통과. 실생성/실기기 미검증.
- 13:42:31 UTC 배포0,feed/landing/terms/health/static/image200·redirect301. 외부복구본 `/Users/ethan/crefans-recovery/20261113/front-wardrobe-card-only-20261113` SHA·OCI15blobs·설정 검증 후 서버 이전이미지/임시자료 정리. 로컬 완료 배포 임시압축본6개는SHA/로그/이미지 확인 후 제거,외부복구본 보존. 증거 `.local/wardrobe-card-only-20261113/verification.json`, `browser.json`, `ship.log`, `temp-cleanup.json`.

## 2026-11-13 의상 카드 단일화 검증 완료
- 관련 기능42/42,타입0,레이어453개,WebKit390×844/Chromium1280×900 카드6개3열2행·한페이지 드래그·순환·선택 보존 통과. 보기 메뉴 없음. 실제 생성/실기기 미검증. 증거 `.local/wardrobe-card-only-20261113/`. 다음 운영 배포.

## 2026-11-13 의상 카드 보기 단일화 진행
- 보기 선택 메뉴와 목록/의상 크게/모아보기/입력 우선 구현 제거. 합격: 카드3열2행·6개·스와이프/순환/선택 보존,7개 카테고리와 입력/마스크 유지. 성별 추정 관련 미합의 변경은 하지 않음.

## 2026-11-13 메이크업 성별 필터 운영 완료
- 운영 `crefans-front:front-makeup-gender-20261113`, source `a5b6d5d07bf4741b0a08d79ce95d4b687615f233`. 메이크업은 남성/여성 각각6개만 표시. 기능43/43·타입·레이어·모바일 WebKit 이미지 로딩 통과. 실생성/실기기 미검증.
- 13:37:20 UTC 배포0; feed/landing/terms/health/static/image200,redirect301. 외부복구본 `/Users/ethan/crefans-recovery/20261113/front-makeup-gender-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전이미지/임시자료 정리. 로컬 완료 배포 임시압축본4개만 검증 후 제거,외부복구본 보존. 증거 `.local/makeup-gender-20261113/verification.json`, `browser.json`, `ship.log`, `temp-cleanup.json`.

## 2026-11-13 메이크업 성별 필터 검증 완료
- 기능43/43, TypeScript0, 레이어453개 통과. WebKit390×844 남성짝수/여성홀수 각6개 이미지 로딩 확인, 남성 화면 육안 확인. 사진 제작 prompt 메타데이터와 대조. 실제 생성/실기기 미실행. 증거 `.local/makeup-gender-20261113/`.

## 2026-11-13 메이크업 성별 필터 진행
- 합격 조건: 명시적 남성/여성 선택 시 해당 성별로 제작한 메이크업 사진6개만 표시, 원본 유지12개, 성별 변경 시 숨겨진 선택 해제/페이지 초기화/자동생성 없음. 표정 기존26개 변형 유지. 이번 범위는 제보한 메이크업이며 구도·포즈 사진 변형 추가는 포함하지 않음.

## 2026-11-13 코스어 프리셋 드래그 페이지 운영 완료
- 프론트 `crefans-front:front-costume-swipe-pages-20261113`, source `4024f3a149af00b8d303db60682e934b67a8df53`. 기본 코스어 의상도6개/3열2행 및 한페이지 가로 드래그·양끝 순환. 기능42/42·타입·WebKit/Chromium 포인터 검사 통과. 실기기 손가락/실생성 미검증.
- 최초 배포는 로컬 디스크8451903488<8589934592로 중단. 완료 로그/SHA/로컬Docker 이미지 확인 후 직전 배포 임시압축본3개822139150bytes만 정리(외부복구본 불변),재시도통과.13:28:56 UTC 배포0,feed/landing/terms/health/static/image200·redirect301.
- 복구본 `/Users/ethan/crefans-recovery/20261113/front-costume-swipe-pages-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 증거 `.local/costume-swipe-pages-20261113/verification.json`, `browser.json`, `ship-retry.log`, `temp-cleanup.json`.

## 2026-11-13 코스어 의상 스와이프 검증 완료
- 기능42/42·타입0. WebKit390×844/Chromium1280×900 기본 코스어6카드/3열2행,실제 포인터드래그1페이지,양끝 순환,선택 보존 통과. 일반/코스어 공용pager. 실기기 손가락/실제 생성 미실행. 다음 프론트 배포. 증거 `.local/costume-swipe-pages-20261113/`.

## 2026-11-13 코스어 프리셋 스와이프 보완 진행
- 일반 프리셋만 스와이프였고 기본 코스어 옷장은 예외였음. 코스어 카드/모아보기/입력우선에3열2행6개 페이지 및 좌우드래그 순환 적용,목록은6개 페이지. 의상 크게 단일 탐색 유지. 드래그 뒤 클릭 억제/세로스크롤은 기존공용pager사용.
- 합격:기본코스어에서6개→2개→6개 한페이지 순환,선택의상/입력 유지,드래그로 생성 없음. 검증후 운영 반영.

## 2026-11-13 코스어 기본 선택 운영 완료
- 프론트 `crefans-front:front-cosplay-default-20261113`, source `41787a396d5e40b6cee20c82541abbd053b5e014`. 최초 진입/게시물 추가 후 새 초안은 코스어·옷 기본,의상 자동 선택/생성 없음. 기능41/41·타입 통과.
- 13:23:30 UTC 배포0, feed/landing/terms/health/static/image200·redirect301. 외부 복구본 `/Users/ethan/crefans-recovery/20261113/front-cosplay-default-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 실기기/실생성 미검증. 증거 `.local/cosplay-default-20261113/verification.json`, `ship.log`.

## 2026-11-13 코스어 기본값 검증 완료
- 기능41/41·타입0. 최초 코스어/옷 선택·의상 미선택·자동 요청0 검사,새 초안 코스어 초기화와 기존 일반 편집 테스트 통과. 테스트 일반모드 조건은 명시적 일반/포즈 선택으로 설정. 실제 생성/브라우저 실기기 미실행. 다음 프론트 배포. 증거 `.local/cosplay-default-20261113/`.

## 2026-11-13 코스어 기본 선택 진행
- 최초 진입은 코스어/옷 기본. 게시물 추가 후 새 초안도 코스어/옷으로 초기화. 의상 자동 선택/생성 없음. 사용자가 전환한 모드는 편집 도중 보존,결과 이미지 재편집은 기존 일반 흐름 유지. 합격:기본 모드/옷장/별 표시,자동 요청0,일반 전환과 기존 생성 검사.

## 2026-11-13 코스어 진한 배경·12별 운영 완료
- 프론트 `crefans-front:front-cosplay-dark-stars-20261113`, source `6a6e6e4e73424b12d47eca70fc674c19bec043d2`. 선택 배경남색/흰글자,별4→12 지속이동. 타입·WebKit 색/별수/시간별위치/모션감소/비선택제거 확인.
- 13:11:59 UTC 배포0, feed/landing/terms/health/static/image200·redirect301. 복구본 `/Users/ethan/crefans-recovery/20261113/front-cosplay-dark-stars-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 실기기/실생성 미검증. 증거 `.local/cosplay-dark-stars-20261113/verification.json`, `browser.json`, `mobile.png`, `ship.log`.

## 2026-11-13 코스어 진한 배경·12별 검증 완료
- 타입0,WebKit390×844 computed색 #172554/white 및 별12,0.5초 위치변화/infinite,모션감소 none,비선택0 검증. 화면 육안 확인. 기능 로직 변경 없음,실기기/실생성 미검증. 다음 운영 배포. 증거 `.local/cosplay-dark-stars-20261113/`.

## 2026-11-13 코스어 진한 배경·별 확대 진행
- 사용자: 진한 배경/흰 글씨, 더 많은 별. 선택 배경 #172554/글자 #fff,별4→12개로 확대,서로 다른 높이/크기/속도. 기존 선택 조건과 reduced-motion 유지. 합격:선택색/별12/움직임/모션감소 확인 후 배포.

## 2026-11-13 사진 선택 문구 운영 완료
- 사진 바꾸기→사진 선택 단일 텍스트 변경, 클릭 동작 불변. 운영 `crefans-front:front-ai-photo-select-label-20261113`, source `d07e94073aa6a1a2b6afe81efd689a04a4d01b9a`. 문자열 단언/차이 검사 및 빌드 통과. 13:08:08 UTC 배포0, feed/landing/terms/health/static/image200·redirect301.
- 외부 복구본 `/Users/ethan/crefans-recovery/20261113/front-ai-photo-select-label-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 증거 `.local/ai-photo-select-label-20261113/verification.json`, `ship.log`.

## 2026-11-13 사진 선택 버튼 문구 변경
- 사용자 요청: AI 편집 원본 버튼 사진 바꾸기→사진 선택. 단일 텍스트 치환 확인, 클릭/선택 동작 불변. 코드 단언/차이 검사로 검증; 별도 제품 테스트 추가 없음. 다음 프론트 배포.

## 2026-11-13 코스어 첫 탭·별 효과 운영 완료
- 프론트 `crefans-front:front-cosplay-mode-stars-20261113`, source `832352041f3581e078a55aadb168634995bfcf85`. 코스어→일반 순서, 코스어 선택 중4별 지속 이동, reduced-motion정지. 기존 기본 일반 선택·기능 유지.
- 기능40/40·타입·WebKit390×844 순서/실제 위치 변화/infinite/비선택 제거/모션감소 확인. 13:05:11 UTC 배포0, feed/landing/terms/health/static/image200·redirect301. 실기기/실제 생성 미검증.
- 복구본 `/Users/ethan/crefans-recovery/20261113/front-cosplay-mode-stars-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 증거 `.local/cosplay-mode-stars-20261113/verification.json`, `browser.json`, `mobile.png`, `ship.log`.

## 2026-11-13 코스어 별 효과 로컬 검증 완료
- 기능40/40·타입0. WebKit390×844: 코스어→일반 순서, 선택시에만4별,0.5초 동안left -12→16.17px 및 infinite, reduced-motion animation none, 일반 전환시 별0 확인. 원래 기본 일반 선택 및 생성 동작 유지. 다음 운영 배포. 증거 `.local/cosplay-mode-stars-20261113/`.

## 2026-11-13 코스어 모드 첫 탭·별 애니메이션 진행
- 사용자: 코스어 모드 첫 번째, 선택 중 별이 지속 이동. 첫 버튼으로 재배치하고 선택 시에만 장식4별을 서로 다른 속도로 반복 이동. 원래 기본 일반 모드는 유지. 글자/포커스·클릭 영역 유지, reduced-motion 정지.
- 합격:DOM순서 코스어→일반,선택시에만 별,실제 transform/위치 시간 변화 및 infinite,모션 감소 정지·모드 전환 보존. 검증후 프론트 운영 반영.

## 2026-11-13 AI 프리셋 3×2 순환 페이지 운영 완료
- 프론트 `crefans-front:front-ai-preset-paging-20261113`, source `4f2c7b30e361d2be59d0bf42245fd6f2b4ce2eb5`. 일반 사진 프리셋6개/3열2행, 가로 드래그1페이지 및 양끝 순환, 버튼 대체 조작. 별도 의상 옷장 보기5종은 기존 유지.
- 기능40/40·타입0·계층453·WebKit/Chromium 배치/드래그/순환/선택 보존 확인. 13:01:11 UTC 배포0, feed/landing/terms/health/static/image200·redirect301. 실기기 터치/실제 생성 미검증.
- 복구본 `/Users/ethan/crefans-recovery/20261113/front-ai-preset-paging-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 증거 `.local/ai-preset-paging-20261113/verification.json`, `webkit.png`, `browser.json`, `ship.log`.

## 2026-11-13 AI 프리셋 순환 페이지 검증 완료
- 일반 사진 프리셋6개/3열2행, 가로 포인터드래그 한 번에 +/-1페이지, 양끝 순환 및 이전/다음 버튼. 드래그는 카드 클릭 억제, 짧은/세로/취소 동작은 이동 없음, 생성 호출 없음. 코스어 옷장 전용 보기5종은 기존 유지.
- 기능40/40·타입0·계층453. WebKit390×844/Chromium1280×900 실제 포인터 드래그·3열2행·양끝 순환·선택 보존 통과. 실기기 손가락 검증 아님, pointercancel은 단위 검사. 증거 `.local/ai-preset-paging-20261113/`. 다음 프론트 배포.

## 2026-11-13 AI 프리셋 3×2 순환 페이지 진행
- 메이크업 등 일반 사진 프리셋 6개/페이지, 좌우 드래그 1페이지씩·끝↔처음 순환. 기존 별도 의상 옷장 5가지 보기는 유지. 세로 스크롤/핀치 줌과 클릭 선택 보존, 페이지 이동은 생성하지 않음.
- W3C Pointer Events https://www.w3.org/TR/pointerevents/ (2026-11-13): pan-y 및 pointercancel/캡처 경계 적용. 합격:6개/2행,양방향 순환,드래그 뒤 오선택 없음,짧은/세로/취소 움직임 이동 없음,선택/입력 보존.

## 2026-11-13 만들기 횟수 소진 안내 운영 완료
- 사용자 0회 확인으로 비활성 조건 일치. 프론트 `crefans-front:front-ai-create-availability-20261113`, source `f9d964626a119bf10f8f61b60e0d510eb9a6f176`. 생성중만 비활성, 0회는 모달 설명·생성 요청 없음. 편집창 진입 서버quota갱신. 실제 한도/사용자 횟수 변경 없음.
- 기능39/39·타입·WebKit390×844 한도 모달/닫기 후 상태 유지 통과. 12:56:30 UTC 배포0, feed/landing/terms/health/static/image200·redirect301. 실기기/실제 AI 생성 미검증.
- 복구본 `/Users/ethan/crefans-recovery/20261113/front-ai-create-availability-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 증거 `.local/ai-create-availability-20261113/verification.json`, `browser.json`, `ship.log`.

## 2026-11-13 만들기 비활성 원인 확인·검증 완료
- 사용자 답변: 남은 횟수 0회. remaining<=0 비활성 조건과 일치, 설정 선택 문제 아님. 실제 한도는 유지하며 0회 클릭 시 안내만 제공. 편집창 재진입 횟수 갱신.
- 기능39/39·타입0. WebKit390×844 한도 소진 버튼 활성/안내 모달/확인 후 편집 유지 통과. 리셋권 후 생성/서버 quota갱신/생성중 비활성 단위검사 통과. 실제 생성/운영 사용자 횟수 변경 없음. 다음 프론트 배포.

## 2026-11-13 만들기 버튼 비활성 점검 진행
- 코드 비활성 조건은 busy 또는 remaining<=0. 0회면 설명 모달을 열 수도 없는 문제 확인; 사용자 실제 남은 횟수 답변 대기. 로그인 시 1회 조회한 quota가 편집창 재진입 시 갱신 안 되는 점 확인.
- 만들기는 busy일 때만 비활성화, 0회/원본없음은 클릭 시 모달 안내 후 요청 차단. 편집창 열 때 quota 재조회. 서버 제한/리셋권 자동 사용 없음. 합격:0회 안내와 요청0,횟수 복원 후 생성,진행중 중복 방지,재진입 quota갱신.

## 2026-11-13 전체 프리셋 이미지 성별 매칭 조사·미구현
- 사용자: 메이크업/구도 등 전체 프리셋 이미지 성별 일치. 추가 선택 답변은 업로드 사진의 외형 자동 분석. 현재는 expression만 성별 variant가 있고 다른 항목은 섞인 기본 이미지; source 성별 메타데이터 없음 확인.
- 자동 성별 판정 선택지를 제시하고 구현하겠다고 안내했으나 이후 정정. 사진으로 성별을 추론하는 기능은 구현하지 않음. 대안은 사용자가 사진별 예시 스타일을 한 번 지정해 전 항목에 적용; 아직 사용자 선택 미확정. 앱 코드/이미지 자산/운영 변경 없음, 생성/분석 API 실행 없음.
- 조사 범위: lib/crefans/ai-photo-presets.ts, types/crefans-studio-management.ts, features/service/useStudioModel.ts 및 서버 ai-photo.ts 소유권 경로. 다음: 사용자 확인 시 예시 스타일별 자산 보완 및 전 항목 매핑; 실제 생성 성별 변경과 별도 관리.

## 2026-11-13 AI 반복 서브텍스트 제거 운영 완료
- 프론트 `crefans-front:front-ai-trim-hints-20261113`, source `6fca7d4a3e00ca68e793682b586144fff1036b73`. 칠하기/모드/코디/커스텀 설명 제거 및 프리셋 설명 제목으로 축약. 기능38/38·타입 통과.
- 12:50:40 UTC 배포 종료0, feed/landing/terms/health/static/image200·redirect301. 복구본 `/Users/ethan/crefans-recovery/20261113/front-ai-trim-hints-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지와 임시 자료 정리. 서버 변경·실제 생성·실기기 검증 없음. 증거 `.local/ai-trim-hints-20261113/verification.json`, `ship.log`.

## 2026-11-13 AI 서브텍스트 삭제 검증 완료
- 5종 반복 사용법 설명 삭제/축약, 기능38/38 및 타입 검사 통과. 전송/서버 변경 없음. 실제 AI 생성/실기기 검사는 미실행. 다음 운영 반영. 증거 `.local/ai-trim-hints-20261113/`.

## 2026-11-13 AI 반복 서브텍스트 삭제 진행
- 요청 예시의 옷 칠하기 안내(일반/코스어), 모드 설명, 코디 칠하기 반복 설명, 커스텀 입력 설명 삭제. 프리셋 선택 방법 문장은 항목명으로 축약. 입력/마스크/생성 동작과 오류·사진 사용 권한·AI 예시 안내는 유지. 합격: 해당 5종 사용법 문구 제거, 기능/타입 통과 후 프론트 배포.

## 2026-11-13 AI 탭 단일 강조 운영 반영 완료
- 운영 `crefans-front:front-ai-tab-indicator-20261113`, source `6070ed900428588b74d03a7e65d6325a0de29c6c`. 선택만 파란 배경/체크, 비선택 회색 및 appearance/tap highlight 명시, focus-visible 유지. 원본 증상 정확 원인은 미확정; 실기기 재현 미검증.
- WebKit/Chromium 각5회 전환과 키보드 검사·기능38/38·타입 통과. 운영11:27:12 UTC 배포0, feed/landing/terms/health/static/image200·redirect301. 서버/생성 계약 변경 없음.
- 복구본 `/Users/ethan/crefans-recovery/20261113/front-ai-tab-indicator-20261113` SHA·OCI15blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 증거 `.local/ai-tab-paint-20261113/verification.json`, `webkit-after.png`, `after.json`, `ship.log`.

## 2026-11-13 AI 탭 표시 검증 완료
- WebKit iPhone13(390×844)/Chromium(1280×900)에서 메이크업→포즈→옷→표정→옷 전환마다 selected/파란 배경/체크가 각각 1개 확인, 화살표 키 선택/포커스 유지. 첨부 증상 자체는 로컬 재현 안 됨; 시각적 구분 보강으로 보고. 기능38/38·타입0. 실기기 검증 아님. 다음 프론트 배포.

## 2026-11-13 모바일 AI 탭 선택 표시 보강 진행
- 첨부: 옷 패널이 열렸는데 포즈에 흰 배경 잔존. 로컬 iPhone 13 WebKit에서는 단일 aria-selected 및 단일 흰 배경으로 정확 현상 미재현. 원인을 확정하지 않음.
- 선택만 파란 배경/흰 글자/체크, 비선택은 불투명 회색으로 명시. 네이티브 appearance와 터치 강조를 제거하되 focus-visible 유지. 범위는 AI 카테고리 탭만.
- Apple Safari CSS Reference(2026-11-13 확인): https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariCSSRef/Articles/StandardCSSProperties.html — tap highlight는 별도 터치 표시, 제거 가능. 원인 입증으로 사용하지 않음.
- 합격: WebKit 모바일/Chromium 데스크톱에서 반복 전환·모드 변경 후 선택 및 파란 배경 정확히 하나, 포커스 이동 유지. 증거 `.local/ai-tab-paint-20261113/`.

## 2026-11-13 AI 동의 체크박스 제거 운영 완료
- 운영 프론트 `crefans-front:front-ai-no-checkbox-20261113`, 소스 `9439b2432d117700a14205af798858428144c9e2`. 별도 동의 체크 제거, 만들기 동작에 연결된 짧은 권한 확인 안내. API/서버 변경 없음.
- 38/38 기능·타입·계층 통과. 11:21:56 UTC 배포 종료 0, feed/landing/terms/API health/static/image 200·redirect 301. 실기기/실제 생성 미검증.
- `/Users/ethan/crefans-recovery/20261113/front-ai-no-checkbox-20261113` SHA·OCI 15 blobs·태그/설정 검증 후 서버 이전 이미지/임시 자료만 정리. 기존 로컬 복구본 보존. 증거 `.local/ai-no-checkbox-20261113/verification.json` 및 `ship.log`.

## 2026-11-13 AI 체크박스 제거 로컬 검증 완료
- 별도 체크박스와 상태 제거, 짧은 만들기 안내만 표시. 공용 검증/API 계약은 생성 클릭 시에만 확인을 전달. 기능 38/38·타입·계층 452 통과. 기존 테스트의 체크 동작을 제거하고 체크박스 부재/생성 전 요청 0/생성 클릭 요청 1을 검증. 실제 AI 생성 미실행. 다음 운영 프론트 배포.

## 2026-11-13 AI 동의 체크박스 제거 진행
- 사용자 요청: 동의란 삭제. 별도 체크 상태/차단 제거, 만들기 동작으로 본인 또는 사용 허락 사진 확인(짧은 안내). API consent 계약은 유지하며 화면 열기/프리셋 선택으로 전송하지 않음. 서버의 소유권·안전검사 불변.
- 조사(2026-11-13): https://openai.com/policies/usage-policies/ 는 동의 없는 타인 외모의 진위 혼동 사용을 제한함. 체크박스 형식을 요구한다는 근거는 아님. 사진 사용 권한 안내와 명시적 생성 동작은 유지하는 UI 판단. 개인정보 동의/처리방침 변경 아님.
- 합격: 체크박스 없음, 사전 자동 요청 없음, 만들기 클릭 시 생성, 마스크/한도 유지. 기능/타입 검사 후 배포.

## 2026-11-13 AI 실패 안내 모달 운영 반영 완료
- 프론트 `crefans-front:front-ai-error-modal-20261113`, 소스 `1592b0d70f13b4049b6a8899372b37bf299f386e`. 11:17:45 UTC 배포 종료 0, feed/landing/terms/API health/static/image 200 및 redirect 301.
- 기능 38개·타입·계층 검사 통과. 오류는 확인 버튼이 있는 공용 모달로 표시하며 입력/결과 보존. 실기기/실제 AI 생성 미검증, 이전 연결 실패 원인은 별도 미해결.
- 복구본 `/Users/ethan/crefans-recovery/20261113/front-ai-error-modal-20261113` SHA·OCI·태그/설정 검증 후 서버 이전 이미지/임시 자료 정리. 증거 `.local/ai-error-modal-20261113/verification.json`, `ship.log`.

## 2026-11-13 AI 실패 안내 모달 검증 완료
- 공용 Dialog를 편집 모달과 형제로 렌더링하여 기존 네이티브 모달 포커스/닫기 처리를 재사용. 확인/닫기는 오류만 초기화, 서버 오류 문구/요청 ID 그대로 표시. 리셋권 예외도 안내.
- 기능 38/38·타입·계층 통과. 실패 모달 내용·확인/닫기·반복 실패·입력/횟수 보존 검사. 실제 AI 생성과 실기기 검사는 미실행. 다음 프론트 운영 반영. 증거 `.local/ai-error-modal-20261113/`.

## 2026-11-13 AI 실패 안내 모달 진행
- 사용자 요청: 실패 안내를 공용 Dialog로 표시. 확인/닫기는 오류만 해제하고 입력·결과·횟수 보존, 자동 재시도 없음. 합격 조건: 실패 메시지가 별도 모달에 표시, 닫기 후 편집 유지, 반복 실패 재표시. 기존 기능/타입/계층 검사 후 프론트 배포.

## 2026-11-13 AI 단일 선택 운영 반영 완료
- 운영 프론트 `crefans-front:front-ai-single-selection-20261113`, source `84266287c67f7896df40c87997e320d6f8023bcb`. 편집 항목 전환 시 이전 프리셋/마스크 해제, 프리셋 및 신체 보정 축 단일 선택. 커스텀은 현재 항목에 적용. 서버 변경 없음.
- 기능 38/38, 타입/계층 검사 통과, 모바일 390×844 단일 활성/가로 넘침 없음 확인. 실제 AI 생성은 미실행. 전체 문서 검사는 기존 quota/ticket 6건 및 generated stale 실패 유지. 기존 모바일 연결 실패는 별도 미해결.
- 2026-11-13 11:12:58 UTC 배포 종료 0. feed/landing/terms/API health/static/image 200, redirect 301. 복구본 `/Users/ethan/crefans-recovery/20261113/front-ai-single-selection-20261113` SHA-256·OCI 15 blobs·태그 ID·설정 검증 후 서버 이전 이미지와 이번 임시 자료 정리. 기존 로컬 복구본 삭제 없음.
- 증거 `.local/ai-photo-single-selection-20261113/verification.json`, `mobile.png`, `ship.log`; 배포 상세 `.local/ship-front-ai-single-selection-20261113/deploy.log`.

## 2026-11-13 AI 단일 선택 로컬 검증 완료
- UI/전송38/38·타입0·계층452. 대조:카테고리전환시프리셋초기화제거→옷마스크잔존으로실패→복원전체재통과. 첫대조는새프리셋선택후에만확인해실패를못잡았으므로전환직후검사로보강.
- CUA390x844:메이드→사이버는사이버하나,옷→메이크업은옷미선택/투명배경·메이크업만흰배경/파랑,코랄립→볼도하나,가로넘침없음. browser.json/mobile.png. 실생성없음. 전체docs는기존quota/ticket6누락+generated stale. 다음프론트dev→prod배포;서버변경없음.

## 2026-11-13 AI 사진 편집 단일 선택 진행
- 사용자:옷/메이크업 동시선택금지,하나만선택. 카테고리전환시이전프리셋/마스크초기화,프리셋/신체축도하나만선택,같은선택재클릭해제. 커스텀보존/현재카테고리에만적용. 성별/모드/서버복합API는유지.
- 합격:옷→메이크업 요청에옷/마스크/참조ID없음,의상참조최대1,같은탭상태유지,무표정기본·모바일단일활성확인. 단위/타입/계층·브라우저검증후프론트배포. 이전연결실패는미해결별도이며첨부상태바5G만으로당시경로확정하지않음. 증거 .local/ai-photo-single-selection-20261113/.

## 2026-11-13 모바일 AI 생성 연결실패 조사(미해결)
- 사용자:모바일브라우저에서화면유지중만들기후서버연결실패. 운영APIhealthy/health200·재시작0/OOMfalse. 08:58:38Z AI201/36.087초성공;최근09:01:28Z·09:02:17Z는499/8.384·6.902초. Caddy도동일HTTP2/499·요청바이트55629/62402·응답0으로하류연결이먼저끊김확인. 사용자가정확요청ID/시각을주지않아동일요청확정은아님.
- 이후09:01:55Z/09:02:41Z공급사output moderation_blocked400도발생(시간상상관관계,직접ID연계없음). 사용자사진/문구조회없음. 클라이언트AI별타임아웃없고Caddy응답헤더타임아웃미설정;임의타임아웃확대/자동재생성안함. 모바일브라우저/네트워크중누가끊었는지는미확정. WiFi/LTE접속경로답변대기.
- 서버증거 .local/ai-photo-connection-20261113/verification.json;읽기전용운영확인,제품코드/설정/DB/배포변경없음. 원인해결완료로보고하지말것.

## 2026-11-13 의상 사진 참조 편집 운영 반영 완료
- API/worker crefans-api:costume-references-20261113(source7c8c92c),프론트 crefans-front:front-costume-references-20261113(source5a333f1). feature→dev→prod 동일 트리 검증 후 서버→프론트 순서 배포. 선택 의상32종 고정 파일을 costumeIds(1~14개)로 조회해 원본+칠하기가이드+참조사진순으로 공급사에 첨부. 장황한 카탈로그 의상설명은 참조순번 짧은 지시로 대체, 다른프리셋/커스텀/선택해제/복합순서유지. 일반모드전환 후에도 선택참조유지.
- 검증:프론트37/37(실서비스 FormData 포함),서버/OpenAPI29/29(공급사대역+격리DB),서버build0·타입0·계층452. 의상첨부제거 대조는4장예상/2장실제실패→복원재통과. src/dist/프론트32WebP SHA일치489628bytes; 운영코드/자산70파일SHA일치. 실제AI결과품질·차단감소율은 미검증이며 안전검사우회/완화없음. 참조이미지도입력검사포함. 운영UI에서생성미실행.
- 서비스healthready/컨테이너running·restart0/프론트번들costumeIds·HTTP확인. DB migration없음. 이전API/프론트이미지·설정은 /Users/ethan/crefans-recovery/20261113/{costume-references-api-20261113,front-costume-references-20261113}에SHA·OCI53/15blobs·태그ID·설정검증후서버이전태그/이번백업/tmp만정리. 기존로컬복구본삭제없음.
- 증거 각repo .local/costume-reference-images-20261113/verification.json 및 assets/테스트/대조/타입/레이어/build/deploy/runtime/recovery로그. 전체docs검사는기존리셋권·quota설명6누락+Generated contracts stale잔존;이번계약/디자인문서는갱신. 요청구현·운영반영완료; 실제사진생성평가는사용자다음시도에서확인필요.

## 2026-11-13 의상 참조 이미지 로컬 검증
- 프론트 UI/실서비스 전송37/37, 서버 AI/OpenAPI29/29, Nest빌드0, 타입0, 계층452 통과. 대조: 공급사 image[]에서 의상 첨부 제거시 예상4장/실제2장으로 실패→복원. 프론트/서버src/서버dist 32WebP SHA 동일(489628bytes). 문서전체검사는 기존quota/ticket 설명6건 누락+Generated contracts stale 잔존.
- 임의 참조URL/경로·중복·15개 이상·의상 아닌요청 거부. 참조파일은 서버에서만조회, 각 사진이 안전검사 및 실제multipart에 포함되는지 대역검증. 현재운영은이전코디/API+모드프론트이며 소스해시확인. 실제AI결과/차단개선률은 미검증. 다음 통합·서버→프론트배포.

## 2026-11-13 의상 참조 이미지 편집 진행
- 사용자 요청: 긴 의상 설명 대신 의상 사진 자체를 생성 입력에 첨부. 선택 순서/해제·다른 프리셋/직접입력 유지. costumeIds(1~14개)로 서버 고정 카탈로그32종 조회, 원본+칠하기가이드+의상사진 순서. 의상사진은 프론트 v2와 바이트 동일; 참조의 마네킹/얼굴/배경 복사 금지.
- 합격: 선택사진 정확한 파일 첨부·장황한 의상문구 제거·다른 편집 유지·입출력 안전검사/권한/횟수/1장 유지·잘못된ID/URL/경로/중복/초과 거부. 공급사 대역 및 실제 격리 DB 검사, 실제AI품질은 별도. 안전차단 해제 보장/우회 목적 아님. 공식 OpenAI Docs 이미지 편집 API(2026-11-13 확인) https://developers.openai.com/api/reference/resources/images/methods/edit: 복수image[] 최대16 → 원본/가이드 제외14.
- 다음: 빌드/기능/대조·배포전 자산 해시 확인 후 dev→prod 통합 및 운영 반영. 증거 .local/costume-reference-images-20261113/.

## 2026-11-13 일반·코스어 모드 전환 운영 반영 완료
- 운영프론트 crefans-front:front-ai-photo-modes-20261113,source f5e3b61. 일반/코스어두버튼과현재선택·모드별설명,중복옷직접편집버튼제거. 모드전환은선택프리셋·직접입력·동의·칠하기를유지하며 기존코디요청을임의취소하지않는다.
- 원본미리보기/칠하기프레임공통높이clamp(160px,24dvh,240px),기본프리셋사진공통clamp(112px,18dvh,144px). 마스크사진비율·실제사진위캔버스좌표보존,목록/캐러셀별도보기크기유지.
- 기능35/35·타입0·계층452·통합35/35. 일반전환무력화대조실패후원복. CUA320/390/1280·가로/세로원본프레임202.5547px동일·기본사진144px·가로넘침0·캔버스/사진차이<0.02px. 운영390에서도두높이일치/양방향aria-pressed true/커스텀입력보존확인. 실기기·실AI생성검증아님. 서버·공개사진자산변경없음.
- dev→prod승격후빌드/이미지/HTTP·기존서비스와설정보존통과. 직전이미지·설정은 /Users/ethan/crefans-recovery/20261113/front-ai-photo-modes-20261113 로이전하고SHA/OCI15blobs·태그ID·설정검증후서버직전태그/이번임시본만정리. 기존로컬복구본삭제없음.
- 증거 .local/ai-photo-mode-switch-20261113/{verification.json,unit.log,unit-integrated.log,types.log,layers.log,negative-switch.log,browser-local.json,browser-second-photo.json,browser-production.json,browser-production-toggle.json,production-mobile.png,dry-run.log,ship.log,docs.log}. 전체docs는기존quota/ticket관리라우트설명누락+Generated contracts stale실패,관련디자인문서와AGENTS갱신. 현재요청완료.

## 2026-11-13 모드 전환·사진 높이 로컬 검증 완료
- 일반 모드/코스어 모드 두 버튼·aria-pressed·설명으로전환. 중복 옷직접편집버튼제거,선택/직접입력/동의/마스크보존. 코디를고른후일반탐색으로돌아가도기존생성요청은유지.
- 원본프레임공통clamp160~240px,기본카드사진공통clamp112~144px. 마스크프레임중앙에실제사진비율유지,캔버스는실제사진만덮어여백의좌표오차방지. 목록/캐러셀의별도보기크기는보존.
-35/35·typecheck0·계층452. 일반전환동작제거대조는예상실패후원복. CUA320/390/1280·높이844에서양모드원본프레임202.5547px·기본사진144px동일,가로넘침0. 가로원본1536/1024와세로원본1024/1536모두프레임같고캔버스/사진영역치수오차<0.02px. 목업/실브라우저측정이며실기기·실AI검증아님.
- 전체docs는기존관리자quota/ticket및studio ticket라우트설명누락+Generated contracts stale실패. 관련디자인문서/AGENTS동기화. 다음dev→prod/프론트만배포,서버/자산변경없음. 증거 .local/ai-photo-mode-switch-20261113/.

## 2026-11-13 일반·코스어 모드 전환 UI 진행
- 사용자: 모드 전환 버튼/멘트 명확화, 모드간 사진 세로높이 동일. 일반/코스어 두 선택 버튼과 모드 설명, 기존 선택·커스텀·동의·마스크 보존. 모드 전환은 프리셋 탐색을 바꾸며 선택한 전체코디 요청은 유지한다.
- 합격: 양방향 전환·현재상태 aria-pressed·busy잠금·선택/초안보존, 일반 기본미리보기와 코스어 칠하기 프레임 높이 동일, 기본 카드사진높이도 동일. 칠하기 캔버스는 실제사진영역에 맞춰 좌표왜곡없이유지. 모바일320/390·PC1280에서측정·타입/기능/계층검사후프론트만배포. 증거 .local/ai-photo-mode-switch-20261113/.

## 2026-11-13 코스프레 전체 코디 운영 반영 완료
- 운영: 프론트 crefans-front:front-cosplay-complete-look-20261113(source fa91c07), API/worker crefans-api:cosplay-complete-look-20261113(overlay source9d06442, prod2041fe5와 해당2파일 동일). 일반32코디 카탈로그에 가발·머리장식·소품·신발 명세와 내부 요청을 통일하고 전신512px 미리보기32개(489628bytes) 추가. v1사진 보존. 7분류/5보기/짧은 제목/선택취소/커스텀 분리 유지.
- 실제 요청: cosplay+outfit 단일·복합 모두 원본+분홍 의상 가이드를 보내 명시된 헤어/장식/소품/신발이 옷영역 밖에서도 변경되도록 지시. 일반photo outfit은 hardmask유지. 원본구도 가시범위, 얼굴/정체성/나이/미요청부분 보존 지시·안전/소유권/횟수/1장 유지. 선택후옷장닫기·다른탭이동에도cosplay유지.
- 기능33/33→병행리셋권 통합후34/34·typecheck0·계층452, 서버27/27·build0. 대조(스타일유지/가이드분기제거)예상실패→원복. 병합단계리셋권용Prisma클라이언트미갱신으로build/8검사실패 후 로컬클라이언트재생성→build0·27/27. 기존한도회원오염으로신규검사실패는독립회원으로분리해해결. 실공급사대신대역+격리E2E DB 검사.
- CUA 로컬7분류32사진 로드·캐러셀v2·320/390/1280넘침0. 운영390 시노부 올림머리/나비핀·신발 화면확인,24작품사진+일반8지연로드후전체32확인. image-content.json의32개SHA가운영빌드와일치. 운영생성/게시물추가/실AI재현품질은검증하지않음. 썸네일은공급사참조이미지가아니며 정확복제보장없음.
- 병행작업: dev/prod에별도리셋권변경이들어와PROGRESS/프론트검사충돌. 자동검토가정규식합성후검사무관푸시를거절하여해당묶음미실행. 명시적패치로두변경보존→검사결과확인→개별커밋/푸시로해결. 그사이별도작업이운영리셋권을배포했으므로실운영소스재조회/차이검토후최신ticket이미지에본작업TS/JS2개만overlay. 본작업에서운영DB마이그레이션없음,리셋권/콘솔변경보존.
- 배포빌드/소스/모듈·HTTP/healthready·기존서비스설정보존통과. 복구 /Users/ethan/crefans-recovery/20261113/{cosplay-complete-look-api-20261113,front-cosplay-complete-look-20261113}:SHA·OCI각51/15blobs·태그ID·설정검증후서버직전태그/이번백업/tmp만정리. 기존로컬복구본삭제없음.
- 증거 각repo .local/cosplay-complete-look-20261113/verification.json. 프론트 prompts/results/looks/assets.json·contact.png·browser-local/production/general/responsive.json·production-mobile.png·unit/types/layers/negative/docs-final/image-content/dry-run/ship,서버unit/build/negative-mask/runtime-source/build-api/deploy-api. 전체check:docs는기존Generated contracts stale 및병행관리라우트설명누락잔존;본작업관련문서동기화. 다음작업은없으며실AI결과품질은추후실제사진으로별도검증필요.

## 2026-11-13 AI 사진 보관형 리셋권 스튜디오 버튼 — 운영 배포 완료(2026-11-13 16:4x KST)
- AI 사진 편집 창 횟수 줄에 '리셋권 n장 · M.D. 만료 · 1장 써서 횟수 채우기'. 리셋권이 없으면 숨김, 오늘 사용 0회면 비활성, 성공 시 남은 횟수 갱신·안내 문구. 서버 `POST /studio/ai-photo/reset-ticket`(useStudioModel), 목업·디자인 시스템 '한도 소진 + 리셋권' 상태 추가.
- 검증: tsc 0, studio-ai-photo 33/33(신규 1, 비활성 조건 제거 대조 실패 확인), 전체 637 중 실패 16(기존 기준선 16 동일). 디자인 시스템 목업에서 데스크톱·모바일 375(가로 넘침 없음) 클릭 동작 확인.

## 2026-11-13 코스프레 전체 코디 로컬 검증 완료
- 카탈로그32종에 wig/headwear/accessories/footwear 및 버전2 이미지 경로 추가, 동일 항목이 내부 생성문구에 포함된다. 머리 없는 기존v1은 보존. image_gen 각1회32개 생성,512px WebP489628bytes. 전신 마네킹 가발/소품/신발 육안검토·해시기록.
- cosplay+outfit은 원본+분홍 가이드로 전달, 가발·헤어·머리장식·소품·신발의 명시적 변경을 옷 영역 밖에서도 허용. 일반 photo outfit은 hard mask 유지. 원본구도 가시범위·얼굴/정체성·미요청부분 보존 지시. 의상 선택 후 옷장 닫기/다른탭 이동에도 cosplay 유지.
- 프론트33/33·typecheck0·계층452, 서버27/27·build0. 코스프레 스타일 유지 제거 대조와 가이드 대신hardmask 대조 모두 예상실패 후원복. 서버 최초 추가검사는 기존회원일일한도에 걸려 독립 테스트회원으로 분리후통과. 기존안전·소유권·한도·복합/성별 회귀 포함. 공급사는대역이며 실AI 결과품질검증아님.
- CUA 로컬390:7분류32사진 모두로드,가발·나비장식·신발확인/선택; 캐러셀v2경로·320/390/1280넘침0. 기존5보기기능검사포함. 실기기/실AI호출없음. 전체docs는기존 quota-reset2설명누락+Generated contracts stale,본작업문서만갱신. 다음 dev→prod 통합 후 API/프론트만순차배포.

## 2026-11-13 코스프레 전체 코디 진행
- 사용자: 가발/머리장식·칼/벨트/가방/구두 등의 소품을 프리셋 사진과 실제 생성 요청에 포함. 기존 옷32종은 머리 없는 제품 이미지이며 서버단일outfit hard mask가 머리 변경을 막는다.
- 합격:32코디 각각 헤어·장식·소품·신발 명세/전신 미리보기 일치, 선택문구에 전체코디 포함, cosplay+outfit은 옷 영역 가이드와 명시된 머리/소품 변경 허용, 일반 옷 교체 hard mask 유지, 복합요청/성별·안전·소유권·횟수·1장 불변. 타입/요청 대역검사·미리보기 육안/브라우저·배포검증 범위를 구분한다.
- 증거 프론트/서버 .local/cosplay-complete-look-20261113/. 기존 조사 PROGRESS 수정 보존. OpenAI 이미지편집 공식문서 확인2026-11-13: https://developers.openai.com/api/docs/guides/image-generation (마스크는지침이며정확한경계보장아님). 다음 명세·이미지·서버프롬프트 및 검사.

## 2026-11-13 X 코스프레 메이크업 조사 완료
- 사용자 요청: 댱이를 중심으로 다른 코스어 화장법도 탐색·참고. 합격 범위: 댱이 공개 사진3개 비교, 다른 코스어 직접 설명과 관찰 구분, 출처·한계·프리셋 후보 기록. 코드·API·자산·운영 변경 요청으로 확대하지 않았다.
- @DyangYi 직접 프로필 및 에반젤린 공지/분홍 가발/고정 사진3개 육안 확인. 분홍 눈 주변·눈 밑 음영, 윗눈 라인·속눈썹 강조, 작은 코 하이라이트·로즈 립을 관찰했다. 실제 제품·도포 순서는 미확인, 조명·필터·보정과 분리할 수 없어 본인 화장법으로 단정하지 않는다.
- 그잉 @make_ing_up: 핑크 메이크업 본문·사진과 립라이너 입꼬리 활용 언급 직접 확인. 다리아 @dd_dd_2257 2021-01-26 원문에서 남녀 캐릭터별 명암/눈 화장 위치를 표시한 설명 이미지 확인(웜톤 개인 기준 명시). COSPLAY MODE는 원문 발견용2차 자료로 구분. 옛 제품 추천·유료 강의 내용 확인은 하지 않았다.
- 결과 후보: 핑크 인형눈/소프트 핑크/날렵한 눈매/캐릭터 음영/입꼬리 립. 실명보다 시각적 특징으로 이름 짓고 얼굴 골격·성별·표정 변경과 화장을 분리한다. 구현·생성 검증은 아직 하지 않은 제안이다.
- X 현재 비로그인: 검색/미디어 확대 로그인 요구, 공개 직접 게시물 범위에서 조사. 전체 순회·모델 재학습·데이터셋 구축 아님. 증거 .local/cosplay-makeup-research-20261113/{research.json,ing-posts.json,dyang-pinned.png,ing-pink.png,dahlia-guide.png,verification.json}. 기준 HEAD918e0d5, 기존 작업트리 clean에서 시작; 완료 후 PROGRESS.md만 tracked 수정. 코드/배포 없음, 제품 회귀검사 및 check:docs는 미실행(런타임·docs 인벤토리 변경 없음).
- 현재 조사 요청 완료. 다음 구현 요청이 오면 후보를 기존 메이크업 프리셋과 비교하여 필요한 것만 추가하고 본인 설명/시각적 추론 표시를 유지한다.

## 2026-11-13 무표정 기본 선택 운영 반영 완료
- 기능 소스7d28d08, 프론트 `crefans-front:front-neutral-expression-v2-20261113`. 표정 탭 첫 진입 기본·첫 카드는 무표정. 다른 표정은 앞선 표정을 대체하고, 명시적 해제 후 단순 재진입으로 재선택하지 않는다. 결과를 게시물에 추가한 뒤 새 초안이 같은 표정 탭으로 열려도 무표정을 복원한다(추가 회귀 검사).
- 여성/남성 무표정 사진2개를 이미지젠으로 생성하고384px WebP·총19726bytes로 저장, 육안/디코드 검토. 표정13종·전체92프리셋. 기존91프리셋×3성별 옵션273개 이미지 경로는 변경 전과 동일하다. 다른 선택·커스텀·성별·마스크·기존 API 동작은 보존한다.
- 기능32/32·typecheck·계층452 통과. 기본 선택 누락 대조 실패→원복, 새 초안 기본 누락 재현 실패→수정 후통과. 로컬 CUA 기본 선택/교체/해제 후 재진입/남녀 사진/커스텀 보존 확인. 운영 CUA는 기본 선택true·다른 표정 선택시false·남녀무표정 사진 로드를 확인했다.
- 검증 제한: 운영 생성·게시물 추가·재개방 묶음은 자동 승인 검토가 운영 데이터 변경 가능성/명시적 승인 부재로 거절하여 실행하지 않았다. 우회하지 않고 해당 흐름은 컴포넌트 검사로 확인하고 운영에서는 생성/추가 없는 화면 확인만 수행했다. 브라우저 문서 선행확인 누락 거절은 rewriteDocumentation 이행 후 정상 검증했다. 실AI 호출/실기기 검증 아님.
- dev→prod 통합·두 차례 운영 빌드/교체/HTTP·기존서비스/설정 보존 통과. 마지막v2자산 SHA도 검토본과 일치. /Users/ethan/crefans-recovery/20261113/{front-neutral-expression-20261113,front-neutral-expression-v2-20261113} 에직전이미지·설정 보관, SHA/OCI각15blobs/태그ID/설정 검증 후 서버직전태그/이번임시본만정리. 기존로컬복구본삭제없음.
- 증거 .local/ai-neutral-expression-20261113/{verification.json,unit.log,types.log,layers.log,negative-default.log,new-draft-before.log,assets.json,prompts.json,legacy-paths.json,browser-local.json,browser-production.json,production-mobile.png,image-content-v2.log,dry-run-v2.log,ship-v2.log,docs.log}. 전체 문서검사는 기존 Generated contracts stale 잔존, 관련 AGENTS/디자인 문서 동기화. 현재 구현·배포 요청 완료.
- 배포: crefans_server PROGRESS 2026-11-13 리셋권 항목 참조(맥북 빌드 이미지, 운영 반영 확인). 미확인: 운영 로그인 후 실제 조작.

- 후속 확인: 게시물에 결과 추가 후 표정 탭 그대로 새 초안이 열릴 때도 무표정을 복원하도록 보완한다. 재현검사 new-draft-before.log에서 기본이 false인 실패를 확인했고 기본 선택 복원으로 수정 중. 최초 배포 후 최종 v2로 반영한다.

- 로컬32/32·typecheck·계층452 통과. 기본선택분기를 제거한 대조검사 실패 후원복. 무표정 여성/남성2개384px·19726bytes 육안검토, CUA390 첫기본/표정교체/해제후재진입보존/성별사진/커스텀보존 확인. 브라우저 문서 선행 확인 누락으로 열기1회 자동거절 후 rewriteDocumentation 절차를 이행하여 정상 검증했다. 다음 프론트배포, API변경없음.

## 2026-11-13 표정 기본값 무표정 진행
- 사용자 요청: 표정 기본은 무표정. 표정 탭 첫 진입 시 무표정을 선택하고 첫 카드로 표시한다. 다른 표정 선택은 기존 표정 하나를 대체하며, 선택된 표정 재클릭은 해제 상태를 유지한다. 단순 재진입으로 사용자의 해제를 취소하지 않는다. 다른 탭 작업에 자동으로 표정을 추가하지 않는다.
- 무표정 여성/남성 예시2개를 새로 생성한다. 기존12표정/이미지 번호·성별 매핑은 보존하여 총13표정으로 늘린다. 커스텀/다른선택 보존·생성결과 이어편집/새초안 초기화·기존생성/마스크/성별동작 회귀·모바일/운영 확인. 증거 .local/ai-neutral-expression-20261113/.

## 2026-11-13 15:58 KST 표정 모델 성별 연동 운영 반영 완료
- 기능 소스5e5a9ae, 프론트 `crefans-front:front-expression-gender-20261113`. 여성 선택 시 표정12종 모두 여성, 남성 선택 시12종 모두 남성 예시를 표시한다. 원본 유지는 기존 혼합 예시이며 사용자 원본의 성별을 추론하지 않는다. 표정 선택·제목·커스텀 입력·실제 생성 문구/소스는 유지된다.
- 이미지젠으로 부족한 반대 성별12개만 추가(384px WebP, 총119840bytes). 기존 사진은 보존하고 24개 구성의 생성 명세·육안검토·디코드를 확인했다. 논리 프리셋은91개 그대로이며 공개 사진은12개 추가된다. prompts.json/results.json/assets.json/preview-manifest.json에 출처·생성문구·저장경로·SHA를 기록했다.
- 기능 검사31/31·typecheck·계층452 통과. 성별 분기를 제거한 대조변경은 URL 불일치로 검사 실패한 후 원복했다. 로컬/운영 CUA 각각 여성4페이지+남성4페이지24사진 로드, 성별 전환 후 선택/커스텀 보존 확인. 로컬320/390/1280 가로넘침0. 실제 사용자 사진 생성·실기기 검증은 아니며 API/worker/다른 탭 모델은 변경하지 않았다.
- dev→prod 승격·운영 빌드/키/revision/이미지/HTTP/다른 서비스 보존 검사 통과. 새12개 자산 SHA가 운영 이미지와 일치한다. 직전custom이미지·설정은 /Users/ethan/crefans-recovery/20261113/front-expression-gender-20261113 로 보관 후 SHA/OCI15blobs/태그ID/설정 검증, 서버 직전 태그·이번 임시본만 정리했다. 기존 로컬 복구본 삭제 없음.
- 증거 .local/ai-expression-gender-20261113/{verification.json,unit.log,types.log,layers.log,negative-gender.log,prompts.json,assets.json,female-review.png,male-review.png,browser-local.json,browser-responsive.json,browser-production.json,production-mobile.png,image-content.log,dry-run.log,ship.log,docs.log}. 전체 문서 검사는 기존 Generated contracts stale 잔존. 관련 AGENTS/디자인 문서는 동기화했다. 현재 요청 완료.

- 로컬 기능31/31·typecheck·계층452 통과. 성별 분기를 제거한 대조변경은 예상 URL 불일치로 실패 후원복. 새12개119840bytes·여성12/남성12 구성 이미지 육안검토 및384px디코드, CUA390 여성4페이지/남성4페이지24사진 모두로드·표정선택/커스텀보존 확인. 다음 프론트 운영 반영.

## 2026-11-13 표정 프리셋 성별 연동 진행
- 사용자 요청: 여성 선택 시 표정 예시에 여성 모델만 표시. 남성도 대칭 적용하며 원본 유지는 기존 혼합 예시로 유지(사용자 원본에서 성별 추론하지 않음).
- 기존12종은 홀수여성/짝수남성 생성 명세·이미지로 확인하고, 반대 성별12개만 별도 생성한다. 선택된 표정/커스텀/성별의 실제 API 동작은 그대로 두고 예시 URL만 분기한다. 12표정 모두 유지하며 개수 필터링으로 줄이지 않는다.
- 합격: 여성/남성 각각12 경로·성별 명세·육안검토·이미지 로드, 선택/해제·직접입력 보존·API표정문구 불변·타입/기능 회귀·모바일 운영 확인. 증거 .local/ai-expression-gender-20261113/.

## 2026-11-13 15:47 KST 커스텀 입력·선택 해제 운영 반영 완료
- 운영 프론트 `crefans-front:front-ai-custom-prompt-20261113`, 기능 소스 afa4275. 누적 문구는 DOM에 표시하지 않고, 커스텀 프롬프트에는 사용자가 직접 입력한 내용만 표시한다. 선택 프리셋·성별·직접 입력은 생성 직전에 내부 합성한다.
- 91개 프리셋과 의상32종/보기5종에서 재클릭 해제. 커스텀 입력과 다른 선택은 보존하며, 신체 프리셋/슬라이더의 동일 축은 동기화한다. 옷 요청이 사라지면 그 요청의 마스크 요구도 제거한다(별도 옷 직접입력이 남아 있으면 유지). 합성 총2000자·1장 생성·기존 API/안전 검사 유지. 커스텀 요청 범위는 마지막 입력 탭이며 단순 탭 탐색으로 바꾸지 않는다.
- 기능 검사30/30·typecheck·계층452 통과. 해제를 막은 대조 변경은 true/false 불일치로 검사 실패한 뒤 원복했다. CUA 로컬: 커스텀 보존/선택 해제, 의상5보기, 신체축0 복귀, 실제 캔버스 칠하기→목업1장→설정 복원 확인.320/390/1280에서 textarea1개·누적문구 비노출·가로넘침0. 운영390에서도 의자/서코 재클릭 해제·쪼그려 선택 보존·커스텀 단독 표시 확인. 실AI 호출/실기기 검증 아님.
- dev→prod 통합·운영 빌드/이미지/HTTP·다른 서비스ID/설정 보존 검사 통과. API/worker·사진자산 변경 없음. 직전 제목버전 이미지/설정은 /Users/ethan/crefans-recovery/20261113/front-ai-custom-prompt-20261113 로 보관, SHA/OCI15blobs/태그ID/설정 검증 후 서버 직전 태그·이번 임시본만 정리. 기존 로컬 복구본 삭제 없음.
- 증거 .local/ai-photo-custom-prompt-20261113/{verification.json,unit.log,types.log,layers.log,negative-toggle.log,browser-local.json,browser-production.json,production-mobile.png,dry-run.log,ship.log,docs.log}. 전체 문서 검사는 기존 Generated contracts stale로 실패하며 관련 AGENTS/디자인 문서는 동기화했다. 현재 요청 완료.

- 로컬 검증:30/30·typecheck·계층452 통과. 해제를 막은 대조변경은 선택해제검사 실패후원복. CUA390 프리셋/의상5보기 on→off·커스텀보존·신체축0복귀·누적문구DOM비노출, 실제캔버스칠하기→목업생성1장→설정복원 통과.320/390/1280 textarea1개·가로넘침0. docs는기존 Generated contracts stale 잔존. 다음프론트배포만, 서버/사진자산변경없음.

## 2026-11-13 커스텀 프롬프트·프리셋 선택 해제 진행
- 사용자 요청: 누적 프롬프트는 화면에서 숨김, 별도 커스텀 프롬프트 입력을 추가 요청으로 합성, 선택 프리셋 재클릭해제. 선택 배열과 사용자 입력/성별을 분리하여 파생문구/API항목을 매번 계산한다. 선택 취소가 커스텀 입력에 영향을 주지 않도록 한다.
- 범위: 8탭91프리셋·의상32종/보기5종 toggle; 신체 3축 프리셋/슬라이더 동기화; 실제 생성 문구는 DOM에 노출하지 않음. 자유 입력은 기존처럼 입력한 탭 항목으로 요청 범위를 추가하며, 탭 전환만으로 입력 범위를 변경하지 않는다. 전체2000자/옷 마스크/1장/안전검사/API계약보존.
- 합격: 커스텀입력만표시·다른탭/페이지선택보존·선택/취소정확payload·마지막의상해제시마스크해제·커스텀/성별보존·신체범위해제·합성길이검사·생성결과이어편집초기화·5보기해제·타입/모바일확인/배포. 증거 .local/ai-photo-custom-prompt-20261113/.

## 2026-11-13 15:30 KST AI 프리셋 제목 일괄 개선 운영 반영
- source9268fdc, frontend crefans-front:front-ai-preset-titles-20261113 운영배포. 8탭91카드의 표시/접근성 이름을 짧은 타이틀 하나로통일(장문hover없음), 의상32종 보기5종도 제목만표시. 목록은단일행중앙정렬, 일반카드제목은최대2줄. 최종프롬프트에는기존상세요청을그대로누적한다.
- 기존28/28·typecheck·계층452 통과. 91개제목 수/중복/길이 검사, 실제91원문JSON SHA-256이변경전과동일(528b2620…). 사진/순서/API코드·서버변경없음. CUA390 8탭제목/hover/선택시원문누적확인, 의상보기5종설명0·320/390/1280렌즈가로넘침0. 운영에서도8탭제목·서코실내+쪼그려앉기원문누적확인. 실제AI생성은미호출.
- dev→prod통합후운영빌드53초·revision/키/아카이브/레이어·HTTP검사통과. API/worker/admin/DB/proxyID·설정(프론트태그외)보존. 직전v2이미지·설정은 /Users/ethan/crefans-recovery/20261113/front-ai-preset-titles-20261113 에이전후SHA/OCI15blobs/태그ID/설정검증,서버직전태그·이번임시본만정리. 기존맥복구본삭제없음.
- 증거 .local/ai-photo-preset-titles-20261113/{verification.json,unit.log,types.log,layers.log,prompt-preservation.json,browser-local.json,browser-layout.json,browser-production.json,production-mobile.png,dry-run.log,ship.log,docs.log}. 전체docs검사는기존 Generated contracts stale 잔존, 관련디자인문서와AGENTS규칙만동기화. 현재요청완료.

- 로컬 검증 완료: 기존28/28·typecheck·계층452 통과. CUA390 8탭의 카드/접근성명은짧은제목만·장문title없음, 서코실내+쪼그려앉기 선택시원문누적확인. 의상보기5종 부가설명0·목록제목중앙,320/390/1280 렌즈제목 가로넘침0. 증거 unit.log/types.log/layers.log/browser-local.json/browser-layout.json/local-mobile.png. 다음 dev→prod/프론트만배포.

## 2026-11-13 프롬프트 프리셋 제목 통일 진행
- 사용자 요청: 장황한 문장 대신 프리셋 타이틀 하나만 표시. 카드 표시를 변경하는 것으로 해석하고, 생성 시 필요한 상세 요청·최종 프롬프트 누적은 보존한다(시작 시 안내).
- 범위: 8탭91개 짧은 제목 매핑, 접근성 이름/hover 장문 제거, 기존 의상32종의 보기5종에서도 제목만 유지(색/스타일 설명 제거, 페이지 카운터 유지). 사진·프롬프트 원문·순서·선택/취소·API변경 없음.
- 합격: 91제목 누락/중복/길이 확인, 기존 누적·undo·API 요청 회귀, typecheck/레이어·모바일 제목/카드 높이/선택 결과 확인 후 기존 배포 흐름으로 반영. 증거 .local/ai-photo-preset-titles-20261113/.

## 2026-11-13 15:02 KST AI 확장 편집 운영 배포 완료
- 운영 API/worker `crefans-api:ai-photo-expanded-20261113` (기능 source2ea5cee), 프론트 `crefans-front:front-ai-expanded-v2-20261113` (source56ee755). dev→prod 일반 push, 최종 운영빌드58초·이미지revision/키·아카이브/레이어 검증. 기존 API 다른 기능은 TS+JS2개씩만overlay하여보존, DB마이그레이션없음.
- 반영: 8탭·91사진프리셋(1,051,506bytes)·포즈24종·구도6종·캐논RF렌즈6종·서코실내·실제성별변경·가슴/힙/키 독립5단계·프롬프트2000자누적·결과 이미지편집·작품공식로고6개. 의상32종/보기5종/아이콘칠하기도구/1장생성/버튼만고정 유지. 의상탭 성별만선택 시마스크요구하던경우재현검사추가후수정.
- 검사: 프론트28/28·typecheck·계층452, 서버24/24·build0. 잘못된누적구현 대조실패, 성별단독오류 수정전실패→수정후통과, 허용된타인계정도생성결과소유권404 확인. 공급사대역·격리E2E DB. 실제AI생성품질·실기기키보드 미검증. 전체check:docs는기존 Generated contracts stale 잔존(다른과거누락); AI라우트2개/API·디자인문서동기화만완료.
- 운영 CUA 공용Dialog:8탭31페이지91사진모두로드,320/390/1280에서가로넘침0·1장버튼만고정, 3슬라이더/남녀문구/최종누적/성별단독목업생성/생성결과이어편집확인. 실제회원생성/실공급사호출이아님. 최종91자산해시가운영빌드와일치.
- 복구: /Users/ethan/crefans-recovery/20261113/{ai-photo-expanded-api-20261113,front-ai-expanded-20261113,front-ai-expanded-v2-20261113}에직전이미지·설정. SHA/OCI태그·ID/config/layers(API43·front각15blobs)확인후서버직전태그·이번백업/tmp만정리. 활성이미지/DB/업로드/현설정보존, 기존맥복구본삭제없음.
- 증거 front .local/cosplay-category-logos-20261113/{verification.json,unit.log,types.log,layers.log,docs-target.log,browser-local.json,browser-production-photos.json,browser-production.json,production-device-proof.png,imagegen-prompts.json,photo-assets.json,image-content-v2.log,dry-run-v2.log,ship-v2.log}; API .local/ai-photo-final-prompt-20261113/{verification.json,unit.log,build.log,source-review.json,build-api.log,deploy-api.log,final-server-v2.log}. 현재요청완료; 실AI사진품질검증과이전문서계약누락은구분해남김.

## 2026-11-13 운영 확인 중 성별 단독 요청 보정
- API ai-photo-expanded/프론트front-ai-expanded 배포·복구검증 완료. 운영 확인에서 의상탭 성별만 선택 시 프론트가 outfit으로 요청해 마스크를 요구하는 경우 발견. 재현 검사 실패 확인(gender-only-before.log) 후, 명시 편집항목 없이 성별만 선택하면 마스크 없는 일반 인물 편집으로 전달하도록 수정. 결과 요약도 여성/남성 변경으로 표시한다.
- 프론트 후속 빌드 front-ai-expanded-v2-20261113로 반영 중. 서버 변경 없음. 신규 검사 포함 재검증 후 운영 화면 91사진 확인 마무리.

## 2026-11-13 구현·로컬 검증 완료, 운영 반영 진행
- 공용 UI 8탭·91개 사진(총1,051,506bytes)·의상32종 기존유지·작품6공식로고·추가아이콘3개. 남녀 실제변경/원본유지, 가슴·힙·키 독립5단계, 포즈24종(신규앉기/휴식우선), 캐논렌즈6/구도6, 단일프롬프트2000자, 결과 이미지편집.
- 프론트27/27·typecheck·계층452, 서버24/24·build 통과. 누적을 덮어쓰기로 망가뜨린 대조검사 실패 확인 후복원. 공급사대역/격리E2E DB이며 실AI편집 미호출. CUA390 8탭31페이지91사진 전부로드,320/390/1280 가로넘침0·만들기1개, 실제슬라이더/성별문구/목업1장/생성소스연속편집/로고7좌측48px 확인.
- docs/platform-api.md와design-system 동기화, current-contracts의기존누락AI2라우트만추가. 전체check:docs는이전다른라우트·스키마누락으로 Generated contracts stale 잔존, 전체문서검증 통과로표시하지않음. 증거 front .local/cosplay-category-logos-20261113/, server .local/ai-photo-final-prompt-20261113/.
- 운영 전 소스2개 SHA가99761cf와동일확인, 운영API ai-photo-single/프론트cosplay-categories 유지중. 다음 dev→prod 통합·API기존이미지에4파일overlay→프론트빌드/배포, 외부복구검증/운영확인.

- 2026-11-13 추가: 포즈12개를 더하여 총24개(의자/벤치/바닥/계단 앉기·쪼그려 앉기·벽/난간 기대기·휴식·자연스러운 스냅/걷기/돌아보기). 도촬 표현은 동의받은 인물의 자연스러운 스냅 연출로 명명. 사용자 최신 지시: 완료 후 운영 배포.

## 2026-11-13 추가 요청: 캐논 렌즈·카메라 구도·신체 사이즈 보정
- 구도6종, 공식 모델/초점거리·개방조리개 확인한 캐논 RF 렌즈6종의 AI 촬영 느낌, 신체 사이즈 보정(가슴/힙/키 비율)6종을 사진 카드로 추가. 실제 cm·실물 렌즈 촬영으로 표시하지 않는다. 성인·착의·비성적 편집, 요청한 부위만 비율 변경.
- 최종 프롬프트는 8항목까지 복합 편집. 신체 보정 시 기존 체형 유지 지시만 요청 범위에서 해제하고 나이/피부색/정체성 규칙은 보존. 성별 선택 시 별도 얼굴 표현 변경 허용. 검사/문서/운영 반영은 아직 진행 중.

## 2026-11-13 현재: 누적 프롬프트·사진 프리셋·성별 변경 구현 중
- 사용자 확정: 남녀 선택은 예시 필터가 아니라 생성 인물 성별 변경. 원본 유지/여성/남성, 최종 프롬프트에 명시. 나이·피부색·안전검사 보존. 의상+성별은 영역 참고 이미지로 처리하여 얼굴 변경을 마스크가 막지 않게 한다.
- 나머지 범위: 공식 작품 로고, 다섯 탭 요청 누적(2000자), 생성 결과 이미지 편집, 모든 프리셋 사진 카드, 서코 실내 사진. 사진 생성 진행 중.
- 합격 조건: 요청 상태·성별 실제 공급사 지시·마스크 분기·소스 연속 편집·권한/검사/한도 회귀 단위검사, 빌드, 모바일 UI/이미지 로드 및 prod/API→프론트 운영 검증. 실제 AI 편집 품질과 실기기 검증은 구분한다. 미완료·미배포.

## 2026-11-13 작품별 의상32종·카테고리 운영 배포 완료
- source0378ca6, front-cosplay-categories-20261113 운영반영. 기존8종은일반, 니케/오버워치/디아블로/진격의거인/귀멸의칼날/주술회전 각4종,총32종7분류. 새24개 image_gen 의상자산을 각각생성하고 기존보기5종에 동일하게 연결했다.
- 최종운영빌드54초·38페이지·linux/amd64/revision/카카오키포함검사0, 이미지안32자산SHA가검증소스와일치, 아카이브SHA/서버레이어대조0. 페이지/static/이미지/API200·기존리다이렉트301, API/worker/admin/DB/proxy 컨테이너와실제설정(프론트태그외)불변.
- 운영 CUA Chrome390 분류7×보기5=35조합,320/1280각7종 가로넘침0·100px보기메뉴같은행·고정만들기버튼1개·초안/동의/실제칠한mask보존 확인.32개이미지모두로드,각7분류목업1장·설정복귀 통과. 일반8종파일SHA불변. 실제외부AI편집결과·얼굴보존품질·실물기기는미검증, 기존 Generated contracts stale 미해결.
- 복구 /Users/ethan/crefans-recovery/20261113/front-cosplay-categories-20261113: 직전compact이미지·설정을 외부저장후SHA/OCI태그ID/config/layers15blobs검증,서버직전태그/임시본만정리. 맥기존복구파일삭제없음.
- 증거 .local/cosplay-categories-20261113/{verification.json,asset-prompts.json,assets-final.json,assets-preview-24-v2.jpg,unit.log,negative-category.log,types.log,layers.log,docs.log,server-input-check.log,image-content.log,dry-run.log,ship.log,browser-local.json,browser-production.json,production-device-proof.png,server-final.log}, 상세빌드 .local/ship-front-cosplay-categories-20261113/. 이번요청완료. 다른후보작품은추가승인/선정전미생성.

## 2026-11-13 작품별 의상32종·카테고리 구현/배포 진행
- 사용자 승인: 추천한 옷을 제작·카테고리화하여 운영배포. 초기추천 구성인 일반(기존8)+니케/오버워치/디아블로/진격의거인/귀멸의칼날/주술회전 각4종=총32종, 7분류. origin/prod57a99a9 기준 feat/cosplay-categories-20261113. 스킬 imagegen 내장도구로 신규24개 별도생성, 기존스타일자산 참조. 원본외형 그대로 두고 의상/소품 설명만 적용한다.
- 합격: 32개512px자산/고유ID·분류7개 count8/4/4/4/4/4/4·일반기존8보존·프롬프트300자이하·서버입력검사. 분류/보기5종 전환으로 초안/동의/마스크/선택뷰 보존·자동AI호출0·캐러셀분류내순환·각분류1장목업.320/390/PC에서 가로넘침0·작은뷰메뉴/아이콘/버튼만고정 보존. 단위·타입·계층·빌드·dev→prod·운영UI/이미지/HTTP/외부복구검증. 서버/DB코드 변경 없음, 실공급사품질은 별도.
- 근거는 아래 후보조사 공식자료. 신규썸네일은 공식이미지복사/로고가 아닌 새의상시각화이며 공식제휴로 안내하지 않는다. Blizzard Fan Art Program 제출약관·영상정책은 상용AI서비스 일반라이선스로 간주하지 않음(공식Legal문서 확인2026-11-13). 이 검토는 권리허락 취득을 의미하지 않는다. 증거 .local/cosplay-categories-20261113/asset-specs.json 및 생성출력/검증 로그. 다음 자산완료/육안검토·전체분류검증 후배포.
- 로컬검증 완료:21/21·typecheck·계층452·diff통과. 분류필터를 전체목록으로 바꾼 대조는 신규검사 실패, 복원21통과. 기존서버입력검사32개통과. 신규24종모두512WebP·육안검토, 기존8종SHA불변,32종총523350bytes. CUA390 분류7×보기5=35조합 초안/동의/마스크보존,320/1280 각분류7 가로넘침0·고정버튼1개,32개이미지로드·분류마다목업1장/설정복귀 통과. 실공급사편집결과·실물기기 미검증. 기존 Generated contracts stale 유지. 다음 통합·운영빌드/배포/운영확인. 증거 unit.log/types.log/layers.log/negative-category.log/server-input-check.log/assets-final.json/browser-local.json.

## 2026-11-13 작품별 의상 카테고리 후보 조사 (선추천·구현 전)
- 사용자 최신 지시: 기존8종은 일반 카테고리로 분류하고 니케·오버워치·디아블로 등 작품별 추가 카테고리 후보를 먼저 추천. 애니메이션·진격의거인도 포함. 이번 단계는 후보 추천 우선이며 새IP에셋 생성·카테고리 코드 변경은 아직 하지 않았다. 기존8종 일반 이동도 분류UI 구현 시 함께 적용한다.
- 추천 판단: 공식 캐릭터/의상 자료에서 구분되는 실루엣·복장 다양성을 우선하고 인기도 순위로 주장하지 않는다. 게임 후보 니케/오버워치/디아블로/원신/붕괴스타레일/젠레스존제로/리그오브레전드/스텔라블레이드/니어오토마타. 애니 후보 진격의거인/귀멸의칼날/주술회전/블리치/나루토/원피스. 화면구성 제안: 작은 게임·애니 구분→작품→의상, 기본 일반. 최종 선택 전 빈카테고리를 운영에 임의 노출하지 않는다.
- 근거 확인2026-11-13: https://nikke-en.com/ , https://overwatch.blizzard.com/en-us/heroes/?blzcmp=app , https://blizzard.gamespress.com/Diablo-IV , https://genshin.hoyoverse.com/en/character/mondstadt , https://hsr.hoyoverse.com/en-us/character , https://zenless.hoyoverse.com/en-us/main?catchSpider=1 , https://www.leagueoflegends.com/en-us/champions/ahri/ , https://blog.playstation.com/2024/04/25/stellar-blade-new-game-plus-mode-available-on-launch-april-26/ , https://www.square-enix-games.com/en_US/games/nier-automata . 일부JS/403페이지는 텍스트 확인 제한, 검색 인덱스/공식 프레스 자료와 구분. 상세 캐릭터·의상 목록과 상용 에셋 적용 판단은 선정 후 조사한다.
- 애니 근거: https://shingeki.tv/final/character/ , https://jujutsukaisen.jp/character/ , https://kimetsu.com/anime/yukakuhen/character/ , https://one-piece.com/character/ . 블리치/나루토 공식 상세페이지는 접근 제한으로 상세의상 확인 전. 우선추천 일반+니케/오버워치/디아블로/진격의거인/귀멸의칼날/주술회전, 각4~6종으로 시작하는 제안(사용자 확정 수량 아님). 의상/소품 중심이며 얼굴·인물을 해당 캐릭터로 바꾸는 기능 확장이 아니다.

## 2026-11-13 보기 선택 소형화·마스크 도구 아이콘화 운영 배포 완료
- 최종 sourceffdd4af, imagefront-cosplay-compact-20261113 운영반영. 보기메뉴 제목옆100px·투명테두리·라벨숨김, 아이콘도구 텍스트0/6개SVG. CUA 새 운영탭에서 실제 innerWidth320/390/1280 각각5형식 전부 제목한줄·넘침0·문구/동의/마스크보존·고정버튼1개, 실제칠하기/붓선택/되돌리기1개/전체지우기/목업1장씩5형식/설정복귀 확인. 실제공급사 생성품질·물리기기는 미실행.
- 단위19/19·타입·계층452통과, 최종운영빌드50초·linux/amd64/revision/카카오키포함·아카이브SHA·서버해시/레이어검증0. 페이지/static/이미지/API헬스200·기존리다이렉트301. 다른서비스 컨테이너ID·DB·프론트이미지외 설정 불변. 기존 Generated contracts stale는 미해결.
- 복구 /Users/ethan/crefans-recovery/20261113/front-cosplay-compact-20261113: 직전picker이미지와설정 SHA/OCI태그ID·config/layers15blobs 검증 후 서버직전태그·임시소스만정리. 앞선views/picker배포도 외부복구검증완료. 맥기존복구본 삭제없음.
- 증거 .local/cosplay-view-modes-20261113/{verification.json,compact-unit.log,compact-types.log,compact-layers.log,compact-docs.log,negative-undo.log,compact-dry-run.log,compact-ship.log,browser-production-final.json,production-device-proof.png,server-final.log}, 상세빌드 .local/ship-front-cosplay-compact-20261113/. 다음 작업은 위 작품카테고리 후보 추천·선정 후 분류와에셋추가.

## 2026-11-13 보기 선택 소형화·마스크 도구 아이콘화 진행
- 후속 사용자 지시: 보기형식이 이상한 위치에 크고 한 행을 차지함→의상 제목 옆100px 무테 텍스트 메뉴로 이동, 보이는 라벨 숨김(접근성 이름 유지). 붓 크기·되돌리기·모두지우기→공용 선형 붓/점3크기/되돌리기/지우개 아이콘, 툴팁·라벨·선택·disabled 유지. 기존 배포 승인 범위에서 함께 운영 반영한다. origin/prodd689e16 기준 fix/cosplay-compact-tools-20261113.
- 합격:320/390/PC에서 제목과 작은 보기메뉴 한 줄·가로넘침0·5형식 선택 가능. 붓3크기 stroke비율/되돌리기1개/전체지우기 및빈값disabled, 실제canvas·보기전환상태·1장목업 결과 확인. 관련 단위·타입·계층·운영빌드 후 dev→prod→프론트만배포. 다음 로컬/운영 검증, 기록은 .local/cosplay-view-modes-20261113/.
- 로컬:19/19·타입·계층452·diff통과. 되돌리기를 전체지우기로 바꾼 대조에서 신규검사 실패, 원복19통과. CUA 실제390에서보기5종/제목옆100px/투명테두리/숨긴라벨/아이콘텍스트0/6개SVG·실제칠하기→되돌리기/전체지우기·목업1장·설정복귀 확인. 로컬 반응형 순회는 viewport설정이 다른 활성탭에 적용돼 실제측정이 모두390이었으므로320/PC 증거로 사용하지 않는다. 운영 새탭에서 실제 innerWidth를 확인하며320/390/1280 재검증한다. 2차 front-cosplay-picker-20261113(d689e16) 배포·외부복구15blobs/HTTP검증 완료, 최신 사용자소형화/아이콘변경은 다음배포에 포함한다.

## 2026-11-13 의상 옷장 보기 5종 구현·운영 배포 진행
- 1차 front-cosplay-views-20261113(sourceba5a3f9) 배포·HTTP/복구검증 완료. 운영 CUA에서320/390/PC5형식·상태보존·목업1장씩 통과. 운영 CSS 순서 때문에 공용 SelectField의 column 선언이 보기선택 row를 덮는 문제 발견. 기능은 정상이며 `.controls .viewPicker`로 우선순위를 높여 프론트 재배포 후 운영 computedStyle=row를 재확인한다. 기존 이미지/설정은 외부 복구 저장소 검증 후 서버사본 정리 완료.
- 사용자 지시: 시안 모든 형식을 구현하고 보기 선택을 제공하여 운영 배포. origin/prod6789f6a에서 feat/cosplay-view-modes-20261113 분기. 카드/목록/의상 크게/모아 보기/입력 우선, 기본카드. SelectField로 전환하며 문구·마스크·동의·남은횟수 보존, 새로고침 영구저장은 범위에 없음.
- 합격 조건: 각 형식 의상8종 선택·직접수정·취소·mask/cosplay/1장 요청 동일, 캐러셀 이전/다음 순환은 초안을 바꾸지 않음. 입력 우선은 입력창이 옷장보다 앞, 나머지 옷장 뒤. 만들기만 고정. 모바일320/390와PC 넘침·선택·실제canvas/목업 결과 검증, 타입·계층·빌드·단위검사, dev→prod→프론트 운영 교체·외부복구 검증·운영 브라우저 확인. 서버/DB 변경 없음, 실공급사 생성품질은 별도.
- 로컬 검증 완료: 단위18/18·typecheck·check:layers452·CREFANS_E2E=true npm run build 종료0. 보기변경을 카드에 고정한 대조검사에서는 신규검사 실패, 복원 후18통과. CUA Chrome320/390/1280에서5형식 모두 가로넘침0·본문426/702/648px·고정버튼1개, 문구·동의·실제칠한canvas 보존. 형식마다 목업결과1장 생성·설정복귀 확인. 기존 문서 Generated contracts stale는 미해결. 다음 dev→prod통합·운영배포·운영검증. 증거 .local/cosplay-view-modes-20261113/{unit.log,types.log,layers.log,build.log,negative-view.log,browser-local.json,local-*.png}. 캐러셀 접근성 근거와 적용 판단은 docs/design-system.md에 기록.

## 2026-11-13 코스어 의상 선택·폴리싱 5안 완료 (운영 미배포)
- 기능 611501e를 dev→prod1639d03에 반영. 의상8종 선택→문구 직접수정→영역칠하기→1장 생성 연결. 오프숄더·크롭·짧은 치마·비치 투피스 포함. 본문 스크롤/만들기 버튼만 고정 유지. 운영은 front-ai-options-clean-20261113 그대로이며 이번 기능은 배포하지 않음.
- 단위16/16·typecheck·check:layers451·CREFANS_E2E=true npm run build 종료0, git diff --check 통과. 8개 프리셋의 기존 서버 입력검사 통과. 기존 Generated contracts stale는 미해결. 실제 공급사 생성물/얼굴 보존 품질·실물기기는 미검증.
- 내장 image_gen으로 실제 화면과 동일 의상 자산 기반의 정적 디자인 시안5종 완성: 균형 카드형/간결 목록형/의상 집중형/한눈에8종/입력 우선형. 모바일 디바이스 테두리, 기존 동의 문구와 1장 버튼 확인. 모두1200×1600 PNG, 원본비율 유지. 8종 비교가 쉬운4번 추천. 시안5종은 구현된 대체 레이아웃이 아니며 사용자 선택 전 기본2열 UI 유지.
- 증거 .local/cosplay-wardrobe-20261113/verification.json 및 browser.json, 실제 UI mobile-device-proof.png. 시안 designs/{comparison.png,01-grid.png,02-list.png,03-carousel.png,04-compact.png,05-composer.png}, 생성 프롬프트/원본경로 prompts.json, 해상도·SHA 검증 verification.json. crefans-cosplay-polish-5.zip은 PNG5개·CRC 검사 통과. 최종5안 육안 검토 완료.

## 2026-11-13 코스어 의상 선택 기능 검증·폴리싱5안 생성 진행
- 이미지젠 의상8종 완성, public/brand/ai-photo/costumes/*-v1.webp 512×512로 최적화. 본문2열옷장과 나를코스어로만들기 진입버튼, 의상문구선택/취소/직접수정, 기존outfit 마스크+cosplay 스타일 연결. 일반편집은 photo, 다른 카테고리초안보존. 안전검사는 변경하지 않고 노출일괄금지 안내를 나체·성적합성금지로 정리.
- 기존14+신규2=16/16·타입·계층451통과. cosplay스타일 전달을 photo로 바꾼 대조에서 새검사실패 후 원복/16통과. Chrome CUA390:8이미지로드/아이돌선택문구/실제canvas칠하기·동의→목업1장결과/설정복귀 확인.320 가로넘침0,PC확인. 실제공급사변신·실기기는 미실행. 썸네일 자체는 공급사참조이미지로 전달하지않는 스타일예시.
- 사용자 추가요청: 기능완료후 실제화면기반 디자인폴리싱5종 이미지. 그리드/목록/캐러셀/컴팩트/입력우선 시안생성중. 실행기능과 제안시안 구분, 사용자선택전 시안구조로 실제UI재변경하지 않음.
- 증거 .local/cosplay-wardrobe-20261113/{asset-prompts.json,wardrobe-preview.png,unit.log,types.log,layers.log,negative-style.log,mobile-catalog-390.png,mobile-320.png,desktop.png}. docs검사는 기존 Generated contracts stale로 미통과. 다음 최종빌드/자산/5시안검증→dev/prod. 운영배포미실행.

## 2026-11-13 코스어 변신·의상 선택 구현 진행
- 사용자 요청: 기존 AI 사진 편집 화면에서 나를 코스어로 만들기, 다양한 준비 의상, 노출 있는 의상 선택 지원. 최신 origin/prodec7d923 기반 feat/ai-photo-cosplay-wardrobe-20261113. 성인용 비성적 코스튬8종(메이드/세일러/고딕/마법사/사이버/아이돌/치어/비치투피스), 상품형 의상미리보기 이미지를 내장 image_gen으로 생성.
- 설계: 같은 공용 모달에 진입버튼→옷탭/의상카드→자연어 요청에 적용→기존 영역칠하기·동의→1장 생성. 의상 선택만으로 API호출 없음. 일반느낌선택3버튼은 재노출하지 않으며 코스어 모드에서만 기존 style=cosplay 계약 사용. 썸네일은 스타일 예시이며 공급사에 의상사진을 전달하는 정확복제 기능으로 안내하지 않음. 기존 마스크/1장/한도/권한/입출력moderation 유지.
- 합격: 8개 썸네일/짧은 의상 포함·카드 선택/해제·직접문구수정·일반옷편집 복귀·카테고리 초안 유지·서버전송kindoutfit/stylecosplay/mask·자동생성금지 검증, 모바일320/390와PC, 생성모형과 실제공급사 경계 기록. 원본얼굴/체형 유지 지시는 기존 서버 사용. 서버의 노출일괄금지 안내문과 실제안전정책은 구분해 정리.
- 다음: 자산생성·구현·검증→dev/prod. 이번 신규기능 운영배포는 별도. 증거 .local/cosplay-wardrobe-20261113/.

## 2026-11-13 12:08 KST AI 편집 표시 정리 운영 배포 완료
- 사용자 “운영배포” 승인. source75fbb9b의 검증한 문구삭제·사진느낌3버튼 미노출·안내왼쪽정렬을 front-ai-options-clean-20261113으로 배포. 기존14/14·타입·브라우저 검증과 소스동일 확인, 운영빌드/amd64/revision/카카오키/레이어·아카이브SHA·서버preflight/교체0.
- 운영 CUA390×844 /design-system 공용모달(목업): 무료문구false, 사진느낌그룹0, 남은횟수true, 안내left16px=본문16px, footer1장만들기 버튼1개. 공개페이지/static/이미지최적화200·리다이렉트301·APIhealth200. API/worker/admin/DB/proxy 컨테이너·현재설정(프론트이미지외) 불변. 실제 AI/실기기 검증은 미실행.
- 복구 /Users/ethan/crefans-recovery/20261113/front-ai-options-clean-20261113: 직전front-ai-single-flow 이미지·설정 보관, SHA/OCI15blobs/index태그ID/설정 검증 후 서버이전태그/임시폴더만 정리. 기존 맥복구본 삭제 없음(초과후보는별도승인).
- 증거 .local/ai-photo-hide-options-deploy-20261113/{verification.json,source-verification.json,ship.log,browser-production.json,production-device-proof.png,final-server.log}, 상세빌드 .local/ship-front-ai-options-clean-20261113/. 기존문서 Generated contracts stale 유지. 다음 실기기 사용관찰.

## 2026-11-13 AI 사진 편집 표시 정리 진행
- 사용자 연속 요청3개: 무료·한 번에1장 문구 삭제, 실사사진느낌/코스프레촬영/일상스냅 선택버튼 미노출, AI 생성 표시 및 이용 안내 라벨 왼쪽정렬. origin/prod50e268e 기반 feat/ai-photo-hide-options-20261113.
- 공용 AiPhotoDialog에서 설명span·사진느낌그룹 제거, 기본style photo 고정. 남은횟수/생성1장/고정버튼·입력·권한 유지. notice의 기존27px 들여쓰기 제거, 왼쪽 정렬. 서버 변경 없음.
- 합격: 편집화면에 무료/한번에 문구와 사진느낌그룹 없음, 남은횟수·1장 버튼 보존, 안내 왼쪽이 본문 시작과 일치·펼침동작 유지. 기존 관련검사·타입과 모바일 육안 확인. 단순문구/표시 변경이므로 새 제품테스트 추가하지 않음.
- 검증: 기존 사진편집14/14·typecheck·diff --check 통과. Chrome390에서 사진느낌그룹0개·무료문구없음·남은횟수유지, 안내라벨left16px=본문시작16px, 펼침/접힘 확인. 문서 검사는 기존 Generated contracts stale로 미통과.
- dev→prod 순서로 승격하고 최종원격ref/트리·clean·해시를 .local/ai-photo-hide-options-20261113/verification.json에 기록한다. 다음 운영배포는 별도이며 아직 미실행. screenshot mobile-device-proof.png.

## 2026-11-13 11:01 KST AI 사진 단일 생성·버튼만 고정 운영 배포 완료
- 사용자 최신 “배포” 명시 승인으로 이전 자동 검토 거절 해소. runtime source968eb80(문서만 다른 prod7b38af5와 기능 동일), front-ai-single-flow-20261113 배포. 재빌드 없이 검증한 amd64 이미지/revision/레이어/아카이브SHA 재사용. 일반 페이지·정적200/리다이렉트301/이미지최적화200/API헬스200.
- API/worker는 ai-photo-single-20261113(source99761cf)으로 먼저 반영하여 n=1 확인 후 프론트 교체. 기존 댓글시간/더보기·좋아요·미디어처리/기타서비스 유지, DB스키마 변경 없음.
- 배포된 design-system 공용 모달을 Chrome390×844에서 확인(목업 데이터): 본문702px, footer72px/버튼1개/입력0개, 본문에 원본·동의·횟수, 223.5px 스크롤 후에도 버튼top771 유지. 실제 AI/실기기 키보드 미실행. 기존 프론트14+서버21=35개·타입/계층/빌드 증거의 기능 코드는 불변. 기존 Generated contracts stale는 미해결.
- 복구 /Users/ethan/crefans-recovery/20261113/front-ai-single-flow-20261113: 직전front-comment-time-menu 이미지, 전체SHA·OCI15blobs·태그/ID·설정 검증 후 서버이전태그/임시본만 정리. API복구41blobs도 검증/정리 완료. 기존 맥 복구파일 삭제 없음(보관수 초과 후보는 별도 승인 필요).
- 증거 .local/ai-photo-single-flow-20261113/{verification.json,ship.log,browser-production.json,production-device-proof.png}, 빌드/상세배포 .local/ship-front-ai-single-flow-20261113/. 다음 실계정 실제 생성 품질과 실물 키보드는 별도 확인.

## 2026-11-13 AI 단일 생성 수정 prod 반영·운영 승인 대기
- 기능 원본 front52a3a1e/server1b23133을 dev→prod 승격: front968eb80, server99761cf. 프론트14/14·서버21/21·타입/계층·각 빌드 통과, 공용 모달320/390/PC에서 본문426/702/648px, 고정영역72px에 버튼1개만 확인. 본문 입력·동의·횟수·원본/결과액션과 목업생성1장 확인.
- 프론트 운영이미지 front-ai-single-flow-20261113 빌드53초·revision/카카오키/레이어·보관아카이브SHA·서버 읽기전용 preflight 통과. 서버 새이미지는 아직 만들지 않음.
- 실제 운영 미변경: 원격 API파일 전송/이미지빌드 요청이 자동 승인 검토에서 거절됨. 사유: 이전 사용자의 prod까지만 머지 범위를 넘는 배포로 판단. 우회하지 않고 현 수정본 API+프론트 함께 배포할지 사용자 클릭형 승인 질문을 보냄. 현재 운영 front-comment-time-menu-20261113/APIcolorful-comments-20261113 유지. 사용자가 승인하면 준비된 .local/ai-photo-single-flow-20261113/의 API context·deploy-api.sh와 프론트 ship-verified.sh로 이어간다.
- 증거 각 .local/ai-photo-single-flow-20261113/verification.json. 프론트 mobile-device-proof.png·browser.json. 실제 AI/실기기 키보드 미실행, 기존 docs Generated contracts stale 유지.

## 2026-11-13 AI 단일 생성·본문 스크롤 검증
- 프론트14/14, 타입/계층 통과. 서버21/21(격리DB+공급사대역). Chrome CUA:320×568 본문426px/고정72px/버튼1개·입력0개, 스크롤441px 후에도버튼하단유지.390×844 본문702px, PC1280×900 본문648px/넘침없음. 예시→직접수정·동의→목업1장 생성·결과 본문액션·설정복귀 확인. 실제AI/실기기키보드는 미실행.
- 문서 check:docs는 기존 Generated contracts stale로 미통과. 증거 .local/ai-photo-single-flow-20261113/{unit.log,types.log,layers.log,docs.log,browser.json,*png}. 다음 양쪽 dev→prod·운영이미지 빌드/교체. 복구파일은 외부비공개 저장소에서검증후 서버사본만정리.

## 2026-11-13 AI 사진 1장 생성·버튼만 고정 수정 진행
- 사용자 요청: 2장→1장, 하단 고정은 만들기 버튼만, 나머지는 보통 흐름. 최신 origin/prod87b0628에서 feat/ai-photo-single-flow-20261113. 원본도 본문으로 옮겨 스크롤 높이를 확보하고 입력·동의·횟수 및 결과 액션을 본문에 포함. 기존 입력/동의/마스크/허용/한도·실패보존 유지, 하루10회 유지.
- 합격: UI/목업/서버 n=1·결과1개, footer 안 버튼1개 외 입력/횟수 없음, 원본·필드/결과액션은 body 하위, 모바일320/390/PC에서 스크롤 높이와 버튼고정 확인. 서버 대응 브랜치(172f7be기준) 함께 반영.
- 다음: 관련검사·브라우저·빌드→dev/prod→API/프론트 운영 반영, 복구본 검증 후 서버 임시본 정리. 증거 .local/ai-photo-single-flow-20261113/. 외부 AI 실제 호출은 하지 않음.

## 2026-11-13 10:15 KST 댓글 상대시간·신고 더보기 운영 배포 완료
- feat5bb56b7→dev/prod3619e1d → frontend front-comment-time-menu-20261113. 공용 댓글/답글 시간은 방금/n분/n시간/n일 전, 전체 KST 날짜 title 보존. 신고는 헤더 오른쪽44px 더보기에만 표시. 본인 수정삭제·삭제 자리표시·신고창은 유지.
- 관련 단위4+연결3=7통과, 타입/계층451·diff --check0. linux/amd64 운영 빌드57초0·카카오키 포함·이미지 revision/레이어 일치·공개 페이지200·옛 경로301·static/최적화이미지200·API헬스200. check:docs는 기존 Generated contracts stale로 미통과.
- CUA local320/390 메뉴→신고창·Escape·바깥닫기·가로넘침0. 실제 운영 사용자가 보낸 카페인중독 게시물390에서 댓글10시간 전·답글9시간 전, 시간/하트/답글 동일 줄, 더보기 안 신고 확인. 실제 신고/좋아요 제출·실기기 검증 없음(페이지 조회수 일반 노출은 발생 가능). 증거 .local/comment-time-menu-20261113/{verification.json,production-device-proof.png,production-menu.png,unit.log,social.log}; 빌드/배포 .local/ship-front-comment-time-menu-20261113/.
- 직전 front-colorful-comments는 맥 /Users/ethan/crefans-recovery/20261113/front-comment-time-menu-20261113에 보관, SHA/OCI15blobs/index태그ID/설정 검증을 이번 복사배포 스크립트에 추가하여 서버 사본 삭제 전에 확인. 서버 임시본/이전태그 정리, API·worker·admin·DB·proxy 컨테이너 그대로. 기존 맥 복구본 삭제 없음(초과 후보는 별도 승인 필요).
- 다음: 운영 실기기 사용 관찰. 기존 전체 소셜4실패/문서stale는 이번 범위 밖에 남김.

## 2026-11-13 댓글 표시 수정 검증
- 날짜/기존 KST/좋아요 단위4개, 댓글 본인수정삭제·피드/상세좋아요·신고메뉴 연결3개 통과. 타입/계층451·diff --check 통과. CUA Chrome320×568: 가로넘침0, 일반댓글 시간/하트/답글 동일 줄. 390×844: 오른쪽 위 메뉴·신고창 연결·Escape/바깥 클릭닫기 확인. 실제 신고 접수는 하지 않음.
- 증거 .local/comment-time-menu-20261113/{unit.log,social.log,types.log,layers.log,browser.json,mobile-320.png,mobile-390.png}. 다음 dev→prod·프론트 운영이미지 배포, 원래 API/worker/DB/설정 유지.

## 2026-11-13 댓글 상대시간·신고 더보기 수정 진행
- 사용자 모바일 캡처: 긴 절대날짜+신고가 두 줄로 밀림. 합격 조건: 댓글/답글 ISO→방금/n분/n시간/n일 전, 전체 KST 날짜 title 보존, 신고는 작성자 헤더 오른쪽44px 더보기에만 표시, 클릭/키보드/바깥닫기·기존 신고 모달 유지. 본인 수정삭제/읽기전용/삭제 자리표시는 유지.
- origin/prod9f07045에서 feat/comment-time-menu-20261113. 공용 CommentRow만 변경하여 피드·상세·답글 동기화. 상대시간은 다른 메시지/알림 날짜에 영향 없음. 다음: 관련 단위·모바일390/320·키보드 확인, dev→prod 후 프론트만 배포·복구 검증. 서버 변경 없음. 증거 .local/comment-time-menu-20261113/.
- 메뉴 기준: W3C APG https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/ (2026-11-13 확인), button aria-haspopup/expanded·menu/menuitem·열림시포커스/Escape복귀 적용. 운영 실계정 신고 제출은 하지 않음.

## 2026-11-13 09:55 KST 알록달록 아이콘·사진 편집·댓글 좋아요 운영 배포 완료
- 사용자 “배포” 승인. 아이콘 feature251e923→dev/prod71a6cc6. 공용 AiPhotoCategoryIcon은 검색 카테고리와 같은 colorful-flat-v3 PNG5종을 사용(512px 원본, PC26px/모바일24px). 사진편집9안/프리셋60문구·댓글/답글 하트도 포함.
- 운영 frontend front-mypage-menu-20261113→front-colorful-comments-20261113. linux/amd64 build0·revision71a6cc6·카카오키 번들검사·레이어 일치·정적/최적화이미지/리다이렉트 확인. 프론트16개·typecheck·계층451 통과. Docker 인증도우미 멈춤은 별도 auth없는 CLI설정, macOS shasum locale은 LC_ALL=C로 해결 후 dry-run/실행0.
- API/worker도 colorful-comments-20261113 반영(서버 소스5feb470, 기존 미디어처리 이미지 위 4파일). 서버29/29. 공개 댓글1·답글1 likes/liked 계약, 비로그인 좋아요401 확인. 운영 실계정 쓰기/AI실생성/실기기 검증은 하지 않음.
- 운영 CUA Chrome390×844 /design-system의 공용 모달(목업 데이터)에서 아이콘5개 로드/24px·모습 확인. /service/studio는 비로그인 상태라 로그인 안내만 확인. 공개 PNG5개 HTTP200 및 원본 바이트 일치, 최적화200·health ready. 증거 .local/colorful-deploy-20261113/{verification.json,http-verification.json,browser-production.json,mobile-device-proof.png}; 이미지 빌드/배포 로그 .local/ship-front-colorful-comments-20261113/.
- 복구: /Users/ethan/crefans-recovery/20261113/front-colorful-comments-20261113 (직전 front-mypage-menu, OCI15blobs·index/tag·SHA·설정 아카이브 검증). API복구도39blobs 검증. 검증 후 서버 이전태그/백업/임시폴더 정리, 현재 컨테이너/DB/설정/업로드 보존. 맥 기존 복구자료는 삭제하지 않음.
- 미해결: 기존 소셜 모바일 검사4실패·문서 Generated contracts stale 그대로. 복구 이미지 보관수 초과 후보는 별도 목록·사용자 승인 필요. 이번 배포 검증을 실계정 AI 품질/실기기 검증으로 확대하지 않는다.

## 2026-11-13 알록달록 아이콘 적용·운영 배포 진행
- 사용자 배포 요청. origin/prod467349c 기반 feat/ai-photo-colorful-icons-20261113에서 AI 사진편집 카테고리 공용 SVG를 채택된 colorful-flat-v3 PNG5개로 교체. PNG는 검색 카테고리 스타일, 라벨/프리셋/권한 동작 유지.
- 합격 조건: 5개 정확한 PNG 매핑·투명도/해시, 기존 사진편집/댓글 검사 및 타입/계층·운영 이미지 빌드, dev→prod 후 API/worker와 프론트 배포. 공개 PNG 바이트·API 헬스/인증 거절·모바일 아이콘 확인. 운영 미디어 처리/기존 법률/설정 보존, 복구본 맥 외부저장·검증 후 서버 임시본 정리.
- 현 운영 front-mypage-menu-20261113 / API media-processing-20261113. 서버는 prod5feb470의 AI종류/댓글좋아요 변경4파일만 현재 이미지에 덮어 운영 전용 변경을 보존한다. DB 스키마 변경 없음. 증거 .local/colorful-deploy-20261113/. 기존 문서 계약 stale과 소셜 실패4건은 별도.
- 다음: 검증·브랜치 승격·API 먼저/프론트 다음 배포·운영 확인·복구검증. 이전 복구파일 삭제는 별도 승인 대상이며 이번에는 삭제하지 않는다.

## 2026-11-13 댓글 좋아요 dev→prod 통합 (운영 배포 제외)
- 사용자 요청 범위: 댓글·답글 좋아요 추가, 기존 지시에 따라 prod까지만 머지. release/comment-likes-dev-20261113에서 feature를 no-ff 통합(0463a9f), 충돌 없음. 기능 커밋과 통합본 전체 트리 동일 확인으로 기존 빌드/검증 증거 유효. 실제 dev worktree는 변경하지 않음.
- 프론트 버튼2/2·피드/상세/답글 연결1/1 재통과, 서버 관련22/22·양쪽 빌드 통과. 기존 소셜 실패4개 및 Generated contracts stale은 미해결로 유지. 상세 증거 ../crefans_front-comment-likes/.local/comment-likes-20261113/verification.json.
- 일반 push dev→prod 순서, 최종 원격 ref·기능 포함·트리/작업폴더 상태를 .local/comment-likes-20261113/merge-verification.json에 기록. 운영 배포·컨테이너·운영DB·설정 변경 없음.

## 2026-11-13 댓글·답글 좋아요 구현 (prod 머지 대상, 운영 미배포)
- 사용자 요청: 댓글 좋아요 추가. origin/prod33f8a62에서 feat/comment-likes-20261113 분기. 앞선 prod까지 머지만/미배포 경계를 유지한다.
- 합격 조건: 피드 인라인·상세 댓글/답글의 하트/개수, 성공 응답 뒤 갱신, 중복 클릭 차단·실패 시 상태 보존, 읽기전용 비활성·삭제 자리표시 제외, 로그인/게시물/댓글 상태 권한은 서버 검사.
- 공용 CommentLikeButton/CommentRow, 댓글 모델 likes/liked·likeComment, 실제 PUT 어댑터와 목업 액션 연결. 계정 세대가 바뀐 응답은 반영하지 않음. 비로그인은 기존 로그인 필요 모달. 게시물 전체 좋아요와 분리. 답글은 지연 로드된 목록에도 동일 버튼을 사용한다.
- 검증: 새 버튼2/2, 피드/상세/답글 연결1/1. 피드 액션 전달을 제거한 대조에서 연결 검사 실패 후 원복/재통과. 기존 소셜 전체39개35통과4실패, 기준선33f8a62의38개34통과4실패와 같은 실패명(모바일갤러리4개), 새 실패 없음. typecheck0·계층0·CREFANS_E2E=true npm run build0·diff --check0. 서버22/22.
- 수동 Chrome/CUA 목업390: 댓글0→1→0, 답글펼침/0→1;320: 가로넘침없음/44×32하트;1280:답글취소1→0 확인. 실제 인증은 서버 HTTP검사로 확인, 실기기·운영은 미실행. 증거 .local/comment-likes-20261113/{unit.log,wiring.log,social.log,baseline-comparison.json,negative-wiring.log,build.log,browser.json,*png,verification.json}.
- docs/design-system.md 갱신. check:docs는 기존 Generated contracts stale 때문에 미통과(새 라우트는 서버 의미문서/OpenAPI/계약목록에 반영). 문서 증거 재생성만으로 통과 처리하지 않음.
- 다음: 서버 대응 브랜치와 함께 dev 통합·prod까지만 반영. 운영배포/운영DB/설정 변경 없음. 실기기와 운영 확인은 별도.

## 2026-11-13 AI 사진 편집 dev→prod 머지 (운영 배포 제외)
- 사용자 명시 지시: “다되면 prod까지 머지만”. 기존 dev worktree/미커밋 자료를 건드리지 않고 origin/dev 기반 release/ai-photo-editor-dev-20261113에서 작업.
- 880a9a3 위에 feature b1f4c70 통합(5097981). PROGRESS.md 충돌은 양쪽 기록을 모두 보존, 기능 코드 충돌 없음. 기존 마이페이지 변경(AccountPages/Icon) 유지. 서버 대응 feature619b175도 함께 dev→prod 반영 대상.
- 통합본 검증: npm run typecheck0, check:layers0(450파일), studio-ai-photo+my-profile-actions14/14, CREFANS_E2E=true npm run build0, diff --check0. 서버 통합본 build0 및 AI사진7+OpenAPI14=21/21. 구현 시 기존 문서 계약/증거 만료는 여전히 미해결이며 전체 문서 통과로 주장하지 않음.
- 일반 push만 사용해 dev→prod 순서로 승격하고 최종 origin/dev·origin/prod 이력/트리 일치를 .local/ai-photo-prod-merge-20261113/merge-verification.json에 기록한다. 기능 원본 검증과 스크린샷은 ../crefans_front-ai-photo-editor/.local/ai-photo-editor-20261113/. 운영 배포·실제 AI 생성·컨테이너/DB/설정 변경은 하지 않음.

## 2026-11-13 AI 사진 편집 9안 구현 (검증 완료, 운영 미배포)
- 사용자 선택: 정적 시안 09 미리보기 고정형. 기준 origin/prod cb65370, feat/ai-photo-preset-editor-20261113, worktree /Users/ethan/repository/crefans_front-ai-photo-editor. 기존 worktree/미커밋 변경은 보존.
- 합격 조건: 사진·하단 직접 입력/생성 고정 + 카테고리/예시 영역 내부 스크롤, 옷/메이크업/표정/포즈/배경 플랫 아이콘5개, 고정 자연어60문구(12개/분류·3개씩4페이지), 직접 수정/적용취소/분류별 초안, 더보기만으로 생성·초안삭제 없음, 기존 동의/마스크/한도/결과/확대 보존.
- 구현: 공용 AiPhotoDialog/CSS, AiPhotoCategoryIcon, ai-photo-presets.ts. 서버와 목업이 같은 컴포넌트를 사용한다. 전체 화면 모바일390×844·320×568, PC1280×900 확인. 입력 자동 포커스 없음; 모바일 직접입력 포커스 중 사진을 접고 PC에서는 유지. 320×568은 사진64px/목록138px, 목록 스크롤284px 뒤에도 사진Y117·생성하단552px 유지(브라우저 확인). 실제 휴대폰 키보드는 미실행.
- 서버 feat/ai-photo-categories-20261113도 함께 변경: kind makeup/expression 허용과 전용 편집 지시, OpenAPI/문서 동기화. 기존3종에 임의 매핑하지 않음. 두 작업을 함께 릴리스해야 한다. 실제 AI 품질/공급사/운영 검증 아님.
- 검사: 프론트 typecheck0, check:layers0(450파일), studio-ai-photo13/13, CREFANS_E2E=true npm run build0(격리 .next-e2e), diff --check0. 프리셋 입력 동작을 제거한 대조 검사에서 새 테스트 실패 확인 후 원복/13개 재통과. 서버 build0, AI사진7/7, OpenAPI14/14(격리E2E DB+AI 대역).
- 수동 브라우저: 같은 디자인 카탈로그에서5분류·문구선택·더보기 초안 유지·직접수정·대역생성결과·설정복귀·작은화면·PC 입력시사진유지 확인. 카탈로그의 기존 정상/빈사진/오류/안전차단/한도 상태 유지. 증거 .local/ai-photo-editor-20261113/{browser.json,mobile-390-final.png,mobile-320.png,desktop-1280.png,mobile-results.png,verification.json,*log}.
- 문서 범위: docs/design-system.md 실제UI 설명 갱신, W3C APG 모달/탭 근거(2026-11-13 확인) 기록. check:docs는 기존 Generated contracts stale 및 다수 과거 evidence expired로 미통과. 자동 계약 재생성은 기존 누락 API/스키마까지36줄 변경되어 이번 커밋에 섞지 않고 서버 .local에만 보관 후 복원. docs 증거를 갱신해 통과로 꾸미지 않음.
- 남은 일: dev 통합/원격 반영/운영 배포는 미실행. 실제 공급사 결과·실기기 키보드 확인은 별도. 기존 전체 문서 계약/증거 만료는 별도 정리 필요. 프론트와 서버를 동시 릴리스할 것.

## 2026-11-13 01:08 KST 마이페이지 스튜디오 버튼 항상 표시·설정 아이콘 세 줄 메뉴 운영 배포
- 사용자 요청. AccountPages 커버 버튼: 스튜디오 링크를 크리에이터 여부와 무관하게 표시(비크리에이터는 기존 스튜디오 전환 안내→크리에이터 시작하기), 설정 링크 아이콘 settings(톱니)→menu(세 줄, Icon.tsx에 추가), aria-label '설정' 유지.
- 검증: 신규 tests/my-profile-actions.test.cjs(비크리에이터·크리에이터 모두 스튜디오 1개, 설정 아이콘 경로; 대조: 조건 되돌리면 실패). 기존 crefans-account 마이페이지 테스트는 useRouter 대역 문제로 원래 실패(기준선 16건에 포함)라 별도 파일로 작성. npm test 594/610(실패 16 동일), typecheck 0, 목업 /preview/me 모바일 캡처 확인. 운영 prod f721663 → crefans-front:front-mypage-menu-20261113, 번들 아이콘 경로 확인, 이전 이미지 /Users/ethan/crefans-recovery/20261113/front-mypage-menu-20261113.

## 2026-11-13 00:5x KST 게시물 사진 '처리 중' 표시 운영 배포 완료
- 사용자 보고(캡처): 글 작성 직후 사진이 워터마크 처리 중이면 게시물에 사진이 아예 안 보임. 원인: 서버 service.post()가 PROCESSING 이미지를 목록에서 뺐음(영상만 processing:true로 포함).
- 서버 prod b6809d3: 처리 중 사진도 processing:true로 포함(파일 URL은 프론트가 요청하지 않음). 프론트 prod 1221d7c: VideoProcessing에 kind='image'('사진 처리 중 · 완료되면 사진이 자동으로 나타나요', 사진 아이콘, role=status), 게시물 단일·갤러리·전체 보기·타일·공유 미리보기에서 처리 중 사진은 자리 표시만, 게시물 상세를 보는 동안 처리 중 미디어가 있으면 5초마다 그 게시물만 다시 읽음(최대 2분).
- 검증: 서버 platform-watermark 8/8(+처리 중→완료 단언, 대조: 필터 되돌리면 실패), 관련 묶음 새 실패 0(access 통합 6건은 기준선 동일). 프론트 593/609(실패 16건 기준선 동일), 새 테스트 2(대조 확인). 운영: API media-processing-20261113(service.js SHA 46686d99… 일치), 프론트 front-media-processing-20261113, 번들 문구 확인. 실제 처리 중 게시물 화면은 운영에서 재현하지 못함(처리 시간이 짧아 다음 사진 게시 때 확인 필요).
- 복구본 /Users/ethan/crefans-recovery/20261113/media-processing-api-20261113(photo-limit 이미지), front-media-processing-20261113.

## 2026-11-13 00:4x KST AI 가이드 답변 바로 가기 버튼 운영 배포 완료
- 사용자 요청(캡처: '크리에이터 시작하기를 눌러…' 답변): 답변이 가리키는 서비스 화면으로 클릭 한 번에 이동. lib/crefans/advisor.ts advisorShortcuts — 고정 허용 목록(크리에이터 시작하기 /studio/start·게시물 작성·멤버십·출금 신청·정산 계좌·출금 PIN·콩 후원·출금·고객센터 문의), 답변 글(찾은 답이면 질문도)에 맞는 것 최대 3개, 모델이 준 URL은 쓰지 않음. AdvisorChat 답변 아래 파란 알약 버튼(nav '바로 가기'), 누르면 창 닫고 이동. 목업 대역에 '크리에이터' 답변 추가.
- 검증: support-advisor 10/10(+1, 대조: 버튼 렌더 제거 시 실패), npm test 591/607(실패 16건 기준선 동일), typecheck 0. 목업 모바일 375 화면 확인·클릭 시 /preview/studio/start 이동. 운영 prod 82f7ae8 → crefans-front:front-advisor-shortcut-20261113, 이전 이미지 /Users/ethan/crefans-recovery/20261113/front-advisor-shortcut-20261113 검증. 운영 실제 질문 1건('크리에이터 전환은 어떻게 하나요?') → 버튼 '크리에이터 시작하기' href /service/studio/start 확인. guide.crefans.com의 AI 가이드(별도 코드)는 미적용.

## 2026-11-13 00:1x~00:35 KST 인증 배지=파트너 계약, 배지 있어야 출금 + 사진 업로드 50MB 운영 배포 완료
- 사용자 결정(/ask-me 2026-11-12): 배지(creators.is_verified)=크레팬스 파트너 계약. 출금 신청·이체 기록 모두 서버에서 차단(403 PARTNER_CONTRACT_REQUIRED), 계좌·PIN은 계약 전 허용, 배지 해제 시 미지급 신청은 보류(자동 반려 아님, 잔액 유지), 약관 6조 배포일 시행(2026-11-13.partner.1), 배지 문구 "크레팬스와 파트너 계약을 맺은 크리에이터예요", 출금 화면 안내+계약 문의 버튼, 계약 없는 기존 배지 보유자는 사용자가 콘솔에서 직접 해제.
- 서버 prod 4929ca4: partner-policy.ts, finance/beans verifyPin·requestWithdrawal·authorize·requestPayout 게이트, payout() quiet/strict/off(worker는 보류, 수동 paid·콘솔 approve 거부, rejected 허용), 지급 목록 holdReason partner-unverified, studio 응답 payoutPartner, 회원가입 게이트 시행일 비교 UTC→KST 버그 수정(KST 자정 시행 약관이 09시까지 가입을 막던 문제), 사진 상한 5MB→50MB(IMAGE_UPLOAD_MAX_BYTES).
- 프론트 prod ff8446d: PartnerPayoutNotice(멤버십·콩 출금 화면), 배지 설명, 정산 기준·FAQ 문구, 사진 브라우저 최적화(lib/design/image-optimize.ts 긴 변 4096px·WebP 0.9, 실패 시 원본) + 한 장 50MB. 관리자 prod fa937a6: 보류 사유 "계약 미확인 (인증 배지 없음)", 배지 부여·해제 확인창 출금 영향 안내. 가이드 feat/partner-payout-gate 766d88d(운영 릴리스 117ec9c 위 문서 커밋 1개): 출금 자격 절, 배지 의미, 50MB.
- 검증: 서버 테스트 직렬 실행 기준선(prod 9fd2de9) 대비 새 실패 0(기준선 실패 34건은 환경 의존 동일 목록), 새 테스트(멤버십·콩 배지 없음, KST 가입 게이트, 50MB HTTP 업로드) 및 대조 검사(게이트·보류 사유·KST·상한 되돌리면 실패) 확인. 프론트 기준선 대비 새 실패 0(16건 동일), 관리자 18/18(타입 오류 14건은 공유 node_modules의 @dnd-kit 부재, 기존).
- 배포: API 오버레이 privacy-rrn→partner-payout-20261113→photo-limit-20261113(겹친 파일이 prod 빌드와 SHA 일치 확인), 프론트 front-partner-photo-20261113(ship-image.sh), 관리자 partner-20261113, 가이드 정적 107파일. 운영 확인: 약관 페이지 2026.11.13 시행·6조 문구, 가이드 2쪽, 프론트·관리자 산출물 문구, 미인증 요청 401. 실제 배지 없는 계정으로 운영 출금 시도는 하지 않음(테스트로 대체).
- 복구본 /Users/ethan/crefans-recovery/20261113/: partner-payout-api(privacy-rrn 이미지), photo-limit-api(partner-payout 이미지), front-partner-photo, partner-admin(payout-scope), guide-partner-photo(previous.tgz) — 모두 blob/인덱스 또는 파일 해시 검증 후 서버 사본 정리. 서버 docker 빌드 캐시 19.5GB도 정리함(요청 외, 재생성 가능).
- 남은 일: 복구 저장소 API·프론트·관리자 묶음이 구성요소별 3개를 넘음 → 삭제 후보 승인 필요. 배지 없는 기존 크리에이터 배지 해제(사용자). 실물 휴대폰에서 큰 사진 업로드 확인(첫 크리에이터에게 재시도 요청). 맥 디스크 95%.

## 2026-11-12 13:5x KST AI 가이드 핵심 문장 하이라이트 운영 배포 완료 (가이드→crefans.com→API 순)
- 가이드: release/advisor-highlight-prod 117ec9c 정적 교체(107파일 해시·12경로 200·컨테이너 불변), 복구본 /Users/ethan/crefans-recovery/20261112/guide-advisor-highlight/previous.tgz. 증거 crefans_server/.local/guide-advisor-highlight-20261112/.
- crefans.com: prod 774bf69 → crefans-front:front-advisor-highlight-20261112(레이어 일치), 이전 이미지 /Users/ethan/crefans-recovery/20261112/front-advisor-highlight-20261112 검증.
- API: crefans-api:advisor-highlight-20261112 = payout-hardening-20261111 위에 guide-advisor.ts/.js만 덮음(prod 93a9f65, 운영 파일 diff 는 이번 변경분만, 이미지 안 js SHA 50bc4eb9… 일치). api·worker 교체, health ready, 다른 컨테이너·설정 불변. 이전 이미지·설정 /Users/ethan/crefans-recovery/20261112/advisor-highlight-api-20261112(인덱스 ID·blob 27개 SHA 검증) 후 서버 백업·임시 폴더 삭제, 이전 태그 해제. 증거 crefans_server/.local/advisor-highlight-deploy-20261112/.
- 운영 실제 질문 2건(가이드 '구독을 해지하면 바로 못 보나요?', crefans.com '콩은 어디에서 충전하나요?'): 각 응답 201, 원문 표시 1쌍, 화면 mark 1개(핵심 문장) 확인·캡처 육안 확인. 실물 iPhone 미검증. AI가 매번 표시를 넣는지는 모델 지시 준수에 달려 있음(없으면 하이라이트 없이 그대로 표시).
- 복구 저장소 api 이미지 묶음이 RETENTION 기준(구성요소별 최근 3개)을 넘었을 수 있음: 삭제는 목록 승인 후.

## 2026-11-12 고객센터 AI 가이드 핵심 문장 하이라이트 (feat/advisor-highlight)
- 사용자 요청: 답변 중 질문에 대한 핵심 부분 하이라이트. 결정: 서버(crefans_server 93a9f65)가 핵심 문장 1개를 ==…==로 표시, 화면은 <mark class=mark>(노란 형광펜)로 그림. 굵게는 안에서도 유지, 짝 없는 == 는 숨김, 타이핑 공개 중에도 유지.
- 변경 lib/crefans/advisor.ts(parseInline mark), AdvisorChat.tsx(연속 mark 묶어 하나로), advisor.module.css(.mark), tests(+1).
- 검증: typecheck 0, check:layers 448, support-advisor 9/9(대조: mark 분리 제거 시 신규 실패), npm test 586/602(실패 16건 기준선 동일).

## 2026-11-12 12:40 KST 고객센터 AI 가이드 개선 운영 배포 완료
- feat a82f49e → dev f504b2f → prod c211758(dev와 소스 동일). ship-image.sh --tag front-advisor-kt-20261112: dry-run 통과 후 교체, 레이어 일치, 운영 front-pin-hardening-20261111 → front-advisor-kt-20261112. 이전 이미지는 /Users/ethan/crefans-recovery/20261112/front-advisor-kt-20261112 로 옮겨 검증, 서버 태그 정리. 디스크 74%.
- 운영 확인: crefans.com/service/support 에서 대역 답변으로 PC Chromium·모바일 WebKit 다른 질문·멈추기·다시 묻기·제목·구분선·맨 아래로 통과. 실제 AI 질문 1건(결제 카드 변경) 201·found·출처3·쿠키 미전송·제목 표시 통과(같은 검사를 공백 비교 수정 후 재실행해 실제 질문은 2건 사용). 증거 .local/advisor-kt-20261112/live-shots/. 실물 iPhone 미검증.

## 2026-11-12 고객센터 AI 가이드에 KT 마이 AI 참고 개선 이식 (feat/advisor-kt-ux)
- 사용자 요청: 가이드 사이트(guide.crefans.com, 같은 날 운영 배포)에 넣은 4가지를 crefans.com 고객센터 AI 가이드에도 똑같이 적용하고 운영 배포. ①추천 질문 12개·'다른 질문 ↻' ②대기 중 '가이드에서 찾고 있어요'+멈추기 ■(요청 취소, 늦은 응답 버림, 보관 안 함, '다시 묻기') ③질문을 굵은 제목(role=heading level3)+구분선 ④위로 올려 볼 때만 '맨 아래로 ↓'. 👍👎 평가는 제외(사용자 결정).
- 변경: components/crefans/AdvisorChat.tsx·advisor.module.css, lib/api/advisor.ts(취소 신호+30초 시간 제한, 취소 시 ABORTED), useServiceModel·types(askAdvisor에 signal), tests/support-advisor.test.cjs(+2).
- 검증: typecheck 0, check:layers 448, support-advisor 8/8. 대조: abort 제거/늦은 응답 차단 제거 시 각각 실패. npm test 583/599, 실패 16건은 origin/prod 기준선과 번호까지 동일(이번 변경과 무관). 목업 /preview/support 브라우저(PC Chromium1440·모바일 WebKit390) 다른 질문 3묶음·멈춤 후 늦은 답변 버림·미보관·다시 묻기·제목·구분선·맨 아래로 통과, 캡처 육안 확인(.local/advisor-kt-20261112/). 실물 iPhone 미검증.
- 서버 하루 한도: 멈춰도 서버가 이미 받은 질문은 한도에 포함될 수 있음.

## 2026-11-11 FAQ·이벤트 출금 문구 (feat/pin-hardening-ui, 커밋·미배포)
- 서버 약관 6조 개정(2026-11-11.payout.1, 배포일 즉시 시행)과 같은 내용으로 FAQ 2개·프로모션 이벤트 안내 2곳 변경: 결제는 아직 청구 안 함, 출금은 회사가 공지한 시작일부터 확인된 본인 명의 계좌로 운영팀이 직접 이체·시작 전 송금 없음. e2e beta-policy 기대 문구 갱신.
- 검증: support-faq-policy·crefans-events 9/9, typecheck 0. check:docs는 ../crefans_server 기본 체크아웃이 낡아 기준선부터 실패(환경).

## 2026-11-11 출금 PIN 흔한 번호 사전 차단·e2e PIN 변경 (feat/pin-hardening-ui, 커밋·미배포)
- 서버 feat/payout-hardening(c57fbb1·a1d1222)과 짝: 서버가 흔한 PIN을 400 WEAK_PIN으로 거부하므로, 설정 화면 1단계에서 같은 규칙(`hooks/usePinPad.ts` isWeakPin)으로 먼저 막아 PASS 본인인증을 낭비하지 않게 함. 판단 기준은 서버.
- 서버 시드 PIN 123456 → 246813이라 실 API e2e(service·beans·promotion-payout) 입력값 변경, 오답 문구 '출금 PIN을 확인해주세요.'로 통일.
- 검증: typecheck 0, 단위 실패 목록 origin/prod 기준선과 동일, PIN UI 12/12, e2e pin-pad·service·beans·promotion-payout·bean-refund-closing 31건 통과(CREFANS_SERVER_DIR=../crefans_server-payout-hardening). 배포 순서: 서버와 함께(서버 먼저면 흔한 PIN이 PASS 뒤에 거부될 뿐 동작은 안전).

## 2026-11-11 PIN 패드 디자인 C안(바텀시트) 적용 (feat/pin-pad-sheet)
- 사용자: 업계 표준 5종(A 브랜드색 하단 키패드·B 원형 키·C 바텀시트·D 6칸+격자 보안 키패드·E 다크) PC/모바일 시안 중 C 선택. 시안 이미지 crefans_front-pin-pad/.local/pin-pad-variants/.
- 변경: pin-pad.module.css를 밝은 배경·1px 구분선 키패드로, 다이얼로그 안에서는 가장자리·하단까지 붙임. 출금 확인 2곳 Dialog fullscreenOnMobile→sheet. 삭제 아이콘 외곽선형. 인라인(설정) 화면은 테두리 둥근 블록.
- 검증: typecheck 0, PIN 단위 14/14, e2e pin-pad(모바일 시트 하단=화면 하단·상단 여백, PC 키패드 하단=카드 하단) 2/2, bean-refund-closing 통과. 캡처 .local/pin-sheet-20261111/.

## 2026-11-11 출금 PIN 재설정 페이지 (feat/pin-reset, 커밋·미배포)
- 요청: "PIN 재설정 페이지도 있어야하는데". 서버 `POST /studio/pin`은 이미 PASS(withdrawal-pin) 증명으로 덮어쓰기·기존 출금 승인 회수를 하므로 서버 변경 없음. 현재 PIN 확인 없이 PASS로 재설정(잊은 경우 겸용).
- 구현: `studio/security/reset`(service·preview 라우트 허용·탭 제목), `WithdrawalSecurityPage` reset 모드(같은 2단계 입력→PASS, 완료 카드), 설정 완료 카드에 "출금 PIN 재설정" 링크, `PinPad` `resetHref`("PIN을 잊으셨나요?")를 멤버십·콩 출금 확인 창에 연결, 미리보기 목업도 덮어쓰기 허용+이전 승인 무효.
- 검증: typecheck 0, check:layers PASS(448), 단위 582/598(실패 16 = origin/prod 기준선과 동일 목록), 대조: reset 모드·링크 제거 시 새 단위 2건 FAIL, 목업 승인 무효 제거 시 FAIL. e2e pin-pad 4/4(PC·모바일)·bean-refund-closing 통과(CREFANS_SERVER_DIR=../crefans_server-search-preview; 기본 서버 체크아웃은 Prisma 클라이언트가 낡아 빌드 실패, 환경 문제).
- 미결: PIN 변경·재설정 시 크리에이터 알림 없음(서버), PIN 잠금 강화(night-work 결정 4번). 배포는 사용자 승인 후.

## 2026-11-11 출금 PIN 키패드 PinPad·usePinPad (feat/pin-pad, 미커밋·미배포)
- 요청: 네이버페이 간편비밀번호 화면처럼 PIN 입력을 컴포넌트+재사용 훅으로, PC·모바일 대응, 필요한 곳 전수조사 후 적용.
- 전수조사(origin/prod 20905f5, `PinField`·PIN API 호출 grep): 실제 사용처 3곳 — 출금 PIN 설정(`studio/WithdrawalSecurityPage`), 멤버십 출금 확인(`studio/FinancePages` WithdrawalPage), 콩 출금 확인(`BeanPages` BeanStudioPage). /preview는 같은 컴포넌트라 자동 적용. 디자인 시스템 카탈로그 1곳. 제외: 회원가입 이메일 코드·콘솔 2차 인증(OTP, 붙여넣기 필요). 서버 PIN 재설정 API 없음 → 재설정 링크 미표시.
- 구현: `hooks/usePinPad.ts`(값·무작위 배열 crypto Fisher–Yates·press/backspace/clear/reset·PC 키 처리, 6자리 onComplete 1회), `components/ui/PinPad.tsx`+`pin-pad.module.css`(점6·3×4 키패드: 숫자10·전체삭제·한 자리 지우기, 상태 aria-live, 다이얼로그/페이지 범위 키보드 입력). 모바일 다이얼로그는 전체 화면 하단 키패드, PC 360px 카드. 설정은 2단계(입력→한 번 더), 불일치·실패 시 처음부터·재배열. 출금 확인은 6자리 즉시 확인, 접수 결과 불명은 PIN 없이 '접수 결과 다시 확인'. `PinField`·`pin-field.module.css`·`PinFieldCatalog` 삭제 → `PinPadCatalog`. docs/design-system.md 갱신, AGENTS.md 규칙.
- 검증: typecheck 0, check:layers PASS(448), 단위 전체 580/596(실패 16 = origin/prod 기준선과 동일 목록), PIN 단위 9/9(대조: 실패 후 reset 제거·6자리 상한 제거 시 각각 FAIL). e2e pin-pad(PC 키보드·모바일 390 전체화면, 캡처 test-results/pin-pad-*), bean-refund-closing 통과. service·promotion-payout·beans는 PIN 단계 통과 후 은행 지급 단계에서 실패 — origin/prod 기준선도 같은 단계 실패(수요일 마감 의존, 서버 테스트와 같은 원인). check:docs 실패는 형제 server 체크아웃(dev, 구버전)의 파일 누락 참조뿐.

## 2026-11-10 프로필 통계 숫자 세로 정렬 (배포 진행 중)
- 작업트리 `/Users/ethan/repository/crefans_front-count-align`, 브랜치 fix/profile-count-align (origin/prod 88ffc16 기준, dev와 트리 동일). `components/crefans/creator.module.css` 166행 `.counts dd`에 flex 중앙 정렬+min-height 44px 추가.
- 원인: 팔로워·팔로잉은 링크(`.countLink` 최소 44px), 게시물은 일반 숫자(약 29px)여서 라벨 기준으로 쌓일 때 게시물 숫자가 7.5px 아래로 어긋남.
- 검증(로컬 next dev :3107, 브라우저 측정): /preview/creator/haneul PC 숫자 중심 521.4/521.5/521.5px, 대조로 규칙 끄면 529/521.5/521.5px. /preview/me 375px 400.6/400.7/400.7px. 실기기·운영 확인 없음.

## 2026-11-09 게시물 검색 결과 미리보기 카드 (fix/search-preview-card, 미배포)
- 사용자 결정(/ask-me): "검색은 제외, 피드·상세는 열람". 서버 fix/search-no-consume 이 /posts/search 를 미리보기(expose=false)로 바꿔 멤버십 글을 구독자에게도 canAccess=false·본문/미디어 없이 보내고 checkout_orders.content_accessed_at(7일 전액 환불 판단)을 남기지 않는다. 상세 /posts/:id 에서만 기록.
- 화면: 그대로면 구독자에게 '멤버십 안내'(판매 창)가 뜨므로 PostCard 에 preview 속성 추가(탐색 검색 결과에서만 true). 서버 잠김 + 화면 canAccess(구독/작성자) 참이면 '구독 중인 멤버십 게시물 · 검색 결과에서는 내용이 보이지 않아요 · 게시물 보기'(상세 링크), 인라인 댓글 대신 상세 댓글 링크. 비구독자·피드 등 다른 곳은 기존 그대로.
- 검증: typecheck 0, check:layers 0, crefans-social 신규 테스트 통과(컴포넌트 원복 시 실패 대조), npm test 578/594 실패16 = prod 기준 577/593 실패16 동일 목록, next build 0, check:docs 실패 목록 prod 와 동일(기존 Missing review source·Generated contracts stale). 증거 server .local/search-preview-20261109/front-*.
- 배포 필요: 서버 배포와 함께 front 배포해야 구독자 화면이 맞음(서버만 배포 시 구독자 검색 카드에 '멤버십 안내'가 뜸).

## 2026-11-09 콩 출금 수수료율 표시·세션 유지·스튜디오 출금 링크 수정 통합 배포 (integrate/fee-withdraw-20261109, 태그 fee-withdraw-20261109)
- 사용자 승인(/ask-me "프론트 수정 브랜치 둘 다 함께 배포"): origin/prod ca551de 기준으로 fix/fee-label-session-timer(efaed8d·bf39ba2)와 feat/studio-withdraw-refresh(29633de)를 --no-ff 통합, 충돌 없음. 프론트 컨테이너만 교체, API·admin·guide·DB 미변경.
- 검증: typecheck 0, check:layers 0, npm test 579/595(실패 16 = origin/prod 기준선과 이름 동일), 관련 단위 24/24, 각 수정 되돌린 대조에서 해당 테스트 실패. 격리 E2E 전체(3011/3012·crefans_platform_e2e) 0 failed/47 skipped/318 passed — beans.spec:15 출금 링크 테스트 통과(fixme 해제는 29633de), useBeansModel 되돌리면 실패.
- 증거·배포 결과: crefans_server/.local/fee-withdraw-deploy-20261109/deployment.md.

## 2026-11-09 콩 출금 수수료 표시·세션 유지 stale refresh 수정 (fix/fee-label-session-timer, 미배포)
- 콩 출금 확인 창 '수수료 20%' 고정 문구 → 서버 견적 feeBps(크리에이터 약정 beanWithdrawalFeeBps 반영) 표시. 1000→'수수료 10%', 1250→'수수료 12.5%', 없으면 '수수료'. BeanQuote 타입에 feeBps, 목업 견적도 feeBps 2000. lib/content/events.ts 의 20% 는 플랫폼 기본 정책 안내문(서버 견적 아님)이라 유지.
- useServiceModel 세션 유지(5분·visibilitychange): /session 확인이 진행 중에 경로가 바뀌면 UNAUTHORIZED 후 이전 경로 refresh 가 불려 loadedPath 가 옛 경로로 남아 '불러오는 중' 고정 → refreshRef 로 최신 refresh 호출. 단순 이동은 refresh 가 상태를 비워 리스너가 재등록되므로 재현되지 않음(진행 중 요청 경합만 해당).
- 검증: typecheck 0, check:layers 0, bean-studio-pages 5/5·service-access-state 6/6(각 수정만 되돌린 대조 시 신규 테스트 1 실패), npm test 579/595(실패 16 = origin/prod 기준선과 이름 동일). 증거 server .local/fee-timer-20261109/. 실기기·운영 확인 아님, dev 통합·배포 승인 대기.

## 2026-11-09 로그인 필요 창 설명 문구 (feat/login-prompt-copy, 미배포)
- 사용자 결정(/ask-me 기타 입력): 공용 로그인 필요 창(ServiceRouter loginRequired) 설명을 '로그인하면 팔로우, 좋아요, 저장 기능을 이용할 수 있어요.' → '로그인 후 더 많은 기능을 이용해보세요.' (멤버십 가입 가드에도 쓰이므로). typecheck 0. 배포 승인 대기.
- 같은 /ask-me: E2E 테스트 갱신·재실행 진행(test/e2e-refresh-20261109), 로컬 개발 DB 테스트 표식 데이터 삭제, 예전 회신 초안의 평문 비밀번호 파일은 그대로 둠(사용자 결정).

## 2026-11-09 AI 사진 편집 메뉴형 버튼 적용 (09:26 KST 운영 배포 완료)
- 사용자 선택: 3안 메뉴형. 버튼 바깥 기존 설명 삭제, 버튼 안 제목 아래 ‘메이크업, 헤어변경, 옷변경, 포즈변경, 배경변경’ 표시. 시안의 ‘AI 사진 편집’ 제목 채택으로 적용.
- origin/prod 6326e6c 재확인 후 같은 작업 브랜치에서 공용 ContentEditor의 진입 버튼/전용 CSS만 변경. 회색 배경·24px 기존 스파클·좌측 제목/설명·우측 공용 꺾쇠, 좁은 화면 설명 줄바꿈, aria-describedby 연결. 실제 서비스·목업 동일 컴포넌트. 생성 기능·API·편집 창 내부의 탭·제목은 이번 범위에서 변경하지 않음.
- 검증: npm run typecheck 종료0, node --test tests/studio-ai-photo.test.cjs 11/11, git diff --check 통과. 로컬 공용 /preview/studio/content/new에서 Chromium1440·WebKit390/320: 설명/꺾쇠 버튼 내부, 가로 넘침 없음, 사진 없을 때 업로드 안내·사진 업로드 후 편집 창 진입·모바일 자동 포커스 없음, pageerror0. 세 화면 PNG 확인; 개발자 표시만 캡처에서 숨김. 실제 AI 호출·실기기·운영 검증 아님.
- 증거: .local/ai-photo-menu-20261109/{verification.json,typecheck.log,unit.log,browser.log,*-button.png,*-page.png}. verification에는 기준 커밋·변경 소스 SHA256·검사 종료 코드·시각·PNG SHA 기록.
- 배포: 사용자 ‘다 되면 배포’ 승인. feature0322dbf → dev통합be81478(기존 dev/prod 트리 동일 확인) → 운영 빌드54초·447파일 계층 검사 통과 → dev/prod 동일be81478 승격. crefans-front:ai-photo-menu-front-20261109, 이전 toss-ready-20261109, 00:26:12Z 교체 검증. frontend만 교체, API·worker·admin·DB·proxy 컨테이너 ID 유지. 주요4경로200·이벤트301·CSS200·이미지200, running=true·재시작0·OOM없음.
- 운영 확인: 배포된 공용 /preview/studio/content/new에서 Chromium1440·WebKit390/320 버튼 문구/설명 포함·꺾쇠·오버플로·빈 사진 안내·업로드 후 편집 진입 검증 통과. 변경 API 차단·대역 사진으로 검사, 실회원/실AI 공급사 검사 아님. live-mobile-button.png·live-small-button.png 육안 확인.
- 복구: /Users/ethan/crefans-recovery/20261109/ai-photo-menu-front-20261109에 이전 이미지와 설정 보관. SHA256·태그/OCI index ID·config/layer15개·설정 tar 검증 후 서버 이전 이미지·이번 배포 임시자료 정리. 맥 보관본 삭제 없음. 최종 증거 .local/ai-photo-menu-20261109/deployment-verification.json 및 production-state.log(00:27:01Z). 남은 작업 없음.

## 2026-11-09 AI 사진 편집 진입 버튼 3종 시안 (3안 채택, 위 항목 참조)
- 사용자 요청: 기존 ‘AI로 사진 만들기’ 버튼 디자인 3종. 제안 라벨 ‘AI 사진 편집’으로 비교했으며 라벨·디자인 모두 아직 사용자 확정 전이다.
- 기준: 최신 origin/prod 6326e6c에서 feat/ai-photo-button-concepts-20261109 분기. 정적 HTML 시안만 작성, 실제 화면 코드·API·운영 배포 변경 없음. AGENTS.md의 기존 프로젝트/스택/진행 기록/공용 UI 규약 유지.
- 01 소프트 블루(추천), 02 미니멀 라인, 03 메뉴형(왼쪽 정렬+오른쪽 꺾쇠). 기존 featured-creators-v1.png·studio-logo-v1.png 재사용, 버튼 358×52px·반경12px·아이콘24px. 같은 업로드 영역과 안내 문구에서 비교.
- 합격 조건/검증: 3종 라벨·크기·이미지 로드·가로 잘림 여부 확인, Chromium 정적 렌더 종료0·pageerror0, 비교 PNG 육안 확인. 명령 node .local/ai-photo-button-20261109/render.cjs. 생성 시각·소스 커밋·파일 SHA256·실측은 .local/ai-photo-button-20261109/verification.json; comparison.png 및 button-1~3.png 보존. 제품 기능 테스트/실기기/운영 확인 범위 아님.
- 다음: 사용자 선택 후 공용 진입 버튼에 적용, 배포는 별도 지시 범위에 따른다.

## 2026-11-09 토스 심사 전 전수조사·수정 (feat/membership-login-guard)
- 전수조사(읽기 전용, 세 갈래 병렬): 운영 사이트 110쪽×PC·모바일 220회(pageerror·깨진 이미지·가로 넘침 0, 링크 189개 200), 토스 공식 심사 기준 대조, 자동 테스트 전체(실패 106건 모두 오래된 기대값·환경, 제품 버그 0). 증거 server .local/toss-audit-20261109/{site,criteria,tests}.
- 사용자 결정(/ask-me): 배포 = 가입하기 로그인 가드·옛 경로 정리·결제 화면 환불 문구. 현행 유지 = 소개 화면 가상 크리에이터, '베타 실제 청구 없음' 문구(담당자 설명), 모바일 사업자 정보(미선택). 보류 = 콩 충전 상한(토스 담당자 확인 후).
- 옛 경로: next.config.js legacyRedirects 23개(/feed·/support·/board·/login·/payment/*·/subscription/*·/creator-center/* 등)를 /service 대응 화면으로 307. 새 결제 흐름은 /service/* 로만 복귀함을 확인. 옛 화면 코드 삭제는 별도.
- 결제 화면 환불: '이용 시작 뒤 환불 제한'만 있던 문구를 약관 5조와 같게(다음 결제 해지 기본·추가 환불 개별 검토·법정 청약철회·환불 권리 비제한). 환불 조건 자체는 동일하여 결제 동의 버전 2026-11-02.1 유지(서버가 같은 값만 받음, 콩 충전 공유) — 조건이 바뀌면 서버·프론트 함께 올릴 것.
- 검증: typecheck 0, check:layers 447, checkout-page 3/3(문장 제거 대조 실패), crefans-creator 15/15, npm test 577/593(실패 16 이전 prod 동일), 로컬 3108 이동 23개 307·/card·/design-system·/service 영향 없음.
- 남은 일: 콩 충전 상한(5만/10만 원 기준) 토스 확인, 테스트 계정 toss@crefans.com 로그인·결제창 확인과 비밀번호 강화(사용자), E2E 로그인 확인 도우미 '계정 메뉴'로 갱신 후 결제·콩 E2E 재실행, 로컬 개발 DB 테스트 잔여 데이터 정리 여부.

## 2026-11-09 비로그인 멤버십 가입하기 로그인 가드 (feat/membership-login-guard, 미배포)
- 사용자 요청: 비로그인 상태에서 프로필 '가입하기'는 가드 처리. 토스 심사 전 점검에서 비로그인으로 멤버십 페이지·동의 창까지 진행되는 것이 확인됨.
- 구현: ServiceViewModel.requireSignIn(실제 서비스 = 팔로우와 같은 공용 로그인 필요 창, actionNotice loginRequired). CreatorProfilePage 가입하기와 MembershipPage '선택하고 계속'(게시물 멤버십 안내 링크·주소 직접 진입 포함)에서 signedIn 이 아니면 창만 띄우고 이동·동의 창 없음. requireSignIn 이 없는 목업은 /login 이동.
- 검증: typecheck 0, check:layers 447, crefans-creator 15/15(신규 1건; 가드 제거 대조 시 1 실패), npm test 577/593(실패 16 이전 prod 와 동일).

## 2026-11-08 SNS·검색 정의 동기화 (feat/social-docs-sync, /pilot-work 합의)
- 점검 표: SNS 입력은 코드(아이디만·전체 주소 저장) vs 가이드 '전체 주소 입력'(정반대)·preview-pages 'http(s) 주소만'·목업 오류 문구 불일치, 서버는 아무 http(s) 허용; 게시물 검색은 서버 API 문서·가이드·preview-pages 누락. AI 사진 한도 10회·2장은 서버·프론트·처리방침 일치.
- 사용자 결정(클릭): 서버도 같은 SNS 규칙(서버 crefans-api:social-validate-20261108 배포), 문서 모두 수정 + 가이드 배포, AI 사진 가이드 페이지는 보류.
- 프론트: 목업 저장 검사를 socialLinkValid 로 통일('<서비스> 주소를 확인해주세요.'), docs/preview-pages.md 설정·탐색 행 갱신.
- 검증: typecheck 0, check:layers 447, social-links 3/3. check:docs(최신 서버 지정): 남은 실패 'Generated contracts stale' 뿐 — origin/prod 기준선도 같은 실패 + 'API explanation missing: GET /posts/search'(이번에 해소). 계약 스냅샷은 근거 없이 갱신하지 않음.

## 2026-11-08 랜딩 PC 푸터 폭 (feat/landing-footer-width)
- 사용자 지적: 랜딩 푸터가 모바일용(480px 가운데)으로 붙음. landing.module.css 에 ≥768px 전용 규칙: 푸터를 본문(.container) 전체 폭·왼쪽 정렬, 링크 한 줄, 사업자 정보 가로 나열(상호·고지·저작권은 한 줄씩), 위 경계선 중복 제거. 공용 ServiceFooter·모바일은 그대로.
- 검증: 로컬 1440 푸터 120~1320(이용안내 섹션과 동일)·1024 32~992·390 16~374, 가로 스크롤 없음, PNG 확인. service-landing 테스트 통과.

## 2026-11-08 네이버 서치어드바이저 사이트 소유 확인 파일 (feat/naver-site-verification)
- 사용자 요청: 네이버 HTML 확인 파일을 https://crefans.com 루트에 업로드. public/naver1d3d285a57e371d8cce7bcaabee4884e.html (사용자 제공 파일과 SHA-256 동일, 67바이트, 내용은 확인 문자열 한 줄). public 파일은 middleware 의 '.' 포함 경로 예외로 루트에서 그대로 제공(llms.txt 와 같은 방식). 네이버 쪽 '소유확인' 버튼은 사용자가 누른다.

## 2026-11-08 랜딩 마무리 문구 삭제·PC 푸터 노출 (feat/landing-closing-footer)
- 사용자 요청: 랜딩 '좋아하는 마음으로, 함께 시작해요.' 영역 삭제, 푸터 노출. 운영 확인 결과 PC(≥768px) 랜딩은 푸터 전체가 숨겨져 있었음.
- 구현: LandingPage closing 섹션·CSS 삭제, .siteFooter PC 숨김 제거, ServiceFooter 에 business 옵션 추가(PC 에서도 사업자 정보 표시, 랜딩만 always+business). 다른 화면의 PC 푸터 동작은 그대로(피드 PC 푸터 display:none 확인).
- 검증: typecheck 0, check:layers 447, npm test 576/592(실패 16 이전 prod 와 동일). 로컬 1440·390 랜딩: closing 없음, 푸터(서비스 링크·사업자 정보·통신판매업 번호) 표시.

## 2026-11-08 내 프로필 SNS 링크·SNS 아이디 입력·검색 결과 폭 (feat/me-social-links)
- 사용자 지적: 모바일 프로필에서 SNS 링크를 등록해도 안 보임. 원인: 하단 '프로필' 탭의 내 프로필(/service/me, AccountPages MyProfileContent) 소개 탭은 회원 한줄 소개(bio)만 그리고 크리에이터 소개글·SNS 링크를 그리지 않음(공개 크리에이터 프로필 소개 탭은 정상, 운영 API links 정상 확인). 수정: 공용 components/crefans/SocialLinks.tsx 로 빼서 공개 프로필·내 프로필이 함께 사용, 내 프로필 소개 = 크리에이터 about 또는 bio + SNS 링크.
- 사용자 요청: PC 게시물 검색 결과가 너무 넓음 → .searchPosts max-width 480px(피드 .feed 와 동일, 측정 피드 480·검색 480).
- 사용자 요청: SNS 링크는 https://기본주소 고정 + 아이디만 입력, 서버에는 전체 주소 저장. lib/crefans/social-links.ts(SOCIAL_PREFIX youtube.com/@·instagram.com/·facebook.com/, socialHandle/socialUrl/socialLinkValid). 전체 주소 붙여넣기·@·www/m·http 변형은 정규 주소로, 다른 형식의 기존 주소(유튜브 /channel/… 등)는 전체 주소 그대로 표시·유지. 아이디는 영문·숫자·.·_·- 만. 서버 변경 없음(기존 URL 검증 그대로).
- 검증: typecheck 0, check:layers 447, social-links 3/3(아이디 규칙 느슨화 대조 시 1 실패), npm test 576/592(실패 16 이전 prod 와 동일). 로컬 3108 목업: 아이폰·PC 내 프로필 소개 탭 유튜브·인스타그램·페이스북 표시, 스튜디오 설정 링크 칸 고정 주소+아이디, 공백 아이디 오류 문구, pageerror 0.

## 2026-11-08 PromptLayout·게시물 검색 운영 배포 (crefans-front:post-search-20261108)
- prod dcebdec 배포(이전 ai-photo-compact-20261108). 1차는 API 배포와 같은 서버 백업 폴더명 때문에 교체 전 중단(운영 변경 없음), 정리 후 2차 성공. 운영 화면 PC·아이폰 검색 탭·잠김 카드·빈 결과·AI 빈 상태 확인, pageerror 0. 상세 server .local/post-search-20261108/deployment.md. 복구본 /Users/ethan/crefans-recovery/20261108/post-search-20261108.
- 주의: ship-image.sh 백업 폴더(/opt/crefans-backup-<태그>)가 API 배포 폴더명과 겹치지 않게 서로 다른 태그를 쓰거나 API 백업을 먼저 정리할 것.

## 2026-11-08 운영 컴팩트 AI 편집 위로 재배치 (front feat/post-search)
- 병합 중 다른 세션이 b3ed2f0(전체 화면·크게 보기·진행 시간)을 0e34fae로 가져가 컴팩트 디자인(a3c3459)으로 이미 운영 배포한 것을 확인. 운영본을 그대로 두고 PromptLayout(cbe9b0f)·게시물 검색(d2f3320)만 origin/prod ee6bca9 위로 옮김. 충돌은 운영 컴팩트 화면 유지 + 빈 상태만 PromptLayout(.body 여백 안), 쓰지 않게 된 .empty 제거.
- 검증: typecheck 0, check:layers 446, studio-ai-photo+prompt-layout 13/13, npm test 573/589(실패 16 이름 이전 prod 와 동일). 로컬 390px 빈 상태 버튼 16~374px(여백 16), PC 640px 창 안 가운데 정렬.

## 2026-11-08 탐색 게시물 검색 (front·server feat/post-search)
- 사용자 지적: 검색하면 크리에이터만 나오고 게시물은 안 나옴(기능 없음). 사용자 결정: 전체 공개는 제목+본문, 멤버십은 제목만 / 결과는 크리에이터·게시물 탭. '다되면 그냥 배포' 지시.
- 구현: features/service/usePostSearchModel.ts(/posts/search, 250ms 지연, 늦은 응답 무시, 작성자 creators 공유 상태에 병합), ServiceViewModel.postSearch, ExplorePage 검색어 있을 때 프로필 탭과 같은 탭(크리에이터 N·게시물 N), 게시물 탭은 피드 PostCard·더 보기·빈 상태, 분야 칩 숨김. 목업은 같은 규칙으로 data.posts 필터. 검색창 안내 '크리에이터, 게시물, 태그로 검색해보세요'·라벨 '크리에이터·게시물 검색'(랜딩 자체 검색창은 그대로).
- 검증: typecheck 0, check:layers 446, npm test 569/585(실패 16 origin/prod 와 동일). 브라우저(로컬 3108 + 로컬 API/개발 DB): 아이폰·PC 검색 전 탭 없음, '분류 게시물' → 크리에이터 0·게시물 20+, 카드 20→더 보기 40, 멤버십 글은 제목 일치·본문 잠김, 없는 단어 빈 상태, 목업 탭 표시, pageerror 0.

## 2026-11-08 공용 PromptLayout(로그인 필요 레이아웃 재사용) (feat/ai-photo-fullscreen, 미병합·미배포)

## 2026-11-08 공용 PromptLayout(로그인 필요 레이아웃 재사용) (feat/post-search, 운영 컴팩트 디자인 위로 옮김)
- 사용자 요청: AI 사진 창의 '사진 먼저 올리기' 화면을 로그인 필요 레이아웃처럼, 재사용 구조로. 팔로우 시 로그인 필요 창도 기존 로그인 필요 레이아웃 사용.
- 구현: components/crefans/PromptLayout.tsx(+prompt-layout.module.css: 그림·제목·설명·버튼, page/dialog, promptPrimary). SignInPrompt 를 PromptLayout 위로 옮김(겉모양 동일, hideTitle·onNavigate 추가), account.module.css 의 signIn* 12줄 이동. AiPhotoDialog 빈 상태=스파클 그림+'바꿀 사진을 먼저 올려 주세요'+'사진 올리러 가기'. ServiceRouter 로그인 필요 알림=SignInPrompt dialog(hideTitle, 링크 누르면 닫힘), 쓰지 않게 된 loginHref·ActionLink·useCurrentLoginHref import 제거.
- 검증: typecheck 0, check:layers 445, prompt-layout 2/2, studio-ai-photo 7/7, npm test 실패 16 origin/prod 와 동일. 브라우저(로컬 3108 + 로컬 API 3001/개발 DB): 아이폰·PC AI 빈 상태(그림·제목·버튼·닫힘), 비로그인 크리에이터 프로필 팔로우→'로그인이 필요해요' 창(자물쇠·로그인/회원가입·안쪽 제목 숨김)→로그인 링크 이동 후 창 닫힘, /service/me 로그인 필요 페이지 유지(h1·아이콘·푸터). pageerror 0.

## 2026-11-08 AI 사진 편집 1안 컴팩트 편집형 (21:52 KST 운영 배포 완료)
- 사용자 선택: 두 폴리싱 시안 중 1안으로 개선·운영 배포. origin/prod72b512c에서 feat/ai-photo-compact-20261108 분기, 최신 전체화면 기능 b3ed2f0를 0e34fae로 가져왔다.
- 공용 AiPhotoDialog: 편집 → 결과 두 단계, 208px 원본·파란 선택 탭/느낌 칩·공용 입력/동의·접힌 안내·하단 고정 CTA, 결과 두 장 나란히 비교/선택. 설정 수정 시 입력 유지, 다시 만들기 실패 시 이전 결과 보존. 원본 확대 추가, 오류를 보이는 위치로 스크롤. 모바일 전체화면·바깥 클릭 방지·마스크·경과 시간·확대/넘기기·무료10회/2장 유지. PC 최대640px, 모바일16px 여백. 공용 Dialog className 확장·inert/숨김 요소 포커스 제외.
- 검증: typecheck·layers 종료0, 관련11/11, 전체571/587(실패16개 이름이 origin/prod72b512c의565/581과 동일). 화면 전환 제거 대조에서6개 실패 확인 후 복원, 관련11/11 재통과. 로컬 Chromium1440·WebKit390/320에서 원본선택·동의·확대/키보드포커스·설정수정·마스크·선택추가, 가로 넘침/하단 버튼 겹침 없음; PNG 확인. 실AI 공급사/물리 iPhone 검증 아님.
- 문서 검사: 기본 server 체크아웃이 오래되어 누락, 최신 server-ai-photo 지정 시 Generated contracts stale(기존 prod도 동일). 근거 없이 계약 스냅샷 갱신하지 않음. 증거 .local/ai-photo-compact-20261108/(검증JSON·로그·스크린샷·브라우저 검사).
- 배포: feature a3c3459 → dev988b3ed(운영 빌드 통과) → prod e49dc60, dev/prod 동일. crefans-front:ai-photo-compact-20261108 로컬 amd64 빌드54초, 12:52:43Z 적재·12:52:55Z 교체 확인. 운영 frontend만 교체, API·worker·admin·DB·proxy 불변. 주요4경로200·정적/이미지200·이벤트리다이렉트301·재시작0·OOM없음.
- 운영 확인: 배포된 공용 /preview/studio/content/new에서 Chromium PC·WebKit390 편집/결과2장·스크린샷 확인, 실제 AI 호출/운영 데이터 변경 차단. 최초 검사는 hydration 전 파일 선택으로 업로드 이벤트가 빠져, 로딩/업로드 완료 후 재검증해 통과. 실공급자 생성 성공으로 확대 주장하지 않음.
- 복구: /Users/ethan/crefans-recovery/20261108/ai-photo-compact-20261108. 이전 이미지·설정 tar 및 SHA256·OCI index 태그/ID·config/layer 포함15 blobs 검증 후 서버 이전 이미지·이번 배포 임시백업 삭제. 처음 macOS 로케일 오류는 LC_ALL=C로 재개, index ID/config ID 구분 후 검증. 증거 docs/audit/ai-photo-compact-deployment-20261108.json. 현재 남은 질문 없음.

## 2026-11-08 AI 사진 편집 창 전체 화면·바깥 닫힘 방지·크게 보기·진행 시간·버튼 (feat/ai-photo-fullscreen, 미병합·미배포)
- 사용자 요청: 모바일에서 창 바깥을 누르면 닫히는 문제(치명) → 전체 화면 창, 결과 크게 보기, 작성 화면 AI 버튼을 업로드 칸처럼 가로로 길게+주목할 크리에이터 스파클 아이콘, 만드는 동안 보통 걸리는 시간과 진행 초.
- 구현: 공용 Dialog `persistent`(바깥 클릭으로 닫지 않음, 닫기·Esc만)·`fullscreenOnMobile`(767px 이하 100vw×100dvh). AiPhotoDialog 에 두 옵션, 결과마다 '크게 보기' 버튼과 AiResultViewer(이전·다음·스와이프·화살표키, 이 사진 선택, Esc/닫기는 보기만 닫음). 창 등장 애니메이션의 transform 이 보기를 창 안에 가두어 보기가 열린 동안 해제. 버튼 `.aiWide`(52px, 업로드와 같은 폭, /brand/featured-creators-v1.png). 진행: 버튼 '만드는 중… N초', 결과 영역 진행 초·'보통 약 N초'(서버 quota.typicalSeconds, 없으면 '재는 중')·진행 막대(최대 95%).
- 검증: typecheck 0, check:layers 444, studio-ai-photo 7/7(크게 보기·진행 표시 포함), npm test 567/583(실패 16 origin/prod 와 동일). 브라우저(로컬 목업): 아이폰 390 창 390×844·바깥 탭 유지·보기 390×844, PC 창 1040×765·바깥 클릭 유지·보기 1440×900, 보기에서 선택→'게시물에 추가 (2)', 버튼 폭 업로드와 같음(664/358px)·높이 52·아이콘 로드, 진행 문구 확인. pageerror 0.

## 2026-11-08 스튜디오 AI 사진 편집 실제 연결 (feat/ai-photo-live, 미병합·미배포)
- 사용자 요청: AI 사진 생성 기능 추가(실제 생성). 서버 crefans_server feat/ai-photo-edit(/studio/ai-photo/quota·edit)와 짝.
- 구현: useStudioModel 이 quota allowed 일 때만 aiEditPhoto(multipart sourceId·kind·style·prompt·consent·mask)·aiPhotoQuota 주입, 성공 시 남은 횟수 갱신. PostMediaItem.aiGenerated, PostGallery 현재 사진 'AI 생성' 표시·alt, PostMediaTile 표시, ContentPostPreview 가 aiGenerated 유지.
- 검증: typecheck 0, check:layers 444, npm test 565/581(실패 16 origin/prod 와 동일). 로컬 목업 팬 미리보기: 원본 칸 표시 0, AI 사진 칸 표시 1, pageerror 0(.local/ai-photo/fan-preview-mark.png). 실제 서비스 경로는 서버 배포 후 확인 필요.

## 2026-11-08 스튜디오 AI 사진 편집 화면·목업 (feat/studio-ai-photo, 미병합·미배포)
- 사용자 요청: 게시물 작성에서 이미지 생성(옷·포즈·배경 바꾸기, 코스프레·일상은 실사 느낌). 시안 5종 보고 후 사용자 선택: A 모달 + C 영역 칠하기, 무료·하루 10회·한 번에 2장, '화면부터 만들기'(실제 생성 연결·약관 개정은 나중).
- 구현: AiPhotoDialog·AiPhotoMask·ai-photo.module.css, lib/crefans/ai-photo.ts, 타입 aiEditPhoto?/aiPhotoQuota?/StudioMedia.aiGenerated, 공용 Dialog `wide`, MediaUpload 'AI 생성' 표시, 목업 대역, 디자인 시스템 카탈로그. 실제 서비스 모델에는 aiEditPhoto 를 넣지 않아 운영 화면에는 버튼이 없다.
- 근거(확인일 2026-11-08): OpenAI 이미지 편집 마스크(알파 PNG·원본과 같은 크기)·n·safety_identifier, 출력 1장 GPT Image 2 medium 1024×1536 $0.041(입력 별도) https://developers.openai.com/api/docs/guides/image-generation. AI기본법(2026-01-22 시행) 생성물 표시 의무는 사업자에게, 실제와 구분 어려운 결과물은 명확히 표시(시행령 원문 재확인 필요). 성폭력처벌법 14조의2 허위영상물(2024 개정 소지·시청 처벌, 조문 원문 재확인 필요) → 본인·동의 확인과 금지 안내를 화면에 둠.
- 검증: typecheck 0, check:layers 444, studio-ai-photo 5/5(대조: 동의 검사·의상 영역 검사 제거 시 각 2건 실패), npm test 565/581 실패 16건 origin/prod 와 이름 동일. 브라우저(로컬 3108 /preview/studio/content/new) Chromium 1440·WebKit 390: 사진 없음 안내 → 업로드 → 옷 탭 칠하기 미칠 시 안내 → 동의 미체크 안내 → 2장 생성(남은 9/10) → 결과 고르기 → 게시물에 'AI 생성' 2장, 넘침·pageerror 0. 디자인 시스템 '서비스 UI' 카탈로그 열림.
- 다음(결정 필요): 서버 `POST /api/v1/studio/media/ai-edit`(크리에이터 세션·Origin, Moderation 입력·결과, 하루 10회·전체 예산, 비공개 미디어 저장·aiGenerated 메타, 감사 로그), 처리방침 국외 이전·위탁과 운영정책(타인 사진·성적 합성 금지) 개정, 팬 화면 'AI 생성' 표시, 월 예산 상한. 계획 초안은 로컬 `crefans_front/.local/imagegen-drafts/plan.md`.

## 2026-11-08 고객센터 AI 가이드 떠 있는 버튼 (feat/support-ai-guide)
- 사용자 요청: 가이드의 AI 가이드를 프론트 고객센터에도. 선택: React 공용 컴포넌트로 이식, 떠 있는 버튼, 검사 후 바로 배포.
- 구현: components/crefans/AdvisorChat.tsx(+advisor.module.css), lib/crefans/advisor.ts, lib/api/advisor.ts, accountActions.askAdvisor(실서비스·목업), 디자인 시스템 패턴 카탈로그. 서버는 feat/support-advisor-origin 으로 advisor 경로 Origin 에 서비스 출처 허용(콘솔 거부).
- 처리방침: '가이드 AI 어드바이저' 문구는 화면 위치를 특정하지 않고 쿠키·계정 정보를 보내지 않는 방식도 같아 개정하지 않음.
- 검증(2026-11-08): typecheck 0, check:layers 440, support-advisor 6/6(대조: 링크 검사·개인정보 검사 무력화 시 각 1건 실패). npm test 560/576, 실패 16건은 origin/prod 와 이름까지 동일. WebKit PC·390px·Chromium 목업 화면: 표·굵게·출처·Esc 닫기·포커스 복귀·새로고침 후 복원. 증거 .local/support-advisor/.
- 미확인: 운영 실제 답변(배포 후 확인), 실제 아이폰 기기·VoiceOver.

## 2026-11-07 고객센터 정리: 이용안내 버튼·운영시간 문구·이용안내 페이지 삭제, 뒤로가기·푸터, 내 문의 내역 전용 화면, 회원 탈퇴 이동 (feat/support-cleanup)
- 사용자 요청: 고객센터의 팬/크리에이터 이용안내 버튼 줄과 "평일10~18시 · 2영업일" 문구 삭제(같은 내용인 FAQ '문의 답변은 언제 받을 수 있나요?' 항목도 삭제) / `/service/guide/{fan,creator}`·`/preview/guide/*` 페이지 삭제(ServiceGuidePage·라우터·허용 경로·사이트맵·SEO·당김 새로고침 목록·문서에서 제거 → notFound) / 뒤로가기·제목 톤 맞춤(PageTitle back '설정으로 돌아가기') + 하단 ServiceFooter / 내 문의 내역은 문의하기 탭에 진입 줄 하나, 전용 화면 `support?tab=history`(supportTab 'history', 뒤로가기 '문의하기로 돌아가기', 목록·상세 대화상자) / 회원 탈퇴는 설정에서 빼고 고객센터 FAQ 맨 아래 고정 항목 '회원 탈퇴는 어떻게 하나요?' → 같은 안내·확인 대화상자(검색어 없거나 '탈퇴' 검색 때 표시).
- 검증(2026-11-07): typecheck 0, check:layers 436. crefans-account 19/23(실패 1·3·8·13 기준선 동일), 대조: 화면 코드를 변경 전으로 되돌리면 FAQ·탈퇴 테스트 2건 실패. 브라우저(iPhone13·PC): 설정에 탈퇴 없음, 고객센터 뒤로가기·푸터·FAQ 17개 중 마지막 탈퇴·대화상자 열림·운영시간/이용안내 없음, 문의하기 진입 줄 → /support?tab=history 제목 '내 문의 내역'. e2e beta-policy·withdrawal-guidance·pull-refresh-pages 갱신(미실행). 캡처 .local/support-20261107/.

## 2026-11-07 스튜디오 게시물 삭제(직접 입력 확인) 모달 버튼을 다른 모달과 같은 Action 으로 (feat/settings-logout-row)
- 사용자 요청: 게시물 삭제 텍스트 입력 모달도 기존 모달 액션 버튼과 톤앤매너 맞춤. `components/ui/TypedConfirmDialog` 가 ui `Button`(알약 999px·46px) → 서비스 `Action`(secondary 취소·danger 삭제, 8px·44px). 사용처: 스튜디오 게시물 삭제, 디자인 시스템 카탈로그.
- 검증(2026-11-07): typecheck 0, check:layers 437, typed-confirm-dialog 2/2. 실측(iPhone13): 삭제 모달 취소·삭제 = 8px·44px, 미공개 전환 모달과 취소 버튼 스타일 동일, 문구 입력 전 삭제 버튼 비활성(흐린 빨강). 캡처 .local/delete-modal-20261107/after-delete.png.

## 2026-11-07 설정 로그아웃을 꺾쇠 메뉴 줄·두꺼운 띠 섹션으로, 알림 설정 아이콘만 22px (feat/settings-logout-row, 로컬 커밋·미배포)
- 사용자 요청: 모바일 로그아웃도 오른쪽 꺾쇠 있는 버전 + 섹션 구분(두꺼운 선, 기존 톤) / 알림설정 아이콘만 2px 증가.
- 로그아웃: 푸터 맨 아래 유지, `menuList` 줄(빨간 글씨+Chevron 17px)로 바꾸고 `.logoutSection` 에 기존 그룹과 같은 8px `--cf-landing-soft` 띠(::before, -16px 전폭). ServiceFooter `.bottom` 은 여백만(테두리·가운데 정렬 제거), 미사용 `.footerLogout` 삭제.
- 알림 설정: settingsItems 의 notifications 에 iconSize:22, 나머지 20 유지.
- 검증(2026-11-07): typecheck 0. crefans-account 19/23(실패 1·3·8·13 은 기존 기준선과 동일, 설정 카테고리 테스트 통과). 화면 실측(iPhone13): 알림 설정 22/17px 나머지 20/17px, 모든 항목 높이 53px, 로그아웃 53px·빨간색·푸터 마지막. 캡처 .local/settings-logout-20261107/.

## 2026-11-07 크리에이터 전환 안내 연필 아이콘 적용 (운영 미배포)
- 사용자 01 연필 시안 채택. public/brand/guards/creator-pencil-v1.png에 생성 원본을 복사하고 CreatorGuardPage의 creatorGuardImage에 연결. 88×88px·투명 배경·기존 간격/문구/버튼 유지. 공용 GuardPage 기본 체크와 회원가입 완료 화면 유지.
- 합격 조건: 실제 서비스 가드·목업·카탈로그에서 연필 로딩/88px, PC·모바일·320px 가로 넘침 없음, 기존 시작하기/팬 화면 링크 및 가입 완료 동작 유지. 단위8/8·브라우저16/16·typecheck 통과; PC/모바일 캡처 육안 확인. API 대역/로컬 Chromium 검증이며 실제 기기/운영 검증 아님. 단순 이미지 교체라 별도 전체 빌드·전체 테스트는 추가하지 않음.
- check:docs 종료1: Generated contracts stale. 연결한 읽기 전용 server-membership-docs와 현재 프론트의 생성 계약 문서 최신화가 필요하며 이번 변경에는 화면/API 계약 변경 없음. 문서 검사 통과로 보고하지 않음, 강제 스냅샷 갱신 안 함.
- 생성 출처·원문 프롬프트·SHA: docs/design/creator-guard-pencil-v1.generation.json. 검증: .local/creator-start-icons/{verification.json,unit.log,browser.log,typecheck.log,docs-initial.log}; 캡처 .local/creator-guard-20261107/{pc-guard,mobile-preview-guard,mobile-preview-guard-320}.png.
- 다음: 사용자 배포 요청 시 dev 검증 → prod 승격 → 프론트 운영 배포. 서버·DB 변경 없음.

## 2026-11-07 크리에이터 전환 안내 아이콘 3종 시안 (선택 대기)
- 사용자 요청: 크리에이터 전환 필요 페이지의 체크 아이콘 대체 이미지 3종. imagegen SKILL을 읽고 built-in image_gen으로 각각 생성. 파란색·흰색, 은은한 3D, 투명 배경. 01 연필, 02 사람+연필(추천), 03 재생 카드+플러스. 미리보기만 생성, 코드·배포 변경 없음.
- 검증: 생성 이미지 3종 직접 육안 확인, PNG RGBA·크기·SHA-256 확인. 프롬프트/파일 증거는 .local/creator-start-icons/{prompts,results}.json. 현재 선택 대기이며 적용 시 creatorGuardImage에 선택한 에셋만 연결. 원본은 아래 경로에 보존.
- 01 연필: /Users/ethan/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/exec-700375cc-9602-4aa5-8848-efe527ffd2c7.png (1254×1254)
- 02 크리에이터 프로필: /Users/ethan/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/exec-563d7307-8329-4c71-a805-991a47c65e7f.png (1254×1254)
- 03 콘텐츠 카드: /Users/ethan/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/exec-42d72399-1fea-4ae5-8c83-1cdad89d8b49.png (1254×1254)

## 2026-11-07 크리에이터 미전환 회원 가드 페이지 (feat/creator-guard-page, 로컬 커밋·미배포)
- 사용자 요청: 미전환 회원이 스튜디오에 들어오면 크리에이터 시작하기 화면이 바로 뜨는 대신 가입 완료와 같은 톤의 재사용 가드 페이지를 보여 줄 것, 사진은 사용자가 교체 예정이라 체크 이미지 사용.
- 기존: `components/service/StudioRouter.tsx`가 `overview.started=false`면 모든 스튜디오 경로에서 StudioShell 안에 `CreatorStartPage`를 바로 렌더(주소 이동은 없음). 변경: start 외 경로는 팬 `ServiceShell` 안에 `CreatorGuardPage`(주 버튼 크리에이터 시작하기 → /service/studio/start, 보조 팬 화면으로 → /service). /studio/start 직접 진입·비로그인 안내·크리에이터 스튜디오는 그대로.
- 공용 `components/crefans/GuardPage.tsx`: `GuardPage`(image 미지정 시 가입 완료와 같은 88px 파란 원형 체크, 제목 초기 포커스, 설명, 주/보조 링크) + `CreatorGuardPage`. `SignupCompletePage`도 GuardPage를 사용하도록 바꿈(표시 조건·문구·포커스 동일). 스타일은 기존 `signup-complete.module.css`에 `.image`·`.secondary`만 추가해 공유(멤버십 가입 완료도 이 파일의 .check 사용 중이라 파일명 유지).
- 체크 이미지: 저장소에 체크 이미지 파일은 없고 가입 완료 화면도 SVG 아이콘(`Icon name=check`)+그라데이션 원을 씀 → 같은 것을 사용. **교체 방법**: `components/crefans/GuardPage.tsx`의 `creatorGuardImage` 상수에 `{src:'/brand/<파일>.png',alt:''}`를 넣으면(파일은 public/brand/) 체크 대신 88×88 이미지로 표시.
- 목업 `/preview/studio/guard`(목업 계정은 이미 크리에이터라 별도 주소), 전체 화면 목록·상태·피드백 카탈로그 '크리에이터 전환 안내 보기' 버튼, docs/design-system.md·preview-pages.md 기록. Empty/ServiceUI 는 건드리지 않음.
- 검증(2026-11-07 KST, node_modules=메인 체크아웃 링크): typecheck 0, check:layers 436 통과. 새 tests/creator-guard 8/8. 대조: StudioRouter 가드 줄 삭제 또는 origin/prod 원본으로 되돌리면 '미전환 회원 가드' 테스트 1건 실패. npm test 549/565, 실패 16건 = origin/prod 0518f51 기준선 541/557 의 16건과 이름 동일(새 실패 0). e2e `playwright.creator-guard.config.ts`(3023, API 대역·목업, 서버/DB 미기동) PC Chromium·Pixel 7 16/16(creator-guard 4 + 기존 signup-complete 4, 각 2기기). e2e 대조: StudioRouter 를 origin/prod 로 되돌리면 PC 미전환 2건 실패. 화면 .local/creator-guard-20261107/{pc,mobile}-{guard,start,preview-guard}.png, mobile-preview-guard-320.png 육안 확인.
- check:docs 는 종료 1: 실패 항목 전부 ../crefans_server(현재 dev 체크아웃)의 누락 파일·contracts stale 로 이번 프론트 변경과 무관. docs:record(해시 스냅샷)는 실행하지 않음. 실서버·실회원·실물 iPhone 검증 아님.

## 2026-11-07 "데이터 없음" 빈 화면을 운영 콘솔 빈 문서 그림으로 일괄 변경 (feat/empty-state-asset, 로컬 커밋·미배포)
- 사용자 요청: "아직 {정보}가 없어요" 같은 노 데이터 화면을 운영 콘솔의 페이지 이미지 에셋으로. 콘솔 origin/prod 06290e2 `EmptyState`의 회색 접힌 문서 SVG(36×44, #d5dae2/#8e97a3)를 `public/brand/empty/empty-page-v1.svg`로 복사(출처·SHA-256 `empty-page-v1.source.json`, 런타임 의존 없음). 프론트는 다크 모드가 없어 라이트 색을 파일에 고정.
- 공용 `EmptyIllustration`(alt=""·aria-hidden)을 서비스 `Empty`·카탈로그 `EmptyState`·빈 `DataTable`이 문구 위에 표시. 문구·설명·동작 props 유지. 오류·찾을 수 없음·이용 불가·비공개·사전조건 안내 14곳은 `illustration={false}`로 그림 제외, 로딩 규칙 불변. 직접 그리던 빈 상태 8곳을 공용 Empty로 전환하고 남은 고아 CSS 제거. 빈 표는 가로 스크롤 시에도 보이는 영역 가운데 표시(container query + sticky).
- 판단(사용자 확인 대상): '찾을 수 없음'·'이용 불가'는 데이터 없음이 아니라 보고 그림을 뺐다. 구형 Cognito/AntD 화면(app/(main) 등)은 현재 서비스 경로가 아니어서 제외. 전수 목록 `.local/empty-state-20261107/inventory-notes.md`·`inventory-empty-uses.json`.
- 검증(2026-11-07): check:layers 통과, typecheck 0, npm test 562 중 546 pass·16 fail — 실패 16건은 origin/prod 기준선(557 중 541 pass·16 fail)과 이름 동일. 신규 tests/empty-state-asset.test.cjs 5건+data-table 갱신; 대조: origin/prod 소스에 같은 테스트를 돌리면 4건 실패, 그림을 접근성 트리에 노출(alt 지정·aria-hidden 제거)하면 2건 실패. check:docs는 기준선과 같은 서버 형제 저장소 관련 실패(exit 1)로 변화 없음. e2e 미실행. 화면 PNG(모바일 390·PC 1280, 카탈로그 서비스 UI·빈 표·목업 메시지 검색 없음) `.local/empty-state-20261107/`. 실제 기기·운영 확인 아님, dev/prod 통합·푸시·배포 안 함.

## 2026-11-07 설정 아이콘 1px 확대·로그아웃 푸터 맨 아래·멤버십 구매 화면 두 항목 삭제 (feat/settings-icons-1px, 로컬 커밋·미배포)
- 사용자 요청 3건: ① 설정 메뉴 왼쪽 아이콘·오른쪽 꺾쇠 1px 확대(19→20, 16→17, 항목 높이 모바일 53·PC 54 그대로) ② 설정 페이지에서만 로그아웃을 푸터 맨 아래로 — '계정 관리' 목록에서 빼고 `ServiceFooter` children 슬롯(다른 화면은 미사용)에 넣음, 푸터가 안 보이는 카테고리 선택 시에는 페이지 맨 아래에 단독 표시 ③ 멤버십 구매 화면의 선택 요약 바('결제 전 최종 확인')와 '구독 전 확인하세요' 섹션 삭제(관련 CSS 규칙도 삭제).
- 테스트: crefans-account 설정 카테고리 테스트를 새 위치에 맞춤(기존에 '표시 설정'·공정위 링크 누락으로 실패하던 기대값도 함께 갱신 → 통과), 로그아웃이 푸터 마지막인지 단언 추가. crefans-creator 선택 요약 단언 → 선택된 카드(selected) 단언 + 안내 섹션 부재 단언.
- 검증(2026-11-07): typecheck 0, check:layers 435. 대조: 로그아웃 위치를 변경 전으로 되돌리면 설정 테스트 실패, 구매 화면을 되돌리면 creator 테스트 실패. npm test 541/557, 실패 16건 = prod b53fb6a 기준선 17건에서 고친 1건 제외(새 실패 0). 화면 실측: 아이콘 20/17px, 로그아웃 푸터 마지막·하단 메뉴에 안 가림(.local/settings-icons-20261107/).

## 2026-11-07 가입 화면·선택 확인 모달·알림에도 멤버십 사진+크리에이터 배지 (feat/membership-join-badge, 로컬 커밋·미배포)
- 사용자 요청: 멤버십 가입 화면 디자인 변경(결정: 큰 사진 유지+배지), 알림 페이지도 "멤버십 네모와 등록자 동그라미 아바타" 버전으로·재사용 컴포넌트, 멤버십 선택 확인 모달에도 적용.
- `MembershipThumb` 에 `cover`(16:9 전체 폭, 배지 44px) 추가 → 가입 화면 `MembershipPlanCard`(비 compact)가 사용, 쓰이지 않게 된 OptionalImage import 제거. 선택 확인 모달 `dialogCreator` 아바타 자리 → MembershipThumb 48px.
- 알림: 서버 알림에는 크리에이터(actor)만 있고 멤버십 id 가 없어서, type '멤버십' 알림은 내 구독(model.subscriptions, active 우선) 중 같은 크리에이터의 플랜 사진을 쓰고 없으면 크리에이터 사진이 사각을 채움. 정확한 플랜 표시가 필요하면 서버 알림에 membership_item_id 추가가 다음 단계.
- 검증(2026-11-07): typecheck 0, check:layers 435. membership-thumb 4/4(cover 추가), crefans-social 32/36(새 알림 테스트 통과, 실패 4건 25·26·27·29 는 변경 전과 동일 목록), 대조: 알림 화면 변경 전으로 되돌리면 새 테스트 실패. membership-images 10/10, legal-notices 5/5, crefans-creator 14/14. 화면 .local/membership-join-20261107/{mobile,pc}-{join,confirm-modal,notifications}.png.

## 2026-11-07 멤버십 표시를 둥근 사각 사진 + 크리에이터 아바타 배지로 통일 (feat/membership-thumb, 로컬 커밋·미배포)
- 사용자 결정: 시안 중 "둥근사각 썸네일에 멤버십 등록자 아바타가 들어간 형태로 일관성 있게". 같은 날 다른 세션이 배포한 프로필 카드 36px 원형 사진(f8bdd55)을 이 공용 컴포넌트로 대체.
- 공용 `components/crefans/MembershipThumb.tsx`: 멤버십 사진(둥근 사각, 반경=크기×0.22) + 오른쪽 아래 크리에이터 아바타 배지. 사진이 없거나 불러오기 실패(판매 중단 멤버십 파일 등)면 크리에이터 아바타가 사각을 채우고 배지는 생략.
- 적용: 프로필·내 프로필 멤버십 카드(48px, `MembershipPlanCard` creator prop), 내 구독(54px, 기존 크리에이터 아바타 자리), 멤버십 결제 확인(52px, snapshot.image 타입 추가, 판매자 사진은 `/profiles/:id` 응답 image 를 `sellerImage` 로 전달). 목업 결제는 landingCreators 로 판매자 이름·사진 주입.
- 검증(2026-11-07): typecheck 0, check:layers 435. 새 tests/membership-thumb 3/3(사진+배지, 사진 없음 대체, 로드 실패 대체), 대조: 배지 조건 제거 시 2건 실패. npm test 538/551(실패 13 = 기존 수, 새 3건 통과). legal-notices e2e 9 통과·1 skip. membership-complete e2e 는 다른 세션이 3011 사용 중이라 미실행. 화면: .local/membership-thumb-20261107/{mobile,pc}-{profile,subscriptions,checkout}.png.
- 미확인: 운영 /profiles 응답의 image 필드 실제 값, 판매 중단 멤버십 사진 403 시 대체 동작(코드상 onError 대체).

## 2026-11-07 활동 분야 선택 이미지 지원 (로컬 구현, 운영 미배포)
- 사용자 요청: 스튜디오 첫 전환의 주요 활동 분야 옵션에 탐색과 같은 운영 등록 이미지를 표시. origin/prod c7ac3cd에서 feat/category-select-images 분기.
- 공통 SelectOption.image를 추가하여 목록과 단일 선택 값 왼쪽에 20px 장식 이미지를 주입. 이미지 없음/null/로드 실패는 텍스트 유지, 다중 선택 요약/키보드/읽기 전용/비활성 동작 보존. 디자인 시스템에 이미지·없음·실패·비활성·읽기 전용 등록.
- StudioRouter가 기존 ServiceProvider bootstrap.categoryIcons를 useStudioModel에 전달. ProfileFields를 공유하는 첫 전환·크리에이터 설정 및 목업에 적용. CategoryChip과 categoryImageSrc를 공유하여 운영 URL 우선, 명시적 null은 생략, 미지정 기본 이미지 규칙 일치. 새 API/DB/운영 데이터 변경 없음.
- 합격 조건: 운영 이미지 경로·분야 순서 일치, 선택 후 이미지 유지, 없는/실패 이미지에서 선택 가능, 긴 이름·320px 가로 넘침 없음, 기존 검색·다중·키보드 동작 유지. 검증 결과는 docs/audit/category-select-images-20261107.json 및 .local/category-select-images 실행 로그/캡처 참조. 브라우저는 로컬 API 대역이며 운영 반영·실물 iPhone 검증과 구분.
- 검증: 단위10, 로컬 브라우저12(PC Chromium·iPhone13 WebKit·320px Chromium), 타입·레이어434파일·Next 빌드 통과. PC/모바일 캡처 육안 확인. 카탈로그 최초 검사에서 중복 검색란 선택자 문제가 있어 대상 label로 한정 후 최종12개 순차 재실행 통과. 문서 검사 최초 소스 해시 만료는 변경 설명 검토 후 갱신.
- 배포 요청 시 이 feature를 dev 검증 후 prod 승격·프론트 배포. 백엔드 배포 불필요.

## 2026-11-07 프로필 멤버십 36px 사진 운영 배포 완료
- 사용자 축소 시안 승인. 내 프로필·타인 프로필의 공용 compact 멤버십 카드에 업로드한 사진을 36px 원형으로 표시. 이름/가격 왼쪽, 레벨/가입·관리 버튼 오른쪽. 사진 없음/실패 시 생략, 큰 선택 카드 유지. 디자인 카탈로그 동일 사진·비활성·긴 이름·가입 중 상태 추가.
- feat f8bdd55 → dev 066fa88 → prod ce09b02 순서로 반영, 이미지 crefans-front:membership-avatar-20261107 운영 배포. API·DB 변경 없음, 다른5컨테이너 ID 유지. 전체6컨테이너 running/restart0/OOM없음, 주요페이지/API200·이미지200·리다이렉트301.
- Next 빌드·타입·레이어434파일·단위10·로컬 브라우저12 통과. 운영 번들 PC Chromium/iPhone13 WebKit/320px Chromium 15/15 통과(API 대역12 + 실제 공개프로필3). 실제 업로드된 게 사진36px 원형 확인, 모바일/PC 캡처 육안 확인. 사진 없음·404·긴 이름/천만원·가격 버튼 겹침·가입/관리 이동·가입 중 비활성 검증. 실물 iPhone·실회원 변경·실결제 제외.
- 운영 직전 이미지/설정은 /Users/ethan/crefans-recovery/20261107/membership-avatar에 저장 후 OCI index ID·blob15개·설정5개 SHA 검증. 최초 config/index ID 구분 오류는 보관본을 유지한 채 검사 보정·통과. 서버의 직전 미사용 태그와 이번 임시 백업만 검증 후 정리하며 맥북 보관본은 삭제하지 않는다.
- 증거 docs/audit/membership-profile-image-deployment-20261107.json, .local/membership-avatar/{verification.json,runtime.json,production-results.json,production-screens,live-profile.png,cleanup.json}. AGENTS.md 기존 지침 유지, docs/design-system.md 갱신. 문서 check:docs는 검토 후 해시 갱신이며 제품 검증은 위 실행 증거로 구분. 이번 요청의 구현·배포 완료; 아래 시안 기록은 이전 이력이다.

## 2026-11-07 프로필 멤버십 사진 축소 시안 (승인 대기·미구현)
- 사용자 요청: 업로드된 멤버십 커스텀 사진을 프로필의 작은 멤버십 카드에도 아바타처럼 표시. 첫 시안이 너무 크다는 피드백으로 원형 사진을 36px 설계 기준, 카드 높이 약80px로 축소한 이미지 시안을 다시 제공했다. 이름·원화 가격·레벨·가입 버튼 유지. 이미지가 없는 경우의 처리 및 실제 반응형 크기는 구현 단계에서 기존 OptionalImage 정책과 함께 확인한다.
- 산출물: `/Users/ethan/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/exec-69f5f5e1-42f5-4d2d-97db-8c68f9366bba.png` (내장 image_gen 편집, SHA-256 `7c11589ca8a54defe15f13bd52247e6cc8d67bce8a5f7d9a182a1c3bf7220a71`). 첫 시안은 같은 디렉터리의 `exec-2af00a25-9110-4c25-8164-f7f8e9d87678.png`. 사진·카드의 크기가 줄었으며 글자·가입 버튼이 남아 있는 것을 출력 이미지로 육안 확인. 36px은 구현 목표이며 생성 이미지의 정확한 CSS 픽셀 검증은 아니다.
- 현행 MembershipPlanCard.tsx의 compact 분기는 plan.image를 표시하지 않음. 다음: 사용자 시안 승인 후 마이/타인 프로필에서 사용하는 공용 compact 카드에 연결, 이미지 유무·좁은 모바일·PC 검증. 제품 코드·API·데이터 변경/배포 없음.
- 작업 기준 origin/prod `4120fbc9771383636afcf8a6c6b42067cfab4b0c`, `feat/membership-avatar-preview`. 기존 AGENTS.md 유지. 이번 변경은 PROGRESS.md만 미커밋이며 디자인 설명 기록이므로 제품 테스트·문서 증거 재생성은 수행하지 않았다.

## 2026-11-07 스튜디오 게시물 목록: 발행 글은 '팬 화면' 이동, 미발행 글만 미리보기 (feat/studio-fan-link, 로컬 커밋·미배포)
- 사용자 요청: 게시글 리스트에서 미리보기가 아닌 팬 화면 이동 버튼. 결정(클릭): 임시저장·예약 글은 미리보기 유지 / 배포는 로컬까지만.
- `ContentManagementPage`: status==='published'(미공개 포함 — 작성자는 상세 열람 가능) 행은 PC 표·모바일 카드 모두 `${fanPath}/post/{id}` 같은 탭 링크 '팬 화면'. fanPath 는 선택 prop, 기본은 basePath 의 `/studio` 를 뗀 값(/service, /preview). draft·scheduled 는 기존 미리보기 대화상자.
- 검증(2026-11-07): typecheck 0, check:layers 434 통과. tests/content-post-preview 10/11 — 새 테스트 통과, 실패 1건(8 운영 숨김 표시)은 변경 전 코드에서도 동일 실패(기존). 대조: 컴포넌트를 변경 전으로 되돌리면 새 테스트 실패. crefans-studio-management 25/25. e2e studio-content-cards chromium 4/4, Pixel 7 임시 설정 4/4(발행 글 링크 href, 미리보기 버튼 없음, 예약 글 미리보기 열림).

## 2026-11-07 11:10 KST 배포 묶음 통합 release/bundle-20261107 (로컬 커밋만, push·배포 없음)
- origin/prod 116e548 에서 fix/intermediary-receipt b7df02c → feat/post-unpublish 959da64 → feat/standalone-image 67a8063 --no-ff merge. 충돌: PROGRESS.md(양쪽 유지), docs/audit/evidence.json(생성물 — prod 쪽 유지 후 통합본에서 재기록).
- 검증(11:02~11:06 KST, node_modules=메인 체크아웃 링크): layers 434 통과, typecheck 0, unit 535/548(실패 13 이름이 origin/prod 116e548 기준선 532/545 의 13건과 동일). e2e legal-notices(PC·iPhone13) 9 통과 1 skip, post-visibility(PC·Pixel7) 8/8 — 모두 API 대역.
- standalone(맥 docker buildx linux/amd64, 키 파일 ~/.crefans/frontend-build.env 권한 600, 값 비출력): 키 파일 미지정·빈 키·권한 644 각각 ship-image.sh 가 빌드 전에 종료 1. 키 포함 빌드 59초 종료 0, 번들 키 검사 통과·임의 값 대조 실패, 빌드 로그에 키 문자열 0건, linux/amd64·revision 라벨=HEAD·server.js/static/public/sharp-linux-x64 확인, 로컬 컨테이너에서 /service/landing·terms 200, 옛 이벤트 301, /_next/image 200 image/png. 테스트 이미지·빌드 캐시 정리. 실제 amd64 서버 실행·운영 적용 미실행.
- 문서: 서버 docs:contracts 재생성(서버 통합 커밋), 이후 docs:record 는 해시 스냅샷 저장일 뿐 테스트 증명이 아님(snapshot-only).
- 남은 일: dev/prod 통합·push, 운영 배포(계획 `crefans_server/.local/bundle-deploy-20261107/plan.md`).

## 2026-11-07 스튜디오 게시물 미공개 전환 — feat/post-unpublish (미배포)
- 게시물 수정 화면(저장된 글)에 '공개 상태' 상자: 공개 중/미공개 표시, 확인 Dialog 후 `PUT /studio/content/:id/visibility`. 운영 숨김이면 운영자만 해제 가능 안내. 상태 배지·목록(표/카드)에 '미공개'. 이력 UI 없음(사용자 결정). 목업 useMockManagement·디자인 시스템 StudioContentCatalog '미공개·운영 숨김' 상태 추가. 서버 계약은 server docs/platform-api.md '게시물 미공개'.
- 검증(2026-11-07, node_modules=메인 체크아웃 링크): check:layers 434, typecheck 0. 단위 534/547 — origin/prod(116e548) 기준선 532/545와 실패 13건 목록 동일(신규 2건 통과). e2e `playwright.post-visibility.config.ts`(API 대역만, 3021, 서버/DB 미기동) PC·Pixel7 8/8. 화면 .local/post-unpublish-20261107/*.png.

## 2026-11-07 프론트 standalone 이미지·맥 빌드 전송 초안 (feat/standalone-image, 미푸시·미배포)
- 사용자 결정(11-07) "standalone부터 전환". origin/prod 116e548 분기, 작업 폴더 `/Users/ethan/repository/crefans_front-standalone`. `next.config.js` output:'standalone', `infra/platform/Dockerfile` = BUILDPLATFORM 네이티브 빌드 + 대상 플랫폼 런타임(`node server.js`, HOSTNAME 0.0.0.0·PORT 3010·node 사용자), 추적된 sharp를 lockfile 버전의 대상 아키텍처(linux-x64) 바이너리로 교체.
- 측정(맥 M4 Pro, buildx linux/amd64): 빌드 61초(콜드)·51초(dry-run), 압축 해제 rootfs 약 504MB·save 271MB(서버 기존 crefans-front 6.27GB). 에뮬레이션 실행에서 origin/prod 네이티브 next start와 31개 URL(페이지·301·미들웨어 /card 404·/settings 307·robots·sitemap·public·_next/static·_next/image webp 200/400·없는 경로 404) 상태·헤더 비교 → 차이는 /settings Location 절대/상대뿐이며 운영과 동일한 상대 경로. 이미지 캐시 쓰기 정상, 메모리 약 157MiB. 보안 헤더는 Caddy 담당이라 이미지 무관.
- 검사: layers·typecheck 0, unit 532/545(실패 13건 origin/prod 기준선과 동일 목록), check:docs PASS(서버 origin/prod 작업트리, 변경 전 Evidence expired 실패 → setting.md 갱신·docs:record 후 PASS, snapshot-only). e2e는 next dev 대상이라 이번 변경과 무관해 사용자 지시로 기준선 비교 전 중단(변경본 1회 192 pass·59 fail·49 skip, 기준선 미실행 → 비교 불가).
- `infra/platform/ship-image.sh` 초안: 빌드→라벨·amd64·sharp·카카오 키 번들 포함 검사(값 비출력, 없는 키로 실패 대조 확인)→save|gzip·SHA-256→서버 읽기 전용 사전 검사→(이하 미실행) /tmp 전송·해시·load·레이어 대조→frontend만 교체·URL 검증·.env 복원 롤백→이전 이미지 맥 복구본 스트리밍·검증 후 서버 태그 정리. dry-run 1회 통과(서버 쓰기 없음, 운영 studio-post-confirm-20261107, /tmp·docker 여유 34GB). 증거 `.local/standalone-image-20261107/`, `.local/ship-standalone-dryrun-20261107/`.
- 미결정: 빌드 비밀값(카카오 키) 맥 전달 방식, 첫 운영 적용 시점(dev/prod 승격 필요), 실제 amd64 서버 실행 미검증, api/admin 미지원. Docker Desktop 자격 증명 도우미 멈춤 시 credsStore 없는 DOCKER_CONFIG로 우회.

## 2026-11-07 게시물 카드 연결선·직접 입력 삭제 운영 배포 완료
- 하단 가로선을 카드 좌우 테두리까지, 세로선을 가로선부터 하단 테두리까지 연결. 게시물 삭제는 운영콘솔과 같은 직접 입력 패턴인 공통 TypedConfirmDialog 사용. 현재 제목과 공백까지 일치해야 버튼 활성화. 취소 재진입 초기화·처리 중 닫기/중복 차단·실패 시 입력과 목록 유지. PC·모바일·실서비스·목업 공통 적용.
- front feat 943b142 → dev 8ebf060 → prod ae908b0, server feat 4e45518 → dev dcc05a4 → prod 072368e. 운영 studio-post-confirm-20261107(front/API/worker). 프론트 먼저 적용 후 서버 확인 강제. DB migration 없음, 금융 설정·관리자/프록시/DB 컨테이너 보존.
- 단위27·레이어434·타입/Next 빌드·서버 Nest 빌드/OpenAPI14/격리DB operations15 통과. 잘못된 입력·소유권·제목 변경·동시 삭제·이벤트 롤백 검증. 검사 제거 대조는 실패하고 원복 후 통과. 로컬/운영 번들 PC·iPhone WebKit·320px 각각12/12, 연결선 좌표·모달·검색/정렬/페이지 회귀 및 캡처 확인. 실제 회원 삭제·실물 iPhone은 제외.
- 운영 health200·인증 없는 삭제401·6컨테이너 restart0/OOM없음·worker 실패0. 운영 소스 front555/server256 및 컴파일 JS195개 비교(변경3개), 이미지 소스 SHA 일치. 직전 이미지·설정은 맥북 /Users/ethan/crefans-recovery/20261107/studio-post-confirm에 검증 보관 후 서버 미사용 태그·임시 소스 정리.
- 테스트 DB 잠금 충돌·독립 DB fixture guard·배포 스크립트 문자열 오류는 원인을 확인하고 성공 증거와 구분했다. 증거 docs/audit/studio-post-confirm-deployment-20261107.json 및 .local/studio-post-card-confirm. AGENTS.md 기존 규약 유지.

## 2026-11-07 모바일 게시물 통합 카드 운영 배포 완료
- 사용자 채택 폴리싱 02 통합 카드형 반영. 767px 이하: 밑줄 탭·검색/정렬·썸네일/상태·공개 범위·최근 수정 또는 게시 예정 시각·미리보기/수정/삭제를 한 카드에 표시. 첫 카드 펼침, 제목 클릭/Enter/Space 토글. PC 표 유지. 콘텐츠 성과 하단 접기 버튼 제거도 함께 배포.
- origin/prod 6421103 → feat/studio-posts-mobile-cards eafe217(접기 제거 32f24f0 포함) → dev f884205 → prod 44bc398. 동일 tree 확인. 운영 이미지 studio-posts-mobile-20261107, 변경 소스7개 SHA 일치. 기존 운영 소스553파일과 기준 prod 일치.
- 검증: Next production build·typecheck·layers·표 회귀6·문서 검사 종료0. 로컬/운영 번들 각각 PC Chromium·iPhone13 WebKit·320px Chromium 24/24. 펼침·키보드·검색/정렬/페이지·미리보기·삭제 확인/실패/중복 요청 차단·긴 제목/영상 처리/숨김/댓글 닫힘·빈 목록 및 통계 하단 접기 제거 확인. 모바일/PC 캡처 육안 검수. 실물 iPhone 및 실제 회원 로그인 검증은 제외, 서비스 API 대역.
- 공간 guard 6.9GiB에서 중단 후 미사용 빌드 캐시를 최근2GB 보존 방식으로 3.981GB 정리해 공간 확보. 운영 이미지·설정을 맥북 /Users/ethan/crefans-recovery/20261107/studio-posts-mobile로 직접 전송, OCI digest/blob·설정 SHA 검증. 배포/운영 검사 후 미사용 직전 이미지 태그와 이번 배포 임시 소스만 서버에서 정리. 활성 이미지·DB·설정·업로드 보존.
- 운영4페이지·API health200, 6컨테이너 running/restart0/OOM없음, worker 실패0, 프론트 외5컨테이너 동일. API·DB 변경 없음. 증거 docs/audit/studio-posts-mobile-deployment-20261107.json 및 .local/studio-posts-mobile-release. AGENTS.md 기존 규약 유지.

## 2026-11-07 콘텐츠 성과 하단 접기 버튼 삭제 (통합 카드 배포에 포함 완료)
- 사용자 요청: 항목 하단 접기 버튼만 제거. 제목 영역 클릭·Enter/Space의 펼침/접기, 첫 항목 초기 펼침, 통계 데이터/연결 격자 유지.
- 최신 origin/prod 6421103에서 fix/content-performance-remove-collapse 분기. 공용 ContentPerformance의 하단 버튼과 불필요해진 ref·전용 CSS 제거, 기존 브라우저 검사의 접기 동선을 제목으로 변경. 서비스·목업·카탈로그에 공통 적용.
- 검증: Next production build(타입 검사 포함) 종료0, 로컬 PC/iPhone WebKit/320px 기존 브라우저 검사 3/3 통과. 하단 버튼 없음·제목 클릭/Enter/Space·도움말·연결선·수치·가로 넘침 확인. 모바일 캡처 육안 검수. 최초 WebKit 클릭 직후 포커스 기대값 1건 실패는 클릭과 키보드 포커스 검사를 분리해 재검증 통과. 제품 코드 추가 변경 없음.
- 증거 .local/content-performance-collapse/verification.json·로그·캡처. 문서 검사 통과. 당시 실제 기기 및 운영 검증 제외. 이후 위 통합 카드 배포에서 dev → prod 통합 및 운영 번들 브라우저 재검증 완료. AGENTS.md 기존 규약 유지.

## 2026-11-07 멤버십 결제 상세·가입 완료에 판매자·통신판매중개자 고지 (fix/intermediary-receipt, 미배포)
- 2026-11-07 사용자 결정: 프론트는 배포 보류(브랜치 그대로 유지). 이 브랜치는 origin/prod 6421103 에서 분기했고 origin/prod 가 44bc398 로 앞서 있으므로, 나중 배포 때 최신 prod 와 합친 뒤 docs/audit/evidence.json(서버 형제 기준) 재기록·검사를 다시 해야 한다. 서버 짝은 결제 완료 메일 발송 연결까지 진행(crefans_server fix/intermediary-receipt f214e10).
- 사용자 결정(2026-11-07): 결제 완료 메일·영수증에도 중개자 고지(배포 별도 승인). 근거 전자상거래법 시행규칙 제11조의2(계약내용 서면에도 고지, 판매자 표시와 같거나 큰 글씨). 서버 짝: crefans_server fix/intermediary-receipt f1f914d(결제 메일 템플릿, 발송 연결은 원래 없음).
- 영수증 위치 조사: 별도 PDF·결제사 영수증 링크 없음. 회원이 보는 결제 기록은 내 구독 > 결제 내역 > '결제 상세' 대화상자(CreatorPages.tsx)와 결제 직후 '멤버십 가입 완료' 요약(MembershipCompletePage.tsx) 두 곳.
- 변경: 결제 상세 '크리에이터' 줄을 '판매자'로 바꾸고 아래에 `intermediaryNotice` 문단(대화상자 14px 상속, 판매자 줄과 같음). 가입 완료 요약에 '판매자: {크리에이터 이름}'+고지 상자(.seller 13px, p/strong inherit), MembershipCheckout 이 sellerName 전달. 이름을 모르면 '이 멤버십을 운영하는 크리에이터'. 콩 충전 결과에는 넣지 않음.
- 검증(2026-11-07 로컬): legal-notices+crefans-creator 19/19, 대조 4건(결제 상세 고지 제거·작은 class, 완료 고지 제거·CSS 12px) 각 1 fail 후 원복(SHA 동일) 통과. npm test 545 중 533(실패 12건 이름 origin/prod 6421103 기준선과 동일), typecheck 오류 2건(e2e/content-performance.spec.ts, 기준선 동일), layers 433 통과. Playwright e2e/legal-notices.config.ts(API 대역) PC·iPhone13 9 통과 1 skip, 결제 상세 반복 6/6, computed font-size 고지≥판매자. membership-complete/checkout-layout(대역, 임시 config) 17/18 — iPhone13 의 'never show completion' 1건은 기준선에서도 같은 네비게이션 중단으로 실패(원 config 에선 모바일 대상 아님).
- 미실행: 운영 배포, 실결제 화면 확인.

## 2026-11-07 콘텐츠 성과 상세 펼침형 운영 배포 완료
- 사용자 승인 시안대로 첫 게시물은 펼치고 나머지는 접는다. 피드 노출·상세 조회·30분 방문수·공유/외부 유입·영상 재생은 가로·세로선이 이어진 3열×2행 격자로 표시. 유입 경로·좋아요·댓글 보존, 긴 집계 안내는 ⓘ 도움말로 이동. 큰 수치는 만·억 단위, 정확한 수치는 접근성 이름·title 유지. 집계 정책·API·DB 변경 없음.
- 기준 origin/prod 53e6a04 → feat/content-performance-disclosure 050e14b → dev a28d6ea → prod c90c70b 순서로 통합·동일 tree 확인. 운영 프론트 content-performance-20261106 배포, 변경 소스5개 SHA 일치. 기준 운영 소스550개와 prod 일치 확인 후 진행.
- 검증: layers 433파일·typecheck·Next production build 종료0. 로컬 및 운영 번들 각각 PC Chromium·iPhone13 WebKit·320px Chromium 12/12 통과. 접기/펼치기·키보드 포커스·도움말·격자 연속선·수치 보존·0/미집계/빈 목록·긴 제목/큰 수치 확인. 최종 PC/모바일 캡처 육안 검수. 서비스 API 대역 사용; 실물 iPhone·실계정 로그인 검증 제외.
- 최초 테스트의 목업 게시물 수·inline span 너비 기대값 보정. 320px 큰 숫자 줄바꿈은 compact 표시로 개선 후 빌드·12개 검사 재실행 통과. 문서 검사는 최신 서버 prod 8e86611을 기준으로 수행(이전 로컬 dev 기준 문서 불일치와 구분).
- 운영4페이지·API health200, 6컨테이너 running/restart0/OOM없음, worker 실패0, 프론트 외5컨테이너 동일. 직전 이미지·설정을 맥북 /Users/ethan/crefans-recovery/20261106/content-performance에 저장하고 OCI digest/blob·설정 SHA 검증 후 직전 미사용 태그와 이번 임시 소스만 서버에서 정리. 활성 이미지·DB·설정·업로드 보존.
- 증거 docs/audit/content-performance-deployment-20261106.json 및 .local/content-performance-release 로그·캡처. AGENTS.md 기존 규약 유지.

## 2026-11-06 23:27 KST 하단 호스팅 제공자·통신판매중개자 고지 운영 배포 (refund-notices-20261106)
- 사용자 결정(/pilot-work): 첫 화면(사이버몰 초기 화면) 법정 표시를 하단+멤버십 결제 확인창에 넣고 배포. 근거 전자상거래법 제10조①·시행령 제11조의4·시행규칙 제7조·제11조의2, 제20조①·제20조의2①(미고지 시 연대배상)·제45조④(과태료 1천만 원 이하), law.go.kr 2026-11-06 확인. 호스팅 상호는 AWS 청구서 법인명(사용자 확인).
- prod aa49285(feat/intermediary-notice 680a237·7bc9b17): lib/content/business.ts hostingProvider·intermediaryNotice(약관 제1조 문장), BusinessInfo, 멤버십 결제 확인 PaymentTerms 에 '판매자: 크리에이터명'+고지 같은 글씨 크기. 콩 충전에는 넣지 않음.
- 검증(위임 작업 보고): typecheck·layers 0, legal-notices 4건(되돌리면 3 실패), npm test 실패 12건은 origin/prod 기준선과 동일 목록, build, Playwright PC·모바일 5건. 운영: 이미지에 문자열 포함, /service/landing·/service/feed HTML 에 호스팅·고지 각 1회(curl). 실제 기기 화면·운영 프로필 응답의 판매자 이름은 미확인. 결제 완료 메일·영수증 고지는 범위 밖.
- 서버 문서 변경(콘솔 환불·멤버십 알림)에 맞춰 docs/audit/evidence.json 재기록, check:docs PASS(서버 prod 8e86611 형제 배치).
- 함께 배포: 콘솔 구독 '환불 후 종료', 멤버십 해지·종료·환불 알림(서버). 가이드는 별도 배포 완료(약관 정합). 기록 server .local/refund-notices-deploy-20261106/deployment.md.
- 통계 요약(콘텐츠 성과) 시안 5종: .local/studio-stats-designs-20261106/ (추천 E안 합계+순위), 사용자 선택 대기·미구현.
- 미결: 보안 2건 현행 유지(사용자 결정), 시안 선택.

## 2026-11-06 프로필 활동명·배경 간격 운영 배포 완료
- 사용자 “운영배포” 요청. feat/profile-heading-spacing → dev → prod 221ce5c 순서로 동일 tree 확인 후 프론트 profile-heading-spacing-20261106 이미지 배포. 마이페이지·타인 프로필 공용 이름/핸들 영역을 배경 아래16px로 조정, 아바타30px 겹침 유지. API·데이터 변경 없음.
- 검증: 로컬 Next production build·타입 검사 및 PC/iPhone WebKit/320px ×2페이지6/6 통과. 운영 이미지 소스2개 SHA 일치, 운영 번들에서 동일 목업2페이지+실제 공개 크리에이터 프로필 ×3환경9/9 통과. 모든 이름 간격16px·아바타30px·가로 넘침 없음. 운영 iPhone 에뮬레이션·PC 캡처 육안 확인. 실물 iPhone 및 실회원 마이페이지 로그인은 검증하지 않음.
- 운영4페이지·API health200, 6컨테이너 running/restart0/OOM없음·worker 실패0, 프론트 외5컨테이너 동일. 직전 이미지·설정은 맥북 /Users/ethan/crefans-recovery/20261106/profile-heading-spacing에만 저장하고 OCI digest/blob 및 설정 SHA 검증 후 직전 미사용 태그·이번 임시 소스만 정리. 활성 이미지·DB·설정·업로드 보존.
- 배포 전 동시 운영콘솔 갱신을 감지해 변경 없이 중단하고, 최신 설정을 다시 외부 보관·검증한 뒤 콘솔 변경을 보존해 프론트만 적용했다. 추가 캡처의 networkidle 대기 초과는 화면 이미지 로딩 완료 기준으로 보정했다. 기존 간격9건 검사는 모두 통과했으며 아바타·로고·배지 로딩 후 캡처도 확인했다.
- 증거 docs/audit/profile-heading-deployment-20261106.json, .local/profile-heading-release/verification.json·로그·캡처. AGENTS.md 기존 규약 유지. 아래 미배포 기록은 당시 이력이며 이번 간격 변경의 운영 반영은 완료.

## 2026-11-06 프로필 활동명·배경 간격 개선 (운영 미배포)
- 사용자 스크린샷: 마이페이지와 타인 프로필 이름이 배경 하단에 붙음. 공용 ProfileHeader의 아바타/이름 중앙 정렬과 h1 margin-top이 공통 제목 초기화의 영향을 받는 구조를 확인했다.
- 이름·핸들 컨테이너 identityDetails에 패딩46px 적용, 아바타·텍스트 상단 정렬, 제목 margin0. 기존 아바타 배경 겹침30px를 유지하고 이름을 배경 아래16px에 고정한다. 서비스·목업·디자인 시스템이 같은 컴포넌트를 사용하며 API/데이터 변경 없음.
- 최신 origin/prod f2687e2에서 feat/profile-heading-spacing 분기. 합격 조건: 마이/타인 프로필 제목 간격16px, 아바타 겹침30px 유지, 핸들이 제목 아래, 320px 가로 넘침 없음.
- 검증: Next production build(타입 검사 포함) 성공, PC Chromium/iPhone13 WebKit/320px Chromium ×2화면6/6 통과. 실제 bounding rect 수치와 캡처는 .local/profile-heading-spacing/results.json·screens/. 모바일 타인 프로필·PC 마이페이지 캡처 육안 확인. 로컬 목업 검증이며 실물 iPhone·운영 화면 적용 검증은 하지 않았다.
- AGENTS.md 기존 규약 유지. 다음: 사용자 배포 요청 시 dev 통합 → prod 승격 → 프론트 운영 배포. 이번 변경은 운영 미배포. 명령·시각·종료 코드·소스 SHA는 .local/profile-heading-spacing/verification.json.

## 2026-11-05 카드 등록 완료 1안·구독 재개 운영 배포 완료
- 사용자 “다되면 운영배포”, “다시시도” 승인에 따라 카드 등록 완료 1안과 앞선 ‘다시 이용할래요’를 함께 배포. front ef297e8, server e448686를 dev 통합 검증 → prod 승격 후 billing-results-20261105 이미지로 API·worker·frontend에 적용했다. DB migration/결제 활성화 설정 변경 없음; database/admin/proxy 컨테이너 유지.
- 완료 화면은 큰 파란 체크와 명시적 원래 화면 복귀 버튼. 서버 등록 성공 확인 후에만 표시. 구독 재개는 새 자동결제 동의를 받고 기존 다음 결제일/금액을 유지하며 즉시 결제하지 않는다.
- 검증: front 단위39/레이어430파일/Next 빌드·로컬 PC+iPhone WebKit+320px 브라우저21, server Nest 빌드/격리DB payment-lifecycle62/OpenAPI14 통과. 운영 번들 브라우저21/21(API 대역), 공개 완료 목업·구독 목업·랜딩200, API health200, 비로그인 재개401. 6컨테이너 running/restart0/OOM없음, 최신 worker 실패0. 실PG 카드등록/청구·실회원 재개·실물 iPhone 미실행.
- 배포 전 운영 API 전체 src/Prisma/package 소스를 이전 prod와 대조. 새 이미지의 변경 소스/컴파일 파일 SHA 확인. 복구 이미지2개·설정은 /Users/ethan/crefans-recovery/20261105/billing-results에 저장하고 OCI digest·blob/파일 SHA 검증. 검증 뒤 미사용 직전 이미지 태그와 이번 임시 소스만 운영에서 정리. 활성 이미지·DB·업로드 보존.
- 최초 빌드 스크립트 치환 오류와 dist 제외는 운영 컨테이너 변경 전에 해결했다. 후자는 최소 overlay 컨텍스트로 수정 후 성공. 증거 docs/audit/billing-results-deployment-20261105.json, front .local/billing-results-release/verification.json 및 실행 로그·캡처. AGENTS.md 기존 규약 유지. 아래 미배포 기록은 당시 이력이며 두 작업의 추가 배포는 필요 없다.

## 2026-11-05 구독 ‘다시 이용할래요’ 구현·검증 (운영 미배포)
- 사용자 확정: 해지 취소 후 기존 다음 결제일부터 자동 갱신 재개, 즉시 결제 없음. 기존 기간·금액·가입 조건 유지. 이용기간이 남은 단건 구독도 새 자동결제 동의와 기본카드가 필요함.
- 공용 SubscriptionResumeDialog·SubscriptionsPage, 실제 API 모델·목업·디자인 시스템 정상/오류/처리 중/긴 상품명 상태 연결. 필수 동의 기본 미선택·재진입 초기화·중복 클릭/처리 중 닫기 차단.
- 합격 조건: 해지 구독에 정확한 버튼 문구, 다음 날짜/금액 확인과 새 동의, 재개 시 청구 0건·예정일 1회 청구, 중복·권한·만료·처리 중 결제/환불·카드 오류 차단. 로컬 E2E DB와 PG/API 대역만 사용, 운영 회원/실결제/실물 iPhone 검증 제외.
- 검증: 서버 build exit0, payment-lifecycle 62/62, openapi 14/14, 기존 billing-recovery 전용 E2E DB 어댑터 26/26. 프론트 단위 24/24·typecheck·Next E2E 빌드·레이어429파일 통과, PC Chromium/iPhone WebKit/320px Chromium 9/9 통과. 최종 PC/모바일 캡처 육안 확인.
- 최초 실패: 공통 타입 검사 중 오래된 공유 Prisma client는 전용 의존성/생성으로 해결; OpenAPI 개수 기대값, React 텍스트 추출, 모달 종료 애니메이션 대기 누락은 테스트를 보정하고 재검증 통과. 제품 동작 실패를 숨기지 않음. 공식 근거와 적용 판단은 서버 docs/platform-api.md의 재개 절.
- 브랜치 양쪽 feat/subscription-resume. 기준 front origin/prod 1acfdfe, server cd4ccab. dev/prod 통합·운영배포 미실행. 프론트 .local/subscription-resume/verification.json에 명령·로그 SHA·소스 해시, 각 저장소 .local/subscription-resume에 실행 로그 보존. 문서 해시 갱신은 테스트 증명과 구분하며 기존 전체 출시 인수 검증을 주장하지 않음.

## 2026-11-05 카드 등록 완료 1안 적용 (운영 미배포)
- 사용자 “카드등록완료 1안 채택”: 회원가입 통일형, 88px 블루 체크·중앙 완료 안내·52px 파란 “이전 화면으로 돌아가기”·결제수단 관리 보조 링크. 카드 관리에서 시작했으면 관리 화면으로, 결제에서 시작했으면 해당 주문 화면으로 이동하며 동일 관리 링크 중복은 생략한다.
- 공용 CommonPages의 BillingRegistrationResultPage billing/success에만 적용. 기존 서버 성공 판정/쿼리 비밀값 제거/재시도/결제 결과(kind=payment) 유지. history.back·자동 과금 없음. 실제 서비스·목업 /preview/billing/success·상태별 디자인 시스템에서 같은 UI 사용.
- 합격 조건: 성공 확인 전에 완료 표시 안 함, 실패·취소 재시도 유지, 원래 주문/관리로 명시 복귀, PC/390px WebKit/320px에서 넘침 없음. Node 회귀 15/15, 타입 검사·Next 빌드 성공, API 대역 브라우저 12/12. 캡처에서 발견한 공통 h2 margin/텍스트 링크 스타일 간섭을 국소 CSS로 수정했고, 제목 간격 assertion 포함 최종 12/12 재검증 통과. PC/모바일 최종 캡처 육안 확인. 실제 PG/운영 계정/실물 iPhone 검증 제외.
- 시안 브랜치 feat/billing-complete-concepts 계속 사용(최신 origin/prod 1acfdfe 기준 확인). 코드 검증과 화면 캡처: .local/billing-complete-one/. 화면 계약 문서는 server feat/billing-complete-docs(origin/prod cd4ccab)에서 동기화. dev/prod 통합·운영배포 미실행.
- 앞선 ‘다시 이용할래요’ 구현은 front feat/subscription-resume c330955/server feat/subscription-resume 7f9cfdd에 별도로 완료·미배포 상태. 다음 배포 시 두 작업 모두 누락 없이 dev에서 통합 후 prod 승격해야 한다. 이번 브랜치에 구독 재개 코드를 중복 반영하지 않았다.

## 2026-11-05 카드 등록 완료 디자인 시안 3종 (미적용)
- 사용자 요청: 회원가입 완료 화면의 톤앤매너로 카드 등록 완료를 개선하고 직전 화면 복귀 버튼을 명시. 01 회원가입 통일형 / 02 카드 아이콘형 / 03 하단 버튼형. 공통 파란색 CTA “이전 화면으로 돌아가기”, 보조 “결제수단 관리”. 결제에서 진입한 상황의 문구 예시이며 카드 결제 완료로 표현하지 않음.
- 기준: origin/prod 1acfdfecd69dd66747ae35e3d261531347d21337에서 feat/billing-complete-concepts 분기. SignupCompletePage.tsx와 signup-complete.module.css의 88px 블루 체크·중앙 정렬 참고. 현행 CommonPages.tsx BillingRegistrationResultPage는 checkout 복귀일 때 본문 복귀 링크를 생략함을 확인.
- 산출물: `.local/billing-complete-concepts/{comparison.png,option-1.png,option-2.png,option-3.png,designs.html,render.cjs,verification.json}`. git 제외 정적 시안이며 제품 코드·API·운영 데이터 변경 및 배포 없음.
- 검증: `node .local/billing-complete-concepts/render.cjs` 로컬 Chromium 3안 렌더링 exit0. 각 390px 화면의 명시적 복귀 CTA 노출·가로 넘침·제목/버튼 잘림 검사 및 비교 PNG 육안 확인. 최초 샌드박스 브라우저 실행 제한(exit1) 후 허용 실행 성공. 실행 시각·환경·기준 커밋·스크립트/HTML SHA-256은 verification.json. 실제 결제/복귀 동작 검증은 시안 범위에서 제외.
- 다음: 사용자 선택 후 공통 결과 화면 적용 및 기존 returnPath 복귀 동선 검증. 앞선 멤버십 결제 5안 운영 배포는 완료 상태 유지.

## 2026-11-05 멤버십 결제 5안 운영 배포 완료
- 사용자 “배포까지” 승인. dev a8a60a8 통합 → prod 26d9f60 승격·원격 동기화. 검증한 feat 938df3d와 Git tree 일치 확인. 운영 프론트 이미지 crefans-front:checkout-five-20261105에 적용. 서버/API/배치/관리자/DB 컨테이너 변경 없음.
- 운영 빌드·타입검사·38페이지 생성 성공, 이미지 내부 대상 소스6개 SHA 일치. 운영 landing/preview checkout HTTP200, frontend running/restarts0/OOMfalse. PC Chromium·iPhone WebKit·320px Chromium에서 운영 번들 E2E12/12 통과(요약/상세 펼침·키보드·동의/카드 상태별 제한·동의버전·처리결과·넘침). PC/모바일 캡처 육안 확인. API 대역 주문을 사용했고 실결제/실회원 변경·실물 iPhone 검증은 하지 않음.
- 배포 전 번들 문구 검사에서 가운데점이 minify 결과의 \xb7로 저장되어 3회 중단(운영 변경 전). 한글 Unicode 및 hex escape를 해석하도록 검사 스크립트 보정 후 통과·배포. 제품 코드 추가 변경 없음.
- 직전 운영 이미지/설정은 /Users/ethan/crefans-recovery/20261105/checkout-five에만 보관. OCI digest·전체 blob SHA·설정 SHA 검증 후 미사용 직전 이미지 태그/이번 임시 소스만 운영에서 정리. 활성 이미지·설정·DB/업로드 보존, 정리 후 여유20,095,553,536bytes. 복구는 로컬 아카이브 재전송 필요.
- 증거: docs/audit/membership-checkout-design-20261105.json, .local/checkout-five-release/{integration.json,source.json,build.log,image-source.json,deployment.json,browser-results.json,browser/,cleanup.json,final-health.json}. 실행 시각·명령·종료 코드·로그 SHA 포함.
- 기존 문서 통합 검사 실패(연결 서버의 founding-badge/backup-alerts 참조 누락·generated contracts stale)는 미해결이며 전체 문서 검증 통과 주장 없음. AGENTS.md 기존 불변 규칙 유지. 아래 ‘미배포’는 과거 이력이며 이 결제 화면 배포는 완료.

## 2026-11-05 멤버십 결제 5안 섹션 구분형 적용 (운영 미배포)
- 사용자 선택 “5로 진행”: 화이트·블루 유지, 상품/결제수단의 넓고 연한 구분선, 금액 우측 정렬, 카드 등록/관리 정리, 결제 주기·해지·환불 요약+원문 펼침. 모바일 결제 버튼 전체 너비 1열/12px 간격, PC 2열. 필수 동의 기본 미선택·기존 결제 핸들러/금액/정책 원문 유지.
- 구현: components/crefans/MembershipCheckout.tsx와 membership-checkout.module.css를 서비스 CheckoutPage·/preview/checkout·디자인시스템에서 공유. PaymentTerms에 선택적 list 레이아웃 추가(콩 충전 기본 카드 유지). 기존 전용 checkout.module.css는 대체·제거. 상태별 카탈로그/화면 문서 갱신.
- 합격 조건: 320px/390px 모바일·1280px PC 넘침 없음; 3개 조건 키보드·터치 펼침; 동의 전 결제 차단·카드 없음/갱신 필요 시 정기결제 차단·단건결제 허용; 동의 버전 전달·처리 중 결과 조회 유지. 실제 PG/운영 계정/실물 iPhone 검증은 제외.
- 검증: node --test tests/checkout-page.test.cjs tests/bean-charge-page.test.cjs tests/bean-continue-payment.test.cjs 9/9, npm run typecheck exit0, npm run check:layers 427파일 exit0. 최종 CREFANS_E2E=true Next 빌드 성공 및 npx playwright test --config .local/checkout-five/playwright.config.ts 12/12 exit0(PC Chromium/iPhone WebKit/320px Chromium). 로컬 API 대역이며 실결제 없음. PC·모바일 캡처 육안 확인. 초기 6건 실패는 common API 대역 누락으로 확인·수정, 최종 재검증 통과.
- 증거: .local/checkout-five/{results-final.json,browser-final.log,docs-check.log,verification.json}, results-final/의 화면 캡처. 실행 시각·환경·종료 코드·소스 SHA는 verification.json 참조. Next 생성 next-env.d.ts 변경은 복원.
- 문서 검사 npm run check:docs exit1: 연결된 기존 서버 체크아웃의 founding-badge/backup-alerts 참조 누락, generated contracts stale. 전체 문서 검사 통과로 표시하지 않음.
- 브랜치 feat/membership-checkout-layout(분기 origin/prod e7d4e8d, 이전 작업 c1c93d8). dev/prod 통합·운영배포 미실행. 사용자 배포 요청 시 dev → prod 순서로 반영.

## 2026-11-05 멤버십 결제 미니멀 1안 변형 5종 (미적용)
- 사용자 요청: 앞서 제시한 1안과 비슷한 5종. 01 기본 균형형 / 02 간결한 목록형 / 03 타이포 중심형 / 04 결제수단 강조형 / 05 섹션 구분형. 블루·화이트, 원화 가격/필수 안내/동의·두 결제 경로 유지. 카드·체크 상태는 시안용 예시.
- 산출물: `.local/checkout-minimal-five/option-1.png`~`option-5.png`, `options-1-3.png`, `options-4-5.png`, `comparison.png`, `designs.html`. 재생성 `python3 .local/checkout-minimal-five/create.py` → `node .local/checkout-minimal-five/render.cjs`.
- 검증: 로컬 Chromium 렌더링 exit0, 5안×3개 정책 상세 열림 확인(15건), 두 비교 PNG 육안 확인. 실행 시각/화면 크기는 `verification.json`. 소스 기준 c1c93d8. 실제 서비스/API/결제 접근 없음. 제품 코드 변경 없이 git 제외 산출물과 PROGRESS만 갱신.
- 다음: 사용자 선택 후 적용. 기존 구현과 이번 시안 모두 운영 미배포.

## 2026-11-05 멤버십 결제 시안 3종 (사용자 선택 전, 미적용)
- 요청: 이전 수정 대신 다시 시안 3종을 이미지로 비교. 01 미니멀 목록형 / 02 카드 정리형 / 03 금액 강조형. 기존 블루·화이트, 월 10,000원·VAT 포함, 자동결제/단건결제·해지·환불 조건은 동일. 긴 조건은 요약+펼침 구조로 제안.
- 산출물: `.local/checkout-designs/comparison.png`, `option-1.png`~`option-3.png`, `designs.html`, `render.cjs`. HTML/CSS 시안 렌더링이며 운영 계정·실제 결제 접근 없음. 기본 카드/동의 체크는 시안 예시 상태.
- 검증: `node .local/checkout-designs/render.cjs` Chromium 로컬 렌더링 exit0, 3종×3개 상세 조건 열림 확인. 비교 이미지 전체 육안 확인(문구·버튼 잘림 없음). 제품 코드 추가 수정/배포 없음. 기준 커밋 c1c93d8, 이번 변경은 PROGRESS와 git 제외 시안 파일뿐.
- 다음: 선택된 시안으로 CheckoutPage를 갱신하고 모바일·PC 실제 컴포넌트 검증. 현재 앞선 레이아웃 수정도 미배포.

## 2026-11-05 멤버십 결제 모바일 레이아웃 개선 (미배포)
- 작업트리 `/Users/ethan/repository/crefans_front-checkout-layout`, 브랜치 `feat/membership-checkout-layout`, 최신 origin/prod e7d4e8d 기준 분기(fetch 확인). 기존 체크아웃의 미커밋 문서는 보존.
- 원인: CheckoutPage가 전용 레이아웃 없이 링크/Action을 연속 렌더링하고 공통 PaymentTerms의 96px 라벨 2열이 모바일에서도 유지됨.
- 변경: 상품 요약·결제수단·확인 조건·버튼 영역 간격 분리. 모바일 조건 설명은 1열, 결제 버튼은 전체 너비 1열+12px 간격. PC는 최대640px 중앙 정렬 및 버튼2열. 공통 PaymentTerms 자체는 수정하지 않고 checkout.module.css로 이 화면만 적용. 금액/약관/결제 상태·동의·핸들러 변경 없음.
- 합격 기준: 320/390/1440px 가로 넘침 없음, 모바일 설명이 라벨 아래, 버튼 간격12px 및 조건과24px 간격, 기존 동의 전 비활성/동의 버전 전달·처리 중 결과 조회 동작 유지.
- 검증(로컬 macOS, 2026-11-05 21:57~22:01 KST): node --test tests/checkout-page.test.cjs 3/3; npm run typecheck; npm run check:layers(424파일); npm run build(38페이지) 모두 exit0. Chromium/WebKit 각320/390/1440, 총6개 격리 렌더링 검사 exit0 및 WebKit390 캡처 시각 확인. 실제 CheckoutPage SSR+실제 CSS/토큰에 주문 대역 주입, 운영 API/실결제/실물 iPhone 검증 아님.
- 증거: `.local/checkout-layout/verify.cjs`, `results.json`, `preview.html`, `{chromium,webkit}-{320,390,1440}.png`. 최초 샌드박스 브라우저 실행 제한 후 허용 실행, 검증 harness CSS 모듈 mock 연결 오류 수정 후 최종6건 통과.
- 문서 검사: npm run check:docs exit1. 연결된 서버 체크아웃의 founding-badge/backup-alerts 등 기존 참조 파일 누락 및 generated contracts stale 보고. 이번 UI 변경과 별개이며 통과로 표시하지 않음. 구현 커밋 1c287ee.
- 다음: 사용자 배포 요청 시 dev 통합/검증 → prod 승격 → 운영배포 및 화면 확인. 아직 dev/prod 통합·운영 배포 없음.

## 2026-11-04 광고 상세 모달·랜딩 문구 운영 배포 완료
- 사용자 전체 배포 요청. dev b0932ae→prod c95392b, 운영 프론트 ad-detail-20261104로 교체. 랜딩 “2026년 12월, 새로운 팬 플랫폼이 등장합니다” 및 공통 간결 모달/빨간 특가 반영. API/worker/admin/DB/proxy ID 불변, migration 없음.
- 타입검사·PC/iPhoneWebKit/320px E2E9통과. 운영 Next빌드38페이지 성공. 배포된 공용preview PC/아이폰/320px3환경에서 특가빨강/일반상품 같은정보3행/안내접힘펼침·랜딩문구/가로넘침없음 확인, 캡처 육안확인. 서비스 landing HTTP200·프론트running/restarts0/OOMfalse. 실제계정 구매/실PG 미검증.
- 최초 빌드 준비 원격Python 줄바꿈 문법오류로 운영변경전 실패, raw string 수정후 빌드성공. 현재 운영 이미지의 동일 lock SHA를 검사해 기존 의존성/운영 카카오 키를 상속, prod 소스 전체복사후 재빌드.
- 이전 프론트 이미지 및 설정 외부 /Users/ethan/crefans-recovery/20261104/ad-detail 보관·OCI blob/ID/SHA검증. 완료후 직전이미지 태그와 이번임시소스 제거, 활성이미지 필요한 레이어 유지. 여유9634168832bytes.
- 문서 통합검사는 별도 미배포 server/infra/platform/backup-alerts/README.md 미등록으로 실패(종료1); 통과 주장하지 않음. 텔레그램 알림 설치는 별도 승인 검토 차단 상태로 이번 배포 제외. 이 외 이번 대화에서 완료한 화면 변경 반영.
- 증거 docs/audit/ad-detail-20261104.json 및 .local/ad-detail-release/{build.log,build-first.log,deployment.json,browser.json,cleanup.log,*png}. 아래 미배포 기록은 과거 상태.

## 2026-11-04 광고 특가 상세 모달 간소화 (배포 준비)
- 일반/특가 동일 구조: 상품명·위치·기간·가격·사용안내, 상세 설명/비교가격 근거/구매취소 조건은 공통 details로 접어 제공. 특가 제목 왼쪽 기존 danger 빨간색 “특가” 유지. 금액/할인 계산/조건/구매 가능 여부 변경 없음.
- 랜딩 출시 문구 변경 포함. 타입검사 종료0, PC/iPhoneWebKit/320px E2E9통과: 빨간 특가/접힘펼침·목업구매·실API대역오류·기본4/특가4 및 공용디자인시스템. 최초 sandbox bind실패 후 허용된 로컬 실행 성공. 실제 PG 미검증.
- feat/advertising-detail-simple 최신prod 기준. 다음 dev→prod→프론트 단독 운영배포, 운영 preview/landing 확인. 서버 텔레그램 알림 설치는 별도 승인 검토 차단 상태로 제외.

## 2026-11-04 랜딩 상단 문구 변경 (미배포)
- 요청 문구를 공용 lib/content/landing.ts hero.title에 반영: “2026년 12월, 새로운 팬 플랫폼이 등장합니다”. 기존 두 줄 구조 유지(날짜 / 본문). 서비스·목업 공용 렌더러 components/crefans/LandingPage.tsx 사용. 디자인 시안 과거 기록·다른 섹션 문구는 유지.
- origin/prod 기준 feat/landing-december-copy. 단일 대상 치환 및 이전문구 제거 assert 통과, git diff --check 통과. 단순 문구 변경으로 전체 제품/E2E 검사는 미실행. 증거 .local/landing-december-copy/verification.json. 운영배포·dev/prod 통합 미실행.

## 2026-11-04 미배포 광고상품·미니멀 워터마크 운영 배포 완료
- dev→prod front615ee06/serveraf99bc3/admin0011cca. 운영 front/api/worker/admin minimal-bundle-20261104. 기본상품 특가제외·제목18px, 콘솔/프론트 상품명 동일 형식, 미니멀 워터마크40%/2%/3%/외곽선없음 반영. DB migration 없음·DB/proxy 유지·기존미디어 재변환 없음.
- front운영빌드·admin운영빌드 통과, 소스해시/운영키·배포6서비스 running/restarts0/OOMfalse. 배포공용preview PC Chromium/iPhone WebKit 기본4+특가4·중복없음·제목18px·상품명·안내열기닫기·팬이동 통과. API운영이미지 격리컨테이너 실사진 렌더링565변경픽셀(119~183), 영상미니멀인자 확인. 이전로컬 영상/사진4·프론트9·콘솔14 통과. 실계정콘솔/실업로드/실PG 미검증.
- 최초배포스크립트 로컬문법검사 줄바꿈오류로 SSH전중단, 수정후 배포성공. 복구이미지3개1.14GB·설정6파일 로컬전용보관 및 OCI/tag/blob·파일SHA검증. 완료후 이전3이미지·이번임시3폴더만 제거. 운영 여유12816658432bytes. 복구 /Users/ethan/crefans-recovery/20261104/minimal-bundle.
- 증거 front docs/audit/minimal-bundle-20261104.json 및 .local/minimal-bundle-release/. 운영 runtime은 위 소스커밋이며 이후 문서커밋은 런타임 변경 아님. 아래 미배포 기록은 해결된 이력.

## 2026-11-04 워터마크 공식 가이드 조사·시안 5종
- Adobe Lightroom/Capture One/Shutterstock 공식자료 조사. 공통 수치 표준 확인되지 않음. 우측하단 URL 유지한 미니멀/얇은그림자/미세외곽선/반투명라벨/톤적응형 5개 생성, 사진+영상썸네일+확대 영역 육안 확인. 02추천, 사용자 선택 대기. 수치 목표는 자체 제안이고 생성이미지의 픽셀 보장은 아님.
- built-in image_gen 사용, 프롬프트·근거 docs/audit/watermark-concepts-20261104.json. 미리보기 파일은 ~/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/exec-{6ae9c515-f21b-4d71-8713-f53714227b45,a0681ea8-79a5-4942-a8cb-84d996132996,633f51ff-a3ab-40bd-a57f-9e933da8343c,4dc08f03-ad8a-4972-bffb-c69d096ec50a,8ba4f544-cce5-4f86-bd38-411de4b3cb3a}.png 순서01~05. 변환 코드/운영 변경 없음.

## 2026-11-04 콘솔과 광고상품 이름 통일
- 주목할 크리에이터 (n일+n일) 괄호 앞 공백 통일, 기존 괄호 표기도 정규화. 콘솔 짝 crefans_admin-ad-event feat/advertising-product-names. 운영 미배포.
- tsc 종료0, PC/iPhoneWebKit/320px 광고상품 E2E 9통과(32.3초). 콘솔 타입+단위14통과, 실운영 미검증.

## 2026-11-04 광고상품 기본 상품 분리
- 전체보기→기본 상품. 특가 판정의 반대 조건으로 분리하여 중복 노출 제거, 빈 섹션 생략. 특가/기본 상품 h2 14→18px. 공용 컴포넌트로 서비스/목업/디자인시스템 동일 적용.
- 타입검사 종료0, PC/iPhone WebKit/320px 광고상품 회귀 9통과(32.5초), 320px 캡처 육안 확인. 특가4+기본4 총8개, 기본 비교가격 없음, 특가만 있는 API 대역에서 기본 섹션 없음 검증. 운영 미배포.
- 증거 docs/audit/ad-basic-products-20261104.json 및 .local/advertising-event/browser/.

## 2026-11-04 광고상품 우측 꺾쇠·팬 화면 운영배포 완료
- dev→prod b091e20, crefans-front:ad-product-row-20261104 운영 적용. 별도 상품구매 버튼 제거, 상품행 전체 안내진입·우측꺾쇠. 스튜디오 팬 화면 문구 포함. 실제결제는 준비중 유지.
- 타입·문서·운영빌드 통과, 로컬 PC/iPhoneWebKit/320px 9통과. 운영공용preview PC/모바일 상품행 안내열기·닫기·버튼없음 및 팬화면 피드이동 통과. 초기 배포검증은 모달 닫기2개 선택자 중복으로 실패해 액션버튼으로 좁힌 후 재통과. 실물/실계정/실PG 미검증.
- 승인받은 이미지26개·폴더262개 외부 검증 후 서버삭제 완료(파일6549개 해시). 초기 config hash!=Docker29 OCI ID로 삭제전중단, OCI index 및 blob hash 대조로 재검증 성공. 활성컨테이너/health 유지.
- 이번 배포 설정은 로컬 ad-product-row-runtime.tar.gz에 파일해시 검증 보관. 배포성공 후 직전gallery-nav 이미지도 기존외부아카이브 검증·미사용 확인 후 제거, 신규임시빌드폴더도 소스SHA와 로컬설정 대조 후 제거. 운영 서비스이미지는 현재 front/api/admin3개만 존재. 현재여유14800379904bytes(약13.8GiB).
- 외부자료 /Users/ethan/crefans-recovery/20261104 (private), 실행스크립트 .local/offhost-recovery/ 및 .local/ad-product-row-release/. 공개증거 docs/audit/offhost-recovery-20261104.json, docs/audit/ad-product-row-20261104.json. 복구는 외부tar docker load/설정재전송 필요. 아래 승인대기/미배포 기록은 해결된 이력.

## 2026-11-04 광고상품 행 구매 진입 개선
- 사용자: 별도 상품구매 버튼 제거, 상품 내용 우측 꺾쇠, 운영배포. 전체 행을 네이티브 button으로 덮어 안내 진입, 상품 h3/가격 의미 유지. 포커스 표시, 판매중지 비활성 유지. 결제는 기존 준비중 유지. 디자인 문서/기존 회귀 기대문구 동기화.
- 타입검사 종료0, playwright.advertising.config.ts PC/iPhoneWebKit/320px 9통과(목업구매·수동사용/중복사용차단, API대역·오류·재시도, 디자인시스템 빈/오류/로딩/구매비활성). 320px캡처 육안 확인. 증거 .local/advertising-event/browser/.
- 사용자 서버26이미지/262폴더 삭제 명시승인 수신. cleanup 최초 아카이브 이미지config digest와 Docker29 이미지ID 불일치로 삭제 전 중단. OCI index 형식 확인 중이며 원본 아직 보존. 정리 후 팬화면 문구와 함께 배포 예정.

## 2026-11-04 외부 복구 아카이브 검증 완료·서버 삭제 범위 승인 대기
- 로컬 /Users/ethan/crefans-recovery/20261104/backups.tar.gz 1,053,287,311bytes 및 images.tar.gz 6,891,066,415bytes 전송·SHA-256 양끝대조·tar 내용/이미지태그 검사 완료. inventory.json과 *.verified.json 보존, 디렉터리700/파일600. 이미지29개(활성3 포함), 폴더262개.
- .local/offhost-recovery/cleanup.py 실행은 자동승인검토가 미사용이미지26+폴더262의 명시적 전체삭제승인 부재로 거절. 실제 정리 없음. 사용자에게 이 범위 서버원본삭제 후 팬화면 배포 여부 질문 제출. 추가검증(이미지config ID·서버파일별해시)은 cleanup 실행 시 선행된다.
- 다음 승인시 cleanup.py 실행(아카이브 재해시·파일별대조·사용중제외·컨테이너불변·health). 이어 .local/fan-label-release/build.py/deploy.py/browser.cjs 실행. deploy.py는 현재설정 로컬tar 저장, 실패복구는 메모리보존, 운영backup폴더 안 만듦. 빌드 전 clean git 및 preflight 필요. 완료 후 임시소스/직전이미지도 외부검증후 정리.
- 현재 운영 gallery-nav-20261103, 팬화면 문구 b116de0와 정책d82ff70은 dev/prod 반영됐으나 운영 미배포. 금번 요청은 규칙반영·외부복사까지 완료, 서버삭제/운영배포 대기임.

## 2026-11-04 복구자료 운영 외부 보관 전환 진행
- 사용자 명시지시: 복구용 자료를 운영에 넣지 말 것. 기존 보존 규칙을 외부 검증 보관 후 서버 정리로 변경. 루트/프론트 AGENTS 반영. 현재 서버에 이미지34개(서비스태그29개), 이미지 총29.88GB/회수가능21.53GB.
- 비공개 목적지 /Users/ethan/crefans-recovery/20261104 (700, 파일600). .local/offhost-recovery/archive.py가 서비스 이미지29개 및 /opt/crefans-backup-*와 최근4source 총262폴더를 압축 스트리밍, SHA-256·tar 무결성·태그 검증 중. 운영활성 이미지/DB/설정/업로드 보존. 기존 삭제거절 이후 사용자 새 지시로 외부이전 진행, 삭제는 검증 후만.
- 다음: 아카이브 검증 완료→서버 파일별해시/이미지ID/미사용 재확인→외부이전된 서버 사본 제거→팬화면 문구 빌드·배포(복구자료 외부 저장)→운영검증→임시빌드source/직전이미지 외부검증 후 정리.

## 2026-11-03 팬 화면 문구 운영배포 공간 승인 대기
- b116de0 dev→prod 반영 완료, 아직 운영은 gallery-nav-20261103. preflight freeBytes7729831936 < 8589934592로 빌드 시작하지 않음.
- /home/ubuntu/crefans-{gallery-nav,my-profile-memberships,ad-manual-use,studio-header}-20261103/source 4개 재생성가능 빌드복사본 약1GB 정리 시도는 자동승인검토가 명시적 삭제승인 부재로 거절. 실제 삭제 없음. 사용자에게 해당4개만 삭제 후 배포 승인 질문 제출.
- 승인되면 컨테이너 mount 아님/대응 이미지 존재 검사 후 source만 삭제, 운영·복구이미지/설정/DB/업로드 보존. preflight 재검사 후 기존 .local/gallery-nav-release build/deploy.py를 새 fan-label 릴리스로 복사, 현재운영태그 검증 갱신, 빌드·배포·헤더 팬 화면 링크 확인. 승인 전 우회삭제 금지.

## 2026-11-03 스튜디오 헤더 팬 화면 문구
- 사용자 요청대로 상단 일반 서비스 이동 → 팬 화면. 공용 StudioShell이므로 운영용/목업 동일, 기존 fanPath/feed 링크·버튼 디자인 유지.
- 관련 E2E 기대 문구와 디자인 문서 동기화. 검증: 대상3파일 이전문구 없음·팬 화면 존재 및 diff 확인, 문서검사 수행. 단순 문구라 브라우저 회귀 재실행 생략. 아직 운영 미배포.

## 2026-11-03 모바일 갤러리 탐색·닫기 운영 배포 완료
- dev→prod 3b169f2, crefans-front:gallery-nav-20261103 운영 적용. 소스해시/운영키 검사·페이지/health200·다른 컨테이너 불변, 이전이미지 보존.
- 로컬WebKit320/390/1440 3통과, 배포공용preview 모바일WebKit320/390·PCChromium1440 꺾쇠/왕복탐색/닫기/배치 3통과. 실물기기 미검증. 증거 docs/audit/gallery-nav-20261103.json, .local/gallery-nav-release/.
- 워터마크 시안은 선택 대기이며 구현/운영 변경하지 않음. 아래 진행중 기록은 당시 이력.

## 2026-11-03 모바일 갤러리 게시물 탐색·닫기
- 이전/다음 게시물에 ‹/› 꺾쇠, 모바일 탐색행 오른쪽에 텍스트 닫기(접근성 이름 갤러리 닫기) 추가. 상단 기존 닫기 유지, 컨텍스트 없는 상세 갤러리는 기존 동작 유지. 작은 화면44px 터치높이·한줄 배치.
- 검증: npx tsc --noEmit 종료0; CREFANS_SERVER_DIR 지정 npx playwright test -c .local/gallery-nav.config.ts 3통과(WebKit390/320/1440). 이전/다음 실제 왕복·첫글이전비활성·모바일닫기·PC추가닫기숨김·가로위치 확인, 320캡처 육안 확인. 실물기기 미검증.
- preflight ready, freeBytes9109266432. 증거 test-results/gallery-nav/ 및 .local/gallery-nav-release/. dev→prod 및 운영배포 진행 중. 앞선 워터마크 시안 로그도 보존, 워터마크 구현 변경 없음.

## 2026-11-03 워터마크 축소·연하게 시안 요청
- 사용자: 사진·동영상 썸네일의 우하단 워터마크를 더 작고 연하게, 적용 전 이미지 3종 먼저 요청. 이번 범위는 시안만이며 코드/운영 변경 없음.
- server src/platform/media-watermark-render.ts 읽기 확인: 현재 짧은 변3.5% 글자, 흰색86%, 검정 테두리60%, 여백2.5%. 사진600굵기·영상기본굵기. URL https://crefans.com/핸들 유지.
- imagegen 스킬·내장 도구로 01가독성유지 2.4%/55%, 02균형 2.0%/42%, 03최소노출 1.7%/30% 사진/영상썸네일 비교 시안 생성. 보통 굵기·매우 약한 그림자·박스없음. 수치는 제안값이며 생성 이미지는 실제 Sharp/FFmpeg 결과나 수치 검증이 아님.
- 생성 완료·대화에 3종 표시, 우하단 주소/사진·영상 구분 육안 확인. 생성 파일은 ~/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/ 아래 01=exec-01de853c-74eb-4945-8e78-ad799dcc232e.png, 02=exec-9ffb4053-3b72-422f-b3b7-f0fef8b9fa7a.png, 03=exec-840eea51-28b8-493d-9c19-01d0079ff461.png. 추천02.
- 다음: 사용자 시안 선택 후 실제 변환 파이프라인에 적용·원본/썸네일 검증·배포 범위 확인. 생성 미리보기는 대화에 제공, 운영 이미지에 아직 적용하지 않음.

## 2026-11-03 마이페이지 멤버십 운영 배포 완료
- dev→prod b072e32, crefans-front:my-profile-memberships-20261103 운영 적용. 추적소스1330개 일치·운영키 번들·HTTP200·다른컨테이너 불변 확인. 이전 이미지와 설정 보존.
- PC/iPhoneWebKit 대역 회귀8통과, 운영 호스트의 공용preview PC/모바일에서 멤버십·관리이동·자기가입버튼없음·가로넘침없음 통과. 실계정 로그인/실물기기 검증은 아님.
- 증거 docs/audit/my-profile-memberships-20261103.json 및 .local/my-profile-memberships-release/. 아래 진행중 기록은 당시 이력.

## 2026-11-03 마이페이지 멤버십 섹션
- 내 크리에이터 프로필 헤더 아래·피드 탭 위에 공개 프로필과 동일한 MembershipPlanCard compact 표시. 판매 중 상품만 표시, 본인 버튼은 멤버십 관리(studio/memberships). 일반 팬·저장/좋아요 컬렉션 제외, 상품 없으면 빈 안내.
- useServiceModel에서 본인 profiles API를 조회해 게시물이 없어도 plans 확보. 응답 세대 검사 유지. 서버/API 변경 없음.
- 검증: npx tsc --noEmit 종료0; playwright.my-profile.config.ts my-profile-posts --grep 'own memberships|saved, liked|owner feed|failed profile' PC/모바일WebKit 8통과. 최초 sandbox 실행은 격리DB 연결 실패, 네트워크 권한으로 재실행 통과. API대역 검증이며 실계정·실물기기 아님. PC/모바일 캡처 육안 확인, 관리 이동/판매중지 제외/팬 제외/기존피드·오류 회귀/가로넘침 없음 확인.
- 증거 test-results/my-profile/ 및 .local/my-profile-memberships-release/. 운영 사전 점검 freeBytes10488655872, Docker29.9.2 ready. dev→prod·운영배포 진행 중.

## 2026-11-03 광고상품 수동 사용 운영 배포 완료
- dev→prod front bb8bdff / server7dd4bc5. API·worker·front ad-manual-use-20261103 적용, 비공개DB백업 후 추가형 migration20261103230000_ad_manual_use 완료. 관리자·DB·프록시 컨테이너 불변, 이전 복구이미지 보존.
- 타입·운영빌드·문서검사 통과. 격리DB 광고8/OpenAPI13=21통과, 공개프로필 시작·만료 HTTP 포함 광고8 재통과. 초기명세개수2건/퇴장애니메이션선택3건 실패는 갱신·수정후 재통과. PC/iPhoneWebKit/320px 로컬6 및 배포공용preview3환경에서 구매후ready/취소/시작/두번째상품사용차단/가로넘침없음 통과. 모바일 좌측안내/우측버튼 정렬 캡처 확인.
- 운영 해시front1329/api10파일·기준API소스4개 일치, health/페이지200, 구매내역·상품 비인증401. API/worker/front running·재시작0·OOM없음. 신규구매0/유료광고종료일설정0으로 임의구매·노출 없음 확인.
- 사용자 확정대로 실제 결제/주문생성은 준비중이며 운영 수령할 구매내역은 아직 없음. 목업 및 격리테스트만 주문생성. 실PG/실물기기/운영유료광고 사용 미검증. 향후 결제 연결시 paid 주문snapshot 저장과 취소시 광고상태 동기화 필요.
- 증거 front docs/audit/advertising-manual-use-20261103.json 및 양쪽 .local/ad-use/, front .local/ad-use-release/. 아래 대기/미배포 기록은 당시 이력.

## 2026-11-03 광고상품 수동 사용 구현·검증
- 사용자 확정: 실제 결제는 준비중 유지; 구매내역/사용 기능 먼저, 같은 광고 사용중 다른 주문 사용불가. 신규 AdPurchase 구매snapshot/시작·종료 저장, Creator.ad_promoted_until은 기존 수동 promoted와 분리. 추가형 migration20261103230000_ad_manual_use. 결제완료 주문을 만드는 공개 API는 없으며 무료 주문 발급 우회 없음.
- GET studio/advertising/orders, POST orders/:id/use: 본인/paid/활성creator 검사, creator행잠금으로 서로다른 주문 동시사용 차단, 동일주문 재시도 기존기간 반환. 사용시점부터 duration_days*24시간 계산, 요청시각에 만료 판정(배치 지연 없음). 운영자 수동홍보 유지. 디렉터리는 수동홍보→유료만료일내림차순, 프로필/부트스트랩은 유효기간으로 promoted 계산.
- 공용 구매내역: 사용전/사용중/사용완료, 이용기간·시작/종료, 사용확인Dialog, 성공스낵바. 현재광고 종료까지 다른 사용버튼 비활성, 실제 모델은 서버조회/사용응답 사용. 만료시 재조회. 목업만 메모리 주문 생성. 가격/결제/환불정책 변경 없음.
- 검증: backend build 종료0·격리 MySQL 광고8+OpenAPI13=21통과; 공개프로필 시작/만료 HTTP 포함 광고8 재통과. 최초OpenAPI198→200/스튜디오46→48 개수갱신 후 통과. 프론트 타입통과·PC/iPhoneWebKit/320px6통과, 최초 테스트3개는 닫힘 애니메이션 중 중복텍스트 선택으로 실패해 모달닫힘 대기로 수정. 캡처에서 안내우측정렬 간섭 보정 후 재검증중. 증거 각 .local/ad-use/. 아직 운영 미배포.

## 2026-11-03 광고상품 구매 후 수동 사용 요청: 범위 결정 대기
- 확정 요구: 구매만으로 노출하지 않음. 구매 내역의 사용 버튼으로 시작, 기존 톤 유지, 검증 후 운영배포 요청.
- 현재 소스 확인: front types/crefans-advertising.ts는 결제상태만 존재, useAdvertisingModel은 orders:[]/purchaseReady:false, preview만 메모리 주문 생성. server advertising.controller.ts는 상품 조회/관리만, Prisma AdProduct만 존재. 실제 주문/결제/시작/만료 모델과 API는 미구현. Creator.promoted 수동 플래그를 유료광고 만료로 끄면 안 됨.
- 사용자 질문(답변 대기): 이번에 결제까지 구현할지(권장: 사용기능 우선, 결제 준비중 유지), 같은 광고 사용중 추가 사용은 차단할지/기간연장할지. 정책 답변 전 유료 주문·기간 동작을 임의 결정하지 않음. 운영변경/제품코드 변경 없음.
- UI 준비 방향: 구매내역 상품명·결제금액·구매일·상태 배지, 사용 전 항목 우측 파란 사용 버튼, 사용확인 Dialog에 이용기간과 시작시점 안내. 사용중은 시작/종료일, 종료 후 사용완료. 결제상태와 사용상태 분리. 성공응답 후 화면 전환·스낵바, 요청중 중복방지/오류시 재시도, 구매조건 snapshot 보존.
- 검증 계획: 구매직후 노출없음, 소유자/결제완료검사, 다른회원 사용거절, 동시요청/재시도 1회만 시작, 서버시각으로 기간 계산·만료 제외, 기존 수동홍보 유지, PC/모바일 구매내역/확인모달. 실제결제 미연동이면 대역통과를 실구매완료로 주장하지 않음.
- 공식근거 확인 2026-11-03: https://cheatsheetseries.owasp.org/Authorization_Cheat_Sheet.html (매 요청 소유권/권한 검증), https://www.prisma.io/docs/orm/v6/prisma-client/queries/transactions (트랜잭션과 멱등 처리). 적용 버전은 구현 시작시 package-lock 확인. 사업 정책은 검색으로 확정하지 않음.

## 2026-11-03 스튜디오 헤더·광고상품 섹션 운영 배포 완료
- dev→prod078326e, frontend studio-header-20261103 적용. 일반 서비스 이동 버튼→피드, 아바타→마이페이지, 광고상품 특가/전체보기 섹션 포함.
- 타입/빌드·문서 검사 통과, 로컬PC/모바일6건 통과. 운영 이미지 소스SHA·운영키·HTTP200·기타컨테이너 불변 확인. 배포 공용preview에서 PC Chromium/iPhone13WebKit/320px 실제 버튼클릭→feed, 아바타클릭→me 및 특가4/전체8·가로넘침없음 확인. 실로그인서비스/실물기기/결제 미검증. 증거 docs/audit/studio-header-20261103.json 및 .local/studio-header-release/. 이전 복구이미지 보존.

## 2026-11-03 스튜디오 헤더 서비스 이동 개선
- 최신prod 기반 feat/studio-header-service에 광고상품 섹션 작업 병합. 팬 화면으로→일반 서비스 이동 테두리 버튼형 링크(/feed), 아바타→마이페이지(/me) 접근이름과44px터치영역. 좁은320px 헤더 간격조정. 목업·실서비스 공용 적용.
- 타입 종료0, PC/iPhoneWebKit/320px E2E6건 통과(헤더href/테두리/가로넘침·광고상품). .local/studio-header-release/ 증거. 사용자 배포 승인에 따라 광고상품 섹션과 함께 dev→prod/프론트 운영배포 진행.

## 2026-11-03 광고상품 특가·전체보기 섹션 구현
- 최신prod 7de194a에서 feat/advertising-sections. 검색의 아이콘22px/제목14px·600/간격 구조 참고. 특가=기존 유효 할인 판단 상품(없으면 숨김), 전체보기=전체 목록이며 특가 중복 포함. 제품가격/구매/정렬/운영 데이터 불변. 사용자에게 이 분류 기준을 먼저 안내. 공용 목업·서비스 적용, 운영 미배포.
- npm run typecheck 종료0. npx playwright test --config playwright.advertising.config.ts --grep 광고상품 목업|서비스 광고상품은: PC/iPhone13WebKit/320px 6건 통과, 섹션별4/8개·가로넘침·목업구매·API실패 검증. 실제결제/운영/실물기기 검증 아님. .local/advertising-sections/{typecheck,e2e}.log 및 .local/advertising-event/browser/ 캡처. 모바일 전체 캡처 육안으로 섹션/상품/가격 정렬 확인.
- 다음: 사용자 요청 시 dev→prod 및 운영배포.

## 2026-11-03 개인정보처리방침 굵음 운영 배포 완료
- dev→prod 8b17a3a, frontend privacy-bold-20261103 운영 적용. 푸터·사이드바·서비스 안내 링크 700 굵기, 진한 기본색 유지.
- 타입/운영빌드 종료0, 올바른 서버 경로 지정 후 문서검사 PASS. 최초 문서검사는 구형 형제 저장소 참조로 실패했으며 경로 수정 후 통과. 이미지 소스 SHA·운영키·HTTP200 확인, 기타 컨테이너 불변. 운영 공지 페이지 PC Chromium 2개/아이폰13 WebKit 1개 가시 링크 굵기700 및 가로넘침없음 통과. 실물폰 미검증. 증거 docs/audit/privacy-links-bold-20261103.json 및 .local/privacy-bold-release/. 복구 이미지 보존.

## 2026-11-03 개인정보처리방침 링크 굵게
- 사용자 굵음·배포 요청. 푸터/PC 사이드바/공통 서비스 안내의 개인정보처리방침 링크에 font-weight:700 적용, 기존 진한 기본 글자색 유지. 본문·정책·주소 변경 없음. 합격 기준: 운영 PC/모바일 링크 계산 굵기700 및 HTTP200.
- 공지사항 엠대시 제거는 콘솔 1차 로그인 대기 상태이며 운영 공지 변경 없음.

## 2026-11-03 상품 구매 위 구분선 운영 배포 완료
- dev→prod4b1d97a, frontend ad-divider-20261103 적용. productRow 하단선만 제거, 상품간 상단선 유지.
- 운영빌드/typecheck 통과·이미지 소스SHA/운영키/HTTP200 확인·다른컨테이너 불변. 운영 공용 preview 광고상품에서 PC Chromium/iPhone13WebKit 계산스타일 bottom0px/top1px·가로넘침없음 확인. 실제 결제/실물기기는 검증하지 않음.
- 증거 docs/audit/advertising-purchase-divider-20261103.json 및 .local/ad-divider-release/. 이전이미지 보존.

## 2026-11-03 상품 구매 위 구분선 제거
- 사용자 제거·배포 요청. 광고상품 productRow의 border-bottom만 제거. 상품간 상단 구분선·버튼간격·가격/특가 표시 유지. CSS1선언 변경, 운영 빌드 후 PC/모바일 계산스타일 검증 예정.

## 2026-11-03 특가·할인율 운영 배포 완료
- 승인 후 dev→prodbbcb6ea, frontend ad-special-20261103 적용. 할인상품에만 상품명 앞 빨간 특가, 취소선금액 오른쪽 할인율. 금액/이용기간 변경 없음.
- 이미지 소스SHA/운영키 확인·서비스200·기타컨테이너 불변. 운영호스트 PC Chromium/iPhone13WebKit 광고상품6건 통과(목업/API대역, 실결제 없음). 타입/로컬6건도 통과. 실물폰/실결제 미검증.
- 증거 docs/audit/advertising-special-price-20261103.json 및 .local/ad-special-release/. 이전 이미지 보존. 아래 미배포 기록은 당시 상태.

## 2026-11-03 광고상품 특가·할인율 표시
- 사용자 요청: 취소선 비교금액 오른쪽 할인율, 상품명 왼쪽 빨간 특가. 유효 비교금액>판매가 및 비교근거 있는 상품에만 표시, 기존 서버 방식과 같은 정수 내림 할인율. 일반상품 표시 제외. 가격/기간/결제 변경 없음.
- 최신prod 기반 feat/advertising-special-price. 공용목업/실서비스 적용. 타입검사 종료0, PC/iPhoneWebKit 광고상품6건 통과. 최초2건은 특가 추가로 기존 exact 상품명 선택자가 맞지 않아 실패, 제목 요소 검증으로 수정 후6건 재통과. 증거 .local/ad-special-type.log, .local/ad-special-e2e-final.log 및 .local/ad-layout/results/. 운영 미배포.

## 2026-11-03 대시보드 광고 상품 바로가기 운영 배포 완료
- 승인 후 dev→prod0b0a953, frontend dashboard-ad-20261103 운영 적용. 빠른 작업 메시지→광고 상품 및 advertising 경로/chart 아이콘 반영, 6개 배치 유지.
- 이미지 소스SHA/운영키 검증·서비스200·기타 컨테이너 불변. 운영 호스트 공용 대시보드 preview에서 PC Chromium/iPhone13WebKit 광고 상품 링크·메시지 빠른 메뉴 제거·6개 유지·실제 광고상품 화면 이동 성공. 타입검사/기존링크3건 통과. 실물기기/실로그인 세션은 미검증.
- 증거 docs/audit/dashboard-ad-shortcut-20261103.json 및 .local/dashboard-ad-release/. 이전이미지 보존. 아래 미배포 기록은 당시 이력.

## 2026-11-03 대시보드 빠른 작업 광고 상품 교체
- 사용자 첨부 화면의 메시지 빠른 작업만 광고 상품으로 교체. basePath/advertising 연결, 기존 홍보 메뉴 chart 아이콘 재사용. 2열3행/나머지항목 유지. 메시지 기능·사이드바는 삭제하지 않음.
- 최신prod 기반 feat/dashboard-advertising-shortcut. 공용 DashboardPage이므로 목업/실서비스 동시 반영. npm run typecheck 종료0·기존 dashboard-links 3/3 통과. diff에서 광고 상품→basePath/advertising/chart 연결 확인. 증거 .local/dashboard-ad-shortcut-type.log 및 -test.log. 브라우저 시각검사 미실행, 운영 미배포.

## 2026-11-03 설정 버튼 색상 운영 배포 완료
- 사용자 배포 승인 후 dev→prod63633a8, frontend settings-colors-20261103 적용. 회원 탈퇴 기본색 rgb(84,91,112), 로그아웃 빨강 rgb(220,38,38). 공용 설정 컴포넌트만 변경.
- 운영 이미지 소스 SHA/운영키 번들 검증·서비스200, 다른 컨테이너 불변. 운영 호스트 preview/settings에서 PC Chromium·iPhone13WebKit 실제 계산색상/꺾쇠/가로넘침없음 확인. 버튼 클릭/탈퇴 실행 없음. 타입·빌드 통과. 증거 docs/audit/settings-action-colors-20261103.json 및 .local/settings-colors-release/. 이전이미지 보존. 아래 미배포 기록은 당시 상태.

## 2026-11-03 설정 로그아웃·탈퇴 색상 변경
- 사용자 요청: 회원 탈퇴는 기본 메뉴색, 로그아웃은 빨강. 공용 SettingsPage의 danger 클래스만 탈퇴→로그아웃으로 이동. PC/모바일·목업/실서비스 공통 적용. 꺾쇠·버튼동작·탈퇴 모달 내부 경고는 그대로 유지.
- 최신prod90e726d에서 feat/settings-action-colors 분기. 디자인 시스템 설명 동기화. 정적 diff에서 클래스 이동만 확인했고 npm run typecheck 종료0 통과. 증거 .local/settings-action-colors-typecheck.log. 브라우저 육안 검증 미실행; 색상 토큰/동작 유지 확인. 운영 미배포.

## 2026-11-03 광고상품 레이아웃 운영 배포 완료
- front7712d3b / ad-compact-20261103 운영 적용. 상품명(n일+n일)·총 노출기간, 오른쪽 취소선/판매가/VAT, 상품 구매 버튼 반영. 부제와 버튼 위 비교기준 설명 제거. 실제 구매 기능은 기존 준비중 상태이며 안내모달을 연다. 비교근거는 모달에 보존.
- front check538·로컬 PC/iPhoneWebKit6·배포된 동일화면6 통과(서비스 API 대역, 목업구매만). 소스1322개 SHA 일치, 운영키 번들 확인, health/팬/목업/관리자 응답200. API·worker·관리자·DB·proxy 컨테이너 불변. 가격/기간/결제 설정 변경 없음.
- 증거 docs/audit/advertising-compact-20261103.json 및 .local/ad-layout/. 복구용 이전이미지 보존. 실제 금융 결제·실물iPhone 미검증. 아래 진행중 기록은 당시 이력.

## 2026-11-03 광고상품 선택 시안 구현·배포 준비
- 최신prod86ca6d9 기반 feat/advertising-compact-purchase. 사용자 선택: 아이콘/상품정보 왼쪽·가격 오른쪽, 기간2배 명시 상품만 주목할 크리에이터(n일+n일), 총기간 표시. 부제·할인율·목록 비교기준 안내 제거. 취소선 비교가격→판매가격→VAT 포함 유지, CTA '상품 구매'.
- 가격·기간 데이터/판매 여부는 변경하지 않음. 비교가격 근거는 구매 안내 모달에 유지. 실제 서비스 purchaseReady=false(결제 미구현)인 상태는 유지하며 사용자에게 사전 고지; 버튼은 기존 안내 모달을 연다. 목업 구매 동작 유지.
- 타입검사 및 PC/iPhoneWebKit 기존 광고상품 E2E 갱신·검증 중. 제품 소스2개/기존테스트1개만 수정. 통과 후 dev→prod/프론트만 운영배포 예정.

## 2026-11-03 광고상품 시안 부제 제거
- 사용자 요청대로 '탐색 페이지 · 프로필 홍보' 제거, 상품명 아래 '총 2일 노출'만 유지한 이미지 생성·육안 확인. 가격3줄/취소선/버튼 보존. 원본 exec-7812aed4-680d-4c25-a427-4638c25ae243.png (동일 generated_images 세션 폴더). 제품코드/배포 변경 없음, 시안 선택 대기.

## 2026-11-03 광고상품 시안 문구·가격 정렬 확정 반영
- 상품명 주목할 크리에이터(n일+n일), 오른쪽 비교가격 취소선→판매가격→VAT 포함 순서로 사용자 지정. 1일+1일 예시 이미지 생성·육안 확인: 7,800원 취소선/3,900원/VAT 포함, 왼쪽 아이콘·정보/오른쪽 가격 배치. 비교가격은 동일기간 일반1일상품2회 기준임을 작은 문구로 유지.
- 시안 경로 /Users/ethan/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/exec-1d8e2d05-6d27-440f-a481-1ddd0c39c18f.png. 미리보기 전용, 제품코드/운영 미변경. 다음 사용자 선택 후 실제 기존 로고·아이콘을 사용해 구현.

## 2026-11-03 광고상품 모바일 디자인 3안 — 선택 대기
- 사용자 요청: 이전 왼쪽 아이콘/정보·오른쪽 가격 배치 중심으로 3종 이미지 시안. imagegen 스킬로 01 기존 레이아웃 정돈, 02 혜택 분리형, 03 컴팩트 카드형 생성·인라인 제공. 제품 코드/배포 변경 없음.
- 3,900원·총2일·기간2배·동일기간7,800원 비교·구매준비중 상태 유지. 생성 이미지 육안 확인: 가격/혜택/CTA 식별 가능. 로고는 생성 과정에서 실제 로고와 달라졌으므로 구현 시 기존 studio/주목할크리에이터 자산을 그대로 사용해야 함. 01의 기본기간 문장은 구현 시 '기본 1일 + 추가 1일 (총 2일)'로 명확화.
- 이미지 경로: /Users/ethan/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/ 아래 exec-ed0c17fd-3e9a-4c62-b572-d7f07f945ecc.png, exec-5229b4ba-36e5-4367-8be6-6ea9c8a638dc.png, exec-f6ae4ef4-cb82-4ab2-9c4f-0c2e1a758f77.png. 미리보기 전용, 코드 검사는 해당 없음. 다음: 사용자 선택 후 구현.

## 2026-11-03 조회수 집계 — 운영 배포 완료
- 사용자 확정 30분 익명 식별자·50%/1초 유효 열람·동일 방문자30분 중복 방지 적용. 피드/상세/공유경로/영상재생/30분방문 통계를 스튜디오에 표시. 과거 통계 소급 생성 없음.
- dev→prod 승격: front baa3a05, server a9ba05c. 운영 API·worker·front post-views-20261103 적용. 1321개 프론트·14개 서버 파일 SHA 검증, 비공개 DB 백업 후 추가형 migration20261103190000_post_view_metrics 적용(53개 완료). 관리자·DB·proxy 컨테이너 유지.
- 검증: front check538, backend 격리MySQL7/법무12/OpenAPI13 및 build 통과. 운영 health/페이지/공유이미지200, 봇POST recorded=false·조회수/통계행 증가 없음, 6서비스 running·재시작0·OOM없음. 운영 PC Chromium/iPhone13WebKit 화면에서 hidden/1초미만 제외·공유상세·30분쿠키 확인(POST 집계는 대역으로 인위적 조회수 증가 방지).
- 실제 휴대전화·운영 유료회원 영상 재생은 미검증. 임시방문은 실제 사람 수가 아니며 봇완전차단을 보장하지 않는다. 공개 증거 front docs/audit/post-view-metrics-20261103.json, 상세 .local/view-release/·.local/view-metrics/. 아래 미배포 표현은 당시 이력이다.

## 2026-11-03 조회수 실제 집계·스튜디오 성과 구현
- 사용자 승인한50%/1초·30분 중복 제거·공유경로 분리 구현. 익명30분 자사 쿠키 승인, 실제 사람 수 대신 방문수(30분기준) 표시. 긴게시물은뷰포트읽기영역기준. no API count on GET.
- 공통 피드/상세/오버레이 훅·공유링크 share 파라미터·실시간조회표시·스튜디오성과 연동. IP/기기지문 미사용, 백그라운드/가린모달/자체미리보기 제외. 서버가권한과중복최종판정.
- npm run check538 통과. 실제PC Chromium/모바일iPhone13WebKit 페이지에서hidden/1초미만제외·공유detail·쿠키30분검증(집계API는대역, 운영쓰기없음). 서버DB7/법무12 통과, 문서/OpenAPI 후dev→prod 운영배포예정.
- 증거 .local/view-metrics/ 및서버동명경로. 기존공유이미지동작보존. 실제사람유일식별/봇완전차단을보장하지 않는다.

## 2026-11-03 카카오 공유 이미지 — 운영 배포 완료
- 공개 게시물은 첫 사진/영상 썸네일 JPEG, 멤버십·비공개·성인 제한·미디어 없음은 승인 기본 이미지. 서버는 렌더 전후 익명 권한을 재검사하며 원본 보호 URL은 공유하지 않는다.
- dev→prod 승격 후 kakao-share-images-20261103 운영 배포. front76d7da5/server3ed112e. 서버는 기존 event-expiry 이미지에 이번 4개 모듈만 반영, 관리자·DB·proxy 유지·migration 없음. 배포 이미지의 파일 SHA 대조 및 health/기본 이미지200 확인.
- 검증: front check535, PC Chromium+iPhone13WebKit 공유 데이터/이미지 응답, server build·로컬11(영상1skip), 운영과 같은 격리 이미지12/12(실ffmpeg 포함). 운영 공개 사진2건 JPEG1200×630/200·사진 육안 확인·없는 게시물 기본 이미지302→200 확인. 실제 SDK PC accounts.kakao.com 공유 로그인창·모바일 준비 성공.
- 공개 피드에는 현재 사진만 있어 운영 실제 영상 게시물은 확인하지 못했다. 영상은 격리 실변환 검증이다. 실제 메시지 발송·물리 휴대전화 수신은 미실행. 기존 카카오 수신 메시지/캐시 회수는 보장하지 않는다.
- 실행 증거: 프론트 docs/audit/kakao-share-images-20261103.json 및 양쪽 .local/share-release/. 아래 미배포 기록은 이전 진행 단계다.

## 2026-11-03 카카오 공유 이미지 적용·검증 중
- 기본 이미지 사용자 승인 후 1200×630 JPEG(17,890bytes)로 최적화. 공개 게시물만 실제 사진/영상 썸네일 사용, 제한 게시물은 기본 이미지라는 정책 확정.
- text→feed 템플릿, 서버 공개 프리뷰 URL 연결. 기기 공유/복사는 기존 유지. 목업은 허용된 로컬 정적 이미지만 사용하며 영상 URL을 이미지로 전달하지 않는다.
- npm run check 535/535 통과. 서버 익명 접근 검사·변환 검증 병행. 현재 미배포, 실제 카카오 메시지 발송/수신 미검증.

## 2026-11-03 카카오 공유 이미지 — 기본 이미지 시안 제작
- 사용자 실수신 화면에서 이미지가 없는 텍스트 카드 확인. 현재 kakaoShareTemplate의 objectType=text이므로 이미지를 전달하지 않는 구조다. 요청: 사진은 대표 이미지, 동영상은 썸네일, 미디어 없으면 기본 생성 이미지. 먼저 사용자에게 기본 이미지 시안을 보여주는 단계이며 제품 코드/운영은 아직 변경하지 않는다.
- imagegen built-in으로 흰 배경·블루 포인트·은은한 입체 게시물 카드/말풍선의 가로형 기본 이미지 생성. 과도한 장식이나 실제 크리에이터 사진은 제외. 합격 조건: 작은 공유 카드에서 식별 가능한 단순 구성, 제목 영역과 충돌 없는 장식, 사용자에게 이미지 표시.
- 후속 구현 시 공유 템플릿을 이미지 지원 방식으로 전환하고 공개 가능한 대표 이미지/영상 썸네일만 사용한다. 기존 보호 미디어의 세션 URL을 카카오에 전달하거나 비공개 원본을 공개하지 않는다. 실제 공개 프리뷰 경로와 정책은 구현 단계에서 점검한다.
- 완료: 기본 이미지1종 생성·인라인 표시·육안 확인(흰 카드/파란 말풍선/crefans, 가로형). 원본 `/Users/ethan/.codex/generated_images/01a19f9c-49fa-7323-bd30-4a5bc1b45efd/exec-d4a0b64d-97b0-4da3-a222-8411e18dee61.png`. 시안 전용이며 코드 연결/배포 없음. 후속: 사용자 피드백 반영 후 이미지형 공유 구현.

## 2026-11-03 카카오 공유 — 운영 배포·실 SDK 확인 완료
- 사용자 승인한 운영/로컬·dev JavaScript 키 분리 완료. 개발 키는 작업트리와 기본 프론트 `.env.local`, 운영 키는 비공개 `.local/kakao-production.env` 및 운영 `/opt/crefans/frontend-build.env`(0600). 이후 운영 재빌드도 해당 파일의 NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY를 Docker build arg로 전달해야 한다. 키 원문은 Git·보고서 제외.
- 첫 배포의 실제 SDK 검사에서 초기화 전 Share 확인 오류를 발견했다. init→Share 확인으로 수정(91f414f), 신규 회귀·이전 코드 대조 실패 확인. dev3475e60→prod7dc201a 검증·승격 후 kakao-share-init-20261103 재배포 완료. 아래 첫 배포/대기 기록은 당시 이력이며 현재 상태는 이 절이 우선한다.
- 검증: npm run check 계층·TS·534/534, 공유9/9, 로컬 실제 SDK2.8.4 준비 성공. 운영 이미지1315개 소스 SHA일치·운영키 포함/개발키 미포함 확인. API·worker·관리자·DB·proxy 컨테이너 불변, API health/팬·목업·관리자200. PC Chromium 실제 공유 클릭→accounts.kakao.com 로그인 팝업 확인, iPhone13 WebKit 실제 SDK 준비/버튼 활성화. 캡처 저장·육안 확인. 실제 메시지 발송/수신 및 실물iPhone 앱전환은 미실행.
- 근거: docs/audit/kakao-share-deployment-20261103.json, `.local/kakao-release/`와 `.local/kakao-release2/`. 백업 `/opt/crefans-backup-kakao-share-init-20261103`, 이전 이미지 보존. 이번 후속 커밋은 기록만 갱신하며 실행 소스는 위 prod7dc201a다.
- 다음: 사용자가 실물 휴대전화에서 원하는 상대에게 공유·수신 동작을 확인할 수 있다. 카카오 직접 본인인증은 계속 보류, KG이니시스 업무와 별개다.

## 2026-11-03 카카오 실 SDK 초기화 오류 수정·후속 배포 진행
- 첫 운영 키 배포 후 실제 SDK2.8.4 검증에서 공유 모듈이 초기화 전에는 없음을 확인. 기존 코드는 Share 존재를 init보다 먼저 검사해 실패했다. 초기화→공유 모듈 확인 순서로 최소 수정했다. 공식 초기화 안내 https://developers.kakao.com/docs/ko/javascript/getting-started 확인2026-11-03 및 실제 SDK 객체로 확인.
- 회귀 테스트 추가: init 이후 Share가 생성되는 실제 생명주기 대역. 수정본9/9, 이전 순서를 복원하면 새 검사 실패(exit1), 수정본 복원. 첫 배포는 key/이미지/health만 정상이며 공유 기능 완료로 보지 않는다.
- 다음: 로컬 실제 SDK 준비 확인→dev/prod 통합→kakao-share-init-20261103 재빌드·배포→운영 PC 팝업/모바일 준비 확인. 메시지 발송/실물 휴대전화 수신은 미실행.

## 2026-11-03 카카오 공유 환경 분리·운영 배포 진행
- 사용자 승인: 앞서 제공한 JavaScript 키는 운영 전용, 새 키는 로컬·dev 전용. 키 원문은 Git·문서·증거에 남기지 않는다. 별도 카카오 인증은 계속 보류, KG이니시스 연동과 독립이다.
- 기존 공유 UI/SDK 구현을 재사용하고 최신 origin/prod 광고상품 변경을 병합해 보존. `.env.local`은 개발용, `.local/kakao-production.env`는 운영 빌드 입력(둘 다 Git 제외·0600). 운영 빌드는 build arg로 전달해야 하며 runtime 변경만으로 완료하지 않는다.
- 합격 조건: 운영/개발 번들 키 분리, PC·모바일 공유 레이어·오류·취소, 공개 제목/고유 링크만 공유, dev 검증 후 prod 승격, 프론트만 교체하고 운영 health 확인. 실제 메시지 발송·수신 검증은 제외.
- npm run check 계층/타입/533개 통과, 공유 단위8개 통과(대역). 두 앱 모두 SDK·웹 도메인 등록 완료를 사용자가 확인했다. 로컬 Docker 연결 불가로 운영의 격리 빌드 활용 예정(27GiB 여유). PC Chromium·iPhone13 WebKit 대역 SDK 공유/클릭/공개 링크/닫기 검증 통과. 첫 닫힘 검사는 애니메이션 대기 누락으로 실패해 수정 후 재통과. 현재 배포 전.
- 다음: 브라우저 검증, 문서 검사, dev→prod, 운영 빌드·배포·키 분리/공유창 검증. 증거 `.local/kakao-release/`.

## 2026-11-03 본인인증 공급사 정정 — KG이니시스
- 사용자가 실제 본인인증 공급사는 PASS가 아니라 KG이니시스임을 정정했다. 기존 docs/inicis-identity-inquiry.md·2026-10-29 신청 준비·서버 개인정보 안내도 KG이니시스 통합인증 기준임을 확인. 아래 “PASS 대기”는 잘못된 이전 설명이며 KG이니시스 연동 대기로 정정한다.
- 현재 서드파티 안내의 NICE/PASS 신규 상담 권고를 KG이니시스 준비 기준으로 바로잡고 과거 비교와 구분했다. 내부 PASS_* 코드 명칭을 공급사 선택으로 해석하지 않는다. 카카오 직접 인증 보류·공유 설정 대기는 유지하고 KG이니시스 내 개별 인증수단을 임의로 끄지 않는다.
- 이번에는 문서만 정정, 제품 코드/환경/계약/배포 변경 없음. 양쪽 PROGRESS·안내·로컬 조사 기록 일치와 check:docs를 검증한다. 결과는 서버 .local/kakao-identity-20261103/provider-correction.json.

## 2026-11-03 카카오 인증 보류 확정 — 공유 설정 대기 유지 (공급사 명칭은 위 정정 우선)
- 사용자가 카카오 인증은 유료이므로 나중에 검토하고 PASS 연결을 기다리기로 결정했다. 카카오 인증 문의/신청·UI/서버 구현·약관 변경은 진행하지 않는다. 향후 재개 시 가입 본인·나이 확인부터 검토하며 PASS 이후 유지 여부를 지금 다시 묻지 않는다.
- 카카오톡 공유는 별개다. 앱1346654 도메인 등록·JavaScript 키 직접 입력 완료를 기다린다. 완료 확인 전 실제 카카오 공유 검증·발송·운영 재빌드는 미실행으로 유지한다. 이번에는 진행 기록과 문서 증거만 갱신한다.
- 합격 조건: 사용자 결정과 양쪽 PROGRESS/로컬 검토서 일치, check:docs 통과. 제품 코드 변화가 없어 이전 공유 대역8건의 검증 범위는 유지하되 재실행하지 않는다. 결과는 서버 .local/kakao-identity-20261103/decision-update.json에 기록한다.

## 2026-11-03 카카오 공유 연결 준비 — 사용자 직접 설정 대기
- 최신 origin/prod19df303에서 feat/kakao-identity 독립 작업트리. 기본 프론트 미커밋/다른 작업트리 보존. 제품 코드는 변경하지 않고 AGENTS·서드파티 안내·진행 기록을 갱신했다.
- 사용자 결정: 앱1346654 콘솔은 사용자가 직접 설정. docs/third-party-setup.md를 운영 https://crefans.com(공개 GET 최종 /service/feed 200) 기준으로 수정. JavaScript SDK 도메인과 제품 링크 웹 도메인 각각 등록, 로컬 README의127.0.0.1:3010와 실제 origin 일치, JavaScript 키만 .env.local에 직접 입력, 운영 build arg 재빌드를 안내. 기본 공유에는 카카오 로그인/추가 신청이 필요 없음을 공식 문서로 확인.
- 검증: node --test tests/post-share.test.cjs 8/8 통과(SDK·브라우저 대역, react-test-renderer/act 경고 있음). 최초 check:docs는 변경된5문서 해시 만료로 실패, 수동 검토·manifest 검토내용 갱신 후 docs:record→check:docs exit0(76문서·196라우트·57화면·89모델·50migration). 2026-11-03 12:47 KST snapshot-only이며 전체 제품 시험으로 주장하지 않는다. 명령/상태/해시는 서버 .local/kakao-identity-20261103/verification.json에 기록.
- 인계 자료: ../crefans_server-kakao-identity/.local/kakao-identity-20261103/{automation-policy,share-checklist,identity-research,contract-inquiry-draft}.md. 서버의 인증 구현은 사용자 범위 결정/계약 확인 전 보류, 여기서는 공유 연결 준비만 수행. 콘솔 열람·키 입력·실제 API/전송·배포·약관 변경 없음.
- 다음: 사용자가 등록/키 입력 완료 사실을 알려주면 SDK 준비·PC 대상선택·취소 확인. 실폰 수신 및 유료글 비구독자 차단은 별도 검증. 운영 재빌드/배포와 본인 대상1회 실제 발송은 별도 승인 후 진행. 원격 dev/prod 통합은 아직 하지 않음.

## 2026-11-03 기간 2배 광고 이벤트 상품 — 운영 배포·4종 등록 완료
- 사용자 확정: 일반1/3/7/30일 유지, 이벤트2/6/14/60일=3,900/11,700/27,300/117,000원(VAT 포함). 같은 기간 기준가7,800/23,400/54,600/234,000원 대비50%. 기간은 이미 혜택을 포함한 총기간이며 재차2배/기존 구매 소급 적용하지 않는다.
- feat/advertising-event-products→dev 통합·검증→prod. 기능 승격 server01bec50/front532796c/admin803d8fc. 운영은 API·worker·front·admin advertising-event-20261103. DB 백업 후 추가형 migration20261103180000_ad_product_comparison_price 적용(운영 총51개). 프론트 파일해시·API/worker 소스/Prisma·공개4경로200·기존상품 불변·설정 보존·DB/proxy 컨테이너 불변 검증.
- 첫 배포는 이벤트 HTML에 존재하지 않는 정확 문구를 찾던 검증기 조건 오류로 앱 자동 복구. 추가 스키마는 호환 상태로 보존했고 기존 이미지 복구를 확인했다. 실제 메타 제목 검사와 브라우저 본문 검사로 구분해 수정한 뒤 별도 백업으로 재배포 성공. 기능 오류나 무조건 성공 처리로 덮지 않았다.
- 운영 콘솔의 정상 로그인/2차 인증 후 4개 등록 폼으로 저장. 기존4개+신규4개=총8개, 신규 정렬-40/-30/-20/-10. 서버 DB와 실제 DTO로 모든 상품의 이름·가격·기간·비교근거·50%·노출·버전·정렬을 대조하고 기존4개 전체 필드 불변 확인. 비밀번호·인증코드는 저장/증거에 포함하지 않는다.
- 검증: server build/단위3/격리DB·HTTP19, front check533/PC Chromium+iPhone13WebKit+320px E2E9, admin check13/E2E6 및 실제 운영 기준 소스 E2E6. 기준가=판매가 허용 대조 검사 실패→복원 통과. 운영 Chrome 콘솔8종/이벤트상세 문구 확인·실제화면 저장. 실물iPhone/실PG/운영 크리에이터 로그인 스튜디오 브라우징/실메일은 미실행.
- 이번 운영 서버는 기존 이메일 릴리스 기반 광고 관련 파일만, 콘솔은 기존5a290a4 기반 Advertising만 반영했다. prod의 별도 콩 만료 알림/기타 콘솔 미배포 변경은 이번 범위에 섞지 않았다. 해당 미배포 항목은 따로 배포해야 한다.
- 실구매·광고 실제 노출은 기존대로 준비 중(purchaseReady=false). 기간/가격 상품 등록과 목록·안내 공개까지 완료이며, 실결제 출시 완료가 아니다. 구매 개시/종료일·시작/취소 정책은 구매 기능 개시 전 결정해야 한다.
- 운영 확인 중 새 비교가격 small들이 붙어 보이는 부분은 광고 비교정보 두 줄만 block+4px 간격 수정. feat/advertising-price-linebreaks f7fccd5→dev6482bda→prod8408d0e, 타입+13검사 통과. 콘솔 단독 advertising-event-lines-20261103 배포 및 실제 Chrome8종 줄바꿈 확인 완료. API/worker/front/DB/proxy는 그대로 유지.
- 이미지 정리: 구형 API open-events-20261103·admin referral-20261102 삭제는 자동 승인 검토가 별도 사용자 승인 필요로 거부하여 실행하지 않음. 최신/직전 운영 이미지 포함 모두 보관. 사용자에게 보관/삭제 선택을 요청했으나 배포·상품 기능에는 영향 없음.
- 증거: server `docs/advertising-event-products-20261103.json`, 각 작업트리 `.local/advertising-event/`의 명령 로그·브랜치/이미지/운영 검증 JSON·화면. 문서 해시 갱신은 제품 동작 검증과 구분한다. 기존 작업트리/미커밋 작업은 보존했다.

## 2026-11-03 기간 2배 광고 이벤트 상품 — 구현·검증, 운영 반영 준비
- 사용자 확정: 일반 1/3/7/30일 상품은 유지. 별도 2/6/14/60일 이벤트 상품은 각각 3,900/11,700/27,300/117,000원(VAT 포함). 일반 상품 2회 이용 기준가 7,800/23,400/54,600/234,000원 대비50% 할인. “원가” 대신 “동일 기간 기준가”와 실제 비교 설명 표시. 표시 기간은 혜택 포함 총기간이며 재차2배 적용하지 않는다.
- feat/advertising-event-products, 최신origin/prod에서 분기. 세 작업트리 `/Users/ethan/repository/crefans_{front,server,admin}-ad-event`. 기존 작업트리 변경 보존.
- 서버 comparison_amount(선택)·comparison_basis(200자) 추가형 migration, 입력검증·할인율 내림·감사·버전충돌 유지. 기존 클라이언트가 두 필드를 생략하면 저장값 유지. 콘솔은 비교 기준가/설명을 함께 편집. 팬/스튜디오 공용 목록/모달·목업/디자인 시스템·이벤트 안내 동기화.
- 검증: 서버 빌드·단위3·실DB/API19, 프론트 타입·이벤트8·PC/모바일WebKit/320px E2E9, 콘솔 타입·PC/모바일E2E6 통과. 비교금액=판매가 허용하는 잘못된 구현은 단위검사 실패, 복원 후 통과. 최초 sandbox loopback 거부·프론트 포트충돌·콘솔 구형의존성 문제는 검증환경 수정 후 재실행. 실제 PG 결제·광고 노출 검증 아님. 프론트 전체 check533·콘솔 check13·문서check PASS. 운영 기존 소스에 광고 수정만 적용한 콘솔 별도 배포본도 E2E6통과.
- 실구매 기능은 기존처럼 준비 중. 이번 작업은 상품 등록·비교가격·안내까지이며 결제수단/시작·취소 정책을 임의로 확정하거나 판매 결제 가드를 열지 않는다. 구매개시/종료일 미정 안내 유지.
- 운영 콘솔 읽기 확인: 일반4상품 존재, 승인 가격과 동일. 운영 이미지와origin/prod 차이에 광고와 무관한 미배포 수정이 있어 운영 변경 범위 대조 중. 상품등록 JSON과 실행 로그·스크린샷은 각 작업트리 `.local/advertising-event/`. 운영 상품 추가/배포 완료 전에는 완료라고 보고하지 않는다.

## 2026-11-03 이메일 심플 딥블루 운영 배포 — 문서 증거 갱신
- 사용자 승인한 흰 배경·외곽/코드박스 없는 좌측정렬·#1746C7를 서버 공통 이메일에 적용. 서버 feat/email-simple-blue→dev검증→prod55786da 배포, release email-simple-blue-20261103 API/worker만 교체. 프론트/관리자/DB/proxy 컨테이너와 프론트 제품 소스는 변경하지 않음.
- 서버 build·단위22건, 합성20종 Chromium/WebKit4환경80렌더·시안19종픽셀일치, loopback SMTP20종·수신거부4종·451거절 대조 확인. 운영 두서버 각각452파일·20종 렌더해시, health와4공개경로 확인. 외부 테스트 메일/실수신함 검증 없음. 상세 서버 docs/email-simple-blue-20261103.json.
- 이번 프론트 feat/email-design-evidence는 최신 origin/prod8261fc0에서 분기, 변경된 서버 AGENTS/PROGRESS/템플릿/메일검사/배포증거를 검토해 docs/audit/evidence.json 해시를 갱신하는 문서 전용 작업이다. API·화면·스키마 계약은 변동 없음. CREFANS_SERVER_DIR을 실제 이메일 릴리스 작업트리로 지정한다. snapshot-only 증거를 전체 제품 테스트로 해석하지 않는다.

## 2026-11-03 랜딩 리디자인 5종 — 이미지 시안 제공·선택 대기
- 사용자 요청 /service/langding은 실제 /service/landing으로 확인. 현재 목업 크리에이터5명과 /preview/creator/{moka,sion,haneul,jiwoo,seoyeon} 진입을 유지하는 방향. 요청은 시안이므로 랜딩 코드/운영 디자인은 아직 변경하지 않았다.
- built-in image_gen으로 01타이포 중심·02사진 중심·03크리에이터 우선·04서비스 이해 중심·05차콜 포인트, 각각 PC+모바일 이미지5개. 기존 로고/인물과 화면 캡처를 참고, 긴 설명보다 목록을 위에 배치. 01단정함/03목록 접근성 추천. 생성된 텍스트/인증배지는 최종 구현 데이터가 아니며 실제 구현 시 원본 프로필 이름·배지 상태·사진 사용.
- 검증: 실제 로컬 페이지에서 목업카드5개 확인/PC·모바일 캡처, 생성5개 육안으로 로고·목록·프로필 진입 표현·구성 차이 확인. 이미지이므로 클릭 동작/실폰트 검증 아님. 프롬프트·파일SHA·경로 docs/design/landing-concepts-20261103.json; PNG .local/landing-concepts-20261103/landing-option-01~05.png. 원본 generated_images 보존. 다음: 사용자 선택 후 공용 LandingPage 구현·반응형/목업 링크 검증, 별도 배포.

## 2026-11-03 팬·스튜디오 파비콘/브랜드 메타 제목 — 운영 배포 완료
- feat/fan-studio-favicon76069d4→dev c878912(SEO4/TypeScript 통과)→prod5e5ff7b. brand-metadata-20261103 프론트만 배포, API/worker/admin/DB/proxy 컨테이너와 runtime.env 그대로. 소스733개 SHA 일치. 백업 /opt/crefans-backup-brand-metadata-20261103, 복구 이미지 삭제 없음.
- 실제 운영7경로 title/OG/siteName/robots/icon태그, ICO/SVG/Apple아이콘3개200·원본SHA 확인. PC Chromium/iPhone13 WebKit 에뮬레이션 각4경로(총8) 제목/아이콘/OG·JS오류0. 기본 크레팬스(Crefans), 공지사항 | 크레팬스(Crefans), 대시보드 | 크레팬스(Crefans) 스튜디오. 비공개noindex 유지. 실제 Google 재색인·검색순위·검색파비콘 표시/실물 홈화면 설치 미확인.
- 운영 빌드 완료6분, 로컬 여유공간부족 preflight exit1은 원격 별도 빌드(CPU1/1536MiB/8GiB가드)로 처리. 배포 2026-11-03 08:16:32 KST. 배포 후 API health/admin 로그인200 및 타컨테이너 미변경. 증거 docs/audit/favicon-metadata-deployment-20261103.json, .local/favicon-20261103/. 이후 문서만 기록·dev/prod 동기화.
- 앞선 상태 질문: 설정 로그아웃/탈퇴 꺾쇠행 등 docs/audit/pending-release-20261103.json의7개 완료작업과 미완성 소개글통합은 이번 배포에 넣지 않았다. 운영반영 여부와 로컬 구현완료를 구분해 보고했다.

## 2026-11-03 팬·스튜디오 파비콘/메타 제목 — 구현·검증 완료, 배포 준비
- 최신 origin/prod9ec706d에서 feat/fan-studio-favicon. 기존 로고의 두 꽃잎 path/gradient를 그대로 정사각 아이콘으로 내보냈다: app/icon.svg, favicon.ico16/32/48/64, apple-icon.png180흰배경. 생성AI로 브랜드를 재해석하지 않았다. 모든 루트 하위 경로 상속, 목업/카탈로그의 개별 덮어쓰기 제거.
- 후속 요청: 문서 브랜드명을 크레팬스(Crefans)로 통일. root title/OG/Twitter와 Organization/WebSite, 팬·스튜디오·목업·카드·카탈로그 제목에 공용 SITE_NAME 사용. 공지사항 등 고유 제목·canonical·비공개 noindex 유지. Google 제목/파비콘 재수집·노출은 외부 처리이며 순위/즉시반영 보장 없음.
- 검증: 실제 로컬Next15.5.28 HTTP7경로 title/OG/robots/icon태그·3에셋200/SHA 일치. TypeScript·기존SEO4건 통과. SVG미리보기 육안,ICO4프레임/Apple크기·불투명 확인. 최초 sandbox listen거부 후 허용재실행, 목업개별아이콘 덮어쓰기 검출 후 수정·7경로 재통과. 실제 브라우저 운영 확인은 배포 후, 물리 홈화면 설치/Google색인 반영은 미확인.
- 미배포 조사: 설정 로그아웃·회원탈퇴 꺾쇠행33c30e7은 로컬완료·운영미반영. 이외 프로필피드/미디어00207ee, 모바일스튜디오1a53eb4, 업로드간소화49c507d, 개인정보링크진한색a4a30ef, 관리자표빈상태2448f72, 예약핸들관리서버1f87215/관리자91bc8cb가 남아있다. 소개글 통합은 범위답변 대기·미완료/미커밋. 이번은 상태조사만이며 다른브랜치 코드를 합치지 않았다. 대시보드/첫프레임/멤버십이미지/가입완료는 후속구현 또는cherry-pick으로 이미 반영되어 단순미병합목록과 구분한다.
- 증거 docs/audit/favicon-metadata-20261103.json, docs/audit/pending-release-20261103.json, .local/favicon-20261103/. 다음: docs검사→dev검증→prod승격→프론트만 배포→실제title/favicon 확인. 이벤트 API/worker open-events-20261103은 이미운영, 이 추가작업은 backend변경 없음.

## 2026-11-03 전체 회원 이벤트 공개 수령 — 운영 배포 완료
- 확정 정책: 전체 정상·이메일 인증 회원이 별도 명단/인원 상한 없이 계정당1회100콩·배지를 직접 받는다. 이벤트콩은 수령부터30일(720시간), 미사용 잔액만 소멸. 기존 지급분·다른 콩의 사용기한·이미 후원한 수익 보존, 배지에는 만료 없음·표시/숨김 가능.
- feat/open-promotion-event→dev 통합검증→prod 승격. 배포 소스 front3ae8385/server2f7b917, release open-events-20261103(API·worker·front). 운영 DB/설정 백업·48개 migration 해시 일치 확인; 신규 migration 없음. 새30일 안내를 먼저 게시하고 API 수령 개방, 구형 명단키 제거 외 스위치 유지. admin/DB/proxy 유지·복구 이미지 삭제 없음.
- 검증: 앞선 front check525, 서버 이벤트11·배지8·OpenAPI13·약관12·콩38. dev 프론트 타입/관련34·서버 build/실제 로컬DB19 재통과. 운영 이미지 소스해시 대조·7개공개경로200·5개무인증API401·PC Chromium/iPhone13 WebKit 실제 링크 이동 각4상세/목록·30일/전체회원 문구·넘침/JS오류 없음. 실제회원 상태 읽기만으로 콩/배지 수령 가능 확인, 회사 지급 재고100이상 확인. 실제 운영 지급은 QA에서 실행하지 않음.
- 로컬8GiB preflight는 잔여공간 부족으로 실패; 운영호스트 여유13GiB 확인 후 별도 제한 컨테이너 순차 빌드. 운영 응답200 유지. 로컬 테스트는 실DB/공급사 대역, 사전 UI는 API대역; 운영 UI는 실제 비로그인 API. 실물iPhone·실제 SMTP수신/은행/PG·실회원지급은 미실행.
- 증거: docs/audit/open-events-deployment-20261103.json, 로컬 .local/open-promotion-20261103/. 이후 기록 커밋은 문서만 변경한다. 운영 반영과 문서 기록까지 완료 후 git clean/dev=prod 상태를 확인한다. 이전 대기/미배포 로그는 당시 이력으로 남긴다.

## 2026-11-03 공개 이벤트 수령 — 구현·검증 완료, 운영 배포 진행
- 확정 답변: 프로모션100콩은 전체회원 계정당1회·수령 시점부터30일(720시간), 배지도 전체회원1회. 사전 명단·13명/16명 상한 제거. 기존 지급분·다른 콩의5년·이미 후원한 수익은 보존, 배지는30일 만료 없음.
- feat/open-promotion-event는 각각 최신 origin/prod(front08d8932/server37ed6c6)에서 분기. 명단 env키 제거, 본인 활성/이메일/미정지 확인·잠금/고유키·원자적 감사 유지. 콩 응답 expiresAt은 저장된 원본 로트 그대로이며 재시도/소진/만료 후 새 지급·기한 연장 없음. 짧은 기간을 낭비하지 않도록 프로모션은 만료 빠른 순서, 충전콩 사용 순서는 유지.
- 공용 이벤트 문구/수령완료/목업/카탈로그/계약·안내 동기화. 네이버페이/광고상품 조건 유지. 현재 적용 약관·기존 동의 스냅샷 유지, 시행 예정 이용약관의 새 이벤트 예외를2026-12-02.2로 구분. 신규 migration 없음.
- 검증: front check525/525·타입/계층, server build·이벤트11·배지8·OpenAPI13·약관12·기존콩38 모두 통과(로컬DB/공급사·인증 대역).31일 대조 구현을 검사에서 실패시킨 뒤30일 복원 재통과. 수령/만료경계/70콩미사용소멸/30콩후원수익보존/일반40콩보존/15·18명수령·동시클릭·원자성 검사. 브라우저 PC Chromium·iPhone13 WebKit·320px목업의 콩3·배지3 흐름은 대역 API/목업, 실물기기/실회원지급 아님. 화면 육안 검토 및 만료일 표시 확인.
- 운영 미배포 상태에서 코드/문서 검증 후 feature→dev검증→prod승격→배포를 진행한다. 실제 금융 실행/외부 메일 발송 테스트는 하지 않는다. 맥북 여유584MiB로 로컬 이미지 빌드 불가; 운영호스트13.15GiB확인, 제한된 별도 빌드 컨테이너에서 순차 빌드 예정. 기존 복구 이미지·QA자료 삭제 없음.
- 근거/명령/해시·검증 범위: docs/audit/open-events-20261103.json, .local/open-promotion-20261103/. 이전 대기 로그는 아래 당시 기록으로 보존. 다음: 통합·배포 후 운영 읽기전용 수령상태/페이지 확인과 릴리스 기록.

## 2026-11-03 프로모션100콩 명단 폐지·기간 지정 — 정책 답변 대기·미배포
- 사용자 새 결정: 대상 명단 없이 클릭 즉시 기간이 있는 프로모션100콩 지급, 안내문구 동기화. 이전 “명단은 나중에 전달” 결정은 이 요청으로 변경됐다. 사용기한(30일/90일/1년), 기존13명 상한 해제 여부, 배지까지 공개 수령 적용 여부를 async 선택지로 질문했고 아직 답변 없음. 답변 없이 금융 조건을 확정하거나 운영 지급을 열지 않는다.
- 최신 origin/prod에서 feat/open-promotion-event 생성. 기존 깨끗한 events-release 작업트리를 재사용해 저장공간 사용을 줄였다. 다른 작업트리/운영 미변경.
- 독립 준비: 서버 이벤트 응답에 실제 지급 원본 promotion lot의 expiresAt 반환(기존/사용완료/만료 후에도 동일), 프론트 훅과 완료화면에 한국시간 사용기한 표시. 재시도 시 재계산하지 않는다. 만료 알림의 고정5년 문구를 실제 안내된 만료일/미사용잔액 기준으로 변경. 기간·명단·상한 자체의 변경은 아직 안 했으며 게시 문구도 미수정이다.
- 확인: 후원받은 earned-promotion 로트는 expires_at을 복사하지 않고 사용기한 만료 작업은 purchased/promotion만 처리한다. 기존 충전/수동지급/친구초대는5년 유지해야 한다. 시행 예정 약관의 콩5년 일괄 문구, 이벤트 유의사항, 알림, 서비스/목업, OpenAPI·설정 템플릿을 최종 정책과 함께 정리할 필요가 있다.
- 검증: 서버 build exit0, 로컬 격리 MySQL 이벤트9/9(기존명단/13상한 조건을 유지한 상태의 검사), 프론트 TypeScript exit0·수령훅7/7. 브라우저 화면/실물기기/운영지급/배포 미실행, 전체 문서검사 아직 안 함. 증거 .local/open-promotion-20261103/preparation.json 및 로그. 서버 local env는 기존 badge-claim 비공개 local env symlink, E2E는3307의 전용DB만 사용.
- 조사(2026-11-03): OWASP Business Logic Security Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/Business_Logic_Security_Cheat_Sheet.html — 서버 확정 값·단일 트랜잭션/잠금·반복/동시 요청 검증 유지. 사용기한과 총지급 인원은 이 자료가 정하지 않는 사업자 정책이다.
- 다음: 대기 질문 답변 반영→명단 제거/선택된 상한/이벤트전용기간/목업·카탈로그·안내·약관 정합성→경계·소멸·동시성·PC모바일검사→문서검증→dev검증→prod승격/배포. 현재 변경은 이 작업 브랜치의 미커밋 준비 상태이며 운영은 events-20261103의 수령중지 상태다.

## 2026-11-03 이벤트 배너·100콩·원년멤버 배지 — 운영 배포 완료
- 사용자 운영 배포 승인 및 “기능 먼저 배포, 명단은 나중에 전달” 결정. 네이버페이 이메일 접수 안내, 나머지3종 배너, 콩/배지 직접 받기·표시 설정을 포함. 실제 참여 명단은 빈 배열로 유지해 신규 수령 중지. 실제 콩/배지 지급0건 확인.
- dev 통합(front26e83a6/server623ec01) 검사 후 prod 승격(front5458eb8/serverb323a70), dev/prod 동일 소스. events-20261103 API·worker·front 교체. 관리자·DB·프록시 컨테이너 보존. 이후 기록 커밋은 문서만 변경한다.
- 맥북 여유공간8GiB preflight 실패 → 운영 호스트18GiB 확인 후 별도 빌드 컨테이너(CPU1/메모리1.5GiB)에서 순차 빌드. 빌드 중 운영 health200 확인. 운영 이미지와 prod 원본 파일 SHA 대조, DB/설정 백업, migration48개(기존47해시+신규배지1개), rollback 준비. 이전 이미지 삭제 없음.
- 최초 배포 시 일회성 docker --env-file의 따옴표 해석 차이로 migration 전 점검 실패. 기존 앱/설정 복구 후 원본 Compose를 통한 migration 실행으로 수정·재시도. 첫 실패 로그 보존; 스키마/서비스 교체 전의 실패였다.
- 검증: 프론트 계층/TS/523개, 서버 build·HTTP13개, 문서76개 통과. 이전 실제 로컬DB 콩8·배지8 결과는 관련13파일 SHA일치로 유효성 재확인(이번 재실행 아님). 운영 실제API PC Chromium·iPhone WebKit의 목록4/상세4, 로그인복귀 링크/이메일 링크, 가로넘침 확인. 강제 URL 전환 검사3회에서 WebKit RSC 접근 경고1건으로 무오류 assertion 실패(정확한 원인 미확정). 별도 실제 링크 클릭 동선은 PC·모바일 모두 JS오류0으로 통과; 이미지3개원본SHA, 새5API무인증401. 실제계정 수령/실물iPhone/메일발송/금융은 미실행.
- 증거: docs/audit/events-deployment-20261103.json 및 프론트 .local/events-deploy-20261103/. 다음: 운영자가 확정 팬13·크리에이터3 실제 계정을 전달하면 중복/이전지급 확인 후 비공개 대상 명단 설정. 현재 수령 기능은 의도적으로 중지 상태이며 배너·안내는 공개됐다.

## 2026-11-03 이벤트 배너 3종 재디자인 — 작업 브랜치 업로드 완료·미배포
- origin/prod88237ff에서 feat/event-banners-refresh 분기 후 선행 원년멤버 받기 bb30c2d를 fast-forward 보존. 네이버페이 외 광고상품/100콩/원년멤버 3종만 재디자인. 대상·혜택·수령 로직은 기존 그대로다.
- 합격 조건: HTML 제목 크기 통일·대상 안내는 별표로 시작해 우측하단 작게 표시, 기존 톤의 은은한3D 이미지, PC·모바일320px 가로넘침 없음, 네이버페이 목록/상세 픽셀 동일.
- image_gen built-in으로 별+프로필/초록콩/기념 메달 개별 생성. public/brand/events/open-beta-v2/ 투명640px WebP3개 합계97,650B. 목록은 좌측 제목·우측 이미지, 상세 혜택도 같은 에셋/색상 사용. 프로필에 실제 표시하는 기존 배지 아이콘은 유지.
- 검증: 계층419파일·TypeScript·이벤트 단위8/8 통과. PC Chromium1440px·iPhone13 WebKit390px·모바일 Chromium320px에서 목록3종/상세3종/목업/이미지로드/넘침/JS오류 확인. 네이버페이 목록·상세 픽셀3환경 모두 동일. 브라우저 bootstrap/common은 명시적 비로그인 API대역이며 실물기기/운영 검증이 아니다. 390px3종 합본과320px배지, PC상세 육안 확인.
- 생성 프롬프트 docs/audit/event-banners-prompts-20261103.json, 검증 docs/audit/event-banners-20261103.json, 원본·캡처·로그 .local/event-banners-20261103/. 저장공간 부족으로 첫 문서조회 heredoc 생성이 실패했고, 본 작업의 개발서버 종료·생성 .next 캐시 정리 후 계속했다. 소스/이미지/검증 캡처는 보존.
- 2026-11-03 후속 승인: 사용자 “응”으로 코드·에셋·검증 문서의 GitHub 업로드 승인. 4bae3f8을 origin/feat/event-banners-refresh에 push 성공(exit0), upstream 연결 확인. 이전 자동 승인 차단은 명시적 승인 후 해소. 이번에는 기능 브랜치 업로드만 수행하며 dev/prod·운영은 변경하지 않는다.
- 다음: 이 기능 브랜치를 dev 통합·검증→prod 승격 후 요청된 운영 배포로 진행. 현재 미통합·미배포, 실제 이벤트 대상 명단은 여전히 별도 설정 필요. 이전 태스크의 서버64a08fe와 함께 검토한다.

## 2026-11-03 원년멤버 배지 받기 — 로컬 완료·미배포
- origin/prod88237ff에서 feat/founding-badge-claim 분기 후 앞선100콩/피드백 이메일2cf0228 fast-forward 보존. 별도 badge-claim 작업트리, 다른 기능/운영 미변경.
- 합격 조건: 이벤트의 받기→완료→내 프로필, 본인1회·서버성공 전 완료 금지, 수령 후 표시·숨김, 로그인 복귀, PC/모바일 가로넘침없음. 기존 참여확정 크리에이터3·팬13명과 에셋/톤 유지. 실제 계정 명단은 미설정.
- FoundingBadgeClaim/공통Toggle, 상태 훅/useServiceModel adapter/목업 adapter, 공개 프로필 배지 flag를 연결. 서비스는 DB영구 저장, 목업은 Provider 페이지 이동만 유지·전체 새로고침 초기화. 카탈로그 상태 선택을 배지 이벤트에도 제공. 유의사항의 미정 지급방법을 즉시 수령·이벤트 페이지 표시 설정으로 정정; 다른3이벤트 정책 유지.
- 검증: npm run check523건/TS/계층 통과. 신규6훅검사(동시 클릭,서버 오류,숨김 저장 실패/동시 요청,늦은 응답). single-flight 제거 대조 exit1 뒤 원복. 실제 서비스 경로 PC Chromium·iPhone13 WebKit,320px 목업 총3흐름에서 수령/손실응답 재시도/프로필 표시·숨김/페이지 복귀/새로고침/비대상/중지/로그인복귀와 오류·넘침없음 확인. 브라우저API는 대역이며 서버 로컬MySQL8건/HTTP13건과 구분. 모바일 수령전·완료캡처 육안 확인.
- 최초 실패: 기존 콘텐츠 검사의 ‘지급방법/일정 미정’ 기대가 요청과 달라3개 assertion 수정. 브라우저 첫 시도는 텍스트 움직임 스위치도 선택해 strict selector 실패→배지 표시 접근성 이름으로 한정 후3흐름 재통과. 실패 로그 보존.
- 증거 docs/audit/founding-badge-claim-20261103.json 및 .local/badge-claim-20261103/. 실제 운영명단/수령/배포·실물아이폰·외부메일/금융은 미실행. 다음 운영 반영 요청 시 서버migration/API→프론트 배포, 먼저 dev통합→prod승격을 따른다.

## 2026-11-03 프로모션100콩 받기 — 구현·로컬 검증 완료, 미배포
- origin/prod88237ff에서 feat/promotion-beans-claim 분기, 완료된 피드백 이메일7b61af6 fast-forward 보존. 프론트/서버 별도 작업트리, 기존 작업 미변경. 지급 범위 질문은 답변 전이므로 기존 확정 팬13명·1인1회 유지.
- 공유 PromotionClaim 표시: 로그인 복귀·확인 중·받기·지급 중·완료/지갑 링크·비대상·중지·오류/재시도. API 성공 전 완료 표시하지 않으며 성공 후 지갑/콩 내역 갱신. 실서비스/목업 어댑터 분리, 목업 페이지 이동 동안1회·새로고침 시 초기화. 다른3개 이벤트 조건 및 피드백 이메일 개선 보존.
- 서버 짝32109c3: GET/POST 이벤트 API, 세션 본인·100고정·비공개 명단·총13회·트랜잭션/서버키. 실제 확정 팬 ID를 서버 설정에 지정해야 신규 수령 가능. 운영 명단/환경값·실제 지급은 아직 하지 않았다.
- 검증: npm run check517/517·레이어/TS 통과. 신규6훅 검사, 이중클릭 방어 제거 시 대조1건 실패→원복 및 전체 재통과. PC Chromium·iPhone13 WebKit·320px 목업3개 브라우저 흐름(받기/손실응답재시도/완료/재조회/비대상/중지/로그인 복귀/가로넘침 없음) 통과, ready/claimed6캡처 저장 및 모바일2개 육안 확인. 서비스 API는 명시한 대역, 백엔드 실제 로컬 MySQL8건은 별도 증거다.
- 최초 실패: 과거 공통 유의사항 검사1건이 참여방법 미정 문구를 고정 기대→콩 이벤트의 확정된 즉시 지급 방법을 검사하도록 수정. 문서 계약2API·서버 환경키 재생성, 변경문서/소스 근거 검토. 최종 문서 검사와 명령별 로그/파일 SHA는 docs/audit/promotion-event-claim-20261103.json 및 .local/event-claim-20261103/에 보존.
- 미실행/다음: 운영 배포·실계정 지급·실물iPhone·실SMTP/은행/PG. 대상 명단 확인 후 dev 통합→prod 승격과 운영 배포가 필요하다. 지급 대상을 전체 회원 등으로 바꾸려면 사용자 답변을 먼저 반영한다. 현재 기능 브랜치에서만 작업.

## 2026-11-03 네이버페이 이벤트 이메일 접수 안내 — 완료·미배포
- 요청: 네이버페이 포인트 이벤트 내용을 강화하고 khpark@crefans.com으로 피드백을 받는다. 최신 origin/prod88237ff에서 feat/feedback-event-email 생성. 소개글 통합 작업은 별도 profile-bio 작업트리에 보존(통합 범위 답변 대기).
- 변경: 오류/사용성/기능 제안 예시와 작성 순서, 핸들/참여 유형, 선택 참고 항목, 수신 주소·제목·본문이 채워진 mailto 링크. 기존 최대3명·1만원·참여 확정 회원·미정 일정 유지. 피드백에만 접수 방법 확정 문구를 적용하고 다른 이벤트는 유지.
- 합격 조건: service/preview 동일 안내, mailto 수신자·한글 제목/줄바꿈 양식 일치, 다른3이벤트 영향 없음, PC/모바일320~390px 가로 넘침 없음. 링크 생성·화면 확인까지 검증하며 실제 메일 발송/수신·운영 배포는 하지 않는다.
- 검증: npm run check(계층/TypeScript/511단위), 이벤트8건 재검사 통과. 메일 수신자를 잘못된 주소로 바꾼 대조 검사1실패 후 복원·8통과. 다른3이벤트 콘텐츠 바이트 동일 확인. PC Chromium2·모바일 WebKit390/Chromium320 각1건, 총4 UI검사·캡처 육안 통과(넘침/오류 대화상자 없음, 메일 주소/한글 제목/본문 줄바꿈, CTA44px 이상).
- 최초 UI 검사: 로컬 API 미기동으로 실제 서비스 경로의 오류 모달이 캡처를 가렸으나 초기 검사가 이를 탐지하지 못함. first-browser-without-api에 원본 보존. bootstrap/common 정상 응답 대역을 명시하고 dialog/alertdialog 부재 검사를 추가해 재검사. 실제 메일 발송·SMTP 수신·운영 반영 검증은 수행하지 않았다.
- 문서 내용·근거 목록 검토 후 별도 작업트리의 docs:record/check:docs로 증거 갱신. 원본 서버/다른 작업트리 변경 없음. 증거 docs/audit/feedback-event-email-20261103.json, 로컬 로그/캡처 .local/feedback-event-20261103/. 다음 운영 반영 요청 시 feature→dev→prod 순서로 통합·배포.

## 2026-11-03 설정 로그아웃·회원 탈퇴 메뉴 행 통일 — 로컬 완료·미배포
- 최신 origin/prod 88237ff에서 feat/settings-account-actions, 작업 폴더 `/Users/ethan/repository/crefans_front-account-actions`. 기존 작업 트리의 미커밋 파일 보존.
- SettingsPage의 두 항목에 기존 menuList 스타일 재사용: 전체 너비 행, 이름 왼쪽·16px 꺾쇠 오른쪽, PC54px/모바일53px 높이, 기존 색상·모바일 구분 배경띠 유지. 기존 작은 버튼 전용 중복 CSS 제거. 회원 탈퇴는 위험 색상 유지. 실제/목업 공통 화면, 헤더 드롭다운·서버 변경 없음.
- 검증: typecheck 및 기존 crefans-account23건 통과. 로컬 목업 PC Chromium/모바일 WebKit에서 폭·오른쪽 정렬·가로넘침 없음·탈퇴 안내창·로그아웃 후 landing 이동 확인, PC 키보드 포커스 표시 확인. 화면 캡처 육안 검토. 실기기/운영 계정 요청·배포는 하지 않았다.
- 증거: [설정 계정 메뉴 검증](docs/audit/settings-account-actions-20261103.json), 로그·화면 `.local/settings-account-actions-20261103/`. 문서 설명 검토 후 스냅샷 갱신·check:docs 실행. 다음 배포 요청 시 dev 통합 검증→prod 승격. 미해결 제품 결정 없음.

## 2026-11-03 모바일 내 프로필 스튜디오 바로가기 — 수정·검증 완료, 운영 미배포
- 요청: 크리에이터인 경우 상단 오른쪽 설정 왼쪽에 제목 ‘스튜디오’ 버튼. ownCreatorIds로 표시 조건을 정하고 basePath/studio로 이동한다. 모바일767px 이하에만 표시, 기존 흰색 커버 버튼/44px 높이·포커스 규칙을 재사용한다. 지갑이 비활성이어도 오른쪽 설정 옆에 배치한다.
- 최신origin/prod88237ff에서 feat/my-profile-studio 생성 후 직전 프로필 수정00207ee를 fast-forward로 보존. 원래 두 브랜치와 다른 작업 체크아웃은 유지한다. 운영 미배포.
- 검증: npm run check(계층·타입·516단위)·운영 빌드35페이지 통과. 모바일WebKit320/390·지갑 없는 크리에이터·일반팬·비로그인·PC Chromium1440의6상태에서 표시 조건,44px높이·8px간격·겹침/가로넘침 없음 확인. 목업 스튜디오 버튼 클릭→대시보드 표시, 서비스 href=/service/studio 확인. 브라우저 런타임 오류0,320/390 및 도착 화면 육안 확인. 실제 운영 로그인/물리 iPhone 검증·배포는 미실행. API 대역과 목업을 사용했고 새 영구 테스트는 추가하지 않았다.
- 증거: [바로가기 검증](docs/audit/my-profile-studio-20261103.json), 캡처/실행 자료 `.local/my-profile-studio-20261103/`. 다음: 배포 요청 시 이 feature(직전 프로필 수정 포함)를 dev→prod 순으로 통합하고 운영 화면 대조. 기타 별도 feature는 포함하지 않는다.

## 2026-11-03 내 프로필 피드·미디어 0 재제보 — 최신 prod 기준 수정·검증 완료, 운영 미배포
- 첨부 화면: 공개 프로필 게시물1/피드1/미디어1, 내 프로필 게시물1/피드0/미디어0 및 빈 상태. 원격 최신prod88237ff 확인: 기존 수정31a3c92와 미디어 타일77555b4가 미통합·미배포여서 운영 AccountPages는 탭0·빈 화면 고정, me 경로는 본인 게시물 조회가 없었다.
- 기존 작업 폴더를 재사용해 최신origin/prod88237ff에서 feat/my-profile-feed-current 생성. 원래 feat/my-profile-posts(77555b4) 보존. 두 수정의 소스·테스트·관련문서를 이식했고 최신 멤버십 TypedConfirmCatalog/문서와 프로필 미디어 카탈로그 충돌은 양쪽을 유지해 해소. 다른 미배포 기능·기본 체크아웃 미커밋은 포함하지 않는다.
- 합격 조건: 본인 작성자 ID로 최초/더보기 조회, 본인 피드·미디어 개수/내용/썸네일 일치, 텍스트 전용 미디어 제외, 공개 프로필/상세 이동·재진입 유지, 저장/좋아요 컬렉션·팬·비로그인 분리, 조회 실패에 가짜 빈 상태/다른 글 미표시. PC Chromium과 iPhone13 WebKit 확인.
- 이전 API 대역 회귀에 더해 실제 격리 API/DB 세션으로 로그인→사진 업로드/게시물 연결→내 프로필 피드/미디어→상세→공개 프로필→재진입/새로고침 시험을 추가했다. 서버는 현재prod d4238d9와 동일한 crefans_server-membership-release 사용. 운영 데이터/실결제/실SMTP/배포는 수행하지 않았다.
- 검증: npm run check(계층·타입·516단위), 운영 빌드(35페이지), 브라우저14건(PC7·iPhone13 WebKit7) 통과. 브라우저 중 실제 API/격리DB2건·API대역12건이며 원래prod코드 대조검사3실패→수정복원3통과. 사진·영상 썸네일/유형별 개수, 저장·좋아요 분리, 오류 안내, 더보기 작성자 필터 확인. 최초 모바일 시험은 전체 문서 전환 중 지갑/후원 요청 취소로 런타임 오류를 탐지했으며 요청 완료 후 이동하도록 시험만 보완, 오류 감지는 유지하고 최종14통과. 물리 iPhone·운영 로그인 검증은 미실행.
- 증거: [이번 검증 기록](docs/audit/my-profile-current-20261103.json), 상세 `.local/my-profile-current-20261103/`. 최신 멤버십 수정 보존, 서버 소스·DB 구조 변경 없음. 다음: 배포 요청 시 이 feature를 dev→prod에 통합하고 운영 소스/화면을 대조한다. 원래 31a3c92/77555b4를 다시 중복 적용하지 않는다.

## 2026-11-03 예약 핸들 관리 문서 계약 — 로컬 완료·미배포
- origin/prod88237ff → feat/reserved-handles-docs. 서버 feat/reserved-handles(d4238d9 기준)·운영 콘솔 feat/reserved-handles(602cecf 기준)의 짝 문서 작업. 팬 프론트 실행 코드 변경 없음.
- 승인된103개 초기 예약·후보/예약/삭제 상태·기존 보유자 유지·retired_handles 독립 보호·공유 잠금·5개 API·권한/감사를 서버 문서 및 코드와 대조. 최초 문서 검사에서 API표 형식으로 신규5경로가 누락 검출되어 Method/경로/계약 형식으로 정정, 이후 예상된 소스/문서 hash 만료만 남음을 확인했다.
- docs:contracts는 새5라우트·2모델·1migration을 포함하도록 서버 current-contracts.md를 재생성. manifest 검토 근거와 문서 snapshot을 갱신한다. docs:record는 snapshot-only이며 제품 검증 증거와 구분한다. 검증 결과는 docs/audit/reserved-handles-20261103.json 및 .local/reserved-handles-20261103/에 보존한다.
- 실제 제품 검증: 서버24, 콘솔 단위11/PC·모바일4/배포용 빌드 통과. 차단 오류 주입6실패 및 복원24통과. 운영·실기기 미실행. 서버/콘솔 배포 요청 시 이 문서 계약도 dev→prod 순서로 통합한다. 다른 미배포 프론트 기능은 포함하지 않는다.

## 2026-11-03 멤버십 이미지·삭제 확인·공제율 예상 수익 — 운영 배포 완료
- 사용자 “다되면 배포” 승인. feature→dev 통합(358be1c)→prod(73fbc85), 서버 dev fefc3ee→prod d99e010. 실제 배포 소스는 이 두 prod 커밋이며 이후 배포 증거 커밋은 문서만 변경한다. 별도 미배포 feature는 포함하지 않았다.
- 운영 release `membership-20261103`: API·worker·front 교체. 멤버십 사진 폼 공통 MediaUpload, 이름 직접 입력 삭제 확인, 실제 개인 공제율 기반 월 구독료 예상 수익 적용. 원천징수 도움말 제거. DB 구조·기존 구독/수익 원장 변경 없음.
- 검증: dev 프론트 typecheck·관련30건/서버 build·관련6건 통과. Linux amd64 API·프론트 빌드 통과, 이미지 소스/컴파일 해시와 운영 컨테이너 일치. 운영 목업의 공용 UI PC Chromium4·iPhone13 WebKit4 총8건 통과·화면 검토, 운영6경로200, 재시작0/OOM없음. 실제 계정의 생성·삭제/실결제·물리 iPhone 검증은 미실행.
- 설정·DB 백업 확보, 실패 롤백 준비. admin/DB/proxy 미교체, 결제·출금 스위치 유지. Docker 이미지 정리 계획은 최신3/직전운영 보호이나 자동 승인 검토가 이전 로컬10개 삭제를 별도 파괴적 변경으로 거절하여 미실행. 원격10개 계획도 실행하지 않고 이미지 보존. 배포 정상 완료와 별개인 승인 대기 정리다.
- 증거: [배포·검증 기록](docs/audit/membership-deployment-20261103.json), 상세 로그·캡처 `.local/membership-deploy-20261102/`. 이전 로컬 검증 기록은 아래에 보존.

## 2026-11-02 멤버십 삭제 직접 입력·개별 공제율 예상 수익 — 로컬 완료·미배포
- 최신 origin/prod feef422에서 feat/membership-confirmation 생성. 직전 이미지 폼 커밋 0f2e6ff를 5944793으로 가져와 이번 멤버십 변경과 함께 보존했다. 기본 체크아웃/다른 feature 미커밋은 건드리지 않았다.
- 공통 TypedConfirmDialog: 운영 콘솔의 exact phrase 규칙을 기존 Dialog/Field/Button/DialogActions로 구현, 확인 문구·콜백·busy/error를 주입한다. 멤버십 이름 정확히 입력(공백 포함), 자동 제출 없음, 취소/재진입·대상 변경 초기화, 요청 중 닫기·중복 클릭 차단, 실패 입력 유지. 디자인 시스템 예시 추가. API와 목업에 confirmation 전달/검사, 유효 구독 보호 유지.
- 월 구독료 도움말은 `나의 공제율: N% · 예상 수익: N원 / 결제 1건`. 원천징수 문구 제거. 실제 creatorTerms.platformFeeBps에 기반해 서버와 같은 공제액 원 미만 버림 후 차감. 0% 보존, 누락/잘못된 공제율이면 확인 필요·예상액 미노출. 목업은 명시적 예시 조건 주입. 예상 수익 문자열/함수 검색 결과 이 공통 함수만 사용한다.
- 서버 짝 작업: /Users/ethan/repository/crefans_server-membership-confirmation, 같은 feature명. 개별 조건 없는 회원에도 DB 현재 기본값을 반환하도록 studioTerms 수정(기존 null→클라이언트 고정20% 불일치 해결). 삭제는 잠금 후 이름/소유권/삭제 상태/유효 구독 재확인. 기존 결제·구독 원장은 재계산하지 않는다. DB 변경 없음.
- 검증: check 계층·타입·510 단위 통과, PC Chromium/모바일 WebKit 8건(이번 삭제/가격2 + 이전 이미지폼6) 통과, build35페이지 통과. 서버 build·직접 입력/공제율6 및 OpenAPI11 통과. 잘못된 확인 허용·고정20% 회귀를 주입한 대조 검사에서 프론트2/서버3 실패 확인 후 복원. PC/모바일 캡처 육안 확인. 실기기/운영API/실결제/실DB 동시성 검증은 미실행.
- 증거: docs/audit/membership-confirmation-20261102.json 및 .local/membership-confirmation-20261102/. 문서 검사에서 source hash 만료 검토 후 스냅샷을 갱신한다(제품 테스트 증거와 별도).
- 다음: 요청 시 이 프론트·서버를 dev 통합 검증→prod 승격→함께 배포. 구형 클라이언트의 confirmation 없는 삭제는 새 서버에서 거절됨. 현재 미푸시·미통합·미배포. 기존 업로드 설명 간소화49c507d/프로필/운영 no-data 등 별도 미배포 작업은 이 feature에 미포함.

## 2026-11-02 멤버십 이미지 등록 폼 통일 — 로컬 완료·미배포
- 요청: 멤버십 생성 모달의 이미지 폼을 게시물 작성 화면과 같은 디자인으로 교체한다. 생성·수정과 실제/목업이 공통 화면을 사용하므로 함께 적용했다.
- 공통 MediaUpload의 회색 사진 추가 버튼·0/1 카운터·정사각 썸네일·X 삭제 버튼을 재사용한다. 멤버십은 max=1·이미지 전용 accept·사진 추가 라벨, 파일 선택 multiple=false. 이미지 삭제 후 다시 선택한다. 도움말은 JPG·PNG·WebP 5MB 이하. 기존 게시물 다중 미디어·순서 변경 동작 유지. 디자인 시스템 예시도 같은 컴포넌트로 교체했다.
- 확인 중 발견: 실서비스 uploadMembershipImage는 공통 미디어 API를 사용하여 accept를 우회한 동영상이 업로드 단계에서 거절되지 않았다(서버 멤버십 저장에서는 IMAGE만 허용). 실서비스 모델에도 기존 목업과 같은 유형·0바이트·5MB 상한 검사를 추가해 업로드 전에 안내한다. 서버 정책·API·결제·멤버십 가격/레벨은 변경하지 않는다.
- 검증: npm run check 계층·타입·506 단위 PASS, PC Chromium/모바일 WebKit(iPhone 13 화면) 목업 E2E 6/6 PASS. 생성/수정·선택·삭제·저장, 잘못된 형식/크기 오류 후 재선택, 취소 초안 초기화, 게시물 다중 선택 보존. 실서비스 모델은 API 대역 단위로 유효 경계/잘못된 파일의 요청 0건 확인. 원본 picker·실서비스 모델 각각 대조 검사 실패 확인. npm run build 35페이지 PASS. 실제 기기·운영 업로드는 미실행.
- PC·모바일 empty/selected 화면 육안 확인. 상세 로그·명령/시각·소스 해시·검증 화면은 `.local/membership-upload-20261102/`, 공개 검증 요약은 `docs/audit/membership-image-upload-20261102.json`. 문서 검사 결과는 해당 증거에 기록한다.
- 기준 origin/prod feef422에서 feat/membership-image-upload, 작업 폴더 /Users/ethan/repository/crefans_front-membership-upload. 선행 업로드 안내 간소화는 별도 feat/upload-hint-compact 49c507d에 있으며 이 작업은 그 게시물 문구를 덮어쓰지 않는다.
- 다음: 요청 시 미배포 작업과 함께 dev 통합 검증 → prod 승격 → 배포. 현재 커밋만 준비하며 운영 배포 없음. 기존 체크아웃의 미커밋 파일 보존.

## 2026-11-02 스튜디오 파일 업로드 안내 간소화 — 로컬 완료·미배포
- 요청: 크리에이터 파일 업로드 설명에는 허용 파일 유형과 크기만 간략히 표시한다.
- 게시물 작성·수정 공통 `ManagementPages.tsx`와 디자인 시스템의 동일 예시를 `JPG·PNG·WebP 5MB 이하 · MP4·WebM·MOV 300MB 이하`로 변경했다. 기존 accept·용량 상수와 대조했으며 워터마크·알림·개수·길이·해상도 설명은 도움말에서 제거했다. 업로드 최대 개수 카운터, 검증·변환·알림 동작은 유지한다. 실제/목업이 같은 공통 컴포넌트를 사용한다.
- 검증: 기존 `media-upload`·`content-post-preview` 17/17 통과, TypeScript 통과. 문구 변경이므로 신규 테스트·실파일 업로드·전체 E2E·배포는 하지 않았다. 초기 check:docs는 변경한 두 소스와 기존 server/PROGRESS 이력의 증거 만료만 검출했다. 문서/계약 구조 오류 없음. 해당 변경 범위를 검토한 뒤 문서 해시 기록을 갱신했고 최종 check:docs PASS(제품 시험 증명과 구분).
- 기준: origin/prod feef422에서 `feat/upload-hint-compact`, `/Users/ethan/repository/crefans_front-upload-hint`. 기존 체크아웃의 미커밋 변경은 보존했다. 명령·실행 시각·소스 해시·커밋 증거는 `.local/upload-hint-20261102/verification.json`.
- 남은 작업: 운영 반영 요청 시 dev 통합 검증 → prod 승격 → 배포. 추가 정책 결정 없음.

# PROGRESS: crefans_front

## 2026-11-06 23:05 KST 호스팅 제공자·통신판매중개자 고지 — feat/intermediary-notice (prod 승격, 운영 미배포)
- 사용자 결정(/pilot-work): 하단 사업자 정보 + 멤버십 결제 확인창에 넣고 배포. 호스팅 제공자 상호는 사용자가 AWS 청구서로 확인한 `Amazon Web Services Korea LLC`.
- 근거(국가법령정보센터 2026-11-06 확인): 전자상거래법 제10조①·시행령 제11조의4(호스팅서비스 제공자 상호)·시행규칙 제7조(초기 화면 표시), 제20조①·시행규칙 제11조의2(중개자 고지, 청약 절차에서는 당사자 표시와 같거나 큰 글씨), 제20조의2①(미고지 시 연대배상), 제45조④2호·5의3(각 1천만 원 이하 과태료).
- 변경: `lib/content/business.ts` hostingProvider·intermediaryNotice(약관 제1조 문장과 동일), `BusinessInfo.tsx`(PC 사이드바·모바일 하단·랜딩·설정 공통), `PaymentTerms.tsx` seller(판매자: 이름 + 고지, 같은 13px), `MembershipCheckout.tsx`, `useCheckoutModel.ts`(주문 snapshot.creatorId로 `/profiles/{id}` 이름 조회, 실패 시 '이 멤버십을 운영하는 크리에이터'), `CheckoutPage.tsx`. 콩 충전 확인에는 넣지 않음(크레팬스 직접 판매).
- 검증: typecheck·check:layers 0, 신규 `tests/legal-notices.test.cjs` 4건 통과(소스 되돌리면 3건 실패), npm test 544건 중 실패 12건 = origin/prod 기준선과 동일 목록, build 0, `e2e/legal-notices.spec.ts` PC·모바일(iPhone 13) 5 통과·1 생략(PC 랜딩은 하단 숨김), 두 줄 computed font-size 동일·가로 넘침 없음. 증거 `.local/intermediary-notice-20261106/`(로컬).
- 미확인/남은 일: 운영 배포 전. 결제 완료 메일·영수증의 중개자 고지(시행규칙 제11조의2 계약내용 서면)는 이번 범위 밖. 구형 `components/layout/MainLayout.tsx`(app/(main))의 주석 처리된 옛 사업자 정보는 손대지 않음.

## 2026-11-01 크리에이터 게시물 워터마크 — 운영 배포 완료
- 새로 업로드한 크리에이터 게시물 사진·영상만 오른쪽 아래 주소 워터마크 적용. 기존 파일·프로필/배경/멤버십 이미지는 제외. 사진 파생 파일은 긴 변 최대2560px, 원본 보존.
- MediaUpload·스튜디오 목록은 사진 처리 중 파일 요청 대신 상태 표시. 업로드 도움말에 적용 범위 안내.
- 검증: dev에서 npm run check489건(계층·타입 포함), 실제 배포 이미지 변환4건, 배포된 공용 작성 화면 PC·모바일2건 통과. 서버 회귀48건·운영 워커/S3 비공개 시험2건 통과 후 시험 데이터 정리. 실기기 전체 가입·업로드·게시 E2E는 미실시.
- origin/prod → feat/creator-media-watermark → dev 검증 → prod push 완료(front4360c2e, serveread6288). 운영 watermark-20261101 API·worker·front 배포, additive migration 하나 적용, admin/DB/proxy 보존. 현재+직전2 이미지·롤백 유지.
- [검증 증거](../crefans_server/docs/watermark-20261101.json), 사본·로그·캡처 `.local/watermark-deploy-20261101/`.

## 2026-11-01 스튜디오 모바일 메뉴 첫 화면 닫힘 + 약관 시행일 선택 시안
- b8dfd43 → studio-menu-20261101 프론트만 배포(사용자 승인): 모바일 드로어 CSS가 data-mobile(화면 크기 감지 후에만 붙음)을 요구 → 첫 프레임에 메뉴가 열려 보이지 않음. 운영 CSS에 규칙 반영 확인, 검증 studio-navigation 7 pass(되돌리면 2 fail), 전체 487 pass.
- 약관·운영정책·개인정보처리방침 시행일 선택: be8573b → legal-version-20261101 프론트 배포(사용자 '배포'). 기본은 최신 시행일(공지된 개정본 포함, 사용자 최초 지시), 옵션 '(예정)·(현재)' 텍스트 표기, 버전 1개면 표기 없음, 기존 '개정본 보기' 제거. 검증 crefans-common 9 pass(되돌리면 1 fail), 전체 488 pass, 로컬 API+목업과 운영 화면에서 기본 11.30 확인. 이전 기록(시안 단계): 제목 오른쪽 위 셀렉트박스, 최신 시행일(2026.11.30) 기본, '예정·현재'는 뱃지 대신 회색 텍스트(사용자 지시). 시안 .local/legal-version-mock-20261101/. 실제 버전은 약관·운영정책 2개(10.30 현재, 11.30 예정), 개인정보처리방침 1개뿐 — 그 이전 시행본은 코드에 없음. 미결: 기본 선택을 최신(예정본)으로 할지 현재 시행본으로 할지 확인 필요.

## 2026-11-01 밤 전체 배포·스튜디오 개선·푸터 (운영 배포 완료)
- full-sync-20261101(사용자 '다 배포'): API·워커·프론트·관리자를 운영 원본+커밋된 변경으로 교체(레퍼럴 출금 불가, 이벤트 주소 301, 로딩 일괄, 스튜디오 수정, 관리자 소멸 문구). 서버 4·프론트 30·관리자 2 파일, 마이그레이션 없음. 운영 진단 기동 성공, 배포 후 릴리스 태그·주요 경로 200·옛 이벤트 주소 301 확인.
- Caddy www→crefans.com 301: 운영 APP_DOMAIN=beta.crefans.com 확인(충돌 없음), 운영 Caddyfile이 384f5ea 직전본과 해시 일치 확인 후 검증·리로드, www 301·apex/beta/admin/guide 200. 증거 .local/full-sync-deploy-20261101/(caddy-www.sh, caddy-deploy.log).
- 통계 요약 차트(017df46): 서버가 원래 30일 일별 데이터를 보내 모바일에서 숫자·날짜가 겹침(오늘 배포와 무관). 막대 12개 초과 시 막대 위 숫자 숨김(툴팁·접근성 유지), 날짜 MM.DD 7일 간격+마지막.
- 스튜디오 콩(bd6b951): /studio/beans 개요(잔액·출금하기 버튼·세부 내역 접힘·받은 후원/출금 내역 링크·안내 최하단), /withdraw·/tips·/payouts 전용 페이지. 팬 출금 경로는 기존 한 페이지.
- 리포트 탭(eb50f5a): 공용 ChipLink(selected 추가)로 교체, TextLink 밑줄 제거.
- 모바일 글쓰기 미리보기(ca5ca2d): 1000px 이하에서 하단 미리보기 숨김, 저장 버튼 위 테두리 버튼 → 전용 모달.
- 위 4건 studio-polish-20261101, 푸터 2열(91a3914) footer-grid-20261101로 프론트만 교체·확인. 각 커밋 대조 검사(되돌리면 실패)·전체 486 pass·tsc 0.
- 발견(미수정): 스튜디오 셸의 모바일 메뉴가 첫 렌더에서 열림 상태(isMobile 초기값 false → data-open=true)라 실제 기기에서 첫 프레임에 메뉴가 잠깐 보일 수 있음. 테스트 브라우저에서는 열린 채로 남는 경우가 반복됨.

## 2026-11-01 '더 보기' 버튼의 '불러오는 중…'도 지연 로딩 (커밋, 미배포)
- 사용자 지시 '불러오는중…도 지연로딩 해'. 피드·크리에이터 피드·댓글 더 보기: 라벨 유지+비활성, 1초 뒤 inline 스피너(components/ui/DelayedSpinner.tsx의 DelayedInlineSpinner). 커밋은 위 로그 참조.
- 검증: tests/crefans-social.test.cjs 시점 측정(0~999ms 문구 없음, 1000ms 스피너), HEAD로 되돌리면 실패, 전체 479 pass, tsc 0.
- 운영에는 아직 스튜디오·약관·출금·광고·댓글 등의 즉시 '불러오는 중…'이 남아 있음 — 로딩 일괄 커밋 fd3fba7이 미배포이기 때문. 구형 화면(app/(main)/write, MembershipManagementModal, profile/Profile.tsx)의 '...불러오는 중...'은 서비스 경로가 아니어서 손대지 않음.

## 2026-11-01 스튜디오 진입 시 '화면을 불러오지 못했습니다' 순간 노출 수정 (/ux-spinner) — studio-loading-20261101 운영 배포
- 원인: useStudioModel이 로그인 확인 전 loading=false로 바꾼 뒤, 로그인 후 요청 시작 때 true로 돌리지 않아 StudioRouter가 응답 전에 오류 화면을 표시. 커뮤니티 실패는 오류 문구 없음.
- 수정: features/service/useStudioModel.ts 두 곳(로그아웃 상태 loading=true 유지, 커뮤니티 실패 문구). 새 테스트 tests/studio-loading.test.cjs(실제 훅+실제 라우터).
- 검증: 4 pass, 수정 전으로 되돌리면 4 fail(0~2500ms 오류 노출 재현), 전체 478 pass, tsc 0. 증거: .local/ux-spinner-20261101-studio/README.md. 브라우저·운영 캡처는 미확인.
- 커밋 bd5c989. 배포(사용자 승인 '1'): 운영 프론트(video-harden) 원본에 이 수정 4줄만 얹어 프론트만 교체, API·워커·DB·프록시·관리자 유지. 기준선 일치 확인, deploy.sh 'Frontend ready', FRONTEND_IMAGE=crefans-front:studio-loading-20261101, /service/studio·/service/feed 200, 운영 스튜디오 청크에서 로그아웃 분기 loading=true 확인. 이미지 정리(롤백용 video-harden 보호). 증거: .local/studio-loading-deploy-20261101/. 실제 로그인 화면 캡처는 미확인. 커밋된 다른 프론트 변경(레퍼럴 문구·이벤트 주소·로딩 일괄)은 이번 배포에 포함하지 않음.

## 2026-11-01 저녁 /pilot-work 결정 동기화 (커밋 완료·배포 대기)
- 결정(클릭 답): 보상 출금 불가·남은 만큼 회수·일부 환불 전체 회수(약관 명시 예정)·비활성 소멸·상한 초과 종결·내역 고지·부정 문구 완화, 원천징수는 회사가 플랫폼 수수료 안에서 부담, 가이드 틀린3+누락5, SEO 새 주소+301·www→apex, 로딩 일괄 정리, 업로드 상한+감시, 재시도+안내, 오프사이트 백업 나중에, 관리자 수수료 그대로.
- 커밋: 서버 ebb3406(레퍼럴 출금 불가)·46fe73e(관리자 소멸 상태)·b65f083(API 설명 7건·설계 문서)·384f5ea(Caddy www 301), 프론트 d2af2a6(초대 카드·내역)·0c1d481(이벤트 주소 301), 관리자 93f4c28, 가이드 ee0aed7·053ac97. 미커밋 유지: 계약 폴더(docs/contracts 전체가 미추적), 프론트 docs/audit manifest·evidence(다른 세션 변경과 섞임).
- 검증: 서버 referrals+beans+openapi 57 pass(보상 로트 되돌리면 3 fail), 프론트 초대 테스트 5 pass(HEAD 카드면 1 fail), 이벤트 301 테스트(302면 1 fail)·개발 서버 curl 301, Caddy validate(APP_DOMAIN=www면 실패), 가이드 사본 check-guides 링크·앵커 1345(앵커 훼손 대조 검출), 계약 PDF v2.36 7쪽 자동 PASS·전 쪽 육안, check:docs PASS.
- 배포 대기: video-harden-20261101(API·워커·프론트, 이미지 운영 서버 적재·진단 기동 성공, deploy.sh 실행은 승인 필요로 미실행), 레퍼럴·이벤트 주소·Caddy·가이드는 아직 빌드 전.
- 미해결: ① 약관 개정(11-30 시행본은 10-30 공지 완료 — 레퍼럴 조항·원천징수 문구를 여기에 넣을지 별도 개정으로 할지) ② 운영 APP_DOMAIN이 www가 아닌지 배포 전 확인(같으면 Caddy 기동 실패) ③ 가이드 check:guides 소스 잠금 52건 차이(전체 재검토 필요), beans/referral 가이드 매핑 없음 ④ 배포·미커밋 67개(night-work/drift-20261101.md) ⑤ 로딩 규칙 12곳 진행 중.
- 사고: 18:33 서버 docs/platform-api.md를 스크립트 실수로 0바이트로 만듦 → 10/31 사본+codex 기록 1건 재적용으로 복원, 기록 해시 f27e3b36 일치 확인 후 행 추가.
- 19:10 추가: 사용자 결정 '기능 묶음별 커밋'으로 배포·미커밋 67개 정리 → 재측정 결과 세 저장소 모두 0개(남은 운영≠HEAD는 커밋 후 배포 대기분). 서버 2c3e5ae·e6472c9·fd999f0·910bf63·3b56003, 프론트 f81a056~fca06d0(9개)·5f95e58, 관리자 514e53c·4de157b·be481cc. 각 커밋은 배포 사본 SHA-256 일치 확인, 스냅숏 검사: 서버 tsc·build·openapi 11 pass, 프론트 tsc·전체 455 pass, 관리자 tsc·11 pass. 다른 세션의 미배포 테스트(서버 tests/*, platform-categories·new-creators 테스트)는 아직 미커밋.
- 로딩 규칙 12곳(서브에이전트): 프론트 fd3fba7, 관리자 b04aaf7. 스냅숏 474 pass, ApiState 되돌리면 2 fail. 프론트 e2e/advertising 문구는 미실행.
- 약관: 사용자 결정 '별도 개정으로 새로 공지' — 레퍼럴 조항·원천징수 회사 부담 문구를 담은 새 개정본(30일 전 공지)을 준비할 차례. 공지 게시·시행일은 사용자 확인 필요.
- 19:25 video-harden-20261101 운영 배포 완료(사용자 '배포' 승인): API·워커·프론트 교체, 관리자·DB·프록시 유지, 마이그레이션 없음. 배포 직전 기준선 API save-fix·프론트 message-read 일치, 진단 기동 성공. 배포 후 APP_RELEASE=video-harden-20261101, /service/feed·/api/v1/health 200, media status 무인증 401, api healthy, 워커 5분 로그 오류 0건. 이미지 정리 --keep 3(롤백용 save-fix·message-read·ad-form 보호) 로컬·원격 각 3개 삭제. 증거: crefans_front/.local/video-harden-deploy-20261101/. 실제 아이폰 영상 업로드·10분/4K 거부·재시도는 운영에서 직접 시험하지 않음.

## 2026-11-01 15:43 night-work 조사 문서

- 위치: `crefans_front/.local/night-work/2026-11-01-1543.md`(읽기 전용 조사, 코드 변경 없음).
- 상위: ① 변환 중 아이폰 영상이 든 게시물 저장 시 409(studio.service 트랜잭션 재검사가 COMPLETED만 허용, 운영 반영) ② 운영 코드 76개 파일이 git에 없음 ③ 변환이 384MB 워커에서 돌고 감시 없음 ④ 서버 밖 백업 꺼짐 ⑤ 친구 초대 내역·약관·계약 제6조③·회수 알림 정합성과 보상 결함(G1·G3·G7).

## 2026-11-01 메시지 전송됨·읽음 표시 — message-read-20261101 운영 배포(API·프론트)

- 내 메시지 아래 체크 1개+"전송됨", 상대가 읽으면 체크 2개+"읽음"(브랜드 색). 상대 메시지는 표시 없음. 서버 inbox가 내 메시지에 read(read_at 존재)를 붙임.
- 커밋: 프론트 e3f6df5, 서버 a407be3. 검증: 프론트 npm test 451(대조: 읽음 분기 제거 시 실패), 운영 서버 진단 기동 후 배포, 운영 /preview에서 "전송됨" 체크 확인.
- 한계: 실시간 갱신 없음(대화 다시 열기·새로고침 시 읽음 반영). 실제 두 계정 확인 미실시. 증거 `.local/message-read-deploy-20261101/`.

## 2026-11-01 친구 초대 카드 '보상 콩 출금하기'를 받은 보상 행 오른쪽 끝으로 — referral-withdraw-20261101 운영 배포

- ReferralCard의 받은 보상 행(금액 옆, 행 오른쪽 끝)에 버튼을 넣고 카드 아래 별도 버튼은 제거. 모바일·PC에서 행 오른쪽 끝·같은 줄·가로 넘침 없음 확인, 운영 /preview에서 확인.
- 미커밋: ReferralCard·referral.module.css는 다른 세션의 미커밋(배포된) 코드라 이 변경도 커밋하지 않음. 증거 `.local/referral-withdraw-20261101/`, `.local/referral-withdraw-deploy-20261101/`.

## 2026-11-01 친구 초대 내역(A안)·초대 페이지 로딩 규칙 — referral-history-20261101 운영 배포(API·프론트)

- 사용자 결정: 초대 내역 화면은 시안 A(요약 3칸+상태 칩+초대별 행). 가입자 이름은 앞 세 글자+별 10개로 가림.
- 서버 a7637e8: GET /api/v1/me/referral/history(status=joined|waiting|rewarded, page, 20개). 본인 초대만, 마스킹 닉네임·상태·가입일·확정 예정일·지급일·보상 콩만 반환(이메일·회원 ID·결제 정보 없음), 스위치 꺼지면 404. OpenAPI 계약 포함.
- 프론트 2cc2e29: ReferralHistoryPage(로딩 규칙: 이전 목록 유지·1초 뒤 스피너·마지막 요청만 반영), 모델 액션, 목업 데이터. 99fc856: 친구 초대 응답 전 undefined.
- 미커밋(다른 세션 미커밋 코드 위): /beans/referral-history 경로 허용·제목(app/service, app/preview), 두 ServiceRouter 분기, 초대 페이지 "초대 내역 보기" 링크, 초대 페이지 로딩 분기(BeanReferralPage)와 그 테스트, 서버 tests/platform-openapi.test.cjs 개수(185/78/46).
- 검증: 서버 referrals·openapi 21건(대조: 마스킹 제거 시 실패), 프론트 npm test 450(대조: 마지막 요청 검사 제거 시 실패), 모바일 WebKit 목업 화면. 증거 `.local/referral-history-20261101/`, `.local/ux-spinner-referral-20261101/`.
- 배포: 운영 서버에서 진단 기동 확인 후 전환. 운영 확인: 내역 API 비로그인 401, /preview 초대 내역 4행 마스킹, /service/beans/referral-history 200, 초대 페이지 링크 표시. 증거 `.local/referral-history-deploy-20261101/`.
- 남은 일: 처리방침에 "초대한 회원에게 가입자 닉네임 앞 세 글자와 진행 상태를 보여 줌" 고지 필요(현재 처리방침은 집계만 보여 준다고 되어 있을 수 있음, 확인 필요). 운영 레퍼럴 스위치는 꺼져 있어 배포해도 화면은 "이용할 수 없음".

## 2026-11-01 변환 중 영상 표시·목록 이동·로딩 규칙 — video-optimizing-20261101 운영 배포(API·프론트)

- 사용자 요청: 업로드 타일은 썸네일+작은 "영상 최적화 중", 변환 끝나면 사라짐. 변환 중에도 게시·예약 가능, 보는 화면은 "영상 최적화 중". 게시·예약·수정 저장 후 목록 이동(임시저장은 머묾). 목록 사진이 크게 보임(동영상 썸네일 미제한). 메시지 빈 화면을 알림과 같게. /ux-spinner 마이페이지 내 지갑 버튼.
- 커밋: 프론트 8da329d(타일·폴링·보는 화면·목록 이동·목록 56x48), 6d2f5d5(메시지 빈 화면), c5f5884(LoadingSpinner inline), 99fc856(친구 초대 응답 전 undefined). 서버 5f6f92f(게시물에 processing 영상, GET media/:id/status), f4e70c9(OpenAPI 계약 추가).
- 첫 배포 실패·자동 롤백: 새 상태 API가 OpenAPI 계약에 없어 installPlatformOpenApi가 기동 중단. 계약 추가 후 운영 서버에서 진단 컨테이너로 기동 확인한 뒤 재배포 성공. 교훈: 라우트 추가 시 tests/platform-openapi.test.cjs를 반드시 실행.
- 미커밋(배포됨 또는 대기): 내 지갑 버튼 로딩(BeanPages, 다른 세션 미커밋 아이콘 버튼 위) 배포됨, 테스트 tests/bean-wallet-link.test.cjs 미커밋. 친구 초대 페이지 로딩 규칙(BeanReferralPage) 미배포·미커밋. 서버 tests/platform-openapi.test.cjs 개수(184/77/46) 미커밋(HEAD 개수가 이미 낡음).
- 증거: `.local/video-optimizing-deploy-20261101/`, `.local/ux-spinner-wallet-link-20261101/`, `.local/ux-spinner-referral-20261101/`. 친구 초대 내역 시안 5종 `.local/referral-history-drafts-20261101/` 선택 대기(마스킹: 앞 3글자+별 10개).
- 남은 결정: 친구 초대 내역 시안 선택(서버가 지금은 집계만 반환하므로 초대별 목록 API와 처리방침 고지 필요), 친구 초대 페이지 로딩 수정 배포.

## 2026-11-01 아이폰 .mov 업로드 서버 변환 — mov-transcode-20261101 운영 배포(API·워커·프론트)

- 사용자 제보: 아이폰에서 동영상 선택 시 "JPG·PNG·WebP·MP4·WebM 파일만 지원" 오류(아이폰은 QuickTime .mov, 주로 HEVC). 사용자 결정: 서버에서 MP4로 변환.
- 서버 c7aee2e: 업로드가 video/quicktime(또는 .mov octet-stream, QuickTime 아톰 검사)을 받아 원본을 `MEDIA_ROOT/<id>.source`에 두고 PROCESSING. 워커 별도 루프(15초)가 한 번에 하나씩 ffmpeg로 H.264/AAC MP4(긴 변 1280, 메타데이터 제거, faststart, nice·1스레드) 변환 후 S3 `platform/<id>` 저장, COMPLETED. 실패는 FAILED, 원본은 끝나면 삭제. 게시물 저장은 변환 중 영상 허용, 게시물에는 COMPLETED만 표시. API 이미지에 ffmpeg 설치.
- 프론트 938a813: accept에 video/quicktime·.mov, 타일 "동영상 변환 중"/"변환 실패", 팬 미리보기에서 제외.
- 검증: 서버 tests/platform-video-transcode.test.cjs 3건(대조 2종 실패), 기존 media·studio·jobs 회귀 통과, Docker와 운영 워커 컨테이너에서 HEVC .mov → H.264 720p 실제 변환·위치 태그 제거 확인. 프론트 npm test 442.
- 미확인: 실제 아이폰 업로드부터 게시·재생까지(사용자 실기기 시험 필요), 긴 4K 영상의 변환 시간과 서버 부하(2코어). 증거 `.local/mov-transcode-deploy-20261101/`.

## 2026-11-01 글쓰기 화면 다듬기·후원 정렬 — editor-polish-20261101 운영 배포

- 커밋: 657bdef(저장 전 새 글 임시저장 뱃지 숨김, 입력 안내 '제목을 입력하세요'/'내용을 입력하세요'), 1539f44(미디어 입력 제목 '파일 업로드'), 8cecf9b(후원 `.postTip` align-items:center; 미리보기에서 비활성 span일 때 숫자가 약 4px 위).
- 미커밋(배포됨): 예약 박스 배경 제거, 박스 하단 안내 문구 삭제, 예약 시각이 있으면 주 버튼이 '예약하기'로 바뀌고 예약 저장(별도 예약하기 버튼 제거, 예약 사용만 켜고 시각이 없으면 주 버튼 비활성). 예약 토글 코드 자체가 다른 세션의 미커밋 작업이라 함께 커밋하지 않음. 관련 테스트(`tests/crefans-studio-management.test.cjs`)도 미커밋.
- 검증: npm test 440, tsc, 대조(버튼 저장 상태·라벨 되돌리면 실패), 운영 /preview 모바일 WebKit에서 뱃지 0·안내 문구·'파일 업로드'·배경 투명·시각 입력 시 '예약하기' 확인. 증거 `.local/editor-polish-deploy-20261101/`.
- 업로드 영역 심플 시안 5개(`.local/upload-drafts-20261101/upload-drafts.png`) 중 사용자가 B(회색 버튼 한 줄) 선택. 6db00ab: 버튼 맨 위·안내 '이미지 5MB · 동영상 300MB · 최대 10개'·작은 썸네일(72~88px), '끌어서 순서 변경' 문구 제거(드래그 정렬 기능은 유지). 운영 `upload-b-20261101` 배포, 운영 /preview 모바일 확인.

## 2026-11-01 아이폰 동영상 미리보기 첫 프레임 — video-frame-20261101 운영 배포 (메인 ba125ac, 브랜치 feat/video-upload-first-frame ff30831 미푸시)

- 작업 폴더 `/Users/ethan/repository/crefans_front-video-thumb`(origin/prod 기준 worktree), 커밋 ff30831. `MediaVideo` `firstFrame`(src#t=0.001)을 업로드 타일·피드·넓게 보기·스튜디오 목록에 적용.
- .mov는 프론트 accept와 서버 허용 목록(`video/mp4`,`video/webm`)에서 거부되므로 서버 썸네일 단계는 해당 없음. 서버에 썸네일 생성 API 없음(백엔드 필요 시 별도 결정).
- 메인 ba125ac(MediaOverlay 포함 5곳)을 직전 운영(og-simple) 소스에 얹어 배포. 운영 번들에 #t=0.001 포함 확인, 운영 피드에 비로그인 동영상 게시물이 없어 실영상 화면은 미확인. 아이폰 실기기 미확인. 증거 `.local/video-frame-deploy-20261101/`, worktree `.local/video-first-frame-20261101/README.md`.

## 2026-11-01 공개 페이지 검색 노출·공유 미리보기(OG) — seo-og-20261101 운영 배포

- 사용자 결정(클릭형): 공개 페이지만 색인 / 크리에이터별 동적 미리보기 / 공개 게시물은 본문 사용 / 대표 문구 '크레팬스 crefans - 크리에이터 멤버십·후원 플랫폼'.
- 구현(f4ce014): `lib/seo/site.ts`(사이트 상수·`shareMetadata`·비로그인 `publicApi`), `lib/seo/service-metadata.ts`(화면별 메타·JSON-LD), `app/robots.ts`, `app/sitemap.ts`(검색 허용 크리에이터 포함, 요청 시 생성), 루트 `metadataBase`·OG·트위터 카드, 대표 이미지 `public/og/crefans-og.png`(원본 `scripts/og/`, `node scripts/render-og.cjs`).
- 색인: 홈(feed)·탐색·크리에이터·멤버십·공개 게시물·이벤트·이용안내·약관·공지·고객센터. 그 외(지갑·설정·메시지·결제·팬 프로필·로그인 등)는 noindex. 검색 비허용(`searchable=false`)·팬 프로필·없는 프로필은 noindex. 게시물은 비로그인 `canAccess=true`일 때만 본문·이미지, 잠긴(유료·성인·숨김) 게시물은 크리에이터 정보만·noindex.
- Next 15.5는 동적 메타를 스트리밍하므로 `next.config.js` `htmlLimitedBots`에 카카오톡·다음·네이버·라인·텔레그램·밴드 스크래퍼 추가.
- 검증: npm test 437 통과, tsc 0, 대조(잠금 판정 제거·robots `/service/me` 접두어 오류 시 실패), 로컬 가짜 API 카카오 UA 추출, 운영 카카오/구글 UA 메타·robots.txt·sitemap(15)·og.png 200. 증거 `.local/seo-og-deploy-20261101/`.
- 사용자 조치 필요: 네이버 서치어드바이저·구글 서치콘솔 사이트 등록과 sitemap 제출(소유 확인 코드는 사용자 계정에서 발급), 이미 카톡에 공유된 링크는 카카오 공유 디버거에서 캐시 초기화.
- 남은 일: 이벤트 URL id에 `beta-` 접두어가 남아 sitemap에 노출됨(주소 변경 여부 결정 필요). `npm run check:docs`는 기존 레퍼럴·프로필 사진 API 설명 누락으로 실패(이번 변경과 무관, 미해결).

## 2026-11-01 지갑·화면 전환·탐색 로딩 규칙(/ux-spinner)과 탐색 카드 빈 배경 — card-wallet / explore-spinner 배포

- 커밋: 2eeedee(탐색 카드 배경 사진, 없으면 연회색+흰 로고), e28ad9b(지갑 잔액 1초 지연 스피너), a0062e0(ServiceRouter 화면 전환 문구 → 지연 스피너; 사용자 제보: 모바일 하단 탭마다 '불러오는 중…'), fcc3a19(탐색 '크리에이터를 불러오는 중…' → 지연 스피너).
- 운영 프론트 `card-wallet-20261101` → `explore-spinner-20261101`: 직전 운영 소스에 위 변경만 적용. 운영 모바일 확인: 탐색 진입 시 문구 없음, '크레팬스' 카드 연회색+로고.
- 측정·대조: `.local/ux-spinner-20261101/`(지갑 5경우, 하단 탭·탐색 빠른/2.5초, 수정 전 코드 대조).
- 남은 일: StudioRouter·BeanWithdrawContainer·CommonPages·BeanChargePage의 '불러오는 중…' 문구는 범위 밖.

## 2026-11-01 레퍼럴 디자인 폴리싱·복사 하단 스낵바 (로컬 완료·미배포)
- 요청/합격 기준: 팬 친구 초대와 콘솔 레퍼럴 관리가 각 서비스의 기존 톤앤매너를 따르며, 복사 성공은 본문 이동 없이 하단 스낵바로 표시한다. PC·모바일 레이아웃과 실패·반복 복사를 검증하고 기존 정책·권한·API를 유지한다.
- 구현: 기존 콩 이미지·연한 초록 보상 영역, 링크 복사 아이콘/44px 버튼, 분리된 세 가지 참여 지표, 안내 간격을 적용. holdDays는 응답값을 표시한다. 공통 SnackbarProvider/Toast를 재사용하여 복사 완료를4초 표시하며 오류는 링크 옆에 유지. 카탈로그에 참여 있음/없음 예시 추가.
- 검증: npm run check 통과(레이어·TypeScript·단위430/430). 별도 loopback 개발 서버에서 Playwright PC Chromium/iPhone13 WebKit 2/2 PASS. 클립보드 성공/거부 대역, 재복사·자동/수동 닫기, 링크 내용·가로 넘침 및 본문 높이 불변 확인. 화면 캡처 육안 점검. 물리 iPhone·OS 클립보드 및 실운영/실공급사 검증 아님.
- 최초 실패/보완: 관리자 기존 테스트가 모바일 메뉴를 열지 않았고 Next route-announcer까지 alert로 선택해 실패. 검증 selector를 보정 후 재통과. 캡처 전 스낵바 opacity=1 대기 추가, 모바일 표 이메일 줄바꿈 보완 후 최종 재검증. 제품의 결제/보상/계정 정책 변경 없음.
- 증거: `.local/referral-polish-20261101/verification.json`에 HEAD·미커밋 상태·변경 파일 SHA256·명령/시각/종료코드·캡처 위치. before/원본, ui-first 및 results-first 실패 증거, check-final/ui-final 최종 로그 보존. AGENTS의 공통 스낵바 규약 유지. 기존 타 작업 변경을 보존했고 커밋/푸시/운영 배포 없음.
- 다음: 운영 반영 요청 시 최신 운영 소스·이미지 기준을 확인해 해당 변경만 배포. 미결정 정책 없음. 프론트 docs:record/check:docs는 기존 server/docs/referral-design-20261101.md 미분류, 레퍼럴4개·프로필 사진1개 API 설명 누락 및 생성 계약 만료로 실패했다. UI 수정 범위 밖의 기존 계약 문서를 임의 갱신하지 않았으며 문서 현행화 작업이 남았다. 상세는 같은 증거 폴더 docs-checks.json.

## 2026-10-31 20:49 KST 자기 팔로우·로그인 필요 공통 모달 복구 및 운영 배포
- 요구/합격 조건: 자기 팔로우 오류가 페이지 맨 위 텍스트·다시 불러오기 버튼으로 출력되는 문제를 없애고 기존 공통 Dialog 디자인으로 표시한다. 비로그인 팔로우·좋아요·저장은 로그인/나중에 안내, 만료 세션도 로그인 이동과 원래 화면 복귀를 지원한다. 기존 정상 팔로우·해제와 페이지 위치를 유지한다.
- 원인/변경: useServiceModel.toggle이 거절 응답을 조회 오류용 전역 error에 넣고 ServiceRouter가 이를 임시 div로 출력했다. 동작 안내 actionNotice를 구분하고 같은 Dialog/DialogActions/Action을 재사용했다. 조회 오류도 닫기/다시 불러오기 모달로 표시한다. 비로그인 토글은 쓰기 요청을 보내지 않고, 지난 화면의 늦은 응답을 무시한다. 경로가 바뀐 첫 렌더는 loadedPath로 초기 조회 완료 전까지 표시를 보류하여 이전 signedIn 상태로 로그인 화면에서 튕기던 현상을 수정했다. 서버 거절·권한 규칙 및 공통 모달 CSS는 변경하지 않았다.
- 로컬 검증: npm run check(레이어·TypeScript·단위430/430) PASS. 격리 DB·실제 API E2E Desktop Chromium/iPhone13 WebKit 6/6 PASS: 실제 SELF_FOLLOW400, 페이지 위치 유지, 제목 포커스, 확인/ESC 닫기, 정상 팔로우·해제, 비로그인3동작 쓰기0회, 로그인 후 요청 화면 복귀, 실제 세션 만료401 안내. 브라우저 오류0, 물리 iPhone은 미검증. 캡처는 모달 애니메이션 종료 후 육안 확인했다.
- 최초 실패/조치: 새 단위검사의 document 복원 순서 오류는 unmount 후 복원으로 수정했다. E2E에서 만료 세션의 이전 로그인 상태로 돌아가던 제품 문제는 loadedPath로 수정했다. 로그인 폼을 닫히는 native dialog의 inert 해제 전 채우던 자동화는 dialog[open] 제거를 기다리도록 보정했다. 모달 등장 중 찍힌 첫 캡처를 보존하고 애니메이션 종료 후 재촬영했다. 최종 E2E 재검사도6/6 통과했다.
- 배포: crefans-front:action-dialog-20261031, 2026-10-31 20:49:36 KST. profile-round 운영 스냅샷704파일 중 런타임2파일만 변경, amd64 이미지 빌드·내부 SHA·전송 체크섬 대조 후 frontend만 교체했다. 배포 직전6컨테이너 ID 재대조, API/worker/admin/DB/proxy 유지·마이그레이션 없음·재시작0/OOM없음·health/화면200. 이전 배포 복구 설정과 이미지를 보존했다.
- 운영 검증: PC·iPhone13 WebKit 에뮬레이션2/2 PASS. 공식 프로필의 비로그인 팔로우→로그인 모달(쓰기0회), 승인된 합성 계정 로그인→원래 프로필 복귀, 해당 계정 공개 회원 프로필의 실제 SELF_FOLLOW400→공통 모달·확인/ESC·위치 유지 확인. 운영 데이터의 성공한 팔로우 변경/콘텐츠/금융 쓰기0회. 테스트 계정은 크리에이터 전환 전이므로 첫 ownCreatorIds 기대를 일반 회원 프로필로 수정했다. WebKit에서 로그인 직후 강제 탐색으로 진행 중 요청을 중단한 최초 기록도 보존했고, 화면 로딩 완료 후 같은 검증을 다시 실행하여 페이지 오류0을 확인했다. 실제 크리에이터 자기 팔로우는 로컬 격리 DB로 검증한 범위다.
- 증거: .local/action-dialog-20261031/의 before·check-final-run/log·첫 실패 및 최종 E2E JSON/log/캡처·verification.json; .local/action-dialog-deploy-20261031/의 source-delta/manifest·builds·source-freeze·deployment-command·runtime-after·production-browser(최초 실패 포함)·운영 PC/모바일 캡처·retention JSON. HEAD553540e 위 미커밋 변경이며 기존 다른 작업을 보존했고 커밋/푸시하지 않았다. AGENTS·docs/preview-pages의 오류 모달/경로 상태 설명을 갱신했다. 문서 snapshot은 제품 통과 증거로 취급하지 않는다.

## 2026-10-31 19:27 KST 프로필 지갑·설정 버튼 3번 라운드 아이콘 적용·운영 배포
- 사용자 결정: 앞서 제안한 5종 중 3번을 선택했다. 이전 로그의 미선택/미적용 상태는 이 배포로 해소됐다. 합격 조건은 흰색 지갑 pill에 콩 아이콘+사용 가능 잔액만 표시, 오른쪽 설정은 원형 아이콘만 표시, PC·모바일 모두44px 클릭 영역과 기존 이동·잔액 조회 유지다.
- 변경: AccountPages의 설정 링크를 접근성 이름 ‘설정’인 원형 버튼으로 표시, BeanPages의 지갑 링크에 기존 콩 이미지20px와 잔액을 표시한다. 조회 전에는 ‘내 지갑’으로 안내하고 사용 가능 잔액의 기존 계산/마운트당1회 조회를 유지했다. creator.module.css에44px 높이/원형44×44px,18px 설정 아이콘, 흰 배경·얕은 그림자·키보드 focus를 적용했다. 목업과 실서비스가 같은 표시 컴포넌트를 쓴다. 결제/후원/권한/서버 변경 없음.
- 로컬 검증: npm run check(레이어·TypeScript·단위429/429) PASS. 첫 검사1건은 ‘설정’이 눈에 보이는 텍스트라는 기존 선택자를 접근성 이름 기준으로 바꾼 후 통과, 실패 로그 보존. 브라우저 PC Chromium1280px·iPhone13 WebKit390px·좁은320px 3/3 PASS: 이미지 로딩, 잔액 표시, 흰 배경/테두리0, 버튼44px, 아이콘18px, 넘침 없음, 지갑·설정 페이지 이동. 수집된 페이지 오류0, 물리 iPhone은 미검증.
- 운영 배포: crefans-front:profile-round-20261031, 2026-10-31 19:27:39 KST 완료. 직전 studio-polish 운영 스냅샷에 위 런타임3파일만 반영,704파일 immutable manifest·amd64 이미지 내부 SHA 대조 후 배포. frontend만 교체, API/worker/admin/DB/proxy 컨테이너 유지, 마이그레이션 없음, health/관련 화면200·재시작0·OOM없음. 현재와 직전2개 프론트 이미지를 보존하고 오래된 handle-sync 프론트 태그만 로컬·운영에서 정리했다.
- 운영 확인: PC·모바일 각각 /preview/me 및 승인된 합성 팬 계정의 /service/me 총4조합 PASS. 실제 잔액0콩/목업2,600콩, 버튼 치수·이미지·페이지 이동 확인, 폰트 loaded·가로 넘침/수집 페이지 오류0. 운영 프로필 저장·결제0회. 운영 캡처를 육안 확인했다.
- 증거: .local/profile-round-20261031/의 before·check-final-run/check-final.log·local-browser/production-browser JSON·PC/모바일 캡처·verification.json, .local/profile-round-deploy-20261031/의 소스 manifest/delta·빌드/전송/배포·runtime-after·retention JSON. HEAD553540e 위 미커밋 변경이며 기존 다른 작업 보존, 이 작업 커밋/푸시 없음. docs/preview-pages.md의 프로필 설명을 갱신하고 docs:record/check:docs 결과를 증거에 남긴다. 기존 AGENTS 규약을 계속 적용하며 새 정책·미결정 사항은 없다.

## 2026-10-31 스튜디오 예약 UI·아바타·이미지 로고·핸들 확인 배치 운영 배포
- 요청/합격 조건: 예약 사용 스위치로 게시 시각을 활성/비활성화하고 값 지우기·재입력을 지원한다. 저장된 예약은 명시적 임시저장 성공 시에만 취소한다. 대시보드 인사 왼쪽 아바타, 콘솔 톤의 symbol+studio 이미지 로고, 핸들 인풋 바깥 오른쪽의 중복 확인 버튼을 PC·모바일에 적용한다. 프로필 지갑/설정 버튼은 5종 실제 화면 시안을 먼저 제안한다.
- 구현: ManagementPages의 scheduleEnabled와 공통 Toggle/Field.clearable을 사용, 끄면 편집 값 초기화·비활성화하고 예약 제출을 차단한다. 기존 예약 취소는 status=draft/scheduledAt=null 저장 성공 후 확정하며 날짜는 기기 시간대에서 기존 ISO 변환을 사용한다. OverviewPages 인사는 Avatar44px+MarqueeText로 묶었다. 공통 Field.action은 테두리 있는 입력과 같은 행의 외부 버튼이며 AccountPages와 카탈로그에 적용했다. API/DB/권한 정책 변경 없음.
- 로고: 운영 콘솔 console-logo.png를 참조해 built-in image_gen으로 studio 워드마크를 생성했다. 원본 alpha 이미지는 투명 여백 trim/840×170 리사이즈 후 public/brand/studio-logo-v1.png로 저장, 정확한 프롬프트·참조·원본·후처리는 studio-logo-v1.generation.json에 기록했다. StudioShell의 브랜드 링크는 스튜디오 대시보드로 연결된다.
- 검증: npm run check 레이어·TypeScript·단위429/429 PASS. 격리 DB E2E PC Chromium/iPhone13 WebKit 4/4 PASS: 로고·아바타·외부 버튼 배치·실제 중복 조회, 예약 값 지우기·off/on 초기화·예약 저장·다시 열어 명시적 임시저장 취소·재조회 확인. 실제 iPhone은 미검증. 첫 단위2건은 기존 첫 switch 선택자를 댓글 허용 기준으로 수정하고 CSS mock에 의존한 구조 검사를 실제 노드 형제로 보정했다. 첫 E2E2건은 이미지 없는 테스트 크리에이터의 정상 fallback 아바타를 기대하도록 수정했다. 실패 기록도 보존한다.
- 배포: crefans-front:studio-polish-20261031, 2026-10-31 19:13:06 KST 완료. 직전 handle-check 운영 스냅샷에 런타임13파일만 반영, immutable manifest704파일·이미지 내부 SHA 일치 및 amd64 빌드 PASS. 배포 직전 운영 기준선 재대조, frontend만 교체하고 API/worker/admin/DB/proxy ID 유지, 마이그레이션 없음. health·관련 페이지·로고200, 재시작0/OOM없음. 직전 복구 설정/이미지 보존. 로컬·운영 이미지 keep3 정리로 오래된 front:new-creators 태그1개씩 제거, 오류0.
- 운영 확인: PC·모바일 모두 PASS. 운영 호스트의 공통 preview 스튜디오에서 로고·아바타·예약 편집 UI를 확인하고, 승인된 합성 팬 계정의 실제 설정에서 외부 중복 확인 버튼과 중복 거부를 검증했다. 운영 콘텐츠/프로필 저장0회이며 실제 예약 저장·취소는 격리 DB 검증 범위다. 수집 브라우저 오류0. 최초 모바일 캡처는 웹폰트 대기로 timeout, 재검사에서 전체 폰트 대기만 비활성화하고 별도로 font status loaded/Pretendard ready를 확인했다. 운영 예약 worker 실행 검증으로 확대하지 않는다.
- 프로필 버튼 시안: output/design/studio-polish-20261031/comparison.html 및 comparison.png, profile-controls-1~5.png. 실제 프로필 화면을 바탕으로 화이트 아웃라인/차콜 글라스/라운드 아이콘/소프트 스퀘어/라일락 포인트를 비교하며 최소44px 조작영역을 유지한다. 사용자 선택 질문을 보냈고 아직 미선택이므로 이 디자인은 미적용·미배포다.
- 증거: .local/studio-polish-20261031/의 before·check-final2.log·e2e-final.log·results·verification.json, .local/studio-polish-deploy-20261031/의 source-delta/manifests·builds·source-freeze·deployment-command·runtime-after·production-browser·운영 캡처·retention JSON. front HEAD553540e 위 미커밋 변경이며 기존 다른 세션 변경을 보존했다. 커밋/푸시는 하지 않았다. AGENTS에 예약 취소 확정 시점을 기록했고 디자인/화면 문서를 갱신했다. docs:record/check:docs 결과는 verification.json에 기록하며 문서 스냅샷을 제품 테스트 증거로 간주하지 않는다.

## 2026-10-31 18:55 KST 프로필 핸들 중복 확인·설정 하단 스튜디오 링크 운영 배포
- 요청/합격 조건: 프로필 수정에서 핸들 사용 가능 여부를 확인하고, 변경한 핸들은 최신 확인 성공 후에만 저장한다. 중복·잘못된 형식·요청 실패·늦은 응답·저장 직전 선점은 거부한다. 설정 하단에서 PC·모바일 모두 스튜디오로 이동한다. 앞선 사용자명/활동명/소개 우선순위 툴팁도 함께 배포한다.
- 구현: 인증된 GET /api/v1/me/handle-availability?handle=..., private/no-store, 본인 제외 회원 핸들과 크리에이터 주소를 함께 조회하며 타인 정보는 반환하지 않는다. 저장 시 재확인 및 DB 고유 제약을 유지하고 실제 Prisma P2002 충돌을 HANDLE_TAKEN으로 변환한다. 스키마/마이그레이션 변경 없음. 프론트는 공통 Field에 중복 확인 버튼·상태 문구, 입력/재진입 시 확인 무효화·늦은 응답 무시, 실패 재시도, 변경 없는 기존 핸들 호환을 적용했다. 하단 링크는 현재 basePath의 /studio를 사용한다.
- 호환 보완: 현행 핸들 형식(소문자·숫자·밑줄3~24자)과 다른 기존 핸들은 그대로 두고 이름·소개를 수정할 수 있다. 바꾸는 경우에만 새 형식과 중복 확인을 요구한다. 목업은 fixture 중복만 확인하며 실서비스 API 성공으로 간주하지 않는다.
- 근거 조사(2026-10-31): Prisma6 공식 API https://www.prisma.io/docs/orm/v6/reference/prisma-client-reference 및 예외 처리 https://docs.prisma.io/docs/orm/prisma-client/debugging-and-troubleshooting/handling-exceptions-and-errors . 조회 결과는 예약이 아니므로 최종 저장의 unique/P2002 처리를 유지한다는 기술적 판단이다.
- 로컬 검증: server npm run build PASS, handle-unify5건+OpenAPI11건 총16/16 PASS. front npm run check(레이어·TS·단위426/426) PASS. 격리 DB E2E PC Chromium/iPhone13 WebKit 총4/4 PASS(툴팁2·중복확인/실제 저장/공개 주소/스튜디오 이동2). 저장 전 다른 계정 선점409, 인증 없음401, 유효하지 않은 핸들400, 본인 핸들 허용, 응답 불일치/지연/오류·입력 변경 무효화 포함. 실제 iPhone은 검사하지 않았다.
- 최초 실패/조치: 새 링크와 API 때문에 예전 링크 목록/177→178·73→74 OpenAPI 기대값 갱신. E2E가 기존 형식 핸들의 저장 비활성화를 발견해 제품 호환 수정 및 단위 회귀 추가. 로그인 effect 이동 대기, 운영 goto/waitForURL의 전체 load 대기를 DOM 및 실제 UI 표시 대기로 바꿔 재실행했다. 실패 로그도 보존했다.
- 배포: handle-check-20261031, 2026-10-31 18:52:36 KST 완료. 직전 실제 운영 handle-sync-20261031 소스에서 front10·server3파일만 반영, immutable source manifest·이미지 내부 파일 SHA-256·amd64 확인 후 배포 직전 6컨테이너 ID/image 기준선 대조. API/worker/frontend 교체, admin/DB/proxy 동일 ID 유지, 재시작0·OOM없음, health/페이지200·비로그인 중복조회401. env 변경은 API_IMAGE/FRONTEND_IMAGE/APP_RELEASE만, 자동 복구 스크립트·직전 이미지 보존.
- 운영 검증: 승인된 합성 팬 테스트 계정으로 crefans.com PC Chromium·iPhone13 WebKit 각각 기능 시나리오 PASS. 중복 핸들 거부·사용 가능 표시·재입력 시 저장 비활성·기존값 불변·툴팁·스튜디오 이동 확인. 운영 프로필 저장0회, 로컬에서만 실제 변경 검증. WebKit에서 요청 범위 밖 explore/messages의 Next RSC 사전 로딩 access-control 오류2건 관찰, 기능 검증과 분리해 그대로 기록했으며 원인은 미확정이다. 전체 사이트 오류0 주장 아님.
- 증거: 프론트 .local/handle-check-20261031/ (before, 최종 테스트 로그, results 캡처, verification.json), .local/handle-check-deploy-20261031/ (source-delta/manifests, builds, source-freeze, images, deployment-command, runtime-after, production-browser 및 PC·모바일 캡처, retention JSON). 프론트553540e·서버ba8df97 위 미커밋 변경이며 다른 세션 파일 보존, 이 작업의 커밋/푸시 없음. 문서 계약과 의미 설명을 갱신한 뒤 docs:record/check:docs 결과를 verification.json에 기록한다. 기록 갱신은 제품 테스트를 대체하지 않는다.

## 2026-10-31 18:36 KST 프로필 사용자명·크리에이터 활동명·핸들 구분과 소개 우선순위 툴팁 (미배포)
- 요청/합격 조건: 일반 회원과 크리에이터 이름·소개 입력란에 공개 프로필 표시 우선순위를 안내하고 고유 @주소는 핸들로 통일한다. 기존 값 저장·표시 우선순위는 유지하며 PC·모바일에서 공통 툴팁을 사용할 수 있어야 한다.
- 근거: server `src/platform/service.ts` publicProfile은 Creator.display_name/bio/about 우선, 없으면 Member.nickname/UserProfile.bio로 대체한다. 일반 프로필 수정은 원래 회원 값, 스튜디오는 Creator 값을 편집한다. 서버 로직·DB 변경 없음.
- 변경: `AccountPages` 프로필 수정에 사용자명(전환 전 표시)·소개(크리에이터 우선) 툴팁, `OverviewPages` 전환·설정에 크리에이터 활동명/소개/소개 글 툴팁과 읽기 전용 핸들. 구독자 검색 placeholder도 사용자명/핸들로 구분. 공통 Field/TextAreaField의 선택 tooltip 속성으로 기존 InfoTooltip을 재사용하며 버튼은 label 밖에 둔다. 카탈로그·디자인 문서·화면 설명 및 기존 테스트의 이름 선택자만 갱신했다. 가입 화면의 닉네임은 이번 프로필 수정 범위 밖이다.
- 검증: npm run check(레이어·TS·단위423/423) PASS. 기존 handle-studio E2E 2/2(격리 DB·PC: 스튜디오 진입, 잘못된 핸들 거부→정상 저장→공개/스튜디오 동기화) PASS. 목업 UI PC Chromium·iPhone13 WebKit 2/2 PASS: 프로필 수정/전환/설정 툴팁 6개씩, Escape가 부모 모달을 닫지 않음, 입력 접근 이름, 읽기 전용 핸들, 가로 넘침 없음·페이지 오류0. PC·모바일 캡처 4장 육안 확인. 실제 iPhone·운영은 미검증.
- 최초 실패: 단위 테스트의 기존 닉네임 선택자1건을 사용자명으로 수정 후 전체 PASS. E2E 임시 백업 폴더 수집 오류를 제외 설정으로 수정, 이후 필수표시 별표가 포함된 getByLabel exact 선택자2건을 textbox 접근 이름으로 고쳐 UI만 재실행 PASS. 제품 코드로 실패를 숨기지 않았다.
- 문서: check:docs에서 직전 핸들 통합 migration의 계약 목록 누락을 발견, 실제 migration과 차이가 이 한 줄뿐임을 확인해 docs:contracts 갱신. 상세 문서 검사 결과는 증거 JSON/로그에 기록한다.
- 증거: `.local/profile-field-guidance-20261031/` before·check-final.log·e2e-final.log(기존2건 PASS)·e2e-ui-final.log(UI2건 PASS)·results 캡처·verification.json. 기존 미커밋 변경 보존, 이번 작업 커밋·푸시·운영 배포 없음.

## 2026-10-31 18:25 KST 사용자 이름 단일화·스튜디오 깜빡임·대시보드 문구 — handle-sync-20261031 운영 배포, 프로필 사진 수정 시안
- 요청: ①공식 계정(khpark@gmail.com) 전환 후 핸들이 예전 회원 핸들로 고정되고 프로필 주소는 따로 받음 → 하나로, 프로필 수정에서 변경, 전환 시 별도 설정 없음 ②'로그인이 필요해요' 깜빡임 ③대시보드 '반가워요' 아래 설명 삭제 ④프로필 페이지에서 배경·프로필 사진 수정(시안 먼저).
- 원인: members.preferred_username(가입 시 임의, 수정 불가)과 creators.handle(전환·스튜디오에서 입력)이 별도. 깜빡임은 StudioRouter가 회원 정보 로딩 전에 signedIn(빈 기본값 false)을 먼저 검사.
- 변경: server ba8df97(PUT /me/profile handle, 크리에이터 주소 동기화, HANDLE_TAKEN/INVALID_HANDLE, 스튜디오 저장은 사용자 이름 사용, 마이그레이션 20261031180000_unify_handles: 직접 정한 크리에이터 주소를 사용자 이름으로(중복 제외) 후 모든 크리에이터 주소 일치), front 553540e(설정 > 프로필 수정의 사용자 이름 편집, 전환·스튜디오 '프로필 주소' 읽기 전용, StudioRouter 로딩 우선, 대시보드 설명 삭제, e2e/handle-studio, qa-journey 갱신).
- 검증: server platform-handle-unify 3/3(주소 동기화 제거 대조 FAIL), openapi 11/11, legal 11/11, 스테이징 스냅숏 tsc 0. front tsc 0, unit 423/423, e2e handle-studio 2/2(로딩 순서 되돌리면 깜빡임 검사 FAIL), 관련 E2E 38 통과.
- 배포(`crefans_front/.local/handle-sync-deploy-20261031/`): 폴더 생성 전 운영 확인 결과 다른 세션 배포로 API/front=new-creators-20261031, admin=financial-tooltip-20261031 → 이를 기준으로 사용. new-creators가 service.ts·openapi-contract.ts를 바꿨으므로 운영본에 제 수정분만 patch(충돌 없음), 나머지 front 5파일은 운영본=수정 전 커밋 대조 후 교체. ship 직전 운영 태그=기준 확인(BASELINE OK). 마이그레이션 적용(deploy.sh가 직전 DB 백업). 18:22 KST 완료. 운영 확인: 크리에이터 목록 '관악구 실시간 @crefans' 주소로 프로필 조회 성공, newCreators 필드 유지, health·스튜디오·콘솔 200. 이미지 정리 keep 3+new-creators·financial-tooltip 보호.
- 미검증: 공식 계정으로 로그인한 상태의 설정 화면·스튜디오(운영 계정 필요).
- 시안(미구현·미배포): `crefans_front/.local/profile-photo-mock-20261031/` 4장. 내 프로필 배경 오른쪽 아래 '배경 사진 변경', 프로필 사진 카메라 배지, '프로필 사진 변경' 창(PC 가운데·모바일 하단 시트, 프로필 원형·배경 3:1 미리보기, 사진 선택·삭제, JPG·PNG·WEBP 5MB(서버 이미지 제한과 동일), 저장 시 크리에이터 프로필에도 같은 사진). 현재 서버·스튜디오 모두 프로필·배경 업로드 API 없음 → 구현 시 서버 저장 API·스튜디오 반영 필요.

## 2026-10-31 17:39 KST 검색 신규 크리에이터 섹션·새싹 아이콘 운영 배포
- 요청/기준: 팬 검색의 목업·실서비스에 신규 크리에이터 섹션과 이미지젠 새싹을 추가한다. 기존 주목할 섹션 아래/전체 목록 위, 같은 CreatorCard·프로필 링크·팔로우를 재사용한다. 기준은 크리에이터 등록일 최신6명(기간 제한 없음); 검색어·분야·공개 조건을 적용한다.
- 구현: `ExplorePage` 공통 표시, `useDirectoryModel.newCreators`에 첫 검색 응답 저장 및 페이지 추가 때 유지/이전 검색 응답 무시. 목업은 fixtures의 newCreatorIds로 지우·모카·시온 주입, 실서비스에 대체 샘플을 섞지 않는다. 녹색 라운드 그라데이션 새싹을 built-in image_gen으로 제작, 제목 왼쪽22px. 원본 `public/brand/new-creators-sprout-v1.png`(1254px/alpha), 프롬프트·원본 경로는 같은 이름 `.generation.json`에 저장했다.
- 검증: npm run check(레이어·TS·단위423) PASS. 신규 E2E PC/Pixel7 4/4 PASS: 목업/실서비스 API 대역의 아이콘·카드·필터·프로필 링크·더 보기 유지·빈 결과·가로 넘침/페이지 오류 확인. 서버 실제 HTTP·격리 DB 신규3+OpenAPI11 PASS. 최초 UI 테스트 파일의 괄호 누락은 테스트 수집 단계에서 발견·수정했고 실행되지 않은 첫 로그를 보존했다. PC·모바일 캡처 육안 확인, 실제 iPhone은 미실행.
- 운영: `new-creators-20261031` API/worker·프론트 17:39 KST 배포. 진행 중이던 별도 policy-sync2 배포 완료를 확인하고 그 소스 manifest/image label 기준에 본 작업 server2/front7 파일만 적용했다. amd64 빌드·내부 소스·전송 SHA 일치, 콘솔/DB/proxy 컨테이너 유지, 마이그레이션 없음.
- 실제 운영: `/creators.newCreators`가 DB의 활성·검색 공개·회원 활성 조건 최신순 조회와 일치. 해당 조건을 만족하는 운영 크리에이터는 현재0명으로 빈 목록을 표시하며, 운영에 목업을 삽입하지 않았다. 운영 서버의 목업 PC/모바일에서는 신규3명·새싹 정상 표시, 가로 넘침/페이지 오류0. 실서비스의 비어 있지 않은 목록은 로컬 API/브라우저 대역으로 검증한 범위를 구분한다.
- 증거: `.local/new-creators-20261031/`의 baseline/check/tests·E2E results·screenshots·verification, 배포 `.local/new-creators-deploy-20261031/`의 source-delta/builds/deployment-command/after/browser-after 및 캡처. 기존 변경 보존, 본 작업 커밋·푸시 없음.

## 2026-10-31 17:37 KST /pilot-work 확정 정책 동기화 + 운영 배포 policy-sync2-20261031·가이드 (사용자 결정)
- 결정(/pilot-work 질문): ①실결제 문구는 약관 '시행 예정본+공지' 방식, ②시행일은 토스 승인 후 확정, ③원천징수 회사 부담·출금 화요일 마감은 안내·가이드에 지금 반영하고 약관 제6조는 실결제 개정본에, ④beta.crefans.com 링크는 crefans.com으로 지금 교체. 추가 지시: 초대제 안내 '베타기간(~26년 11월)'→'현재 기간(~26년 11월)'.
- 변경·커밋(푸시 없음): server 20563e4(마케팅 메일 기본 주소·설정 예시 crefans.com, 초대 안내 문구, live-payment-launch 원천징수 조사·결정·약관 제6조 개정 초안), front c0b8c6c(payoutTaxNote: 스튜디오 정산 안내·FAQ·서비스 가이드, 명함 소개 링크 crefans.com, 테스트 기대 문구), guide 9259cf6(수익과 출금·출금 설정·서비스 소개·소개서 PDF·가입 안내·문제 해결, beta 링크 22파일→crefans.com, 링크 검사기, 원본 잠금).
- 약관(`legal-documents.ts`)은 미변경: 개정 초안은 server docs/live-payment-launch-20261031.md 4절 표(4조·6조 세금·일정·실결제). 시행일·공지는 토스 승인 후.
- 검증: server build, platform-beta-policy 11/11·platform-legal 11/11(처음 실행은 다른 세션의 테스트 DB 점유로 실패→재실행 통과), front tsc 0·check 422/422, guide check:guides 통과(서비스 링크 44)·빌드 28쪽·소개서 PDF 13쪽 넘침 검사 통과·10쪽 육안 확인.
- **사고와 교정**: 첫 배포 policy-sync-20261031(17:2x KST)이 payout-cutoff/beta-closed 기준 소스로 빌드됨. 그사이 다른 세션이 category-management-20261031(분야 관리, 마이그레이션 없음)을 배포해 두었고, capture_before가 배포 직전 상태를 새 기준으로 기록해 guard가 막지 못함 → 분야 관리 변경이 약 10분간 운영에서 빠짐. 즉시 category-management 소스를 기준으로 제 6파일만 얹은 policy-sync2-20261031을 17:33 KST에 재배포(운영본=수정 전 커밋 대조, 분야 관리 콘솔 API 4개 경로 존재 확인(비로그인 400, 404 아님)). DB 변경 없음. 재발 방지: 배포 폴더 생성 직전과 ship 직전에 release-before의 이미지 태그가 기준 릴리스와 같은지 확인할 것.
- 운영 확인(policy-sync2): API health 200, crefans.com 탐색 200, 콘솔 로그인 200, FAQ 원천징수·화요일 마감 문구, 명함→crefans.com/service/landing 이동, API·worker MARKETING_PUBLIC_ORIGIN=https://crefans.com(deploy.sh 검사). 이미지 정리 keep 3+category-management 보호. 가이드(`crefans_guide/.local/deploy-policy-sync-20261031/`): 운영 44파일 해시 일치, 컨테이너·Caddy 불변, 가입 안내에 전체 동의·로그인하러 가기.
- 남은 것: 프론트 docs:record는 다른 세션의 분야 아이콘 API 설명 누락으로 실패(그 세션 몫), guide check:guides는 다른 세션의 미배포 '새 크리에이터' 변경(CreatorPages·service.ts)으로 잠금 불일치(그 세션 몫). 원천징수 gross-up·지급명세서 운영·주민번호 수집은 세무사 확인 후.

## 2026-10-31 17:23 KST 운영 활동 분야 순서·아이콘 연결 및 3개 앱 배포
- 요청/합격 기준: 콘솔에서 활동 분야를 목업 순서 또는 임의 순서로 저장하고 아이콘을 업로드·교체한다. 실제 홈·탐색·프로필의 같은 CategoryChip에 반영하며 목업 기본 이미지를 유지한다.
- `ServiceData.categoryIcons`를 선택 속성으로 추가하고 `CategoryChip`·`ProfileHeader`·`CreatorPages`·`SocialPages`에 전달했다. 업로드 API 이미지는 unoptimized로 표시, 응답이 없는 목업은 기존 round-flat 이미지를 사용한다. 정렬은 서버가 저장한 순서대로 전달하며 스튜디오의 활동 분야 선택에도 적용된다. 기존 등록 분야 자체를 이번 배포에서 추가/재정렬하지 않았다.
- 검증: `npm run check` TypeScript·레이어·단위422 PASS, `e2e/category-icons.spec.ts` PC/Pixel7 2/2 PASS(API 대역으로 홈·탐색·프로필 사용자 아이콘과 목업 기본값 확인). 콘솔 PC/모바일8·서버 실제 HTTP/격리 DB29 PASS. S3 업로드·읽기·삭제는 대역이며 운영 버킷 신규 업로드와 실제 iPhone 검증은 미실행. 캡처·최초 실패/조치·최종 결과는 각 저장소 `.local/category-management-20261031/`에 보존했다.
- 배포: `category-management-20261031` API/worker·콘솔·프론트 17:23 KST 완료. 직전 검증된 API payout-cutoff, 콘솔 modal-layer, 프론트 beta-closed 소스에서 본 작업 server9/admin14/front5 파일만 적용. 플랫폼amd64·이미지 내부 소스/런타임 파일·전송 SHA 일치. 서비스 탐색/목업/콘솔/health200, bootstrap.categoryIcons 계약 및 6개 기존 기본 아이콘200, 새 관리자 API 비로그인401. DB/proxy 컨테이너 보존, 전체 running/restart0/OOM없음. 스키마 변경 없음. 직전 이미지·설정 롤백 보존.
- 증거: `.local/category-management-20261031/verification.json`; `.local/category-management-deploy-20261031/{source-delta,source-freeze,builds,deployment-command,after,verification}.json` 및 로그. 기준 HEAD 3f5e3e5, 기존 타 작업 변경 보존, 본 작업 커밋·푸시 없음. 문서 검사는 snapshot-only이며 기능 테스트 결과와 구분한다.

## 2026-10-31 16:53 KST beta-closed-20261031 운영 배포 (사용자 지시 '배포')
- 커밋 3f5e3e5(베타 종료 안내 모달 6파일, 다른 세션 변경 없음 확인). 푸시 없음.
- 배포(`.local/beta-closed-deploy-20261031/`): 기준 프론트 payout-cutoff-20261031에 5파일 덮어씀(각 운영본=HEAD 확인), 699파일 이미지 내부 해시 대조, 프론트만 교체(API·worker·콘솔·DB·proxy 유지). 배포 조건 E2E qa/results.json PC 2·Pixel 7 2 통과.
- 운영 확인(PC·Pixel 7): beta.crefans.com/service/feed 모달 표시, 체험하기→beta.crefans.com/preview/explore(모달 없음), 본 서비스로 이동하기→https://crefans.com/service/explore(모달 없음), 페이지 오류 0, beta.crefans.com/api/v1/health 200. 캡처 qa/prod-pc.png·prod-mobile.png. 이미지 정리 keep 3+직전 보호.
- 위 '베타 호스트 종료 안내 모달 (미커밋·미배포)' 항목은 이 배포로 완료.

## 2026-10-31 16:47 KST 베타 호스트 종료 안내 모달 (사용자 지시, 미커밋·미배포)
- 요구: beta.crefans.com 접속 시 "비공개 베타 서비스가 종료되었습니다" 모달, 버튼 '본 서비스로 이동하기'·'체험하기'(목업 탐색 /preview/explore).
- 구현: 표시 `components/crefans/BetaClosedDialog.tsx`(공용 Dialog·Action, designVariables 자체 적용 — 서비스 셸 밖에 마운트되어 색상 변수가 없던 결함을 캡처로 발견·수정), 컨테이너 `components/service/BetaClosedNotice.tsx`(location.hostname==='beta.crefans.com'일 때만 열림, 본 서비스=https://crefans.com+현재 경로·쿼리, 체험하기=/preview/explore, 닫기(X)도 본 서비스 이동), `app/service/layout.tsx`에 마운트(/service만, /preview 제외라 체험 화면에서 다시 뜨지 않음), `lib/content/business.ts` mainServiceOrigin·closedBetaHost, 디자인 카탈로그 '베타 종료 안내 보기'.
- 검증: tsc 0, unit 422/422, `e2e/beta-closed.spec.ts` Chromium(PC) 2/2·Pixel 7 2/2(Chromium host-resolver로 beta.crefans.com→로컬, crefans.com 응답은 route 대역), preview.spec 21/21. 대조: 호스트 조건 제거 시 2건 FAIL→복원 PASS. 캡처 `.local/beta-closed-pc.png`·`-mobile.png`. WebKit은 호스트 매핑 불가로 미실행. 모바일에서는 긴 제목이 공용 Dialog의 흐르는 제목(marquee)으로 표시됨.
- 주의: API·관리자 연결도 beta.crefans.com을 쓰므로 이 변경은 /service 화면에만 적용(API 경로 영향 없음). 베타 호스트의 로그인 세션은 crefans.com으로 넘어가지 않아 다시 로그인 필요.

## 2026-10-31 16:40 KST payout-cutoff-20261031 운영 배포 (사용자 지시 '커밋과 배포')
- 커밋: server 569ea97(출금 화요일 23:59 KST 마감), front 4769848(출금 안내 문구), admin 6e34949(수동 지급 패널 안내). 다른 세션 미커밋 변경 제외(서버는 수정 전 사본 대비 패치·API 문서는 해당 문단만), 서버 스테이징 스냅숏 tsc 0. 푸시 없음.
- 배포(`crefans_front/.local/payout-cutoff-deploy-20261031/`): 기준 API payout-switch, 프론트 signup-page, 콘솔 mobile-table-sticky(다른 세션 배포본) 소스에 server 4·front 3·admin 1 파일만 덮어씀(나머지 manifest 일치, 각 파일의 운영본=수정 전 커밋본 확인). 마이그레이션 없음. deploy.sh 자체 검사 통과(신규 콘솔 API 비로그인 401/403, 결제 스위치 꺼짐, DB·proxy 유지). 배포 후 .env/runtime 세 이미지·APP_RELEASE=payout-cutoff-20261031. 운영 확인: 고객센터 FAQ·크리에이터 가이드에 '화요일 23:59' 문구. 이미지 정리 keep 3+직전 3개 보호, signup-success·qa-categories 삭제, 오류 0.
- 미검증: 실제 수요일 처리(다음 수요일 11-04), 로그인한 스튜디오 출금 안내 화면.
- 세무(원천징수) 조사 결과는 server `docs/live-payment-launch-20261031.md` 5절에 출처·확인일과 함께 기록. 결론 미확정(세무사·서면질의 필요).

## 2026-10-31 16:31 KST 출금 신청 마감·공휴일 지급일 확정 및 반영 (사용자 결정)
- 결정(사용자, 16:31 KST): 출금 신청 마감 화요일 23:59(KST), 매주 수요일 지급, 수요일 공휴일이면 다음 영업일(추천안). 참고 사례: 포스타입 매월 1일 마감·10일 지급·휴일이면 이전 영업일(help.postype.com '수익 입금 날짜', 2026-10-31 확인) — 수동 이체 운영이라 다음 영업일 선택.
- server: `beta-policy.ts` payoutCutoff/inPayoutBatch/payoutQueue/PAYOUT_SCHEDULE_MESSAGE, `finance.service.ts`·`beans.service.ts` payout 검사와 작업자 큐, `jobs.service.ts` 큐가 수요일 0시 이전 접수분만 처리. 테스트 `tests/payout-cutoff.test.cjs`(경계 2건), `platform-manual-payouts` +1(수요일 접수분 거부). 검증: cutoff 2/2, manual-payouts 5/5, beans 32/32, provider-lifecycle 17/17. 대조: 마감 조건 제거 시 cutoff 1건·manual 1건 FAIL, 복원 후 PASS. 문서: platform-api.md 출금 마감 절, live-payment-launch 약관 제6조 행.
- front: `lib/crefans/creator-payout-policy.ts` payoutScheduleNote(스튜디오 멤버십·콩 출금 안내), `support.ts` FAQ, `ServiceGuidePage.tsx` 가이드 문장. 같은 문장 속 '베타에서는 실제 송금하지 않습니다'는 실결제 문구 개정 때 별도. 검증 tsc 0, unit 422/422.
- admin: `ManualPayouts.tsx` 안내문에 마감·공휴일. tsc 0.
- 계약서 v2.34 별지 A 확정 문구, PDF sha256 40f63f95ceda80e5ba5021c40b636f7666dfa549812ebedbd5000da1ec55794d, 6쪽 확대 확인.
- 미완: 커밋·배포 안 함. 약관 본문(제6조)은 개정 시행 때. 공휴일 판정은 코드에 없음(운영자 처리).

## 2026-10-31 15:26 KST 가입 전체 동의·완료 전용 페이지·로그인 후 복귀·지갑 세부내역 접힘 (signup-page-20261031 운영 배포)
- 사용자 요청: 가입 체크박스 로직, 가입 완료 모달→전용 페이지, 로그인 후 로그인 화면에 머무는 현상, (작업 중 추가) 지갑 콩 세부내역 기본 접힘. /ask-me 답: 전체 동의 추가, 모달 내용 그대로 페이지화(가입 즉시 로그인 아님), 로그인 후 원래 화면·없으면 홈.
- 원인: 로그인 성공 시 비밀번호만 비우고 이동 없음. 체크박스 자체 동작은 정상(운영 PC·Pixel 7 확인), 전체 동의 없음.
- 변경(커밋 011a24a, 푸시 없음): 전체 동의(보이는 필수·선택 항목 일괄, 하나 해제 시 해제). `/service/signup/complete`·`/preview/signup/complete` 전용 페이지(`SignupCompletePage`, 같은 탭 sessionStorage `crefans-signup-complete`가 있을 때만, 직접 진입은 가입 화면으로, 로그인 이메일 미리 채움, 제목 포커스). 로그인 후 `next`(같은 서비스 경로만, 백슬래시·공백·외부·인증 화면 거부) 또는 피드, 실서비스에서 이미 로그인한 회원은 로그인 화면에서 이동. 로그인 안내·헤더 로그인 링크가 현재 화면을 next로 전달(`useCurrentLoginHref`, 마운트 후 주소에서 읽음). 규약(표시 컴포넌트는 직접 이동 안 함, tests/crefans-account)에 따라 이동·next는 라우터가 주입. 지갑만 콩 세부 내역 기본 접힘(스튜디오 콩 화면은 기존 펼침). 다른 세션의 완료 모달(SignupCompleteDialog, 운영 배포됐던 것)은 페이지로 대체하며 삭제(원본은 ~/.codex/worktrees/crefans-signup-success 브랜치에 남음). Dialog의 illustration 옵션·CSS(다른 세션 미커밋)는 이제 사용처가 없지만 손대지 않음.
- 검증(로컬 14:55~15:23 KST): tsc 0, npm run check 422/422, signup E2E(playwright.signup.config: PC·Pixel 7·iPhone 13 WebKit) 15/15, 실서비스 가입 테스트 4회 반복 12/12(WebKit 이동 중 요청 중단 오류를 테스트 대기로 안정화), 지갑·셸·미리보기 E2E 57 통과/1 skip. 대조 검사: next 무시·전체 동의 선택 항목 누락 시 해당 테스트 FAIL, 지갑 접힘 지정 제거 시 beans 2건 FAIL, 복원 후 PASS. 첫 구현의 제목 포커스 미동작(화면 표시 전 포커스)·테스트 대상 화면 착오를 테스트로 발견해 수정.
- 운영 배포(`.local/signup-page-deploy-20261031/`): 기준 프론트 payout-switch-20261031에 15파일 덮어쓰기·완료 모달 1파일 삭제, 이미지 내부 697파일 해시 대조, 프론트만 교체(API·worker·콘솔·DB·proxy 유지), 15:26 KST 완료. 운영 확인(PC·Pixel 7, 비로그인): 전체 동의 5개 일괄 체크·선택 해제 시 전체 동의 해제, 완료 주소 직접 진입→가입 화면, 내 프로필 로그인 안내 링크 next=/service/me, 미리보기 지갑 세부 내역 접힘, 미리보기 완료 페이지 표시, 페이지 오류 0. 이미지 정리 keep 3+직전 보호.
- 미검증: 운영에서 실제 가입→완료 페이지→로그인→원래 화면 복귀(운영 계정 필요), 로그인한 실서비스 지갑 화면(미리보기와 같은 컴포넌트·같은 지정).
- 참고 질문: /ux-spinner는 ~/.claude/skills에 스킬로 등록돼 있지 않음(2026-10-27 대화에서 규칙과 함께 요청된 기록만 있음).

## 2026-10-31 14:45 KST 커밋 정리·탈퇴 회원 재초대 수정·payout-switch-20261031 운영 배포
- /ask-me 결정(14:05 KST): 이 세션 변경만 기능별 커밋(푸시 없음), 스위치 끈 채 운영 배포, 이메일 실제 SMTP QA는 나중에, QA 보고서 v1.2는 이메일 QA 후 한 번에.
- 사용자 요청(작업 중): 운영콘솔 초대→가입→본인/콘솔 탈퇴 후 같은 이메일 재초대 불가 → 수정. 원인: 본인 탈퇴는 30일 파기 전까지 회원 행이 이메일·본인확인값(둘 다 unique)을 보유해 MEMBER_EXISTS, 콘솔 삭제는 사용 완료 초대가 남아 INVITE_USED. 수정: 탈퇴 회원 이메일 재초대 시 사용 완료 초대 재발급(admin.signup_invite_reissued), 30일 전이면 탈퇴 회원의 이메일·identity_hash만 즉시 해제(member.email_released), 나머지 개인정보는 기존 30일 파기 유지. 약관·처리방침에 재가입 제한 약속 없음 확인.
- 커밋: server 8f686f2(실결제·수동 지급 스위치·대기 사유)·71ae325(재초대), admin 50833e5(수동 지급 패널), front 7d27533(settledShot·QA-F01·이메일 QA 규약)·6fd7109(대기 사유 표시·통신판매업 번호 자리). 다른 세션의 미커밋 변경(분야 관리 categories, 콩 sourceType 필터, 코호트·통합 테스트, 갤러리·공유 스펙, 가입 완료 화면 등)은 hunk 단위로 제외, 스테이징 스냅숏 tsc 0(server·admin·front). 계약서 폴더(docs/contracts, 미추적)와 PROGRESS·manifest(혼합)는 커밋 안 함.
- 결함 수정: OpenAPI 테스트와 콘솔 manual-payouts 스펙에서 주석이 같은 줄 코드(경로 목록 비교, 마지막 스크린샷)를 삼키던 것.
- 검증(로컬 13:55~14:30 KST): signup-invites 8/8(신규 테스트는 수정 전 MEMBER_EXISTS로 FAIL→수정 후 PASS), openapi 11/11, manual-payouts 4/4, hold-reasons 1/1, beans 32/32(CREFANS_E2E=true), provider-lifecycle 17/17, admin-console 14/14, pilot-followups 4/4, server tsc 0, 콘솔 manual-payouts E2E 1/1, admin tsc 0.
- 운영 배포 payout-switch-20261031(14:41 KST 완료, 프론트 `.local/payout-switch-deploy-20261031/`): 기준 API invite-fix, 콘솔 qa-categories, 프론트 signup-success(다른 세션 14:17 배포본)에 이 세션 파일만 얹음(server 12·admin 3·front 4 파일, 나머지 manifest 일치). 마이그레이션 없음. deploy.sh 자체 검사 통과: 신규 콘솔 API 비로그인 401/403, API·worker의 LIVE_PAYMENTS_ENABLED·MANUAL_PAYOUTS_ENABLED 꺼짐, DB·proxy 미재생성. 배포 후 .env/runtime: 세 이미지·APP_RELEASE=payout-switch-20261031. 공개 화면 12개(PC·Pixel 7) 배포 전후 픽셀 비교 11개 동일, 모바일 소개 1개는 같은 배포본 두 번 촬영에서도 같은 영역이 달라 움직이는 요소로 판단. 이미지 정리 keep 3 + 직전 릴리스 보호, 로컬·원격 guide-sync·signup-open 3개 삭제, 오류 0.
- 미검증: 운영에서 실제 탈퇴→재초대→재가입(운영 계정 필요), 로그인 화면의 대기 사유 표시(운영 크리에이터 정산 필요). 스위치는 꺼져 있어 실결제·수동 지급은 동작하지 않음.

## 2026-10-31 가입 완료 로그인 링크 점검만 수행
- 사용자 요청: 가입 완료 CTA가 목업으로 연결되는지 점검만. 제품 코드 수정·운영 배포·신규 가입·로그인 제출 없음.
- 운영 `crefans-front:signup-success-20261031` 컨테이너의 실제 소스 확인: live 모델 `basePath:'/service'` → SignupPage의 `${basePath}/login` → 공용 모달 Link `href={loginHref}`. 실제 가입은 `/service/login`, 목업은 `/preview/login`으로 분기한다. AccountPages SHA-256 `eddb8becd6754684f37db4aa670002b8abfba3e3d680484c8d98a528851c47e4`, SignupCompleteDialog `fee4d92104c2097dbc759c8cc8e3a5e1c3aa70733800baf720871d020b549012`.
- 새 Chromium 세션에서 운영 두 URL을 조회(exit 0): 모두 HTTP 200·원래 URL 유지·로그인 입력창 노출. `/service/login`에는 목업 안내 없음, `/preview/login`에만 안내 있음. 이전 실제 로컬 가입→로그인 3환경 통과 증거도 확인. 이번에는 운영 가입을 재실행하지 않았다.
- 결론: 현재 배포 코드에서 실제 가입 CTA가 목업 로그인으로 연결되는 문제는 발견되지 않음. 근거 `.local/signup-link-check-20261031/result.json`. 후속 수정 없음.

## 2026-10-31 회원가입 완료 모달 개선·운영 배포
- 선택한 4안 v3를 공용 `SignupCompleteDialog`로 구현. 흰 모달, 88px 파란 원형 체크(내부 SVG 50px), 가운데 제목·환영 안내·48px 로그인 CTA. 스파클·하늘색 박스 없음. 실제 `/service/signup`, 목업 `/preview/signup`, 디자인 시스템에서 재사용한다.
- 공통 Dialog의 선택적 illustration만 추가해 기존 일반 모달을 보존. 초기 포커스는 제목, Tab·Escape·닫기 및 키보드 복귀 검증. 가입 성공 후 입력 초기화로 비밀번호 오류가 다시 나타나는 기존 미커밋 보완도 포함.
- 검증: `npm run check` 421/421, 최종 typecheck, 로컬 PC·모바일 Chromium·모바일 WebKit E2E 9/9, 운영 동일 3환경 UI 검사 6/6 통과. 320px 화면 넘침·잘못된 인증 코드·CTA 이동 포함. 첫 검사 실패는 중복 alert 선택, 전환 애니메이션·hover·키보드 시뮬레이션 대기 문제였으며 테스트를 수정한 최종 실행을 기록했다.
- 배포: `signup-success-20261031`, 기존 운영 프론트 스냅샷에 대상 6파일만 적용. 이미지 소스 695개 SHA-256 일치 확인. 프론트만 교체하고 API·worker·admin·DB·proxy 동일 ID 유지. 운영 회원가입·목업·피드·API health·관리자 로그인 HTTP 200. 이전 프론트 롤백 이미지 보존.
- 증거: `docs/audit/signup-complete-deployment-20261031.json`, `.local/signup-success-20261031/`의 로그·결과·PC/Mobile 화면. 구현 커밋 `5b354a5`, 브랜치 `feat/signup-success-dialog`; 원래 작업 트리의 무관한 변경 보존.
- 검증 경계: 실제 iPhone 기기·운영 신규가입·SMTP 재전송은 이번 디자인 작업에서 미실행. `check:docs`는 기존 서버 미분류 문서 4개 때문에 실패했으며 전체 문서 검증 통과로 표시하지 않는다.

## 2026-10-31 가입 완료 모달 4안 스파클 제거 시안
- 사용자 요청대로 4안 v2의 반짝임 아이콘 제거, 기존 파란 원형 체크만 가로 가운데 정렬. 하늘색 배경 박스 없이 흰 모달 유지. 문구·로그인 CTA·닫기·모달 구성 보존.
- 내장 image_gen 편집 결과 `output/imagegen/signup-complete-20261031/04-soft-color-v3.png`; 입력/출력·전체 프롬프트·SHA-256은 `04-soft-color-v3.generation.json`. 앞선 시안 모두 보존.
- 검증: 생성 결과 육안 대조로 스파클 제거·체크 가운데·텍스트 유지 확인, PNG 형식/크기·원본/복사본 해시 일치 검사(exit 0). 제품 코드·배포 미적용, 기존 미커밋 변경 보존. 다음: 사용자 확정 후 공용 Dialog에 구현.

## 2026-10-31 가입 완료 모달 4안 배경 박스 제거 시안
- 사용자 선택·수정: 04 소프트 컬러형에서 아이콘 뒤 반투명 하늘색 헤더 배경만 제거. 모달 전체를 흰색으로 연결하고 파란 반짝임·체크 아이콘, 제목·설명·로그인 CTA·닫기 배치 유지.
- 내장 image_gen 편집, 원본 보존. 산출물 `output/imagegen/signup-complete-20261031/04-soft-color-v2.png`, 전체 편집 프롬프트·입력/출력·SHA-256은 같은 폴더 `04-soft-color-v2.generation.json`.
- 검증: 원본/수정 이미지 육안 대조로 하늘색 패널 제거와 문구·배치 유지 확인. PNG 형식·크기·생성본/복사본 해시 일치·원본 보존 확인(exit 0). 제품 코드·배포 미적용, 기능 테스트는 이번 시안 범위에서 미실행. 기존 미커밋 변경 보존. 다음: 시안 확정 후 공용 모달 구현.

## 2026-10-31 회원가입 완료 모달 5종 이미지 시안 (선택 전, 제품 코드·운영 미적용)
- 사용자 요청: 부실한 가입 완료 모달을 심플한 아이콘으로 꾸민 디자인 5종을 먼저 사진으로 비교. 현재 공용 `components/crefans/AccountPages.tsx:91`은 Dialog+Feedback+로그인 링크이며, `lib/design/tokens.ts`의 파란색 #2563EB·흰 배경·중립 텍스트·둥근 모서리를 참고.
- 내장 image_gen으로 각각 독립 생성: 01 기본 체크형, 02 브랜드 하트형, 03 미니멀 라인형, 04 소프트 컬러형, 05 웰컴 티켓형. 가입 완료·환영 안내·‘로그인하러 가기’와 테두리 없는 닫기 아이콘을 공통으로 유지. 추천은 기존 UI와 가까운 01, 브랜드 강조 대안은 02.
- 산출물: `output/imagegen/signup-complete-20261031/`의 PNG 5개·`prompts.json`(전체 생성 프롬프트)·`manifest.json`(생성 원본 경로·크기·SHA-256·검토 범위). 채팅에서 5종 모두 이미지로 표시. 원본 생성 이미지는 보존하고 프로젝트 폴더에 복사.
- 검증: 5종 육안으로 문구·CTA·아이콘·잘림 확인; Python PNG 헤더·파일 개수·원본/복사본 SHA-256 일치 확인(exit 0). 실제 웹 모달·폰트 파일·반응형 동작 검증은 선택 후 구현 범위. 제품 코드·배포·가입 데이터 변경 및 제품 테스트 실행 없음.
- 기준선: front HEAD `5dcf63c7eb6197d00ed4ea15595e36b4f8613ceb`, 작업 전 다수 미커밋 변경 존재·보존. AccountPages SHA-256 `41c3b75b978bab9db91802d78e933dc5162aa040fdd0303b7dad36973fb65fd2`, tokens SHA-256 `66eea7bc6d97eacd0d4b9f2c66c3b7e32c7c9547de2c1a2c882ff1463221fc9d`. 다음: 사용자 시안 선택 후 공용 Dialog 기반으로 실제/목업 동일 적용하고 모바일·PC 검증.

## 2026-10-31 베타 실결제·수동 지급 준비 구현 (로컬, 미커밋·미배포)
- 결정(/ask-me): 토스 일반결제·자동결제·지급대행 신청(심사 중), 송금은 운영자 수동 이체+콘솔 기록, 통신판매업은 토스 등록 시 신고, 문구 개정·공지 후 개시(토스 승인·신고번호 확인 후), BETA_MODE 유지+스위치, 원천징수 없이 지급(세무 확인 필요 위험 기록).
- server: `beta-policy.ts` livePayments/manualPayouts — LIVE_PAYMENTS_ENABLED면 베타에서 live_ck/live_sk만(섞인 키 LIVE_KEYS_REQUIRED), 아니면 기존 test 키만. `bank-provider.ts` 수동 모드: 계좌 확인 MANUAL_ACCOUNT_REVIEW 안내, 이체는 pending 반환(동기 오류 동작 유지). `finance.service.ts` manualResult/manualVerifyAccount, payout 베타 차단은 수동 모드면 허용. `beans.service.ts` manualResult(기존 payout 클레임+finishPayout 원장 경로 재사용). `jobs.service.ts`·콩 작업자 수동 모드에서 수요일 처리 중 전환. admin API 4개(withdrawals/:id/manual-result, settlement-accounts 목록·verify, beans withdrawals/:id/manual-result), /admin/me livePayments·manualPayouts, /admin/withdrawals?status=open(+note·account_label). 권한 revenue.create·beans.update. openapi(171 operations)·platform-api.md 갱신.
- admin: `ManualPayouts.tsx`(매출·정산 아래 수동 지급 패널: 확인 대기 계좌, 이체할 멤버십 출금, 이체 완료 기록·반려 양식, table-wrap), Beans "이체 완료 기록", Console Admin 타입·연결. `e2e/manual-payouts.spec.ts`(ADMIN_E2E_MANUAL_PAYOUTS=1일 때만, tests/admin-console-server.cjs가 그때만 시드).
- front: `lib/content/business.ts` mailOrderNumber(null) — 값이 있으면 BusinessInfo 하단에 통신판매업 신고번호 표시.
- 문서: `crefans_server/docs/live-payment-launch-20261031.md`(결정·스위치·운영 절차·문구 개정 초안·남은 위험), manifest 등록.
- 검증: tests/platform-manual-payouts 4/4(대조: 수동 허용 제거 시 FAIL→복원 PASS), platform-beans 32/32(수동 콩 지급 추가), provider-lifecycle 17/17(transfer async 회귀 발견·수정), openapi 11/11, 서버 전체 416 PASS·0 FAIL(레거시 DB·실 AWS 2파일 제외), 콘솔 manual-payouts PC·Mobile PASS(최초 권한 이름·모바일 표 넘침 결함 발견·수정), front check 422/422, admin tsc, check:docs PASS. 콘솔 전체 E2E(PC) 38 PASS·1 FAIL(기존 QA-P03 대시보드 축소 넘침)·1 skip(수동 지급 스펙은 전용 환경에서만).
- 미적용: 약관·가이드·화면·계약서 문구 개정(초안만), 운영 배포, 운영 키 교체(사용자 직접), 통신판매업 번호 입력.

## 2026-10-31 /ask-me 베타 실결제·송금 개시 결정 (구현 전)
- 사용자 결정: ① 토스페이먼츠 일반결제(콩 충전)·자동결제(빌링·구독)·지급대행 모두 신청, 아직 심사 중 ② 크리에이터 송금은 운영자 수동 이체 + 콘솔 지급 기록(토스 지급대행 미연동: bank-provider.ts는 자체 규격만) ③ 통신판매업은 토스 등록 과정에서 신고(번호 미보유) ④ 약관·안내·계약서 문구 개정·공지 후 개시, 시행은 토스 승인·통신판매 번호 확인 후 ⑤ BETA_MODE 유지 + 실결제·수동 지급 스위치 별도 추가 ⑥ 출금 시 원천징수 없이 지급.
- 확인된 사실: assertBetaPayment가 BETA_MODE에서 test_ck/test_sk만 허용, 출금은 BETA_PAYOUT_DISABLED·BANK_PAYOUTS_ENABLED로 차단. 약관 4조·계약서 별지 B·화면 안내는 '베타 실제 청구·송금 없음'.
- 위험(미확정): 소득세법 127조·129조상 원천징수 대상 사업소득(인적용역) 지급자는 3%(+지방 0.3%) 원천징수·지급명세서 의무(2차 자료, 확인 2026-10-31: taxly.kr/post/326, watax.kr/employment/business-income-withholding). 크레팬스는 멤버십 판매자=크리에이터(회사=중개)라 멤버십 정산금·콩 후원 수익 지급의 원천징수 대상 여부는 세무사 확인 필요. '원천징수 없이 지급'은 사업자 결정으로 기록하며 확정 법적 판단 아님. 2026-08 인적용역 원천세율 2.2% 인하 입법예고 보도 있음(미확정).
- 운영 키 입력: 실 운영 시크릿 키(live_sk)는 사용자가 서버 env에 직접 입력(수행자는 운영 키를 입력하지 않음).
- 다음 작업 후보: 서버 LIVE_PAYMENTS·MANUAL_PAYOUTS 스위치와 수동 지급 기록(처리자·이체 참조·시각·감사), 약관 4조·계약서 별지 B·화면 안내 개정안(시행일 미정), 통신판매업 번호 표시 자리.

## 2026-10-31 /pilot-work 계약서 v2.1 재검사·보류 사유 표시 (계약서 수정, 코드 로컬·미커밋·미배포)
- 재검사: 약관·정산 정책 원본(legal-documents·bean-policy·beta-policy·creator-payout-policy)은 v2 이후 변경 없음, 계약 핵심 값 11개 일치. v2 이후 변경(초대 재등록 수정·분야 관리·미수금 알림 배포·운영 정책 20%/7일 사용자 확인)은 계약과 충돌 없음(8③ 소급·자동 우대 없음과 같은 방향, 9③ 알림 약속 이행).
- 결정(클릭): ① 7⑥ 보류 사유 → 코드로 이행 ② 2①·12④ 사본 제공 → "요청 시 고객센터를 통해 전자문서로" 명시.
- 계약서 v2.1: 2①·12④ 문구, 표제 v2.1, README 변경 기록. PDF 재생성·verify PASS(7쪽·13조·별지2), 전 쪽 육안 확인. PDF sha256 cdc075cf…55d6, TXT d607a252…a875.
- 코드: server `settlement-receipts.ts` settlementHoldReasons(period/receipt, settlementPending과 같은 규칙), `finance.service.ts` settlements[].holdReasons, openapi-contract·platform-api.md 갱신. front 타입·`studio/FinancePages.tsx` 건별 "대기 사유" 표시(사유 없는 응답은 기존 종료일 문구).
- 검증: tests/settlement-hold-reasons.test.cjs 1/1, platform-finance 9/9, openapi 11/11, pilot-followups 4/4, front check 422/422, qa-journey J10 PC·Mobile PASS(사유 표시 단언 추가). 대조: 서버 holdReasons 제거 시 J10 FAIL → 복원 PASS. docs:record·check:docs PASS. 운영 배포는 2026-10-31 사용자 결정으로 "다음 배포에 포함"(서버 settlement-receipts·finance.service·openapi-contract + 프론트 FinancePages·타입).

## 2026-10-31 실제 SMTP·Gmail 수신 QA 및 기존 보고서 v1.2 보강 (Codex 현재 세션)
- 범위: 기존 Astra 회원가입 / Opus 후속 E2E 이력은 보존하고 이메일 증거만 보강. 로컬 실제 DB·API·도메인·큐 + Google SMTP, 수신 주소는 승인된 Gmail 1개로 고정. PG 대역이며 운영 결제·기존 회원 암호·수신 설정 변경 없음.
- 11개 시나리오(인증 3, 업무 알림 4, 광고/수신 설정 4), fixture 교정 재발송 1통 포함 12통 모두 외부 Gmail INBOX. Message-ID·SPF/DKIM/DMARC·From·CID 로고·앰대시 미포함 대조. 실제 받은편지함 화면 첨부, OTP·토큰 비공개.
- 실제 베타 PC/Mobile 비밀번호 재설정 요청은 코드 입력 단계까지 확인. test-fan-1/2 별칭의 발송 사본은 있으나 받은편지함 검색 0건: 독립 수신 BLOCKED. 기존 계정 비밀번호 변경 제출 안 함.
- 수신 MIME HTML 390px Chromium/WebKit 22건 가로 넘침·깨진 이미지 0. 실기기 메일 앱은 BLOCKED로 구분. 관련 회귀 67/67 PASS. 임시 회원 정리 후 잔여 0.
- 최초 MAIL-05 시간 fixture가 베타 복구 기한보다 짧아 실패 → 5일 경과로 교정하여 재검증 PASS. 최초 로컬 operations outbox Telegram RATE_LIMITED 2건 확인 후 재실행은 봇 설정·작업 시작 hook 격리. 성공 전송은 확인되지 않음.
- 미구현 발견: account-changed/payment-completed/renewal-upcoming/subscription-cancelled/subscription-ended/refund-completed/withdrawal-received/withdrawal-completed/withdrawal-failed 9종은 템플릿만 있고 실제 이벤트 발송 연결 없음. 이번에 제품 코드/운영 배포는 하지 않음.
- 산출물: front `output/pdf/crefans-qa-pcmo-20261031-mail-v1.2/`의 PC·Mobile·통합 HTML/PDF. 기존 PDF 원본을 뒤에 보존하며 신규 증거는 `mail/`. 실행 증거·비공개 원본: server `.local/mail-qa-20261031/`. 기존 코드 미커밋 변경 보존.
- 최종 PDF PC 282쪽·Mobile 362쪽·통합 24쪽(전체 668쪽 렌더). 새 45쪽 검토, 기존 623쪽 원본과 픽셀 일치. check:docs는 동시 작업 포함 기존 문서/소스와 이번 문서 추가의 증거 해시 만료로 exit 1; 무조건 스냅샷 갱신하지 않고 mail/docs-check.log에 기록.

## 2026-10-31 QA-F01 원인 확인·테스트 수정 (미커밋)
- 진단(6회): /preview/post/morning 로드 직후(domcontentloaded)에는 숨은 PC용 textarea만 있고 휴대폰 하단 입력(INPUT aria-label 댓글 남기기)은 하이드레이션 후 생성. 테스트가 그 전에 입력해 숨은 textarea를 잡으면 15초 대기 후 실패하는 테스트 대기 조건 문제. 제품 결함 아님.
- 수정: e2e/mobile-comments.spec.ts에서 `[data-comment-dock] input` 표시를 기다린 뒤 입력. 검증: Mobile Chromium·WebKit 각 10회 반복 20/20 PASS(front-f01-fix).
- 이메일 범위 확인: 이번 실행은 로컬 대역만(템플릿 18/18, SMTP 흐름 통합 12/12 — "no live SMTP", 프론트 mail.spec 2건, 광고 동의·수신거부). 실제 SMTP 발송·수신, 발신자 표시는 미실행. 메일 소스 엠대시 0건(정적 확인). 실제 수신은 Codex Astra 가입 메일 16/16만 기록.

## 2026-10-31 QA 보고서 화면 증거 보정 (사용자 지적: 갤러리 오버레이 반투명 캡처)
- 원인: trace에서 시간상 처음·중간·끝 프레임을 그대로 쓰고, 테스트 종료 시 자동 캡처가 오버레이 전환 중에 찍힘.
- 조치: ① trace 프레임은 같은 페이지에서 다음 변화까지 150ms 이상 멈춘 안정 프레임만 사용, 로딩만 보이는 프레임 제외 ② `e2e/qa-settled.ts`(settledShot)를 base test 스펙 19개에 test.afterEach로 등록, fixtures page 훅·qa-journey 단계 캡처도 애니메이션 완료 대기(모두 QA_SETTLED_SHOT=1일 때만) ③ 프론트 전체 최종 재실행(front). 1차(front-run1)·훅 누락 중간 실행(front-run2-partial-settled)은 보존.
- 최종: PC 177건 PASS 173·FAIL 1(QA-P03)·N/A 3 / Mobile 190건 PASS 178·FAIL 1(QA-F01)·BLOCKED 1(QA-T02)·N/A 10. 최종 화면 258건이 애니메이션 완료 후 캡처(콘솔·여정 등 나머지는 자동 캡처/단계 캡처).
- 신규 QA-F01: 목업 /preview/post/morning 재진입 직후 휴대폰 하단 댓글 입력창 미표시로 mobile-comments 갤러리 케이스 간헐 실패(훅 없는 대조 반복에서도 재현, 약 30%). 원인 미확정·미수정.
- 테스트 인프라 변경은 미커밋(qa-settled.ts·fixtures·19개 스펙 import 한 줄·qa-journey 대기). post-*/preview 스펙에는 다른 세션 미커밋 변경이 섞여 있어 일괄 커밋하지 않음.

## 2026-10-31 /ask-me 결정 반영·운영 배포 qa-categories-20261031
- 사용자 결정(클릭): ① QA 수정분 커밋 먼저 ② 분야 관리 서버·콘솔 배포 ③ QA-P01·P02는 다음 배포에 포함 ④ 운영 금융 정책 20%·7일 맞음(사용자 확인, QA-E01 해소 기록).
- 커밋(푸시 없음): front 0b24a4e fix(메시지 대화방 유지·KST 시각), 5dcf63c test(qa-journey·qa-cohort·QA 설정·모바일 현행화) / server 1734563 test(e2e-server QA 동작) / admin 197a780 test(QA 설정). 다른 세션 변경(post-*/preview 스펙, AccountPages, PROGRESS·docs/audit, beans.spec 등)은 제외.
- 배포: 기준선 guide-sync-20261031(배포 직전 운영 확인) 위에 승인 파일만 덧씌움 — server admin.controller·openapi-contract(분야 GET/POST)·finance·beans.service(미수금 알림 원거래·이의 안내), admin Categories·Console·Operators·globals.css, front useServiceModel·SocialPages·studio 3·display-time. 미배포 제외: front AccountPages.tsx(다른 세션 가입 화면 수정). 이미지 내부 소스 해시 대조·amd64 확인, 배포 스크립트 확인(새 API, 비로그인 /admin/categories 401, 설정 변경 범위, DB·프록시 유지) 통과. 배포 후 실제 베타 비로그인 11화면 PC·Mobile 200, /admin/categories 404→401. 공개 분야는 0건 → 운영자 콘솔에서 분야 추가 필요.
- 이미지 보관: 로컬·원격 keep 3 적용(원격은 직전 콘솔 guide-sync를 --protect). 증거 `crefans_front/.local/qa-categories-deploy-20261031/`.
- QA-P03 원인: 콘솔 대시보드 recharts 숨은 툴팁이 넓은 화면 위치(right 460)에 남아 축소 시 가로 넘침. 분야 변경과 무관, 미수정(후속).
- QA 보고서 v1.1로 결정·배포 결과 반영, PDF 전 쪽 재검사(빈 쪽·영역 밖 글자 0, 케이스 ID 누락 0). /ask-me 스킬 신설(~/.claude/skills/ask-me).

## 2026-10-31 회원가입 이후 전체 시나리오 PC·Mobile E2E QA (qa-pcmo-20261031-0743, 수행 Claude Opus 5.5 medium, 미커밋·미배포)
- 범위: 기존 가입 검증(Codex Astra, .local/signup-qa-20261031)은 선행조건으로만 사용하고 결과 합산 안 함. 로컬 격리(A) 전체 E2E를 PC(Chromium 1440×900)·Mobile(Chromium Pixel7 390×844 에뮬레이션)·WebKit iPhone13 일부로 실행. 실제 베타(B)는 비로그인만 PC·Mobile 실행(11화면·보호 API 9건). 로그인 이후 실제 베타는 BLOCKED(운영 서비스 비밀번호·OTP 입력 불가, 저장 세션 없음). 실공급사(C) NOT_RUN.
- 결과(최종): PC 177건 PASS 173·FAIL 1(콘솔 QA-P03)·N/A 3 / Mobile 190건 PASS 179·BLOCKED 1(WebKit 종료 단계 비정상 종료)·N/A 10. 서버 49파일 412테스트 409 PASS(2파일 NOT_RUN: 레거시 _test DB·실 AWS opt-in, 2파일은 API 3005 기동 후 19/19). 프론트 check 422/422.
- 제품 수정(로컬): QA-P01 모바일 메시지 전송 후 대화방 닫힘 → `features/service/useServiceModel.ts` 메시지 전송만 refresh({quiet:true}). QA-P02 실서비스 시각 ISO UTC 원문 표시 → `lib/crefans/display-time.ts`(KST) + SocialPages·스튜디오 3화면. 각각 최초 실패 증거·대조 검사(되돌리면 FAIL) 보존.
- 테스트: 신규 `e2e/qa-journey.spec.ts`(J01~J10 역할별 독립 컨텍스트·단계 캡처), `playwright.qa.config.ts`(pc/mobile/mobile-webkit), `tests/display-time.test.cjs`. 현행화: bean-refund-closing(휴대폰 스튜디오 메뉴), comment-social(PC 입력 전제 → 휴대폰 제외 사유), mobile-shell(긴 목업 이름).
- 미해결: QA-B02 실제 베타 분야 0건·콘솔 분야 API 미배포(404)로 크리에이터 등록 불가. QA-E01 격리 DB 정책 10%/0일 ≠ 약관 20%/7일, 운영 DB 값 미확인. QA-P03 콘솔 대시보드 1440→390 축소 시 scrollWidth 460. 다음: 사용자 세션 수집(.local/qa-20261030-2351/beta/collect-sessions.cjs) 후 실제 베타 로그인 시나리오, QA-P01·P02 커밋·배포 결정.
- 원시 증거 `crefans_front/.local/qa-pcmo-20261031-0743/`(명령·시각·종료 코드·로그 SHA-256: logs/*.json, 소스 상태 source-state.json), 보고서 `crefans_front/output/pdf/crefans-qa-pcmo-20261031-0743/`(PC·Mobile·통합 HTML/PDF, traceability CSV/JSON, README, SHA256SUMS).

## 2026-10-31 QA 후속 활동 분야 콘솔 추가: 계약·증거 갱신 (미배포)
- 서비스 프론트 제품 코드는 이번 작업에서 변경하지 않았다. 형제 admin의 운영 설정에 분야 목록·추가 UI, server에 보호된 GET /admin/categories와 생성·수정 분리 검증을 추가했다. 상세 결정/검증은 두 리포 PROGRESS 최신 항목.
- 연결 근거: `components/crefans/studio/OverviewPages.tsx`의 ProfileFields가 model.categories를 선택지로 사용한다. 서버 격리 통합 검사에서 신규 분야가 studio/overview·bootstrap에 나타나고 studio/start로 저장되는 것을 확인했다. 실제 서비스 프론트의 가입 브라우저 시나리오나 실베타 검증 완료로 확대하지 않는다.
- 서버 관련32/32, 콘솔 단위11/11·전체E2E39/39(실API+대역)·빌드 통과. PC/390px 콘솔 화면 육안 확인. 원시 증거 형제 admin `.local/creator-categories-20261031/`. 기존 QA PDF는 당시 실행의 기록으로 유지한다.
- `../crefans_server/docs/platform-api.md` 의미 계약과 current-contracts.md 갱신 후 docs:record·check:docs를 수행한다. 해시 스냅샷은 제품 검사와 별개이며 범위 밖 기존 작업의 재검증을 뜻하지 않는다. 운영 배포·실베타 분야 추가/크리에이터 등록은 아직 미실행.

## 2026-10-31 시나리오별 QA 재검증·외부 검토용 보고서 (qa-20261031-final, 미커밋·미배포)
- 합격 기준: 기존97+확장23=120개 요구사항에 실행 테스트·실제 결과를 연결하고 로컬/실베타/실공급사 판정을 분리. ISO/IEC/IEEE29119-3 공개 개요, ISTQB CTFL4.0.1, OWASP 권한 교차, Playwright 세션 격리 공식 자료를 참고했으며 인증·완전 준수나 출시 승인을 주장하지 않는다.
- 최종 로컬: front check421/421, server433/433(48파일·결제키 환경 추가로49실행), admin check11/11, front E2E161통과·3건 데스크톱 제외(동일 모바일 검사 통과), admin E2E37/37. 초기 공유DB 충돌 실행은 제외·보존하고 서버→콘솔→갤러리 순차 재검증. 구형 auth_test 스키마/runner 환경변수 문제 보정 후 인증12/12·실MySQL 보안19/19. 실AWS opt-in 미실행.
- 제품 수정은 가입 성공 콜백의 submitted 상태 초기화 1곳. 완료 뒤 비밀번호 오류 노출을 수정 전 실패 대조 후 검증. 테스트만 현행화: 잠긴 글 후원 거부/구독 선행, 갤러리 기본 단계1, 콘솔 전용 관리자 분리, API 키 유무·필수값 계약. 권한 로직 완화 없음. 기존 다른 세션 작업 보존, commit/push/배포 없음.
- 실제 베타: 지정16회원의 분리된 쿠키로 로그인·본인 이메일·마케팅off·지갑 조회, 팔로우 원복, 비공개 팔로워/팔로잉 타인403·본인200, QA메시지1건, 회원의 관리자401, 테스트키환경, 10콩1100원 미결제 주문 멱등성·타인404, 로그아웃 격리 확인. HTTP27통과·1실패(활동 분야0개). 최초 잘못된 개인정보 목록 경로404 검사는 경로 수정 후 다시 검증. 비로그인8공개화면·15보호API·5헤더 확인. 앞선 실제SMTP 가입16/16 증거 연결.
- 차단/잔여: 실베타 분야0개로 크리에이터 등록과 구독자0/2/10명 구성이 중단. 테스트 분야1개 추가 승인받았으나 관리자 TOTP2회 거부로 재시도 중지. 현재 콘솔에 카테고리 추가 UI도 확인되지 않음(API 존재). 사용자 모바일 경로 admin.crefans.com/login, 로그인 후 /console/me#totp 안내. 실토스 승인·빌링·갱신·환불·은행·운영S3/CDN·복구·부하 미완료. npm audit 프로덕션 의존성 front7(critical1/high4/moderate2), server8(high2/moderate6), admin0. 악용 도달 가능성·호환 패치 평가 미완료로 종료기준 실패.
- 잔여 베타 데이터: 테스트 회원16개, 팬1→팬2 QA메시지1개, 미결제 충전주문1개. 팔로우/공개설정 원복·HTTP 검사 세션 로그아웃. 실제 승인·충전·프로모션 지급·후원·송금·운영DB 직접 수정 없음.
- 산출물: output/pdf/crefans-qa-20261031/ 의 PDF34쪽·HTML·요구사항 CSV/JSON·테스트 인덱스·공식 근거·증거 해시 목록. 원시 증거 .local/qa-20261031-final/ 및 signup-qa-20261031/. 120개 중 로컬 기준35PASS·80PARTIAL·4NOT_RUN·1FAIL이며 검사건수와 요구사항 완료율을 혼합하지 않는다. 전체 페이지 렌더, ID/수치/비밀 미포함/해시 대조와 문서 검증은 같은 증거폴더의 verification.json·logs/docs-*에 기록. 문서 해시 갱신은 제품 검사와 구분한다.

## 2026-10-31 초대된 16개 테스트 회원 가입 검수 완료 (실제 베타·실 SMTP)
- 범위는 회원가입과 가입 직후 로그인 확인만. test-creator-1~3/test-fan-1~13 총16주소의 코드 요청·실제 Gmail 수신·이메일 인증·회원가입 완료·로그인·본인 닉네임 프로필·로그아웃 모두16/16 확인. 첫 creator1 잘못된 인증코드 1회 거부도 확인. 초대 설정 변경 없음.
- 사용자에게16계정 필수 동의·만19세 조건·계정별 임의 비밀번호 비공개 저장을 묶어 확인받은 뒤 가입 제출. 시행일2026-10-30 약관/개인정보 필수 체크, 마케팅 모두off. PASS는 email-only UI에 없고 실제 본인/연령 인증 완료를 뜻하지 않는다. 크리에이터용 주소도 일반 회원가입까지만 완료했으며 크리에이터 신청/심사는 수행하지 않았다.
- 계정마다 서로 다른 테스트 비밀번호는 `.local/signup-qa-20261031/private/credentials.json`(디렉터리0700/파일0600/Git제외)에만 저장. 비밀번호·OTP는 공개 문서/증거에 미포함. 후속 QA 세션은 이 파일을 로컬에서 읽고 값을 채팅·로그로 출력하지 않는다. 기존 사람 비밀번호 재사용/변경 없음.
- Chrome 동일 프로필에서 계정별 순차 로그인→본인 프로필(닉네임)→설정 로그아웃→로그인 보호 확인. 동시 격리 세션 검증은 아님. 최종 브라우저는 로그아웃 상태. 결제/구독/후원/크리에이터 활동·DB 직접 변경·운영 배포 미실행. Gmail 수신함/스팸 분류는 미판정.
- 발견사항 `SIGNUP-UI-01`(경미,미수정): 가입 완료 모달 뒤 비밀번호 초기화에 따른 “비밀번호를8자 이상” 오류가 함께 보임. 가입/로그인 성공과 구분하여 추후 UI 수정 대상으로 남겼다.
- 증거 `.local/signup-qa-20261031/verification.json`, 계정별 `*-verified.txt`/`*-created.txt`/`*-login.txt`/`*-logout.txt`, `signup-complete.png`.16개 대상·필수/마케팅 동의·각 완료/본인 프로필/로그아웃 DOM·파일 권한/Git제외/비밀 미노출 대조 검증 종료0. 최초 증거검사에서 범위 밖 지갑잔액까지 단정한 assertion은 비동기 로드전 내 지갑 문구로 실패하여 잔액 완료 주장을 제거했다. 문서 검사 결과는 같은 폴더 `docs-record.log`/`docs-check.log`. 기존 타 세션 미커밋 작업 보존, 신규 commit/push 없음.

## 2026-10-31 오픈베타 역할별 QA 실행 (runId qa-20261030-2351, 테스트 코드만 수정·미커밋, 배포 없음)
- 지시: `.local/qa-handoff-20261030/prompt.txt`. 증거·보고서 `.local/qa-20261030-2351/`(report.html·report.pdf·trace.csv/json·defects.json·environment.json·logs·local·beta, 비밀 `private/` 700).
- 결과: 서버 49파일 410건 중 405 PASS·2 FAIL(QA-D03 결제 키 환경 결합)·2 NOT_RUN(구형 _test DB, 실 AWS)·1 skip. 프론트 단위 421/421, 콘솔 단위 11/11. 프론트 E2E 128건 → 124 PASS·1 FAIL(QA-D04)·3 skip(첫 실행 8 FAIL 중 7건은 의도된 UI 변경 뒤 낡은 기대값, QA-D06로 갱신). 콘솔 E2E 36/37(QA-D05 로그인 제한, 단독 PASS).
- 신규 `e2e/qa-cohort.spec.ts` + 서버 `tests/e2e-server.cjs` `cohort`·`cohort-expire`: C0/C2/C10·S01~S12·N0·G0 독립 BrowserContext 권한표(본문·미디어 GET/HEAD/Range 40조합, URL 공유·캐시 후 접근, 로그아웃 격리, 해지예약·만료·미사용 환불·열람 후 환불, 타인 주문·게시물, 잠긴 글 후원, 이중 결제) PASS. 대조: 서버 미디어 권한 검사 제거 시 FAIL 확인 후 복원.
- 실제 베타: 비로그인 G0만(공개 화면 8·보호 API 15 거부·보안 헤더 5) PASS. 지정 이메일 16개 계정 가입·로그인·콘솔 2차 인증·Gmail은 운영 서비스 계정 생성/비밀번호 입력이라 BLOCKED(사용자 직접). 실공급사(PASS·Toss 창·은행·SMTP 수신·Telegram) NOT_RUN.
- 2026-10-31 베타 로그인 QA 준비(실행 전): 사용자가 원격이라 Mac 로그인 불가 → "로그인만 사용자, 나머지 자동" 방식. `.local/qa-20261030-2351/beta/collect-sessions.cjs`(계정별 수동 로그인 → storageState를 `private/sessions/` 700/600에 저장, `--verify`), `beta/role-qa.cjs`(setup 크리에이터 3·멤버십 9·게시물 15 / subscribe 팬 12 토스 테스트 결제창 / card / checks 권한·미디어·공유URL·해지·환불·경합·로그아웃 / console 읽기 전용), 순서는 `beta/RUNBOOK.md`. 비밀번호·OTP·카드 입력은 하지 않음(사용자가 OTP를 제시했으나 사용 안 함). 선행 조건: 콘솔에서 16개 초대 등록·가입(폰 가능) 후 Mac에서 세션 수집. 만료(S05)는 베타 NOT_RUN 고정.
- 테스트 수정(미커밋): e2e/post-detail-gallery(닫기 24px)·post-share(Toast)·post-views(그려진 요소만 측정)·preview(긴 이름). Codex 미커밋 `e2e/beans.spec.ts` 후원 필터 테스트는 10-31 '볼 수 없는 글 후원 금지'와 충돌(QA-D04) — 손대지 않음.

## 2026-10-30 다른 세션용 역할별 전체 QA 실행 지시문
- 사용자 요청으로 `.local/qa-handoff-20261030/prompt.txt` 작성. 기존 별칭16개와 C0/C2/C10·12구독자·N0·기존 A0·격리 A1·G0 배정, 계정별 독립 BrowserContext/context.request·소유권 교차, 기존 출시 시나리오 ID 추적, 단위/DB/HTTP/E2E·실베타·공급사 대역 구분을 포함했다.
- 최신 정책 확인점을 명시: 초대 가입·email-only의 성인인증 아님, 프로모션 후원수익 출금 허용, 직접 충전/지급 잔액과 구분, 110원 충전/100원 가치·20%·10만원, 잠긴 게시물 후원 차단, 기존 snapshot·유효 법률문서 우선. 현재 배포/설정을 새 세션이 재조회하도록 했다.
- 승인 범위 제안은 지정 QA 계정·기능성 메일·토스 테스트 환경으로 한정. 실제 청구/송금·현금화 가능 프로모션 지급·운영 DB 직접 변경/장애주입·권한 확대·운영 배포는 자동 실행 대상에서 제외. HTML/PDF 보고·금액 대사·비밀정보 분리·잔여 QA 데이터 목록 요구.
- 이번 턴은 코드/공식 문서 대조와 지시문 작성만 수행. 제품 테스트·회원 생성·메일 발송·금융 실행 없음. 확인 근거/파일 해시/명령 결과는 `.local/qa-handoff-20261030/verification.json` 및 docs-check.log. 다음 세션은 해당 지시문을 읽고 사전 확인 후 실제 QA를 시작한다.

## 2026-10-30 QA 이메일 별칭 16개 생성 완료
- 사용자 요청으로 기존 Workspace 사용자에 test-creator-1~3/test-fan-1~13의 @crefans.com 별칭16개 추가. crefans.com은 grade.im의 사용자 별칭 도메인이므로 grade.im에 기본 별칭을 만들고 자동 생성된 crefans.com 주소16개를 확인했다. 기존 기본 별칭은 noreply/support/no-reply 3개로, 추가 후19/30개·11개 여유. 유료 사용자 추가0건.
- Google Admin 저장 성공 후 목록 반영 지연이 있었으며, 중복 검증에서 동일 사용자 소유로 확인된 재입력은 취소했다. 최종 새로고침한 기본19개 목록과 자동 생성된 crefans.com16개를 전체 대조, 누락0·중복0·저장 버튼 비활성(미저장 변경 없음) 확인. 실제 메일 발송/실수신·크레팬스 가입/초대는 실행하지 않았다. 공급사 안내상 이메일 반영은 최대24시간 소요 가능.
- 증거 front `.local/workspace-test-aliases-20261030/verified-aliases.json`, `verified-alias-section.txt`, `google-admin-crefans-aliases.png`, `status.json`. 관련 역할 배정은 docs/beta-role-test-plan.md. 제품 코드·운영 배포 변경 없이 기존 미커밋 작업 보존. 문서 검사 결과는 같은 폴더 docs-record.log/docs-check.log에 기록.

## 2026-10-30 QA 이메일 최소 수 산정 (조사·설계만)
- 기존0/2/10구독자와97개 출시시나리오/콩·콘솔 추가 기능을 대조. 신규 별칭16개=크리에이터3+팬13(12구독자/1비구독), 기존 최고 관리자 이메일 포함 고유 주소17개. 제한 운영자는 N0와 같은 이메일로 독립 Admin 계정 생성 가능(회원/관리자 테이블·인증 분리), 따라서 실제 로그인18계정. 기존17계정 표와 추가 운영자를 구분. 기존 별칭2개라면 총18/30,12개 여유.
- 조건: 초기 역할은 분리, 권한 교차 두 세션 유지, 상태·주문별 증거 기록, 정지/탈퇴는 마지막 또는 격리 fixture. 모든 상태 동시보존/상시 기준점 유지라면 별도 계정 추가. 선택 여유2개는 최소 아님. +주소 지원은 Google 공식문서와 normalizeEmail 코드로 확인, 실수신 미검증.
- 근거·실행경계: front docs/beta-role-test-plan.md 최신 산정절과 `.local/qa-mail-account-count-20261030/verification.json`.97개ID 누락0/산식 확인, 제품테스트·계정/메일별칭 생성·초대·운영변경 없음. PASS/실PG/은행·부하/복구 완료를 계정수로 주장하지 않음. 다음은 사용자가 생성 요청하면16개 또는 여유포함18개만 별칭으로 구성하고 초대·실수신 확인.

## 2026-10-31 /pilot-work: 앱 도움말·약관 개정본 표시·잠긴 게시물 후원·최소 출금 (운영 배포 guide-sync-20261031, 커밋 완료·푸시 안 함)
- FAQ 3문항 추가(콩 환불·유효기간, 구독·후원 정보 제공 동의 이유, 탈퇴 후 재가입 30일), 구독 FAQ에 동의, 신고 FAQ에 결과 알림. 서비스 안내에 '콩 후원' 카드·구독 동의 단계. 명칭 '오픈베타(가입은 초대 이메일)'. 이벤트에 프로모션콩 유효기간 5년·만료 알림·소멸 문장.
- 약관 화면: `/common` legal의 `terms-next`/`policy-next`를 '2026.11.30 시행 개정본 보기' 접이식으로 표시(`CommonPages.LegalPage`).
- 잠긴 게시물 카드: 후원 버튼 대신 후원 수만(`SocialPages.PostActions`, 서버 POST_ACCESS_REQUIRED와 짝).
- 멤버십 출금 화면 최소 금액: `creatorTerms.minimumWithdrawalKrw`(없으면 기본 10만 원). `tests/withdrawal-pin-ui.test.cjs` 신규(하드코딩 복원 대조 시 1건 실패).
- 검증: `npm run -s check` 421/421, 로컬 e2e 서버로 약관 개정본 표시 확인(390px), check:docs PASS. Codex 세션의 미커밋 후원 내역 작업과 `docs/audit/evidence.json`(그 작업 문서까지 반영해 재생성됨)은 커밋하지 않음. 배포는 운영 기준 bean-tip-filter-20261030 위에 이 세션 파일만 덮음(server PROGRESS 같은 날짜).

## 2026-10-30 밤 night-work: 소개서·가이드 ↔ 정책·코드 동기화 조사 (문서만, 코드 변경 없음)
- 문서: `crefans_front/.local/night-work/2026-10-30-2213.md` (22:13~22:21, 범위 소진으로 조기 종료).
- 숫자·소개서 수익 계산은 코드와 일치. 상위: 콩 규칙이 시행 약관에 없음(개정 공지 시점 결정), 구독·후원 제공 동의·보관 기간·즉시 삭제·재가입 30일 제한이 가이드·앱 FAQ에 없음, 세금 문구 약관 불일치, 전용 게시물 비구독자 후원 가능(가이드와 다름), 회사 귀책 환불은 운영자만, 가이드 검사가 원본 변경을 감지 못함, `FinancePages.tsx:67` 최소 출금 하드코딩. 결정 필요 9건은 문서 요약 참조.

## 2026-10-30 보낸 후원 구분 필터 운영 배포 (bean-tip-filter-20261030)
- 사용자 배포 요청으로 전체 후원/게시물 후원/프로필 후원 셀렉트와 API sourceType 필터를 프론트·API/worker에 반영. 직전 bean-history-20261030 대비 제품 소스 프론트3파일·서버3파일. DB migration·금융 정책 변경 없음, admin/DB/proxy 컨테이너 보존.
- 직전 구현 검증(front check420개, server build+beans31/openapi11=42개, E2E10개)의 제품·테스트 소스 SHA 일치를 확인하여 기존 결과를 사용. amd64 빌드2개 종료0, 이미지 내부 소스해시 서버230/프론트692파일 일치, 전송 checksum·이미지 검증·전환 종료0.
- 격리 빌드 및 운영 Chromium390/1280에서 전체28건→게시물14건/프로필14건, 2페이지→조건 변경 시1페이지, 검색 교집합0건, 초기화 전체복원, 가로넘침·페이지오류0 확인. 운영 /service/beans/tips 로그인 보호와 sourceType post/profile 비로그인 API401 확인. 모바일 캡처 육안 검수. 운영 회원의 실제 후원 내역은 조회하지 않았으며 실API 필터·타인 격리 검증은 로컬 격리DB/E2E 결과다. PG/은행은 대역, 운영 금융 쓰기 없음.
- 증거 front `.local/bean-tip-filter-deploy-20261030/verification.json`, 빌드·배포·운영 브라우저 로그와 스크린샷. 복구 설정 `/opt/crefans-backup-bean-tip-filter-20261030`, 직전 bean-history 이미지 보존. 이미지 keep3 정리 로컬·운영 각2개 삭제·오류0. 새 commit/push 없이 기존 미커밋 작업 보존. 앞선 미배포 항목은 당시 기록이며 이번 릴리스로 필터 배포 완료.

## 2026-10-30 보낸 후원 구분 셀렉트 필터 (로컬, 운영 미배포)
- 공용 SelectField로 기간 아래 전체 후원/게시물 후원/프로필 후원 추가. sourceType 상태·쿼리·초기화·빈 결과 연결, 선택 변경 시1페이지 복귀. 목업과 실제 API 모두 전체 내역에서 필터 후20건씩 페이지네이션·total 계산. 기존 검색/기간과 AND, 지갑 잔액/다른 내역 필터 불변.
- 서버 `beanHistoryFilter`가 post/profile만 허용(배열·객체·잘못된 문자열400). `BeansService.tips`에 post_id 유무 조건을 추가하며 본인 sender조건 유지. 제목/게시물 삭제 상태와 무관하게 후원구분 유지. OpenAPI와 관련 문서 갱신, DB 변경 없음.
- 검증: front check420개/타입/레이어, server build+beans31/openapi11=42개, E2E10개 모두 종료0. 27건 게시물 후원의20+7페이지/4건 프로필/타인내역/기간·검색 교집합/빈 결과/잘못된값 검사. 390/1280에서 공용 셀렉트 선택·2페이지→필터 변경 복귀·검색0건·초기화·실API query전달 확인, 가로넘침없음. 최초 단위 테스트 작성 중 잘못 중복된 기대값(profile)을 post로 수정 후 전체 재통과. 모바일 캡처는 셀렉트 애니메이션 완료 후 재촬영·육안검수.
- 증거 front `.local/bean-tip-source-filter-20261030/verification.json`, 실행로그·select/filtered 스크린샷. 실제 DB/API+PG/은행 대역 검증이며 운영 결제 없음. 현재 운영은 bean-history-20261030으로 이 필터는 미포함. 요청 시 프론트와 API/worker 함께 배포 필요. 기존 미커밋 변경 보존, commit/push 없음.

## 2026-10-30 콩 내역·후원 구분/신원 표시 운영 배포 (bean-history-20261030)
- 사용자 배포 요청으로 누적된 충전 주문·콩 이동·보낸 후원의 모바일 전체너비/간격, 아바타·인증배지·핸들, 아바타 위 후원 구분·18px 동전·메시지 위16px를 반영. 목업/실서비스 공용 표시 컴포넌트. 서버 후원목록 creatorAvatar/creatorHandle/creatorIsVerified 추가. 이전 tip-consent 기준 프론트6파일·서버1파일만 변경.
- 검증: front check 레이어/타입/419검사, server build+후원30검사, beans E2E7검사 모두 종료0. 추가 격리 DB에서 신원 필드 값·미등록null/false·타인내역0 확인(초기 검사 fixture의 필수 message 누락 수정 후 통과; 데이터는 롤백). PG·은행은 대역이며 운영 결제/후원은 실행하지 않음.
- amd64 API/프론트 순차 빌드 종료0, 이미지 내부 서버230/프론트692파일 소스해시 일치. 격리 빌드 컨테이너3페이지200·390/1280 메시지 간격/동전/배지 확인 후 제거. 운영 전송 checksum·이미지 검증·전환 종료0. API/worker/frontend 교체, admin/DB/proxy 컨테이너 보존, migration/정책 변경 없음. 건강검사200·비로그인후원목록401·기존가입/개인정보버전 유지.
- 운영 Chromium390/767/1280 ×3페이지9조합: 모바일 끝맞춤/16px 내부여백, 후원 구분 위치·동전18px·아바타·배지·핸들·메시지16px, 가로넘침/페이지오류0. /service 세페이지 로그인 보호 확인. 실제 운영 회원 후원내역을 로그인해서 열어보지는 않음. 모바일 운영 스크린샷 육안 확인.
- 증거 front `.local/bean-history-deploy-20261030/verification.json`, 빌드/검사/운영로그·스크린샷 같은 폴더. 복구 설정 `/opt/crefans-backup-bean-history-20261030`, 직전 이미지 tip-consent-20261030 보존. 이미지 보존규칙 keep3 적용: 로컬·운영 각2개 삭제, 오류0. 집IP SSH 지속허용 유지. 이번 배포에서 새 commit/push 없음; 기존 미커밋 작업 보존. 앞선 미배포 기록은 해당 시점 상태이며 이 항목으로 배포 완료.

## 2026-10-30 후원 구분 라벨에 동전 아이콘 (미배포, 커밋 완료·푸시 안 함)
- 사용자 요청: '게시물 후원'·'프로필 후원' 구분 라벨(`BeanAttribution.BeanTipKind`) 왼쪽에 기존 후원 동전 아이콘(`/brand/post-actions/support-coin-flat-v1.png`, 18px, 장식용 alt "")을 넣음. 보낸 후원·지갑 내역·스튜디오 받은 후원에 함께 적용.
- 검증: 390·1280px 캡처(보낸 후원 20개·스튜디오 받은 후원 2개 아이콘 표시), `npm run -s check`, e2e beans(아래 커밋 메시지 참조).

## 2026-10-30 후원 구분 왼쪽 동전 이미지
- 공용 BeanTipKind에 기존 포스팅 후원 동전 에셋 `/brand/post-actions/support-coin-flat-v1.png`를18px로 재사용. 게시물 후원·프로필 후원 문구 왼쪽6px 간격·세로중앙 정렬, 장식이미지 alt빈값·aria-hidden. 보낸 후원과 콩 이동 내역의 공유 구분 표시에 적용. 메시지 위16px 간격 유지.
- 검증: 관련 단위7개 PASS. 로컬 Chromium390/1280에서 tips/history4조합의 보이는 동전 로드·18×18px·문구 왼쪽6px·가로넘침없음 확인, 모바일 육안검수. 증거 `.local/bean-history-edge-20261030/coin-tests.log`, `coin-verification.json`, `coin-390.png`, `coin-1280.png`. 운영 미배포.

## 2026-10-30 보낸 후원 메시지 위 간격 수정
- 원인: 서비스 셸 `.root p`의 margin-top:0이 `.tipMessage`보다 우선해 모바일·PC 모두 실제 간격0px. `.historyItem>.tipMessage`에 margin16px 0 0을 적용하고 기존 모바일8px 선언 제거. 게시물 제목 링크 또는 프로필 정보와 메시지 박스 사이를 공통16px로 보정. 메시지 없는 항목에는 여백 추가 없음.
- 검증: 로컬 Playwright Chromium390/767/1280에서 게시물·프로필 후원 메시지 전 항목의 실제 간격16px, 가로넘침없음 확인(종료0). 모바일 스크린샷 육안검수. CSS만 수정하여 단위검사/빌드 반복 안 함. 증거 `.local/bean-history-edge-20261030/message-gap-verification.json`, `message-gap-390.png`, `message-gap-1280.png`. 목업/실서비스 공용 CSS이며 운영 미배포.

## 2026-10-30 보낸 후원 구분을 아바타 위로 이동
- 게시물 후원·프로필 후원을 각 항목 맨 위에 표시. 그 아래 아바타·이름·인증배지·핸들·콩 수량, 게시물 링크·메시지·시각 순으로 배치. 공용 BeanTipKind를 분리하고 BeanTipSource의 기본 동작은 유지하여 다른 사용처의 구분 표시는 보존.
- 관련 단위7개 종료0. 로컬 Chromium390/1280 각20항목에서 구분 위치가 아바타 위이며 중복 구분0, 아바타20개 로드·배지/핸들·가로넘침없음 확인. 모바일 스크린샷 육안 검수. 증거 `.local/bean-history-edge-20261030/kind-verification.json`, `kind-tests.log`, 최신 `identity-*.png`/`identity-browser.json`. 운영 미배포.

## 2026-10-30 보낸 후원 인증배지·핸들
- 아바타 옆 이름에 공용 CreatorName 인증배지, 아래 @핸들에 공용 MarqueeText 적용. BeanTip creatorHandle/creatorIsVerified를 목업 초기내역·새후원 및 실제 서버 후원목록 응답에 연결. 미인증은 배지없음, 핸들없음은 행생략.
- 단위9개·프론트typecheck·서버build 통과. 목업 PC/모바일 표시 검증은 front `.local/bean-history-edge-20261030/identity-*`. 운영 미배포·실API 응답 검증 미실행.

## 2026-10-30 보낸 후원 크리에이터 아바타
- 공용 BeanHistoryView 크리에이터 링크에 공용 Avatar36px 추가. creatorAvatar 선택필드를 BeanTip 및 목업 초기내역/새후원 데이터에 연결. 서버 후원목록 creators조회에서 avatar를 선택해 creatorAvatar로 반환(미등록null), 기존권한/결제/후원처리 불변.
- 검증: 프론트 bean-history/bean-wallet-pages 9검사·typecheck 종료0, 서버 npm run build 종료0. 목업 Chromium390/1280에서 각20항목 아바타20개·이미지로드·가로넘침없음 확인, 모바일 육안확인. 증거 front `.local/bean-history-edge-20261030/avatar-*`. 실API 수신 검증과 운영 배포는 미실행.

## 2026-10-30 콩 이력 모바일 세로 간격 후속 보정
- 필터 내부12px, 필터→건수20px, 건수→첫 항목16px. 항목 상하24px(첫 항목 위16px), 날짜→정보12px, 금액4px/메타6px/후원 내용8px/버튼12px로 관련정보 묶음. 기존 전체너비·좌우16px 유지, PC는 변경하지 않음.
- Playwright 3페이지×390/767/1280px9조합에서 양끝·내부패딩·가로넘침 확인, PC전후 동일. 후원 목록 육안검수. CSS전용 수정으로 제품 단위검사 반복 안 함. 증거 `.local/bean-history-edge-20261030/spacing-verification.json`, `spacing-after.json`, 최신 after-*.png. 운영 미배포.

## 2026-10-30 콩 이력 3페이지 모바일 전체 너비 목록
- 충전 주문·콩 이동 내역·보낸 후원의 공용 BeanHistoryView에 historyPage 클래스 추가. 767px 이하에서 래퍼 최대너비 해제, 목록 좌우-16px, 항목 간격0/테두리0/모서리0/내부16px. 메시지·알림 모바일 목록과 같은 좌우 패딩이며 PC는 유지. 목업·실서비스 공용 표시 컴포넌트에 적용.
- 검증: 로컬 Playwright 3페이지×390/767/1280px 전후9조합. 모바일 양끝0/viewport·안쪽16px·테두리/모서리0·가로넘침없음, PC전후측정동일. 충전 주문 스크린샷 육안확인. 기존 bean-history/bean-wallet-pages 검사 로그 및 소스SHA·HEAD·측정증거는 `.local/bean-history-edge-20261030/`. 운영 배포 요청 없음, 로컬만 수정.

## 2026-10-30 후원 창 닉네임·핸들 간격 축소 (운영 배포 tip-consent-20261030, 커밋 완료·푸시 안 함)
- 사용자 지적: 아바타 오른쪽 닉네임과 아래 핸들 사이가 너무 넓음. 측정 결과 margin 4px에 닉네임 줄높이 1.6(25.6px)·핸들 줄높이 1.6(22.4px)의 위아래 여백이 더해져 글자 사이가 약 13px.
- `beans.module.css`: 핸들 margin-top 0·line-height 1.4, 닉네임(내부 마키 포함) line-height 1.35. 측정 후 상자 간격 0px(닉네임 23px·핸들 20px), 390·1280px 후원 입력·확인 창 캡처 확인. 아래 안내 문구 간격은 그대로.
- 검증: `npm run -s check` 통과, e2e beans·marquee-text 통과(아래 커밋 메시지 참조).

- 운영 배포 2026-10-30 KST `tip-consent-20261030`(`crefans_front/.local/tip-consent-deploy-20261030/`): build·capture_before·ship exit 0, 마이그레이션 없음, 관리자 콘솔 소스 변경 없음. 배포 스크립트가 비로그인 후원 401/403, signupReady=true, 처리방침 2026-10-30.3을 확인. 외부 확인: signupReady True, 처리방침 2026-10-30.3에 후원 제공 문단, 비로그인 POST /creators/x/tips 401. 이미지 정리 로컬·운영 보존9·삭제3·오류0. 실제 회원 후원 1건은 미실행.

## 2026-10-30 후원 확인창 크리에이터 제공 동의 + 확인 항목 상단 정렬 (운영 배포 tip-consent-20261030, 커밋 완료·푸시 안 함)
- 후원 확인 대화상자에 받는 사람·항목·목적·보유 기간과 '(필수) 제공 동의' 체크, 체크 전 '확인하고 후원하기' 비활성. 요청에 creatorProvision(TIP_PROVISION 버전) 전송.
- 사용자 요청 "vertical align top": 멤버십 확인창 `.summaryRows` 행과 후원 동의 `.provisionRows` 행을 align-items:flex-start로 맞춰 여러 줄 값 옆 라벨이 위에 붙도록 함.
- 검증: `npm run -s check` 419/419, e2e beans 7/7(목업 동의 전 비활성 확인 + 실 API 후원이 동의 체크 후 성공), marquee-text 17/17, 390·1280px 후원 확인창 캡처 확인, check:docs PASS.

## 2026-10-30 구독 시 크리에이터 정보 제공 동의 화면 + 초대 가입 개방 (운영 배포 signup-open-20261030, 커밋 완료·푸시 안 함)
- 멤버십 선택 확인창에 받는 사람·제공 항목·목적·보유 기간과 '(필수) 크리에이터 제공 동의' 체크 추가, 두 체크가 모두 있어야 '확인하고 계속'. 주문 요청에 creatorProvision 버전(`lib/crefans/creator-provision.ts`, 서버와 같은 문구) 전송.
- 검증: `npm run -s check` 419/419, crefans-creator 단위에 동의 필수 검사 추가(동의 무시 대조 시 1건 실패), marquee-text e2e 17/17 + 375px 확인창 캡처 확인. 문서 check:docs PASS(release-test-scenarios·service-api-binding 갱신).
- 서버 쪽 결정·근거·배포는 server PROGRESS 같은 날짜 항목.

## 2026-10-30 /pilot-work K2~K14 합의·반영 (운영 배포 totp-pilot-20261030 + 가이드, 커밋 완료·푸시 안 함)
- 결정: 운영자 TOTP 즉시(미등록 7일 유예) / 세금 문구 중립("세금 처리 방식(원천징수 여부 포함)은 정식 정산 전에 안내합니다.") / 콩 10% 공제·만료 소멸은 현행 유지 / 처리방침 개정은 약관 초안에 묶음 / 탈퇴자 문의 3년 보존·DM 상대방 쪽 보존 / 콩 미수금만 콩 출금 차단 / 백업 최대 7일 / 탈퇴 시 충전콩은 지갑 환불 안내(프로모션콩 소멸) / 멤버십은 중개 구조 유지+고지 보강 / 다음: 요청량 제한 → 옛 경로 리다이렉트 → 덤프 정리 자동화·배포 전 테스트.
- 반영: server TOTP(`admin-totp-core.ts`·`admin-totp.ts`, 마이그레이션 `20261030230000_admin_totp`, 로그인 2단계·복구코드·재사용 거부·5분 5회 제한·유예 후 self 경로만), 콩 미수금만 콩 출금 차단, 탈퇴 시 콩 버킷별 안내, 파기(DM 보존·문의 3년 후 삭제·CI 해시 삭제). admin TOTP 화면(로그인 2단계·등록·복구코드·유예 배너·403 이동). front 탈퇴 창(크리에이터 조건은 크리에이터에게만, 충전 내역 환불 링크), 콩 미수금 시 출금 버튼 비활성, 세금 문구. guide 콩 환불·유효기간, 미수금·탈퇴 전 출금, 저작권 수령인(전화·주소)·임시조치 안내, 세금 문구, 소개서 PDF 재생성. 덤프 정리 스크립트 `crefans_front/infra/platform/backup-retention.py`(운영 계획 실행: 21개 142MB 모두 7일 이내 → 삭제 0). 런북 백업 리전 서울. 약관 초안 13~18번·법령 원문 확인 절.
- 법령 원문(첨부 다운로드·추출, 2026-10-30): 표준약관 제3조제4항 7일/불리 30일, 소분기준 별표Ⅱ에 충전 캐시 환급 공제 근거 없음(10%는 구독 해지), 신유형 상품권 표준약관 제5·7·8조(90/95%·5년), 시행령 별표(유료 판매 주목적 제외 가능), 통신판매업 면제 50회 미만·간이과세자.
- 검증(2026-10-30 KST): server 관련 10파일 전부 통과(admin-totp 3·beans 30·pilot-followups 4·openapi 11·admin-operators 7·admin-console 12·auth-hardening 4·moderation 7·finance 9·beta-policy 11·jobs 2), 대조 TOTP 3종·미수금/탈퇴/파기 3종 실패 확인. front check 419/419(탈퇴 창 대조), e2e 15/15. admin npm test 11/11, e2e 25/25(에이전트 대조 8종). 문서검사 PASS, 가이드 격리 빌드·check 통과.
- 배포: API/worker/admin/front(마이그레이션 admin_totp 적용, DB·proxy 보존), 가이드 정적(44파일 SHA 일치). 운영 확인: health 200, 콘솔 로그인 200, 비로그인 TOTP 등록 401. 이미지 정리 각 3개.
- 커밋: front 8·server 8·admin 3 커밋(파일 단위 목적별), 가이드 `git init`(main) 첫 커밋. 현재 브랜치 이름(feat/iphone-input-zoom 등)은 내용과 다름 — 정리 미결. 푸시 안 함. 커밋 제외: front 루트 스크린샷·prod.json·output/pdf(QA 산출물).
- 미확인·남은 일: 실제 인증 앱으로 운영 콘솔 TOTP 등록(사용자 직접, 7일 유예), 실제 토스 부분취소·메일 발송, 덤프 정리의 정기 실행(다음 묶음), 원천징수 세무 확정.

## 2026-10-30 콩 환불 동결 핫픽스 (운영 배포: refund-hotfix-20261030, 미커밋)
- 원인(오후 night-work 1순위, 격리 DB 재현): 우리 부분취소로 토스 상태가 PARTIAL_CANCELED/CANCELED가 되면 `beans.service.ts` applyProvider가 무조건 freezeCharge → 충전 disputed·후원받은 lot 동결·미수금.
- 수정(server `src/platform/beans.service.ts`): 취소액(totalAmount−balanceAmount) ≤ refunded_amount+처리 중 환불액이면 정상, 넘을 때만 동결. 결과 불명 환불 대사(tick `beans-refund`, `reconcileRefund`: PG 기록에 취소가 있으면 완료, 없으면 같은 멱등키 `bean-refund-${id}`로 재요청). 완료·복원은 bean_refunds 행 FOR UPDATE 후 processing 재확인(동시 처리 1회). 같은 requestId 재요청이 failed면 409 BEAN_REFUND_FAILED. 환불은 판매 승인과 분리(`keyEnvironment`). front: `beanRefundOutcome`(lib/crefans/bean-refund.ts)으로 done만 "환불했어요", processing은 "확인하고 있어요", 확정 거절 시 새 requestId. admin Beans.tsx: 처리 중 표시·확정 거절 시 새 requestId.
- 검증(14:52 KST): server platform-beans 28/28(2회), 신규 3테스트(모니터 정상 유지·외부 취소는 동결 / 대사 완료·재요청·동시 2회 1회 반영·거절 후 409 / 판매 승인 off에도 환불). 대조 4종(옛 판정·재확인 제거·판매 승인 의존·failed 재요청) 모두 실패 확인 후 원복. front check 418/418(대조 1종), e2e 14/14. admin npm test 8/8, e2e 21/21(신규 1, 대조 2종).
- 배포(14:5x KST): API/worker/admin/front, 마이그레이션 없음, DB·proxy 보존. 운영 확인: health 200, 비로그인 refund-quote 401, 베타 목업 환불 흐름 정상·오류 0. 이미지 정리 로컬·운영 각 3개.
- 미확인: 실제 토스 부분취소. 이미 동결된 충전 여부는 사용자 결정(2026-10-30 "안해도됨")으로 운영 DB를 조회하지 않음 — 베타 테스트 결제라 환불 사용자가 없다고 판단. 동결 문의가 오면 수동 복구.

## 2026-10-30 오후 night-work 조사 문서 (문서만, 코드 변경 없음)
- 위치: `crefans_front/.local/night-work/2026-10-30-1414.md` (14:14~14:32, 결정 질문 K1~K14).
- 상위: ① 정상 콩 환불 뒤 PG 감시가 충전을 차지백으로 동결(pilot-followups 회귀, 재현) ② 안전성 확보조치 유예 조항 10/31 시행 — 운영자 2차 인증 없음 ③ 콩 환불 processing 대사 없음·프론트/콘솔이 실패를 완료로 안내 ④ 운영 코드 미커밋·가이드 git 없음 ⑤ 운영 IP 요청량 제한 없음 ⑥ 원천징수 의무 가능성 vs 세금 문구.

## 2026-10-30 콩 환불·유효기간 안내·미수금·탈퇴 전 전액 출금 화면 (미커밋, 운영 배포 pilot-followups-20261030)
- 배포(2026-10-30 KST 사용자 "배포"): API/worker/admin/front `pilot-followups-20261030`, 마이그레이션 `20261030200000_pilot_followups` 운영 적용(배포 스크립트가 직전 mysqldump 백업), DB·proxy 컨테이너 보존. 폴더 `crefans_front/.local/pilot-followups-deploy-20261030/`(server 15·admin 4·front 18 파일). 운영 확인: 비로그인 refund-quote·admin receivables 401, health 200, 베타 목업 충전 내역 환불 신청 버튼 10·대화상자, 충전 화면 10%·5년 안내, 콘솔 로그인 안내 문구 없음, 페이지 오류 0. 이미지 정리 로컬·운영 완료. 미확인: 운영 worker의 새 작업(member-notices·bean-expiry·receivables) 실행 결과(운영 DB/로그 읽기는 권한 정책상 하지 않음), 실제 토스 부분취소·메일 발송.
- 지갑 충전 주문: 결제 완료 주문에 "환불 신청"(환불된 수량<주문 수량일 때) → refund-quote 대화상자(환불 콩 수·결제 금액 기준·공제액·환불 예정 금액·원결제수단/카드 3~4영업일 안내) → refund(requestId는 대화상자당 1개 유지) → 스낵바·지갑 재조회. 환불된 주문은 "환불 N콩 · 금액". 지갑 첫 화면에 expiringSoon 한 줄. 충전 화면에 환불·유효기간 4줄(`beanRefundNotes`).
- 스튜디오 수익 현황·출금 신청·콩 후원·출금: 미수금·탈퇴 준비(closingBlockers) 안내, closingBlockers가 빈 배열일 때만 "탈퇴 전 전액 출금"(금액=전액, closing:true). 회원 탈퇴 창에 크리에이터 조건 한 줄(서버 오류 문구는 기존 오류 영역에 표시).
- 목업: `lib/crefans/bean-refund.ts`(서버 beanPolicy D6 규칙 복제, 오래된 충전부터 사용된 것으로 미사용분 계산), useMockBeans 환불·만료·closing, useMockFinance closing 차단 규칙(판매 중 멤버십·남은 구독 기간·미수금, 보류/처리 중 수익 EARNINGS_PENDING), 하늘 페르소나 멤버십 미수금 1건. 기존 버그 수정: 목업 콩 refresh가 매번 새 query 객체를 저장해 /preview/studio/beans에서 무한 갱신·이동 불가였음.
- 검증(13:01~13:03 KST): tsc 0, check 417/417(신규 tests/bean-refund.test.cjs 11), e2e bean-refund-closing 4 + beans 7 + promotion-payout 3 + comment-social 7 = 21 통과(서버 dist 재빌드 없이 임시 설정으로 실행). 대조 4종(공제 0·만료 줄 제거·closing 항상 허용·항상 금지) 각각 실패 후 원복 cmp 일치.
- 미확인/차이: 실제 API·토스 부분취소 연결 화면 미검증, 서버는 콩 출금을 모든 종류의 미수금에 막지만 목업 콩 출금은 미수금을 모름, 목업 회원 탈퇴는 크리에이터 차단 규칙 미반영.

## 2026-10-30 /pilot-work 정책 동기화 (운영 배포: pilot-sync-20261030 + 가이드 pilot-sync-20261030, 미커밋)
- 조사: 읽기 전용 3갈래(콩·정산/세무/약관·댓글/알림). 주의: 조사 지시 오류로 나온 "후원받은 프로모션콩 출금 불가"는 오탐 — 10/26 승인대로 후원받은 프로모션콩은 출금 가능(회사 부담), 운영자 직접 지급분만 불가. 상호 '좋아하는일해야지'도 정상.
- 합의(사용자 클릭): ① 약관·운영정책·처리방침은 한 번에 새 버전 초안만(`crefans_server/docs/terms-draft-20261030.md`, 운영 미반영, 시행 전 개발 표시) ② 세금 문구 = "크레팬스는 정산 금액에서 세금을 떼지 않으며, 소득 신고·납부는 크리에이터 본인이 합니다." ③ 후원받은 콩(일반·프로모션) 보류 = 후원 시점+7일 ④ 댓글·알림 안내 전부 ⑤ 권리침해·불법촬영물·저작권 신고 접수 = 대표 박경호·khpark@crefans.com ⑥ 서버·프론트·콘솔 배포+가이드 반영.
- 반영: server `beanPolicy.tipHoldDays=7`, `beans.service.ts` tip lot release_at=후원+7일(이전엔 충전 lot 상속, 후원 프로모션콩 즉시 출금 가능했음). 세금 문구: front support.ts·creator-payout-policy.ts·ServiceGuidePage.tsx, guide payouts·payout-setup·income-scenarios·service-introduction.mdx, 소개서 HTML+PDF 재생성(13쪽 경계검사). 보류 문구: 스튜디오 출금 안내·가이드·소개서·콘솔 초대 툴팁·platform-api.md·admin README. 댓글·알림: 알림 탭 고정 목록 멤버십·댓글·메시지·새 게시물, 알림 설정 안내, FAQ 4문항, 서비스 안내, 가이드 4문서(게시물·메시지/알림·커뮤니티·고객센터), types·preview-pages 태그 10명.
- 검증(2026-10-30 KST): server platform-beans 22/22(신규 "후원 후 7일" 테스트; 기존 지급 테스트는 7일 경과 헬퍼), 대조(옛 상속 규칙으로 되돌리면 신규 테스트 실패) 확인. front check 406/406, e2e comment-social·comment-edit-delete·beans·promotion-payout 21/21, 알림 탭 대조 실패 확인. admin tsc·invites e2e 3/3. 문서검사 PASS(초안 manifest 등록). 가이드 격리 빌드(Node 22.23.4)·check:guides 0, 결과물에 '원천징수' 없음.
- 배포: API/worker/admin/front pilot-sync-20261030(마이그레이션 없음, DB·proxy 보존), 가이드 정적 102파일(8페이지·PDF·검색색인 변경, 44파일 SHA 일치, 6컨테이너·Caddy 불변, 원복 guide-before-pilot-sync-20261030). 운영 확인: 알림 탭 4종, FAQ 댓글·차단·세금 새 문구(원천징수 없음), 스튜디오 "후원 후 7일 보류", 가이드 payouts 새 문구, health 200. 가이드 capture_before의 이전 릴리스 경로를 bean-wording으로 고친 뒤 실행(첫 시도는 사전검사에서 중단, 변경 없음).
- 미결(약관 초안 시행 전 개발): 콩 환불·유효기간·만료 안내, 지급 후 미수금, 조치 알림·공개 사유, 크리에이터 탈퇴 조건, 메시지·문의·CI 해시 파기, 등급 변경, 통신판매업 신고 후 번호 표시. 지급자 원천징수 의무는 세무사 확인 전 미확정. 댓글 요청량 제한(분당5·시간당60)은 미구현. service-hierarchy.md(사용자 원문 계층도)의 알림 분류는 손대지 않음.

## 2026-10-30 피드·프로필·사진 크게 보기 댓글에 신고·태그 연결 + 댓글 버튼 44px (운영 배포: comment-touch-20261030, 미커밋)
- 원인: 피드 카드가 넘기는 댓글 묶음(`SocialPages.tsx` PostCard inline)에 reportComment·mentionCandidates·basePath가 빠져 상세 화면에만 신고·"@" 목록·태그 링크가 있었음. 묶음과 PostCardModel 타입에 추가.
- 터치 기기(pointer:coarse)에서 답글 달기·수정·삭제·신고 버튼 최소 44×44px(줄이 커짐, 겹치지 않음). PC는 그대로.
- 검증(11:24 KST): check 406/406, e2e comment-social 6 + comment-edit-delete 4. 대조: 묶음 연결 제거→피드 테스트 실패, 44px 규칙 제거→터치 테스트 실패, 원복 확인.
- 배포(11:27 KST): 프론트만 교체, API/admin/DB/proxy 보존. 운영 확인: 상세·피드·프로필 각각 신고 버튼 8·태그 링크 21, 휴대폰 신고 버튼 44.2×44px, health 200(`.local/comment-touch-deploy-20261030/live-touch.png`). 이미지 정리 로컬·운영 완료.

## 2026-10-30 D9 댓글 묶음 + 답글의 답글 — 운영 배포 완료 comment-social-20261030 (미커밋)
- 배포(2026-10-30 10:42 KST): API/worker/admin/front `comment-social-20261030`, 마이그레이션 없음("No pending migrations"), DB·proxy 보존. 폴더 `crefans_front/.local/comment-social-deploy-20261030/`(source-delta: server 6·admin 1·front 10 파일, next-env.d.ts는 e2e 생성물이라 제외). 운영 확인: 비로그인 mention-candidates·reports·admin 댓글 숨김 401, health 200, 베타 /preview/post/morning 태그 링크 21·댓글 신고 버튼 8·답글의 답글 버튼 3·"@하" 태그 후보 4·페이지 오류 0(live-preview.png). 이미지 정리 로컬·운영 각 3개 삭제·오류 0. 실회원 계정 실사용은 미확인.
- 차단: 게시물 작성자가 차단한 회원은 새 댓글·답글 403 COMMENT_BLOCKED, 기존 댓글은 유지.
- 알림(type comment, 목록 분류 '댓글'): 댓글→게시물 작성자, 답글→원 댓글 작성자(스튜디오 답글 포함), 태그→태그된 사람. 1인 1건, 작성자 본인·차단 관계 제외. bootstrap 알림 type은 한글 분류명으로 변환(subscription→멤버십, message→메시지, content→새 게시물, comment→댓글) — 이전엔 영어 값이 칩으로 보였음.
- 멘션: 서버가 본문 "@이름"에서 판별(게시물 작성자 페이지 이름·닉네임 + 보이는 댓글 작성자, 같은 이름 2명 이상·본인 제외, 최대 10). 수정 시 재판별. GET /posts/:id/mention-candidates({name,image}, 열람 기록 없음). 프론트: "@" 입력 시 목록(↑↓·Enter/Tab·Esc, 모바일은 입력창 위), 본문 안 파란 링크(/creator/:id). 팬 화면 칩 목록 대신 본문 표시(스튜디오 칩은 그대로).
- 댓글 신고: POST /reports kind=COMMENT, 댓글 행 "신고" + 사유 대화상자. 콘솔 신고 목록에 댓글 내용, "댓글 숨기고 처리 완료". POST/GET /admin/comments/:id/moderation(숨김 시 목록 제외·댓글 수 감소).
- 결정(D9): 해지 회원 자기 댓글 삭제는 선택 안 됨(현행 유지).
- 검증(2026-10-30 10:25 KST): server tests/platform-comment-social 6/6, moderation 7/7, studio-replies 5/5, beta-policy 11/11, openapi 11/11(158 경로). 대조 5종(차단·작성자 제외·동명 태그·숨김 신고·스튜디오 알림) 모두 실패 확인 후 원복. front check 406/406, e2e comment-social 4 + comment-edit-delete 4, 대조 4종(링크·신고 버튼·모바일 위치·Enter 선택) 실패 확인. admin e2e 7/7(신고 숨김 대조 1종 실패 확인), typecheck·lint·npm test 8/8. docs check PASS.
- 미검증: 실제 iPhone 한글 IME에서의 "@" 목록 동작(Playwright는 IME 조합 미재현), 운영 DB 반영.
- 근거: server `src/platform/service.ts`(addComment·resolveMentions·mentionCandidates·report), `moderation.ts`(moderateComment), `studio.service.ts`(createReply 알림); front `components/crefans/CommentMention.tsx`, `SocialPages.tsx`, `CommentComposer.tsx`; admin `src/components/console/Console.tsx`.

## 2026-10-30 답글의 답글 (comment-social-20261030으로 배포됨, 미커밋)
- 답글마다 "답글 달기" 버튼(삭제된 원댓글 스레드 제외 — API가 INVALID_PARENT). 같은 스레드(원댓글 parentId)에 "@이름 "을 미리 채운 입력창이 답글 목록 아래 열림. 서버 변경 없음, mentions 필드는 쓰지 않음(D9 멘션 본 구현 때 연결).
- 근거: `components/crefans/SocialPages.tsx` CommentItem(replyButton/replyForm), e2e `e2e/comment-edit-delete.spec.ts` 4번째 테스트.
- 검증(09:53 KST): `npm run -s check` 406/406, e2e 4/4. 대조: 답글 버튼 제거·"@이름" 미입력 변형 각각 실패 확인 후 원복. SHA-256 SocialPages.tsx 0564b3ca…, spec 035f7b25…
- night-work D1~D11 사용자 답변은 night-work 문서 "결정 결과" 절에 기록. D5: 통신판매업 신고는 회사, 세금 신고는 크리에이터 각자(플랫폼 원천징수 안 함; 지급자 의무 여부는 세무사 확인 전 미확정).

## 2026-10-30 night-work 조사 문서 (문서만, 코드 변경 없음)
- 위치: `crefans_front/.local/night-work/2026-10-30-0714.md` (07:14~07:48, 주제 39, 결정 질문 D1~D11).
- 상위: 서버 밖 DB 백업 없음 / 멤버십 PG 입금 대사 화면 없음(공개 후 수익이 출금 가능으로 안 넘어감) / 불법촬영물·권리침해·저작권 수령인 절차 없음 / 지급 후 환불 회수 장치 없음·후원 콩이 충전일 보류 승계 / 원천징수·통신판매업 미비 / 콩 실판매 전 약관·고지·환불·잔액 집계 필요 / 운영자 2차 인증·내부 관리계획 없음 / 크리에이터 탈퇴·파기 범위 / 댓글 차단·신고·열람기록·알림 / 옛 화면 경로 노출.

## 2026-10-30 팬 답글 달기 (댓글 아래 인라인 입력, 운영 배포: reply-20261030, 미커밋)
- 운영 배포(프론트만, 2026-10-30 07:1x KST): FRONTEND_IMAGE만 교체, API·콘솔·DB 유지. beta /preview/post/morning에서 답글 달기 9개(삭제 자리표시 제외)·입력창 열림 확인. 이미지 정리 로컬·운영 오류 0. 근거 `.local/reply-deploy-20261030/`. 실회원 계정으로 답글 등록은 직접 확인하지 않았다.
- 요청: 특정 댓글에 답글을 달 수 있게, 입력은 1번안(그 댓글 바로 아래 입력창). 서버는 이미 `parentId`(최상위·삭제/숨김 아닌 댓글만, 2뎁스)를 받으므로 변경 없음.
- `SocialPages.tsx`: 살아 있는 최상위 댓글의 시간 줄에 "답글 달기"(삭제 자리표시·답글·readOnly에는 없음). 누르면 아래에 textarea(1000자, 자동 포커스, "○○님에게 답글")+취소/등록. 등록 성공 시 입력 닫고 그 댓글의 답글을 다시 불러와 펼친다.
- `addComment(postId, body, parentId?)`: 실모델은 `{body,parentId}` POST 후 목록 재조회(답글 수 갱신). 목업은 부모 아래에 추가·replyCount·댓글 수 +1, 삭제된 부모는 INVALID_PARENT. 목업 loadReplies가 직전 렌더의 답글을 읽던 문제를 ref로 고침(답글 등록·수정·삭제 직후 목록이 바로 맞음).
- 검증: `npm run -s check` 406/406, crefans-social 33, service-access-state 4, e2e comment-edit-delete chromium 3/3(상세·피드 답글 흐름 추가). 대조: readOnly 답글 허용·UI parentId 누락·실모델 parentId 누락·목업 삭제 부모 허용 → 단위 실패, 목업 옛 답글 읽기 → e2e 실패. 삭제 부모 가드 제거는 실패하지 않음(자리표시 행은 시간 줄을 그리지 않아 이중 방어). docs check PASS.

## 2026-10-30 댓글 수정·삭제·수정됨·삭제된 댓글 표시 (운영 배포: comment-edit-20261030, 미커밋)
- 운영 배포(2026-10-30 06:55 KST, comment-edit-20261030): API·worker·콘솔·프론트 교체, 마이그레이션 20261030140000_comment_edited 적용(로그 확인), DB 백업 /opt/crefans-backup-comment-edit-20261030. 확인: 로그인 없는 댓글 DELETE 401, beta /preview/post/morning에서 이탤릭 삭제 표시·수정됨·수정/삭제 버튼, 콘솔 CSS에 새 스낵바. 이미지 정리 로컬·운영 각 3개 삭제·오류 0. 근거 front `.local/comment-edit-deploy-20261030/`. 실회원 계정으로 댓글 수정·삭제는 아직 직접 확인하지 않았다. 폰트 되돌리기 스크립트(rollback-font.sh)는 이전 콘솔(스낵바·로딩 규칙 이전)로 돌아간다.
- 요청: 피드·갤러리 오버레이·프로필·상세 어디서든 내 댓글을 수정·삭제할 수 없었고, "수정됨"과 이탤릭 "삭제된 댓글입니다."가 목업에 없었다.
- `SocialPages.tsx` CommentRow: 내 댓글·답글(`own`)이고 readOnly가 아니면 시간 뒤에 수정·삭제 텍스트 버튼. 수정은 같은 자리 textarea(1000자)+취소/저장, 삭제는 확인 Dialog. `edited`면 "· 수정됨", `deleted`면 작성자 없이 이탤릭 "삭제된 댓글입니다."(답글 토글 유지). 답글을 바꾸면 그 답글 목록을 다시 불러온다. 피드 카드·오버레이용 inline 모델에도 edit/delete를 넘긴다(빠뜨리면 피드·오버레이·프로필에서 버튼이 사라짐 — e2e로 대조 확인).
- 실모델 `useServiceModel`: PUT/DELETE `/posts/:id/comments/:commentId` 후 댓글 목록 재조회, 삭제 성공 시에만 게시물 댓글 수 -1. 목업 `useMockSocial`: 답글을 상태로 옮기고 같은 규칙(본인만, 답글 남은 부모는 자리표시, 답글 0개가 된 자리표시는 제거). 목업 데이터에 내 댓글(팬지민)·수정됨·삭제된 부모를 넣었다.
- 검증: `npm run -s check` 404/404, `tests/crefans-social` 31(신규 2), `tests/service-access-state` 4(신규 1), e2e `comment-edit-delete.spec.ts` chromium 2/2(상세 수정·삭제 흐름, 피드·오버레이·프로필 표시). 대조 8건 모두 실패 확인: own 조건 제거, 자리표시 제거, 수정됨 제거, 목업 작성자 검사 제거, 목업 자리표시 제거, 실패한 삭제에도 수 감소, PUT→POST, inline 모델에서 edit/delete 누락. docs:contracts/record/check PASS(routes 155).
- 남은 것: 서버(마이그레이션 20261030140000_comment_edited)와 함께 배포 승인 대기. 실서비스 화면 수동 확인은 배포 후. 같은 작업 트리에 /ux-spinner 변경(콩 내역·스튜디오 리포트)도 미커밋으로 있다.

## 2026-10-30 로그인 필요 화면 모바일 좌우 여백을 홈과 같게 (운영 배포: signin-gutter-20261030)

- 사용자 제보(스크린샷): 로그인이 필요해요 화면의 좌우 여백이 홈의 약 2배. 원인 `account.module.css` `.signInPrompt{padding:48px 16px}`가 본문 여백 16px 위에 16px를 더함. 모바일(767px 이하)에서 padding-inline:0.
- 검증: 신규 `e2e/signin-prompt-gutter.spec.ts`(390px에서 푸터 링크 줄 좌우 16px) 통과, 대조(16px 복원 시 실패), 390px 캡처 확인, front check 401/401.
- 배포: 프론트만, 기준 like-hover 소스에 CSS 1파일. 운영 CSS에 규칙 반영 확인. 증거 `.local/signin-gutter-deploy-20261030/`.

## 2026-10-30 게시물 카드 좋아요 후 분홍 배경 제거 (운영 배포: like-hover-20261030)

- 사용자 제보(스크린샷): 좋아요를 누르면 하트 주변이 분홍 상자로 남음. 원인 `social.module.css` `.postActions button.liked:not(:disabled):hover{background:dangerSoft}` — 터치 기기는 탭 후 :hover가 유지됨. 배경 제거(빨간 색만 유지, 후원·댓글 버튼과 동일하게 배경 없음).
- 검증: 신규 `e2e/post-like-hover.spec.ts`(390px 피드에서 좋아요 탭+hover 후 배경 투명) 통과, 대조(옛 규칙이면 rgb(254,242,242)로 실패). front check 401/401.
- 배포: 프론트만, 기준 profile-chips 소스에 이 CSS 1파일만 덮음. .env FRONTEND_IMAGE만 변경. 운영 CSS에서 해당 규칙이 배경 없이 적용된 것 확인. 증거 `.local/like-hover-deploy-20261030/`.

## 2026-10-30 칩 줄 화면 끝까지·프로필 지갑/설정 칩·목록 제목 숫자·목업 뱃지 (운영 배포: profile-chips-20261030)

- 배포 완료(사용자 "배포해"): 프론트만 `crefans-front:profile-chips-20261030`, 기준 signup-prep 소스에 12파일만 덮음(next-env.d.ts·테스트 제외). .env FRONTEND_IMAGE만 변경, API·admin·DB 유지. 운영 응답 200, 이미지 안 번들에 뱃지 설명·칩 줄 CSS 포함. 증거 `.local/profile-chips-deploy-20261030/`.
- 프로필 뱃지 툴팁(사용자 요청): `CreatorName`의 `explain`(프로필 헤더에서만)으로 뱃지를 누르면 공용 `InfoTooltip`이 짧은 뜻 표시("인증 크리에이터: 운영자가 확인한 크리에이터예요.", "원년멤버: 크레팬스 오픈베타 원년멤버 기념 배지예요."). `InfoTooltip`에 `trigger`(뱃지 그림) 추가, 다시 누르기·바깥·Esc로 닫힘. 다른 목록의 이름 뱃지는 링크 안이라 그대로 그림. 테스트 creator-verification 5/5, 390px 캡처 확인.
- 발견·수정한 버그: 지갑 칩의 '한 번 불러오기'가 목업 모델(렌더마다 새 refresh)에서 무한 반복 → 화면 초기화가 끝나지 않아 main이 계속 inert(아무것도 누를 수 없음). 마운트당 1회(ref)로 수정, 재렌더 시 재요청 없음 테스트 추가(대조: 옛 코드면 실패). 배포 전 발견.
- 최종: front check 401/401, chip-row-bleed e2e 통과.

- 충전 주문·콩 이동내역·보낸 후원(공통 HistoryFilters) 기간 칩 줄: `beans.module.css`의 `.historyFilters .historyPeriods{margin:0;padding:0}`가 ChipRow 모바일 좌우 확장(-16px/16px)을 지워 16~374px에 갇혔음 → margin-block/padding-block만 0. 신규 `e2e/chip-row-bleed.spec.ts`(390px에서 설정·세 화면 칩 줄 0~390) 통과, 대조(옛 CSS면 16~374로 실패).
- 프로필 상단 '내 지갑'·'설정' 링크를 카테고리 칩 모양으로: 새 `components/ui/ChipLink.tsx`(Chip과 같은 클래스의 Link, Primitives에 next/link 의존을 넣지 않으려 분리). 지갑은 "내 지갑(1,000콩)"(사용 가능 콩 = spendableBeans, 없으면 충전·프로모션 합), 로그인 시 지갑을 한 번 불러옴. `creator.module.css` `.coverChip`으로 표지 위 크기·모서리 복원. 테스트: account 18/18(잔액 표시·1회 로드·두 링크가 ChipLink).
- 팔로워·팔로잉 목록 제목 숫자 `<small>`이 브라우저 기본(작게)이던 것 → `.pageTitle h1 small{font-size:inherit}`(24px=제목과 동일, 캡처 확인).
- 목업 팔로워 56명에 뱃지 다양화(`components/preview/service/fixtures.ts`): 인증 8·원년 14·둘 다 6·없음 28.
- 검증: front check 400/400, 390px 캡처(프로필 칩 40px·999px 둥근 모양, 목록 제목 숫자 24px, 뱃지 섞임).

## 2026-10-30 모바일 갤러리 오버레이 시작 단계 = 미디어 작게 보기 (운영 배포: signup-prep-20261030)

- 사용자 요청: 모바일 갤러리 오버레이의 하단 상세 패널을 처음 열 때 '미디어 작게 보기'(상세 전체 보기 바로 아래 단계, panelStops[1]=0.22)로. `SocialPages.tsx` PostOverlay 초기값 1, 열릴 때마다 1로 재설정. 단계 순서·드래그·키보드·PC 동작은 그대로.
- 검증: social 29/29(시작 단계 1 단언 추가, 기존 3개 테스트의 시작 가정 조정), 대조: 초기값 0으로 되돌리면 실패, 복구 후 통과. front check 400/400. 실기기·브라우저 캡처 미확인.

## 2026-10-30 가입 전 개발 2~4(미검수 목록·신고 사유·탈퇴 후 파기) + 멤버십 콩 환산 철회 (운영 배포)

- 배포 완료(사용자 "배포", 2026-10-30): `signup-prep-20261030` API·worker·admin·front. DB 백업 후 migration 4개(report_privacy_reason, post_review, member_purge, backfill_withdrawn) 적용. 운영 확인: 6컨테이너, 처리방침 2026-10-30.1·30일 파기 문구(beta·crefans.com), 프론트 빌드 '콩 상당' 0건·'개인정보 노출' 포함, 검수 API 비인증 차단. 폰트만 되돌리기 `sudo bash /opt/crefans-backup-signup-prep-20261030/rollback-font.sh`(대기 crefans-admin:signup-prep-plex-20261030). 기존 탈퇴자 30일 파기 기산일 = 이번 배포 시각. 증거 front `.local/signup-prep-deploy-20261030/`.

- 미검수 목록(사용자 선택: 바로 공개+사후 숨김): migration `20261030090000_post_review` postings.reviewed_at/reviewed_by·인덱스. `POST /admin/posts/:id/review`(content.update), `GET /admin/posts?review=pending`(공개·미삭제·미숨김·미검수). 작성자 저장 시 reviewed_at 초기화(`studio.service.ts`), 숨김도 검수로 기록. 콘솔 콘텐츠 '검수 상태' 필터·'검수 완료' 버튼. 기존 게시물은 모두 미검수로 시작.
- 신고 사유(사용자 선택: 기본 6개): migration `20261029190000_report_privacy_reason`(enum PRIVACY 추가). `POST /reports` reason 검증(INAPPROPRIATE·COPYRIGHT·SPAM·HARASSMENT·PRIVACY·OTHER, 생략 시 OTHER, 잘못된 값 400). 프론트 신고 창 라디오 6개(선택 전 신고 버튼 비활성, `lib/crefans/report-reasons.ts`), 콘솔 신고 목록 한글 사유.
- 탈퇴 후 파기(사용자 선택: 게시물 삭제·댓글 익명화·30일 유예): migration `20261030100000_member_purge` members.withdrawn_at/purged_at. 탈퇴 시 withdrawn_at 기록·결제 카드 빌링키 즉시 해지 대상(기존 retryBilling). 잡 `member-purge`(`member-purge.ts`, 50건씩): 30일 경과 시 게시물 삭제, 회원 이메일·실명·닉네임('탈퇴한 사용자')·전화·사진·비밀번호·본인확인 해시·로그인 ID 제거, 크리에이터 프로필·핸들, 사용자 소개, 정산 계좌번호·예금주, 출금 PIN, 본인확인 실명, 가입 인증 기록 정리, 감사 로그. 댓글은 원문 유지·표시 익명화(기존). 주문·구독·출금·동의 기록은 회원 ID로 보존. 미디어 원본 삭제는 기존 MEDIA_DELETE 설정 따름(미연결). 이 기능 이전 탈퇴자(withdrawn_at 없음)는 자동 파기 대상 아님 — 처리 방법 결정 필요.
- 처리방침 7조를 실제 파기 절차로 갱신(30일 유예·파기 항목·게시물 삭제·댓글 익명 표시·첨부 원본 삭제 시점 별도), 문서 버전 2026-10-30.1. blocker '탈퇴·보유기간·실제 파기 절차 보완'은 사업자 확인 전까지 유지.
- 사용자 지시로 '미구독 게시물 콩 참고 환산'(bean-notice-20261029로 운영 배포됨) 철회: PostMembershipNotice·membership-plans·bean-pricing·테스트를 커밋 상태(환산 이전)로 복원, CSS lockedMembershipPrice 제거, 전 저장소 '콩 상당/참고 환산' 0건. 대신 게시물 머리 둘째 줄에 `시각 · 멤버십 전용 · 월 ₩가격`(볼 수 있는 판매 중 최저가, 여러 개면 '부터'). AGENTS에 콩 환산 금지 규칙 추가.
- 검증: server `platform-moderation` 6/6(검수 큐·작성자 수정 복귀·숨김=검수, 신고 사유, 30일 유예·파기 항목·댓글 익명 표시·1회 실행), 대조(수정 시 미검수 복귀 제거·유예 0일 각각 실패), legal 9/9, openapi 11/11(153경로), auth·admin-console·beans·security·signup-invites·studio-replies·finance·billing·payment-lifecycle 통과. admin typecheck·lint 오류 0·e2e moderation 4/4+control-heights 2/2. front check 399+social 29(머리줄 가격 신규).

## 2026-10-29 관리자 게시물 숨김·회원 이용 제한 (가입 전 개발 1/4, 운영 배포)

- 배포 완료(사용자 "지금 배포"): `moderation-20261029` API·worker·admin·front, DB 백업 후 migration `20261029180000_moderation` 적용. 첫 빌드에서 콘솔 린트(no-explicit-any) 실패 → 타입 지정 후 콘솔만 재빌드. 서버는 빌드 시점 사본 기준(이후 작업본의 신고 사유 변경은 제외). 운영 확인: 6컨테이너 정상, 조치 API 비로그인 401, 콘솔 번들에 운영 조치·이용 제한·조치 사유·애플 고딕 포함, 피드 200. 폰트만 되돌리기: `sudo bash /opt/crefans-backup-moderation-20261029/rollback-font.sh`(대기 이미지 crefans-admin:moderation-plex-20261029 보존). 증거 front `.local/moderation-deploy-20261029/`.

- 약관 8조가 약속한 "게시물 비공개·계정 제한"이 없던 문제(가입 미시행 점검) 해결. migration `20261029180000_moderation`: postings.hidden_at/hidden_reason/hidden_by, members.suspended_at/suspended_until/suspension_reason, append-only `moderation_actions`(대상·조치·사유·기간·처리자·일시).
- 서버 `src/platform/moderation.ts`(API 4개, content.update / members.update, 사유 필수, 감사 로그), `suspension.ts`. 숨김: `service.access()`에서 작성자 외 차단 + 피드·프로필·상세·저장목록 쿼리 `hidden_at:null`, 미디어 제한 대상, 게시물 후원 차단, 스튜디오 목록 `hiddenByOperator`. 제한: 세션 즉시 삭제, 로그인은 비밀번호 일치 후 403 ACCOUNT_SUSPENDED("이용이 제한된 계정입니다(…까지). 문의: khpark@crefans.com"), 토큰 검증·갱신 거부, 기간 지나면 자동 해제. 게시물은 회원 제한과 별개로 숨김.
- 콘솔 `Moderation.tsx`: 콘텐츠 표 '운영 조치'(숨기기/해제·사유·이력), 회원 표 '이용 제한'(7일·30일·무기한·사유·이력). 조회 권한만 있으면 이력만. 권한표 설명 갱신. 프론트 스튜디오 게시물 목록에 '운영 정책에 따라 숨김'.
- 검증: server 신규 `tests/platform-moderation.test.cjs` 3/3, 대조(숨김 검사 제거·제한 검사 제거 각각 1건 실패, 복구 후 통과), 관련 auth 3·auth-hardening 4·admin-console 12·admin-operators 7·beans 21·signup-invites 6·legal 8·openapi 11(152경로)·security 18 통과. `platform.integration`·`platform-access.integration`(별도 서버 필요 fetch failed)·`local-members`(전용 _test DB 필요)는 이 환경에서 실행 불가로 미검증. admin typecheck, e2e moderation 3/3+control-heights 2/2(스크린샷 확인). front check 401/401(신규 숨김 표시 테스트).
- 미결: 신고 처리 화면에서 바로 숨기기 연결(현재 콘텐츠 표에서 별도), 이의제기 접수 경로, 정지 회원의 공개 프로필·게시물 노출 정책(현재 유지).

## 2026-10-29 콩 출금 대상 문구 정리 + 멤버십 예상 수익에 개별 수수료 (운영 배포)

- 배포 완료(사용자 "API·프론트·가이드 모두 배포"): `terms-text-20261029` API·worker·front. 기준 API terms-history·front bean-notice 소스에 server 2·front 7파일만 덮음. .env 이미지 2키·APP_RELEASE만 변경, admin·DB·proxy 유지. 운영 /api/v1/common에서 약관 2026-10-29.3·개별 합의 조항·'2026년 11월까지' 확인(beta·crefans.com). 가이드는 bean-wording-20261029로 별도 배포. 증거 front `.local/terms-text-deploy-20261029/`.

- 사용자 선택: "지급받은 콩"을 "운영자가 지급한 프로모션콩"으로 분명하게(후원받은 프로모션콩과 혼동 방지). 프론트 `creator-payout-policy.ts`·`lib/content/events.ts`(이벤트는 "이벤트로 지급받은 프로모션콩"), 가이드 3문서·소개서 2곳 수정. 옛 표현 전체 검색 0건.
- 사용자 선택: 스튜디오 멤버십 만들기 예상 수익을 개별 수수료로. `membershipRevenuePreview/membershipPriceHint(price,terms)`가 서버와 같은 반올림(결제액×bps/10000 원 미만 버림)으로 계산, `useStudioModel`이 정산 응답의 `creatorTerms`를 관리 모델에 전달. 개별 조건 없으면 기존 20% 그대로.
- 검증: `npm run check` 400/400, `tests/creator-payout-terms.test.cjs` 2/2(0%·15.5%·기본값). 가이드 `check:guides` 통과(소개서 PDF는 배포 시 재생성 필요).

## 2026-10-29 미구독 게시물 콩 참고 환산 안내 운영 배포 + 콩 출금 대상 문구 대조

- 배포(사용자 "운영배포부터 진행"): admin·API는 운영과 저장소가 이미 같아 대상 없음. 프론트만 `crefans-front:bean-notice-20261029`: 운영 invites-terms 소스에 다른 세션의 "미구독 게시물 원화·콩 참고 환산 안내"(로컬 완료) 4파일(PostMembershipNotice, social.module.css, bean-pricing, membership-plans; 3개는 그 검증 기록 해시와 동일, CSS는 이전 푸터 정리 반영본)과 이전 푸터 테스트 1개만 덮음. 배포 전 `npm run check` 399/399, post-membership-offer 8/8. .env FRONTEND_IMAGE만 변경, 6컨테이너 정상, beta·crefans.com feed 200, 이미지 안 번들에 '상당'·lockedMembershipPrice 포함. 증거 `.local/bean-notice-deploy-20261029/`.
- 문구 대조("직접 충전하거나 지급받은 콩은 출금할 수 없으며, 후원받은 일반콩·프로모션콩이 출금 대상"): 서버 코드와 일치. 근거 `bean-policy.ts` withdrawableBuckets=['earned-paid','earned-promotion'], purchasedCashWithdrawal·promotionCashWithdrawal=false, `beans.service.ts` eligible/fundedLots. 단 문구에 없는 조건: 등록 크리에이터만, 실결제(live) 충전에서 온 일반콩은 PG 입금 대사 확인·입금액이 충전액의 80% 이상·충전 7일 보류 경과, 후원받은 프로모션콩은 운영자 지급분을 보낸 팬 본인이 후원한 경우만, 동결 lot 제외, 최소 출금·수수료(회원별 조건), 베타·BANK_PAYOUTS_ENABLED≠true면 실제 은행 지급 불가(BETA_PAYOUT_DISABLED). "지급받은 콩"은 운영자 프로모션 지급을 뜻하나 "후원받은 프로모션콩"과 혼동 가능.
- 미결: 충전 콩의 환불·청약철회 규칙이 서버·가이드 어디에도 없음("출금 불가"와 "환불 불가"는 다름). 법적 판단은 공식 근거 조사 후 사업자 결정 필요.

## 2026-10-29 스튜디오 정산·콩 출금 안내에 크리에이터 개별 조건 표시 (운영 배포)

- 배포 완료(사용자 "배포해", 2026-10-29): `invites-terms-20261029` API·worker·admin·front 한 릴리스. 기준 소스 API/front invite-notice, admin advertising에 변경 파일만 덮음(server 14·admin 5·front 5). DB 백업 후 migration `20261029120000_signup_invites` 적용(운영 29개, 두 테이블 0행). DB·proxy 유지, .env 이미지 3키·runtime APP_RELEASE만 변경. 운영 확인: beta·crefans.com 비초대 가입 코드 403, `/admin/invites` 비로그인 401, 콘솔 /console/invites 200·번들에 초대 화면 포함. 운영 로그인 후 실제 초대 등록·조건 저장은 미확인(운영자 비밀번호 필요). 첫 빌드 시 로컬 Docker 멈춤 → 강제 재시작 후 빌드, 운영 영향 없음. 이미지 보존 3개(로컬·운영 각 3개 삭제). 백업 `/opt/crefans-backup-invites-terms-20261029`, 증거 front `.local/invites-terms-deploy-20261029/`.

- 서버가 콘솔에서 정한 개별 조건(creatorTerms/콩 policy)을 내려주면 정산·출금 기준 문구, 최소 출금 안내, 콩 출금 최소 수량을 그 값으로 표시. 없으면 기존 기본 문구 그대로. `lib/crefans/creator-payout-policy.ts`에 `*For(terms)` 함수 추가, `FinancePages.tsx`·`BeanPages.tsx`·타입 2개 수정.
- 검증: `npm run check` 398 통과 + 신규 `tests/creator-payout-terms.test.cjs` 1/1, docs check PASS. 콩 기본 안내 문구가 "1,000콩(총액 10만 원)" → "1,000콩(총액 100,000원)"으로 표기만 바뀜.
- 미검증·남은 것: 실제 가입 완료까지의 E2E는 약관 미시행(POLICY_NOT_PUBLISHED)이라 불가 — 초대 소진은 함수 단위로 검증. 멤버십 상품 만들기 화면의 가격 안내(`membershipPriceHint`)는 아직 기본 20% 기준. 개별 조건은 크리에이터 약관 6조(기본 20%·7일·10만 원)와 다를 수 있어 별도 개별 합의서가 필요한지 사업자 결정 필요. 커밋·푸시 없음.

## 2026-10-29 가입 "인증 코드 받기" 초대 확인 알림 (운영 배포)
- 배포 완료(사용자 "해", 2026-10-29): API·worker·front `invite-notice-20261029` 한 릴리스. 기준 소스 API privacy-ci(214파일)·front signup-notice(684파일)에 auth.service.ts·signup-policy.ts·AccountPages.tsx 3파일만 덮어씀(매니페스트 차이 3파일만 확인). admin·DB·proxy 유지, .env 이미지 2키·runtime APP_RELEASE만 변경. 운영 확인: beta·crefans.com·www에 비초대 이메일로 `POST /api/v1/auth/signup/email/request` → 403 SIGNUP_INVITE_REQUIRED + 베타 안내 문구(배포 전 503 POLICY_NOT_PUBLISHED). beta /service/signup 브라우저에서 인증 코드 받기 → "가입 안내" 다이얼로그 표시·확인으로 닫힘. 운영 SIGNUP_EMAIL_ALLOWLIST 비어 있어 전원 안내 표시. 이미지 보존 3개 정리(로컬·운영 각 2개 삭제). 증거 front `.local/invite-notice-deploy-20261029/`.

- `components/crefans/AccountPages.tsx` SignupPage: 약관 시행 전(policiesReady=false)에도 이메일 형식이 맞으면 "인증 코드 받기" 활성. 서버가 SIGNUP_INVITE_REQUIRED를 주면 인라인 오류 대신 "가입 안내" 다이얼로그에 서버 문구 표시(확인으로 닫힘). 가입 제출 버튼 비활성 조건은 그대로.
- 검증: `npm run check` 398 통과, 다이얼로그 테스트 추가(대조: 분기 제거 시 실패). 서버 변경은 server PROGRESS 같은 날 항목.

## 2026-10-29 회원가입 화면 베타 안내 영역 미노출 (운영 배포 signup-notice-20261029)

- 사용자 지시: 회원가입 위·아래의 베타 내용 영역 미노출.
- 변경(`components/crefans/AccountPages.tsx` SignupPage): 상단 Notice(서버 `agreements.blockingMessage` "약관은 공개되어 있습니다… 초대 베타 준비를 마친 뒤 회원가입을 시작합니다.")와 하단 Guidance(서버 `guidance.signup` "초대된 이메일로 참여하는 2주 베타입니다…") 렌더 제거. 가입 가능 여부 판정(policiesReady·버튼 비활성)은 그대로라 준비 전에는 여전히 가입이 막힌다(안내 문구만 없음). 서버 응답 문구는 다른 화면용으로 유지.
- 검증: `npm run check` 397 통과, 라이브 가입 테스트에 두 문구 미표시 검사 추가(대조: Guidance 재삽입 시 실패).
- 추가(사용자 지시): 폼 위 안내 "만 19세 이상만 가입할 수 있습니다. 가입 정보의 처리 목적·항목·보유기간은 개인정보 처리 안내에서…" 문단 제거. 처리 안내는 "개인정보 처리방침 확인" 체크박스 옆 화살표로 계속 열림. 만19세 확인 체크박스는 유지. 고아가 된 `.legalLink` CSS 제거. 테스트에 문구 미표시 추가(대조: 재삽입 시 실패), check 397 통과.
- 배포(사용자 "배포"): mobile-footer-ad-20261029 기준에 AccountPages.tsx·account.module.css 2파일만 덮어씀(작업본=기준+내 수정만임을 대조). frontend만 교체, 소스 683 일치. 운영 /service/signup 본문에 세 안내 문구 없음 확인(제목·입력란·동의 체크박스·버튼만). 증거 `.local/signup-notice-deploy-20261029/`.

## 2026-10-29 모바일 하단 사업자 정보·약관 머리말·AD 배지 (운영 배포 mobile-footer-ad-20261029)

- AD 배지(사용자 요청): 공통 `Badge`에 `tone="outline"`(테두리만, borderStrong 테두리·textSecondary 글자, 10px)와 `label`(접근 이름) 추가, 탐색 "주목할 크리에이터" 제목 오른쪽에 `<Badge tone="outline" label="광고">AD</Badge>`. 디자인 시스템 카탈로그에 배지 종류 행 추가. 테스트(대조: 배지 제거 시 실패).
- 배포(사용자 "운영배포"): 다른 세션의 card-charcoal-20261029를 기준으로 11파일 덮어씀. social.module.css는 작업본에 다른 세션 WIP(lockedMembershipPrice)가 있어 운영본에서 feedFooter 4줄만 제거해 반영. frontend만 교체, 소스 683 일치. 운영 확인: crefans.com 모바일 피드 하단·비로그인 /me 하단 사업자 정보 표시, 처리방침 머리말 "시행일 2026년 10월 29일"만, 목업 탐색 HTML에 AD 배지. 실서비스 탐색은 크리에이터 0명이라 해당 영역 미노출. 증거 `.local/mobile-footer-ad-deploy-20261029/`.
- 심사표 7번 Y 기입 → 필수 23항목 모두 채움.
- 추가(사용자 지시 "처리방침은 타이틀과 시행일만, 공개본·버전 등 불필요"): `LegalDocumentBody` 머리말을 "시행일 YYYY년 M월 D일" 하나로 축소(effectiveAt 없으면 최종 수정일 updatedAt 표시). 공개본·공개일·작성·수정일·버전 표시와 notice 안내 박스 제거. 이용약관·운영정책·가입 동의 창에도 같은 구성요소라 동일 적용. 테스트 추가(대조: 버전 표시 재삽입 시 실패). 로컬은 API 없어 화면 미확인.
- 사용자 결정: 심사표 7번(홈페이지 계약주체 일치)을 위해 모바일에서도 로그인 없이 사업자 정보가 보이게 "둘 다" 넣음.
- 변경: 공용 `components/crefans/ServiceFooter.tsx`+`service-footer.module.css`(서비스 링크+BusinessInfo, 768px 이상 숨김; `always`면 PC에서도 링크만 표시). 홈 피드 비어있지 않을 때 FeedEnd 뒤에 추가, 빈 피드의 기존 링크 푸터를 대체(feedFooter CSS 제거). `SignInPrompt`(비로그인 me·설정·메시지 등 보호 화면) 하단에 추가. `ServiceLinks`에 `motionControl` 옵션 — 피드 무입력 규칙 때문에 푸터에서는 텍스트 움직임 토글 제외(설정에 유지).
- 검증: `npm run check` 394 + 신규 2(피드·로그인 안내 푸터) 통과, 대조: 두 푸터 제거 시 2건 실패·복원 시 통과. 로컬 375px 피드 하단 링크9·사업자 정보 표시, 1280px 숨김 확인. 비로그인 실제 화면은 로컬 API 미구동으로 단위 테스트만.

## 2026-10-29 차콜 디지털 명함 및 QR 인쇄 버전

- 요청: 선택09 차콜 명함으로 공개 명함 페이지 갱신·배포, who=khpark QR 버전 제작. 앞면 Apple SD Gothic Neo·khpark@crefans.com, 기존 차콜 뒷면. 이미지 URL 버전 갱신 및 화면/재생제어 차콜 색상 적용. 기존 재생·자동입장 로직 유지.
- 운영 배포 완료: `crefans-front:card-charcoal-20261029`. 운영 소스681파일·양면 에셋SHA 일치, API/worker/admin/DB/proxy5컨테이너 보존. Chromium390/1280·WebKit390에서 차콜 표시/새 이메일/넘침없음/재생 및 자동입장 확인. JavaScript 비활성 운영 앞면 표시·who누락/unknown/중복404 확인. 로컬 dev의 JS비활성은 Loading fallback으로 실패했으나 운영 검사 통과; 이 차이를 기록함. 명함 PNG4해상도·PDF300dpi QR 디코딩 PASS. 증거 `docs/audit/card-charcoal-20261029.json`.
- 운영 legal-email-20261029 소스를 기준으로 명함 관련 4파일만 격리해 빌드. 다른 세션 미배포 변경은 포함하지 않는다. 명함 11개 기존 검사 PASS, amd64 운영 빌드 PASS. 배포 후 검증은 위 결과 및 audit 참고.
- QR 뒷면: 25mm 검정 QR/흰 배경, 4모듈 여백·M 오류정정. PNG 4해상도(1364/1063/708/360px) 및300dpi PDF 렌더 디코딩 PASS. 인쇄 작업92×52mm·재단90×50mm·CMYK·문자 윤곽선. 실제 인쇄물 스캔은 미실행. 맥북 Documents/크레팬스/명함/09-애플고딕-QR버전에 PNG·PDF·원본HTML·ZIP·안내·검증 저장.

## 2026-10-29 목업 약관을 운영 원문으로 + 이메일 변경 운영 배포 (legal-email-20261029)

- 후속(미배포): 사용자 확인 — 실물 명함은 khpark@crefans.com으로 이미 제작됨, 웹 명함 앞면 이미지도 이미 crefans.com. 남은 grade.im은 `components/business-card/BusinessCard.tsx` 이미지 alt뿐이라 수정(business-card 테스트 11 통과). 웹 뒷면 이미지(분홍)는 실물(어두운 회색)과 다름.
- 사용자 요청: 목업(/preview)에서도 운영과 같은 이용약관·개인정보처리방침을 표시, 즉시 배포.
- 변경: `lib/api/legal.ts`(공개 `/api/v1/common`을 쿠키 없이 조회) → `features/preview/legal.ts` 재노출 → `components/preview/service/useMockCommon.ts`가 legal을 그 응답으로 채움. 실패 시 예시 문구로 대체하지 않고 `legalStatus` loading/error로 `LegalPage`에 "불러오는 중…"/"문서를 불러오지 못했어요" 표시. `CommonModel.legal`을 Partial로, `previewLegal` 픽스처는 가입 동의(previewAgreements)에만 사용.
- 검증: `npm run check` 394 통과(레이어 규칙: HTTP는 lib/api). 로컬(API 없음)에서 오류 상태 확인. 운영: /preview/legal/terms·privacy와 /service/legal/privacy 모두 khpark@crefans.com, grade.im 0, 버전 2026-10-29.1.
- 배포: API·worker(server 2파일)+front(7파일) 한 릴리스, 이미지/컨테이너 소스 일치(front 681, api·worker 211), admin·DB·proxy 유지, .env 이미지 2키·runtime APP_RELEASE만 변경. 다른 세션 미배포 front 4파일(PostMembershipNotice 등)은 제외. 이미지 보존 3개 정리(로컬·운영 각 4개 삭제). 증거 `.local/legal-email-deploy-20261029/`.
- 참고: 숨겨진 브라우저 패널에서는 백그라운드 탭이라 화면이 "불러오는 중…"에 멈춘 것처럼 보였음(패널 표시 후 정상).

## 2026-10-29 사이드바·설정 하단 사업자 정보와 약관 링크 (운영 배포 footer-business-20261029)

- 후속 배포 footer-email-20261029: 사용자 지시로 고객지원 이메일을 khpark@crefans.com으로 변경(`lib/content/business.ts`). 약관·처리방침 원문(server legal-documents)은 아직 khpark@grade.im이라 불일치 — 문서 개정은 법률문서 버전이 바뀌므로 별도 결정 필요.
- 후속 배포 guide-link-20261029(사용자 "배포" 지시): PC 사이드바 링크 끝과 설정 '서비스 안내'에 `크레팬스 가이드 ↗`(https://guide.crefans.com/, 새 탭) 추가. `npm run check` 394 통과, 로컬 PC·모바일 확인, 이미지·컨테이너 소스 679 일치, frontend만 교체. 증거 `.local/footer-email-deploy-20261029/`, `.local/guide-link-deploy-20261029/`.
- 사용자 요청: PC 사이드바 하단에 푸터 내용(약관·이벤트·공지 링크 + 사업자 정보), 모바일은 설정 화면 하단에 사업자 정보. 배포 지시 받음. 목적은 KG이니시스 심사표 7번(홈페이지 하단 사업자 정보 = 계약 사업자).
- 변경: `lib/content/business.ts`(공개 약관·처리방침 원문과 같은 상호·대표·사업자등록번호·주소·고객지원), `components/crefans/BusinessInfo.tsx`+`business-info.module.css`, `ServiceLinks`에 이용약관·개인정보처리방침·운영정책 링크, `ServiceShell` 사이드바 하단에 BusinessInfo, `SettingsPage` 맨 아래 BusinessInfo(768px 이상 숨김, 사이드바와 중복 방지). 통신판매업 신고번호는 약관에 "확인 중"이라 표시하지 않음.
- 검증: `npm run check` 394 통과(설정 링크 테스트를 사업자 정보 mailto/tel 제외+존재 검사로 보강). 대조: 설정 하단 제거 시 해당 테스트 실패, 복원 시 통과. 로컬 /preview PC·모바일 육안 확인.
- 배포: event-guide 배포 소스에 8개 파일만 덮어 빌드(manifest 680), 이미지 내부 소스 해시 일치, frontend만 교체(API·worker·admin·DB·proxy 유지, 재시작 0), 컨테이너 소스 679 일치. 6개 도메인 피드 HTML에 사업자등록번호 포함 확인. 운영 www-dev PC 사이드바 링크 8개·사업자 정보 확인. 이미지 보존 3개 정리(로컬·운영 각 1개 삭제). 증거 `.local/footer-business-deploy-20261029/`.
- 한계: 모바일 설정 화면은 로그인 필요라 비로그인 모바일 방문자에게는 사업자 정보가 보이지 않는다(로그인 상태 모바일은 로컬 목업으로만 확인).

## 2026-10-29 KG이니시스 심사용 로고 프롬프트 준비

- 이어서(같은 날): 사용자 요청으로 에이전트가 원본 SVG를 sharp로 렌더해 최종 PNG 2종 생성(`좋아하는일해야지_168x168.png`, `좋아하는일해야지_834x192.png`, 흰 배경 불투명, 크기·alpha·육안 확인). 프롬프트는 참고용으로만 남김.
- 사용자 결정: 로고 PNG 2종은 사용자가 ChatGPT 이미지 생성으로 만들고 크기를 맞춘다. 에이전트는 프롬프트·참고 이미지·저장 위치만 준비.
- `docs/inicis-logo-prompts.md`: 복붙용 프롬프트 2개(정사각 심볼, 가로형 심볼+글자), 규격, 생성 후 확인 절차.
- 참고 PNG(원본 SVG를 sharp로 렌더): `public/brand/inicis/reference/crefans-mark-reference.png`(1024²), `crefans-logo-reference.png`(1470×320). 육안 확인.
- 최종 저장 위치: `public/brand/inicis/좋아하는일해야지_168x168.png`, `좋아하는일해야지_{가로}x192.png`. 저장되면 크기·원본 대비 형태를 검사하고 심사표 14~17번을 채운다.

## 2026-10-29 이벤트4종·서비스소개서 운영 배포 (event-guide-20261029)

- 사용자가 이벤트 분리와 서비스소개서 함께 배포 요청. 프론트 post-coin 운영사본에 이벤트9파일만 덧씌워 고정(677개 중668동일). 원화+콩 참고환산 안내는 이번 범위에서 제외하여 로컬 미배포 유지. 이벤트4개 목록·각상세/전용유의사항·공통문구 반복 및 beta-first→목록 이동을 preview/service에 동일 적용.
- 가이드도 기존운영사본+변경8파일로 고정 후 배포. 팬딩 포함28항목3사 비교·크레팬스 로고열·실제제목·오른쪽위 비움 및13쪽PDF 반영. 가이드 상세 증거는 ../crefans_guide/docs/event-guide-deployment-20261029.json. 운영44정적파일SHA동일·브라우저25조건 통과.
- 프론트 사전 여유공간/Docker/운영상태 기록→amd64빌드0→이미지안소스확인/직접스트림→컨테이너기준고정/설정백업→FRONTEND_IMAGE만 변경. 단위6/6, 로컬·운영Chromium/WebKit375/1280 각각56조건 최종통과·오류0. 운영소스676파일 일치, 나머지5컨테이너ID/Caddy/compose유지, 재시작0. 운영검증은 공개API 읽기이며 DB쓰기/혜택지급/외부발송 없음.
- 초기 브라우저의 동적 제목/이미지/목록 대기 오류는 검사만 보완. 로컬의 빠른 legacy→없는ID 이동 React419는 별도 진단·실패기록 보존, 새탭404와 일반14경로/최종검사는 통과했으나 원인해결로 단정하지 않음. 운영설정 검사기의 오래된Caddy해시는 배포전수집값과 저장소/운영동일 확인 후 기준수정. 제품 재수정 없음.
- 이미지보존계획 사용자보고 후 로컬/운영 각최신3개+사용중 보호, 오래된프론트 security-20261029 각각1개만 비강제삭제·오류0. 임시검증컨테이너2개·가이드4322종료, Docker Desktop종료0. 사용자기존서버/SSH허용유지. 물리iPhone·실공급자/금융/운영로그인 미검증, 기존미커밋보존·커밋/푸시없음.
- 근거 docs/audit/event-guide-deployment-20261029.json, .local/event-guide-deploy-20261029/(source-delta·고정해시·실행로그·검사/실패결과·캡처·정리계획/결과). 필수 docs:record/check:docs는 같은 폴더 docs-checks.json 참조. 동시진행한 KG회신조사는 server PROGRESS 및 기존조사문서 상단에 기록.

## 2026-10-29 가이드 비교표 로고 변경 문서 확인

- 프론트 제품 코드 변경 없음. 가이드 표2개·PDF3쪽 로고 변경에 따른 필수 문서검사 실행. 결과 ../crefans_guide/.local/comparison-logo-20261029/docs-checks.json. 기존 프론트 미배포작업·브랜치 보존, 운영배포 없음.

## 2026-10-29 가이드 비교 제목 변경 문서 확인

- 프론트 제품 코드 변경 없음. 가이드 웹/PDF 비교제목 변경에 따른 docs:record/check:docs 실행 기록은 ../crefans_guide/.local/comparison-heading-20261029/docs-checks.json. 기존 미배포작업·브랜치 보존, 운영배포 없음.

## 2026-10-29 가이드 소개서 전체 제목 정리 문서 확인

- 프론트 제품 코드 변경 없음. 마지막 쪽 제외 가이드 PDF제목 일괄 변경·표지/목차 동기화에 따른 공통 문서검사 실행. 결과 ../crefans_guide/.local/brochure-section-titles-20261029/docs-checks.json. 기존 프론트 미배포 작업 보존, 운영배포 없음.

## 2026-10-29 가이드 소개서 제목 변경 문서 확인

- 프론트 제품 코드 변경 없음. 가이드 PDF2쪽 제목 이동·오른쪽 위 비움 검증 후 공통 규약의 docs:record/check:docs 실행. 결과는 ../crefans_guide/.local/brochure-title-20261029/docs-checks.json. 기존 프론트 미커밋·미배포 작업 보존.

## 2026-10-29 가이드 팬딩 비교 확장에 따른 문서 확인

- 가이드 웹28항목 3사 비교·PDF13쪽 로컬 반영. 본 프론트의 제품 코드 변경 없음. 원화 구독료+콩 참고환산 선택을 사용자가 다시 확인했으며 기존 로컬 구현·미배포 상태 유지. 이벤트4종 분리도 미배포 유지.
- 가이드 검증은 ../crefans_guide/docs/fanding-comparison-verification-20261029.json 참조. 이번 프론트 변경은 이 인계 기록과 docs:record 산출물뿐이며 check:docs는 문서 스냅샷 검증이다. 실행 결과는 가이드 .local/fanding-comparison-20261029/docs-checks.json에 기록. 기존 dirty/브랜치 보존, 커밋·푸시·운영 배포 없음.

## 2026-10-29 미구독 게시물 원화·콩 참고 환산 안내 (로컬 완료·미배포)

- 사용자 선택 확정: 원화 구독료 + 1콩=100원 기준 참고 환산. 공용 PostMembershipNotice와 혜택 모달에 표시. 원화 카드 정기결제·콩 결제 불가를 명시하며 모달에는 충전가110원(VAT포함)과 참고가100원의 차이를 설명한다. 실제 콩 구독·결제 금액 변경 없음.
- 판매 중인 적격 상품을 이름·사진·가격의 동일 기준으로 선택해 종료된 하위 상품명과 다른 가격이 섞이지 않도록 보완. 정확한 상품 전용·판매종료·빈 목록은 대체 구독료를 만들지 않는다. 소수 환산(9,999원→99.99콩 상당)을 실제 구매 수량으로 반올림하지 않음.
- 검증: 관련 단위8/8, 레이어·타입 종료0. 격리소스3013에서 Chromium/WebKit×375/1280의 목업·서비스 대역 24조건 통과, 페이지오류0. 모바일·PC 캡처 검수. 초기 검사 정규식이 9,900을19,900의 부분문자로 잡는 오류는 검사만 수정해 재통과. 증거 docs/audit/membership-notice-price-20261029.json, .local/membership-notice-price-20261029/.
- 운영 배포·실기기·실PG/DB쓰기 없음. 현재 가이드 배포 요청과 별도 프론트 작업으로 유지. 이벤트4종 분리도 여전히 프론트 운영 미배포. 기존 미커밋 보존, 커밋/푸시 없음. 문서 기록·검사 결과는 가이드 비교 작업의 docs-checks.json 참고.

## 2026-10-29 미구독 게시물 멤버십 가격 표시 (단위 확인 대기·코드 미변경)

- 사용자 요청: 미구독 게시물 안내에 멤버십 이름뿐 아니라 필요한 콩 개수도 표시. PostMembershipNotice/getPostMembershipOffer 및 서버 finance.service.createOrder를 조사했다. 현재 멤버십은 plan.price 원화 카드 정기결제이며 콩 구독은 지원하지 않는다. 콩 충전가는 VAT포함110원, 후원/출금 기준가치는100원으로 서로 다르다.
- 사용자에게 선택 질문 제출: 원화 구독료+1콩100원 기준 참고환산액(예:월19,900원·199콩상당), 원화만 표시, 실제 콩 결제 전환. 실제 결제 가능 수량으로 오해할 수 있어 응답 전 금액 표시/결제 로직은 수정하지 않는다.
- 후속: 답변에 맞춰 공용 안내를 수정. 현재 getPostMembershipOffer는 이름은 판매종료 상품을 포함한 최저등급, 이미지/제안은 판매중 첫 상품을 사용하므로 가격 추가 시 상품명과 가격의 대응 확인 필요. 특정상품 전용·등급형·판매종료·빈목록·긴이름·readOnly 검증, 모바일/PC 목업/서비스 공통 적용. 운영 배포는 이번 요청에 없음.
- 근거: `.local/membership-notice-price-20261029/before.json`과 before/ 원본. 읽기 조사/백업만 수행했으며 제품 테스트·배포·커밋·푸시 없음. 기존 이벤트4종 분리 변경은 그대로 로컬 배포 대기. AGENTS의 현재 스택/PROGRESS 우선 규약 유지.

## 2026-10-29 이벤트4종 분리·유의사항 구분 (로컬 완료·운영 미배포)

- 기존 통합 상세의 승인 혜택을 네이버페이1만원 상품권→크리에이터 광고상품30일→팬 프로모션100콩→원년멤버 배지 순의4개 배너/상세로 분리. 경로는 events/beta-feedback, beta-creator-advertising, beta-promotion-beans, beta-founding-badge. preview/service 동일한 EventPages·공개 원문을 사용하며 기존 beta-first 공유 링크는 각 모드의 events 목록으로 연결한다.
- 참여 대상·혜택별1인1회·기간/완료기준 미정·소급불이익 금지·광고동의 구분·부정참여/문의는 공통 원문2개 그룹으로4개 상세에 반복. 상품권 피드백선정/사용/발송개인정보, 광고 노출/성과미보장, 콩 후원/최소1,000콩/20%수수료/실지급8만원/베타 실출금제한, 배지 표시숨김/인증구분은 해당 상세에만 표시. 기존 혜택 금액·대상·지급 조건을 바꾸거나 날짜를 신설하지 않음.
- 각 배너에 기존 개별 이미지를 사용. 순번 CSS 대신 theme 주입으로 광고 하늘색·콩 민트색·배지 라벤더색 유지. 디자인 카탈로그에서4개 상세 선택, 화면 목록·프로모션 출금 E2E의 이벤트 경로·문서 갱신.
- 검증: 기존 코드로 신규/수정 단위검사5실패 확인→최종6/6 통과, 레이어381·타입검사0. 분리소스3013에서 Chromium/WebKit ×375/1280 ×preview/service의 목록·4상세·기존링크·없는ID56/56, 페이지오류0. 모든 상세의 공통/전용 유의사항 원문·노출·메타제목·이미지·우측정렬·가로넘침·왕복이동 확인, 모바일/PC 캡처 육안 검수. 제품/검사9파일 검증사본 SHA 일치.
- 실제 서비스 bootstrap은 브라우저 대역으로 로그인·운영DB 쓰기·금융/혜택지급 없음. 물리iPhone·전체금융 E2E·운영배포 미실행. 명시적인 배포 요청은 이번에 없어 로컬까지 완료. 기존 미커밋 및 동시 이니시스 문서 변경 보존, 커밋/푸시 없음.
- 근거: `docs/audit/event-split-20261029.json`, `.local/event-split-20261029/`(원본·변경diff·실패대조·명령로그·브라우저56건·캡처). 문서계약/기록/검사와 검증서버 종료 결과는 증거 JSON 참조.

## 2026-10-29 게시물 후원 동전 누락 보완 (운영: post-coin-20261029)

- 사용자가 게시물 카드의 동전 누락 점검·배포를 요청. 공용 TipButton이 본인·읽기 전용·Context 없음에서 통째로 숨던 원인을 확인했다. 본인 게시물·스튜디오 미리보기·디자인 카탈로그에는 기존24px 노란 동전+후원 수를 비상호작용 span으로 표시. 일반 팬은 기존 후원 모달 버튼, 자기후원/게시물 후원 OFF/전체 기능 OFF 차단은 유지. 스튜디오 미리보기의 기존 supporterCount도 보존한다.
- SocialPages 공용 PostActions→피드/프로필피드/상세/갤러리를 조사하고 저장·좋아요 썸네일에서 진입한 상세도 확인. 쓰이지 않는 ui/Content PostCard·프로필 콩 버튼·스튜디오 금융 메뉴는 대상이 아니다. 후원 실행/API/금융 정책은 수정하지 않았다. 제품3파일(BeanPages,beans.module.css,studio/ContentPostPreview), 테스트2파일만 event-priority 운영 사본에 반영했다.
- 검증: 기존 코드 누락 회귀2실패 재현, 최종 합친 배포본 레이어381·타입·관련45/45 통과, amd64 빌드0. Chromium/WebKit ×375/1280 로컬64·운영64 상태 통과, 페이지 오류0. 서비스 회원/자기후원/기능 OFF는 브라우저 API대역이며 실제 금융/운영 DB 쓰기 없음. 공개 HTTP8·동전 에셋 해시·운영 소스676파일 일치. 모바일 본인 상세/스튜디오 동전 캡처 확인. 물리 iPhone 미검증.
- 최초 브라우저 검사의 피드 첫 작성자 가정·체크박스 접근성 이름·썸네일 목록을 카드로 가정·갤러리 등장 중 크기 측정은 검사 수정 후 통과했으며 실패 로그 보존. 독립 읽기 검토에서 기능 OFF 예외를 제거하도록 제안받아 반영 후 재빌드했다. 초기 빌드/검사도 보존.
- .env/runtime.env 백업 후 FRONTEND_IMAGE만 교체, API/worker/콘솔/DB/proxy·Caddy·compose 그대로. 백업 `/opt/crefans-backup-post-coin-20261029`. 최신3개 보존 계획 보고 후 로컬/운영 각각 미사용 front advertising 태그1개 일반 삭제. Docker 종료 결과와 문서검사 결과는 아래 증거 폴더에 기록한다. 기존 미커밋 보존·커밋/푸시 없음.
- 근거: `docs/audit/post-coin-deployment-20261029.json`, `.local/post-coin-deploy-20261029/`(source-delta·source-delta.patch·coverage-inventory·local/production-browser·docs-checks). 현재 AGENTS의 스택/규약/PROGRESS 우선 읽기 지침 유지. 다음: 실기기 확인 필요 시 운영 하늘/시온 게시물에서 확인 가능.

## 2026-10-29 KG이니시스 통합인증 문의 초안 (미제출)

- 사용자 요청: 이니시스 초안 작성. 기존 문서를 먼저 비교했다.
  - 기존 `docs/nice-identity-inquiry.md`(NICE 휴대폰 본인확인+계좌 인증, 2026-10-23, 미제출)의 사업자·서비스·베타 규모 표현을 재사용했다.
- 산출물: `docs/inicis-identity-inquiry.md`
  - 비교표, 신청 경로, 복사용 본문(UTF-8 1,846바이트), 제출 전 확인 항목
  - 성인 업종 아님(2026-10-29 사업자 확정)을 명시했다.
  - 본문에 목업(팬 피드·스튜디오)과 가이드(guide.crefans.com) 링크를 추가했다. 세 곳 모두 200 응답을 확인했다.
  - 사용자 요청으로 본문을 다시 썼다. 매뉴얼에 있는 기술 질문은 빼고, "도입 희망, 필요한 확인·준비사항 회신 요청" 취지로 바꿨다. 기술 질문은 회신 후 따로 묻는다.
- 미결정: 가입 연령 19세 기준 재검토 여부, 연간 예상 건수, 처리방침 개정 문구.
- 상태: 사업자 정보는 문서에 적지 않았다. 문의·신청 발송은 하지 않았다.

## 2026-10-29 이벤트 강조·원년멤버 목업 배지 운영 배포 (event-priority-20261029)

- 최신 security-20261029 운영 사본에 이벤트·배지 코드17개, 공식 상품권 크롭1개, 관련 테스트/도우미4개만 반영(22파일). 혜택 제목 우측 정렬·최소18px 여백, 네이버페이1만원권 최상단/진입배너, 원년멤버 배지 최하단. 하늘·지우·팬지민 목업 프로필·게시물·댓글·답글에 기념 배지 표시. 실제 회원 지급/표시 설정·운영 DB 쓰기는 범위 밖이다.
- Node22.23.4, Next15.5.28/React19.1.10은 직전 보안 배포 기준을 유지. 합친 배포 소스에서 레이어381·타입검사·관련 단위34/34 통과(전체385 재실행 아님), amd64 빌드0, 빌드 이미지 브라우저16/16. 최초 테스트 도우미 누락 및 컨테이너 준비 전 접속은 도우미 포함/준비 대기 후 해결, 최초 로그 보존.
- 운영 전송 약659MB 직접 스트리밍, 소스674파일 대조. .env/runtime.env 백업 후 FRONTEND_IMAGE만 교체. API·worker·콘솔·DB·proxy 컨테이너와 Caddy/compose/나머지 설정 유지. 백업 `/opt/crefans-backup-event-priority-20261029`.
- 운영 검증: HTTP10/10·상품권 원본 SHA 일치, Chromium/WebKit ×375/1280 이벤트 목록·상세·프로필·댓글36/36, 페이지 오류0. 제목 정렬/혜택 순서/여백/배너 이미지, 대상3명과 미지급 모카, 목업 새 댓글/답글 배지 확인. 모바일 캡처4장 육안 확인. 실기기/실회원 지급·외부 발송·금융은 미실행.
- 보존 계획 보고 후 로컬·운영 각 최신9개 보존, 미사용 `crefans-front:npay-reward-20261029` 각1개 일반 삭제. Docker Desktop 종료 및 backend/Desktop 프로세스 없음 확인. 상태 명령의 종료앱 오류는 프로세스 검사로 확인했다. 기존 미커밋 보존, 커밋·푸시 없음.
- 근거: `docs/audit/event-priority-deployment-20261029.json`, `.local/event-priority-deploy-20261029/`. 문서 기록/검사의 명령·종료코드·결과는 해당 폴더 `docs-checks.json` 참고. 앞선 이벤트/크롭 절의 미배포 상태는 이 배포로 해소했다.

## 2026-10-29 보안 점검 항목 보완 (운영 반영: security-20261029)

- 보고서 `docs/security-review-20261029.md` 8절에 항목별 조치·검증을 기록했다. 서버 상세는 `crefans_server/PROGRESS.md`, 증거는 `docs/audit/security-remediation-20261029.json`에 있다.
- 프론트 변경은 AUTH-01 하나다. 설정 > 이메일 변경 요청에 현재 비밀번호 입력을 추가했다(`AccountPages.tsx`, `useServiceModel.ts`, `types/crefans-account.ts`, `e2e/mail.spec.ts`).
- 검증: `npm run check` 385/385, `check:docs` 통과.
- 미검증: 3012 테스트 API가 필요한 mail.spec E2E는 실행하지 않았다. 저장소 내 `next build`도 아직 다시 실행하지 않았다(Next 15 절 참조).
- 운영 배포(사용자 "운영배포 진행"):
  - advertising 운영 사본에 server 21·front 18파일만 반영했다. 다른 세션의 미배포 front 작업 17파일은 제외했다.
  - 조합본은 typecheck를 통과했다. 단위 테스트 실패 3건은 제외한 미배포 기능의 테스트다.
  - 교체: API/worker·front. 유지: 콘솔·DB·proxy 컨테이너.
  - runtime.env 3개 키, API healthcheck, Caddy(validate 후 reload).
  - 운영 확인: HTTP 8화면과 출처 규칙, 컨테이너 소스(front669/api211/worker211) 일치, API healthy, 브라우저 4화면 정상.
  - 이미지 보존: 로컬·운영 각 2개 삭제. Docker 종료.
  - 증거: `docs/audit/security-deployment-20261029.json`, `.local/security-deploy-20261029/`.
- WAF 조회(읽기 전용): beta CloudFront ACL은 규칙 0·기본 허용, 콘솔·가이드·원본은 WAF 경로 밖이다. 규칙 적용은 별도 승인이 필요하다.
- 미검증: 로그인한 운영 흐름(이메일 변경, 콘솔 세션 만료). 감시 적체 사전 조회는 권한 검사에서 거부됐다. 커밋은 하지 않았다.

## 2026-10-29 Next.js 15.5.28·React 19.1.10 업그레이드 (DEP-01, 로컬 완료·미커밋·운영 미배포)

- 버전 고정: next 15.5.28(15.x 최신·GHSA-2464-fhr4-w9xw 등 수정본, Next 15는 Maintenance LTS로 2027-01-31까지 보안 지원), react/react-dom 19.1.10(create-next-app 15.5.28 기본 19.1 계열 최신), @types/react 19.1.17, @types/react-dom 19.1.11, react-test-renderer 19.1.10, antd v5 공식 호환 패치 @ant-design/v5-patch-for-react-19 1.0.3. Node 22.7.0은 next 15 engines(^18.18/^19.8/>=20) 충족. ESLint 설정·의존성이 원래 없어 eslint-config-next는 추가하지 않음. next.config 변경 없음.
- 코드: 동적 params/searchParams Promise화(preview/service 화면·스튜디오 page 4개, card, (main)/[handle] client use(), /api/v1 프록시 route), React 19 타입(RefObject null, useRef 인자), antd 정적 message/Modal용 패치 import(lib/AntdRegistry). React 19에서 `inert=''`가 false로 바뀌어 ServiceShell·StudioShell의 hydration 전/닫힌 메뉴 inert가 사라지는 회귀를 dev 경고로 발견해 `inert:true`로 수정. 테스트 3개(card async, creator-verification act, studio-navigation inert=true) 갱신, 새 단언은 기존 코드에서 3건 실패 대조 확인.
- 검증: `npm run check` 레이어381·typecheck·385/385 통과. 저장소 `.next`/`.next-e2e`는 기존 3010과 다른 세션의 3011 dev 서버가 사용 중이라 저장소 내 최종 `next build`는 동시 쓰기로 `/_not-found` invariant 실패(서버 기동 확인 후 중단). 동일 소스 APFS 복제본(scratchpad)에서 build 0, 같은 조건 Next14 기준선도 build 0. 3012 API가 필요 없는 E2E 12개 spec(Chromium+Pixel7) 15:95통과/10실패, 14 기준선:97/8 — 공통 8건은 업그레이드 전부터 실패, 추가 2건(팔로우 해제 chromium/mobile)은 Next15에서 hydration이 load 이후(~360ms)로 늦어져 inert main 상태에서 즉시 count()하는 spec 타이밍 문제(hydration 대기 시 8/8 통과, spec은 미수정). preview/service 주요 36경로 상태코드·제목·페이지오류 14와 동일, /api/v1 프록시 경로·쿼리·POST 전달 동일, next/image 최적화 200 webp·외부 URL 400.
- audit(--omit=dev): 전 7건(critical2/high4/moderate1) → 후 7건(critical1/high4/moderate2). next 직접 권고는 해소, next는 내장 postcss 8.4.31 경유 moderate만 남음. 잔여: axios·form-data·follow-redirects(axios 직접 의존), postcss·nanoid·source-map-js(next 15.5.28 고정 postcss) — 이번 범위 밖.
- 미검증: 3012 테스트 API 필요 E2E(login·checkout·후원·출금·signup 등 8 spec), 실제 PG/본인확인/운영, antd 정적 메시지 런타임 표시(번들 포함만 확인), Docker 이미지 빌드. 3010 dev 서버는 node_modules 교체 후 15.5.28로 재기동된 상태. AGENTS.md·docs/frontend-architecture.md의 Next14/React18 표기 갱신 필요. 근거: `.local/next15-upgrade-20261029/`. 커밋·브랜치 변경·배포 없음.

## 2026-10-29 이벤트 상품권 우선 배치·목업 원년멤버 배지 (로컬·운영 미배포)

- 공용 이벤트 목록 배너에 공식 초록 네이버페이1만원권 크롭 PNG와 HTML 제목을 넣고 최대3명 선정 조건을 유지. 상세 순서는 상품권→광고상품30일→100콩→원년멤버 배지. 혜택 제목 오른쪽 정렬, 최소18px 안쪽·이미지/텍스트 간격. 기존 지급 조건·유의사항은 유지.
- 공용 CreatorName에 명시적 isFoundingMember 기념 배지를 추가. 기존 보라색 별 에셋 재사용, 파란 인증 배지와 독립. 목업 하늘·지우·팬지민의 프로필/게시물/댓글·답글과 새 팬 댓글에 적용. 실제 회원 지급/DB/부여 API/숨김 설정은 변경하지 않음. 디자인 카탈로그에 인증+기념/팬/미지급/긴 이름 예시 추가.
- 검증: 최초 Node22/Next14 환경 레이어381·typecheck·단위385 통과. 동시 작업의 Next15/React19 갱신 뒤 관련34개 재검증, 별도 소스 사본3013에서 Chromium/WebKit ×375/1280 ×목록·상세(preview/service)·프로필4종·댓글 등록/답글36건 통과·pageerror0. 현재 제품 파일17개와 검증 사본 SHA 일치. 최초 import 순서·모바일 배너 가로넘침은 수정; 개발 캐시 경합·검사 선택자/댓글 페이지네이션 오류는 격리와 검사 수정 후 통과. 실제 iPhone/운영/보상 지급 미검증.
- 증거 `docs/audit/event-priority-badges-20261029.json`, 세부 로그·초기 실패·스크린샷·원본 백업 `.local/event-priority-badges-20261029/`. docs:record와 check:docs는 동시 작업의 신규 server/infra/platform/resilience-runbook.md 미등록·생성 계약 갱신 필요로 각각 exit1. 관련 원인/결과는 docs-checks.json, 작업 문서 자체는 갱신했으며 다른 작업 문서는 덮어쓰지 않음. 격리3013 종료, 기존3010 미변경. 기존/동시 미커밋 변경 보존, 커밋·푸시·배포 없음.

## 2026-10-29 이벤트 네이버페이 상품권 원본 크롭 (로컬 완료·운영 미배포)

- 사용자 첨부 공식 쇼핑 화면의 초록색1만원권을 원본 좌표49,335/211×123으로 정확히 추출. 둥근 모서리 바깥144픽셀만 투명 처리, 보이는 RGB 원본 변경0·흰/옅은 배경0. ImageGen 시안은 글자 비율/거친 가장자리 문제로 미사용. 새 PNG `public/brand/events/beta-first/naverpay-10000-cropped-v2.png`와 공용 `lib/content/events.ts` 경로만 변경하여 preview/service 모두 반영. 이벤트 문구·혜택·레이아웃 유지. 기존검정원본/가이드·PDF는 이번 범위에서 변경하지 않음.
- 검증: 기존 이벤트3/3, Chromium/WebKit ×375/1280×preview/service8/8 통과. 이미지211×123·object-fit contain·투명 모서리·가로넘침/페이지오류0·혜택4개 유지. 이전 흰배경 이미지를 넣은 대조는 옅은픽셀133017개로 거부. 모바일/PC 항목 스크린샷 육안 확인. 기존3010 유지, 분리3011 사용 후 종료.
- 증거 `docs/audit/npay-event-crop-20261029.json`, 상세 `.local/npay-event-crop-20261029/`에 입력원본·크롭 코드·파일SHA·실행명령/시각/종료코드 보존. 프론트 docs:record/check:docs 결과는 docs-checks.json(제품검증과 구분). 기존dirty·현재후속브랜치 유지, 커밋/푸시/운영배포 없음. 다음: 명시적인 배포 요청 시 반영. 물리기기 미검증.

## 2026-10-29 가이드 정적 운영 배포 확인 (프론트 앱 배포 없음)

- guide.crefans.com 소개서 이미지 프레임 수정과 최신 광고상품 안내 반영. 실제 구매·결제 준비 중/목업 예시 구분. 가이드27문서·53화면·1263링크·수익3계산 검사, 운영44파일 해시·브라우저24화면·검색1 통과. 기존4서비스/6컨테이너/Caddy 유지. 프론트 소스·이미지 배포 없음.
- 근거: `../crefans_guide/docs/image-frames-deployment-20261029.json`, `../crefans_guide/.local/deploy-image-frames-20261029/`. 프론트 docs:record/check:docs 결과는 해당 폴더 docs-checks.json에 별도 기록. 기존 미커밋 보존·커밋/푸시 없음.

## 2026-10-29 보안·장애 대응 점검 (광고상품 배포 후, 개선 미적용)

- 인증/권한·금융/미디어·장애복구 AI 검토 3개를 통합하고 운영/AWS 읽기와 격리 검증을 수행. 보고서: `crefans_front/docs/security-review-20261029.md`, 증거: `crefans_front/docs/audit/security-review-20261029.json` 및 프론트 `.local/security-review-20261029/`. 실제 외부 감사/공인 인증 아님.
- P1: 지원 종료 Next14/패치 지연, 이메일 재인증 누락, 비밀번호 회수-로그인 경쟁, PG 조회 제한 오분류/외부 멤버십 취소 대사, 동일EBS 백업 의존, watchdog off/독립 감시 부재. 기타 PIN 콩승인 회수·배치 격리·Origin/비밀번호/세션·로그/미디어복원 보완을 기록. 실제 침해·이중 청구가 발생했다고 단정하지 않음.
- 검증: 서버 빌드0·격리 E2E/대역100통과·1skip·0실패, 신규 메모리 재현/실패 대조 주 담당 재실행0, 관리자43업무경로 권한 및 누락 대조. 운영 GET9/9, 실행소스/28migration 대조, AWS/호스트 설정 읽기. front audit7/server25 package 경고(exit1), admin/guide0(exit0); 도달 가능한 공격 수와 구분. 문서검사 명령·최종 결과는 위 증거 JSON의 documentationValidation 참조.
- 한계: 제품 보안 수정/운영 설정 변경·실제 로그인/외부 발송/금융/운영 공격·부하·복원은 미실행. Toss test, 베타·실은행/광고메일off 유지. 기존 미커밋 변경 보존, 커밋/푸시 없음. 다음: 보고서 P1 수정과 실패경로 회귀, 외부백업/복원·감시, RPO/RTO/보유정책 결정. Docker Desktop 종료 및 backend 없음 확인.

## 2026-10-29 광고상품·공통 UI 운영 배포 (advertising-20261029)

- 사용자 “운영배포후 보안 및 장애 대응 점검” 승인으로 front41·server8·admin7 파일만 직전 운영 소스에 반영. 새 DB 테이블 ad_products 1개, 총28 migration 해시 일치. 광고상품 등록/수정/노출·판매 개별 설정/소프트삭제 API·콘솔, 스튜디오 목록·목업 적용. 공통 하단 스낵바·모바일 갤러리 이미지 탭·포스팅 후원 플랫 동전도 함께 반영. 무관한 PSD/Finder 파일 제외.
- 이전 로컬 검증 소스 해시 일치 확인, amd64 API/콘솔/프론트 순차 빌드 통과. 내부 소스·콘솔 실행 산출물 대조 후 약799MB 직접 스트리밍. 설정/DB 백업→migrate deploy→API/worker→admin→front. DB/proxy 컨테이너와 나머지 환경설정 보존. 백업 /opt/crefans-backup-advertising-20261029.
- 운영검증: 6컨테이너 정상·재시작0, frontend669/API211/worker211 소스 해시 일치, HTTP10건(광고목록 비로그인401 포함). PC Chromium·iPhone WebKit 프론트18/18, 콘솔4/4 통과. 콘솔 및 서비스 쓰기는 브라우저 API대역으로 운영 DB에 저장하지 않음. 최초 콘솔 테스트 도구 중복 로드 실패는 콘솔 저장소 도구로 분리해 해결, 제품 코드 변경 없음.
- 이미지 계획 보고 후 로컬·운영 각각 최신9개 보존, 이전 faq-payout(front)/operators(api/admin)3개씩 일반 삭제. DB/볼륨/강제삭제 없음. Mac Docker Desktop 종료 확인. 기존 dirty 변경 보존, 커밋·푸시 없음.
- **실제 광고 구매·PG·자동 노출·매출 미구현이며 서비스 구매 비활성**. 결제수단·시작/연장 방식 사용자 선택 대기. 운영 비밀번호 로그인·실PG/송금/발송·실기기 미검증. guide 소개서 프레임 별도 미배포 변경은 이번에 포함하지 않음.
- 근거: front docs/audit/advertising-deployment-20261029.json 및 .local/advertising-deploy-20261029/. 후속 보안 점검 결과는 별도 최신 절과 보고서에 기록.

## 2026-10-29 광고상품 화면·목업·실제 상품 조회 (구매 처리 미완료·운영 미배포)

- `/preview/studio/advertising`와 `/service/studio/advertising` 추가. 공용 `AdvertisingPage`가 상품 카드·구매 안내·구매 내역을 렌더링하며 스튜디오 홍보 메뉴에서 진입. 목업은 예시 7/30/90일 상품으로 안내→구매 완료 내역을 로컬 상태에서 체험하고 실제 결제·광고 노출은 하지 않음. 디자인 시스템에서도 같은 표시부의 일반/빈 목록/로딩/오류/구매 비활성 상태를 제공.
- 실제 서비스는 `GET /api/v1/studio/advertising/products`에 연결하고 API 실패를 목업으로 대체하지 않음. **실제 주문 생성·PG 승인·결제 내역·광고 노출기간 적용은 아직 구현하지 않았으며 구매 버튼은 비활성화**. 사용자에게 결제수단(권장: 기존 토스 단건결제)과 시작 방식(권장: 결제 직후 시작, 추가 구매는 기간 연장)을 질문했고 답변 대기. 예시 가격은 운영 가격으로 등록하지 않음.
- 검증: `npm run check` 레이어380·typecheck·382/382 통과. Chromium PC1280/WebKit iPhone390에서 목업 구매·실서비스 API 대역 정상/실패/재시도·카탈로그5상태 6/6 통과. 콘솔4/4 포함 브라우저10/10. 실제 서버/격리 MySQL의 광고상품 HTTP 및 기존 권한/Swagger는23/23 통과. 최초 타입 Chip 속성, 테스트의 Next 알림/스낵바 중복 locator는 수정 후 재검증했으며 브라우저 최초 실패 로그 보존.
- 실제 상품 목록 외 금융·노출 처리, 실PG, 실기기, 운영 검증은 미실행. 기존3010 개발 서버 유지, 검증용3011/3004 종료. 기존 미커밋 보존, 커밋·푸시·배포 없음. 다음: 사용자 두 선택을 받아 구매 주문 스냅샷·서버 결제 검증/중복방지·결과불명 복구·노출기간과 매출 조회를 연결하고 검증. `docs/audit/advertising-20261029.json`, 각 저장소 `.local/advertising-20261029/`에 근거 보존.

## 2026-10-29 완료 안내 공용 하단 스낵바 (로컬 완료·운영 미배포)

- 설정·프로필·고객 문의·구독·결제수단·메시지·게시물 메뉴·공유·스튜디오 콘텐츠/멤버십/댓글/계좌/PIN·콩 출금/주문 재개 등의 일시 안내를 본문 대신 공용 Toast로 표시. 입력 오류·로딩·상시 상태·가입/충전/후원/출금 전용 결과 화면은 유지.
- Toast를 독립 모듈로 추출하고 기존 Primitives 재노출 유지. SnackbarProvider/useSnackbarMessage로 팬·스튜디오·preview/service 공용 상태 관리. 실서비스 API 저장의 refresh가 페이지를 다시 그려도 안내 유지, 같은 메시지 재실행·4초 자동 닫힘·수동 닫기·경로 이동 초기화 지원. 모바일 GNB/safe-area 회피, native dialog 내부 portal+popover로 잘림 없이 닫기 조작 가능.
- 검증: 기존 AccountPages로 신규 회귀 1건 실패 재현 후 복원. 최종 `npm run check` 382/382·레이어375·typecheck 통과. Playwright Chromium/WebKit ×375/1280 ×3시나리오=12/12 통과. 본문 높이 불변·GNB 비중첩·포커스 보존·타이머/닫기·스튜디오·공유 모달·service 성공/실패(API 대역) 검증. WebKit 모바일·Chromium PC 스크린샷 육안 확인.
- 초기 검사의 실제 서비스 완료 안내 소실은 공용 호스트로 보완, 기존 단위검사 모듈 대역/포털 타이밍 문제도 수정 후 재검증. 초기 실패 로그 보존. 격리3011/.next-e2e만 사용했으며 기존3010 유지. 실제 API/DB·금융 실행·외부 발송·실기기·운영 검증은 하지 않음. 운영 콘솔 별도 저장소는 수정하지 않음.
- 증거: `docs/audit/snackbar-20261029.json`, `.local/snackbar-20261029/`. 문서 기록·검사 결과는 해당 폴더 `docs-checks.json` 참고(해시 스냅샷과 제품 테스트 구분). 기존 미커밋 보존, 운영 배포·커밋·푸시 없음. 앞선 갤러리 이미지 탭·후원 동전 에셋과 함께 배포 대기.

## 2026-10-29 모바일 갤러리 이미지 탭 전체 보기 (로컬 완료·운영 미배포)

- 공용 MediaOverlay 이미지 탭 콜백을 PostOverlay의 기존 확대·축소 상태에 연결.767px 이하에서 이미지 탭→상세 패널 숨김·미디어100%, 다시 탭→이전 패널 크기 복원. 기존 우하단 버튼·원본 비율·미디어 인덱스 유지. 한 장짜리 사진도 지원.
- 스와이프/6px 이상 이동/수직 이동/포인터 취소/다중 터치 후 click은 확대하지 않으며, 동영상·PC·프로필 사진 전용 뷰어 유지. 제품 변경은 MediaOverlay.tsx·SocialPages.tsx·social.module.css3개. 목업/서비스 공용.
- 검증: 기존 코드에 신규 회귀2건 실패 재현 후 관련45건 통과. 레이어373·typecheck 통과. Chromium/WebKit×375/1280×3시나리오=12/12통과(혼합 미디어·단일 사진/프로필·service API대역), 터치/스와이프·이전 패널 복원·비디오 DOM 유지 확인. WebKit 안정 화면 확대/복원 육안 확인. 신규 e2e/gallery-image-tap.spec.ts와 mobile 프로젝트 연결.
- 최초3010검사는8통과/4실패: service JS 청크404·ChunkLoadError. 기존서버를 유지한 채 격리3011/.next-e2e로 재실행하여12/12통과. 원본실패로그 보존. 실서비스는 브라우저API대역이며 실제API·DB·물리iPhone·운영검증과 구분. 운영 배포·커밋/푸시 없음.
- 문서 docs:record/check:docs 통과(60문서/137라우트/397로컬대상, snapshot-only). 제품 동작 검증과 구분.
- 증거: docs/audit/gallery-image-tap-20261029.json, .local/gallery-image-tap-20261029/. 기존 미커밋 보존. 다음 배포 대기에는 이3파일과 앞선 후원 동전 아이콘3파일이 있으며, 가이드 소개서 프레임 수정은 guide에 별도로 남아 있음.

## 2026-10-29 게시물 후원 플랫 동전 아이콘 (로컬 완료·운영 미배포)

- 사용자 첨부 카카오 쇼핑의 노란 동전을 참고해 기본 image_gen으로 신규 투명 PNG 생성·평면화 수정(2회). 최종 원본을 public/brand/post-actions/support-coin-flat-v1.png에 그대로 저장. 생성 프롬프트/출처는 docs/design/post-support-icon-v1.generation.json.
- 공용 BeanPages TipButton의 게시물 분기만 NavIcon coin → Next Image24px로 변경, 고정 크기·축소 방지. 피드/프로필피드/상세/갤러리 및 목업·실서비스 공유. 후원 카운트/권한/금융처리·프로필 콩 버튼·스튜디오 coin SVG 유지. 관련 변경 제품 파일3개뿐, 기존미커밋 보존·커밋/푸시 없음.
- 검증: 레이어373파일·타입검사·기존관련35테스트 통과. Chromium/WebKit ×375/1280 ×피드/프로필피드/상세/좋아요·저장/갤러리20상태 통과.24px·클릭높이44px이상·이미지로드/투명도·후원모달열고닫기·인원수/좋아요색상 보존 확인. 최적화된 이미지응답1,881B. 후원최종제출·실서비스API·실기기·운영검증은 미실행.
- 문서 docs:record/check:docs 통과(60문서/137라우트/396로컬대상, snapshot-only). 제품 검증과 구분.
- 증거: docs/audit/post-support-icon-20261029.json, 상세 .local/post-support-icon-20261029/. 다음: 사용자가 배포 지시하면 기존 운영사본에 제품파일3개만 적용해 배포. 서비스 소개서 프레임 수정도 guide에서 별도로 미배포 상태다.

## 2026-10-29 감사 이벤트 네이버페이 상품권으로 변경 (운영 완료: npay-reward-20261029)

- 사용자 요청으로 preview/service 공용 이벤트 원문·유의사항의 배민 1만원 상품권을 네이버페이 1만원 상품권으로 교체. 실제 판매처(기프티쇼 비즈) 1만원권 JPEG 원본 사용. 금액·최대3명·다른혜택/선정기준 유지. 가이드 이벤트·소개서 PDF도 별도 정적 배포 완료.
- 이벤트 테스트3·레이어373·typecheck·amd64 빌드 통과. 로컬12/운영16 브라우저 사례(Chromium/WebKit,375/1440), 공개 소스·빌드657텍스트 파일 구표기0, PDF10쪽 중9쪽만 변경/다른9쪽 픽셀 동일. guide44파일·상품이미지 HTTP SHA 일치. 로컬service는 API미실행으로 완료불가였고 운영service에서 통과. PDF 첫 넘침은 배포 전 수정.
- 직전 studio-input-console 운영 소스 + 이벤트원문/JPG/기존테스트3파일만 포함. .env/runtime.env 백업 후 FRONTEND_IMAGE만 교체, API/worker/admin/DB/proxy 유지. guide 정적 배포/Caddy 변경없음. 최신3개 보존 계획 안내 후 로컬·운영 미사용 bean-notes 이미지 각1개 정리, Docker Desktop 종료.
- 증거: docs/audit/npay-event-deployment-20261029.json, .local/npay-reward-deploy-20261029/, guide docs/npay-event-20261029.md. 공급사 이미지 공개 출처와 별도 이용허락은 구분(허락 취득 주장 안 함). 상품권 실제구매/발송·운영DB 쓰기 없음. apex/www DNS 조회불가, 활성4도메인 확인. 기존dirty변경 보존·커밋/푸시 없음.

## 미배포 개선 3건 운영 반영 (2026-10-29, 완료: studio-input-console-20261029)

- 사용자 “배포해” 승인에 따라 스튜디오 답글 작성자·수정·삭제, 터치 입력 최소16px·수동 확대 허용, 콘솔 마이페이지 맨 아래 로그아웃을 반영. 운영 기준 front faq-payout / API·admin admin-accounts 사본에 front11·server3·admin2 파일만 덮었고 그 외 제품 소스 변경 없음. 이전 절의 미배포 상태는 이번 배포로 해소.
- 검증: front check379/379, server build+답글·OpenAPI·운영자권한23/23, admin check8/8. amd64 3이미지 빌드·소스/레이어/라벨 대조, 콘솔 build-stage 소스59개와 실행 산출물122개 대조. 운영 front658·API/worker각208 소스 해시 일치. HTTP11건(9개200+신규답글 PUT/DELETE 비로그인401), 6컨테이너 정상·재시작0·DB/proxy ID 유지.
- 운영 브라우저: 목업 답글3조건(모카/하늘·모바일/PC) 작성자 사진·이름·인증·등록→수정→삭제·취소·팬 버튼 미노출 확인. 입력13화면×4조건=52조합, 모바일106개16px 이상·가로넘침 없음·PC 글자 유지. 실서비스 로그인/가입4조건도 정상(모바일16px/PC13px). 콘솔 PC/모바일 로그아웃 마지막 요소·24px 간격·1회 요청·로그인 이동 확인(API는 브라우저 대역).
- 운영 절차: capture→변경 파일만 사본 반영→preflight(약49.6GiB)→순차 빌드→소스 검증 후 약798MB 직접 스트리밍→DB/설정 백업→migrate deploy(27개·추가없음)→API/worker→admin→front→운영 검증. 백업 `/opt/crefans-backup-studio-input-console-20261029`. 베타/콩/실판매·송금·광고메일 플래그와 기존 migration 체크섬 유지, 배치 failures={}.
- 정리: 로컬·운영 계획을 먼저 보고하고 최신3개씩(총9개) 보존, messages-back(front)/payout-policy(api)/console-drawer(admin) 3개씩 일반 삭제. 로컬에서 목록에 있지만 태그로 조회하지 못하는 현상을 확인(이미지가 삭제된 것은 아니었음, 원인은 미확정)해 보존 도구에 정확한 ID·단일 태그·동일 저장소 digest·미사용 조건의 fallback 추가. 정상5조건과 사용중 보호 제거 대조 실패 확인. 강제삭제·볼륨삭제 없음. 최종 운영 여유 약34.2GiB. 정리 후 6컨테이너 동일·정상 재확인, 빌드용 Mac Docker Desktop 종료 완료.
- 최초 검사 실패/수정: Docker index ID와 플랫폼 manifest ID 직접 비교 실패는 빌드의 amd64 manifest·운영 tag ID·레이어·소스해시 일치 검사로 수정. React 자동생성 ID의 dev/prod 차이는 글자 비교에서 제외. 팬 프로필 모달의 옛 폭은 애니메이션 중 측정값이라 폭 동일 주장에서 제외하고 글자·넘침은 검증(다른12화면 폭 동일). 최초 실패 원본 보존. 전송 단계 분리 제안은 자동 승인 검토 거절되어 적용하지 않고 기존 ship→archive 필수 호출 유지. 제품 코드 재수정·재배포는 없었음.
- 경계: 실제 iPhone 키보드/핀치·운영 비밀번호 로그인·운영 회원 답글 쓰기는 미실행. 권한/저장 검증은 로컬 격리MySQL, 운영 콘솔 내부는 API대역이며 운영 실계정 종단 검증으로 간주하지 않음. 커밋/푸시 없음, 기존 변경 보존. 다음: 실기기 검수·별도 승인 시 운영 계정 실사용 확인.
- 증거: front `docs/audit/studio-input-console-deployment-20261029.json`, 상세 front `.local/studio-input-console-deploy-20261029/`. 공통 AGENTS 규약 유지, 보존 도구 fallback 경계만 추가. 문서 기록·검사 결과는 해당 폴더 docs-checks.json에 기록.

## 아이폰 입력 자동 확대 대응 (2026-10-28, 운영 미배포)

- 원인: 팬·스튜디오 입력란 14px, 콘솔 입력란 13px. iPhone Safari의 기본 배율에서 16px 미만 입력 글자에 자동 확대가 발생한다. 웹 근거: [Telerik 공식 기술 문서](https://www.telerik.com/products/aspnet-ajax/documentation/knowledge-base/common-disable-autozoom-input-safari-iphone), 확인2026-10-28. 수동 확대 허용 근거: [W3C ACT viewport 규칙](https://www.w3.org/WAI/standards-guidelines/act/rules/b4f0c3/).
- 변경: front `app/globals.css`, admin `src/app/globals.css`에 `(hover:none) and (pointer:coarse)` 입력 최소 `max(16px,1em)` 적용. 컴포넌트 font 재정의보다 우선하게 하여 모달·검색·본문·PIN까지 공통 적용하고, 버튼/체크박스/라디오/파일/범위/색상/숨김 입력 제외. front `app/layout.tsx`의 maximumScale1·userScalablefalse 제거. 팬·목업·서비스·스튜디오·카탈로그는 같은 전역 규칙 사용. 가로 화면도 폭 대신 포인터 조건으로 적용.
- 검증: 변경 전 WebKit 모바일 입력 35개에서 16px 미만 탐지. 변경 후 WebKit390·844가로·1280 PC와 Chromium390에서 13화면/상태×4=52조합, 모바일106개 입력 전부16px 이상·가로 넘침 없음. PC 입력 글자 동일, 너비차1px 미만(모달 모션 측정 오차 최대 약0.2px). 팬 설정/스튜디오 답글/콘솔 정책 확인 모달 포함. 프론트 check379/379, 콘솔 check8/8·타입 검사 통과. 실서비스는 동일 전역 CSS를 사용하나 로그인 화면 별도 동작 검증은 아래 경계로 남김.
- 검증 경계: macOS Playwright의 모바일 WebKit/Chromium 에뮬레이션과 CSS 계산값 검증이다. 실제 iPhone의 네이티브 키보드·핀치 동작은 미검증. 콘솔 정책 화면은 브라우저 안에서만 API 대역을 사용했고 로그인/정책 저장/운영 데이터 변경 없음. 로컬 `/service/login`은 API 대역 주입 후에도 `불러오는 중…` 상태여서 해당 경로의 입력 실측은 미완료(목업 로그인·회원가입의 동일 표시 컴포넌트는 검증). 최종 PC 비교는 모달 애니메이션의 미세한 너비차를 구분하고 글자는 완전 일치·너비1px 미만 기준을 적용했다.
- `feat/iphone-input-zoom` 브랜치, 기존 미커밋 작업 보존. 운영 배포·커밋·푸시 미실행. 다음: 두 프론트 배포 후 실제 iPhone Safari에서 입력·키보드 닫기·가로 화면 확인. 증거 front `docs/audit/iphone-input-zoom-20261028.json`, 상세 측정/스크린샷/재실행 스크립트 front `.local/iphone-input-20261028/`; 콘솔 `.local/iphone-input-20261028/`에는 변경 전 사본과 기준 기록.

## 스튜디오 답글 작성자 표시·수정·삭제 (2026-10-28, 운영 미배포)

- 요청: 댓글 관리에서 내 답글에도 프로필 사진·이름을 표시하고 수정·삭제 제공. 기존 Avatar·CreatorName(긴 이름/인증 배지)·Dialog를 재사용하는 `StudioCommentReply`를 목업·실서비스·디자인 시스템에 연결. 작성자 표시, 수정 초안/실패 유지, 빈값·변경 없는 제출 차단, 삭제 확인·중복 제출 방지. 팬 답글에는 수정·삭제 없음.
- 목업은 선택한 크리에이터의 활동명·사진·인증 여부를 사용(모카 로그인 포함). 서비스는 `CommunityReply.author/fromCreator`와 PUT/DELETE `/studio/comments/:id/replies/:replyId`에 연결. 서버가 게시물 소유자·답글 작성자·부모 관계·삭제 상태를 검증하고 소프트 삭제·댓글 수 1회 변경·감사를 같은 트랜잭션에서 처리. DB 마이그레이션 없음.
- 검증: 프론트 `npm run check` 379/379(타입/레이어 포함), 서버 build 및 답글 HTTP·OpenAPI 16/16. 실제 로컬 격리 MySQL·회원 세션으로 타 계정/부모 불일치/삭제 대상/빈값 거절, 동시 삭제 200·404와 카운트 1회 감소 확인. Chromium 375/1280(모카), WebKit 375(하늘)에서 아바타 로드·등록→수정→삭제·취소 보존·팬 버튼 미노출·가로 넘침 없음·페이지 오류 없음 확인.
- `feat/studio-comment-replies`에서 작업, 기존 미커밋 변경 보존. 운영 배포·커밋·푸시 미실행. 운영 반영 시 프론트와 신규 답글 API를 함께 반영해야 함. 근거·해시·범위: 프론트 `docs/audit/studio-comment-replies-20261028.json`, 각 리포 `.local/studio-replies-20261028/`. 문서 계약·표는 구현과 대조 후 갱신하며 docs:record는 문서 해시 기록일 뿐 제품 테스트 증명이 아님.

## FAQ 최소 출금 금액 불일치 수정 (2026-10-28, 운영 배포 완료: faq-payout-20261028)

- 고객센터 FAQ '크리에이터 수수료와 출금 기준'이 '최소 1만 원'으로 현재 정책(10만 원)과 달랐음. `lib/crefans/support.ts` 답변을 `creatorPayoutPolicy`(수수료·보류일·최소금액·지급요일) 상수로 생성하도록 변경해 재발 방지. 저장소 전체에서 옛 금액 문구는 이 한 곳뿐(서비스 가이드 화면은 이미 10만 원).
- 검증: 새 `tests/support-faq-policy.test.cjs`(정책 값 포함·옛 문구 금지) 통과, 옛 문구로 되돌린 대조 실행에서 실패 확인 후 복원. check 373/373. 로컬·운영 `/preview/support`, `/service/support`에서 '최소 10만 원부터 수요일' 표시·옛 문구 없음. 프론트만 교체(1파일), 보존 단계로 front motion-back 삭제. 증거 `.local/faq-payout-deploy-20261028/`.

## 콩 출금 안내 점 목록·기간 선택 프리셋 (2026-10-28, 운영 배포 완료: bean-notes-20261028)

- 콩 후원·출금 안내 문단을 수익 현황 "정산·출금 기준"과 같은 점 목록 상자로: 공용 `components/crefans/PolicyNotes.tsx`(+`policy-notes.module.css`)로 분리해 두 화면이 사용, 기존 finance `.policy`·beans `.policyText` CSS 제거. 제목은 '콩 출금 기준'. 제목은 전용 클래스라 페이지 `h2` 규칙(beans `.page h2`)에 덮이지 않음.
- 기간 선택기: 단일 달력 선택 칩 배경 accent(아래 절) + 열 때 선택 칩을 칩 줄 가운데로 자동 스크롤(`DateRangePicker` 열림 효과, 페이지 스크롤 없이 칩 줄만).
- 검증: tsc, check 372/372, E2E beans+promotion-payout 10/10, 로컬·운영 측정(375 선택 칩 열자마자 보임 inView=true, 12조합 대비 5.17, 콩5·정산4 항목 점 목록·가로넘침 없음). 운영 프론트만 교체(8파일), 다른 컨테이너 유지. 보존 단계로 front studio-spacing 삭제. 증거 `.local/bean-notes-deploy-20261028/`, `.local/report-preset-20261028/`.

## 리포트 기간 선택 프리셋 글자색 (2026-10-28, 운영 미배포)

- 사용자 보고: 스튜디오 리포트 기간 선택기를 열자마자 선택된 프리셋 글자가 흰색. 원인: 단일 달력(좁은 화면, data-panels=1) 칩 스타일 `.popup[data-panels="1"] .preset{background:surface}`가 선택 상태 배경(accent)을 덮어 흰 글자/흰 배경(대비 1:1). 2달력은 정상.
- 수정: `components/ui/date-range-picker.module.css` 단일 달력 선택 칩에 accent 배경·onAccent 글자 지정(테두리 유지).
- 검증: `.local/report-preset-20261028/measure.cjs` Chromium·WebKit × 375/768/1280 × 라이트/다크 12조합 측정. 수정 전 375 4조합 대비 1.00, 수정 후 전부 5.17(흰 글자/파란 배경). `npm run check` 통과. 참고: 375에서 선택 칩('최근 한달')은 열었을 때 가로 칩 줄의 보이는 범위 밖(오른쪽)에 있음 — 자동 스크롤은 미적용.

## 프로모션 출금 E2E 날짜 의존 해소 (2026-10-28)

- `e2e/promotion-payout.spec.ts`가 쓰는 서버 테스트 런타임(`crefans_server/tests/e2e-server.cjs`)의 출금 처리 시각을 고정 2026-10-28에서 실행 시점 기준 다음 KST 수요일로 변경. 3/3 통과. 원인·근거는 서버 PROGRESS 같은 날짜 절. `beans.spec` 3건도 수정(사용자 승인): 후원 대화상자가 바뀐 현재 흐름(프로필 '후원하기' → '직접 입력 (콩)'·'응원 메시지 (선택)' → 'N콩 후원하기' → '확인하고 후원하기' → 'N콩 후원을 보냈어요' → '보낸 후원 보기')에 맞게 선택자·문구 기대값 갱신, 대화상자 안으로 범위 한정. 제품 코드 변경 없음. `npx playwright test e2e/beans.spec.ts` 7/7(수정 전 4/7), promotion-payout 3/3.

## 텍스트 움직임 스위치 통일·스튜디오 뒤로가기 (2026-10-28, 운영 배포 완료)

- 요청: 팬·스튜디오 PC/모바일의 "텍스트 움직임 끄기" 글자 버튼을 단순한 스위치로 바꾸고 주변 간격 점검, 스튜디오 각 페이지에 팬과 같은 뒤로가기 추가.
- 스위치: `MarqueeMotionControl`은 공용 `Toggle`(role=switch)만 렌더(variant·글자버튼·`.control` CSS 제거). 라벨은 주변 링크와 같은 보통 굵기·보조색. 팬 사이드바 `.sidebarBottom>label`(위8px), 스튜디오 `.sidebarFooter` flex gap12, 랜딩 inline-flex gap16, 모바일 설정 행은 메뉴 행과 같은 54px·5px 패딩. 측정(375/1280): 스위치 높이38(설정54), 위 요소와 간격 8~12px, 가로넘침 없음. 모바일 팬 피드는 원래 사이드바가 없어 설정 화면에서만 노출.
- 뒤로가기: 공용 `BackButton`을 `PageTitle.back`에 배치. 사이드바 최상위 화면(게시물·댓글·멤버십·구독자·통계·콩·수익 현황·정산 계좌·크리에이터 설정)은 대시보드로, 출금 신청·출금 내역은 수익 현황으로. 기존 정산 내역·PIN·리포트·게시물 작성은 유지. 대시보드(스튜디오 첫 화면, 팬 피드처럼 없음)와 메시지(팬과 공용 메신저 2단 레이아웃)는 이번에 넣지 않음.
- 검증: tsc 통과, check 372/372. E2E 전체 108 통과/12 실패. 그중 marquee 2건은 버튼 전제였던 테스트라 스위치 기준으로 갱신 후 marquee 17/17 통과. 나머지 10건(콩 후원 버튼명 "후원하기" 변경 전 기대, 갤러리 닫기 아이콘 36px, 조회수 아이콘, 모바일 댓글 키보드, 프로필 확대2, promotion-payout 날짜 고정)은 운영 기준 대비 이번 변경 13파일과 무관한 영역이며 미해결로 남김.
- 운영 배포 `crefans-front:motion-back-20261028`(직전 `studio-spacing` 소스 사본 + 13파일). 빌드·이미지 소스 대조·deploy.sh 통과, 프론트만 교체·다른 5컨테이너 유지. 운영 PC/모바일에서 스위치 노출·글자버튼 0·뒤로가기 목적지 확인(`prod-verify.json`). 보존 단계로 로컬·운영 `crefans-front:studio-nav-20261028`만 삭제(운영 여유 34.3GB). 증거 `.local/motion-back-deploy-20261028/`, 화면 `.local/motion-switch-20261028/`. commit/push 없음.
- 후속(미배포): 스튜디오 메시지에도 뒤로가기(대시보드). 공용 `MessagesPage`에 선택 `back` 슬롯 추가, 넘기지 않는 팬 메시지는 그대로. `.listTitle` gap12, 아래 검색창과 20~21px, 375/1280 가로넘침 없음(`msg-*.png`). tsc·check 372/372, 메시지 관련 E2E 5파일 30통과/1건너뜀(기존 실패 4파일 제외).
- 운영 배포 `crefans-front:messages-back-20261028`(직전 `motion-back` 사본 + 3파일). 빌드·이미지 소스 대조·deploy.sh 통과, 프론트만 교체. 운영 375/1280에서 스튜디오 메시지 뒤로가기(대시보드)·팬 메시지 무변경·가로넘침 없음 확인. 보존 단계로 로컬·운영 `crefans-front:studio-type-20261028`만 삭제(운영 여유 34.3GB). 증거 `.local/messages-back-deploy-20261028/`. commit/push 없음.

## 스튜디오 전체 간격 감사·수정 (2026-10-28, 운영 배포 완료)

- 사용자 보고: 구독자 필터(모든 멤버십·모든 상태) 아래 요소가 붙음, 전체 간격 조사 후 배포. 감사 스크립트 `.local/spacing-audit2-20261028/audit.cjs`(테두리·배경 상자/버튼/입력 기준 8px 미만 인접, 20화면×375/1280) + 화면 확인으로 설계상 인접(표 머리칸, 구분선 목록 행, 세그먼트 탭, 페이지네이션, 멘션 태그, 메뉴 목록, 프로필 미리보기 겹침)은 제외.
- 실제 문제와 원인: 스튜디오 `.root p{margin-top:0}`가 문단 위 여백을 지움 → 구독자 필터→총 N명 0px, 멤버십 카드→안내 상자 0px, 수익 구성 구분선→계산식 0px, 출금 확인 금액표→안내 0px. 리포트 칩 간격 5~7px(팬 ChipRow 8px).
- 수정: management `.page .count{margin-top:24px}`, `.planGrid{margin-bottom:16px}`; finance `.summaryGrid+.helper{margin-top:13px}`, `.confirm .amountRows{margin-bottom:16px}`; report `.navigation{gap:8px}`.
- 검증: check 372/372, E2E preview·service 54중 52(기존 프로필 확대 2 허용), 로컬 재감사에서 대상 전부 해소·신규 0·문서 폭 정상, 출금 확인 16px. 운영 배포 `studio-spacing-20261028`(3파일), 운영 감사 결과가 로컬 수정 후와 동일, health 200. 보존 단계로 front studio-buttons 1개 삭제(운영·로컬 오류0, 운영 여유36.9GB). 커밋 없음.

## 스튜디오 글자 확대·리포트 칩 통일 (2026-10-28, 운영 배포 완료)

- 사용자 요청: 순수익 리포트 칩이 팬 홈 칩보다 작음(11~12px·39~41px vs 14px·40px), 스튜디오 전체 글자와 정책 안내글을 팬 홈 확대 기준(2026-10-24 모바일 최소14px)처럼 키움.
- 원인: 리포트 칩은 공용 Chip이 아닌 report CSS 링크, 스튜디오는 당시 모바일 차단이라 14px 기준에서 제외되어 10~12px 고정 글자 약130곳 존재, 공용 선택 상자·기간 선택기 필드는 라벨 토큰13px를 max 없이 사용.
- 수정: 스튜디오 루트 `--cf-mobile-font-min` PC13px/≤767px 14px, 스튜디오·beans CSS의 14px 미만 font-size 131곳을 `max(Npx,var(--cf-mobile-font-min,0px))`로 일괄 변환(목록 `.local/studio-type-20261028/converted.json`), select/date-range 필드 font도 max 적용(팬 PC 무변화·팬 모바일14px), 리포트 칩을 Chip 규격으로, 정책 안내 본문14px·제목15px(모바일 축소 규칙 제거), 콩 출금 안내·원화/콩 안내 14px, 리포트 하단 관련 화면 링크 2개를 ActionLink secondary로(누락분). design-system 문서에 스튜디오 기준 추가.
- 검증: check 372/372, E2E preview·service 54중 52(기존 프로필 확대 2 허용), 글자 감사(운영 전 vs 로컬 후, 20화면): 이전 최소 8~13px·기준 미만 최대198개 → 이후 PC 전 화면 최소13px·미만0, 모바일 전 화면 최소14px·미만0, 문서 폭 정상·pageerror0. 리포트 칩 40px·14px.
- 운영 배포 `studio-type-20261028`(운영 사본 studio-nav에 13파일, 656파일 로컬 SHA 일치, FRONTEND_IMAGE만 교체). 운영 글자 감사 20화면×2폭: 기준 미만 0, 최소 PC13/모바일14px, 넘침·pageerror 0, 리포트 칩 40px·14px, health 200. 보존 단계로 front studio-tabs 1개 삭제(운영·로컬, 오류0, 운영 여유36.9GB). 커밋 없음.

## 콩·출금 간격, 영역 이동 링크 버튼화 (2026-10-28, 운영 배포 완료)

- 사용자 요청: 콩 후원·출금/출금 신청의 붙은 간격 수정(배포 없이), 대시보드 리포트 더보기 버튼화, "콘텐츠 관리·소통 관리 같은 더보기"에도 버튼 디자인.
- 간격 원인: 스튜디오 `.root h2/p{margin-top:0}`이 콩 CSS의 제목 위 여백을 같은 우선순위로 덮음, 이전/다음 후원 버튼 묶음 간격 없음, 원화↔콩 안내 문구(BeanIncomeLink) 전용 스타일 없음. 수정: `.page>section>h2,.page>form>h2{margin-top:32px}`, `.pager{gap:8px;margin-top:16px}`, `.incomeLink.incomeLink{margin-top:24px;13px+}`. 측정: 출금 내용 확인→받은 후원 32px, 이전↔다음 8px, 버튼→콩 출금 내역 32px, 출금 신청 버튼→안내 문구 24px.
- 버튼화: 공용 `ActionLink variant="secondary"`로 대시보드 리포트 보기×3·통계 더보기·콘텐츠 관리·소통 관리, 수익 현황 정산 내역 보기, 출금 신청 제목 출금 내역·정산 계좌 관리, 정산 계좌 출금 요청으로 이동, 게시물 빈 상태 첫 게시물 작성하기, 콩 화면 출금 PIN 설정·정산 계좌 관리. 지표 카드 버튼은 설명 아래 줄로. 미사용 CSS 제거(overview .metricDetail/.sectionTitle a, finance .sectionHeading a/.textLink, management .textLink). 댓글 게시물 제목·리포트 탭·문장 속 링크는 유지.
- 검증(`.local/spacing-fix-20261028/`): check 372/372(시험 대역 ActionLink 추가), E2E preview·service 54중 52(기존 프로필 확대 2 허용; promotion-payout은 2026-10-28T00:00Z 고정 시각 의존 결함으로 별도 실패), 로컬 375/1280 모든 대상 44px·14px·테두리·밑줄 없음·문서 폭 정상·pageerror0.
- 운영 배포 `studio-nav-20261028`(운영 사본 studio-buttons에 8파일, 656파일 로컬 SHA 일치, FRONTEND_IMAGE만 교체). 운영 375/1280: 버튼 12개 동일 규격, 콩 화면 간격 32/8/32px, pageerror0, health 200. 보존 단계로 front studio-drawer 1개 삭제(운영·로컬, 오류0, 운영 여유36.9GB). 커밋 없음.

## 스튜디오 제목 주요 버튼 통일 (2026-10-28, 운영 배포 완료)

- 사용자 보고: 멤버십 만들기·새 게시물 작성 등 버튼 크기가 모바일에서 제각각. 원인: 이동 버튼을 화면별 CSS(overview/management .primaryLink, finance .brandLink)로 복제하고 모바일 축소 규칙이 767/600/520px로 달라 37~44px·11~14px, 게시물 버튼만 남색. 공용 Action은 button만 렌더해 링크용이 없었음. 또 Action variant="brand"는 로고 클래스 .brand(26px)와 이름 충돌.
- 수정: ServiceUI에 `ActionLink`(next/link + Action 클래스, font 상속으로 button과 동일) 추가, 제목 버튼 6곳(대시보드·게시물·수익 현황·출금 내역 링크, 멤버십·정산 계좌 버튼)을 Action/ActionLink primary로 통일, 정산 계좌의 variant=brand 제거, 미사용 management .primaryLink 제거(대시보드 시작 화면·정산 대화창 등 비제목 버튼은 유지). 시험 대역에 ActionLink 추가.
- 검증: check 372/372, E2E preview·service 54중 52(기존 프로필 확대 2 허용), 로컬·운영 375/1280 모두 6개 버튼 44px·14px·padding 10/20·같은 파랑·제목과 같은 줄·문서 폭375. 운영 배포 `studio-buttons-20261028`(운영 사본에 6파일), 보존 단계 실행. 커밋 없음.

## 스튜디오 탭 모바일 균등 분할 (2026-10-28, 운영 배포 완료)

- 사용자 보고: 멤버십 활성화/비활성화 탭이 모바일에서 좌우 끝에 붙음. 원인: 공용 컴포넌트가 아니라 게시물 상태 탭과 `.tabs` CSS 클래스만 공유하는 개별 마크업이고, 600px 이하 규칙(2026-10-07)이 `justify-content:space-between;gap:0`으로 버튼 폭은 그대로 둔 채 양 끝으로 벌림 → 2개 탭은 양 끝, 4개 탭만 고르게 보임. 스튜디오가 오늘 아침까지 모바일 차단이라 드러나지 않았음.
- 수정: 600px 이하 `.tabs{width:100%;flex-wrap:nowrap;gap:4px}.tabs button{flex:1 1 0;min-width:0;text-align:center}`. 375px 멤버십 166/166, 게시물 81×4, PC 무변화, 320px 잘림 없음(게시물 탭은 숫자가 둘째 줄로). check 372/372.
- 운영 배포 `studio-tabs-20261028`(운영 사본 studio-drawer에 1파일만), 운영 375/1280 측정 로컬과 동일, 보존 단계로 front studio-mobile 1개 삭제(운영·로컬, 오류0), health 200. 커밋 없음.

## 스튜디오 모바일 메뉴 플로팅 서랍 (2026-10-28, 운영 배포 완료)

- 사용자 요청: 햄버거 메뉴를 페이지를 밀어내지 않고 덮는 floating 구조로. 767px 이하에서 사이드바를 `position:fixed` 서랍(헤더 하단~화면 끝, 폭 min(320px,86vw), 내부 스크롤)으로 띄우고 나머지를 반투명 배경(클릭 시 닫힘)으로 덮음. 열린 동안 body 스크롤 잠금, 헤더가 화면 밖이면 0px부터 덮음(열 때 헤더 하단 측정), 페이지 이동·Esc·PC 전환 시 닫힘. PC는 기존 사이드바 그대로.
- 검증(`.local/studio-drawer-20261028/`): check 372/372(배경 클릭 닫힘 단위 검사 추가), E2E preview·service 54중 52(기존 프로필 확대 2 허용). 로컬·운영 375px: 서랍 fixed·top=헤더 하단90·높이 722·본문 위치 불변(90)·배경 있음·스크롤 잠금/해제·Esc 닫힘, 스크롤40→top50, 스크롤250→top0, PC static·배경 없음, pageerror0.
- 운영 배포 `studio-drawer-20261028`: 운영 사본(studio-actions)에 2파일만 덮은 656파일(로컬 SHA 일치), FRONTEND_IMAGE만 교체, 나머지 컨테이너 유지. 보존 단계 첫 정식 실행: 운영·로컬 모두 crefans-front:payout-policy-20261028 1개만 삭제(오류0), 운영 여유 36.9GB, health·studio 200. 커밋 없음.

## 배포 이미지 보존 단계 (2026-10-28, 적용 완료)

- 사용자 요청: 반복되는 디스크 부족 해결을 위해 배포 후 자동 정리 단계 추가. `infra/platform/image-retention.py`: crefans-front/api/admin 저장소별 최신 N(기본3)개 ID + 컨테이너 사용 중(정지 포함) + `--protect` 태그 보존, 기본 계획만 출력, `--apply`에서 태그 재확인 후 `docker rmi`(force 없음). 원격은 ssh로 stdin 실행. AGENTS 배포 규칙과 server infra README에 절차·근거 추가.
- 검증: `--self-test` 통과, 대조 사본(사용 중 보호 제거, 보존 개수+1) 모두 AssertionError. 계획(삭제 없음, `.local/image-retention-20261028/`): 로컬 여유11.1GB·보존9·삭제예정119, 운영 여유8.1GB·보존9(사용 중 front/api/admin 3 포함)·삭제예정32. 양쪽 보존 목록 동일(운영 롤백 이미지 로컬 재전송 가능).
- 적용(사용자 승인, 직전 계획과 동일 재확인 후): 운영 32개 삭제·오류0, 디스크 여유 8.1→35.8GB(사용 30%), 남은 crefans 이미지 9개(front studio-actions/studio-mobile/payout-policy, api payout-policy/promotion-payout/tip-attribution, admin promotion-payout/tip-attribution/beans). 로컬 119개 삭제·오류0, 맥 실제 여유 12.3→91.5GB. 운영 컨테이너6 실행·재시작0, health·feed·studio·admin 200. 결과 `.local/image-retention-20261028/{remote,local}-apply.json`.
- 남은 것: 다음 배포부터 검증 후 보존 단계 실행. 레지스트리·Gitea Actions는 미결정.

## 게시물 관리 버튼·테이블 정렬 아이콘 (2026-10-28, 운영 배포 완료)

- 사용자 요청: 스튜디오 게시물 목록의 미리보기·수정·삭제를 링크 모양이 아닌 버튼으로, 테이블 정렬 표시를 이모지/기호 대신 아이콘으로.
- 미리보기·삭제는 공용 `Action` secondary 버튼(행용 32px, 모바일 40px), 수정은 이동 동작이라 next/link를 유지하되 같은 테두리 버튼 모양. 삭제는 위험 색. 사용하지 않게 된 `.rowActions/.dangerText` 스타일 제거(탭 hover 규칙은 유지).
- 공용 `components/ui/DataTable`의 ↑↓↕ 텍스트를 인라인 SVG 위·아래 꺾쇠로 교체(기본은 둘 다 연하게, 오름/내림은 해당 방향만 진하게). aria-sort·aria-label 정렬 안내는 그대로라 모든 DataTable(게시물·리포트 등)에 함께 적용.
- 검증(`.local/studio-actions-20261028/`): npm run check 372/372, E2E preview·service 54건 중 52 통과(실패2는 기존 프로필 확대 시험, 사용자 허용). 로컬 PC에서 버튼 3개 테두리·밑줄 없음·SVG 정렬 아이콘·오름차순 표시, 375px에서 버튼 40px·문서 폭375·미리보기/삭제 확인창 열림·수정 이동 확인. 
- 운영 배포 `studio-actions-20261028`(front만, 기준 studio-mobile-20261028에 4파일만 덮음·656파일 로컬 SHA 일치). 운영 서버 여유 5.3GB→9.0GB: 사용자 승인으로 로컬에 같은 ID가 있는 옛 이미지 중 오래된 5개(swagger 3·feed-inbox·creator-verification API)만 삭제. FRONTEND_IMAGE만 변경, API/worker/admin/DB/proxy 유지.
- 운영 확인(`.local/studio-actions-deploy-20261028/prod-check.json`): PC1280·모바일375 모두 버튼3개 테두리·밑줄 없음(32/40px), 정렬 SVG 4열·화살표 기호 없음·오름차순 표시, 삭제 확인창·수정 이동, 모바일 문서 폭375, pageerror0. 커밋 없음.

## 크리에이터 스튜디오 모바일 개방 (2026-10-28, 운영 배포 완료)

- 사용자 요청: 스튜디오를 모바일에서 공개하고 운영 배포. StudioShell의 모바일 차단 화면을 제거하고, 767px 이하에서 헤더 메뉴 버튼(44px, aria-expanded/controls, 열기·닫기 라벨)으로 기존 사이드바를 본문 위 패널로 여닫게 했다. 닫힘 상태는 aria-hidden+inert, 페이지 이동·Esc로 닫힘. 차단 화면 전용 CSS와 정책 목록 표시는 제거(정산 기준은 각 정산 화면 하단에 그대로 표시).
- 기존 결함 수정: 게시물 작성·수정 화면의 1000px 이하 단일 열 규칙이 뒤쪽 2열 기본 규칙에 덮여 400px 미리보기로 문서가 452px까지 넘치던 문제를 management.module.css 끝에서 재선언해 해결.
- 검증(로그 `.local/studio-mobile-20261028/`): 375px로 스튜디오 21개 경로 순회 시 문서 폭 모두 375px, 남은 넓은 요소는 표·차트·갤러리 자체 가로 스크롤 영역 안(잘림 0), pageerror 0. 모바일 메뉴 열기→수익 현황 이동→자동 닫힘 확인. npm run check 372/372(단위 시험을 새 동작으로 교체). E2E preview·service·promotion-payout·creator-verification 59건 중 56 통과: 실패 2는 기존 프로필 확대(허용), 1은 promotion-payout 시험 서버가 지급 시각을 2026-10-28T00:00Z로 고정해 그 이후 생성된 콩이 release_at>now로 막히는 시각 의존 결함(서버 코드 무변경, 오늘 08시 KST 실행은 통과).
- 운영 배포 `studio-mobile-20261028`(front만): 사용자 승인으로 10/21~23 생성 이미지 압축16개(7.25GB, 원본 이미지는 로컬 Docker 유지) 삭제 후 빌드. 운영 기준 payout-policy-20261028에 3파일만 덮은 656파일(로컬 SHA 일치)·이미지 내부 소스 대조. FRONTEND_IMAGE만 변경, .env 백업 `/opt/crefans-backup-studio-mobile-20261028`, API/worker/admin/DB/proxy 컨테이너 유지.
- 운영 확인: beta.crefans.com 375px 스튜디오 21경로 모두 문서 폭375·메뉴 버튼·차단 화면 없음·pageerror0, 메뉴→수익 현황 이동 후 자동 닫힘·정산 기준 표시, PC1280은 메뉴 버튼 없음·사이드바 표시. 증거 `.local/studio-mobile-deploy-20261028/production-verification.json`. 미검증: 실제 크리에이터 로그인 /service 스튜디오, 실기기 Safari/Android. 커밋 없음.

## 출금 최소액·스튜디오 정산 안내 운영 배포 (2026-10-28, 완료)

- 사용자 배포 요청. 운영 기준(API promotion-payout-20261026, front moka-demo-button-deploy-20261027)에 검증된 변경만 덮어 `payout-policy-20261028` 배포: server 3파일(beta-policy 최소 100,000원, finance 오류문구, 약관 6조 "최소10만원부터"·version 2026-10-27.1), front 10파일(스튜디오 정산·출금 기준, 출금 확인 ₩0, 멤버십 예상 수익, 콩 수요일, 모바일 차단 화면 기준 표시, 목업 20%). admin·DB 스키마·migration·금융 데이터 변경 없음.
- 빌드 소스 front656/server206 모두 로컬 검사 통과 트리와 SHA 일치, 이미지 내부 소스 대조·amd64. 운영 디스크 456MB→8.8GB 확보(현재·최근 롤백 보존, 로컬에 같은 ID가 있는 옛 이미지22개만 삭제, 볼륨 미접촉). 배포 전 컨테이너 불변 확인·.env/runtime.env/DB 덤프 백업 `/opt/crefans-backup-payout-policy-20261028`, DB/proxy/admin 컨테이너 유지.
- 운영 확인: API·worker 최소 100,000원·문구·약관 버전, 플래그(BETA true·실송금/실판매 off·email-only)·migration25·DB 2000bps/7일 불변, 운영 PC 목업 스튜디오 기준·수수료 476,200·출금가능 962,800, 콩 수요일, 크리에이터 안내 10만 원, 모바일375 차단 화면 9개 기준·가로 넘침 없음. 증거 `crefans_front/.local/payout-policy-deploy-20261028/production-verification.json`.
- 미검증: 실제 크리에이터 계정의 /service 출금 화면(로그인 필요, 베타 실송금 차단). 약관 버전 변경 고지 기간은 미결정. 커밋/푸시 없음.

## 스튜디오 정산·출금 정책 안내 정합화 (2026-10-28, 로컬)

- 사용자 요청: 스튜디오를 약관 6조·서버 정책에 맞추고 모바일에서도 확인 가능하게. 기준 문구는 `lib/crefans/creator-payout-policy.ts` 한 곳(20% 결제 시 공제·부가세 포함/세금 별도, 7일 보류+PG 대사, 최소 100,000원, 수요일 지급, 원화 출금 추가 수수료 없음, 본인 명의 계좌, 콩 1,000콩·출금 수수료20%·수요일). 정산 API가 정책값을 내려주지 않으므로 약관 버전과 함께 수정해야 한다.
- 화면: 수익 현황·정산 내역·출금 신청·출금 내역·정산 계좌 하단 `Policy`에 "정산·출금 기준" 목록, 원화 출금 확인·PIN 창에 "출금 수수료 ₩0"과 결제 시 이미 공제 안내, 정산 계좌 부제 "본인 명의", 멤버십 월 구독료에 20% 공제 후 예상 수익(서버와 같은 원 미만 절사), 콩 출금 안내에 수요일 지급. 스튜디오는 모바일 진입을 차단하므로 차단 화면에 멤버십·콩 정산 기준을 표시(스튜디오 전체 모바일 개방은 미결정).
- 목업: 수익 수수료 10%→20%(278,200/100,000/98,000), 보류 종료 9/7·10/7, 반려 출금 100,000원. 관련 단위시험 기대값 갱신과 99,999원 거부 경계 추가.
- 검증(로그 `.local/studio-policy-20261028/`): npm run check 372/372, E2E service·promotion-payout·preview 57건 중 55 통과(실패2는 기존 프로필 확대 시험, 사용자 허용), 로컬 PC·375px 모바일에서 문구·가로 넘침 없음·9,900원→예상 수익 7,920원·출금 확인 ₩0 표시 확인. 운영 미배포·커밋 없음.
- 남은 것: 베타 기간 "실제 출금 미처리" 안내는 스튜디오가 베타 여부를 모르므로 미반영(API 노출 필요). 999콩 입력 시 버튼만 비활성이고 오류 문구 없음.

## 모카로 로그인 버튼 운영 배포 (2026-10-27, 완료)

- 사용자 배포 요청에 따라 기존 운영 moka-preview-ready 기준에 검증된 버튼 관련4파일만 덮어 moka-demo-button-deploy-20261027 배포. 로컬372검사 대상 SHA 일치, 이미지654소스/manifest/RootFS 대조 및 운영 빌드 통과. 기존 미배포 금융·약관·QA 작업 제외.
- 운영 Chromium에서 모카만 버튼 표시, 모바일44px 이상, 클릭→모카 스튜디오, 새로고침 유지, 로그아웃된 모카 재진입 확인. API0·pageerror0. HTTPS12경로와 API/worker/admin/DB/proxy5개 ID·재시작 수 보존 확인. 실제 회원 인증/DB·운영 금융 변경 없음. 집 SSH 규칙 유지. 준비 중502횟수 등 실제 결과는 docs/audit/moka-demo-button-deployment-20261027.json과 .local/moka-demo-button-deploy-20261027/에 기록. 물리 iOS Safari 미실행, 스튜디오는 기존 PC 전용.

## 모카로 로그인 목업 버튼 (2026-10-27, 로컬)

- 요청: 모카에 한해 ‘모카로 로그인’ 버튼. `/preview/creator/moka`의 프로필 정보 아래에 기존 secondary Action을 사용해 추가. 목업 라우터만 액션을 주입하고 공유 프로필은 mode=mock일 때만 표시. 다른 크리에이터·실서비스에는 미노출.
- 버튼은 비밀번호나 비교값을 갖지 않고 PreviewProvider의 모카 페르소나/로그인 플래그만 선택한 뒤 `/preview/studio` 이동. 실제 회원 인증/쿠키/토큰/DB 변경과 API 호출 없음. 기존 지정 자격정보 입력 로그인 경로는 그대로 유지. 이미 모카로 선택된 뒤 로그아웃한 경우도 signedIn을 명시적으로 복구. 새로고침 시 기존 탭 선택 유지.
- 검증: npm run check372/372(타입·레이어 포함), 액션 위임·live/액션 없음 미노출 단위 검사, 로컬 Chromium에서 하늘 미노출/모카 표시·모바일44px 이상·원클릭 스튜디오·새로고침·로그아웃된 모카 재진입 통과. API0·pageerror0. docs/audit/moka-demo-button-20261027.json 및 .local/moka-demo-button-20261027/. 운영 배포 없음. 기존 미커밋·금융/서버 설정 보존. 다음: 필요 시 이번 버튼 변경만 별도 배포.

## 모카 목업 로그인 운영 배포 (2026-10-27, 완료)

- 사용자 배포 요청에 따라 현재 운영 landing-ready-20261027에서 검증된 목업/서버 경로9파일과 날짜 표시1파일만 분리해 moka-preview-ready-20261027 배포. 변경10파일이 로컬371검사 대상 소스 SHA와 일치함을 격리 이미지에서 대조, amd64 빌드/타입검사 통과. 실제 /service 계정 생성·인증·Nest API/DB 변경 없음. 비공개 비교값은 Compose frontend 환경변수로만 전달. 초기 공개 비교값 배포는 자동 검토에서 거절되어 배포하지 않았고 서버 전용 방식으로 교체 후 재검증. 기존 미배포 출금/약관·QA 작업 제외.
- 운영 https://beta.crefans.com/preview/login 에서 모카 지정 자격정보 성공→studio, 오입력 거절, 모카 게시물·멤버십·프로필 및 새로고침 유지, 일반 팬 전환 확인. 목업 확인 경로2호출·실제 회원 API0·pageerror0. 자격정보는 임시 시험 후 삭제하고 증거에 원문 미포함.
- 운영 이미지654소스 해시·RootFS/manifest 대조·공개에셋 비밀값 미포함/주입 대조 검사·운영 외부출처403/정상출처 오입력401/쿠키미발급 확인, HTTPS12경로 통과, API/worker/admin/DB/proxy5개 컨테이너 ID·재시작 수 보존. 콘텐츠 목록의 UTC서버/KST브라우저 날짜 표시 불일치를 실패 검사로 재현 후 Asia/Seoul 표시로만 보완(예약/금융 계산 불변). 최종 빌드 중 기본8GiB 여유검사 실패를 기록했으며, 빌드는 완료되어 추가 빌드 없이 1GiB 전송 단계 검사 후 스트리밍했다. 오래된 캐시와 동일 이미지로 복구 가능한 중복 소스 사본만 정리, 복구 이미지/저장소/DB 유지. 배포 설정 스크립트 문법 오류로 최초 중단 후 기존 컨테이너 ID 보존을 확인하고 수정·사전 AST/쉘 검사 뒤 재개. 최초 운영 브라우저는 CloudFront 원본 Host 때문에403이어서 목업 경로에만 공개 Host 전달하도록 보완하고 최종 재검증. 배포 준비502횟수는 증거에 기록. 기존 집 SSH 규칙 유지. 증거 docs/audit/moka-preview-deployment-20261027.json 및 .local/moka-preview-ready-20261027/(초기 조치는 .local/moka-preview-deploy-20261027/). 다음: 사용자 목업 검수. 실제 인증 기능으로 간주하지 않으며 스튜디오 금융 수치는 예시 유지.

## 모카 목업 로그인 배포 보안 보완 (2026-10-27, 완료)

- 배포 자동 검토가 초기 클라이언트 비밀번호 비교값 공개를 거절했으며 운영 반영 전 중단. 우회하지 않고 해당 비교값을 클라이언트에서 제거. Next 서버 전용 비공개 환경변수의 무작위 salt+scrypt로 /api/preview/v1/login에서만 확인하며 성공해도 목업 ID만 반환, 쿠키/토큰/실제 회원 권한/DB 변경 없음.
- 서버 변수 CREFANS_PREVIEW_LOGIN_HASH는 NEXT_PUBLIC 접두사 없이 Compose frontend에만 전달, 기본 빈 값은503. 동일 출처 검사·작업 프로세스당20회/분·입력 길이 제한·응답 no-store. 실제 회원 로그인 /api/v1과 분리. 로컬 수정 후 전체370검사와 브라우저 목업 로그인/오입력/모카 데이터/새로고침 통과. 원래 ‘API0’은 초기안 기록이며 현재 목업 검증 경로 호출만 생기고 실제 회원 API0 유지.
- 공식 근거 확인2026-10-27: Next14 Environment Variables https://nextjs.org/docs/14/app/building-your-application/configuring/environment-variables 및 Route Handlers https://nextjs.org/docs/14/app/building-your-application/routing/route-handlers, Node crypto https://nodejs.org/api/crypto.html (scrypt/무작위 salt/timingSafeEqual). 브라우저 공개 에셋에서 비밀번호·구형 비교값·서버 설정 미포함과 주입 대조 검사를 배포 전에 확인했고 최종 배포 증거에 기록했다. 비공개 env 원문은 증거/빌드 소스/로그에 보존하지 않음.

## 모카 목업 스튜디오 로그인 (2026-10-27, 초기 로컬안·서버 전용안으로 대체)

- 요청: 지정한 모카 이메일·비밀번호로 목업에서만 모카 크리에이터 스튜디오 진입. 실제 계정 생성/서비스 인증/DB/운영 배포 없음. 자격정보 원문은 문서·증거에 남기지 않고 프론트 목업은 비교용 digest만 보관(실인증 수단 아님).
- 구현: preview login 전용 분기, 오입력은 세션/이동 전 거절. 성공 시 /preview/studio, Viewer/ownCreatorIds/스튜디오 프로필·게시물·멤버십을 모카로 선택. 한 탭 sessionStorage에는 선택 ID/로그인 여부만 저장해 새로고침 유지. 일반 팬 로그인 시 기존 하늘 스튜디오 목업으로 복귀. 콩 목업의 본인 후원 제한도 선택된 소유자 ID 사용. 금융/보고서 수치는 기존 예시이며 실제 모카 수익 아님. 목업 편집 내용은 이전처럼 새로고침 시 초기화.
- 합격 조건/증거: npm run check368/368(타입·레이어 포함), 오입력 시 상태/이동 불변 단위검사, 로컬 Chromium1440에서 제공 자격정보 성공·오입력 거절·모카 게시물/멤버십/설정·새로고침 유지·일반 팬 전환 확인. 실제 API 요청0·pageerror0. 활동분야 초기화에서 tags 없는 구형 단위 fixture1건 실패를 optional 기본값으로 수정 후368건 재통과. docs/audit/moka-preview-login-20261027.json 및 .local/moka-preview-login-20261027/. 비밀번호는 브라우저 시험에만 사용하고 보존하지 않음. 기존 미커밋/금융 정책 보존. 당시 다음 단계였던 배포는 위 서버 전용 보완 후 완료.

## PC 서비스 소개 준비 화면 정지 조사 (2026-10-27)

- 신고: PC에서 ‘화면을 준비하고 있어요.’가 계속 표시됨. 사용자는 business.crefans.com/card에서 발생했다고 확인. 실제 PC Chrome은 정상 명함→소개 이동, PC Chromium/WebKit 명함8장애조건에서도 표시됨. 현재 명함200응답에는 신고 문구가 없고 cache private/no-store. 정확한 당사자 원인은 미확정. 해당 문구는 service/preview Suspense에 있고 명함 컴포넌트에는 없음. 서비스 소개는 공통 ServiceProvider의 useSearchParams로 정적 HTML이 로딩 fallback만 제공되는 구조.
- 최소 수정: service/landing만 Next14 force-dynamic으로 요청 시 HTML을 렌더해 에셋 소개 본문을 스크립트 실행 전에 제공. 회원/금융 API와 인증을 바꾸지 않고 기존 데이터 플래그와 표시 컴포넌트 유지. JS 없는 환경에서 버튼 동작까지 보장하지 않음.
- 근거 확인2026-10-27: https://nextjs.org/docs/14/app/api-reference/functions/use-search-params 의 Static/Dynamic Rendering 및 force-dynamic 예시. 합격 조건: PC Chromium/WebKit 정상·JS 비활성·스크립트 차단 모두 소개 본문 표시, 정상 탐색과 명함 자동 입장 유지, 격리 배포 소스/운영 이미지 확인. 운영 landing-ready-20261027 배포 완료. 수정 전 소개 PC 정상2조건 통과/JS 비활성·차단4조건 본문없음 재현, 수정 후 로컬·운영 Chromium/WebKit6조건 모두 본문표시·로딩문구없음·pageerror0. amd64 빌드/타입검사·HTTPS12건·명함제어4조건 회귀 통과, API/worker/admin/DB/proxy5컨테이너 ID·재시작수 유지. 운영 준비502횟수·공간정리는 증거에 기록. 전체 단위/제품 회귀는 이번 한줄 라우트 설정 변경에서 반복하지 않음. 증거 docs/audit/landing-ready-20261027.json 및 .local/landing-ready-20261027/. 소개 보완을 신고된 명함 증상의 실제 원인 규명으로 간주하지 않음. 기존 미배포 금융/법률 변경 보존.

## 명함 미노출 조사·복구 (2026-10-27)

- 신고: 타인 접속 시 명함이 보이지 않음, 느린 인터넷 가능성 질문. 사용자 확인: 인사말만 보이고 명함은 보이지 않았음. 실제 당사자 기기/브라우저/네트워크 원인은 미확정. 운영 Chromium에서① 뒷면 PNG 지연 시 앞면 완료에도 opacity0,② JS 비활성 시 완료된 앞면도 opacity0,③ 합성8초 프레임 정지 후 연출 건너뛰고 서비스 이동 재현. 이전 정상 회선 검증은 이 조건을 포함하지 않았음.
- 자산은 앞면60KiB/뒷면27KiB. 지난60분 프록시4000행 범위 business 상태200:59/404:3/304:4/499:1/302:1. 경로·IP를 출력/저장하지 않았으며 검사 요청도 섞여 개인의 원인을 이 집계로 판단하지 않음.
- 보완: 로딩 상태가1.2초 넘으면 앞면 정적 표시(CSS, JS 없이도 작동), JS/양면 준비 뒤 기존 연출. 프레임 간격100ms 상한·hidden 시간 제외·visibilitychange 기준시각 재설정으로 보이지 않던 시간에 바로 입장하지 않도록 함. 정상 연출·제어 유지.
- 근거 확인2026-10-27: MDN requestAnimationFrame https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame (백그라운드 중단), Page Visibility https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API (가시성 처리), HTMLImageElement.complete https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/complete (완료만으로 정상 이미지 판정 불가; 기존 naturalWidth 검사 유지). 해당 현상이 당사자의 실제 원인이라는 뜻은 아님.
- 합격 조건: 뒷면 지연/JS 비활성·스크립트 차단에서도 받은 앞면이 보임, 프레임 정지/hidden 구간이 타이머를 건너뛰지 않음, 정상 회전/중지/재생/다시보기/5초 입장 회귀. 운영 card-visible-20261027 배포 완료. npm run check367/367(명함11개)·긴 프레임 상한 제거 대조 검사 실패 및 원복 확인·amd64 빌드·HTTPS12건 통과. Chromium/WebKit에서 뒷면 지연·JS 비활성·스크립트 차단·8.1초 프레임 지연8조건 및 정상 회전/제어/자동입장4조건 통과. 스크립트/스타일 모두 실패해도 SSR의 영구 inline 숨김은 제거(양쪽 실패 시 디자인 육안인증은 아님). 다른5컨테이너 ID/재시작 수 유지. 배포 준비 중502 발생 수는 증거에 기록. 증거 docs/audit/card-visible-20261027.json, 원본 .local/card-visible-20261027/. 실제 당사자 원인과 실기기 미확인 한계 유지. 타 미커밋·금융 정책 보존.

## 명함 인사말 확정 (2026-10-27)

- 요청: 상단 인사를 ‘안녕하세요, 만나서 반갑습니다.’로 변경하고 운영 배포. 문구와 기존 렌더링 검사 기대값·현재 문서만 갱신. fade-up/명함 연출/중지·재생·다시보기·자동 입장 유지.
- 합격 조건: 정확한 문구, 모바일/PC 줄 넘침 없음, 운영 소스 동일성과 HTTPS. 운영 card-greeting-20261027 배포 완료. 기존 명함8검사 통과, amd64 빌드/타입검사 통과, HTTPS12건·Chrome320/390/1280 및 WebKit390에서 정확한 문구/넘침 없음/제어3개 유지/pageerror0 확인. API/worker/admin/DB/proxy5컨테이너ID·재시작수 유지. 증거 docs/audit/card-greeting-20261027.json 및 .local/card-greeting-20261027/. 문구 변경이므로 기존 명함 검사와 운영 화면 확인을 사용하고 신규 테스트 추가 없음. 타 미커밋 변경은 배포에서 제외.

## 명함 최소 UI·재생 제어 (2026-10-27)

- 요청: 연락처부터 계속 보기까지 하단 UI 모두 제거, 제목은 fade-up(AOS 형식) ‘반가워요’, 진행 막대 오른쪽 중지/재생/다시보기 아이콘, 운영 배포. 시간대 인사·전화/메일·입장 링크·상태 문구 제거. 아이콘3개는44px 클릭 영역과 접근 가능한 이름 제공.
- 동작: 단일 requestAnimationFrame 시간축으로 등장0.8초/뒷면1초/flip0.7초/진행5초를 관리. 중지는 진행뿐 아니라 등장·뒤집기까지 현재 위치에서 정지, 재생은 남은 구간을 이어가며 다시보기는 제목/명함/진행 모두 처음부터 시작. 동작 줄이기 설정은 입체/제목 이동을 생략. 외부 라이브러리 추가 없음.
- 합격 조건: 삭제 UI 미노출·제목/아이콘3개·중지/이어재생/연속 다시보기·타이머 중복 없음·양면 로드/실패·최종 고정 주소 입장·모바일/PC/WebKit·reduced-motion·운영 이미지 동일성. 운영 card-controls-20261027 배포 완료. npm run check364/364(타입·레이어 포함), pause guard 제거 시 회전정지 대조 시험 실패·원복, HTTPS12건과 Chromium390/1280·WebKit390·동작 줄이기390에서 UI제거/반가워요/아이콘3개·44px·오른쪽위치/회전·진행정지/재생/다시보기·자동입장/넘침없음/pageerror0 확인. API/worker/admin/DB/proxy5컨테이너ID·재시작수 보존. 첫 배포는 용량 부족으로 전송 전 중단, 로컬 동일 복구본을 확인한 미사용 과거 frontend 이미지만 정리하고 현재·직전/DB/볼륨 보존 후 재배포. 증거 docs/audit/card-controls-20261027.json 및 .local/card-controls-20261027/. 기존 미배포 금융 정책과 타 작업 보존.

## PC·모바일 프로필 동기화 및 시간대 명함 (2026-10-27)

- 요청: PC 프로필의 구형 내 콩 지갑 링크를 모바일과 동기화, 모바일 전용 누락 기능 대조. 별도 PC 지갑 wrapper를 제거하고 배경사진 위의 동일 지갑/설정 버튼만 사용. 설정 서비스 안내 그룹·카테고리도 PC에서 동일하게 표시하며 화면 크기 변경 시 카테고리를 강제로 리셋하는 코드를 제거. 프로필 사진·인증/공개 목록·후원·탭은 기존 공유 JSX이며 여백/배열 같은 반응형 차이는 유지.
- 명함: 맨 위 영어 문구 제거, 서비스 소개 버튼으로 단축. 기기 Date.getHours 기준05~10시 아침/11~16시 점심/17~04시 저녁. 클라이언트 마운트 후 결정하고1분마다 갱신해 서버 시간/시간대 추정 및 hydration 차이 방지. 기존3D 연출/앞면5초/중지 동작 유지.
- 합격 조건: PC/모바일 지갑 단일 버튼·동일 목적지 및 서비스 안내 접근, 기기 시간 경계 인사/영어 미노출/버튼 명칭, 기존3D/타이머 회귀. 운영 profile-card-sync-20261027 배포 완료. npm run check362/362(타입·레이어 포함), 기기시간 경계 오류 대조 시험 실패·원복 확인, HTTPS12건, Chromium390/1280·WebKit390에서 지갑1개/44px/동일 목적지·서비스 안내·카테고리 크기변경 유지·아침/점심/저녁·영어 제거·버튼 문구 통과. 초기 WebKit의 진행 중 RSC 미리읽기 오류를 별도 명함 페이지/네트워크 종료 대기로 재확인. 충전 페이지 preview/beans/charge의 미리읽기 경고1건이 남아 브라우저 결과에 그대로 기록했고 콘솔 무오류를 주장하지 않음. 관련 충전 컴포넌트는 이번 변경 대상이 아니며 별도 후속 확인 항목. API/worker/admin/DB/proxy5컨테이너ID·재시작수 유지. 첫 준비 중502 한 번 후 정상화. 증거 docs/audit/profile-card-sync-20261027.json 및 .local/profile-card-sync-20261027/. 기존 미커밋 출금 정책·QA 산출물 보존.

## 명함 3D 등장·뒤집기 및 진행 막대 (2026-10-27)

- 요청: 숨겨진 명함이 아래에서 회전하며 등장, 뒷면1초 후 앞면 뒤집기, 진행 막대5초 후 입장. 기존 박경호 핑크 앞·뒷면 자산을 재사용하고 새 이미지 생성은 하지 않음.
- 순서: 양면 로드(캐시 완료 감지 포함) → 0.8초 3D 등장 → 뒷면1초 → 0.7초 flip → 앞면/진행 막대5초 → 고정된 서비스 소개 주소 replace. 총 연출 약7.5초, 네트워크 로드 별도. 계속 보기는 막대·입장만 정지하고 명함 등장/앞면 전환은 끝까지 진행. 바로 보기 유지. reduced-motion은 입체 이동/전환을 생략하고 상태 순서/시간·진행 정보 유지.
- 변경 범위: `components/business-card/BusinessCard.tsx`, CSS, `public/brand/business-cards/khpark-back.png`, 관련 검사·문서. 명함 뒷면은 기존 핑크09 원본, 기존 운영 release의3파일만 덮어써 별도 출금 정책 미배포 변경 제외. 서버/DB/API/Caddy 변경 없음.
- 합격 조건: 양면 로드 전 숨김·뒷면1초·앞면 이후5초·막대 흐름/정지·캐시 이미지·즉시 이동·모바일/PC/WebKit/reduced-motion·넘침/브라우저 오류 없음. 운영 `business-card-animation-20261027` 배포 완료. check360/360·신규5시험/시간축 대조 실패 확인·HTTPS12건·운영 Chromium390/1280/WebKit390/동작 줄이기390에서 순서/막대 진행·정지/즉시 이동/자동 입장/넘침 없음/pageerror0 확인. WebKit 이미지 면의 거울상 잔류를 발견해 div 양면 구조와 앞면 상태의 뒷면 숨김으로 보완, 최종 캡처로 앞면 확인. 배포 준비 중502 한 번 후 정상화, 나머지5컨테이너 ID·재시작 수 유지. 공개 증거 `docs/audit/business-card-animation-20261027.json`, 비공개 증거 디렉터리 `.local/business-card-animation-20261027/`.

## 공개 명함 QR 페이지 (2026-10-27)

- 요청: `business.crefans.com/card?who=khpark`에서 박경호 대표 핑크 명함 표시 후 서비스 소개 홈 이동, 운영 배포. 명함 이미지 로드 후5초, 계속 보기로 중지, 바로 보기로 즉시 고정 주소 `https://beta.crefans.com/service/landing` 이동. 임의 redirect 파라미터는 사용하지 않는다. 잘못된/누락/중복 who는 middleware404. 공개 업무 연락처·명함만 제공하고 회원/결제 데이터는 사용하지 않는다.
- 구현: front `app/card/page.tsx`, `components/business-card/`, 명함 PNG와 두 공통 Provider의 구형 인증/테마 제외. server `infra/platform/Caddyfile`의 별도 business 호스트는 명함/관련 이미지/Next정적파일만 허용, 다른 경로404. Route53 A는 기존 EC2 원본 연결, Caddy HTTPS 자동 발급. 기존 관리 SSH 규칙 보존.
- 검증: front check360/360(타입·레이어 포함). 신규5검사에서5초/중지/unknown·중복/캐시 이미지 처리 확인, 캐시 감지 제거 시 해당 시험 실패·원복 확인. 첫 운영 WebKit 캐시 이미지 자동 이동 실패를 발견하여 수정했고 최종 운영 검증은 아래 증거로 보완한다. 최초 교체 중 health 재시도에서502 한 번 발생 후 정상화, 무중단 보장은 하지 않는다.
- 배포 범위: 기존 운영 source `notice-category-20261026`에서 명함 관련7파일만 반영. 미커밋 출금 최소액/약관/QA 산출물 변경은 배포에서 제외했고 원본 작업 파일은 보존. 회원 DB/API/worker/admin 컨테이너 및 금융/가입 정책 유지. 커밋/푸시 없음.
- 최종 상태: `business-card-fix-20261027` 운영 배포 완료. HTTPS12검사·Chromium390/1280·WebKit390에서 자동 이동5.1~5.3초/중지/즉시 이동/가로 넘침 없음·pageerror0 확인. API/worker/admin/DB/proxy5개 컨테이너ID·재시작 수 보존. 최종 증거 front `docs/audit/business-card-20261027.json`. macOS의 DNS 이전 음성 캐시로 최종 검사는 공개/권한 DNS의 A를 명시해 연결했고 TLS검증은 유지했다. 공개 DNS5개 정상 및 Route53 INSYNC. 비공개 실행·소스해시·로그는 front `.local/business-card-fix-20261027/`, 최초 배포 이력은 `.local/business-card-20261027/`. 실제 인쇄물의 휴대폰 QR 스캔은 별도.

## 출금 최소액 10만원 상향 (2026-10-27, 로컬)

- 사용자 결정(2026-10-27): 출금 최소액을 "둘 다 10만원"으로. 콩 출금은 이미 1,000콩=총액100,000원이라 불변, 멤버십 원화 수익 출금 최소액만 10,000→100,000원. 화면 시험 실패 9건은 사용자가 허용(실패해도 됨)으로 결정.
- 서버: `beta-policy.ts` minimumWithdrawal 100000, `finance.service.ts` 오류문구, 약관 `legal-documents.ts` 6조 "최소10만원부터"·version 2026-10-27.1·updatedAt 2026-10-27(effectiveAt=null 유지). 시험: platform-finance 금액×10과 경계시험(99,999 거부·100,000 허용) 추가, platform-provider-http 금액×20·PG 대사 완료 필드 추가·지급일을 수요일로 고정(기존에 금액·대사 필드·요일 3중으로 낡아 있었음), e2e-server fixture 200,000원.
- 프론트: 스튜디오 출금 min/버튼/안내 100,000원, 목업 검사·문구, 크리에이터 안내 "최소 10만 원". 시험 crefans-finance·service.spec 금액 갱신. 문서 platform-api·platform-implementation·provider-contracts·beta-role-test-plan·service-api-binding·release-test-scenarios.
- 검증(로그 `crefans_front/.local/min-withdrawal-20261027/`): server build0, 서버 12개 파일 97/97 PASS, 대조검사(최소액 10,000 원복 시 경계시험만 실패, 원복 SHA 확인), front check 355/355, E2E 기준4파일 17/17. 운영 배포·커밋 없음.
- 주의: 운영 베타 가입자가 약관 2026-10-25.1에 동의했을 수 있다. 운영 반영 시 신규 버전 동의 흐름(POLICY_VERSION_CHANGED)과 크리에이터 대상 사전 고지 기간을 정해야 한다(공정위 시정 사례상 불리한 변경은 개별 통지·충분한 기간 필요, 근거 확인 2026-10-27 언론보도 수준이라 법령 원문 확인 필요). 10-27 QA 보고서의 INC-04는 이 변경 전 기록이다.

## 현재 커밋 기준 QA 재시험·보고서 (2026-10-27)

- 사용자 요청: 10-24 QA 보고서와 같은 지침(AGENTS 외부 제출 QA 규약, R01~R04 동일 명령)으로 현재 커밋을 재시험하고 산출물 전달. 기준선 front 94f8ff0 / server 0d6044e / admin 8cf5025, 세 트리 미커밋0(실행 전후 동일). 원격 push되지 않은 로컬 브랜치다.
- 산출물: `output/pdf/crefans-qa-report-20261027.pdf`(15쪽)·`.html`, 증거 `output/pdf/crefans-qa-evidence-20261027.zip`(로그12·CSV856·OpenAPI·incidents). 생성/검증 스크립트와 원본은 `.local/qa-report-20261027/`(build_report.py, verify_report.py, verification.json).
- 결과: 기준 회귀418건(front355·backend46·browser17) 통과(R09는 환경조치 후 재시험). 확장438건: 통과·재시험통과 다수, 재현 실패11(INC-04 provider-http 출금 최소액 5,000 vs 정책10,000 2건, INC-05 프론트 E2E 9건: beans3·post-detail-gallery2·post-views1·preview 프로필확대2·mobile-comments1), 차단19(INC-03 platform/access integration은 3001 dev API 필요, dev 설정이 실제 SMTP라 기동 안 함), 건너뜀4.
- 환경조치: 로컬3307 crefans_platform_dev에 10-25~26 migration8개 deploy(운영DB 무관), 회원시험은 AUTH_TEST_DATABASE_URL=crefans_auth_test. 다음 QA 진입 조건에 `prisma migrate status` 확인을 넣을 것. 콘솔 E2E 후반 로그인 재시도 응답은 단독 재실행 통과(로그인 제한 추정, 미검증).
- 검증: verify_report.py exit0 — zip 해시·CSV 856건/결과별 수·로그 사례 수 대조, 대조검사4종(사례삭제·실패→통과·ID중복·로그변조) 거부, 비밀값 패턴0, PDF15쪽 쪽번호·HTML 해시, 전 페이지 렌더 육안 확인. 실공급자·운영·실기기·실제 베타97개는 미실행.
- 다음: INC-04/05 기대 동작 결정(시험 갱신 vs 제품 수정) 후 재시험, 메일 대역 설정으로 dev API 띄워 차단19 재실행, 검토자/승인자 지정. 제품 코드·배포·커밋 변경 없음(보고서 산출물은 미커밋).

## 미커밋 변경 정리 (2026-10-26)

- 사용자 요청으로 feat/bean-support의 누적 소스·에셋·검증 문서 변경을 보존해 리포별 커밋으로 정리. 로컬 비밀 설정/실행 폴더는 제외하고 .DS_Store/TypeScript 빌드캐시는 파일을 삭제하지 않고 추적만 해제. AGENTS 규약 보존.
- 알려진 실제 비밀번호·개인키·AWS 액세스키·Telegram 토큰·Toss 운영 비밀키 패턴 검사에서 후보 없음(이 패턴 검사는 모든 비밀정보 부재의 보장이 아님). 검증 결과와 커밋 후 clean 확인은 /tmp/crefans-commit-cleanup-20261026에 저장.
- 이번 정리 검증: npm run check: 레이어·타입·단위355건 통과. 추가 실금융/E2E 재실행은 하지 않음.
- 이번 작업은 소스 보존/커밋 정리이며 운영 배포·원격 push·브랜치 병합을 수행하지 않음. 현재 기능/배포 상태와 미결정 정책은 아래 로그 유지. 다음: 운영 피드백 및 별도 요청 시 통합/푸시.

## 공지사항 카테고리 제거 (2026-10-26, 운영 배포 완료)

- 공통 NoticesPage/NoticeDetailPage의 카테고리 표시 제거, 검색은 제목만 사용. 중요 공지·날짜·본문·기존 데이터 계약 유지. 목업/실서비스 공유.
- 관련 단위8검사·amd64 빌드 통과. 직전 운영 대비 CommonPages.tsx1파일 변경, 운영646파일 해시/이미지 일치·HTTPS12경로·6컨테이너 정상. API/worker/admin/DB/proxy 유지.
- 운영 Chromium390/1280 목업/실서비스 목록·존재하는 첫 상세에서 카테고리 미노출 확인. 증거 docs/audit/notice-category-deployment-20261026.json. 복구본 /opt/crefans-backup-notice-category-20261026. AGENTS/누적 변경 유지·커밋/푸시 없음. 다음 운영 피드백.

## 이벤트 유의사항 운영 배포 (2026-10-26, 완료)

- 사용자 운영 배포 요청으로 직전 유의사항 개선본을 frontend `event-terms-20261026`에 반영. 참여 확정 테스터·혜택별1인1회·피드백 기준·7개 유의사항과 카드의 최소출금/수수료/베타 은행출금 제한을 목업/실서비스 동일 적용. 상세한 정책 승인·공식 근거는 아래 검토 기록과 docs/audit/event-terms-20261026.json.
- 직전 운영 대비 runtime4파일만 변경. 누적 미커밋 전체를 임의 배포하지 않고 기존 운영647파일 목록과 대조해 격리 빌드. amd64 빌드, 이미지 내부/운영 실행646파일 SHA 및 RootFS·manifest 일치 확인. 이전 로컬 이벤트3검사·레이어/타입 검증은 소스해시로 연결.
- 운영 HTTPS12경로 정상,6컨테이너 정상. frontend만 교체하고 API/worker/admin/DB/proxy5개 ID·이미지·재시작 수 유지. BETA=true·은행/실판매 승인=false 유지. 시작 중 health 재시도에서502가2회 있었으나 이후 통과, 후속 HTTPS/브라우저 재검증 정상. 복구본 /opt/crefans-backup-event-terms-20261026, 이전 이미지 유지.
- 운영 Chromium 목업320/390/1280·실서비스390/1280와 WebKit목업390에서 문구·7소제목/18항목·14px본문·혜택4제목크기·가로넘침없음·JS오류0, 목록↔상세·고객센터 경로 확인. 모바일 유의사항 항목별 스크롤/콩카드 육안검증. 공개 이벤트 조회만 수행, 실제 혜택지급/금융/개인정보/DB 변경·외부 메시지 발송 없음.
- 증거 docs/audit/event-terms-deployment-20261026.json. AGENTS·기존 미커밋 보존, 커밋/푸시 없음. 다음: 운영 피드백 및 아래에 남긴 행사 기간/완료 기준/지급일·광고 실행·상품권 발급 조건·실제 배지 지급 준비. 배포가 미정사항 확정이나 실제 혜택지급 완료를 뜻하지 않음.

## 오픈베타 이벤트 유의사항 검토 (2026-10-26, 당시 로컬 검증·현재 상단 배포로 반영)

- 사용자 요청: 마케팅 책임자 관점의 혜택 안내 허점 개선. 사용자 선택 확정: 운영자가 참여를 확정한 크리에이터3명·팬13명, 혜택별1인1회. 피드백은 구체성·재현 가능성·개선 기여도로 최대3명 선정하며 칭찬/결제금액은 제외. 기본 참여혜택과 피드백 혜택은 구분.
- 공유 이벤트 콘텐츠/페이지를 7개 유의사항으로 정리. 만19세·대상범위·중복수령 제한, 배지와 인증배지 구분, 광고30일의 범위와 성과 비보장, 상품권의 발급별 조건 사전 안내, 최소 개인정보·광고활용 별도 동의, 부정참여 사유 확인/이의·소급 불이익 제한을 명시. 제목/4개 일러스트/혜택 금액/인원 유지.
- 서버 확정 정책과 대조: 직접 받은 프로모션콩 출금불가·후원수익만 가능, 최소1,000콩(총액10만원)·20% 수수료·실지급8만원, 보류/동결/본인계좌 확인, 베타 실제 은행송금 비활성. 100콩만으로 최소 출금 미달. 중요한 제한은 콩 혜택 카드에도14px로 표시하고, 유의사항은 소제목·14px 본문으로 표시.
- 공식 근거: 기만적인 표시·광고 심사지침(핵심 제한 누락/축소), 개인정보 보호법15·16조(2026-09-11 시행), 배민선물하기 상품권약관(발급 방식별 유효기간/연장/환불 조건 차이). 적용 판단/확인일·사용자 결정과 운영 미정사항은 docs/audit/event-terms-20261026.json. 법률 적합성 전체 검수라고 주장하지 않음.
- 검증: 기존 이벤트 unit3, 레이어/타입 검사 통과. 로컬3010 Chromium 목업320/390/1280·서비스390/1280 및 WebKit목업390에서7소제목/18항목·카드 제한·동일 제목 크기·14px 본문·가로넘침없음·JS오류0·목록↔상세/고객센터 경로 확인. 모바일7항목·콩카드 육안 확인. 첫 브라우저 실패는 문장 일부만 exact로 찾은 검증 선택자 오류였고, 전체문장 선택으로 수정 후6조건 통과. 긴 내부스크롤 영역의 단일 캡처는 전체 육안증거로 사용하지 않고 항목별 스크롤 캡처로 보완.
- 미정/다음: 행사 기간·참여방법/완료기준·접수/선정/지급일, 광고 시작/종료·적용/장애 처리, 상품권 발급상품/등록기한/유효기간·연락/재발송 절차, 실제 지급용 개인정보 안내, 중복참여 확인/지급 기록 운영. 베타 배지 지급·표시 설정 및 광고30일 적용 실행은 이 안내 변경으로 구현된 것이 아님. 모집/지급 전 별도 준비 필요.
- 운영 배포·계정/금융/DB/실제 혜택 지급·메시지 발송 없음. AGENTS와 기존 미커밋 보존, 커밋/푸시 없음. 문서 현행화·소스 해시·실행 결과는 위 증거 파일 참조. 운영은 직전 promotion-payout-20261026 상태를 유지.

## 모든 프로모션 후원 수익 출금 (2026-10-26, 운영 배포 완료)

- 사용자 확정: 이번 이벤트 한정이 아닌 모든 프로모션콩 후원 수익 출금 허용. 과거 수신 lot도 지급·후원 출처가 검증되면 포함. 직접 구매/지급받은 잔액은 출금 불가, 수수료20%·최소1,000콩(총액10만원/실지급8만원)·PIN/본인계좌·수요일·BETA/BANK 가드 유지.
- 일반/프로모션 후원 원본을 보존해 예약·관리자/은행 반려·완료·중복·동시 요청을 처리. 기존 `reserved-paid` 공동 예약 계정과 lot allocation으로 정확히 원종류 복원. 공통 지갑/스튜디오/목업과 별도 콘솔의 회사 부담 출금 재원 표시 일치. 이벤트에 “* 프로모션 콩은 후원받은 사람이 출금할 수 있습니다.” 우측하단 보조 문구 반영.
- 서버 빌드/격리MySQL·PG/은행 대역·Swagger36, front 레이어/타입/단위355, admin 타입/단위5 통과. 프론트 E2E 고유3개(첫2개+실패1개 selector 보정 재시험), admin E2E2개 통과. 순수 프로모션·혼합 출금·출처 누락/동결/보류·직접 출금/자기후원 차단·중복과 잔액 보존 검사. 실제 은행/PG 송금 검증 아님.
- API/worker/front/admin `promotion-payout-20261026` 운영 반영. 기존 운영 대비 runtime server5/front6/admin1 파일 변경. 3 amd64 빌드, 실행소스server203/front646 SHA·3이미지 RootFS/manifest, 16HTTPS·6컨테이너·새worker 정상. DB25 migration·금융건수·잔액해시·수수료정책 불변. DB/proxy 유지, 백업 `/opt/crefans-backup-promotion-payout-20261026`.
- 운영 Chromium390/1280·WebKit390에서 목업지갑3,050콩/프로모션50콩, 목업·실서비스 이벤트 우측 보조문구/넘침없음 확인. PC 목업3,050콩 혼합출금에 일반3,000·프로모션50·실지급244,000 표시. WebKit 최초 강제 페이지 전환 중 미리읽기 중단 오류는 독립 페이지 진단에서 해당 요청200·오류0 확인 후 요청 종료를 기다리는 검사로 전체 재통과; 제품 코드 변경/오류 숨김 없음.
- BETA=true, 실제 판매승인/은행출금=false 및 가입 gate 보존. 운영 콩후원/출금 실이력0건이므로 금융 종단은 격리DB·대역 범위. 실제 지급·메일·회원정보 변경 없음. 관리자 내부 화면은 격리 E2E와 배포이미지 동일성, 운영은 로그인 보호 검사 범위.
- 증거: front `docs/audit/promotion-payout-20261026.json`; 코드/근거는 server `docs/platform-api.md` 최신 절. 과거 이벤트 정책 질문은 이번 승인·배포로 해소. 용량은 로컬 동일 복구본이 있는 미사용 구이미지6개만 정리, 현재/최근복구본·DB볼륨 유지. 세 리포 누적 미커밋·AGENTS 보존, 커밋/푸시 없음. 다음: 운영 피드백, 별도 실판매/은행 개방 검수.

## 이벤트 프로모션 콩 출금 보조 문구 (2026-10-26, 당시 보류·상단 배포로 해소)

- 사용자 요청: 프로모션 100콩 카드에 “프로모션 콩은 후원받은 사람이 출금할 수 있습니다.” 추가. 기존 공통 rewardDetails로 별표 시작·오른쪽 정렬·작고 옅은 문구 유지. 하단 주의 문구는 지급받은 참여자의 직접 출금 불가와 후원 사용을 구분하도록 정리.
- **당시 운영 배포 보류(현재 해소)**: 당시 server bean-policy.ts promotionCashWithdrawal=false, bean-ledger.ts는 earned-paid만 허용, beans.service.ts eligible도 earned-promotion 제외. UI 문구 수정으로 출금 기능이 완성된 것이 아님. 관련 unit의 기대 문구만 갱신하고 출금/DB/정책·운영 변경 없음.
- 사용자에게 이번 이벤트 지급콩만 허용할지 전체 프로모션콩 후원수익을 허용할지 선택 질문 전달. 응답 전 금전 정책 확대 금지. 다음: 범위 확정 후 서버·원장/출금반려/집계·안내를 일치시키고 관련 검증 후 게시. 기존20%수수료/최소출금 조건 유지.
- 이벤트 기존 검사3건 통과. 로컬 Chrome390에서 문구·11px·우측정렬·옅은색·가로넘침없음 확인. 금융 검증·운영 배포 미실행. 검증/코드 해시·미커밋 상태: docs/audit/event-promotion-note-20261026.json. AGENTS 불변·누적 변경 보존.

## 이벤트 목록 배너 꺾쇠 제거 (2026-10-26, 운영 배포 완료)

- 배너 우측 꺾쇠만 제거한 built-in image_gen 결과를 적용. 오픈베타 제목·설명·일러스트·3:1 구도 유지 육안확인. 원본/프롬프트는 design/beta-event-concepts/20261026/09-event-list-no-chevron-v3.png 및 generation.json. 공통 공개콘텐츠가 list-banner-openbeta-v3.webp를 참조해 목업/서비스 동일 반영, 전체 배너 상세링크 유지.
- 레이어/타입/단위353·격리 amd64 빌드 통과. 로컬390/1280 및 운영 목업/서비스390/1280에서 새이미지 로딩·가로넘침없음·화살표없음, 배너→상세→뒤로 확인. 운영콘솔오류0·공개이미지HTTP해시 일치. 화살표 제거/그림 보존 판단은 육안검토이며 픽셀동일성 자동검사로 주장하지 않음.
- frontend event-banner-clean-20261026 배포. 기존운영 대비콘텐츠참조1개+이미지/출처2개만 변경.646실행파일 SHA·이미지레이어 일치,12HTTPS·6컨테이너 정상. API/worker/admin/DB/proxy 보존. 복구 /opt/crefans-backup-event-banner-clean-20261026. 증거 docs/audit/event-banner-clean-20261026.json.
- 현재 디자인문서·검증증거 현행화, AGENTS·누적미커밋 유지. 혜택·계정·금융·DB 변경 없음. 다음 운영피드백.

## 행사명 크레팬스 오픈베타 통일 (2026-10-26, 운영 배포 완료)

- 공통 이벤트 제목·본문제목·탭제목·화면 카탈로그·배너 이미지를 크레팬스 오픈베타로 통일. 목업/서비스 동일반영. 기존 /events/beta-first URL·행사혜택·디자인 유지. 과거 시안/생성프롬프트/배포증거는 역사기록으로 보존.
- built-in image_gen text-localization으로 기존 배너 첫줄만 변경. design/beta-event-concepts/20261026/08-event-list-openbeta-v2.png와 generation.json에 원본/프롬프트 보관. public/brand/events/beta-first/list-banner-openbeta-v2.webp로 웹최적화(2172×724,87,384바이트), 새파일명으로 캐시 구분.
- 활성 소스·현재 화면문서·서버 생성계약에서 구명칭0건 확인. 레이어/타입/단위353·격리 amd64 빌드 통과. 로컬 모바일320/390·PC1280 및 운영 목업/실서비스390/1280 목록/상세에서 새제목·탭제목·배너·기존상세이동 확인, 가로넘침/운영콘솔오류없음.
- frontend openbeta-name-20261026 운영 배포. 기존운영 대비소스2개+새배너/출처2개만 반영,644실행파일 SHA 및 이미지레이어 일치,12HTTPS·6컨테이너 정상. 배너 운영HTTP해시 일치. API/worker/admin/DB/proxy 유지. 복구 /opt/crefans-backup-openbeta-name-20261026.
- 현재 문서와 생성계약 현행화, 증거 docs/audit/openbeta-name-20261026.json. AGENTS/누적미커밋 보존. 실제혜택지급·금융/DB 변경 없음. 다음 운영피드백.

## 이벤트 단일 배너·컬러 상세 운영 배포 (2026-10-26, 완료)

- 승인한3:1 목록 배너 하나를 전체 상세 진입 링크로 적용. 별도 제목/설명/기간 박스를 제거하고 접근성 이름·공통 서비스 안내 유지. WebP2172×724·86,310바이트로 최적화, 원본·변환 해시 보존.
- 앞서 구현한 네 컬러 카드 HTML 상세·Pretendard Black/Regular·투명 일러스트4개 동시 반영. 목업/실서비스/디자인시스템 공통 UI. 아래 시안·컬러상세의 당시 미배포 상태는 이번 배포로 해소.
- 레이어/타입/단위353·격리 amd64 운영빌드 통과. 로컬 목록320/390/1280 및서비스390, 상세390/1280 검증. 운영 Chrome 목업/실서비스 목록·상세390/1280, 서비스320 목록·상세에서 배너1개/3:1/이미지로딩/가로넘침없음, 제목4개 동일크기/900/#080d3b, 조건문구 작고우측정렬 확인. 배너→상세→뒤로 이동·콘솔오류없음 확인.
- frontend beta-event-banners-20261026 운영배포. 기존운영 대비소스4개+에셋/폰트11개만 반영.642실행파일 SHA·이미지레이어 일치,12HTTPS·6컨테이너 정상, 배너/일러스트/폰트7개 운영HTTP해시 일치. API/worker/admin/DB/proxy 보존. 복구 /opt/crefans-backup-beta-event-banners-20261026.
- 증거 docs/audit/beta-event-banners-deployment-20261026.json. 로컬API 오프라인 안내는 기존상태이며 운영서비스에서는 정상 렌더 확인. 실제 보상지급/정책/금융/DB 변경 없음, AGENTS·누적 미커밋 보존. 다음 운영피드백.

## 이벤트 목록 단일 배너 시안 (2026-10-26, 디자인·미적용)

- 사용자: 이벤트 안내 목록은 배너 하나만 두되 먼저 배너 디자인. 현 단계는 시안 제작만 진행하며 기존 목록 JSX/CSS와 상세 구현은 변경하지 않음.
- 3:1 가로 배너: 좌측 별배지·상품권·콩2개, 우측 ‘크레팬스 베타 1기 / 참여 감사 이벤트’ 남색 큰 제목. 라벤더→옅은민트 배경, 작은 우측하단 ‘* 한정판 배지와 참여 혜택을 확인해 보세요.’, 우측 화살표.
- built-in ImageGen, design/beta-event-concepts/20261026/07-event-list-banner-v1.png 및 .generation.json에 원본·프롬프트 기록.2172×724·복사SHA 확인, 문구/단일배너/일러스트 육안검토. 증거 docs/audit/beta-event-list-banner-20261026.json.
- AGENTS 유지, 제품검사/배포 없음. 컬러 카드 상세도 직전 구현 완료·미배포 상태 유지. 다음: 디자인 피드백 후 목록을 이 배너 한 개의 상세 진입 링크로 변경(기존 추가 설명 박스 제거).

## 베타 이벤트 컬러 카드 HTML 구현 (2026-10-26, 구현·검증 완료 / 미배포)

- 승인 시안06-color-banner-v1을 공통 이벤트 상세에 적용. 네 파스텔 라운드 카드, 좌측 개별 일러스트·우측 같은 크기 남색 제목·우측하단 작은 조건 문구. 광고상품30일은 제목에 표시, 실제 혜택/대상/금액 유지.
- 이벤트 영역 전용 Pretendard v1.3.9 원본 Black/Regular 서브셋을 로컬 제공해 PC·모바일 글꼴 일치. 공식 출처·OFL LICENSE 보관. image_gen으로 시안 일러스트4개를 투명 분리, color-cards-v1/512px WebP와 generation.json 보관.
- 공통 EventDetailPage 및 목업·실서비스·디자인시스템 동일 UI 유지. 합격조건: 제목 네 개 computed 크기/굵기/색 일치, 조건문구 우측정렬·제목보다 작음, 모바일320/390/PC1280 가로넘침 없음,4에셋 및 글꼴 로딩, 목록/상세 복귀 정상.
- 레이어·타입·단위353검사 통과. Chrome 목업320/390/1280 및 로컬실서비스390/1280에서 제목 동일크기/900굵기/#080d3b, 보조문구우측정렬/#626b8b/작은크기,4색배경·에셋 로딩·가로넘침없음 확인. 목록↔상세 이동·하단안내 스크롤 확인. 글꼴2·WebP4 로컬HTTP 해시 일치. 증거 docs/audit/beta-event-cards-implementation-20261026.json.
- 로컬API는 기존처럼 오프라인이라 실서비스 경로에 연결안내가 있지만 공개이벤트는 렌더됨. 이번 요청은 코드 구현, 운영은 앞선 beta-event-html-20261026 유지. 결제/계정/보상지급 로직 변경 없음. AGENTS 유지. 다음: 사용자 검토 또는 배포 요청시 이번 카드 버전 배포.

## 배달앱 카드형 참고 이벤트 시안 (2026-10-26, 제안 이미지·미배포)

- 사용자 첨부 배민 이벤트 목록을 시각 분석: 가로형 라운드 카드, 좌측 큰 일러스트·우측 굵은 제목, 카드별 배경색, 작은 보조조건. 이를 크레팬스 보라/하늘/민트/핑크 네 카드로 재구성.
- 기존 확정 혜택 유지: 원년멤버 한정판 뱃지 / 크리에이터3명 주목할 크리에이터 광고상품30일 / 팬13명 프로모션100콩 / 유용한 피드백최대3명 배민1만원. 모든 보조문구는 별표+우측하단 작고옅게.
- built-in ImageGen 시안 design/beta-event-concepts/20261026/06-color-banner-v1.png 및 .generation.json에 프롬프트·참조·원본 보존.1024×1536·복사SHA 확인,4카드/문구/인원/조건 육안검토. 래스터 글자크기 동일성은 시각 판단만, 정밀 폰트 측정 주장 없음.
- 코드·운영배포·실제지급 변경 없음. 현재 운영은 앞선 HTML 상세 beta-event-html-20261026 유지. 증거 docs/audit/beta-event-color-banner-20261026.json. AGENTS 유지. 다음: 사용자 디자인 피드백 후 적용 요청시 공통 HTML/CSS와 분리에셋으로 구현.

## 베타 이벤트 HTML 상세·에셋 분리 (2026-10-26, 운영 배포 완료)

- 최신v7시안 기준 통이미지 및 중복 혜택표를 공통 EventDetailPage HTML·CSS로 교체. 모든 혜택 제목은 같은 CSS 크기, 보조문구 우측하단 작고옅게. 목업/서비스/디자인시스템 같은 컴포넌트 사용.
- 배지·왕관·콩2개·상품권을 ImageGen 투명 개별 에셋으로 분리 후512px WebP로 최적화(합164386바이트). public/brand/events/beta-first/의 generation.json에 프롬프트·원본·해시 보존. 목록도 배지 에셋 사용, 기존 통이미지 파일은 기록용으로 보존.
- 콘텐츠 현행화: 원년멤버 한정판 뱃지 / 크리에이터3명 광고상품30일 / 팬13명 프로모션100콩 / 피드백최대3명 배민1만원. 일정·선정·실제 지급은 기존 별도안내 유지.
- 레이어·타입·단위353/운영빌드 통과. Chrome 로컬320/390/1280·운영서비스320/390/1280/목업390/1280에서 제목동일크기(모바일18/PC32)·작은우측정렬안내·가로넘침없음·이미지4개 로딩·통이미지미사용 확인. 목록→상세→뒤로·카탈로그빈/없는상태 확인. 로컬API는 오프라인 배너가 있었으나 공개상세는 렌더됨, 운영에서는 오류안내/콘솔오류없음.
- frontend beta-event-html-20261026 운영 배포. 631실행파일 SHA·이미지레이어 일치,9HTTPS·6컨테이너 정상, 개별에셋 HTTP해시 일치. API/worker/admin/DB/proxy 보존. 복구 /opt/crefans-backup-beta-event-html-20261026. 검증 docs/audit/beta-event-html-20261026.json. AGENTS 유지. 실제지급/일정확정은 별도, 다음 운영피드백.

## 베타 이벤트 광고상품 명시·제목 크기 통일 (2026-10-26, 수정 시안·미배포)

- 두 번째 항목 제목을 ‘주목할 크리에이터 광고상품’으로 변경하고 크리에이터3명·30일 이용권 제공을 우측하단 작은 안내로 명시. 직전 시안의 두 번째 배민상품권 표기를 대체. 맨 아래 피드백 최대3명 배민1만원 유지.
- 네 혜택 제목 크기/굵기를 시각적으로 통일, 특히 ‘프로모션 100콩’ 과대 강조 축소. 상단행사 제목/감사부제·4개 일러스트·작고옅은 우측하단 보조문구 유지.
- ImageGen 최신 시안 design/beta-event-concepts/20261026/03-editorial-ad-v7.png 및 .generation.json.1024×1536·복사SHA·문구/제목위계 육안검토, 증거 docs/audit/beta-event-ad-v7-20261026.json. 래스터 결과에 정확한 원본 폰트크기 동일성을 주장하지 않음.
- 운영포스터 SHA 유지, 코드변경/제품테스트/배포 없음. 다음 적용 요청시 최신v7와 HTML혜택/검사를 함께 현행화. AGENTS 유지.

## 베타 이벤트 피드백 상품권 변경 (2026-10-26, 수정 시안·미배포)

- 사용자 명시: 맨 아래 유용한 피드백 최대3명 혜택 ‘5천원 상품권’을 ‘배민 1만원 상품권’으로 변경. 크리에이터 혜택은 직전 시안 유지. 현재 시안에는 두 혜택 모두 배민1만원으로 표기.
- ImageGen 편집 최신 시안 design/beta-event-concepts/20261026/03-editorial-feedback-v6.png 및 .generation.json에 원본/프롬프트 보존. 작은 옅은 우측하단 보조문구·타이틀·일러스트·100프로모션콩 유지.
- 1024×1536·복사SHA·변경문구와 유지영역 육안검토. 증거 docs/audit/beta-event-feedback-v6-20261026.json. 운영포스터 SHA 유지, 코드변경/제품테스트/배포 없음. 다음 적용시 최신v6와 HTML 혜택설명·검사를 함께 현행화. AGENTS 유지.

## 베타 이벤트 보조 문구 위계·정렬 수정 (2026-10-26, 수정 시안·미배포)

- 사용자 기준: 표시여부 선택 등 혜택 보조 문구는 모두 각 혜택 영역 오른쪽 아래, 작은 글씨·옅은 회색·우측정렬로 표시. 대상인원/프로필노출/30일노출/일정 안내도 같은 원칙 적용. 기존 별표와 자연어 문구 유지.
- ImageGen 편집 최신 시안 design/beta-event-concepts/20261026/03-editorial-footnotes-v5.png 및 .generation.json. 상단 타이틀·감사부제·4개 일러스트·혜택 제목/금액 유지. 배민1만원·100프로모션콩·5천원상품권 그대로.
- 1024×1536·원본복사 SHA 확인, 모든 보조문구 우측하단/작고옅게·한글내용·일러스트 육안검토. 증거 docs/audit/beta-event-footnotes-v5-20261026.json. 운영포스터 SHA 유지, 코드변경/제품테스트/운영배포 없음. 다음 적용 요청시 최신v5와 이벤트 설명의 배민 문구를 함께 반영. AGENTS 유지.

## 베타 이벤트 크리에이터 선물 문구 수정 (2026-10-26, 수정 시안·미배포)

- 크리에이터3명 혜택을 ‘1만원 상당 선물’에서 ‘배민 1만원 상품권’으로 변경. 기존 타이틀·배치·일러스트4개·30일 노출·팬100프로모션콩·피드백5천원 상품권 유지.
- ImageGen 편집 최신 시안 design/beta-event-concepts/20261026/03-editorial-baemin-v4.png 및 .generation.json에 원본·프롬프트 보존.1024×1536·복사SHA 확인, 변경문구/일러스트/나머지혜택 육안대조.
- 증거 docs/audit/beta-event-baemin-v4-20261026.json. 운영포스터 SHA 유지, 앱코드/제품테스트/배포 변경 없음. 향후 적용시 이벤트 데이터·관련검사도 배민 문구로 함께 반영. AGENTS 유지.

## 베타 이벤트 첨부 시안 유지·텍스트만 수정 (2026-10-26, 수정 시안·미배포)

- 사용자 정정: 앞선 텍스트 전용 03-typography-v2는 원하는 디자인이 아님. 사용자가 첨부한 초기3번 시안의 상단 타이틀/감사 부제·별배지/왕관/콩2개/상품권 이미지·좌측이미지 우측텍스트 배치·보라색·구분선·배경을 유지하고 문구만 변경해야 함.
- 첨부 기준 ImageGen 텍스트 편집: ‘원년멤버 한정판 뱃지’ 한줄, ‘* 프로필 페이지에 노출됩니다.’, 혜택 보조 문구 모두 별표+자연어. 팬13명 우측하단 작은 문구. 상단 타이틀/부제는 최신 유지 지시를 우선해 별표 없이 원문 유지. 혜택/대상/금액 불변.
- 최신 시안 design/beta-event-concepts/20261026/03-editorial-text-v3.png, .generation.json. 사용자 첨부 원본 03-editorial-user-reference.jpg 보존. 1024×1536·복사해시 확인, 제목/일러스트4개/배치·문구 육안대조. 생성 편집 결과를 픽셀 단위 동일하다고 보장하지 않음.
- 증거 docs/audit/beta-event-editorial-text-v3-20261026.json. 기존 운영포스터/소비코드 SHA 유지, 제품 테스트/운영 배포 미실행. 다음: 이 최신 시안을 기준으로 후속 피드백/적용. 앞선 텍스트전용v2로 되돌리지 말 것. AGENTS 유지.

## 베타 이벤트 타이포그래피 전환 (2026-10-26, 수정 시안·미배포)

- 사용자 후속 요청: 플랫 수정본의 문구를 유지하고 타이포그래피 중심으로 변경. 큰 일러스트/색상카드 제거, 흰 배경·네이비 제목·보라 수치·얇은 구분선으로 구성.
- ‘원년멤버 한정판 뱃지’ 한줄, 프로필 노출 안내, 모든 보조문구 별표+문장형, 팬13명 우측하단 유지. 기존4개 혜택/인원/표시 선택/일정 별도 안내 문구 육안 대조.
- ImageGen으로 design/beta-event-concepts/20261026/03-typography-v2.png 제작. 동일 경로 .generation.json에 입력/프롬프트 보존.1024×1536·원본복사 SHA 확인. 증거 docs/audit/beta-event-typography-v2-20261026.json.
- 운영포스터·소비코드 유지, 앱 테스트/재배포 미실행. 다음: 시안 피드백 또는 운영 적용 요청 시 문구/이미지 함께 반영. AGENTS 유지.

## 베타 이벤트 플랫 시안 문구 수정 (2026-10-26, 수정 시안·미배포)

- 사용자 선택: 5개 중 라운드 플랫. 배지 영역 큰 제목을 ‘원년멤버 한정판 뱃지’ 한 줄로 변경, ‘* 프로필 페이지에 노출됩니다.’ 추가. 모든 보조 문구(인원·지급·노출·일정·상단 감사 문장)를 별표(*)로 시작하는 자연어 문장으로 통일.
- 참여자 전원·표시숨김 선택·크리에이터3명/1만원/30일·팬13명/100프로모션콩·피드백최대3명/5천원 정책 유지. 팬13명은 팬 혜택 영역 우측하단 작은 보조 문구 유지.
- ImageGen 편집으로 design/beta-event-concepts/20261026/02-round-flat-v2.png 및 .generation.json 저장. 1024×1536, 제목 한줄·별표·정확한 한글·혜택 육안 검토, 원본복사 해시 일치. 증거 docs/audit/beta-event-flat-v2-20261026.json.
- 운영 포스터/소비코드는 아직 기존 이미지 유지(운영 배포본 SHA 대조). 앱 로직 변경/제품 테스트/운영 재배포 없음. 다음: 이미지 후속 피드백 또는 배포 요청 시 HTML 혜택 설명과 함께 적용. AGENTS 유지.

## 베타 이벤트 이미지 5개 비교 시안 (2026-10-26, 선택 전·미배포)

- 사용자 수정: 팬 참여자13명을 제목/배지로 강조하지 않고 팬 혜택 영역 오른쪽 아래 작은 보조 문구로 이동. 프로모션100콩 및 기존 모든 혜택·대상 수 유지.
- ImageGen 내장 도구로 ①소프트3D ②라운드플랫 ③타이포그래피 ④민트·콩 ⑤딥퍼플 5개 제작. design/beta-event-concepts/20261026/ 에 PNG5개와 prompts.json 보존, 대화에 번호별 이미지 표시. 각1024×1536, 한글·혜택4개·13명 우측하단 배치 육안 확인.
- 운영 이벤트 이미지/페이지는 기존 beta-events-20261026 유지(원본 SHA-256 일치). 비교 시안 요청으로 아직 소비 코드에 연결/배포하지 않음. 선택 후 해당 이미지를 교체하고 브라우저 확인·배포하면 됨. 추천1번(현재 브랜드 분위기 연속성).
- 증거 docs/audit/beta-event-concepts-20261026.json: 이미지5개 크기/해시·복사동일성·프롬프트·육안검토 범위. 제품 로직 변경 없음, 앱 테스트/운영 재배포 미실행. AGENTS 유지. 다음: 사용자가 시안 선택, 기존 일정/혜택 지급 기능 미결정은 계속 별도.

## 베타 1기 감사 이벤트 안내 (2026-10-26, 운영 배포 완료)

- 사용자가 확정한 혜택: 참여자 전원 ‘크레팬스 베타 1기’ 선택 표시 배지, 크리에이터3명 각1만원 선물+주목할 크리에이터30일 노출권, 팬13명 각100프로모션콩, 유용한 피드백 최대3명 각5천원 상품권. 아래 이전 미확정 제안의 금액·기간을 대체한다. 기간·지급일·선정기준은 아직 별도 안내이며 임의로 정하지 않음.
- ImageGen으로 보라·분홍 선물/배지·초록콩 상세 포스터1024×1536 제작, 한글·4개 혜택 육안검토. public/brand/events/beta-first.png 및 generation.json에 원본 프롬프트 기록.
- /preview/events 목록, /preview/events/beta-first 상세와 /service 동일 경로. 공통 EventPages에 공식 정적 편집 콘텐츠(lib/content/events.ts)를 주입. 공지사항 별도, PC사이드바·빈피드푸터·모바일설정·공통 서비스안내 링크. 상세 HTML 혜택·일정·프로모션콩 출금불가 안내, 미등록 상세는 notFound 화면. Next.js14 스트리밍은 HTTP200을 유지할 수 있어 상태코드와 화면을 구분해 검사([공식 문서](https://nextjs.org/docs/14/app/api-reference/file-conventions/not-found), 확인2026-10-26).
- 배지 실제 발급·표시숨김 기능, 혜택 지급·선정·30일 노출 실행은 이번 안내 작업에 포함하지 않음. 이미지의 배지 표현은 행사 시안이며 인증배지와 별도. 금융·DB·계정 정책 변경 없음.
- 공통 레이어/타입/단위353 통과. 로컬 Chrome320/390/1280 가로 넘침 없음, 목록→상세→뒤로·모바일설정 진입·4혜택·이미지로드 확인. 운영 Chrome390/1280에서도 목록→상세→뒤로·설정·PC사이드바·실서비스 비로그인 상세·4혜택·이미지 로드 확인. 로컬 실서비스 API 오프라인 안내는 관측했으나 운영 실서비스는 오류안내 없음. AGENTS 유지.
- frontend beta-events-20261026 배포. 실행626파일 해시·이미지레이어 일치,6HTTPS·6컨테이너 정상, API/worker/admin/DB/proxy 보존. 복구 /opt/crefans-backup-beta-events-20261026. 문서60·카탈로그52 계약 확인. 증거 docs/audit/beta-events-20261026.json. 다음: 참여기간/지급·선정 일정 확정 및 실제 배지·혜택 지급 구현은 별도.

## 좋아요·저장 선택 색상 유지 (2026-10-26, 운영 배포 완료)

- 운영 시온 게시물에서 좋아요→저장 후 aria-pressed=true인데 하트 color/fill이 rgb(84,91,112)로 남는 현상 재현. 후원 버튼 제외용 :not 속성이 공통 기본색 선택자의 우선순위를 높여 .liked/.saved 상태 색상을 덮음. hover 때만 빨간색이 보였음.
- 공통 social.module.css 기본 버튼 선택자에 :where를 적용해 상태 색상 우선. 좋아요 빨강·저장 테마색·댓글 열림 상태 유지. 데이터/후원/결제/권한 로직 변경 없음. 목업·서비스·피드·상세·갤러리 공통 PostActions에 적용.
- front 레이어/타입/단위350 통과. 로컬 Chrome390/1280 상세·갤러리에서 저장 및 후원 모달 열고 닫은 뒤 빨간 하트 유지, 저장 선택색 및 좋아요 취소 빈 하트 확인. e2e/preview.spec.ts에 같은 회귀 시나리오 추가, PC/모바일2개 검사 목록 등록 확인. 이번 브라우저 검증은 cua_repl 직접 실행이며 Playwright 테스트 러너 본 실행으로 표기하지 않음.
- frontend post-action-colors-20261026 운영 배포. 이전 운영 소스와 비교해 CSS1개 변경만 포함. 620개 실행 파일 해시 일치·4HTTPS·6컨테이너 정상. API/worker/admin/DB/proxy 컨테이너 유지, DB변경·실후원 없음. 운영 Chrome390/1280 상세·갤러리 동일 연속조작 재검증 완료.
- 배포 전 로컬 공간 부족으로 미사용 Docker 빌드캐시만 정리. 실행 컨테이너·배포/복구 이미지·DB볼륨 보존. 복구 /opt/crefans-backup-post-action-colors-20261026. 증거 docs/audit/post-action-colors-20261026.json. AGENTS 유지, 다음 운영 피드백.

## 베타 참여 감사 혜택 조사·제안 (2026-10-26, 미확정)

- 사용자 질문에 대한 제안이며 지급·기능 구현·운영 정책 변경은 하지 않음. 기존 20% 수수료 및 프로모션콩 출금 불가 유지. `../crefans_server/src/platform/bean-policy.ts`에서 promotionCashWithdrawal=false 확인.
- 권장안: 참여 완료자 전원 선택 표시 가능한 베타 파트너 기념배지(인증배지와 구분). 크리에이터3명은 각3만원 선물+정식오픈 후 주목할 크리에이터7일 순환노출. 팬13명(구독자12+비구독자1)은 각5천원 선물+100프로모션콩. 유용한 피드백 최대3명 추가1만원. 선물은 베타 종료 후 지급, 향후 노출은 출시 후 진행하는 제안.
- 가정 계산: 내부 관리자 제외16명, 3×30000+13×5000=155000원; 추가보상 상한30000원 포함185000원. 프로모션콩1300개는 별도 비현금 지급이며 받은 크리에이터도 출금 불가라 현금성 사례비와 동일시하지 않음. 실제 상품 구매가격/발송비 별도 확인 필요.
- 기준 제안: 역할별 핵심 체크리스트 및 종료설문 완료, 버그 발견·긍정 평가·실결제를 지급 조건으로 삼지 않음. 금액·대상·기간·지급일·중복 지급 기준은 사용자 결정 후 공지. 영구 수수료 할인 대신 필요시 기간·상한을 둔 추가 혜택 검토.
- 공식 근거 확인2026-10-26: [Discord Early Supporter](https://support.discord.com/hc/en-us/articles/44369363856663-Discord-Profile-Badges-What-Each-Badge-Means)는 초기 후원자 감사 기념배지 사례. [Patreon Founders](https://support.patreon.com/hc/en-us/articles/9943809610253-What-is-the-Founders-plan)는 초기 창작자 우대요금 사례이며 크레팬스 보상금액의 업계표준 근거는 아님. 권장 금액은 초기 규모·예산을 고려한 자체 제안.
- 조사 증거: `docs/audit/beta-rewards-recommendation-20261026.json`. 다음: 사용자 선택 후 세부 지급기준 확정. AGENTS 유지.

## 후원 유형·출금 출처 운영 배포 (2026-10-26, 완료)

- API/worker/프론트/독립 관리자 콘솔 `tip-attribution-20261026` 배포 완료. 게시물·프로필 후원, 당시 게시물 제목, 유형별 받은후원, 출금에 실제 포함된 후원 출처와 수수료·실지급 표시 반영. 아래 구현 당시 미배포 기록은 이번 배포로 해소됨.
- DB·설정 백업 후 nullable 제목 snapshot migration `20261026120000_tip_attribution` 적용(총25개). 기존24개 checksum·금융건수·정책 유지. 6컨테이너 정상, 재시작/OOM 없음, 새worker failures={} 확인. 운영 실행소스 server203/front620 SHA 및 세 이미지 RootFS·릴리스·소스manifest 일치. DB/proxy 컨테이너 보존.
- 3개 amd64 운영빌드·14HTTPS검사 통과. 운영 Chrome 모바일390 보낸후원 제목검색/이동내역 구분, PC1280 스튜디오 집계/목업출금1,200콩의 게시물1,200·프로필0·수수료24,000·실지급96,000 표시 확인. 실제 금융 실행 없음. 관리자 운영 로그인 보호 확인; 로그인 세션 부재로 내부 화면은 이전 격리 E2E와 배포 이미지 동일성으로 범위를 구분함. 실제 운영 후원·출금은0건이므로 실데이터 종단 검증으로 확대하지 않음.
- 기존 초대가입 gate(signupReady=false)·실판매/은행출금 비활성 유지. 복구 `/opt/crefans-backup-tip-attribution-20261026`(DB/.env/runtime.env). 디스크 사전 확보는 동일 레이어가 로컬 보존된 미사용 이미지5개만 정리; 현재·최근 복구 이미지/DB 볼륨 유지.
- 증거: front `docs/audit/tip-attribution-deployment-20261026.json`; 구현 검증은 `tip-attribution-20261026.json`의 당시 기록 유지. 누적 미커밋 보존, AGENTS 변경 없음. 다음: 운영 피드백 및 별도 실결제/은행출금 개방 검수.

## 후원 유형·게시물·출금 출처 표시 (2026-10-26, 운영 미배포)

- 게시물 후원/프로필 후원을 팬 보낸후원·지갑이동, 공통 스튜디오 받은후원 및 별도 관리자 콘솔에서 구분. 후원 당시 글 제목 저장·연결, 과거 미기록은 현재 제목/정보 없음으로 명시하고 원장 사유 불변. 신규 사유는 유형별 기록.
- 스튜디오 유형별 일반/프로모션 총수·건수, 관리자 live/test/promotion별 사용량. 출금 allocation을 따라 게시물/프로필 포함 수량을 표시하고, 총액·20%수수료·실지급은 기존 저장금액 사용. 충전·후원 중복합산/권한·금융 정책 변경 없음.
- 서버 build·격리 MySQL/결제·은행 대역18개(신규2), Swagger11, front 레이어/타입/단위350, admin 타입/단위5 통과. 대역 1,000일반+50프로모션 게시물후원/500일반 프로필후원→1,200출금에서 게시물1,000/프로필200·수수료24,000·실지급96,000·지급1회·확정수수료1회 확인. 제목 수정·삭제 후 보존/기존 current fallback/프로모션 출금거절도 검사.
- Chromium390/1280·WebKit390 팬 목록/검색·지갑 및PC 스튜디오 목업출금 표시 검증. 관리자 브라우저2개(격리 실API 프로모션/원장 + 응답fixture 후원분류·출금배분·지갑) 및390/1280 화면 확인. 실제 PG/은행·운영회원 금융 실행 없음.
- 초기 검증에서는 콘솔 타입 이름 오기, 브라우저 검색 role 불일치와 모달 닫힘 애니메이션 중 캡처를 수정 후 재검증했다. 테스트 성공을 실공급자/운영 검증으로 취급하지 않는다.
- 증거: front docs/audit/tip-attribution-20261026.json. 다음 운영 배포 시 API/프론트/독립콘솔과 migration20261026120000 필요. 현재 운영 이미지·DB는 변경하지 않음. 누적 미커밋 보존, AGENTS 유지.

## 팔로워·팔로잉 공개 설정 (2026-10-26, 운영 배포 완료)

- 기존 팔로잉 공개에 팔로워 공개 추가. 설정→개인정보 관리에서 각각 저장. 일반팬/크리에이터 공통, showFollowers optional로 구클라이언트 생략시 기존값보존; 잘못된타입 거절. DB show_followers 기존컬럼 사용, 새migration없음.
- API bootstrap/publicProfile에 followersPublic/followingPublic 전달. 타인의 비공개 팔로워 숫자/카운트 미전달, 비공개팔로잉 기존처리 유지. 목록403은 기존 서버정책. 본인 마이페이지도 비공개 항목 자물쇠·링크없음으로 일치.
- 격리DB4·Swagger11 통과. 모바일390/PC1280 설정 두스위치 off저장·재열기보존·개별on 통과. front 공통자물쇠 라벨 검사 갱신 후348통과.
- front/API/worker follow-privacy-20261026 운영 배포. 실행소스front619/server201 일치,14HTTPS·6컨테이너·신규worker 정상. migration24개/금융건수·정책불변. 운영목업390/1280 설정저장·독립스위치, Chromium390/1280·WebKit390 시온자물쇠/모카공개링크 통과. 실제회원 설정은 변경하지 않음. 복구 /opt/crefans-backup-follow-privacy-20261026, 증거 front docs/audit/follow-privacy-20261026.json. 다음 운영피드백. AGENTS 유지.

## 비공개 프로필 카운트 자물쇠 (2026-10-26, 운영 배포 완료)

- 공통 ProfileHeader의 private 카운트는 숫자·Link 대신16px 자물쇠와 비공개 접근성 라벨. 크리에이터/일반회원 공개 프로필에서 followersPublic=false, followingPublic=false 또는 followingCount없음 조건 적용. 본인 마이페이지 목록은 유지.
- 시온 목업 두 항목은 자물쇠·클릭불가, 모카 공개 링크 유지. front check348, Chromium390/1280·WebKit390 확인 통과.
- frontend private-count-lock-20261026 운영 배포,619소스해시 일치·기타컨테이너 유지. 운영 Chromium390/1280·WebKit390 시온 자물쇠2개/링크없음·모카공개링크 통과. API/DB 변경 없음. 복구 /opt/crefans-backup-private-count-lock-20261026, 증거 docs/audit/private-count-lock-20261026.json. 다음 운영피드백. AGENTS 유지.

## 게시물 후원 허용 설정 (2026-10-26, 운영 배포 완료)

- 스튜디오 작성/수정에 공통 Checkbox ‘이 게시물에서 후원 받기’. 기존/신규 기본허용. tipsEnabled 공통 Post/StudioContent 응답, 목업 설정 및 팬화면 연결. 전체공개 후원 가능 유지, 자기후원 차단 유지.
- postings.allow_tips 기본true migration20261026110000. saveContent 생략시 기존설정 유지, 잘못된 타입400. 후원시 게시물 행 잠금 후 비허용409 POST_TIPS_DISABLED; 기존 성공 요청 재시도는 멱등 응답 보존. UI도 비허용 글 버튼 미노출.
- front348/server build/beans16/Swagger11 통과. 격리DB 전체공개후원·설정해제차단/잔액·원장불변·재허용·생략보존·잘못된타입 검사. PC 브라우저 체크박스 기본/해제저장/재허용저장 및 공개글모달 통과.
- 운영 front/API/worker post-tip-setting-20261026 배포. DB백업후 migration적용 총24개. 실행 소스front619/server201 해시일치·6컨테이너·신규worker 정상·금융건수/설정보존·14HTTPS 통과. 운영목업PC 체크박스 저장/공개후원 및 Chromium390/1280·WebKit390 후원확인·완료·중복1명 통과. 실제금융실행 없음. 복구 /opt/crefans-backup-post-tip-setting-20261026, 증거 front docs/audit/post-tip-setting-20261026.json. 다음 운영 피드백. AGENTS 유지.

## 후원·프로필 목록 통합 운영 배포 (2026-10-26, 완료)

- frontend/API/worker social-tips-20261026 운영 반영. 후원 확인 모달, 게시물별 고유 후원자·전용모달·충전복귀, 프로필 팔로워/팔로잉 목록 및 시온 목업 비공개. PC 좌우26px·모바일 기존폭·44px높이 유지. 아래 미배포 기록은 당시 상태로 현재 모두 배포됨.
- front check348, server build, 격리DB19, Swagger11 통과. 운영 Chromium390/1280·WebKit390 반복목업후원→1명/확인완료, 충전복귀2화면, 시온·지우 관계목록8회, 너비390/700/701/1280 검증. 실제 운영 관계목록 양방향200·잘못된query400 확인. 비공개403/소유자 허용은 격리DB 검사. 실제 금융 실행 없음.
- DB 백업 후 migration20261026090000 및20261026100000 적용, 총23개. 실행중 소스 front619/server200 해시일치, 6컨테이너 정상·신규worker heartbeat확인, 금융기록 건수·20%/7일·베타/live판매/출금gate 보존,14HTTPS검사 통과. 관리자/DB/proxy 컨테이너 유지.
- 최초 전송은 서버 디스크100%로 중단(운영교체 전). 미완료 압축 제거 및 로컬 동일레이어가 보존된 오래된 미사용 프론트이미지14개만 정리해10GB 확보 후 재전송 성공. 현재/오늘 복구이미지·DB·볼륨 보존. 향후 서버 디스크도 전송 전 점검 필요.
- 복구 /opt/crefans-backup-social-tips-20261026(.env/runtime.env/database.sql), 추가 컬럼·인덱스는 앱 롤백시 유지. 증거 front docs/audit/social-tips-deployment-20261026.json, 상세 front .local/social-tips-20261026. 다음: 사용자 운영 확인. 기존 AGENTS 유지.

## PC 프로필 후원 버튼 여백 (2026-10-26, 운영 배포 완료)

- beans.module.css에서 701px 이상만 좌우26px, width calc(100% - 52px). 700px 이하 기존 모바일 너비와 높이44px 유지. 멤버십 영역과 정렬.
- Chromium390/700/701/1280 실제 치수 검사 통과. 현재 운영 profile-tip-44 소스616개 SHA-256 검증 후 해당 CSS만 추가한 격리 빌드. 미배포 프로필 목록/게시물 후원/확인 모달 작업은 포함하지 않음. 운영 API/DB 변경 없음.
- 배포 스크립트 /tmp/deploy-tip-padding.py, 결과 .local/profile-tip-padding-20261026. 운영 Chromium390/700/701/1280 재검증 통과. frontend profile-tip-padding-20261026, 기타 컨테이너 유지. 복구 /opt/crefans-backup-profile-tip-padding-20261026. 증거 docs/audit/profile-tip-padding-20261026.json.

## 프로필 팔로워·팔로잉 목록 (2026-10-26, 미배포)

- 공통 프로필 숫자 링크: 본인 기존 목록, 타인 ?profile= 경로. 공개 목록 페이지는 목업·서비스 공통. 시온 목업만 followersPublic/followingPublic=false; 다른 목업 및 운영 계정 설정 변경 없음.
- GET profiles/:id/connections: 20명 페이지, 양방향 조회, 비활성 회원 제외. 비공개는 익명/타인403, 소유자 허용. show_followers 기본true migration 추가, 기존 show_following 재사용.
- front check348, backend build, 격리DB3, Swagger11 통과. Chromium390/1280 시온·지우 양방향 진입8회 통과. 증거 front docs/audit/profile-connections-20261026.json. 운영 미배포; 다음 배포 front/API/migration 필요.

## 게시물 후원·고유 후원자 집계 (2026-10-26, 미배포)

- 기존 post_id 후원 연결 활용. 게시물 응답 및 후원 성공/멱등 응답 supporterCount=COUNT DISTINCT sender_id. 프로필 후원 제외, 개인 식별정보 미노출. post_id/sender_id 인덱스 migration20261026090000 추가.
- 공통 TipButton 게시물은 동전 아이콘+후원자 수, 전용 제목/대상게시물 카드/확인/완료 화면. 공유 모델 집계로 반복 후원1명 유지. 게시물 후원 유입 충전 완료도 같은 게시물 모달 복귀. 기존 프로필 후원 유지.
- front check348통과, server build·격리DB beans16통과. 고유회원1/2·멱등·프로필후원 제외·잘못된게시물 거절/잔액유지 확인. 기존 탈퇴테스트계정 재사용 오류는 독립fixture로 수정. Chromium390/1280·WebKit390 반복목업후원1명 유지/전용모달/확인완료 및390/1280 충전복귀 통과. 모바일 스크린샷 검토.
- 운영/실PG미실행. 다음 배포 API+front+해당migration 필요. 증거 front docs/audit/post-tipping-20261026.json. 기존 AGENTS 유지.

## 후원 제출 확인 모달 (2026-10-26, 미배포)

- 후원하기 제출은 공통 Dialog 확인창을 열며 아바타/인증/이름/핸들·수량·메시지 표시. 취소 시 입력 유지, 확인하고 후원하기만 기존 send 실행. 전송중 버튼/닫기 비활성, 기존 busy·멱등 키 유지. 오류 시 입력창으로 복귀해 오류 표시.
- check348통과. Chromium390/1280·WebKit390 목업에서 최초제출 확인창·미완료, 취소 후 입력/2600잔액 유지, 승인 후30콩 완료 및2570잔액 확인. 실제후원/배포 없음. 증거 docs/audit/tip-confirm-20261026.json. AGENTS 규약 유지. 다음 사용자 검토/배포 요청.

## 프로필 후원44px·충전복귀 운영 배포 (2026-10-26)

- 프로필 버튼 border-box 높이/min/max44px, 세로패딩4px, 콩 이미지28px.16px글자·그라데이션 유지. 앞선 후원유입 충전복귀도 함께 배포.
- check348통과. 운영 Chromium320/390/1280 높이44px·이미지·문구·모달 확인. 운영목업390/1280 후원→충전→완료→같은프로필 모달 및 일반충전 복귀버튼없음 확인. 실제PG/후원 미실행.
- frontend profile-tip-44-20261026,616이미지소스 해시일치, 기타컨테이너 유지. 복구 /opt/crefans-backup-profile-tip-44-20261026. 증거 docs/audit/profile-tip-44-20261026.json. AGENTS 유지, 다음 운영 피드백.

## 후원 유입 충전 후 복귀 (2026-10-26, 미배포)

- 후원 모달 충전 링크 tipCreator와 탭 세션 크리에이터 표시정보 저장. 충전 결제 시작 전 주문ID에 표시정보 연결해 완료 화면은 해당 주문의 정보만 참조. 성공+paid에만 지갑 위 아바타/닉네임(CreatorName 마키)/계속 후원하러가기 표시. 프로필 ?tip=1은 모달 열고 파라미터 제거. 일반충전에는 없음. 금융 승인/전송 입력으로 사용하지 않음.
- check348통과. Chromium390/1280 목업 후원→충전→완료→같은프로필 모달 및 일반충전 재진입시 버튼없음 확인. 초기 테스트 브라우저전용 전역 접근은 가드로 수정, 라디오카드 라벨/모달닫힘 대기 테스트로 보정. 증거 docs/audit/tip-charge-return-20261026.json.
- 실제PG/운영배포 미실행. 동일 탭 sessionStorage 기준으로 유지하며 저장소 차단/소실시 복귀 버튼 생략. AGENTS 규약 유지. 다음 사용자 검토/배포 요청.

## 후원 버튼16px·모달 미배포분 운영 반영 (2026-10-26)

- 프로필 후원하기14→16px. 앞선 모달 아바타/인증/핸들 및9개3행프리셋 함께 배포. frontend profile-tip-final-20261026,615소스 해시 일치, 기타 컨테이너 유지. 복구 /opt/crefans-backup-profile-tip-final-20261026.
- check348통과. 운영 Chromium320/390/1280에서16px·아바타·인증배지·9개·이미지로드·1000/5000/10000선택·잔액부족 차단·가로넘침 없음 확인. 실제후원 없음. 증거 docs/audit/profile-tip-final-20261026.json. AGENTS 유지. 다음 운영 피드백.

## 후원 모달3행 프리셋 (2026-10-26, 미배포)

- 기존6개에1000/5000/10000콩 추가, 충전 화면과 동일한 보따리/나무상자/트럭 에셋 사용. 공통 모달9개3열 구성.
- check348통과, 로컬 Chromium320/390/1280에서9개·이미지로드·세번째행 수량선택·만콩 잔액부족 비활성·가로넘침 없음 확인. 실제후원 없음. 증거 docs/audit/tip-nine-presets-20261026.json. 앞선 아바타/인증 표시와 함께 미배포. AGENTS 유지, 다음 배포 요청.

## 후원 대상 아바타·인증 배지 (2026-10-26, 미배포)

- 프로필/게시물의 creator 데이터를 TipButton으로 전달해 공통 Avatar·CreatorName 재사용. 모달 상단 프로필사진/이름/인증배지/핸들 표시. isVerified true만 배지, 사진 없는 경우 기본 아바타.
- check348통과. 이후 CSS minmax열로 긴이름 모바일 넘침 보정, 최종 Chromium320/390/1280×프로필모카/게시물모카/미인증서연9조합 아바타로딩·배지true/false·넘침0 확인. 애니메이션 종료 후 스크린샷 확인. 실제후원/배포 없음. 증거 docs/audit/tip-identity-20261026.json. AGENTS 유지, 다음 사용자 검토/배포 요청.

## 프로필 콩 이미지 + 후원하기 운영 배포 (2026-10-26)

- 공통 TipButton 프로필에 기존 soft3d-v2/10.png 콩 이미지와 후원하기 표시. 기존 그라데이션/너비 유지. check348통과, 로컬·운영 Chromium320/390/1280 이미지 로딩·문구·너비·색·모달 열기 확인. 실제 후원 없음.
- frontend profile-tip-icon-20261026 배포, 이미지615파일 해시 일치, 다른 컨테이너 유지. 복구 /opt/crefans-backup-profile-tip-icon-20261026. 디스크 사전검사 차단 후 미사용 빌드 캐시만 정리해12.8GB 확보 및 재검사 통과. 소스·볼륨·복구이미지 유지. 증거 docs/audit/profile-tip-icon-20261026.json. AGENTS 기존 규약 유지. 다음 운영 피드백.

## 프로필 후원 버튼 너비·초록 그라데이션 운영 반영 (2026-10-26)

- 프로필 버튼 추가 좌우16px 제거, width100%로 부모 콘텐츠와 일치. 지갑 walletCharge 기존 초록 그라데이션 재사용, 흰글자·48px높이·hover 유지. 게시물 후원 보조 버튼 유지.
- check348통과. 로컬 및 운영 Chromium320/390/1280 너비 일치·그라데이션·흰글자·모달 열기 통과. frontend profile-tip-green-20261026,615파일 이미지 소스해시 대조, 기타 컨테이너 유지. 복구 /opt/crefans-backup-profile-tip-green-20261026. 실제후원 없음. 증거 docs/audit/profile-tip-green-20261026.json. 사전검사 실패시 즉시 종료하는 배포 스크립트 적용. AGENTS 규약 유지, 다음 운영 피드백.

## 후원 모달 운영 배포 완료 (2026-10-26)

- frontend tip-dialog-20261026 배포,615파일 이미지 소스해시 일치. 다른 컨테이너 유지, 복구 /opt/crefans-backup-tip-dialog-20261026.
- 운영 목업 Chromium320/390/1280·WebKit390 프리셋/0·잔액부족 비활성/30콩 성공·메시지·완료·재열기 통과, 가로넘침/JS오류0. 실제 후원 실행 없음. 증거 docs/audit/tip-dialog-deployment-20261026.json.
- 최초 디스크 사전점검 실패 뒤 셸이 빌드를 계속한 실행 순서 오류 있음. 과거 생성 front-source 복사본만 정리하고10.49GB 사전점검 재통과 후 전송. 원본·해시기록·복구이미지 보존. 다음 배포는 사전검사 실패시 즉시 종료하도록 연결할 것. AGENTS 규약 유지. 다음 작업: 운영 피드백.

## 후원 모달·완료 화면 디자인 (2026-10-26, 운영 미배포)

- 공용 TipButton 모달을 콩 에셋/초록톤으로 구성. 충전의 같은 수량 이미지 재사용10/30/50/100/300/500프리셋, 직접 입력·잔액·충전 링크·메시지·전송 버튼. 기존 멱등 키/중복클릭 방지/서버 결과 처리 보존. 성공 시 BeanTip 응답 수량·메시지로 완료 화면 및 보낸 후원 링크, 확인 버튼 표시.
- postActions 일반 버튼 스타일은 직계 항목에만 적용하여 내부 공통 모달 버튼 스타일 간섭 방지. 목업/실서비스 동일 표시.
- check348통과. Chromium320/390/1280 및 WebKit390에서6프리셋·직접입력·잔액부족/0비활성·목업30콩 성공·완료/메시지/재열기·가로넘침0·pageerror0. 390px 입력/완료 스크린샷 시각 검토. 최초 브라우저 다중버튼 locator 오류는 프로필 버튼으로 좁혀 재검증. 증거 docs/audit/tip-dialog-20261026.json 및 .local/tip-dialog-20261026. 실제후원/운영배포 없음. 다음: 사용자 검토 후 배포 요청. AGENTS 기존 규약 유지.

## 후원 버튼 운영 배포 완료 (2026-10-26)

- frontend crefans-front:tip-buttons-20261026 배포. 게시물 후원 secondary 테두리+텍스트, 프로필 콩 후원 가로 확장 반영. 사전 디스크/Docker 점검 및 amd64 빌드 성공, 이미지615소스 파일 해시 대조 통과. API/worker/DB/admin/proxy 컨테이너 유지. 복구 /opt/crefans-backup-tip-buttons-20261026.
- 운영 Chromium390/1280 피드·게시물 상세·프로필 6조합에서 문구/테두리/44px높이/전체너비/후원창 열기 통과. 실제후원 실행 없음. 증거 docs/audit/tip-buttons-deployment-20261026.json, 상세 로그 .local/tip-buttons-20261026. 기존 AGENTS 배포 규약 유지, commit/push 없음. 다음: 운영 피드백.

## 후원 버튼 문구·너비 개선 (2026-10-26, 운영 미배포)

- 공용 TipButton: 게시물은 후원으로 표시하며 기존 secondary 테두리가 postActions 스타일에 제거되지 않도록 제외. 아이콘 없이 테두리+텍스트, 최소 클릭 높이44px. 프로필은 콩 후원을 유지하고 양옆16px를 제외한 너비로 확장. 목업/실서비스 동일 컴포넌트 사용.
- npm run check 348검사 통과. 로컬 Chromium390/1280에서 피드·상세·프로필 6조합 문구/테두리/높이/너비/후원창 열기 확인. 본인 하늘 대상 초기 검증은 후원 제한으로 타임아웃하여 모카로 수정 후 통과. 실제 후원·운영배포 미실행. 증거 docs/audit/tip-buttons-20261026.json.

## 이력 필터 운영 배포·로컬 저장소 최적화 완료 (2026-10-26)

- frontend/API/worker를 bean-history-20261026로 배포 완료. 주문 생성 KST CF번호·목업20/41/28예시·3이력 기간/상태/방향/검색·총수/페이지 적용. 이전 미배포 기록은 당시 상태이며 현재는 운영 반영됨.
- 로컬 Docker 디스크 부족 이미지에서 빈 파일을 소스 해시 검사로 발견해 전송 전 차단. 멈춘 backend 재시작·과거 생성압축 추가5.864GB·24시간 이상 미사용 빌드캐시5.846GB 정리. 여유9.3GiB 확인. 소스/DB볼륨/운영복구본 보존. 캐시 없는 순차 재빌드 후197server+615front 파일 해시 모두 통과.
- 운영6컨테이너 정상,14HTTPS응답,새worker heartbeat,21migration·금융건수·20%/7일·live판매/송금gate 유지. Chromium320/390/1280·WebKit390 운영 목업 필터/검색/페이지/초기화/번호/가로넘침0·pageerror0 통과. 실제결제/송금 없음.
- front infra/platform/deploy-preflight.py 추가:8GiB/엔진 사전검사, 정상·공간부족 대조 통과. 배포 build.py 연결/순차빌드, 압축 직접스트리밍, AGENTS 재발방지 기록. 증거 front docs/audit/bean-history-deployment-20261026.json 및 .local/bean-history-deploy-20261026. 복구 /opt/crefans-backup-bean-history-20261026. 다음: 운영 피드백; 새 이미지 빌드 전 사전점검 필수.

## 이력 필터 운영 배포 시도 (2026-10-26, 미배포)

- 사용자 운영 배포 승인. front/API linux/amd64 이미지 bean-history-20261026 빌드 모두 성공. 전송 전 이미지 소스 검사에서 로컬 디스크90MiB 및 Docker metadata.db I/O 오류 발생. 운영 전송/교체 전 실패하여 운영은 front bean-wallet-ui-20261026, API/worker bean-vat-20261025 그대로 실행 중임을 SSH로 재확인.
- 과거 생성 압축파일6개만 정리해2927447446bytes 확보, 소스/검증/운영복구본 보존. Docker 재시작 및 멈춘 로컬 backend/UI 종료·재실행 후 엔진은 아직 연결 불가. Docker 초기화·볼륨삭제 수행하지 않음.
- 다음: 로컬 Docker 엔진 복구 후 front .local/bean-history-deploy-20261026/probe.py와 before.json 기준선 재확인, ship.py → verify.py → browser.cjs. 빌드 컨텍스트/해시·복구 포함 deploy.sh 준비됨. 배포 완료로 보고하면 안 됨. 공개 증거 front docs/audit/bean-history-deployment-20261026.json.

## 주문번호·지갑 이력 필터 (2026-10-26, 운영 미배포)

- 공용 BeanHistoryView와 완료 영수증의 UUID 본문을 주문 생성일(KST, 초 단위) CF-YYYYMMDDHHmmss로 교체. 실제 UUID/결제/권한/멱등성 보존, 생성일 누락은 확인 불가. 목업/카탈로그 생성일 주입.
- 3이력에 전체·최근1/3/6개월·1년 칩, 주문 결제상태/이동 적립·사용/후원 크리에이터·메시지 검색과 초기화·결과총수. 서버/목업 전체 필터 후20건 페이지, 조건 변경 첫 페이지, 이전 필터 늦은 응답 제외. 카탈로그도 같은 UI와 필터 데이터 주입.
- 프론트 check348·서버 build/콩+원장+OpenAPI31검사 통과. Chromium320/390/1280·WebKit390에서 기간+상태/빈결과/초기화/페이지전환·필터 리셋/UUID 미표시·영수증번호일치/넘침0·pageerror0·실제콩API요청0 확인. 서버 격리DB에서26개주문·25개후원과 날짜 경계·소유권·잘못된 입력·와일드카드 확인. 최초 테스트의 전체버튼 가정/Date 비교/탈퇴테스트 계정 재사용을 수정 후 재검사. 증거 docs/audit/bean-history-filters-20261026.json.
- 쿠팡 공식 흐름·2025년 모바일 캡처를 조사해 참조. 현재 쿠팡 로그인UI 전체 실조작을 주장하지 않음. 실제PG/송금/운영배포 없음. 다음 배포는 API/프론트 모두 필요. 현재운영 front bean-wallet-ui-20261026 / API bean-vat-20261025 유지.

## 지갑 내역3종 목업 데이터 (2026-10-26, 운영 미배포)

- 충전 주문20건/콩 이동41건/보낸 후원28건을 새 bean-fixtures.ts에서 생성해 useMockBeans에1회 주입. 모카·지우·시온으로 연결하며 길고 여러 줄인 메시지·메시지 없음/여섯 주문 상태/다양한 수량·VAT 포함금액 포함. 공용 표시 컴포넌트와 실제 서비스/API/DB 변경 없음.
- 사용가능2,600/출금가능3,000 초기 잔액 유지. 완료충전4,000-일반후원1,500=일반2,500, 프로모션200-후원100=100으로 이력 대조. 받은일반3,000/프로모션50도 별도기록. 목록20개씩 페이지와 이후 신규충전/후원 추가 유지; 완료 주문 상세·대기 주문 이어가기 확인. 기존 목업 E2E의 상세 링크 선택만 최신항목으로 한정(예시 완료주문 다수로 변경됨).
- npm run check343개 통과. 최초 TS iterator(target ES5)오류를 forEach로 수정한 뒤 재검사. 브라우저 Chromium320/390/1280·WebKit390에서3목록/6상태·20/20/1 및20/8페이지·완료상세/대기결제/재조회 중복적립없음·가로넘침0·pageerror0·실제콩API 요청0 확인. 캡처 검수 및 초기 잔액/금액/ID유일성 별도 검사. 증거 docs/audit/bean-history-fixtures-20261026.json.
- 이번 변경은 로컬만 반영. 운영은 bean-wallet-ui-20261026로 이전 지갑UI 배포 상태 유지. 실제PG/송금/전체 금융E2E 재실행 없음, commit/push 없음. 다음: 요청 시 프론트 배포. 목업 전체 새로고침 초기화는 유지한다.

## 지갑·충전 완료·초록 CTA 운영 배포 (2026-10-26)

- 사용자 배포 지시로 프론트 bean-wallet-ui-20261026 반영. 지갑 제목·기본 펼침·한알 아이콘/초록4색 CTA/플러스 제거·2열3내역 진입/전용 페이지와 충전 완료/저장 주문 조회 개선 포함. 직전 운영 대비16실행파일 수정·3추가, mock/service/catalog 공용 유지.
- npm run check343개 및 linux/amd64 운영 빌드 통과. 새 이미지 Chromium390/1280에서 목업 충전→완료→지갑/주문 상세 및 전용내역3개 확인. 운영 Chromium320/390/1280·WebKit390에서 같은 흐름과 실제 지갑5경로 비로그인 보호 확인, 최종pageerror0. 캡처 직접 검수.22HTTPS·실행소스613파일SHA·한알PNG SHA·6컨테이너 restart0/OOMfalse 확인.
- 검증 harness 보완: 시작직후 readiness 미대기, 최적화CSS의0%/100%생략, 숨긴radio 직접클릭을 각각 서버대기/동등값 비교/보이는라벨 클릭으로 수정. WebKit 빠른 연속탐색 중 login/signup prefetch 취소는 페이지별networkidle 대기 후 전수 재실행해0 확인. 제품 코드 추가 변경 없음.
- API/worker bean-vat-20261025 유지; admin/DB/proxy 포함 나머지5컨테이너 ID·runtime.env·21migration·금융건수·20%/7일정책·가입/실판매/실출금gate 불변. 집IP SSH지속허용 유지. 복구 /opt/crefans-backup-bean-wallet-ui-20261026(front bean-vat-20261025).
- 증거 docs/audit/bean-wallet-ui-deployment-20261026.json, 재현 .local/bean-wallet-ui-deploy-20261026. 현재 이미지/소스/로그 보존, Docker 이미지로 재생성 가능한 과거 전송압축본3개(1.56GB)만 정리. 신규 전송은576,699,405바이트 privateSSH 직송 후 원격압축 삭제. 로컬 검수용 컨테이너 종료.
- 실제PG·송금·운영 로그인 계정의 금융 변경·물리iPhone 검증 미실행. 이전7개 격리DB/공급사대역검사와 이번 검증을 구분. commit/push 없음. 아래 미배포 표기는 과거시점이며 현재 지갑/완료 UI 배포 완료. 다음: 운영 피드백 대응.

## 콩 충전 버튼 초록 다색 그라데이션 (2026-10-26, 운영 미배포)

- 후속 색상 지정에 따라 풀빛 초록→그린→에메랄드→청록의4색으로 변경. 그림자/키보드 포커스도 초록. 한알 콩·흰 글씨·플러스 없음·60px·공용 목업/서비스/카탈로그 유지.
- 로컬3010 Chromium390/1280·WebKit390 표시/이미지/가로넘침/충전 이동/pageerror0 확인. 기본·hover 색상 지점 대비 최소4.65. 증거 docs/audit/bean-charge-green-blend-20261026.json. CSS만 변경해 금융검사 재실행 없음.
- 운영 배포/commit/push 없음. 기존 지갑/충전 완료 화면과 함께 배포 요청 대기; 직전 색상 검증은 당시 기록이다.

## 콩 충전 버튼 다색 그라데이션 (2026-10-26, 운영 미배포)

- 사용자 후속 요청으로 초록 CTA를 보라·자주·분홍·코랄 4색으로 변경했다. 구형 components/post/Post.tsx·components/layout/MainLayout.tsx의 보라→분홍 그라데이션을 참고하되 흰 글씨 가독성에 맞게 명도를 조정. 한 알 콩/플러스 없음/60px/동일 충전 경로와 공용 UI 유지.
- 로컬3010 Chromium390/1280·WebKit390에서4색·흰 글씨·한알 이미지·플러스 없음·60px·가로넘침 없음·충전 이동·pageerror0 확인. 캡처 검수. 색상 지점 대비 계산은 기본/hover 모두4.5 이상; 초기 hover1.04의 코랄 대비4.41을 확인해1.02로 낮췄다. 증거 docs/audit/bean-charge-multicolor-20261026.json.
- CSS만 변경. 직전 단위검사4개 결과는 당시 기록이며 이번에는 브라우저 표시/이동을 재검증했다. 금융 로직/API/PG·운영 배포/commit/push 변경 없음. 기존 지갑/완료 화면과 함께 배포 요청 대기.

## 콩 충전 버튼 초록색 적용 (2026-10-26, 운영 미배포)

- 공용 BeanChargeLink를 초록 그라데이션·초록 그림자/키보드 포커스 테두리로 변경하고 플러스 아이콘을 제거했다. 한 알 콩 이미지·흰 글씨·60px 버튼·충전 경로 유지. 목업/서비스/카탈로그에 같은 컴포넌트 적용.
- 기존 지갑 UI 단위검사4개 통과. 로컬3010 Chromium390/1280·WebKit390에서 초록 배경/흰 글씨·플러스 없음/이미지 정상·60px 높이·가로넘침 없음·충전 화면 이동·pageerror0 확인. PC/모바일 캡처 직접 검수. 증거 docs/audit/bean-charge-green-20261026.json.
- 색상/아이콘만 변경하여 금융 E2E·실PG 검증은 반복하지 않았다. 기존 미커밋 보존, commit/push·운영 배포 없음. 직전 지갑/충전 완료 화면과 함께 요청 시 배포 대기.

## 지갑 첫 화면·전용 내역 페이지 (2026-10-26)

- 제목을 지갑으로 변경하고 목업/서비스 metadata·카탈로그도 일치시켰다. 공용 BeanWalletPages.tsx: 잔액2종+36px 한 알 콩 아이콘(기존 soft3d-v2/10.png 재사용),60px 파랑/보라 그라데이션 충전 CTA, 한 행 최대2개의 충전 주문/콩 이동 내역/보낸 후원 박스 링크. 반복 애니메이션 대신 정적 그라데이션 선택. 콩 세부 내역은 기본 펼침이며 접기 가능; 공용 요약의 스튜디오에도 반영된다.
- /preview 및 /service의 beans/charges, beans/history, beans/tips 전용 화면을 추가했다. 최근 충전20건(기존 API 한계 명시), 상태·저장금액·재결제/재조회/완료 상세; 이동·보낸후원20개 페이지 이동, 사유/메시지/일시·긴 크리에이터명 공용 CreatorName 표시. 각 화면 공용 뒤로가기/로그인·기능 가드 유지. mock/live/디자인 카탈로그에서 같은 UI를 사용하며 일반/빈/로딩/오류/버튼 비활성을 등록했다.
- 보낸 후원 API 실패 시 이전 데이터를 비우고 오류를 표시하며 재조회 가능하게 보정. 목업 모델은 충전 완료 이동 기록·후원 상대 이름과 페이지 단위를 제공한다. 원장/후원/출금 계산·API/DB·운영 환경 변경 없음. 실제 충전 금액은 기존 저장값 사용.
- 최종 npm run check 343개 통과. 첫 신규 UI검사1실패는 툴팁 이미지까지 포함해 단일 img를 찾은 테스트 범위 문제를 콩 이미지로 한정해 수정. Playwright7시나리오 PASS; 최초 PC1실패는 페이지 이동 전 지갑 프로모션100콩을 클릭한 harness 경쟁을 충전 제목 대기로 수정했다. 마지막 CreatorName 재사용 후 관련 목업2시나리오/전체343검사를 다시 통과. 격리 DB·PG/은행 대역이며 실결제/실송금 아님.
- Chromium320/390/1280·WebKit390에서 기본 펼침/접기,3개 박스2열,60px충전버튼,그라데이션/한알PNG,3개 전용경로와 뒤로가기,가로넘침0/깨진이미지0/pageerror0 확인. PC/모바일 지갑 상하단 및 충전주문·후원 화면 직접 검수. 증거 docs/audit/bean-wallet-pages-20261026.json, 재현 .local/bean-wallet-pages-20261026/.
- 현재 로컬 반영 완료, 이번 요청에는 운영 배포를 수행하지 않았다. 직전 콩 완료 화면과 함께 배포 대기이며 운영은 bean-vat-20261025 유지. 다음: 요청 시 프론트 운영 배포. 기존 dirty 작업 보존/commit·push 없음. 실기기와 실제 PG 검증은 미실행. AGENTS의 공유 UI/증거 규약 유지, 문서 의미 검토 후 계약·해시 재기록.

## 콩 충전 완료 화면 (2026-10-26)

- 공용 BeanPaymentResultPage 신설: 기존 콩 이미지, 충전 수량·VAT 포함 저장 결제 금액·주문번호, 지갑/탐색 CTA. mock/live/디자인 카탈로그 같은 UI, 카탈로그에 완료/로딩/미확정/중단/실패 상태 등록. `/preview/beans/success` 직접 미리보기와 목업 충전 후 주문별 이동 연결.
- 실제 결과는 서버 소유자 주문을 먼저 조회하고 paid만 완료 표시. 콜백 결제키는 URL에서 제거하고 pending/processing만 기존 승인 경로 이용, 새로고침은 저장된 주문 조회로 복원. 기존 가격 주문 금액 유지·연속 확인 중복 호출 방지·지갑 갱신 실패와 승인 성공 분리. API/DB/금융 정책 변경 없음.
- `npm run check` 339검사 통과. 첫 실행3실패는 신규 receipt 검사에서 React 텍스트 노드 분할을 문자열 결합으로 검사하지 않은 부분과 기존 Provider 테스트2개의 navigation 대역 누락으로 수정. 최종 재검사 종료0. Playwright6시나리오 통과(격리 DB·PG/은행 대역): 목업 충전→완료→지갑/후원, 실제 승인·새로고침·잔액 단일 반영, 승인 전 직접 접근·금액 변조·타인 주문 거부, 기존 출금/PIN 회귀.
- Chromium320/390/1280·WebKit390 로컬 브라우저4조합의 수량/가격·48px버튼·이미지 정상/가로넘침0/pageerror0 확인, 모바일/PC 캡처 직접 검수. 증거 `docs/audit/bean-completion-20261026.json`, 로그·캡처 `.local/bean-completion-20261026/`. 토스 공식 성공 콜백/승인 분리 근거를 docs/service-api-binding에 기록.
- 현재 로컬 구현·검증 완료. 운영은 직전 bean-vat-20261025이며 이번 변경은 미배포. 실제 PG 결제와 물리 iPhone 검수는 하지 않았다. 다음 작업은 요청 시 운영 프론트 배포. 기존 미커밋 변경 보존, commit/push 없음. 목업 전체 새로고침 시 주문이 사라지는 기존 메모리 모델 한계 유지; 실제 주문 복원은 검증했다.

## 콩 충전 VAT포함 가격·30/50이미지 교환 운영 배포 (2026-10-25)

- 사용자 지시: 배수표기 제거,30콩=꼬치·50콩=지퍼백으로 교환. 공용 BeanChargePage의9개 카드와 접근성 이름에 VAT 포함 가격 표시,1콩 충전110원으로10% 인상. 목업 주문/요약과 실제 서버 신규 주문이 일치한다. 공개 PNG 재생성 없이 기존 원본 재사용.
- bean-pricing.ts에 프론트 공통 충전 단가/툴팁 안내, 서버 beanPolicy.chargeKrwPerBean=110. 후원·출금 가치100원/20%/최소1000콩은 보존. 기존 주문의 저장된 amount를 재시도/PG창/승인에서 그대로 사용하며 이전 주문 재산정·DB migration 없음.
- 프론트329검사/서버30검사 및 Playwright4시나리오 통과. 새가격·구가격 금액변조 거부/중복충전 방지·기존 주문 snapshot·후원·PIN/출금 지급을 격리DB와 공급사 대역으로 검증했다. 로컬/운영 각각 Chromium360/390/767/1280·WebKit390에서9이미지/9가격/VAT라벨/배수0·키보드/선택/목업충전·비로그인 가드·넘침없음,pageerror0,캡처 직접검수.
- bean-vat-20261025 프론트/API/worker 운영 반영,amd642빌드·동결소스/운영실행806파일SHA 일치,14HTTPS·9이미지SHA·6컨테이너정상·새worker heartbeat failures={} 확인. DB/admin/proxy ID·21migration·금융건수·20%/7일정책·비공개설정(이미지/APP_RELEASE 제외) 불변. 집IP SSH 유지.
- 증거 docs/audit/bean-vat-deployment-20261025.json, 재현 .local/bean-vat-deploy-20261025. Toss공식 세금/결제창문서 확인; 가격정책 구현과 세무분류/실제PG승인은 구분,판매/지급gate유지. 실결제/메일/커밋 없음. 용량확보는 과거 생성 전송압축본8개만 삭제,소스/로그/현재복구이미지 보존. 복구 /opt/crefans-backup-bean-vat-20261025(front bean-icons-v7/API bean-wallet). 문서 의미검토 후 docs:record/check:docs. 다음: 운영 화면 피드백 대응.

## 콩 최신 시안 v7 공용 화면·운영 배포 (2026-10-25)

- 사용자 운영배포 요청에 따라 BeanChargePage 경로를 최신9종으로 연결:10흩어진콩·30지퍼백(v6),50꼬치·300바구니·5000나무상자(v5),100컵·500종이상자·1000비단보따리·10000택배트럭(v7).50만 공용 ×10 표시.500/1000은 이전 반대 수량 이미지의 바이트동일 복사이며 수량/가격·결제 로직은 그대로다.
- 레이어·타입·328검사, linux/amd64 빌드 통과. 직전 운영 대비 실행코드1개 변경·PNG7개 추가·삭제0; 동결610파일/운영실행609파일 SHA일치. PNG9개의 알파/규격·운영 바이트 일치, 로컬/운영 각 Chromium360/390/767/1280·WebKit390에서9가격/선택/미선택차단·50배수만·넘침없음·비로그인 가드 통과,pageerror0. PC/모바일 캡처 직접검수.
- 운영 프론트 crefans-front:bean-icons-v7-20261025.14 HTTPS응답 정상,6컨테이너 running/restart0/OOMfalse,API/worker/admin/DB/proxy5개 ID와 runtime.env 보존.21migration/금융건수·수수료20%/7일보류·실판매/송금 gate 불변. 집IP SSH규칙 유지. 복구 /opt/crefans-backup-bean-icons-v7-20261025 및 이전 bean-soft3d-20261025.
- 증거 docs/audit/bean-icons-v7-deployment-20261025.json, 재현 .local/bean-icons-v7-deploy-20261025. 최초 브라우저 검사에서 로그인 문단을 heading으로 찾던 harness만 수정 후 전체 재실행. 로컬 API연결 불가는 로컬 범위 한계로 기록, 운영 API별도 확인. 실제 PG·지급/메일·실기기 시험/커밋 없음. 문서 의미 검토 후 docs:record/check:docs. 아래 v6로컬/v7시안만 기록은 과거 시점이며 이번 배포로 대체된다. 다음: 운영 화면 피드백 대응.

## 콩 컵·택배 트럭 및500/1000교환 v7 시안 (2026-10-25)

- 사용자 시안 요청으로100콩=크림/민트 컵(큰콩4개),10000콩=콩 심벌 택배 트럭을 기본 image_gen 각각1회 생성. 기존500보따리→1000,기존1000종이박스→500으로 바이트동일 복사. public/brand/beans/soft3d-v7/{100,500,1000,10000}.png. 컵/트럭 투명PNG1254px,RGBA알파0~255/원본SHA 확인.
- 전체9종 시안은10/30(v6),50/300/5000(v5),새4종(v7) 조합.100의×10 제거·50만×10 유지. docs/design/bean-soft3d-v7.preview.html/.png와 generation.json에 정확한프롬프트·참조/생성원본/매핑/해시 저장. Chromium930/390에서18이미지로드,9가격/라벨,50배수만,80px크기,넘침/오류없음 검사,큰비교판/모바일80px 직접확인.
- 이번 요청은 시안만: 공용 BeanChargePage는 이전v6해시동일,운영은bean-soft3d-20261025(v5)유지.제품검사/배포/실금융/커밋 없음. 증거 docs/audit/bean-soft3d-v7-20261025.json, 재현 .local/bean-soft3d-v7-20261025. AGENTS 유지, 문서검토 후 docs:record/check:docs. 다음: 사용자 시안 피드백/선택 후 요청 범위에서 공용UI 경로와×10 조건 반영.

## 콩10/30/100 모티프 수정 v6 (2026-10-25, 로컬 적용)

- 최신 요청:10콩은 흩어진 콩,30콩은 지퍼백,100콩은 이전10콩의5개꼬치2개×10. 기본 image_gen 개별2회로10/30의5개 콩을 간결하게 제작,100은 public/brand/beans/soft3d-v5/10.png를 바이트 동일 복사. 새 public/brand/beans/soft3d-v6/{10,30,100}.png.5개는 복잡함을 줄인 상품 상징이며 실제 수량은 카드 라벨/가격 기준.
- 공용 BeanChargePage의 해당3개만 v6 경로,30의×10 제거;50/100만 기존 공용 CSS×10 유지. 나머지6이미지/모든 수량·가격·주문/결제/재시도 동작 불변. 정확한 프롬프트·참조/생성원본·SHA/알파는 docs/design/bean-soft3d-v6.generation.json. 내장 도구 사용, CLI 미사용.
- npm run check의 레이어/타입·328테스트 통과. Chromium390/1280 및 WebKit390에서9이미지로드/가격·이미지선택·선택전 제출비활성·50/100배수글꼴동일·30배수없음·가로넘침없음 확인,3캡처 직접 검토,pageerror0. 새3PNG1254px·RGBA알파0~255 및 원본복사 SHA 검증. docs/design/bean-soft3d-v6.preview.png는 실제 로컬 모바일 그리드 캡처.
- 증거 docs/audit/bean-soft3d-v6-20261025.json, 재현 .local/bean-soft3d-v6-20261025. AGENTS 기존규약 유지. 제품 공유UI는 로컬 적용, 운영은 bean-soft3d-20261025 유지이며 이번 요청에서 배포하지 않음. 실PG/외부발송/커밋 없음. 문서 대조 후 docs:record/check:docs. 다음: 사용자 시안 피드백 또는 운영배포 요청 대응.

## 선택한 명함 A안·작은 Pretendard 적용 v4 (2026-10-25)

- 사용자가 위쪽 A안을 선택하고 더 작은 글씨·많이 쓰는 글꼴을 요청. A의 상단 로고/회사명과 하단 이름/연락처 배치를 유지하고 Pretendard1.3.9 Regular/Medium으로 교체. 이름16.5→12pt, 연락처8.5→7.5pt, 웹주소8→7.5pt, 회사명7.6→7pt, CEO7.5→6.8pt. 이름 자간1.15→0.5pt 및 CEO 간격도 축소. 원본 로고 크기·제공 연락처는 유지.
- Pretendard 공식 저장소 README/라이선스 확인, 버전고정 원본 woff2와 OFL 라이선스를 HTML에 포함. 산출물 output/design/crefans-business-card/crefans-business-card-front-v4.html/.png/.pdf 및 front-v4-specification.json. 이전 시안 보존.
- DOM 필드·로고·경계, 실제 custom font(Pretendard), PDF1페이지90×50mm·연락처 추출/글꼴내장 확인, PNG/최종 Poppler180dpi PDF 렌더 검수 통과. 증거 docs/audit/business-card-front-pretendard-20261025.json, 재현 .local/business-card-front-v4-20261025. RGB 시안, 실물 인쇄/CMYK 미검증. 제품/운영/커밋 변경 없음. AGENTS 유지, 문서검토 후 docs:record/check:docs. 다음: 앞면 피드백 또는 뒷면 요청 대응.

## 명함 앞면 서체·배치 재설계 v3 (2026-10-25)

- 사용자 서체 불만에 따라 앞면을 새로 구성. A는 SUIT Medium 이름16.5pt/Regular 연락처8.5pt와 상단 브랜드·하단 정보2열, B는 마루 부리 Regular 이름17pt와 SUIT 연락처의 대안. 기존 로고 SVG·연락처는 유지하고 이름 굵기/자간·정보 묶음을 조정. A를 권장, 사용자 최종 선택 전 상태.
- MOO 미니멀 명함 원문, Sun SUIT 공식 사이트·현재 sun-typeface 저장소, 네이버 글꼴모음·라이선스 재확인. 공식 배포 파일을 내려받아 HTML에 원본 글꼴·라이선스를 함께 포함. 구 SUIT 경로 대신 현행 sun-typeface 경로를 사용했고 마루 부리는 네이버 공식 ZIP 사용. 출처·파일해시·적용 판단은 output/design/crefans-business-card/front-v3-specification.json.
- 산출물: 같은 폴더 crefans-business-card-front-v3-a/b.html/.png/.pdf 및 comparison.html/.png. PDF 스킬 시작마커, DOM 제공정보·로고 로드·요소 경계, Chromium 실제 custom font(시스템대체 없음), PDF 각1페이지90×50mm·연락처 추출·글꼴 내장 검증 통과. 비교 PNG와 두 최종 PDF Poppler180dpi 렌더 직접 확인. RGB 시안이며 실물 인쇄·CMYK 색교정은 미진행.
- 증거 docs/audit/business-card-front-typography-20261025.json, 재현 .local/business-card-front-v3-20261025. AGENTS 기존 규약 유지, 이전 시안 보존. 제품·운영 변경/배포/커밋 없음. PROGRESS 변경을 검토 후 docs:record/check:docs 수행. 다음: 사용자 시안 선택·조정 요청에 따라 앞면 확정.

## 실제 명함 사례 웹조사·앞면 v2 재디자인 (2026-10-25)

- 사용자 요청으로 MOO의 minimal-business-cards 글(2022-07-01, Fos&Co. 포함)과 Jukebox Print의 typography-first 사례집(2026-01-23 갱신)을 웹검색·원문 확인했다. 인앱 브라우저에서 Fos&Co.·Hugh McCarthy·Animis 사진을 직접 열어 확인. 두 인쇄업체가 소개한 사례이며 모든 디자인의 원제작자가 해당 인쇄업체라고 주장하지 않는다. 원문/날짜·관찰과 적용 판단은 output/design/crefans-business-card/front-v2-research.json.
- 앞면만 새2열 그리드로 제작. 왼쪽 원본 SVG 로고·회사명·도메인, 오른쪽 이름16pt·CEO와 M/E 연락정보8.4pt. 여백7mm·흰바탕·남색 텍스트·로고의 청보라 라벨. 직접 관찰한 정보 블록/정렬·크기 위계를 크레팬스에 맞춰 독립 구성했으며 타사 그림이나 사진은 복제하지 않았다. 기존 앞뒷면 시안/뒷면은 보존했다.
- 산출물 output/design/crefans-business-card/crefans-business-card-front-v2.html/.png/.pdf. PDF 스킬 시작마커 실행, 1페이지90×50mm·벡터 로고/Type3 글리프 확인. DOM 제공정보 일치/로고로드/모든 요소 카드내부, PDF 연락처 추출(공백정규화)·실제규격 및 최종 Poppler180dpi 렌더 육안검토 통과. RGB 시안이며 인쇄소 색교정 미실행.
- 증거 docs/audit/business-card-front-research-20261025.json, 재현 .local/business-card-front-v2-20261025. 기존 AGENTS 유지·제품/운영/외부발송 불변·제품검사/배포/커밋 없음. 문서 검토 후 docs:record/check:docs. 다음: 사용자 앞면 피드백 후 필요시 후면 톤 조정/인쇄소 규격 대응.

## CEO 양면 명함 디자인 (2026-10-25)

- 사용자가 제공한 이름·CEO·회사명·전화·이메일로 크레팬스 양면 명함을 제작했다. 전화는 구분 하이픈만 추가, 추가 정보는 브랜드 도메인 crefans.com. 기존 public/brand/crefans-logo.svg와 inverse.svg를 그대로 재사용해 정확한 로고·타이포그래피를 유지했다. 흰 앞면의 연락처/이름·얇은 분홍/보라/파랑 그라데이션, 짙은남색 뒷면의 흰 로고·확대 심벌 구성. 새 로고 생성/이미지젠은 필요 없어 수행하지 않았다.
- 산출물 output/design/crefans-business-card: self-contained HTML, 앞/뒤/양면 PNG 시안, 90×50mm 양면2페이지 PDF, 3mm 재단여유의96×56mm/TrimBox90×50mm PDF, design-specification.json. PDF 스킬 적용·시작 마커 실행. 원본 SVG와 Type3 벡터 글리프 내장, RGB 시안이며 인쇄소 CMYK/실물색교정은 미진행.
- DOM에서 제공 정보와 이미지 로드 확인, PDF2종×2페이지에서 실제크기/TrimBox·연락정보 텍스트(추출기 공백정규화)·독립 글리프 검사. 최종 PDF4페이지를 Poppler180dpi 렌더해 모두 직접 확인. 증거 docs/audit/business-card-design-20261025.json, 재현 스크립트 .local/business-card-20261025. 연락처 원문은 요청 산출물에만 두고 감사기록에는 재기재하지 않았다.
- 기존 AGENTS/제품코드·API·운영은 불변, 제품 단위/E2E 재시험/배포·발송·커밋 없음. 문서 검토 후 docs:record/check:docs 수행. 다음: 사용자 시안 피드백 반영 또는 인쇄소 규격에 맞춘 색상 교정. 운영 프론트는 bean-soft3d-20261025 유지.

## 소프트3D 콩9종·배수 글자 통일 및 운영 배포 (2026-10-25)

- 30/50/100콩 이미지의 기존 ×10 글자만 기본 image_gen으로 제거하고 공용 CSS 텍스트로 표시했다. 세 곳 모두 ×와 숫자를 한 span에 같은 글꼴·굵기700·줄높이1·우하단 위치로 적용, 모바일14px/PC16px. PNG 콩 개수3/5/10·꼬치 유지 여부는 직접 검수했다. 정확한 프롬프트/원본/해시: docs/design/bean-soft3d-series-v5.generation.json.
- 공용 BeanChargePage의9카드를 public/brand/beans/soft3d-v5로 전환. 10=5개꼬치2개,30=3개×10,50=5개×10,100=10개×10,300소쿠리,500비단,1000종이,5000나무,10000금상자. 나머지6개는 v4 바이트 동일 복사. /preview와/service 동일 표시, 수량/가격·주문재시도/중복차단 API 로직 보존. 과거 시안은 이력으로 보존.
- front 레이어/타입·328검사 및 linux/amd64 빌드 통과. 운영 기준 대비 실행코드2개만 변경·이전 파일 삭제0,신규 콩 PNG39개(이전 미배포 v2~v4와 최종v5 포함). 동결603파일·이미지/운영 실행602파일 SHA 일치, 운영v5 PNG9개 SHA 일치.
- 로컬/운영 각각 Chromium360/390/767/1280·WebKit390에서9이미지/9가격·배수3개의 계산된 글꼴/크기/위치 동일·이미지클릭/키보드·선택 전 제출차단·3열/가로넘침없음·목업30콩 충전/잔액·실제 비로그인 가드7검사 통과. 로컬·운영 PC/모바일 캡처 직접 확인,pageerror0. 물리 iPhone/실 PG 시험은 아님.
- 운영 프론트 crefans-front:bean-soft3d-20261025 배포. API/worker는 bean-wallet-20261025 유지, 나머지5컨테이너 ID·runtime.env 바이트 동일.14 HTTPS경로/6컨테이너 정상·restart0/OOMfalse,21migration/금융건수·20%/7일보류·worker failures={} 불변. 집IP SSH 지속허용 보존. 복구: bean-clay-20261025와 /opt/crefans-backup-bean-soft3d-20261025.
- 증거 docs/audit/bean-soft3d-deployment-20261025.json, 원본 .local/bean-soft3d-deploy-20261025. Mac 용량 확보는 생성된 과거 전송압축본3개 약1.56GB만 삭제, 소스/로그/캡처/DB 보존. 새 압축본은 SSH 직접전송·해시검증/적재 후 생성 원격본만 삭제. 실금융/메일·가입/실판매 gate 변경·커밋/푸시 없음. 아래 미적용 문구는 과거 시점이며 최신 적용 상태는 본 항목이 우선한다. 다음: 운영 화면 피드백 대응.

## 50콩5개×10 확정·v4전체9종 시안 완성 (2026-10-25, 운영 미적용)

- 사용자가50콩=5개꼬치×10 권장안에 ‘응’으로확정. 기본image_gen1회로기존5개꼬치에×10을추가한실제투명PNG 제작·5개/1꼬치/×10육안확인,PNG/알파0~255/원본복사SHA검증. 정확한프롬프트·원본은 docs/design/bean-skewer-v4-fifty.generation.json.
- 전체9종선택을완성했다:10=5개꼬치2개,30=3개×10,50=5개×10,100=10개×10,300소쿠리,500비단,1000종이,5000나무,10000금상자. public/brand/beans/soft3d-v4/{수량}.png,4소량은v4개별생성·나머지5개는검증된v3복사.은색없음,9개서로다른SHA·새복사원본일치·처음4개수산술일치 확인.관찰개수는수동검수이며자동객체인식아님.
- docs/design/bean-soft3d-series-v4.selection.json과 .preview.html/.preview.png로최종비교판생성. Chromium9카드/36이미지·9라벨/은색0·80/112px정확크기·PC/390가로넘침없음/오류0 확인,9종/80px캡처직접검토.검은×10은밝은배경용이며어두운배경문자가독성완료를주장하지않는다.
- 증거 docs/audit/bean-series-v4-complete-20261025.json,원본 .local/bean-series-v4-complete-20261025.이전50확인대기/v4부분완료기록은그시점의이력이며이제해소됨.현재디자인선택은완전v4지만공유충전UI/운영은여전히clay-v1·bean-clay-20261025,실금융/API/정책/메일/배포/커밋없음.제품코드불변으로단위/E2E재실행없음;문서검사별도.다음:요청시v4로공용충전카드경로교체/시각검수·운영배포.기존AGENTS/스킬규약유지.

## 소량 꼬치·×10 수정3종/50콩 수량 확인 대기 (2026-10-25)

- 최신 요청에 따라10콩=5개꼬치2개(실제10개),30콩=3개꼬치1개+×10,100콩=10개꼬치1개+×10을 기본image_gen 개별3회+100개수보정1회로 제작했다. 이 명시요청은 해당모티프에 한해 이전10개이상금지를 대체한다. 규칙적인꼬치/간격은 유지.100초기이미지9개는 편집해10개로 보정,원본보존.
- 50콩의 ‘10개꼬치×10’은100콩과같아 비동기질문으로5개×10 권장안 또는 요청그대로를 확인중이다. 답변 전50이미지는 생성하지 않았으며 임의수정/선택확정하지 않는다. 전체v4완료가 아니고,기존v3의 나머지구성도 변경하지 않았다.
- public/brand/beans/soft3d-v4/{10,30,100}.png 저장,정확한프롬프트3+보정·참조·PNG/알파/해시·관찰개수는 docs/design/bean-skewer-v4.generation.json. 꼬치별개수·×10을 직접검토,원본복사SHA/PNG/알파0~255확인. 정적HTML/비교캡처 bean-skewer-v4.preview.html/.png,80/112px정확크기·9이미지로드·390가로넘침없음/오류0 확인. 작은크기의개수판독 사용자시험은 아님.
- 증거 docs/audit/bean-skewer-v4-20261025.json,원본 .local/bean-skewer-v4-20261025. UI/운영은clay-v1·bean-clay-20261025 유지,상품수량/가격·결제/API/금융/외부발송·배포/커밋 없음. 제품검사 재실행 없음;문서검사별도. 다음:50콩 답변받아해당이미지 제작 후 v3의300/500/1000종이/5000나무/10000금색과9종비교판 통합. AGENTS/스킬규약 유지.

## 콩 시안1천=종이박스·5천=나무상자 재배치 (2026-10-25)

- 사용자 지시로 현재 소프트3D 선택본에서 은색상자를 제외,1000콩은 기존 종이상자 대안·5000콩은 기존1000나무상자로 바꿨다. 나머지7수량 유지. 종이상자가 기본에 포함되어 대안은2꼬치묶음1개만 남긴다. 새로운 그림 생성/픽셀편집 없이 검수된 PNG를 재사용했다.
- 현재 선택 public/brand/beans/soft3d-v3/{수량}.png9개+alternatives/double-skewer.png. 이전v2/은색은 과거 시안·증거로 보존하며 현재 선택에는 포함하지 않는다. docs/design/bean-soft3d-series-v3.selection.json에 원본/새경로/해시 기록. 원본SHA10개일치·RGBA알파0~255·은색SHA선택0 확인.
- v3.preview.html/.preview.png/.alternatives.png 갱신,Chromium에서9카드/1대안·1000종이박스/5000나무상자라벨·은색라벨0·40이미지로드·80/112px·PC/390가로넘침없음/오류0 확인,최종9종판 직접검토. 증거 docs/audit/bean-soft3d-remap-20261025.json,원본 .local/bean-soft3d-remap-20261025.
- UI/운영은 기존clay-v1/bean-clay-20261025 유지,상품금액/API·금융·외부발송·배포/커밋 없음. 제품코드 불변으로 단위/E2E 재실행 불필요;문서검사 별도. 다음: 요청시 현재v3선택으로 공유충전카드 적용·검수·배포. 기존AGENTS/진행로그 규약 유지.

## 콩10~10000 소프트3D 개별에셋9종·대안2종 (2026-10-25, 제작 완료·운영 미적용)

- 사용자 요청으로 기본 image_gen 개별11회(최대3개 병행)와 꼬치개수 보정1회,총12회로 실제 투명 PNG를 제작했다. 기본 매핑:10=1개,30=2개,50=3개,100=5개꼬치,300=나무소쿠리,500=비단보따리,1000=나무보물상자,5000=은색보물상자,10000=금색보물상자. 열린용기 안은3~5개, 다량무더기/쏟아짐 금지. 이는 이미지 선택안이며 상품수량/가격/API 정책은 변경하지 않았다.
- public/brand/beans/soft3d-v2/{수량}.png9장, alternatives/paper-box.png·double-skewer.png2장 저장. 종이상자는500대안,2꼬치×3콩=총6개는300대안. 기본 관찰개수1/2/3/5/5/5/4/5/5, 대안5/6. 나무상자프롬프트5→실제4는 사용자3~5범위 충족. 최초 꼬치4개는 별도 편집으로5개 수정, 원본 보존. 개수는 수동 육안검토이며 자동객체인식 아님.
- 정확한11프롬프트+보정·레퍼런스/출력경로/SHA/PNG정보는 docs/design/bean-soft3d-series-v2.generation.json.11개 원본복사SHA 일치·서로다른해시11·RGBA알파0~255·9수량누락0 확인. 최초 Pillow.verify를 알파읽기 후 호출한 검사절차 오류는 분리open/verify로 고쳤고 이미지 픽셀은 수정하지 않았다.
- 개별 PNG를 그대로 참조하는 비교 HTML·브라우저 캡처를 docs/design/bean-soft3d-series-v2.preview.html/.preview.png/.alternatives.png로 제작했다(상품UI 아님). Chromium에서9기본/2대안라벨·44이미지로드·80/112px정확치·PC/390가로넘침없음/오류0 확인. 두크기/밝고어두운배경·최종비교판 직접 검토. 원본이미지 리사이즈/합성편집이 아니라 HTML표시의 캡처다.
- 증거 docs/audit/bean-soft3d-series-20261025.json, 원본 .local/bean-soft3d-series-20261025. UI/운영은 여전히 clay-v1·bean-clay-20261025, 배포/실금융/메일/프로모션/커밋 없음. 제품코드 불변으로 단위/결제E2E 재실행 없음. 문서검사 별도. 다음: 사용자 시리즈/대안 선택 후 공용 충전카드의에셋경로 교체/시각검수·요청시 배포. 기존AGENTS/스킬규약 유지.

## 꼬치·소쿠리 추가/열린 용기8종 소프트3D 시안 (2026-10-25)

- 최신 사용자 요청이 이전 닫힌용기 규칙을 대체한다. 콩1/2/3개·꼬치·나무소쿠리·열린보따리·열린종이상자·열린나무보물상자8종2×4 비교보드로 재구성. 용기 내용물은 큼직한콩3~5개만 보이는 방향, 실제 상품 수량/가격 매핑은 미지정이다.
- 기본 image_gen으로 이전6종 보드 참조 편집1회, 최초 보따리에2개만 보이는 문제를 국소편집1회로3개 수정했다. 최종 육안개수:상단1/2/3·꼬치3,소쿠리4·보따리3·종이상자4·보물상자4. 프롬프트의 보물상자5개 목표와는 다르나 사용자3~5범위 만족, 자동 객체인식검사가 아닌 직접관찰이다.8라벨·열린형태/재질·성긴구성 확인.
- 최종 docs/design/bean-soft3d-open-eight-v1.png, 최초 -initial.png 보존. 정확한2프롬프트·레퍼런스/원본/해상도/SHA는 동명.generation.json, 증거 docs/audit/bean-soft3d-open-eight-20261025.json. PNG원본복사SHA/규격 검증 통과, 사용자에게 이미지 제시.
- 단일 흰배경 비교보드로 개별투명에셋·모바일80/PC112px·공유UI 적용은 아직 아니다. 운영 bean-clay-20261025 유지, 배포/금융/외부발송/커밋 없음. 제품코드 불변으로 단위/E2E 재실행 없음; 문서검사 별도. 다음: 사용자 디자인 선택 후 수량매핑·개별에셋·공유카드 적용검수. 기존 AGENTS/스킬규약 유지.

## 콩1·2·3개/보따리/종이상자/나무보물상자6종 시안 (2026-10-25)

- 사용자 지정6모티프를 기존 소프트3D 보드 참조로 기본 image_gen1회 생성,2×3 비교보드로 제시. 상단 콩1/2/3개, 하단 매듭 보따리·테이프 종이상자·둥근뚜껑 나무보물상자. 모든 용기는 닫힘·무더기/쏟아짐 없음, 민트/크림에 나무색 추가. 실제 충전수량/가격 대응은 지정하지 않았다.
- 최종 docs/design/bean-soft3d-six-v1.png, 정확한프롬프트/참조·원본·SHA는 동명.generation.json.6라벨/개체수/재료 구별을 직접 검토,PNG규격/해상도·원본복사SHA 확인. 증거 docs/audit/bean-soft3d-six-20261025.json.
- 단일 비교보드이며 개별투명에셋·카드검수·UI/운영배포 미수행. 기존 시안 보존·운영 bean-clay-20261025 유지,금융/외부발송/커밋 없음. 제품검사 재실행 불필요,문서검사 별도. 다음: 사용자 선택 후 수량별 매핑과 개별에셋/공유UI 적용 진행. 기존 AGENTS/스킬규약 유지.

## 콩 소프트3D 비교 보드 추가 (2026-10-25, 시안 제시·운영 미적용)

- 사용자 요청으로 기존 플랫 보드의9수량/구성/민트·크림/여백을 유지하며 기본 image_gen style-transfer1회로 소프트3D 대안1장을 생성했다. 콩1/2/3개·닫힌주머니/선물상자1개, 매끈한 둥근볼륨·부드러운음영. 무더기/쏟아짐/직물·실사주름·촘촘한장식은 배제했다. 플랫과 소프트3D 최종 채택은 사용자 피드백 대기다.
- docs/design/bean-soft3d-sheet-v1.png, 정확한프롬프트/레퍼런스·원본/SHA는 같은이름.generation.json.9라벨·개체수·닫힌용기·스타일을 직접 검토, PNG규격/해상도·원본복사SHA 일치 확인. 증거 docs/audit/bean-soft3d-preview-20261025.json.
- 비교보드1장으로 개별투명9종/80·112px카드검수는 아직 아니다. 기존 플랫/클레이 원본 보존, UI·운영배포·금융·외부발송·커밋 없음. 운영은 bean-clay-20261025 유지. 이미지 작업이라 제품검사 재실행 없음; 문서/manifest 검토 후 docs:record/check:docs 갱신. 공통 AGENTS/스킬규약 유지.
- 다음: 선택된 방향의 개별운영에셋 제작·공유카드 적용 검수. 승인 전 기존 운영이미지를 교체하지 않는다.

## 콩 플랫9종 비교 보드 시안 (2026-10-25, 사용자 제시·운영 미적용)

- 사용자 ‘응 보여줘’에 따라 기본 image_gen 스킬로9수량3×3 비교 보드1장을 생성했다. 콩1/2/3개, 닫힌주머니1개, 선물상자1개와 단순 리본/별만 표시. 민트/크림·큰 여백·수량 라벨, 무더기/쏟아짐/다수개체 없음. 첫 보드의 잔음영을 줄이는 style-transfer1회 후 최종 보드를 사용자에게 표시했다.
- docs/design/bean-flat-sheet-v1.png가 최종, -initial.png는 첫 시안 보존. 정확한2프롬프트·레퍼런스·원본경로/해시는 bean-flat-sheet-v1.generation.json. PNG규격/해상도·원본과복사본SHA 일치와9라벨/1~3개체·닫힌용기·여백을 직접 확인했다. 픽셀 전체가 균일한 벡터라고 주장하지 않는다.
- 증거 docs/audit/bean-flat-preview-20261025.json. 흰 배경의 비교 보드이며9개 투명 개별 운영에셋은 아직 제작하지 않았다. 표시/UI/운영·금융/외부발송/커밋 변경 없음, 운영은 bean-clay-20261025 유지. 제품코드 불변으로 단위/E2E 재실행 없음.
- 다음: 사용자 디자인 피드백 후 개별 투명9종을 제작하고 모바일80px/PC112px·공유 충전카드 적용을 검수한다. 공통 AGENTS의 스택/PROGRESS·공유UI·이미지/검증 규약 유지, 문서/manifest 검토 후 docs:record/check:docs 갱신.

## 콩 플랫 재설계 공식 사례 조사 (2026-10-25, 조사 완료·제작/배포 전)

- 사용자 피드백: 운영 클레이가 징그럽고 밀집되어 보임. 완전 플랫/아기자기함/많은 콩 무더기 금지를 새 디자인 방향으로 채택. 먼저 팬트리·게임 재화 공식 자료를 조사했다. 기존 운영은 bean-clay-20261025 유지, 이번에는 생성/UI/금융/배포 변경 없음.
- 공식 Duolingo 도형/실루엣/여백 설명·NN/G/Google 간결한 아이콘 원칙, 실제 Roblox 상점의 동일 심볼+9수량/가격 중심을 확인했다. 팬트리는 웹 리더 로그인/로컬403으로 현행 충전 미확인, Supercell도 공개 프로모션만 확인. 업계가 플랫만 쓴다거나 팬트리 충전 화면을 직접 봤다고 주장하지 않는다.
- 권장: 콩 개체는 최대3개, 큰 수량은 닫힌 주머니/선물상자1개·콩문양/리본/작은별로 표현. 질감/광택/실사 홈·주름/쏟아지는 무더기 금지, 민트/크림2D와 충분한 여백. 구체적인 최대개수/색은 사용자 요구에 맞춘 제안이며 공인 표준이 아니다. 정확한 수량/가격은 기존 텍스트로 유지한다.
- 다음: 대표 플랫 시안을 실제80/112px로 비교한 뒤9수량 시리즈/공유 충전카드 적용을 진행. 이번 요청은 먼저 조사이므로 아직 이미지 생성/적용/운영 배포하지 않았다. 별도 로그인/결제/외부 발송/커밋 없음.
- 증거 docs/audit/bean-flat-research-20261025.json(공식6출처·확인시각·방법·한계·파일SHA), 원본 .local/bean-flat-research-20261025. docs/design-system.md에 재사용할 설계 근거 기록, 관련 manifest 검토 후 docs:record/check:docs. 제품 코드 불변이라 단위/금융/E2E 재실행은 하지 않았다. AGENTS의 공유UI·조사/증거·PROGRESS 우선 규약을 그대로 유지한다.

## 클레이 콩 충전 카드 적용·운영 배포 (2026-10-25)

- 승인한 클레이 시리즈를 공용 BeanChargePage의9개 충전 카드에 적용했다. 수량별 투명 PNG·수량/가격을 함께 표시하고 장식 이미지 alt는 빈 값, 선택/키보드 조작은 기존 Radio를 유지했다. 모바일80px·PC112px 이미지와3열 카드,1콩100원·주문 재사용/중복차단 로직 보존. public의1콩은 기본 에셋으로 제공하며 충전 옵션에는 추가하지 않았다.
- 지갑의 개별 노란 목업 안내 제거도 함께 반영. 공용 preview 상단 띠는 유지하며 /preview와/service는 같은 표시 컴포넌트를 쓴다. 운영 기준 대비3실행파일 변경·10이미지 추가만 확인했다.
- front 레이어/타입·328단위검사, linux/amd64 빌드 통과. 소스564개 동결·이미지/운영 실행563파일 SHA 일치, 이미지10개 운영 바이트 SHA 일치. 로컬 및 운영 각각 Chromium360/390/767/1280·WebKit390에서9이미지/9가격·이미지클릭/키보드·선택전 제출차단·3열/가로넘침없음·목업충전/잔액·지갑안내제거와 실제 비로그인 가드7검사 통과. PC/모바일 캡처 직접 확인, 수집 pageerror0.
- 운영 프론트 crefans-front:bean-clay-20261025로 교체. API/worker/admin/DB/proxy5개 ID 보존, .env FRONTEND_IMAGE만 변경·runtime.env 바이트 동일.14 HTTPS경로/6컨테이너 running·restart0/OOMfalse,21migration/금융건수/20%·7일보류정책·배치 failures={} 유지. SSH 집IP 지속 허용 보존. 복구 이미지 bean-wallet-20261025·설정 /opt/crefans-backup-bean-clay-20261025.
- Mac 용량 확보는 과거 생성한 전송압축본6개(약3.13GB)만 삭제했으며 소스·로그/캡처·Docker 복구이미지·DB볼륨 보존. 새 압축본532,715,646바이트는 SSH로 직접 전송,검증/적재 후 원격 생성본만 삭제했다.
- 증거 docs/audit/bean-clay-deployment-20261025.json, 원본 front .local/bean-clay-deploy-20261025. 실PG/송금·후원·프로모션·메일 시험발송/물리iPhone 검수는 수행하지 않았다. 가입·실판매/은행/광고메일 차단 유지, 기존 미커밋 보존·커밋/푸시 없음. 아래 미배포 문구는 각 제작 시점 기록이며 현재 적용/배포는 본 항목이 우선한다. 다음: 사용자 화면 피드백 대응.

## 클레이 콩 전체 수량 이미지 제작 (2026-10-25, 제작 완료·운영 미배포)

- 사용자 선택②클레이로1/10/30/50/100/300/500/1000/5000/10000콩 총10종을 준비했다. 기존1콩은 승인 원본 그대로 재사용, 나머지9종은 같은 로컬 이미지를 편집 대상/스타일 기준으로 기본 image_gen에서 개별 생성했다(3개 병행). 원본/이전 시안 보존.
- public/brand/beans/clay-v1/{수량}.png 저장. 작은 수량은 콩 모음,100/300/500은1/2/3개 크림 주머니,1000은상자,5000은보물상자,10000은큰상자+주머니로 차등 표현. 콩 수는 상징적이며 이미지 안 숫자/문자 없음. 모두 투명 PNG, 스타일/구성 직접 검토 및10종 누락0·알파0~255·서로다른해시10개·1콩 원본SHA 일치 검증 완료.
- 정확한 프롬프트9개/기존1개·원본경로·해시/크기·기본 도구/레퍼런스는 docs/design/bean-clay-series-v1.generation.json. 증거 docs/audit/bean-clay-series-20261025.json, 계획 .local/bean-clay-series-20261025/plan.json.
- 이미지 제작만 수행, 아직 충전 카드 UI에 적용하지 않았고 운영 배포/금융/외부 발송·커밋 없음. 이전 지갑 개별 목업 안내 제거도 운영 미배포다. 다음: 요청 시 전체 이미지 충전 카드 적용·소형 표시 검수 후 안내 제거와 함께 프론트 배포.

## 1콩 추가 스타일4종 비교 시안 (2026-10-25, 운영 미배포)

- 사용자 요청으로 기본 image_gen에서 각각 독립 생성4회:①플랫(flat),②클레이(clay),③라인 스티커(sticker),④픽셀(pixel). 모두 단일 초록 콩·크림색 홈·투명 배경으로 콘셉트를 맞추고 스타일을 비교할 수 있게 했다. 기존 광택 시안은 보존, 현재 총5종이다. 수량별10~10000콩 이미지를 만든 것은 아니다.
- docs/design/bean-one-{flat,clay,sticker,pixel}-v1.png에 비파괴 복사, 각 .generation.json과 bean-style-variants-v1.generation.json에 정확한 프롬프트/기본도구·원본/경로·SHA 저장.4개 그림 직접 검토·PNG알파0~255/서로 다른 해시4개 검사 통과.
- 증거 docs/audit/bean-style-variants-20261025.json. UI적용/배포·제품 로직/금융/외부 발송·커밋 없음. 이전 지갑 목업 안내 제거도 여전히 운영 미배포다. 다음: 사용자 스타일 선택 후 수량별 시리즈/충전 카드 적용.

## 1콩 이미지 시안·지갑 중복 목업 안내 제거 (2026-10-25, 운영 미배포)

- 기본 image_gen으로1콩 단일 시안만 생성했다. 초록 콩1개·크림색 홈·둥근 음영 스타일/투명 배경, 글자/얼굴/추가 물체 없음. docs/design/bean-one-v1.png에 원본을 비파괴 복사했고 정확한 프롬프트·생성방식·SHA/알파 검사는 동명의 .generation.json에 저장했다. 충전 카드에 아직 적용하지 않았고 수량별 시리즈는 생성하지 않았다.
- 지갑 안 노란 목업 지갑입니다 안내를 제거했다. 상단 공용 목업 페이지입니다 띠는 유지한다. 로컬3010 모바일 브라우저에서 해당 안내 미존재·공통 띠·두 잔액 요약 유지를 확인했다. 수정은 해당 JSX조건1개 제거뿐이다.
- 증거 docs/audit/bean-icon-draft-20261025.json, 로컬 캡처/검사 .local/bean-icon-draft-20261025. 단일 콩 구성 직접 확인·PNG알파 검증(시스템 Python의 Pillow 미설치는 번들 Python으로 검사해 해결, 이미지 편집 없음). 실금융/외부 발송·운영 배포/커밋 없음. 다음: 사용자 시안 피드백 후 수량별 이미지/충전 화면 적용, 요청 시 안내 제거와 함께 프론트 배포.

## 지갑·충전·잔액 계층 운영 배포 (2026-10-25)

- 사용자 배포 지시로 앞선 지갑 툴팁/모바일 커버 내지갑·9수량3열 전용충전·사용가능/출금가능 주요2지표/접힌 계층과 서버 응답 확장을 모두 bean-wallet-20261025에 반영했다. API/worker 및 프론트만 교체, 독립 콘솔·DB·프록시 컨테이너 ID 보존. 목업/서비스 공유 유지.
- server196/front553 실행파일 SHA와2이미지 linux/amd64/전체RootFS 일치. 컨텍스트 server199/front554 작업본 해시 불변, 변경은 beans.service와 요청UI/라우터·타입/목업 및2컴포넌트 추가다. build2개 통과 후712,538,906바이트를 개인 SSH로 직접 전송해 SHA 검증/적재했다. Mac에 큰 압축본을 만들지 않았고 적재 후 생성한 원격 압축본만 삭제했다.
- .env의 API_IMAGE/FRONTEND_IMAGE, runtime.env의 APP_RELEASE만 변경. /opt/crefans-backup-bean-wallet-20261025에 비공개 설정 백업, 복구 이미지는 API/front beans-20261025. DB migration없음,21개 체크섬·수수료20%/보류7일 version2·금융 주문/충전/후원/출금 건수 불변. 집IP SSH 지속 허용 보존.
- 운영 HTTPS14개(정상200/인증필수401), 브라우저14개(360/390/767/1280 잔액/계층·목업충전, 스튜디오 목업예약20%견적,390/1280 프로필 진입/툴팁·9가격, 실제충전 비로그인 차단) 통과. 모바일 지갑/충전/프로필 캡처 직접 확인. 6컨테이너 restart0/OOMfalse, 새 worker 시작 이후 heartbeat failures={} 확인. 실제PG·후원·프로모션·송금/메일/별도봇 시험 발송 없음.
- 신규 실제 지갑 필드의 인증 운영 호출은 미실행이며, 격리DB/공급사 대역29검사·프론트328검사와 실제 운영 소스/가드 검사를 구분한다. 가입 signupReady=false/빈 초대 명단, email-only/beta/live콩판매false/실출금false/광고메일false 유지.
- 증거 front docs/audit/bean-wallet-deployment-20261025.json, 원본 server .local/bean-wallet-deploy-20261025. 두 리포 feat/bean-support 누적미커밋 보존·커밋/푸시 없음. 아래 미배포 로그는 이전 시점 기록이며 현재 배포 상태는 이 로그가 우선한다. 다음: 사용자 화면 확인·버그 대응.

## 콩 잔액 주요 지표·세부 계층 (2026-10-25, 운영 미배포)

- 지갑/스튜디오 공용 BeanBalanceSummary에서 사용 가능한 콩·출금 가능한 콩 두 지표만 크게 표시한다. 일반/프로모션·출금조건충족 일반후원·사용보류/출금제외 후원/받은프로모션/출금처리중은 기존 AccordionItem의 기본 접힘 안 계층 리스트다. 총합과 하위 분류가 혼동되지 않게 출금 제외 그룹을 별도로 명시한다.
- 서버 wallet 응답에 spendableBreakdown과 withdrawableBeans를 추가했다. 사용가용은 미동결 구매/프로모션 lot group 합, 출금가용은 스튜디오/견적의 기존 eligible(live/실입금/보류완료/미동결 일반후원) 재사용. raw 원장잔액을 가용액으로 표시하지 않으며 누락값은 미확인으로 표시한다. API 경로/DB/출금 정책·최소액/수수료/PIN/은행 검증은 변경 없다.
- 서버 build+격리DB/PG·은행 대역 콩/원장/Swagger29검사 통과(동결 구매 제외·입금 전0/후1100·보류/동결0·예약1000 후가용100). front 레이어356파일·타입·328검사 통과(신규 요약3개 포함). 로컬3010 브라우저9개:360/390/767/1280 요약/계층/목업충전 반영8개+스튜디오 예약·20%견적1개. 모바일/PC 캡처 확인.
- 처음 브라우저의 region 다중일치 locator를 명시 패널로 수정했고, 펼침 중 캡처는 애니메이션 최종 높이를 기다려 다시 생성했다. 증거 docs/audit/bean-balance-hierarchy-20261025.json, 원본 양 리포 .local/bean-balance-hierarchy-20261025. 실금융/외부발송·운영배포·커밋 없음.
- 다음: 요청 시 서버 추가 응답과 직전 충전/지갑 UI를 함께 배포. 운영 신규 필드 미반영 상태에서 합계를 임의 추정하지 않는다. 기존 가입/실금융 차단·외부 준비 미완료는 유지한다.

## 콩 충전 전용 페이지 (2026-10-25, 운영 미배포)

- /preview/beans/charge와 /service/beans/charge를 공용 BeanChargePage로 추가했다. 옛 ChargeModal의 수량·가격 카드/선택 요약 구도만 참고하고 현재 블루 토큰·기존 Radio/InfoTooltip을 재사용한다. 10/30/50,100/300/500,1000/5000/10000콩3열, 현재1콩100원 유지. 구형110원 상품표·PG 훅은 호출하지 않는다.
- 지갑의 입력 충전 폼을 전용 페이지로 옮기고 충전 진입 버튼을 제공한다. 후원 레이어 충전도 새 페이지로 연결, 기존 success/fail 결과 경로와 미완료 주문 결제/processing 재조회는 보존했다. 선택 전 제출 차단·진행중 중복 무시·주문 생성 후 수량 잠금/같은 주문 재시도. mock 주문도 지갑 내역에서 보이게 했다.
- npm run check의 레이어355파일/타입/325검사(신규 충전4개 포함) 통과. 로컬3010 브라우저11개(360/390/767/1280 각9가격/3열·선택 가드/목업충전/잔액·내역, 후원진입·실페이지 비로그인·기존 결과/미정의 경로404화면)와 키보드 라디오 이동·초점 표시 통과. 모바일/PC 캡처 직접 확인. 첫 locator 다중일치와 Next 스트리밍404의 HTTP200 검사 가정을 고친 재검사이며 로그 보존.
- 카탈로그46화면·문서/자동계약 갱신. e2e/beans.spec.ts 목업 충전 진입을 새 경로로 바꿨지만 실제 DB/공급사 E2E 전체는 재실행하지 않았다. 증거 docs/audit/bean-charge-page-20261025.json, 원본 .local/bean-charge-page-20261025. 기존 dev 서버 사용·실금융/외부 발송/운영배포·커밋 없음.
- 다음: 사용자 확인 후 요청 시 직전 지갑 툴팁/모바일 프로필 버튼 변경과 함께 프론트 운영 배포. 기존 법률/초대·live PG/은행 차단 조건은 유지한다.

## 콩 지갑 툴팁·모바일 내 프로필 진입 (2026-10-25, 운영 미배포)

- 콩 지갑의 상시 단위 설명을 제목 옆 기존 InfoTooltip으로 이동했다. 내용은 1콩=100원·프로모션콩 우선 사용 그대로다. 공용 BeanWalletPage로 preview/service 동시 적용, 충전·후원·출금 API 변경 없음.
- 모바일(<=767px) 내 프로필 배경 왼쪽 위에 내 지갑, 오른쪽 위에 설정을 배치했다. 양쪽44px 이상 클릭영역, 기존 기능 활성화 조건·basePath를 유지한다. PC 기존 지갑 링크·설정 위치 보존, 모바일에서 중복 링크 미노출.
- 타입 검사·354파일 레이어 검사 및 계정 기존12개 통과. 로컬3010 브라우저8개(360/390/767/1280 각각 지갑이동·툴팁 열기/닫기·화면 이탈 없음) 통과, 모바일 캡처 직접 확인. 기존 dev 서버 사용, 별도 금융 실행/운영 배포·커밋 없음.
- 증거 docs/audit/bean-wallet-ui-20261025.json, 원본 .local/bean-wallet-ui-20261025. 다음: 사용자 확인 후 요청 시 프론트 배포. 기존 가입/실금융 차단·외부 준비 미완료는 이전 기록과 동일하다.

## 잔여 미배포 대조·PASS 보류 설정 반영 (2026-10-25)

- 전체 실행 입력801개(server197/front547/admin57)를 이전 배포 문맥과 대조하여 누락·차이0건, 운영 DB21개 migration checksum과 활성 인프라4개 SHA 일치를 확인했다. 베타 정책·광고 동의/철회·안내/FAQ·콩 상품 및 공유 UI/독립 콘솔 코드는 이미 beans-20261025에 반영되어 있었다. 앱 코드·이미지를 불필요하게 재배포하지 않았다.
- 빠져 있던 운영 SIGNUP_IDENTITY_MODE=email-only를 추가하고 API/worker만 재생성했다. 설정 원본을 /opt/crefans-backup-release-completeness-20261025에 비공개 백업하고 다른 runtime 값·이미지 설정 바이트 보존을 검사했다. 첫 시도의 백업 권한·따옴표 사전검사 실패는 변경 전에 중지됐고 수정 후 성공했다. SSH 지속 허용 규칙은 유지했다.
- 운영 HTTP16개, 브라우저8개(기존 콩6개와390/1280 실제 가입 화면 PASS 미노출·연령 확인·약관 차단2개), 서버196/프론트551 실행 파일 SHA·3이미지 전체 RootFS, 6컨테이너 restart0/OOMfalse 및 배치 failures={}를 재검사했다. DB/프록시 ID 유지, 실제 원장 균형·회사1억·정책 version2 수수료20%/보류7일 확인. 캡처 직접 확인.
- 가입은 빈 초대 명단·signupReady=false로 아직 닫혀 있다. 실결제·은행출금·광고메일 비활성화 유지. 이메일 연령 체크를 본인/성인인증으로 간주하지 않는다. 실제 금융·프로모션·메일·별도봇 테스트 발송 없음. 실PG 승인/은행 bridge·실제 개인정보 처리 사실/시행일·초대 명단 및 부하/복원 검수는 남아 있다.
- 증거: front docs/audit/release-completeness-20261025.json, 원본 server .local/release-completeness-20261025. 문서에 남아 있던 PASS 미적용·DB정책/결제migration 미적용 현재 설명을 갱신했다. 과거 실행 기록은 당시 상태로 보존한다. 세 리포 feat/bean-support의 누적 미커밋 보존, 커밋/푸시 없음.

## 콩 기능 운영 테스트 배포 (2026-10-25)

- 사용자 운영배포 지시로 API/worker·팬 프론트·독립 콘솔을 beans-20261025로 반영했다. 콩 지갑/충전·후원·스튜디오·콘솔 진입과 기존 목업 링크 유지. beta.crefans.com/preview/beans, /preview/studio/beans, /service/beans, admin.crefans.com/console/beans. 실제 서비스/콘솔은 기존 로그인·역할 가드를 유지한다.
- 운영 백업 /opt/crefans-backup-beans-20261025에 설정·단일 트랜잭션 MySQL dump/SHA를600/700으로 보존. migration17→21(베타/광고claim/콩원장/콩상품4개), 회사초기1억/발행대조-1억·genesis1회·증감0 확인. 승인 정책 DB version2=20%/보류7일(기존 version1=20%/0일). 기존 주문·출금0건, 테스트 자금을 실제 매출/자본금으로 기록하지 않는다.
- 운영 BETA_MODE=true/BEAN_LEDGER_ENABLED=true, BEAN_LIVE_PAYMENTS_APPROVED=false/BANK_PAYOUTS_ENABLED=false/MARKETING_MAIL_ENABLED=false, test_ck/test_sk와 CREFANS_E2E=false를 확인. 다른 비밀값/설정 보존. 가입 법률/초대 gate는 해제하지 않았고 실제 PG·PASS/은행 연결 완료/가입 개방으로 보고하지 않는다.
- local검증728소스 일치와3개linux/amd64 이미지 빌드, private SSH archive739,548,464바이트/SHA 대조. 운영 서버196/프론트551파일 SHA와3이미지 RootFS/아키텍처/릴리스 일치. HTTP16개(정상200/인증필수401), 실제 운영 브라우저6개(390/1280 목업충전·프로필후원·최소1000콩/20%견적·실지갑/콘솔로그인보호) 통과. 변경 전 새 지갑 미존재 대조 검사 통과. 실제 DB 원장재계산·21migration·배치heartbeat failures={}·6컨테이너 restart0/OOM false, DB/proxy ID 유지.
- 준비 중 Mac 디스크 부족으로 압축 실패·로컬 Docker 응답 중단 발생: 불완전 압축본/명시한 오래된 생성물·비활성 테스트 캐시만 정리하고 볼륨 초기화 없이 복구, 직접 SSH 스트리밍으로 전환했다. 운영 디스크97%→70%(15GB여유), 현재/직전복구이미지·소스/증거·DB/미디어볼륨 보존. 임시 패키징의 middleware 누락도 최종 rebuild 전 수정·이미지/실행파일 해시로 검증했다.
- 배포 초기에 sudo가 이미지 환경 덮어쓰기를 제거해 migration이 구버전으로 실행됨을 발견했다. bash stdin/compose interactive 소비 문제도 확인해 명시적 sudo env·--interactive=false로21migration이미지를 실행,4개실적용/재시작/원장·배치정상까지 재검사했다. 초기 오류 이력을 삭제하지 않는다. HTTP200만으로 DB완료를 선언하지 않는다. OCI index와runtime ID 차이는 전체RootFS레이어로 확인한다. 로그인 안내는 heading이 아닌 기존텍스트여서 브라우저locator를 수정하고 재검사했다.
- 복구: API/worker post-views-20261025, frontend gallery-close-soft-20261025, admin creator-verification-20261024와 백업설정으로 앱4개만 복구한다. 추가 DB테이블·원장·정책감사이력은 보존한다. down/볼륨삭제/seed/DB reset 금지. 집IP SSH 지속규칙 유지. 커밋/푸시 없음, 누적미커밋보존.
- 증거 front docs/audit/bean-deployment-20261025.json, 원본 server .local/bean-deploy-20261025. 다음은 사용자 실제화면 확인·버그수정이며 실PG 업종승인·법정환급/충전동의·은행연동/실입금·실출금 및 운영 부하/복원 검수는 별도다. 이번 배포검사에서 실제 사용자 충전/후원/프로모션/출금·메일·별도봇테스트 발송은 수행하지 않았다.

## 콩 상품 전체 연결·배포 준비 (2026-10-25, 운영 미배포)

- 팬 지갑/충전·결과/보낸 후원, 프로필·게시물·갤러리의 후원 레이어, 스튜디오 받은 후원·출금/PIN·내역, 독립 관리자 콩 지표·프로모션 지급·원주문 실입금 대사·출금 승인/사유 반려·개인지갑 출처 추적을 연결했다. BeanContext/BeanPages는 preview/service 공유, 기존 목업 URL 유지. 새 카탈로그 /preview/beans와 /preview/studio/beans, 실제 /service/beans 및 /service/studio/beans.
- 원장4+상품8모델/추가 migration2개·123 API(콩19개, Swagger 유저66/스튜디오42/콘솔34·공통 중복)·45화면. 기존 멤버십 원화 매출과 콩 충전/후원/확정 출금수수료를 합산하지 않으며 test/live/promotion을 구분한다. 회사초기1억·일반/프로모션 출처·프로모션 우선·구매잔액/프로모션 출금불가·받은일반콩1000콩 총액10만원부터/출금시20%를 적용했다.
- 회사 지갑 선행 잠금·원장/lot/예약·outbox 원자 저장, 요청키/내용 충돌·자기후원/타인주문·금액 검증, PG 승인 응답 유실/DB 실패 재조회, 신뢰하지 않는 웹훅 재조회 신호, 입금/7일 보류·PIN6자리/5회30초·2분 수량/계좌버전 인증, 은행 불확실 예약 유지·확정 반려 반환, 지급시 콩전량 회사복귀·수수료1회, 출처 취소 동결·미지급 보류·잔액/미완료건 탈퇴 차단을 구현했다. 신규 실제 출금 직전 PG 원결제 재조회 실패도 거부한다.
- 서버 build 및 실제 격리 MySQL/공급사 대역·금융/정기결제/베타/원장/Swagger86개, 프론트 레이어/타입321개, 콘솔 타입5개와 두 프론트의 배포용 빌드 통과. 새 콩4개+가입1개 및 기존 구독/환불/카드복구/유료미디어/베타18개 브라우저 검사 통과. 콘솔 브라우저11개도 통과하여 고유 브라우저 총34개를 확인했다. 캡처는 각 리포 .local/bean-product-20261025/screens에 보관한다.
- 초기 실패와 수정: 공유 AccountPages/BeanPages 순환 import 분리, 회사지갑 선행 잠금으로 동시 지갑생성 충돌 제거, 대역 결제검증 필드/제어 주입 수정, 목업 링크 이동으로 상태 보존, 동결잔액을 제외한 경합 테스트 준비, 관리자 strict locator 범위·nullable/DTO 타입 보완. 오래된 결제 수명주기 검사가 개발 DB의 미적용 열에서 실패하여 해당 테스트도 격리 E2E DB·정책 백업/복원으로 전환했다. 신규7일 환불 snapshot과 과거 계약 보존, 미입금 환불예약·수요일 검사 기대를 현행 계약으로 수정하고 재검사했다. 운영/개발 DB migration·환경 수정·실결제/송금/메일/봇 발송은 하지 않았다.
- feature BEAN_LEDGER_ENABLED/live 판매 BEAN_LIVE_PAYMENTS_APPROVED 기본false, actual 환경 미활성화. beta 은행송금 차단과 테스트콩 실제출금 금지를 유지한다. 실제 PG 충전/후원/환금성 업종 승인·판매약관/충전동의·법정 환급/유효기간·일한도, 은행/계좌검증 bridge·실입금 대사/실송금, 운영 migration/배포·부하/장애복구 검수는 남아 있다. 이 조건 없이 실금융 개방 완료/출시 무결함을 주장하지 않는다.
- 증거: 프론트 docs/audit/bean-product-20261025.json, 의미/근거/배포 순서는 서버 docs/platform-api.md·docs/platform-implementation.md·infra/platform/README.md 및 별도 콘솔 README. 세 리포 feat/bean-support의 기존 누적 미커밋 보존, 커밋/푸시·운영배포 없음. 과거 아래의 상품 미연결/정책 답변대기 기록은 이 로그와 정책 확정 기록으로 대체한다.

## 콩 정책 확정·최소 출금10만원 (2026-10-25)

- 사용자가 권장3안을 수락: 프로모션콩 우선 사용, 프로모션콩 후원 가능/현금출금 불가, 본인 구매콩 출금 불가·후원받은 일반콩만 수익출금. 콩 최소 출금은 수수료 차감 전 신청액100,000원=1,000콩으로 해석·안내했다. 수수료20% 20,000원/실지급80,000원. 기존 멤버십 원화 출금 정책은 이번 콩 정책 변경에 자동 합치지 않는다.
- `server/src/platform/bean-policy.ts`에 정책을 모으고 `beanWithdrawalQuote`가 받은일반콩 계정/최소1,000콩을 검사한다. 999콩 거부,1,000콩/1,001콩 견적, 구매·프로모션·프로모션수익·예약/회사지갑 거부를 검사했다. 일반 가치계산 beanCashQuote는 최소 출금액과 분리한다.
- 상세 설계의 답변대기/최소액 미정 부분을 확정값으로 갱신했다. 상품 충전/후원/은행 API·UI·집계는 여전히 후속 구현이며 운영 배포/DB/외부 금융 변경은 없다. 다음: 확정 정책에 따라 충전주문/재고예약/출처lot→후원/프로모션 우선 소비→출금/은행→공용UI·스튜디오/콘솔·대사 순서. PG/법정환급 조건과 실금융 검증은 별도다.
- 증거: front `docs/audit/bean-policy-confirmed-20261025.json`. 이전 로그의 답변대기는 이 기록으로 해소한다. 기존 미커밋과 feat/bean-support 유지.

## 콩 후원 설계·원장 기반 (2026-10-25, 상품 기능 미연결)

- 사용자 요청:1콩100원·출금시20%·회사초기1억·일반/프로모션 구분·이동/사유이력·가입지갑. 세 리포 feat/bean-support로 기존 누적 미커밋을 보존하고 분기했다. 신규 기능을 dev로 초기화하지 않았다.
- 구형Wallet/Transfer는 신규platform 미연결·Cognito/Decimal 구조여서 신규 BeanWallet/Account/Movement/Entry로 격리했다. 내부 균형원장·멱등키/내용해시·지갑순 잠금/ReadCommitted·잔액부족/동결/발행대조 보호·회사1억 초기이력을 구현했다. 출금 원화20% 정수 견적 함수와 BEAN_LEDGER_ENABLED 기본false의 가입 지갑/5계정 생성을 연결했다.
- 상세 DB·화면·API·매출 중복방지·충전lot/출금예약·실패복구·작업순서/합격조건·공식근거는 server docs/platform-implementation.md의 콩 후원 확장 설계. 팬 지갑/충전/후원레이어, 스튜디오 후원/출금, 독립콘솔 지갑/수불/대사/매출 변경을 계획했다. 실제 화면/충전/후원/출금 API와 집계는 아직 미연결이다.
- **답변 대기:** 프로모션콩 현금화/회사부담, 구매자 자기충전잔액 출금 범위, 사용순서. 권장 묶음을 질문했으며 임의 채택하지 않는다. 후원 취소 UI 미제공과 법정 충전금 환급·오결제·차지백을 분리해야 한다. PG 충전/후원/환금성 계약 및 법적 분류 미확인. 출금 최소액 총액/실지급액 기준 등도 결정 필요.
- 새 migration은 격리 E2E DB만 적용, 운영/개발 DB·환경·배포·외부 발송/결제/지급 없음. 원장 코드에는 공개 API/기존 수익원 연결이 없어 기존 매출을 늘리지 않는다. 검증: 서버 build·Prisma validate, 원장4+OpenAPI11개와 실제 격리API/DB 가입 Chromium1개(지갑1/계정5) 통과. 증거 front docs/audit/bean-support-20261025.json. 다음: 답변 확정 후 충전주문/회사재고예약/출처lot→후원→출금예약/은행→공용UI/콘솔/3Swagger→기존구독회귀 순서.

## 확정 베타 정책 구현·검증 (2026-10-25, 운영 미배포)

- 사용자 선택7.C/10.C/13.B/16.C·나머지A를 구현했다. 베타 빈 초대명단 거부·일반 콘텐츠·테스트 키만 허용·실송금 차단, 신규 미사용7일 환불과 기존 계약 보존,24시간 간격 추가3회 갱신, 테스트→실과금 차단, PG 입금 대사/미확인잔액 제외·최소1만원·수요일 신규 지급(기처리 송금 확인은 매일)을 적용했다. 수수료/보류 원본은 기존 DB version/감사 경로이며 운영 선택값2000bps/7일 적용은 배포 단계에서 수행한다.
- 광고 선택 동의/철회 버전·이력, 최고 관리자 캠페인 대기열, 발송 직전 동의 재검사·경합 잠금, 무료 비로그인 수신거부, 처리결과/2년 확인, SMTP 결과불명·중단 발송 자동 재전송 금지를 구현했다. 필수 인증/거래 안내와 분리하며 광고 실제 발송은 하지 않았다. 목업/실서비스 공용 팬·크리에이터 이용안내2화면과 FAQ, 설정/출금/결제 정책 표시를 연결했다.
- 서버 build 및 정책·17계정 역할·금융·법률·OpenAPI46개, 프론트 레이어/타입·단위321개, 브라우저19개 고유 시나리오 통과. PC/모바일 안내 캡처 확인, 실제 격리 MySQL·SMTP/PG/PASS/은행 대역이다. 초기 Swagger 개수2건·5천원 출금 시나리오·스위치 접근성 이름 기대값을 새 계약에 맞춰 수정했다. 수신거부 HTML POST의 이중응답 오류는 실제 브라우저에서 발견하여 수정하고 서버 지속응답까지 재검사했다. 실패한 E2E의3명/2문서 등 해당 fixture만 추적해 정리했다.
- 새 migration2개는 전용 crefans_platform_e2e에만 적용했다. 개발/운영 DB migration·환경값 변경·배포·실외부발송·커밋/푸시는 없다. 두 리포 feat/beta-signup의 누적 미커밋 변경을 보존했다. 테스트 통과를 실서비스 개방/무결함 보장으로 보고하지 않는다.
- **개방 전 남음:** 초대 이메일·베타 시작일, 실제 탈퇴/항목별 보유·파기, AWS/Google/Telegram 계약·국가·보유기간, 사업자/PG·세무 사실 확인. 법률문서 effectiveAt=null/signupReady=false 유지. 광고 서명키/발송 활성화·실SMTP/DKIM, 실제 PG/은행·수요일 공휴일/마감은 별도 확인한다. 실제17명 동시 사용·운영 부하는 미검증이다.
- 최신 근거는 front `docs/audit/beta-policy-implementation-20261025.json`, 선택표/개방 조건은 front `docs/beta-role-test-plan.md`, 적용 절차는 server `docs/platform-api.md`의 확정 베타 정책 절이다. 문서 계약104 API(유저58/스튜디오37/콘솔28),43화면,19migration·60문서 검증과 잘못된 링크/누락/변경 탐지 대조 검사도 통과했다. 다음은 실제 처리 사실·초대명단 준비와 가입 시행본 확인 후 별도 운영 적용이다.

## 정책 결정 당시 기록 (2026-10-25, 아래 구현 대기는 상단 최신 로그로 대체)

- 사용자 답변: **7.C, 10.C, 13.B, 16.C, 나머지 A**. 초기17계정 초대·일반 콘텐츠·테스트 결제만·2주 베타, 판매자/중개 기본안 검토, 총20%에 PG비용/수수료VAT 포함, 미사용7일 전액환불(법정 권리 별도), 이용후 해지예약/개별환불, 실패후24시간 간격3회 추가, 보류7일·최소1만원·수요일 지급·초기 이체비 플랫폼 부담, 판매중단시 신규/갱신중단·기결제기간 제공, 테스트금융 분리·실과금 새 동의로 기록했다.
- Telegram은 IP/사건 식별자를 유지하되 실제 계약·국외이전 요건 확인, 고객지원 평일10~18시/2영업일 첫답변 목표, 팬/크리에이터 안내 각1페이지+공통FAQ, 광고메일은 베타부터 선택적 사전 동의·수신거부 절차를 갖춰 운영한다. 만19세 이상·약관 코드관리·미사용환불 별도 진입버튼 없음 유지.
- [확정 정책·미구현 항목](docs/beta-role-test-plan.md)과 [원문 선택·조사 기록](docs/audit/beta-policy-questionnaire-20261025.json)에16개 답을 보존했다. 환불 API의7일 기한, 정산 DB정책/실입금 대사/주별지급/최소액, 갱신 횟수·기한 경계, 광고 동의/수신거부/발송 제외 등은 후속 구현·검수 대상이다. 현재 제품 동작과 선택을 혼동하지 않는다.
- 조사 당시 운영 signupReady=false·시행일null. 초대 이메일, 시행/시작일, 보유·파기 실처리, AWS/Google/Telegram 실제 국외이전 사실, 신고·공개 사업자 정보 및 PG·세무 조건은 추가 확인한다. 일반 콘텐츠 베타 선택만으로 법률 게이트를 해제하지 않는다. 실청구/실출금 없음.
- 이번 범위는 정책/검수 문서 갱신이다. 질문 답안16개와 사람이 읽는 정책표의 일치 검사를 실행하고 문서 계약·참조·스냅샷을 검사한다. 제품 테스트·운영 설정·외부 발송·배포·커밋/푸시는 수행하지 않는다. 검증 결과는 front `.local/beta-policy-decisions-20261025/verification.json`에 기록한다. 다음: 확정 정책에 맞는 구현·실제 처리/공식 근거 확인 후 약관·개인정보처리방침·안내를 정리하고 검수한다.

## 갤러리 닫기 1번 시안 운영 배포 (2026-10-25)

- 선택한 은은한 원형을 공용 MediaOverlay에 반영: SVG36→24px, 버튼40→44px, 반투명 검정40% 원형/hover55%, 모바일 상단·오른쪽12px와 안전영역. 사진 단독 확대도 같은 스타일을 공유하며 전체 상세 패널의 밝은 배경/진한 아이콘 예외는 유지한다. 목업·실서비스 게시물과 프로필/배경 확대에 함께 적용한다.
- `crefans-front:gallery-close-soft-20261025` 운영 반영. 실제 운영535소스와 기준본을 대조한 후2파일만 변경했고 나머지533파일은 동일하다. 빌드/타입·레이어 검사 통과, 검수 이미지/운영 각각 Chromium320·390·1280/WebKit390의18상태 실측·색상/위치/클릭·Escape 검사 통과. 운영 변경 전 검사는24px 기대/실제36px로 실패하여 변경 탐지를 확인했다. PC/모바일 캡처 육안 확인. 단순 SVG/CSS 변경으로 전체 제품/금융 검사는 반복하지 않았다.
- 운영535파일 SHA 일치,6HTTPS200, frontend restart0/OOM없음, 다른5컨테이너ID·이미지 유지. 집SSH 지속 허용·기존 미커밋 보존, 커밋/푸시 없음. 롤백 `crefans-front:ui-batch-ready-20261025`, 환경 백업 `/opt/crefans-backup-gallery-close-soft-20261025`.
- [배포·검증 증거](docs/audit/gallery-close-soft-deployment-20261025.json), 원본 `.local/gallery-close-soft-20261025/`. 초기 준비 중 이전 소스의 .dockerignore 부재로 중단한 뒤 로컬 빌드 제외파일을 만들고535소스를 다시 대조했다. 물리 iPhone/기존 WebKit 포커스 복귀 미확인은 별도이며 이번 시각 수정으로 해결됐다고 주장하지 않는다. 다음: 사용자 운영 화면 확인. AGENTS의 공용 UI·PROGRESS·검증 규약 유지.

## 갤러리 닫기 버튼 비교 시안 (2026-10-25)

- 운영의36px 닫기 아이콘을 줄인3개 시안을 실제 목업 갤러리의 브라우저 표시만 변경하여 캡처했다. ①24px 반투명 원형(추천), ②24px 배경 없음, ③22px 밝은 둥근 사각형. 세 안 모두44×44px 터치 영역이며 Chromium390×844에서 아이콘/버튼 크기를 실측하고 비교 이미지의 잘림·표시를 육안 확인했다.
- 제안 전용으로 제품 소스·운영 배포 변경 없음. 원본/비교 HTML·PNG는 `.local/gallery-close-proposals-20261025/`, [측정·파일 지문](docs/audit/gallery-close-proposals-20261025.json). 기존 미커밋 보존. 다음: 사용자 선택 후 공용 MediaOverlay에 적용한다. 실제 기기/상호작용 전체 검증은 이번 시안 범위 밖이다.

## 공용 UI 일괄 운영 배포 완료 (2026-10-25)

- `crefans-front:ui-batch-ready-20261025`를 운영에 반영했다. 초기화 전 클릭 손실 방지를 위해 공통 본문을 초기화 완료까지 inert로 유지한다. 설정 텍스트 움직임의 오른쪽 스위치, 멤버십 안내/차단 사진, 상세 갤러리 진입·댓글쓰기 숨김·닫기36px, 피드 댓글 닫기, 알림 라이브칩 제거, 공통 뒤로가기 및 공유 레이어를 포함한다. 목업/실서비스 동일 표시 컴포넌트다. 카카오 앱 키 미설정으로 해당 선택지는 준비 중이며 실제 카카오 발송은 미검증이다.
- 운영 기준529파일에21수정·6추가, 최종535파일 SHA가 검수 이미지/운영과 일치한다. frontend만 교체했고 API/worker/DB/admin/proxy의 ID·이미지는 보존,6개HTTPS 경로200·frontend restart0/OOM없음. 집SSH 지속 허용 규칙은 그대로다. PASS보류 가입/초대·약관 gate 등 다른 로컬 정책 변경은 제외했다. 기존 미커밋 보존, 커밋/푸시 없음.
- 전체321단위·레이어/타입, 선택 이미지126관련 단위 통과(배포하지 않는 PASS보류 계약 시험1개 명시 제외). 최종 이미지77브라우저 통과·기기별 기존3조건 제외. 운영 최초75통과/2실패 후 관련4조건 재검·3회반복12건 통과로77개 고유 조건을 확인했다. 이동경로79건·알림4조건 각각 통과. 지연JS로 키보드·클릭을 막고 초기화 후 동작하는 회귀시험도 이미지/운영 각각8건 통과(기존2건 실패 재현). PC/모바일 캡처 육안 확인. 서비스 API 응답은 대역이며 실제 회원·결제·외부 공유 실행을 뜻하지 않는다.
- 통합 중 오래된 OptionalImage 대역2건을 수정했고, 새 게시물 미리보기의 UTC/한국 시간 차이로 발생한 React425/422를 재현한 뒤 Asia/Seoul 명시로 해결했다. 시간대 단위시험 및 JS유무/시간대4조건 확인. 운영 지연JS 회귀에서 초기클릭 손실도 확인하여 공용 본문 inert 보완 후 재배포했다. React18 inert 문자열 타입은 기존 StudioShell 패턴으로 정정했다. 문서 전환 프리패치 취소는 원본 오류와 구분해 기록했다. 문서 load/빈 font set의 ready 대기가 멈추는 자동화 현상은 UI 직접 검사와 검사 프로세스의 폰트 대기 제외로 검수했으며 실제 폰트/화면도 확인했다. 최종 운영의 카탈로그 준비시점 실패는 load 대기로 정정했고 PC 목업 댓글 입력1회 일시실패는 단독/반복 재검에서 재현되지 않았다. 해당 원인은 확정하지 않았으며 최초 실패를 보존했다. 상위 브라우저 원인·물리 iOS 검증을 완료로 주장하지 않는다.
- 운영 공간 확보를 위해 미사용 이전 프론트 이미지3개만 로컬 복구 아카이브SHA·사용 여부 확인 후 삭제했다. 현재/직전 이미지 및 다른 서비스 보존. 직전 롤백 `crefans-front:ui-batch-20261025`(초기화 보완 전), 최초 기준 `crefans-front:post-views-icon-20261025`, 환경 백업 `/opt/crefans-backup-ui-batch-ready-20261025`. [배포 검증 기록](docs/audit/ui-batch-deployment-20261025.json), 원본 `.local/ui-batch-deploy-20261025/`. 아래 각 로컬 작업 기록의 미배포 표시는 당시 상태이며 이번 범위는 이 기록으로 대체한다.
- 다음: 사용자 운영 화면 확인, 카카오 키/허용 도메인 연결 시 실제 공급자 공유 검증. 조회수 자동집계·기존 WebKit 갤러리 진입 버튼 포커스 복귀 미확인·물리기기 공유창은 이번 범위 밖의 기존 제한으로 남긴다. AGENTS의 공용UI·PROGRESS우선·검증증거 규약 유지.

## 설정 텍스트 움직임 스위치 (2026-10-25, 로컬 반영)

- 설정 페이지의 텍스트 움직임 버튼을 왼쪽 라벨·오른쪽 기존 Toggle로 교체했다. 공용 MarqueeMotionControl의 switch 변형을 사용하며 켜짐=움직임, 꺼짐=정지·줄바꿈이다. 목업·서비스의 SettingsPage를 공유하며 다른 화면의 버튼과 같은 localStorage 설정/변경 이벤트를 사용한다. 디자인시스템에도 동일 스위치를 추가했다.
- 합격 조건: PC·모바일 오른쪽 스위치 배치, 즉시 상태 동기화, 이동/새로고침 후 유지, 키보드 Space로 재활성화, 기존 동작 줄이기 및 전체 문자열 표시 보존. 관련 계정 단위12건·레이어·타입 통과, Chromium320/390/1280·WebKit390에서 브라우저12건 통과. 서비스 API/실계정 변경 없이 공용 컴포넌트와 목업·카탈로그에서 검증했다.
- 증거 [검증 기록](docs/audit/text-motion-switch-20261025.json), 원본 `.local/text-motion-switch-20261025/`, 기존 `e2e/marquee-text.spec.ts`를 갱신했다. 첫 모바일 전체 화면 캡처는 내부 스크롤 아래의 스위치를 담지 못해 스위치로 스크롤한 캡처로 해당4건을 재검사해 통과했고 PC·WebKit 모바일 화면을 육안 확인했다. 기존 미커밋·AGENTS 규약 보존, 커밋/푸시·운영 배포 없음. 앞선 배포 대기 작업/공유 레이어 미배포 상태 유지. 물리기기·운영 검증은 미실행.

## 멤버십 안내·차단 영역 이미지 표시 (2026-10-25, 로컬 반영)

- 공용 PostMembershipNotice의 차단 영역에는 가입 가능한 최저 등급 상품의 image를 배경으로 표시하고 밝기를40%로 낮춰 기존 잠금/문구/CTA를 유지한다. 안내 모달은 각 상품 카드 상단에16:9 멤버십 이미지를 표시한다. 상품 전용은 지정 상품만 대상, 판매 중단 상품은 제외한다. 게시물 원본·썸네일을 대체 이미지로 사용하지 않는다.
- 기존 OptionalImage 재사용으로 이미지 없음/실패는 기존 그라데이션 안내로 복귀하고 모달에도 빈 이미지 자리를 남기지 않는다. Plan.image는 기존 백엔드 service.plan DTO와 서비스 모델에서 이미 전달하므로 서버/API 변경은 필요하지 않았다. 디자인시스템 카탈로그도 해당 크리에이터의 멤버십을 주입하고 이미지 있음/없음/실패 상태를 추가했다. 피드·상세·목업·실서비스가 같은 컴포넌트를 쓴다.
- 레이어/타입·관련40단위, 최종 Chromium320/390/1280·WebKit390 브라우저12건 통과. 최저등급/상품전용/판매중단/이미지없음/404실패·기존가격/혜택/가입링크·가로넘침없음·비공개 게시물 이미지 요청0을 확인했다. WebKit 모바일 차단영역/모달과 PC모달 스크린샷 육안 확인. 최초8브라우저 통과 후 카탈로그 상태 추가에 따라12건 재실행. 서비스 API는 GET 대역, 실회원·운영 변경 없음.
- 증거 [검증 기록](docs/audit/membership-offer-images-20261025.json), 원본 `.local/membership-offer-images-20261025/`, 단위 `tests/post-membership-offer.test.cjs`, 브라우저 `e2e/membership-offer-images.spec.ts`. 기존 미커밋·AGENTS 규약 보존, 커밋/푸시·배포 없음. 다음 배포는 PostMembershipNotice의 이미지2곳·social CSS·카탈로그의 관련 옵션만 선택한다. 기존 상세 갤러리/댓글쓰기 미노출/닫기36px/라이브칩 미노출도 배포 대기이며 미배포 공유 레이어를 섞지 않는다. 물리기기·운영 검증은 미실행.

## 알림 라이브 필터 칩 미노출 (2026-10-25, 로컬 반영)

- 사용자 요청대로 NotificationsPage의 필터 선택지에서 라이브만 제외했다. 데이터에서 동적으로 유형을 모아 만드는 공통 UI이므로 목업/실서비스 모두 동일하게 적용한다. 기존 알림 데이터·전체 목록·다른 유형/읽음 처리는 변경하지 않는다.
- Chromium390/1280 × 목업/서비스4조건에서 라이브 버튼0개, 기본5분류 표시·댓글 필터/전체 복귀·기존 라이브유형 알림 보존·페이지 예외0을 확인. 서비스는 GET 응답 대역, 실제 알림 변경 없음. 모바일 스크린샷 육안 확인. 단일 필터 표시 변경으로 신규 영구 시험/전체 제품검사는 추가하지 않았다.
- 증거 [검증 기록](docs/audit/notification-live-chip-20261025.json), 원본 `.local/notification-live-chip-20261025/`. 기존 미커밋·AGENTS 보존, 커밋/푸시·배포 없음. 다음 배포에 알림 filters 한 줄을 선별한다. 이전 상세 갤러리·댓글쓰기 숨김·닫기36px도 배포 대기이며 미배포 공유 레이어는 별도다. 운영/물리기기 검증은 미실행.

## 게시물 상세 갤러리 진입 연결 (2026-10-25, 로컬 반영)

- 원인: PostDetailPage는 PostMedia에 onOpen을 주입하지 않아 사진이 일반 이미지로 표시되고 갤러리 진입이 없었다. 피드와 같은 PostOverlay를 연결하여 클릭한 사진의 미디어 인덱스부터 열고 이미지/동영상을 넘긴다. 본문 동영상은 기존 재생 컨트롤을 유지한다. 이전/다음 게시물 문맥은 상세에 임의 추가하지 않았다.
- 잠김·읽기 전용·미디어 없음 진입 차단 유지. ID/권한/readOnly 변경 시 열린 갤러리를 닫고 선택 게시물도 초기화한다. 최초 권한 복구 단위시험에서 닫힘 애니메이션이 남아 closing 갤러리가 재등장하는 경우를 탐지해 postId 초기화로 수정했으며 재시험 통과. 기존 닫기 애니메이션·댓글 입력/오류 초안·36px X·댓글 쓰기 미노출은 유지한다.
- 수정 전 회귀시험은 상세 확대 버튼0개로 실패(피드와 같은 사진2개 확대 버튼을 기대). 최종 레이어/타입·관련 단위24건, Chromium320/390/1280·WebKit390 브라우저15건 통과, PC에 해당하지 않는 모바일 전용1건 제외. 클릭 인덱스/이미지·영상 넘김/닫기·Escape/스크롤 잠금 복원/목업 및 서비스 GET 대역/잠긴 이미지 요청0/텍스트 전용/기존 갤러리 댓글을 확인. 최초 스크린샷은 미디어 슬라이드 전환 중이어서 전환 완료 대기 후 상세8검사를 재실행·캡처해 통과/육안 확인했다. 물리기기·운영·실회원 검증은 아니다. 앞선 WebKit 포커스 복귀 미확인은 이번 범위에서 완료로 주장하지 않는다.
- 증거 [검증 기록](docs/audit/post-detail-gallery-20261025.json), 원본 `.local/post-detail-gallery-20261025/`, 회귀 `tests/crefans-social.test.cjs`, `e2e/post-detail-gallery.spec.ts`. 기존 미커밋·AGENTS 규약 보존, 커밋/푸시·배포 없음. 다음 운영 배포는 상세/갤러리 댓글쓰기 미노출·X36px·상세 갤러리 연결을 선별하며 SocialPages의 미배포 공유 레이어 변경은 섞지 않는다. 운영 마지막 확인은 post-views-icon-20261025다.

## 갤러리 닫기 아이콘 확대 (2026-10-25, 로컬 반영)

- 공용 MediaOverlay의 닫기 X SVG만28×28→36×36px로 확대했다. PC·모바일 게시물 갤러리와 같은 컴포넌트를 쓰는 프로필 사진/배경 확대에 함께 적용. 버튼 배경·위치·클릭 크기·닫기/Escape/포커스 동작은 유지했다.
- Chromium390/1280·WebKit390에서 게시물 기본·모바일 패널전체·미디어전체·프로필 확대10상태의36px 실측, 버튼 내부/화면 내 표시와 클릭/Escape 닫기·페이지 예외0을 확인. 단순 SVG 크기 수정으로 새 영구 테스트나 전체 제품검사는 추가하지 않았다. 최초 검사3건은 시험 경로/패널 순서/준비 시점 오류로 정정했다. WebKit의 원래 진입 버튼 포커스 복귀는 명시적 사전 focus로도 추가2회 실패했다. 이번 아이콘 변경과 무관한 핸들러는 수정하지 않았으며 포커스 복귀는 통과로 주장하지 않는다. 최종 검사는 크기/표시/클릭/Escape로 한정했고 최초 로그도 보존한다.
- 증거 [검증 기록](docs/audit/gallery-close-icon-20261025.json), 원본 `.local/gallery-close-icon-20261025/`. 기존 미커밋·AGENTS 규약 보존, 커밋/푸시·운영 배포 없음. 상세·갤러리 댓글쓰기 미노출과 이번36px 아이콘은 배포 대기. 다음 배포 때 관련 부분만 선별하며 공유 레이어 미배포 변경은 섞지 않는다. 물리기기/운영 검증은 미실행이다.

## 갤러리 댓글 쓰기 링크 미노출 (2026-10-25, 로컬 반영)

- 직전 상세 화면 변경을 갤러리 오버레이에도 적용했다. social.module.css의 숨김 선택자에 `.overlay .commentWrite`만 추가하여 목업·실서비스 공통 갤러리의 댓글 쓰기 링크를 숨긴다. 댓글 목록·모바일 플로팅 입력·PC textarea·등록·피드 초안 전환용 링크는 유지한다.
- 기존 Playwright 갤러리 시나리오에 목업/서비스의 링크 미노출 확인을 추가했다. Chromium320/390/1280·WebKit390에서 14통과, PC에 해당하지 않는 모바일 전용2조건 제외. 상세/피드 회귀, 갤러리 입력·등록·오류 초안·중복 방지·목록 접기/펼치기·패널 크기·확대/축소·게시물 전환·닫힌 댓글을 확인했다. 서비스 API는 대역이며 실제 회원/운영 댓글 등록은 하지 않았다. 단일 CSS 표시 변경으로 새 단위시험이나 전체 제품시험은 추가하지 않았다.
- 증거 [검증 기록](docs/audit/gallery-comment-link-20261025.json), 원본 `.local/gallery-comment-link-20261025/`. 기존 미커밋·AGENTS 규약 보존, 커밋/푸시·운영 배포 없음. 상세+갤러리 미노출은 모두 배포 대기이며 운영은 마지막 확인한 post-views-icon-20261025다. 다음 배포 요청 시 이전 상세 data 표식과 CSS의 상세/갤러리 숨김 규칙만 선택하고 미배포 공유 레이어 변경은 섞지 않는다.

## 포스팅 상세 댓글 쓰기 링크 미노출 (2026-10-25, 로컬 반영)

- 요청 범위를 독립 게시물 상세(`/preview/post/:id`, `/service/post/:id`)로 한정했다. 공용 PostDetailPage 루트에 data-post-detail을 표시하고 해당 화면의 commentWrite 버튼만 CSS로 숨긴다. 댓글 목록·PC textarea·모바일 플로팅 입력 및 등록은 유지한다. 여러 피드 댓글 초안 전환용 댓글 쓰기와 갤러리 동작은 변경하지 않았다.
- 합격 조건: 목업/실서비스 상세에서 링크 미노출, 입력·등록/오류 초안·중복 방지·잠김/닫힘 보존, 피드 게시물별 초안 전환 유지. 타입검사 통과, 기존 모바일 댓글 Playwright3시나리오×4환경(Chromium320/390/1280·WebKit390) 중11통과·PC의 모바일 전용1조건 제외. 서비스 API는 GET/POST 대역이며 실제 운영 댓글 등록은 하지 않았다. WebKit 모바일 입력바 스크린샷 육안 확인. 단순 표시 범위 변경으로 신규 단위시험/전체 제품시험은 추가하지 않았다.
- 증거 [검증 기록](docs/audit/post-detail-comment-link-20261025.json), 시작본/로그/화면 `.local/post-detail-comment-link-20261025/`. 기존 미커밋 보존, 커밋/푸시·운영 배포 없음. 마지막 확인 운영은 post-views-icon-20261025이며 이번 변경은 배포 대기다. 다음 운영 배포 때 SocialPages의 루트 표식1곳과 social CSS1규칙만 선별한다. 공용 UI·증거·PROGRESS 우선 확인 AGENTS 규약은 유지했다.

## 조회수 눈 아이콘 공용 SVG 교체·운영 반영 (2026-10-25)

- 사용자 요청대로 생성 PNG 대신 기존 비밀번호 입력창의 FieldIcon(show) SVG를 재사용했다. FieldIcon에 export만 추가하고 PostViews에서 호출해21×21px로 표시한다.0/만·억 숫자·접근성 이름·6px 간격은 유지. 공개 에셋의 post-views-round-flat-v1.png와 generation.json을 삭제했고 과거 검증 기록은 당시 기록으로 보존했다.
- 최종 레이어·타입·316단위 통과. 로컬/선별 이미지/운영 각각12브라우저 검사(Chromium320/390/1280·WebKit390): 피드·프로필·상세·갤러리·카탈로그 및 서비스 GET 대역에서 기존 SVG/21px, img 없음,0/일반/큰 값/미제공, 버튼 겹침·가로넘침 없음 확인. 운영 PC/모바일 스크린샷 육안 검수. 실제 회원 활동·물리기기 검증은 아니며 조회수 자동 집계는 기존 미구현 상태다.
- `crefans-front:post-views-icon-20261025` 운영 배포. 기존531파일을 운영과 대조해3소스수정/2에셋삭제만 선별, 이미지·운영529파일 SHA 일치. 생성 PNG/기록의 운영 직접 URL404 확인,6HTTPS/health200·프론트 restart0/OOM없음. API/worker/DB/admin/proxy ID·집SSH규칙 보존, 운영 DB·새 의존성·디스크 이미지 정리 없음. 로컬 검수 컨테이너 제거.
- 최초 Ant Design React 아이콘 후보는 공용 서비스의 기존 의존성 제한과 DOM 없는 단위테스트에 맞지 않아 사용하지 않았다. 기존 FieldIcon을 찾고 해당 공용 SVG로 확정, 임시 테스트 환경 변경도 원복했다. 최초 실패 로그와 최종 성공을 구분해 보존하며 규약/검사를 완화하지 않았다.
- 증거 [검증 기록](docs/audit/post-views-icon-20261025.json), 원본 `.local/post-views-icon-20261025/`, 롤백 `crefans-front:post-views-20261025` 및 `/opt/crefans-backup-post-views-icon-20261025`. 기존 미커밋·공유 레이어 미배포 상태 보존, 커밋/푸시 없음. AGENTS의 공용 UI·증거·진행기록 규약 유지. 이번 수정 미해결 없음, 다음은 사용자 운영 화면 확인.

## 게시물 조회수 누락 운영 수정 (2026-10-25)

- 운영에서 조회수/눈 아이콘이 안 보이는 원인은 로컬 구현이 앞선 선택 배포에서 제외된 것이었다. 운영527파일/서버184파일 기준선을 실제 컨테이너와 대조하고 조회수 관련 프론트6수정·4추가 및 서버 DTO/Swagger2파일을 반영했다. 공용 PostViews로 피드·프로필·상세·갤러리·관련 미리보기를 공유한다. 프론트/서버 이미지 `post-views-20261025`, API/worker/프론트 교체. 다른 로컬 변경·공유 레이어는 포함하지 않았다.
- 선별 소스31단위·서버 build 및 실제 격리DB/HTTP3+OpenAPI11 통과, 두 amd64 이미지 빌드 성공. 이미지/운영 각각12브라우저 검사(Chromium320/390/1280·WebKit390)에서0/일반/만·억/미제공, 눈 이미지 로딩·겹침/가로넘침 없음 확인. 운영 PC/WebKit 모바일 스크린샷 육안 검수. 서비스 화면 데이터는 GET 대역이며 운영 공개 posts는0건으로 실제 게시물의 누적값 대조는 격리DB 시험에 한정한다.
- 운영 프론트531/서버184소스 SHA 일치,6페이지/health200·눈 에셋 바이트 일치, 교체3서비스 restart0/OOM 없음. admin/DB/proxy ID·집SSH규칙 보존, migration/seed/실회원 변경 없음. 복구 아카이브를 확인한 미사용 category-icons/gnb-unread 과거 프론트 이미지2개만 정리했고 최신/직전 이미지 유지. 배포후2.52GiB 여유, 로컬 검수 컨테이너 제거.
- 최초 선별 카탈로그 문맥 차이와 서버 Dockerfile 경로를 수정해 재검증했다. 최초 이미지 브라우저2건은 컨테이너 준비 전 접속(ERR_EMPTY_RESPONSE)으로 실패했고 HTTP 준비 확인 후12개 통과했다. 갤러리 조회수 행이 실제 캡처에 들어오도록 스크롤한 최종 검사도12개 통과. 최초 실패 로그/trace를 보존한다.
- 증거 [배포 검증](docs/audit/post-views-deployment-20261025.json), 원본 `.local/post-views-deploy-20261025/`, 설정 복구 `/opt/crefans-backup-post-views-20261025`. 커밋/푸시 없음, 기존 AGENTS 규약 유지. **저장된 조회수 표시만 배포했으며 신규 v1 자동 증가·중복 집계는 아직 미구현**이다. 물리기기·실제 회원 활동/공급사 검증은 아니다. 다음 별도 집계 작업에서는 노출/상세/반복 기준을 먼저 확정한다.

## 메시지·알림 구분선 제거 운영 배포 (2026-10-25)

- `crefans-front:inbox-dividers-20261025` 운영 반영. 직전 profile-category의527파일을 실제 운영과 대조하고 공용 social CSS에서 알림/모바일 메시지·알림의 border-bottom 선언2개만 제거했다. 아래 로컬 작업의 미배포 상태를 해소했다. 노란 미확인 배경·빨간 점·기존 패딩·PC 메시지 패널 테두리와 다른 UI는 유지한다.
- amd64 빌드/타입검사 통과, 선별 이미지·운영527소스해시 일치. 운영 변경 전12/선별 이미지12/운영 변경 후12브라우저 조건(Chromium320/1280·WebKit390 × 목업/실서비스 GET대역 메시지·알림)을 확인했다. 하단 테두리0px·배경/패딩/가로위치/간격 동일·모바일 전체폭/16px 내부여백·빨간 점·가로넘침 없음. 이미지와 운영 모바일/PC 스크린샷 육안 검토. 단순CSS로 전체 단위검사 반복 없음, 실회원 변경·물리기기 검증은 아니다.
- 서버 여유 공간1.85GiB에서, 로컬 복구 아카이브 SHA와 컨테이너 미사용을 확인한 gnb-clear/gnb-flat 과거 프론트 이미지2개만 정리했다. 당시 현행 profile-category·직전 marquee-names 및 모든 컨테이너/볼륨은 보존했다. 배포 후 여유2.54GiB.6HTTPS200/API health, 프론트 restart0/OOM 없음, 다른5컨테이너ID/이미지·집SSH규칙 유지. 로컬 검수 컨테이너 제거.
- 증거 `docs/audit/inbox-dividers-deployment-20261025.json`, 원본 `.local/inbox-dividers-deploy-20261025/`, 복구 이미지 `crefans-front:profile-category-20261025`, 설정 백업 `/opt/crefans-backup-inbox-dividers-20261025`. 기존 미커밋과 조회수/공유 로컬 변경 보존·이번 배포 제외. 커밋/푸시 없음, AGENTS 규약 유지. 이번 요청 미해결 항목 없음; 다음은 사용자 운영 확인.

## 메시지·알림 목록 구분선 제거 (2026-10-25, 로컬 구현)

- 공용 `social.module.css`에서 알림 행의 하단 테두리와 모바일 메시지/알림 행의 하단 테두리 선언2개만 제거했다. PC 메시지 행은 기존부터 테두리가 없어 그대로 유지한다. 메시지 패널 외곽·대화방 헤더·GNB 구분선은 항목 사이 구분선이 아니므로 변경하지 않았다.
- 변경 전후 각각12브라우저 조건(Chromium320/1280·WebKit390 × 목업/실서비스 GET대역의 메시지·알림)에서 행 테두리1→0px, 그림자 없음, 기존 배경·패딩·가로위치·간격 동일, 모바일16px 내부여백/디바이스 끝까지 배경·빨간 미확인 점·가로넘침 없음을 확인했다. 모바일 메시지/알림 스크린샷 육안 검토. 단순CSS2속성 제거로 신규 단위검사·전체 제품검사 반복 없음.
- 증거 `docs/audit/inbox-dividers-20261025.json`, 원본·변경 전후 측정 `.local/inbox-dividers-20261025/`. 목업과 실서비스가 같은 스타일을 사용한다. 실회원 변경·실기기 검증은 아니며, 이번 요청에는 배포 지시가 없어 운영 미배포. 운영은 `crefans-front:profile-category-20261025` 유지. 다음 배포 요청 시 CSS2선언 제거만 선별 반영한다. 기존 미커밋·AGENTS 규약 보존, 커밋/푸시 없음.

## 프로필 카테고리 아이콘 운영 배포 (2026-10-25)

- 프로필의 `#카테고리` 표기에서 #을 제거하고 검색·홈 필터와 같은 `CategoryIcon` 매핑/이미지젠 원본을 재사용했다. 아이콘20px·글자 간격6px, 기존 작은 표시용 칩 유지. 캠핑·브이로그 등 미등록 태그는 이름만 표시하고 빈 목록은 생략한다. 공용 ProfileHeader로 목업·실서비스·관련 프로필 미리보기에 적용, 디자인시스템에 등록/미등록/빈 태그 예시를 추가했다.
- `crefans-front:profile-category-20261025` 운영 배포. 직전 marquee-names의527파일을 실제 운영과 대조한 뒤 CategoryChip/ProfileHeader/creator CSS/카탈로그4파일만 선별했다. 조회수·공유 레이어의 앞선 로컬 변경은 이번 배포에 포함하지 않았다. 프론트 외5컨테이너ID/이미지·집SSH규칙 유지, 커밋/푸시 없음.
- 레이어·타입·316단위 및 amd64 빌드 통과. 로컬18/선별 이미지18/운영18브라우저 조건(Chromium320/1280·WebKit390)에서 모카/지우 프로필·실서비스 GET대역·탐색 선택 동작·빈 팬 프로필·카탈로그를 확인했다.20px/6px·동일 에셋·# 없음·미등록 이름 보존·가로넘침 없음. 로컬/이미지/운영 모바일과 운영PC 스크린샷 육안 검수. 실회원 변경·물리 iPhone 검증은 아니다.
- 최초 카탈로그 패치는 기존 로컬 미배포 문맥 때문에 중단되어 운영 기준선에 정확한2개 치환으로 재구성했다. 초기 브라우저 기대값의 flex blockification 및 지우 실제 태그(여행/캠핑/브이로그)를 바로잡고 재검증했으며 제품 변경·실패 이력 은폐 없음.
- 이미지·운영527파일 해시 일치,6HTTPS경로200/API health, 프론트 restart0/OOM 없음. 배포후 디스크1.85GiB 여유, 디스크 정리 없음. 로컬 검수 컨테이너 제거. 증거 `docs/audit/profile-category-20261025.json`, 실행 원본 `.local/profile-category-20261025/`, 이전 이미지 `crefans-front:marquee-names-20261024`, 복구 설정 `/opt/crefans-backup-profile-category-20261025`.
- 이번 요청의 미해결 항목 없음. 다음은 운영 프로필 체감 확인이며, 카카오 앱 연결/조회수 집계와 앞선 로컬 기능 배포는 별도 후속 상태를 유지한다. AGENTS의 공용 표시 계층·선별 배포·검증 규약을 보존했다.

## 게시물 공유 레이어 (2026-10-25, 로컬 구현)

- 공용 PostMenu의 즉시 복사를 공유 레이어로 교체했다. 목업·실서비스의 피드/상세/갤러리에서 복사·카카오톡·더보기 세 항목을 표시한다. 복사를 눌러 성공한 뒤에만 완료 문구를 표시하며, 실패하면 직접 선택할 주소를 제공한다. 더보기는 지원 기기의 Web Share API를 클릭 안에서 호출하고 취소는 조용히 처리한다.
- 카카오 공식 SDK2.8.4/SRI·텍스트 템플릿·공식 버튼 이미지를 사용한다. 제목·정규 게시물 페이지 주소만 전달하고 본문·미디어 주소·현재 쿼리는 제외한다. 앱 키가 없으면 SDK를 요청하지 않고 준비 중으로 표시한다. 디자인시스템에 동일 컴포넌트의 준비/미연결/로딩/오류/처리 중 상태를 등록했다.
- 프론트 레이어·타입·316개 단위검사 통과(신규 공유8개 포함). Chromium320/390/1280·WebKit390 브라우저27개 통과, WebKit 클립보드 권한 검사1개는 명시적으로 제외. 실제 Chromium 클립보드 쓰기/읽기3조건, native API 클릭 활성화·취소·실패·중복 호출 방지, 갤러리 안의 모달 닫기/포커스 복원, 서비스 GET 대역의 공유 정보 제한과 모바일/PC 배치를 확인했다. 기기 공유 및 카카오 호출은 대역 검증이며 물리 기기 공유창·실제 카카오 전송 검증이 아니다.
- 연결 절차는 `docs/third-party-setup.md`. 다음 작업은 사용할 카카오 앱의 JavaScript 키와 SDK/제품 링크 도메인을 등록하고 재빌드하여 실기기에서 확인하는 것이다. 기존 앱 유무 질문에 대한 답변은 아직 없다. 운영 배포·외부 메시지 발송·커밋·푸시 없음, 기존 미커밋과 직전 조회수 로컬 변경 보존.
- 증거 `docs/audit/post-share-20261025.json`, 시작본/로그/화면 `.local/post-share-20261025/`. 문서 계약은 공개 카카오 키 이름 추가만 재생성하며 API·DB 변경은 없다.

## 게시물 조회수 표시 (2026-10-25, 로컬 구현)

- 사용자 요청으로 imagegen 스킬/내장 image_gen에서 투명 회색 눈 아이콘을 생성해 `public/brand/post-views-round-flat-v1.png`에 원본 alpha 보존. 프롬프트·참조 역할·원본 SHA는 옆 generation.json. 공용 PostViews/PostActions로 피드·프로필 피드·상세·갤러리·저장/좋아요·스튜디오 미리보기를 일원화하고 카탈로그 상태를 등록했다.
- Post.views 선택 속성은 기존 DB total_view_count를 전달한다.0 표시/미제공·잘못된 값 숨김,1만부터 만·억 축약/정확한 접근성 이름·툴팁. 좁은 모바일 간격을 조정했다. 목업15개는 예시 조회수를 주입하고 초안은0, 기존 글은 제공된 값을 보존한다.
- 프론트 레이어/타입/308단위, 서버 build·실제 격리DB/HTTP3+OpenAPI11, Chromium320/390/1280·WebKit390 브라우저12 통과.0/미제공/큰 값·잠긴글 본문 비노출·DB 값 불변·이미지 로딩·겹침/가로넘침 없음 확인. 모바일/PC 갤러리·320서비스 화면 육안 검수. 최종 문서 기록/검사 결과는 증거를 확인한다.
- **경계:** 신규 v1에서 조회수를 증가시키는 로직은 기존에 없으며 이번 표시 변경에 새 집계 정책/추적 API를 추가하지 않았다. 저장된 누적값 표시만 완료한 것으로 자동 집계 완료가 아니다. 운영 배포/실회원/실기기 검증·커밋·푸시 없음, 기존 미커밋 보존.
- 증거 `docs/audit/post-views-20261025.json`, 시작본/원본로그/화면 `.local/post-views-20261025/`. 다음 집계 작업 시 노출/상세/반복 기준을 정하고 bootstrap 사전 조회가 조회수로 오인되지 않게 해야 한다.

## 모카 긴 이름 마키·프로필 설정 아이콘16px 운영 배포 (2026-10-24~25)

- 모카 닉네임 `모카의 분홍빛 코스프레와 일상이야기`, 핸들 `moka_cosplay_story_daily`, 멤버십2개를 긴 이름으로 교체했다. 기존 ID·가격·등급·공개 조건은 유지. 메시지/알림/만료 구독·결제 예시로 긴 이름을 확인할 수 있다. 실제 DB 계정/상품은 수정하지 않았다.
- 공용 `MarqueeText`가 넘치는 문자열만 양 끝에서 멈추며 왕복한다. `CreatorName` 배지는 고정하고 탐색·랜딩·프로필·피드/상세/갤러리·멤버십/안내 레이어·구독/결제·팔로잉/팔로워·댓글/태그·메시지/알림 및 관련 스튜디오 표시부에 적용. 입력/URL/ID/alt/aria/본문 별칭은 원문 유지. 설정/사이드바/랜딩/스튜디오의 공용 정지 버튼은 기기에 저장하고, 동작 줄이기에서도 전체 텍스트를 줄바꿈한다. 320px 작성자 그리드와 정지 시 미디어 타일 세로 잘림을 보정. 프로필 설정 아이콘은 모든 폭16×16px, 문구14px 유지.
- 레이어/타입/304검사 통과. 로컬60브라우저+최종타일4검사, 선택한 운영 이미지64검사 및 최종갤러리4검사 통과(Chromium320/390/1280·WebKit390). 폭 측정/이동 끝점/고정 배지/정지 저장·재방문/reduced-motion/가입 동의 전 비활성/결제 상세/팔로잉/갤러리/API GET 대역을 확인. 실제 PG·회원 변경·물리 iPhone 검증은 아니다. 설정 아이콘은 로컬/이미지/운영에서 각각3조건16px 확인.
- `crefans-front:marquee-names-20261024`를 운영 반영. 직전gnb-clear의525소스해시 확인 후33파일변경/2추가만 선택했다. 시작부터 로컬과 운영이 달랐던8파일은 작업 시작 해시까지 역대조한 뒤 이번 편집만 운영 기준선에 적용하여 무관한 변경 제외. amd64빌드·이미지/운영527해시·HTTPS6경로200·frontend restart0/OOM없음, 다른5컨테이너/집SSH규칙 유지. 로컬QA컨테이너 제거. 커밋/푸시 없음.
- 운영30브라우저검사와 최종스크린샷 확인. 첫 WebKit 운영 검사는 검사 도구의 빠른 문서 교체로 RSC prefetch 취소 예외를 잡았다. 빠른 교체1예외/62cancelled, 요청 정리 후0예외/2cancelled 대조 후, 최종30검사0페이지예외 확인. 초기 갤러리 캡처가 전환 중이어서 opacity1 대기 후 다시 검수했다. 초기실패/재시험을 증거에 남겼으며 물리 기기나 일반 사용의 모든 오류가 없다는 뜻은 아니다.
- 증거 `docs/audit/marquee-names-20261024.json`, 원본 `.local/marquee-names-20261024/`, 복구 이미지 `crefans-front:gnb-clear-20261024`, 설정백업 `/opt/crefans-backup-marquee-names-20261024`. 디자인시스템/화면 문서와 manifest를 검토 후 docs:record/check:docs로 갱신한다. 기존 AGENTS 규약 유지. 다음은 사용자의 운영 모카 프로필 체감 확인이며 이 요청의 미해결 구현 없음.

## GNB 선택 배경 제거 운영 배포 (2026-10-24)

- 사용자 요청으로 공용 service.module.css의 모바일GNB·PC사이드바 `aria-current` 배경 선언2개만 제거했다. 라운드플랫 선택 아이콘/텍스트 색상·미선택회색·프로필선택테두리·숫자배지·키보드포커스·모바일56×48px 클릭영역 유지. 목업/실서비스 같은셸 적용.
- `crefans-front:gnb-clear-20261024` 운영 배포. 직전gnb-flat 운영525소스대조 후CSS1파일만선택변경, 이미지/운영525해시일치. amd64빌드·타입검사 통과. 변경전/로컬/이미지/운영 각각9브라우저검사(Chromium320/1280·WebKit390 ×목업탐색/서비스탐색GET대역/목업프로필): 선택배경rgb(239,246,255)→투명,5링크/아이콘선택상태·사진/링·빨간1/99+·56×48px·포커스·가로넘침없음 확인. 스크린샷육안검토. 최초기준검사 network-idle/웹폰트 스크린샷 대기초과는 DOM/내비게이션이미지 준비 대기·캡처시간 제한으로 재검증, 최초로그와 캡처제한은 증거에 보존. 단순CSS로 새단위/전체제품검사 없음.
- 증거 `docs/audit/gnb-clear-deployment-20261024.json`, 원본 `.local/gnb-clear-deploy-20261024/`, 복구 `/opt/crefans-backup-gnb-clear-20261024`. HTTPS6경로200/APIhealth·frontend restart0/OOM없음, 다른5컨테이너·집SSH규칙 유지. 서버디스크정리없음, 로컬QA컨테이너정리. 기존미커밋/AGENTS보존·커밋/푸시없음. 실회원/물리기기 검증아님. 다음은 사용자 운영화면 확인.

## 라운드 플랫 GNB 아이콘 운영 배포 (2026-10-24)

- 선택한01스타일로 내장 image_gen에서 홈·탐색·빈 말풍선·알림·기본 프로필5종을 개별 제작했다. `public/brand/navigation/*-round-flat-v1.png`에 투명 원본 보존. 공용 NavigationIcon/NavigationAvatar로 모바일GNB·PC사이드바/상단알림·서비스UI카탈로그를 일원화했다. 선택 파랑·보라/미선택 회색, 모바일28px·PC21px 레이아웃박스·광학크기보정, 기존56×48px 링크 유지. 실제 프로필사진은 유지하고 없거나 실패할때만 생성 기본아이콘 사용. 빨간숫자배지0숨김/99+와 접근성이름 유지.
- `crefans-front:gnb-flat-20261024` 운영 배포. 운영518파일 대조후4파일변경/7추가, 이미지·운영525소스해시일치. 기존미커밋중 관련변경만 선택했고 다른5컨테이너ID/이미지·집SSH규칙 유지. 커밋/푸시없음.
- 관련7단위·레이어·amd64빌드/타입검사 통과. PNG5종 alpha0~255·투명모서리·원본해시 검증. 로컬/이미지/운영 각각53브라우저검사(Chromium320/1280·WebKit390):5메뉴활성상태/목적지·사진없음/실패/복원·빨간0/1/9/99/100/125배지·읽음실패유지/성공감소·로그아웃/목업/카탈로그·44px이상클릭영역·넘침없음 확인. 각환경 원본PNG해시/최적화10KB미만5종 추가확인, 실제화면 스크린샷 육안검토. 실회원변경/물리iPhone 검증은 아니다.
- 증거 `docs/audit/gnb-flat-deployment-20261024.json`, 원본 `.local/gnb-flat-deploy-20261024/`, 복구 `/opt/crefans-backup-gnb-flat-20261024`. HTTPS6경로200/APIhealth·frontend restart0/OOM없음. 디스크확보를 위해 로컬복구아카이브SHA와 미사용을 확인한 featured-tooltip/follow-toggle/featured-icon 이전프론트3개만 정리했다. 당시현행category-icons/직전gnb-unread·모든컨테이너/볼륨보존, 로컬QA컨테이너정리. 다음은 사용자 운영화면 확인.

## GNB 아이콘 5가지 스타일 시안 (2026-10-24)

- 사용자 요청으로 imagegen 스킬·내장 image_gen에서 GNB 스타일 비교보드1장을 생성했다. 라운드 플랫/볼드 라인/소프트 듀오톤/브랜드 그라데이션/미니 클레이5안, 각 홈·탐색·메시지(빈 말풍선)·알림·마이 기본아이콘5개와 하단바 축소예시를 나란히 비교한다. 홈 선택배경·메시지2/알림5 빨간배지·아이콘전용 구성을 유지한다. 마이는 기존 프로필사진 유지, 시안의 사람아이콘은 사진없을 때의 대체표시다.
- 원본/전체프롬프트·해시/크기·육안검수는 `docs/audit/gnb-icon-styles-20261024.json`, 작업기록 `.local/gnb-icon-styles-20261024/`. 5개섹션·25확대아이콘·5하단바·문구/잘림없음 확인. 03은 약한색조/볼륨이 있고 일부비활성색상은 완전통일되지 않은 스타일선택안이다. 투명개별에셋·정확한28px/44px·실제UI상태 검증은 미실행이다.
- 디자인판단상01은 기존카테고리와 통일감,02는 메뉴형태의 선명함을 권장한다. 이번은 시안제작만 완료했고 앱코드/운영변경없음. 운영은category-icons-20261024 유지, 기존미커밋·AGENTS보존/커밋·푸시없음. 다음은 사용자선택 후 개별아이콘/활성·비활성 상태를 제작하고 공용 GNB에 적용하는 작업이다.

## 라운드 플랫 카테고리 아이콘 운영 배포 (2026-10-24)

- 사용자 선택에 따라 내장 image_gen으로 투명 아이콘10종을 개별 생성했다. 전체(네칸)·라이프스타일(집)·뷰티(립스틱)·코스프레(리본)·피트니스(덤벨)·음악(음표)·여행(가방)·게임(패드)·아트(팔레트)·일상(머그)이다. `public/brand/categories/*-round-flat-v1.png`에 원본을 보존하고 공용 CategoryChip/Chip으로 홈·탐색·카탈로그/목업·실서비스를 일원화했다.20px/6px간격·텍스트라벨/선택콜백 유지, 미등록분류는 텍스트만 표시한다.
- `crefans-front:category-icons-20261024` 운영 배포. 직전 요청 빨간 꽉찬 좋아요 하트도 함께 반영하여 아래 하트 로컬미배포 상태를 해소했다. 운영507소스 대조후7파일변경/11추가, 이미지·운영518해시일치. 탐색 margin shorthand가 공용 모바일 좌우여백을 덮어쓰는 문제를 margin-block으로 수정했다. 첫칩16px·스크롤영역화면전체폭을 확인했다.
- 관련31단위·레이어·amd64빌드/타입검사 통과. 생성PNG10종1254²·alpha0~255·원본해시/투명모서리/100px·20px육안확인. 로컬19/이미지19/운영19 검사(Chromium320/1280·WebKit390 ×목업/서비스 홈·탐색12+하트6+카탈로그1)에서 아이콘/간격·최적화10KB미만·선택/필터·가로스크롤/마우스드래그·미등록분류·하트를 검증했다. 각환경 스크린샷 육안검토. 최초잘못된 PC스크롤거리 가정과 서비스필터 재렌더중 드래그 검사경합은 검수절차 수정후 전체재검증, 최초기록 보존. 배포준비에서 로컬전용 카탈로그삽입점 가정을 운영기준으로 정정했다.
- 증거 `docs/audit/category-icons-deployment-20261024.json`에 전체프롬프트·에셋·소스해시·명령/시각/종료·최초실패를 저장. 원본 `.local/category-icons-deploy-20261024/`, 복구 `/opt/crefans-backup-category-icons-20261024`. HTTPS6경로200/APIhealth·frontend restart0/OOM없음, 다른5컨테이너·집SSH규칙 유지. 임시검수컨테이너 정리, 서버디스크 정리없음. 기존미커밋·AGENTS보존,커밋/푸시없음.
- 서비스GET/좋아요PUT 대역과 목업검증으로 실회원/물리iPhone 검증은 아니다. 이번범위 미해결오류없음. 다음은 사용자운영화면 확인.

## 카테고리 칩 아이콘 스타일 제안 (2026-10-24)

- 현재10카테고리/40px칩을확인하고 imagegen 스킬·내장image_gen으로 라운드플랫/컬러라인/소프트3D 3행비교보드1장을생성했다. 같은코스프레리본·음악음표·여행가방·게임패드4모티프를각행의확대아이콘과칩왼쪽축소예시로비교한다. 현재화면에는01라운드플랫을추천한다(디자인판단).
- PNG1536×1024·해시검사,3스타일·12확대/12칩예시·한국어라벨/잘림없음 육안검토. 최초2행에도약한색조변화가있으며 실제20px래스터가독성/투명개별에셋검수는미실행이다. 비교안원본 `/Users/ethan/.codex/generated_images/01a09da4-33f8-7420-9cc4-0fdd1e10eb69/exec-11a6c2d4-398b-4f9a-93e9-2348c5e26397.png`, 전체프롬프트/증거 `docs/audit/category-icon-styles-20261024.json` 및 `.local/category-icon-styles-20261024/prompt.txt`.
- 제안/미리보기만완료,서비스코드·에셋교체·운영변경없음. 사용자스타일선택후 전체10종개별제작/20px칩검수를진행한다. 기존좋아요하트는로컬반영·운영미배포상태유지. 기존미커밋·AGENTS규약보존·커밋/푸시없음.

## 포스팅 좋아요 하트 채움 (2026-10-24)

- 좋아요 선택된 하트 내부가 옅은분홍색이던 공용 `.liked svg`의 fill을 currentColor로 바꿔 테두리와동일한 danger빨강으로 꽉채운다. 선택해제는기존빈하트,21px/개수/토글유지. SocialPages 공용 PostActions를쓰는 피드·상세·갤러리·카탈로그와서비스/목업에같이적용한다.
- 변경전 fill rgb(254,242,242)/stroke rgb(220,38,38)확인. 변경후10브라우저검사(Chromium390/1280목업피드·상세·갤러리6, 서비스GET/PUT대역3, 카탈로그1)에서 빨강fill/stroke·hover·취소시none·21px확인. 모바일피드/PC갤러리하트스크린샷육안확인. 증거 `docs/audit/liked-heart-20261024.json`, 원본 `.local/liked-heart-20261024/`. 단일CSS속성으로전체제품/새단위검사없음.
- 로컬반영·운영미배포. 운영은gnb-unread-20261024유지, 다음배포요청시 social.module.css의 fill한속성만선택반영한다. 실회원/물리기기검증아님. 기존미커밋·AGENTS규약보존,커밋/푸시없음.

## GNB 미확인 개수 배지 운영 배포 (2026-10-24)

- 메시지·알림 빨간점을 공용 `UnreadBadge` 숫자배지로 바꿨다. 0숨김,1~99그대로,100이상99+. 메시지는 여러 대화의 수신미확인 메시지 수를 합산하고 내가보낸/읽은 메시지를 제외한다. 비로그인시숨김·접근성이름은 실제개수를 제공한다. 모바일GNB·PC사이드바/상단알림·디자인시스템이 같은컴포넌트다. 목록내빨간점/노란배경은 유지한다. 직전요청 프로필설정22px도 함께 운영반영했다.
- `crefans-front:gnb-unread-20261024` 배포. 운영505파일대조 후5파일선택변경+공용배지2파일추가, 이미지/운영507파일해시일치. 관련2단위·레이어·amd64빌드/타입검사통과. 로컬31/이미지31/운영31검사(Chromium320/1280·WebKit390)에서0/1/9/99/100/125·화면넘침없음/44px이상클릭영역·읽음성공시3→1→0·알림읽음실패유지/성공시0·비로그인/목업/카탈로그·설정22px를 확인했다. 각3스크린샷육안검토. 초기이미지검사는 기능31건은통과했으나 WebKit의빠른페이지전환중signup RSC미리요청 오류를기록했다. 요청종료대기후전체재검증통과, 최초기록보존·제품변경없음.
- 증거 `docs/audit/gnb-unread-deployment-20261024.json`, 원본 `.local/gnb-unread-deploy-20261024/`, 복구 `/opt/crefans-backup-gnb-unread-20261024`. 6HTTPS200/APIhealth·frontend restart0/OOM없음, 다른5컨테이너ID/이미지·집SSH규칙 유지. 디스크정리없이 배포후3.28GiB여유. 임시검수컨테이너정리. 기존미커밋/AGENTS규약보존, 커밋/푸시없음.
- 서비스GET/PUT대역과목업상태검증으로 실회원메시지/알림변경·물리기기검증아님. 기존데이터계산만사용하며 실시간푸시/폴링추가없음. 이번요청범위 미해결오류없음. 다음은사용자운영화면확인.

## 프로필 설정 아이콘 소폭 축소 (2026-10-24)

- 사용자 요청으로 내 프로필 배경의 설정 톱니바퀴만24→22px로 줄였다. 공용 AccountPages/creator CSS를 목업·실서비스가 함께 사용한다. 글자최소14px·버튼높이36px·패딩/설정목적지와 팔로우24px 규칙은 유지한다.
- 로컬3010의 Chromium320/1280·WebKit390 목업과 Chromium390 서비스GET대역4환경에서 변경전24px/변경후22px·버튼높이/글자/패딩 동일·설정페이지 이동·넘침없음을 확인했다. 모바일/PC스크린샷 육안검토. 증거 `docs/audit/profile-settings-icon-20261024.json`, 원본 `.local/profile-settings-icon-20261024/`. 단순크기변경으로 전체제품검사/새단위테스트 없음.
- 로컬반영·운영미배포, 기존미커밋/AGENTS규약보존·커밋/푸시없음. 운영은 featured-tooltip-20261024 유지. 다음 배포요청시 AccountPages의설정SVG크기와 creator CSS의 coverLink SVG22px 두 변경만 선택반영한다. 실회원/물리기기검증아님.

## 주목할 크리에이터 툴팁 운영 배포 (2026-10-24)

- `crefans-front:featured-tooltip-20261024`를 운영 배포했다. 이미지젠 info아이콘20px·44px클릭영역과 공용툴팁, 정정문구 “홍보성 프로모션이 적용된 크리에이터나 해당 광고 상품을 이용중인 크리에이터가 노출될 수 있습니다.”를 탐색 목업/실서비스와 디자인시스템에 반영했다. 아래 최초작업/문구정정의 운영미배포 상태는 해소됐다.
- 운영502소스 대조 후 제목·CSS·카탈로그3파일변경/공용툴팁2파일·PNG추가로505파일 릴리스를 구성했다. 선택본2단위·레이어·amd64빌드/타입검사 통과. 이미지10/운영10환경(Chromium320/390/1280·WebKit390 ×목업/서비스GET대역8+카탈로그2)에서 정정문구·20/44/14px·키보드/Escape포커스유지/터치/hover/검색숨김복원·넘침없음·아이콘최적화10KB미만을 검증했다. 최초카탈로그검사는 화면밖lazy이미지대기에서 중단되어 검수절차에스크롤/시간제한을추가하고 전체재검증했다(최초로그보존·제품변경없음). 모바일/PC각3스크린샷 육안검토. 이미지/운영505소스해시·공개PNG원본해시·6HTTPS200/APIhealth·frontend restart0/OOM없음 확인.
- 디스크가2.6GiB만 남아 로컬복구아카이브SHA와 미사용을 확인한 collection-back/settings-divider-color/settings-categories 이전프론트이미지3개만 정리해 약2.0GiB확보했다. 당시현행follow-toggle/직전featured-icon·모든컨테이너/볼륨보존. 배포후 여유공간은3.96GiB. 이전아카이브 경로/해시는 증거의 retained-archives에 보존했다. 향후배포시디스크여유를 먼저 확인한다.
- 증거 `docs/audit/featured-tooltip-deployment-20261024.json`, 원본 `.local/featured-tooltip-deploy-20261024/`, 복구 `/opt/crefans-backup-featured-tooltip-20261024`. 프론트만교체·다른5컨테이너ID/이미지·집SSH규칙유지, 임시검수컨테이너정리. 기존미커밋/AGENTS규약보존·커밋/푸시없음. 실회원/물리기기검증아님. 이번범위 미해결오류없음, 다음은 사용자운영화면 확인.

## 주목할 크리에이터 안내 문구 정정 (2026-10-24)

- 사용자 정정 문구 “홍보성 프로모션이 적용된 크리에이터나 해당 광고 상품을 이용중인 크리에이터가 노출될 수 있습니다.”를 공용 탐색과 디자인시스템 예시, 현행 디자인문서에 반영했다. 아래 최초툴팁 기록의 이전 문구는 당시 이력이며 현재 문구는 이 항목을 따른다. 아이콘/동작은 유지했다.
- Chromium320의 목업/서비스GET대역/카탈로그와1280목업4화면에서 정확한 문구와 툴팁 화면내 배치·가로넘침없음을 확인했다.320px스크린샷육안검토. 증거 `docs/audit/featured-tooltip-copy-20261024.json`, 원본 `.local/featured-tooltip-copy-20261024/`. 단순문구정정으로 전체제품검사 반복없음, 이전동작·에셋검증은 해당범위에서 유지한다.
- 로컬반영·운영미배포, 기존미커밋/AGENTS규약보존, 커밋/푸시없음. 다음배포시 최초툴팁과 이정정문구를 함께 선택반영한다.

## 주목할 크리에이터 안내 툴팁 (2026-10-24)

- 제목 오른쪽에 이미지젠 투명 info아이콘을20px/44px클릭영역으로 추가했다. 요청한 “홍보성 프로모션 혹은 광고상품을 구매한 크리에이터가 노출됩니다” 문구를14px 툴팁으로 표시한다. 공용 InfoTooltip을 목업/실서비스 탐색과 디자인시스템이 재사용한다. 기존 제목왼쪽 별빛은 유지하고 주목목록이 없으면 제목/설명아이콘을 함께 숨긴다.
- hover/키보드포커스/터치로 열기, 팝업 위 hover유지, Enter·재터치·바깥선택·Escape닫기와 포커스유지, 화면내 위치를 구현했다. W3C hover/focus 지침·작업중 APG 참고, 세부근거와 적용판단은 증거에 저장했다. 기존 AGENTS 공용UI/검증 규약을 유지한다.
- 타입·레이어·기존탐색2단위 통과. Chromium320/390/1280·WebKit390 × 목업/서비스GET대역8환경과 카탈로그2환경, 총10검사에서 문구/20px/44px/14px·터치/키보드/hover·검색숨김/복원·넘침없음을 확인했다. 모바일/PC3스크린샷 육안확인. 생성PNG1254×1254/alpha0~255·원본바이트보존·Next최적화32px/1173bytes를 검증했다.
- 원본 `public/brand/tooltip-info-v1.png`, 전체생성프롬프트 `public/brand/tooltip-info-v1.generation.json`, 증거 `docs/audit/featured-tooltip-20261024.json`, 원본검사 `.local/featured-tooltip-20261024/`. 로컬반영·운영미배포, 커밋/푸시없음. 실회원/물리기기/스크린리더 검증아님. 다음배포요청시 InfoTooltip2파일·PNG·탐색제목/CSS·카탈로그만 선택반영한다. 기존 무관한 미커밋 보존.

## 팔로우 버튼·프로필 설정 운영 배포 (2026-10-24)

- `crefans-front:follow-toggle-20261024`를 운영 배포했다. 미팔로우 파란 배경/흰 글자, 팔로우 중 흰 배경/진한 글자와 테두리, 공용 더하기/체크24px, 프로필 설정24px·최소14px를 반영했다. 목업/실서비스·카탈로그에 함께 적용하고 해제확인/취소를 유지한다. 아래 로컬작업의 운영미배포 상태는 해소됐다.
- 운영502소스 대조 후 FollowButton/creator CSS/AccountPages 설정 아이콘3파일만 선택했다. 선택본4단위·레이어·amd64운영빌드/타입검사 통과. 이미지34/운영34검사(Chromium320/390/1280·WebKit390의 목업/서비스GET대역 탐색·프로필·팔로잉·내프로필32경로와카탈로그2)에서 색상·24px·설정14px·한줄/넘침없음·설정이동·목업해제확인/취소를 확인했다. 모바일/PC스크린샷 육안검토. 이미지/운영502파일해시일치·6HTTPS200/APIhealth·frontend restart0/OOM없음 확인.
- 증거 `docs/audit/follow-toggle-deployment-20261024.json`, 원본 `.local/follow-toggle-deploy-20261024/`, 복구 `/opt/crefans-backup-follow-toggle-20261024`. 프론트만교체·다른5컨테이너ID/이미지·집SSH규칙유지, 임시검수컨테이너정리. 기존미커밋/AGENTS규약보존, 커밋/푸시없음. 실회원/물리기기검증아님. 이번범위 미해결오류없음, 다음은 사용자 운영화면 확인.

## 팔로우 색상 반전·아이콘과 프로필 설정 크기 (2026-10-24)

- 공용 FollowButton은 미팔로우 파란 배경·흰 글자, 팔로우 중 흰 배경·진한 글자·테두리로 변경했다. 탐색 카드·프로필·팔로잉 목록·디자인 카탈로그의 더하기/체크 아이콘은24px, 프로필 설정도24px·글자최소14px로 통일했다. 모바일 카드 간격/좌우패딩2px로320px 한 줄을 유지한다. 해제 확인/취소 동작은 보존했다. 이전 로컬 팔로우 아이콘20px·프로필12px 설명은 이번 변경으로 대체한다.
- 관련4단위·타입·레이어 통과. Chromium320/390/1280·WebKit390 × 목업/서비스GET대역의 탐색·프로필·팔로잉·내프로필32경로와 카탈로그2검사에서 색상·24px·설정14px·넘침없음·설정이동을 확인했다. 목업에서 팔로우/해제취소·확인도 검증했다. 모바일/PC4스크린샷 육안검토. 최초브라우저검사의 카테고리칩 오선택은 검수 선택자만 수정하여 해소, 로그 보존.
- 증거 `docs/audit/follow-toggle-20261024.json`, 원본/작업전후차이 `.local/follow-toggle-20261024/`. 로컬반영·운영미배포, 기존미커밋보존, 커밋/푸시없음. 실제회원·물리기기 검증아님. 배포 요청시 이번 공용팔로우/프로필설정 차이만 선택 반영한다.

## 주목할 크리에이터 아이콘 운영 배포 (2026-10-24)

- 사용자 승인 이미지젠 별빛PNG를 탐색의 주목할 크리에이터 제목 왼쪽에22px/6px간격으로 적용하고 `crefans-front:featured-icon-20261024`를 운영 배포했다. 공용 ExplorePage여서 목업/실서비스에 함께 적용한다. alt빈값/aria-hidden 장식이미지, Next Image 최적화로 작은이미지만 전송하고 원본은 보존한다. 주목목록이없으면 제목·아이콘을 같이 숨긴다.
- 운영501파일대조후 표시컴포넌트/CSS2파일과승인PNG1개만선택, 이미지/운영502소스해시일치. 기존인물데이터검사는 장식이미지를제외해유지. 레이어/관련2단위·운영빌드/타입검사, 배포전2환경·이미지6/운영6환경(Chromium320/1280·WebKit390 ×목업/서비스GET대역)에서22px/6px·세로정렬·투명도·최적화64px이하/10KB미만·검색조건별숨김/복원·넘침/JS오류없음 확인. 최초검사의 축소alpha255 고정가정(실측253)은 불투명본문범위검사로 수정후전체재검증했고 최초실패로그보존. 모바일/PC스크린샷육안검토, 원본공개PNG SHA일치·6HTTPS200/APIhealth·frontend restart0/OOM없음 확인.
- 증거 `docs/audit/featured-icon-deployment-20261024.json`, 원본 `.local/featured-icon-deploy-20261024/`, 복구 `/opt/crefans-backup-featured-icon-20261024`. 프론트만교체·다른5컨테이너/집SSH규칙유지·임시검수컨테이너정리. 기존미커밋/AGENTS규약보존, 커밋/푸시없음. 실회원·물리기기검증아님. 다음은 사용자운영화면확인.

## 주목할 크리에이터 제목용 아이콘 제작 (2026-10-24)

- 사용자 요청으로 built-in image_gen에서 분홍·보라·파랑 그라데이션의 큰별빛+작은별빛 아이콘1개를 생성했다. 투명 원본을 `public/brand/featured-creators-v1.png`에 변경없이 복사하고 전체 프롬프트·생성방식을 `public/brand/featured-creators-v1.generation.json`에 저장했다. 인증/등급 표시는 아닌 제목 장식용이다.
- 원본과복사본바이트일치·1254×1254/432011bytes·alpha0~255·투명픽셀 확인. 별도HTML에서22px아이콘/6px간격/14px제목 표시·가로넘침없음을 확인하고 스크린샷 육안검토했다. 최초PIL부재/로컬파일canvasorigin제한은 브라우저 동일PNG data URL 검수로 해결, 증거에 기록했다.
- 증거 `docs/audit/featured-creator-icon-20261024.json`, 제목배치미리보기 `.local/featured-creator-icon-20261024/heading-preview.png`. 이번요청은 이미지제작으로 완료, 실제페이지코드·운영변경없음. 다음 적용요청시 탐색의 공용제목에 재사용한다. 기존미커밋/AGENTS규약보존, 커밋/푸시없음.

## 항목 모아보기 뒤로가기 운영 배포 (2026-10-24)

- 저장한 게시물·좋아요한 게시물·팔로잉·팔로워 목록의 제목 왼쪽에 공용 원형 뒤로가기 버튼을 운영 반영했다. 내 프로필 복귀 목적지와 목업/실서비스 경로를 유지한다. 로컬에는 이전 전수 작업으로 구현돼 있었으나 운영에 텍스트 링크가 남아 있어 이번에 해당4화면을 선택 배포했다.
- 운영499소스 대조 후4파일 수정·공용 BackButton2파일 추가, `crefans-front:collection-back-20261024` 배포. 기존 목록3단위·운영빌드/타입검사 통과. 배포전4화면 재현, 이미지24/운영24검사(Chromium320/1280·WebKit390 ×목업/서비스GET대역 ×4목록)에서44px 클릭영역·22px 화살표·제목왼쪽12px 간격·키보드복귀·가로넘침/JS오류없음 확인. 이미지/운영 모바일·PC 스크린샷 육안검토. 이미지/운영501소스해시·6HTTPS200/APIhealth·frontend restart0/OOM없음 대조.
- 증거 `docs/audit/collection-back-deployment-20261024.json`, 원본 `.local/collection-back-deploy-20261024/`, 복구 `/opt/crefans-backup-collection-back-20261024`. 프론트만 교체, 다른5컨테이너ID/이미지·집SSH규칙 유지. 기존 미커밋과 나머지 미배포 UI 작업 보존, 커밋/푸시없음. 실회원·물리iPhone 검증아님. 임시검수컨테이너 정리. 다음은 사용자 운영화면 확인.

## 설정 구분띠 테두리 제거 운영 배포 (2026-10-24)

- 사용자 요청으로 `https://beta.crefans.com` 프론트를 `crefans-front:settings-divider-color-20261024`로 배포했다. 모바일 설정의 화면전체폭 구분띠는 상하테두리 없이 옅은배경색만 표시한다. 아래 로컬작업의 운영미배포 상태는 해소됐다.
- 운영499파일 대조후 account.module.css의 border-block 선언1개만 제거했다. amd64운영빌드/타입검사·이미지/운영499소스해시 일치. 배포전4/이미지4/운영4환경(Chromium390목업/서비스GET대역·Chromium1280목업·WebKit390목업)에서 모바일6개띠 상하0px, 높이8px/배경색/전체폭/항목좌표와PC동일·넘침없음을 확인했다. 이미지/운영모바일스크린샷 육안검토. HTTPS6경로200·APIhealth·frontend restart0/OOM없음 확인.
- 프론트만교체하고 다른5컨테이너ID/이미지·집SSH규칙 유지. 복구 `/opt/crefans-backup-settings-divider-color-20261024`. 증거 `docs/audit/settings-divider-color-deployment-20261024.json`, 원본 `.local/settings-divider-color-deploy-20261024/`. 임시검수컨테이너 정리. 기존미커밋/AGENTS규약 보존, 커밋/푸시없음. 실회원/물리iPhone검증아님. 다음은 사용자확인, 이번범위 미해결오류없음.

## 설정 구분띠 테두리 제거 (2026-10-24)

- 사용자 요청으로 모바일 설정 그룹/로그아웃 영역 사이 구분띠의 상하1px border-block 선언만 제거했다. 옅은배경색·8px높이·화면전체폭·내용여백을 유지한다. 목업/실서비스 공용CSS이고 PC는 그대로다.
- 수정전4/후4 브라우저환경(Chromium390목업/서비스GET대역·Chromium1280·WebKit390)에서 모바일6개띠 상하0px, 전후좌표/크기/배경/폭 동일·넘침없음, PC동일을 확인했다. WebKit390스크린샷 육안검토. 단일CSS변경으로 전체유닛/새영구테스트 없음.
- 증거 `docs/audit/settings-divider-color-20261024.json`, 원본 `.local/settings-divider-color-20261024/`. 로컬반영, 운영미배포(운영은 settings-categories-20261024 유지). 기존미커밋/AGENTS규약보존, 커밋/푸시없음. 다음배포요청시 이CSS선언삭제1건만선택반영. 물리기기/실회원 검증아님.

## 설정 카테고리·전체폭 구분선 운영 배포 (2026-10-24)

- `https://beta.crefans.com` 프론트를 `crefans-front:settings-categories-20261024`로 배포했다. 설정 상단 전체(기본)/카테고리 칩, 선택그룹 필터·계정관리의 로그아웃/탈퇴, 모바일 서비스안내/PC전환복귀와 화면양끝8px 구분띠를 반영했다. 목업/실서비스 공용이다. 아래 설정카테고리/구분선의 운영미배포 상태는 해소됐다.
- 운영499파일 기준을 대조하고 AccountPages.tsx의 SettingsPage/필요수입과 account.module.css의 설정그룹규칙만 선택했다. 미배포 PASS가입·팔로우/댓글닫기·전수뒤로가기 등 별도변경은 제외했다. 선택본4단위검사·amd64 운영빌드/타입검사·이미지/운영499파일해시 일치. 프론트만 교체, API·worker·admin·DB·proxy5컨테이너ID/이미지와집SSH규칙 유지. 복구 `/opt/crefans-backup-settings-categories-20261024`.
- 이미지12/운영12환경(Chromium320/390/767/768/1280·WebKit390 × 목업/서비스GET대역)에서 전체·개별필터·전체복귀·설정모달/딥링크·드래그/키보드·탐색동일스타일·모바일6개경계좌우0px/8px·PC전환·넘침없음을 검증했다. 운영모바일/PC 화면 육안검토. 실제공개API로390/1280 비로그인설정 접근보호, HTTPS6경로200·APIhealth·frontend restart0/OOM없음을 확인했다. 이미지 첫접속은 서버준비전 ERR_EMPTY_RESPONSE였고 readiness 확인후 전체재검증통과, 최초기록보존. 실회원변경/물리iPhone검증아님.
- 증거 `docs/audit/settings-categories-deployment-20261024.json`, 원본 `.local/settings-categories-deploy-20261024/`. 임시로컬검수컨테이너 정리. 기존미커밋/AGENTS공유UI·검증규약 보존, 커밋/푸시 없음. 이번배포 범위의 미해결 오류 없음. 다음은 사용자운영화면 확인, 다른로컬변경 배포는 별도요청시 선택반영한다.

## 설정 카테고리 칩 필터 (2026-10-24)

- 설정 제목 아래에 탐색과 같은 공용 Chip/ChipRow를 추가했다. 전체를 기본으로 계정 설정·항목 모아보기·공개 설정·알림과 결제·계정 관리·서비스 안내를 선택하면 해당 항목만 표시한다. 로그아웃/탈퇴는 전체 또는 계정관리에서만 표시한다. 서비스안내는 기존대로 모바일전용이고 선택한 채 PC너비로 바꾸면 전체로 돌아간다. 기존 모달/section딥링크와 모바일 전체폭 구분띠를 유지한다. PC에도 카테고리칩이 추가된다.
- 레이어/타입·계정12/ChipRow2 단위검사 통과. Chromium320/390/767/768/1280·WebKit390 ×목업/서비스GET대역12환경에서 그룹필터·전체복귀·계정관리액션·링크·크기전환·마우스드래그(넘침시)·키보드선택·모달·딥링크·탐색과동일스타일·넘침없음을 확인했다. 모바일 전체/선택·PC선택 화면 육안확인. 최초 브라우저검사의 드래그직후 합성키보드입력은 기존 한이벤트루프 클릭억제가 끝난후 실행하도록 보완해 통과했고 로그를 보존했다. 공용ChipRow 동작변경 없음.
- 증거 `docs/audit/settings-categories-20261024.json`, 원본 `.local/settings-categories-20261024/`. 로컬반영, 운영미배포. 기존미커밋보존, 커밋/푸시없음. 물리터치/실회원/운영검증아님. 다음배포요청시 이번설정필터와앞선전체폭구분 변경을 선택반영한다. AGENTS의 공용UI/PROGRESS/증거규약은 기존대로 유지.

## 모바일 설정 화면 전체 너비 구분 (2026-10-24)

- 모바일 설정의 그룹 사이와 로그아웃 영역 앞을 화면 양끝까지 이어지는8px 옅은 배경띠·1px 상하 경계로 나눴다. 내용의16px 안쪽여백을 유지하고767px 이하 설정 최대폭만 해제해 넓은 모바일에서도 경계가 화면 끝에 닿는다. 목업/실서비스 공용CSS이며 PC는 유지한다.
- 수정 전12/후12환경(Chromium320/390/767/768/1280·WebKit390 × 목업/서비스API대역)에서 모바일6개구분띠의 좌우0px·8px높이·여백·넘침없음, PC좌표/크기 전후일치, 모달 열기/닫기12회와 오류없음을 확인했다. 모바일/PC스크린샷 육안 검토. 검증기 첫두실행의 로그아웃버튼폭 가정과NaN직렬화차이를 보완한 뒤 통과했고 최초로그를 보존했다. 제품은CSS만 변경해 전체유닛 반복 없음.
- 증거 `docs/audit/settings-edge-dividers-20261024.json`, 원본 `.local/settings-edge-dividers-20261024/`. 로컬반영·운영미배포, 실회원/물리기기 검증아님. 기존미커밋 작업보존, 커밋·푸시없음. 이전 서비스안내 단일구분선의 모바일스타일은 이번공통그룹구분으로 대체한다.

## 닫기 아이콘 여백 비교·축소 (2026-10-24)

- 댓글 입력바·갤러리·공통모달·토스트·선택팝업5종을 브라우저에서 비교했다. 댓글 X의44px 터치영역을 유지하고 아이콘22→28px, 왼쪽바깥여백16→4px(안전영역 우선), 입력칸과간격8→4px로 줄였다.390px화면의 입력시작68→52px·입력너비254→274px를 실측했다. 갤러리는 셸에서14px로 상속되던 × 글자를28px 공용SVG로 교체하고 버튼패딩6→0px로 맞췄다. 모달·토스트·선택팝업은 비교만하고 유지했다.
- 타입·관련27단위검사, 기존댓글16브라우저검사 통과(PC모바일전용2제외). Chromium320/390·WebKit390에서44px터치·가로넘침없음·닫기동작/3종밀도확인,320px스크린샷육안검토. 첫 비교의진입애니메이션 중간좌표는참고로남기고 완료후값으로 전후대조했다. API대역/VisualViewport키보드대역이며 실제회원·물리기기 검증은아니다.
- 증거 `docs/audit/close-spacing-20261024.json`, 원본 `.local/close-spacing-20261024/`. 로컬반영, 운영미배포. 아래댓글닫기기록의 당시크기값은 이번후속수정으로대체한다. 기존미커밋보존, 커밋·푸시없음. 다음배포시 CommentComposer/MediaOverlay/social CSS의해당변경을 선택한다.

## 현재 화면 복귀 링크 전수 점검·아이콘 통일 (2026-10-24)

- 신규팬·스튜디오·공통UI/preview/service라우터의TS/TSX101파일과탐색후보121곳을검토했다. 텍스트복귀13곳을공용BackButton으로교체하고 기존게시물상세/모바일대화2곳도합쳐15호출부를통일했다. 공지상세·없는공지,팔로잉/팔로워,저장/좋아요,로그인하단,비밀번호재설정,결제복귀,스튜디오작성/수정/없는글·정산·PIN·리포트3종을포함한다. 구형앱과별도관리콘솔은제외했다.
- 원형44px·화살표22px·목적지접근성이름을공유하고 기존href/화면내닫기동작을보존했다. PageTitle.back은제목왼쪽, 로그인하단은기존가운데위치다. 성공후CTA·작성단계·미디어넘김·페이지네이션·메뉴/관련링크는유지한다. 카탈로그는실제링크와화면내복귀둘다시연한다. AGENTS에공용복귀규칙추가.
- 레이어/타입·관련84단위통과. Chromium320/1280·WebKit390에서목업/서비스API대역79브라우저경로검증을완료했고 닫기여백후속변경후관련19검사를다시통과했다.44px/22px/원형·텍스트미노출·목적지/Enter이동·로그인가운데·PC대화버튼미노출·카탈로그를확인했다. 첫단위3실패는PageTitle/NextLink테스트대역보완후해소했고 첫브라우저에서발견된PC대화버튼노출은CSS우선순위를명시해수정했다. 최초실패로그보존.
- 후보별분류/파일목록 `docs/audit/back-navigation-inventory-20261024.json`, 실행증거 `docs/audit/back-navigation-20261024.json`, 원본 `.local/back-navigation-20261024/`. 실API/물리기기/운영검증아님. 로컬반영·운영미배포, 커밋·푸시없음. 이전팔로우아이콘·댓글X와별도PASS가입변경등기존미커밋보존. 배포요청시이목적의선택차이만적용한다.

## 모바일 피드 댓글 입력창 닫기 (2026-10-24)

- 공용 CommentComposer의 입력창 왼쪽에 44×44px X 버튼을 추가하고 피드 카드의 기존 댓글 접기 동작에 연결했다. 해당 카드가 화면 밖에 있어도 댓글과 입력창을 닫을 수 있으며 입력 포커스를 해제해 키보드 영역을 복원한다. 여러 댓글을 연 경우 기존 우선순위에 따라 남은 입력창으로 전환한다. 닫힌 카드의 초안은 기존 접기와 동일하게 초기화되고 다른 열린 카드의 초안은 유지한다.
- 목업/실서비스의 PostCard·CommentsSection 공용 구현에 적용했다. PC와 상세/갤러리의 기존 입력 방식은 유지한다. 레이어·타입검사와 관련 단위27개 통과, Chromium PC/모바일·WebKit 모바일 브라우저16개 통과(PC의 모바일전용2개 제외). 추가3검사에서320/390/767px 폭·44px 터치영역·입력폭·넘침없음·스크롤후닫기/재열기·키보드영역복원을 확인했다. WebKit 화면 육안 검토.
- 증거 `docs/audit/comment-close-20261024.json`, 원본 `.local/comment-close-20261024/`. 실서비스 회귀검사는 API대역이고 키보드는 VisualViewport 대역이므로 실제회원 댓글·물리iPhone 검증은 아니다. 로컬 반영, 운영 미배포. 기존 미커밋/팔로우아이콘 작업과 공통 AGENTS 규약 보존, 커밋·푸시 없음. 배포 요청 시 제품4파일의 이번 변경만 선택한다.

## 탐색 팔로우 상태 아이콘 확대 (2026-10-24)

- 공용 FollowButton의 더하기/체크 아이콘을16→20px로 확대하고 shrink를 막았다. 모바일 탐색 카드의12px override를 제거하고 아이콘/문구 간격을8→4px로 조정해320px 두열 카드에서도 문구가 한 줄을 유지한다. 카드 버튼 높이44.39px는 유지하며 팔로잉 목록/디자인시스템도20px를 공유한다. 프로필커버의 기존12px compact표시는 유지했다. 검색의 일반 텍스트행에는 원래 팔로우버튼이 없어서 새버튼을 추가하지 않았다.
- 기존팔로우/해제확인 단위2개 통과. 로컬3010 Chromium320/390/1280·WebKit390 ×목업/서비스대역8환경에서20px/동일높이/문구한줄/넘침없음, 목업팔로우/해제취소 동작을 확인했다. 별도390/1280 카탈로그2환경과 프로필compact/팔로잉목록2환경도 확인하고 모바일화면 육안검토. 실제회원 팔로우는 변경하지 않았다.
- 검증 보조스크립트의 fixture수입 초기화 오류와 상태변경 후 동적locator 오류를 수정해 재검증했다. 제품동작의 실패로 간주하지 않으며 최초기록 보존. 증거 `docs/audit/follow-icon-20261024.json`, 원본 `.local/follow-icon-20261024/`.
- 로컬 반영, 운영 미배포. 운영은 `support-spacing-20261024` 유지. 기존 미커밋/AGENTS규약 보존, 커밋·푸시 없음. 배포 요청 시 FollowButton.tsx와 creator.module.css의 해당부분만 선택한다. 물리기기 검수는 별도다.

## 고객센터 문의 내역 여백·설정 구분선 운영 배포 (2026-10-24)

- 공통 셸의 제목 margin-top 초기화가 문의 화면의 지정 여백을 덮어써 실제0px였음을390/1280에서 확인했다. `.support .subheading`으로 범위를 지정해 문의 등록 영역과 내 문의 내역 사이32px를 복원했다. 이전 요청의 모바일 설정 구분선(1px/22px 안쪽여백)도 함께 운영 반영했다. 목업/실서비스는 같은 CSS를 사용한다.
- 운영499파일 대조 후 account.module.css의2규칙만 선택해 `crefans-front:support-spacing-20261024`로 배포했다. amd64빌드/타입검사·이미지/운영499소스해시 일치. 프론트만 교체했고 API·worker·admin·DB·proxy의ID/이미지와 집SSH규칙은 보존했다. 복구 `/opt/crefans-backup-support-spacing-20261024`.
- 로컬/이미지/운영 각8환경(Chromium320/390/1280·WebKit390 × 목업/서비스대역)에서32px 실측·문의 빈목록·목업등록후간격·버튼필수입력·모바일설정구분선/PC미노출·가로넘침없음을 확인했다. 모바일/PC스크린샷 육안 검토. 실제 운영 공개API의 고객센터390/1280 화면도32px, TLS6경로200·APIhealth·frontend restart0/OOM없음 확인. 실제 문의는 발송하지 않았다.
- 이미지 첫검사의 WebKit에서 강제 페이지이동 중 Next RSC 사전로딩 취소 오류가 기록됐다. 검사에 네트워크완료 대기를 추가해8환경을 재검증했으며 최초실패를 보존했다. 제품CSS는 바꾸지 않았고 브라우저 사전로딩 자체의 수정으로 주장하지 않는다.
- 증거 `docs/audit/support-spacing-deployment-20261024.json`, 원본 `.local/support-spacing-deploy-20261024/`. 단순CSS2규칙으로 새영구테스트/전체유닛반복 없음. 기존미커밋/AGENTS규약 유지, 커밋·푸시 없음. 앞선 설정구분선의 운영미배포는 이번 배포로 해소됐다. 물리iPhone 검수는 별도다.

## 모바일 설정 그룹 사이 구분선 (2026-10-24)

- 모바일 설정의 계정 관리와 서비스 안내 사이에 기존 경계색 토큰의1px 구분선을 추가했다. 서비스 안내 상단22px 여백을 두고767px 이하에서만 표시한다. 공용 CSS1규칙 변경으로 목업/실서비스에 적용하며 PC는 유지한다.
- 기존3010 서버의 Chromium320/390/767/768/1280 및 WebKit390 총6환경에서 선 두께·스타일·위아래22px 여백·6개 링크 유지·가로넘침 없음·PC미노출을 확인하고 모바일 화면을 육안 검토했다. 단순CSS변경으로 전체유닛/새영구테스트는 수행하지 않았다. 실회원·물리기기 검증은 아니다.
- 증거 `docs/audit/settings-divider-20261024.json`, 원본 `.local/settings-divider-20261024/`. 로컬 반영, 운영 미배포. 기존 미커밋 작업과 AGENTS 공통규약 보존, 커밋/푸시 없음. 배포 요청 시 CSS1규칙만 반영한다.

## 모바일 설정 서비스 안내 운영 배포 (2026-10-24)

- 사용자 배포 요청으로 `https://beta.crefans.com` 프론트를 `crefans-front:mobile-settings-20261024`로 교체했다. 모바일 설정의 서비스 안내6개 링크(서비스 소개·공지사항·고객센터·이용약관·개인정보처리방침·운영정책)가 목업/실서비스 공용으로 표시된다. PC의 기존5그룹은 유지한다.
- 운영499파일 대조 후 AccountPages.tsx/settings 영역과 account.module.css 모바일 규칙만 선택했다. 미배포 PASS/가입 변경을 제외하고 선택본 계정설정1검사·amd64 운영빌드/타입검사·이미지/운영499파일해시를 확인했다. 프론트만 교체했고 다른5컨테이너의ID/이미지와 집SSH규칙을 보존했다. 복구 `/opt/crefans-backup-mobile-settings-20261024`.
- 이미지12환경/운영12환경에서 Chromium320/390/767/768/1280·WebKit390의 목업/실서비스를 검사했다. 모바일6링크의53~54px 터치영역·가로넘침 없음, PC미노출, 각24회 링크이동/설정복귀를 확인했다. 실서비스 로그인 상태는 API대역이며 실제회원/운영계정 변경은 없다. 모바일/PC 화면 육안 확인, HTTPS6경로200·APIhealth·frontend running/restart0/OOM없음 확인. 실제 공개API를 사용한 공지사항/약관/개인정보/운영정책4개 화면도 정상200과본문제목을 확인했다.
- 증거 `docs/audit/mobile-settings-deployment-20261024.json`, 원본 `.local/mobile-settings-deploy-20261024/`. 커밋·병합·푸시 없음, 기존 미커밋 작업/AGENTS공유UI·증거 규약 보존. 아래 모바일설정 작업의 운영미배포 상태는 이번 배포로 해소됐다. 물리iPhone 검수는 별도다.

## 모바일 설정의 서비스 안내 진입 경로 (2026-10-24)

- 모바일(767px 이하) 설정의 계정 관리 다음에 서비스 안내를 추가했다. 서비스 소개·공지사항·고객센터·이용약관·개인정보처리방침·운영정책 6개를 기존 메뉴 행/화살표로 표시하고 basePath를 사용해 목업과 실서비스의 기존 화면에 연결한다. PC 5개 그룹과 로그아웃·회원 탈퇴는 유지한다. 법률 본문/API/권한은 변경하지 않았다.
- 검증: 레이어336파일·타입 검사·기존 계정 테스트11개 통과. 기존3010 서버에서 Chromium320/390/767/768/1280 및 WebKit390의 목업/실서비스 총12환경, 모바일 링크 높이53~54px·가로넘침 없음·PC미노출과 모바일24회 링크 이동/설정 복귀를 확인했다. 실제 서비스 UI는 API대역으로 검증했고 실제 회원·운영 API·물리iPhone 검증이 아니다. WebKit390 목업 화면 육안 확인.
- 증거 `docs/audit/mobile-settings-links-20261024.json`, 원본 `.local/mobile-settings-links-20261024/`. **로컬 반영, 운영 미배포**. 기존 미커밋 작업/PASS 가입 변경과 공통 AGENTS 규약을 보존했다. 커밋·병합·푸시 없음. 다음 배포 요청 시 이 설정 변경만 운영에 선택 반영한다.

## 댓글 없음 문구·모바일 정렬 운영 배포 (2026-10-24)

- 공통 CommentsSection의 빈 댓글 문구를 `댓글이 없습니다`로 변경하고767px 이하의 해당 안내만 가로 가운데 정렬했다. 피드·게시물 상세·갤러리와 목업/실서비스에 공유 적용된다. PC 정렬은 유지했다.
- 기존 운영499파일 대조 후 SocialPages.tsx 문구1개/social.module.css 모바일 규칙1개만 선택해 `crefans-front:empty-comments-20261024`로 배포했다. amd64 운영 빌드·타입 검사와 이미지/실운영499파일해시·이미지ID 대조 통과. 프론트만 교체, 나머지5개 컨테이너ID/이미지와 집SSH규칙 유지. 복구 `/opt/crefans-backup-empty-comments-20261024`.
- 수정 전/후·운영용 이미지·운영 각각 Chromium320/390/1280·WebKit390의4환경에서 상세/피드/갤러리3표면을 검증했다. 실제 텍스트 중심 좌표가 모바일 안내영역 중심과1px미만 차이, PC기존정렬·문구·목업댓글 등록후안내소멸·플로팅입력 하단위치를 확인했다. 모바일/PC 화면 육안 검토. HTTPS6경로200·restart0/OOM없음 확인.
- 증거 `docs/audit/empty-comments-deployment-20261024.json`, 원본 `.local/empty-comments-deploy-20261024/`. 문구/CSS범위로 새영구유닛/전체유닛 반복 없음. 실계정댓글 게시·물리iPhone검수는 하지 않았다. 미커밋 작업/AGENTS공유UI·증거 규약 보존, 커밋·병합·푸시 없음. 이번 요청 운영 반영 완료, 다음은 사용자 확인이다.

## 갤러리·모바일 댓글 입력 운영 배포 (2026-10-24)

- 사용자 배포 요청으로 `https://beta.crefans.com` 프론트를 `crefans-front:gallery-comments-20261024`로 교체했다. 갤러리 진입 즉시 하단 댓글 입력, 목록 접기/패널3단계·미디어 확대 복원 시 초안 유지, 모바일 상세/피드 공용 입력바도 함께 반영했다. PC는 기존 펼친 목록의 textarea다. 아래 갤러리 및 모바일댓글 입력바의 운영 미배포 기록은 이번 배포로 해소됐다.
- 기존 운영498파일을 대조하고 변경6파일+공통컴포넌트1파일만 선정했다. 선정 소스 레이어/타입/관련32검사, amd64 운영 빌드 통과. 이미지/실운영499파일해시·이미지ID 일치. 프론트만 교체했고 API·worker·admin·DB·proxy5개 컨테이너ID/이미지와 집SSH규칙은 유지했다. 별도 PASS/가입 미배포 변경은 제외했다.
- 운영용 이미지24개/운영24개 브라우저 검사 통과(각 PC의 모바일전용3개 제외). Chromium PC/모바일·WebKit 모바일에서 하단고정·320/390/767폭·초안/등록·중복 방지/실패 재시도·댓글 닫힘/잠긴글·목록조회 지연·이전/다음글·갤러리3단계/확대/넘김·GNB/메시지·프로필 확대 회귀를 확인했다. 카탈로그390/1280 네 상태, 운영 실제 비로그인 피드GET/health/로그인, HTTPS6경로200·restart0/OOM없음 확인. 배포 전후 모바일/PC 화면 육안 검토.
- 검증 보조 스크립트의 파일명 치환으로 카탈로그 첫 실행이 문법오류였다. 제품 코드 변경 없이 보조 스크립트만 수정해 통과했고 최초 실패 로그를 보존했다. 증거 `docs/audit/gallery-comments-deployment-20261024.json`, 원본 `.local/gallery-comments-deploy-20261024/`, 복구 `/opt/crefans-backup-gallery-comments-20261024`.
- 실서비스 댓글 동작은 API대역이며 실계정 댓글을 게시하지 않았다. 물리 iPhone 키보드 검수는 별도다. 커밋·병합·푸시 없음, 기존 미커밋 작업과 AGENTS의 공유UI/검증 규약 유지. 다음은 사용자 운영 화면 확인이며 이번 배포 범위에 남은 오류 없음.

## 갤러리 모바일 댓글 입력 항상 표시 (2026-10-24)

- 모바일 갤러리를 열면 기존 공용 댓글 입력바를 바로 표시한다. 댓글 목록은 펼칠 때 조회하며 접기/펼치기에도 초안을 보존한다. 패널3단계/미디어 확대·복원과 키보드 높이 보정은 기존 CommentDock을 그대로 사용한다. 이전/다음 게시물은 새 입력 상태로 전환하고 댓글 닫힘/잠긴 글 제한을 유지한다. PC는 목록을 펼쳐야 textarea가 나타난다. 목업·실서비스 공용이다.
- 수정 전 입력창 누락을 브라우저 실패로 재현하고 수정 후 레이어·타입·300개 단위 검사와19개 브라우저 검사(PC 모바일전용2개 제외)를 통과했다. Chromium PC/모바일·WebKit 모바일의320/390/767폭, 초안/접기/3단계/확대·키보드 대역, 서비스 API대역 실패/중복 전송/재시도/다음글/닫힌댓글/잠긴글, 기존 갤러리·프로필 확대 회귀를 확인했다. 모바일/PC 초기 화면 육안 검토.
- 증거 `docs/audit/gallery-comment-dock-20261024.json`, 원본 `.local/gallery-comment-dock-20261024/`. **로컬 반영, 운영 미배포**. 기존 모바일댓글 입력바 전체도 아직 운영에 포함되지 않았다. 현재 운영은 `message-time-20261024`. 실계정 댓글 게시·물리 iPhone 키보드 검수는 하지 않았다. 기존 미커밋 작업 보존, 커밋·병합·푸시 없음. 공유UI/검증 지침 유지.

## 메시지 날짜·시간 색상 운영 배포 (2026-10-24)

- 사용자 운영 배포 요청으로 `https://beta.crefans.com` 프론트를 `crefans-front:message-time-20261024`로 교체했다. 선택된 대화의 시간만 파랗게 하던 CSS1규칙을 제거해 목록/대화방 날짜·시간이 공통 회색을 사용한다. 목업·실서비스·스튜디오가 동일한 MessagesPage/CSS를 사용한다.
- 운영498파일을 대조하고 social.module.css의1규칙 삭제만 선정했다. amd64 운영 빌드/타입 검사 통과, 이미지/운영498파일해시·이미지ID 일치. 프론트만 교체했으며 API·worker·admin·DB·proxy5컨테이너의ID/이미지는 유지했다. DB/회원/실메시지 변경·SSH규칙 변경 없음. 별도 모바일댓글/PASS 작업은 제외했다.
- 이미지4/운영4 브라우저 검사 통과: Chromium390/1280·WebKit390 팬 메시지와 Chromium1280 스튜디오 메시지. 선택/비선택·대화 전환 후 회색, 대화방 날짜/시간, 읽지 않은 행 노란 배경/빨간 점, 가로넘침 확인. 운영 모바일/PC 화면 육안 검토. HTTPS6경로200·API health, 프론트 running/restart0/OOM없음 확인. 날짜/시간 브라우저 검사는 운영 목업 데이터로 진행했으며 실제 회원 대화를 열지 않았다.
- 증거 `docs/audit/message-time-deployment-20261024.json`, 원본 `.local/message-time-deploy-20261024/`, 복구 `/opt/crefans-backup-message-time-20261024`. 아래 로컬 기록의 미배포 상태는 해소됐다. 기존 미커밋 작업·AGENTS 공용UI/검증 규약 유지. 단순CSS로 전체 유닛 반복 없음, 커밋·병합·푸시 없음. 다음은 사용자 화면 확인이며 이번 범위의 미해결 사항 없음.

## 메시지 날짜·시간 색상 통일 (2026-10-24)

- 사용자 요청에 따라 메시지 목록에서 선택된 대화의 시간만 파랗게 만드는 CSS1규칙을 제거했다. 선택/비선택 모두 기존 `--cf-color-textMuted` 회색을 사용하고 대화방의 날짜·시간도 동일 색상을 유지한다. 공용 MessagesPage/CSS라 목업·실서비스·스튜디오에 함께 적용된다.
- 기존3010 서버의 수정 전4/후4 검사 통과: Chromium390/1280·WebKit390 팬 메시지와 Chromium1280 스튜디오 메시지. 선택 시간 rgb(37,99,235)→rgb(108,114,131), 대화 변경 후 회색·대화방 날짜/시간·가로넘침 확인. 초기 목록의 미확인 노란 배경·빨간 점·선택 상태는 색상 외 전후 일치. 모바일 화면 육안 검토했다.
- 증거 `docs/audit/message-time-color-20261024.json`, 원본 `.local/message-time-color-20261024/`. 단순CSS1규칙으로 전체 유닛을 반복하지 않았다. **로컬 완료, 운영 미배포**. 커밋·병합·푸시 없음, 기존 미커밋 작업 보존. AGENTS의 공용 컴포넌트/검증 규약 유지. 다음 배포 요청 시 반영하며 이번 범위의 미해결 사항 없음.

## 홈·탐색 검색 디자인 운영 배포 (2026-10-24)

- 사용자 배포 요청에 따라 `https://beta.crefans.com`의 프론트를 `crefans-front:creator-search-20261024`로 교체했다. 홈의 검색창 디자인을 공용 CreatorSearch로 탐색/카탈로그에도 적용하며 목업·실서비스가 같은 구현을 사용한다. 홈은 링크, 탐색은 실제 입력으로 기존 검색·필터 동작을 유지한다.
- 운영496파일을 기준으로 변경5개/추가2개만 선택했고 amd64 운영 빌드·타입 검사를 통과했다. 이미지/운영498파일해시와 이미지ID 일치. API·worker·admin·DB·proxy5개 컨테이너는 ID/이미지가 그대로이며 DB migration/실계정 변경은 없다. 집SSH 규칙과 기존 미배포 댓글입력/PASS 작업을 유지했다.
- 이미지7개/운영10개 브라우저 시나리오 통과. Chromium320/390/1280·WebKit390의 목업, 실제 모델 API대역390/1280, 카탈로그4상태 및 운영 실API Chromium390/1280·WebKit390에서 스타일·검색·이동을 검증했다. 운영 실검색은 정상200·success이며 결과0명으로, 데이터 있는 필터 동작은 목업/대역 증거와 구분한다. HTTPS6경로200·API health, 프론트 running/restart0/OOM없음 확인. 배포 이미지와 운영 모바일/PC 화면을 육안 검토했다.
- 첫 준비 검사에서 카탈로그의 미배포 댓글 작업과 인접한 문맥 때문에 패치 검사가 실패했다. 변경 범위는 그대로 두고 문맥을 좁혀 다시 대조했다. 실패 기록 보존, 운영 영향 없음. 증거 `docs/audit/creator-search-deployment-20261024.json`, 원본 `.local/creator-search-deploy-20261024/`, 복구 `/opt/crefans-backup-creator-search-20261024`.
- 아래 검색 디자인의 운영 미배포 상태는 이번 배포로 해소됐다. AGENTS의 공유 UI/검증 규약 유지. 물리기기/전체 서비스 회귀 검수는 별도이며 커밋·병합·푸시는 하지 않았다. 다음은 사용자 화면 확인이며 이번 범위의 미해결 항목은 없다.

## 홈·탐색 검색 디자인 통일 (2026-10-24)

- 홈 검색 디자인을 탐색에도 적용해 달라는 요청. `CreatorSearch`와 전용 CSS를 공용으로 만들고 홈/탐색의 중복 표시 스타일을 교체했다. 홈의46px 높이·24px 모서리·14px 글자·20px 아이콘·11px/14px 여백을 유지하며 목업/실서비스에 함께 적용한다. 홈은 이동 링크, 탐색은 검색 입력으로 동작한다. 페이지별 콘텐츠 폭·기존 검색/필터 모델은 유지한다.
- 디자인 시스템 서비스 UI에 같은 컴포넌트의 링크·입력·읽기 전용·비활성4상태를 등록했다. 카탈로그의 상위 링크 색상이 검색창을 덮어쓰던 문제도 해당 컴포넌트 안에서 보완했다. AGENTS의 공용 UI·카탈로그·증거 규약을 그대로 따른다.
- 검증: 레이어·타입·관련 기존31개 검사 통과. 기존3010 서버에서 Chromium320/390/1280·WebKit390 목업4환경, 실제 서비스 모델 API대역390/1280, 카탈로그1환경 통과. 변경 전 홈과 높이·여백·간격·모서리·배경·테두리·글자·아이콘 수치 일치, 검색/빈 결과 초기화/카테고리/URL검색·키보드 이동·포커스·가로넘침을 확인했다. 모바일/PC·카탈로그 화면 육안 검토. 최초 포커스 검사는 보이지 않는 outline의 너비를0으로 가정해 실패하여 outline-style:none 판정으로 교정했고 실패 기록을 보존했다.
- 증거 `docs/audit/creator-search-20261024.json`, 원본 `.local/creator-search-20261024/`. **로컬 완료, 이번 검색 변경은 운영 미배포.** 서비스 동작 검사는 API응답 대역으로 실서버·실기기 검증이 아니다. 기존 미커밋 작업 보존, 커밋·병합·푸시 없음. 다음 운영 배포 요청 시 이 범위를 반영한다.

## 모바일 GNB 아이콘28px 운영 배포 (2026-10-24)

- 사용자 배포 요청으로 `crefans-front:gnb-size-20261024`를 운영 반영했다. 모바일 공용 GNB 아이콘21→28px, 프로필 사진24→28px. 56×48px 클릭 영역·간격·미확인 빨간 점·PC21px는 유지한다.
- 기존 운영496파일을 대조하고 `service.module.css`의 모바일 크기2규칙만 선정했다. amd64 Next production build/타입 검사 통과, 이미지·운영496파일해시 일치. 프론트만 교체했으며 API·worker·admin·DB·proxy의 컨테이너ID/이미지와 집SSH 규칙을 보존했다. DB migration/회원 변경 없음. 별도 미배포 댓글입력/PASS 작업은 제외했다.
- 이미지10/운영10 브라우저 검사: Chromium320/390/767/1280·WebKit390의 목업/실서비스 셸에서5개 아이콘·아바타28px, 터치영역·하단위치·가로넘침·PC불변 및 모바일 탐색 이동/active 확인. 운영6개 HTTPS경로200·실API health·서비스 연결오류 없음, 프론트 running/restart0/OOM없음. 운영390px 화면2개 육안 확인. 이미지 최초 검사는 기동 전 접근 ERR_EMPTY_RESPONSE여서 준비 완료 후10개 재검증했으며 실패 로그를 보존했다.
- 증거 `docs/audit/gnb-icon-size-deployment-20261024.json`, 원본 `.local/gnb-icon-size-deploy-20261024/`, 복구 설정 `/opt/crefans-backup-gnb-size-20261024`. 단순CSS2규칙으로 전체 유닛은 반복하지 않았고 물리기기 검수는 아니다. 커밋·병합·푸시 없음. 아래 GNB 확대의 미배포 상태는 해소됐으며 별도 미결정 사항 없음.

## 모바일 GNB 아이콘 확대 (2026-10-24)

- 요청에 따라 공용 모바일 하단 GNB의 아이콘21px·프로필 사진24px를 모두28px로 확대했다. service.module.css의767px 이하 규칙2개만 추가해 목업·실서비스·사진 없는 기본 아바타에 동일 적용했다. 56×48px 클릭 영역·간격·빨간 미확인 점·PC 사이드바21px는 보존한다.
- 검증: 기존3010 서버에서 수정 전10/후10 레이아웃 검사. Chromium320/390/767/1280·WebKit390에서 목업/실서비스 셸의5개 크기·44px이상 터치영역·화면하단·가로넘침·PC불변을 측정했다. 모바일 탐색 이동/active도 확인하고390px 두 화면을 육안 검토했다. 실제 서비스는 로컬API 미접속 오류 상태여서 레이아웃/기본 아바타만 검증했으며 API정상연동으로 확대하지 않는다.
- 증거 `docs/audit/gnb-icon-size-20261024.json`, 원본 `.local/gnb-icon-size-20261024/`. 단순CSS크기 변경으로 새로운 영구테스트·전체유닛재실행은 하지 않았다. **로컬 반영, 운영 미배포**, 커밋·푸시 없음. 기존 미커밋 작업 보존. 별도 미결정 사항은 없으며 운영 반영은 다음 배포 요청 시 진행한다.

## 인증 크리에이터 배지 운영 배포 (2026-10-24)

- 사용자 요청으로 `creator-verification-20261024` API·worker·독립 관리자·프론트를 운영 반영했다. 목업 모카·지우·북부대공(시온), 기존 하늘의 닉네임 오른쪽 배지가 프로필·피드·탐색·랜딩 등 공용 UI에 표시된다. 운영 콘솔에서 활성 ADMIN/SUPER_ADMIN이 부여·해제할 수 있으며 PASS와 별개다.
- 직전 운영 front493/server183파일을 대조한 뒤 배지 범위만 선택했다. 프론트12변경/3추가, 서버6변경/1migration추가, 관리자 Console.tsx를 반영했다. 운영에 `20261024120000_creator_verification` 하나만 적용했으며 기본false·NOT NULL 확인. 실제 크리에이터0명이라 계정 부여/해제는 수행하지 않았다. 별도 모바일 댓글 입력바·PASS 보류 가입 작업은 배포에 포함하지 않았다.
- 선택 소스 검사: front299, API/권한·감사·Swagger23, admin5와 격리DB 실제API 관리자 E2E1 통과. 세 amd64 이미지 빌드 및 이미지 브라우저6 통과. 운영 PC/모바일 Chromium·WebKit 브라우저6과 TLS HTTP18 통과. 서비스 화면의 인증/해제 브라우저 검사는 API 대역이며 운영 실계정 검증과 구분한다. 운영 front496/server184소스해시·이미지 일치, DB/proxy ID 유지·교체4서비스 running/restart0/OOM 없음, 집 SSH 지속 규칙 보존.
- 첫 운영 WebKit 검사에서 빠른 페이지 전환의 Next 사전 로딩 취소가 검출되어 로딩 완료 후 이동하도록 검사를 보완하고6개를 재검증했다. 실패 로그/trace를 보존했고 제품 사전 로딩 오류 자체를 수정했다는 주장은 하지 않는다. 검증 스크립트의 compiled 경로 오기와 증거 파일명 충돌도 교정해 재실행했다. PC·모바일 화면 육안 확인.
- 배포 증거: `crefans_front/docs/audit/creator-verification-deployment-20261024.json`, 원본 `crefans_front/.local/creator-verification-deploy-20261024/`. 복구 설정 `/opt/crefans-backup-creator-verification-20261024`. 이전 관리자 standalone에는 원본소스가 없어서 과거감사17파일+이미지로 비교했다는 한계를 기록했다. 커밋·병합·푸시 없음. 아래 배지 구현/목업의 미배포 기록은 이번 배포로 해소됐다. 물리기기·실계정 인증 판정 정책·기타 출시 검수는 별도다.

## 목업 인증 배지 대상 추가 (2026-10-24)

- 요청한 모카·지우·북부대공(시온)의 공통 목업 데이터를 확인했다. 모카·지우는 이미 인증 true였으며 시온도 true로 바꿨다. 기존 하늘의 인증은 유지했다. 랜딩·탐색·프로필·피드는 같은 크리에이터 데이터를 사용한다. 실제 운영 계정 상태는 바꾸지 않았다.
- 기존 배지 브라우저 검사의 인증 예시에 세 인물을 포함하고, 미인증 대조 대상을 서연으로 바꿨다. PC·모바일 Chromium·모바일 WebKit의 기존 브라우저 검사 3개 통과. 검증 기록: `docs/audit/creator-badge-fixtures-20261024.json`. 배지의 이전 구현 기록은 당시 결과이며 이 목업 데이터 변경의 최신 증거는 새 기록을 따른다.
- 로컬 반영, 운영 미배포. 다음 배포 시 앞서 완성한 배지 기능과 함께 반영한다. 별도 미결정 사항 없음.

## 인증 크리에이터 배지 (2026-10-24, 로컬 구현)

- 사용자 결정: 운영자가 직접 부여·해제하며 PASS 본인인증과 분리한다. 생성형 이미지로 파란 체크 배지를 만들고 공통 CreatorName에 적용했다. 목업 하늘·모카·지우 예시와 미인증 비교 예시, 프로필·피드·탐색·멤버십·메시지·댓글·팔로잉/팔로워 및 디자인 카탈로그를 공유한다.
- 서버 Creator.is_verified 기본 false + migration, 활성 ADMIN/SUPER_ADMIN 전용 PUT /api/v1/admin/creators/:id/verification, 수정 필드 허용목록, 트랜잭션/행 잠금/변경 이력과 공개 isVerified 응답을 연결했다. 별도 관리자 콘솔에서 부여/해제 확인, 저장 실패 표시와 재조회. 일반 회원/PASS/광고 상태로 자동 부여되지 않는다.
- 검증 범위: 프론트300검사, API/권한/감사/Swagger23검사, 관리자5검사, 실제 API·격리 DB 관리자 E2E1 및 프론트 PC/모바일 Chromium·WebKit 6개. 화면·긴 이름·미인증·해제·실패/취소·권한 거부·중복 해제 감사 이력 대조. 문서 계약은 API100개(유저56/스튜디오37/콘솔26), migration17개. 증거는 front/docs/audit/creator-verification-20261024.json.
- 로컬 개발 DB와 격리 테스트 DB에 새 migration을 적용했다. 운영 DB/앱 미배포, 커밋·푸시 없음. 기존 모바일 댓글 입력바 등 미커밋 작업 보존. 운영 배포는 migration → API·콘솔·프론트 순서이며 기존 화면 인증 상태는 다음 조회 시 갱신된다. 실제 기기 검수·인증 판정 정책 자체는 검증 범위 밖이다.

## 최신 UI 수정 (2026-10-24) — 모바일 댓글 하단 한 줄 입력바

- 공용 `CommentComposer`와 `CommentDock`을 추가해 767px 이하에서 게시글 상세/피드 댓글은 GNB 바로 위, 갤러리는 상세 패널 하단에 한 줄 입력을 고정했다. 44px 위 화살표 등록 버튼, 빈 값/등록 중 비활성, 한글 조합 Enter 방지, 실패 초안/오류 유지, 성공 초안 초기화. 여러 피드 댓글은 하나의 입력바와 게시물별 초안을 사용하며 각 목록의 댓글 쓰기로 전환한다.
- 모바일 키보드가 보이는 영역을 줄이는 경우 VisualViewport로 셸/갤러리 높이를 보정하고 팬 GNB를 잠시 숨긴다. 갤러리 확대/축소에서도 초안을 유지한다. 입력은 모달 DOM 안에 있으며 Tab/Shift+Tab 순환을 명시적으로 처리해 WebKit에서 등록 버튼을 건너뛰지 않도록 했다. PC textarea, 읽기 전용 작성 미리보기, 잠긴/댓글 닫힌 게시물의 제한은 유지했다. 목업/실서비스/디자인 카탈로그 공용이다.
- 검증: 레이어/타입 및 기존298검사 통과. Chromium PC·모바일과 WebKit 모바일에서 21개 E2E 통과(PC에 해당하지 않는 모바일 전용3개 제외). 상세·스크롤·320/767폭·다중 글 초안·갤러리3모드/확대·키보드 높이 대역·IME·중복 전송 방지·API 실패/재시도·권한/댓글 닫힘·기존 GNB/메시지/프로필 확대 회귀 확인. 카탈로그390/1280 네 상태 및 모바일/PC 화면 육안 검토. 실서비스 검사는 API 대역을 사용했고 실제 댓글을 외부에 게시하지 않았다.
- 최초 검사에서 React provider로 인한 테스트 트리 조회 변경, Next route announcer까지 잡힌 오류 selector, 갤러리 진입 애니메이션 중 좌표 비교를 수정했다. WebKit Tab 이동 문제는 제품 코드를 보완했다. 실패 원본과 최종 결과를 보존했다. 증거 `docs/audit/mobile-comment-composer-20261024.json`, 원본 `.local/mobile-comment-composer-20261024/`. **로컬 완료·운영 미배포**, 물리 iPhone 키보드 미검증. 커밋/병합/푸시 없음. AGENTS 공유 UI/검증 규약 유지. 다음은 사용자 확인 후 해당 범위의 배포다.

## 최신 운영 배포 (2026-10-24) — 지우 v2·멤버십 안내·상세 뒤로가기

- 사용자 운영배포 요청에 따라 `https://beta.crefans.com` 프론트를 `crefans-front:membership-ui-20261024`로 교체했다. 지우 사진5장 v2, 잠긴 게시물의 멤버십 이름/가격·혜택 레이어, 게시글 상세 아바타 왼쪽 뒤로가기 및 공통 Dialog 키보드 동작이 반영됐다. 아래 세 로컬 미배포 기록은 이번 배포로 해소됐다.
- 기존 운영486개 실행 파일 해시를 대조하고 변경10파일+신규7파일만 선정했다. 선택된 소스의 레이어·타입·297개 검사와 amd64 빌드 통과, 새 이미지/운영493파일 및 공개 PNG10개(v1 보존+v2) 해시 일치. 가입/PASS 등 미선택 변경은 제외했다. 프론트만 교체했고 API/worker/DB/admin/proxy 컨테이너 ID 및 집 SSH 규칙을 보존했다. 복구 설정 `/opt/crefans-backup-membership-ui-20261024`.
- 배포 이미지와 운영 각각 지우/멤버십 안내/뒤로가기의 Chromium320/390/1280·WebKit390 검증, 서비스 모델 API 대역의 멤버십320/1280·뒤로가기390/1280, 카탈로그4상태·기존 결제 상세 모달 키보드 회귀 통과. 운영 실제 API의 비로그인 피드/로그인은 Chromium390/1280·WebKit390에서 확인했다. 서버 health/10경로200·프론트 running/restart0·OOM 없음 확인. 모바일/PC 화면도 육안 검토했다.
- 증거 `docs/audit/membership-ui-deployment-20261024.json`, 원본 `.local/membership-ui-deploy-20261024/`. 생성 사진은 목업/에셋 랜딩에 적용되며 실제 운영 DB 인물/글 추가는 없다. 실계정 구매·카드 실행·물리 iPhone 검수는 이번 범위 밖이다. 커밋/병합/푸시는 수행하지 않았다. AGENTS 공유 UI·검증 규약 유지. 다음은 사용자 운영 확인 후 남은 별도 작업을 이어간다.

## 최신 목업 사진 수정 (2026-10-24) — 지우 자연스러운 배경 v2

- 운영 배포 전 지우 사진의 AI 같은 배경을 개선해 달라는 요청. built-in imagegen으로 기존5장(프로필·배경·바닷길·캠핑·커피)을 각각 참조 편집했다. 얼굴/의상/포즈를 유지하면서 강한 역광·과도한 물빛·알프스형 산세를 평범한 산책로·해안길·저수지 캠핑장과 부드러운 자연광으로 바꿨다. 결과5장 육안 확인. 사실적인 느낌은 시각 판단이며 실사진으로 주장하지 않는다.
- `public/illustrations/creators/jiwoo/*-v2.png`와 `generation-v2.json`에 저장했고 v1/생성 원본을 보존했다. 공유 landing.ts와 게시물 fixture는 이미지 경로만 갱신했다. 인원/게시물 수·문구·권한 변경 없음. 랜딩·탐색·프로필·피드에서 사용한다.
- 검증: 레이어·타입 통과, 원본/프로젝트 복사/로컬 HTTP5장 해시 일치, Chromium320/390/1280·WebKit390의 프로필/배경 확대·캠핑 갤러리·피드/미디어/소개·여행 필터·탐색·preview/service 에셋 랜딩·상세3경로 확인 및 모바일/PC 육안 검토. 최초 브라우저 검사의 응답 변수 오류는 스크립트 수정 후 네 환경 재검증했고 실패 로그 보존. 이미지 참조 변경이므로 제품 단위 테스트를 추가/전체 재실행하지 않았다.
- 증거 `docs/audit/jiwoo-natural-20261024.json`, 원본 `.local/jiwoo-natural-20261024/`, 제작 기록 `docs/creator-image-variety.md`. **로컬 완료·운영 미배포.** 운영은 jiwoo-20261024(v1), 직전 멤버십 안내 레이어·상세 뒤로가기 수정도 미배포다. 커밋/병합/푸시 없음. 다음은 사용자 확인 후 준비된 범위의 운영 배포이며 AGENTS의 공유 UI/증거 규약을 유지했다.

## 최신 UI 수정 (2026-10-24) — 게시물 상세 뒤로가기 위치

- 게시물 상세의 원형 뒤로가기 버튼을 작성자 아바타 왼쪽 같은 줄로 이동했다. 기존 공용 버튼의 44×44px 클릭 영역·22px 화살표·피드 복귀 경로를 유지하고 아바타 간격10px, 더보기 메뉴 오른쪽 정렬을 적용했다. 목업/실서비스가 같은 PostHeading/PostDetailPage를 사용한다.
- 검증: 레이어·타입 검사와 관련 기존 검사27개 통과. Chromium320/390/1280·WebKit390에서 공개/잠긴 상세의 좌표·간격·화면 넘침·피드 이동, 피드/갤러리에 추가 복귀 버튼 없음·없는 게시물 복귀를 확인했다. 실제 서비스 모델/라우터는 API 대역390/1280에서 같은 배치와 /service/feed 이동을 확인했다. 모바일/PC 스크린샷 육안 검토 완료.
- 증거 `docs/audit/post-detail-back-20261024.json`, 원본 `.local/post-detail-back-20261024/`. **로컬 반영 완료, 운영 미배포.** 실기기·실계정 검증은 아니며 커밋/병합/푸시 없음. 기존 미커밋 변경과 지우 운영 배포는 보존했다.

## 최신 UI 수정 (2026-10-24) — 멤버십 이름·가격/혜택 안내 레이어

- 잠긴 게시물의 숫자 레벨 안내를 크리에이터가 설정한 멤버십 이름(예: 백스테이지 이상)으로 바꿨다. `getPostMembershipOffer`를 피드/상세와 프로필 미디어 탭에서 공유하며 상품 전용은 해당 상품만, 최소 레벨은 같은 크리에이터의 해당 레벨 이상 상품만 안내한다. 이름이 없으면 일반 안내, 비활성/빈 상품은 가입 링크 없이 표시한다.
- `PostMembershipNotice`의 멤버십 안내 버튼은 공통 Dialog를 연다. PC 중앙 레이어/모바일 바텀시트에 월 가격·설명·혜택을 표시하고 선택 시 기존 멤버십 페이지의 plan 쿼리로 이어진다. 안내 열기로 결제/구독 요청을 보내지 않는다. 실제 서비스·목업 공용이며 스튜디오의 최소 레벨 작성 미리보기에도 현재 상품 목록을 전달한다.
- 실제 API는 이미 작성자 profile.plans를 반환하지만 프론트 피드/더 보기/게시물 상세에서 갱신하지 않던 부분을 보완했다. bootstrap의 오래된 이름/가격보다 해당 응답의 최신 정보(빈 목록 포함)를 사용한다. 서버/API 계약·접근권한·구독 snapshot은 변경하지 않았다.
- 디자인 카탈로그에 가입 가능/판매 중단/빈 목록/읽기 전용을 등록했다. 공통 Dialog의 키보드 순환과 WebKit 닫힘 후 버튼 복귀를 보완했다. 첫 브라우저 검사에서 발견한 포커스 이탈과 단계별 재시험 실패는 원본 로그로 보존하고 최종 검사를 통과했다. W3C APG 모달 문서(2026-10-24)를 참고했으며 닫기 자동 강조 대신 제목 초기 포커스는 유지한다.
- 검증: check 레이어/타입/298개, Chromium320/390/1280·WebKit390 목업4환경, 실서비스 어댑터 API대역320/1280의 피드/상세·상품 전용/판매 중단/빈 목록, 카탈로그4상태·기존 결제 상세 Dialog 키보드 회귀 통과. 가격/혜택·열기 시 URL 유지·선택 상품 경로·Escape/외부 클릭/닫기·양방향 Tab·포커스 복귀·화면 넘침 확인 및 모바일/PC 육안 검토.
- 증거 `docs/audit/membership-offer-20261024.json`, 로그/화면 `.local/membership-offer-20261024/`. **로컬 완료, 운영 미배포**(현재 운영은 지우 배포). 실기기·실계정·금융 실행/커밋/병합/푸시는 하지 않았다. 다음은 사용자 검토 후 해당 범위의 운영 배포다. AGENTS의 공유 컴포넌트·증거 규약 유지.

## 최신 운영 배포 (2026-10-24) — 지우 여행·캠핑 콘텐츠만 반영

- 사용자 요청에 따라 `https://beta.crefans.com`에 프론트 `crefans-front:jiwoo-20261024`를 배포했다. 지우 프로필·전용 배경·사진5장, 소개/태그와 공개2개·레벨1전용1개 게시물이 랜딩·탐색·프로필·피드에 반영됐다. 기존 travel 경로 유지, 다른 인물과 인원수8명은 그대로다.
- 운영 기준480개 런타임 파일을 대조한 뒤 데이터2파일과 지우 에셋/생성기록6파일만 선택했다. 새 이미지/운영486파일·공개PNG5개 해시 일치, amd64 빌드 통과. 프론트만 교체했고 API·worker·DB·관리콘솔·프록시 컨테이너 ID와 집 SSH 규칙을 보존했다. 복구 설정 `/opt/crefans-backup-jiwoo-20261024`.
- 배포 이미지와 운영 각각 Chromium320/390/1280·WebKit390 네 환경에서 사진/배경 확대·갤러리 다음 사진·피드/미디어/소개·여행 필터3글·탐색·preview/service 에셋 랜딩·게시물3경로를 확인했다. 운영10경로200·API health·프론트 running/restart0, 모바일/PC 화면 육안 확인. 실제 iPhone 검수는 아니다.
- 첫 WebKit 검사는 급속한 전체 페이지 이동 중 Next 사전로딩 요청 취소로 실패했다. 배포 전 기존 운영본에서도 같은 오류를 재현했고, 전환 전 요청 완료를 기다리는 검사로 네 환경을 통과했다. 제품 사전로딩 자체를 수정한 것은 아니다. 초기 파일 인벤토리에서 Dockerfile을 빠뜨린 준비 검사도 교정했으며 실패 로그를 증거에 보존한다.
- 증거 `docs/audit/jiwoo-deployment-20261024.json`, 원본 `.local/jiwoo-deploy-20261024/`. 운영 목업/에셋 랜딩 배포이며 실제 운영 DB 크리에이터·게시물을 추가하지 않았다. 가입 개방 등 미선택 작업과 커밋/병합/푸시는 그대로 미실행. 아래 지우 로컬 미배포 기록은 이번 배포로 해소됐다.

## 최신 목업 콘텐츠 (2026-10-24) — 인물 구성 조사·지우 여행/캠핑

- 요청: 먼저 목업 크리에이터의 추가 필요 인원을 조사하고 지우의 실사 여행/캠핑 프로필·배경·게시물을 보강. 조사 시작8명/13게시물, 뷰티·게임 인물0명, 예린(피트니스/라이프스타일) 게시물0개, 서연은 멤버 전용1개, 민지·수아도0개였다.6명은 전용 cover 없이 프로필 사진을 배경으로 재사용했다. 수아는 민지의 기존 원본 사진을 사용한다.
- 권장: 기존 테마를 유지할 때 신규 뷰티1명+게임1명으로 총10명. 현재 카테고리 범위에 근거한 콘텐츠 구성 판단이며 업계 의무 기준은 아니다. 인원 증가보다 예린·서연 콘텐츠 보강 우선, 하늘은 배경만, 시온은 별도 배경/보조 사진, 민지·수아는 후속 정리. 수아의 빈 프로필을 QA 사례로 남길 수 있다. 신규 인물은 생성하지 않았다.
- 지우의 가상 성인 얼굴 참조를 유지한 built-in image_gen 사진5장(트레일 프로필/호숫가 배경/바닷길/캠핑/커피)을 `public/illustrations/creators/jiwoo/`에 원본과 동일하게 저장했다. 전체 프롬프트/원본 경로는 generation.json. landing.ts 공유 지우 데이터와 fixture만 변경해 소개·태그·프로필·배경 및 공개2/레벨1전용1 게시물로 구성했다. 기존 travel 경로 유지, 총8명/15게시물. 다른 인물·멤버십 가격·권한·공통 UI는 변경하지 않았다.
- npm run check 레이어/타입/292개 통과. Chromium320/390/1280·WebKit390에서 프로필/배경 확대·갤러리 다음 사진·피드/미디어/소개 탭·여행 필터3글·탐색 q검색·preview/service 에셋 랜딩·3게시물 경로를 확인했다. 생성사진5장과 모바일/PC 화면 육안 확인, 원본/프로젝트 복사본 바이트·해시 일치. 초기 조사 로더/브라우저 selector 오류와 WebKit 초기 검색 입력 타이밍 실패는 원본 로그에 보존하고 AST 조사/범위·실제 이름/q경로 검증으로 보완했다. 검색 입력 타이밍 자체를 수정했다고 주장하지 않는다.
- 문서: `docs/creator-image-variety.md`; 증거 `docs/audit/jiwoo-content-20261024.json`, 원본 로그·화면 `.local/jiwoo-content-20261024/`. **로컬 반영만 완료, 운영 미배포·커밋/병합/푸시 없음.** 직전 운영은 feed-inbox-20261024다. 기존 AGENTS 규약 유지. 다음은 사용자 검토 후 이 이미지의 운영 반영 여부와 예린/서연·신규2명 제작 순서를 이어갈 수 있다.

## 최신 운영 배포 (2026-10-24) — 홈 검색·카테고리 및 메시지·알림 미확인 표시

- 사용자 배포 요청에 따라 `https://beta.crefans.com`에 `feed-inbox-20261024`를 반영했다. 홈 검색 진입/ChipRow 카테고리 필터·페이지 넘김, 모바일 메시지/알림 제목24px, 빨간 미확인 점/노란 미확인 행, 표시된 수신 메시지의 읽음 처리를 공용 목업·실서비스·스튜디오에 적용했다.
- 운영 기준 소스 front475/server183개 해시를 먼저 대조한 뒤 front11/server4파일만 선택 반영했다. 준비중 PASS 보류 가입·법률 게이트·금융/미디어 설정은 이번 배포 범위에서 제외했다. DB migration/seed는 없으며 프론트·API·worker만 교체했다. DB·관리콘솔·프록시 컨테이너와 집 SSH 규칙은 보존했다. 복구 설정은 `/opt/crefans-backup-feed-inbox-20261024`.
- 선택된 배포 소스로 front23개, server17개(격리DB/HTTP·OpenAPI) 및 두 amd64 이미지 빌드 통과. API 이미지의99개 계약(유저56/스튜디오37/콘솔25)과 모든 런타임 파일 해시 확인. 배포 이미지와 운영에서 각각 목업5환경×2기능, 실제 어댑터 API대역3경우 통과. 별도 운영 실API Chromium390/1280·WebKit390에서 빈 피드·검색 이동·비로그인 안내 확인. 운영10경로200·읽음 API 비로그인401·Swagger3문서 비로그인401, 세 교체 컨테이너 running/restart0 확인.
- 운영 DB의 카테고리/게시물은 비어 있다. 초기 검사는 카테고리 존재를 가정해 실패했고 실제 bootstrap 응답과 맞게 빈 목록 기대값을 수정해 재검증했다. 운영에는 전체 칩만 표시되며 데이터 있는 필터·읽음 성공 동작은 목업/응답 대역/격리DB로 검증했다. 실제 회원 메시지·외부 금융 실행·실기기 검수는 하지 않았다.
- 배포 증거: `docs/audit/feed-inbox-deployment-20261024.json`(front), 양쪽 `.local/feed-inbox-deploy-20261024/`의 원본 로그·화면·소스 해시. 아래 구현 시점의 미배포 기록은 이 배포로 해소됐으며 가입 개방의 미결정 사항은 그대로다. 커밋/병합/푸시는 하지 않았다.

## 최신 UI 수정 (2026-10-24) — 홈 검색·카테고리 바

- 홈 FeedPage 상단에 검색창 모양의 탐색 링크와 기존 Chip/ChipRow 관심 카테고리 단일 선택을 추가했다. 검색은 현재 basePath의 /explore로 이동하고 별도 입력/가상 키보드를 열지 않는다. 칩은 전체/분야 선택이며 장기 관심사 저장 설정은 아니다. 모바일 첫칩16px·한줄 가로 스크롤/마우스 드래그, 기존 최대480px 피드 폭을 유지한다.
- 목업은 전체 주입 목록의 크리에이터 태그로 필터한다. 실서비스는 feedCategory 모델과 /posts category 쿼리로 서버 페이지를 받으며 더 보기에도 같은 필터를 전달한다. 필터 변경 후 과거 응답 혼입·실패 시 다른 분야 bootstrap 표시를 막고, 빈 결과에는 전체 피드 복귀와 기존 안내 푸터를 제공한다. 오버레이 문맥도 필터된 게시물 목록이다.
- front check292개, 서버 build 및 카테고리2개/OpenAPI11개 통과. 실제 격리DB/HTTP에서 분야별20+2개 페이징·잠긴 본문 비노출·미공개/비활성 제외·전체/빈/잘못된 값·프로필 영향 없음 확인. Chromium320/390/767/1280 및 WebKit390 목업5환경, 실제 모델/라우터에 API응답을 주입한390/1280 두 환경에서 표시·필터·초기화·더 보기·검색 이동을 확인했다. 실기기/운영 검증은 아니다.
- 최초 브라우저 검사는 767px에서도 피드가 화면 폭 전체라는 잘못된 기대값으로 중단됐다. 기존480px 피드와 좌우16px 스크롤 확장 범위로 검사 기준을 수정한 뒤5환경 통과했다. 모바일390/PC1280 화면 육안 확인. 증거 `docs/audit/feed-toolbar-20261024.json`, 양쪽 `.local/feed-toolbar-20261024/` 로그·화면.
- **로컬 구현·검증 완료, 운영 미배포.** 앞선 메시지 읽음 개선도 아직 미배포이며 기존 배포/QA 기록은 당시 기준으로 보존한다. 커밋/병합·실데이터 변경은 미실행. AGENTS의 공유 UI·계층·증거 규약 유지.

## 최신 UI 수정 (2026-10-24) — 메시지·알림 미확인 표시

- 모바일 메시지21px/알림24px를 모두 공통24px로 통일했다. GNB·헤더·사이드바·목록의 미확인 점은 빨간색, 미확인 행은 옅은 노란색이다. 선택된 대화와 안읽음을 구분하며 기존 모바일 전폭 배경·구분선과 내부16px 여백, PC 제목 크기를 유지한다.
- 메시지에 실제 DB ID와 unread 상태를 연결했다. 대화가 보일 때만 요청한 ID를 읽음 처리하며 모바일 목록만 열었을 때/숨겨진 탭/실패 응답에서는 유지한다. 팬·스튜디오·목업·실서비스는 같은 MessagesPage를 쓴다. API는 수신자·대화 상대·ID 범위를 검사한다.
- front check289개, server build 및 OpenAPI11개/격리 DB·HTTP4개 통과. Chromium320/390/767/1280, WebKit390 다섯 경우의 제목·색·읽음 전환을 확인했다. 실제 서비스 어댑터의 API 대역 검사에서 실패 유지→재진입 재시도→성공 제거→재조회 상태 반영을 확인했다. 최초 서비스 브라우저 검사는 Next의 보조 alert와 locator가 중복돼 중단됐고 메시지 오류 요소로 한정한 재검사에서 통과했다.
- 증거 `docs/audit/inbox-unread-20261024.json`, 양쪽 `.local/inbox-unread-20261024/` 로그·화면. **운영 배포·실계정 메시지·실기기 iPhone·커밋/병합은 미실행**이다. 이전 배포/QA 기록은 당시 기준으로 보존하며 AGENTS의 공유 UI·검증 규약을 유지했다.

## 최신 운영 배포 (2026-10-24) — GNB 메시지 댓글 아이콘

- 게시물 내부의 댓글 SVG를 `CommentIcon.tsx`로 분리하고 `NavIcon`의 메시지 분기에서 재사용한다. 모바일 GNB와 PC 사이드바의 메시지가 동일한 둥근 댓글 말풍선으로 표시된다. 목업·실서비스·카탈로그가 같은 구현을 사용하며 이름/경로/선택 상태/클릭 영역은 유지한다.
- `npm run check` 레이어·타입·289개 및 amd64 빌드 통과. 로컬/배포 이미지/운영 각각 Chromium320/390/1280·WebKit390에서 preview/service 두 경로의 댓글 아이콘 일치·44px 이상 클릭 영역·메시지 이동·선택 상태를 확인했다. 각8경로 검사, pageerror0, 모바일 화면 육안 확인. 실기기 검수·실메시지 발송은 하지 않았다.
- 운영 `crefans-front:gnb-comment-20261024`, 이미지 `sha256:7c51ea1c10784df0bfc03eba1f55a5a5762bea980e367d22652530e95f6d530e`. 직전 운영에서2파일 변경/1파일 추가만 반영,475런타임 파일 해시 일치. 준비중 가입 변경 제외. health/10경로 정상, 프론트 running/restart0 및 다른5컨테이너/집 SSH 규칙 보존. 복구 설정 `/opt/crefans-backup-gnb-comment-20261024`; 증거 `docs/audit/gnb-comment-deployment-20261024.json`, 실행 로그·화면 `.local/gnb-comment-deploy-20261024/`.
- 요청한 교체·배포 완료. 기존 AGENTS의 공유 UI·검증 규약 유지. 커밋/병합/푸시는 미실행이며 가입 개방의 미해결 조건은 아래 기록을 따른다.

## 최신 운영 배포 (2026-10-24) — 공통 모달 초기 포커스·닫기 아이콘

- 공통 `Dialog`를 열 때 닫기 대신 제목에 초기 포커스를 둔다. 상단 닫기는 테두리 없는44×44px 영역과28px SVG X로 변경했다. 키보드 이동 시 포커스 표시·Escape·배경 클릭·닫은 뒤 호출 버튼 복귀·본문 스크롤 잠금은 유지한다. 목업/실서비스/스튜디오/디자인 카탈로그가 같은 구현을 사용한다.
- `npm run check` 레이어·타입·289개 검사와 amd64 빌드 통과. 로컬/배포 이미지/운영 각각 Chromium320/390/1280 및 WebKit390에서 결제 상세·확인 모달·바텀시트의 초기 포커스, X/하단 닫기/배경/Escape, 다시 열기,44px 영역·28px 아이콘·테두리 없음, 키보드 이동/복귀를 확인했다. 수집 pageerror0, 모바일 화면 육안 확인. 최초 검사에서 애니메이션 중 크기 측정·네이티브 브라우저 탭 경계·WebKit Option+Tab 차이를 바로잡은 재검사와 원본 실패 로그를 보존했다.
- 운영 `crefans-front:dialog-close-20261024`, 이미지 `sha256:9764f4b57fdfc3c99aee69052b158e8fc1049d2e4c661a26f33472de8ff4ee8c`. 이전 운영에서 추출한474개 런타임 파일 중 `Primitives.tsx`/`ui.module.css` 두 파일만 교체하고 이미지 해시 대조했다. 준비중 가입 변경은 배포하지 않았다. 운영 health/10경로 정상, 프론트 running/restart0, 나머지5컨테이너 및 집 SSH 규칙 유지. `/opt/crefans-backup-dialog-close-20261024`와 이전 이미지로 복구 가능.
- 증거 `docs/audit/dialog-close-deployment-20261024.json`, 로그·브라우저 화면 `.local/dialog-close-deploy-20261024/`. 실제 iPhone·실결제 검증, 커밋/병합/푸시는 미실행. 별도 미디어 오버레이는 이번 범위에 포함하지 않는다. 기존 QA 보고서와 AGENTS의 공유 UI·증거 규약 유지. 이 UI 요청의 수정·운영 반영은 완료했으며 가입 개방 조건은 아래 기록대로 남아 있다.

## 최신 운영 배포 (2026-10-24) — 피드·메시지 화살표 버튼

- 게시물 상세의 “피드로 돌아가기” 텍스트 링크를 44×44px 원형 왼쪽 화살표로 변경했다. 게시물 없음 화면에도 동일하게 적용하고 readOnly 콘텐츠 미리보기에서는 숨긴다. 메시지의 목록 복귀와 같은 `backButton` 스타일을 재사용한다. 앞선 메시지 위 화살표 보내기·원형 뒤로가기도 함께 반영했다.
- 실제 운영 이미지 `mobile-shell-20261024`를 기준으로 소스를 추출하고 Icon.tsx/SocialPages.tsx/social.module.css 세 파일만 덧씌워 새 릴리스를 구성했다. 미완료 PASS 보류 가입 변경은 배포하지 않았다. `crefans-front:back-buttons-20261024`, 이미지 `sha256:757f7a1cc5e84c6371a649e12d0e540d5bd87d3f62578b863752ab2b3868fecc`; 런타임474파일 대조 일치, 기존 대비 정확히3파일 변경.
- 타입·관련24개 회귀·amd64 빌드 통과. 로컬/배포 이미지/운영 각각 Chromium320/390/1280 + WebKit390 네 경우에서 44px 원형·화살표·피드 복귀·없는 게시물·메시지 비활성/전송/비우기·목록 복귀를 확인했다. 각 수집 pageerror0, 운영 모바일 화면 육안 확인. 미리보기의 로컬 상태 전송만 사용했고 실제 계정 메시지는 보내지 않았다.
- 운영 health 및10경로 정상, 프론트 running/restart0. API/worker/DB/admin/proxy 컨테이너 ID와 집 SSH 지속 허용 규칙을 보존했다. 직전 이미지·`/opt/crefans-backup-back-buttons-20261024` 설정으로 복구 가능. 로컬3013 검사 컨테이너 제거. 증거 `docs/audit/back-buttons-deployment-20261024.json`, 로그·화면 `.local/back-buttons-deploy-20261024/`.
- 이번 버튼 수정·배포는 완료. 실기기 검수·커밋/병합/푸시는 미실행이며 이전 QA 보고서는 기존 소스 기준의 기록으로 유지한다. 가입 개방 관련 미결정/차단 사항은 아래와 같다. AGENTS의 공유 UI·검증·운영 SSH 규약을 유지했다.

## 최신 UI 수정 (2026-10-24) — 메시지 화살표 버튼

- 공용 `Icon`에 위/왼쪽 화살표를 추가하고 `MessagesPage`의 비행기 보내기 아이콘을 위쪽 화살표로 변경했다. 모바일 대화 목록 복귀는 44×44px 원형 배경·왼쪽 화살표·hover/키보드 포커스로 개선했다. 보내기/목록 복귀 로직은 유지하며 팬·스튜디오·목업·실서비스가 같은 컴포넌트를 사용한다. 디자인 시스템은 기존 메시지 iframe에 반영된다.
- 타입 검사와 기존 social19개 검사 통과. 로컬 목업 Chromium320/390/1280px에서 아이콘·원형44px·빈 입력 비활성·입력 후 보내기·전송 후 비우기·모바일 목록 복귀를 확인했고 수집된 pageerror는 없었다. 최초 브라우저 확인은 전송 본문과 목록 요약이 같은 문구여서 locator가 중복되어 중단됐고, 대화 본문으로 범위를 제한한 후 세 크기 모두 재확인했다.
- 증거 `docs/audit/message-buttons-20261024.json`, 수정 전후 화면·측정·로그 `.local/message-buttons-20261024/`. 운영 배포·실계정 발송·커밋은 미실행이다. 앞선 QA 보고서는 당시 소스 기준의 역사적 산출물로 유지하며 이번 아이콘 변경의 검증으로 간주하지 않는다. 기존 AGENTS의 공유 UI·증거 규약을 유지했다.

## 최신 산출물 (2026-10-24) — 기관 제출용 QA 보고서

- ISO/IEC/IEEE 29119-3:2021 공식 공개 개요와 ISTQB CTFL v4.0.1의 5.3.2 종료 보고·추적성·형상·사건 기록 항목을 조사했다. 표준 전문 대조나 공인 인증이 아닌 내부 결과보고서로 작성했으며 검토자·승인자는 미지정/미완료로 명시했다.
- `output/pdf/crefans-qa-report-20261024.html` 원본에서 15쪽 A4 PDF를 변환했다. 범위·종료 기준·환경·17계정 배정·432권한 조합·금액 대사·요구사항 추적성·상세 결과·최초 실패/조치·미실행97개·증거 해시·참고 기준을 포함한다. `output/pdf/crefans-qa-evidence-20261024.zip`에는 351개 사례 CSV, 실제 베타97개 상태 CSV, 원본 로그와 실행·소스 지문을 포함하며 비밀값/환경 파일은 제외했다.
- 로그 보완을 위해 동일 소스에서 KST10:27:24~10:28:44 순차 재실행: front check 289건, server build, 선택 backend45건, Chromium E2E17건 모두 통과. 총351건과 사례 내부432권한 검사를 별도 집계했다. front455/server219개 대상 파일은 실행 전후 동일했다. 공급사 대역/격리 DB 기준이며 실제 참가자·실기기·PG/PASS/은행·운영CDN·부하/복구 검수는 아니다.
- PDF15쪽 전체 렌더와 한글/페이지 번호/표 경계/본문 넘침, HTML 내장 폰트·로고, 시험/첨부 해시를 확인했다. 초안에서 발견한 페이지 넘침은 분할·간격 수정 후 재검증했다. 증거는 `docs/audit/qa-report-20261024.json`, 생성 스크립트와 로그는 `.local/qa-report-20261024/`에 있다.
- 제품 코드·운영 설정·배포·커밋/병합/푸시 변경 없음. 아래 PASS 보류 가입의 운영 개방 조건은 그대로 미완료다. 다음 작업은 제출 담당자의 보고서 검토·승인과 실제 베타 인수검수 준비다.

## 현재 작업 (2026-10-24) — PASS 보류 가입·역할별 베타 검수

- front/server `feat/beta-signup`에서 공용 가입 화면을 서버 `signupRequirements`에 연결했다. 이메일 가입 모드는 PASS 행/모달을 숨기고 이메일 인증·만19세 이상 확인·필수 동의 후 제출한다. 서버 정보가 없으면 PASS 필수로 처리한다. preview는 이메일 모드, 실제 서비스는 서버 설정에 따른다. 민감 콘텐츠·출금 본인확인은 유지하며 자기 확인을 인증 완료로 저장하지 않는다.
- 모집 기준은 **17계정+비로그인 환경1개**, 관리자 본인 제외16명이다. C0/C2/C10와 구독자12명(2+10), N0/A0/G0를 연결한19개 흐름과 기존 출시97개 대응을 `docs/beta-role-test-plan.md`·`docs/audit/beta-cohort-plan-20261024.json`에 저장했다.
- 검증: front check 레이어/타입/289개 통과; 서버 build·가입/인증/법률/OpenAPI23개, 관리자·금융 정책19개, 신규17계정 cohort3개 통과. cohort는 실제 격리 DB/서비스 호출로 432권한 조합·0/2/10 구독·12회 승인·20% 수수료·해지예약/만료/갱신/환불 원장을 대조했다. E2E는 기존 결제/환불/분실카드/메일/세션16개와 PASS 없는 가입→로그인1개 통과. 로컬 preview/signup도 PASS 없음/연령확인·필수값 전 제출 비활성 확인. 최초 DB정지/테스트 대기·공급사 대역 누락 실패와 보완 재검사를 모두 보존한다.
- **실제 가입은 아직 개방하지 않았다.** 가입 범위(초대 이메일/일반 이메일) 답변 대기, 법률문서 signupReady=false 및 시행일·개인정보 처리 절차 미완료 상태 유지. 실제 환경변수 전환·운영 배포·커밋/병합/푸시 없음. 대역 테스트를 실제 PASS/은행/카드·17명 실사용·97개 출시검수 통과로 해석하지 않는다.
- 증거 `docs/audit/beta-signup-20261024.json`, 양쪽 `.local/beta-signup-20261024/`. 다음은 가입 범위 및 시행 문서/처리 절차 정합화 후 실제 설정·운영 검증이다. 기존 모바일 GNB 운영 배포 상태는 아래 기록과 같다.


다른 에이전트가 이 파일만 읽고 이어받을 수 있도록 유지한다. 규약은 `AGENTS.md`.

## 운영 SSH 결정 (2026-10-24)

- 사용자 요청으로 현재 집 공인 IPv4 한 개(/32)의 TCP 22를 AWS `crefans-beta`에서 지속 허용했다. 규칙 `sgr-0042cbcbcd1b74b35`은 임시 배포 규칙이 아니므로 배포 정리 시 삭제하지 않는다. 기존 웹·관리 접속 규칙은 보존했다.
- AWS 규칙 재조회·기존 키/호스트 검증을 사용하는 SSH 접속 성공 확인. 정확한 주소는 server `.local/home-ssh-20261024/verification.json`에 보관한다. 공개 증거: server `docs/home-ssh-access-20261024.json`.
- 크레팬스 규칙 삭제 자동화는 발견되지 않았다. 별개 NHN 엔씨솔루션의 한 달 SSH 종료 일정은 유지했다. 이후 집 IP가 달라지면 그 시점에 새 주소를 확인해야 한다.

## 최신 운영 배포 (2026-10-24) — 짧은 본문에서 모바일 GNB 위치 유지

- 사용자 스크린샷의 GNB 아래 빈 공간/상향 이동에 대응하여 모바일 팬 셸을 `100dvh` 안의 본문 스크롤 영역+하단 메뉴 행으로 변경했다. 기존 `fixed` GNB를 일반 flex 마지막 행으로 두고 짧은 콘텐츠도 화면 끝에 유지한다. 목업 안내 띠를 화면 높이에 포함하고 경로 변경 시 본문 스크롤 초기화, 모달 열림 중 본문 잠금을 적용했다. 메시지방의 고정 최소 높이를 가용 높이로 교체했다. `/preview`·`/service` 공유 구조이며 PC·인증·랜딩·스튜디오 배치는 유지한다.
- WebKit 공식 이슈에서 iOS 주소창/키보드 변화 후 fixed 요소 위치 이상 사례를 확인했다. 사용자 기기의 동일 원인을 확정하지는 않았고, JS 오프셋 보정 대신 해당 레이아웃 의존성을 제거했다. 기존 운영의 짧은 알림에서도 문서가 viewport보다26px 길어 새 회귀 검사에 실패하는 대조 증거를 남겼다. 이는 실제 iPhone 합성/주소창 문제 재현을 뜻하지 않는다.
- `npm run check` 레이어·타입·288개 검사 통과. 로컬·배포 이미지·운영에서 각각 PC Chromium/모바일 Chromium/모바일 WebKit의11개 E2E 통과, 데스크톱에서 모바일 전용1개는 의도적으로 제외. 짧은 알림/내프로필·긴 피드·320/390/767px 및 높이 변화·경로 초기화·대화 입력/복귀·모달 스크롤 잠금·기존 갤러리 상호작용을 확인했다. 첫 WebKit 검사에서 지원하지 않는 wheel 입력을 제외하고 스크롤/크기 검사를 유지해 통과했다.
- 운영 프론트 `crefans-front:mobile-shell-20261024` (`sha256:ee3a8489953f3a0d262c03076d2f868cbbaacd5d87fa4295b0a05480d2fa7fa5`). amd64 빌드 성공, 런타임474파일 소스일치·이전 운영 대비7파일 변경. 격리3013 검사 컨테이너 제거. health/9경로 정상, frontend running/restart0, 나머지5컨테이너 ID 보존. 집 SSH 규칙 변경 없음. 직전 이미지와 `/opt/crefans-backup-mobile-shell-20261024` 설정 보존.
- 운영 모바일390×844에서 문서 높이·GNB 하단이 모두844px임을 확인했다. 실제 서비스 빈 피드/로그인 필요 알림도 동일. PC768/1280 메시지·알림4경우는 직전 운영 측정과 완전히 동일. 수집된 콘솔 오류 없음. 물리 iPhone의 브라우저 주소창/소프트웨어 키보드는 직접 검증하지 않았다. 실제 계정/결제 변경·커밋/병합/푸시 없음.
- 증거 `docs/audit/mobile-shell-20261024.json`, 개발 로그 `.local/mobile-shell-20261024/`, 빌드·배포·운영 화면 `.local/mobile-shell-deploy-20261024/`. 디자인 시스템/화면 문서와 manifest를 검토 후 docs:record/check:docs로 대조한다. 기존 AGENTS의 공유 UI·증거 규약 유지. 이 요청의 구현/배포 작업은 완료했다.

## 직전 운영 배포 (2026-10-24) — 모바일 메시지·알림 목록

- 사용자 요청으로 목록 패딩16px·전폭 배경/구분선을 `https://beta.crefans.com`에 반영했다. 프론트 이미지 `crefans-front:mobile-inbox-20261024` (`sha256:d0c408e9fe47d584e91b40adbb8402e930e7a0ad7bb0d90644f21bd8c1e45f51`). 직전 운영 대비 런타임 변경은 `social.module.css` 한 파일이다.
- amd64 빌드/타입 검사 성공. 이미지 런타임474파일이 검증 소스와 일치. 빌드 이미지390/768/1280px 두 페이지6경우·27항목을 실측했고, 운영320/390/767/768/1280px 두 페이지10경우·45항목도 로컬 확인값과 동일하다. PC768/1280px은 배포 직전 운영 측정값과 완전히 같음을 확인했다.
- 운영 대화 진입/목록 복귀·알림 모두 읽음 정상, 수집된 콘솔 오류 없음. 첫1280px 메시지 측정은 로딩 중 DOM 미완성으로 중단되어 제목 표시 후 이어서 측정했다. 제품 변경이나 HTTP 장애는 없었다. 운영 API 상태·주요9경로 정상, 프론트 재시작0회이며 API/DB/worker/admin/proxy는 유지했다. 집 SSH 지속 허용 규칙은 변경하지 않았다.
- 직전 이미지와 `/opt/crefans-backup-mobile-inbox-20261024` 복구 설정 보존. 증거 `docs/audit/mobile-inbox-deployment-20261024.json`, 로그·화면 `.local/mobile-inbox-deploy-20261024/`. CSS 변경 범위에 맞춰 브라우저 검사로 검증했으며 실계정 목록/실기기 검증·커밋/병합/푸시는 하지 않았다.

## 최신 UI 수정 (2026-10-24) — 모바일 메시지·알림 목록 여백

- 공유 `social.module.css`에서 모바일 메시지·알림 항목의 내부 패딩을 모두16px, 아바타/본문 간격을12px로 통일했다. 배경과 하단 구분선은 화면 양끝까지 확장하고 제목·검색·필터는 기존 본문 여백을 유지한다. 메시지 목록에도 같은 전폭 구분선을 적용했다. 메시지방 내부는 기존 좌우16px 유지.
- 메시지·알림 모바일 기준을 서비스 셸과 같은767px 이하로 맞춰 701~767px에서 메시지 목록만 PC 분할 배치가 되던 불일치를 없앴다. 게시물의 별도700px 규칙과 PC768px 이상 스타일은 보존했다. `/preview`·`/service`에서 동일 표시 컴포넌트/CSS 사용.
- 로컬 브라우저320/390/700/701/767px 두 페이지10경우·45항목의 좌우0/화면폭·패딩16px·구분선1px·가로 넘침 없음을 실측했다. PC768/1280px 두 페이지4경우의 위치·크기·패딩·배경·구분선이 수정 전 JSON과 동일하다. 수정 전 모바일8경우는 같은 합격 조건에서 실패하는 대조 확인. 대화 진입/복귀·검색·알림 모두 읽음/댓글 필터도 확인.
- 증거 `docs/audit/mobile-inbox-spacing-20261024.json`, 화면·측정·검증 명령 `.local/mobile-inbox-spacing-20261024/`. CSS 변경이므로 별도 단위 테스트는 추가하지 않았다. 아래 운영 배포까지 완료했다. 실기기 검증·커밋은 미실행.

## 최신 UI 작업 (2026-10-24) — 프로필 사진·배경 확대

- 공유 `ProfileHeader`에서 프로필 사진과 배경사진을 누르면 전체 화면 미디어 오버레이를 연다. 크리에이터 프로필과 내 프로필, `/preview`·`/service`에 같은 표시 컴포넌트를 사용한다. 제공된 이미지 원본을 비율 유지로 표시하며, 사진 없음/로딩 실패에는 확대 진입을 제공하지 않는다. 새 이미지로 교체되면 다시 진입 가능하다.
- 기존 `PostOverlay`의 미디어·스와이프·이전/다음·닫기 화면을 `components/crefans/MediaOverlay.tsx`로 분리했다. 게시물은 상세 패널/확대 버튼을 슬롯으로 주입하고 프로필은 사진만 표시한다. CSS도 같은 규칙을 공유한다. 공용 오버레이에서 Escape·포커스 순환/복원·본문 스크롤 잠금을 처리한다. 키보드로 댓글 입력 중에는 좌우 화살표로 미디어가 넘어가지 않는다.
- 디자인 시스템 서비스 컴포넌트에 동일 `ProfileHeader`의 사진 있음/없음 예시를 추가했다. 아바타/배경 클릭 영역과 팔로우·설정 버튼을 분리했다.
- 검증: `npm run check` 288개 통과. 기존 갤러리와 새 프로필 시나리오를 PC Chromium·모바일 Chromium·모바일 WebKit에서 총6개 검사해 통과. 원본 URL·상세 패널 없음·44px 닫기·Tab/Escape·스크롤/포커스 복원·내 프로필 및 기존 갤러리 드래그/확대/패널/댓글 보존 확인. WebKit의 클릭 시 포커스 미획득을 실제로 발견해 진입 버튼 포커스를 명시한 뒤 재검사했다.
- 개발 증거 `docs/audit/profile-media-20261024.json`, 화면·로그 `.local/profile-media-20261024/`. 아래 운영 배포까지 완료했다. 실제 iPhone 기기와 실계정 사진 변경은 미검증이며 커밋/병합/푸시는 하지 않았다.

## 직전 운영 배포 (2026-10-24) — 프로필 사진·배경 확대

- 사용자 요청으로 공용 미디어 뷰어와 프로필 확대를 `https://beta.crefans.com`에 배포했다. 이미지 `crefans-front:profile-media-20261024` (`sha256:156e90d919a522761021a822a02f578fdc0276937b7b0510259ca8adeece51cc`). 목업·실서비스 공용 표시 컴포넌트에 적용했다.
- 기존 코드·단위 검사288개 이후 대상 소스9파일 해시가 같아 증거 유효성을 확인했다. amd64 운영 빌드 성공, 이미지 런타임474파일이 로컬 소스와 일치하고 직전 운영 대비6파일 변경. 빌드 이미지·운영에서 각각 PC Chromium/모바일 Chromium/모바일 WebKit 총6개 E2E 통과. 프로필·배경/내 프로필 확대·닫기·포커스 복원 및 기존 게시물 갤러리 드래그·패널·확대·댓글을 확인했다.
- 운영 모바일390×844에서 모카 프로필/배경 원본 표시·비율 유지·44px 닫기·스크롤 잠금/복귀 확인, 수집된 콘솔 오류 없음. API 상태·주요9경로 응답 정상, 프론트 재시작0회. API/DB/worker/admin/proxy 컨테이너를 유지하고 집 SSH 지속 허용 규칙은 변경하지 않았다.
- 직전 이미지와 `/opt/crefans-backup-profile-media-20261024` 복구 설정 보존. 증거 `docs/audit/profile-media-deployment-20261024.json`, 로그·화면 `.local/profile-media-deploy-20261024/`. 실기기 iPhone 및 실계정 사진 수정은 미검증. 기능 브랜치의 미커밋 상태를 유지한다.

## 직전 운영 배포 (2026-10-24) — 모바일 GNB·갤러리·칩

- 사용자 배포 요청으로 GNB 아이콘 전용/56×48px, 갤러리 우하단 확대·축소/패널 복원, 모바일 칩 첫 여백16px/전폭 스크롤을 함께 배포했다. `https://beta.crefans.com`, 프론트 이미지 `crefans-front:mobile-ui-20261024` (`sha256:bfc045fcd9776fd5767f21c0efcc70b696c2cde611a6343144bd85f5decb362c`).
- 검증: 코드·타입·단위 검사286개, amd64 운영 빌드 성공. 이미지 런타임473파일이 로컬 검증 소스와 일치하고 직전 운영 대비7파일 변경. 빌드 이미지와 운영에서 각각 PC Chromium·모바일 Chromium·모바일 WebKit 갤러리 E2E3개 통과. 운영320/390/767px GNB56×48px·텍스트 없음·칩16px·가로 넘침 없음, 768px PC 전환 확인. 실제 `/service/feed`도 정상 조회·아이콘 메뉴 확인.
- 첫 빌드 이미지 검사에서 애니메이션 중 서로 다른 프레임의 버튼/부모 좌표를 비교해 1건 실패했다. 두 좌표를 같은 시점에 측정하고 기존10px±1px 기준을 기다리도록 테스트만 수정한 후3개 재검사 및 운영3개 모두 통과했다. 최초 실패 로그·trace도 보존한다.
- 운영 API 상태·9경로 응답 정상, 프론트 재시작0회. API/DB/worker/admin/proxy 컨테이너 유지. 사용자 집 SSH 지속 허용 규칙은 변경하지 않았다. 직전 이미지와 `/opt/crefans-backup-mobile-ui-20261024` 복구 설정 보존.
- 증거 `docs/audit/mobile-ui-deployment-20261024.json`, 로그·화면 `.local/mobile-ui-deploy-20261024/`. 실제 iPhone 기기 검증·실계정/결제 변경은 하지 않았다. 기능 브랜치는 미커밋 상태이며 병합·푸시는 수행하지 않았다.

## 최신 UI 수정 (2026-10-24) — 모바일 GNB 아이콘

- 공유 `ServiceShell`의 모바일 하단 메뉴에서 표시 텍스트를 제거했다. 다섯 링크 모두 동일한 56×48px 터치 영역이며 `aria-label`로 메뉴 이름·읽지 않은 알림 수를 제공한다. 선택 강조, 프로필 사진/기본 아바타, 알림 점과 PC 사이드바는 유지한다.
- 검증: 타입 검사 통과. 실제 브라우저 320/390/767px에서 아이콘만 표시·56×48px·가로 넘침 없음, 768/1280px에서 PC 전환 확인. 홈·내 프로필·탐색 이동 및 현재 메뉴 표시 확인. `/service/feed` 비로그인 메뉴도 같은 크기·기본 아바타를 확인했으나 로컬 API 연결 오류가 있어 데이터 기능 검증은 제외했다.
- 증거 `docs/audit/mobile-gnb-icons-20261024.json`, 화면·로그 `.local/mobile-gnb-icons-20261024/`. 당시에는 로컬 범위만 검증했다. 이후 위 통합 검사와 운영 배포 완료; 실기기 검증·커밋은 미실행.

## 최신 UI 수정 (2026-10-24) — 모바일 칩 시작 여백

- 공용 `ChipRow`의 첫 칩이 초기 스냅 때문에 16px 자동 스크롤되어 화면 왼쪽에 붙는 현상을 실측했다. `scroll-padding-inline:16px`을 기존 내부 패딩과 맞춰 첫 칩을 본문 16px에 정렬하고, 스크롤 뷰포트는 디바이스 양 끝까지 유지했다. 모바일 기준은 서비스 셸과 같은 767px 이하로 맞췄다.
- 알림의 별도 `padding`이 공용 좌우 여백을 덮어쓰던 것도 `padding-block`으로 제한했다. 탐색·알림·디자인 시스템은 같은 ChipRow 사용.
- 검증: 기존 ChipRow 단위 검사 2개 통과, 실브라우저 320/390/701/767px 첫 칩16px·전체 너비, 768/1280px PC 유지, 알림 첫 칩16px, 마우스 드래그 후 양끝 노출·선택 유지 확인. 증거 `docs/audit/chip-row-inset-20261024.json`, 화면·실측 `.local/chip-row-inset-20261024/`. CSS 수정 범위만 검증했고 실기기 iPhone은 확인하지 않았다.
- 위 모바일 UI 통합 배포에 포함했다. 미커밋 상태는 유지한다.

## 현재 작업 (2026-10-24) — 모바일 미디어 확대·축소

- 최신 위치 수정: 확대·축소 아이콘을 갤러리 내부 오른쪽 아래(기본 10px, 확대 시 안전 여백 반영)로 옮겼다. 버튼 누름을 미디어 드래그로 처리하지 않는다. 상세 전체 모드에서는 갤러리와 함께 숨겨지며 기존 손잡이로 미디어를 다시 표시한다.
- 위치 수정 검증: 기본/확대의 오른쪽·아래 간격 10px 확인. 혼합 미디어의 확대 시 가로 밀림을 재현한 후 모바일 `overflow:clip`으로 수정, PC/모바일 Chromium·모바일 WebKit 최종 E2E 3개 통과. 코드·단위 검사 286개는 마지막 CSS 한 줄 수정 전에 통과했고 그 CSS는 최종 E2E로 확인했다. 증거 `docs/audit/mobile-gallery-corner-20261024.json`, 로그·화면 `.local/mobile-gallery-corner-20261024/`. 이후 위 모바일 UI 통합 배포에 포함했다.
- 같은 `feat/mobile-gallery-sheet`에서 공유 `PostOverlay`에 모바일 전용 확대·축소 아이콘 버튼을 추가했다. 확대 시 상세 패널을 숨겨 미디어 영역을 브라우저 표시 높이 100%로 사용하고, 원본 비율은 유지한다. 축소하면 직전 3단계 패널 높이로 복원한다. 브라우저 도구막대를 숨기는 OS 전체 화면 기능은 아니다.
- 패널·동영상 DOM을 보존하여 미디어 위치와 댓글 초안을 유지한다. 확대 중에도 미디어 넘김·닫기 가능, 닫고 다시 열면 기본 모드다. PC는 기존 좌우 배치와 버튼 숨김 유지. 공용 아이콘과 디자인 시스템의 동일 PostCard 예시에도 반영했다.
- 검증: `npm run check` 286개 통과, Chromium PC/모바일·WebKit 모바일 E2E 3개 통과. 모카 실제 브라우저 확대/복원·오류 없음, 320/390/767px 전체 높이와 768/1280px PC 전환·가로 넘침 없음 확인. 실기기 iPhone Safari는 미검증.
- 증거 `docs/audit/mobile-gallery-expand-20261024.json`, 로그·화면 `.local/mobile-gallery-expand-20261024/`. 이후 위 모바일 UI 통합 배포에 포함했다. 커밋은 하지 않았다.

## 직전 운영 기준 (2026-10-24) — 모바일 갤러리 상세 패널

- 작업 브랜치 `feat/mobile-gallery-sheet`는 병합 완료된 원격 `dev`에서 생성했다. `/preview`와 `/service`가 공유하는 `PostOverlay`를 변경했다.
- 767px 이하에서 손잡이를 위아래로 드래그하면 기본(미디어 56%), 미디어 축소(22%), 상세 전체(0%) 세 위치 중 가까운 곳에 고정한다. 처음 열면 기본이며, 이전/다음 게시물 이동 시 높이는 유지한다. 손잡이 클릭·위/아래 방향키·Home/End도 지원한다.
- 본문·댓글은 별도 스크롤 영역으로 유지하고, 손잡이에만 Pointer Capture와 `touch-action:none`을 적용했다. 가로 제스처·다른 포인터는 높이를 바꾸지 않으며 취소/창 크기 변경은 마지막 고정 위치로 복원한다. 전체 높이에서도 닫기 버튼은 계속 노출한다. PC는 좌우 레이아웃 유지.
- 검증 완료: `npm run check` 285개 통과. Playwright PC Chromium·모바일 Chromium·모바일 WebKit 3개 통과. 포인터 추종·세 위치·경계·취소·가로 입력·PC 제외·클릭 중복 방지·키보드, 미디어 넘김·댓글 스크롤·재진입 초기화를 확인했다. Chromium은 실제 합성 터치 이벤트, WebKit은 포인터와 입력란 포커스에 따른 스크롤을 검사했다. iPhone 실기 Safari 검증은 하지 않았다. 디자인 시스템에서도 같은 PostCard로 확인 가능하다.
- 운영 배포 완료: `https://beta.crefans.com`, 프론트 이미지 `crefans-front:mobile-gallery-sheet-20261024` (`sha256:3d3922a2a4e315014cb464554c050c781f7a1d475686f0f4329eb26eac2a1e0a`). amd64 빌드 후 런타임 473파일 일치, 빌드 이미지·운영 각각 Playwright 3개 통과, 운영 API 상태·9경로 응답·모카 모바일 세 단계 드래그를 확인했다. API/DB/worker/admin/proxy 컨테이너는 유지했고 임시 SSH 규칙은 제거했다.
- 검증 증거: `docs/audit/mobile-gallery-sheet-20261024.json`, 배포 증거 `docs/audit/mobile-gallery-deployment-20261024.json`. 상세 로그·화면은 `.local/mobile-gallery-sheet-20261024/`, `.local/mobile-gallery-deploy-20261024/`. 이전 14px 이미지와 복구 설정 `/opt/crefans-backup-mobile-gallery-sheet-20261024` 유지. 현재 기능 브랜치 변경은 미커밋 상태이며 병합·푸시는 수행하지 않았다.

## 직전 운영 기준 (2026-10-24) — 모바일 14px 채택

- 사용자 확인으로 모바일 14px 버전을 채택했다. 767px 이하 팬 서비스·랜딩·공용 UI·디자인 카탈로그의 작은 글자를 14px 기준으로 표시하고 768px 이상은 기존 크기를 유지한다. 목업과 실제 서비스는 같은 CSS를 사용한다.
- 이 시점의 운영 프론트는 `crefans-front:mobile-14px-20261024`였다. 이후 위 모바일 갤러리 배포가 대체했다. 당시 브랜치 통합은 배포된 화면을 바꾸지 않았다. API/DB/admin도 변경하지 않는다. 이전 이미지 `crefans-front:membership-identity-20261024`와 복구 설정 `/opt/crefans-backup-mobile-14px-20261024`는 유지한다.
- 기존 운영 변경은 별도 기준 커밋 `c114533`으로 보존했다. 직전 이미지의 런타임 473파일과 일치하는 인덱스를 만들었고, 그 위에 23파일의 모바일 글자 크기·레이아웃 변경을 분리했다. 통합 경로는 `feat/mobile-14px-typography → dev → prod`이며 원격 병합 결과는 Git PR·브랜치 기록으로 확인한다.
- 검증: `npm run check` 283개 통과. 현재 런타임 473파일 모두 운영 14px 이미지 소스와 일치. 기존 최종 amd64빌드·12화면 모바일/PC 대조·320~1280px 경계 검수 증거는 `docs/audit/mobile-14px-20261024.json`. 이번 통합 검증은 `docs/audit/mobile-14px-integration-20261024.json`, 상세 명령·최종 원격 병합 영수증은 `.local/merge-mobile-14px-20261024/`에 보존한다.
- `.local/` 설정·실행 산출물은 Git에서 제외한다. 기존 작업 파일을 비공개 로컬 백업으로 보존했으며 강제 푸시·기존 커밋 재작성은 하지 않는다.

## API 바인딩 기준 기록 (2026-10-08)

- `/preview/*` 팬/스튜디오 목업·기존 링크는 유지. 신규 `/service/*`는 동일한 표시 컴포넌트를 실제 `/api/v1` 데이터 모델로 렌더한다. 기존 앱은 이번 바인딩 대상에서 제외.
- `components/service`, `features/service`, `lib/api/platform.ts` + 동일 출처 스트리밍 proxy. fixture import 없음. 브라우저 쿠키 세션·401 회전/재요청·탭 간 Web Locks, 로그인/이메일 가입 코드/서버 PASS proof 연결.
- 팬 feed/explore/profile/post/댓글 페이지·2뎁스 조회/메시지/알림/저장·좋아요/구독·결제 내역/결제수단/설정·문의, 스튜디오 onboarding/content/media/memberships/subscribers/community/reports/finance/계좌/PIN/출금 바인딩. 외부 미설정은 API 오류로 표시하며 가짜 성공/데이터를 넣지 않는다.
- 시작: `http://127.0.0.1:3010/service/feed`, `/service/login`, `/service/signup`, `/service/studio`. 로그인 전 보호 화면은 로그인 안내. 실제 개발 DB는 비어 있으므로 목업 인물/게시물이 나타나지 않는 것이 정상.
- front dev 3010은 하나만 실행. production build는 임시 checkout 복사본에서 수행(.next 충돌 방지). backend API3001 + 격리 MySQL3307 + worker. 운영 DB/외부 발송/실결제/은행송금 미실행.
- 구조/경로/모델 표: `docs/service-api-binding.md`; backend `docs/platform-implementation.md`, `docs/platform-api.md`, `docs/provider-contracts.md`, `infra/platform/README.md`. 양쪽 AGENTS에 재개 규칙 추가.
- 최신 검증은 `docs/audit/evidence.json`의 실행 명령·시각·종료 코드와 소스 해시를 기준으로 확인한다. 과거 작업 로그의 테스트 수는 그 실행 시점 기록이며 최신 수와 혼합하지 않는다.
- 남은 운영 입력: SMTP/Toss 계정 및 정책, PASS/은행 vendor SDK bridge, 문서/카테고리·관리자 등록/기존 데이터 이관, Docker/TLS·복구/부하/공급사 테스트. 신규 관리자 UI와 월별 세무 증빙은 현재 목업 바인딩 범위 밖.

## 이전 상태 (2026-09-13)

- 브랜치 `feat/ui-redesign`에서 디자인 전면 개편 진행 중. 마지막 커밋 `6e132a6`(랜딩 개편·디자인 카탈로그 기준 보존) 이후 디자인 시스템·레이아웃·프로바이더 등 미커밋 변경 다수.
- `/preview/*` 아래의 팬·스튜디오·공통 화면이 목업 데이터로 동작한다. 상세 경로와 현재 기능은 `docs/preview-pages.md`를 참조한다. 운영 API 미연결. AntD는 기존 서비스 페이지가 아직 사용하므로 유지.
- 백엔드(crefans_server)는 `feat/local-member-auth`에서 Cognito 제거·자체 인증·단일 원서버 배포를 준비 중. 프론트 인증 화면(비밀번호 찾기 등)은 서버 계약 확정 후 연결한다.

## 핵심 결정

- 회원가입 이메일 인증: 코드 유효 10분, 재전송 쿨다운 3분(2026-09-13 확정). 쿨다운 중에도 기존 코드 입력은 허용.

- 팬 / 크리에이터 스튜디오 / 공통 3영역 정보구조를 기준으로 화면을 구성한다. 원문은 `docs/service-hierarchy.md`, URL·탭·모달로 옮긴 결과와 보완 사항은 `docs/preview-pages.md`.
- 표시 컴포넌트(`components/crefans`)는 props 주입만 받고, 목업은 `components/preview`에서 주입한다(AGENTS.md "신규 UI의 데이터 주입 규칙").
- 목업 안내는 `/preview` 공통 레이아웃 최상단의 `목업 페이지입니다` 배너 한 개로 통일한다. 산발적인 목업 안내와 검수용 링크는 제거하고 실제 사용자 동선을 유지한다.
- 멤버십 활성화는 단일 플래그로 공개 노출과 신규 가입을 함께 제어한다. 기존 구독자의 조건·권한은 보존하며 유효 구독자가 없는 상품만 판매 목록에서 삭제한다. 멤버십 미리보기는 요청 취소로 추가하지 않는다. 게시물 미리보기는 별개로 실제 팬 `PostDetailPage`를 재사용한다.
- 출금 금액 프리셋은 더하기 전용이며 전액·초기화를 유지한다. 출금 후 잔액을 같은 화면에 표시한다. 설정한 체험용 6자리 PIN 확인 후 출금 접수 상태를 보여준다.
- 신규 플랫폼은 멤버십 버전/구독 snapshot·서버 PASS proof·출금 PIN·19시 미디어 정리 worker를 구현했다. 관련 문서는 `docs/membership-versioning.md`, `docs/withdrawal-security-pass.md`, `docs/media-lifecycle.md`. 실제 PASS/은행 공급사 bridge·운영 배치 등록과 삭제 정책 검수는 남아 있다.

## 다음 할 일

- 운영체제 파일 선택 취소를 일반 브라우저에서 수동 확인한다. 이벤트 전파 회귀 검사는 통과했으나 자동화 도구가 해당 취소 조작을 지원하지 않는다. 병행 작업의 공통 `DateRangePicker` 추가 검증은 해당 작업 기록을 따른다.
- 사용자가 커밋을 요청하면 미커밋 변경을 정리하고 커밋(AGENTS.md 커밋 규칙 준수).
- 실제 모델/API 연결과 비밀번호 재설정은 완료. 다음 범위는 출시 시나리오의 공급사 실연동·운영 배포/이관·정책 확정·부하/복구 검증이다.
- 문서/코드 변경 후 `npm run check:docs`로 증거 유효성을 확인한다.

## 미해결 질문

- 계층도의 "신고하기", "문의하기·내 문의 내역"이 preview에 어느 수준까지 구현됐는지 대조 필요.
- 멤버십 비활성 시 팬 화면 잠금 안내 문구 확정 필요(후보: "크리에이터가 활성화한 멤버십만 노출됩니다.").

## 작업 로그

- 2026-09-13 (2차): 스튜디오 리포트 조회 기간을 셀렉트 대신 달력 기간 선택기 `components/ui/DateRangePicker.tsx`로 교체(월요일 시작 2개월 달력, 연속 범위 채움, 인접 월 옅은 날짜도 채움, 프리셋 11종, 초기화·취소·적용). 리포트 모델은 `dateRange/defaultRange/minDate/maxDate/applyDateRange`만 노출(기간 셀렉트 API 제거). 기록 범위 안내문과 툴바 구분선 제거. 게시물 목록을 공통 `DataTable`로 전환, 목록 미리보기는 다이얼로그. 게시물 편집은 이미지 URL 입력 대신 `ImageUpload`(드래그 앤 드롭 존으로 개선), 우측 sticky 모바일 프레임 실시간 미리보기(전용 미리보기 화면 제거). 스튜디오는 768px 미만에서 "모바일에서는 지원하지 않습니다" 안내만 표시(모바일 메뉴 제거). 메뉴 '수익과 정산' → '수익,정산,출금 관리', 설정 아이콘 톱니바퀴. 검증: npm run check 통과, 브라우저 확인(리포트·목록·편집·모바일). 커밋 안 함.
- 2026-09-13 (28차): '이메일 인증 다시 받기' 기능과 진입 링크 삭제. `/verify-email` 화면·라우트·카탈로그·탭 제목, CommonModel의 requestVerification/verifyEmail·auth.verified, 목업 구현과 테스트 제거. 이메일 인증은 회원가입 화면 안에서만 이뤄진다.
- 2026-09-13 (27차): 회원가입에 비밀번호 확인 입력 추가(불일치 시 즉시 안내, 가입 버튼 비활성).
- 2026-09-13 (26차): 결정: 인증 코드 재전송 쿨다운은 3분(서버 member_challenges도 분당 1회→3분으로 맞출 것, 서버 레포 작업 시 반영). 회원가입 화면에서 이탈 유도 링크('이미 계정이 있으신가요? 로그인', '메인으로 돌아가기') 제거. 로그인 화면 링크는 유지.
- 2026-09-13 (25차): 회원가입 인증 코드 정책(목업): 같은 이메일 재전송은 3분 쿨다운(에러코드 RESEND_COOLDOWN, 남은 분 안내), 코드 유효 10분, 검증 성공 시 폐기. 쿨다운 에러가 나도 화면은 코드 입력칸을 열어 이미 받은 코드를 입력할 수 있다. 서버(member_challenges)의 '분당 1회 발송'을 3분으로 맞출지 결정 필요.
- 2026-09-13 (24차): 로그인·회원가입을 일반 헤더 아래 단일 컬럼으로 정리('← 크레팬스 홈' 제거, 하단 '메인으로 돌아가기'). 회원가입: 사진/로고 패널 삭제, 이메일 인증 코드 요청·확인을 같은 화면에서 진행(목업 코드 123456), PASS 본인인증 버튼→모달(목업은 즉시 완료), 이메일·PASS 인증 전에는 가입 버튼 비활성. accountActions에 requestSignupCode/verifySignupCode/verifyIdentity 추가, signup 입력에 emailVerified/identityVerified.
- 2026-09-13 (23차): 로그인 화면의 감성 문구('다시, 여기서', 부제) 제거, 제목 '로그인'만 표기.
- 2026-09-13 (22차): 고객센터 FAQ의 native <details>를 공용 `components/ui/Accordion.tsx`(grid-rows 전환 애니메이션, aria-expanded)로 교체. 팬 목업 기본 상태를 로그인으로 변경(헤더가 알림·프로필을 보이고, 로그아웃 후 로그인·회원가입 표시).
- 2026-09-13 (21차): 팬 헤더를 로고 + (로그인 시) 알림·프로필 사진 / (비로그인 시) 로그인·회원가입 버튼만으로 축소. 상단 메뉴(홈·탐색하기·내 구독·고객센터)와 스튜디오 링크 제거.
- 2026-09-13 (20차): 팬 사이드바 하단에서 '내 구독'·'설정' 제거(고객센터·공지사항·스튜디오만). '설정'은 내 프로필 목록 마지막 항목으로 이동, 내 구독은 내 프로필 목록·상단 메뉴로 진입.
- 2026-09-13 (19차): 빈 상태 안의 행동 링크/버튼을 작은 외곽선 알약 버튼 한 가지로 통일(`.empty a, .empty button`). 저장한/좋아요한 게시물의 '피드 둘러보기'에서 검정 primaryLink 클래스 제거.
- 2026-09-13 (18차): 내 구독/결제 내역 탭을 스튜디오와 같은 세그먼트 컨트롤로 통일(밑줄 제거, 활성=흰 배경+브랜드색+옅은 그림자).
- 2026-09-13 (17차): 빈 상태 컴포넌트(`Empty`, `EmptyState`)에서 ○ 글리프와 큰 제목 제거. 점선 테두리 상자에 14px 보조색 제목 + 12px 설명으로 축소.
- 2026-09-13 (16차): 메뉴 항목명과 도착 페이지 제목 일치화. 팬: 홈(피드→홈), 탐색하기, 내 구독(탭별 제목 내 구독/결제 내역), 팔로잉 목록, 고객센터, 상단 메뉴·사이드바 하단·내 프로필 목록 동일 표기, 내 프로필 목록은 계층도 마이페이지 항목만 유지(계정 설정·알림 설정·고객센터 제거). 스튜디오: 페이지 제목을 메뉴 라벨로(게시물·댓글·멤버십·구독자·통계 요약·출금 신청·정산 계좌). 브라우저 탭 제목(app/preview 두 page.tsx)과 /preview/screens 카탈로그 라벨도 같은 이름으로.
- 2026-09-13 (15차): 팬 화면 콘텐츠 래퍼(피드·알림·크리에이터 프로필·구독·공통 페이지·고객센터)를 PC에서 왼쪽 정렬로 변경(margin:0). 셸 패딩은 유지. 인증 화면은 가운데 유지.
- 2026-09-13 (14차): 장식용 하트 아이콘 전부 제거(프로필 소개 옆, 멤버십 안내 카드, 랜딩 특징 카드, 랜딩 시그니처 ♡, 계정 메뉴·설정 아이콘). 게시물 좋아요 버튼의 하트만 기능 아이콘으로 유지. Icon에 'bell' 추가.
- 2026-09-13 (13차): 게시물 미디어 오른쪽 아래에 사진/동영상 개수 글리프 배지(`MediaSummary`, 팬 카드·상세·미리보기 공통, 단일 이미지 게시물도 사진 1). 업로더 타일의 순서 번호 제거, 타입 배지를 아이콘으로, 드롭존을 한 줄 '＋ 이미지·동영상 추가' 버튼으로 축소하고 제한 안내는 아래 한 줄 힌트로. 공용 아이콘 `components/ui/MediaTypeIcon.tsx`.
- 2026-09-13 (12차): 크리에이터 설정 우측에 팬 프로필 모바일 미리보기(초안 반영, 클릭 차단) 추가. 폰 프레임을 `studio/PhoneFrame.tsx`로 분리해 게시물 미리보기와 공용. '활동 쉬어가기' 문구를 '계정 비활성화/활성화'로 교체.
- 2026-09-13 (11차): 전 서비스 폼 전수조사 후 주 제출 버튼을 필수값 유효 전까지 disabled 처리(19개 폼, 목록은 docs/preview-pages.md '제출 버튼 규칙'). `.action:disabled`에 not-allowed 커서 추가.
- 2026-09-13 (10차): 크리에이터 시작하기 화면의 감성 문구·부연 설명 제거, 제목만 표기("크리에이터 시작하기" / 완료 시 "크리에이터 설정 완료").
- 2026-09-13 (9차): 스튜디오 페이지 래퍼 여백 통일: 전부 왼쪽 정렬·하단 32px, 폭 1100/800/640 세 단계, 제목 아래 안내문 간격 -10/28 통일, 리포트 뒤로가기·헤딩 간격 28. dashboard/analytics `.page` 규칙이 없던 것도 추가.
- 2026-09-13 (8차): 수익,정산,출금 관리 그룹 아이콘을 동전(coin, 단일 원 + ₩)으로 교체. 리포트 그룹 아이콘은 막대 차트(chart)로 교체.
- 2026-09-13 (7차): 스튜디오 메뉴 재편: 콘텐츠(연필 아이콘)=게시물·댓글, 새 그룹 멤버십(카드 아이콘)=멤버십, 구독자 관리(사람 아이콘)=구독자·메시지.
- 2026-09-13 (6차): 멤버십 활성화 스위치는 즉시 바꾸지 않고 확인 다이얼로그(숨기기/공개하기) 후에만 `setMembershipActive`를 호출. 취소하면 스위치 값이 유지된다.
- 2026-09-13 (5차): 게시물 ··· 버튼을 팝오버 메뉴(신고→확인 다이얼로그→`reportPost`, 공유→링크 복사, 수정→내 게시물일 때 스튜디오 편집 링크)로 교체. 소유 판정은 `ServiceViewModel.ownCreatorIds`(목업은 하늘). 댓글 허용 설정 3단계: 스튜디오 설정의 전역 스위치(`StudioProfile.commentsEnabled`, 최우선) → 게시물별 `StudioContent.commentsEnabled`(편집 화면 토글, 전역 off면 비활성) → 팬 `Post.commentsEnabled`(닫힘 표시·댓글 섹션 대체). 규칙은 `lib/crefans/comments.ts`. 피드에서 검색·추천/팔로잉 탭 제거(백엔드 정렬). 여백 감사: 셸 `.main` 팬/스튜디오 동일 리듬(24/36/72, 태블릿 24/24/64, 모바일 20/16/100), 페이지 래퍼의 상단 오프셋·좌우 이중 padding 제거(management/report `.page`, `.start`, `.login`, `.signup`, `.support`, `.profile`). 검증: npm run check 통과, 브라우저 확인.
- 2026-09-13 (4차): 게시물 미디어를 단일 `mediaUrl`에서 `media:StudioMedia[]`(이미지+동영상, 최대 10개, `lib/design/image-upload.ts`의 `mediaUploadMaxItems`)로 변경. 새 `components/ui/MediaUpload.tsx`: 다중 선택·드래그 앤 드롭 추가, 타일 그리드(타입 배지·순서 번호·삭제), Pointer Events 기반 끌어서 순서 변경(마우스·터치 동일, 6px 임계값, 사이 타일이 transform으로 밀리는 애니메이션, 드롭 후 FLIP으로 제자리 안착), 화살표 키 순서 변경, 순수 헬퍼 `media-order.ts`. 팬 `Post.media` 추가 및 상세/카드에 가로 스와이프 갤러리. 댓글 목업 `components/preview/comment-fixtures.ts`: 결정적 난수로 37개 스레드(긴 본문, 빈 게시물, 2뎁스 대댓글, 100명 태그). 팬 상세·피드 카드 공용 `CommentsSection`(10개씩 더 보기, 멘션 칩 12개 후 "외 N명"), 피드 카드 댓글 버튼은 이동 대신 인라인 펼침. 스튜디오 댓글 관리 10개 페이지네이션·팬 대댓글·태그 표시. 검증: npm run check 231 tests 통과, 브라우저(3010) 확인.
- 2026-09-13 (3차): 설정 다이얼로그의 토글 스위치가 둥근 사각형으로 커지던 문제 수정. 원인은 account.module.css의 `.dialogBody input{min-height:40px;border-radius:6px}`가 스위치 input에도 적용된 것. toggle.module.css 선택자를 `.toggle input[role=switch]`로 올려 컨테이너 규칙을 이기게 함. 브라우저 확인 완료.
- 2026-09-13 주의: 사용자 개발 서버(3010)가 떠 있는 상태에서 확인용 `next dev`를 하나 더 띄우면 같은 `.next`를 공유해 CSS 청크가 깨진다(mini-css-extract HMR removeChild 오류). 브라우저 확인은 이미 떠 있는 서버 포트를 사용할 것.
- 2026-09-13: 스튜디오 대시보드 팔로워 지표 포맷을 `{인원수}명`으로 고정(예: 12,400명). 목업이 `followerCount`로 값을 만들고, 기존 "12.4K ↔ 전체 숫자" 토글과 `exactValue` 필드·CSS를 제거. tests/studio-metric.test.cjs를 고정 포맷 검증으로 교체. 검증: npm run check 통과(217 tests).
- 2026-09-13: 공통 모달 액션 오른쪽 정렬, 스낵바 잔여 시간 바, 텍스트 링크·버튼/행 hover·focus, 검색창 중복 테두리 수정. 차트 최초 진입/데이터 변경 애니메이션, 혜택 목록 입력, 3종 상세 리포트와 직접 기간 지정, 2단 스튜디오 메뉴와 열림/닫힘 애니메이션을 추가. 공통 PIN/이미지 업로드/활성화 스위치 및 금액 프리셋을 카탈로그에 등록. 팬 UI 게시물 미리보기, 출금 후 잔액, 멤버십 이미지·활성화·삭제 동작을 확인했다. 목업 안내는 최상단 배너 하나로 통일했다. 멤버십 파일 선택 취소의 이벤트 전파 회귀 테스트 통과. 검증: npm run check 통과(217 tests). 실제 결제·PASS·은행 이체·운영 미디어 정리 배치는 실행하지 않음.
- 2026-09-13: 계층도 원문을 `docs/service-hierarchy.md`로 저장. 이전까지 원문은 대화 첨부로만 존재했고 레포에는 없었다. AGENTS.md에 PROGRESS.md·계층도 참조 추가. PROGRESS.md 신설. 코드 변경 없음.

### 29차 (2026-09-13) 콘텐츠 미리보기 '피드로 돌아가기' 제거
- 스튜디오 게시물 미리보기(PhoneFrame, readOnly)에서는 상단 '피드로 돌아가기'를 렌더하지 않음. 실제 게시물 상세의 링크는 유지.
- `components/crefans/SocialPages.tsx` PostDetailPage 한 줄 변경. check 통과.

### 30차 (2026-09-13) 팬 댓글의 대댓글을 요청 시 로드하는 구조로 변경
- 결정: 댓글 목록은 `replyCount`만 싣고, 대댓글은 "답글 N개 보기" 클릭 시 `SocialModel.loadReplies(postId, commentId)`로 가져온다(모든 뎁스를 한 번에 내려주지 않음). 불러온 뒤에는 "답글 숨기기"로 접고, 다시 열 때 재요청하지 않음. 미리보기(readOnly)에서는 버튼 비활성.
- 타입: `types/crefans-social.ts` `SocialComment.replies` 제거 → `replyCount?`, 새 `SocialReply`, `loadReplies` 액션. 목업 `useMockSocial`은 `initialReplies`(댓글 id → 답글 목록)와 `replyDelay`(기본 400ms, 로딩 상태 표시용)를 받음. 픽스처 `toSocialComments`는 개수만, 새 `toSocialReplies`가 답글 맵을 만든다(`fixtures.ts`의 `initialReplies`).
- 화면: `SocialPages.tsx` `CommentItem`이 로딩·에러·펼침 상태를 가짐. `.repliesToggle` 스타일 추가.
- 스튜디오 댓글 관리(`CommunityPages.tsx`)는 관리 목적이라 답글을 그대로 펼쳐 보여줌(변경 없음).
- 테스트: crefans-social(카드 인라인 댓글에서 답글 로드·숨김·재요청 없음, 목업 `loadReplies` 성공/미존재), comment-fixtures(답글 맵) 갱신. check 235 통과, 브라우저(3010 `/preview/post/morning`) 확인.

### 31차 (2026-09-13) 크리에이터 본인 댓글 강조
- 결정: `SocialComment.fromCreator`를 최상위 댓글에도 두고(`SocialReply`는 이제 `Omit<SocialComment,'replyCount'>`), 팬 화면에서 크리에이터 행은 뎁스와 무관하게 연한 브랜드색 배경(`.comment[data-creator]`)+"크리에이터" 배지로 표시.
- 구조: `SocialPages.tsx`에 공용 `CommentRow` 추가. 댓글 한 건은 `.thread` 래퍼 = 댓글 행 + 답글 토글 + 답글 목록(형제)으로 바꿔서 배경 틴트가 답글에 번지지 않게 함. 토글·답글은 아바타 폭(47px)만큼 들여쓰기.
- 픽스처: `messyCommentThreads`가 `fromCreator`(index 2, 이후 13개마다) 스레드를 크리에이터 계정("하늘")으로 생성. 크리에이터 댓글은 태그·숨김 없음.
- 테스트: comment-fixtures(크리에이터 최상위 댓글 존재), crefans-social(강조 행에만 배지). check 235 통과, 브라우저(3010) 확인.

### 32차 (2026-09-13) 로그인 화면 하단 링크 여백
- 로그인 버튼과 "계정이 없으신가요? 회원가입" 사이 여백 확대: `.authFoot` 상단 margin 27→40px(모바일 24→36px). `account.module.css`만 변경.
- (32차 보완) `.authFoot` 여백이 `service.module.css`의 `.root p{margin-top:0}`(특이도 0,1,1)에 밀려 적용되지 않던 문제 → `.login .authFoot`로 특이도 상향.
- 로그인 비밀번호 "보기" 텍스트 버튼(랜딩 토큰 `--cf-landing-muted` 사용, 전용 CSS) 제거 → 공용 `Field`의 `showPasswordToggle`(눈 아이콘, `--cf-size-control`/`--cf-color-textSecondary` 토큰)로 교체. `account.module.css`의 `.password*` 규칙 삭제.
- (32차 보완) 회원가입 비밀번호·비밀번호 확인 입력란에도 `showPasswordToggle` 적용.

### 33차 (2026-09-13) 체크박스·라디오 컴포넌트화 + 디자인 시스템 등록
- 조사: 체크박스·라디오 공용 컴포넌트 없음. 라디오는 서비스에 사용처 없음. 체크박스는 7곳(회원가입 동의 3, 로그인 유지, 멤버십 가입 동의, 탈퇴 확인, 크리에이터 시작 공개 프로필 확인)+카탈로그 토글 2곳이 네이티브 인풋에 `accent-color`만 입혀 사용, 크기도 14/17/18px로 제각각.
- 새 `components/ui/Choice.tsx`(`Checkbox`, `Radio`) + `choice.module.css`: appearance:none으로 토큰(`--cf-color-borderStrong`, `--cf-service-brand`, `--cf-radius-small`, `--cf-color-surface`, `--cf-color-disabledText`)만 써서 그림. 체크 표시는 clip-path, 라디오는 원형 점. 선택자 `.choice input[type=…]`로 컨테이너의 `input{min-height:40px}` 류 규칙보다 우선.
- `Primitives`에서 재export하지 않음(테스트 로더가 CSS 모듈을 자동 모킹하지 않아 모든 Primitives 소비 테스트에 모킹을 강요하게 됨). 페이지는 `@/components/ui/Choice`에서 직접 import.
- 사용처 7곳 교체, `account.module.css`/`creator.module.css`/`overview.module.css`/`custom.module.css`의 체크박스 전용 규칙 삭제(동의 문구 11~12px → 컴포넌트 13px로 통일).
- 카탈로그 `FormControlsCatalog`에 "체크박스와 라디오" 섹션(기본·설명·비활성 2종, 라디오 그룹 3+비활성 1) 추가. `docs/design-system.md`에 사용 규칙 추가.
- 테스트: 새 `tests/choice.test.cjs`(3건), 페이지 테스트 4곳에 `./choice.module.css` 모킹 추가. check 238 통과.

### 34차 (2026-09-13) 댓글 작성자 배지 문구
- 게시물 작성자 본인의 댓글·답글 배지를 "크리에이터" → "작성자"로 변경(크리에이터가 아니어도 게시물을 쓸 수 있으므로). 데이터 필드명 `fromCreator`와 CSS 클래스 `creatorBadge`는 그대로 두었고 의미는 "게시물 작성자"다.

### 35차 (2026-09-13) 조사: 팬 진입 페이지의 공통 레이아웃 적용 여부
- 새 목업(`/preview/*`): `ServiceRouter`가 모든 팬 화면을 `ServiceShell`로 감싼다(인증 3화면은 `auth` 플래그). 미적용 화면 없음. `/preview/landing`만 랜딩 전용 레이아웃(의도).
- 기존 앱(antd): `app/(main)/*`만 `MainLayout`(라우트 그룹 layout). 다음 9개 페이지는 공통 레이아웃 없이 각자 `minHeight:100vh`/`maxWidth` 인라인 스타일로 구성됨 → `app/post/[id]`, `app/subscription/[creatorId]`, `app/subscription/manage`, `app/subscription/billing/success|fail`, `app/payment/success|fail`, `app/email-verification`, `app/(auth)/login`. `app/page.tsx`는 랜딩(의도).
- 조치 없음(조사만). 리디자인에서 기존 앱 페이지를 교체할 때 `(main)` 그룹으로 옮기거나 `ServiceShell` 적용 대상으로 삼을 것.

### 36차 (2026-09-13) 탐색 페이지에 사이드 메뉴 표시
- `ServiceShell`의 사이드바 없는 넓은 레이아웃(`top`) 대상에서 `explore` 제거 → 탐색 페이지도 홈과 같은 사이드 메뉴 레이아웃. `creator`(프로필)·`membership`은 아직 넓은 레이아웃 유지(확인 필요).
- (36차 보완) 크리에이터 프로필·멤버십도 사이드 메뉴 레이아웃으로. `ServiceShell`의 `top` 분기와 `.topLayout` CSS 삭제 → 팬 화면은 인증 3화면을 제외하고 모두 같은 사이드바 레이아웃.

### 37차 (2026-09-13) 크리에이터 프로필에 판매 중인 멤버십 먼저 노출
- `CreatorProfilePage`: 소개·통계·팔로우 영역 바로 아래, 게시물 탭 위에 "멤버십" 섹션 추가. `getCreatorPlans`에서 `available!==false`인 플랜만 `MembershipPlanCard`(`planGrid`)로 표시. 팬이 해당 크리에이터를 활성 구독 중이면 그 카드는 선택 스타일+"가입 중" 비활성. 판매 중인 플랜이 없으면 "판매 중인 멤버십이 없어요." 안내.
- 카드의 "가입하기"는 `/membership/{id}?plan={planId}`로 이동. `MembershipPage`에 `initialPlanId` prop 추가, `ServiceRouter`가 `?plan=`을 넘겨 해당 플랜을 미리 선택. `MembershipPlanCard`에 `actionLabel?` prop(기본 '선택하고 계속').
- CSS: `.profilePlans`, `.noPlans` (creator.module.css, 모바일 패딩 18px).
- 테스트: crefans-creator에 프로필 멤버십 섹션(순서·비판매 숨김·이동 경로·가입 중·빈 상태·미리 선택) 추가, 잠금 라벨 테스트는 타일 범위로 좁힘. check 239 통과.
- (37차 보완) 프로필의 멤버십 카드는 `MembershipPlanCard compact`: 한 줄 행(이름+추천 배지 · 월 요금 · 가입 버튼)만 두고 이미지·설명·혜택은 생략(상세는 멤버십 페이지에서). 프로필은 `.planList`로 세로 나열, `.compactPlan` 가로 배치. 멤버십 페이지는 기존 카드 유지.
- (37차 보완) 크리에이터 프로필 탭 이름 "게시물" → "피드" (피드·미디어·소개). 상단 통계의 "게시물" 수는 유지.
- (37차 보완) 프로필 피드 탭은 홈 피드와 같은 `PostCard` 목록(본문·미디어·좋아요·댓글 인라인, 잠금 게시물은 티저)으로 렌더. 타일 그리드는 미디어 탭에서만. `CreatorPages`가 `SocialPages`의 `PostCard`를 import(순환 없음). 테스트 모델에 좋아요·저장 필드 추가, 잠금 라벨 테스트는 미디어 탭에서 검사.

### 38차 (2026-09-13) 탐색 카테고리 칩 통일
- 탐색 페이지 카테고리 버튼이 선택 시 검정(`--cf-landing-ink`), 선택된 상태 호버 시 테마색(`--cf-color-accentHover`)으로 바뀌어 뒤죽박죽이던 문제. 전용 `.filters button` CSS를 모두 삭제하고 디자인 시스템 `Chip`(`components/ui/Primitives`)으로 교체: 기본 회색, 선택·호버 연한 테마색 배경+테마색 글자, 필 형태. 테스트 Primitives 모킹에 `Chip` 추가.

### 39차 (2026-09-13) 팔로우 토글 버튼 스타일
- `CreatorCard`(탐색)와 크리에이터 프로필의 팔로우 버튼: 팔로잉 상태는 "팔로우 하는중" + 테마색 배경·흰 글자(`Action` 기본 `primary`), 미팔로우는 기존 `secondary`(흰 배경·테두리) 유지. 체크/플러스 아이콘 유지.
- 참고: `Action variant="brand"`는 `service.module.css`의 `.brand`(로고 스타일)와 클래스가 겹친다. 멤버십 카드 추천 버튼이 이 variant를 쓰며 `.plan button` 규칙이 글자 크기를 덮어써서 겉보기엔 정상. 정리 필요(미해결).
- (39차 보완) 팔로잉 목록(`/preview/following`)의 행 버튼도 "팔로우 하는중" + 테마색 배경·흰 글자·체크 아이콘으로 통일(`CommonPages.tsx`).

### 40차 (2026-09-13) FollowButton 컴포넌트화 + 해제 confirm + 팔로잉 목록 유지 + 탐색 카드 아바타
- 조사: 팔로우 버튼은 탐색 `CreatorCard`·프로필·팔로잉 목록이 각자 `Action`+아이콘+텍스트를 조립하고 있었음(같은 컴포넌트 아님). 새 `components/crefans/FollowButton.tsx`(`following`, `name`, `onToggle`, `disabled?`)로 통합: 미팔로우 `secondary` "+ 팔로우" 즉시 토글, 팔로우 중 `primary` "✓ 팔로우 하는중" 클릭 시 Dialog "팔로우를 해제할까요?"(취소/팔로우 해제) 후에만 토글.
- 디자인 시스템 `ServicePatternCatalog`에 `FollowButton` 예시(토글 가능 1 + 비활성 1) 추가, CreatorCard 예시도 자동으로 같은 동작. `docs/design-system.md` 갱신.
- 팔로잉 목록: 해제한 크리에이터 행을 즉시 제거하지 않고 남겨 "팔로우"로 되돌릴 수 있게 함(`shown` 로컬 상태 = 진입 시 팔로잉 + 이후 새 팔로우; 카운트는 실제 팔로잉 수). 페이지를 떠나면 정리됨.
- 탐색 `CreatorCard`: 이름 왼쪽에 `Avatar`(40px) 추가(`.creatorHead`), 이름은 한 줄 말줄임.
- 테스트: 새 `tests/follow-button.test.cjs`(즉시 팔로우 / 해제 confirm 취소·확인), crefans-common에 팔로잉 목록 유지 시나리오. check 242 통과.
- (40차 보완) 크리에이터 프로필의 팔로우 해제 confirm 브라우저 확인(모달 → 취소 유지 → 해제 시 "팔로우"). 탐색 `CreatorCard`에 크리에이터 카테고리(`creator.tags`, 탐색 필터와 같은 값) `#태그` 칩 표시(프로필과 같은 `.tags` 스타일).

### 41차 (2026-09-14) 알림 분류 버튼 Chip 통일
- 알림 페이지 분류 버튼도 선택 시 검정(`--cf-landing-ink`)·호버 시 테마색으로 섞여 있던 전용 CSS(`.notificationFilters button*`) 삭제, 디자인 시스템 `Chip`으로 교체(탐색 카테고리와 동일). 테스트 Primitives 모킹에 `Chip` 추가.

### 42차 (2026-09-14) ChipRow: 한 줄 유지 + 좌우 스크롤·드래그
- 새 `components/ui/ChipRow.tsx` + `chip-row.module.css`: Chip을 한 줄로 두고 넘치면 가로 스크롤. 터치는 네이티브, 마우스는 Pointer Events로 끌어서 스크롤(임계 6px, 드래그 직후 클릭은 onClickCapture에서 차단). 스크롤바 숨김, 모바일에서 본문 여백(16px)까지 bleed.
- 적용: 탐색 카테고리(`.filters`), 알림 분류(`.notificationFilters`), 디자인 시스템 "탐색과 선택" 섹션(칩 14개). 컨테이너의 flex/wrap/gap 규칙 삭제.
- 테스트: `tests/chip-row.test.cjs`(드래그 스크롤·클릭 억제·터치 무시), 페이지 테스트 4곳에 `./chip-row.module.css` 모킹. check 244 통과. `docs/design-system.md`에 사용 규칙 추가.

### 43차 (2026-09-14) 모바일 래퍼 이중 패딩 제거
- ≤700px에서 `.explore,.membership,.subscriptions{padding:20px 16px 36px}`가 `.main`의 20/16px과 겹쳐 좌우 32px·상단 40px이 되던 문제(홈 `.feed`는 래퍼 패딩 없음). 래퍼는 `padding:0 0 36px`로 변경 → 탐색·내 구독(결제 내역 탭 포함)·멤버십이 홈과 같은 좌우 16px. 여백 규칙(`docs/preview-pages.md`: 래퍼는 하단 여백만)과 일치.

### 44차 (2026-09-14) 프로필 팔로우 버튼 위치·구독하기 제거
- 크리에이터 프로필의 `FollowButton`을 커버 이미지 오른쪽 아래(`.coverAction`, absolute 16px)로 이동. 소개 아래 액션 행(`.profileActions`)과 "구독하기" 링크(`.brandLink`) 삭제 — 멤버십 진입은 바로 아래 멤버십 섹션의 "가입하기"로.
- (44차 보완) 프로필 탭에 개수 표시: "피드 {게시물 수}", "미디어 {이미지·동영상 있는 게시물 수}"(`.tabCount`), 소개는 개수 없음. 미디어 탭은 미디어가 있는 게시물만 타일로 표시하고 없으면 "아직 미디어가 없어요" 빈 상태.
- (44차 보완) 모바일(≤700px) 커버 위 팔로우 버튼 축소: 높이 30px, 글자 11px, 아이콘 12px, 여백 12px(`.coverAction button`).

### 45차 (2026-09-14) 홈 타이틀 제거
- 홈(피드) 화면의 "홈" `PageTitle` 제거. 첫 게시물 카드가 바로 시작(카드 상단 padding 20px 유지). 사이드/하단 메뉴 라벨 "홈"은 그대로.

### 46차 (2026-09-14) 모바일 피드 구분선 전폭
- ≤700px에서 `.post{margin-inline:-16px;padding-inline:16px}` → 게시물 카드 하단 구분선이 화면 가로를 꽉 채움(내용 위치는 16px 유지). 프로필 피드 탭은 `.profileFeed` 모바일 패딩을 0으로 해 같은 결과. 데스크톱은 변경 없음.

### 47차 (2026-09-14) PC 피드 최대 폭 480px
- `.feed{max-width:650px}` → 480px. 같은 래퍼를 쓰는 게시물 상세(`/preview/post/*`)도 480px로 좁아짐(의도적으로 통일; 다르게 원하면 분리).

### 48차 (2026-09-14) 피드 게시물 상세 오버레이
- 피드 카드(홈·프로필 피드 탭)의 이미지를 누르면 `PostOverlay`(SocialPages.tsx)가 전체 화면을 덮음: 왼쪽 어두운 무대에 큰 이미지/동영상(object-fit contain, 여러 개면 이전/다음 버튼·카운터·← → 키), 오른쪽 400px 흰 패널에 `PostHeading`(작성자·시간···· 메뉴)·제목·본문·`PostActions`·인라인 댓글(`CommentsSection`). 닫기: × 버튼(열릴 때 포커스), Esc, 배경 클릭. 열린 동안 body 스크롤 잠금. 모바일(≤700px)은 무대 56vh 위 + 패널 아래 세로 배치.
- 이미지만 `Zoomable` 버튼(cursor: zoom-in)으로 감싸고 동영상은 기존 컨트롤 유지. 잠금 게시물·readOnly 미리보기·게시물 상세 페이지에서는 열리지 않음(피드 카드 전용).
- 테스트: crefans-social에 오버레이 열기/시작 인덱스/순환 이동/동영상/닫기/배경 클릭, 잠금·readOnly 미제공 2건 추가. check 246 통과.
- (47차 보완) 크리에이터 프로필 페이지 전체를 PC에서 최대 480px(`.profile{max-width:480px}`, 기존 800px). 커버·소개·멤버십 행·탭·피드/미디어 그리드 모두 이 폭 안. 피드 탭 전용 제한은 제거. 모바일은 기존대로 전폭.

### 49차 (2026-09-14) 하늘 대표 게시물에 다채로운 미디어
- `fixtures.ts`의 `morning` 게시물에 `media` 7개(이미지 5 + 동영상 2, 동영상은 `public/video_1.mp4` 재사용). 피드 갤러리(스와이프·카운터·점), 오른쪽 아래 사진/동영상 개수 배지, 오버레이 이전/다음·동영상 재생을 한 게시물에서 확인 가능. 다른 게시물은 단일 이미지 유지.

### 50차 (2026-09-14) 모바일 프로필 커버 전폭·섹션 여백 축소
- ≤700px: `.cover{margin-inline:-16px}`로 커버 이미지가 화면 가로를 꽉 채움. 소개·멤버십·탭·미디어 그리드의 자체 좌우 여백(18px)을 0으로 → 본문 기본 여백 16px만 적용(이전 34px). PC는 변경 없음(480px 페이지 안 26px).
- (50차 보완) 모바일 피드 게시물 카드의 미디어 영역(이미지·갤러리·잠금 안내)을 전폭으로: `.post .mediaWrap,.post .lockedMedia{margin-inline:-16px}` + radius 0. 홈·프로필 피드 탭 공통. 미디어 탭 타일 그리드는 16px 여백 유지(전폭 시도 되돌림).

### 51차 (2026-09-14) 피드 끝 안내 문구
- 홈 피드와 프로필 피드 탭의 마지막 게시물 아래에 `FeedEnd`("모두 확인했습니다", 12px 회색, 가운데, role=status). 게시물이 없으면 빈 상태만 표시. 테스트 1건 추가.

### 52차 (2026-09-14) 조사: 사이드바 브레이크포인트
- 팬 `ServiceShell`: `service.module.css` `@media(max-width:767px)`에서 `.sidebar{display:none}`, `.body{display:block}`, `.bottomNav` 표시 → 768px 이상 사이드바, 767px 이하 하단 탭. ≤1000px은 사이드바 폭 190→166px 축소만. 토큰 `breakpoint.tablet=768`과 일치.
- 스튜디오 `StudioShell`: JS `matchMedia(max-width: tablet-1 = 767px)`로 "모바일 미지원" 안내, ≤1050px은 사이드바 패딩 축소.
- 불일치: 페이지 CSS의 모바일 규칙은 700px(creator/social/chip-row) 또는 600/560px(common/account/community) 기준. 701~767px 구간은 사이드바가 사라지고 `.main` 여백은 16px인데 카드 전폭(-16px bleed)·모바일 패딩 규칙은 적용되지 않음. 통일하려면 페이지 규칙을 767px로 맞추는 것이 후보(미결정).

### 53차 (2026-09-14) PC 크리에이터 페이지 본문 여백 제거
- `ServiceShell`이 `active==='creator'`일 때 `main`에 `.flushMain`(≥768px: padding-top/left 0) 추가 → 커버가 사이드바 경계·헤더에 붙음. 오른쪽·아래 여백과 페이지 내부 26px 여백, 모바일 규칙은 유지.
- (53차 보완) 커버 위 팔로우 버튼을 PC에서도 소형(30px 높이·11px 글자)으로 통일. 모바일 전용 규칙은 위치(12px)만 남김.

### 54차 (2026-09-14) 탐색: 광고 카드 + 간단 목록
- `Creator.promoted?:boolean` 추가(향후 크리에이터에게 판매할 상단 노출 광고 상품). 탐색 페이지는 검색·카테고리 필터 결과 중 `promoted`만 `CreatorCard` 그리드로, 나머지는 "모든 크리에이터" 헤딩 아래 `ul.creatorList` 한 줄 행(아바타 36·이름·@핸들, 프로필 링크, 팔로우 버튼 없음). 카드가 없으면 헤딩 생략, 둘 다 없으면 기존 빈 상태.
- 목업: 하늘·지우·서연 `promoted:true`, 민지·예린·수아는 행. 테스트 1건 추가(카드/행 분리·행 최소 정보·헤딩 조건). check 248 통과.
- (54차 보완) "모든 크리에이터" 헤딩 상단 여백이 `.root h2{margin-top:0}`에 밀려 0이던 문제 → `.explore .listHeading`으로 특이도 상향, 상단 32px.

### 55차 (2026-09-14) PC 헤더·사이드바 고정
- 팬 `ServiceShell`: `.header{position:sticky;top:0;z-index:20}`, `.sidebar{position:sticky;top:68px;align-self:start;height:calc(100vh - 68px);overflow-y:auto}` → 피드를 스크롤해도 헤더와 사이드 메뉴가 항상 보임. 모바일(≤767)은 사이드바 숨김·하단 탭 고정 그대로.
- (55차 보완) 모바일 하단 탭 "마이"는 사용자 아이콘 대신 내 프로필 사진(`Avatar` 24px, 사진 없거나 비로그인이면 기본 아바타). 활성 시 브랜드색 링.

### 56차 (2026-09-14) 모바일 헤더 숨김 + 하단 탭에 알림
- ≤767px에서 팬 헤더 숨김(`.header:not([data-auth]){display:none}`). 로그인·회원가입·비밀번호 재설정(`auth`)은 로고가 필요해 헤더 유지.
- 헤더에만 있던 알림 진입을 하단 탭에 추가: 홈·탐색·메시지·알림·마이 5개(항목 min-width 64→56px). 알림 탭은 읽지 않은 알림이 있으면 브랜드색 점 + `aria-label="알림 N개"`.
- 미해결: 비로그인 모바일에서 로그인/회원가입 진입(헤더 링크가 사라짐) — 마이 탭 진입 시 로그인 유도 화면이 필요할 수 있음.

### 57차 (2026-09-14) 비로그인 마이 탭 로그인 유도
- `AccountPages.tsx`에 `SignInPrompt`(Empty 기반: "로그인이 필요해요" + 로그인(브랜드색 필)/회원가입 링크). `MyProfilePage`는 `model.signedIn===false`면 이를 렌더(PC·모바일 공통, 하단 탭 마이 포함). 다른 로그인 필요 화면(메시지·알림·내 구독)은 아직 미적용(미해결).
- 테스트 1건 추가. 확인 경로: 설정 → 로그아웃 → 모바일 마이 탭.

### 58차 (2026-09-14) 피드 갤러리 드래그·화살표 + 목업 로그인 상태 유지
- `PostGallery`(미디어 2개 이상): 터치는 네이티브 스와이프, 마우스는 Pointer Events로 끌어서 스크롤(임계 6px, 드래그 중 `data-dragging`으로 scroll-snap 해제, 놓으면 가장 가까운 슬라이드로 smooth 스냅). 드래그 직후 클릭은 onClickCapture로 차단해 오버레이가 열리지 않음. PC 호버 시 이전/다음 화살표(첫/마지막에서는 해당 방향 숨김, `hover:none` 기기에서는 표시 안 함, readOnly 미리보기에서는 비활성).
- `PreviewProvider`: 목업 `signedIn`을 `sessionStorage('crefans-preview-signed-in')`에 유지 → 로그아웃 후 새로고침해도 비로그인 유지(마이 탭 로그인 유도 화면 테스트 가능). 테스트 1건 추가(드래그·스냅·클릭 억제·화살표·터치 무시).
- (58차 보완) 탐색 카드 안의 팔로우 해제 confirm이 깨지던 문제: `.creatorInfo button{width:100%}`/`.creatorInfo p{…}`가 카드 내부에서 렌더되는 Dialog의 ×·취소·해제 버튼과 본문에도 적용돼 제목이 세로로 밀림 → `.creatorInfo>button`, `.creatorInfo>p`로 직계만 대상.

### 59차 (2026-09-14) 빈 상태 점선 테두리 제거
- `ServiceUI.Empty`(service.module.css `.empty`), 디자인 시스템 `EmptyState`(ui.module.css `.empty`), 프로필 `.noPlans`에서 `1px dashed` 테두리 삭제. `.noPlans`는 대신 연한 배경. 업로드 드롭존 점선은 유지(용도가 다름).

### 60차 (2026-09-14) 카드 카운터 제거·오버레이 점 페이지네이션·게시물 이전/다음
- `PostGallery`(카드): "현재/전체" 카운터 삭제, 점 표시만 유지.
- `PostOverlay`: 무대 하단 가운데 점 페이지네이션(`.stageDots`, 흰색), 카운터 삭제. `PostCard`에 `context?:Post[]`(카드가 속한 정렬 목록) 추가 → 홈 피드는 `data.posts`, 프로필 피드 탭은 `ownPosts` 주입. 오버레이는 내부 `post` 상태를 가지며 패널 맨 아래 "이전 게시물/다음 게시물"(`.panelNav`, secondary) 버튼으로 목록을 이동(잠금·미디어 없는 게시물 건너뜀, 끝에서는 비활성). `context`가 없으면 버튼 자체를 렌더하지 않음.
- 테스트 2건 추가(카운터 없음·점·컨텍스트 이동·잠금 건너뜀·컨텍스트 없을 때 미노출). check 252 통과.
- (60차 보완) 오버레이 무대를 슬라이드 트랙(`.stageTrack`, translateX + .32s 전환)으로: 모든 미디어를 슬라이드로 렌더하고 터치·마우스 드래그를 따라 실시간으로 이동(6px 이후 축 판정, 세로면 무시), 놓을 때 40px 이상이면 이웃으로 전환, 끝에서는 1/3 저항 후 복귀. 순환 제거(끝 화살표 숨김, ← → 키도 clamp). 현재 슬라이드의 동영상만 컨트롤 표시. 동영상에서 시작한 제스처 무시. 테스트 갱신(트랙 translate·드래그 중 전환 없음·저항·clamp).
- (54차 보완) 탐색 카드 영역에 "주목할 크리에이터" 헤딩 추가(`.featuredHeading`, 상단 4px). 카드가 없으면 두 헤딩 모두 생략.

### 61차 (2026-09-14) 프로필 소개 탭 개편 + 스튜디오 소개 글·SNS 링크 관리
- 타입: `Creator.about?`(긴 소개), `Creator.links?:CreatorLinks{youtube,instagram,facebook}`; `StudioProfile.about`, `StudioProfile.links`; `updateProfile`이 두 필드를 함께 받음(온보딩은 기존 값 유지).
- 팬 프로필 소개 탭: "{이름}의 이야기" 제목과 "멤버십 혜택 알아보기" 링크 삭제. `about`(없으면 `bio`)을 줄바꿈 유지로 표시하고, 등록된 SNS만 아이콘 칩(`.socialLinks`, 새 탭)으로 나열. `Icon`에 youtube/instagram/facebook 추가.
- 스튜디오 크리에이터 설정: `AboutFields`(소개 글 textarea 1000자 + SNS 링크 3개 URL 필드). http(s)로 시작하지 않는 링크가 있으면 저장 버튼 비활성, 목업 `update`도 같은 검증 + 빈 링크 제거. 저장 시 `onProfileChange`로 팬 데이터에 반영, 폰 미리보기에도 즉시 반영.
- 목업: 하늘(소개 3문단 + 링크 3개), 지우(소개 + 인스타그램만). 테스트: 소개 탭(제목/링크 없음·등록된 SNS만·bio 폴백), 설정(필드 존재·URL 검증 게이트) 추가. check 254 통과.

### 62차 (2026-09-14) 프로필 팔로잉 비공개 표시
- 크리에이터 프로필 통계에서 `followingCount`가 없으면(=비공개) 열을 제거하던 것을, 열은 유지하고 숫자 자리에 자물쇠 아이콘(`.lockedCount`, `aria-label="팔로잉 비공개"`)을 표시하도록 변경. 목업에서는 하늘만 숫자, 나머지는 자물쇠.
- 결정: 팔로잉 공개는 크리에이터 전용이 아닌 팬 공통 설정이므로 스튜디오가 아니라 팬 설정 > 개인정보에 둠(63차).

### 63차 (2026-09-14) 설정 > 개인정보에 "팔로잉 공개" 토글
- `AccountPreferences.showFollowing`(기본 true), `AccountSettingsUpdate` privacy 섹션에 포함, 목업 저장 반영. 설정 개인정보 패널에 Toggle "팔로잉 공개"(끄면 다른 사람에게 자물쇠). 내 프로필 통계의 "팔로잉" 라벨에 비공개 시 작은 자물쇠 표시. `route.settingsSection`에 'privacy' 추가(`?section=privacy` 딥링크).
- 다른 사람이 보는 프로필(크리에이터 프로필)의 자물쇠는 `Creator.followingCount` 유무로 표시 — 실제 API에서는 이 설정에 따라 서버가 값을 내려주지 않으면 됨. 테스트 1건 추가. check 255 통과.

### 64차 (2026-09-14) 게시물 오버레이 등장·퇴장 애니메이션
- `PostCard`가 `usePresence(viewerOpen, motion.fast)`로 퇴장 동안 오버레이를 유지하고 `data-state=open|closing`을 전달. CSS: 배경 페이드(등장 normal 200ms / 퇴장 fast 120ms) + 무대·패널 12px 떠오름·scale .985(등장)/가라앉음(퇴장), 퇴장 중 pointer-events 차단, reduced-motion이면 애니메이션 없음. 키 리스너·body 스크롤 잠금은 `open`일 때만.
- 테스트: 닫기·배경 클릭 시 `closing` 상태 유지 후 160ms 뒤 언마운트, 재오픈 시 `open` 복귀. check 255 통과.

### 65차 (2026-09-14) 내 프로필 정보 체계·아이콘 정리
- 내 프로필 메뉴를 "내 활동"만으로 축소: 팔로잉 목록·저장한 게시물·좋아요한 게시물·내 구독·설정. 제거: 결제 내역(내 구독의 탭과 중복), 결제수단 관리(설정 > 결제수단 관리와 중복).
- 아이콘: 저장한 게시물=`bookmark`(포스팅 카드 저장 버튼과 같은 그림, `SocialPages`의 인라인 `SaveIcon`을 공용 `Icon`으로 통합), 좋아요=`heart`, 설정=`settings`(톱니). 설정 항목: 계정 정보 `user`, 비밀번호 `lock`, 이메일 `mail`, 알림 `bell`, 결제수단 `card`, 개인정보 `shield`, 차단 `ban`. `Icon.tsx`에 user/shield/ban/mail/bookmark/settings 추가.

### 66차 (2026-09-14) 내 프로필 정보 계층 분리 + 팔로워 목록
- 내 프로필 메뉴를 4그룹(`.menuGroup` h3)으로: 계정 설정(프로필 수정 버튼→기존 다이얼로그, 이메일 설정·비밀번호 변경→`/settings?section=email|password`), 항목 모아보기(저장·좋아요·팔로잉 목록·팔로워 목록), 공개 설정(팔로잉 공개→`?section=privacy`), 구독과 설정(내 구독·설정). 프로필 헤더의 "프로필 수정" 버튼은 그룹 항목으로 이동(중복 제거).
- `route.settingsSection`을 설정 패널 전체 키로 확장(목업이 `?section=` 그대로 매핑) → 딥링크로 패널 즉시 오픈.
- 새 `FollowersPage`(`/preview/followers`, CommonPages): `ServiceData.followers?:Follower[]`(목업 56명, `messyFanPool` 기반) 읽기 전용 목록·검색·빈 상태. 라우터·카탈로그·탭 제목 등록.
- 테스트: 계정(그룹 헤딩·딥링크·결제 중복 없음·프로필 수정 버튼), 공통(팔로워 목록·검색·빈 상태) 추가; 계정 테스트의 `button` 헬퍼를 자식 텍스트 평탄화로 교체. check 257 통과.

### 67차 (2026-09-14) 팬 프로필 = 크리에이터 프로필 레이아웃, 설정은 커버 ⚙ 버튼으로
- 새 `components/crefans/ProfileHeader.tsx`(creator.module.css 공용): 커버+코너 액션, 겹친 아바타, 이름/@핸들, 한 줄 소개, 태그, 통계 dl. `CreatorProfilePage`와 `MyProfilePage`가 함께 사용.
- 내 프로필(`/me`): 크리에이터 프로필과 동일한 셸(커버 없으면 연한 배경) + 피드/미디어/소개 탭(팬 게시물 없음 → 빈 상태). 차이는 커버 오른쪽 위 "⚙ 설정" 링크(`.coverLink`, `:has`로 상단 배치)와 멤버십 섹션 없음. 메뉴 그룹·프로필 수정 다이얼로그·로그아웃은 프로필에서 제거. `ServiceShell`은 `me`도 `flushMain`.
- 설정(`/settings`): 5개 그룹(계정 설정 / 항목 모아보기 / 공개 설정 / 알림과 결제 / 계정 관리)으로 재구성. "계정 정보(닉네임)" 패널을 "프로필 수정"(닉네임+소개, `updateProfile`)으로 대체. 저장/좋아요 목록 뷰는 `?tab=` 그대로.
- 테스트: 프로필 헤더·설정 진입 링크·프로필 수정은 설정에서, 설정 그룹 구성 검증으로 갱신. check 257 통과.

### 2026-10-07 실제 서비스 로그인 안내 레이아웃
- 스튜디오 비로그인 화면을 `ServiceShell(auth)`로 감싸 공통 헤더/디자인 변수를 적용. 이전에는 셸이 없어 테마 버튼 색상이 빠져 있었다.
- 공통 `SignInPrompt`는 전체 콘텐츠 너비와 화면 높이를 활용해 중앙 정렬. 제목24px/설명14px, 로그인·회원가입 최소44px 버튼. 팬 보호 화면/목업에도 동일 컴포넌트 적용.
- 스튜디오는 전용 안내 문구를 props로 주입. PC1440×900/모바일 브라우저에서 중앙 정렬과 테마 버튼 확인. layer/type/test260개 통과.

### 2026-10-07 랜딩 데이터 모드 플래그
- 사용자 요청에 따라 `NEXT_PUBLIC_LANDING_USE_ASSETS` 하나로 목업 에셋/실제 DB 랜딩 전환. 기본 true 및 `.env.example` true.
- 랜딩 콘텐츠/크리에이터 에셋을 `lib/content/landing.ts`로 이동하여 목업과 실제 랜딩이 같은 데이터를 공유. 실제 모드에서도 히어로·3단계 고정 소개를 유지. 기존 `/preview` 링크 유지.
- 에셋 샘플 카드는 목업 프로필에 연결하고 팔로우는 로컬 상태. 실제 계정·탐색 경로 유지.

### 2026-10-07 로고와 랜딩 진입 동선
- 팬/스튜디오/랜딩의 로고는 해당 basePath의 홈 피드로 이동. 실제·목업 모두 동일 컴포넌트에 반영.
- 팬/스튜디오 사이드바 내부 하단 footer에 작은 `서비스 소개` 링크 추가(랜딩으로 이동). 팬 sidebar는 세로 flex/margin-top:auto로 화면 하단 배치.
- 랜딩 에셋 플래그 분기 검증을 포함한 check262개 통과. PC에서 랜딩 로고 클릭→실제 홈 피드 이동 및 sidebar 하단 서비스 소개 링크 위치 확인.

- 위치 정정(2026-10-07): 팬 사이드바 `서비스 소개`를 최하단 footer에서 고객센터 바로 위로 이동. 기존 작은 보조 메뉴 스타일 사용, 실제/목업 공통 반영.

### 2026-10-07 저장/좋아요 목록 여백
- `me?tab=saved|liked` 목록에 프로필 커버용 `flushMain`이 적용되어 PC 상단/왼쪽 여백이 없어졌던 원인 수정. 프로필 본화면만 flush, 두 목록은 일반 페이지 공통 패딩(PC24px/36px)을 사용. 실제/목업 공통 반영.
- PC 브라우저에서 저장/좋아요 두 목록 모두 상단24px/왼쪽36px 확인. 사용자 재확인: 목업/실제 서비스는 동일 레이아웃·컴포넌트를 유지하여 공통 UI 수정이 양쪽에 반영되어야 한다. 데이터/API 주입만 분리한다.

### 2026-10-07 결제수단 등록 점검(수정 미실행)
- Toss 공식 v2 빌링 연동/코어 API와 소스 비교. 실제 UI는 requestBillingAuth→authKey→서버 빌링키 발급/AES-GCM 저장. 회원·소유권·중복등록·갱신 사용 카드 삭제 차단 존재. 실제 공급사 화면/승인은 계정 미설정으로 검증하지 않음.
- 보완: 목업은 안내 모달 후 가상 카드 즉시 추가라 PG 등록창 흐름 미재현; 실제 paymentGuidance 공백으로 안내 부족. 카드사 파싱이 공식 card.issuerCode 대신 card.company, 마스킹 숫자 제거 후 마지막4자리 추출도 표시 왜곡 가능.
- 보완: 삭제는 DB soft delete만 있고 공급사 billingKey 폐기 호출 없음. 결제 중 등록 뒤 원 주문으로 복귀 동선 없음. customerKey는 공개 프로필에도 쓰이는 member UUID 그대로라 별도 비공개 결제 식별자 권장. 등록 시도/복귀 상태 연계 및 authKey URL 정리도 미구현.
- 소스/브라우저 점검만 했으며 실제 카드 정보 입력·공급사 등록/삭제·결제 실행 없음.

### 2026-10-07 결제수단 등록 보완과 Chrome 검증
- 감사에서 발견한 문제 구현: 서버 등록 시도/state·비공개 customerKey, 원 결제 주문 복귀, 성공/취소/오류·재시도, authKey URL 즉시 제거(비로그인 포함). sessionStorage에 민감 authKey를 쓰지 않는다. 실제 카드 입력은 공식 Toss 창에서만 진행.
- 공유 결제수단 화면에 목업 데이터 주입 방식으로 카드 선택→등록 동의→본인 확인→등록 추가. 동의/올바른 코드 전 버튼 disabled. 실제 화면에는 가상 등록창이 나타나지 않는다. 기본 카드 변경·삭제·남은 기본 카드 복구 유지.
- 서버는 issuerCode·마스킹 표시 수정, PG 빌링키 폐기·worker 재시도·진행 결제 삭제 차단·비활성 계정 콜백 폐기 처리. DB 마이그레이션 및 계약은 백엔드 docs 참조.
- check267개/분리 복사본 production build 통과. backend 도메인17·HTTP13 통과.
- 실제 Chrome: 동의 전 다음 disabled, 잘못된 코드 등록 disabled, 선택한 삼성카드 등록, 두 카드 기본 전환, 삭제 confirm/기본 카드 복구; 실제 API503 안내·취소와 재등록 실패 메시지·위조 콜백 차단·주소 정리 확인. error/warn 로그 없음. 검증 중 발견된 재등록 오류 후 버튼 전환 문제 수정 후 재확인.
- 검증 이미지 `/tmp/crefans-billing-chrome-registration.png`. Toss 키가 없어 실제 공급사 창/발급/폐기는 미검증. 기존 `/preview` 링크 및 공통 표시 컴포넌트 구조 유지. 커밋/운영 배포 없음.

- 최종 확인: HTTP13개 프론트3010 프록시 경유 통과. 검증용 Chrome 탭과 임시 개발 회원/세션 정리. 로컬 front3010/API3001/worker는 실행 유지.

### 2026-10-07 출시 준비 점검
- 이번 작업은 출시 준비 조사이며 구현/전체 테스트 재실행/배포는 하지 않음. 최신 통과267은 UI·훅·기존 코드 검사 포함, 실제 제품 전체 흐름 E2E 보장 아님. 자동 Playwright/Cypress E2E, 신규 CI, 커버리지 측정 구성 없음.
- 신규 UI 출시 기본 경로 전환 필요: app/page.tsx는 기존 랜딩이고 Caddy는 이를 그대로 전달. 랜딩 에셋 모드의 샘플 프로필 /preview와 로컬 팔로우는 사용자 요청 유지 사항이지만 공개 출시 동선 확정 필요.
- 로그인 성공 후 이동 코드 없음; 프로필 사진/커버 변경 입력·저장 계약 누락 및 공개 이미지 권한을 실제 데이터로 검증해야 함. 대규모 관계 목록, 관리자 UI와 정산 마감/증빙은 추가 범위 판단 필요.
- production npm audit:7건(critical2/high4/moderate1). 실제 노출/패치 호환성 분석 필요. backend50건. 자동 수정하지 않음.
- 출시 차단/검증 순서는 백엔드 PROGRESS.md 출시 준비 점검 참조. 주요 E2E: 가입메일/PASS→로그인·세션/복귀→크리에이터 시작·미디어 발행→팬 결제·유료 권한→갱신/해지/환불→계좌·출금/운영 처리. 테스트 DB/회원/쿠키는 독립 격리, 공급사 sandbox 별도 검증.

### 2026-10-07 현재 버전 보존·브랜치 정리
- 사용자 승인: 현재 버전을 보존하고 프론트/백엔드 브랜치 정리. 제품 동작은 변경하지 않는다.
- 기존 원격 기본 브랜치는 main 하나이며 dev/prod가 없음을 fetch로 확인. main은 기존 배포 연동 때문에 보존하고, prod는 기존 origin/main 기준, dev는 승인한 현재 작업 전체를 보존한 초기 개발 기준으로 구성한다.
- 두 리포지토리에 동일한 checkpoint/crefans-pre-launch-20261007 annotated tag로 복귀 지점을 만든다. 기존 기능 브랜치는 이력이 dev에 포함된 경우에만 삭제한다. 강제 push/reset/운영 배포/원격 기본 브랜치 변경 없음.
- .DS_Store 변경은 제품 커밋에서 제외하고 로컬 파일은 보존한다. 외부 자격증명과 격리 DB/미디어/환경 파일은 커밋하지 않는다.

- 브랜치 정리 검증: npm run check267개 통과. dev=현재 승인 버전, prod=기존 운영 main 기준, main=기존 배포 호환용 유지. 적용 완료 migration과 기존 변경 이력은 재작성하지 않는다.

### 2026-10-07 게시물 미디어 업로드 형식 통일
- 서버 지원 형식에 맞춰 공통 파일 선택 accept와 작성 화면 안내, 목업 검증을 JPG·PNG·WebP / MP4·WebM으로 통일. MOV는 변환 연동 전까지 지원하지 않는다. 실제 서비스와 목업은 동일 작성 컴포넌트를 사용한다.
- 이미지5MB·영상300MB·합계10개 제한 유지. MP4/WebM 허용·MOV 거부 및 선택 형식 회귀 검사 포함 npm run check268개 통과. 실제 파일 업로드/브라우저 재검증은 이번 작업에서 실행하지 않음.

### 2026-10-07 구독 전용 게시물 권한 상태 보완
- 실제 서비스 refresh 시작 시 이전 본문·댓글·공통 결제 상태와 목록 커서를 제거. 세션 만료/권한 변경/로그아웃 후 재조회가 실패해도 이전 계정 콘텐츠를 화면 상태로 유지하지 않으며, 이전 generation 댓글 응답을 무시한다. 목업 구조는 유지.
- 지연 재조회/세션 실패/이전 댓글 응답 회귀 검사 추가. npm run check269개 통과. 백엔드 시작일·공유 미디어·캐시 정책 보안 보완 및 HTTP19/도메인17 검증은 서버 PROGRESS 참조. 운영 S3 정책/실제 CDN 검증은 이번 범위에 포함하지 않음.

### 2026-10-08 출시 검수 계획과 공통 조사 규약
- 사용자 요청으로 Codex 전역·/Users/ethan·두 리포 AGENTS.md에 애매한 구현/검증/정책의 공식 웹 근거 조사 원칙 기록. 사실/권장/사업 결정 구분, 공급사 대역과 실연동 검증 구분.
- 프론트 docs/release-test-scenarios.md에 97개 시나리오: 인증10·권한12·팬/콘텐츠10·결제16·정기결제15·환불12·수익/정산/출금12·운영10. 계정/데이터 준비, 실행 방식, 합격 조건, 미결정 정책, 증거 양식과 출시 판정 포함.
- Toss v2/코어API/FAQ/멱등성, OWASP 권한/세션/거래승인/회귀, 현행 전자상거래법17·18조 및 공정위 지침 공식 자료 확인. 현재 갱신/환불/계좌 코드와 교차 검토.
- 이번 작업은 문서/지침 작성. 시나리오 실행·실금융·외부 발송·운영 배포 없음. ID97개 고유성/그룹 연속성/표 구조와 diff 공백 검사 통과. 기존 미커밋 미디어/권한 보완과 .DS_Store 변경 보존.

### 2026-10-08 결제 수명주기 바인딩·Chrome 검증
- dev 기반 feat/billing-lifecycle-validation. 기존 변경 보존, 커밋/푸시 없음. checkout 중복 클릭 차단·미확인 주문 재조회·확정 실패 retry/pay 연결, 카드 콜백 로그인 복구·단일 처리 보완.
- 공통 CreatorPages 결제 내역에 실제 refundOrder 액션/2단계 확인/오류 및 refunding/refunded 표시 추가. 결제 내역 URL tab=payments 유지, 같은 크리에이터 구독 히스토리 복수 건 key 충돌 보완. 목업 링크와 공유 컴포넌트 구조 유지.
- npm run check273개 통과(타입/레이어/회귀 포함). backend build·도메인/결제 HTTP54개·별도 API 권한19개 통과. 실제 Chrome에서 대역 공급사+격리 DB로 결제→구독→갱신 해지→전액 환불→새로고침 후 결제 내역 유지·완료 상태 확인. 임시 테스트 회원/주문/API 정리, 일반 front3010/API3001 복구.
- 공급사 창/실제 Toss 테스트 승인과 취소는 미실행. 테스트 정책값은 미확정이며 환불 수수료/부분 환불·PASS/은행 bridge·97개 전체 출시 검수는 별도. 상세 계약과 출처는 백엔드 docs/provider-contracts.md.

### 2026-10-08 이메일·PASS·은행 연동 가정 검증 후속
- Chrome 실제 스튜디오 출금 화면에서 합성 회원으로 금액/계좌 검토·오답 PIN 거부·정답 접수·출금 내역·가용액 감소 확인. 검토 화면의 사용자 별칭 라벨을 '예금주 별칭'으로 수정하여 검증된 실명과 구분, 목업/실제 공통 컴포넌트에서 재확인.
- backend 신규 공급사 도메인17/HTTP7(24개) 및 전체78개 통과, 별도 API 권한19개·front check273개 통과. 공급사는 대역, SMTP는 loopback 프로토콜 수신 서버이며 실제 외부 발송/PASS/송금 없음. 상세 검증과 출처는 server/docs/provider-contracts.md.
- 임시 대역 API/합성 계정/주문 정리 후 일반 API3001 복구, 목업 링크와 front3010 유지. 외부 실연동·전체 출시 검수 완료를 의미하지 않는다. 커밋/푸시 없음.

### 2026-10-08 Playwright 반복 검증 도구
- 두 리포 feat/playwright-validation에서 기존 변경 보존. Playwright Chromium·PC/Pixel7, 전체/선택/화면 표시/UI 반복/HTML 결과 명령과 실패 스크린샷·영상·trace 구성. 기존 /preview 링크 유지.
- 프론트3011/.next-e2e·실제 Nest API3012·전용 crefans_platform_e2e DB 분리. 자동 migration·역할별 합성 회원/멤버십/주문 생성·finally/종료 cleanup. SMTP/Toss/PASS/은행은 테스트 응답 대역이며 실제 외부 호출/금융 없음.
- 최종 E2E47개 모두 통과: 목업 PC/모바일36개와 실제 서비스11개. 가입/이메일/PASS 팝업/로그인·유료 본문/첨부 GET HEAD Range·중복 승인/응답 유실/확정 거절/갱신/해지/환불·계좌/PIN/출금·로그아웃/세션 만료 검증. 프론트 check273개·별도 API 권한19개 통과, workflow YAML 파싱/diff 검사 통과.
- 실제 결함 수정: 가입 성공 후 refresh가 화면을 unmount해 완료 모달이 사라지는 동작 제거. 프로필 소개 영역이 팔로우 버튼 클릭을 가로막는 겹침 수정. Playwright에서 가입 완료·PC/모바일 팔로우 확인/취소/해제 재검증.
- E2E 회원/게시물/미디어/주문/구독/출금/인증 증명/문서 잔여0, 개발 DB e2e 회원0 확인. E2E3011/3012 종료, 꺼져 있던 일반 개발 front3010/API3001 다시 실행 후 HTTP200 확인.
- 수동 GitHub Actions 템플릿 작성(일회용 MySQL·report7일); 원격 실행/커밋/푸시 없음. 반복 절차/환경/경계 docs/service-api-binding.md. 실제 공급사 SDK/승인/송금/메일 전달·전체97개 출시 검수·부하/운영 복구는 미검증.

### 2026-10-08 문서 전수 현행화·검증 증거

- 문서 전체를 Git 추적+ignore되지 않은 미추적 파일로 인벤토리화했다. 현재 안내/혼합 역사/구형/에셋 생성 기록/계층도 원문을 분류하고 코드·설정·검사 경계를 대조했다.
- README/실행 안내·확정 API 래퍼·화면 카탈로그·프로필 여백 예외·멤버십 snapshot·PASS/PIN·media worker 상태의 오래된 설명을 수정했다. 구형 Cognito/비버전 API/Lambda/사업안은 경고와 현재 계약 링크를 추가해 보존했다. 계층도 원문은 그대로 유지한다.
- 공통 지침 두 곳과 양쪽 리포 AGENTS에 완료 주장별 합격 조건/실제 명령·결과/소스 해시·만료/미검증 경계 규약을 추가했다.
- 재현 도구: 프론트 `check:docs`, `test:docs`, `docs:contracts`, `docs:record`, `docs:prove`. 전체 현황/검토 근거는 `docs/audit/manifest.json`, 실제 실행 결과/시각/해시는 `docs/audit/evidence.json`(모두 프론트)에 저장한다. 최신 실행 결과는 증거 파일이 기준이며 실패·스냅샷만 저장한 경우를 완료 테스트로 해석하지 않는다.
- 자동 검사는 자연어 전체의 진실성·실제 공급사/운영 DB/배포/부하·복구를 보장하지 않는다. 자세한 범위는 프론트 `docs/documentation-verification.md`를 따른다.

### 2026-10-08 초기 출시 사업 정책 추천 조사

- 요청에 따라 수수료20%·7일 전액/이후 미제공기간 환불·14일+PG 실정산 확인·24시간 추가3회 재시도·1만원 주간 출금·회원/콘텐츠 범위 및 약관/개인정보 구성을 추천안으로 기록했다. 사용자 승인·운영 적용 전이다.
- 현재 환불 수수료 유지/부분환불 미지원·원장 가용액과 PG 현금 재원 차이·상품 비활성의 갱신 중단·가입시 성인 여부 미차단을 대조해 추천안 적용에 필요한 코드 차이를 명시했다. 제품·비밀값·지급 토글은 변경하지 않았다.
- 근거/확인일/미결정 계약은 `docs/release-test-scenarios.md`의 “초기 출시 정책 추천안”에 있다. 기존 전체 제품 테스트 증거는 `docs/audit/evidence-20261008-local-tests.json`, 이번 문서 검증은 현재 `docs/audit/evidence.json`으로 구분한다.


### 2026-10-08 로컬 개인정보 처리방침 작성지침 확인

- Downloads의 개인정보보호위원회2026.4 개정판185쪽을 확인하고 공식 게시일과 대조. 중복 파일은 SHA-256 동일,2025.4판과 구분했다. 원본을 Git에 복제하지 않았다.
- 관련 절의 처리 근거 구분·법정 기록 분리·수탁자/재수탁자·국외 조회/재이전·공개 정보·비로그인 접근·이전 버전 공개 기준을 출시 정책 추천 문서에 반영했다. 관련 쪽수/원본 경로/해시/확인 명령과 미검증 범위를 함께 기록했다.
- 추천안 보완만 수행하며 제품·사업 정책·공급사 계약·비밀값 변경 없음. 전체185쪽의 준수 검증/최종 법적 검토를 완료했다고 주장하지 않는다.


### 2026-10-09 홈 피드 빈 상태 가운데 정렬

- 공통 FeedPage에서 게시물 없는 경우에만 최대480px 제한을 풀어 본문 가용 폭 가운데에 안내를 배치했다. 목업/서비스에 같은 표시 컴포넌트를 적용하며 게시물이 있는 피드의 기존 폭·정렬은 유지한다.
- Playwright Chromium으로 로컬3010 /service/feed 확인: PC1440px 본문/안내 중심815px, 모바일390px 중심195px, 오차0px·가로 overflow 없음. typecheck 통과. 문서 증거는 snapshot으로 갱신하며 이전 전체 제품 테스트의 변경 소스 적용 증거로 간주하지 않는다.


### 2026-10-09 알림·내 프로필 비로그인 레이아웃 통일

- 같은 SignInPrompt를 쓰지만 내 프로필에 비로그인 상태에서도 flushMain 여백 제거가 적용되는 원인을 수정했다. 로그인한 내 프로필 기본 탭만 여백 제거를 적용하며 공유 ServiceShell에서 목업/서비스에 반영한다.
- Playwright Chromium 로컬3010 /service/notifications와 /service/me 비로그인 비교: PC1440px 안내 x326/y92/978×720·padding24/36/72, 모바일390px x16/y20/358×720·padding20/16/100으로 두 경로 동일. typecheck 통과. 전체 제품/공급사 검사는 이번 범위가 아니다.

### 2026-10-09 이메일 변경 코드 누락 수정 및 SMTP 시나리오

- 실제 이메일 설정 폼이 입력 코드를 API에 누락하던 문제를 e2e/mail.spec.ts에서 재현 후 수정. 목업 계약은 유지하고 live 요청에만 code 포함.
- 이메일 변경 및 비밀번호 재설정 E2E 추가. 기존 회원가입 E2E와 합쳐3개 통과, front check273개 통과. SMTP 수신 실제 코드로 가입 이메일 인증도 Chrome에서 완료. PASS 실가입/다른 메일 클라이언트 검증은 별도.
- 서버 HTML 메일3종 실제 연결, 11종 중 나머지8종은 템플릿만 준비. Gmail 스팸 미해결. 상세 증거 docs/audit/mail-verification-20261009.json 및 서버 docs/provider-contracts.md 참조.

### 2026-10-09 외부 서비스 연결 실행 안내

- docs/third-party-setup.md에 토스 빌링·PASS·지급대행·AWS/도메인/백업·S3/CDN·Google 전달성/선택적 SES·운영 알림의 공식 문서, 사용자 역할, 키 적용 위치, 추가 개발, 합격 조건을 정리했다.
- 지급대행의 별도 계약/JWE/셀러 본인확인과 테스트 법인 제한, PASS 내부 콜백과 공급사 콜백 차이, 현재 로컬 신규 업로드를 구분했다. 외부 신청/발송/과금/실금융/환경 변경 없음.
- 문서 검사 결과와 소스 증거는 docs/audit/third-party-setup-verification-20261009.json. 문서 검사 통과는 공급사 연동/운영 검증 완료가 아니다.

### 2026-10-09 서드파티 연결 재개 지침

- 후속 연결 요청 시 프론트 docs/third-party-setup.md를 먼저 읽고 추천하도록 AGENTS.md에 기록했다. 공급사 최신 조건 재확인과 키 입력/추가 개발 구분을 유지한다. 코드·환경·외부 서비스 변경 없음.

### 2026-10-21 토스 테스트 키 실연동 및 단건결제 연결
- 두 저장소 dev와 HEAD가 동일한 상태에서 feat/toss-test-integration 생성. 기존 미커밋 변경 보존, 커밋/푸시/가입비 결제 없음. 토스 개발 연동 체험 상점의 API 개별 연동 test 키만 server/.local/platform.env(0600, ignored)에 저장. 운영 키 없음.
- 실제 Chrome /service에서 합성 회원으로 카드 등록→빌링키 발급→1,000원 첫 승인 확인. 실제 Toss sandbox 조회와 DB 대조: 중복 승인 억제, 임시로 만기시킨 구독의 갱신 승인, 갱신 해지, 최초/갱신 2건 전액 취소, 빌링키 폐기/암호문 삭제 통과. 실제 출금 없음.
- 단건결제: payment-window/confirm API, SDK 일반 카드창, /service/payment/success|fail 연결. 기존 주문 금액/소유권/동시성/멱등/복구/원장을 재사용하고 한 달 이용권은 auto_renew=false. /preview 유지. 실서비스에 '한 달만 결제하기' 진입 추가.
- 실브라우저에서 카드 등록 성공 후 refresh가 결과 컴포넌트를 unmount하고 재등록 확인을 반복하는 결함 발견. 결과 화면에서 전역 refresh를 제거, 이동 시 데이터 재조회 유지. 회귀 검사 추가.
- 단건 창 신한·국민 모두 실제 카드사 인증 필요. 사용자가 지금 인증 어렵다고 답하여 일반 단건 최종 승인/실공급자 취소는 미검증. 창 호출만 성공을 승인 성공으로 기록하지 않음. 추후 신규 주문으로 카드사 인증→confirm→토스 NORMAL/DONE·DB 권한·환불 대조 필요.
- 검증: front npm run check(레이어·타입·274 tests) PASS, server npm run build 및 billing/payment lifecycle/HTTP 45 tests PASS. 금액 변조·타인 주문·중복·응답 유실은 공급사 대역+실DB 검사. docs/audit/toss-verification-20261021.json(front)에 범위/소스 해시/실공급자 결과 기록. 전체 E2E·운영 계약·실청구 검증 아님.
- 로컬 MySQL3307 및 front3010 실행. 마지막 코드 반영 후 API 재실행(node .local/toss-api.cjs)이 승인 단계에서 거절되어 API3001 종료 상태. 재실행 전 사용자 승인 필요. 임시 검증 launcher는 test 키+로컬 dev DB 강제, 수수료1000bps/보류0일/환불30일을 프로세스 안에만 설정(사업 정책 확정 아님), worker 미실행.
- 인수인계: server/.local/toss-fixture.json(0600)에 합성 fan/creator/plan/oneTimeOrder와 합성 로그인 정보, .local/toss-live-check.cjs의 audit/billing/one-time 모드 및 .local/toss-provider-evidence.json 존재. billing 모드는 이미 완료했으므로 다시 실행하지 말 것. 현재 단건 주문은 만료 가능. 미결제 테스트 fixture는 후속 인증을 위해 보존, 완료 후 대상 ID만 정리. 키/합성 비밀번호를 로그·문서에 출력하지 말 것.

### 2026-10-21 빌링 실서비스 상시 연결 후속
- 기존 /service 카드 등록→checkout→구독/결제 내역 연결에 API와 갱신 worker를 함께 실행하는 npm run dev:billing 추가. scripts/platform-billing-test.cjs는 로컬3307/crefans_platform_dev + 개별 test 키만 허용한다. API/worker 종료를 묶고 60초 갱신/승인 재조회/빌링키 처리 작업을 실행한다. 실제 청구 없음.
- 임시 개발 정책: 수수료1000bps, 정산보류0일, 환불30일, 재시도2회/1시간. 프로세스에만 설정하며 운영 정책/라이브 키는 변경하지 않음. 송금과 미디어 파일 삭제는 이 모드에서 비활성. 운영은 기존 배포 API/worker와 확정 정책·계약된 빌링 MID/live 키 필요.
- 백엔드3001 재실행 완료, front3010/DB3307 실행 중. 합성 테스트 회원으로 실제 Chrome 카드 재등록/멤버십 선택/1,000원 빌링 첫 승인/내 구독 DB 연결 재검증. 활성 구독과 등록 카드는 후속 사용 확인을 위해 유지(환불/삭제한 앞선 검증 건과 구분).
- backend build, 결제/설정/HTTP 47 tests PASS. 로컬 전용 launcher에 live 키·다른 DB 거부 대조 검사 포함. worker-health 완료/실패0 확인. Front 코드 변경 없음, 직전274 tests 증거 유지. 일반 단건 카드사 인증은 여전히 미검증.
- 검증 증거: front docs/audit/billing-binding-20261021.json 및 /tmp/crefans-billing-subscription-active.png. 후속 서버 시작은 server에서 npm run dev:billing, frontend는 기존3010 사용. 구형 .local/toss-api.cjs 대신 저장소 스크립트 사용. 실제 이용자 회원가입은 PASS 실연동 필요(기존 미해결).

### 2026-10-21 미이용 구독 전액 환불 API 사전 준비
- 사용자 확정: 기본 구독 종료는 갱신 해지 예약. 별도로 해당 크리에이터 유료 콘텐츠 미이용 결제는 100% 환불 API를 마련하되 진입 버튼은 두지 않는다. 기존 결제 상세 환불 버튼/확인 UI 제거, API/action은 보존. 종전 임시 환불30일 정책은 폐기, REFUND_WINDOW_DAYS는 현재 미사용.
- DB nullable usage_tracking_started_at/content_accessed_at 추가(migration 20261021070000). 신규 승인/갱신부터 추적, 도입 전 결제는 REFUND_USAGE_UNKNOWN으로 자동 환불 거부/수동 확인. 현재 Chrome 테스트용 활성 구독은 도입 전 결제이므로 미이용이라고 소급 판정하지 않는다.
- 서버가 유료 본문/미디어 제공 전에 현재 회차 최초 이용을 기록한다. 피드·프로필 피드·상세·모아보기·댓글·반응·미디어 직접 GET/HEAD/Range 포함. 기본 bootstrap은 유료 본문/미디어를 제외; /service/me?tab=saved|liked만 본인 collection query 요청. 공개 콘텐츠/프로필 정보/결제/설정/잠긴 콘텐츠/소유자 조회는 소비하지 않음. 화면 밖 콘텐츠·미디어 전송 중단/저장소 오류는 허용된 제공 요청 시점부터 보수적으로 이용 처리한다.
- GET /api/v1/checkout/:id/refund-eligibility 추가, POST /checkout/:id/refund에서 member 잠금 아래 재검사. 환불 청구 선행 시 refunding 동안 콘텐츠 비공개, 콘텐츠 선행 시 자동 환불 거부. 회차별 분리, 중복/응답 유실 재조회 유지. 전액 취소 확정 시 gross 전액 반환·fees/net 0 반전, 이후 독립 결제 보존. 법정/오결제 등 수동 예외 권리까지 배제하지 않는다.
- 로컬 격리3307 DB에 migration 적용, API3001+갱신 worker를 새 코드로 재시작. 실제 PG 취소는 실행하지 않았다. front check(레이어/타입/274 tests), backend build 및 접근보안/빌링/설정/환불 HTTP·DB 60 tests PASS. 공급사 대역+합성 계정/로컬 DB 검증이며 운영 금융/전체 E2E 검증 아님.
- 근거/정책 상세: server docs/provider-contracts.md, front docs/service-api-binding.md. 소스 해시/명령/환경/범위 증거: front docs/audit/unused-refund-20261021.json. 후속: 필요할 때 환불 가능 여부 API에 UI 연결, 과거 결제 수동 심사·운영 예외 화면·운영 PG 검증 별도. 커밋/푸시 없음, 기존 미커밋 작업 보존.

### 2026-10-21 누적 작업 브랜치 정리
- 원격 fetch/prune 확인: dev는 작업 시작 HEAD와 같고, feat/toss-test-integration에 누적 미커밋 코드/테스트/문서를 보존해 PR을 통해 dev로 통합한다. prod/main에는 반영하지 않는다. 단건/빌링/미이용 환불, SMTP 템플릿, 공급사/Playwright/문서 검증 등 동일 사용자 요청의 누적 작업을 함께 보존한다.
- 중복 feat 브랜치는 dev에 이미 포함된 동일 시작 커밋만 가리킨다. 독자 커밋이 없는 로컬 브랜치만 -d로 정리한다. 현재 작업 브랜치는 PR 통합 확인 후 정리하며 강제 push/히스토리 재작성은 하지 않는다.
- Finder .DS_Store 변경은 코드 커밋에서 제외하고 별도 Git stash로 보존한다. ignored .local/env/인증 자료는 stage하지 않는다. 새/변경 텍스트의 실제 키 형태 검사와 staged 파일 목록·diff --check 확인을 수행한다.
- 직전 코드 검증(front check 274, backend build+60 tests) 및 unused-refund-20261021.json 소스 해시를 보존한다. 이번 정리는 애플리케이션 코드 변경 없이 커밋/브랜치 정리이며 Playwright workflow 기본 backend ref만 dev로 갱신한다. 문서 계약/스냅샷을 갱신하고 check:docs를 재확인한다. 실제 결제/환불/운영 배포 없음.

#### 브랜치 정리 실제 결과 및 원격 전송 보류
- 코드 보존 커밋: `8727423`. 현재 로컬 브랜치는 feat/toss-test-integration이며 dev/main/prod는 변경하지 않았다. 각 저장소에서 dev의 조상으로 확인된 중복 feat 브랜치 5개만 git branch -d로 삭제했다. 삭제 대상에 독자 커밋이 없음을 merge-base --is-ancestor로 확인했다.
- .DS_Store 변경은 각 저장소 stash@{0} "Finder metadata preserved before branch cleanup"에 보존했다. git status --short 빈 결과로 작업 트리 정리를 확인했다. .local/env는 ignored 상태, stage된 파일에는 포함하지 않았다. credential-like 패턴 대조 입력 탐지/대상 파일 무검출, staged diff --check 통과. 이 검사는 모든 비밀정보의 부재를 보장하는 완전한 탐지는 아니다.
- GitHub 원격 fetch는 성공했다. 두 origin은 공개 저장소이며, 자동 승인 심사가 공개 저장소로 전체 코드/문서/검증 기록을 push하는 명시 승인이 부족하다는 이유로 전송을 거절했다. 우회 전송하지 않았다. 원격 기능 브랜치/PR/merge는 만들지 않았으며, 사용자가 공개 업로드를 승인하면 기능 브랜치를 push하고 PR을 통해 dev에 통합한 뒤 로컬/원격 기능 브랜치를 정리한다. 운영 main/prod는 그대로 유지한다.
- 문서 계약과 snapshot 재생성 및 npm run check:docs PASS(56문서/81 API/41화면/11 migrations). snapshot-only-not-test-proof이며 기존 274/60 코드 검사 증거를 별도로 보존한다. 이번 추가 커밋은 작업 상태/증거 문서 기록이다.

### 2026-10-21 수수료율·정산 보류의 DB 관리 구현
- 사용자 요청으로 수수료율/정산 보류 원본을 financial_policies의 platform 행으로 전환했다. 최초 신규 결제 claim transaction에서 DB를 읽어 platformFeeBps/settlementHoldDays/financialPolicyVersion을 snapshot으로 보존한다. 변경 후 신규 가입에는 즉시 적용, 기존 구독 갱신·처리 중 승인 복구는 기존 snapshot 유지. env 키는 미사용이며 DB 미설정 시 신규 결제를 차단한다. 출금 수수료/최소 출금액/재시도 DB 관리는 이번 범위가 아니다.
- GET/PUT /api/v1/admin/financial-policy 및 GET /history 추가. 활성 SUPER_ADMIN만 가능. 정수bps0~10000/보류0~365/version/필수 사유 검사, version 조건부 변경으로 동시 수정409, 변경자·이유·시각 포함 financial_policy_changes 기록을 같은 transaction으로 반영한다. 감사 저장 실패 시 정책도 rollback. 관리자 UI는 추가하지 않았다.
- migration 20261021080000_db_financial_policy는 빈 version0 행만 생성한다. 운영 값은 미정이다. 기존 로컬 test10%/0일은 dev:billing이 최초 미설정 행에만 초기화하고 이후 DB 수정값은 재시작으로 덮어쓰지 않는다. 로컬3307에 적용, API3001/worker를 새 코드로 재시작했다. 실금융·운영 변경은 없음.
- 반복 검사 npm run test:policy(빌드+8 tests). 기존 E2E DB를 named lock으로 단독 사용하고 사전 정책/이력 복원·합성 fixture 삭제. E2E runtime도 같은 lock 사용. 새 임시 DB 생성 시 기존 사용자 권한1044로 실패했고, 새 DB ALL PRIVILEGES 부여는 자동 심사가 거절했다. 권한 변경은 실행하지 않고 기존 E2E DB 사용으로 해결했다. 추가 관리자 승인을 요구하지 않는다.
- 검증: backend build, 정책 HTTP/DB 8 tests 및 기존 금융·빌링·환불/출금 회귀60 tests PASS. 권한 거부/invalid/동시 수정/감사 실패 rollback/환경값 fallback 거부/정책 변경 후 신규 적용·기존 갱신/승인 복구 보존/0%/초기화 미덮어쓰기 포함. 공급사 대역이며 실제 PG 결제/환불은 실행하지 않았다. API/문서 계약 재생성 및 check:docs로 현행화한다.
- 증거: front docs/audit/db-financial-policy-20261021.json. 공식 권한/감사 근거와 예시 JSON은 server docs/provider-contracts.md 및 infra/platform/README.md. 다음: 필요한 경우 관리자 UI 연결, 사업자가 운영 수수료율/보류를 승인해 등록. 원격 공개 push는 앞선 승인 보류를 유지하며 수행하지 않는다.

### 2026-10-21 EC2 베타 배포 준비 및 승인 대기
- 사용자 요청 구성: 서울 t3a.medium 1대, gp3 암호화50GiB, IPv4 1개, beta.crefans.com, 같은 호스트의 front/API/worker/MySQL/Caddy. 베타 백업 생략, Toss test 전용·출금/파일삭제 off. 기존 IAM 역할/정책은 변경하지 않는다.
- AWS 계정/기존 VPC·공개 subnet·Canonical Ubuntu24.04 AMI·기존 SSH 키 일치를 읽기 전용 확인했다. 기존 도메인/SG/DB를 덮어쓰지 않고 별도 베타 SG와 DNS를 계획했다. 새 SG 생성 시 자동 승인 심사가 공개80/443 및 관리 PC /32 SSH 범위의 별도 승인 부족으로 거절했다. 명령은 실행되지 않았으며 AWS 인스턴스/EIP/DNS/권한 변경 없음. 구체적 범위·비용·SMTP/Toss test 설정 전달을 묶어 사용자 승인 요청, 우회하지 않음.
- frontend .dockerignore에 .local/세션/결과/중첩.env 제외 보강. backend infra/platform/bootstrap-ubuntu.sh와 compose.beta.yml로 공식 Docker 설치·로그 제한·키 SSH·2GiB swap·메모리 한도와 검증 이미지 태그 지정 준비. 비밀 설정과 이미지 archive는 ignored .local/aws-beta 아래만 보관, AWS 관리자 키 제외. GitHub push/운영 데이터 복제/기본 관리자 생성 없음.
- 로컬 Docker credential helper 지연은 개인 설정을 수정하지 않고 공개 이미지용 빈 auth config+기존 공식 Buildx/Compose plugin으로 해결. front/API linux/amd64 빌드 PASS, front check 레이어/타입/274 tests PASS. 새 격리 Docker MySQL에12 migrations PASS, Caddy 경유HTTP8 checks PASS(health v1 envelope, service3/preview3, 익명 admin401). Chrome hydration 피드/로그인 안내/목업 프로필 확인, 관측 console error0. 이미지 일반 사용자/로컬 비밀 폴더 제외 확인. 테스트 전용 컨테이너/볼륨 정리하며 기존3010/3001/3307과 사용자 DB는 유지한다.
- 근거·소스해시·명령 결과: front docs/audit/aws-beta-preparation-20261021.json. 설치/보안 공식 근거와 절차는 server infra/platform/README.md. EC2 생성·공개DNS/TLS·원격SMTP·PASS/은행/운영금융은 미검증이며 배포 완료가 아니다. 새 DB의 PASS/공개약관/금융정책 미설정 차단을 유지한다.

### 2026-10-21 사용자 승인 후 EC2 베타 배포 실행
- 사용자가 구체적 구성에 "승인"으로 답해 기존 자동 심사 차단이 해소됐다. 동일 AWS 계정849615239502/서울, 승인된 웹80/443 공개·관리PC /32 SSH·기존 키·SMTP/Toss test 비공개 전달 범위로만 실행했다. 새 IAM 권한/역할/키는 만들지 않았다.
- 신규 자원: EC2 i-0c24409aae93555f2, SG sg-0fa9862683387a4df, 암호화 gp3 50GiB vol-0bce242d71aed98bc, EIP15.164.140.26, beta.crefans.com A(TTL60). 기존 apex/메일 DNS/기존 DB/보안 그룹은 변경하지 않았다. 실제 과금 시작됨. Standard credit/IMDSv2 required/hop1/no profile/정확한 ingress 10항목 명세 대조 PASS.
- 공식 Ubuntu24.04 bootstrap 완료, Docker29.9.2/로그 회전/키 SSH/루트 EBS 내2GiB swap. AWS 콘솔의 ED25519 호스트 지문과 SSH 스캔을 대조한 known_hosts만 사용했다. 이미지 원격 SHA256 원본 일치, 환경파일600/디렉터리700 확인. 원격 업로드는 앱 이미지와 승인된 SMTP·Toss test 설정만 포함, AWS 관리자 키·로컬 DB·회원/결제 fixture는 제외.
- Caddy `/`를 `/service/feed`로302 연결해 구형 root 앱 대신 신규 실제 피드로 진입하도록 배포 설정 보완. /preview/* 유지. 새 Docker MySQL 초기화 및 마이그레이션·앱 시작 진행 중. 실행 기록 /tmp/crefans-beta-remote-deploy.log, 리소스 추적 .local/aws-beta/resources.json. 공개 HTTPS/SMTP 연결/브라우저/worker 최종 검증은 이어서 수행하며 아직 완료로 주장하지 않는다.

#### EC2 베타 배포 최종 검증 결과
- https://beta.crefans.com/service/feed 및 /preview/landing 공개 접속 완료. 루트302→신규 피드, HTTP308→HTTPS. 실제 유효 인증서로14 HTTP checks PASS: 서비스4/목업3/루트/환경경로2/health/익명admin401/업로드401/잘못된Origin403. source Caddy와 원격 설정 SHA 일치. five containers running, MySQL healthy, host 공개는 proxy80/443뿐. 실제 DB12 migrations 완료, worker-health tick 완료·failures{}.
- Chrome 실도메인에서 피드 빈 상태/알림·내 프로필 로그인 안내/랜딩 목업 hydration 확인, 관측 error0. 서비스/목업 탭 유지. 새 DB 회원·구독·주문0과 금융정책 version0/null 확인. 정상적인 미설정 차단을 보존했다. SMTP 원격 STARTTLS·인증 PASS이며 메일은 보내지 않았다. Toss test 전용·출금/미디어삭제 off·AWS 키 미전달 확인.
- 최초 /.env,/runtime.env 요청은 구형 포괄 페이지의 HTML200이었다. respond 단독 차단도 Caddy 자동 정렬 때문에 fallback handle 이후가 되어 HTTP 검사가 다시 실패했다. 공식 handle/directive order 확인 후 같은 레벨의 handle matcher로 수정, Caddy validate/reload 및 공개 재검사404 PASS. 초기 실패/수정 증거를 함께 보존하고 검사 기대값을 완화하지 않았다. 원격 셸 heredoc에서는 compose run stdin 소비를 확인해 앱 시작을 별도 명령으로 실행했고, 후속 절차에는 -T --interactive=false 명시.
- 원격 임시 업로드 archive만 제거, 실행 이미지·/opt/crefans 비밀설정·DB/미디어 volume과 로컬 비공개 release는 유지. 디스크 약39GiB 여유. AWS 자원 비용 발생 중이며 backup은 요청대로 없음. 기존 apex/메일DNS/IAM/로컬 실행 서비스는 변경 없음. GitHub push/실금융/실메일 발송 없음.
- 상세 증거 front docs/audit/aws-beta-deployment-20261021.json 및 server infra/platform/README.md. 준비 증거/274 tests/빌드 이력은 aws-beta-preparation-20261021.json을 보존. 코드 변경은 Caddy 루트/민감경로 처리이며 원격 validate/HTTP를 검증, 제품 테스트를 이유 없이 재실행하지 않았다. 문서 계약·snapshot/check:docs 후속 갱신.
- 남은 것: PASS 실연동, 게시할 약관·금융/갱신 정책 확정, 이후 실제 가입/결제/구독 시나리오, 실메일 수신/운영 부하·복구 검증. 빈 DB의 worker tick/SMTP 인증/배포 성공을 상용 출시나 금융 전체 검증 완료로 해석하지 않는다.

### 2026-10-21 PASS 실제 연동 재개 조사
- 사용자 요청으로 기존 IdentityProvider/IdentityController 및 서드파티 연결 안내를 확인했다. 로컬/배포용 설정에서 PASS 공급사 정보 미설정, 공개 beta identity/start signup 요청은503/PASS_NOT_CONFIGURED를 확인했다. 공급사 호출 전 거부하는 경로이며 실제 휴대폰/SMS 인증은 발생하지 않았다. 기존 계약 업체/공식 문서 유무를 사용자에게 질문했고 확인 대기다.
- NICE 공식 휴대폰본인확인 상품(PASS 지원)·사업자 신청·모듈 배포 절차를 재확인했다. 공식 문서의 상품/계약과 실제 암호화/API 명세를 구분하며 비공식 블로그/타 공급사 테스트 키를 가져와 구현하지 않는다. 기존 계약이 없다면 NICE 우선 후보로 신청 준비 항목을 front docs/third-party-setup.md에 정리했다. PortOne도 조사했지만 휴대폰 확인과 통합인증 상품/계약이 다르므로 임의 전환하지 않았다.
- 런타임 코드/배포/환경/가입·성인인증 보호를 변경하지 않았다. 공급사 미선정·공식 명세/키 미확보 상태에서 본인인증을 가짜 성공시키지 않는다. 계약·요금 동의·외부 문의 발송 없음. 다음: 사용자 기존 계약 확인→정확한 공식 명세/테스트 자격정보 확보→전용 브리지 구현→보안 대역/실공급사 인증→베타 반영. 증거 front docs/audit/pass-readiness-20261021.json. 이번은 조사/문서 변경으로 제품 유닛 검사를 불필요하게 재실행하지 않으며 문서 계약/스냅샷 확인을 수행한다.

### 2026-10-22 크레팬스 운영 알림·주입 방어 구현 및 격리 검증

- `[crefans] operations` 전용 채널, 무작업 worker1시간 요약을 사용자 확정. 서버 feat/operations-security에서 기존 금융정책/베타 배포 미커밋 변경을 보존하고 신규 작업, 프런트는 UI 변경 없이 문서·감사 증거만 갱신한다. 양쪽 기존 feature는dev의후손이어서 현재base를이어새branch로분리했으며reset/stash/기존커밋재작성없음.
- 오류5xx/실행중치명예외·batch, 가입/구독/갱신/해지예약/콘텐츠CRUD/예약공개/팬·크리에이터프로필 이벤트, 안전 metadata와 실제IP, DBoutbox/retry/중복제한, 고신뢰query주입탐지와24시간API차단 구현. 상세는 server docs/platform-implementation.md, infra/platform/README.md. DB14 migrations은 격리3307에만 적용. 베타원격은아직12 migrations/이전이미지.
- build와도메인/금융/인증/권한/HTTP/security/operations **160tests PASS/0skip**. 기존API3001은test PG설정이라미설정기대검사2개실패, 별도API를수동bootstrap한2차검사에서는cache/originmiddleware누락으로2개실패. 최종실제main을임시포트에서키없이실행하여160/160PASS. 기존실행API/프런트/worker설정유지. 전용DB·공급자대역이며실금융/실메일/실Telegram아님.
- 실제Caddy컨테이너+echo upstream에서고정proxyIP/위조전용IP헤더덮어쓰기/CF제거/민감경로404/루트302 PASS. 테스트컨테이너/네트워크 finally정리. APIHTTP에서오류IP·원문에러미노출·탐지/차단/해제큐확인. 실DB잠금·동시성·rollback, 대역429/발송장애/잘못된채널거부/시간요약/치명오류종료대조포함.
- 전용봇토큰/채널ID는기존privateenv3곳에없음. NC·UBA설정재사용없음. 사용자에게BotFather전용봇생성·채널게시권한추가·privateenv토큰입력을요청했다. 새key이름을빈값/주석과함께private설정및runtime.env.example에추가. 전용채널존재는TelegramUI확인했지만봇연결/실수신은미완료. 보안접근을넓히는봇생성/게시권한은사용자진행필요.
- 현재미완료: 전용봇연결→실수신테스트→새MacIP의AWS SSH접속승인/연결→베타migration/이미지/Caddy/네트워크교체와운영검증. 앱초기DB실패/OOM/강제종료는외부가용성모니터필요. 모든SQL난독화/자유본문/정적페이지를막는WAF라는주장금지.
- 증거 docs/audit/operations-security-20261022.json. 문서계약을검토후재생성하며docs:record는snapshot-only임을유지,check:docs와test:docs를별도수행한다. 이전전체프론트E2E를재실행한것으로확대하지않는다.

- 최종 추가 검증: 실제 main을 사용한 격리 API 포함160/160 재검사PASS(2026-10-22 00:05 KST), real Caddy header검사PASS, Compose+beta 병합config exit0. 처음 logging anchor 삽입이 depends_on/volume에도 들어가 YAML검사실패하여 해당삽입만수정하고 config재검사PASS. 일반API3001/DB3307/프런트3010기존프로세스유지. 테스트생성 후회원정리로고아가된합성outbox209건만 제거(모델신규적용이후fixture, 실제회원이벤트없음),미래전용봇연결때테스트잔여전송방지. 실제봇확인CLI는자기합성이벤트ID만전송하도록제한,치명오류역시해당이벤트를우선전송하고6초이내비정상종료. 봇신규연결/베타운영배포는아직미완료.

- 검토 후 보완(2026-10-22): Telegram429 대기는 개별 큐 항목뿐 아니라 API/worker 공용 PlatformJob gate에 반영하여 다른 이벤트가 제한을 우회하지 않도록 했다. 재시도 미래시각은 실제 응답 시각 기준이며 fatal/연결확인 CLI는 해당 이벤트ID만 선택한다. 연기된 retry_at 갱신은 처리건수0으로 반환하여 매분 잘못된 완료알림을 만들지 않는다. 실제 갱신 자동종료도 구독해제 이벤트에 포함. 새 대조검사·최종 재검증 결과는 감사 증거를 따른다.

- 최종 소스 검증 확정: 2026-10-22 00:09~00:10 KST 실제 Nest build exit0, 도메인/금융/권한/HTTP/운영알림/실DB 보안 **162 PASS/0 FAIL/0 SKIP**. 내부 배치 오류는 job/errorType/안전한 내부 errorCode를 즉시 기록하고 원문 메시지는 제외한다. 전체 시나리오의 실공급사 결제·Telegram실수신·프런트E2E를 수행했다고 주장하지 않는다. 최신 audit/operations-security-20261022.json이 소스SHA/명령/시각/종료코드와 미검증 경계를 보존한다.
- Prisma migrate CLI는 사전검사한 로컬3307/dev DATABASE_URL을 명시 전달하여 새2개 migration을 적용했으며 로그에 일반.env 자동로드가 표시되었다. 이후 새 런타임/테스트는 일반.env를 로드하지 않는다. 명시 환경변수 우선으로 실제대상은 로컬dev DB였고 운영DB 접속/수정은 없었다. schema validate는 임시사본+명시dummyURL로검증했다.

## 2026-10-22 운영 알림·API 주입 방어 베타 배포 완료

- 사용자 명시 배포 지시로 beta.crefans.com에 API/worker `crefans-api:operations-20261022` 반영. image sha256:48763dc75668cf5c92dced009bcc6b85ab986885475ee22279d610e00abee0be. 프런트 기존 beta-20261021 유지, `/preview` 링크 유지. 로컬162검증 대상의 operations/security/jobs/Prisma 원문 SHA와 실제 컨테이너 일치 확인. 신규2개 migration 포함 실제DB14개 완료, API/worker/DB/frontend/Caddy5개 running.
- 공개HTTPS14검사PASS(서비스/목업/루트/TLS/민감파일404/401·Origin403/no-store), 실제 외부접속원 보안6검사PASS: 전달IP헤더 위조 무시·실제IP/고정proxy172.30.90.2 기록, 첫SQL403→두번째 API차단→정상health403→본인테스트차단만만료처리→해제기록/health200, PASS 미설정503 오류의 IP/outbox 보존. 실가입/실금융/실메일 없음. 실제회원/구독/주문0, 출금·미디어삭제 false 유지.
- worker 매분 실행·worker-run3건/worker-health failures{} 확인. 무작업1시간요약은 로컬 시계검사 통과이고 운영에서1시간 실제 경과 수신검사는 아직 아님. 전용 Telegram token/chatID는 원격에도빈값이므로 이벤트4건은큐에유지. Telegram 실발송/수신 완료라고 주장하지 않는다. 전용봇 생성/채널게시권한/비공개값 입력 후 실제 수신검증이 남았다.
- 실제배포 중 두문제 발견·복구: Docker --env-file이 Compose dotenv 따옴표를 그대로넘겨 사전DB URL검사실패(마이그레이션전/기존앱유지), Compose run --rm --no-deps -T --interactive=false의정식env파싱으로수정. 이어고정proxy .2와동적IP 충돌로자동롤백, 기존설정·이미지·네트워크재기동확인후 dynamic ip_range172.30.90.128/25 분리. 실제Docker회귀검사에서API를자동주소할당한뒤Caddy .2 기동/헤더검증PASS, 최종운영네트워크도동일범위. 초기 readiness502는기대한envelope200까지제한재시도. 실패로그는비밀값제거후Git밖에보관.
- 데이터/미디어/인증서 named volume3개 보존. 사용자 베타정책에따라DB백업을새로구성하지않았으며 설정·이전이미지 롤백자료는 원격 /opt/crefans-backup-operations-20261022 (0700). DB 역migration 없음. 배포스크립트는 `.local/aws-beta/operations-release/deploy.sh`, 원격이미지archive는로드·SHA대조후제거. 기록된이전태그/설정으로복구가능하나추가형schema14개는유지한다.
- 관리PC IP 변경으로 기존 /32가맞지않아 배포전용 현재IP TCP22 /32 임시규칙만CLI추가. 검증후해당규칙ID만삭제했고원래3 ingress권한복원확인. 80/443 기존공개와DB/API/Next 비공개유지, IAM/DNS/기존규칙수정없음. 이후SSH는다시허용된관리IP에서만가능하다.
- Chrome 실제 /service/feed 재접속과 /preview/creator/haneul 목업 내용확인, 피드화면증거저장. 배포·구성·실동작증거 front docs/audit/operations-deployment-20261022.json. 실제클라이언트IP·민감설정은공개증거에복제하지않고ignored private자료에만보관한다. 공식Docker ipam의 ip_range 정의확인2026-10-22: https://docs.docker.com/reference/compose-file/networks/#ipam.
- 다음: 전용봇연결/실수신·실제1시간요약/초기DB실패·OOM 외부감시 구성. PASS/은행/운영금융정책·상용가입/결제검증은별도미완료. 이번배포를상용출시완료로해석하지않는다. 애플리케이션소스변경없고배포네트워크설정과관련실Docker회귀검사만수정했으므로162금융/도메인검사를불필요하게재실행하지않았다.

## 2026-10-22 운영자 콘솔 존재 여부 조사·최소 구성 제안

- 사용자 질문에 코드 읽기 전용 조사. 신규 crefans_front app/components/features/lib/types에서 admin 화면/호출 미발견, 기존crefans_admin별도프로젝트의dashboard/users/posts/media/board/reports/login은존재. 해당프로젝트는비버전/admin/auth·/admin계약이고서버src/admin/admin-auth.controller.ts는Cognito인증. 신규플랫폼자체인증/api/v1과그대로호환되지않는다. 레거시관리자실행/별도외부호스팅가용성은조회하지않았다.
- 신규 PlatformAdminController에는11개endpoints(금융정책조회/수정/이력, 문의목록/답변, 신고목록/처리, 문서목록/저장, 카테고리설정,광고노출설정). PlatformAuthGuard+활성Admin권한, 금융정책최고관리자제한. 현재베타Compose에는관리자전용컨테이너없고신규프런트관리화면없음. URL의HTML200만으로화면존재를판정하지않는다.
- 제안(아직구현지시/정책확정아님): 운영현황, 회원·크리에이터, 콘텐츠·신고, 결제·정산조회, 고객지원, 운영설정 6메뉴의작은콘솔. 기존신규API/공유폼·표재사용. 초기에는임의환불/송금/일괄강제삭제기능을추가하지않고현상조회·신고숨김·문의답변·문서게시·이미DB화한수수료/보류기간에집중. 회원상태/게시물숨김/관리자결제조회/운영기록API는추가필요.
- 관리자권한은서버검증/최소권한, 변경과보안기록은민감값제외감사기록을기본설계요건으로제안. OWASP Authorization/Logging Cheat Sheet 공식문서확인2026-10-22. 이번은구현/권한부여/배포/금융실행없음, 제품테스트불필요. 근거파일·HEAD·SHA·검색범위는front docs/audit/admin-console-inventory-20261022.json. 다음은사용자구체구현지시후범위확정·화면/API보완.

## 2026-10-22 독립 운영 콘솔·매출 조회 구현

- 사용자 지시: 매출 조회 포함, 프론트 프로젝트에 넣지 않고 소스·리포 분리. 별도 crefans_admin(feat/operator-console) 신규 /console 런타임을 구현, 서비스프론트 app/components/features/lib/types diff 없음. 기존레거시관리자URL은새콘솔로redirect, Cognito/비버전API/AuthProvider 런타임제거(미사용파일참고보존). 클라이언트토큰저장/기본계정 없음.
- 메뉴6개: 운영현황, 회원·크리에이터조회, 콘텐츠메타/신고처리, 매출·정산조회, 문의답변/공지FAQ, 금융정책/약관. 매출은KST최대366일/승인일원장/환불원기간귀속/전체·일별·크리에이터20명페이지. 수수료비용차감전·테스트결제포함가능·현금흐름/회계매출/순이익/PG대사아님을표시. 결제내역생성일/출금전체기준명시. 실패/미승인제외,민감PG/회원필드select제외,동일RepeatableRead스냅샷.
- 신규7개 /api/v1/admin 조회API: me/overview/members/posts/revenue/payments/withdrawals. 활성Admin서버guard유지, 금융조회ADMIN/SUPER_ADMIN, 정책SUPER_ADMIN. 문의/문서/신고변경은관리자·대상ID outbox와원자저장, 원문미포함. 신고PENDING경합201/409, 자동숨김아님. 기존금융정책버전/사유/감사유지. local3002 Origin기본값추가, 운영명시목록은수동설정필요.
- **초기버전제외**: 회원강제정지/콘텐츠숨김복구·관리자보호미디어상세/환불·송금버튼/PG테스트운영분리/발생일기준환불현금흐름. 운영콘솔전체완성/출시가능을주장하지않는다. 다음은운영배포·실관리자계정지정과필요시강제조치권한/감사설계.
- 검증: 서버Nest build exit0, 격리MySQL 관리자8+기존금융정책8=16 PASS, 콘솔타입+단위3 PASS, real-main/실DB Chromium E2E4 PASS(실로그인/조회/답변저장/신고/잘못된Origin403/API503대조/모바일). production build exit0. 초기E2E alert locator2건실패는Next announcer중복선택으로수정후전체4재검증. 이전162검사를이번에다시돌렸다고확대하지않는다.
- 관리자기존Next14.2.32취약점조사후15.5.28 + PostCSS8.5.31 동일메이저override. 공급사보안릴리스/OWASP/Toss공식문서확인. 최종 npm audit --omit=dev 취약점0/exit0, 개발도구포함moderate2/high8/critical0(미해결10건). 강제메이저일괄업데이트없음. 빌드/E2E재실행으로override호환확인.
- 로컬기존billing-test API/worker를동일설정으로재시작해새관리자API반영(운영DB아님), 콘솔loopback3002기동. /login200·익명/admin/me401·서비스3010/feed200. 기본관리자생성/권한부여/운영배포/실결제·외부발송없음. E2E3013/3003/.next-e2e와운영개발DB/3010/3002캐시격리,합성데이터정리.
- 증거: /Users/ethan/repository/crefans_admin/docs/verification-20261022.json에HEAD/dirty/소스SHA/명령/시각/exit/대조검사/미실행범위. docs/screenshots에합성매출PC/모바일화면. 과거admin-console-inventory는구현전시점기록으로유지하며현재상태는본로그와새증거가우선한다.

## 2026-10-22 독립 관리자 운영 배포·Telegram 실연결 완료

- 사용자 명시 요청으로 https://admin.crefans.com/console 배포. 동일EC2에별도crefans_admin소스/이미지/standalone·비루트·readonly컨테이너384MiB를추가. ADMIN_IMAGE=crefans-admin:console-20261022, API/worker=crefans-api:admin-20261022, 서비스프론트beta-20261021/목업유지. Caddy는관리자admin/auth3종만직접API전달하고다른API404,실제IP헤더덮어쓰기유지. 정확한admin Origin추가,host-onlySecure쿠키확인. 새EC2/IAM/DB백업없고apex/메일DNS변경없음.
- 요청 이메일은 기존 사용자 이메일의 한영전환 입력으로 해석. 운영DB미존재를확인후운영자1명만명시bootstrap(SUPER_ADMIN활성). 기존회원있으면덮어쓰기거부,비밀번호는salted scrypt해시로만전달저장·로그미출력. email_verified는수동운영자확인이지SMTP챌린지/PASS성공이아님. Chrome실로그인·운영매출0조회PASS,실제회원1/주문0. 금융정책값을임의설정하지않음.
- 별도실행승인후공식BotFather에서crefans_operations_bot(CREFANS Operations)생성, [crefans] operations에게시만허용. 정보변경·메시지수정삭제·스토리·초대·관리자추가·차단·방송권한해제,getMe/getChatMember검증. 토큰/채널ID는.local/platform.env600및운영runtime.env600비공개저장. 로컬과beta각자기합성이벤트발송후Telegram앱의동일ID/action실수신확인(접수만으로완료주장안함). 운영미발송0. 실제1시간요약경과수신은아직아님.
- 검증: amd64 Nest/Next Dockerbuild exit0,readonly standalone로그인200/정적asset7개200,공개정상TLS검사12 PASS(관리자로그인·매출셸/익명401/민감파일404/타API404/악성Origin403/기존beta서비스·목업·health200). 관리컴파일JS2개원격SHA로컬일치,6컨테이너running. DB/미디어/Caddy볼륨보존,14migration기존상태조회만·seed/reset/추가migration없음. 임시현재IP/32 TCP22규칙은완료후해당ID삭제,원래3ingress복원. 원격임시암호해시/봇전달JSON/이미지archive제거,실행설정/이미지보존. 롤백 /opt/crefans-backup-admin-20261022(700).
- 초기실패: Docker타입검사참조lib/utils COPY누락2회보완후build성공,bot가입update미수신은승인된채널연결메시지로chat확인, Caddy재기동/TLS발급중일시연결오류는제한재시도후정상공인TLS로재검증(보안경고우회없음). 이전162전체테스트를다시돌렸다고확대하지않는다. 상세HEAD/dirty/sourceSHA/image/명령결과/미검증경계는crefans_admin/docs/deployment-20261022.json. 실운영매출화면docs/screenshots/admin-live-revenue.png,로컬합성알림수신telegram-connected.png. 민감값/실제접속IP는공개증거에포함하지않음.
- 다음: 필요시회원정지/콘텐츠숨김·보호미디어관리, PASS/은행/실PG·실가입,실1시간요약수신,외부장애감시. 운영콘솔/Telegram접속완료를상용출시완료로단정하지않는다.

## 2026-10-22 운영 사고 추적 연결 (로컬 검증)

- /service 공통 레이아웃에서 전역 JS/rejection, error boundary 수집. features/service 훅→lib/api 전송 계층 유지, /preview에는 적용하지 않음. 원문 메시지·URL/query·개인정보·stack 미전송, 허용 정적JS위치/오류종류만, 페이지5건/중복제거.
- 실제 API 응답 X-Request-ID를 로컬 프록시가 전달하고 서비스5xx 안내에 표시. 운영 로그 UI는 별도 crefans_admin /console/logs에만 구현.
- layer/TS/단위276 PASS, 서버 로그55+별도 실제MySQL19·금융/인증/SMTP회귀137·관리자 TS/5/브라우저9·Caddy 실컨테이너 확인. 공급사 대역/로컬SMTP이며 실PG/외부메일 발송 없음. 운영 배포는 아직 하지 않았다. docs/service-api-binding.md, 서버 docs/operational-logging.md 및 logging-implementation-20261022.json에 범위/명령/해시/한계 기록. 문서 계약은 신규4라우트/감사스키마/환경 예시를 대조해 재생성하며 해시 snapshot과 실행 검증은 구분한다.

## 2026-10-22 정기결제 카드 불능 안내 (진행 중)

- 백엔드의 카드 requiresUpdate, 구독 renewalPending/billingIssue/retryAt를 공유 결제수단/구독 컴포넌트에 연결. 미결제 구독은 현재 이용중에서 분리해 갱신 결제 대기와 카드 변경/해지 동선을 제공. 불능 카드 기본선택과 최초 청구 버튼을 비활성화하고 새 기본 카드 선택 시 복구기간 내 재청구됨을 설명한다. 목업과 실제 서비스 표시 컴포넌트 동일.
- 합격 기준: 분실 카드 오류→이용권한 회수→카드 변경→1회 복구, 해지 후 카드변경시 미청구, PC/390px 실제 브라우저. 서버 금융/권한/SMTP outbox 및 운영 배포 증거를 연결할 예정.

- 2026-10-22 운영 반영 완료: crefans-front:billing-recovery-20261022. 카드 변경 안내/불능 카드 기본·청구 버튼 비활성/갱신 대기·해지 동선, PC390px 브라우저2 PASS·front276/TS/layer·amd64 build PASS. API/worker/admin/Caddy와 함께 배포하고 원본 DB 컨테이너/볼륨 보존. 운영 공개20 PASS 및 실제 Chrome 보호 화면 확인, 임시SSH회수. 공급사 대역/실DB 증거와 실제 운영 상태를 구분하며 서버 docs/billing-recovery-20261022.json 참조.

## 2026-10-22 초기 수수료·운영비 재검토

- 사용자 요청은 소수 크리에이터 매출/운영비 계산 및 피딩·온리팬즈보다 높지 않은 수수료 추천. 조사와 문서/계산만 변경, 운영 DB 금융정책/클라우드/발송/배포 변경 없음. 기존 미커밋 작업 보존.
- PDing 공식 소개 검색색인에 creator80/85/90%(플랫폼20/15/10), 직접 열람한 공식 약관에는 결제·출금·환전 비용/단건 포인트 구매. 총실공제율은 계약·대시보드 미확인. OnlyFans20%는2021 회사의 의회제출자료와2026-06-18보도로 대조; 최신공식약관 사이트는 브라우저 안전정책에 막혀 우회하지 않았으며 직접 재확인 완료로 주장하지 않음.
- 현재EC242.374USD기본/월은전일AWS계산기증거. 영상100분/4Mbps/구독+10%여유면3.3GB,400구독AWS만약30.2만원. 미도입CloudFront Pro15USD/50TB·10M요청 공식확인. EC2+CDN+이전연구저장/변환/백업예산 약11.7만원, 부대비용 여유 포함 F15만원은 미계약 항목을 남긴 가정이다. 실제청구서/성능보장 아님.
- 월1만원,PG3.74%현금비용,플랫폼수수료VAT유보(매입공제미반영),손실1%가정. 10%총공제의기여435원/구독, F15만원손익경계345건. 20/100/200/400/1155구독의잔액−141298/−106491/−62982/+24036/+352530원(인건비등제외). 과거5/50/100/1000균등모델4명은1155구독이며초기4소형과다름.
- 추천: 초기초대크리에이터한정총공제10%(PG·수수료VAT포함)를CDN/비용통제조건으로검토. 기존20%추천은확정아님을연결문서에도명시. 무자본·영구10%·사업전체흑자보장없음. 초기부족예산/우대기간·실제구독료/PG/PASS/은행·세무구조는미결정,DB미적용.
- 증거 docs/audit/commission-model-20261022.py 및json. Decimal재계산,400/1155사례,344부족·345충당경계PASS. 문서financial.md·release-test-scenarios/manifest의범위·링크검증은 npm run check:docs,해시갱신은docs:record로구분. 제품코드변경없어제품테스트재실행없음. 최종명령/시각/종료코드/문서SHA는docs/audit/commission-research-verification-20261022.json에보존.

## 2026-10-22 구독료1만원 이상 수요 커뮤니티 조사

- 디시와 커뮤니티 조사 요청. 디시ASMR2개·Reddit3개 본문 대조: 국내2023년3만원 만족/지속 의사, 별도후기의예산상간헐구독, 해외10달러실결제후업로드지속성요구·10/25달러상이한가격수용·오래응원한창작자20달러지불. 영수증/대표성/현재가격/장기갱신미검증, 국내유효가격표본이오래됐음을명시. 게임/OTT/굿즈/광고/출처불명SEO 및2020회사평균2만원을현재수요증거로채택하지않음.
- 월1만원은이전산술가정이지검증된시장평균아님. 기본9900/강한기존팬14900은가격실험제안이며DB미변경. 초기적자허용을반영해유료전환·2/3회차갱신·실제구독당매출측정권장. F15만원/10%모델의5000/9900/10000/14900가격별경계690/349/345/232건(50건씩유지시14/7/7/5명), 가격별수요동일가정·인건비별도·CDN미도입경계유지.
- docs/financial.md에원문링크/날짜/근거수준/한계추가, 기존계산스크립트의가격민감도정수경계검사추가. 제품코드/금융정책/배포/발송변경없음. 이번명령·HEAD/dirty·SHA·문서검사결과는docs/audit/subscription-price-research-20261022.json. 이전수수료검증은이번문서변경이전스냅샷으로보존.

## 2026-10-22 성장별 서버 확장 비용 가정 보정

- 사용자지적대로월15만원고정표는성장손익예측으로부적절.20%/9900원시나리오에서성장단계별운영예산범위를입력한민감도표로보완.30/100/250/500/1000/3000/5000건에각각15~20/15~20/15~25/20~30/30~50/50~100/80~150만원은자체예산가정이며AWS견적/실측/성능보장아님.
- AWS공식확인2026-10-22: CloudFrontPro15USD/50TB·10M요청,OAC/signedURLs,지속초과시성능조정/가입이력조건; S3용량·보관·요청과서버부하별증설은별도.현재미도입CDN/S3분리가저비용예산전제.기존계산기단가를이용하면1000건/3.3TB EC2직접전송AWS만약68.6만원.무료이용/시청시간/원본보관/요청수미확정.
- 과금관계수와동시이용구분,API/DB/worker/디스크병목실측후증설.20%기여1330.74원/건,월15/20/30/50만원충당경계113/151/226/376건.인건비등제외;운영금융정책/인프라/배포변경없음.
- financial.md·docs/audit/growth-scaling-20261022.py/json에자료·가정·산술경계·문서검증기록. 다음:미디어S3/CDN실구현검증,무료/유료동시부하·영상시청/업로드/보관량측정후구성별견적확정.이번문서조사로성능/출시/흑자를보장하지않음.

## 2026-10-22 빈 홈 피드의 서비스 안내 링크

- 빈 홈 피드 안내 아래에 서비스 소개(랜딩)·고객센터·공지사항·크리에이터 스튜디오 링크를 표시한다. 기존 사이드바와 `components/crefans/ServiceLinks.tsx`를 공유하며 `/preview`·`/service`의 basePath를 유지한다. 게시물이 있는 피드는 기존 모습 그대로다. API·데이터·운영 배포 변경 없음.
- 합격 기준: PC·모바일 빈 피드에서 네 링크 접근, 하단 고정 메뉴와 겹침/가로 넘침 없음, 기존 피드 유지. 로컬3010의 실제 API 빈 응답에서 Chromium1440/390/320px 모두 네 링크 클릭 이동(12회), 가운데 정렬·가림·가로 넘침·pageerror 확인 PASS. 게시물 있는 목업에는 빈 푸터 미표시. 데스크톱/모바일 스크린샷 시각 검토 완료.
- npm run check(layer·TypeScript·단위276) PASS. docs/preview-pages.md·service-api-binding.md를 구현과 대조했다. 문서 해시 기록과 검증은 제품 테스트와 구분하며 HEAD/dirty·소스SHA·명령/종료코드·브라우저 결과는 docs/audit/empty-feed-verification-20261022.json에 기록한다. 운영 사이트에는 아직 배포하지 않았다.

- 2026-10-22 사용자 요청으로 운영 반영 완료: https://beta.crefans.com/service/feed, 이미지 `crefans-front:empty-feed-20261022`. 기존 운영 대비 실행 소스 변경은 푸터 관련4파일뿐이며 빌드 이미지465개 소스/에셋 해시가 로컬과 일치. amd64 production build PASS, 프론트만 교체하고 API/worker/DB/admin/proxy 컨테이너ID 보존.
- 실제 운영 Chromium1440/390/320px 빈 홈 링크12회 이동·가로 넘침/가림/중앙 정렬·JS오류 없음, 기존 목업 피드 유지 PASS. 정상TLS·API health·관리자 로그인 화면 확인. 재기동 중 일시502 두 건은 readiness 재시도 후 정상이며 무중단 배포라고 주장하지 않는다. 임시 현재IP/32 SSH 규칙 회수·원래 ingress/egress 복구. 롤백 `/opt/crefans-backup-empty-feed-20261022`. 증거 `docs/audit/empty-feed-deployment-20261022.json` 및 `empty-feed-live-*.png`.

## 2026-10-22 크리에이터 2명·팬 20명 베타 준비 점검

- 요청은 추가 검증 필요성과 장애 위험 조사. 코드/운영설정/DB 쓰기·가입·결제·메일 발송·부하 발생 없이 기존 테스트 소스/증거와 운영 읽기 결과를 대조했다. 합격 조건은 현재 동작 상태와 가입/거래 차단 요인을 확인하고, 미실행 검수를 환경별로 분리하는 것이다.
- 운영 6컨테이너/3공개주소 정상, 현재 컨테이너 재시작0/OOM 없음, 가용 RAM 약2.4GB·디스크35GB. 크리에이터/구독/주문/미디어0, worker 직전실행 실패0. 빈 DB/저부하 정상은 22명 사용·실거래 성공의 증거가 아니다.
- PASS/은행 미설정, Toss test, 금융정책 version0/null 확인. 가입·청구 전제 미충족으로 전체 흐름 외부 모집 보류 권장. SMTP/Telegram은 설정 존재만 재확인했으며 실수신을 이번에 다시 검사하지 않았다.
- release-test-scenarios.md에 단계별 파일럿 검수 추가: 2크리에이터 권한 교차, 실제 기기/영상, 중복·갱신·해지·환불 대사,22명60분/44명단기/24시간관찰 제안, 장애독립감시·복원·단계적 초대. 백업 보류는 기존 사용자 방침이며 실제 지인 데이터 도입 전 재검토 권장일 뿐 이번에 변경하지 않았다. 신규 Redis/스케일업을 근거 없이 요구하지 않는다.
- 증거 docs/audit/pilot-readiness-20261022.json. 이번 실행은 운영 읽기/공개 GET/문서검사; 제품 단위·통합·E2E 재실행 및 실공급사·실기기·부하·복구 검수는 미실행. 기존 테스트 통과를 이번 실행으로 확대하지 않는다.

## 2026-10-22 미디어 EC2 저장과 S3·CDN 성장 비용 비교

- 신규 업로드는 diskStorage→Docker media볼륨→EC2 EBS이며 S3 아님을 코드/compose와 직전 운영 증거로 확인. 기존 EBS 빈 공간 때문에 초기 증분비용은 작지만 성장 장기비용 최적화로 보지 않는다.
- AWS공식 재조사: 서울S3 Standard첫50TB $0.025/GB-month(공개가격API발행2026-10-15), EC2인터넷첫구간$0.126/GB·계정공유무료100GB, CloudFrontPro $15/월·50TB/10M요청·OAC/서명URL 지원·지속초과성능/가입조건. EBS $0.0912는전일실제계산기증거 사용.
- 동일1000GB저장+1000GB전송 예시: EBS+직접전송$204.60 vs S3+Pro$40 기본비. 요청/백업/세금/앱서버 등 제외,저장credit미적용. S3만 옮기면 전송절약제한,EC2에도CDN가능하므로CDN효과와S3저장효과 구분. 총청구견적·성능보장아님.
- docs/financial.md·docs/audit/media-storage-cost-20261022.json에 출처/계산/소스SHA 기록. 다음 권장:실제파일누적전비공개S3+OAC+짧은서명접근 구현 검토 및권한/Range/환불이용이력 회귀. 조사만 했으며 운영계약/리소스/업로드코드는 변경하지 않았다.

### 2026-10-22 비공개 CDN 미디어 전환

- 카드/오버레이/업로드/편집 썸네일의 동영상을 공통 MediaVideo로 연결. 관리형 API URL만 오류 시 60초 내 최대2회 재인가하고 재생 위치를 복구; preview/static/blob은 기존 경로 유지.
- 실제 로컬DB+AWS S3/CloudFront+Chromium에서 만료된 서명 403 후 인증 API 재요청·디코딩·seek와 PC/모바일 화면 확인. 단위/계층/타입 포함 npm run check278통과.
- E2E 전체 최초49통과/2실패를 조사: 제거된 환불 버튼 기대와 손상 PNG fixture. 현행 미열람 API 환불/열람 거부 정책 및 잘못된 이미지 거부를 검증하도록 수정 후 서비스12통과, 나머지40 검사는 최초 실행 통과.
- Docker의 public 파일 읽기 권한을 COPY --chown=node:node로 보정해 image runtime 사용자로462파일 해시를 대조. 배포 결과는 서버 docs/private-media.md 및 실행 증거 참조.

- 운영 최종 결과: 2026-10-22 14:52 KST media-cdn-20261022 배포. 실제 HTTPS 이미지/영상 S3 업로드와 CDN 응답/권한 차단 확인, 테스트 자료 정리. 14:53 API/feed/preview/정적이미지200, 컨테이너 restart0/OOMfalse. 서버 docs/media-migration-20261022.json에 초기 실패·수정·롤백 및 최종 증거를 보존.

## 2026-10-22 공유 링크의 비구독 접근 차단 (진행 중)

- 사용자 원래 기획 확인: URL만 전달받은 비로그인/비구독자가 접근할 수 없어야 한다. 기존 60초 CDN bearer 서명은 요구 미충족. S3 저장 유지, API 세션/정확한 상품/기간/환불 권한 확인 후 서버 스트리밍으로 수정. GET/HEAD/Range 모두 검사, 해지예약은 남은 유료기간만 허용. 브라우저에 서명/저장소 URL 미제공, 기존 CDN 직접 접근도 폐쇄 예정.
- 대가: CDN 직접전송/캐시 비용절감은 중단, EC2 전송량/연결 사용 증가. 인증된 다운로드 후 저장/녹화 회수는 별도이며 완전 방지를 주장하지 않음.
- 합격 조건: 실 S3+격리DB/다중 브라우저에서 복사 URL·타상품·만료·로그아웃·HEAD/Range 우회 거부, 정상/해지예약/소유자 재생·seek, 비공개 원본/CDN 폐쇄. 통과 후 API/worker/front 운영 배포와 실제 HTTPS 확인. 기존 미커밋 변경/DB 보존.

### 2026-10-22 세션 보호 미디어 운영 반영·검증

- 15:20 KST beta.crefans.com API/worker/front를 media-session-20261022로 교체. S3 저장 유지, 매 GET/HEAD/Range의 세션·구독·기간·환불 검사 후 API 스트리밍, 외부 서명 URL/307 제거. Next HEAD·취소 신호/보호 헤더 전달. CDN 서명 설정은 활성 runtime에서 제거. DB/admin/proxy 컨테이너·schema 유지.
- 단위10·front278/layer/TS·도메인95·서비스 E2E12 PASS. 실제 S3+로컬DB/Chromium6 PASS: 영상 디코딩/seek, 복사 이미지·영상 URL을 비로그인/다른 로그인 세션에서403, 타상품/만료/로그아웃/비활성 계정/환불 경합/성인·공개 재사용 우회 거부, 해지예약 허용.
- 실제 운영 HTTPS 합성 소유자·구독자·비구독자에서도 이미지/영상 업로드201, GET200/HEAD200/Range206, 비구독/타상품/만료/회수세션 거부 확인. 테스트 자료 제거 후 member1/creator0/media0. API/worker/front running/restart0/OOMfalse, 15:22 관찰 시 배포후 감사error0.
- 기존 CDN은 15:23 KST Disabled/Deployed 확인, 캐시 /* 무효화 Completed, S3 OAC 허용 제거 및 CloudFront 읽기 명시적Deny. 실제 만료 전 서명 URL의200→403 대조 통과; 원본403. AWS 전파 완료 최종상태는 docs/media-session-20261022.json 참조.
- 이미지 소스178+462 SHA 일치. 최초 sandbox DB연결 거부는 허용 네트워크로 재실행; 배포 최초 백업폴더 권한 실패는 앱 변경 전 중단돼 sudo install 스크립트 재전송 후 성공. 호환 rollback은 billing-recovery-20261022 + 신규 S3 버킷 서버 전송이며 실제 객체 읽기 통과; CDN 재활성화 금지.
- 비용 영향: EC2가 바이트를 전송하므로 이전 CDN 직접전송 비용절감 가정 폐기. 이미 허용된 연결/저장 사본·녹화 회수, 탈취 쿠키, 대규모 부하/복구/실금융 검증은 별도 한계. 이 변경을 전체 출시/무결함 보장으로 확대하지 않는다. 상세 서버 docs/private-media.md 및 docs/media-session-20261022.json.

- 최종 문서 계약/인벤토리58·라우트96 및 누락/변경 대조5종 PASS. 실제 실행·운영 증거와 단순 문서 해시 snapshot을 구분해 보존. 후속 미디어 작업에서도 URL 공유로 비구독 접근이 허용되는 설계를 도입하지 않는다.

## 2026-10-22 멤버십 레벨별 공개 (진행 중)

- 현재 상품 지정 공개는 정확한 상품만 허용하며, 최소 레벨 판정은 서버 내부에 있으나 스튜디오 설정이 빠져 있음. 기존 access_plan_id/ membership_level 필드를 재사용해 기존 상품 전용 게시물은 유지하고 accessLevel(최소 레벨) 옵션 추가. DB 구조 변경 없음.
- 멤버십 rank(1~100)를 관리하고 가입 당시 rank 스냅샷 기준으로 판정. 상품 수정이 기존 구독의 레벨/가격을 변경하지 않음. 모호한 상속을 가격으로 추론하지 않음. 공개/최소 레벨/정확한 상품을 명시적으로 구분.
- 합격 조건: 레벨1/2/3 본문·댓글·이미지·영상 권한 행렬, 다른 크리에이터·비구독·만료 차단, 해지예약 기간 허용, GET/HEAD/Range·복사 URL 우회 차단. 설정 저장/수정과 목업/실서비스 동일 UI 확인 후 운영 배포 및 합성 계정 검사/정리. 이전 미커밋 변경 보존.

### 2026-10-22 멤버십 레벨 공개 운영 배포·검증 완료

- 16:02 KST membership-level-20261022 API/worker/front 반영. DB/schema/migration 변경 없이 membership.level과 posting.membership_level/access_plan_id 재사용. 기존 상품 전용 글 유지, 새 최소레벨 설정과 rank1~100 입력 추가. 과거 구독 snapshot의 레벨 유지, 기존 클라이언트의 필드 생략 수정도 레벨 게시물을 전체 공개로 바꾸지 않음.
- 공통 스튜디오/팬/미리보기 UI에 레벨과 공개 범위 표시. 프론트281/layer/TS, 서버 build 및 도메인95, 서비스 E2E12, 실제 S3·격리DB·Chromium9 통과. 신규 작성/수정/새로고침, rank1/2/3 행렬, 본문·댓글·이미지/영상 GET/HEAD/Range·환불·해지예약·만료·타크리에이터·복사 URL·정확한 상품 보존 확인. 금융은 공급사 대역 회귀이며 실결제 재검증 아님.
- 운영 HTTPS 합성 소유자/구독자/비구독자에서도 9개 레벨 조합과 이미지/영상 bytes/HEAD/Range, 해지예약·기간 만료·회수 세션 차단 확인. 가입 당시 레벨이 상품 수정으로 바뀌지 않음. 테스트 자료 삭제 후 member1/creator0/media0. 16:04:57 최종 관찰 시 배포 후 감사error0, API/worker/front running/restart0/OOMfalse. DB/admin/proxy 컨테이너 유지.
- 배포 이미지 API178·front462 소스/asset SHA-256 일치. 이전 media-session 이미지의 실제 S3 읽기를 배포 전 검증하고 자동 복구 준비. CDN은 계속 폐쇄. 임시계정/세션/객체 제거. 장시간 부하/실금융/백업복원 등 별도 범위를 무결함 보장으로 확대하지 않음.
- 증거: 서버 docs/membership-level-20261022.json. 기존 문서의 잔여 CDN 서명60초 설명도 현재 API 스트리밍 계약으로 교정. 테스트 기대값에서 CDN DNS 제거/미디어 소유권403/동일 이름 fixture 선택을 보정했으며 실제 제품 권한 우회로 해석하지 않음.

- 마지막 대조: 상품 ID가 다른 상위 레벨 구독도 최소 레벨 글에는 허용되는 것을 로컬·운영 이미지/영상 Range에서 확인. 기존 상품 전용의 타상품 거부는 유지. 문서58개/계약96라우트 대조 및 음성대조5종은 실제 제품 검사와 구분해 기록.

## 2026-10-22 CDN 비용·공유 링크 권한 조사 (제안, 미구현)

- 사용자 요청은 업계 방식 조사. AWS/Google 공식 문서 확인: 서명 쿠키는 URL만 공유받은 비구독자를 막지만 발급 후 권한 회수는 쿠키 만료와 구분해야 함. 크레팬스에는 Lambda@Edge viewer-request가 현재 세션·상품/레벨·기간·환불 열람을 확인한 뒤 S3/CloudFront가 파일을 보내는 구조를 권장. 캐시 적중도 검사하고 실패 시 거부·허용 결과 캐시 금지. 자체 인증 유지 가능.
- 현재 EC2 스트리밍은 배포 상태의 설명이며 CDN 비용 절감과 URL 공유 차단이 양립 불가능한 것은 아님. AWS 원본→CloudFront 전송 무료; EC2가 원본인 구성도 요금 절감 여지는 있으나 중계 부하는 남음. 권장안은 미디어 바이트를 EC2에서 분리하며 인증 API/DB 부하·지연은 유지.
- Free $0/100GB·100만요청, Pro $15/50TB·1,000만요청; Lambda@Edge 별도 과금·상위 플랜 전용 정책/함수 조합 제한 확인. 100만 미디어 요청, 인증100ms+응답1ms/128MB 가정 시 함수 약$1.83, Pro 포함 약$16.83은 CDN/함수 예시만이며 총 운영비/절감 실측 아님. 작은 사용량에서는 즉시 절감이 보장되지 않음.
- 서버 docs/private-media.md에 비교·구체 보안 경계·실패 대조/캐시 적중/Range/실기기/부하 합격 조건 기록. 근거 docs/media-cdn-research-20261022.json에 공식 출처·확인일·HEAD/dirty·소스SHA·Decimal 계산4검사 PASS 저장. 제품 코드·운영·과금 플랜 변경/배포/새 아키텍처 실험은 미수행. 문서 검토와 문서 스냅샷은 런타임 보안 증명과 구분.
- 문서 검사: `npm run docs:record && npm run check:docs && npm run test:docs` 종료0, 문서58/라우트96/로컬링크181 대조 및 잘못된 입력5종 PASS. 이 결과는 문서의 계약·참조·변경 탐지 범위이며 CDN 실구현 검증이 아니다.

## 2026-10-22 세션 검증 CDN 전환 (진행 중)

- 사용자 테스트 후 배포 승인. 브라우저 URL/현재 로그인/공통 표시 컴포넌트 변경 없음. CloudFront가 매 파일 요청의 현재 세션·상품/레벨·환불 권한을 API에서 확인한 뒤 S3 파일을 전송. 직접 API는 롤백/legacy 경로다.
- 프론트 재빌드/기능 수정은 없으며 로컬 실제 S3·격리 DB·Chromium 회귀와 운영 CDN 별도 브라우저 검사 진행. 최종 배포 결과/증거는 서버 PROGRESS 및 docs/private-media.md를 따른다.

### 2026-10-22 세션 검증 CDN 운영 전환 완료

- 16:47:41 KST beta DNS를 CloudFront로 전환. API/worker `media-edge-final-20261022`, 프론트 `membership-level-20261022` 유지. DB/schema·admin/front 보존. 동일 URL·host-only 쿠키, 매 GET/HEAD/Range의 현재 세션/상품/레벨/기간/환불 검사 뒤 비공개 S3/CDN 전송. 일반 API/페이지는 캐시하지 않고 브라우저 no-store 유지.
- 로컬 단위/loopback37 PASS·선택MySQL1skip, 도메인95, 실S3·격리MySQL·Chromium10, 운영HTTP/로그설정2 PASS. 실제 CloudFront 사전/운영: 이미지·영상 업로드201/GET200/HEAD200/Range206, 레벨9조합/정확한상품/해지예약·만료·계정정지·회수세션·환불·삭제/복사URL 차단. media_retry도 재인증하며 임의 쿼리/예전서명 거부. 캐시3회Hit, 운영 합성검사 권한조회154·API파일스트림0, 실제IP 기록.
- 베타 DNS 전환 전 인증 호스트를 응답 불가로 바꾼 실제 장애 대조: 이미 캐시된 영상503/파일미노출, 정상함수 복구 후206. 테스트 장애함수는 운영에 연결하지 않음. 22동시Range 전부206, 운영 p95 619ms/max684ms. 한 구독의 짧은 동시요청이며 22명 장시간 검증이 아님.
- Chromium/WebKit PC·390px에서 디코딩/재생/seek·복사URL403. 실제 로그인폼201·Secure HttpOnly host-only쿠키·refresh201·미디어206·logout후차단을 두 엔진에서 확인. 물리적 iPhone 검증은 아님. 초기 브라우저시험의 metadata/play 대기와 로그인후자동이동 가정을 실제 UI동작에 맞춰 보정. 임시정리스크립트 /tmp 모듈경로 보정 후 합성계정·파일 제거.
- 16:51:26 KST 최종 확인: CF Deployed/Free ACTIVE, S3공개차단4종/OAC범위/게시된함수SHA 일치. API이미지 amd64 소스180 SHA 일치, 6컨테이너 running/restart0/OOM없음, worker최신실패없음, 전환후감사5xx0. 임시계정0·기존member1/creator0/media0. 원본준비백업 /opt/crefans-backup-media-edge-20261022 및 최종이미지백업 /opt/crefans-backup-media-edge-final-20261022 보존. 문제 시 origin-only로 보호API 전송 및DNS복원, bearerURL 재활성화 금지.
- 증거 docs/media-edge-20261022.json, frontend docs/audit/media-edge-{desktop,mobile}.png. S3/함수 별도과금·인증API/DB 의존은 유지하며 월비용 절감 실측/무결함을 주장하지 않는다. 이미 허용된 연결/저장사본·세션탈취, 물리적기기·장시간부하·실금융·백업복원은 별도. 사용자 기존dirty작업을 보존했고 이 작업에서 Git commit/push는 하지 않음.

- 최종 문서 계약58/라우트98/화면41 및 잘못된 입력 대조5종 PASS. 장애 시험 후 Lambda $LATEST도 정상 코드로 복구(활성 번호버전 불변), 원격 배포 임시파일 제거. 공개 증거에서 비밀값·세션토큰 제외 확인.

## 2026-10-22 베타 모집 가능 여부 재확인

- 17:39 KST 운영 읽기 전용: PASS3설정 없음, Toss client/secret test, 은행adapter 없음/자동송금false, 금융정책version0·수수료/정산보류null, published terms/privacy 없음. worker 최근완료·실패map비어있음. 비밀값/개인정보 출력, 가입/청구/설정 변경/배포 없음.
- 판단: 지인 비공개 모집 공지는 가능하나 현재 그대로 일반가입·구독 초대를 시작할 단계는 아님. auth.service는 본인인증과 게시 약관 스냅샷을 필수로 검사하고 financial-policy는 미설정 시 checkout503. 요청한 약관 하드코딩 방침을 구현·동의이력과 맞추는 작업이 남음. 미디어 배포 검사 통과를 전체 가입/결제 완료로 확대하지 않음.
- 다음: PASS 실제연동/본인가입, 약관·개인정보 실제게시/동의처리, DB금융정책 확정·입력 → 실기기·별도계정 소수 파일럿 → 크리에이터2명/팬20명 확대 권장. 실제 과금은 토스 live활성화·실주기검증 후 별도. 운영정책/가격을 이번 조사로 임의 확정하지 않음. 사용자 백업보류 유지, 복원검증 미완료 경계 명시.
- 공식 토스 API키 문서(https://docs.tosspayments.com/reference/using-api/api-keys)와 OWASP Authorization Cheat Sheet(https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)를 2026-10-22 확인. 증거 front docs/audit/beta-invitation-readiness-20261022.json에 실행시각/종료0/소스SHA/운영boolean과 판정 분리. 이전 실CDN 증거 server docs/media-edge-20261022.json을 재사용했고 제품 테스트는 재실행하지 않음.

## 2026-10-22 플랫폼 수수료 20% 초기값 저장

- 사용자 수수료20% 지정에 따라 17:51 KST 운영 financial_policies.platform/platform_fee_bps를 null→2000으로 저장. 보류기간은 질문 단계로 미결정이므로 null 유지. 기존version0/정책이력0/주문·구독·수익0을 검사한 뒤 동시 변경 방지 조건과 동일 트랜잭션 감사(admin.financial_policy.fee_draft_set)로 수수료 초기값만 저장. 활성 정책 발행·송금·결제·환경변수·코드·schema 변경 없음.
- 검증: readback2000/holdnull/version0/configuredfalse, 감사before/after, paymentPolicy의 FINANCIAL_POLICY_REQUIRED 차단 대조, 10000원×20%=2000원/순수익8000원 계산 확인. 보류기간이 정해지면 기존 SUPER_ADMIN 금융정책 API에 expectedVersion0/fee2000/합의한일수를 함께 넣어 version1 발행할 것. 이번 초기값 기록은 감사 원장에 있고 완성된 금융정책 이력은 아직 생성하지 않음.
- 보류기간은 성공 결제 처리 시각+일수×24시간으로 available_at을 정해 출금 가능 잔액으로 전환하는 내부 대기기간. 자동송금 시점·환불권 소멸·PG입금 확인이 아님. PG 정산은 계약·영업일 주기이므로 별도 확인 필요. 공식 토스 https://docs.tosspayments.com/resources/glossary/settlement 2026-10-22 확인. 임의 보류일수/PG·세금 부담 정책을 정하지 않음.
- 증거 front docs/audit/fee-policy-20261022.json: 실제 명령/시각/종료0/HEAD·dirty/스크립트·소스SHA/검증 결과. 다음 할 일은 보류기간 결정과 앞선 PASS/약관 준비. 직전 모집준비 증거의 fee=null은 변경 전 기록이다.

## 2026-10-22 코드 관리 약관·개인정보처리방침 (진행 중)

- 사용자 요청: 맥북 공식 가이드와 현재 구현을 대조하여 하드코딩·운영배포. Downloads의 개인정보보호위원회 2026.4 작성지침185쪽을 추출하고 국외이전 표(PDF47쪽/본문45쪽)를 렌더링 확인. 2026.9.11 시행 개인정보법·2026.7.21 시행 전자상거래법령 및 AWS/Google/Telegram 공식 자료 대조.
- 사업자 정보: 사용자가 상호 좋아하는일해야지 확인. 로컬 사업자등록정정 제출서와 grade_homepage의 회사 공개정보, uba_server 약관 초안을 교차 확인해 상호·대표자·사업자번호·주소·전화·회사 공개 이메일·개인정보책임자를 반영. 통신판매업 신고번호는 발견 못함(미신고로 단정하지 않음). 원문 개인 서류를 리포에 복사하지 않음.
- 확인된 정책: 수수료20%, 해지예약은 기간말까지 권한 유지, 미사용 전액환불은 고객센터/API, 상품·최소레벨 구분. 법정 청약철회권을 해지예약이나 단순 페이지 진입 기록으로 일괄 배제하지 않음. 정산보류·PG/세금 부담·연령은 임의 확정하지 않음.
- 구현: server src/platform/legal-documents.ts 단일 코드 원본으로 common/가입 문서 제공, 관리자 문서 API는 공지·FAQ만. 문서 본문·버전+SHA·시행 상태/시각을 확인해 member_consents에 원자 저장. 프론트 LegalDocumentBody를 공개문서·가입 모달에서 공유, 실제 모달의 URL 텍스트 표시 버그 수정. 개인정보 안내 확인과 선택 마케팅 동의 분리, preview 샘플·기존 링크 유지.
- 중요한 미해결: withdrawAccount는 비활성화만 하고 개인정보 파기 안 함. 일반요청 외 감사 보유기간 미결정, 인증 만료와 실제 파기 다름. AWS 글로벌 edge·Google메일·Telegram IP알림 국외이전의 실제 국가/계약/보유기간 미확정. 원본이 서울이라고 전부 국내처리라고 쓰지 않음. 가입연령 사용자 질문 중. 이 상태에서 효력 있는 시행본이라고 허위 게시하지 않도록 draft/시행일null/가입·가입인증메일 차단. 기존 로그인/비밀번호복구/미디어 동작 유지.
- 검증 진행: server build, 법률문서 단위5, 실제격리DB+공급사/SMTP대역21, front layer/TS/단위282 PASS. 관리자 API 우회 방지 추가 후 재검증·브라우저·배포 대기. PASS/PG/은행 실검증·외부법률검토·데이터파기 개선 완료를 주장하지 않음.

### 2026-10-22 가입 기준 확정·후속 검증

- 사용자 응답으로 가입을 생일 기준 만19세 이상으로 확정. 법제처/현행 청소년보호법을 대조하여 연도 예외와 구분. PASS adapter signup 요청 minimumAge19, 서명된 콜백 adultVerified===true 및 가입 proof.adult_verified 이중검사. 생년월일 원문 추가 저장 없음.
- 약관·개인정보 초안2와 공통 가입 화면/목업 문구 반영. false/누락/문자열/숫자 콜백과 클라이언트 adultVerified/birthDate 위조 거부, 실패 시 proof 소비·회원 생성 없음 검증. 서버58(front282) PASS, 서비스 E2E 및 후속 이미지/운영 브라우저 검증 진행 중.
- 앞선 legal-draft 릴리스는 18:15KST 초안1로 반영되고 health/문서/6컨테이너 검사 통과. 연령 반영 legal-age 후속 배포 준비. 파기/국외이전/콘텐츠 정책 등 미해결은 유지, 가입 개방 아님.

### 2026-10-22 약관 초안·만19세 제한 운영 반영

- 18:25:14 KST API/worker/front `legal-age-20261022` 배포 완료. 문서 `2026-10-22.draft-2`, 시행일null. 만19세 규약·사업자정보·수수료20%·해지예약/미사용환불·실제 개인정보 처리 항목을 코드 원본과 공유 UI에 반영. 관리자 법률문서 변경 경로 차단, 동의 본문/버전/SHA 원자 저장.
- 최종 변경 검증: server build·연령/약관/가입·SMTP/PASS/은행 대역/운영이벤트58 PASS, front layer/TS/단위282 PASS, 격리MySQL Chromium E2E12 PASS. 앞선 도메인 첫95중4실패는 기존 테스트의 시행본 fixture 누락이었고 테스트만 보정해95 PASS. 제품의 draft gate는 유지. 실제 공급사 결제/메일/PASS 검증과 구분.
- 운영 Chromium1440/390: 실제 API 본문이 코드와 일치, 목차/초안표시/가로넘침없음, 가입 모달 전체문서·자동동의없음, 가입메일/PASS/가입버튼 차단, preview 가입 동작 보존·페이지오류0. 모달 스크린샷은 애니메이션 완료 후 촬영. 18:26KST readonly: member1/creator0/media0, fee2000bps/holdnull/version0 유지, worker실패없음·해당릴리스HTTP5xx0. API/worker/front running/restart0/OOMfalse, DB/admin/proxy 컨테이너 보존.
- 이미지 소스 API181/front464 SHA 일치, amd64. DB migration/seed·미디어/S3/CF설정·금융정책 변경 없음. 백업 `/opt/crefans-backup-legal-age-20261022`에 직전 환경 보존·실패 시 이미지복구 절차. 이번 작업 Git commit/push 없음. 원문 개인서류/비밀값은 공개 증거 제외.
- **미완료/다음 작업:** 효력 있는 약관·처리방침 시행은 아직 하지 않음. 탈퇴후 파기·법정기록 분리/보관기간, AWS·Google·Telegram 실제 국외이전 계약·국가·기간, 통신판매업 신고정보·콘텐츠 허용범위·정산보류/비용/세금 정책을 확정/구현·검증한 뒤 새 시행본을 발행할 것. 실제 PASS연동 시 생일 전날/당일·연초/연말 판정 확인 필수. 가입연령은 더 이상 미결정 아님.
- 공개 검증 증거: front `docs/audit/legal-publication-20261022.json`. 문서 스냅샷은 계약/참조/변경 탐지 증거이며 적법성/무결함·출시가능 증명이 아니다.

- 최종 문서 확인:58문서/98라우트/41화면/188로컬참조 대조 PASS, 누락링크·신규문서·변경소스·변경문서·API변경 실패대조5종 PASS. 모바일 모달 애니메이션 완료 화면과 PC처리방침/모바일약관 시각 검수. 원격 전송 임시파일 제거, 복구백업 유지.

## 2026-10-22 법률문서 전체 공개 배포 (진행 중)

- 사용자 “약관도 다 배포” 지시에 따라 이용약관·개인정보·운영정책 공개본2026-10-22.1을 준비. 공개와 신규 가입 동의 적용을 구분해 publishedAt(공개일)·documentsPublished·signupReady를 명시한다. effectiveAt은 미정이며 미해결 절차를 완료했다고 허위 기재하지 않는다. 기존 만19세/결제/개인정보 guard 유지.
- 약관·처리방침·운영정책·가입 수집안내·선택 마케팅 문서를 공개본으로 일치시키고 초안 표현을 현재 처리현황/신규가입 준비안내로 정리. 개인정보 실제 삭제·국외이전 계약 확인이나 사업정책의 새 결정을 이번 공개 지시로 임의 수행하지 않음.
- 합격 조건: 공개 API와3개 페이지 본문 일치·공개일/버전 표시, published문서라도 signupReady=false면 메일/PASS/가입 차단, 시행일·blockers 우회 없음, 목업·동의 원문/해시 유지. build/단위/격리DB/운영1440·390 브라우저/배포 후health·worker 검사와 증거 기록 예정.

### 2026-10-22 법률문서 공개본 배포 확인

- 18:50:37 KST API/worker/front `legal-public-20261022` 반영. 이용약관·개인정보처리방침·운영정책 및 가입 안내/선택마케팅 문서의 공개본2026-10-22.1, 공개일2026-10-22. `documentsPublished=true`, `signupReady=false`, `effectiveAt=null`을 운영에서 대조. **공개 배포이며 정식 가입 적용 시행·개방 완료가 아님**. 미확정 파기/국외이전/사업정책을 허위로 완료 처리하지 않음.
- server build·관련 단위/격리DB16, front layer/TS/단위282 PASS. 실제 운영Chromium1440/390에서3공개페이지 및 가입모달4문서 본문 전체를 원본과 대조, 공개일/버전·목차·가로넘침없음/자동동의없음/가입차단/preview보존 확인. 18:51:22 최종 browserPASS·페이지오류0. 초기 운영정책 검사에 불필요한 상호 반복 요구가 있어 harness조건만 바로잡아 재검증했고 본문 전체 검사는 유지.
- 18:50:53 readonly: 기존member1/creator0/media0, 수수료2000bps/holdnull/version0 유지, worker실패없음·해당릴리스HTTP5xx0. API181/front464 소스SHA와 amd64이미지 일치, API/worker/front restart0·OOM없음, DB/admin/proxy 컨테이너 보존. schema/migration/미디어/금융정책 변경·실금융/외부메일발송·Git commit/push 없음.
- 복구백업 `/opt/crefans-backup-legal-public-20261022`. 증거 front `docs/audit/legal-public-release-20261022.json`. 이전 공개초안 증거는 당시 버전 기록이며 현재 문서 상태는 이번 증거를 따른다. 남은 실제 개인정보 파기·국외이전 계약/국가/기간·콘텐츠 허용범위/정산 등 사업정책·PASS실연동 검증 후 별도의 시행일을 지정해야 함.

### 2026-10-23 NICE 도입 문의 초안 재사용 문서 저장

- 사용자 요청: 앞서 제시한 NICE 도입 문의를 docs 하위 Markdown으로 저장하고 다음 문의 시 바로 재사용 가능하게 한다.
- 산출물: `docs/nice-identity-inquiry.md`. 앞선 문의 본문 그대로 보존, 신청 선택 항목·공식 URL·미제출/미계약 상태·확인 범위를 함께 기록. 기존 서드파티 재개 진입점 `docs/third-party-setup.md`의 NICE 순서에 링크를 추가했다. 기존 AGENTS의 서드파티 재개 규칙을 통해 찾을 수 있어 불변 규약을 중복 추가하지 않았다.
- 검증: Python 본문 추출/UTF-8 길이/SHA 대조 종료코드0. 본문1,508바이트·앰대시 없음·기존 SHA `9a05c702addf042cb1ced6a6831794676e6a3bd552677e38ab8809edba0664e5` 일치. 저장 문서 SHA `81110f8c47150b69025bc8fc9299167f695ae144e384bea8390fcac4455f998b`. 신규 문서를 docs/audit/manifest.json에 등록했다.
- 문서 검사 기준: 변경 전 `npm run check:docs`는 앞선 조사 로그가 추가된 server/PROGRESS.md 증거 만료만 보고(종료1). 해당 로그의 사용자 결정/공식 자료/미승인·미구현 경계를 재검토했고 이번 문서·링크를 검토하여 `npm run docs:record` 후 `npm run check:docs`로 재확인한다. 증거는 문서 스냅샷이며 제품 테스트·공급사 승인 증거가 아니다.
- 범위: front HEAD `dc3d663e63c7b22bb57dc8c198af2ab6d963488a`, 작업 시작 dirty91경로(기존 작업 포함). 문서·인벤토리·진행 기록/문서 증거만 변경; 제품 코드·DB·운영 배포·외부 문의 제출 없음. 제품 테스트는 문서 저장 작업에 해당 없어 재실행하지 않는다. 다음 NICE/PASS 문의 요청에는 저장 초안과 현재 변경 사항을 확인해 안내한다.

### 2026-10-23 NICE 문의 소개 문구 간소화

- 사용자 요청에 따라 `docs/nice-identity-inquiry.md` 복사 본문을 ‘창작물 공유 플랫폼’ 소개로 변경하고 성인 콘텐츠 상세 설명을 제거했다. 월 멤버십 구조·생일 기준 만19세 확인·요금/테스트/기술 자료 문의는 유지한다. 기존 콘텐츠 운영 정책의 변경 또는 공급사 승인으로 해석하지 않는다.
- 합격 조건 및 직접 확인: 복사 본문에 창작물 공유 플랫폼 포함, 제거 대상 문구·앰대시 없음, 만19세 목적 유지, UTF-8 1,324바이트로 2,000 이내. Python assert 확인. 본문 SHA `02e0b0917cc1bbeff748c7d65e873c619e4a81a8b9da6b002959a2b64693efd2`, 파일 SHA `5b161ac15e829e22c1270ba75182b2a988700f6d2e01eca851b75ed04e927101`. 이전 버전 1,508바이트와 해시는 과거 기록이며 최신 본문에는 적용되지 않는다.
- 검증 환경: 2026-10-23T21:54:24.684051+09:00, front HEAD `dc3d663e63c7b22bb57dc8c198af2ab6d963488a`, 현재 dirty92경로(기존 변경 포함). 문서 manifest의 검토 설명을 수정했고 `npm run docs:record`·`npm run check:docs`로 참조/계약/스냅샷을 확인한다. 제품 코드·배포·외부 문의 제출 없음; 문구 수정이므로 제품 테스트는 실행하지 않는다.

### 2026-10-23 계좌 확인 공급사 조사 기록 연결

- 창작자 출금 계좌의 유효성·명의·점유·이체를 구분한 NICE/토스 공식 조사와 현재 backend 어댑터 대조는 server/PROGRESS.md의 같은 날짜 로그에 기록. NICE 본인확인 상담에 계좌정보확인/1원 인증 견적을 함께 요청하는 권장안이며 공급사 선정·비용·제품 구현은 미확정이다.
- 이번 문의는 조사/추천만 수행하여 저장된 NICE 복사용 본문과 실제 제품 코드는 변경하지 않았다. 변경된 조사 로그를 검토하고 문서 snapshot/참조 검사를 갱신한다. 실공급사 검증이나 테스트 완료로 해석하지 않는다.

### 2026-10-23 NICE 계좌 확인 문의·권장안 문서 저장

- 사용자 ‘문서에 저장’ 요청에 따라 `docs/nice-identity-inquiry.md`에 계좌정보확인/계좌1원인증 문의 문단을 기존 본인확인 초안과 통합했다. 신청 선택은 휴대폰본인확인·계좌인증, 적용영역은 회원가입·계좌등록으로 정리. 처음 등록/계좌 변경 시 검증, 출금 PIN, 최종 지급 확인의 권장안과 공식 근거·현재 공급사/OTP 미구현 상태도 저장했다. 기존 서드파티 안내 링크로 계속 접근 가능하다.
- 직접 검증: 2026-10-23T22:01:38.678043+09:00, HEAD `dc3d663e63c7b22bb57dc8c198af2ab6d963488a`, dirty92경로(기존 변경 포함). Python으로 통합 본문의 필수 문구·성인 상세 문구 제외·앰대시 없음·2,000바이트 제한을 확인. 결과 1,767바이트, 본문 SHA `ac0e5341f189e98a04d365be00d52004c1881561db749e946d416089170e58ae`, 파일 SHA `22f33175017c3ab762c6c51aa640d0553233e0caa604b679d27758a88c67cfd6`. 이전 바이트/해시 기록은 당시 버전만 설명한다.
- 문서 manifest의 검토 내용/근거 경로를 업데이트하고 `npm run docs:record`·`npm run check:docs`로 문서 계약·링크·스냅샷을 확인한다. 문서 저장만 수행, 외부 문의 제출·제품 코드/운영 변경·실제 인증/송금 없음. 제품 테스트는 해당 없어 실행하지 않는다.


### 2026-10-23 Swagger 분리 문서 감사 갱신

- 서버 Swagger를 유저·크리에이터 스튜디오76개 / 관리 콘솔25개로 분리해 운영 배포. 공통 인증3개만 중복하며 합집합98개. 프론트 표시 컴포넌트/서비스 바인딩 변경 없음. 서버 `docs/platform-api.md`, `AGENTS.md`, `PROGRESS.md`와 `docs/swagger-split-20261023.json`의 코드/검사/운영 증거를 대조하고 문서 manifest를 갱신했다. 서버11개 검사 및 실제 운영 UI 검증과 문서 스냅샷 검사를 구분한다.


### 2026-10-23 Swagger 3분리 문서 감사 갱신

- 사용자 변경 요청에 따라 서버 문서를 유저55 / 크리에이터 스튜디오36 / 관리자 콘솔25개로 분리해 운영 배포. 스튜디오 전용21개와 실제 공통 호출15개, 관리자 전용22개와 공통인증3개이며 합집합98개. `features/service/useStudioModel.ts`, `components/service/StudioRouter.tsx` 및 API 어댑터를 읽어 공통 범위를 대조했다. 프론트 제품 코드 변경 없음. 서버11개 검사/실운영 UI·HTTP 증거는 `docs/swagger-three-20261023.json`; 문서 검토·snapshot 검사는 별도다.

### 2026-10-23 분홍 머리 코스프레 모델을 모카 목업 크리에이터로 추가

- 기존 `cosplay-anime-v3.png`를 참조해 image_gen으로 아바타·커버·전신 화보·촬영 준비 사진4장을 생성. 최종 에셋과 정확한 프롬프트/생성 원본은 `public/illustrations/creators/moka/`에 보존. 기존 사진은 유지했다.
- `components/preview/service/fixtures.ts`에 모카(`moka.cos`), 코스프레 카테고리, 공개/레벨1/레벨2 게시물3개와 이미지가 있는 멤버십2개를 추가. 탐색·프로필·피드·미디어·소개·멤버십·가입 후 내 구독에서 기존 공유 컴포넌트를 재사용한다. 목업 가격/통계는 운영 정책이 아니며 정적 이미지는 공개 샘플이다. 운영 API/DB·공용 랜딩 데이터 변경 없음.
- 검증: `npm run check` 종료0, 레이어/TypeScript/282개 검사 PASS. fixture 직접 검증으로 크리에이터7명 중 신규1명·게시물3개·플랜2개·이미지5개 경로/해시·중복 ID없음·비가입/레벨1/레벨2 접근행렬을 확인. 첫 CommonJS 검증 harness의 import 호이스팅 문제를 harness에서 보정했으며 제품 변경은 하지 않았다.
- 실제 로컬 브라우저1280×720/390×844에서 프로필 사진/커버/멤버십 사진, 코스프레 필터, 미디어/소개, 확대/다음사진/다음게시물, 가입확인·내구독·레벨1공개/레벨2잠금을 확인. 이미지깨짐/가로넘침없음·수집된 콘솔오류0. 새로고침 후 최초 비가입 상태로 복원했고 서버3010과 프로필 탭을 남겼다. 운영 공급사/보안 검증이나 배포를 뜻하지 않는다.
- 증거: `docs/audit/mock-moka-20261023.json`, 스크린샷/검사로그 `.local/moka-preview-20261023/`. 기존 미커밋 변경 보존, Git commit/push·배포 없음. 변경 문서와 manifest를 코드/검수 내용에 맞춰 검토 후 `docs:record`/`check:docs`로 다시 대조한다. 기존 AGENTS의 공유 UI·목업 격리·증거 규약을 그대로 적용하므로 새 규약은 추가하지 않았다.

### 2026-10-23 모카 목업 운영 프론트 배포

- 사용자 ‘운영’ 요청에 따라 검증한 모카 목업을 기존 `beta.crefans.com` 프론트에 배포했다. 운영 확인 URL: `https://beta.crefans.com/preview/creator/moka`, `/preview/membership/moka`. 실제 운영 회원·크리에이터 DB 생성이 아니라 `/preview` 호스팅 반영이다.
- 변경 범위: 운영 기준 이미지465개 코드/설정/에셋 해시 대조에서 fixture1개 변경, 모카 사진4장+generation.json 추가만 확인. 새 이미지의470파일은 로컬과 일치. 기존 미커밋 변경은 보존했으며 API/worker/DB/admin/proxy 컨테이너는 같은 ID 유지. migration/seed·결제·메일·정책·미디어보안 설정 변경 없음.
- 검증: 직전 레이어/타입/282개 검사 및 로컬 브라우저 증거의 관련소스/에셋12개 해시 일치 재확인. 운영용 amd64 Docker build 종료0, 격리3013 컨테이너6페이지200·이미지4개 바이트 일치 후 제거. 최초 Docker credential helper 대기와 로컬 shasum locale 오류는 기존 배포 Docker설정/Python checksum으로 해결했고 원격 checksum 대조 통과.
- 운영 전송·load·프론트 교체·사후검사 모두 종료0. 프론트 이미지 `crefans-front:mock-moka-20261023`, health와8개 운영 페이지200, 새 사진4개 SHA 일치, 프론트 running/restart0. PC1280×720·모바일390×844 프로필, 멤버십 진입·사진·잠금표시, 이미지깨짐/가로넘침없음·수집된 콘솔오류0 확인. 임시 SSH 단일IP 규칙은 삭제하고 원래 규칙과 일치 확인.
- 증거 `docs/audit/mock-moka-deployment-20261023.json`, 실행로그/운영 스크린샷 `.local/moka-preview-20261023/`. 실패 시 복구 설정은 `/opt/crefans-backup-mock-moka-20261023`. 실제 유료미디어/공급사 전체검증은 이번 목업 배포 범위가 아니다. 운영 프로필 탭을 남겼으며 다음 변경은 동일 공유 UI/목업 격리 규약을 따른다.

### 2026-10-23 모카 랜딩·검색·피드 노출 확대 및 운영 반영

- 랜딩 공용 에셋 목록 첫 항목으로 모카를 이동해 프로필 정보 중복을 제거했다. 랜딩 대표 사진·첫 주목할 크리에이터·하단 콜라주와 목업 탐색 첫 카드에 표시. 목업 홈은 기존 첫 공개 게시물을 유지하며 얼굴이 잘리지 않게 사진 위치를 보정했다. 다중 미디어 갤러리에서도 주입된 position이 적용되도록 수정했다.
- 에셋형 랜딩의 검색·더보기는 프로필 카드와 같은 `/preview`로 이동한다. 실제 데이터 모드는 기존 `/service` 기본값 유지. `/service/landing`과 `/preview/landing`은 같은 표시 컴포넌트/에셋을 사용하며 실제 API 피드·탐색에 샘플을 삽입하거나 운영 회원/크리에이터 DB를 생성하지 않았다. 앞선 모카 생성 로그의 ‘공용 랜딩 변경 없음’은 그 시점의 기록이다.
- 검증: 레이어·TypeScript·283개 단위검사 통과(종료0). 랜딩 검색/더보기의 두 데이터 경로와 다중 이미지 위치 회귀 확인. 최종 amd64 빌드 통과, 이미지470파일이 현재 소스와 일치하고 이전 운영 대비 런타임5파일만 변경. 격리 컨테이너4경로200/사진4개 SHA 일치 후 제거. 초기 HTTP 검사에서 클라이언트 렌더링 내용을 SSR에 기대한 harness 오류를 바로잡았고 화면 내용은 실제 브라우저로 검증했다.
- 운영 프론트 `crefans-front:moka-discovery-20261023` 배포 및 health/5경로200 확인. frontend running/restart0, API·worker·DB·admin·proxy ID 보존. 임시 SSH 단일IP 규칙 삭제 및 기존 권한 복원 확인. 복구 설정 `/opt/crefans-backup-moka-discovery-20261023`.
- 운영 PC1280×720/모바일390×844에서 대표 사진·첫 카드·모카 이름 검색 결과·더보기 탐색 이동·첫 피드 게시물과 얼굴 크롭 확인. 모바일 가로넘침 없음·수집된 콘솔오류0. 운영 랜딩 탭을 남겼다. 실행 시각/파일 SHA/로그/스크린샷은 `docs/audit/moka-discovery-20261023.json`. 문서 검토 후 `docs:record`·`check:docs`로 참조와 증거를 갱신하며 이 검사는 제품 테스트와 구분한다.

### 2026-10-23 남성 북부대공 크리에이터 시온 콘셉트

- 사용자 요청은 남성 모델 기획·사진 제시. ‘중국 엑셀 느낌’을 중국 남성 라이브 퍼포먼스의 화려한 스타일로 해석한다고 먼저 알리고, 28세 성인 가상 인물 시온(SION, 가칭 sion.noir)으로 구상했다. 검은 머리·선명한 턱선·넓은 어깨, 검은 귀족풍 코트/아이보리 셔츠/은색 장식, 차가운 청색 배경과 붉은 조명 포인트가 핵심이다. 특정 실존 인물 참조 없음.
- imagegen 스킬의 built-in image_gen으로 세로 실사 콘셉트1장 생성·사용자에게 표시. `.local/creator-concepts/sion/portrait-v1.png`에 원본을 복사했고 기획/정확한 프롬프트/원본 경로는 같은 폴더 `concept.json`에 보존. 이미지 검증 증거는 `docs/audit/sion-concept-20261023.json`. 인물·의상·손·글자 없음 육안 검수 및 PNG규격/해상도/SHA/복사본 일치 확인.
- 상태: 콘셉트 제안만 완료. 사진 방향에 대한 사용자 반응에 따라 프로필/커버/댄스/비하인드 변형을 만든 뒤 별도 요청 범위에서 목업으로 연결할 수 있다. 현재 제품 코드·fixture·DB·운영 배포 변경 없음. 단순 이미지 기획이라 제품 테스트는 수행하지 않았고 문서 스냅샷 검사는 별도로 갱신한다. 기존 AGENTS의 프로젝트/스택/PROGRESS 우선 확인 규약 유지.

### 2026-10-24 시온 실사 촬영 느낌 보정

- 사용자 요청: 모카 코스프레 사진처럼 실제 촬영한 느낌으로 변경. 시온 v1은 인물/의상 참조, 모카 editorial은 스튜디오 조명/사진 질감만 참조해 image_gen 편집으로 v2를 생성했다. 어두운 성 배경·적청 조명 대신 밝은 회색 스튜디오, 부드러운 중립광, 자연스러운 피부/머리카락/직물 질감을 적용. 시온의 검은 머리·차가운 인상·검은 북부대공 코스프레를 유지했다.
- 산출물 `.local/creator-concepts/sion/portrait-v2-realistic.png`; 정확한 프롬프트·참조 역할·원본 경로는 같은 폴더 `generation-v2.json`. v1 보존. 생성 사진을 사용자에게 표시했고 단일 성인 남성·손·의상·텍스트 없음·밝은 사진 스타일을 육안 검수. PNG 해상도·원본 복사 일치·SHA는 `docs/audit/sion-realistic-20261024.json`.
- 기획 시안 수정 단계이며 목업 데이터·운영 배포는 하지 않았다. 다음 작업은 사용자 반응에 따라 v2 스타일로 추가 사진 또는 목업 연결. 제품 코드는 불변이라 제품 테스트는 해당 없음. AGENTS의 기존 프로젝트/스택/진행 로그 우선 확인 규약 유지, 문서 검토 후 snapshot 검사만 갱신한다.

### 2026-10-24 시온 목업 크리에이터 추가

- 사용자 승인한 시온 v2 실사 사진을 `public/illustrations/creators/sion/portrait-v1.png`로 그대로 복사하고, 같은 얼굴/조명을 참조해 image_gen으로 얼굴 중심 `avatar-v1.png`를 생성했다. 생성 경로/참조/프롬프트는 같은 폴더 `generation.json`. 기존 콘셉트 원본은 유지한다.
- `lib/content/landing.ts`의 두 번째 크리에이터 시온(sion.noir), 코스프레/아트·소개·커버·아바타를 추가. 모카 대표/첫 카드와 기존 하단 콜라주 인물은 유지했다. `components/preview/service/fixtures.ts`에 공개 화보(사진2장), 멤버십 전용 텍스트 촬영 노트, 노아르 클럽 Lv.1(목업9,900원)을 연결. 랜딩·탐색·홈·프로필·미디어·소개·멤버십·내구독은 기존 공통 표시 컴포넌트 사용. 추가 화면 복제나 실제 서비스 API/DB 변경 없음.
- 검증: 레이어/TypeScript/283검사 PASS. 초기 텍스트 fixture의 필수 image/position 누락을 기존 빈 이미지 계약에 맞춰 보정 후 전체 check 재통과. 직접 fixture 검사로 크리에이터8명·시온게시물2·멤버십1·이미지2 경로/해시·중복ID없음, 비가입/타크리에이터구독/유효가입/해지예약/만료의 목업 공개행렬 확인.
- 로컬 브라우저1280×720/390×844에서 프로필사진·공개화보 확대/다음사진, 소개/미디어, 가입전 잠금·가입후 본문/내구독, 랜딩2번째카드/이름검색, 코스프레필터 모카·시온2명, 홈피드 연결 확인. 이미지깨짐·가로넘침·수집된 콘솔오류 없음. 새로고침으로 초기 비가입 상태 복원, viewport 원복, 시온 프로필 탭을 남겼다. 증거 `docs/audit/mock-sion-20261024.json`, 로그/화면 `.local/sion-preview-20261024/`.
- 현재 로컬 추가 완료, 운영은 기존 모카 릴리스 유지. 배포 요청 시 프론트 에셋/fixture 범위만 검증해 반영하면 된다. 가격/통계는 운영 정책이 아니며 실제 결제·계정 생성 없음. docs/preview-pages.md와 manifest를 검토 후 docs:record/check:docs로 갱신한다. AGENTS의 기존 공유 UI·데이터 격리·진행 로그 규약을 그대로 적용한다.

### 2026-10-24 시온 목업 운영 배포

- 사용자 운영 배포 요청에 따라 `crefans-front:mock-sion-20261024`를 beta.crefans.com 프론트에 반영. 이전 운영 대비 랜딩 데이터·preview fixture 2파일 변경, 시온 사진2장·생성기록1개 추가만 확인. 새 amd64 이미지의 런타임 코드/설정/에셋473개가 로컬과 일치했다. 직전 레이어/타입/283검사 증거의 관련 소스 해시가 유지되어 전체 단위검사는 불필요하게 재실행하지 않았다.
- 운영용 Docker build 종료0, 격리3013 컨테이너4경로200·사진2장 바이트 일치 확인 후 제거. 운영 전송·checksum·load·프론트 교체 모두 종료0. health 및9개 preview/service 페이지200, 새 사진2장 SHA 일치. frontend running/restart0, API·worker·DB·admin·proxy 컨테이너 ID 유지. 실제 계정/결제/DB·미디어 보안 설정 변경 없음.
- 운영 PC1280×720·모바일390×844에서 프로필·멤버십 진입·가격/사진, 랜딩2번째 카드·이름 검색, 코스프레 필터의 모카/시온 카드와 홈 피드 연결을 확인. 비가입 촬영 노트 잠금 유지, 이미지깨짐·가로넘침·수집된 콘솔오류 없음. 운영에서 실제/가상 가입은 실행하지 않았으며 가입 전후 검사는 직전 로컬 증거 범위다.
- 임시 SSH 규칙 삭제 및 기존 권한 복원 확인. 복구 설정 `/opt/crefans-backup-mock-sion-20261024`. 배포 증거 `docs/audit/mock-sion-deployment-20261024.json`, 실행로그/운영 스크린샷 `.local/sion-deployment-20261024/`. 기존 미커밋 변경을 보존했고 commit/push 없음. 앞선 로컬만 완료라는 항목은 당시 상태 기록이다. 문서/manifest 검토 후 docs:record/check:docs로 참조·증거를 갱신하며 제품 검증과 구분한다. 기존 AGENTS 규약 유지.

### 2026-10-24 멤버십 상단 크리에이터 표시 개선·운영 반영

- 요청한 `(이름)의 프로필` 링크를 원형 프로필사진48px+이름의 가운데 정렬 행으로 교체. 별도 프로필 복귀 링크는 정상/멤버십 없음 화면에서 제거했다. 제목은 중복 이름 없이 ‘멤버십에 가입하세요’. 기존 공용 Avatar를 재사용하고 새 표시 컴포넌트는 만들지 않았다. 목업/실서비스 양쪽 ServiceRouter가 동일 MembershipPage를 사용하므로 함께 적용된다.
- 변경 범위는 `CreatorPages.tsx`, `creator.module.css` 2개 런타임 파일. 구독·결제 로직은 유지. `npm run check` 레이어/타입/283검사 통과, 로컬 모바일390×844·PC1280×720에서 사진/이름·복귀 링크 없음·깨짐/가로넘침 없음과 선택 확인창·동의 전 비활성 확인. 실제/가상 가입은 실행하지 않았다.
- 프론트 `crefans-front:membership-identity-20261024` 운영 배포. amd64빌드 통과·이미지473파일 로컬 일치, 격리4경로200 후 제거, 운영health/9경로200·frontend running/restart0. API·worker·DB·admin·proxy는 같은 컨테이너 유지. 운영 PC/모바일에서도 사진/이름·복귀 링크0·이미지/가로넘침/수집된 콘솔오류0 확인. 운영 시온 멤버십 탭을 남겼다.
- 임시SSH 규칙 제거·원래 권한 복원. 복구 설정 `/opt/crefans-backup-membership-identity-20261024`. 증거 `docs/audit/membership-identity-20261024.json`, 로그/스크린샷 `.local/membership-identity-20261024/`. 기존 미커밋 작업 보존, commit/push 없음. 관련 페이지 문서/manifest 검토 후 docs:record/check:docs로 현행화. 기존 AGENTS 규약 유지. 이 요청의 추가 미해결 작업 없음.

### 2026-10-24 모바일 14px 비교 브랜치·임시 운영 배포

- 새 `feat/mobile-14px-typography` 브랜치를 현재 운영 작업에서 생성. 원격 dev 최신 SHA를 읽어 현재 HEAD보다2커밋 뒤인 것을 확인했고 기존 미커밋 운영 변경을 그대로 보존했다. 브랜치만 생성했으며 commit/push는 하지 않았다.
- 조사: ServiceShell 기본은 이미14px지만 개별본문/라벨/보조정보에는8~13px 지정이 많았다. 팬/랜딩/카탈로그 root에서767px 이하에만 기존 body14px 토큰을 `--cf-mobile-font-min`으로 상속; 공용 UI·서비스 CSS의 작은 font-size는 `max(원래크기, 최소값)`으로 처리.22CSS·265선언과 카탈로그 표시1파일 변경. 큰 제목·PC 기본값·구형 앱·모바일 미지원 스튜디오는 유지. 목업 안내 띠11px는 제품 UI 밖이라 그대로다.
- 검수 중 기존701~767px 멤버십 안내 영역의 음수여백이 공통패딩보다8px 커지는 문제를 발견해 경계767px로 통일. 320px 랜딩 CTA는 세로, 모바일 혜택은 아이콘 아래 문구로 배치해14px 줄바꿈을 보정. 첫빌드를 이 수정 때문에 의도적으로 중단하고 최종 소스로 다시 성공했다.
- 검증: npm run check 레이어/타입/283검사 PASS. 로컬12화면×모바일390/PC1280 전후글자 대조,320/767/768 경계36회와 보정한2화면×5폭 재검수. 본문/조작부14px, PC폰트 유지, 가로넘침/이미지깨짐 없음, 멤버십 확인창14px·동의전 비활성 유지. 운영에서도12화면×2폭24조합 확인. 초기 로딩 중 측정은 완료 증거에서 제외하고 networkidle/요소표시 후 다시 측정했다. 인증 라벨은 dev12/운영13의 기존CSS순서 차이여서 이전운영이미지3014로 대조, 구/신운영 모두13px 확인 후 컨테이너 제거. 실제/service 피드·로그인·랜딩도14px 적용 확인. 물리iPhone/Safari 검증은 아님.
- 운영 `crefans-front:mobile-14px-20261024`, 이미지473파일 소스일치, 격리4HTTP경로/운영health·9경로 통과. frontend running/restart0, 타5컨테이너ID 유지. 임시SSH 삭제·기존권한복원. 복구 이미지 `crefans-front:membership-identity-20261024`, 설정백업 `/opt/crefans-backup-mobile-14px-20261024`. 운영 피드 탭 유지, 수집된 콘솔오류0.
- 근거 `docs/audit/mobile-14px-20261024.json`, 로그/스크린샷 `.local/mobile-14px-20261024/`. 디자인 시스템 설명 및 현재상태/manifest 검토 후 docs:record/check:docs 갱신. 기존 AGENTS 규약 유지. 다음 단계는 사용자가 모바일 체감 후14px 버전 유지/복구를 결정하는 것. 자동복구시간은 지정되지 않아 예약하지 않았다.

## 2026-10-31 프로필·배경 사진 변경 (미배포)
- 사용자 요청: 내 프로필 페이지에서 프로필 사진·배경 사진 수정, 시안에서 색은 빼고. 카메라 배지가 아바타 원형 영역(overflow hidden)에 잘리지 않게 바깥에 둠.
- 서버 7aa2568: `PUT me/profile/photos`(본인 업로드 이미지만, null=삭제), 원본은 members.picture·user_profiles.cover(신규 컬럼, 마이그레이션 20261031230000_profile_cover), 크리에이터면 creators.avatar/cover 동기화. 사용 중인 사진만 공개 조회. 테스트 tests/platform-profile-photos.test.cjs(대조 검사 포함).
- 프론트 df17378: ProfilePhotoDialog + ProfileHeader onEditPhotos, viewer.cover, accountActions.updatePhotos(실서비스·목업). 캡처 crefans_front/.local/profile-photo-20261031/.
- 남은 일: 운영 배포(사용자 승인 필요, 다른 세션의 미커밋 변경이 같은 파일에 있어 배포 기준선 확인 필수), 로그인 상태 실서비스 업로드 확인.
- 2026-10-31 22:5x KST 운영 배포 `profile-photo-20261031`(API·worker·front, admin 유지). 기준선 API charge-expiry·front action-dialog 위에 이 변경만 얹음(배포 직전 BASELINE OK). DB 백업 후 마이그레이션 20261031230000_profile_cover 적용. 추가 반영: 배경 없을 때 연회색(#dde1e7)+흰 로고(27be9e7), 삭제 버튼 항상 표시·없으면 비활성(8665df1). 운영 /preview/me PC·모바일 동작 확인, 이미지 보존 정리(--protect charge-expiry/action-dialog). 증거 crefans_front/.local/profile-photo-deploy-20261031/. 미확인: 로그인한 실계정 업로드.
- 2026-10-31 23:0x KST 운영 배포 `nobeta-20261031`(front만, 기준 profile-photo). 사용자 /ask-me 결정: 가이드·소개서·이벤트 안내를 계약서(오픈 서비스) 기준으로 쓰고 베타·테스트 문구 제거, 미개시 결제·출금·초대제는 '결제·출금 개시 전'·'현재 기간' 한 줄로만, 오픈베타 감사 이벤트 → '오픈 기념 원년멤버 이벤트'(대상 '참여 확정 회원', 혜택·주소 beta-first 유지). 커밋 7fdedbb(이벤트·FAQ·서비스 이용안내·배지 툴팁). 운영 이벤트·FAQ·이용안내 5개 화면 베타 문구 0건 확인. 증거 .local/nobeta-deploy-20261031/.
- 2026-11-01 레퍼럴 프론트 1단계 커밋 659e630: ?ref= 코드 세션 보관→가입 요청에 referralCode 전달, 콩 지갑 '친구 초대' 카드(링크 복사·집계·보상 조건 고지, /me/referral 404면 숨김). 팬 출금 화면(/beans/withdraw: 콩 출금+정산 계좌+출금 PIN 재사용)은 진행 중. 미배포.
- 2026-11-01 팬 콩 출금 화면 커밋(위 커밋): /beans/withdraw = 콩 출금+정산 계좌+출금 PIN(embedded). 지갑 친구 초대 카드의 '보상 콩 출금하기'(받은 보상>0)에서 진입. 미확인: 실제 비크리에이터 보상 계정의 /service 동작, 목업은 크리에이터 재무 목업을 재사용해 미수금·탈퇴 준비 안내가 보임. 미배포.
- 2026-11-01 운영 배포 `referral-20261101`(API·worker·front·admin). 기준 API profile-photo·front nobeta·admin handle-sync. 1차 시도는 배포 스크립트 내 파이썬 문법 오류(빈 for)로 자동 롤백(이전 이미지 복구, 마이그레이션 3개는 추가 테이블만이라 유지), 수정·내장 파이썬 블록 컴파일 검사 후 2차 성공. DB 백업 후 마이그레이션 referrals·referral_hold·platform_settings, platform_settings 0행(스위치 꺼짐) 확인. 운영: /me/referral·/admin/referrals 비로그인 401, /service/beans/withdraw·/console/referrals 200, 목업 초대 카드·출금 화면 확인, 이미지 보존 정리. 미확인: 운영자 로그인 상태 콘솔 레퍼럴 화면, 실제 보상 계정 출금. 증거 crefans_front/.local/referral-deploy-20261101/.

## 2026-11-01 레퍼럴 디자인 운영 배포 완료
- 릴리스 `referral-polish-20261101`: 운영 기준 `referral-20261101`의 불변 소스에 프론트 3개·콘솔 2개 파일만 반영. 초대 카드/관리 표 디자인과 복사 성공 하단 스낵바 적용. API·worker·DB·proxy 컨테이너 ID 유지, 정책 활성화/마이그레이션 없음.
- 09:40 KST 배포 명령 exit 0. 실제 운영 이미지 PC Chromium·모바일 WebKit 10건 PASS(API/clipboard 대역); 운영 `/preview/beans` 2건 PASS(clipboard 대역). 운영 프론트·콘솔 정적 파일 SHA-256과 배포 이미지 파일 일치. 실제 로그인한 콘솔/보상 지급 검증은 이번 범위 아님.
- 빌드 2건 exit 0. 로컬/운영 최신 3개 이미지 및 직전 롤백 보존 정리 완료. 테스트 도구 중복 로드·자산 URL 인코딩 경로·검사 중 임시컨테이너 삭제에 따른 초기 검증 실패는 실행 방식 수정 후 재검증, 제품 수정 없음.
- 증거: `/Users/ethan/repository/crefans_front/.local/referral-polish-deploy-20261101/verification.json`, `deployment-command.json`, `image-ui-checks.json`, `production-front.log`, `served-assets.json`, `runtime-after.json`, `retention-*-apply.json`. 소스 manifest와 hash는 같은 폴더.
- 기존 미커밋 변경 보존. 앞선 문서 검사에서 확인된 referral/profile API 설명 및 문서 계약 미갱신 문제는 남아 있으며 문서 검사 통과로 보고하지 않음.

## 2026-11-01 2차 인증 03안·붙여넣기 자동 제출 운영 배포
- 릴리스 `crefans-admin:totp-polish-20261101`. 운영 기준 referral-polish-20261101의 불변 소스 위에 login/page.tsx와 해당 CSS만 반영, 이전 검증 SHA 일치 확인. admin만 교체했고 frontend/API/worker/database/proxy ID·이미지 유지. 정책·DB 변경 없음.
- 빌드 exit0. 실제 운영용 이미지 PC Chromium·iPhone13 WebKit 6건, 운영 admin.crefans.com 화면 같은 6건 PASS. 인증 API 응답·붙여넣기는 대역이며 실제 운영 계정 로그인/물리 iOS 클립보드 검증은 아님. 빈/5자리/7자리/문자혼합 요청 차단, 연속 붙여넣기 중복 방지, 오류 후 재시도·복구 코드·429 검증. 운영 스크린샷 육안 확인, 정적 파일 SHA256 배포 이미지와 일치.
- 서버 health 및 로그인 HTTP200, admin restart0/OOM없음. 직전 롤백 포함 최신3개 이미지 로컬·운영 보존 정리. 기존 미커밋 변경 보존.
- 증거 `/Users/ethan/repository/crefans_front/.local/totp-polish-deploy-20261101/verification.json` 및 builds/source-delta/deployment-command/runtime-after/served-assets/retention JSON. UI 명령·시각·로그·캡처는 admin `.local/totp-polish-20261101/`의 image-ui-check.json, production-ui-check.json과 *results. 다음: 실제 운영자 사용 피드백 확인.

## 2026-11-01 2차 인증 간소화 운영 배포 완료
- `crefans-admin:totp-clean-20261101`: 방패52px, 푸터/붙여넣기 설명 제거. 자동제출 함수 유지. admin만 재생성, 다른5컨테이너 보존.
- 최초 운영 이미지 검사에서 SVG 공통20px 규칙이 속성을 덮어쓰는 문제 검출(PC/모바일 실패). `.login-security-icon svg`에52px 명시 후 재빌드 및 같은 검사2건 PASS. 초기 실패로그 보존. 빌드 exit0, 운영 정적자산 SHA256 일치, 실제 운영 화면 PC/모바일2건 PASS 및 캡처 확인(인증응답 대역, 실계정 인증 아님).
- 증거 front `.local/totp-clean-deploy-20261101/` source-delta/builds/deployment-command/runtime-after/served-assets/verification.json, admin `.local/totp-clean-20261101/` image-ui-first.log/image-ui.log/production.log 및 스크린샷. 로컬·운영 최신3이미지/직전롤백 보존 정리. 기존 AGENTS 유지·미커밋 변경 보존. 요청 변경 운영반영 완료.

## 2026-11-01 iPhone OTP 기본 입력·6자리 자동제출 운영 배포
- `crefans-admin:totp-native-20261101`, 운영 기준 totp-clean 위 login/page.tsx·전용 CSS만 반영. 기존 opacity0 입력+가상6칸을 제거하고 숫자가 직접 보이는 단일 native text input으로 교체. user-select:text/touch-callout:default, numeric 키보드·one-time-code 유지. 시스템 메뉴 노출을 JS로 강제하거나 클립보드를 상시 읽지 않음.
- 타이핑/자동완성/붙여넣기 6자리 완료 시 자동1회 요청. pending ref와 마지막 자동전송값으로 중복·오류 후 자동반복 방지. 명시적 다시 붙여넣기/제출은 재시도 가능, 6자리 미만으로 수정 시 자동값 초기화. 복구코드는 수동. AGENTS 규칙 갱신.
- 검증: check 타입·단위11 PASS, 로컬·운영용 이미지·운영 URL PC Chromium/iPhone13 WebKit 각8건 PASS(인증API·paste 대역). 5자리 무요청/6번째 입력1회, 재붙여넣기, 기본 input opacity1/선택 범위, 오류·429·복구, 가로넘침 검사. 운영 정적자산 SHA256 일치. 물리 iPhone의 OS 붙여넣기 메뉴는 미검증이며 탭1회에 메뉴가 열림을 보장하지 않음.
- Apple one-time-code 문서 및 WebKit invisible-input 이슈302876 조사(2026-11-01), 적용 판단은 admin `.local/totp-native-20261101/evidence.json`. 로컬 테스트의 프리패치가 미실행 API 3001에 ECONNREFUSED를 남겼지만 대역 시나리오는 통과, 운영 실제인증 검증으로 확대하지 않음.
- 배포 증거 front `.local/totp-native-deploy-20261101/verification.json`, source-delta/builds/deployment-command/runtime-after/served-assets. admin `.local/totp-native-20261101/` check-final.log/ui-final.log/image-ui.log/production.log 및 캡처. admin만 교체·나머지5컨테이너 유지, 최신3 이미지/롤백 보존 정리. 기존 변경 보존·tsconfig 개발서버 부수변경만 복원. 다음은 사용자 실기기 메뉴 확인.

## 2026-11-01 광고상품 폼 운영 배포 완료
- 릴리스 `crefans-admin:ad-form-20261101`, 운영 totp-native 기준에서 Advertising.tsx 한 파일만 반영. 광고 지면 select(주목할 크리에이터) 및 스튜디오에 광고상품으로 판매 개시 문구·설명. visible/onSale 별도 계약 유지.
- 빌드 exit0, 운영 이미지 PC/모바일4건 및 운영 URL4건 PASS(API 대역). 지면 옵션1개·저장 featured_creator·등록/수정/삭제·조회권한 검증, 운영 캡처 점검. 실제 운영 상품 생성/수정 없음. 정적자산 SHA256 이미지 일치, admin 재시작0/OOM없음, 다른5컨테이너 유지. 최신3이미지/직전롤백 보존 정리.
- 증거 front `.local/ad-form-deploy-20261101/verification.json`, source-delta/builds/deployment-command/runtime-after/served-assets/retention JSON. admin `.local/advertising-form-20261101/` image-ui-check.json·image-ui.log·production.log·캡처. 기존 AGENTS 규약·미커밋 변경 유지, e2e/advertising.spec.ts는 새 문구·지면검증으로 갱신. 요청 배포 완료.

## 2026-11-01 지갑 친구 초대 전용 페이지 운영 배포
- `crefans-front:referral-page-20261101`: 지갑에 보낸 후원과 같은 친구 초대 진입 타일을 배치하고 `/preview/beans/referral`, `/service/beans/referral` 전용 페이지로 기존 초대 카드 이동. 페이지 제목·지갑 뒤로가기 적용, 기존 기능 노출·로그인 조건 유지.
- 운영 불변 기준 referral-polish 소스에 런타임6파일만 반영. 프론트만 교체, API·worker·admin·DB·proxy 유지. 빌드/배포 exit0, 타입·레이어·단위431건 PASS, 운영 이미지 및 운영 URL PC/모바일 각2건 PASS(목업·clipboard 대역). 진입·복사 성공/실패·뒤로가기 확인, 운영 정적자산 SHA256 일치. 실계정 보상 지급은 검증 범위 아님.
- check:docs는 기존 referral API 설명/문서 인벤토리·계약 누락으로 실패, 미해결 상태 유지. 기존 미커밋 작업 보존. 최신3이미지 및 직전 롤백 보존 정리 완료.
- 증거 `.local/referral-page-deploy-20261101/verification.json`, source-delta/front-source/builds/deployment-command/runtime-after/served-assets, production.log·캡처. UI 출력 경로가 직전 배포 폴더를 가리켜 이번 실행 결과를 현재 폴더로 복사하고 설정 경로 수정함.

## 2026-11-01 친구 초대 디자인 시안 5종
- 사용자 요청은 심플한 비교 시안. 기존 ReferralCard 구성 확인 후 built-in imagegen으로 01기본/02링크강조/03보상요약/04단계안내/05미니멀리스트 5개 생성·인라인 표시·시각 확인. 런타임 변경/배포 없음. 추천 02, 다음은 사용자 선택 후 실제 동적 보상값·전체 약관·기존 스낵바 유지하여 구현.
- 이미지 원본: ~/.codex/generated_images/01a1868d-8a63-7433-8e79-7b033059a555/exec-{8ada58a5-3368-4379-8eaf-01327fe92565,a984a21e-443e-41c6-a1e0-e2b8c1b2d571,64570c45-4257-4506-8f07-150806289a61,7af335eb-07b1-4519-b9f5-3ceea8415389,24589abc-9995-4d40-8052-3b5757b9cd87}.png (01~05 순서). 시안의 요약 안내는 최종 정책문서 아님; 03의 0콩은 생성된 예시이며 실제 보상 설정으로 대체해야 함.

## 2026-11-01 친구 초대 05 미니멀 디자인 운영 배포 완료
- 사용자 선택 5번 적용. 카드 테두리·컬러 배경 제거, 보상 제목 옆 기존 콩 이미지, 복사 링크/버튼, 현황3개 세로 라벨·숫자 목록과 얇은 구분선. 실제 rewardPerInvite/monthlyCap/holdDays 유지. 기존 유의사항4개 원문을 byte-for-byte 비교 확인; 서버 referrals/bean-policy/beta-policy 값 대조. 정책 변경 없음.
- `crefans-front:referral-minimal-20261101`: 직전 운영 referral-page 불변 소스에서 ReferralCard.tsx·referral.module.css만 반영. frontend만 교체, 나머지 컨테이너 유지. npm run check exit0, 빌드/배포 exit0; 운영 이미지 PC·모바일2건 및 운영 preview URL2건 PASS(clipboard 대역), 복사 성공·실패·스낵바·뒤로가기·가로넘침·유의사항 확인. 실제 계정 보상지급 검증 아님. 운영 파일 SHA256 일치.
- 증거 `.local/referral-minimal-deploy-20261101/verification.json`, source-delta/front-source/builds/deployment-command/runtime-after/served-assets, check.log·production.log·PC/모바일 캡처. 기존 미커밋 변경 유지. 이미지 정리 첫 계획은 검증용 임시 컨테이너 삭제와 경합해 실패; 검증 종료 후 재계획·검토·적용 성공. 최신3개/직전롤백 보존. 기존 docs 계약 누락은 이번 변경 범위 밖으로 미해결 유지.

## 2026-11-01 OG 심플 버전 준비 — 배포하지 않음
- 사용자 요청: OG 태그 단순화·이미지 재생성, 배포 아직. 공통 제목 크레팬스 / 설명 크리에이터와 팬을 잇는 플랫폼. 기본 OG·Twitter 이미지 `/og/crefans-og-simple-v1.png` 신규 경로, 기존 이미지 보존. 생성 원본 실제1730×909를 메타데이터에도 반영. 개별 프로필/게시물 메타 정책 유지.
- built-in image_gen 기존 OG 이미지 참조 편집: 흰 배경 중앙 기존 로고와 소개 한 줄, 콩/상자/장문/배경 그라데이션 제거. 원본 exec-06e4d9db-018b-4ea4-a8b6-1854bff86e2c.png, public/og에 복사. 생성 이미지 시각 확인 및 sips 치수 확인. SEO 기존4테스트 PASS. 증거 `.local/og-simple-20261101/verification.json`·test.log (HEAD/dirty/hash 포함). 운영 미반영·카카오 캐시/실제 공유 미검증. 다음은 사용자 확인 후 배포 요청 대기.

## 2026-11-01 OG 심플 버전 운영 배포 완료
- 사용자 배포 승인 후 최신 운영 `seo-og-20261101` 소스·이미지 레이어/manifest 라벨 대조. 이전 referral-minimal 기준은 운영 변경 감지로 중단하고 최신 기준으로 재동결. `lib/seo/site.ts`, 신규 `public/og/crefans-og-simple-v1.png` 2파일만 배포. 릴리스 `crefans-front:og-simple-20261101`.
- 최초 디스크8GiB 사전검사 실패; 재생성 가능한 1시간 이상 미사용 Docker build cache·10/29 .next-e2e/cache 정리 후16.9GB로 통과. 운영 데이터/롤백 이미지 유지. 빌드·배포 exit0, SEO4테스트 PASS. 운영용 이미지 및 실제 crefans.com /·/service/feed HTML의 OG/Twitter 제목=크레팬스, 설명=크리에이터와 팬을 잇는 플랫폼, 이미지경로·1730×909 및 이미지 바이트 일치 검증 PASS. API·worker·admin·DB·proxy 유지.
- 증거 `.local/og-simple-deploy-20261101/verification.json` 및 source-state/source-delta/front-source/builds/deployment-command/runtime-after/local-meta/production-meta. 이미지 보존 계획 검토 후 로컬/운영 최신3개 및 직전 seo-og 롤백 유지. 실제 카카오 공유·캐시 갱신은 미검증. 기존 미커밋 변경 보존, AGENTS 규약 변경 불필요.

## 2026-11-01 공식 SNS 마케팅 계획 조사
- 사용자 요청: X·Threads·Instagram 공식계정 운영 계획/기대효과 분석. 계정 생성·게시·DM·결제·배포는 수행하지 않음. 추천: 동일 핸들 확보(사용 가능 여부 미확인), X 크리에이터 모집/팬 연결, Instagram 작품·신뢰, Threads 운영 대화. 90일은 크리에이터3명 기반 콘텐츠·팬 유입 검증 후 확대, 주6~8시간/현금 월10~30만원은 제안 가정이며 승인 예산 아님.
- 2026-11-01 공식자료: https://help.x.com/en/rules-and-policies/adult-content (일반 게시 경고표시·노출영역 제한), https://help.x.com/en/business-and-advertising/adult-or-sexual-products-and-services (광고/수익화 성인성적 콘텐츠 제한), https://help.x.com/en/rules-and-policies/paid-partnerships-policy (보상성 협업도 별도 정책), https://about.fb.com/news/2021/07/introducing-sensitive-content-control/ (Instagram 삭제/추천제외 구분), https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/ (Threads 링크/Insights). Meta community standard 직접페이지2건429로 본문 확인 불가, 준수/광고승인 보장하지 않음.
- 목표 제안: 실제활동 크리에이터3→5~8명, 채널별UTM 및 가입/첫결제/갱신 추적. 90일 유입500/1500/3000명 × 가입8/12/15% × 가입후결제10/15/20%=유료4/27/90명은 업계벤치마크나 예측 아닌 민감도 가정. 평균 월1만원×20%=인당 수수료매출2천원(비용공제전), 각각8천/5.4만/18만원; 인건비·PG·인프라·환불·프로모션 제외, 흑자 주장 금지. 결제개시 미확정시 결제 목표는 관심/재방문 측정으로 대체. 다음은 사용자 운영방향 선택 후 계정 생성 단계 요청 범위 확인.

## 2026-11-01 스튜디오 광고상품 디자인 5종 시안
- 사용자 첨부 모바일 화면을 참고해 built-in image_gen으로 5종 생성·인라인 제시·시각 확인. 가격3900원 VAT포함/1일/구매준비중 유지. 01기본 리스트/02컴팩트카드/03지면미리보기/04가격강조카드/05미리보기+정보구획. 생성결과01은 요청보다 카드형,04는02와 유사,05는미리보기 중심으로 나옴. 구현 시 선택안 기준으로 정교화 필요. 코드·운영 변경 없음. 추천02(간결) 또는03(노출위치 이해).
- 원본 ~/.codex/generated_images/01a1868d-8a63-7433-8e79-7b033059a555/ 에 보관: 02 exec-5f722dc4-a168-4d6b-89f3-27a3a781b7c2.png, 03 exec-7a603267-66dc-4468-91ce-16b8ce19af5e.png, 04 exec-424195b4-ff88-4877-9f36-38e91c779660.png, 05 exec-e96351fa-439e-45b6-822e-177e7fe1e8bc.png; 01 exec-63dac5fa-149a-* 파일. 다음은 선택 후 구현 요청 대기.

## 2026-11-01 광고상품 시안 심플 재제작
- 사용자가 이전5종보다 단순한 디자인 요청. 큰 이미지/파란 배경/반복 설명을 제거한 01텍스트리스트,02한줄상품,03가격타이포,04작은카드,05정렬형 시안5개 built-in image_gen 생성·인라인 표시·시각 확인. 가격3900/VAT포함/1일/구매준비중 유지. 05는 생성결과 가격이 반복되어 구현시 중복 제거 필요. 추천02(목록 확장성) 또는03(단일상품). 코드·배포 변경 없음.
- 원본 generated_images/01a1868d-8a63-7433-8e79-7b033059a555/: exec-94976def-ba11-4833-97ac-5f87b4ab948d.png, exec-f57476a7-57de-4604-b498-6a3b12884d98.png, exec-8e6cfcd1-978b-4d77-a489-9ed5782aed29.png, exec-609658de-7f21-42d5-887c-b048d981bb72.png, exec-a9ece2f4-5f30-46e0-af6a-43d4c8979588.png (01~05 순서). 다음은 선택 대기.

## 2026-11-01 광고상품 이미지 통일 시안
- 사용자 지시: 기존 주목할 크리에이터 생성 에셋 재사용. CreatorPages.tsx에서 `/brand/featured-creators-v1.png` 사용 확인, 이미지 시각 확인. 같은 별빛 에셋을 참조해 심플 한줄상품 시안 재생성 exec-bac74d63-0472-4e3b-b2f9-1acfc5cb553f.png (generated_images 동일 세션 폴더). 실제 구현 시 상품 아이콘에 원본 PNG 직접 재사용. 생성 시안에서 studio 헤더까지 별빛으로 바뀐 것은 채택하지 않고 기존 studio-logo-v1 유지해야 함. 코드·운영 미변경. 다음: 디자인 선택/구현 요청.

## 2026-11-01 스튜디오 광고상품 심플 디자인 운영 배포
- 사용자 승인에 따라 컴팩트 상품 행으로 개선하고 기존 `/brand/featured-creators-v1.png`를 재사용. Studio 헤더 로고 유지, 상품명·기간·가격은 기존 데이터 사용, 상세 설명/구매 안내/판매 상태 로직 유지.
- 최신 운영 legal-version-20261101 동결 소스 기준으로 TSX/CSS 2파일만 배포: `crefans-front:ad-minimal-20261101`. 다른 서비스 유지. 기존 미커밋 작업 보존.
- typecheck/build/deploy exit0. 운영용 이미지 PC·모바일4테스트 및 실제 운영 주소4테스트 통과(서비스 API 대역 포함, 실결제 미실행). 실제 제공 JS/CSS SHA256과 검증 이미지 일치. 최초 문자열 검증은 압축 JS 이스케이프 문장부호로 실패하여 부분문구 검사로 수정 후 통과.
- 로컬/운영 이미지 보존 계획 확인 후 최신3개 및 직전 legal-version 보호하여 정리 완료. 증거 `.local/ad-minimal-deploy-20261101/verification.json`, 스크린샷 front-ui-results/production-results. AGENTS 규약 변경 불필요.

## 2026-11-01 광고상품 탭 활성 배경 제거
- 공통 Chip의 selected:hover 배경이 광고상품 탭 스타일보다 우선하여 터치 후 파란 박스가 남음. 광고상품 범위 CSS에서 hover 우선순위를 높여 투명 처리, 활성 글씨·밑줄 유지.
- 실제 운영 페이지에 로컬 CSS 규칙만 주입해 Chromium PC/WebKit iPhone13 두 탭 클릭·hover 배경 rgba(0,0,0,0) 총4건 확인 exit0. 증거 `.local/ad-tabs-transparent-20261101/verification.json`, results.json, PC/mobile 스크린샷. 코드 수정 완료, 이번 요청에 배포 명시 없어 운영 미배포. AGENTS 규약 변경 없음.

## 2026-11-01 광고상품 탭 투명 배경 운영 배포 완료
- 사용자 배포 승인. 최신 운영 ad-minimal-20261101 이미지/소스 대조 후 advertising.module.css 1파일만 동결하여 `crefans-front:ad-tabs-20261101` 배포.
- 빌드/배포 exit0, 운영용 이미지 및 실제 운영에서 PC Chromium·iPhone13 WebKit 각각2테스트 통과: 양쪽 탭 클릭·hover 투명 배경/활성 밑줄 확인. 실제 제공 CSS SHA256 검증 이미지와 일치. 실물 iPhone 확인은 미실행.
- 다른 서비스 유지, 이미지 보존 계획 확인 후 최신3개·직전 ad-minimal 보호 정리 완료. 증거 `.local/ad-tabs-deploy-20261101/verification.json`, production-results 스크린샷. 기존 미커밋 보존, AGENTS 규약 변경 없음.

## 2026-11-01 스튜디오 받은 후원·콩 출금 내역 빈 상태 개선
- 단순 좌측 문구를 기존 공통 Empty 컴포넌트로 교체: 중앙 정렬/공통 여백/보조색/설명. 받은 후원: 아직 받은 후원이 없습니다 + 팬이 보내준 후원이 이곳에 표시됩니다. 출금: 아직 출금 내역이 없습니다 + 콩 출금을 신청하면 이곳에서 내역을 확인할 수 있습니다.
- 빈 출금 목록의 최근50건 문구, 첫 페이지 빈 후원 목록의 이전/다음 버튼 숨김. 2페이지 이상은 이전으로 돌아가는 버튼 유지. 데이터·금융로직 변경 없음.
- npm run typecheck exit0 및 두 분기/공통 스타일 소스 확인. 증거 `.local/studio-beans-empty-20261101/verification.json`. 브라우저 시각검증·운영배포 미실행. AGENTS 변경 없음. 다음: 배포 요청 시 현재 운영 기준으로 해당 변경만 분리.

## 2026-11-01 받은 후원·콩 출금 빈 상태 운영 배포 완료
- 사용자 승인 후 최신 ad-tabs-20261101 운영 이미지/소스 확인, BeanPages.tsx만 분리해 `crefans-front:beans-empty-20261101` 배포. 다른 서비스 유지.
- 빌드/배포 exit0. 배포 이미지 및 운영 주소에서 각각 PC Chromium·모바일 WebKit 2테스트 통과(각 테스트 두 화면): 중앙 정렬, 빈 목록 불필요 문구/버튼 숨김, 가로 넘침 없음. 빈 금융 API 대역이며 실제 금융 작업은 수행하지 않음. 모바일 캡처 시각 확인.
- 최신3개·직전 ad-tabs 보호하여 로컬/운영 이미지 정리. 증거 `.local/beans-empty-deploy-20261101/verification.json`, production-results 및 front-ui-results. 기존 미커밋 보존, AGENTS 변경 없음.

## 2026-11-01 prod 기준 작업·dev 통합·prod 승격 전환
- 사용자 명시 요청에 따라 새 작업 기준을 dev에서 prod로 변경. docs/branch-workflow.md와 AGENTS.md 동기화. 기존 변경은 먼저 보존 커밋, backup/branch-workflow-20261101 태그·로컬 패치 저장 후 prod에서 feat/prod-dev-workflow를 생성하여 기존 개발 이력을 병합.
- 관리자 콘솔은 origin/main을 보존 기준으로 prod/dev 초기 생성. 생성 캐시/개인 QA 파일은 삭제 없이 Git 제외. 이번 작업은 Git 통합이며 운영 배포 아님. 다음: 통합 검사 후 dev→prod 및 원격 동기화.

### 통합 검증 및 승격 절차
- 기존 이력 병합에 충돌 없음. 관리자 타입검사+11단위 통과, 서버 Nest 빌드 통과. 프론트 기존488검사 중 빈 출금의 최근50건 표시를 기대하던1건은 최신 빈 상태 요구사항에 맞춰 수정 후 재검사. 제품 코드 변경 없이 테스트 기대값 정정. 문서 계약의 이벤트 slug 4개를 현재 카탈로그와 동기화, Git 제외 QA 출력 README는 문서 인벤토리에서 제거(파일 보존).
- 과거 별도 프론트 signup-success 모달은 최신 SignupCompletePage로 대체됨, video-first-frame은 현행 MediaVideo에 반영되어 개선 유지. 이 과거 브랜치/작업트리는 삭제·역병합하지 않고 보존.
- 이번 검증은 Git 이력·소스 보존/타입·단위·빌드·문서 검사 범위. 전체 E2E/실결제/운영 재배포는 수행하지 않음. dev에 통합 후 동일 트리를 prod에 일반 병합하고 원격 push, dev를 prod로 fast-forward 동기화한다. 최종 SHA/원격 일치/clean 증거는 `.local/branch-workflow-20261101/after.json`에 기록한다.

### 원격 통합 완료 확인
- dev→prod 승격 및 dev fast-forward 동기화 완료. 최초 검증 SHA `f2b59c1065044cd142bfd0f86ced8d54102707ce`: 로컬 dev/prod와 origin/dev/origin/prod 동일, 미커밋 없음 확인. 본 완료 기록도 같은 작업 브랜치→dev→prod 순서로 통합한다.
- 최종 검사: 프론트488/관리자11 단위와 타입·백엔드빌드 통과, 문서75개 계약/링크 검사 및 검사기 대조검사 통과. 문서 증거는 snapshot-only로 전체 제품 QA 증명이 아님. 다음 새 작업은 최신 origin/prod에서 새 feat 브랜치를 만든다. 이전 작업트리는 보존했으며 그 위치에서 후속 작업할 때도 이 지침을 적용한다.

## 2026-11-01 설정 닫기·내 프로필 이동
- 요청: 설정 페이지 우측 상단 X를 기존 톤앤매너로 추가하고 내 프로필로 이동. 최신 origin/prod(d38d8c4)에서 feat/settings-close-profile 분기. 이전 대시보드 시안 기록은 feat/studio-dashboard-designs(09c0fcf)에 별도 보존.
- 공용 AccountPages.SettingsPage의 PageTitle.action에 링크 추가. 기존 back-button.module.css 원형44px·회색 배경·hover·키보드 포커스 스타일과 Icon(close)24px 재사용. basePath에 따라 /preview/me 또는 /service/me로 이동. 설정 수정 모달의 닫기 동작은 유지.
- 합격 조건/검증: 로컬 PC Chromium·iPhone13 WebKit 에뮬레이션에서 제목 우측 정렬,44×44 클릭 영역,24px 아이콘,가로 넘침 없음,PC Enter/모바일 tap 후 /preview/me 이동,프로필 수정 모달만 닫으면 설정 유지 모두 통과. npm run typecheck exit0. 증거 `.local/settings-close-20261101/verification.json`, verify.cjs, PC/mobile 화면 캡처. 모바일 캡처 시각 확인. 실제 운영·실물 iPhone 검증 및 배포는 미실행.
- AGENTS 규약 변경 없음. 다음: 운영 배포 요청 시 dev 통합·검증→prod 승격 후 배포 절차 진행.

## 2026-11-01 모바일 당겨서 새로고침 개선·배포 준비
- 요청: 아이폰 Chrome에서 홈·탐색·내 프로필을 위에서 아래로 당겨 새로고침 가능하도록 수정·운영 배포. 최신 prod에서 feat/mobile-pull-refresh 분기 후 이전 미배포 설정 X 버튼(462d302)을 포함. 대시보드 시안 구현은 포함하지 않음.
- 원인: ServiceShell의100dvh 내부 스크롤·overscroll-behavior-y:none으로 브라우저 새로고침에 도달하지 못함. GNB/댓글 키보드 기존 동작을 보존하기 위해 공용 PullToRefresh 추가. 홈·탐색·내/공개 프로필,모바일 coarse pointer,최상단,단일 아래 당김96px 이상을 놓을 때 현재 URL reload. 짧은/가로/위쪽/취소/다중 터치·중첩 스크롤·입력·댓글 초안·모달은 제외. WebKit/Chrome·W3C 근거 및 적용 판단은 docs/design-system.md와 `.local/pull-refresh-20261101/research.json`에 기록.
- 검증: 로컬 관련 E2E13통과/기기조건5제외, 댓글·갤러리7통과/PC2제외. Chromium CDP 터치와 WebKit 합성 TouchEvent 구분. 최초 CDP 검사에서는 관성 스크롤 종료 전 다음 제스처를 시작하여 실패→관성 종료 대기 후 통과. 후속 병렬 테스트 출력 폴더 경합 ENOENT는 출력 경로 분리·순차 재실행으로 해결. 전체 검사489중 설정 링크 기대값1건 실패는 새 X 링크를 포함하도록 수정하고 해당 계정 검사 재통과. 운영용 빌드 exit0, 이미지 검증 진행 중.
- 배포 기준: 현재 운영 watermark-20261101의 이미지 레이어·원본 소스 해시 대조 후 AccountPages/ServiceShell/PullToRefresh 및 전용CSS 총4제품파일만 동결. `.local/pull-refresh-deploy-20261101/`에 빌드/배포/검증 증거. API·worker·관리자·DB·정책 변경 없음. 실물 아이폰 Chrome 동작은 미검증이며 자동화 결과로 대체 주장하지 않음. 다음: dev 통합검사→prod 승격→운영 배포·운영 URL 재검증. AGENTS 규칙 변경 없음.

## 2026-11-02 모바일 새로고침·설정 닫기 운영 배포 검증 완료
- 기능 커밋 ab69280과 기존 설정 닫기를 dev(c8402c8) 통합 후 prod(7290747) 승격·원격 동기화. 2026-11-01 23:57 KST에 `crefans-front:pull-refresh-20261101` 운영 반영. 현재 페이지 URL을 유지한 reload로 홈·탐색·내/공개 프로필을 다시 요청하며, 설정 우측 X는 내 프로필로 이동한다.
- dev 통합 `npm run check` exit0(계층·타입·489검사), 문서75개 검사 통과. 실제 빌드 이미지와 운영 호스트에서 각각 E2E15통과/기기 조건6제외/실패0. 하단 GNB·모달·작성 중 댓글 보존 포함. PC Chromium/모바일 Chromium CDP 실제 터치 입력/WebKit 합성 TouchEvent를 사용했으며 실물 아이폰 Chrome은 미검증이다.
- 운영 `/service/feed`, `/service/explore`와 `/preview/feed`, `/preview/explore`, `/preview/me` 5경로에서 콘텐츠 로딩 완료 후 당김 표시·현재 URL reload·HTTP200 확인. 최초 스크린샷은 로딩 중 화면이어서 콘텐츠 표시/네트워크 안정 후 재촬영했다. 운영 preview 설정은 PC Enter·모바일 tap,44px 클릭 영역,24px 아이콘,수정 모달 닫기 유지 등2환경 통과. 로그인된 실제 운영 내 프로필은 직접 검사하지 않았으며 같은 공용 셸을 쓰는 운영 preview로 검증했다.
- 운영 JS/CSS50파일이 검증한 이미지와 SHA-256 일치. 프론트만 재생성, API/worker/관리자/DB/proxy 기존 컨테이너 동일·정상 실행, 마이그레이션 없음. 최신3이미지/사용중/직전 watermark 복구 이미지 보호를 확인한 뒤 로컬·운영의 오래된 ad-tabs 이미지 각1개 정리. Docker Desktop은 유지.
- 증거: `.local/pull-refresh-deploy-20261101/verification.json`, `deployment-command.json`, `source-delta.json`, `served-assets.json`, `live-page-verification.json`, `settings-verification.json`, `image-ui/results.json`, `production-ui/results.json`, 화면 PNG 및 retention 결과. Playwright 상대 출력은 설정 폴더 아래 생성되어 원본을 보존하고 증거 폴더에 그대로 복사했다. 본 문서 기록도 prod 기준 신규 feat에서 dev→prod로 통합하며 제품 파일은 배포 이미지와 동일하다. AGENTS 변경 없음.

## 2026-11-02 지갑·전체 조회 화면 당겨서 새로고침 확대
- 요청: 지갑도 새로고침되지 않으므로 나머지 페이지를 전수 조사해 같은 문제 개선·운영 배포. 최신 prod(6809708)에서 feat/mobile-refresh-pages 분기. 라우트 파일39개, 팬 화면 분류27개, 스튜디오 분류18개의 등록/스크롤 호스트 조사. 전체 기능 QA가 아닌 모바일 스크롤 경계 조사이며 별도 운영콘솔은 범위 밖. 목록·제외 이유·소스 해시·등록 누락 대조 검사는 docs/audit/mobile-refresh-route-audit-20261102.json.
- 기존5개 화면 한정 정책을 지갑/충전 주문/콩 이동/보낸 후원/친구초대·이력, 알림, 메시지 목록, 팔로우 목록, 구독/결제 이력, 게시물, 설정/결제수단 목록, FAQ·공지·이벤트·정책·가이드 조회로 확대. 결제·출금·가입/인증·멤버십 선택/공급사 결과 처리는 제외. 문의 tab=qna도 전체 제외.
- 메시지 목록은 별도 contacts 스크롤의 최상단 경계를 명시적으로 공유. 대화방·전송 중·다른 대화의 보관 초안도 보호. 기존 댓글·모달·포커스·가로 스와이프 제외 유지. 지갑 이력/구독/결제수단/설정 변경 요청 중에는 보호 표시를 사용. 스튜디오·랜딩·레거시는 문서 스크롤이므로 같은 문제가 아니며 구조 유지. API/금융/정책 변경 없음.
- 로컬 npm run check exit0(489검사/타입/레이어), 브라우저99통과/기기조건48제외/실패0: 모바일 조회 경로37개 각각 Chromium/WebKit, 문의·메시지 초안, 내부 목록 경계,PC·스튜디오/랜딩 문서 스크롤,실제 Chromium CDP 지갑 터치,기존 GNB/모달/댓글. `.local/mobile-refresh-pages-20261102/ui/results.json` 및 각 경로 화면 캡처. 실물 iPhone Chrome·로그인된 운영 지갑 미검증이며 운영 preview 검사를 실계정 금융 검증으로 간주하지 않는다.
- AGENTS에 내부 스크롤 경로 정책·초안/진행 상태 보호 규칙1줄 추가. 현재 운영 pull-refresh-20261101 기준 제품7파일만 동결하여 `.local/pull-refresh-pages-deploy-20261102/`에 빌드 중. 다음: 이미지 브라우저검사→dev 통합·검사→prod 승격→프론트 운영 배포·운영 재검증.

### 운영 반영 및 최종 검증
- feat603df7e→dev87e33f0 통합 검사(489통과)→prod734fca1 승격/원격 동기화 후 2026-11-02 00:15 KST `crefans-front:pull-refresh-pages-20261102` 운영 배포. 빌드/배포 exit0, frozen source manifest SHA-256 a52852771b6459aeaed9b692cd08a6c3936c8c08d75f28e503afed48cf02baa2. 제품 변경7파일만 반영.
- 빌드 이미지 대표 회귀21통과/기기9제외, 운영 주소의 전체 관련 브라우저99통과/기기48제외/실패0(37조회 경로×모바일2환경 및 보호·PC·GNB 등). 별도9경로에서 로딩 완료 후 당김 안내와 reload/URL 유지 확인, 운영 JS/CSS50파일이 검사한 이미지와 해시 일치. 지갑·대화 목록 화면 캡처 보존. 서비스 지갑 직접 검사는 비로그인 안내 화면이며 실제 로그인 잔액 조회는 미실행; 운영 preview 지갑은 fixture. 실물 아이폰 Chrome 미검증.
- 운영6서비스 실행 정상, 프론트만 교체하고 API·worker·관리자·DB·proxy 컨테이너 동일. 로컬/운영 최신3개 및 사용중·직전복구 이미지 보호 후 오래된 beans-empty 이미지 각1개 정리. 임시 로컬 검사 컨테이너 중지, Docker Desktop 유지.
- 증거 `.local/pull-refresh-pages-deploy-20261102/verification.json`, `deployment-git.json`, `deployment-command.json`, `source-delta.json`, `image-ui/results.json`, `production-ui/results.json`, `live-page-verification.json`, `served-assets.json`, retention 결과. 본 완료 기록도 최신 prod 기준 feat→dev→prod로 통합. 코드·테스트·문서 범위 완료, 물리 iPhone/실계정 금융 검증은 별도 범위로 남김.

## 2026-11-02 놓으면 새로고침 안내 아이콘 교체
- 사용자 요청: 놓으면 새로고침 안내를 새로고침 아이콘으로 표시. 최신 origin/prod(5dfaca3)에서 feat/pull-refresh-ready-icon 분기. 공용 Icon에 기존 선 굵기·색상을 따르는 원형 화살표 refresh 추가, PullToRefresh의 준비 완료 상태에22px로 사용. 당기는 중 아래 화살표·임계값·reload 로직은 유지. 공용 셸 대상 화면에 동일 적용.
- npm run typecheck exit0. 로컬 격리 dev3011/.next-e2e에서 홈·지갑 각각 mobile Chromium/ iPhone13 WebKit 합성 TouchEvent 검사4건 통과: 짧은 당김 초기화, 준비 상태 원형 화살표·22px·회전 없음, 놓은 뒤 현재 URL reload. Chromium 홈·WebKit 지갑 캡처 시각 확인. `.local/pull-refresh-ready-icon-20261102/`의 verify.cjs/results.json/PNG 및 verification.json에 증거 보존.
- 최초 검증은 reload 중 잠깐 나타나는 기존 LoadingSpinner를 기다리다 실패(탐색 대기·DOM 미관측). 이번 변경 대상인 준비 상태 아이콘과 실제 reload를 분리하여 재검증 통과했으며 로딩 표시의 실제 노출은 확인하지 못함. 제품 코드에서 기존 로딩 분기는 변경하지 않음. 실물 iPhone·운영 검증/배포는 미실행. 임시 서버 종료·next-env 자동 변경 원복. AGENTS 불변 규약 변경 없음. 다음: 운영 반영 요청 시 dev 통합→prod 승격·배포.

## 2026-11-02 지갑 메뉴 명칭·순서 및 가이드 동기화
- 최신 origin/prod(5dfaca3)에서 feat/wallet-navigation-labels 분기. 지갑 메뉴를 친구 초대 이벤트 → 충전 내역 → 콩 내역 → 후원 내역 순서로 변경. 친구 초대 기능 이용 가능 여부 조건 유지. 같은 공용 화면을 사용하는 서비스·목업의 제목/접근성 이름/브라우저 제목, 후원 완료 이동 링크, 카탈로그, 팬 이용안내와 현재 설명 문서를 동기화. 320px에서 이벤트가 글자 단위로 나뉘지 않도록 메뉴에 word-break:keep-all 적용.
- URL·API·주문번호·금융 로직 유지. 후원 내역은 여전히 내가 보낸 후원만 조회. 실제 충전 주문을 설명하는 오류/재결제 문구, 관리자 용어, 타사 친구 초대 기능명, 과거 검증 기록은 메뉴 이름과 구분해 유지.
- 타입검사·기존 지갑 단위6건 통과. PC Chromium1440/모바일 WebKit390/모바일 Chromium320에서 네 메뉴 순서·링크·제목·브라우저 제목·2열·넘침 및 가이드4페이지를 검증(경로 확인24건 통과). 실제 운영/실물 기기/금융 실행 미검증. 첫 WebKit 검사는 이전 화면 복귀 완료 전 외부 가이드로 이동해 경합했으며 복귀 완료 대기 후 통과. 증거 `.local/wallet-navigation-labels-20261102/`의 ui-results.json, 화면 PNG, typecheck.log, unit.log, verification.json.
- crefans_guide의 지갑/콩/문제해결/소개서 자료, 소개서 HTML·PDF13쪽 갱신. PDF7쪽만 본문·픽셀 변경, 나머지12쪽 동일·전체 렌더/변경쪽 시각 확인. 가이드 빌드28페이지·링크/앵커1350개·정책 숫자15개·서비스 링크45개 검사 통과. 전체 check:guides는 작업 전부터 있던 소스 잠금 불일치31건 때문에 실패 상태 유지; 이번에 새로 달라진 ServiceGuidePage 잠금1개만 검토·갱신. 이를 가이드 전체 현행화 통과로 간주하지 않음.
- 백엔드는 생성 문서 current-contracts.md의 화면명4개·순서만 동기화. 이전 새로고침 아이콘(2c2a784), 대시보드 작업 및 디자인 시안은 각 브랜치에 보존. 이번 작업 운영 배포 없음. 다음: 요청 시 필요한 미배포 작업을 dev 통합·검증→prod 승격 후 배포. AGENTS 불변 규약 변경 없음.

## 2026-11-02 확정된 지갑 메뉴·새로고침 아이콘 운영 배포
- 사용자 “결정된 사항은 배포” 요청. 지갑 명칭/순서(f0bcbfc)와 놓으면 새로고침 원형 화살표(2c2a784)를 dev d85aeb3 통합·검증 후 prod f6de415 승격/원격 동기화. 백엔드는 화면 계약 문서만 prod 1f1a82f에 반영. 가이드는 원격이 없으므로 로컬 dev→prod e91325e 승격. 미선택 시안·출금 바로가기 결정이 남은 대시보드 브랜치는 제외.
- 2026-11-02 04:42 KST 프론트 crefans-front:wallet-release-20261102 및 guide.crefans.com 정적 파일102개 운영 반영. 기존 운영 pull-refresh-pages-20261102의 동결 소스/운영 레이어 일치 확인 후 승인된 제품12파일만 교체. 친구 초대 이벤트 → 충전 내역 → 콩 내역 → 후원 내역 순서와 제목·팬 이용안내·가이드·소개서 PDF를 동기화. URL·API·금융 로직 변경 없음.
- dev npm run check exit0(489검사·타입·계층), check:docs 75문서 통과. 실제 빌드 이미지에서 PC1440/WebKit390/Chromium320 지갑/가이드24경로 확인 및 모바일2엔진×2경로 새로고침4건 통과. 운영 호스트에서도 같은24+4건, 공개 /service/guide/fan PC·WebKit2건 통과. 지갑은 운영 preview fixture, 실계정 잔액 변경·실물 iPhone Chrome 검증 아님. 새로고침 중 순간 스피너 표시는 별도 미확인, 이번 변경 대상은 ready 아이콘.
- 운영 JS/CSS48파일과 가이드/PDF44파일 SHA-256 일치. 소개서13쪽은 이전 검증 산출물과 동일, 변경쪽은7쪽뿐. 가이드의 기존 소스 잠금 불일치31건은 미해결로 유지(전체 검사 실패); 링크1350·경로57·정책문구15·서비스링크45의 범위 검증, 본문 미변경24HTML/CSS 비교·수정4페이지 검증은 통과.
- 초기 빌드 컨테이너 준비 전 접속 실패는 HTTP 준비 대기 후 통과. 추가 서비스 가이드 검사에서 미등록 /service/guide 경로를 사용한 검증 스크립트를 카탈로그의 /service/guide/fan으로 정정 후 통과. 최초 로그도 보존. API/worker/admin/DB/proxy5개 ID 불변, 운영6서비스 정상, DB migration 없음. 현재·직전 복구 이미지 보호 후 최신3개 유지 정책 적용.
- 증거 .local/wallet-release-20261102/verification.json, deployment-git.json, source-delta.json, deployment-command.json, served-assets.json, service-guide-results.json, image-ui/, production-ui/, retention JSON. 가이드 .local/deploy-wallet-release-20261102/의 배포·파일 해시·범위 검증 및 PDF 이전 렌더 증거. 가이드 기존 미커밋 PROGRESS30줄은 보존하며 본 완료 기록만 별도 커밋. 이 기록도 prod 기준 feat→dev→prod로 반영. AGENTS 변경 없음.

## 2026-11-02 영상 최적화 표시 선택 시안 적용
- 요청: 작성1안·목록2안·피드1안 확정 조합을 구현·운영 배포. 최신 origin/prod7943011에서 feat/video-processing-status-ui 분기. 합격 조건은 작성 썸네일 아래 상태 문구, 제목 아래 최적화 칩/게시 상태 구분, 피드 중앙 카메라·스피너·보조문구, 완료/실패·로컬 미리보기·삭제/순서변경 보존이다.
- 공용 VideoProcessing을 통해 서비스·목업·갤러리에 동일한 상태 표시. 작성 중 로컬 영상 미리보기는 유지하고 미완성 서버 파일 요청을 차단한다. 진행률/예상시간을 만들지 않으며 reduced-motion에서는 회전하지 않는다. 카탈로그에 처리 중/미리보기/완료/실패/빈 상태 등록. API·worker 변환/DB/금융 로직 변경 없음.
- 레이어·타입·단위490건 통과. 최초 타입검사에서 카탈로그 accept 누락을 보완했다. 브라우저 최초 실패는 기존 오류 문구를 별도 DOM/마침표로 잘못 기대한 테스트 선택자였으며 실제 span 내용을 기준으로 정정하고 재검증한다. PC1440/WebKit390/Chromium320 공용 컴포넌트 및 정상 목업 경로·운영 이미지 검증 증거는 .local/video-processing-ui-20261102/. 실물 아이폰·실제 운영 업로드/변환은 검증 범위 밖이다.
- 현재 운영 wallet-release-20261102 레이어와 동결 소스를 대조하고 제품9파일만 반영할 예정. 다음: 브라우저·빌드검사→dev 통합검증→prod 승격·프론트 배포 후 운영 재검증. AGENTS 변경 없음.
- 후속 검증: PC1440·iPhone13 WebKit·Chromium320에서 선택 UI/상태 전환 및 기존 편집기·목록·게시물 경로6건 통과. 모든 미완성 미디어 요청0건, reduced-motion 회전 중지, 본문 가로 넘침 없음 확인. 카탈로그 캡처에서는 검수 도구의 고정 내비게이션만 숨겼으며 제품 컴포넌트는 수정하지 않았다. dev 통합 코드 검사490건 통과. docs:record 당시 개발 서버가 자동 변경한 next-env.d.ts를 원복한 뒤 문서 해시 증거를 재기록했다.

### 운영 배포 및 검증 완료
- dev2ce2e96 검증 후 prod235461b 승격·원격 동기화. 2026-11-02 07:14 KST 프론트 `crefans-front:video-processing-ui-20261102` 배포 완료. 기존 wallet-release 운영 소스·레이어 일치 확인 후 제품9파일만 변경, source manifest SHA-256 f60e6d64e047dcbc704383b41916ff0e3aebcf29c864247d22c696b7c07da16c.
- 로컬·실제 빌드 이미지·운영 주소에서 각각 브라우저6건 통과: PC Chromium1440, iPhone13 WebKit390, Chromium320. 작성 문구 위치/목록 칩과 게시 상태 분리/피드 중앙 정렬/미완성 파일 요청0건/완료·실패·삭제/감소된 모션 및 기존 목업 정상 미디어 경로 확인. 코드490건·문서75개·운영 빌드 통과. 실제 운영 업로드·worker 변환 및 실물 iPhone Chrome 검증은 수행하지 않았다.
- 운영 공개 페이지5경로 HTTP200, JS/CSS57파일이 검증 이미지와 SHA-256 일치. 운영6서비스 정상, API·worker·admin·DB·proxy5개 ID 불변·마이그레이션 없음. 현재·직전 wallet-release 복구 이미지 보호 후 오래된 pull-refresh-20261101 로컬/원격 각1개만 정리. 임시 검사 컨테이너/3011 서버 종료, Docker Desktop과 기존 guide4321 유지.
- 증거 `.local/video-processing-ui-20261102/verification.json`, deployment-git.json, source-delta.json, deployment-command.json, served-assets.json, runtime-after.json, local-ui-final/, image-ui/, production-ui/, production-settled/ 및 retention JSON. 초기 캡처에서 아바타가 로딩 중이어서 이미지·폰트 로딩 후 PC/모바일6장 재촬영했다. 이 완료 기록은 prod 기준 새 feat→dev→prod 통합하며 제품 소스는 동일하다. AGENTS 변경 없음.

## 2026-11-02 설정 서비스 안내를 공용 2열 푸터로 통일
- 요청: 설정의 서비스 안내에 별도 링크 행을 두는 대신 최근2열 버전 푸터 표시. 최신 origin/prod7fa8418에서 feat/settings-service-footer 분기. 기존 ServiceFooter/ServiceLinks를 그대로 재사용하고 설정 하단에 배치했다. 전체·서비스 안내 카테고리에서 표시하며, 중복 스튜디오 행/사업자 정보는 제거했다. 모바일은2열·44px 링크, PC는 기존 푸터 배치/사이드바 사업자 정보 기준을 유지한다.
- 합격 조건: 안내 링크9개 목적지 유지, 푸터/스튜디오 진입 중복 없음, 카테고리 필터 유지, 모바일2열/가로넘침 없음, 공지사항 이동·프로필 수정 모달·설정 닫기 동작 유지. PC1440 Chromium·iPhone13 WebKit390·Chromium320에서 모두 확인하고 캡처했다. 기존 계정 단위22건·타입·레이어 검사 통과. 단위 기대값 수정 중 비로그인 안내의 무관한 검사가 함께 바뀐 것을 되돌린 뒤22건 재통과.
- 증거 `.local/settings-service-footer-20261102/`의 verify.cjs, results.json, PC/모바일 PNG, typecheck.log, account-test-final.log, layers.log, verification.json. 로컬 공용/목업 화면 검증이며 실물 기기·로그인된 운영 화면·운영 배포는 미실행. API·권한·금융·푸터 공통 링크 정의는 변경하지 않았다. 임시3011 서버 종료·next-env 자동변경 원복. AGENTS 불변 규약 변경 없음. 소스는 기존 dev→prod 통합 순서를 따르며 다음 운영 배포 시 제품2파일만 포함하면 된다.

## 2026-11-02 로그인 필요 화면 모바일 푸터 여백 수정
- 요청: 모바일 로그인 필요 화면의 과도한 좌우 여백 개선. 최신 origin/prod b2b0830에서 feat/signin-footer-mobile-width 분기. 공용 SignInPrompt의 그리드 가운데 정렬로 푸터가 내용 폭에 맞춰 축소되는 현상을 확인했다. 390px에서 좌우54.55px였던 푸터를 본문과 같은16px로 맞췄다. 모바일에만 너비100%·최대폭 제한 해제를 적용하고 기존2열/사업자 정보/로그인·가입 링크/PC 배치를 유지한다.
- 합격 조건: 320/390/767px 좌우16px·2열9개 링크·사업자 정보·가로 넘침 없음, 로그인 복귀 URL/가입 링크 유지, PC 사이드바/본문 유지. Chromium·WebKit 브라우저8건(모바일3크기×공용화면3경로, PC 회귀)·계정 단위22건·타입검사 통과. 이전 CSS를 브라우저에 다시 적용하면54.55px로 돌아오고 제거 시16px로 복원됨을 확인했다. 첫 PC 검사는 헤더/본문의 로그인 링크2개를 단일 선택해 실패했으며 본문으로 범위를 정정 후8건 재통과했다.
- 검증은 격리3011/.next-e2e의 비로그인 목업 모델로 공용 UI를 확인했다. 최초 실제 서비스 경로는 로컬 API 미연결로503 오류 모달이 나와 완료 근거에서 제외하고 정상 목업에서 전후 측정·캡처했다. 실물 iPhone Chrome·운영 서비스/배포 검증은 미실행. 증거 `.local/signin-footer-mobile-20261102/`의 before-preview.json, e2e.log/e2e-results.json, visual-results.json, PC/모바일PNG, 단위/타입 로그, verification.json. 제품 변경은 account.module.css 한 파일이며 이전 설정 공용 푸터와 함께 운영 미배포 상태다. 작업 서버만 종료하고 자동 next-env 변경을 원복한다. AGENTS 불변 규약 변경 없음. dev 통합검증→prod 소스 승격 순서를 따른다.

## 2026-11-02 설정 공용 푸터·로그인 안내 모바일 여백 운영 배포
- 사용자 배포 요청에 따라 dev 통합 검증 후 prod에 반영된 설정 공용 푸터(b2b0830)와 로그인 필요 화면 좌우16px 수정(65d293b)을 함께 운영 반영했다. 최신 origin/prod65d293b에서 feat/service-footer-release를 분기해 배포 기록을 남긴다. 기존 운영 video-processing-ui-20261102의 동결 소스/실행 레이어 일치 확인 후 AccountPages.tsx·account.module.css 제품2파일만 교체했다.
- 2026-11-02 07:56 KST 프론트 `crefans-front:service-footer-20261102` 배포 완료. source manifest SHA-256 b437ffd9b448b95b03bec5a03f6fd7ce9556ede4307647da52430b11f48b9a4b. API·worker·admin·DB·proxy5개 컨테이너 ID 유지,6서비스 실행 정상, DB migration 없음. 직전 복구 이미지는 video-processing-ui-20261102다.
- 실제 빌드 이미지·운영 주소에서 각각 로그인 안내 브라우저8건과 설정3개 환경(PC1440/ iPhone13 WebKit390/Chromium320) 통과. 로그인 안내는320/390/767px·PC1440에서 푸터16px/2열9개 링크/사업자 정보/복귀 URL·기존 PC 배치 확인. 설정은 목업 모델로 공용 UI의 링크·카테고리·프로필 수정 모달·설정 닫기 동작 확인했다. 추가로 운영 실제 비로그인 /service/me·beans·settings·messages·notifications의 PC/모바일15건 및 preview2경로 HTTP200 검증, 실제 API 오류 모달 없음 확인. 실계정 로그인 설정·실물 iPhone Chrome·금융 실행은 미검증.
- 운영 JS/CSS50파일 SHA-256이 검증 이미지와 일치. 빌드·문서75개 검사 통과. 기존 소스 검증은 계정22건·타입·레이어·브라우저 기록을 참조한다. 현재/직전 복구 이미지 보호 후 최신3개 유지, 오래된 pull-refresh-pages-20261102 로컬/원격 각1개 정리. 임시 검사 컨테이너 제거·Docker Desktop 유지, 다른 개발 서버 미변경.
- 증거 `.local/service-footer-20261102/verification.json`, source-delta.json, source-freeze.json, builds.json, deployment-command.json, runtime-after.json, served-assets.json, image-signin/, image-settings/, production-signin/, production-settings/, production-service/ 및 retention JSON. 배포 기록도 dev→prod로 통합한다. AGENTS 불변 규약 변경 없음. 이번 요청의 미배포 사항 없음.

## 2026-11-02 로그인 필요 화면 심플 디자인 시안5종
- 요청: 실제 화면 구현 전에 이미지젠으로 심플한 디자인5종 비교. 최신 origin/prod f9b76e6에서 feat/signin-prompt-designs 분기. imagegen SKILL의 기본 내장 도구로 별도 이미지5장을 생성했다. 01 중앙 정렬(윤곽 사용자 아이콘)·02 왼쪽 정렬(전폭 로그인 버튼)·03 텍스트 중심·04 컴팩트 패널(자물쇠)·05 가로 배치(아이콘/안내 나란히). 파란 CTA·흰 배경·2열 서비스 링크·하단 내비게이션을 공통 방향으로 유지한다.
- 이미지5장을 직접 확인하고 로그인/가입 문구·서로 다른 배치·2열 푸터가 있는 것을 확인했다. 생성 시안의 폰트/여백은 실제 CSS 검증이 아니며,04번 번호는 이미지 자체에서 생략되어 캡션/파일명으로 식별한다. 원본은 Codex generated_images에 보존하고 복사본은 `.local/signin-prompt-designs-20261102/01-centered.png`부터05-horizontal.png까지 저장했다. prompts.json에 최종 프롬프트5개, brief.json/verification.json에 범위·파일크기·SHA-256과 시각 확인을 기록했다.
- 제품 코드·운영 화면/배포 변경 없음. 현재 운영 이미지는 service-footer-20261102 유지. 1안을 기존 화면과 자연스럽게 연결되는 기본 추천으로 제시. 다음은 사용자가 선택한 번호를 기준으로 공용 SignInPrompt 구현·반응형 검증 진행이며 아직 선택되지 않았다. 디자인 기록만 dev→prod 통합하고 운영 재배포는 하지 않는다. AGENTS 불변 규약 변경 없음.

## 2026-11-02 로그인 안내 디자인 요청 정정: 아이콘 이미지젠5종
- 사용자 정정: 전체 화면을 이미지로 만드는 것이 아니라 페이지에 사용할 아이콘 자체를 이미지젠하라는 의미였다. 직전 레이아웃 시안은 확정안이 아니다. 최신 origin/prod c4e2a75에서 feat/signin-icon-concepts 분기. 기존 featured-creators/new-creators-sprout 에셋을 보고 둥근 형태·파랑/보라/분홍·은은한 입체감으로 맞춘 아이콘5종을 내장 image_gen으로 제작했다.
- 번호:01 프로필,02 로그인 도어,03 열쇠,04 멤버 카드,05 열린 자물쇠. 문구/전체 페이지/외부 배경 박스 없는 단독 투명 PNG. 각 번호별 최종 프롬프트는 `.local/signin-icon-concepts-20261102/prompts.json`,04번 가장자리 보정 프롬프트는 revision-prompt.txt. 최종5개 파일은 같은 폴더에 저장하고 ZIP에 모았다. 생성 원본은 Codex generated_images에 보존한다.
- 이미지5종 직접 확인, RGBA·투명 모서리·알파0~255·해시 검증. 시스템 Python에 Pillow가 없어 첫 검사는 실행 실패했고, 번들 Python으로 읽기 전용 검사 통과했다.04번은 내장 이미지 편집 도구로 외부 흰 흔적 대부분을 줄인04-member-card-v2.png가 최신이다. 확대 시 약한 가장자리 흔적은 남아 있어 선택 후 실제 사용 크기/배경에서 최종 점검해야 한다. 픽셀 조작/자동 후처리는 하지 않았다. 증거 verification.json, 원본5개·수정1개, 프롬프트 및 crefans-login-icon-concepts.zip.
- 단독 아이콘 시안 제시까지 완료, 제품 코드·운영 배포 변경 없음. 다음은 사용자가 선택한 아이콘을 실제 로그인 안내 디자인에 결합하는 것이며 아직 선택되지 않았다. 1번 프로필을 가장 단순한 기본안으로 권장. AGENTS 불변 규약 변경 없음. 작업 기록만 dev→prod로 통합한다.

## 2026-11-02 자물쇠 아이콘 로그인 안내 시안
- 요청: 이미지젠으로 만든 열린 자물쇠를 넣은 로그인 필요 화면 시안 제시. origin/prod50ff18c에서 feat/signin-lock-preview 분기. 선택한05-open-lock.png 원본을 그대로 포함한 독립 HTML을 `.local/signin-lock-preview-20261102/preview.html`에 구성했다. 이미지젠으로 전체 화면을 다시 만들지 않고 DOM 텍스트와 기존 색상·내비게이션 에셋을 사용했다.
- 아이콘104px·배경 박스 없음, 제목24px, 좌우16px, 로그인/회원가입48px, 서비스 안내9개2열과 사업자 정보. WebKit390×920·Chromium320×920에서 이미지6개 로딩·가로넘침 없음·푸터와 하단 내비게이션 미겹침을 확인하고 PNG로 캡처했다. 아이콘 원본·HTML·PNG의 SHA-256과 명령·시각·측정값은 verification.json, 생성/검증 스크립트는 render.cjs에 보존한다.
- 단독 디자인 시안이며 실제 공용 컴포넌트 적용·인증 이동 동작·실물 iPhone·운영 배포 검증은 범위 밖이다. 현재 운영 service-footer-20261102 유지. 사용자 선택 후 구현할 수 있으며 아직 구현 지시는 없다. 제품 코드 변경 없음, 작업 기록만 dev→prod 통합한다. AGENTS 불변 규약 변경 없음.

## 2026-11-02 자물쇠 아이콘 단순화 시안3종
- 사용자 피드백: 기존 파랑·보라 그라데이션 입체 자물쇠가 과함. 최신 origin/prod6098968에서 feat/signin-lock-simple-icons 분기. 내장 image_gen으로01 선형·02 플랫·03 은은한 입체를 각각 생성했다. 세 안 모두 열린 자물쇠·차분한 파랑·배경 박스/장식 없음이며 기존 원본은 보존했다. 가장 담백한01을 권장, 최종 선택/제품 적용은 미정이다.
- `.local/signin-lock-simple-20261102/`에 원본과 동일한 PNG3개, 최종 prompts.json, 비교용 comparison.html/PNG, compare.cjs, verification.json 저장. RGBA1254×1254·알파0~255·모서리 투명 및 SHA-256을 읽기 전용으로 확인했다. 생성 이미지와 흰 배경 비교판을 직접 확인했다. 확대 시 일부 가장자리의 미세한 색/흰 흔적이 있어 실제 적용 크기에서 선택 후 재확인해야 한다. 자동 픽셀 보정 없이 원본 그대로 사용했다.
- 시안 제작만 수행, 제품 코드·로그인 동작·운영 배포 변경 없음. 현재 운영 service-footer-20261102 유지. 기록은 dev→prod 순서로 통합하고 AGENTS 불변 규약은 유지한다.

## 2026-11-02 은은한 입체 자물쇠 로그인 안내 시안
- 사용자 선택:03 은은한 입체 아이콘으로 화면 시안 요청. 최신 origin/prod95168c5에서 feat/signin-soft-lock-preview 분기. 기존 독립 HTML 시안의 PNG만03-soft.png로 교체하고 표시 영역을104px에서88px로 줄였다. 원본 투명 여백을 포함하므로 눈에 보이는 자물쇠 높이는 약54px다. 좌우16px·로그인/회원가입·2열 푸터는 유지했다.
- `.local/signin-soft-lock-preview-20261102/`에 HTML·render.cjs·390/320px PNG·verification.json을 저장했다. WebKit390/Chromium320에서 이미지 로딩, 가로 넘침 없음, 안내 링크9개, 푸터/GNB 비겹침 확인. 390px 시안을 직접 시각 검수했다. 원본 에셋/HTML/PNG 해시·측정값·명령/시각을 보존한다.
- 디자인 시안만 완료, 실제 공용 컴포넌트 적용·인증 동작·운영 배포는 미실행. 다음은 시안 확정 후 구현 요청 시 적용이며 현재 운영 service-footer-20261102 유지. AGENTS 불변 규약 변경 없음. 작업 기록만 dev→prod 순서로 통합한다.

## 2026-11-02 3D 자물쇠 흰색·투명 열쇠구멍 변형4종
- 요청: 이전3D 자물쇠의 열쇠구멍을 흰색 또는 투명으로 바꾼 변형 시안. 최신 origin/prod9c5cf0e에서 feat/signin-lock-keyhole-variants 분기. 기존 선명한3D와 은은한 입체 원본을 내장 image_gen 편집에 전달해 각각 흰색/투명4종 생성. 원본은 보존하고 `.local/signin-lock-keyholes-20261102/`에 PNG4개·최종 prompts.json·comparison.html/PNG·compare.cjs·verification.json 저장했다.
- RGBA1254×1254·모서리 투명·해시 확인. 흰색01/03의 구멍 중앙 샘플은 약RGB253·알파254, 투명02/04의 중앙은알파0이다. 중앙 사각영역 완전 투명 비율은92.1%/85.2%로, 생성 결과의 가장자리 잔흔까지 완전히 제거됐다고 보장하지 않는다. 이미지젠 외 픽셀 후처리는 수행하지 않았다. 체크 배경 비교판으로 구멍을 통한 배경 투과와 흰색의 차이를 직접 확인했다. 실제 운영 적용 전 선택 에셋의 작은 크기/경계 재검수가 필요하다.
- 디자인 비교만 완료, 사용자 선택/제품 적용·배포는 미정. 제품 코드 변경 없음·현재 운영 service-footer-20261102 유지. AGENTS 불변 규약 변경 없음. 기록만 dev→prod 순서로 통합한다.

## 2026-11-02 선택한 로그인 자물쇠·스튜디오 빠른 작업 적용
- 최신 origin/prod fb38605에서 feat/signin-lock-quick-dashboard 분기. 사용자 선택한 기존3D 가운데 투명02 원본을 공용 SignInPrompt에88px로 적용, 로그인 복귀 URL·회원가입·모바일16px 여백/2열 서비스 푸터 유지. PNG SHA-256 0d3309a1261bb10edee709f6389ef09a11ba2d27f9646e5d686981c9c03e9ad5, 생성 출처 JSON 포함. 이미지 재생성/재가공 없음.
- 보류되었던 feat/studio-quick-dashboard의 제품/검증 변경을 현재 prod에 복구하고 사용자 확정대로 빠른 작업을2열3행(게시물·댓글·메시지·출금 신청·콩 후원·출금·크리에이터 설정)으로 구성. 멤버십 출금/콩 후원 출금은 기존 목적지를 유지, API·금융 계산 변경 없음. 데이터 주입형 공용 화면을 목업·실제 서비스·디자인 시스템에서 재사용하고 빈 목록/긴 활동명 상태 등록.
- 합격 기준: 선택 에셋 일치·깨짐 없음, 로그인/가입 경로 보존, 모바일320/390/767px 좌우16px/가로 넘침 없음, PC 사이드바 유지, 빠른 작업6개/2×3 및 각 실제 메뉴 목적지, 서버 주입 데이터/빈 목록/긴 활동명. 근거: components/crefans/SignInPrompt.tsx, studio/DashboardPage.tsx, e2e/signin-prompt-gutter.spec.ts, e2e/studio-dashboard.spec.ts, docs/design-system.md.
- 검증: npm run check491건 통과(계층408파일·타입 포함). 로컬3011 Playwright 대시보드9건(Chromium PC·모바일/WebKit), 로그인10건(Chromium/WebKit) 통과. PC·모바일 캡처 육안 확인. 최초 실패: 테스트 HTMLCollection 순회 타입 오류→Array.from 수정; 목업 settings를 보호 경로로 오인한 테스트→목업3경로와 실제 ServiceRouter5경로 API대역 검증으로 분리. 실패 로그 보존.
- 증거: .local/signin-dashboard-20261102/의 check-final.log, dashboard-e2e.log, signin-e2e-final.log, results/, signin-ui-final/. 로컬 대역/브라우저 검증이며 실계정 로그인·실아이폰·실금융 시험은 아님. 다음: dev 통합 검사→prod 승격→사용자 승인 운영 배포/서빙 검증. AGENTS 불변 규약 변경 없음.
- 추가 요청 PC UX: 현재 상단 아바타는 프로필 링크뿐, 로그아웃은 설정의 계정 관리에만 있음 확인. 사용자에게 상단 아바타 메뉴/사이드바/둘 다 중 첫 위치 결정을 질문, 답변 대기. 아직 관련 코드 변경 없음.

## 2026-11-02 PC 계정 메뉴·로그인 깜빡임 수정, 광고상품 등록
- 최신 origin/prod1b78290→feat/desktop-account-menu. 사용자 선택대로 PC 상단 아바타에 내 프로필·설정·로그아웃 disclosure 메뉴. 44px 동작 영역·기존 디자인 토큰·공통 오류 모달/스낵바·모바일 프로필 링크 유지. 회원 인증/세션 API 자체 변경 없음. ServiceRouter loading을 헤더에 전달해 인증 확인 중 로그인/가입 노출 차단, 기존1초 지연 훅 스피너 재사용.
- 합격 기준: 조회 전·999ms 비로그인 링크/스피너 없음→1000ms 스피너→인증결과 메뉴, 빠른 비로그인 결과 지연 스피너 없음. PC 메뉴 키보드(Chrome Tab, macOS WebKit Option+Tab)·Escape/포커스·바깥닫기·2개 경로·로그아웃 성공/실패·pending 중복 방지·모바일기존진입.
- check492건/타입·계층 통과, API대역 Chromium/WebKit8개 브라우저 시나리오 통과. 최초 실패는 카탈로그 ApiResult 접근 타입·기존 unit의 신규 메뉴 의존 목·브라우저 헤더 선택자/빈Toast status 선택자·WebKit 기본 Tab 설정을 각각 고쳐 재검사. .local/desktop-account-20261102/{check.log,e2e-final.log,local-final/}에 실패와 최종검증 보존. 메모리에서만 authLoading gate를 제거한 음성대조로 unit 실패 확인(negative.log), 소스/배포파일 변조 없음. 실로그인/실아이폰 검증은 아님.
- 이전 로그인 자물쇠02/빠른작업6개는 prod1b78290까지 통합되었으나 아직 운영 service-footer-20261102이다. 이번 계정메뉴와 함께 동결소스 빌드/운영배포 예정. 로그인 WebKit 테스트의 연속 hard navigation 중 load/prefetch abort 실패는 DOM 준비조건과 각 경로 networkidle 완료 후 이동으로 조정. Chromium/WebKit10개 전체 재통과(signin-local.log), 최종 check492건 재통과(check-final.log).
- 운영콘솔 광고상품: 사용자 최신 명시 승인가격 VAT포함1일3900(기존유지),3일11700,7일27300,30일117000. 정상 UI에서3·7·30일만 신규등록, 정렬0/1/2/3·주목할 크리에이터 지면·노출/판매중4건 확인. .local/advertising-products-20261102/{registered.jpg,verification.json}. 별도 앱배포 불필요한 운영 데이터 변경이며 실제구매/결제 실행 없음.
- 장기할인 조사(2026-11-02): 와디즈 공식2026.1H 소개서는 반복집행 별도할인·제안시점별 변동, 크몽2024광고안은 주단위CPT와 당시 한정50%프로모션. 공통 업계표준 할인율을 확인하지 못함. 사업제안3일10%10530원·7일20%21840원·30일30%81900원(VAT포함), 확정 정책으로 적용하지 않고 최근승인가격 유지. 출처/구분은 위verification.json.

## 2026-11-02 로그인 자물쇠·빠른 작업·PC 계정 메뉴 운영 배포 완료
- PC 기능 feat4d1d3e8/75cc4e4→devab27411→prod5be13c5, 각 브랜치 일반push 완료. dev check492건/문서75개 검사 통과. 앞서 미배포였던 로그인02 자물쇠·2×3빠른작업과 이번 PC헤더5파일을 합쳐 운영 service-footer 소스에서 승인된16파일만 동결. 실제 제품 소스 커밋5be13c5.
- crefans-front:pc-account-20261102 amd64 빌드 통과, manifest55f973142a20d40c889b8ff8071c7b36ecf11f3417ff2628a8cf2382ee4302a2. 이미지 내부 소스 대조 및 전송 체크섬 확인. 09:19 KST 프론트만 운영 교체, API/worker/admin/DB/proxy5개 ID·이미지 유지, 마이그레이션 없음.
- 최종 이미지 브라우저 헤더8·로그인10·대시보드9사례 확인. 최초 헤더1건은 서버준비 전 ERR_EMPTY_RESPONSE(7통과/1실패), HTTP 준비확인 뒤 해당1건 통과. 로그인 이전후보의WebKit load/prefetch abort는 테스트 경로 이동 전 networkidle 대기 후 최종이미지10건 통과. 실패 로그 보존, 숨김/필터링 없음.
- 운영 Chromium PC·모바일 WebKit 비로그인5경로/목업대시보드 각6개=12사례 및 잠금원본SHA 일치. 실제 사용자 Chrome의 로그인된 상단메뉴에서 내프로필·설정·로그아웃 직접 확인·캡처, 사용중 계정을 실제로 로그아웃하지 않음. 실제 제공JS/CSS57개가 테스트이미지와 SHA일치. 모바일실물·실결제/출금은 범위 밖.
- 가이드 별도복구 완료: prod087e4ff 기준Pagefind메타1파일만 변경, 101파일유지·운영102파일SHA일치. PC/모바일 검색4종·결과이동·빈결과12사례, 실제Chrome 결제22결과 확인. guide PROGRESS와 .local/search-20261102/ 참조.
- 증거 .local/pc-account-20261102/{verification.json,builds.json,source-delta.json,images.json,deployment-command.json,runtime-after.json,production-smoke.json,served-assets.json,production-account-menu.jpg} 및 -image/-ready 테스트로그·캡처. 기존 미배포 후보 이미지1개와 완료한전용서버 정리, 로컬/운영 최신3이미지·명시보호태그 유지(retention-*-apply.json). 이전 운영 service-footer 복구이미지/설정 보존. AGENTS 불변규약 유지.

## 2026-11-02 미배포 사항 재점검 — 대시보드·로그인 요구 화면 반영 확인
- 사용자 요청: 미배포 변경 전부 확인·배포, 특히 대시보드와 로그인 요구 디자인. 최신 origin/prod12cc441에서 feat/deployment-audit-20261102 분기. 합격 기준은 최신 승인 제품 소스와 운영 이미지 일치, 선택한 로그인 자물쇠의 실제 제공 파일 일치, 실제 로그인 대시보드의 빠른 작업6개와 PC/모바일 배치 확인이다.
- 프론트733·서버247·콘솔83개 동결 소스와 현재 저장소 SHA-256 전부 일치. 각 운영 이미지의 RootFS 레이어도 배포 증거와 일치, 6서비스 실행/OOM없음 확인. 가이드 본문·정적 원본/빌드 설정57개 일치, 실제 배포102파일 동일. 운영 프론트 JS/CSS57개 및 선택한 로그인02 자물쇠 PNG도 기존 검증 산출물과 동일하다. 누락된 승인 제품 변경이 없어 새 빌드·서비스 재시작은 수행하지 않았다.
- 실제 Chrome 로그인 계정으로 /service/studio 확인: 새 게시물 작성, 게시물·댓글·메시지·출금 신청·콩 후원·출금·크리에이터 설정과 각 실제 경로. PC/390px에서 빠른 작업2열3행, 모바일 가로넘침없음. 임시 viewport 복원. 실제 로그인 데이터로 표시했으며 게시물·금융 변경은 수행하지 않음. 로그인 요구 화면은 직전 PC/WebKit 운영12사례와 현재 서빙 파일 동일성으로 재확인; 실물 iPhone 시험은 아님.
- 제외: 런타임 미참조 원본 디자인3개(inicis/reference PNG2개, logo_icon.psd), 대체 구현이 이미 반영된 과거 signup-success/video-thumb 보존 작업트리, 가이드 기존 PROGRESS 미커밋30줄. 금융 개방 스위치·미확정 약관/가격 정책을 배포 요청만으로 변경하지 않음. 프론트·서버·콘솔 dev/prod 원격 일치, 가이드 로컬 dev/prod 일치(원격 없음).
- 증거 .local/deployment-audit-20261102/{audit.py,audit.log,audit.json,dashboard-live.json,dashboard-production-pc.jpg,dashboard-production-mobile.jpg}. audit.py exit0, 총1120개 배포 관련 소스 대조. 기존 제품 검증492개/이미지 브라우저27사례는 동일 제품 소스이므로 유효, 새로 재실행했다고 주장하지 않는다. 이번 완료 상태는 승인·구현된 변경 모두 운영 반영이며 추가 배포할 제품 파일 없음. AGENTS 불변 규약 유지, 이 기록도 dev→prod로 통합한다.

## 2026-11-02 llms.txt 공개 AI 안내 파일 — feat/llms-txt, 미배포
- 사용자 요청 `Llm.txt`를 사이트 AI 안내 파일로 해석. 최신 origin/prod ff91bff에서 별도 작업트리 `/Users/ethan/repository/crefans_front-llms`·feat/llms-txt 분기. 기존 dev의 결제 작업·Search Console 기록 보존. AGENTS의 프로젝트/스택/PROGRESS 우선 읽기 규약 유지.
- public/llms.txt: H1·요약·서비스 개요·H2별 공식 링크19개. 팬/크리에이터 이용법·정책/지원·공지/이벤트를 연결하고 목업·비공개 콘텐츠 구분. 변동하는 금융 수치를 복제하지 않음. middleware가 확장자 파일을 통과시키므로 로직/robots/사이트맵 변경 없이 정적 파일만 추가. manifest에 신규 공개 문서를 등록.
- 근거(2026-11-02): https://llmstxt.org/ 의 제안 형식(v2, 2026-08-10 수정). https://developers.google.com/search/docs/fundamentals/ai-optimization-guide 는 Google Search가 llms.txt를 사용하지 않으며 순위에 영향이 없다고 명시. Search Console 제출 대상이나 robots 접근 제어로 취급하지 않음. 공식 가이드 start/about·fans/beans·fans/membership·creators/start 내용과 설명 대조.
- 합격 조건/실제 검증: 형식·중복 없는 HTTPS 공식 링크19개 확인, 공개 링크19/19 HTTP200. 격리 Next15.5.28 dev 서버3126의 비로그인 GET/HEAD 모두200·text/plain UTF-8·리디렉션 없음·GET 원본3261바이트 SHA 일치. 운영 /llms.txt는 아직200 HTML, guide는404(운영 미적용). 포트 바인딩 첫 시도 EPERM 후 권한 승인 실행으로 검증 완료. 새 제품 테스트/빌드는 정적 문서 변경에 불필요해 미실행.
- npm run check:docs exit1: 기존 결제 묶음의 문서 증거34항목 만료가 기준선에 존재하고 신규 llms/manifest도 스냅샷 갱신 필요. 문서 inventory/계약/로컬 링크 부분 검사는 오류0(전체76문서), 공개 링크 실제 확인은 위 별도 검사. unrelated 전체 증거를 무조건 재생성하지 않으며 전체 문서 검사 통과라고 보고하지 않음.
- 증거 작업트리 .local/llms-20261102/{public-links.json,http-response.json,docs-structure.json,docs-baseline.log,docs-check.log,verification.json}. 다음: dev PR 통합·검증→prod 승격→운영배포 시 /llms.txt 실제 응답 재검증. 현재 브랜치 구현만 완료, 다른 결제 변경을 함께 배포하지 않음.

## 2026-11-02 llms.txt 운영 배포 완료
- 사용자 배포 승인 후 PR4로 feat/llms-txt0c1096e→dev3e5367d 통합, 동일 트리/파일 SHA 검증 후 PR5로 prode7c2f3e 승격. 결제 묶음은 이미 prod에 있지만 미배포 상태이므로 운영 전체 재빌드 대신 현재 pc-account-20261102 이미지의10개 레이어를 그대로 보존하고 llms.txt 한 파일 레이어만 추가.
- 운영 crefans-front:llms-20261102, 이미지57ae20e8978688500f8a5cb891bc6a3ac0aeef23f71f6fb72c5f9b2a42a0d3b0. 13:58 KST 프론트만 교체. API·worker·admin·DB·proxy5개 컨테이너 ID/이미지/재시작 상태 불변, migration 없음. .env는 FRONTEND_IMAGE 한 줄만 변경, 직전 설정/이미지 복구본 보존.
- 검증: 후보 컨테이너와 운영 서버 및 맥북 외부 HTTPS에서 GET/HEAD200·text/plain UTF-8, GET3261바이트 원본 SHA4c70a78ab2fbd9f11e1fa0aba0abfef959e9cf90175e2bd425afc01e3d843905 일치. 피드·탐색·API상태·관리자로그인·가이드5경로200. 콩/결제·계정 데이터 변경 없음. 이전19공식 링크 검증 유효; 이번 작업은 검색 순위나 AI 수집 결과를 증명하지 않음.
- 실패/한계: 로컬 Docker의 이전 태그 이름 조회 실패로 실제 운영 이미지의 정확한 ID/레이어를 검증한 서버에서 네트워크 없는 단일COPY 빌드 수행. 후보 통과 후 배포. 기존 결제 묶음의 전체 check:docs 증거 만료는 별도 미해결이며 새 파일 목록·계약·링크 검사 오류0과 구분. 전체 앱 회귀/실금융 시험은 정적 파일 변경 범위 밖.
- 증거 `/Users/ethan/repository/crefans_front-llms/.local/llms-deploy-20261102/`: baseline.json, dev-verification.json, image-verification.json, production-verification.json, external-verification.json, deployment-command.json 및 실제 실행 스크립트/로그. 운영 https://crefans.com/llms.txt 정상 제공. 다음은 통상 서비스/가이드 변경 때 파일 안내를 함께 검토; Search Console 추가 제출은 불필요. AGENTS 불변 규약 유지.

## 2026-11-03 오픈 기념 이벤트 문구·PC 여백·계좌번호 안내 — 검증 중
- 최신 origin/prod15d611d에서 feat/open-event-copy-spacing 분기. 저장 공간 부족으로 앞선 작업·배포가 막혔으나, 일부 여유 확보 후 기존 자체 생성 .next/.next-e2e 캐시만 정리해 재개. 기존 작업 브랜치 보존.
- 이벤트4종 공통 “크레팬스 오픈 기념 이벤트”, 배지 “오픈 기념 한정판 배지”로 변경. 목록/상세/수령/프로필 배지 설명/카탈로그/현행 문서 동기화. founding-badge URL·데이터 키·지급 조건 유지. 정산 계좌 추가/변경의 실제 계좌번호 라벨에 “(하이픈 '-'을 빼고 입력해주세요)” 추가, 숫자 정규화 유지.
- 운영 PC1440px 실제4상세에서 제목70px, 제목-설명0px·카드-일정0px 확인. 공통 .root p의 margin-top:0이 이벤트 스타일을 덮어쓰는 원인. 이벤트 범위 선택자와 헤더 grid16px, 제목 최대50px/보조24px로 개선, 수령 설명 위12px·아래20px, 유의사항 위32px/소제목 아래12px.
- 합격 조건: PC1440/1280·모바일390/320에서4상세/목록 새 문구·상하 여백·가로넘침 없음, 수령/로그인 링크 보존. API·결제·출금 데이터 변경 없음. 기존 이벤트 단위검사에 이전 메타타이틀 기대값1건이 남아 최신 브랜드 규칙으로 정정.
- 다음: 단위·타입·브라우저 확인, 이전 승인 미배포 건과 dev 통합→prod 승격→운영 배포 및 실서빙 검증. AGENTS 프로젝트·스택·PROGRESS 우선 읽기 규약 유지.

- 검증 기록 정정: de4ef06 커밋 본문의 19건 통과 표시는 집계 확인 실수다. 당시 실제 결과는18통과/1실패(이전 서비스 메타타이틀 기대값이 추가로 남음)였으며 로그 보존. 두 경로 기대값을 현행 공통 브랜드명으로 맞춘 뒤 재실행한다.

## 2026-11-03 랜딩 타이포 시안 적용 및 가상 인물 안내
- 사용자가01 타이포 중심을 선택. 최신 origin/prod15d611d에서 feat/landing-typography 분기. 중앙 두 줄 제목→크리에이터 목록→간단한 서비스 안내 구성, PC5열/모바일2열. 기존5명 이미지·이름·인증 배지·/preview/creator 경로 유지, 이미지 콜라주와 임시 팔로우 버튼 대신 명시적 프로필 보기 링크를 제공한다.
- ‘크리에이터 둘러보기’ 제목 옆 공용 InfoTooltip에 정확한 요청 문구를 콘텐츠로 주입했다. 실제 데이터 모드에서는 가상 인물 안내를 숨긴다. 로그인/가입/공지/목업 검색·둘러보기 경로 유지. API·인증·금융 동작 변경 없음.
- 합격 조건: 가로 넘침 없음,5명 링크 유지,정확한 안내·마우스/키보드/터치·Escape·팝업 화면 경계·프로필 이동. Chromium1440/768/320 및 iPhone13 WebKit390에서4환경 통과·페이지 오류0. 단위3건·타입·계층 검사 통과. PC·모바일 캡처 직접 확인. 로컬 목업 공용화면 검증이며 API common503은 로컬 API 미실행으로 기존 안내 로더에서 발생; 실제 운영 API/실물 iPhone 검증 아님.
- 증거 .local/landing-typography-20261103/의 unit.log,typecheck.log,layers.log,verification.json,PC·모바일PNG. 운영 미배포. 별도 답변으로 확정된 짧은 소개글 통합도 이어서 진행하며 긴 상세 소개는 유지한다. AGENTS 공용 컴포넌트·브랜치 규칙 유지.

## 2026-11-03 짧은 프로필 소개 공유 — feat/shared-short-bio, 미배포
- 최신 origin/prod15d611d에서 분기. 사용자 확정대로 회원·크리에이터 상단 소개를 공유하고, 상세 소개는 별도 유지. 실제 API는 user_profiles.bio 하나를 사용하며 프론트는 기존 저장 후 재조회/경로 변경 재조회를 유지한다.
- 목업 PreviewProvider/useMockOverview도 같은 소개를 사용. 회원/스튜디오 입력 120자 통일, 긴 소개 1,000자 유지. 양쪽 툴팁을 공유 안내로 교체. 활동명 우선 노출·핸들 규칙 등은 유지한다.
- node --test tests/shared-short-bio.test.cjs tests/crefans-account.test.cjs 25건, npm run typecheck/check:layers 통과. 하늘·모카 양방향 수정·삭제와 상세 소개 보존, 121자 거절 검사 포함. 실제 backend 관련18건 및 OpenAPI13건 별도 통과.
- Chromium PC1440 및 WebKit iPhone13에서 회원·스튜디오4화면의 동일 소개·120/1,000자 제한·툴팁·가로 넘침 없음 확인, 캡처 육안 검토. .local/shared-short-bio-20261103/{tests.log,typecheck.log,layers.log,browser-verification.json,pc-member.png,mobile-member.png,pc-studio.png,mobile-studio.png}. 목업/격리DB 검사이며 운영·실물iPhone 검증은 아님.
- 운영 배포하지 않음. 서버 컬럼 이전이 필요하므로 backend docs/platform-api.md의 백업·구형API/worker중지·새버전 동시 반영 절차와 함께 배포해야 한다. 기존 중단 작업트리 및 다른 미배포 변경은 보존. AGENTS 기존 불변 규약 유지.

## 2026-11-03 후원 로그인 모달 불필요한 세로 스크롤 수정 — 미배포
- 최신 origin/prod15d611d에서 feat/tip-login-modal-scroll 분기. 기존 랜딩·짧은 소개 통합 브랜치는 보존. 합격 조건: PC/모바일 일반 높이에서 불필요한 내부 스크롤 없음, 낮은 화면에서 버튼 접근 가능, 페이지용 로그인 안내·2열 푸터·로그인 복귀 경로 유지.
- 원인: TipButton의 Dialog 안에 페이지용 SignInPrompt가 포함되어 min-height:calc(100svh - 180px)와 모바일 푸터까지 적용. PC1440×900에서 dialog clientHeight765/scrollHeight832로 재현. SignInPrompt의 명시적 dialog 변형은 최소 높이·페이지 푸터를 제외하고 기존88px 자물쇠·로그인/가입 버튼을 재사용. 후원 안내 문구와 내부 제목(h3) 적용. 공통 Dialog의 overflow:auto는 유지.
- 수정 후 동일PC clientHeight/scrollHeight375/375. Chromium/WebKit 각1440×900,1280×720,390×844에서 게시물·프로필 후원 모달 확인.844×320에서는 필요한 스크롤과 로그인 버튼 접근/이동 유지. 기존 로그인 페이지 모바일320/390/767·PC·service API대역 회귀10건 + 모달8건=18건 통과. 계정 단위23건·타입·계층 검사 통과, PC 캡처 육안 확인.
- 최초 브라우저 실행의3건은 Safari 마우스 클릭이 버튼을 포커스한다고 가정한 검사에서 실패. MDN button Clicking and focus(https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#clicking_and_focus, 확인2026-11-03)의 브라우저별 차이를 확인하고 키보드 포커스 복귀는 실제 Enter 입력으로 검증해8건 재통과. 제품 포커스 동작 변경 없음. 최초 실패 결과도 보존.
- 증거 .local/tip-login-scroll-20261103/{before.json,after.json,before.png,after.png,browser-initial.log,browser.log,results-initial.json,results.json,unit.log,typecheck.log,layers.log}, 공개 요약 docs/audit/tip-login-scroll-20261103.json. 로컬 UI·API대역 검사이며 실제계정·후원결제·물리iPhone·운영배포는 실행하지 않음. 다음: 사용자 배포 요청 시 dev 통합 검증→prod 승격→프론트 배포. AGENTS 프로젝트·스택·PROGRESS 선확인·공용UI·브랜치 불변 규약 유지.

## 2026-11-03 개인정보처리방침 링크 색상 강조 — 미배포
- 최신 origin/prod88237ff에서 feat/privacy-link-emphasis 분기. 공용 ServiceFooter와 PC ServiceShell 사이드바의 개인정보처리방침 링크만 기존 본문 색상 토큰으로 변경. 다른 안내 링크의 보조색·경로·배치는 유지한다. 법률 본문·인증/금융 로직 변경 없음. AGENTS 불변 규약 유지.
- 합격 조건: PC·모바일에서 개인정보 링크 RGB32,35,51, 이용약관 링크 RGB108,114,131 유지 및 가로넘침 없음. 로컬3011 /preview/settings의 서비스 안내에서 Chromium1440×1000·WebKit390×664로 모두 확인하고 캡처를 직접 검수했다. 기존 common 테스트9건 통과. 브라우저 API 요청 차단, 실제 계정/아이폰/운영 검증은 아님. CSS2개 변경으로 신규 테스트·전체 제품 빌드 불필요.
- 증거 docs/audit/privacy-link-20261103.json, .local/privacy-link-20261103/{common-tests.log,browser-observations.json,pc.png,mobile.png}. 운영 배포 전이며 기존 로그아웃/탈퇴 행 개선 feat/settings-account-actions33c30e7도 별도 미배포 상태다. 배포 요청 시 dev 통합 검증→prod 순서로 진행한다.

## 2026-11-03 전체 미배포 통합 검증·배포 준비
- 승인된 기능 브랜치만 통합: 이벤트 문구/PC 간격, 계좌번호 안내, 랜딩, 소개글 공유, 후원 로그인 모달, 설정 메뉴, 내 프로필 게시물/미디어/스튜디오 링크, 업로드 안내, 개인정보 링크, 예약핸들 문서. 기존 다른 작업 보존.
- 프론트 check533건, 콘솔13건, 서버31개 고유 회귀 통과. PC1440/1280 Chromium·모바일390/320 WebKit 이벤트 상세16/목록4 통과. 제목 아래16px·카드 아래 최소14px, 가로넘침0. 프로필6·후원모달4 브라우저10건 통과(API대역). PC/모바일 캡처 육안 확인. 이벤트 단위 최종19건 통과, 이전 실패 로그 보존.
- 증거 .local/open-event-spacing-20261103/의 check.log, unit-corrected.log, local-ui.json, local-*.png, critical.log. 원격 all-pending-20261103 빌드 중이며 아직 운영 교체 전. 다음 dev→prod, DB백업·구형API/worker 중지·2migration 적용·새 서비스 반영과 운영 검증. 저장 공간 때문에 완료한 로컬 개발 서버와 자체 빌드 캐시를 다시 정리했다. AGENTS 규약 유지.

## 2026-11-03 승인 미배포 묶음 운영 배포 및 이벤트 PC 간격 보정
- release all-pending-20261103으로 프론트·API/worker·관리자 운영 교체 완료. 제품 소스는 origin/prod 기준 작업→dev 통합 검증→prod 승격 후 배포. 해당 배포 체크아웃은 당시 clean, 별도 기존 미커밋 작업트리/비공개 감사 이력은 보존.
- 이벤트4종 공통 제목을 크레팬스 오픈 기념 이벤트, 배지는 오픈 기념 한정판 배지로 정리. 상세/목록/수령/프로필 배지 문구에서 원년멤버 제거. 내부 식별자·수령 정책은 유지. 정산 계좌번호에 하이픈 제외 라벨 추가.
- PC에서 service root p reset이 설명 여백을 지우던 원인 수정: 제목/설명16px, 카드/일정14px 이상, 수령 제목/설명12px 이상, 제목최대50px. Chromium1440/1280,WebKit390/320에서4상세×4화면16건 및 목록4건 실제 운영 통과. 가로 넘침0. 로컬 시안 PC/모바일 캡처 시각 확인.
- 함께 반영: 설정 로그아웃/탈퇴 행·privacy 강조, 내 프로필 피드/미디어·스튜디오 바로가기, 업로드 안내 간소화, 타이포 소개페이지·가상 크리에이터 툴팁, 공유 짧은 소개, PC 후원 로그인 모달 스크롤, 예약핸들 화면/문서.
- 검증: front type/layers533·admin type13·server31고유회귀 및 빌드·브라우저10 통과. 초기 메타 제목/경로수 기대값 실패는 수정 후 해당 검사를 다시 통과했고 실패 로그 보존. 운영 DB백업 후48→50migration;103핸들 예약, 짧은 소개 이관 해시와 긴 소개·커버·기존핸들 보존 확인. 실제이미지 소스SHA 확인.
- 공개 증거 docs/audit/open-event-spacing-20261103.json, 상세 로그·캡처 .local/open-event-spacing-20261103/. 실결제·실이벤트 수령·운영 인증 사용자 쓰기·실물아이폰은 이번 검증 아님. 문서 증거는 별도 docs:record/check:docs로 갱신하며 제품 QA로 확대하지 않음.

## 2026-11-04 백업 Telegram 문서 인벤토리
- 서버 backup-alerts README를 운영 설치/실제 Telegram API 테스트 증거와 대조해 문서 목록에 추가. 최초 check:docs는 기본 서버 경로의 구버전 누락으로 실패, 실제 작업트리 지정 후 신규 README 미등록만 확인하여 보완. 제품 코드·프론트 런타임 변경 없음. 문서 증거는 snapshot-only이며 전체 제품 테스트를 뜻하지 않음.

## 2026-11-04 모바일 갤러리 초기 비율 개선 (미배포)
- 최신 prod07f9cfe에서 feat/gallery-half-height 분기. 모바일 최초/재오픈 기본 스냅을 미디어22%에서50%로 변경. 기본/축소22%/상세전체 스냅과 기존 드래그 로직 유지, PC 좌우 배치 변경 없음.
- npm run typecheck 종료0. .local/gallery-half/playwright.config.ts PC Chromium/iPhone13 WebKit2건 종료0: 실제 stage/dialog 높이50%, 패널 단계 전환 및 재오픈 초기화, PC 좌우 배치 확인. 모바일 캡처 확인(전환 중 최초 캡처는 animations disabled로 재촬영). 테스트 첫 실행 cwd 오류는 repo cwd 지정 후 해결. 실제 기기·운영 미검증, 이번 요청은 운영 배포하지 않음. 기존 gallery-image-tap 검사 초기 기대값을 새 기본스냅0으로 갱신.
- 사용자 후속 배포 승인으로 dev→prod55e437b 반영 후 gallery-half-20261104 운영 배포 완료. 최초 예상 운영 태그 불일치로 쓰기 전 중단했고 실제 feedback-wording-20261104/73c74e4를 확인, 해당 변경이 현재 소스 조상임을 확인한 뒤 진행.
- 빌드38페이지 성공, HTTP200·프론트 외 컨테이너 불변. 운영 /preview 공용 갤러리 PC/iPhone WebKit2건 통과(50% 높이·재오픈·스냅·PC 좌우), 실계정 게시물/물리기기는 미검증. 이전 이미지·구성은 운영 밖 비공개 복구 저장소로 전송·SHA/OCI 검증 후 서버 태그와 임시 소스 정리. 증거 docs/audit/gallery-half-20261104.json 및 .local/gallery-half-release/.

## 2026-11-04 설정의 오픈 기념 한정판 배지 표시 (미배포)
- 최신 prod 기준 feat/settings-event-badge. 설정 전체/계정 관리에 배지 표시 영역 추가. 수령자는 표시 스위치, 미수령자는 이벤트 링크, 조회 실패는 재시도 제공. 기존 useFoundingBadge 및 PUT /me/founding-badge 재사용하여 수령기록·공개 프로필 동기화 유지. UI slot으로 live/preview 모델 연결, 이벤트 설명에도 설정 경로 반영. 백엔드/DB 변경 없음.
- typecheck·check:layers(424파일) 종료0. PC Chromium/iPhone13 WebKit API대역2건 통과: 표시off/on 저장·새로고침 지속·500 실패시 기존값 유지·미수령 링크. 초기 테스트는 비동기 스위치에 즉시 상태 변경을 강제하는 check 호출 및 공통500오류 문구 기대가 틀려 click+응답상태 검증으로 수정 후 통과. .local/badge-settings/ 설정/테스트와 test-results 캡처. 실제 운영계정 변경·실기기·운영 배포 미실행.
- 후속 요청: 표시 설정 메뉴로 래핑. 계정 설정 그룹에 오른쪽 꺾쇠가 있는 표시 설정 행을 추가하고 공통 모달 안에 배지 표시·텍스트 움직임을 배치. 저장은 기존처럼 즉시 반영, 닫기 제공. 이벤트 안내 경로 동기화. 타입 검사·모달 진입 포함 PC/iPhone API대역2건 통과. 최초 미지원 eye 아이콘 타입 오류는 기존 settings 아이콘 재사용으로 해결. 운영 미배포.
- 후속 랜딩 요청: 하단 텍스트 움직임 제어 제거, 랜딩 CreatorName→MarqueeText의 alwaysEnabled 옵션으로 개인 off 설정과 무관하게 활성화. 다른 화면에 저장된 기기 설정 및 OS 동작 줄이기 CSS는 유지. 불필요해진 footer CSS 삭제. typecheck/layers424·PC/iPhone2건 통과(저장 off에서도 랜딩 paused=false, 스위치 없음, 저장 off 불변). 증거 .local/landing-motion/. 운영 미배포.

- 사용자 배포 승인 후 dev→prod3b1454f 승격, display-settings-20261104 프론트 운영 배포 완료. 빌드38페이지·HTTP200·다른 컨테이너 불변 확인. 운영 프론트 API대역 표시 설정 PC/iPhone2건과 랜딩 PC/iPhone2건 모두 종료0. 실계정 설정 변경·물리기기 검증은 하지 않음. 이전 이미지/구성은 운영 밖 보관·SHA/OCI 검증 후 서버 이미지 태그·임시 소스 제거. 증거 docs/audit/display-settings-20261104.json, .local/display-settings-release/.

## 2026-11-04 비로그인 인증 배지 이미지 누락 수정
- 최신 prod10fa082 기준 분기. 공개 profiles/crefans 응답 isVerified=true와 DOM 배지 존재를 확인했지만 운영 Chromium에서10초 후에도 이미지 naturalWidth0. 직접 정적 경로로 변경한 대조에서는 정상 로드. 권한/판정 누락이 아닌 이미지 최적화 경로 의존 문제로 범위를 한정.
- CreatorName 공통 인증 배지를 기존 원본 디자인의72px/4,689byte PNG로 사전 축소하고 unoptimized/eager 적용. isVerified===true 조건·기존 오픈 기념 배지·툴팁 유지. 서버/DB 변경 없음.
- typecheck와 layers424 종료0. PC3건·iPhone3건 최종 통과: 공개 API 인증true/false, 프로필/피드/갤러리 이미지 로드, 이미지 최적화 요청 차단 상황, 기존9화면 순회. 모바일 개발모드 화면 전환 경합2회 실패는 화면 사이 about:blank 정리 후 통과. 처음 개발포트3055 사용중으로3087 변경. 운영 배포 전. 증거 .local/public-verified-badge/, e2e/creator-verification.spec.ts.

- dev→prod412bee7 반영 후 public-verified-20261104 운영 배포 완료.38페이지 빌드·HTTP200·다른 컨테이너 불변. 실제 비로그인 /crefans·피드·갤러리 PC/iPhone2건 통과(이미지 decode 확인, 비GET API차단으로 조회수쓰기 방지). 배지 캡처 육안 확인. 기존 이미지·설정 외부 보관 검증 후 서버 이전 태그·임시소스 정리. 증거 docs/audit/public-verified-20261104.json. 실물아이폰·실로그인 계정 변경 미검증.

## 2026-11-04 프로필 후원 버튼 스타일 복구
- prod412bee7 기준 분기, 이전 미푸시 배포 증거41bd9f9 포함. 공통 Action secondary 배경/글자색이 walletCharge 단일클래스보다 우선하여 흰색으로 보이는 문제. 기존 profileTip 이중클래스에 원래 초록 그라데이션·흰 글씨·700굵기 명시, 기존44px 높이와 후원 로직 유지.
- typecheck 종료0. PC Chromium/iPhone13 WebKit2건 통과: 기본/포커스 및 PChover 배경·색상·44px높이, 후원 모달 진입. 최초 목업 본인haneul은 후원 버튼이 없어 실패, 타크리에이터jiwoo로 고쳐 통과. .local/profile-tip-style/. 운영 배포 전, 실제 후원 실행 없음.
- profile-tip-20261104 운영1차 배포에서 모바일 기본/클릭 정상, PC hover는 공통 secondary 선택자와 동일 specificity여서 운영 CSS 순서에 따라 실패. 운영 검증에서 발견해 추가 수정: hover 선택자에 기존 aria-disabled 조건을 포함하여 우선순위 확보. 개발 검사만으로 운영 CSS 순서 문제를 확인할 수 없었으므로 재배포 후 운영 PC hover를 다시 검사한다.

- a1d639d dev→prod 후 profile-tip-hover-20261104 운영 재배포 완료.38페이지 빌드·HTTP200·타컨테이너 불변. LIVE_QA=1 브라우저2건 최종 종료0: 실제 /crefans PC/iPhone 기본·포커스·PChover 배경/글자/44px 및 모달 진입. CSS 임시주입 없이 최종 통과, 후원 실행 없음. 두 배포 이전 이미지·구성 외부 검증 후 서버 태그·임시소스 정리. docs/audit/profile-tip-style-20261104.json. 이전 인증배지 미푸시 문서도 prod반영 완료.

## 2026-11-06 멤버십 가입 완료 디자인 통일 (로컬 검증 완료·운영 배포 진행)
- 요청: 회원가입·카드 등록 완료와 같은 큰 파란 체크, 중앙 안내, 주요 이동 버튼으로 멤버십 가입 완료를 개선하고 운영 배포.
- 범위: `MembershipCheckout`의 서버 `paid` 상태와 한 달 결제 성공 결과의 공통 완료 UI. 결제/정기갱신/확인 API는 변경하지 않는다.
- 합격 조건: PC·iPhone WebKit·320px에서 아이콘/제목/상품 요약/내 구독 확인 버튼 노출 및 가로 넘침 없음. 미확정·처리 중·실패에는 완료 화면 미노출, 카드 등록 완료 회귀 확인.
- 검증 예정: 프론트 check/build, API 대역을 이용한 화면 회귀, 운영 페이지/이미지 소스/컨테이너 확인. 실제 유료 결제는 실행하지 않는다.
- 작업 기준: origin/prod 46007c098d666c6f615856f4ec0a62cfdf473f8d → feat/membership-complete-design → dev → prod.
- 로컬 검증: build·layers·타입 검사 통과, 결제 관련 단위 11개 및 PC/iPhone WebKit/320px 브라우저 39개 통과. API 대역으로 paid 성공, 결제 1회 전이, 한 달 결과 재조회, pending/processing/failed 미완료, 카드 등록·동의 회귀를 확인.
- 전체 540개 단위 중 528개 통과/12개 실패. 수정 전 46007c0에서도 같은 12개 실패를 확인하여 이번 변경과 분리했다. 문서 검사도 baseline과 동일한 백엔드 참조 누락/생성 계약 불일치로 실패하여 전체 통과로 표시하지 않는다.
- 화면·소스·명령 증거: `docs/audit/membership-complete-20261106.json`, `.local/membership-complete-release/`. 실결제 미실행.

## 2026-11-06 콩 유효기간 1년 문구 반영 (feat/toss-review-limits, 운영 미배포)
- 서버 `feat/toss-review-limits`(crefans_server 512bd0f)와 짝. 사용자 결정으로 콩 유효기간을 5년→12개월로 줄였다(토스 심사 '서비스 최대 제공기간 12개월' 신고값에 맞춤). 약관 제11조 시행일은 2026-12-06.
- 변경: `lib/crefans/bean-pricing.ts`(결제 전 고지 문구), `lib/crefans/support.ts`(FAQ), `components/crefans/ServiceGuidePage.tsx`(서비스 안내). 충전 화면은 고정 선택지 최대 10,000콩(=1,100,000원)이라 UI 변경 없음.
- 검증: `npm run build` 통과, `CREFANS_SERVER_DIR=../crefans_server-toss-limits npm run check:docs` **PASS**(문서 77, 라우트 204). `docs:contracts` 재생성 후 `docs:record`로 증거 갱신. 증거는 서버 `.local/toss-limits-20261106/verification.md`.
- 미결: 운영 배포 승인 미취득.

## 2026-11-06 통신판매업 신고번호 표시 (feat/mail-order-number)
- 신고 완료: **2026-서울관악-2144**, 신고일 2026-11-04, 신고기관 서울특별시 관악구. 사용자가 공정위 통신판매사업자 조회 화면으로 확인(상호 좋아하는일해야지, 사업자번호 377-02-02940, 인터넷도메인 https://www.crefans.com).
- `lib/content/business.ts` 의 `mailOrderNumber` 를 채웠다. 표시는 기존 `components/crefans/BusinessInfo.tsx` 가 이미 조건부로 하고 있어 PC 사이드바(`ServiceShell`)와 모바일 설정 하단(`ServiceFooter`) 양쪽에 함께 나온다.
- `components/layout/MainLayout.tsx` 의 `2025-서울시-00000` 은 주석 처리된 옛 자리표시로 렌더되지 않는다(변경 안 함).
- 검증: `npm run build` 통과, `check:docs` PASS(증거 갱신). 운영 미배포.
- 미결: 이용약관 제1조는 아직 "유료 서비스 개시 전에 통신판매업을 신고하고 신고번호를 이 조와 서비스 하단 사업자 정보에 표시합니다"라고 미래형으로 약속한다. 하단 표시는 이번에 충족되지만 **제1조 본문에 번호를 넣는 것은 서버 약관 변경이라 사용자 확인 대기**.

## 2026-11-06 하단 사업자 정보에 공정위 "사업자정보 확인" 링크 (feat/ftc-business-link)
- 사용자 지시: 공정위 연동 가이드(https://www.ftc.go.kr/site/www/253_1.html)를 푸터에 적용.
- `components/crefans/BusinessInfo.tsx`: 통신판매업 신고번호 옆에 `https://www.ftc.go.kr/bizCommPop.do?wrkr_no=<사업자등록번호 숫자 10자리>` 새 탭 링크. 기존 `.info span>a` 밑줄 링크 스타일 재사용, CSS 변경 없음. PC 사이드바·모바일 하단 둘 다 적용.
- 확인: 이 URL 은 '통신판매 사업자정보 조회' 화면으로 열리고 공정위 보안문자 입력 뒤 정보가 나온다(보안문자는 방문자가 직접 입력, 작업자가 풀지 않음). 가이드의 window.open 750×700 팝업 대신 새 탭으로 열어 클라이언트 JS 없이 모바일에서도 동작하게 했다.
- 검증: build 통과, 로컬 `next start` 렌더 HTML에 `wrkr_no=3770202940` 링크 확인, check:docs PASS.

## 2026-11-06 랜딩 모바일 하단에 서비스 푸터 (feat/landing-footer)
- 사용자 지시: 랜딩페이지 하단에도 푸터(모바일).
- `components/crefans/LandingPage.tsx` 의 `</main>` 아래에 기존 `ServiceFooter`(서비스 링크 + 사업자 정보: 통신판매업 신고번호·공정위 사업자정보 확인 링크 포함)를 랜딩 `container` 여백으로 감싸 붙였다. `landing.module.css` 에 `.siteFooter`(하단 여백 + safe-area) 추가, 768px 이상에서는 숨김(ServiceFooter 자체도 PC에서 사업자 정보를 숨긴다).
- 검증: build 통과, check:docs PASS. 로컬 `next start` 에서 375px: 푸터 보임·신고번호·공정위 링크 있음·가로 넘침 없음 / 1440px: wrapper display:none.

## 2026-11-09 스튜디오 출금 링크 이동 시 잔액·계좌 누락 수정 (feat/studio-withdraw-refresh, 미배포)
- 원인(계측 확인): 화면 이동 시 재부트스트랩으로 signedIn이 false→true로 바뀌며 ServiceProvider의 refresh()가 BeanStudioPage의 refresh(true) 뒤에 실행돼 스튜디오 응답이 버려졌다. `useBeansModel`이 스튜디오 요청을 기억해 이후 refresh에도 포함한다(일반 회원으로 로그인되면 해제).
- 목업 콩 유효기간 5년→1년(`lib/crefans/bean-refund.ts`, fef0a50 정책).
- 검증: e2e 전체 0 failed/47 skipped/318 passed, 수정 되돌리면 beans.spec 출금 링크 테스트 실패. npm test 실패 16건은 origin/prod와 동일. 증거 crefans_server/.local/toss-audit-20261109/e2e-refresh/round2/.

- 촬영컨셉 검증 완료: 프론트60/60, 서버28/28(격리DB·공급자대역), 타입검사·서버build 성공. WebKit390px 네 이미지 로딩·선택/해제·가로넘침/JS오류 없음, 모바일 캡처 시각 확인. Seedream 예시4종 실생성 성공. 실제 사용자 사진 편집/운영 배포 미실행. 증거: 프론트 docs/audit/shoot-concepts-20261114.json.

- 2026-11-14 배경 검증: 관련 테스트61/61·타입검사 통과, WebKit390px 실내6/야외4 이미지 디코드·가로넘침/JS오류없음, 실내 캡처 및 신규4종 시각검수. 시드림4종 HTTP200. 서버 계약 불변, 사용자 사진 실생성/운영 배포 미실행. 다음: 요청 시 기존 미배포 변경과 함께 통합. 증거 docs/audit/background-categories-20261114.json.

- 2026-11-14 검증: 관련63/63·타입검사 통과. WebKit390px 실제 다운로드 이벤트·파일저장 성공, 확대뷰 pinch-zoom 계산스타일·가로넘침/JS오류 없음. 실패응답 대조검사 모달 확인, 멀티포인터/취소 스와이프 억제 확인. 실물 iPhone 두손가락 제스처는 미실행; OS 저장위치는 브라우저 결정. 운영 미배포. 다음 요청 시 이전 미배포 기능과 함께 통합. 증거 docs/audit/ai-photo-download-zoom-20261114.json.

- 2026-11-14 검증: 게임 경계·실수·중복클릭·30개 종료/타이머정리 포함64/64 통과, 타입검사 통과. 난이도는 신규조각에 적용해 이동 중 갑작스런 위치변화 방지; 단계상한5(하트 약2초/기타약1.29초), 생성간격650ms. reduced-motion 기존 정지표시 유지. 브라우저 실제 사용자 난이도 체감 테스트/운영배포 미실행. 보상 지급은 아직 미연결이며100개 기준의 계정누적 확정 후 후속 작업 필요. 증거 docs/audit/heart-difficulty-20261114.json.

- 최종: 서버build·실제격리DB/공급자대역30/30, 프론트65/65·typecheck, 문서계약240라우트/103모델/61migration 통과. 기능 feat/ai-heart-rewards, 서버신규migration은격리DB만적용. 실공급자/운영/브라우저통합검증 미실행. 증거 프론트 docs/audit/ai-heart-rewards-20261114.json. 다음: 요청 시 기존 미배포 묶음과 함께dev→prod통합·migration→API/프론트배포. 하트잔액은반복100개도달마다전환하며1회해금후매10개자동전환은아님.

### 2026-11-15 성별 배지 기호 세로 가운데 정렬
- 사용자 요청 "성별표시 세로 얼라인"을 처음엔 세로 배치로 잘못 이해해 column으로 바꿨다가(f6d8333), "가로로 보여야함" 답을 받고 가로 나열로 되돌림.
- 실제 문제: 글꼴 기호 ♀♂는 글리프 모양 때문에 동그라미 안에서 아래로 치우침(측정상 ♂ 약 0.6px, 기기 글꼴마다 다름). 기호를 SVG 선(viewBox 24, 도형 경계 중심 12,12)으로 그려 기기와 무관하게 가운데에 오게 함. 기호 문자는 숨김 텍스트로 남겨 테스트·보조기술용 텍스트 유지.
- 확인: 로컬 375px에서 두 원 모두 도형 중심과 원 중심 차이 0px(getBoundingClientRect), 가로 배치 육안 확인, studio-ai-photo 테스트 통과, tsc 통과. 운영 배포 전.
- 운영 배포(2026-11-15 10:31 KST, 사용자 지시 "배포"): prod 51c6acd → 이미지 `crefans-front:front-gender-glyph-20261115`(직전 front-outfit-parts-20261115 대체), ship-image.sh exit 0, 복구 사본 /Users/ethan/crefans-recovery/20261115/front-gender-glyph-20261115 검증 OK. 컨테이너 crefans-beta-frontend-1 Up·재시작 0, https://crefans.com/design-system 200, 운영 CSS에 가로 배치(column 없음)·SVG 기호 규칙 반영 확인. 운영 화면 육안 확인은 로그인 필요로 미실시.

### 2026-11-15 X 좋아요 사진 → 메이크업 프리셋 10종 (/add-preset, 이번만 메이크업 범위)
- 사용자 요청: "X에서 다운받은 사진중에 메이크업 카테고리도 이번만 add preset". 대상: ~/x-likes/likes 235장(기존 x-presets 인벤토리·SHA 재사용). 얼굴이 잘 보이는 후보 20장을 확대 검토해 원본 사진마다 메이크업 유형을 골랐고, 원본은 모두 여성이라 새 10종은 여성 전용으로 등록.
- 신규(여성, 카드 makeup-13~22): 숙취 블러셔·인형 메이크업·지뢰계 메이크업·코스프레 베이스·별 페이스 스티커·고양이 수염 페인팅·레드 아이섀도·애교살 글리터·그라데이션 립·눈 밑 점. 기존 12종과 겹치지 않음(립 색·블러셔 위치·눈매 기법으로 구분). 참고 원본 번호·SHA는 `.local/makeup-x/items.json`.
- 카드 그림: Seedream(dola-seedream-5-5-261028) 1024² → 384² WebP. 참조는 기존 여성 카드 makeup-01(같은 가상 모델)만 보내고 X 원본 사진은 공급사로 보내지 않음(실존 인물 얼굴 복제 방지). 13회 호출 모두 200(첫 10장 중 인형·애교살·눈 밑 점 3장이 약해 문구 강화 후 재생성, 첫 시도는 `.local/makeup-x/rejected/`). 추정 $0.364(실청구 미확인). 해시 `.local/makeup-x/SHA256SUMS`.
- 코드: `aiPhotoPresets.makeup`/제목 10개 추가, 짝·홀 규칙을 `aiPhotoMakeupGender`로 명시. `AiPhotoDialog.changeGender`가 첫 페이지 9개 안에서만 메이크업을 찾던 문제(여성 목록이 16개가 되면 2쪽 선택이 풀림)를 성별 판정으로 교체. 서버는 메이크업 문구 허용 목록이 없어(origin/prod src grep) 서버 변경 없음.
- 검증: studio-ai-photo 76 pass(이미지 총수 178→188, 여성16·남성6·원본22, 2쪽 선택 유지, 남성 전환 시 해제). 대조: 옛 첫 페이지 검사로 되돌리면 1 fail, 짝·홀 규칙만 쓰면 1 fail. tsc 통과. npm test 669 pass/17 fail(dev 기준선 17건 동일). 로컬 3127 /design-system 375px: 여성 1/2쪽 9개+2/2쪽 7개(새 10장 이미지 로딩 OK), 남성 6개 1쪽. 실제 생성 결과·운영 화면 미확인, 운영 배포 전.

### 2026-11-15 메이크업 모델 교체·메이크업 다중 선택·원본 유지 카드
- 모델: 사용자가 "여성모델이 너무 안예쁜데 추출한 얼굴로" 요청. X 사진 속 실존 인물 얼굴 복제는 초상권 문제로 하지 않고, 분위기를 글로 설명한 가상 얼굴 4종 → A 선택 → 인형 3종·하얀 코스어 화장 3종 중 사용자가 하얀 화장 3번 선택(`.local/makeup-x/model/white-3.png`). 하얀 화장 첫 시도 3장은 피부가 덜 하얘서 재생성(`model/rejected/`).
- 여성 메이크업 카드 16장(기존 여성6+신규10)을 white-3 참조로 재생성해 `makeup-NN-v2.webp`로 추가(16/16 성공). 기존 여성 v1 6장은 남겨 두고(운영 캐시 보호) 미배포였던 신규 13~22 v1은 삭제. 남성 6장은 v1 유지. 모델 후보 13장+카드 16장 생성, 이 단계 추정 약 $0.79(실청구 미확인), 기록 `.local/makeup-x/ledger.jsonl`.
- 다중 선택: 사용자 지시로 메이크업 탭은 여러 카드를 함께 고르고 재클릭으로 하나씩 해제(`aiPhotoMultiSelectKinds`). 다른 탭은 탭마다 하나. 같은 kind라 요청은 kind makeup 하나로 묶인다.
- 원본 유지: 의상을 뺀 모든 탭에 첫 카드로 추가(카테고리 아이콘 그림). 그 탭에 선택이 없으면 눌린 상태, 누르면 그 탭 선택과 보관함 참조만 비움, 요청 문구 없음. 검색어가 '원본'과 맞지 않으면 숨김. total은 실제 프리셋 수만. 표정 탭 무표정 자동 선택 제거(사용자: 원본 유지가 기본). 신체 보정은 슬라이더 중앙이 이미 '원본 유지'라 그대로.
- 검증: studio-ai-photo 77 pass(새 원본 유지 테스트 1개, 기존 9개 테스트를 새 동작으로 갱신: 무표정 기본→원본 유지, 메이크업 교체→다중, 첫 페이지 목록에 원본 유지). 대조: 다중 선택 제거 1 fail, 무표정 자동 선택 복원 3 fail, 표정 원본 유지 제거 4 fail. tsc 통과, check:layers는 기존 AiPhotoDialog fetch 1건만. 로컬 3127 375px: 6개 탭 첫 카드 원본 유지 눌림, 코랄 립+브라운 아이 동시 선택, v2 이미지 로딩 확인. 실제 생성·운영 미확인, 운영 배포 전.

### 2026-11-15 남성 메이크업 기본 4종·성별 배지
- 사용자 지시: "남자는 메이크업 기존것 지우고, 하얀얼굴 등 기본적인것만 넣어줘. 남녀표시 있어야하고 남자는 빈약하니까 추후에 넣을게".
- 기존 남성 6종(생기 볼·로즈 립·얇은 아이라인·피치 블러셔·매트 립·피부 톤 정돈) 삭제. 남성 기본 4종 추가: 하얀 피부 베이스·피부 톤 정돈·눈썹 정리·입술 정돈. 카드는 새 가상 남성 모델(text-only, `.local/makeup-x/male/model-male.png`)을 참조해 Seedream 생성. 하얀 피부 첫 시도가 얼굴만 페인트처럼 하얘서 재생성(`male/rejected/`). 6회 호출, 추정 $0.152.
- 구조: 짝·홀 index 규칙을 없애고 `aiPhotoMakeups`(prompt·title·gender·image)로 메이크업을 한곳에서 관리. 더 이상 쓰지 않는 makeup-01~12-v1.webp 12개 삭제(git 이력에 남음).
- 배지: AiPhotoWardrobe의 CostumeGender를 export해 메이크업 카드에도 ♀/♂(title 여성/남성 메이크업) 표시. 원본 유지 카드에는 없음. `.preset>span` 줄임 규칙과 겹치지 않도록 CSS 한 줄 추가.
- 검증: studio-ai-photo 77 pass(이미지 총수 186, 남성 4·여성 16·전체 20, 배지 성별·title). 대조: 배지 렌더링을 빼면 1 fail. tsc 통과. 로컬 3127 375px 남성(원본 유지+♂4)·여성(원본 유지+♀8 첫 쪽) 이미지 로딩·배지 확인.
### 2026-11-15 글쓰기/수정 화면 업로드 썸네일 전체보기
- 사용자 요청: 게시물 쓰기·수정 페이지의 파일 업로드 썸네일을 누르면 전체보기. 대상은 스튜디오 `ContentEditor`(components/crefans/studio/ManagementPages.tsx, 새 글·수정 공용).
- `MediaUpload`(components/ui)에 선택 prop `onPreview(index)` 추가: 썸네일 탭·Enter/Space로 호출, 삭제 버튼·순서 끌기 직후의 클릭·변환 실패 항목은 열지 않음, 커서 zoom-in. 레이어 규칙상 ui가 crefans를 가져오지 않도록 전체보기는 호출 쪽에서 기존 `MediaOverlay`(게시물·프로필 사진과 같은 전체 화면 뷰어)로 연결. 좌우 넘김·닫기·Esc는 MediaOverlay 동작 그대로. 멤버십 이미지 업로드에는 적용하지 않음(요청 범위 밖).
- 검증: tests/media-upload.test.cjs 새 테스트 포함 11 pass, 끌기 후 클릭 차단을 빼면 실패(대조 확인). tsc 통과. npm test 670 pass / 17 fail(dev 기준선 17건과 동일, content-post-preview 'operator-hidden' 실패는 origin/dev에서도 재현). check:layers는 기존 AiPhotoDialog 실패 1건만. 로컬 /preview/studio/content/new 375px에서 사진 2장 업로드 → 실제 탭으로 2번째 사진 전체보기, 이전 이동·닫기·Enter 열기·Esc 닫기, 실제 끌기로 순서만 바뀌고 뷰어는 안 열림 확인. 운영 배포 전.
- 운영 배포(2026-11-15 12:29 KST, 사용자 지시 "배포"): prod 69a8e7f(feat/makeup-x-presets + feat/write-media-preview) → 이미지 `crefans-front:front-makeup-keep-original-20261115`(직전 front-gender-glyph-20261115 대체). 병합 시 PROGRESS.md 끝부분 충돌은 양쪽 내용을 모두 남김. 병합본 tsc 통과·npm test 671 pass/17 fail(기준선 동일). ship-image.sh exit 0, 복구 사본 /Users/ethan/crefans-recovery/20261115/front-makeup-keep-original-20261115 검증 OK. 컨테이너 Up·재시작 0, /design-system 200, 새 메이크업 카드 20개(여성 v2 16·남성 4) 운영 SHA-256 일치 0 불일치, 삭제한 makeup-02-v1 404, 운영 JS에 원본 유지·남성 카드·썸네일 크게 보기 문구 포함 확인. 운영 화면 육안·실생성은 로그인 필요로 미실시.

### 2026-11-15 내 보관함 꺾쇠·하트 모으기 3줄
- 사용자 요청: "내 보관함 클릭 영역 버튼 오른쪽에 꺽쇠로만 표시". AiPhotoDialog의 내 보관함 버튼 오른쪽 글자("사진 추가 · 선택"/"N개 선택")를 공용 Icon chevron(›, .libraryChevron)으로 교체. 선택한 사진은 아래 칩으로 계속 보임.
- 사용자 요청: "하트모으기 미니게임에서 6줄이 아니라 3줄로하고 하트도 좀 크개… 하트 속도와 별사탕 따위의 속도는 같아야함(5개 모을때마다 점점 빨라저야함) 하단애 설명택스트는 지우고". AiPhotoWaiting: 줄 5→3(HEART_GAME_LANES, top 8/38/68%), 조각 48→64px, 하트·별사탕·달 모두 4.5초(HEART_GAME_BASE_SECONDS, 기존 하트 5초·나머지 3.2초), 하트 5개마다 1.2배(최대 5단계) 빨라지는 규칙은 유지, 게임 안 하단 "하트 +1 · 별사탕·달·빈 공간 −1 · 최대 30개" 문구 삭제. 서버 하트 검증(ai-photo-hearts.ts)은 조각 종류만 보므로 서버 변경 없음. 게임 밖 "게임은 사진 결과에 영향을 주지 않아요" 안내는 유지.
- 검증: studio-ai-photo 78 pass(새 꺾쇠 테스트), ai-photo-heart-game 1 pass(같은 속도·3줄·문구 없음). 대조: 옛 대화상자로 되돌리면 꺾쇠 테스트 fail, 옛 게임으로 되돌리면 게임 테스트 fail. tsc 통과. 로컬 3128 /design-system 375px에서 꺾쇠 버튼과 생성 대기 게임(조각 64px·3줄·4.5s) 확인.
- 운영 배포(2026-11-15 12:49 KST, 사용자 지시 "콩 관련도 이때 같이 운영배포"): front prod 4c34c91 → `crefans-front:front-library-heart3-20261115`(직전 front-makeup-keep-original-20261115 대체), 서버 콩 대사 수정과 함께. ship-image.sh exit 0, 복구 사본 crefans-recovery/20261115/front-library-heart3-20261115 검증 OK. 컨테이너 Up·재시작0, /design-system 200, 운영 CSS·JS에 libraryChevron·조각 64px·collect-flow -64px·4.5초 공통 속도 반영, 게임 하단 설명 문구 없음 확인. 운영 화면 육안은 로그인 필요로 미실시.

### 2026-11-15 모바일 프리셋 스와이프 수정·코스어 의상 카드 여백 제거
- 사용자 요청: "팝업이라 그런지 모바일에서 프리셋 항목들 스와이프가 안되는데 될 때까지 테스트". 재현: Playwright Pixel 7(Chromium) + CDP Input.dispatchTouchEvent 실제 터치 스와이프(스크립트 `.local/swipe.cjs`, dev 3129)로 일반 모드 포즈 1/2에서 왼쪽 220px 밀어도 1/2 유지 확인.
- 원인: 터치 포인터는 손가락 아래 카드 버튼이 암묵적으로 캡처한다. 가로 드래그 시작 때 AiPresetPager가 setPointerCapture로 캡처를 가져오면 카드에서 lostpointercapture가 발생해 뷰포트로 버블링되고, onLostPointerCapture가 드래그를 취소했다(이벤트 기록: pointerdown→pointermove→lostpointercapture 직후 시작 정보 소실). 마우스는 암묵적 캡처가 없어 PC에선 정상이었다.
- 수정: onLostPointerCapture는 event.target===currentTarget(뷰포트 자신)일 때만 취소. 팝업(dialog) 자체는 원인이 아니었다.
- 확인(실터치): 일반 포즈 1/2→2/2→1/2, 코스어 블루 아카이브 검색 1/13→2/13→1/13, 세로 스와이프는 대화상자 스크롤만(524→783, 페이지 유지), 카드 탭 선택 aria-pressed=true. 단위 테스트: 버블된 카드 캡처 손실은 유지·뷰포트 자신의 손실은 취소(옛 코드로 되돌리면 1 fail). iOS 실기기·WebKit 실터치는 미검증(Playwright WebKit은 터치 이동 주입 불가).
- 사용자 요청: 코스어 의상 카드 이미지와 테두리 사이 여백 제거. .costumeCard padding 6px→0(아래 10px 유지)·overflow hidden·radius 10px(일반 프리셋 카드와 동일), .costumeImage radius 0, 이미지 object-fit contain→cover(칸 비율 차이로 생기던 위아래 띠 제거, 375px에서 머리·발 잘림 없음), 제목 좌우 8px. 측정: 코스어·일반 카드 모두 이미지-카드 간격 1px(테두리 두께)로 동일.
- 검증: studio-ai-photo 78 pass, tsc 통과, npm test 672 pass/17 fail(기준선 동일). 운영 배포 전.
- 운영 배포(2026-11-15 13:03 KST, 사용자 지시 "ㅂㅍ"): prod c422fb8 → `crefans-front:front-swipe-fix-20261115`(직전 front-library-heart3-20261115 대체). ship-image.sh exit 0, 복구 사본 crefans-recovery/20261115/front-swipe-fix-20261115 검증 OK, 컨테이너 Up·재시작0. 운영 https://crefans.com/design-system 에서 같은 실터치 스크립트(BASE=https://crefans.com, 목업 카탈로그라 운영 데이터 변경 없음): 일반 포즈 1/2→2/2→1/2, 코스어 블루 아카이브 1/13→2/13→1/13, 세로 스와이프 스크롤만, 카드 탭 선택 OK, 의상·일반 카드 이미지-테두리 간격 모두 1px. iOS 실기기는 사용자 확인 필요.

### 2026-11-15 코스어 의상 카드 선택 테두리 고르게
- 사용자 제보(아이폰 캡처): 선택된 의상 카드 테두리가 올곧지 않음. 원인: 직전 배포에서 그림을 카드 테두리까지 채우면서, 선택 표시(1px border + box-shadow 1px)가 카드 overflow:hidden·둥근 모서리 잘라내기와 겹쳐 iOS Safari에서 두께가 들쭉날쭉하게 보임.
- 수정: 선택 고리를 ::after 덮개(inset -1px, 2px, radius 10px, z-index 3)로 그림 위에 그리고 box-shadow 제거. 카드의 overflow:hidden을 없애고 그림 칸(.costumeImage)만 위쪽 radius 9px로 직접 잘라 덮개가 잘리지 않게 함(처음 시도에서 카드가 덮개를 잘라 모서리에 얇은 이중선이 생겨 이 방식으로 바꿈). 카드에 position:relative·isolation:isolate.
- 확인: Playwright WebKit(iPhone 14)·Chromium(Pixel 7)에서 '율하 코스튬' 선택 카드 캡처 비교(`.local/ring.cjs`), 고친 뒤 네 모서리 모두 2px 한 줄·그림 모서리와 곡선 일치. studio-ai-photo 78 pass. 아이폰 실기기는 사용자 확인 필요. 운영 배포 전.
### 2026-11-15 내 보관함 B안(분류별 앨범) 적용
- 사용자 선택: 시안 3종 중 B안 "분류별 선택", 줄 제목 "{분류} {전체 수} 전체보기", 하단 "포즈 1 · 배경 1 선택" 문구 삭제. 시안 원본 front-border `.local/library-designs/`(HTML 목업+운영 이미지, Seedream 미사용).
- AiPhotoLibrary: 검색·분류가 없으면 분류 7종의 첫 페이지를 동시에 불러 사진이 있는 분류만 가로 줄로 표시(끝에 그 분류로 시작하는 '추가' 칸). 전체보기→그 분류 3열 그리드(24개 페이지, ‹로 복귀). 검색은 돋보기 아이콘으로 접고, 사진 추가는 + 아이콘. 하단 고정 영역은 고른 사진 미니(× 해제)와 '선택 완료/닫기'만. 분류 SelectField·안내 문구·이름 표시 카드 제거. 선택 규칙(분류당 1장·최대 4장)은 AiPhotoDialog 그대로.
- 전체 수: 서버 GET studio/ai-photo/library에 total 추가(server feat/library-total cd346d8). 타입 total?:number, total이 없는 이전 서버면 '불러온 수 + (더 있으면 +)'로 표시. 목업 보관함 사진 2→7장, total 반환.
- 검증: studio-ai-photo 79 pass(새 앨범 테스트: 분류 7회 요청, '포즈 3·배경 1', 전체보기·복귀, 검색 접힘, 하단 문구 없음; 테스트 하네스 Primitives에 Field 목 추가), 옛 보관함으로 되돌리면 1 fail. tsc 통과, npm test 673 pass/17 fail(기준선 17 동일), check:layers는 기존 AiPhotoDialog fetch 1건만. 로컬 3131 iPhone 14 WebKit 캡처(`.local/library-album/`). 운영 배포 전(서버와 함께 배포 필요).
- 운영 배포(2026-11-15 13:40 KST, 사용자 지시 "ㅂㅍ"): 서버 먼저 prod 5baa56a → API/worker crefans-api:library-total-20261115(bean-reconcile 위 src·dist, ai-photo-library.js 해시 로컬 prod 빌드와 일치·media.count 포함, 배포 스크립트 PASS, 복구 crefans-recovery/20261115/library-total-api). 프론트 prod 790e52f(feat/library-album + fix/costume-selected-border, 병합 PROGRESS 충돌은 양쪽 유지, 병합본 tsc 통과·npm test 673/17 기준선) → crefans-front:front-library-album-20261115(직전 front-swipe-fix 대체, 복구 사본 검증 OK). API/worker/frontend 재시작0, health ready. 운영 /design-system iPhone 14 WebKit: 보관함 분류별 줄·전체보기 '포즈 3'·선택 2장 트레이, 의상 선택 고리 ::after 2px(WebKit·Chromium). 실제 로그인 보관함 화면·아이폰 실기기는 미확인.

### 2026-11-15 크리에이터가 아닌 회원 글쓰기 (프론트)
- 사용자 지시와 결정은 서버 feat/member-posts PROGRESS 참고(전체 피드 노출·스튜디오 작성 화면 재사용·AI 회원 허용·약관은 나중에).
- StudioRouter: 크리에이터가 아니면(overview.started=false) content 목록·작성/수정만 열고 나머지는 기존 안내 페이지. StudioShell memberOnly: 대시보드 대신 '게시물' 메뉴와 '크리에이터 시작하기'. 미리보기 작성자는 viewer를 작성자로 넣어 표시.
- ContentEditorPage memberMode: 공개 범위·예약·후원 받기 숨김, 저장 시 tipsEnabled:false(서버도 강제). 댓글 허용은 유지.
- 내 프로필: 크리에이터가 아니면 커버 '스튜디오' 대신 '글쓰기'(/studio/content/new). 내 글 판별·조회수 제외·수정 메뉴는 ownCreatorIds 또는 bootstrap viewerId. 'me'·'member' 화면도 /posts?creatorId로 작성자 글을 불러옴.
- PublicMemberPage: 고정 빈 상태 대신 그 회원 글(피드·미디어 탭 개수 포함). 피드/미디어 탭 마크업은 CreatorPages의 ProfilePostsPanel로 크리에이터 프로필과 공유.
- 후원 버튼은 기존대로 post.tipsEnabled=false면 숨김(서버가 회원 글은 false로 내려줌), 회원 프로필에는 후원·멤버십 영역 없음.
- 검증: tsc 통과, npm test 676 pass/17 fail(기준선 17 동일). 새 테스트: content-post-preview 'member mode editor…'(옛 편집기로 되돌리면 fail), public-member-posts(옛 회원 페이지로 되돌리면 fail), creator-guard 'non-creator opens their own posts…'. 바뀐 동작에 맞춰 creator-guard(가드 대상에서 content 제외)·my-profile-actions(비크리에이터 '글쓰기') 갱신. check:layers는 기존 AiPhotoDialog 1건만. 실제 브라우저·운영 API로 회원 글 작성→피드 노출 흐름은 미확인(로컬 API 없이 단위 검증만). 관리자 콘솔 AI 허용 화면 문구가 '크리에이터 핸들'이면 admin 저장소 수정 필요(미확인). 운영 배포 전.

### 2026-11-15 비로그인 AI 사진 체험 (프론트)
- 사용자 지시·결정은 서버 PROGRESS 참고(즉시 노출, 처리방침 개정+동의, 하루 200회+텔레그램, PD=피드).
- /service/try: 동의 화면(고지 문구 "이 게시물은 하루가 지나면 접근할 수 없는 비공개 게시글로 전환되며, 현재 브라우저로 회원가입 후 로그인하면 본인의 게시물로 연결됩니다." + 쿠키·IP 변환값·BytePlus/OpenAI 국외 처리·금지 합성·보상 없음 안내 + 처리방침 17항 동의 체크) → 작성(ContentEditorPage guest 모드: 제목 'AI 사진 체험', 고지 표시, 게시만, 댓글·임시저장·공개 범위·예약·후원 숨김, AI 편집 남은 횟수=서버 체험 횟수, 하트 게임 숨김) → /service/try/done(고지+피드 보기+회원가입). 로그인 상태면 /service/studio/content/new로 보냄. app/service 라우트 허용 목록에 try·try/done 추가.
- 피드: 비로그인(live)일 때 '로그인 없이 AI 사진 체험하기' 입구 카드. 체험 작성자(Creator.isGuest)는 프로필 링크 없이 '체험 사용자 · AI 체험 게시물'로 표시.
- 계정 연결: 체험을 시작한 브라우저에 localStorage 'crefans-guest-trial' 표시, 로그인 상태 첫 로드에 POST /guest/claim(대기 없음), 연결되면 안내 "체험 게시물 N개를 내 계정으로 연결했어요."를 로그인 직후 이동 뒤에도 한 번 유지. 표시 없는 회원은 요청하지 않음(기존 테스트의 가짜 API가 멈추던 문제도 이것으로 해결).
- AI 요청 본문은 useStudioModel의 aiPhotoEditBody로 스튜디오와 공유. AiPhotoDialog noHearts, AiPhotoWaiting showGame 추가.
- 검증: tsc 통과, npm test 676 pass/17 fail(기준선 동일), check:layers 기존 1건. 로컬 E2E(격리 DB, 외부 공급사 끔, 스크립트 .local/guest-trial-e2e.cjs, iPhone 14 WebKit): 피드 입구→동의 전 시작 버튼 비활성→동의 후 cf_guest httpOnly 쿠키→작성 화면 고지 1·임시저장/후원/댓글 없음·AI 버튼 있음→사진 업로드→게시→완료→비로그인 피드에 '체험 사용자'·'AI 체험 게시물'·사진→같은 브라우저 시드 계정 로그인→claim {claimed:1}·안내 표시·쿠키 삭제→내 프로필에 글 표시. 실제 AI 생성(공급사 호출)은 로컬에서 끔이라 서버 단위 테스트로만 확인. 운영 배포 전.
- 디자인 다듬기(사용자 "다되면 디자인 폴리싱"): 동의 화면을 소개 카드(10회 무료 배지·그림)·3단계(사진 올리기→AI로 바꾸기→피드에 올리기)·주황 고지 상자('하루 뒤 비공개로 바뀌어요'+고지 문구)·'시작 전에 확인해 주세요' 카드·동의 묶음·전체 폭 버튼으로 재구성(guest-trial.module.css). 완료 화면은 체크 아이콘 카드+고지+'회원가입하고 내 게시물로 연결'/'피드에서 보기'. 피드 입구는 그림·꺾쇠가 있는 그라데이션 카드. 로컬 E2E 재실행 전 단계 통과, iPhone 14 WebKit 캡처 확인.

## 2026-11-19 비회원 체험 녹화 동의를 필수 1개로 합침 (개발 서버 시험만)
- 사용자 결정: '(선택) 사용성 분석' 체크박스를 없애고 처리방침 17항 필수 동의 1개로 화면 녹화(PostHog) 동의까지 보낸다. 녹화 안내는 본문 '자세히' 목록으로 이동. 원래 작업은 다른 세션의 미커밋 사본(front guest-publish-prod, server guest-publish-credit)에서 가져와 dev에 커밋(front e19a309, server 82b3238).
- 개발 서버 runtime.env에 GUEST_REPLAY_CONTENT_CONSENT_VERSION=2026-11-19.replay.1 추가(백업 runtime.env.bak-replay-consent-20261119). 운영 runtime.env에는 없음 → 운영은 녹화 동의를 주고받지 않음.
- 검증: server tsc·build OK, platform-guest 11/11. front tsc(posthog-js 미설치 기존 오류 외 0), guest-claim-dialog·crefans-contract·posthog 14/14. 개발 서버 배포 스모크 실패 0. API: 올바른 판 동의 200, 옛 판 400 GUEST_REPLAY_CONSENT_INVALID. 비로그인 브라우저(Playwright, 375px): 체크박스 1개, 자세히 목록에 PostHog 안내 있음.
- 미결: 처리방침 17항 본문에 녹화 미포함. 운영 반영 전 구분 동의(개인정보보호법 22조 1항)·선택 동의 거부 시 서비스 거부 금지(22조 5항) 재검토 필요. 녹화 동의 여부에 따라 실제 녹화를 켜고 끄는 로직은 이 변경 범위에 없음.

### 2026-11-19 18:1x 운영 반영(사용자 지시 "처리방침에도 넣고 다되면 운영배포해")
- 운영 브랜치: server prod=dev a38f202(82b3238 녹화 동의 기록 + a38f202 처리방침 2026-11-19.guest-replay.1: 17항에 체험 화면 이용 기록, 9조 ④ 차이, replayConsentVersion 항상 제공. 운영 배포 도구가 새 설정 키를 받지 않아 설정값 게이트를 없앰), front prod cfd3319(75d69e7 위 e19a309 체리픽). GitLab origin·GitHub github prod 동일.
- 배포(devbox-release.sh, 개발 PC 빌드): api guest-replay-20261119 OK(검사: 처리방침 판 guest-replay.1, replayConsentVersion 2026-11-19.replay.1, 옛 판 동의 400). front guest-replay-20261119 1차는 내 검사 오류(처리방침 페이지 SSR HTML에 문구 없음)로 실패→자동 롤백, 검사 수정 후 guest-replay2-20261119 OK. 1차 잔여 이미지·백업(.env 해시가 맥 복구본과 같음 확인)은 운영에서 삭제. 복구본 맥 /Users/ethan/crefans-recovery/20261119/{guest-replay-20261119-api,guest-replay2-20261119-front} 검증 후 운영 이전 이미지 정리.
- 운영 확인: runtime.env WELCOME_MAIL_ENABLED=true 유지, 컨테이너 api=guest-replay-20261119·frontend=guest-replay2-20261119, 비로그인 Playwright(375px)로 https://crefans.com/service/try 체크박스 1개·자세히 목록 PostHog 안내 확인. 개발: Jenkins crefans-dev-deploy #95~97 SUCCESS, .last-success server a38f202·front bce0ae4, 개발 서버 runtime.env의 GUEST_REPLAY_CONTENT_CONSENT_VERSION 제거.
- 맥 디스크 114MB→34GiB: 사용자 승인으로 복구 이미지 묶음 31개(36.8GB) 삭제, 목록 /Users/ethan/crefans-recovery/candidates-deleted-20261119.tsv.
- 미결: 동의만 기록하고 동의자 녹화 가리기 해제 로직 없음(처리방침이 실제보다 넓게 고지). 처리방침 17항 "브라우저당 10회" vs 코드 GUEST_AI_LIMIT=3(기존, platform-legal 1건 실패). 다른 세션의 미커밋 사본(front guest-publish-prod, server guest-publish-credit)에 같은 변경이 남음→전달문 전달 필요. 운영 다른 잔여물(/opt/crefans-backup-admin-admin-today-20261118, -cancel-now-20261106, 이미지 crefans-api:search-preview-20261111)은 이번 작업 것이 아니라 그대로 둠.

### 2026-11-19 18:4x /pilot-work 체험 정의 동기화 (dev·개발 서버까지, 운영 미배포)
- 조사(코드 무수정 단계): 처리방침 17항 "브라우저당 10회" vs 코드 GUEST_AI_LIMIT 3+첫 게시 3+결과 공유 3(dev 43df483), 생성 방식 0.5·1·2(ai-photo-cost.ts); 약관 13조에 차감량 없음(FAQ에만); 17항·9조 ④는 체험 화면 사진·입력 녹화를 고지했으나 posthog.ts는 모든 사진·입력을 가림. 회원 무료 10·IP 10·전체 200은 일치, crefans_guide 언급 없음.
- 사용자 결정: ① 처리방침을 코드에 맞춤 ② 녹화 동의를 기록한 비회원의 체험 화면만 가리기 해제 ③ 약관 13조에 차감량을 정확히 적되 수량은 이벤트·안내 페이지에 따라 달라질 수 있다는 취지, 배포일 즉시 시행(표준약관 7일 사전 공지 대신) ④ 수정하고 개발 서버까지.
- 서버 9adfe12: privacy 2026-11-19.guest-limits.1(17항 수량·차감·결과 공유 링크 처리), terms 2026-11-19.ai-units.1(13조), GUEST_LIMITS_DATE=2026-11-19 → 운영 배포일이 다르면 이 날짜를 운영 배포일(KST)로 옮길 것. guest/session에 replayConsented(감사 기록 guest.replay_consented 존재, entity_id 색인 사용). openapi 갱신.
- 프론트 61cc109: posthog.ts REPLAY_UNMASK_ATTR(data-ph-unmask) — html에 이 속성이 있으면 blockSelector의 미디어 부분이 빠지고 maskInputFn이 입력을 그대로 기록(비밀번호·파일·숨김 입력·ph-no-capture는 계속 가림). useGuestTrialModel이 session.active && replayConsented일 때만 켜고 떠날 때 끔.
- 검증: server tsc·build, platform-legal 38/38(새 대조 테스트 포함), platform-guest·openapi 중 1건 실패(200-a-day: 로컬 테스트 DB 오늘 누적+quota_generation 칼럼 미적용으로 보이는 환경 문제, 이번 변경 무관 추정·미확정). front posthog 13/13, 대조(해제 로직 제거 시 2건 실패) 확인, crefans-contract 2번은 기준선부터 실패(dev AiResultShare.tsx가 lib/api 직접 import, 다른 세션). 개발 서버 deploy-dev 실패 0, .last-success server 9adfe12·front 61cc109, API terms ai-units.1·privacy guest-limits.1. Playwright(비로그인, http://172.30.1.16): 동의 전 속성 없음 → 동의 후 replayConsented true·속성 켜짐·회원 미디어 img 비차단·file input 차단 → 피드 이동 시 속성 꺼짐. 127.0.0.1 출처로는 동의가 "허용되지 않은 요청"으로 거절(출처 검사, 정상).
- 미확인: 실제 PostHog 녹화 화면(개발 빌드의 PostHog 키 여부 미확인), 운영 배포.

### 2026-11-19 22:4x 랜딩 프리셋 확인 창·의상 카드 스타일·스와이프 힌트 (dev·개발 서버까지)
- 사용자 요청 3건. 브랜치 `feat/landing-preset-modal`(origin/prod 기준) → dev 체리픽 `f4370da`,`96a99c1`,`ecbaa66`,`e4cf5d6`. 운영 미배포.
- 랜딩(`components/service/AiPhotoLanding.tsx`): 프리셋을 새로 고르면(해제·원본 유지 제외) 확인 창. 코스튬 "이 코스튬으로 만들어볼까요?", 그 밖 "이 프리셋으로 만들어볼까요?". '0원으로 만들기'는 고른 프리셋을 체험 편집기로 넘김(saveAiPhotoHandoff), '더 골라볼게요'는 닫기. 제목은 공용 Dialog의 MarqueeText라 390px에서 흐름.
- 의상 카드(`ai-photo.module.css`, 공용이라 편집기에도 적용): 사진이 카드를 채우고 이름은 하단 그래디언트 위 흰 글씨. '가장 인기 있어요' 말풍선은 이름 위(bottom 40px).
- 프리셋 페이저(`AiPresetPager.tsx`, 랜딩·편집기 공용): 2쪽 이상이면 '‹ 좌우로 밀어서 넘겨 보세요 ›' 표시, 첫 스와이프 후 방문 동안 숨김.
- 검증: tsc 통과. ai-photo-landing 새 테스트 통과(모달 연결 빼면 실패 확인). studio-ai-photo 페이징 테스트에 힌트 단언 추가·통과(힌트 되돌리면 실패). 개발 웹 390px Playwright: 모달 제목·닫기·해제 시 안 뜸, 힌트 1개→스와이프 후 0개, 카드 캡처 확인.
- 기존 실패(이번 변경 무관, 변경 전후 동일): ai-photo-landing 2건(카탈로그 바뀐 고정값), studio-ai-photo 18건, crefans-contract 계층 1건(AiResultShare.tsx).
- 미확인: 편집기(로그인/체험 화면) 안에서 바뀐 의상 카드·힌트 실제 화면.

### 2026-11-19 23:0x 결과 공유 짧은 링크·히어로 프리셋 상세 창·선택 프리셋 페이지로 열기 (dev·개발 서버, 운영 대기)
- 사용자 요청 3건. 프론트 `a36b266`(feat/landing-preset-modal) → dev `e63bc53`. 서버 `9b3d67c`(feat/share-short-link) → dev `955ec99`, 처리방침 문구 `b024772`.
- 공유: `lib/api/ai-result-share.ts`가 `https://crefans.com/s/<8자리>`를 만들고 `app/s/[[...code]]/route.ts`가 랜딩(공유 utm·`#result-share=<코드>`)으로 302(noindex, no-store). 코드 없으면 `/s`. 기존 긴 토큰도 받음(2026-11-27 이후 제거 가능).
- 히어로 '이 사진에 고른 프리셋' 카드 → 상세 창(의상 구성 5줄 또는 프리셋 문구, '이 조합으로 0원 체험'은 그 사진의 프리셋 전부를 체험으로 넘김).
- 편집기: 따로 고른 페이지가 없으면 선택된 프리셋이 있는 페이지로 열림(`selectedPage`, `aiPhotoPresetLocation`). 탭 전환·랜딩 핸드오프 때 포즈 자세·배경 분류·의상 카테고리도 맞춤. 옷장은 선택 의상 페이지로 시작.
- 검증: tsc 통과. 새 테스트 ai-result-share-link 3개, 랜딩 상세 창 1개, 편집기 핸드오프 페이지 1개 통과(옷장·편집기 변경 되돌리면 실패 확인). studio-ai-photo 기존 실패 18건은 변경 전후 동일.
- 개발 웹 390px Playwright: /s/Ab3dE9xK → 랜딩, share-visit에 코드 전송. 상세 창 제목·구성 표시. 랜딩에서 아스나 코스튬(블루 아카이브 2쪽)+손인사(서기 4쪽) 고르고 체험 동의·업로드 → 편집기에서 블루 아카이브·2/13쪽·선택됨, 포즈 탭 서기·4/5쪽·선택됨.
- 미확인: 실제 생성 결과로 짧은 링크 발급·다른 네트워크 방문 보상(개발 생성이 BytePlus 실과금이라 생략, 서버 테스트로만 확인).

### 2026-11-19 23:1x 운영 배포: 랜딩 프리셋 확인 창·의상 카드·스와이프 힌트·히어로 상세·선택 페이지 열기·짧은 공유 링크·녹화 가리기 해제 (front landing-share-20261119)
- 사용자 승인 후 prod `1f90fbc` = e2a5697 + 969dfe9·5e13ccd·78f705a·0957ce7·a36b266 + 61cc109 체리픽(1f90fbc, tests/posthog.test.cjs 충돌은 prod에 없는 다른 세션 테스트를 빼고 해소).
- 운영 검사: landing·service/try·privacy 200, /s/Ab3dE9xK → 302 랜딩(#result-share). Playwright(crefans.com 390px): 확인 창 제목·닫기·해제 시 안 뜸, 힌트 1→스와이프 후 0. 복구본 /Users/ethan/crefans-recovery/20261119/landing-share-20261119-front.
- X @crefans_app 홍보 1건 게시(사용자 문구 승인, utm_campaign=ai_photo_202611). 게시 직후 X graduated-access 안내 표시.

### 2026-11-19 23:3x 랜딩 공유 미리보기를 핑크 아이돌 거울샷으로 (운영 front og-idol-20261119)
- 사용자 요청·승인. 당근 광고 사진(사용자 확인: AI 가상 인물)을 기존 og-modernia와 같은 1200×630 배치(왼쪽 로고·문구·'로그인 없이 0원 체험', 오른쪽 사진, 'AI 코스튬' 배지)로 렌더해 `public/illustrations/landing/ai-photo/og-idol-mirror-v1.jpg`(SHA-256 앞 23e60aed1f544f8d). openGraph·twitter·JSON-LD가 이 파일을 씀. og-modernia-v1.jpg는 이미 공유된 카드용으로 남김.
- feat/landing-og-idol `b23b073` → dev `956ac73` → prod `b23b073`. 운영 검사: og:image 태그, 이미지 해시 일치, service/try 200. 복구본 /Users/ethan/crefans-recovery/20261119/og-idol-20261119-front.
- 이미 올린 X 글 카드는 X 캐시라 바뀌지 않음(새 글부터 적용).

### 2026-11-19 23:4x AI 사진 생성 방식 제목·'사진 1장당 이용권' 문구 제거 (운영 front method-20261119)
- 사용자 요청. `AiPhotoDialog.tsx` methodHeader 삭제, radiogroup은 aria-label="생성 방식" 유지, `.methodHeader` CSS 삭제. feat/ai-photo-method-header-remove `7d67850` → dev `c725236` → prod `7d67850`.
- 검증: tsc, studio-ai-photo 새 테스트(되돌리면 실패), 기존 실패 18건 동일. 개발 웹 체험 편집기(390px): 제목·문구 0, 선택지 3개, 스와이프 힌트 1. 운영: try·landing 200, 운영 JS 묶음에 '사진 1장당 이용권' 없음·'정밀하게'·'좌우로 밀어서 넘겨 보세요' 있음. 운영 체험 화면 직접 확인은 실데이터(업로드)가 생겨 생략.

### 2026-11-19 23:5x 프리셋 밀기 힌트를 카드 위 강조 + 손 스와이프 안내로 (운영 front hint2-20261119)
- 사용자 지적 "안 보여": 카드 아래 회색 작은 글씨라 휴대폰에서 첫 화면 밖이었다. `AiPresetPager`가 힌트를 카드 바로 위 분홍 알약으로 그리고, 카드가 절반 이상 보이면(IntersectionObserver) 손 모양이 좌우로 두 번 밀고 사라진다. 첫 스와이프 후 둘 다 숨김, reduced-motion은 손 없음. 랜딩·편집기 공통.
- feat/preset-swipe-hint-visible `e7c8dbc` → dev `06a2973` → prod `e7c8dbc`. 검증: tsc, 페이징 테스트(힌트가 카드 위·손 표시·스와이프 후 숨김, 되돌리면 실패), 기존 실패 18건 동일. 운영 iPhone(WebKit) Playwright: 스크롤 전 손 0 → 보이면 1 → 스와이프 후 힌트·손 0.

### 2026-11-20 05:0x 밀기 오버레이 손·신체 보정 컵/사이즈·공유 즉시 보상·이용권 떠 있는 버튼 (dev·개발 서버, 운영 대기)
- 밀기 힌트: 카드 위 반투명 오버레이 + 흰 글씨, 손은 Seedream 3D 손등 드래그 손(`public/brand/ai-photo/swipe-hand-v2.webp`, 검정 배경 투명 변환), 약 4초 또는 첫 터치에 사라짐. feat/preset-swipe-overlay(f9ddbf4·34f5449·4d80b73).
- 신체 보정(여성): 가슴 [원본 유지·A~E컵], 힙 [원본 유지·S~XXL] 버튼(`aiPhotoBodyOptions`), 요청 문구 'D컵 정도로', '의류 M 사이즈 정도의 볼륨으로'. 키 비율 슬라이더·남성 보정 그대로. feat/body-cup-size(bb48aad dev). AI 결과라 정확한 컵·사이즈 보장 안 함.
- 공유 보상(사용자 결정): 공유 창 완료 또는 링크 복사 시 `/guest/ai-photo/share-done`으로 3장 즉시 1회 지급, '이용권 3장을 받았어요!' 창. 사진 저장(다운로드)은 제외. `/s`는 코드 없이 랜딩으로, `lib/api/ai-result-share.ts`·방문 확인 삭제(계층 검사 위반 해소). 보상 받을 수 있는 비회원에게 모든 창이 닫혀 있으면 오른쪽 아래 이용권(+3) 버튼(Seedream 티켓 `share-ticket-v1.webp`) → 공유 보상 안내 창 → 'AI 사진 만들러 가기'. feat/share-reward-on-share(6c94dab·02c6429).
- 검증: tsc, 새 테스트(공유 링크·시트·모델 3, 편집기 즉시 지급 1, 떠 있는 버튼 1, 신체 버튼, 페이징 오버레이) 통과·되돌리면 실패, crefans-contract 2/2 통과(이전 1건 해소), 기존 실패 동일. 개발 웹 iPhone: 버튼→안내→편집기 열림(그동안 버튼 숨김), share-done 원본 404·첫 공유 granted true·두 번째 false·잔여 3→6·이후 버튼 사라짐. 개발 DB 테스트 사진 1건(f4a5658c)을 aiGenerated로 표시해 시험(실생성 과금 회피).

### 2026-11-20 05:4x 신체 보정 가상 인물 참고 사진(가슴 A~G컵·힙 S~XXXL) 개발 반영, 옷 목선 문제 미해결
- 사용자 결정: X 실존 인물 사진은 쓰지 않고 Seedream 가상 인물(같은 인물, 회색 스포츠브라·검정 바이크쇼츠, 옆모습)로 참고 사진 13장. 로고·실존 인물 사진은 참조로 보내지 않음(사용자 첨부 사진도 미전송). 가슴 순서가 어긋난 C·E는 다시 만들어 골랐다(C 재생성본, E는 1차본).
- 프론트 feat/body-cup-size `83943e9`(dev aaae5f7): 가슴 A~G컵·힙 S~XXXL 버튼, `aiPhotoBodyReferenceIds` → 요청 `bodyIds`(남성 제외). 서버 feat/body-references `4539e5b`·`b4d8933`(dev b26a112·b4d8933 체리픽): `ai-photo-body-references.ts`+13장 webp, 배경 다음 순서로 첨부·입력 안전검사·크기만 참고하고 얼굴·옷·자세 복사 금지·목선 유지 문구.
- 개발 서버 실생성 2회(E컵·XL, 가상 기준 인물 base-v1): bodyIds 전송 확인, 체형은 바뀌었으나 두 번 다 후드티 목선이 깊게 파임(옷 변경). 영문 유지 문구 추가로도 해결 안 됨 → 운영 금지, 원인 분리(참고 사진 없이 문구만) 시험 필요.
- 시드림 사용: 참고 사진 제작 약 37회 + 실생성 2회.
- 05:4x 원인 분리: 참고 사진 없이 문구만 보낸 실생성에서도 후드티 목선이 V자로 파임 → 원인은 참고 사진이 아니라 가슴 확대 요청 자체. 서버 신체 보정 기본 지시문(KINDS·COMBINED body)과 프론트 가슴·힙 요청 문구에 "같은 옷·목선 높이·가림 유지, 파임·노출 금지, 새 체형에 맞게 늘어나기만"을 추가(서버 62f4507→dev 8d99a2d, 프론트 d0beee8→dev bfdc6a8). 같은 조건(E컵·XL+참고 사진) 재생성에서 후드티가 닫힌 채 유지됨(1회 확인). 실생성 총 4회.
- 05:5x 사용자 결정: 참고 사진 없이 문구만으로 제어. 서버 참고 사진 커밋 되돌림(feat/body-references f78e0c4·2fe2aa1, dev 7e532d5·f1ed8bc, 목선 유지 기본 지시문 62f4507은 유지). 프론트 efe71e0(dev): bodyIds 제거, 요청 문구를 참고 사진 생성 때의 영문 문장("change only her bust volume to a very full bust, like a natural E cup…")+옷 유지 문장으로. 개발 실생성(E컵·XL) 결과 목선 다시 파임 → 직전 한글 문구(d0beee8: "…로 보이게 자연스럽게 보정, 같은 옷·목선·가림 그대로")가 1회 시험에서 후드티를 유지했음. 결정 대기. 실생성 누적 5회.
- 06:0x 사용자 지적 "후드티인데 맨살 보이면 안 됨". 서버 d35fd38(쇄골 아래 피부·가슴 트임 금지)·프론트 한글 문구 복귀+같은 조건 → 개발 실생성 E컵·XL 2회 모두 후드티 가슴이 파여 맨살 노출. 문구만으로는 막지 못함(누적 실생성 7회, 성공처럼 보였던 1회도 작은 노출 있었음). 운영 금지, 다음 방법 사용자 결정 대기(가슴 크기 기능 보류/생성 후 검사·재생성/2단계 복원 등).
- 06:0x 사용자 결정: 신체 보정 기능을 잠시 미노출, 해결 후 다시 오픈. feat/hide-body-tab(origin/prod 기준) `AI_PHOTO_BODY_OPEN=false`로 편집기 탭에서 신체 보정 제외(코드·서버 지시문은 유지), 신체 테스트 3개는 숨김 동안 skip, 숨김 테스트 추가(스위치 켜면 실패). dev `745a155`, 개발 웹 탭: 옷·메이크업·표정·포즈·구도·촬영컨셉·배경. 다시 열 때: 스위치 true + 목선 문제 해결 확인(실생성 검사) 필요. 컵·사이즈 버튼(feat/body-cup-size)과 신체 지시문(서버 62f4507·d35fd38)은 dev에 남아 있음.

### 2026-11-20 06:2x 운영 배포: 공유 즉시 보상·이용권 버튼·밀기 오버레이·신체 보정 탭 숨김 (front/api share-reward-20261120)
- 사용자 지시 "운영까지 배포". 서버 prod `bbac3d6` = 857e8bc + 공유 즉시 보상(5c54d21, guest_share_links 삭제 마이그레이션, 처리방침 2026-11-20.guest-share.1·약관 2026-11-20.share-reward.1) + 신체 지시문 2건. 프론트 prod `0870233` = e7c8dbc + 밀기 오버레이 3 + 공유 보상·이용권 버튼 5 + 신체 탭 숨김 + 병합으로 되살아난 옛 .swipeHand CSS 제거(같은 수정을 dev에도 e37868d로 반영, 개발 오버레이 손 깨짐 해소). 가슴 컵·힙 사이즈 버튼(feat/body-cup-size)은 탭이 숨겨져 있어 운영 제외.
- 운영 검사: privacy guest-share.1·terms share-reward.1, share-done 쿠키 없이 401, share-visit 404, 체험·랜딩 200, /s 302, swipe-hand-v2·share-ticket-v1 200, iPhone 랜딩 오버레이 손이 오버레이 안·4초 후 사라짐. 복구본 /Users/ethan/crefans-recovery/20261120/share-reward-20261120-{api,front}.
- 미확인(운영 실데이터가 생겨 생략): 운영 체험 편집기에서 신체 탭 미노출·공유 즉시 지급·이용권 버튼 실제 화면(개발 서버에서는 확인).

### 2026-11-20 06:3x 게시 보상 안내 창 2초 지연 (운영 front publish-offer-20261120)
- 사용자 요청: 결과를 보기 전에 창이 떠서 '나중에 하기'만 누름. `AiPhotoDialog` 자동 표시 조건(남은 이용권 ≤1)을 결과 화면/돌아간 편집 화면이 보인 뒤 2초(PUBLISH_OFFER_DELAY_MS) 타이머로, 화면(stage) 바뀌면 다시 셈. 만들기 때 부족·GUEST_AI_LIMIT 오류는 기존대로 즉시.
- feat/publish-offer-delay `5a1d7ac` → dev 440e7bb → prod 5a1d7ac(origin/prod 0870233에서 빨리감기). 검증: 새 테스트(직후·1초 없음, 편집 복귀 시 재계산, 2초 뒤 표시) 통과·이전 코드면 실패, studio 18건 동일. 개발 실생성 1회(정밀하게, 잔여 3→1): 0.5초 0개·2.5초 1개. 운영 검사 landing·/s·이미지 200. 복구본 /Users/ethan/crefans-recovery/20261120/publish-offer-20261120-front.

### 2026-11-20 09:1x 비회원 이용권 매일 충전·이용권 소진 안내+캘린더·공유 완료 창 줄바꿈 (운영 api/front guest-daily-20261120)
- 사용자 결정: 비회원도 매일 오전 9시 3장으로 충전, 첫 게시·첫 공유 보상(각 3장)은 하루 한 번씩 그날만 사용, '매일 이용권 횟수는 초기화돼요 / 내일 오전에 또 만나요 [캘린더에 추가하기]'는 회원·비회원 모두 이용권 소진 시, 캘린더는 .ics 파일.
- 서버 feat/guest-daily-credits `4c227dd`(prod 1a040b1): 비회원 사용량 창 GUEST_LIFETIME(10년)→DAY(UTC 자정=09:00 KST), 보상 ID에 날짜·만료=다음 충전, 처리방침 17항·약관 13조 `2026-11-20.guest-daily.1`(같은 날 guest-share/share-reward 대체). 배포 시점 기존 비회원 사용량은 새 하루 창으로 계산돼 모두 3장부터, 예전에 받은 보상은 오늘 다시 받아야 함.
- 프론트 feat/guest-daily-credits `083c42e`+fix `0af1279`(prod a1b55f4): AiPhotoDialog 소진 안내(결과 2초 뒤·만들기 시·DAILY_LIMIT/GUEST_AI_LIMIT, 비회원은 게시 보상 안내 먼저, 회원가입/이용권 구매 버튼, 9시 전이면 '오늘'), `/calendar/ai-photo-reset.ics`(lib/crefans/ai-photo-calendar.ts, 다음 00:00Z·15분·정시 알림·try/studio 링크), 랜딩·도움말·공유 안내·llms.txt 문구.
- 검증: 서버 legal 40/40·다음 날 초기화 테스트(이전 코드면 실패)·openapi 15/15·ai-photo 기존 3건 외 통과, 프론트 새 테스트(캘린더 파일, 마지막 이용권 2초 뒤 안내)·갱신 2건 통과·studio 18건 동일. 운영: 약관 판 guest-daily.1, share-done 401, 체험·랜딩 200, 캘린더 200 text/calendar·알림 포함. 미확인: 운영 편집기에서 소진 안내 창 실제 화면(실생성 필요).

### 2026-11-20 09:3x 랜딩 SEO '무료 AI 코스프레 생성' (운영 front seo-cosplay2-20261120)
- 사용자 요청. feat/seo-free-ai-cosplay `2ae712d`(dev 0231da6, prod 2ae712d): 제목 '무료 AI 코스프레 생성 · 사진 한 장으로 코스튬 체인지 | 크레팬스', 설명 첫머리, keywords 앞쪽, OG/트위터 제목, JSON-LD WebApplication 이름(+alternateName 기존 이름)·빵부스러기, H1 윗줄(span, 분홍 작은 글씨), 결과 사진 alt, 사이트맵 lastModified 2026-11-20, llms.txt. 설명의 비회원 이용권도 매일 3장으로.
- 1차 배포(seo-cosplay-20261120)는 검사 스크립트의 사이트맵 날짜 비교 오류(UTC 2026-11-19T15:00로 저장)로 자동 롤백, 검사 수정 후 2차 배포 성공. 운영 확인: title·description·JSON-LD·robots index·체험 200·사이트맵 lastmod. 1차 잔여: 운영 이미지 crefans-front:seo-cosplay-20261120(미사용, 같은 커밋)·/opt/crefans-backup-front-seo-cosplay-20261120(8K) — 사용자 승인 후 삭제 예정.
- 검색 반영은 검색엔진 재수집 이후. 구글 서치콘솔·네이버 서치어드바이저 URL 검사/수집 요청은 사용자 몫(계정).

### 2026-11-20 10:0x PostHog 녹화에서 결과 사진이 깨지는 문제 (dev·개발 서버, 운영 대기)
- 사용자 지적: 녹화 재생에서 AI 결과 사진이 깨진 이미지(?)로 보임. 원인: 녹화엔 비공개 주소 /api/v1/media/:id/file만 남고 재생기는 방문자 세션 없이 못 엶(가리기는 정상 해제). posthog-js 1.445.1은 rrweb inlineImages를 허용 옵션 목록에 넣지 않아 설정으로 못 켬.
- 수정 fix/replay-inline-private-images `512f476`(dev): `lib/analytics/posthog.ts` inlineReplayImage/setReplayInlineImages — 가리기 해제 중(녹화 동의 비회원 체험 화면)에만 비공개 사진을 긴 변 720px JPEG(0.82) data URL로 교체(MutationObserver, srcset 제거, 해제되면 중단). useGuestTrialModel이 해제와 함께 켜고 끔. 처리방침 17항(guest-replay)이 업로드 썸네일·AI 사진 전송을 이미 고지.
- 검증: posthog 13/13(새 테스트, 기능 빼면 실패)·계층 검사 통과. 개발 웹: 체험 화면 사진 2장 data URL(약 72KB), 피드에선 해제·변환 0. 미확인: PostHog 재생 화면에서 실제 표시(새 녹화가 처리된 뒤 확인 필요).
- 10:2x 사용자 승인("1,2 진행"): 운영 배포 front replay-inline-20261120(prod 6fe797d, 검사 title·JSON-LD·robots·체험·사이트맵 OK, 복구본 /Users/ethan/crefans-recovery/20261120/replay-inline-20261120-front). 운영 정리: 1차 SEO 배포 잔여 이미지 crefans-front:seo-cosplay-20261120 삭제, /opt/crefans-backup-front-seo-cosplay-20261120(.env 백업, FRONTEND_IMAGE 줄 외 현재 .env와 SHA-256 앞 16자리 동일 확인) 삭제. 앞서 '빈 폴더'라고 보고한 것은 틀림(.env가 있었음).
- 운영 확인: 체험 화면(가상 기준 사진 업로드, 생성 없음)에서 가리기 해제·사진 2장 data URL. PostHog 녹화 반영 여부는 확인 중.

### 2026-11-20 12:3x 비회원 체험 작성 내용 브라우저 임시 저장 (dev·개발 서버, 운영 대기)
- 사용자 지적: 게시 확인하려 피드로 뒤로 갔다 오면 첨부 사진·AI 결과·제목·본문이 사라짐. 코드 점검: ContentEditorPage 상태는 화면 메모리뿐(GuestTrialPage contents:[]), 돌아오면 샘플 사진만 다시 올라감 → 실제 발생 확인.
- 수정 feat/guest-trial-draft `2c8c2cf`(dev): `lib/crefans/guest-trial-draft.ts`(localStorage 'crefans:guest-trial-draft', 24시간, 사진은 id·주소(/로 시작)·AI 표시만, 최대 10장, 업로드 중·실패 제외, 제목 120·본문 5000자). ManagementPages 체험 모드에서 열 때 복원('작성하던 내용을 이어서 불러왔어요', 제목·본문 있으면 입력란 열림, 샘플 재업로드 안 함), 변경마다 저장, 게시 성공 시 삭제. 편집 창 안의 미결정 결과 목록은 저장하지 않음('사진 결정' 후 첨부된 것만).
- 검증: 새 테스트(복원·샘플 생략·잘못된 주소 제외·변경 저장·게시 후 삭제·만료 무시, 이전 코드면 실패), 기존 실패 동일. 개발 웹 iPhone: 피드→체험→업로드→AI 생성→사진 결정→뒤로(피드)→앞으로(체험)·새로고침 모두 사진 그대로(AI 생성 표시 유지). 실생성 3회(스크립트 실수로 2회 버림).

### 2026-11-20 13:1x 게시하기 말풍선 문구 변경 (운영 front bubble-20261120)
- 사용자 요청: '게시하고 3장 더 받아가세요' → '이용권 3장을 더 받아가세요'(수량은 publishReward.credits). fix/publish-bubble-copy `26d17fb`(dev b3ffe58) → prod 26d17fb. 개발 웹에서 새 문구 1·옛 문구 0, 운영 try·landing 200. 복구본 /Users/ethan/crefans-recovery/20261120/bubble-20261120-front.
- 체험 작성 임시 저장(feat/guest-trial-draft)은 보완(새 동의 시 삭제, 열리지 않는 사진 제외, 추가 시험) 전이라 운영 제외, dev에만 있음.

## 2026-11-20 비회원 체험 브라우저 임시저장 (dev만, 운영 미배포)
- 사용자 요청: 체험 작성 중 피드로 뒤로 갔다 돌아오면 사진·제목·본문이 사라짐 → 브라우저(localStorage `crefans:guest-trial-draft`) 24시간 임시저장·복원. 게시하면 삭제.
- 결정: 저장 시 게스트 번호(`/guest/session` authorId)를 함께 두고 같은 체험일 때만 복원(쿠키가 바뀌면 사진이 안 열리고 게시가 거절되므로 버림). 안 열리는 사진 자동 제거는 하지 않음(일시 네트워크 오류 때 정상 사진을 잃음) — 사용자 승인.
- 커밋: feat/guest-trial-draft 13c1ff9·3e916a8, dev f71eec2. 테스트 `guest trial draft` 통과, 번호 확인 제거 시 실패(대조). tsc 0. studio-management 실패 1건은 기존 "guest trial: fields appear…".
- 개발 서버(Playwright, iPhone13 WebKit·Pixel7 Chromium 에뮬레이션): 업로드 후 피드 갔다 복귀 2/10 유지, 쿠키 삭제·재동의 시 이전 임시저장 버림(1/10 새 샘플만). 미확인: 실기기, 새 탭 복원(안내 문구가 잠깐만 떠서 판정 못함), 가입 후 복귀, AI 결과 '사진 결정' 전 이탈은 저장 안 됨(알려진 한계).

## 2026-11-20 체험 동의 화면 샘플 셀카 말풍선 (dev만, 운영 미배포)
- 사용자 요청: 동의 화면에서 "내 사진을 넣어야 한다"는 부담으로 이탈 → 시작 버튼 위 말풍선 "내 사진이 없어도 샘플 셀카로 할 수 있어요"(편집 화면은 이미 샘플 사진을 자동 등록). 게시 말풍선과 같은 모양, 꼬리는 가운데.
- 커밋: feat/consent-sample-bubble f4334dc(origin/prod 기준), dev 206b105. tsc 0. 개발 서버 iPhone13 WebKit 캡처로 말풍선 1개·화면 안(390px 중 76~314) 확인. 실기기 미확인.

## 2026-11-20 게시하기 말풍선 흰 배경 겹침 수정 (dev만, 운영 미배포)
- 사용자 제보(실기기 캡처): 체험 편집 하단 sticky 바(.rewardPublishActions, 흰 배경) 안에 말풍선이 들어가 바가 커지고 위 콘텐츠(AI 사진 편집 카드)를 가림.
- 수정: 말풍선을 바 위로 absolute 배치(배경 없음, pointer-events:none), 바는 버튼만 덮음. 맨 아래까지 스크롤 시 겹치지 않게 바 margin-top 44px. fix/publish-bubble-backdrop 24d38f7(origin/prod 기준), dev 1d3ed0b.
- 개발 서버 iPhone13 WebKit 측정: 흰 바 높이 69px(말풍선 제외), 맨 아래 스크롤 시 카드(245~318)와 말풍선(436~471) 겹침 없음. 남은 점: 첫 화면에서 sticky 바 자체가 화면 맨 아래 콘텐츠를 덮는 것은 sticky 특성상 그대로.

## 2026-11-20 체험 게시 화면 '결과 공유' 버튼 (시안 B, dev만, 운영 미배포)
- 사용자 요청: 진짜 내 사진이면 게시가 부담돼 등록까지 안 이어짐 → 게시 화면에도 결과 공유. 시안 A(사진 위 아이콘)/B(하단 나란히)/C(안내 카드) 중 B 선택.
- 구현: AI 결과 사진이 첨부돼 있으면 하단에 [결과 공유](1) + [지금 게시하기](1.4). 공유 보상 대상이면 말풍선 "게시 대신 공유만 해도 이용권 3장"(왼쪽, 공유 버튼을 가리킴), 아니면 기존 게시 말풍선. 공유창·보상은 AI 결과 화면과 같은 AiResultShare·shareReward.claim(하루 한 번) 재사용, 보상 시 "이용권 3장을 받았어요!" 창. AI 결과가 없으면 버튼 없음.
- 커밋 feat/editor-share-button(origin/prod 기준) → dev dabc9c2. 테스트 'guest editor share button' 통과(버튼 제거 시 실패 대조), studio-management 32/33(28번 기존 실패). 개발 서버 iPhone13 WebKit: 버튼 16~166 / 게시 174~374, 말풍선 왼쪽, 공유 시트 열림. 실제 공유·보상 지급은 미확인(AI 생성 없이 표시만 바꿔서 확인).

## 2026-11-20 19:0x 배경 '내 사진'·체험 유입 경로 (dev만, 운영 미배포)
- 사용자 요청: ① 올린 장소 사진을 결과 배경으로 합성(결정: AI 자동 판별 대신 배경 탭에서 사용자가 고름) ② 콘솔 체험 히스토리에 유입 경로.
- ①: 배경 탭 [실내·아웃도어·내 사진]. 내 사진=원본 외 올린 사진 + '배경 사진 올리기'(uploadContentMedia). 선택 시 배경 프리셋 대체(배경 1개), 요청에 backgroundMediaId. 서버는 본인·완료·미삭제·원본과 다른 사진만, 개인 배경 참고(LIBRARY_REFERENCE_RULES.background)로 첨부·안전검사, 공용/보관함 배경과 동시 불가. 테스트 platform-ai-photo 'own background photo'(첨부 제거 시 실패 대조), 전체 실패 8건은 운영 코드 기준선과 동일.
- ②: 탭 첫 페이지와 유입(외부 사이트 host·utm_*·첫 경로)을 sessionStorage에 기억(rememberEntrySource), 체험 동의 때 source로 전송 → guest.entry_source 감사(체험당 1회, 감사 허용 키에 referrerHost·utm*·landingPath 추가). 콘솔 목록 '유입' 열·히스토리 '유입 경로'. 이전 체험은 '기록 없음'.
- 개발 서버 확인(Chromium iPhone13 에뮬레이션, WebKit은 맥 로컬망 차단으로 대체): 배경 탭 내 사진 업로드·선택, 가로 넘침 없음(scrollWidth 390). 콘솔 목록·히스토리 '당근 · utm_source=daangn · … · 첫 페이지 /service/landing-ai-image-generation'. 실제 AI 생성(배경 합성 결과)은 비용 때문에 미실행.
- 같은 수정: 생성 방식 안내 두 문장 사이 띄어쓰기 누락(운영에도 있음) 수정 — 운영 배포 필요.
- 개발 배포 중 Node SIGSEGV(빌드·단순 연산 반복 실패)가 재부팅 직후 20여 분 지속 후 사라짐. 하드웨어 변경 없음(사용자 확인), 커널·패키지·도커 변화 없음. 원인 미확정.

### 2026-11-20 14:3x 체험 UX 3건 운영 배포 (front trial-ux-20261120)
- 사용자 지시 "운영 모두 배포": ① 체험 작성 브라우저 임시저장(24시간, 게스트 번호 일치 시만 복원) ② 동의 화면 샘플 셀카 말풍선 ③ 게시하기 말풍선 흰 배경 겹침 수정. origin/prod에 9212d85·4f4e958·7ba0d9c·6acb51a cherry-pick → prod(GitLab·GitHub).
- 검사: tsc 0, studio-management·contract·content-post-preview 47 통과/2 실패(기존 실패: 운영자 숨김 글, 체험 입력칸). 배포 점검 try·landing 200, deploy OK, 복구본 /Users/ethan/crefans-recovery/20261120/trial-ux-20261120-front 검증 OK.
- 운영 확인: 동의 화면 말풍선 1개(iPhone13 WebKit, 동의는 누르지 않음), 운영 번들에 임시저장 키·owner 비교·말풍선 CSS 포함. 운영에서 체험 시작·복원 실동작은 미확인(운영 체험 데이터·이용권을 만들지 않으려고).
- 14:4x 운영 실동작(사용자 지시 "맥북 시크릿모드에서 테스트", 새 Playwright 컨텍스트 iPhone13 WebKit, 사진 업로드만·AI 생성/게시 안 함): 업로드 후 피드 갔다 복귀 2/10 유지, 쿠키 삭제·재동의 시 이전 임시저장 버리고 새 체험 1장. 게시하기 말풍선이 흰 바 없이 떠 있음. 테스트로 운영에 비회원 체험 2건(업로드 사진 포함)이 생김, 게시물 없음.

### 2026-11-20 16:1x AI 사진 체험 관리·리플레이 연동 운영 배포
- 사용자 지시 "운영배포해": api ai-trials-20261120(07:01Z), front replay-link-20261120(07:09Z), admin ai-trials-20261120(07:11Z). 점검: health·try·landing 200, 무쿠키 guest/replay-session 401, admin /login 200, 무인증 admin/ai-trials 401. 복구본 /Users/ethan/crefans-recovery/20261120/{ai-trials-20261120-api,replay-link-20261120-front,ai-trials-20261120-admin} 검증 OK.
- 운영 실동작: 새 Playwright 브라우저(iPhone13)로 체험 동의 → guest/replay-session 201 recorded:true(운영 체험 1건 생김). 콘솔 화면·PostHog 링크 이동은 사용자 로그인 필요라 미확인.
- 과거분: 사진·게시·생성 횟수는 보관 기간 내 표시, 의상·배경·요청 문장은 30일, 프리셋 이름과 리플레이 링크는 이번 배포 이후분만.

### 2026-11-20 16:3x 결과 공유 버튼 운영 배포 (front editor-share-20261120)
- 사용자 지시 "배포". prod 9fe135e. 점검 try·landing 200, deploy OK, 복구본 /Users/ethan/crefans-recovery/20261120/editor-share-20261120-front 검증 OK. 운영 화면 확인은 아래 결과 참고(체험 1건 생성, 업로드 사진을 AI 결과로 표시만 바꿔 버튼·공유창 확인, 실제 공유·보상 미확인).

### 2026-11-20 17:5x AI 생성 방식 문구 운영 배포 (front method-copy2-20261120)
- 사용자 결정: 빠르게→'느낌만 빠르게', 정밀하게→'디테일 정밀하게', 고른 방식 아래 한 줄 안내(빠르게: 분위기만 빠르게 확인해요. 의상·포즈가 다르게 나올 수 있어요 / 표준: 대부분 원하는 모습에 가깝게 나와요 / 정밀: 의상·얼굴을 가장 꼼꼼하게 맞춰요), 문장 단위 줄바꿈. 기본 선택은 빠르게 유지. 부족 안내 '느낌만 빠르게로 바꾸거나'.
- 검사: tsc 0, studio-ai-photo 실패 18건은 기존 기준선과 동일. 개발 서버 iPhone SE·13 캡처(글자 넘침 없음) 사용자에게 먼저 전송.
- 운영: 1차 method-copy-20261120은 devbox 빌드 중 Next.js 작업자 SIGSEGV로 빌드 단계 중단(운영 무변경), 2차 method-copy2-20261120 deploy OK, try·landing 200, 복구본 /Users/ethan/crefans-recovery/20261120/method-copy2-20261120-front 검증 OK.

## 2026-11-24 AI 사진 편집 닫기 확인 디자인

- 2026-11-24 03:41:47 KST 운영 기준 27082f3, feat/ai-photo-close-modal-polish, 시작 clean. AiPhotoDialog.tsx의 닫기 확인에 사진 변경 확인의 공용 스타일을 적용. 제목·본문·버튼 좌측선 통일, 본문 14px, 특수 괄호 및 중복 X 제거, 계속 보기·닫기 두 버튼 동일 폭. 사진 보존/페이지 이탈·새로고침 안내 및 기존 동작 유지. 사진 변경 확인의 기존 버튼 비율 유지. 배포 요청 대기.
- macOS npm run typecheck, 닫기 및 대상 확인 기존 테스트 2/2, git diff --check 종료 0. Chrome 158.0.8127.36, node .local/close-modal/capture.cjs 종료 0, 320/390px 제목·본문·버튼 좌표 일치, 본문 14px, 버튼 46px·동일 폭·넘침 없음, 계속 보기·닫기·재열기 확인. 초기 스크립트는 숨은 헤더 버튼을 잘못 포함해 실패, 선택자를 고쳐 재검증. 목업 사진 생성 사용. PNG 육안 확인 및 SHA-256 c7f5ebe02ede0c88ecdff1202c14e10cd7da43e3d26711f864a64c5474d63ff0. check:docs 종료 1(기존 문서 참조·생성 계약 불일치), .local/close-modal/ 로그. 실제 생성·배포 미실행.

## 2026-11-24 사진 보관함 파일 선택 버튼

- 2026-11-24 03:44:29 KST 운영 기준 27082f3, feat/ai-photo-close-modal-polish의 기존 닫기 모달 미커밋 작업 보존. AiPhotoLibrary.tsx에서 브라우저 기본 파일 입력 위젯을 숨기고 기존 공용 Action secondary와 plus/refresh 아이콘으로 사진 선택/다른 사진 선택 버튼 표시. 버튼에서 기기 파일 선택기를 열고 기존 형식·제목 자동 입력·미리보기·저장 경로 유지. photo-library.module.css의 구 파일 입력 스타일 제거, 버튼 최소 높이 44px. 제품 배포는 요청 시 진행.
- macOS npm run typecheck, git diff --check 종료 0. Chrome 158.0.8127.36, node .local/photo-library-picker/capture.cjs 종료 0, 320/390px에서 네이티브 입력 숨김, 44px 선택 버튼 클릭으로 단일 파일 선택기 호출, 파일 선택 및 제목 채우기·사진 교체 시 편집한 제목 유지·새 미리보기 디코딩·목업 저장 확인. 초기 브라우저 검사 선택자 중복 및 새 미리보기 로딩 대기 수정 후 통과. PNG 육안 확인, SHA-256 95baabdb4830ed668908fed66ad45761fff79f6b97b64ed2e45d919d978c3959. check:docs 종료 1(기존 문서 참조 및 계약 불일치), 로컬 .local/photo-library-picker/ 로그. 실서비스 업로드·배포 미실행.

## 2026-11-24 사진 보관함 공용 업로드와 동영상 장면 선택

- 2026-11-24 03:52:48 KST, crefans_front 기준 27082f3, feat/ai-photo-close-modal-polish. 기존 닫기 모달 변경은 미커밋 상태로 보존. AiPhotoLibrary.tsx의 파일 업로드에 게시물 작성과 같은 MediaUpload를 사용하고, 보관함은 사진 한 장씩 저장하는 기존 계약에 맞춰 0/1을 표시. 새 사진 모달의 콘텐츠와 제목 좌측 정렬. AiPhotoVideoFrame.tsx에서 동영상 슬라이더로 고른 장면을 미리 보고 JPEG 한 장으로 저장. 재생 실패 안내와 다른 파일 선택 지원. 브라우저 구현 참고(2026-11-24 확인): https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/seeked_event 및 https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage
- macOS 15.2·Node 22.7.0·Chrome 158.0.8127.36, `bash .local/photo-library-picker/run-thumbnail.sh` 종료 0. 320/390px에서 제목·업로드 좌측선 일치, 숨김 입력, 손상 MP4 거부·재선택, 실제 MP4 30.53초 중 30.47초 선택, 프레임과 JPEG의 평균 픽셀 차이 0.27(첫 장면과 선택 장면 차이 4.52), 목업 저장, 일반 PNG 선택 및 제거 확인. 초기 검증에서 읽을 수 없는 영상의 제목이 남는 동작을 발견해, 장면 선택을 완료했을 때만 영상 제목을 자동 입력하도록 수정. 이후 중간 장면 비교의 샘플 구분 기준에 미달해 마지막 장면의 구분 가능한 픽셀로 재검증.
- 390px 캡처 육안 확인, `.local/photo-library-picker/`의 library-media-upload.png SHA-256 0c84ccd769a28aacee362b2702aa72daffe0d3351b7ae9c24edd0476bc1b1b4e, library-video-thumbnail.png SHA-256 9c5b8ac03eddc8f00959cbbe861cc2576545ed122da9b912a0c3fb2d024afa3f. `npm run typecheck`, `git diff --check`, `node --test --test-name-pattern='close with results|deciding a repeatedly edited photo' tests/studio-ai-photo.test.cjs` 종료 0(테스트 2/2). `npm run check:docs` 종료 1(기존 참조 누락·계약 문서 불일치, 같은 디렉터리 video-docs.log). MOV·WebM 및 실제 운영 업로드·배포 미실행.

## 2026-11-24 보관함에서 원본 동영상도 저장
- 2026-11-24 04:02:14 KST, macOS 15.2 / Node 22.7.0, 기준 27082f3 및 기존 보관함·닫기 작업 미커밋 상태. AiPhotoLibrary.tsx에서 장면을 확정할 때 원래 File을 보관하고, 최종 저장 클릭 시에만 영상과 장면 이미지가 /media에 각각 올라가도록 연결. 업로드된 ID는 저장 재시도에 재사용하고, 새 파일 선택·추가 시 초기화. 보관 요청의 sourceVideoId는 선택 필드. 영상 열람 안내를 화면에 표시.
- npm run typecheck 및 git diff --check 종료 0. Chrome 158.0.8127.36, bash .local/photo-library-picker/run-thumbnail.sh 종료 0. 320/390px에서 영상 선택·JPEG 생성까지 업로드 0건, 저장 후 목업 업로드 입력 video_1.mp4 및 video_1-thumbnail.jpg 2건. 손상 영상 거부, 일반 PNG 선택·제거 및 원본 유형 확인. 브라우저 경로는 목업. 이전 단계 check:docs 실패는 기존 참조·계약 문제이며 이 변경에서 생성 계약은 서버 OpenAPI 검증으로 확인. 운영 배포 안 함.
- 연동은 서버 82978ec와 콘솔 24e07ed 기반 feat/library-source-video 작업 트리. 영상은 기존 업로드의 위치 등 메타데이터 제거 및 MOV→MP4 처리를 사용. 실 MOV·WebM·S3 운영 미확인.

- 2026-11-24 04:03 KST, 기준 27082f3 및 미커밋 보관함 작업. 사용자 지정으로 AiPhotoVideoFrame.tsx 장면 확정 버튼을 “이 장면으로 활용할래요”로 변경. macOS 15.2 / Node 22.7.0에서 Python 라벨 정확히 1건·이전 라벨 0건 확인, git diff --check 및 npm run typecheck 모두 종료 0. 이번 문구의 브라우저 확인과 운영 배포는 미실행.

## 2026-11-24 보관함 파일 추가에서 업로드 방식 먼저 선택
- 2026-11-24 04:08 KST, 기준 27082f3 및 기존 작업 미커밋. 보관함 추가 버튼은 ‘파일 추가’ 모달을 먼저 엶. 공용 Action·MediaTypeIcon·MediaUpload로 사진 업로드, 동영상 업로드, 동영상에서 사진 추출 3가지 제공. 동영상 단독 업로드는 장면 선택 없이 보관하고 동영상 목록에서 재생. 추출 모드는 기존 ‘이 장면으로 활용할래요’ 확인 후 JPEG·원본 저장. 보관함의 동영상 항목은 사진 합성 선택으로 사용하지 않음.
- macOS 15.2 / Node 22.7.0 / Chrome 158.0.8127.36. npm run typecheck 및 git diff --check 종료 0. bash .local/photo-library-picker/run-thumbnail.sh 종료 0. 320·390px에서 선택 전 파일 입력 0개, 3가지 선택 표시·넘침 없음, 손상 영상 거부, 추출 JPEG+원본, 일반 PNG 선택·제거, 단독 MP4 1건 업로드 및 보관함 재생 확인. API는 프리뷰 목업. 390px 실구현 캡처 .local/photo-library-picker/library-upload-options.png SHA-256 ec0e1e903ed4345f09822d9c4434edc50997a1dfc0d1ed6441d4320e8eb962f4, 육안 확인. 운영 미배포.

- 2026-11-24 08:28 KST, 최신 origin/dev 기준 통합. 타입 검사 및 보관함·닫기 회귀 테스트 8개 통과. git diff --cached --check 통과.

- 2026-11-24 08:30 KST 개발 배포 완료. GitLab dev 및 devbox 마지막 성공 SHA 55e334f. devbox deploy-dev.sh all 로그 deploy-logs/20261124-083021.log 실패 0, 개발 서버에서 원격 확인 종료 0. 개발 HTTPS 피드 200. 배포 프리뷰 Chrome 158.0.8127.36 320·390px에서 파일 추가 방식 선택, MP4 단독 저장·재생, JPEG 추출·원본 저장 확인(프리뷰 API 대역). 운영 배포 없음.

- 2026-11-24 08:46:56 KST 개발 HTTPS에서 닫기 확인 디자인 재검증. devbox 프론트 55e334f에 모달 TSX·CSS 포함, 원격 확인 종료 0. Chrome 158.0.8127.36에서 node .local/close-modal/capture-dev.cjs 종료 0. 320·390px 제목·본문·버튼 왼쪽 37px, 본문 14px, 버튼 동일 폭·높이 46px, 넘침 없음. 계속 보기·닫기·재열기 동작 확인. 첫 검사에서 앱이 파일을 읽기 전에 다음 단계로 넘어가 실패해 실제 선택기와 첨부 완료 대기 추가 후 통과. 개발 프리뷰 생성 대역 사용. 캡처 .local/close-modal/close-confirm.png SHA-256 d7244376be89292e4c8f67f63e36433ee3fa02e932c03c457d1337736f02fcb9.

- 2026-11-24 08:48:01 KST, 개발 기준 55e334f. AiPhotoDialog.tsx 닫기 확인 버튼을 “네, 닫을래요”로 변경. macOS 15.2 / Node 22.7.0, git diff --check 및 node --test --test-name-pattern="close with results" tests/studio-ai-photo.test.cjs 1/1, 종료 0.

- 2026-11-24 08:50:34 KST 개발 프론트 3dd4456 배포 확인. devbox deploy-dev.sh front 종료 0, 점검 실패 0, 로그 deploy-logs/20261124-084809.log. Chrome 158.0.8127.36에서 node .local/close-modal/capture-dev.cjs 종료 0: 개발 HTTPS 320/390px 정확한 “네, 닫을래요” 버튼으로 닫기와 재열기, 버튼 동일 폭·높이 46px·넘침 없음 확인. 프리뷰 생성 대역. 캡처 SHA-256 fd1fe029052c4f22f7a642cb84dc78a7bd69bb2aca71be05a6f2e628b3a83724. 운영 배포 미실행.

## 2026-11-24 동영상 보관하기에서 로컬 영상 썸네일 표시
- 개발 기준 3dd4456에서 로컬 blob을 공유 MediaUpload에 표시할 때 일시정지 영상 첫 프레임 대신 음소거 인라인 재생 후 JPEG 정지 화면 사용. 원격 미디어와 저장 동작 변경 없음. 준비 중·표시 불가 상태 제공. 재조사 근거: Apple [Audio and Video HTML](https://developer-mdn.apple.com/library/archive/documentation/AudioVideo/Conceptual/Using_HTML5_Audio_Video/AudioandVideoTagBasics/AudioandVideoTagBasics.html), WHATWG [HTML media](https://html.spec.whatwg.org/multipage/media.html), 2026-11-24.
- macOS 15.2 / Node 22.7.0에서 npm run typecheck, git diff --check, node --test tests/media-video.test.cjs(6/6) 종료 0. bash .local/video-thumbnail/run.sh 종료 0. Chrome 158.0.8127.36 및 WebKit 26.0 320·390px 모두 실제 MP4에서 JPEG 240×135와 94~102개 픽셀 색상 확인, 손상 영상 실패 상태 후 교체 확인. 중간 구현은 영상 로딩 이벤트 시점에 WebKit에서 단색 이미지를 반환해 검증 실패, 재생 진행 후 캡처하도록 수정.

- 2026-11-24 08:56:54 KST 개발 프론트 c14ab6e 배포. devbox deploy-dev.sh front 종료 0, 점검 실패 0(deploy-logs/20261124-085426.log). 개발 HTTPS 브라우저 검사 2개 종료 0: WebKit 26.0 QuickTime MOV(AVFoundation 변환 샘플)와 Chrome 158.0.8127.36 MP4 모두 320·390px에서 업로드 전 비어 있지 않은 썸네일 확인. 프리뷰 API 대역. WebKit 개발 캡처 .local/video-thumbnail/thumbnail-webkit-dev.png SHA-256 9cc6e53c57c217691d78fcd9bc227ab58d7885546e34f0510628c5cfb599d203. 실제 iPhone 및 운영 미실행.

- 2026-11-24 08:57:30 KST, 개발 기준 c14ab6e. AiPhotoLibrary.tsx에서 동영상 정보 화면의 운영자 열람 안내 제거. 보관 전 안내에는 계속 표시. macOS 15.2 git diff --check 종료 0, 변경 조건 확인.

- 2026-11-24 08:59:52 KST 개발 프론트 abe4c01 적용. devbox deploy-dev.sh front 종료 0·실패 0, 로그 deploy-logs/20261124-085731.log. 개발 HTTPS Chrome 158.0.8127.36, node .local/photo-library-picker/check-live-dev.cjs: 이전 c14ab6e는 문구 1회 노출로 종료 1, abe4c01은 320/390px 저장된 동영상 정보에 문구 0회 및 저장 전 표시·영상 재생 확인, 종료 0. 프리뷰 API 대역. 운영 미배포.

## 2026-11-24 게시물 작성에서 보관함 사진·동영상 가져오기
- 기준 abe4c01. ManagementPages.tsx와 공용 MediaUpload로 ‘사진·동영상 추가’ 위에 보관함 가져오기 추가. 로그인 작성 화면에서 기존 보관함을 첨부 선택으로 열고, 기존 첨부 ID를 중복 없이 최대 10개까지 저장. 변환 중·실패 영상은 선택 불가. 보관함 자체 수정·재업로드 없이 기존 게시물 저장 경로 사용.
- macOS 15.2 / Node 22.7.0. npm run typecheck, git diff --check, 기존 AI 보관함 테스트 6/6 종료 0. Chrome 158.0.8127.36 / 320·390px, bash .local/post-library-import/run.sh 종료 0. 버튼 위치·넘침 없음, 사진+동영상 선택, 기존 두 ID 중복 방지, 목업 임시저장 확인. 390px 캡처 육안 확인.

- 2026-11-24 09:06:38 KST 개발 프론트 c7bf607, API 5832c2c 배포. devbox deploy-dev.sh all 종료 0·실패 0, deploy-logs/20261124-090401.log. 개발 HTTPS Chrome 158.0.8127.36, 320/390px 프리뷰에서 가져오기 위치, 사진·동영상 임시저장 및 중복 차단, 390px에서 10/10 도달 후 두 추가 버튼 비활성 확인. 로컬 최대 수 검사에서 버튼의 최대한도 라벨 변경을 놓친 선택자 수정 후 개발 서버 검사 종료 0. 브라우저는 프리뷰 대역, 실제 운영 게시·배포 안 함. 캡처 SHA-256 05bc9c9bcd2911894589902e50c37b2f708ef41c6574caabbd783c41a6637540.

- 2026-11-24 09:11:50 KST 기준 c7bf607. 게시물 작성 보관함 가져오기 버튼 아이콘을 공용 Icon.tsx의 폴더로 교체. macOS 15.2 / Node 22.7.0, npm run typecheck 및 git diff --check 종료 0.

- 2026-11-24 09:14:40 KST 개발 프론트 c93cfb2 배포 확인. devbox deploy-dev.sh front 종료 0·점검 실패 0, deploy-logs/20261124-091152.log. Chrome 158.0.8127.36 개발 HTTPS에서 IMPORT_ORIGIN=https://www-dev.crefans.com node .local/post-library-import/check.cjs 실행. 이전 책갈피 SVG 대조는 종료 1, c93cfb2의 폴더 SVG와 가져오기·임시저장 흐름은 320/390px 종료 0. 프리뷰 대역. 캡처 SHA-256 45fc5a71a9e5aa07fb58a9ef976435e9fa6241011f136eafb5caab4129823487. 운영 미배포.

## 2026-11-24 가져오기 화면 추가 버튼과 서버 동영상 썸네일
- 기준 c93cfb2. 보관함 가져오기 중에도 상단 파일 추가로 새 파일을 보관 가능. 서버 JPEG를 동영상 목록·선택 트레이·첨부 및 저장된 동영상 미리보기에 표시. 변환 중인 동영상 목록 자동 재조회. 프리뷰 픽스처 JPEG는 공개 샘플 영상에서 실제 서버 코드로 추출한 360×203 이미지.
- macOS 15.2 / Node 22.7.0, npm run typecheck와 git diff --check 종료 0. Chrome 158.0.8127.36 320·390px에서 파일이 있는 동영상 목록의 파일 추가, 목록·트레이·첨부의 JPEG 디코딩, 임시저장 및 10개 제한 확인. 프리뷰 API 대역.

- 2026-11-24 09:28:41 KST 개발 46d9960 적용. devbox deploy-dev.sh all 종료 0·실패 0, deploy-logs/20261124-092442.log. Chrome 158.0.8127.36 개발 프리뷰 320·390px 업로드 진입·JPEG 목록/트레이/첨부·임시저장 확인(exit 0). 샘플 캡처 .local/post-library-import/library-video-thumbnails.png. 개발 테스트 계정에서 신고 영상의 JPEG HTTP 200 확인(원본 영상·비밀값 미기록). 운영 미배포.

## 2026-11-24 내 프로필 커버에서 내 보관함 열기
- 기준 46d9960. 내 프로필 배경사진 오른쪽 영역에서 글쓰기(크리에이터는 스튜디오) 직전에 내 보관함을 배치. 조회·파일 추가·정보 수정·삭제는 기존 보관함을 관리 모드로 열어 처리. 프로필과 글쓰기의 기존 보관함 API·이미지 최적화 업로드 어댑터 공유. 비로그인 및 타인 프로필에는 표시하지 않음.
- macOS 15.2 / Node 22.7.0. npm run typecheck, git diff --check, node --test --test-name-pattern='library' tests/studio-ai-photo.test.cjs(6/6) 종료 0. Chrome 158.0.8127.36 320/390/1100px 프리뷰에서 커버 위치, 사진 정보, 동영상 썸네일과 정보, 파일 추가 진입 확인. 초기 프리뷰 확인은 크리에이터 mock에 일반 회원 버튼 이름을 기대하여 실패, 스튜디오 버튼 기준으로 정정 후 성공.

- 2026-11-24 09:35:31 KST 개발 5f0866f 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-093208.log. 개발 HTTPS Chrome 158.0.8127.36 프리뷰 320/390/1100px 종료 0, 실제 개발 일반 회원 320px에서 내 보관함이 글쓰기 바로 왼쪽에 있는 좌표 및 기존 영상 썸네일·파일 추가 확인(종료 0). 첫 실계정 스크립트는 로그인 성공 상태를 200으로 고정해 실패, 2xx 및 성공 응답 검사로 수정. 캡처 .local/profile-library/profile-cover.png SHA-256 b6c27bf383e688325b1337437799a51edfebdfbd13ea38f5752be437b611026f. 운영 미배포.

## 2026-11-24 보관함 운영자 문구 제거 및 모바일 장면 추출
- 기준 5f0866f. 사용자 표시 소스 app, components, features, lib, types, public에서 운영자/관리자 및 원본/열람/동영상 조합 조사. 운영자 열람 안내 노출 두 곳(AiPhotoLibrary.tsx 저장 전, AiPhotoVideoFrame.tsx 추출) 삭제. 운영 콘솔 접근·보관 API 동작 유지.
- AiPhotoVideoFrame.tsx에서 영상 메타데이터나 seeked 신호로 미리보기를 활성화하지 않고 음소거 인라인 재생 뒤 실제 프레임을 캔버스에 표시. 슬라이더 위치를 옮기면 새 프레임을 받으며 이전 응답 무시, 현재 프레임 준비 전 확인 잠금, 확인 시 표시된 캔버스를 JPEG로 저장. 자동 재생 제한 시 미리보기 시작 버튼. CSS 프레임 및 로딩 상태. 2026-11-24 확인 [WebKit 비디오 정책](https://webkit.org/blog/6784/new-video-policies-for-ios/), [MDN requestVideoFrameCallback](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement/requestVideoFrameCallback).
- macOS 15.2 / Node 22.7.0, npm run typecheck 및 git diff --check 종료 0. bash .local/frame-extraction/run.sh 종료 0. 7초 2장면 시험 MP4(Chrome 158.0.8127.38)·MOV(WebKit 26.0), 320/390px에서 첫 프레임 표시, 중간 및 끝 탐색, 표시 프레임과 추출 JPEG 픽셀 대응, 목업 보관. 320px에서는 자동재생 차단 대역으로 미리보기 시작 버튼 처리 확인. 손상 파일 안내 및 사용자 문구 없음 확인. 구버전 개발 화면은 문구가 남아 검사 종료 1. 초기에 장면 차이가 작은 기존 영상 픽스처로 대조가 불명확해 2장면 시험 영상으로 재검증.

- 2026-11-24 09:57:07 KST 개발 프론트 3085283 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-095343.log. macOS 15.2에서 FRAME_ORIGIN=https://www-dev.crefans.com node .local/frame-extraction/check.cjs의 Chrome 158.0.8127.38 MP4와 WebKit 26.0 MOV 검사 모두 종료 0. 개발 프리뷰 320/390px에서 운영자 열람 문구 없음, 실제 영상 픽셀 표시, 슬라이더 탐색, 표시 프레임과 JPEG 대응, 목업 보관 확인. 캡처 .local/frame-extraction/frame-preview-webkit.png SHA-256 905efbe87c5b55772b27e3dba44be59d0a2a50f9aa9fd12dfaf46d6aae491e00. 자동 승인 검토에서 테스트 자격증명 파일 접근이 거절되어 실제 로그인 검사는 미실행. iPhone 실기기 미검증, 운영 미배포.

## 2026-11-24 모바일 내 보관함 연속 스와이프와 큰 썸네일
- 기준 3085283. 내 보관함 기본 분류별 사진 줄을 모바일에서 좌우 화면 끝까지 펼침. 검색 페이지 ChipRow와 동일하게 시작·끝 안쪽 여백 16px, 카드 간격 8px, 근접 스냅. 썸네일은 clamp(136px,38vw,168px)로 크기를 정해 390px에서 약 148px 및 다음 사진 42% 노출. 전체보기 그리드와 데스크톱 규칙 유지.
- macOS 15.2, npm run typecheck·git diff --check 종료 0. Chrome 158 성능과 무관한 터치 이벤트로 가로 스와이프·오탭 없음, WebKit 26.0으로 시작/끝 좌표, 320/375/390/430/1100px와 전체보기 사진 정보 확인. 프리뷰 대역. 배포 전 개발 3085283에서 같은 테스트가 레일과 검색 카테고리 경계 불일치로 종료 1.

- 2026-11-24 10:18:53 KST 개발 프론트 693b5ac 배포 완료. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-101612.log. 동시 dev 변경 ab55a36 위에 재적용. LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-swipe/check.cjs Chrome 158.0.8127.38·WebKit 26.0 모두 종료 0. Chrome 터치 스와이프 및 WebKit 스크롤 끝 위치 확인, 320/375/390/430/1100px 개발 프리뷰. 로컬 Chrome IMPORT_ORIGIN 기반 게시글 보관함 가져오기 320/390px 종료 0. 개발 프리뷰 캡처 .local/library-swipe/library-webkit.png SHA-256 ca0449302b5f5d00d499046c4acf023707a9b2cf88a22bb4042caa30da18c686. iPhone 실기기 미검증, 운영 미배포.

## 2026-11-24 내 보관함 사진·동영상 탭과 업로드 아이콘
- 기준 693b5ac. AiPhotoLibrary 공용 모달에 왼쪽 정렬 사진·동영상 탭, 활성 밑줄, 검색과 업로드를 함께 표시. 탭 개수는 기존 보관함 API의 유형별 전체 수로 조회하고 저장·삭제 후 갱신. 검색어와 페이지는 타입 전환 시 초기화. 사진 분류, 가로 썸네일 줄, 가져오기는 기존 동작 유지.
- 상단 플러스 버튼 라벨을 업로드로 변경. 파일 추가 메뉴의 동영상에서 사진 추출에 공용 Icon의 가위 선 아이콘 사용. 글쓰기와 프로필에서 동일 컴포넌트 사용.
- macOS 15.2 / Node 22.7.0. npm run typecheck와 git diff --check 종료 0. Chrome 158.0.8127.38 / WebKit 26.0 320/390/1100px 프리뷰에서 타입별 전체 수, 왼쪽 정렬과 활성 밑줄, 전환, 검색어 초기화, 삭제 후 0개, 업로드 및 가위 아이콘 연결 확인. 프리뷰 대역.

- 2026-11-24 10:31:15 KST 개발 프론트 45e7474 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-102848.log. LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-tabs/check.cjs Chrome 158.0.8127.38·WebKit 26.0 320/390/1100px 종료 0. 구버전 개발 693b5ac는 신규 탭 부재로 종료 1. 로컬 check-attachment.cjs 320/390px 사진·동영상 가져오기, 중복 제한, 10개 제한, 임시 저장 종료 0. 개발 프리뷰 캡처 .local/library-tabs/library-tabs-webkit.png SHA-256 851fb69ee42462386c7c97bfd3fed06fc4356d46d87324a9adf4f311e107f7d2. 개발 프리뷰 대역, iPhone 실기기 및 운영 미검증·운영 미배포.

## 2026-11-24 내 보관함 동영상 3열 그리드
- 기준 45e7474. 동영상 탭 목록을 AiPhotoLibrary의 사진 전체보기와 동일한 3열 정사각 그리드로 배치. 실제 동영상 썸네일과 재생 표시, 하단 영상명·상태, 첨부 선택 표시 사용. 썸네일이 없거나 읽기 실패 시 재생 아이콘 표시. 보관함 정보·검색·페이지와 게시글 첨부 동작 유지.
- macOS 15.2 / Node 22.7.0, npm run typecheck·git diff --check 종료 0. Chrome 158.0.8127.38·WebKit 26.0 320/390/1100px 로컬 프리뷰에서 실 JPEG 디코드·정사각형, 3열, 동영상 정보 및 검색 확인. 390px에서 대역으로 동영상 3개를 추가해 네 번째가 다음 행으로 배치되고 썸네일 없는 영상도 표시되는 것을 확인. 구버전 개발 45e7474는 실제 1열로 종료 1.

- 2026-11-24 10:36:32 KST 개발 프론트 0450f5e 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-103408.log. LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-video-grid/check.cjs Chrome 158.0.8127.38·WebKit 26.0 320/390/1100px 모두 종료 0. 로컬 Chrome 첨부 대역 검사 320/390px 종료 0. 개발 프리뷰 캡처 .local/library-video-grid/video-grid-webkit.png SHA-256 8fb471d0c2e0abc6781fd719246a8e47fad605f99c668266cce009970805ba40. 실기기 미검증·운영 미배포.

## 2026-11-24 가져올 파일 하단 고정과 가져오기 전 미리보기
- 기준 0450f5e. 게시글 첨부용 AiPhotoLibrary에서 목록만 스크롤하도록 분리, 하단 가져올 파일 라벨·88px 가로 썸네일·이름·제거 및 가져오기 버튼 고정. 모바일 화면 아래 안전 여백 유지, 데스크톱 모달 높이 85dvh 이내. 보관함과 선택 영역 모두 사진 보기·영상 재생 별도 버튼, 미리보기는 선택 상태에 영향 없이 공용 Dialog에서 열림. 영상 controls·inline 재생과 닫을 때 정지, 미리보기 실패 메시지 적용.
- macOS 15.2 / Node 22.7.0. npm run typecheck 및 git diff --check 종료 0. Chrome 158.0.8127.38·WebKit 26.0 로컬 프리뷰 320×568, 390×844, 1100×844에서 88px 썸네일, 긴 목록 스크롤 동안 하단 버튼 위치, 선택 전·후 사진 표시 및 네이티브 재생 시간 증가, 선택 유지·제거·첨부 확인. 구버전 개발 0450f5e는 가져올 파일 라벨 부재로 종료 1.

- 2026-11-24 10:44:05 KST 개발 프론트 7d82af8 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-104135.log. LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-stage/check.cjs Chrome 158.0.8127.38·WebKit 26.0 320×568/390×844/1100×844 모두 종료 0. 네이티브 영상 시간 증가·닫힘, 사진 디코드, 목록 독립 스크롤과 가져오기까지 프리뷰 대역 확인. 로컬 Chrome 첨부 대조 check-attachment.cjs 320/390px에서 중복·10개 제한 및 임시저장 종료 0. 캡처 .local/library-stage/stage-webkit.png SHA-256 70cf1f90e1ee7a31cf9b4b93fa63843545b104396a6ecdac5b33abff32bf216a. iPhone 실기기 미검증·운영 미배포.

## 2026-11-24 보관함 썸네일 이름 공통 오버레이
- 기준 7d82af8. 보관함 사진 줄·그리드, 동영상 그리드 및 가져올 파일 썸네일에 기존 저장 이름을 하단 어두운 그라데이션 위 흰 글씨로 표시. 트레이의 보기·재생은 상단으로 이동. 긴 이름은 말줄임 표시하고 전체 이름은 미리보기 제목·접근성 레이블에서 확인 가능.
- 기존 AiPhotoLibrary의 ID+title 저장과 server-library-upload-dev src/platform/ai-photo-library.ts의 metadata.aiLibrary.title 저장·조회 확인. 저장 계약과 DB 구조 유지.
- macOS 15.2 / Node 22.7.0, npm run typecheck·git diff --check 종료 0. Chrome 158.0.8127.38·WebKit 26.0로 로컬 프리뷰 320/390/1100px 사진·영상 목록과 트레이의 흰 글자·그라데이션·하단 좌표, 미리보기·재생·가져오기 확인. 390px에서 기존 사진·영상 이름을 각각 바꿔 저장하고 보관함 재진입 시 다시 표시되는 것 확인. 구버전 개발 7d82af8은 사진 캡션 부재로 종료 1.

- 2026-11-24 10:48:32 KST 개발 프론트 cd6156c 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-104602.log. LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-names/check.cjs Chrome 158.0.8127.38·WebKit 26.0 320/390/1100px 종료 0. Chrome 390px check-upload.cjs로 새 사진·영상에 지정한 이름 표시 및 정보 화면 재조회 종료 0. 개발 프리뷰 대역, 실기기 미검증·운영 미배포. 캡처 .local/library-names/stage-webkit.png SHA-256 080e1b53f2e964a1fc9c803164a57c031fda9a1b56e5d727156cb724c7de7a6c.

## 2026-11-24 보관함 관리 버튼과 상세에서 재생·전체보기
- 기준 cd6156c. 사진·영상 가져오기 목록과 선택 영역의 보기·재생 버튼을 관리로 변경하고 기존 사진·동영상 정보 모달로 연결. 프로필 관리에도 동일한 버튼 제공. 정보 모달에는 사진 전체보기와 영상 재생 동작 노출. 상세에서 영상 썸네일만 표시하다 재생을 누르면 재생을 시작하고, 모바일 미디어 뷰어는 전체화면. 기존 이름·분류 저장 및 삭제 사용.
- 첨부로 선택한 파일의 이름 저장은 선택 항목에 새 데이터를 반영하고 삭제는 해당 항목을 제외. 정보 저장에서 현재 탭 유지. 첨부 썸네일의 본문 클릭·선택 해제와 가져오기 제한 유지.
- macOS 15.2 / Node 22.7.0. npm run typecheck·git diff --check 종료 0. Chrome 158.0.8127.38·WebKit 26.0 로컬 프리뷰 320/390/1100px에서 목록과 선택 영역의 관리, 상세에서 사진 디코딩·재생 시간 증가, 뷰어 닫고 상세 복귀, 선택 유지와 가져오기 확인. 390px에서 선택한 동영상 이름 변경 즉시 반영 및 선택 사진 삭제 후 선택 영역 제외 검증. 구버전 개발 cd6156c는 관리 버튼 없음으로 종료 1.

- 2026-11-24 10:54:27 KST 개발 프론트 0b7c2fa 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-105133.log. LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-manage/check.cjs Chrome 158.0.8127.38·WebKit 26.0 320×568/390×844/1100×844 종료 0. 로컬 프로필 상세·업로드 검사와 node --test --test-name-pattern=library tests/studio-ai-photo.test.cjs 6/6 종료 0. 기존 단위 테스트의 총 11회 조회 가정을 탭 개수 조회 2회 포함 검사로 교정. 개발 프리뷰 대역, iPhone 실기기 미검증·운영 미배포. 캡처 .local/library-manage/detail-webkit.png SHA-256 681fbac7d64bc2dfa44163767b72af307db5fe0c8c563515ee2e2a47920c26de.

- 2026-11-24 10:55:20 KST 보관함 소프트 삭제 재확인. 프론트 67da4b1(배포 0b7c2fa), 서버 소스 bd7689b(기존 PROGRESS 수정만). 프론트 lib/api/photo-library.ts와 서버 src/platform/ai-photo-library.ts에서 사진·동영상이 동일한 remove 경로를 거쳐 metadata.aiLibrary.active=false 및 deleted/deletedAt 갱신하고 조회에서 제외됨을 확인. 개발 프리뷰 Chrome 158.0.8127.38로 LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-manage/check.cjs 및 .local/library-tabs/check.cjs 각각 종료 0. 사진 선택 영역 제외 및 동영상 개수 0·빈 상태 확인. 대역 검사, 실제 DB 변동이나 재배포 없음.

## 2026-11-24 PostHog 보관함·작성·AI 편집 기록 위치 확인
- 2026-11-24 11:17:31 KST, 프론트 67da4b1(기존 작업 로그만 미커밋), 서버 권한 변경 브랜치의 legal-documents.ts 9조 ④과 프론트 lib/analytics/posthog.ts, components/service/PostHogAnalytics.tsx 대조. 녹화 대상 경로·입력 마스킹 및 DOM 이미지 삽입은 브라우저 SDK 코드, 프로젝트의 리플레이 활성화·샘플링은 PostHog 설정. /service/me는 현재 녹화 목록 밖, 글쓰기 스튜디오 및 그 안의 AI 편집은 목록 안. 새 /library-file 주소는 인라이너의 /file 검사에 미포함. 다른 작성자의 멤버십 전용 미디어 차단 및 민감 입력 마스킹은 현재 코드에 존재.
- macOS 15.2 / Node 22.7.0, node --test tests/posthog.test.cjs 종료 0(21/21, SDK 대역). 공식 Web SDK 및 Session Replay 문서 확인([SDK masking](https://posthog.com/docs/libraries/js/reference), [자산 URL 제한](https://posthog.com/docs/session-replay/troubleshooting)). 회원 사진·영상을 남기지 않는 처리방침 소스와 코드 주석/기존 예외에 차이가 있어 실제 회원 이미지 수집 범위 확대 보류, 샘플 기반 확인 여부 질의. PostHog 프로젝트 및 실제 업로드 변경 없음.

## 2026-11-24 보관함 PostHog 리플레이 옵션
- 기준 67da4b1. 프론트 SDK에 NEXT_PUBLIC_POSTHOG_MEMBER_LIBRARY_REPLAY=true 빌드 옵션 추가(기본 false). 내 프로필은 보관함 모달을 열 때만 녹화를 시작하며 포털 외부 프로필 DOM은 차단. 기존 글쓰기·AI 편집 녹화 경로 안에서는 인증된 /library-file·/thumbnail 사진과 영상 포스터를 리플레이에 포함할 수 있음. 타인 유료 미디어·민감 입력·요청 인증 내용은 기존 차단, 비회원에게는 신규 경로 인라인 금지. 영상 전체 대신 포스터 표시.
- macOS 15.2 / Node 22.7.0. npm run typecheck, git diff --check, node --test tests/posthog.test.cjs 23/23 종료 0. Chrome 158.0.8127.38로 .local/posthog-library/browser.cjs 실행 종료 0, 합성 WebP를 실제 캔버스 JPEG로 변환, 프로필 바깥 및 비밀번호 제외, 열기/닫기 SDK 호출 확인. 브라우저 SDK 대역, 실제 PostHog API 미호출. [PostHog Web SDK](https://posthog.com/docs/libraries/js/reference) 확인 2026-11-24.
- 저장소 개인정보처리방침과 수집 범위가 일치하기 전 신규 회원 미디어 옵션은 꺼 둔다. 운영·PostHog 프로젝트 설정 변경 없음.

- 2026-11-24 11:47:30 KST 개발 프론트 decaa1e 적용. devbox deploy-dev.sh front 종료 0·실패 0, deploy-logs/20261124-114454.log. PROFILE_LIBRARY_ORIGIN=https://www-dev.crefans.com node .local/library-manage/check-profile.cjs Chrome 158.0.8127.38 개발 프리뷰 320/390/1100px 진입·사진 정보·영상 썸네일·업로드 종료 0. 신규 회원 녹화 옵션 비활성, 실 PostHog 전송·운영 미실행.

## 2026-11-24 12:03:50 KST 보관함 개발 PC 3회 재확인 및 사용자 문구 점검
- 배포 프론트 decaa1e·서버 94ad7c7, 프론트 PROGRESS만 미커밋. devbox Rocky 9.9 위 Playwright Docker v1.65.1-noble / Chromium 159.0.8154.6 / Node 26.13.1. 개발 컨테이너로 임시 루프백 HTTP 프록시 연결 후 bash .local/library-devbox/run.sh 실행 종료 0. 320/390/430px 3회, 각 업로드·저장명 재조회, 3열·사진 전체보기·영상 재생·가져오기·선택 사진 삭제, 영상 장면 추출·JPEG 일치·보관, 모두 통과(9/9). devbox 호스트 Chromium은 시스템 라이브러리 누락, 공개 주소는 컨테이너에서 타임아웃, 내부 비보안 호스트는 Web Crypto 지원이 없어 실패한 뒤 루프백으로 통과. 브라우저 프리뷰 대역만 사용. 로그 .local/library-devbox/devbox-verified.log SHA-256 4cd1320e521976cecc74f3b788e1b73dc31a92d58ea974240e10cebaa479b07c.
- 사용자 앱 app/components/features/lib/public에서 운영자·관리자 열람/원본 문구(한국어 및 영문 조합) 정적 검색. 내 보관함 관련 0건으로 확인. 입금 확인·이용권 알림은 관련 외. 운영 콘솔의 원본 열람과 회원 UI 문구는 별도.
- PostHog 단위 tests/posthog.test.cjs 23/23 종료 0. 신규 보관함 옵션은 기본 false이지만 기존 회원 녹화 경로가 /file 및 blob 등의 이미지 삽입을 허용해 실제 SDK 활성 프로젝트에서는 회원 미디어를 캡처할 수 있음. 개인정보처리방침 소스 9조 ④와 동작 범위 불일치. PostHog Cloud의 실가입 설정·기존 녹화 내용 미검증. 화면·배포·프로젝트 변경 없음.

## 2026-11-24 12:54:56 KST 보관함 5회 추가 테스트·다각도 재검토
- 배포 프론트 decaa1e·서버 94ad7c7, 양쪽 변경 PROGRESS만. devbox Rocky 9.9, 기존 Playwright 컨테이너 v1.65.1-noble, Node 26.13.1·Chromium 159.0.8154.6. 컨테이너 내부 루프백으로 개발 컨테이너 /preview 연결. .local/library-devbox/run-five.sh 360/375/393/414/428px 서로 다른 5회, 각 관리·가져오기·삭제, 사진·영상 업로드와 제목, 영상 장면 추출의 3개 체크 모두 통과(15/15, 종료 0). 개발 프리뷰 합성 미디어, 로그 .local/library-devbox/devbox-five.log SHA-256 af311c6ebce73e064b45476d5fe5390eb27f43daaa549b99ff3e1f5defb9dbc5.
- node --test tests/posthog.test.cjs 23/23 종료 0. app/components/features/lib/public 정적 문구 조사에서 보관함 운영자 원본 열람 안내 0건, 입금 문구는 범위 외. 회원 미디어의 기존 인라인 캡처 코드와 개인정보처리방침 불일치 계속 확인. PostHog Cloud 녹화 데이터·실기기 미검증, 제품 코드 변경 없음.

## 2026-11-24 보관함 동영상 상세 레터박스 및 개발 화면 모음
- 기준 decaa1e. photo-library.module.css의 동영상 정보 썸네일은 16:9 고정 프레임과 검은 배경, object-fit:contain을 적용. 별도 동영상 재생 화면은 같은 비율과 검은 배경, 화면 높이 제한 유지. 사진 미리보기와 보관함 목록은 기존 스타일.
- macOS 15.2 / Node 22.7.0. npm run typecheck·git diff --check 종료 0. Chrome 158.0.8127.38·WebKit 26.0, 390×844과 1200×820에서 합성 180×320 JPEG·WebM의 상세 및 실제 재생을 픽셀 검사해 양옆 검은색과 16:9 틀, 중앙 영상 표시 확인. 구버전 개발은 16:9 검사 종료 1. 로컬 프리뷰 사진·영상 보관, 컷 추출, 가져오기 스크린샷 캡처 통과.
2026-11-25 KG이니시스 통합인증 — 8867fc5 기준. 별도 인증 창과 서버 결과 확인 연결. tsc --noEmit --incremental false 종료 0. 운영 실인증 미실행.

2026-11-25 개발 포트원 카드등록 창, 회원 멤버십·AI 구독 및 개발 본인확인 진입점. 2a8bb4f 기반. 카드등록 회귀 테스트 6개 통과. 실제 카드 발급과 청구는 사용자 인증 후 별도 확인.

2026-11-25 보관함 동영상 대기 안내 (기준 88ae083). 미리보기 준비·장면 탐색·사진 추출과 저장 시 실제 동영상 업로드를 구분해 표시. npm run typecheck 및 git diff --check 통과. node --test tests/library-video-loading.test.cjs tests/media-upload.test.cjs tests/media-video.test.cjs 18/18 통과. 느린 탐색은 모의 비디오 이벤트로 검증. 실기기 및 배포 미검증.

2026-11-25 보관함 저장 공통 로딩바 (기준 b185253). 사진·영상·추출 사진·정보 수정의 save 요청 동안 네이티브 모달로 로딩바를 표시하고 finally에서 해제. 삭제에는 적용하지 않음. npm run typecheck, git diff --check 통과. 관련 미디어 테스트 18/18. Playwright Chromium/WebKit 390×844에서 컴포넌트 마크업으로 스크롤된 편집 모달 위 중앙 배치·최상단·불확정 진행바·닫은 후 편집 모달 복귀 확인. 서버 업로드 실측과 실기기 검증·배포는 미실행.

2026-11-25 AI 결과 자르기 확대 및 위치 안내 (기준 3e58c09). 스튜디오 .root img 너비 상한과의 우선순위 충돌을 자르기 이미지에 한해 해결. 의상 프리셋 손가락 안내를 공용화해 이동 가능한 자르기 틀에서 첫 터치 또는 애니메이션 종료까지 표시. 모바일 390×844 Playwright WebKit/Chromium에서 기존 CSS와 수정 CSS를 각각 6비율×3배율×3위치로 검사. 각 엔진 빈틈 26/54→0/54. npm run typecheck, git diff --check, 자르기 집중 테스트 3/3 통과. 전체 자산을 포함한 테스트용 체크아웃에서 node --test tests/studio-ai-photo.test.cjs 전후 각각 통과 85·동일 실패 20·제외 3. 실기기 및 배포 미실행.

2026-11-25 내 프로필 내 보관함 위치 (기준 f760302). 기존 열기 동작을 배경사진 우측 하단 버튼 그룹으로 이동. npm run typecheck 및 git diff --check 통과. node --test tests/my-profile-actions.test.cjs tests/profile-media.test.cjs 3/3 통과. 회원·크리에이터 프로필에서 보관함 버튼이 하나이며 배경 사진 변경 바로 앞에 있는지 검사. 배포 전.

2026-11-25 회원 피드 배너 개발 배포. 제작 시안의 사진 편집 전후 이미지와 파란 보관함 이미지를 사용. 회원 카테고리 아래 AI 사진 편집, 첫 게시물 뒤에 보관함 한 번. 두 버튼은 비회원 배너의 빛줄기 효과 재사용. 개발 8018342 (deploy-dev.sh front 실패 0, 20261125-020355.log). 타입 검사와 diff 검사 통과. 실제 개발 WebKit 390×844 테스트 회원에서 DOM 순서, 버튼 애니메이션, 화면 너비, 클릭 후 AI 편집 및 보관함 대화상자 확인. 비회원 배너 확인. 이미지 2개 모두 200 image/webp. 운영 미배포.

2026-11-25 보관함 저장 전 썸네일 전체보기 (38130e6 기준). MediaUpload의 onPreview를 기존 모바일 전체 화면 뷰어에 연결. 선택한 로컬 파일을 사용하며 추출한 사진의 제목과 파일은 미리보기 닫은 뒤 유지. 타입 검사 및 git diff --check 통과. node --test tests/library-draft-preview.test.cjs tests/media-upload.test.cjs 12/12 통과. 추출 결과 선택 후 썸네일 열기·닫기를 컴포넌트에서 검증. 실기기·배포 전.

2026-11-25 홈 피드 두 번째 게시물 바로 아래에 회원·비회원 공통 쿠팡 파트너스 추천 캐러셀 1058796을 한 번 표시한다. 실제 피드 열 너비로 위젯을 요청하고 광고·제휴 안내를 상단에 둔다. 한 건 이하인 피드에는 삽입하지 않는다.

2026-11-25 상점 AI 이용권 횟수형을 구독형 위로 이동. 횟수형 상품과 구매 확인창에 프로필과 같은 /brand/ai-photo/review/ticket.webp 적용. npm run typecheck, node --test tests/shop-subscription.test.cjs 통과.

2026-11-25 홈 피드 세 번째 게시물 뒤에 상점 배너를 배치했다. 기존 memberBanner와 빛줄기 CTA, 실제 상점 티켓 이미지를 사용했다. 공개 상점 /service/studio/shop 연결. npm run typecheck, 기존 피드 배너 테스트 2건 및 diff 검사 통과. 390px 로컬 컴포넌트 미리보기와 링크 주소 확인. 미배포.

2026-11-25 리뷰 저장 성공 후 AI 사진 생성이 계속되는 대기 화면에 피드와 같은 쿠팡 다이나믹 배너 1개 표시. 사진이 먼저 완료되거나 결과로 이동하면 광고 미표시. npm run typecheck 및 node --test --test-name-pattern='^review:' tests/studio-ai-photo.test.cjs 2/2 통과(생성·리뷰 응답 대역).

## 2026-11-25 — 만들기 직전 선택 확인
- 원본 이미지 하단에 현재 선택된 의상·작품·필터와 직접 입력을 표시한다. 사진 변경·생성 동작은 그대로 사용한다. 많은 옵션은 사진 하단 안에서 스크롤한다.
- prod 기준 작업트리에서 tsc --noEmit --incremental false 및 studio-ai-photo.test.cjs 확인창 검사 2개 통과. 비용이 발생하는 생성 요청은 테스트 대역 사용.

## 2026-11-25 — 운영자 지정 민감 사진
- 게시물 상세에서 콘텐츠 수정 권한으로 첨부 사진별 블러를 설정하고 해제한다. 사진 메타데이터에 저장해 기존 성인·멤버십 권한과 독립시키며 공개 공유 이미지에서는 민감 사진을 제외한다. 자동 판정 공급자 호출 없음.
- 서버 타입 검사, 사진 설정/권한 검사 4개, OpenAPI 런타임 계약 검사 2개, 콘솔 check 68개, 프론트 타입 검사 및 사진별 해제 상태 검사 통과. 운영 데이터 수정 없이 기능 배포.

## 2026-11-25 — 비회원 체험 안내 피드 팝업
승인된 공지 시안을 라이브 피드에 표시. 일반 닫기는 현재 팝업만 닫고 10분 숨김은 브라우저 로컬 저장소에 만료 시각을 기록한다. 다음 피드 진입 시 만료를 검사한다. 프론트 타입 검사 통과. 공개 기간 변경 예정 안내만 배포.

## 2026-11-25 — NSFW관 입장 동의
운영자 지정 사진이 있는 게시물만 서버에서 페이지 처리. 비회원은 공개·비멤버십·성인제한 없는 게시물만 대상. 피드에서 NSFW관 선택 후 동의해야 입장하며 해당 영역에만 블러 해제 컨텍스트 적용. 다른 카테고리나 페이지로 나가면 재입장 동의 필요. 기본 피드의 개별 사진 보기 유지.
권한 판단 근거(2026-11-25): OWASP Authorization Cheat Sheet, Validate the Permissions on Every Request (https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). 동의는 UI 표시 선호이며 서버 콘텐츠 접근 게이트는 계속 사용한다.
프론트·서버 TypeScript 통과, sensitive-photo.test.cjs 2개와 platform-sensitive-room.test.cjs 1개 통과.

## 2026-11-25 — NSFW관 입장 동의 화면
민감한 내용과 블러 해제 범위, 기본 피드로 나간 뒤의 동작을 설명하고 체크한 뒤에만 입장할 수 있게 했다. 공통 다이얼로그를 재사용하고 재입장 시 체크를 초기화한다. 프론트 타입 검사와 sensitive-photo 검사 2건 통과.

## 2026-11-25 — 민감 콘텐츠 사전 안내 범위
NSFW관 입장 문구에 신체 노출·성적 표현, 폭력·유혈, 혐오·차별 표현 및 상징을 예시로 명시했다. 게시 허용 정책 변경 없이 열람자가 판단할 수 있게 사전 고지한다. 2026-11-25 확인: X 안내 https://help.x.com/en/rules-and-policies/notices-on-x , 혐오 이미지 https://help.x.com/en/rules-and-policies/hateful-conduct-policy , YouTube 노출·성적 콘텐츠 https://support.google.com/youtube/answer/2802002 . 프론트 타입 검사 통과.

## 2026-11-25 — NSFW관 방패·하트
입장 확인창에서 기존 AI 사진 편집 민감 안내용 unsafe-input-v1.webp(보라색 방패 위 분홍 하트) 재사용. 자산 육안 확인, TypeScript 통과.

## 2026-11-25 — 피드 NSFW 탭
탭에 플랫 방패·하트를 적용하고 아이콘과 라벨을 20px 중심선에 정렬했다. 피드 표시명은 NSFW, 조회 키는 NSFW관이다.

## 2026-11-25 — 비회원 AI 사진 체험 동의 문구
하루 뒤 피드에서 사라지거나 비공개로 전환된다는 문구를 삭제했다. 동의 화면 소스에서 관련 표현 0건, node --test tests/guest-trial-consent-copy.test.cjs 2건 통과.

## 2026-11-26 — 비회원 체험 게시물 공개 기간
게시 화면에 계속 공개를 고지한 새 클라이언트는 ongoing-v1을 보내고 서버는 글별로 기록한다. 피드·상세·계정 연결에서 하루 경과로 닫지 않는다. 이전 안내로 올린 글의 권한, 숨김·삭제·보유기간은 유지한다. 이전 고지 조건 소급 확대 방지 판단 참고(2026-11-26): https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029334703 . 격리 MySQL에서 48시간 경과·계정 연결·기존 글 비공개 테스트 3건 통과.

## 2026-11-26 — 홈 탭 재선택
홈 재선택 시 모바일은 피드 스크롤 영역, 데스크톱은 창 상단으로 이동한다. 다른 화면에서는 기존 홈 링크로 이동한다. 동작 줄이기 설정은 즉시 이동. 프론트 tsc --noEmit --incremental false 종료 0, node --test tests/gnb-unread.test.cjs 3/3. 로컬 기능 브랜치에서 검증.

## 2026-11-26 — 커스텀 프롬프트 개발 반영
시안 v2대로 공식 심볼·Pretendard Black·그라디언트 커서를 사용하고 입력 안내를 textarea에 연결했다. 홈 재선택과 함께 개발 대상. 타입 검사 통과. GNB·AI 편집 회귀 112건 중 통과 89, 실패 20, 건너뜀 3. 변경 전 동일 명령에서 같은 20개가 실패함을 대조했다.

## 2026-11-26 — 커스텀 프롬프트 소형 워드마크
승인된 시안의 16px 심볼·이탤릭 라벨과 입력 예시를 적용하고 안내글을 제외했다.
## 2026-11-26 — 홈 탭 재선택
홈 재선택 시 모바일은 피드 스크롤 영역, 데스크톱은 창 상단으로 이동한다. 다른 화면에서는 기존 홈 링크로 이동한다. 동작 줄이기 설정은 즉시 이동. 프론트 tsc --noEmit --incremental false 종료 0, node --test tests/gnb-unread.test.cjs 3/3. 로컬 기능 브랜치에서 검증.

## 2026-11-26 — 커스텀 프롬프트 도움말
라벨 우측의 공통 InfoTooltip에 어색한 다리·손 모양을 수정하는 예시를 추가했다. 기존 16px 워드마크가 도움말이 있는 라벨 행에도 적용되도록 선택자를 조정했다. 필드 테스트 6/6, React 렌더에서 초기 닫힘·클릭 시 예시 표시·재클릭 닫힘 확인. 로컬 변경.

## 2026-11-26 — 회원가입 이메일 인증 안내 간소화
이메일 인증 전 휴대폰 번호 밑에 있던 “이메일 인증 후 진행해 주세요.” 문구를 제거했다. node --test --test-name-pattern='phone at signup' tests/crefans-account.test.cjs 종료 0. 문구 제거 및 인증 순서 검증.

## 2026-11-26 프리셋 회원 전용 설정
- 피부 5종 기존 카탈로그 확인. 콘솔 상세에서 개별 설정, 게스트 카드 클릭 시 가입 안내. 서버 생성 전 실제 참조 ID·프롬프트 검증. 기존 항목 기본 허용. 기준 https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html (2026-11-26).

## 2026-11-26 가입 이름 자동 표시
본인인증 결과 이름을 계정 정보에 읽기 전용으로 표시. 이름 없는 응답은 재시도. 가입 테스트 2개 통과. 저장소 전체 타입검사는 기존 모듈 누락, 계정 테스트 중 별도 프로필·컬렉션 실패가 남음.

## 2026-11-26 도우인 쿨핑크 메이크업
기존 가상 모델 makeup-01-v2 참조, Seedream dola-seedream-5-5-261028 요청 021795702455718378c141953f92ec627da9d675fe03be08dab8e로 1장 생성. 384px WebP. 목록 끝에 추가해 기존 카탈로그 ID 유지. 여성 필터·검색 테스트와 운영콘솔 카탈로그 매핑 확인.

## 2026-11-26 메이크업 신규 카드 순서
도우인 쿨핑크에 신규 속성을 지정. 편집기와 랜딩에 NEW 배지, 원본 유지 다음 첫 메이크업으로 정렬. 카탈로그 ID와 기존 성별 필터 유지. makeup shows only 테스트 통과.

## 2026-11-26 개발 동탄 미시룩
일반 9번째 카드 ca7e53. 승인된 시안과 인접 마네킹 카드를 참조해 Seedream 1회 제작(요청 021795704552034c323afa74840446e61be924aaf3459ee403ac8), 512px WebP를 프런트·서버에 동일하게 등록. 일반 의상 선택·생성 요청 등 테스트 4개 통과. 제휴 링크는 기존 일반 검색 대체 경로. 두 얼굴 실합성 미검증.

## 2026-11-27 일반 의상 이름 변경
ca7e53 카드 표시명과 검색명을 신도시 코스튬으로 변경. 일반 의상 선택·생성 요청 테스트 통과.

## 2026-11-27 비율 카드 모바일 시안
편집과 자르기의 공용 비율 선택기를 사진 3열 2행으로 구성. 원본은 입력 이미지, 고정 비율은 승인된 정방형 초상의 실제 비율별 WebP. 검정 반투명 하단 라벨·흰 글자·선택 테두리. ratio choice와 crop geometry 테스트 2개 통과, 390×844 모바일 디자인 시스템에 로컬 카드 스타일을 적용한 캡처 확인. 디자인 검토용, 배포 전.

## 2026-11-27 비율 라벨 그라데이션
하단 검정 그라데이션으로 변경. 390×844 캡처에서 여섯 라벨의 계산된 그라데이션 스타일을 확인했다. 배포 전 시안.

## 2026-11-27 비율별 사진 구도
정방형을 유지하고 네 비율은 Seedream으로 각각 생성한 사진을 적용했다. 390×844 모바일 시안에서 여섯 카드의 표시와 검정 그라데이션을 확인했다. 로컬 디자인 브랜치.

## 2026-11-27 비율 사진 세트 통일
1:1 생성 이미지를 참조해 네 장을 별도 생성했다. 모델·흰 의상·라일락 스튜디오·피치색 원형 조명을 통일했고 16:9는 정면 전신으로 구성했다. 시안 캡처 스크립트에서 여섯 이미지 디코딩 및 그라데이션 검사 통과, 390×844 결과 육안 확인. 다음 단계는 디자인 검토.

## 2026-11-27 원본 카드 인화지 프레임
사용자 입력 사진을 보존하는 원본 카드에 흰 프레임과 별도 라벨을 적용했다. 디자인 검토용 생성 사진으로 390×844 크롬 시안에서 원본 라벨 및 다섯 그라데이션을 확인했다. 배포 전.

## 2026-11-27 원본 라벨 변경
원본 카드의 흰 프레임을 제거하고 공통 그라데이션 위에 Original을 표시. 모바일 시안에서 여섯 라벨 그라데이션 및 Original 표기를 확인. 배포 전.

## 2026-11-27 원본 카드 중앙 타이포
원본 카드의 이미지 입력을 제거하고 중앙 Original과 하단 원본 라벨을 적용. 모바일 시안에서 중앙 문구, 여섯 하단 그라데이션 및 원본 라벨 검사 통과. 디자인 검토 대기.

## 2026-11-27 비율 프리셋 운영 릴리스
승인된 중앙 Original·하단 원본 카드, 다섯 비율별 스튜디오 사진과 그라데이션 적용. 운영 기준으로 분리 이식. 비율 전달·자르기 실패·좌표 검사 3건 통과.

## 2026-11-27 개발 AI 결과 공유
체험 공유 결과는 /r/<code>와 OG 카드로 노출. 결과에서 선택한 공용 프리셋은 기존 체험 handoff에 연결, CTA는 유입 UTM과 함께 랜딩으로 이동. tsc 및 기존 공유 테스트 통과. 개발 검증 대상.

개발 실검증: 2026-11-27 KST, 웹 47d9a11 / API 367a2f2. 가상 인물로 정상 체험 API 1회 생성. 별도 무쿠키 Chrome 390×844에서 결과·OG 제목·이미지 200·코랄 립 선택 및 랜딩 인계 확인. 개발 DB 결과 조회/CTA/공유 랜딩/캠페인 style_share_test 모두 2→3. A 원본 공유 거절 404·B 발급 거절 401·B 원본 파일 접근 403. 링크 모드 포함 단위 4건 통과. 카카오 앱 전송 미실행.

## 공유 결과 체험 안내
실제 샘플 룩으로 무료 체험을 안내하고 프리셋 1개는 전폭 선택 행으로 표시. OG 별도 JPEG 지정. tsc 통과, 기존 공유 테스트 4건 통과.

2026-11-27 결과 링크 최초 공유 및 재공유는 Web Share에 URL만 전달한다. 카드 제목·설명·레터박스 이미지는 OG로 제공한다.

2026-11-27T09:12 개발 검증. 웹 2bce12e / API a5fa489. node /tmp/cf-verify-result-invite.cjs 종료 0. 모바일 Chrome 390×844 재공유 URL 단독, KakaoTalk-Scrap UA JPEG 1200×630 좌우 여백, 체험 CTA 캠페인 유지 확인. 카카오 앱 실발송 미검증.

2026-11-27 공유 결과 OG 제목을 사용자 지정 문구 ‘나 이거 뭐 해봤어? | 크레펜스’로 설정. 개발 배포 후 KakaoTalk-Scrap 응답 확인 대상.
개발 검증 완료(578993e). curl -A KakaoTalk-Scrap/1.0 결과 OG 제목 전체 문자열 일치, 종료 0. 실제 앱 전송 미실행.
2026-11-27 공유 결과 하단에 생성 때 사용한 코스튬의 카탈로그 제휴 링크와 공통 수수료 안내 표시. 375종 중 353종 매핑, 22종 미등록. 전체 매핑 기존 검사 ca7e53에서 실패.
파트너스 콘솔에서 22종 의상별 검색 제휴 링크 발급 후 매핑. 전체 375종 고유 링크 및 대조 검사 2건 통과.
개발 프론트 5e71f90 배포 후 공개 카탈로그 375/375 고유 링크 확인. 로컬 React 렌더 마키마 제휴 카드와 코랄 립 광고 미표시 확인.
2026-11-27 개발 5e71f90 Chrome 390px. 실제 단일 카드 358px, 동일 DOM에 카드 추가한 2·3개 대조는 각 107px(30%), 이미지 1.35:1. 측정 종료 0. 코드 변경 없음.

2026-11-27 결과 배너 ‘AI 코스프레, 0원으로 생성’. 체험 링크를 44px 버튼으로 표시하고 결과 화면 새 창 화살표 제거. 개발 배포 후 모바일 검증.
개발 bb47faa 모바일 Chrome 390px 실제 배너 제목/44px 버튼/화살표 제거/캠페인 도착 검사 종료 0.
2026-11-27 공유 결과의 모든 프리셋 카드를 랜딩과 같은 Dialog/상세 스타일에 연결. 선택 변경은 모달 안에서만 적용, 무료 체험은 기존 캠페인과 선택 인계 사용.
개발 41aef6f 모바일 Chrome에서 코랄 립 상세·선택 해제/복원·캠페인 랜딩 이동 확인(종료 0). 로컬 React 상호작용 검사 1·2·3·5개 목록의 각 카드 확인.
공유 결과 배너 CTA를 단일 영문 Start free trial로 바꾸고 랜딩 primary 버튼 스타일 재사용. 개발 모바일에서 확인.
개발 ff0cafe, 390px Chrome. node /tmp/cf-check-pink-cta.cjs 종료 0. 영문 라벨·#db2777·캠페인 유지 랜딩 이동 확인.
공유 결과 핑크 CTA 문구 사용자 정정: 0원으로 체험하기.
공유 결과 프리셋 상세: 수정 전 개발 모바일 Chrome 본문·백드롭 모두 rgba(0,0,0,0) 재현. 랜딩과 동일한 디자인 변수 적용, 백드롭 변수 미상속 시 표준 오버레이 색 보완.
개발 d5a4753, 390px Chrome. node /tmp/cf-verify-modal-colors.cjs verify 종료 0. 실제 본문 rgb(255,255,255), 백드롭 rgba(32,35,51,0.45), 닫기 확인.
2026-11-27 카카오톡 OG 제목을 대화체로 정정하고 서비스 공식 표기를 적용.
2026-11-27 공유 상세의 목록 점 삭제. 랜딩에서 미소비 인계값으로 브라우저 선택 복원 후 모든 일반 체험 CTA가 현재 상태를 저장. tsc 통과.
개발 f2901db. node /tmp/cf-shared-combo-e2e.cjs 종료 0. 390px Chrome 모달 li 0개, 랜딩 코랄 립 aria-pressed=true, 체험 편집기 여성 선택 후 코랄 립 aria-pressed=true. 이미지 생성 미실행.
공유 결과 하단 CTA를 0원으로 만들기로 변경. 링크 방문자의 회원/비회원 서버 잔량을 조회하며 미조회 시 숫자를 추정하지 않음. 의상 광고는 기존 편집 결과 안내 문구 재사용.
개발 be8594f, 모바일 실제 비회원 API 및 회원 8.5장 응답 대역 검증 종료 0.

2026-11-27 공유 결과 로고 및 콘솔 웹 열기는 해당 환경 서비스 홈 피드로 이동.
동일 변경을 운영 기준으로 분리한 릴리스 브랜치와 개발 이력 동기화.
공유 결과 프리셋 카드 왼쪽 위에 독립 체크박스를 추가. 단일/복수 카드 레이아웃 유지, 모달과 선택 상태 공유.

2026-11-27 상점 공통 상품 목록에서 콩 충전 칩 제거. 상점 탭 회귀 검사 갱신.

2026-11-27 대시보드 게시글·프로필 후원 노출 설정(기본 숨김), 상점 단건·월정액 가격 오름차순과 신규 정기결제 이용불가 표시.

2026-11-27 AI 사진 편집 커스텀 프롬프트 placeholder를 사용자 지정 예시 세 구절로 변경. AiPhotoDialog 입력 속성의 정확한 문구 일치 확인.

2026-11-27 11:04 KST 운영 front prompt-example-20261127 / 5451b5f 배포 exit 0. node /tmp/cf-prompt-placeholder-live.cjs exit 0: 운영 390px Chrome, 세션·업로드 대역, 빈 textarea placeholder 전체 문구 일치.

2026-11-27 결과 의상 카드 디자인 공유, 의상 미연결 시 피드 쿠팡 배너.

2026-11-27 운영 기준 가입 3단계에서 약관 전체 즉시 표시. 전체 동의, 이용약관, 개인정보, 해당 필수 확인, 광고 수신 선택 순서. node --test --test-name-pattern="signup|advertising-consent|referral" tests/crefans-account.test.cjs 8/8(선택 미체크 가입 검증 포함). 운영 미배포.

2026-11-27 13:12 운영 배포 여부 조회만 수행. crefans.com/service/landing-ai-image-generation HTTP 200. 연결된 운영 CSS에서 기존 costumeCard 확인, 신규 presetCaption 없음. 프리셋 캡션 일괄 변경 미배포.
2026-11-27 12:44 KST 760e290 운영 배포 완료. devbox-release.sh front signup-agree-order-20261127 exit 0. node /tmp/cf-agreement-live-final.cjs exit 0. 운영 회원가입 Chrome 390×844에서 동의 5개 순서·초기 미선택·하단 가입 버튼까지 표시·선택 미동의 시 필수만으로 버튼 활성 확인. 인증 응답 대역, 가입 POST 없음. 캡처 /Users/ethan/Pictures/crefans-signup-agreements-live.

2026-11-27 13:17 KST 99d681a preset-captions-20261127 운영 배포 종료 0. node /tmp/cf-preset-captions-live-1127.cjs 종료 0. 운영 랜딩 및 콘솔 프리셋 모바일 Chrome 390px: 캡션 bottom 0px, 흰 글자, 검정 그라데이션 확인. 콘솔 me 응답만 QA 권한 대역.

2026-11-27 공유 결과 이미지 오른쪽 위에 AI 편집과 같은 확대 버튼·전체화면 뷰어 연결. 기준 99d681a. tsc --noEmit --incremental false 및 node /tmp/cf-share-zoom-liveqa.cjs 검증: 390×844, 상단·우측 10px, 44px 버튼, 같은 결과 이미지·닫기·Escape·포커스 복귀 통과(로컬 컴포넌트, 외부 데이터 대역). 운영 배포 전.

2026-11-27 14:04 KST 공유 결과 확대 운영 프론트 배포 result-zoom-20261127 / 22422d1 exit 0. 운영 공개 공유 페이지 JS page-1686bb20810599e7.js HTTP 200 및 버튼 라벨·showModal·heroFrame 확인. 모바일 390×844 로컬 컴포넌트 열기·닫기·Escape·포커스 복귀 재검증 exit 0.

2026-11-27 비로그인 피드·상세·갤러리의 댓글 입력에 로그인 안내, 클릭·키보드 및 답글 진입 시 기존 requireSignIn 모달 연결. 닫힌 댓글·멤버십 권한 처리 보존. tsc 및 기존 댓글 검사 3건 통과.

## 2026-11-27 랜딩·편집기 피부 NEW 동기화
- 기준 be50da2. 두 화면의 공통 AiPhotoCategoryIcon에서 NEW를 렌더링해 같은 말풍선 스타일과 애니메이션을 사용. 기존 편집기 인라인 조건 제거.
- 로컬 node --test --test-name-pattern='shared NEW badge' tests/ai-photo-landing.test.cjs 종료 0 (피부 탭 하나에만 표시), tsc --noEmit --incremental false 진단 0. 랜딩 전체 테스트 중 별도 메인 이미지 교체 단언이 실패. 운영 배포 전.
- 운영 배포 완료 2026-11-27 15:54 KST. devbox-release.sh front skin-new-sync-20261127 종료 0, prod 6d9dea3. node /tmp/cf-skin-badge-live.cjs 종료 0. 실제 운영 랜딩 Chrome 390px·1280px 각각 HTTP 200, 피부 배지 유일성·탭 영역 내 표시·선택 상태 및 대표 이미지 교체 확인.

## 2026-11-27 홈 피드 더 보기
- 현재 목록 다음 페이지가 있을 때 기존 쿠팡 광고 고지·위젯을 버튼 직전에 재사용. 2개 게시물로 끝나는 페이지는 중간 슬롯과 하단 슬롯이 연달아 중복되지 않도록 함. 완료·빈 화면의 페이지 처리 유지.
- 기준 43001c3. tsc --noEmit --incremental false 및 feed-data/feed-cosplay-banner 6건 통과. 로컬 Chrome 390px CSS 단독 검사에서 버튼=본문 374px, 높이 44px, 마지막 게시물→배너 20px, 배너→버튼 16px. 운영 배포 및 실광고 송출 확인 전.

## 2026-11-27 옷·일반·신도시 코스튬 NEW
- 신도시 코스튬(ca7e53)의 카탈로그 isNew로 공통 의상 카드, 카테고리 옵션 및 옷 탭의 NEW를 결정. 피부 배지 유지. 랜딩·편집기 모두 같은 옵션과 카드 사용.
- 기준 8351244. 로컬 tsc --noEmit --incremental false 및 랜딩 NEW 탭 테스트 통과. 일반만 배지 옵션인지, 공통 옷장에서 신도시·리본 메이드 두 장 중 신도시에만 배지가 렌더되는지 검사 통과. 운영 배포 전.

## 2026-11-27 피부 효과 카드 NEW
- 기준 f0a7d4b. 랜딩·편집기 공통 aiPhotoPresetIsNew에서 피부 카탈로그의 효과에 배지를 표시. 로컬 Node에서 aiPhotoPresetPage로 5개 제목 대조 및 원본 유지·미등록 값 제외 검사 통과. 운영 배포 전.

## 2026-11-27 개발 전용 메이크업 스튜디오
- /service/makeup-studio: 기존 가상 얼굴 위에 블러셔·하이라이터를 터치/마우스로 칠하고 추천 위치, 원본 비교, 직전 작업 취소 제공. AI 체험에는 도구별 마지막 색상의 메이크업 문장을 전달하며 브러시 좌표는 전송하지 않는다. 개발 브랜치에만 반영. 로컬 tsc --noEmit --incremental false 통과.

## 2026-11-27 개발 전용 결과 사진 동영상 프리셋
- 프론트 0f541d0, 개발 배포 17:15 KST 시작. deploy-dev.sh front 종료 0, 스모크 실패 0. 로컬 tsc --noEmit --incremental false 종료 0.
- /service/video-studio 샘플 사진, Chrome 390×844 개발 서버에서 클로즈업 5초 720×900, 가로 슬라이드 4초 480×600, 줌 아웃 8초 1080×1350 재생 및 MP4 다운로드 확인. 실기기와 회원 생성 사진은 별도 검증 대상.
- 공식 모델 참조(2026-11-27): https://docs.byteplus.com/en/docs/modelark/video-generation-tutorial . 기본 제안은 5초 720p. 현재는 브라우저에서 사진의 구도를 이동하는 무음 영상으로 사용자 흐름을 시험하며 Seedance 추론은 호출하지 않는다.

## 2026-11-27 결과 동영상 Seedance 개발 연동
- AiPhotoDialog의 실제 결과는 회원/비회원의 영상 API에 결과 ID와 선택값을 보내고 서명된 작업 ID로 상태를 조회한다. 같은 탭에서 생성 중인 작업은 같은 설정으로 재조회할 수 있다. 예시 랜딩은 로컬 렌더를 유지하며 차이를 화면에서 설명한다.
- 개발 소스 tsc --noEmit --incremental false 통과. 링크로 연 원본 영상은 공급사의 임시 URL을 사용한다.
- 영상 프리셋 손 흔들기 기본 선택. 실제 결과 사진은 Seedance로 보내고 샘플에서는 AI 사진 체험으로 안내. tsc --noEmit --incremental false 종료 0.

- 개발 배포 c83cd60 및 a75870a 스모크 실패 0. 실제 개발 페이지 Chrome 390px에서 손 흔들기 aria-pressed=true와 샘플 CTA 확인. BytePlus 실호출 1회 404 InvalidEndpointOrModel.NotFound, 영상 미생성.
- 2026-11-27 개발 샘플 손 흔들기는 실제 Seedance 2.5 출력 MP4를 표시. 크레팬스 마스코트, API succeeded, 108900 tokens, ffprobe H.264 960×960 5.041667초. 실사풍 공개 샘플은 공급자 인물 정책으로 거절.
- 개발 배포 17:55 KST front d1160a7 / server fad4777, 스모크 실패 0. node /tmp/cf-verify-wave-video.cjs 개발 390px Chrome 재생 확인.

- 2026-11-27 개발 영상 편집기 front 9b859bd / API 08bf6f7. 랜딩 → 체험 동의 → 마스코트 원본 업로드 → 박수치기 선택 → Seedance 영상 재생을 모바일 Chrome에서 확인(960×960, 5.041667초). 의도한 인물 사진도 선택 가능하며 공급사가 거절할 수 있다.
- 영상 요청 실패 시 선택한 사진·움직임·길이·품질을 유지하고 오류 안내 아래 재시도와 사진 교체 동선을 표시한다. 개발 서버에만 적용.
- 18:21 KST dev front 9d69b0c, 배포 스모크 실패 0(dev 20261127-181845.log). 390px Chrome에서 영상 제출에 422 응답을 주어 박수 선택 유지, 동일 설정 재요청, 사진 교체 선택창 확인(/tmp/cf-video-cards/retry.cjs 종료 0). 실제 공급자 재호출은 하지 않음.
- 2026-11-27 동영상 편집기의 미리보기·카테고리 아이콘·프리셋 그리드와 선택 표시·품질 선택·생성 버튼을 AI 사진 편집기 공통 컴포넌트와 CSS에 연결. 카테고리 탐색만으로 선택 프리셋을 바꾸지 않는다. 배포 대상은 개발.
- 390px 실화면 점검에서 시작 사진 선택이 기본 select로 남은 것을 확인해 사진 편집기와 같은 원본 썸네일 및 AI 배지로 교체. 모바일 카메라 탭 3개 이미지 로딩과 가로 넘침 없음, 실패 시 선택 유지·재시도·사진교체는 HTTP 422 대역으로 확인.
- 2026-11-27 영상 편집 인물 동작·카메라를 독립 선택/해제하고 커스텀 문구까지 조합. AI 사진 편집기 promptBrand, TextAreaField, 글자수, 툴팁을 재사용. 재시도 조회 키에 두 선택과 문구를 포함. 개발 전용.
- 개발 front 321faac / API 11b3405, 20261127-182920 배포 스모크 실패 0. 모바일 390px에서 박수+클로즈업 선택과 독립 해제, 커스텀 문장·두 선택값 제출 및 실패 후 동일 내용 재시도 확인(/tmp/cf-video-cards/combo-ui.cjs). 서버 조합 검증은 공급자 대역(/tmp/cf-video-cards/combo-contract.cjs), 실영상 검증은 이전 단일 프리셋에 한함.
- 2026-11-27 비회원 영상 편집기의 생성 옵션에 기존 사진 편집기 워터마크 체크박스와 가입 안내 모달을 재사용. 비회원은 항상 체크, 회원은 기존 사진 정책에 맞춰 생략. 개발 전용.
- 개발 front 006c781, API 030b5cd. 모바일 체크 기본값·가입 안내·닫기 유지 테스트 종료 0. 개발 API 컨테이너에서 공급자 테스트 영상(흰 배경) 16/16 프레임 우하단 워터마크, 동시 요청 파일 재사용, 회원 응답 유지 확인. 명령 및 픽스처는 /tmp/cf-video-cards/{mark-ui,test-guest-render}.cjs.
- 2026-11-27 정책 정정: 회원에게도 영상 워터마크 체크박스를 기본 선택해 표시하며 직접 해제 가능. 비회원은 해제 시 가입 안내. 선택을 바꾸면 기존 결과가 초기화되며 서버 요청과 재시도 키에 선택값을 포함한다. 개발 전용.
- 2026-11-27 동영상 편집기 진입 버튼을 ‘AI 동영상 편집’으로 통일. 랜딩 1곳, 글쓰기 2개 분기, 사진 편집 원본 및 결과 2곳에서 정확한 라벨 5개 확인. 개발 배포 대상.
- 2026-11-27 글쓰기의 AI 동영상 편집 버튼을 바로 위 사진 편집 카드의 aiWide/aiActionCopy 및 우측 화살표로 통일. 카메라 아이콘과 영상용 설명을 쓰고 두 카드 간격은 8px. 글쓰기 두 분기에서 같은 버튼 사용. 개발 전용.

- 2026-11-27 개발 영상 편집 기본값을 480p·4초로 낮춤. 카메라 단독 효과는 기기에서 생성하며 비회원 워터마크를 영상에 기록. 인물 동작과 직접 입력은 Seedance로 처리.

- 2026-11-27 동영상 편집 실패 사유를 공통 모달로 표시. 확인 후 설정을 유지하고 재시도할 수 있으며 업로드 진입점에서는 다른 사진 선택 가능. 개발 전용.
- 개발 모바일 검증에서 오류 모달을 닫으면 상위 편집기도 닫히는 현상을 재현. 공통 Dialog는 자신에게 발생한 close 이벤트만 처리하도록 수정.
- 검증: 개발 배포 78ad70a, 실패 0건. 390px Chrome에서 인물 보호 422 모의 응답으로 오류 문구 표시 → 확인 → 같은 설정 재시도 → 다른 사진 선택까지 통과 (error-dialog-ui.cjs, 종료 0).
- 2026-11-27 개인 사진 영상 요청마다 확인 모달 표시. 취소는 전송하지 않으며 확인 후에만 생성. 기존 요청 조회 키 유지.

## 2026-11-28 펄 언더라인·렌즈
개발 기준 4aad36b. 참고 사진의 메이크업만 묘사하고 기존 가상 모델로 Seedream 카드 1장, 가상 블루 그레이 홍채 카드 1장 제작. 기존 촬영컨셉(lens)과 신규 렌즈(contacts)를 구분. 관련 React/카탈로그 테스트 4/4로 네 종류 동시 선택과 전달, 원본 유지, 이미지 존재 확인. tsc --noEmit 통과. 광범위한 기존 테스트 묶음은 기준 브랜치에서도 25건 실패. 실사용자 합성 및 배포 미실행.
- 2026-11-28 개발 배포 완료. devbox 마지막 성공 SHA 프론트 15368b4, API 8c76b7f. 배포 스모크 실패 0. www-dev 390×844 Chrome에서 메이크업 → 펄 언더라인, 렌즈 → 블루 그레이 각각 384×384 이미지 디코딩 확인. 유료 합성 미실행.

## 2026-11-28 화이트 튜브톱 셋업 및 한 손 뒤로 룩북 포즈
일반 의상 c09d74, 서기 포즈 62번. 마네킹 512×512는 서버와 프론트 동일 바이트이며 포즈 마스코트 384×384는 UI용이다. 기존 실제 얼굴 대신 가상 성인으로 Seedream 5.5 카드 제작 2회·실제 편집 프롬프트 합성 2회. 첫 합성에 어깨끈이 보여 이 의상 선택에만 끈 없는 면 튜브톱과 빨간 밑창을 명시했다. 최종 합성은 튜브톱·쇼츠·검은 펌프스와 한 손 뒤로를 재현했으나 팔 좌우 반전. 검정 구두 밑창 색은 정면 결과로 판별 곤란. 두 얼굴 검수 및 합성 베이스 승격 없음. 실제 청구액 미확인. 운영·개발 배포 없음.
검증: 프론트 tsc --noEmit 및 관련 Node 테스트 7/7. 서버 npm ci, prisma generate, npm run build 종료 0. dist 모듈로 general·참조 ID 파싱과 프론트 카드 바이트 일치 단언 통과. 렌즈/메이크업 NEW 정책 유지. 합성 결과와 영수증은 세션 visualizations의 cf-look-finalfit.png 및 .png.json.

## 2026-11-28 크리스마스 의상 전용관 — 진행 중
요청: 의상 하위 카테고리 크리스마스에 산타걸·산타·루돌프·성냥팔이소녀·장발장·파티복 6종 추가, 개발만 배포. origin/prod에서 feat/christmas-costumes 분기. 기존 의상 중복 없음. 성냥팔이소녀는 성인 동화풍, 장발장은 일반 시대극 코트와 빵 소품, 파티복은 연말 드레스. 기존 대분류 순서 보존, 등록일과 7일 NEW 정책 재사용.
합격 조건: 6종 카드/서버 ID·에셋 바이트 일치, 계절 의상을 게임/애니 저작권 분류에 오분류하지 않음, 기존 카탈로그 순서 보존, 관련 카탈로그 검사·타입/빌드 통과, 개발 배포 후 선택과 이미지 표시 확인. 실합성은 승인된 호출 한도 내에서 두 가상 성인으로 검증하고 실패/보류 별도 기록. 유료 호출 한도 답변 대기(카드6+베이스6+얼굴12=최소24회; 최초18회 안내는 정정). 다음: 한도 확인 후 에셋 제작·연결·검증·개발 통합/배포. 운영 배포 제외.

- 사용자 승인: 총24회 호출 한도(재시도 포함). 카드6회·착용베이스6회 성공, 두 얼굴12회 검증 진행. 프론트 관련 카탈로그/NEW/검색 연결13/13, 타입 검사 종료0; 서버 카탈로그1/1·참조6종 바이트 대조·nest build 종료0. 문서 전체 검사는 기존 API 설명 누락/오래된 계약 기록으로 실패. 승인되지 않은 공용 합성 베이스는 등록하지 않음. 개발 통합은 origin/prod의 영상 제외 커밋이 dev 영상을 지우지 않도록 기능 커밋만 선택 적용한다.

### 크리스마스 전용관 개발 배포 완료 — 2026-11-28
프론트 dev 74416a1, 서버 dev d2f2710. deploy-dev.sh server/front 각각 종료0·스모크 실패0. 개발 마지막 성공 SHA 대조, 6종 프론트/서버/실행 컨테이너 에셋 SHA-256 일치. 기존 개발 AI 동영상 경로와 createVideo 메서드 유지. 운영 미배포. 개발 /design-system 실제 배포 공통 편집기에서 크리스마스 NEW 옵션·산타걸/산타/루돌프/성냥팔이소녀/장발장/파티복 6종·산타걸 선택 value=1과 카드 이미지 육안 확인(예시 데이터, 회원 생성 E2E는 아님). 마지막 하단 스크롤 중 네이티브 창이 없어져 모바일/하단 추가 캡처는 미실행.
Seedream 5.5 총24회(카드6+베이스6+두 얼굴12), 출력24장. 카드6종은 제공하지만 착용 베이스6종 모두 머리색·장식·자세/의상 변형으로 공용 승인 보류; 등록기 approved.json 변경 없음, 마네킹 참조 경로 사용. 실청구액 미확인, 한도 초과·추가 재시도 없음. 상세 비교·영수증·판정: server-christmas/.local/christmas/review.json.
검증: 프론트 관련13/13·타입검사, 서버 관련1/1·빌드, 등록기686항목 및 이전680기록 보존 확인. 전체 문서 검사는 기존 API 설명/계약 누락으로 실패. 파일/커밋/시각/미커밋 상태/명령·결과는 .local/christmas/verification.json. 다음: 착용 베이스 품질 후속 실험은 추가 호출 승인 범위에서만 진행. 배포 후 기록 커밋은 로컬만 유지하여 배포 코드 SHA와 구분.

## 2026-11-28 크리스마스 남성 대응 — 진행 중
사용자 추가 지시: 남자도 대응. 기존 남녀 공용 배지만으로는 드레스 참조가 그대로 적용되므로 남성용 카드·서버 참조 선택과 명시적 남성 복장 규칙을 연결한다. 산타걸/산타는 산타 재킷+긴바지, 루돌프는 갈색 슈트, 성냥팔이소녀는 성인 동화풍 소년 복장, 장발장은 기존 코트, 파티복은 정장. 여성 선택과 기존 프리셋 ID·등록일은 유지. 합격: male/female 카드·서버 참조 일치, 남성6종 선택 및 남성복 규칙, 관련 테스트·빌드·개발 배포 확인. 추가 Seedream 최대12회 승인 답변 대기; 기존24회 모두 사용하여 추가 호출 전 승인 필수.

- 남성 대응 구현: 남성 선택 시 산타보이/산타·루돌프 슈트·성냥팔이소년·장발장 코트·파티 정장 카드/이름·확인창·결과 검색과 서버 참조를 전환. 여성 경로·6개 ID·등록일 보존. costumeGenderRule은 해당6종 남성에만 적용, 얼굴/머리/성인 남성 비율·포즈 유지. 추가12회 승인 중10회 사용(카드3+가상 남성 원본1+6종 실제 착용6), 성공10장; 남성복·같은 얼굴/검은머리·기본자세/배경 육안 확인. 한 원본 검증이며 두 얼굴 베이스 승인 아님, approved.json 변경 없음. .local/christmas-male/review.json에 영수증·해시·판정. 프론트 관련15/15·타입 검사, 서버2/2·빌드 통과. 개발 통합·배포 대기.

### 크리스마스 남성 대응 개발 배포 완료 — 2026-11-28
API 702bd93 / front 0805847, deploy-dev.sh server/front 종료0·스모크 실패0 및 마지막 성공 SHA 일치. 남성 참조6종 UI/서버해시 일치, 새 남성 이미지3종 실행 컨테이너 해시 일치. 개발 AI동영상 유지·운영 미배포. www-dev /design-system에서 남성6종 이미지/이름·파티 정장 선택·확인창 남성/파티 정장·여성 전환 시 파티복 선택 유지와 기존 카드 복원 확인(예시 데이터, 회원 생성 E2E 아님).
추가12회 승인 중10회 실제 호출 성공(카드3·가상 성인남성원본1·착용6). 남성복·같은 얼굴/헤어·기본자세/배경 육안 확인. 2회 미사용, 실청구액 미확인. 새 공용 베이스 승격 없음. 프론트15/15·타입 검사, 서버2/2·빌드·686등록 보존 검사 통과. 전체 문서 검사는 이번에 반복하지 않았으며 이전 누락/오래된 계약 실패는 미해결. 자세한 명령/시각/해시/커밋/미커밋 상태: .local/christmas-male/verification.json. 다음 필수 작업 없음; 다른 남성 얼굴 및 실회원 전체 흐름의 추가 품질 실험은 별도 범위. 배포 후 기록 커밋은 로컬 보존.

## 2026-11-28 크리스마스 공유 제목 — 진행 중
요청: 크리스마스 코스튬 공유 제목을 특별하게. 문구는 “크리스마스 코스튬 입어봤어, 어때? 🎄”. 공유할 결과의 생성 시점 프리셋 이미지로 판단하며 현재 선택 상태는 사용하지 않는다. 남녀 카드 모두 인식. 공유 모달·네이티브 링크/파일 공유·공유 결과 페이지 title/Open Graph/Twitter에 적용하고 일반 의상 제목은 보존한다. 합격: 남녀6종·일반/빈목록/알수없는이미지 대조, 네이티브 payload와 실제 metadata 함수 검사, 타입 검사, 개발 배포 확인. 관련 Node 7/7·typecheck 종료0, 유료 생성/외부 실제 공유 없음. 개발 통합·배포 대기, 운영 제외.

### 크리스마스 공유 제목 개발 배포 완료 — 2026-11-28
개발 front b48ae78, deploy-dev.sh front 종료0·스모크 실패0·마지막 성공SHA 일치. 공유 결과의 프리셋 이미지로 크리스마스 여부 판단, 남녀6종 공통 문구 “크리스마스 코스튬 입어봤어, 어때? 🎄”를 모달/네이티브 링크·파일/페이지·OG·Twitter에 적용. 일반 제목 유지. 관련7/7·타입 검사 종료0. 실제 metadata 함수의 대역 API·native payload 테스트이며 외부 실제 공유/소셜 미리보기 캐시 확인은 미실행. 실행 서버·클라이언트 번들 문구 확인 통과; 최초 route.js 한 파일 검사는 공용청크 분리로 실패하여 번들 전체 대상으로 정정. 명령/시각/커밋/상태/한계: .local/christmas-share/verification.json. 운영 미배포, 유료 생성 없음. 다음 필수 작업 없음. 기록 커밋은 로컬만 보존.

## 2026-11-28 산타 의상 성별 정정 — 진행 중
사용자 확정: 산타걸은 여성 전용, 산타할아버지는 남녀 공용. b464fe의 산타보이 별칭/남성 참조 제거, 남성 목록 제외와 남성 전환 시 선택 해제, 여성 배지. 299249는 산타할아버지로 표시하고 두 성별 유지. 서버도 male+b464fe를 거절해 오래된 선택의 오적용 방지. 합격: 여성6/남성5 목록, 산타걸 선택 후 남성 전환 해제, 산타할아버지 남녀 선택 유지, 서버 거절/여성참조 유지, 기존 ID·등록일 보존, 관련검사·개발배포. 유료 생성 없음, 운영 제외.

## 2026-11-28 산타 핫걸·산타 핫라버지 — 진행 중
요청: 크리스마스 코스튬2종 추가. 최신origin/prod에서 feat/santa-hot 분기. 핫걸은 불투명 레드벨벳 오프숄더 미니원피스(여성전용), 핫라버지는 민소매 산타재킷·불투명 검정이너·슬림 긴바지(남녀공용)로 가정. 기존산타와 중복 없음. 우선 개발만 반영, 이번 신규2종 운영승인 없음. 합격조건: 카드/서버 에셋 동일, ID/등록일/NEW·크리스마스공유제목 연결, 여성제한/공용규칙, 두 가상성인 합성검증/보류기록, 관련검사·빌드·개발배포 확인. Seedream 최대12회/8회 승인 답변 대기. 기본8회=카드2+기준착용2+두얼굴4,12회일경우남성직접착용/재시도여유. 승인 전 유료호출 없음.
- 카탈로그 ID 3e501b(산타 핫걸) / 751f69(산타 핫라버지)와 신규 등록일2개 준비. 여성제한은 기존 산타걸과 공통 검사, 핫라버지는 공용 및 남성용 규칙. 자동 크리스마스 공유제목 재사용. typecheck 종료0·diff check 통과. 카드/착용 이미지 유료호출은 미실행이며 에셋 없는 준비 상태라 dev/prod push·배포하지 않음. 남은 작업: 호출 한도 답변→카드2→착용기준2→두얼굴4→육안검수/승인보류 판정→카탈로그/서버빌드→개발 통합·배포. 후속작업이 승인 전 생성 스크립트를 실행하면 안 됨.

- 사용자 추가 스타일 지시 “약간 핫한 의상”: 핫걸은 밀착 오프숄더 하트넥 미니+허벅지 롱부츠, 핫라버지는 짧은 민소매 재킷+가슴선이 살짝 드러나는 불투명 브이넥 이너+슬림 긴바지로 구체화. 기존 성별 조건 유지. 유료 호출 한도 답변은 여전히 대기, 생성0회·배포 없음.

- 사용자 “응 봐봐”로 생성 진행 승인. 제시한 한도 중 보수적으로 최대8회로 제한하고 우선 카드 시안2장 생성. 이전 승인대기 상태를 대체한다. 카드 검토 후 실제 착용/두얼굴 검증을 이어갈 수 있으나 현재 우선 산출물은 사용자에게 보여줄 두 시안이다.

- Seedream5.5 총8회/성공8장(카드2·기준착용2·두얼굴재사용4), 추가호출 없음. 마네킹카드 시각 검수 통과, 착용베이스는 지우 헤어가 어두워지고 모카 분홍머리가 검정으로 바뀌며 핫라버지 모카 모자 누락→2종 모두 공용베이스 승인 보류/approved.json 불변. 마네킹 참조 경로로만 제공. 실청구액 미확인, 실제 회원 API E2E 아님. 리뷰/영수증/해시 server-santa-hot/.local/santa-hot/review.json, 사용자시안 /Users/ethan/Pictures/crefans-santa-hot-20261128. 프론트24/24·타입·등록688항목, 서버3/3·nest build·새에셋포함 통과. 다음: 기능커밋만dev통합(AI동영상보존)·개발배포/실화면확인.

## 2026-11-28 핑크 바니 산타 — 진행 중
사용자 상품사진3장 참고. 인물없는2번째사진만 Seedream 참조로 사용. 핑크 벨벳 하트넥 미니/흰 폼폼2개/레이스2줄/토끼귀/방울초커/핑크롱장갑을 성인 마네킹 카드로 새 제작. 여성전용·크리스마스분류·NEW/등록일/전용공유제목. 승인 최대4회=카드1+기준착용1+두얼굴2. 개발만 배포, 운영제외. 합격: 디자인시각검수·여성제한·에셋해시·등록일·관련검사/빌드·개발실화면. 기존 핫산타2종과 AI동영상 개발기능 보존. 상품 실사진 자체는 공용카드로 복사하지 않음.

- Seedream4회/성공4장. 카드 디자인 검수통과. 지우 머리색이 검정으로 변하고 유상 재사용에서 원치않는 진주 어깨끈이 생겨 공용 베이스 승인 보류/approved.json 불변. 프론트 해당의상 generationDetail에 어깨끈·진주금지/폼폼2·레이스2 유지문구 보강, 해당문구 유상재생성은 한도상 미실행(바인딩검사만). 마네킹참조사용. 실회원 API E2E/실청구액 미확인. .local/pink-bunny/review.json(서버)에 영수증·판정. 다음 개발통합에서 기존 핫산타2종/여성제한Set를 보존해야 함.

## 2026-11-28 생성 대기 10초 맞추기 게임
요청: 사진 생성 중 기존 하트 게임 외에 정확히 10초 맞추기, 개발만 배포. 합격 조건: 두 게임 선택/복귀, 시작 후 시간 숨김·멈춘 실제 시간과 차이(0.01초)·재도전, 숨김 시 도전 초기화/리스너 정리, 기존 하트 점수/서버 보상 유지, 생성 완료를 지연하지 않음. 타이밍 게임은 별도 하트 보상 없음. 공통 AiPhotoWaiting에서 같은 게임 컴포넌트를 서비스/디자인 시스템 대기 상태에 사용한다.
공식 근거(2026-11-28): MDN https://developer.mozilla.org/en-US/docs/Web/API/Performance/now 단조 시계로 클릭 간 시간을 측정하고 setInterval 누적을 피함. https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API 백그라운드 타이머 제한을 고려해 숨김 시 도전 초기화. 새 생성 요청/API 호출 없음. 검증 범위: 제어 시계 컴포넌트 테스트·타입 검사·개발 배포 및 브라우저 예시 대기 화면. 실제 회원 생성/공급사 비용 호출 제외.

## 2026-11-28 대기 게임 흐름/디자인 수정
사용자 정정: 10초 실시간 노출, 디자인 폴리싱, 최초5초내 선택/랜덤기본값, 사진 완료 후 한 판 도중 전환 금지. 선택 5초 카운트다운/즉시시작→게임고정. 10초는 RAF로 단조시계 실시간 표시/진행선/멈춤오차/재도전, 하트는30개 완료. 사진이 먼저 오면 준비안내·진행중 라운드만 유지하고 새 요청 없이 종료 후 결과로. 타이밍 미시작/종료/숨김은 라운드 비활성. 리뷰 기존 유지. deferGameSettlement opt-in FormData로 서버도 성공 생성 시 한 판 종료까지 정산 유예, 구클라이언트/실패 즉시정산 보존. 보상금액/상한 미변경.
합격: 랜덤양쪽·선택카운트다운·선택잠금, 실시간표시/멈춤/재도전/cleanup, 사진준비시 gate 유지/종료해제, 서버 ended검증/settled거부, 타입/빌드/개발UI. 공식확인2026-11-28: https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame 화면갱신·백그라운드중단 기준; https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Input_Validation_Cheat_Sheet.md 클라이언트점수 아닌 기존서버종류/시각/소유검증 유지. 개발만배포, 실공급자/실회원생성 제외.

## 2026-11-28 작성 화면 결과 페이지 공유
원인: ContentEditorPage AiResultShare에 createLink 미주입으로 사진파일+일반/s 링크 전송. 기존 결과창의 /media/result-shares 서버 소유권/AI결과 검사·공개결과/r/<code> 기능을 작성 화면에도 모델 주입으로 연결. 회원가입/게시 없이 수신자가 결과사진을 보는 기존 페이지 사용. 파일첨부·일반체험URL 없이 url만 네이티브 공유하며 미지원은 같은 결과링크 복사. 공유보상/게시작성 독립 유지. 합격: 실제 모델 요청 mediaId/코드URL·실패처리, 서비스 주입·공유payload URL only/파일 준비없음·복사·취소 보상없음, 타입/개발빌드/배포 확인. 카카오 실제 외부발송 미실행. 개발만 반영.

## 2026-11-28 10초 기본 선택·버튼 위치 고정
사용자 정정: 랜덤 대신 새10초게임 기본 선택, 디자인 추가 정리, 생성 완료 안내로 플레이 버튼 위치 변경 금지. 원인: generating=false에서 상단waitingDots와 하단waitingTime이 제거되고 photoReady가 추가되어 카드/중앙정렬 모달 높이 변경. 대기 점은 visibility:hidden으로 공간 유지, 하단 상태76px 슬롯 안의 두 안내만 visibility 전환. 같은 게임/버튼 DOM 유지. 타이머 점수판/목표표시·선택카드 강조·모바일간격 정리. 합격: Math.random=0에도 timing 기본/하트 수동선택·5초 유지, 생성전후 슬롯구조/크기·실행중버튼/라운드 보존, 관련테스트/타입·개발배포·실화면 위치비교. 기존 결과링크공유/개발전용동영상 보존, 운영제외. 근거2026-11-28 https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility 의 hidden이 레이아웃 공간을 유지하는 기준 적용.

## 2026-11-28 타이밍 게임 결과3초 유지
사용자: 사진이 이미 완성되어도 게임기록을2~5초 확인. 중간값3초 적용. stop 직후 running=false와 holding=true를 함께 설정해 gate 활성 유지; 3000ms 뒤 해제. 사진이 기록표시 중 완료되어도 남은 표시시간 보존, 생성이 계속되면3초후 재도전 허용. holding 중 버튼disabled/기록확인중, 크기/위치유지. unmount 타이머정리. 합격: 기록/오차3초동안 gate유지·종료해제·재도전차단·정리, 기존대기/공유 회귀·타입, 개발배포·사진준비후 정지 실화면 지연확인. 운영/유료생성 제외.

## 2026-11-28 게임선택 테두리 카운트다운
사용자: 선택창 테두리 점진채움으로 남은시간인지. 기존5초deadline의 남은ms에서 SVG pathLength100/strokeDashoffset 계산,100ms갱신+선형보간. 카드전체테두리둘레시계방향, 숫자와동일기준/선택전환시리셋없음/클릭비간섭/크기불변. reduced-motion은보간없음. 비교시안4종에도같은표현반영. 합격: 시작0%/4초80%와1초남음/5초자동시작·타이머정리, 타입/개발배포/모바일실화면. 보상미정정책/미연결상태는유지, 운영제외.
근거확인2026-11-28 https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pathLength: rect의pathLength와dash연산정규화. 숫자와5초deadline단일화로별도CSS타이머드리프트방지. 관련9/9·타입검사종료0.

## 2026-11-28 서클+아케이드 적용
사용자 선택: ②원형타이머+④아케이드. 실제공통게임을 가로진행바→SVG원형링, 어두운네이비/연두숫자·버튼으로 변경. 선택창도같은팔레트/5초테두리유지. 실제elapsed와정지기록으로링계산, 반응형정사각고정영역으로사진완료전후버튼위치고정·3초기록유지·기본10초 유지. 합격: 링45.6%/10.00초100%·타입·게임/공유회귀, 개발배포·모바일시각/전후버튼좌표/3초기록확인. 5장보상은지급한도미정으로여전히미연결, 잘못된지급안내추가안함. 운영제외.

## 2026-11-28 크레팬스 아케이드 브랜딩
사용자: 크레팬스아이콘+커스텀프롬프트참고이탤릭, 브랜드명크레팬스아케이드. 실제promptBrand의crefans-mark.svg/Prompt Pretendard900/7도기울임재사용. AiArcadeBrand를 선택창/원형타이머/하트게임에공통배치해영문eyebrow대체. 아이콘역기울임/장식alt빈값, 브랜드명텍스트접근성제공. 기존원형다크/카운트다운/버튼고정/결과3초유지. 합격: 자산/문구3위치/타입/회귀·개발배포·모바일실화면. 운영제외, 보상5장미연결상태변경없음.

## 2026-11-28 아케이드 전용 조이스틱 SVG 로고
사용자: 조이스틱전용로고, 마지막발화는SVG로해석해명시. 핑크구체/기울어진레버/블루베이스/연두·핑크버튼을벡터제작, 기존PretendardBlack900 워드마크를7도기울임·패스로변환. 배경투명3종(아이콘/어두운배경용흰워드/밝은배경용검정워드). 공통AiArcadeBrand의아이콘만전용24px로교체해기존브랜드명/크기안정성유지. 사용자산출물 /Users/ethan/Pictures/crefans-arcade-logo-20261128/. 로컬브라우저SVG3종로드/시각검수통과. 합격: SVG파싱/외부의존없음/글자패스·소스해시/타입·회귀/개발배포·실화면아이콘로드. 운영제외, 보상정책변경없음.

## 2026-11-28 사진 결과 아케이드 기록·보상 추천
사용자 명시서브에이전트요청으로2명분담: result_contract_review(읽기설계점검), reward_recommendation(서버현행/공식OWASP/비용검토). 구현: 매완료stop onResult→부모draftRef에전체시도저장, 선택게임별표시, 성공생성/gate/정산후요약스냅샷확정. 실패한재생성은기존사진·요약유지, 사진결정시초기화. 새AiArcadeResults 다크카드에서전용로고/게임명/전체초기록/오차/정확성/하트플레이점수와서버실적립·한도·지연구분. 리뷰기존별도표시유지. 초세기만한경우하트0/100안보임, 5장미연결을성공보상으로오인안시킴. 디자인시스템에전체/빈기록/한도/지연상태등록.
추천(정책변경아님): 회원·비회원정확10.00성공5장·하루1회·09시초기화. 회원보관무기한(기존지갑), 비회원다음09시만료(기존체험보상); 근접0. 실제생성작업당보상용도전1회/이후연습권고. 기존보상과신규5장합산효과/비회원IP생성10한도주의. 근거서버 .local/arcade-rewards-recommendation.md; https://api-security.owasp.org/editions/2023/en/0xa6-unrestricted-access-to-sensitive-business-flows/ 와 https://owasp.github.io/www-project-gamesec-framework/OGSF.html (2026-11-28). 코드내비용추정은최신계약단가검증아니므로사용자답변수치생략. 지급정책/서버지급은미변경, 실제개발UI만배포예정. 합격: 전체기록·오차/성공·빈/한도/지연/실패재생성보존·3초유지·타입·개발실화면. 운영제외.

## 2026-11-28 아케이드 5장 실제 지급·개발/운영 요청
사용자 추천안 승인: 정확10.00 회원/비회원5장·09시기준하루1회, 생성당첫도전만보상/이후연습. 회원기존보상지갑무기한·비회원다음09시만료. 서버소유게임/실제성공생성/서버시각개연성/원자적일일원장/지급영수증멱등검증. 게스트네트워크한도에실보상5장을가산. AI동영상운영제외보존. 합격: 성공/실패/근접/중복/타인/연습/한도/09시/소진경로·API/UI계약·타입/빌드·개발후운영. OWASP API6:2023(2026-11-28 재조회) https://api-security.owasp.org/editions/2023/en/0xa6-unrestricted-access-to-sensitive-business-flows/ 근거로업무한도+서버상태검증. 클라이언트단조시간+서버750ms개연성은사람증명아님; 네트워크차이초과시보상없음. 다음구현·검증·배포.

아케이드보상 개발검증: front c7d762f/통합 e5602ac, 프론트타입·관련11/11/개발통합18/18 통과. 개발배포종료0/실패0. 첫도전 start/stop을생성게임ID로직렬전송,이후연습은보상API미호출,백그라운드첫도전취소. 서버finish timing영수증 awarded=5만수령안내/한도와지연별도표시. 기존이용권이미지+다크아케이드카드. 서버격리MySQL 지급/지갑/게스트quota7항목통과. 문서전체 check:docs 종료1(기존누락server검토자료·sparse public링크·계약스냅샷stale); 신규API의미문서는서버갱신,일괄재생성안함. 실제브라우저시각은연결오류로미검증,실생성호출없음. 운영후속승격은동영상제외소스만.

보상후비회원상위화면잔액도재조회하도록finish성공후기존refresh연결. 모달내잔액뿐아니라닫은후체험화면limit/remaining도같은서버잔액유지. 훅행동회귀추가후개발→운영추가배포.

## 2026-11-28 재도전 성공 보상·수령 모달
사용자정정: 첫도전제한폐기, 두번째이후에도10.00이면성공모달/5장수령. 하루1회/회원지갑/비회원익일09시/성공생성연결/중복지급차단은유지. 모든도전서버start/stop/cancel검증(5분/최대100회), 이전성공은후속실패로덮어쓰지않음. 성공즉시모달, 사진완료전지급대기/완료후수령버튼으로서버finish, 영수증확인후수령완료. 모달동안사진결과전환금지·기록3초유지. 합격: 첫실패→2/3회성공 실제지급/취소후재도전/중복/한도·모달진행/수령/오류재시도/게이트/타입빌드·개발후운영(동영상제외). OWASP API6:2023 2026-11-28 재확인(기존링크), 지급한도/서버시각개연성유지. 다음구현/검증/배포.

## 2026-11-28 산타 비키니/호텔 배경 개발→운영 배포 요청
원본기능front e346b8b/server a5cb69b 통합. dev의핫산타2/핑크바니/여성전용Set·등록일·동영상보존, 운영은원본prod기반선택승격으로동영상계속제외. 개발의상386/크리스마스10종, 운영의상383/크리스마스7종. 인물base미승인상태유지/기본마네킹참조만. 합격: 개발타입/프리셋검사·빌드/배포, 운영API+front배포/새파일200·SHA동일·여성제한·NEW·분류모바일검수. 추가유료호출없음. API이미지배경수검사133→카탈로그실파일수기준검사로정정예정. 다음검증/배포.
## 2026-11-28 산타 비키니 참고사진 프리셋
첨부1장 SHA256 0d0dc47b90cba8de73f9c50b8db63a33ea6fbbc39c96bcd26b9fb764c274842b. add-preset/add-costume/verify-costume/seedream 적용. 신규여성의상 산타비키니(d6a974)·신규실내배경 크리스마스호텔파티룸(11a4b6), 기존서기 한손뒤로룩북(61인덱스/pose62)재사용. 기존산타핫걸은원피스로다른의상, 기존호텔/트리배경은공간/소품상이다름. 원본은공용에넣지않고실존인물은일러스트스크립트참조로전송하지않음. 텍스트기반마네킹/빈공간제작, 허용가상성인만서비스프롬프트검증. 신규6자리ID충돌없음/기존배경2와포즈카드육안검토. .local/santa-bikini/plan.json에실루엣·완성프롬프트·5회기본+1재시도·단가·검증계획저장. 공식ModelArk2026-11-28단가 입력0.008USD/저해상출력0.020/5.3MP출력0.079 기준기본약0.325USD/최대약0.45USD(실청구/원화환산아님). verify-costume의현재요청호출한도규약으로최대6회확인질문대기, 호출0/카탈로그활성0/배포0. 이전다른의상승인한도재사용안함. 다음: 한도응답후에셋생성·두얼굴검증·카탈로그연결·검증, 신규프리셋운영배포는미요청.

사용자최대6회승인후6회/성공출력6장. 카드/빈호텔배경생성육안pass. 사람베이스를두가상성인에재사용하니지우얼굴·머리색복사/모카장갑누락으로base승인보류, approved.json불변. 마지막1회는실제기본마네킹참조+의상개별detail 경로로지우를검증해얼굴·갈색머리·산타의상/모자/장갑·원본숲배경유지pass. 최적화base없이마네킹경로만연결. 원본사진업로드/공용화없음. 호출/영수증/판정 .local/santa-bikini/review.json, 공식단가기준추정0.420USD/실청구미확인(최대0.45범위). 신규의상d6a974 여성전용/서버male거절, 배경11a4b6 실내/양쪽동일WebP, 포즈62재사용. NEW등록일2개추가·기존날짜보존. 테스트프론트8/8+전체의상메타데이터1/1, 타입exit0; 서버4/4/Nest빌드exit0. 모바일390 SSR실카드/스타일+선택계약테스트/가로넘침없음/이미지로드 시각pass(실앱E2E아님). 카탈로그383개로고정테스트갱신. 프론트배포이미지빌드는격리devbox QA에서진행예정, 배포미요청.

### 산타 비키니 프리셋 등록·검증 완료 — 2026-11-28 23:33 KST
프론트기능소스e346b8b/서버a5cb69b. 첨부1장→신규여성의상d6a974 산타비키니·신규실내배경11a4b6 크리스마스호텔파티룸, 기존서기포즈62재사용. 기존대카테고리순서/등록일보존, NEW2건만추가. 프론트8/8+메타데이터1/1·typecheck, 서버4/4·Nest빌드/소스-컴파일-WebP동일해시, devbox격리Next프로덕션빌드exit0/새에셋존재검사통과(배포없음). 모바일390 SSR실카드/스타일검수·이미지로드/선택상태/가로넘침검사pass, 콜백계약테스트병행(실앱E2E아님). 카드/배경새제작, 원본실존인물전송·공용화0. Seedream6/6출력6·공식단가추정0.420USD/실청구미확인. 인물base재사용지우얼굴/머리색변형·모카장갑누락으로승인보류/approved.json불변, 마지막직접마네킹참조지우검증pass로기본경로만등록; 마네킹모카추가검증미실행/초과호출0. 전체문서검사기존누락·stale계약exit1로그보존. 증거 .local/santa-bikini/verification.json 및 review.json, 미리보기 /Users/ethan/Pictures/crefans-santa-bikini-20261128/. QA이미지/작업트리/임시bundle정리완료. 배포미요청으로dev/prod미반영, 향후통합시dev기존핫산타/핑크바니·성별Set보존, API배포도구고정배경133개검사를현재134개에맞게검토해야함. 현재요청등록범위완료/최적화인물base보류.

## 2026-11-28 산타 비키니 운영까지 배포 승인
사용자운영까지명시승인. 기능front e346b8b/server a5cb69b 를dev통합(front45f6da5/server0d8d973)해프론트8/8·타입/서버4/4·Nest빌드통과. dev핫산타/핑크바니/여성Set/등록일보존, 운영은prod기반기능브랜치만승격해AI동영상제외. 기존이미지검사고정133을소스배경파일수와이미지대조로갱신(bash-n통과/전체manifest해시유지), 134양성/133음성대조예정. 개발배포후새에셋200/SHA·성별·모바일확인→API/프론트운영배포예정. 추가유료호출없음·인물base미승인유지.

## 2026-11-29 AI 글 작성 한쪽 빈칸 자동 채우기
최신origin/prod 기반 fix/ai-caption-missing-field. AI로 내용 작성에서 제목/본문 한쪽만 입력했으면 확인창 없이 입력내용을서버에보내고빈쪽만채움, 기존입력은프론트/서버에서보존. 둘다있으면기존다듬기확인, 둘다비었으면기존새글생성. 공백만있는입력은빈칸, 오류시원문유지. 서버최종반환글대상안전검사/횟수제한유지. 프론트해당회귀2/2·typecheck exit0, 서버11/11·Nest빌드exit0. 프론트넓은검사는샘플/안내문구불일치·window.addEventListener대역오류로실패및잔여타이머종료, 전체통과로간주하지않음. 증거 .local/caption-missing-verification.json 및 caption-missing-*.log. 공급자대역검증이며실AI호출/개발·운영배포미실행. 다음: 사용자배포요청시dev통합/검증후운영선별승격(AI동영상운영제외). 미결정정책없음.
## 2026-11-29 공유 결과 화면 프리셋·하단 버튼 겹침
fix/shared-result-footer-overlap 최신origin/prod기반. app/r/[code]/shared-result.module.css의 fixed푸터+100px고정여백이실제푸터높이/프리셋z-index3와충돌. sticky bottom0푸터로문서흐름에서실제높이공간확보, z-index4/box-sizing/width100%로카드보다위에불투명표시. 기존여백제거. 실제CSS구조fixture Chromium320/390/520px×글자1/1.5배6/6 스크롤끝프리셋하단<=푸터상단/푸터화면안/가로넘침없음통과,390스크린샷육안확인. 기존CSS대조는320에서524>512.4겹침으로exit1재현. git diff --check통과. share-report테스트1pass/3fail기존분석이벤트기대불일치로전체통과아님. 증거 .local/shared-overlap/{verification.json,check.cjs,check.log,baseline.log,mobile.png,share-tests.log}. 실제iOS카카오인앱/전체앱E2E미실행, 배포미실행. 다음배포요청시AI글빈칸수정과별도기능브랜치dev통합검증.

## 2026-11-29 AI 결과 카카오톡 단일 카드 공유 수정
사용자사진+텍스트+/sOG3분리재발제보. 최신prod기반 fix/result-share-card(frontde26825/servera9163d1), 별도 /Users/ethan/repository/crefans_{front,server}-share-card. 원인:회원AiPhotoDialog및게시글작성ManagementPages에서createLink누락→파일+텍스트+/s fallback. 모든경로에/media/result-shares연결(회원은OptionalAuthGuard+req.user.sub,비회원은guest소유권),파일공유fallback제거/실패시비활성. 카카오SDK피드1카드(결과preview.jpg+문구+결과보기1버튼),기기공유{url,title}만전달. 일반「나 이거 입어봤는데 어때요? 👀」/시즌「크리스마스 코스튬 입어봤는데 어때요? 🎄」,원본선택preset을결정사진에aiSharePresets로전달/초안재개시경로검증후보존. 공유OG일반제목도같은문구. 카카오공유report유형허용,done은SDK실행완료이고실수신보장아님.
검증:frontend card/link/draft회귀6/6(typecheckexit0),server본인회원·guest소유권양성/타인음성2/2 및Nestbuildexit0. 파일전송없음/올바른결과URL·실패시 /s미폴백·시즌제목·초안경로거절대조확인. 공식2026-11-29 https://developers.kakao.com/docs/ko/kakaotalk-share/js-link 참고:직접버튼sendDefault/feed및웹도메인설정. 개발·운영frontend컨테이너 NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY존재boolean모두false(키출력없음),사용자에JavaScript공개키및crefans.com/www-dev.crefans.com도메인등록확인async요청. 키없음상태명시/복사·결과링크공유사용가능. 실제카톡전송·iOS전체흐름미검증/이번유료호출0/배포미실행. 전체문서check:docs는기존stalecontracts/missingreferences+sparseassets로exit1,스냅샷임의갱신없음. 증거front.local/share-card/{all-share-tests.log,typecheck.log,docs.log,verification.json},server.local/share-card/{owner-tests.log,build.log}. 다음:키응답/도메인등록확인→개발통합·실카톡카드검증→요청시운영배포(AI동영상제외),앞선남성샘플기능a1616c4는별도브랜치로보존.

## 2026-11-29 공유 문구 기존값 복원
사용자정정:앞선예시는문구변경요청이아니며기존문구사용. shared-result.ts 일반「나 이런 옷도 잘 어울려? 👀」/크리스마스「크리스마스 코스튬 입어봤어, 어때? 🎄」및일반OG기존제목「내 사진으로 AI 필터 써봤어. 어때? | 크레팬스」복원. 단일카드/결과링크공유수정유지. node --test tests/ai-result-card.test.cjs tests/ai-result-share-link.test.cjs 6/6 pass,git diff --check exit0,증거.local/share-card/original-copy-tests.log. 문구외기능변경없음/추가유료호출·배포0/실카카오전송미검증/키요청대기유지.

## 2026-11-29 0원 체험 여성·남성 샘플 2장 등록
사용자화면확인완료. 최신origin/prod de26825기반 feat/guest-male-sample, 작업본 /Users/ethan/repository/crefans_front-guest-samples. GuestTrialPage.samplePhotos 여성기존base-v1+남성base-male-v1순서2장, ManagementPages최초진입에서배열fetch후한upload배치로등록/모든샘플ID로안내유지. 복원초안이있으면자동추가하지않음,직접업로드preferSourceId유지,기존사진선택에서남성2번선택가능. 남성은기존서비스제작가상성인male-one.png재사용(WebP1920x2880 quality90),추가유료호출0/실존회원사진0. 검증: node --test --test-name-pattern='guest trial editor uploads|tapping the.*hint bubble' tests/content-post-preview.test.cjs 2pass(두샘플실파일바이트업로드/남성선택/재업로드없음), guest trial: after the sample tests/ai-photo-selfie-first.test.cjs 1pass(두샘플뒤직접사진우선), guest trial draft: restored tests/crefans-studio-management.test.cjs 1pass(복원0추가/만료·다른owner2추가), npm run typecheck exit0/git diff --check exit0. draft기존1장기대실패후새요구2장으로갱신해통과. npm run check:docs exit1:기존missing review source/stale contracts 및sparse checkout참조파일부재,전체문서통과아님/이번범위외문서자동갱신없음. 증거.local/guest-samples/{registration.log,upload-priority.log,draft.log,typecheck.log,docs.log,asset.json,verification.json}. 자동UI/업로드공급자대역검증,실브라우저·실서버업로드미실행. 배포이번요청에없어dev/prod미통합·미배포. 다음배포요청시dev통합/검증후승격,AI동영상운영제외유지.

## 2026-11-29 계속 보정 크리스마스 공유 문구 유실 수정
사용자운영카카오수신화면:산타의상결과지만계속보정커스텀추가후일반문구. 원인editResult가selectedPresets를비우고다음생성시resultPresets에새선택만저장,공유문구판단은이빈기록만사용. 최신prod930056d기반 fix/share-preset-inheritance. 기존생성UI용resultPresets는보존하고공유이력resultSharePresets를분리:이전source map 또는source.aiSharePresets에서기록승계/새선택kind만교체·중복제거,생성사진aiSharePresets에저장,공유모달·링크생성·사진결정·자르기에서동일이력사용. 재진입초안aiSharePresets도승계. 다른의상을명시선택하면기존크리스마스outfit기록을교체해일반문구로복귀. 판별은이미지시각인식이아니라선택이력기반;사용자가프롬프트로만의상을교체한내용의자동분류는미구현. helper/공유회귀8/8 pass,타입최초map자료형혼용실패후생성UImap분리하여typecheck exit0/git diff --check exit0. 증거.local/share-inheritance/{tests.log,typecheck.log,verification.json},실AI호출·실카톡재전송·배포0. 이전이미공유메시지/기록없는과거결과자동수정아님. 다음배포요청시dev통합→운영선별배포,영상운영제외유지.

## 2026-11-29 공유 결과 페이지 적용 필터 누락·실링크 확인
사용자제공/r/공유링크의공개API응답직접확인:success:true,data.presets:[],campaign:null. UI숨김아니라저장된필터배열이비어있음. 앞선계속보정selectedPresets기록유실과연결;서버createResultShare도기존media공유행에ON DUPLICATE KEY UPDATE media_id=media_id로필터갱신안하던추가문제확인. 프론트629413e의공유이력승계에의상+배경+메이크업→커스텀추가보정→새포즈추가시기존필터카드유지회귀추가,전체9/9pass. 서버 fix/shared-filter-history(prod6728806기반)는소유권확인후중복media공유행presets를비어있지않은새목록으로갱신/기존code유지/빈요청으로기존정상목록삭제안함. SQL데이터는Prisma태그파라미터로바인딩. MySQL공식ON DUPLICATE문서2026-11-29확인 https://dev.mysql.com/doc/refman/8.4/en/insert-on-duplicate.html,VALUES(col)deprecated를피해길이/JSON을직접바인딩하는IF로구현. 서버소유권양성·음성및갱신쿼리/파라미터대조3/3pass,Nestbuildexit0/git diff --checkexit0;실MySQL갱신·실카카오재전송은미실행. 첫서버회귀는구쿼리기대정규식으로실패후신파라미터쿼리검증으로수정해pass. 공개링크응답외운영DB쓰기·배포·유료호출0. 이미비어있는필터는공유링크만으로정확한선택정보복원불가/임의프리셋추정복구안함. 증거front.local/share-inheritance/{reported-link.json,tests.log,verification-filters.json},server.local/shared-filters/{tests.log,build.log}. 다음배포요청시계속보정공유이력승계+서버재공유갱신함께dev통합·운영배포,그후원래선택이력이남아있는결과를재공유하면같은URL목록갱신가능.

## 2026-11-29 결과 이후 내 얼굴 추가 보정 구현
사용자라벨「내 얼굴이 잘 안나왔어요」/여러각도본인사진최대10장추가보정요청. 최신prod front7ab18cc/servere4e5b32기반 feat/face-correction 작업본2개. AiPhotoDialog 결과선택1장에전용버튼→AiPhotoFaceCorrection 모달(정확한라벨,설명,1~10장업로드·삭제·성인본인동의·표준이용권1장실행). 실패시이전결과보존/성공시신규결과추가·선택·잔여이용권갱신,원본계보/기존공유필터이력승계. 얼굴참조파일은원래결과와별도비공개업로드하며게시물첨부·공유필터목록에는추가하지않음. 회원/guest공통aiPhotoEditBody에faceReferenceIds JSON배열전송,서버기존사진소유권/처리완료조회경로재사용. 얼굴단독(kindface/original비율),의상·보관함·배경·마스크·성별변경혼합거절. 본인사진1~10장·중복/원본ID/초과/잘못된사진거절. 공식Seedream5.5는결과원본포함총10입력제한이므로얼굴10장일때마지막2장만1536x1536두패널로묶어8단일+1패널+결과1=10으로모두전달. 각얼굴원본10장은개별moderation,최종출력도기존moderation·저장·이용권경로유지/안전우회없음. 얼굴만맞추고표정·시선·머리·몸·옷·포즈·구도·배경유지최종프롬프트;실공급사정체성정확도보장아님. 근거공식2026-11-29 https://docs.byteplus.com/en/docs/ModelArk/image-generation-api (5.5/pro/flash 총10입력),서버docs/platform-api.md추가계약.
검증:프론트UI/serializer/공유이력·카드8/8,server참조검증·10입력패킹픽셀·실source리더actor쿼리·실편집파이프라인대역5/5 pass. 실제performEdit(공급사/사용량DB만대역)에서입력11회(결과1+얼굴10)moderation→10이미지단1회provider호출→출력검사·저장흐름PASS,10번째얼굴차단음성대조는provider0. actor쿼리는각10번본인·이미지·미삭제·완료필터확인/비소유404;실DB소유권검증아님. 첫pipeline대역은timingRewardTotal DB대역누락실패후명시대역으로수정해pass. frontendtypecheckexit0/Nestbuildexit0/diffcheckexit0. SSR실신규컴포넌트+CSS시각fixture390/540px가로넘침없음/390육안확인;실앱전체E2E아님. 전체check:docs는기존stalecontract/missingreferences와sparsepublic누락으로exit1,강제스냅샷갱신없음. 증거양쪽.local/face-correction/{tests.log,verification.json},front추가typecheck.log/docs.log/visual.log/face-390.png/face-540.png,serverbuild.log. 추가유료호출0/실Seedream얼굴닮음·의상유지품질미검증/개발·운영미배포. 다음배포요청시dev통합검증후선별운영배포(AI동영상운영제외),실품질검증은별도승인범위가상성인으로진행.

## 2026-11-29 회원 전용 내 보관함 내 얼굴 학습으로 대체
사용자결정:앞선결과화면「내 얼굴이 잘 안나왔어요」별도모달대신보관함「내 얼굴 학습」,회원만. 후속선택지응답「생성·보정 화면에서 적용 여부 선택」확정/기본OFF. 이전5f8be59/7fb5555의결과단발모달·guest얼굴추가보정은이번수정으로대체되므로그중간버전만배포하지말것. AiPhotoLibrary내회원모델에만관리버튼→AiPhotoFaceProfile,새업로드및기존보관함face분류사진선택/최대10/동의/저장/재조회/해제. 신규사진추가시본인동의다시확인,조회실패시빈설정덮어쓰기금지. 사진은보관함face로저장하고회원별platform_settings ai-photo-face-profile:<sub>에는IDs·savedAt·consentVersion만저장. 등록AI호출·이용권차감0/실모델파인튜닝아닌생성시얼굴참조임을UI안내. 등록해제는설정만지우며보관함사진유지명시,보관함에서삭제·분류변경된사진은조회/적용에서제외. 탈퇴purge설정키정리추가.
API:기존PlatformAuthGuard회원controller GET/POST /studio/ai-photo/face-profile. 서비스member+AI편집권한및각사진본인·IMAGE·완료·미삭제·활성face분류검증,저장은트랜잭션. 생성multipart useFaceProfile=true만옵트인,클라이언트소유자지정없음. 원본ID가프로필에있으면중복참조에서제외하고원본자체정체성사용. guest는useFaceProfile/이전faceReferenceIds모두403,member이전직접faceReferenceIds도400(보관함등록안내)로단발경로폐지. 생성·보정화면에내얼굴학습적용checkbox/사진수/보관함관리,사진없으면미적용/비활성,guest옵션숨김. 기존보관함단일얼굴참조와동시선택금지. 의상/배경등다른보정과함께지원하며남는Seedream입력칸수에맞춰필요한얼굴사진들을참조판으로묶고한장도버리지않음. 원본10얼굴각개별moderation+의상/배경참조까지모두검사,열번째얼굴차단시생성0. 일반보정의요청사항은허용하면서정체성참조만적용,기존이용권방식유지. 공개공유목록·게시물첨부에학습사진미추가.
검증:frontend 프로필관리·기존사진선택·조회실패보호·직렬화·보관함진입/모달순서·공유회귀11/11 + 실제AiPhotoDialog대역opt-in기본OFF/켜짐전송/guest숨김1/1;server 프로필저장재조회해제·타인/비얼굴/동의/초과/삭제거절·회원guard·편집pipeline대역·원본리더·입력패킹·번역/탈퇴관련15/15=총27pass. profile형식의실performEdit(외부공급사·DB는대역)에서원본+얼굴10 moderation11회,배경함께면12회/모델총10입력/대역단1회출력,guest거절확인. 참조판한칸에10사진넣는경계값픽셀전수확인/칸0거절. 초기새픽셀검사실패는Sharp extract후stats가아닌crop buffer를먼저물질화해각영역을측정하도록검수기수정후통과(모든사진슬롯실픽셀확인). frontend typecheck/Nestbuild/diffcheck exit0. 프로필10사진실컴포넌트SSR대역fixture390·540px가로넘침0/390육안확인,실Next앱E2E아님. 전체check:docs는기존stalecontracts/missingreferences및sparsepublic부재로exit1,서버API설명은새회원프로필계약으로교체/스냅샷강제갱신0.
보안근거2026-11-29 OWASP API1 https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/ :사진ID받는저장/조회/생성각경계에서본인소유검증. 공급사 https://docs.byteplus.com/en/docs/ModelArk/image-generation-api :5.5/5.0 Pro/Flash원본포함10입력. 프로필학습명은사진참조보관브랜딩이며모델훈련job/얼굴임베딩생성없음. 실DBHTTP·실공급사닮음품질·실카카오미검증/유료호출0/dev·prod미통합·미배포. 증거양쪽.local/face-correction/{profile-tests.log,profile-verification.json},front추가profile-dialog-test.log/profile-typecheck.log/profile-docs.log/profile-visual.log/profile-390.png/profile-540.png,serverprofile-build.log. 다음배포요청시두저장소최종feat/face-correction함께dev통합검증→운영선별배포(AI동영상제외),실AI품질테스트는별도승인범위로진행. 미해결제품정책질문없음.

## 2026-11-29 내 얼굴 학습 개발 배포 완료(운영 미반영)
사용자개발배포만명시승인. 최종dev frontend a8642da(serverfirst2featurecommits통합)/API d62f2f8(기능a6a1723+시작계약누락보완). 기존개발AI영상/프리셋유지,prod refsfront7ab18cc/servere4e5b32불변/운영배포명령없음. dev통합관련27검사(프론트11+opt-in실Dialog1/서버15)·타입·Nestbuildpass.
첫API배포20261129-120811는기동필수OpenAPI신규2경로누락으로반복재시작/스모크실패3건. root의구현에서필수계약등록을빠뜨린오류이며 src/platform/openapi-contract.ts에 GET/POST face-profile,edit useFaceProfile·face kind등록으로수정. 원feature에도5ee49be로역반영. 개발API만새실컴파일계약파일임시copy·restart해health200먼저복구,정상소스 d62f2f8 push→server force정식이미지재배포20261129-121445 실패0. 최종docker diff에계약파일변경없음확인(임시hotfix아닌새이미지사용),소스/실컴파일5파일SHA동일. frontend20261129-121153실패0,새보관함학습UI/opt-in/API주소번들존재·기존단발결과버튼삭제·개발영상페이지보존실이미지PASS. 기존기능파일보존·디스크/데이터변경은개발배포범위만.
실개발HTTP:미인증face-profileGET/POST401,일반guest세션에서useFaceProfile및구faceReferenceIds403 GUEST_FEATURE_UNAVAILABLE,유료생성0. 실개발MySQL연결전용임시platform_settings(명시적컬럼동일DDL/Prisma실CRUD)에프로필10장저장·재조회·타회원거절·해제PASS,media사진행만가상대역. 첫임시DDL LIKE동일명은1066별칭오류후명시DDL로수정,CREATE성공후에만검사/마지막DROP TEMPORARY TABLE·disconnect,실회원설정/사진영구변경0. MySQL공식2026-11-29 https://dev.mysql.com/doc/refman/8.0/en/create-temporary-table.html 연결별동명원테이블가림·연결종료삭제근거확인. 회원실로그인브라우저업로드/실AI닮음품질/실카카오검증은미실행.
OpenAPI전체17검사11pass/6fail:변경전bbeb3ac컴파일대조에서도동일6개실패확인(기존고정건수·이전쿼리/응답기대·DB대역누락),이번대상API회원security/필드·유효스펙과누락·stale계약음성대조2/2pass. 전수OpenAPI통과라고주장하지않음. 최초기동계약오류는별도수정·검사·실health정상확인. 증거front /Users/ethan/repository/crefans_front-face-profile-dev/.local/face-profile-release/{tests.log,dialog-test.log,typecheck.log,dev-server.log,api-startup.log,startup-hotfix-sha.txt,dev-server-r2.log,dev-front.log,live-access-final.log,mysql-profile-final.log,image-check.log,api-image-check.log,api-diff.log,runtime-state.jsonl,verification.json};server /Users/ethan/repository/crefans_server-face-profile-dev/.local/face-profile-release/{tests.log,build.log,build-openapi-fix.log,openapi-test.log,openapi-targeted.log,openapi-baseline-comparison.json}. 기능개발배포범위완료/운영반영없음/추가유료호출0. 향후운영배포요청시반드시최종기능커밋+OpenAPI보완함께dev검증후선별승격(AI영상운영제외),실품질검증은별도유료호출승인범위.


## 2026-11-29 내 얼굴 학습 디자인 폴리싱 4안
요청 범위: 기능 변경 없이 모바일 디자인 비교 시안 4종 제작. A 클린 가이드, B 크레팬스 시그니처, C 페이스 스튜디오, D 보관함 바텀시트. 공통으로 회원 전용·최대10장·보관함 선택·본인 동의·저장·생성/보정 적용 선택과 별도 모델 훈련 아님 안내를 표현했다. 동일 서비스 제작 가상 성인 사진을 반복한 자리표시자이며 서로 다른 각도 검증 사진이 아니다. 실제 제품 화면이나 배포 완료 화면으로 주장하지 않는다.
증거: 기준 커밋42f821c15884e69f3d9fdda8de1f1d869a3e49df, 시작 작업 트리 clean. 실행 node .local/face-profile-designs/render.cjs (Playwright/Sharp, macOS, 종료0), 2026-11-29T03:21:25Z 검수.json. 390×844 화면 4개 모두 가로 넘침 없음, 저장 버튼 노출, 동의/세부 안내가 footer 위에 위치함을 좌표 검사. 비교 PNG 육안 확인으로 C 하단 안내 겹침 수정 후 재검수. 결과 /Users/ethan/Pictures/crefans-face-profile-designs-20261129/{preview.html,4안-비교.png,A안.png,B안.png,C안.png,D안.png,검수.json}. 제품 코드 변경·개발/운영 배포·유료 AI 호출 없음.

2026-11-29 시안 후속 수정: 사용자 요청으로 A안 소제목 「내 얼굴을, 더 자연스럽게.」만 제거. 동일 render.cjs 재실행 종료0, 4안 좌표 검수 모두 통과. A안 PNG 육안 확인. 제품 코드/배포 변경 없음.

2026-11-29 A안 후속: 얼굴 안내 아이콘 및 보관함 버튼 장식 아이콘 제거, 문구 가운뎃점은 쉼표/접속어/슬래시로 대체. 렌더 종료0, 4안 가로넘침·저장노출·동의/안내 footer 겹침 검사 통과, A안 육안 확인. 시안만 수정, 배포 없음.

2026-11-29 명칭 확정: 사용자 요청으로 회원 기능명을 내 얼굴 등록으로 변경. 보관함 진입/관리 제목/접근성 라벨/저장 결과 문구/적용 옵션을 동기화, 저장 버튼은 내 얼굴 저장하기, 적용은 등록한 내 얼굴 적용. API/저장키/권한 변경 없음. 기존 사진 선택 접근성 라벨 잔존으로 첫 검사4/5후 수정, node --test tests/ai-photo-face-profile.test.cjs 최종5/5 통과(종료0). 시안 재렌더4종 좌표검사 통과. 기준42f821c 위 미커밋 변경, 배포 없음.

2026-11-29 얼굴 등록 안내 문구 수정: 다양한 각도의 잘 나온 사진을 많이 등록할수록 얼굴 특징 파악에 도움이 된다는 취지로 제품 안내와 A안 시안 동기화. 장수만 늘리면 품질이 항상 향상된다는 보장은 하지 않음. 최대10장 유지. 렌더 종료0 및 4안 레이아웃 좌표검사 통과, 단순 문구 수정으로 추가 기능 테스트 생략. 배포 없음.

2026-11-29 A안 중앙 표준 얼굴 요청: 등록 사진 상단 중앙에 원형 얼굴 미리보기 영역을 추가한 디자인 시안 제작. 현재 제품에는 다중 사진 종합 얼굴 생성이 없으므로 기존 합성 성인 자리표시자 재사용 및 디자인 예시 명시. 실제 인식/종합 완료로 오인시키지 않음. 등록 사진은 하단에 유지, 렌더 종료0/4안 레이아웃 좌표 통과 및 A안 육안 확인. 구현/유료 호출/배포 없음. 다음: 실제 표준 얼굴 제작 로직은 별도 구현 필요.

2026-11-29 A안 중앙 얼굴 제목을 사용자 지정 「적용 중인 표준 얼굴」로 변경. 디자인 예시 표시는 유지, 실제 적용 상태 구현 아님. 렌더 종료0 및 4안 좌표 검사 통과. 배포 없음.

2026-11-29 A안 표준 얼굴 아래 마지막 업데이트 시각과 변경 이력 보기 버튼 추가. 시각은 예시 데이터이며 이력 저장/API/상세 화면은 미구현. 렌더 종료0, 4안 가로넘침·저장노출·안내/동의 footer 좌표검사 통과. 디자인 시안만 수정/배포 없음.

2026-11-29 A안 얼굴 사진 추천 각도 플레이스홀더: 정면/왼쪽45도/오른쪽45도/왼쪽옆모습/오른쪽옆모습의 실루엣과 라벨, 추가 표시, 추천 각도(필수 아님) 안내 추가. 적용 얼굴은 기존 예시 유지, 새 등록 선택0/10 상태. 첫 렌더에서 하단 안내 겹침 검출(종료1), 중복 준비 안내 카드를 간단 문구로 축소 후 렌더 종료0/4안 좌표검사 통과. 시안만 변경, 제품 구현/배포 없음.

2026-11-29 사용자 결정: 내 얼굴 등록 최대5장으로 변경. 현재 디자인 작업의 4안 최대 장수 안내/카운터5로 동기화, A안 추천각도5개 유지. 렌더 종료0/4안 좌표검사 통과. 제품 프론트·서버 제한은 아직10장으로 남아 있으므로 실제 구현 시5장으로 함께 변경하고 기존6~10장 저장 프로필 처리 확인 필요. 배포 없음.

2026-11-29 A안 상단 좌측 사진등록 권장 카피를 사진 선택 영역 하단·동의 위 안내 박스로 이동. 회원 전용 표시와 표준얼굴 상단 유지. 렌더 종료0 및4안 겹침/가로넘침 좌표검사 통과. 디자인 수정만/배포 없음.

2026-11-29 A안 예시 오인 방지: 표준 얼굴 사진에 반투명 예시 오버레이 추가, 아래 종합 미리보기 설명 및 디자인 예시 이미지 텍스트 제거. 적용 중인 표준 얼굴 제목·업데이트/이력은 유지. 렌더 종료0, 4안 좌표검사 및 A안 육안 확인. 직전 카피 이동 첫 렌더에서 안내 겹침 검출 후 간격 축소 재실행 통과한 이력도 보완 기록. 실제 제품 코드/배포 변경 없음.

2026-11-29 사용자 요청으로 5개 얼굴 등록 버튼 공용 이미지 생성 및 A안 반영. imagegen 스킬/내장 image_gen 1회, 익명 무표정 연보라 클레이 흉상, 실회원 사진 미사용. public/images/face-profile/upload-placeholder-v1.png SHA256 db5a78735b6853f9a2615ea407bd2a2518f14a102d2f6a67d3e57b81e7562087. 5개 버튼 동일 PNG 재사용 및 각도 라벨 유지. node .local/face-profile-designs/render.cjs 종료0, 4안 레이아웃좌표검사 및 A안 육안 확인. 시안 반영/에셋 저장 완료, 제품 화면 통합/배포 없음.

2026-11-29 A안 서브텍스트 정리: 추천 사진 추가/밝은 곳 안내/많이 등록 권장 카피/하단 무료·비공개 문구 제거. 각도 라벨·사진수·업데이트 이력은 유지, 본인 동의와 별도 훈련 아님/적용 선택 안내를 유의사항 박스로 정리. 렌더 종료0 및4안 좌표검사/A안 육안 확인. 시안 변경만, 배포 없음.

2026-11-29 A안 동의 문구를 성인인 내 얼굴 사진의 AI 사용에 동의해요. 한 줄로 축약. 렌더 종료0/4안 좌표검사 통과. 시안 수정만, 배포 없음.

2026-11-29 추천각도별 이미지 생성/시안 반영: 내장 image_gen 1회로 동일 클레이 캐릭터 정면/인물기준 왼쪽45도/오른쪽45도/왼쪽옆모습/오른쪽옆모습 5열 시트 제작. Sharp로 각 셀 분리 및WebP240x280변환, A안5개 버튼에 개별매핑. 육안으로 코 방향·45도/측면 차이·라벨 순서 확인. node .local/face-profile-designs/render.cjs 종료0/4안 좌표검사 통과. 시안/에셋만 변경, 제품UI 통합·배포 없음.
public/images/face-profile/angle-0-v1.webp SHA256 04528d57551e697e3a70d72c950301b7c312433209ab6b703f6e040579b1c2ee
public/images/face-profile/angle-1-v1.webp SHA256 235eb6795432677d109a9412c9c68ba5765b2727e6fff197ef0c879fbb61a992
public/images/face-profile/angle-2-v1.webp SHA256 67e1376476fc58fb964a357e0dec77e41d64658c19e3592184b2cb1e1a8eee2b
public/images/face-profile/angle-3-v1.webp SHA256 e3f196cd48286de145ecaabad28c82eb9885441ea12fa640ed1145974269337f
public/images/face-profile/angle-4-v1.webp SHA256 14d3d7127de09c416a6774460d7c977aaf4ddb40df20f90881b4c22492278c87
public/images/face-profile/angles-sheet-v1.png SHA256 12e5e37843e38e56d567b9c7792daf79df1aabe6723d9e6c25e7ec6df794fff1

2026-11-29 A안 내 얼굴 사진 옆 추천 각도 텍스트만 제거. 각 이미지 하단 정면/좌우 각도 라벨 유지. 렌더 종료0 및4안 좌표검사 통과. 시안만 변경, 배포 없음.

2026-11-29 변경이력에서 표준 얼굴 선택 요구사항 반영: 변경이력.html/PNG 시안 추가. 날짜/등록사진수/현재적용 배지와 선택 라디오, 이 얼굴 적용하기 버튼 구성. 기존 메인 시안 이력 버튼은 상세 HTML로 연결. 예시 얼굴 재사용/실저장 API 없음. node .local/face-profile-designs/history.cjs 종료0, Playwright로 세번째이력 선택후 적용시 현재배지 이동 확인 및 육안 확인. 제품 구현/배포 아님. 다음 실제구현 범위는 다중사진 표준얼굴 제작·버전 저장·회원별 적용/복구 API 및5장제한 동기화.

2026-11-29 사용자 회원 전용 텍스트 지원은 문맥상 지워 요청으로 해석하여 A안 회원 전용 배지만 제거. 실제 회원 전용 권한은 유지. 렌더 종료0/4안 좌표검사 통과. 시안 수정만/배포 없음.

2026-11-29 사용자 지정으로 시안 하단 버튼을 표준 얼굴 생성하기로 변경. 실제 제품은 아직 사진등록 저장 기능이므로 제품 버튼은 생성 기능 구현 전까지 변경하지 않음. 렌더 종료0/4안 좌표검사 통과. 시안 수정만/배포 없음.

## 2026-11-29 표준 얼굴 생성 디자인 실제 구현·개발 배포 준비
합격조건: 확정 A안(회원전용 배지/소제목/추천각도 텍스트 제거, 각도별 생성 에셋5개, 유의사항/한줄동의), 최대5장, 각도별 슬롯 보존, 실제 생성된 표준얼굴만 적용중 표시, 마지막생성시각/본인이력 선택·적용, Seedream standard 모델 고정 이용권1장, async 영수증 중복요청·앱전환 대응. 사용자 최종정책: 첫회무료 취소/매번1장, 이력적용무료. 실제 공급사 호출 없이 개발배포 명시 선택, 실제닮음 품질 검증 제외.
구현: AiPhotoFaceProfile 관리 UI 전면 교체, 실제사진 없으면 공용 일러스트+생성안내(예시 적용 위조 없음), 최대5개 sourceIds 및 slotIndices 전송. history 선택 확인 적용 후 active얼굴·원본/슬롯 복원. lib/api/photo-library.ts 신규3API 연결, 기존 requestAiPhotoJob의 generate→edit-status 경로 재사용. 생성중닫기 차단/실패이전얼굴유지. AiPhotoDialog는 원본 수가0이어도 표준얼굴이있으면 옵트인가능. 저장/참조 명칭 내얼굴등록 통일. public/images/face-profile/angle-0~4-v1.webp만 런타임사용; 생성원본PNG2개는 /Users/ethan/Pictures/crefans-face-profile-designs-20261129/assets로 이동 보존.
검증: node --test tests/ai-photo-face-profile.test.cjs tests/ai-photo-job.test.cjs 9/9pass, 실AiPhotoDialog optin대역1/1, npx tsc --noEmit 종료0. 실제 컴포넌트+CSS 렌더fixture390/540 가로넘침없음, ReplaySafePhoto picture 구조 동일 대역으로 확인(처음 direct-child 이미지CSS 누락발견후 보완). node .local/face-correction/visual-profile.cjs 종료0. 초기프론트테스트1실패는React children을JSON직렬화한검사코드순환참조로 원시문구비교로수정. check:docs 종료1:기존문서인벤토리/교차작업본누락·stale 계약 다수 유지, 통과로주장않음. 증거.local/face-correction/standard-{tests.log,dialog-test.log,typecheck.log,visual.log,390.png,540.png,docs.log}. 기준42f821c 위 미커밋 변경, 생성API/이력은 서버와 함께dev승격 필요/운영미배포.

2026-11-29 개발 프론트 첫 빌드 실패: CSS Modules에 전역 button:disabled가 포함되어 pure selector 오류. .body button:disabled로 화면범위 한정 수정. 기존 개발 프론트 컨테이너 유지, API 신규기동 정상. 재빌드 필요.

## 2026-11-29 표준 얼굴 생성 개발 배포 완료
최종 개발 런타임 front24bc1815d4d9b2c52e0b5dc2e1a99fc6e7096e76/API78e59a07679402b1af827a3f66e927ccc6448c8f. 사용자확정:최대5장/각도별자리유지/매번이용권1장(평생1회무료는후속지시로취소)/이전표준얼굴선택적용무료. 사용자 실제호출없이개발배포 선택으로 유료공급사0/실닮음품질미검증.
검증: front기능·HTTP어댑터·async영수증10/10+실Dialog옵트인1/1,server프로필·표준얼굴·입출력대역·단위1차감경로12/12+startupOpenAPI/인증·세션소유자전달3/3=관련26개통과. 실제 공급사/실이용권지갑DB차감검증이 아니라 기존실차감코드호출경계 및단위검증. Nestbuild/typecheck통과. 초기front개발빌드CSS Modules pure selector오류로실패→.body button:disabled 수정→next모듈pure플러그인검사+전역선택자실패음성대조통과→개발PC정식이미지재빌드/배포로그20261129-125821실패0. API로그20261129-125627실패0,3개컨테이너running/restarts0.
실개발HTTP www-dev.crefans.com/api/v1/studio/ai-photo/face-profile GET 및/history GET,/generate POST,/apply POST 비로그인401. 실제API컴파일에3개신규계약·활성/이력함수존재,실front번들표준얼굴문구·generate/history/apply경로존재,5개에셋실파일/외부HTTP200·git blob SHA일치/기존dev영상page보존. 첫에셋검수는sparsecheckout로로컬파일미물질화 FileNotFound→git show 커밋blob기준으로보정후5/5통과(서버파일누락아님).
근거로그: front /Users/ethan/repository/crefans_front-face-profile-dev/.local/face-profile-release/standard-{tests.log,dialog-test.log,typecheck.log,dev-front.log,dev-front-r2.log,image-check.log,assets.json,runtime-state.log};server /Users/ethan/repository/crefans_server-face-profile-dev/.local/face-profile-release/standard-{build.log,tests.log,openapi.log,dev-server.log,live-auth.json,image-check.log}. 실제회원로그인브라우저업로드/실표준얼굴품질/실이용권소비는미실행. source front .local/face-correction/standard-docs.log check:docs는기존누락인벤토리·교차참조·stale계약으로exit1유지/통과주장안함. productionrefs front7ab18cc7f392a1f46acbf2e72b4ef8de602dae54/servere4e5b3292797c3b2c4701f6e6d7d7e660878e963불변,운영배포0. 다음:사용자개발실사진테스트피드백확인,운영은별도요청시선별승격(AI영상제외).

2026-11-29 보관함 진입 버튼 문구를 내 얼굴 등록→표준 얼굴 생성, variant secondary→primary(공용 파란 버튼) 변경. 기능/모달 제목/과금 변경 없음. 해당 한 줄 diff 및 Action primary 공용 스타일 확인. 개발 반영 예정, 운영 제외.

2026-11-29 보관함 표준 얼굴 생성 파란 버튼 개발 반영 완료: source3008513/devf75382c. Action primary→공용accent blue600 토큰 및 진입handler문구 정적검사PASS, devbox Next정식빌드/스모크종료0·실패0(20261129-130422), 실행중front번들 새문구존재 확인. 증거 .local/face-profile-release/standard-entry-{dev-front.log,live.log}. 모달제목/과금/API변경없음,운영배포없음.

2026-11-29 STANDARD 배지: 공용 StandardFaceBadge 파란 오버레이 추가. 적용중 표준얼굴/모든이력/표준사진인 입력칸·보관함선택/보관함 타일·선택트레이·상세·전체보기 표시. 일반사진에는서버 standardFace 식별자 없으면표시안함. StudioMedia optional boolean추가. 프론트5검사PASS(빈화면0/생성후1/이력2배지),tsc종료0,실컴포넌트390/540 렌더 가로넘침없음·390육안확인. 증거.local/face-correction/standard-badge-{tests.log,typecheck.log,visual.log}. CSS 모듈 공용badge class fixture보완. 기능/과금 변경없음. 개발배포예정/운영제외.

2026-11-29 STANDARD 배지 개발 배포 완료: fronta37d02b/API971766b, devbox API20261129-130940/front20261129-131018 모두종료0·실패0. front6/6(일반타일0/표준타일1/활성1/이력2 포함),server8/8검사·Nestbuild/타입통과. 배포된API libraryAsset실함수로표준true/일반없음대조PASS,실front번들STANDARD·standardFace연결존재PASS,컨테이너정상. 로그 각 dev작업본.local/face-profile-release/badge-{tests.log,dev-front.log,dev-server.log,image-check.log,runtime.log}(구성별해당파일). source실컴포넌트390/540렌더/390육안확인,실회원브라우저/공급사호출없음. 운영배포0.

## 2026-11-29 표준 얼굴 이력 삭제 UI·사본 분리 개발 준비
사용자요구: 내얼굴(보관함)삭제가이력삭제로전파되면안됨/파일별도사본/이력전용삭제. 범위는생성된표준얼굴파일을분리(입력원본사진은기존보관함유지,삭제입력사진을되살리지않음). 삭제확인모달/취소·삭제하기,적용중삭제시적용해제 안내,실패시확인창내오류표시. 일반보관함삭제는이력API호출안함. faceProfile.remove JSON연결추가,표준얼굴선택/차감정책변경없음.
검증:실컴포넌트대역7/7pass(삭제확인후선택이력만제거,현재얼굴서버상태반영,생성0),tsc종료0/CSS Modules pure검사통과. 서버원본파일제거후별도사본byte동일·이력재적용·이력삭제/권한/복사실패정리/보관함숨김이력보호13개+OpenAPI3개pass. 초기프론트검사는ReplaySafePhoto 컴포넌트와img중복집계때문에2로실패→실host img만비교해수정. 초기서버활성프로필대역이findFirst에배경행만돌려줘실패→실쿼리ID대응대역으로수정. 증거source .local/face-correction/history-{tests.log,typecheck.log,visual.log}. 개발통합·배포다음/운영제외/유료AI호출0.

2026-11-29 이력 삭제 후속: 비활성 이력 삭제 시 새로 선택 중인 입력사진 초안을 보존하도록 profile표시만 갱신, 활성 삭제 시에만초안/적용 초기화. 프론트검사 재확인 후개발반영.

## 2026-11-29 표준 얼굴 이력 파일 분리·삭제 개발 배포 완료
최종dev API3c612319af7fcd254afbcd0f3afbf56c60e8e877/front93fcb76(보관중입력보존보완포함). API20261129-132210/front최종20261129-132502 로그 모두종료0·실패0,앞선front132255도성공하였으나93보완을정식이미지로재배포. sourcefront5753953+85407dc/server825c3ab. 실제컨테이너배포코드에archive·delete·새필수계약/클라이언트삭제확인·API·wasActive갱신존재검사PASS,미인증삭제POST401,컨테이너running/restarts0.
검증 front8/8(비활성이력삭제시업로드초안보존추가),server13/13+OpenAPI3/3=24개PASS. 실제API컨테이너안에서동일사본·삭제·retention검사를합성데이터/임시파일/DB·S3대역으로재실행9/9PASS,실DB회원변경/실S3/실공급사호출검증이아님. 로컬임시원본실제unlink후사본byte동일·열기·적용확인,이미보관함삭제된기존항목이관대조통과. sourcefront실컴포넌트이력화면390/540 fixture 가로넘침없음/390육안검수(실회원브라우저는미실행). check:docs는기존인벤토리/참조/stale계약누락으로exit1유지(강제스냅샷갱신안함).
증거 devfront.local/face-profile-release/history-{tests.log,typecheck.log,dev-front.log,dev-front-final.log,image-check.log,runtime-state.log};devserver동경로history-{build.log,tests.log,openapi.log,dev-server.log,live-auth.json,image-check.log,runtime-tests.log};sourcefront.local/face-correction/history-{visual.log,390.png,540.png,docs.log}. 기존분리전이력은본인이프로필/이력을열때자동사본이관하며운영/전체회원일괄복사실행없음. 생성된표준얼굴만사본화/입력원본사진은복제하지않음. 이력전용삭제는접근/목록/적용에서즉시제외하는논리삭제,물리파일은기존미디어정리/탈퇴정책에따름. 유료AI호출0/운영배포0,prodfront7ab18cc7f392a1f46acbf2e72b4ef8de602dae54/servere4e5b3292797c3b2c4701f6e6d7d7e660878e963불변.

2026-11-29 표준 얼굴 전체보기: 적용중표준얼굴썸네일을접근성라벨있는버튼으로변경→독립 Dialog 표준 얼굴 전체보기(모바일전체화면). 동일비공개원본URL/ReplaySafePhoto를사용해축소저장없이contain표시,STANDARD배지유지/이미지실패안내/닫기시원래프로필·초안보존. placeholder는전체보기비활성(버튼없음). 실컴포넌트9/9검사(열기/동일URL/닫기/생성·적용호출0 포함)·타입검사종료0. 증거.local/face-correction/full-preview-{tests.log,typecheck.log}. 개발배포예정/서버·과금·운영변경없음.

2026-11-29 표준 얼굴 전체보기 개발 배포 완료: source5ffeebd/devd2fb43e. 실컴포넌트9/9·타입검사종료0, devbox정식Next빌드/스모크20261129-132913종료0·실패0,실front번들전체보기·오류안내·fullPreview존재확인PASS. 증거dev.local/face-profile-release/full-preview-{tests.log,typecheck.log,dev-front.log,image-check.log}. 동일원본URL사용/열기닫기프로필보존/생성·적용호출0;실회원브라우저는미실행. 서버/API·과금·운영변경0.

2026-11-29 표준 얼굴 생성 모달 패딩 제거: main Dialog generatorDialog/body generatorBody 한정 padding0 적용(공유Dialog desktop24/mobile16과 body24/16 중첩패딩 제거). 내부요소간격·삭제확인/전체보기 모달패딩 유지. Playwright 실CSS 계산390/540/1024에서양쪽wrapper4방향0px,modifier제거대조에서기존padding복귀PASS(종료0). 증거.local/face-correction/{verify-padding.cjs,padding-check.log}. 단순CSS수정/기능검사추가없음/개발배포예정.

2026-11-29 생성 모달 패딩 제거 개발배포 완료 sourceab4dd9b/deve2497b7. devbox정식빌드·타입·스모크20261129-133252종료0/실패0. 실배포CSS의dialog.generatorDialog padding0/body.generatorBody padding0 및JS클래스연결PASS,사전실CSS390/540/1024 계산4방향0px·다른Dialog패딩유지대조PASS. 증거source.local/face-correction/padding-check.log,dev.local/face-profile-release/padding-{dev-front.log,image-check.log}. 서버/데이터/과금/운영변경없음.

2026-11-29 표준얼굴모달패딩수정:사용자캡처에서제목/사진/CTA가좌우끝에붙음. 이전바깥padding0요청유지하되generatorDialog>header 및generatorBody에만내부inset복구,모바일16px/PC24px·하단safe-area최소24px. 공통Dialog/전체보기/삭제모달변경없음. 실제CSS Playwright320/390/540/1024에서outer0·제목/본문/CTA동일inset·가로overflow0,390fixture육안확인(실회원브라우저아님). 증거.local/face-correction/{verify-padding-inset.cjs,padding-inset.log,padding-inset-390.png}. 단순CSS변경gitdiffcheck0/개발반영다음. 기존padding-check.log의본문0합격조건은이번후속지시로대체.

2026-11-29 모달안쪽여백개발배포완료 source d0839ad/dev170b99599557b51b30a7d5eddbc90409b6152b9e. devbox정식Next컴파일/타입검사·46페이지빌드·배포스모크종료0/실패0,로그20261129-143744. 실제frontend이미지CSS outer0/PC본문24px·모바일본문16px/헤더16px·safearea 및JS연결검사PASS. 증거dev .local/face-profile-release/padding-inset-{deploy.log,image-check.cjs,image-check.log},source Playwright4화면padding-inset.log/390이미지. 운영prod7ab18cc7f392a1f46acbf2e72b4ef8de602dae54불변/운영배포없음. 실회원사진조회·유료호출없음. 이전본문padding0검증은이번요구로대체,바깥Dialog0유지.

## 2026-11-29 표준 얼굴 생성 버튼 이미지·빛줄기 개발/운영 배포
사용자아이콘이미지생성/왼쪽배치/눈에띄는애니메이션/운영까지승인. seedream스킬1회(추가호출0),가상중성성인얼굴+초점프레임플랫아이콘생성→sharp96×96 WebP파생(32CSSpx표시),회원사진사용0. 생성영수증·모델·requestId·prompt·원본/파생SHA는.local/standard-face-cta/manifest.json,icon.png.json. 공개에셋standard-face-icon-v1.webp. 보관함「표준 얼굴 생성」및모달「표준 얼굴 생성하기」두CTA에공통CSS아이콘::before/3.2초간격빛줄기::after. pointer-events:none·transform기반/비활성·prefers-reduced-motion에서애니메이션제거. 기능·권한·차감로직변경없음.
검증:기존실컴포넌트9/9(node --test tests/ai-photo-face-profile.test.cjs),npm run typecheck0,Playwright실CSS320/390/1024 아이콘32px·버튼텍스트가로잘림없음·500ms후transform변화/disabled·reducedmotion animationnone,390fixture육안확인. 실제회원로그인브라우저/실AI생성검증은아님. gitdiffcheck0. source/운영c86f7183c23273907b9c78e7586c5cd0fb9e0d5d→dev170000c선별cherrypick,개발정식빌드·스모크20261129-145141종료0/실패0·실이미지CSS/assetSHA 및개발HTTP바이트일치후prod일반push승격. source4runtime파일만변경/영상0/API·admin변경0.
운영tag standardface-cta-20261129 devbox front.sh 정식빌드·타입검사·이미지검사/레지스트리전송/교체·rollback범위전용검사모두exit0/173초. 운영실이미지아이콘SHA/빛줄기·reducedmotionCSS PASS,실HTTP신규WebP200·배포바이트일치,frontend태그정상/기타컨테이너불변. 복구설정devboxSSD보관·finalize완료,맥복구본없음. 기존dev/prodAI영상의도차이보존/운영영상제외유지. 이번알림외부발송명시승인없어임시optout·완료후도구복원/외부메시지0.
증거source .local/standard-face-cta/{manifest.json,generation.log,tests.log,typecheck.log,visual.cjs,visual.log,390.png,dev-image.log,image-check.cjs,prod-checks.sh,prod-release.log,prod-deploy.log,prod-finalize.log,live-production.json,verification.json};dev .local/face-profile-release/face-cta-dev.log. 기존전체문서/무관콘솔전체검사실패는해소주장안함. 다음:운영실사용피드백. 문서기록은런타임과분리/추가배포없음.

## 2026-11-29 업로드 연결 중단 분류·재시도 안내 개발/운영 배포
사용자「철야고정 배포해」를직전분석의업로드중단처리수정·배포로해석하고시작시명시. 목표:실제끊긴미완료업로드만500오분류/운영오류알림제외,진짜서버예외500유지,닫힌응답쓰기금지,수동재시도안내/자동중복업로드금지. API src/platform/http.ts isAbortedUpload는POST /api/v1/media(/guest),req.aborted=true/complete=false+알려진Request aborted/closed 또는ECONNRESET에한정. 운영기존request미들웨어499warning기록유지/예외필터중복500/오류알림호출생략,열린응답이면499 UPLOAD_INTERRUPTED 안내. 원본문구/키/파일로그추가없음. client lib/api/platform.ts는해당FormData업로드전송실패때전용코드/네트워크확인·다시업로드안내,일반요청NETWORK_ERROR/진짜500기존유지. 과거감사500레코드는변조하지않음/연결중단자체나통신재개기능을만든것은아님.
검증:서버Nestbuild0/업로드3+기존모델상한2=5pass,front platform-client5pass/typecheck0. 실제Nest/FileInterceptor/Multer2.5.0 격리loopback앱에multipart16KB보내고소켓강제종료→abortedtrue/completefalse/Request aborted,controller미실행/500알림0/임시디렉터리비움확인. DB오류·완료된요청·GET·비업로드경로500/내부원문비노출,closed/headersSent응답쓰기0대조. compiled matcher강제false시새검사exit1음성대조/원상복원후pass. 공급사호출0/실회원파일0.
개발API babf73c6c8a6185c4c345614ab3fed95705874b0/front643cb5be4550259944e6ac724518f75bff238fa0. 개발배포front20261129-182214/API20261129-182425종료0/실패0,dev실API이미지동일업로드3검사통과(합성임시파일·독립앱),실front번들코드/재시도안내문구PASS후prod일반push승격. 운영API 8adccccc971b55ec04f78afa4937be2f28cdc110/frontfb881f47e22359da86dca6a5f96883d3c0fca747,tag upload-abort-20261129. devbox기존api.sh/front.sh 병렬build·CREFANS_AFTER로API→front직렬교체,API124초/front174초각exit0. 실제운영API이미지rollback범위내동일소켓중단3검사PASS·영상createVideo미존재PASS,실front번들문구/코드PASS/정적200. API/worker/frontend running/restarts0·기타컨테이너불변/health200. 실제회원브라우저재시도/실파일S3검증은미실행,기존모델해상도fix/표준얼굴보안유지/동영상미배포.
복구설정devboxSSD7일·수거/finalize완료/맥복구본없음,스키마변경없어기존도구신규덤프생략·AWSBackup의존. 기존보관본7일초과후보2개는승인없이어떤삭제도추가진행안함. 릴리스외부메시지명시승인없어일시optout후도구복원/외부발송0. 공식근거직전조사 NodeHTTP https://nodejs.org/api/http.html 및실Node22.23.4/Multer2.5.0 소스/동일소켓재현으로확인,불완전클라이언트중단은DB/공급사장애와구분.
증거server source .local/upload-interrupted/{build.log,tests.log,negative.log,runtime-tests.cjs,dev-runtime.log,prod-checks.sh,prod-release.log,prod-deploy.log,runtime.log,finalize.log,health.json,verification.json};front source동명폴더{tests.log,typecheck.log,image-check.cjs,dev-image.log,prod-checks.sh,prod-release.log,prod-deploy.log};dev server.local/security-release/upload-{build.log,tests.log,dev-deploy.log},front.local/face-profile-release/upload-{tests.log,dev-deploy.log}. devbox out/{api,front}-upload-abort-20261129/{run.log,deploy.log,post.log}. 기존전체문서/무관전체검사미통과사항유지/이번전체무결함주장없음. 다음:실사용업로드중단관찰. 문서후속커밋은runtime분리/추가배포없음.

## 2026-11-29 공유·게시 신규 보상 1장 변경 및 약관 운영 배포
사용자「공유3→1/게시3→1/약관수정/운영배포」확정. 목표:실신규grant1·하루1회/중복방지유지,이전3장지급수량·기존유효기간보존/기본·기타보상유지,UI·공개약관·API설명일치. GUEST_POST_REWARD/GUEST_SHARE_REWARD1. 원래quota가claimed여부×현재상수를더해감소시기존지급분까지줄어드는문제발견→기존저장된당일authRateBucket.count를guestPost/ShareRewardTotal로합산,primarykey/일자/expiry/INSERTIGNORE유지. old3+old3=기본3포함9,oldpost3+newshare1=7,new1+1=5,반복지급0/false. status.postReward는이미받은게시보상의실제수량을반환해기존3장완료안내도보존. 실회원잔액재작성/DB마이그레이션없음.
공유말풍선·완료모달·FAB+1·게시동적안내·랜딩·FAQ수정. 기본비회원3/회원10·쿠팡3·게임/리뷰·유료상품/가격변경없음. share-ticket이미지는수량문자없는분홍티켓으로육안확인/새유료이미지호출0. 약관13조새버전2026-11-29.guest-reward.1(현수량1/변경전지급분과기존expiry유지/기본·유료조건불변notice),기존시행본/동의사본은수정하지않고보존. 현재개인정보17조는수량을약관·화면참조로쓰므로처리목적/수집변경없는개인정보버전은유지. 체험개인정보동의버전도불필요하게갱신하지않음.
조사2026-11-29 법령정보 https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1025032401 약관중요내용명시설명, https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000216089 디지털콘텐츠표준약관불리변경30일공지기준확인. 적용판단:현행13조에「무료·체험 이용권과 보상의 수량은 이벤트·프로모션이나 안내 페이지에 따라 달라질 수 있으며, 적용되는 수량은 해당 화면에 표시」가이미존재함을실catalog확인. 이번은새로안내·참여하는무상프로모션지급기준으로한정하고화면·약관notice에3→1공개,기존지급/유료약정에소급적용하지않음. 이조사로모든약관불리변경을즉시적용가능하다고일반화/법률무결함보장하지않음.
검증sourceNestbuild0/신규보상·기존수량/약관3pass,과거시행본법률3pass,OpenAPI관련스펙Parser/누락·stale음성대조2pass,front공유컴포넌트·FAQ·게임잔액7pass/typecheck0=관련15pass. legacycount를1로잘못읽는compiled mutant가이전지급보존검사에서exit1/복원후pass. fullOpenAPI검사1실패는원래고정336기대/실357,변경전openapi-contract원문주입동일실패재현으로이번새라우트문제아님;수정하지않음. front check:docs는기존인벤토리/교차참조/stale실패exit1유지. 실제격리MySQL포함platform-guest전체검사는로컬DB미구성으로미실행(관련expected수량및IPcap검사입력은정책에맞게갱신),Map/DB대역중복검사를실DB경합보장으로과장하지않음.
개발server03b9577/front106411f. front최초cherrypick가dev전용영상차이로두파일충돌→영상dev코드보존후보상문구만수동반영. 초기명령이충돌뒤에도이어져문서만있는이전HEAD73be736로dev빌드1회진행(194951/운영변경없음),최종106411f로정식재배포195244완료를합격기준으로사용. server195201로그종료0/실패0. dev실API이미지대역3pass/공개common약관버전·guest/session postReward1/base3확인,실front번들공유1·3안내없음PASS. 이최종dev확인전에는운영교체금지gate로제어(운영이미지는병렬사전빌드,gate승인후API→front직렬교체).
운영tag single-reward-20261129/API 1a206aca670bf2f2cc1926fd2c4026a6b6a682c8/front53a5b04bb0f40613759c64e06a206b8567be8e83,각api.sh149초/front.sh205초·exit0. rollback범위실API이미지보상/기존3장/약관3pass·실front문구PASS. 실제공개common termsVersion2026-11-29.guest-reward.1/notice3→1·기존분보존,guest/session postReward1/base3확인(HTTP200). API/worker/frontend running/restarts0/기타컨테이너불변,createVideo미존재/영상제외유지. 검증은합성게스트/대역SQL·독립함수이며실회원사진조회/게시/공유보상·유료공급사호출0. 기존실지급버킷을고쳐쓰거나지급취소하지않음.
복구설정devboxSSD7일보관·수거/finalize완료/맥복구본없음,새스키마없어도구신규DB덤프생략·AWSBackup의존. 7일초과보관후보3개는추가삭제하지않음. 이번릴리스알림외부발송승인없어임시optout후도구복원/메시지0.
증거server source .local/single-reward/{build.log,tests.log,legal.log,negative-legacy.log,openapi.log,openapi-baseline.cjs,openapi-baseline.log,openapi-scoped.log,runtime-tests.cjs,dev-runtime.log,dev-public.json,prod-checks.sh,prod-release.log,prod-deploy.log,production-public.json,runtime.log,finalize.log,no-video.log,verification.json};front source同폴더{tests.log,typecheck.log,docs.log,ticket.webp,image-check.cjs,dev-image.log,prod-checks.sh,prod-release.log,prod-deploy.log}. devserver.local/security-release/single-reward-{build.log,tests.log,dev.log};devfront.local/face-profile-release/single-reward-{tests-final.log,dev.log,dev-final.log}. devbox out/{api,front}-single-reward-20261129/{run.log,deploy.log,post.log}. 다음:실사용보상상태관찰/원가추정식고해상도문제는별도미수정사항유지. 문서후속커밋은runtime과분리/추가배포없음.

## 2026-11-29 아케이드 초세기 한 화면 배치
요청:초세기게임모바일한화면. 합격조건:320×568/375×560/390×664/390×744/430×780/PC1024×900,회원·비회원/선택·게임양쪽스크롤없이모든본문·버튼표시,사진준비전후멈추기좌표고정. 기존CSS에서모바일modal displayblock및중복생성제목/264px원형타이머/큰보상·가입카드가원인. arcade존재때만flex모달·본문내부overflowfallback,생성상태중복제목은시각적으로숨겨접근성유지,브랜드/게임제목가로배치·dvh타이머·48px버튼·보상/가입/상태compact. 일반편집/리뷰/하트게임/결과/보상·3000ms기록holdJS변경0. CSS한파일변경. WebKit/Chromium 실AiPhotoWaiting/AiPhotoTimingGame/AiTimingReward정적렌더+전체ui/실게임CSS 48조건가로넘침0·스크롤0·사진준비시버튼Y불변. 수정전대조overflow수는.local/arcade-screen/verification.json. 합성가입배너주입,물리iPhone/실로그인/생성검증아님. 타입검사exit0,기존게임/성공모달8tests pass,diffcheck0. 증거.local/arcade-screen/{verify.cjs,results.json,visual.log,390.png,typecheck.log,tests.log,verification.json}. 다음dev통합·배포. 유료호출0/운영별도.

2026-11-29 開発배포완료: sourceed08982/devbf127ea9e1a7bebb63503f6caa046e3bb55d2fb1,일반devpush후정식Nextbuild/타입/스모크20261129-215610 exit0/실패0. 배포실컨테이너CSS의dvh타이머/arcade스코프/상태44px 검사PASS. 초기에컨테이너교체전검사1회는이전이미지라새규칙없어실패했고배포종료후재검사PASS(증거최종dev-image.log). 실CSS/컴포넌트48조건에서수정전34overflow/수정후0. 실제이미지에셋은sparse checkout에없어git원문바이트dataURI로fixture에주입후재검증/390육안확인. 게임동작8tests/타입검사dev도PASS. check:docs exit1은기존인벤토리·교차참조·stale계약누락유지(전체문서검사통과아님). 운영미배포/originprod53a5b04불변/AI영상운영미포함지시유지. 유료공급사호출/실회원사진0. 증거source.local/arcade-screen/{dev-deploy.log,dev-typecheck.log,dev-tests.log,dev-image.log,docs.log,verification.json,390.png}. 다음개발사이트모바일실사용확인,운영은별도요청시승격.

## 2026-11-29 아케이드 한 화면 운영 배포 완료
사용자운영배포승인. prod9b06656e0bbe1557b70d1f283b4a3f29ac5f5d1c,tag/image crefans-front:arcade-screen-20261129. 개발검증CSS와cmp동일/운영기준대비runtime변경CSS1파일(문서2외),AI영상·API·보상JS변경0. devbox정식front릴리스160초/exit0,Nextbuild·타입·static/image200·실배포CSS(dvh/arcade스코프/상태44px)검사PASS. frontend running/restarts0,다른컨테이너불변. 이전WebKit/Chromium48화면조건/게임8tests유효(CSS변경추가없음). 실제회원사진·실생성/유료호출0/물리iPhone미확인;실화면기능전체무결함주장없음. 기존check:docs미통과유지. 복구설정devboxSSD7일·수거/finalize완료,맥복구본없음·기한초과후보4개승인없는삭제없음. 릴리스notify임시optout복원/외부메시지0. 증거source.local/arcade-screen/{prod-checks.sh,prod-release.log,prod-deploy.log,prod-runtime.log,prod-finalize.log,verification.json};devboxout/front-arcade-screen-20261129. 문서기록은runtime과분리. 다음운영새로고침후모바일사용확인.

## 의상 카테고리별 계약 상태

- 2026-11-30T06:55+09:00 로컬 작업본 a39a79f 기반. 390px Chromium, 로컬 랜딩과 공개 API 대역으로 니케 체결 태그 숨김·오버워치 확인 중 목록 및 선택 태그 표시 확인. 사진 편집기와 검색 결과에도 상태 연결. GOV.UK Tag https://design-system.service.gov.uk/components/tag/ 확인, 비대화형 텍스트 상태 표시 적용. 전체 check:docs 종료 1, 기존 API 설명 누락과 계약 문서 불일치 등 보고. 세 저장소 tsc --noEmit --incremental false 종료 0. 운영 배포·실계약 데이터 변경 없음.

- 2026-11-30 라이선스 상태 디자인 비교. 로컬 모바일 Chromium의 동일한 의상 목록에서 회색 캡슐, 시계 아이콘, 라벤더 라인 3안을 렌더링하여 Downloads/crefans-preview/license-three.png로 캡처. 디자인 선택 대기.
- 2안 선택. 카테고리 선택기와 목록에 시계 모양과 상태 텍스트 적용. 검색 카드의 어두운 캡션에서는 흰색으로 표시.

- 2026-11-30 초세기 공유 보너스 모달 디자인. 기준 364720d8, 전용 투명 스톱워치 WebP 및 남은 횟수 행 적용. tsc --noEmit --incremental false 및 git diff --check 종료 0, webpinfo 384×384 alpha, 29,092바이트. 실제 공유 및 배포 미실행.
- 2026-11-30 12:46 KST 운영 배포 완료. dev 6f0e5e42, prod c43a9a5d. 양쪽 모달·스타일·이미지 동일 확인 후 기존 브랜치 차이를 허용해 devbox-release.sh front timing-bonus-art-1130 --allow-prod-only 종료 0. /tmp/verify-crefans-bonus-art.py 종료 0. 실제 /service/try 번들에 이미지 참조와 남은 도전 표시 확인, 공개 WebP 29,092바이트가 원본 SHA-256 88f908c1dc73f904c9f059f71d1f345bc78357de0a08b1d7bd4285e031d275e9와 일치. 실계정 공유·횟수 지급 미실행.
- 2026-11-30 친구 공유 개편(c43a9a5d 기준). 결과/작성 화면에 ‘친구에게 공유하기’, 카카오 로그인 → 카카오가 제공한 친구 선택 → 발송. 복사·선택·취소만으로 도전 추가를 요청하는 경로 삭제. 별도 공유 이용권 정책 유지. 한도 10회 및 사진별 1회 표시. 서버 작업본 crefans_server-friend-share와 함께 반영해야 한다.
- 검증: tsc --noEmit --incremental false, git diff --check 종료 0. node --test tests/ai-friend-share.test.cjs tests/ai-photo-timing-attempts.test.cjs tests/ai-result-card.test.cjs tests/ai-result-share-link.test.cjs 종료 0 (12개). 기존 편집기 통합 검사에서는 기준 커밋에서도 발생하는 동일한 실패 8건을 관찰했으며 전체 통과 아님. check:docs는 기존 API 설명 누락·생성 계약 불일치 등으로 실패. 카카오 실제 승인·실전송·운영 배포 미검증.

## 2026-12-01 팬 피드 글쓰기 플로팅 버튼
- 운영 기준 99f5f687. 로그인 팬과 크리에이터가 피드의 동일한 feedCompose 링크로 기존 회원 작성 화면에 진입한다. 비회원은 숨김.
- 렌더링 검증에서 역할별 링크 수·경로·동일 CSS 클래스 통과. creator-guard 및 social 테스트 합계 49/59 통과, 나머지 10개는 기준 커밋에서 같은 테스트명으로 재현. 실제 회원 게시물 발행은 미실행.
2026-12-01 www-dev 전용 영상 편집 회원 테스트: 서버가 지정한 테스터에게 H5 인증 → 얼굴 사진 등록·상태 확인 → 인증 자산 영상 요청. 새 탭 콜백에는 트래킹 없이 원래 편집 탭 안내. 운영 배포 금지. 실제 이용자 얼굴 인증 전.
2026-12-01 개발 프론트 162026b5, npm ci/tsc --noEmit 및 개발 Next 빌드 통과. www-dev 인증 복귀 페이지 실제 본문 확인. 등록된 테스트 이메일로 인증한 회원 세션에서 이용. 실제 얼굴 인증·생성 미검증. 운영 미배포.
2026-12-01 개발 모바일 UI 실제 캡처. 개발 회원 로그인 HTTP 201, 작성 화면에서 샘플 사진 업로드 후 인증 시작 및 BytePlus 새 탭까지 확인. 증거 /Users/ethan/.codex/visualizations/2026/12/01/portrait-flow/01.png ~ 04.png. 카메라 촬영 및 영상 생성 미실행.
2026-12-01 개발 프론트 79446331 배포 검사 실패 0. 모바일 Chrome 390x844에서 얼굴 인증 안내 카드, 주 버튼 및 다시 시작 배치 확인. 주 버튼으로 BytePlus 동의 페이지 실제 진입. 증거 /Users/ethan/.codex/visualizations/2026/12/01/portrait-ui/card.png. 촬영 미실행.
2026-12-01 개발 인증 완료 콜백이 로그인 세션으로 서버에 결과 확인·저장을 요청. 공급사 그룹 확인에 성공한 경우만 저장 완료 안내. 얼굴 촬영 원본 미수신. node --check public/dev-portrait-complete.js 통과.
개발 배포 5a85a496. www-dev 콜백 JS 실제 응답 및 저장소 파일 cmp 일치, 배포 검사 실패 0.
2026-12-01 개발 영상 편집 화질에 고화질 1080p 추가. 480p 기본, 720p 유지. 개발에서만 배포 및 캡처 예정.
개발 배포 d5e0e955 / 서버 bccbe02. 회원 로그인 201, 390×844 Chrome 화질 선택 라디오 1080p 체크 확인. 캡처 /Users/ethan/.codex/visualizations/2026/12/01/video-1080/quality.png. 실제 유료 생성 미실행.
2026-12-01 개발 영상 편집. 사진 편집과 같은 중앙 2.2초 안내를 화질 재클릭에도 표시. 인증 진입 후 CTA 영상 만들기. 두 영상 편집 진입점에 기존 사진 번역 모델과 확인·원본 복원 UI 연결. 사진 화질 안내 회귀 테스트 통과.
2026-12-01 별도 얼굴 인증 카드 제거. 영상 만들기 클릭 시 개발 인증 상태 조회 → 필요시 BytePlus 새 탭 → 복귀 후 서버 확인 → 기존 생성 동의 단계. 기기 내 카메라 효과는 기존 무료 동작 유지.
검증: 개발 front 9f4b0802 / server 2f1a503, 모바일 390x844 Chrome. 화질 재클릭 좌표 중앙 오차 3px 미만·자동 닫힘, 영어 번역/원본 복원(번역 대역), 영상 만들기 클릭 실제 BytePlus 새 탭, 인증 완료 대역 후 생성 동의 전환. 촬영·영상 생성 미실행. /Users/ethan/.codex/visualizations/2026/12/01/video-verification/quality.png
2026-12-01 영상 편집 모달의 자동 그리드 열이 언어 버튼의 최소 콘텐츠 폭으로 늘어나 390px 기기에서 내부 스크롤 폭 499px 재현. 단일 열 minmax(0,1fr) 적용 후 개발 화면 CSS 대조에서 320/390/430px 모두 모달 폭 일치, 언어 목록 자체 스크롤 유지.
개발 배포 0abbdb42 실패 0. 배포본에서 CHECK=1 node /tmp/cf-overflow.cjs 종료 0. Chrome 모바일 320/390/430px, 마지막 언어 버튼 도달 및 영상 만들기 가시 폭 검증. 캡처 /Users/ethan/.codex/visualizations/2026/12/01/video-verification/fit.png.
2026-12-01 개발 영상 완료 → 첨부하고 글쓰기(직접/사진 결과 편집 진입), 상호 안내, 인증 DB 저장 후 가입 완료 스타일 체크 및 2.5초 자동 닫기·수동 복귀 안내. 생성 중 전체 화면 네이티브 모달로 클릭·Esc 방지, 경과 시간·실측 평균 제공. tsc --noEmit --incremental false 및 콜백 JS 구문 통과.
개발 배포 1fa450a3 검사 실패 0. 390×844 Chrome 실제 배포 화면, 공급사/영상 API 테스트 응답으로 인증 전 상호 안내, 성공 체크 후 2.5초 팝업 닫힘, 전체 대기 레이어 Esc·배경 탭 차단 및 제출 1회, 첨부 후 제목 입력 화면 복귀 확인. 실제 촬영·유료 생성·게시 미실행. 증거 /Users/ethan/.codex/visualizations/2026/12/01/video-finish/verified.png 및 wait.png.
2026-12-01 개발 AI 영상 대기 화면에 기존 게임 선택 및 10초 맞추기·하트 모으기 연습 모드 연결. 생성 완료 후 활성 게임 유지, 즉시 결과 보기 가능. 기기 내 짧은 카메라 효과는 기존 진행 상태. tsc와 기존 타이밍 게임 검사 통과. 운영 배포 금지.
2026-12-01 개발 2294783d 영상 템플릿. npx tsc --noEmit --incremental false 및 node /tmp/cf-tpl-qa.cjs 종료 0. 개발 모바일 390px에서 동작 9종과 카메라 10종, 손 흔들기·고정 기본값 및 추천 안내 확인. 운영 배포 미실행.
2026-12-01 개발 동영상 카메라 첫 줄에 전면 셀카·후면 거울 셀카·타인 촬영 추가. 사진 촬영 콘셉트의 기존 구도와 일치시키고 고정 기본 선택 유지.
2026-12-01 개발 영상 고정 카메라 카드에 전용 마스코트·스마트폰 미니 삼각대 이미지 적용. 384px WebP이며 모바일 캡션 아래로 다리가 가려지지 않도록 하단 여백 확보.
2026-12-01 개발 동영상 편집 720p·5초 기본값. 생성 버튼·확인 모달에 선택 요금, 구매·구독 전용 및 실패 복구 안내. 무료 기기 렌더링은 0장. 서버 재전송용 작업 키를 접수 전에 저장. 타입 검사 통과.
개발 af2308bf smoke 실패 0. 2026-12-01 node /tmp/cf-paid-ui.cjs 종료 0. 개발 모바일 390px 로그인 화면에서 기본 720p·5초 10장, 화질×길이 9종 버튼 가격 및 기기 카메라 0장 확인.
2026-12-01 개발 영상 카메라에 원본 유지 추가. 촬영 방식 3종 다음에 원본 사진 카드 표시, 선택 해제 시 원본 유지. 동작·프롬프트 없이 단독 생성 차단.
2026-12-01 개발 영상 하단 액션바. 모바일 320/390/430px에서 업로드 후 처음·중간·끝 스크롤 모두 바 하단이 뷰포트보다 16px 위에 위치. 영상 편집 모달의 외부 하단 패딩 제거, 홈 인디케이터 여백을 바 배경 안쪽에 적용. 재검사 CHECK=1 node /tmp/cf-bar-gap.cjs.
2026-12-01 개발 영상 하단바는 사진 편집의 버튼·보유량 배지·가입 배너·모바일 레이아웃을 공유. 화질별 차감 장수와 구매·구독 잔액을 분리 표시하고, 비회원 배너에서 사진 무료 혜택과 영상 이용 조건 안내.
개발 c2ff218f 검증. 모바일 390px 회원 잔액 API 대조, 9개 차감량, 기기 렌더링 0장 및 하단 간격 0px. 비회원 테스트 세션·샘플 업로드 대역으로 가입 배너와 모달의 실제 가입 경로 확인. /tmp/cf-vfooter.cjs 종료 0. 관련 사진 하단바 테스트 5개 통과.
2026-12-01 본인 사진 동의 UI 비교 시안 3종. 생성 실사 이미지, 사용자 예시의 8장 차감·실패 복구·취소와 동의 버튼을 각 시안에서 렌더 확인. 시안만 제작, 산출물 ~/.codex/visualizations/2026/12/01/video-consent/compare.png.
2026-12-01 개발 영상 생성 동의 모달 1안 적용. 승인 시안의 상단 셀카 사진 WebP 사용, 현재 선택 비용과 실패 복구 안내, 무료 기기 렌더링 안내를 분리. 동의 및 취소 처리 재사용.
2026-12-01 개발 영상 만들기. 얼굴 확인 진입 전에 서버 구매·구독 잔액을 조회해 부족·조회 실패를 안내한다. 무료 기기 렌더링과 접수된 작업 이어보기는 제외. npx tsc --noEmit --incremental false 및 git diff --check 통과.

2026-12-02 카리나 산타걸 개발 전용 준비. 크리스마스 여성 의상, 원본 포즈. 와인색 벨벳 오프숄더·흰 퍼 네크라인·층진 프릴 스커트·흰 퍼 테두리 빨간 토끼 귀와 중앙 크리스마스 장식. 기존 핑크 바니 산타(b36814)와 별도 제작. 카드·마네킹 겸용 1장, 여성 1차 모델 1장, 두 가상 성인 검증 2장 계획. 해당 의상 유료 호출 한도 승인 대기. 호출 0회, 등록·배포 전.

2026-12-02 a4c6e2 카리나 산타걸: Seedream 5.5 4회/출력 4장, 원본 포즈 여성. 카드와 마네킹 동일 WebP. 베이스와 두 착용 결과 육안 비교: 지우 갈색 머리→검정, 모카 상체 구도 변경·앞 흰 세로선 추가, 허리 퍼 추가. 공용 1차 모델 미승인. 개발 마네킹 폴백만 등록. 소매·프릴·귀 장식 확인. .local/karina/review.json(서버 작업본)에 영수증 해시, comparison.jpg 보존. 실청구액 미확인. 프런트 선택·성별·공유제목 검사, 등록기/기존 참조 테스트 9개 통과.

2026-12-02 개발 배포 완료. server a7c53d3 / front 28a0519b. devbox deploy-dev.sh server, front 종료 0. .local/karina/live.py 종료 0: 개발 API·worker 여성 원본포즈 베이스 null, 마네킹 및 www-dev 공개 카드 SHA-256 c04c0f57ea6033d6e4382595d60d44c0d61c5f8281d7df3da090edc25b533beb, 남성 요청 거절. 운영 배포 없음.

2026-12-02 카리나 산타걸 무대 의상 수정(a4c6e2). 의상 디테일 발췌로 전신 카드 제작, 네크라인만 흰 퍼·버건디 세로 절개 V허리·좁은 상완 셔링·2단 프릴·검정 레이스업 롱부츠. 추가 Seedream 4회/4출력; 최초 4회 포함 총 8회. .local/karina-v3/ 영수증 및 review.json, comparison.jpg. 두 가상 성인 착용 검사에서 지우 머리색과 구도 변화로 1차 모델 미승인. 마네킹 사용, 부츠는 카드만 육안 확인. 서버 테스트 9개, 프런트 1개 및 실제 선택 페이로드 상세 5항목 검사 통과. 프런트 기존 선택 문장 유지·v3 카드, 서버 ID 유지. 개발 전용.

2026-12-02 개발 배포 front 5ce84c37, server cc4163e 종료 0. .local/karina-v3/live.py 및 live-front.py 종료 0: API와 worker 마네킹 SHA-256과 공개 v3 카드 일치, 여성 1차 모델 미선택·남성 거절 및 개발 번들의 디테일 지시문 확인.

2026-12-02 카리나 산타걸 생성 지시에 양쪽 어깨 위 노출, 원본·투명 어깨끈 제거 및 위팔 셔링 밴드만 유지 명시. 선택 페이로드 4항목 및 의상 ID 검증 통과. Seedream 추가 호출 0회.
## 2026-12-02 신체 보정 탭 및 가슴 크기 요청 집계
기준 dev 28a0519b. 운영 최종 이벤트(원본, 성공/실패) 2026-11-02 19:53:27~12-02 19:53:27 KST, 고유 요청 1,578건. 보관된 상세 프롬프트 1,507건 모두 검색, 상세 없는 71건 제외. NFKC 정규화와 한영 컵·가슴·크기 표현 등 키워드 매칭 268건, 공백 정규화 후 서로 다른 전문 170개. 원문·사진·계정 식별자는 저장소로 반출하지 않음. .local/body/aggregate.cjs, counts.json에 읽기 전용 집계 및 결과. 최종 이미지 생성 성공/전체(중복 분류 가능): F컵 55/192, 거유 53/193, 가슴 뒤 20자 내 확대 표현 20/35, 축소 표현 3/4, 명시적 영문 A컵 0건. 동일 전문 5회 이상 반복한 군 최고 1/5. 모델 품질·컵 치수·인과효과 검증 아님.
편집기 기존 신체 보정 탭을 열고 A~G컵 선택 시 목표와 체격 대비 크기 표현을 함께 보냄. 원본 유지(0), 다른 신체 비율·포즈 및 옷 가림 유지. 대상 테스트는 편집기 선택과 요청 생성까지이며 유료 생성·배포는 미실행.
검증: node --test 신체 보정·탭 순서 선택 테스트 6/6, git diff --check 종료 0.

2026-12-02 생성 인물 여성에만 신체 보정 탭 노출. 남성 전환 시 체형 값·선택 해제 및 옷 탭 복귀. 성별 전환·선택·요청 및 탭 순서 테스트 5/5. Chrome 390×844에서 여성 신체 보정과 남성 포즈·구도 인접 확인. ~/Pictures/crefans-body-category/comparison.png. 로컬 검증, 미배포.

2026-12-02 개발 프런트 a3543d93 배포, devbox 스모크 실패 0건. 성별 표시·전환 등 선택 테스트 5/5. /tmp/cf-body-dev-live.py 개발 번들 새 문구 있음·운영 번들 없음 각각 종료 0. 운영 배포·유료 생성 미실행.

2026-12-02 여성 신체 보정 E/F/G 요청. 운영 최종 요청 최근 30일(12-02 20:40 KST 기준) 1,580건 중 보관된 상세 1,509건 검색. 거유 또는 E/F/G컵 197건 중 생성 완료 55건, 한영 확대 표현 42건 중 22건, 검색한 일본어 확대 표현 0건. 중복 분류 가능. 원본·결과 6쌍을 육안 대조. 같은 의상/구도에 가까운 두 쌍에서 ‘거유·F컵’, ‘가슴을 더 크게’ 각각 원본 대비 볼륨 변화 관찰. 다른 네 쌍은 의상·자세·구도 등 변화로 독립 평가 곤란. 초상·전문·회원 정보는 저장소에 넣지 않음. E~G만 체격 대비 서술에서 원본 대비 단계별 확대·흉곽 고정·의복 입체감으로 변경. 원본 유지와 A~D, 남성 비노출 유지. 개발 전용, 공급사 신규 생성 미실행.

### 2026-12-03 상점 AI 구독권 이용기간 안내
- 구독 상품 목록에 결제 시점부터 다음 결제 예정 시각 직전까지 사용할 수 있고 잔여 이용권은 이월되지 않는다고 표시한다. 내 구독·해지 예약에는 API의 결제 회차 시각을, 구독 구매 내역에는 해당 주문의 저장된 만료 시각을 한국 시간으로 표시한다. 결제 재시도는 다음 정기결제와 구분한다. 횟수형 구매 내역은 종전 표시를 유지한다.
- 대상은 components/crefans/studio/ShopPage.tsx와 tests/shop-subscription.test.cjs. 기준 origin/prod c4772d3e에서 조회한 운영 공개 상품 API는 구독 3종의 안내가 구매 후 30일이고 구독 판매 기능은 꺼져 있었다. 신규 판매 전환이나 실카드 결제는 이 프론트 변경 범위에 포함되지 않는다.
- 검증: 같은 package-lock의 의존성으로 npm run typecheck 종료 0. 미국 로스앤젤레스 시간대에서 상점 구독·탭·라우트 테스트 9/9 통과. 기존 화면에 새 검사를 적용한 대조군은 구매 전 안내, 구독 상세, 구매 내역 세 항목에서 실패했다. npm run check:docs는 수정 전후 기존 문서 목록·참조 경로 오류로 종료 1. 배포 전.

### 2026-12-03 상점 이용권 구매 유형 구분
- 상점 목록, 개별 상품 확인 모달, 결제창과 구매 완료 화면, 구독 상태, 구매 내역에 '개별 구매'와 '월 구독'을 구분해 표시한다. 개별 상품의 기간은 서버에서 받은 값(현재 운영 상품은 결제 후 365일)을, 월 구독은 결제 회차를 사용한다. 서로 종류가 다른 주문을 합산하지 않고 주문별 잔여 수량과 저장된 한국 시간 만료 시각을 표시한다.
- 미사용분이 있는 만료 주문은 '기간 만료 · 미사용 N장'으로 표시하며 개별 구매 미사용분 환불은 유지한다. 운영 지급은 기존 method 또는 environment 값으로 구분한다. 운영 지급과 그 밖의 무상 지급을 개별 구매로 표시하거나 구매 환불을 제시하지 않는다.
- 근거: lib/crefans/shop-order.ts, types/crefans-shop.ts, components/crefans/studio/ShopPage.tsx, components/service/ShopPayment.tsx. npm run typecheck 통과. TZ=America/Los_Angeles node --test tests/shop-subscription.test.cjs tests/shop-routes.test.cjs tests/shop-ads-tabs.test.cjs 11/11. 변경 전 UI 대조 시 5건 실패. 실결제·배포는 실행하지 않았다.

### 2026-12-03 개별 구매 이용권의 신규 90일 조건 확인
- 상점과 개별 구매 확인창은 서버 상품의 유효기간을 그대로 표시한다. 개별 구매의 새 정책은 최대 90일이며, 현재 365일 판매 상품은 90일로 전환한다. 이미 주문으로 저장된 이용권은 주문의 만료 시각을 표시한다. 월 구독의 이용기간은 별도 결제 회차 기준을 따른다.
- 주문 생성 시 카드·무통장 모두 사용자가 본 상품 버전과 구매조건 버전을 전달한다. 구버전 상품/조건이 거절되면 이전 확인창을 닫고 동의 상태를 초기화한 뒤 목록을 다시 불러온다. 새 조건을 열고 다시 동의한 뒤에만 재주문할 수 있다.
- 검증: components/crefans/studio/ShopPage.tsx 및 tests/shop-subscription.test.cjs. 같은 상품의 새 90일과 기구매 365일 주문, 별도 30일 상품, 구독 회차, 카드·무통장 주문 payload, 조건 변경 두 오류의 재동의를 확인했다. TZ=America/Los_Angeles node --test tests/shop-subscription.test.cjs tests/shop-routes.test.cjs tests/shop-ads-tabs.test.cjs 14/14 통과. 기존 UI 대조군은 변경 조건 2건 실패. npm run typecheck, git diff --check 통과. 운영 결제·데이터 변경·배포 미실행.

2026-12-03 KCP 가입 전환 변경 6ea3f60 반영. 개발 테스트 및 운영 검증 상태는 KCP 전환 기록 참고.

2026-12-03 KCP 가입 전환 변경 6d637626 반영. 개발 테스트 및 운영 검증 상태는 KCP 전환 기록 참고.

2026-12-03 KCP 가입 버튼에서 인증 팝업 한 개를 열고 바로 PASS로 이동. 복귀 시도/상태를 서버와 대조 후 폼에 인증한 실명과 전화번호를 읽기 전용으로 표시. SDK redirectUrl/windowType 공식 안내 https://developers.portone.io/sdk/ko/v2-sdk/identity-verification-request. 기존 인증 공급자 경로 보존.

2026-12-03 KCP 자동 이동 시 최초 HTML 및 SDK 준비 중에는 중간 화면 제목·문구·버튼을 렌더링하지 않음. 세션 만료 시 복구 안내 유지.

2026-12-03 · 비회원 결과 사진 ‘가입하고 이 사진 보관하기’. 가입 링크에서 선택한 결과 한 장만 지정하고 서버는 실가입 트랜잭션에서 cf_guest 소유·생성 완료 사진만 신규 회원 보관함에 편입한다. 사진 확인 불가 시 가입은 계속하며 완료 페이지에서 저장 결과를 구분한다. 기존 전체 게시물 연동 동의는 별도. 격리 MySQL 가입 통합검사 5건 통과(쿠키 없음·타인·재사용 포함). 실사용자 가입/PASS 청구 테스트는 미실행.

2026-12-03 · 비회원 체험 새 글의 여성·남성 기본 첨부를 승인된 흰 스튜디오 정사각형 전신 셀카 2종으로 교체. 같은 파일을 AI 원본으로 사용하고 작성 중 초안 유지. prod content-post-preview 2종 자동 업로드/선택 검사 통과.

2026-12-03 · 공지·FAQ 관리에서 공지만 띠배너 노출을 제어. 게시 여부와 독립, 체크된 공지 중 최근 수정 1건만 피드에 본문까지 공개, 초안은 공지 목록 제외. 마이그레이션은 현재 최신 게시 공지 1건 체크. 격리 MySQL에서 API 등록/수정, 비공개 해제, FAQ 제외, 빈 상태 검증.

2026-12-04 비회원 전체 체험 마감 시 서버가 같은 브라우저의 가입 보상 자격을 기록. 가입 트랜잭션에서 무료 AI 보상 3장 지급, 재가입 계보와 게스트별 중복 방지. 매일 기본 10장과 별도. 전용 모달에서 기존 일일 무료 배너와 가입 버튼 제공.

2026-12-04 비회원 AI 사진 편집 초안을 같은 탭에서 가입한 회원에게 연결. 가입 완료 화면 → 이어서 작성하기. 운영과 동일 코드에서 서버/프론트 tsc 통과, 격리 DB 가입 컨트롤러로 쿠키 없음·다른 브라우저·원본/배경 이전·재사용 거절 및 기존 선택 보관 검증.

2026-12-04 마감 보상 모달을 승인 시안으로 변경. 핑크 이용권 헤더, 검정 혜택 말풍선, 단일 10초 가입하고 이어서 만들기 CTA. 기존 가입 경로 유지. 10초는 요청 카피, 실측 아님. node --test tests/ai-photo-guest-limit-signup.test.cjs 5건 및 tsc --noEmit 통과.

## 2026-12-04 비회원 사진 워터마크 해제 가입 안내
- 운영 기준 6356cf40. GuestWatermark.tsx의 사진 해제 모달은 기존 마감 모달 헤더 스타일과 가입 후 이어서 작성하기 CTA, 워터마크 유지 버튼을 사용. 일반 가입 링크와 기존 회원 귀속 편집 초안 사용. 보상 신청 및 생성 요청 없음. 전체 마감으로 이미 획득한 자격과 영상·프롬프트 모달은 별도.
- Node 22.23.4, node --test --test-name-pattern='guest editor:|member editor:|guest edit survives|server-confirmed closure' tests/ai-photo-{guest-watermark,guest-limit-signup}.test.cjs: 6/6 통과. 전체 파일 실행은 기존 guest request hook 검사에서 대기하여 종료. git diff --check 통과. 모바일 디자인 미리보기 /Users/ethan/.codex/visualizations/2026/12/04/guest-personal-limit/watermark-modal.png. 배포·PASS 실가입은 미실행.

## 2026-12-04 비회원 기본 이용권과 마감 가입 보상
- 전체 생성 한도 옆에 개인 기본 지급 장수 설정 추가. 기본 3장. 서버는 저장된 설정을 개인 잔여량과 신규 마감 제안에 적용하고 제안 금액을 DB에 보존해 가입 지급·알림·편집 재개 문구와 일치시킨다. 0이면 신규 보상 없음. 기존 제안은 3장으로 호환. 운영 미배포. API 배포 시 guest_closure_reward_amount 마이그레이션 선행.
- Node 22.23.4 tsc --noEmit --incremental false 3개 저장소 exit 0. devbox 격리 MySQL에 마이그레이션 적용 후 기본값 3, 잘못된 값·무권한 거절, 7장 지급 설정 및 잔여량, 0으로 변경한 뒤 기존 7장 유지·신규 제안 없음, 동시 가입 청구 1회 지급과 알림 1건 확인(exit 0). 프론트 마감 보상·편집 재개 회귀 2건 통과. 전체 check:docs는 기존 인벤토리와 분리 작업본의 교차 링크 오류로 실패.

### 2026-12-04 개발 전용 짐웨어 93df04
- 여성·원본 포즈. 화이트 롱슬리브 레깅스 세트, 기본 그룹. 2명 모두 헤어 색상·얼굴 보존 미흡, 1차 모델 승인 보류. 서버는 마네킹을 사용. 다리·양말은 착용 검증 원본 구도 밖.
- Seedream 5.5 호출 4건 성공. 청구액 미확인. 원본과 영수증 devbox ~/gym1204/evidence.
- card 021796394341583b0b21285264a6e57d5de0f3c9dff4850b31aa7 SHA256 67297405416d936f40e39b4c2cef56b63bb1d8fc3b3a1dbc9d22de6ac94afc61
- base 021796394412643ec39001cad8ae999c8f17eed1b37944e60119e SHA256 1f61ba62cc09ca90a0b507d1366aa1169a7706913a3a261079d378b5b4b3faf8
- jiwoo 02179639445169199f4740eadd3360aa6250e68d85f7ec7506f77 SHA256 b6157efec305ee5abc4f0fc158823241e1d817b855face209d6aff233a527b28
- moka 02179639445170096d528c8df2143421f3e331d7739c2b1c52338 SHA256 80a606b0133a6c11dd00ca66112ab579ef6ab06c9f062a6120f950a05dfea4b4

- 2026-12-05 짐웨어 93df04 결과의 쿠팡 일반 검색어를 여성 짐웨어 레깅스로 매핑. 의상명 유지. node --test tests/costume-shop-links.test.cjs 개발 코드에서 2/2 통과.

### 2026-12-05 남성 짐웨어 차콜 트레이닝 세트 (개발)
- d8c347 / male / 원본 포즈. 차콜 반팔·검정 쇼츠·흰 크루삭스. 결과 쿠팡 일반 검색은 남성 짐웨어 반팔 반바지 세트.
- Seedream 5.5 유료 4회 성공. 1차 후보 등록 검사 성공. 두 모델의 전신 구도·배경과 의상은 유지됐으나 첫 번째 인물의 가르마·머리색이 베이스와 비슷해져 승인 보류. 마네킹 폴백 사용. 청구액 미확인. 개발 PC ~/gym-m-1205/evidence에 검증 원본 보존.
- card 0217964363303578547934892c4038781a87d514f9a9196badad5 SHA256 2aa2d3d331e14c185e56f0f428a52414c1ec62d9dbf439fd69d4ec4f1a896d86
- base 0217964364283745482bcf7e80bfa8bf500513aca3a704d1bb746 SHA256 46f6c88db5b74ae4f2fb0d8fb2c1f4414c84d0b40532d65218468c94be941f59
- fit-one 0217964364608149953a9193bc3926b190298875f636f3e93408a SHA256 38be43ba857be4cddb3a4d220ba32bc653267d3116f1bed3792679d7593a5572
- fit-two 021796436460813b0b21285264a6e57d5de0f3c9dff48509528d4 SHA256 9fb7639ef7086f23e0b0f10f74c912bf6433703fa277158e1808bf02174a79d8

- 2026-12-05 개발: 금색페인트 카드와 표준 생성 결과 썸네일 추가. 은색 선택 키 유지. 개발 API Seedream 표준 silver/gold 2건 실생성. 얼굴·목·손·팔·노출 다리 도포와 의상 보호 확인, 발 피부는 가려져 미검증. 편집기 피부 선택 테스트 통과.
- 2026-12-05 의상 카테고리와 검색 카드에서 라이선스 확인 중을 마지막으로 정렬. 그룹 내부 기존 순서 유지, 검색 결과 페이지 분할 전에 적용. node --test tests/costume-license-lock.test.cjs 4/4 통과.

- 2026-12-05 일반 모드에 코디 탭 추가. 전체 10·오피스룩 2·럭셔리 3·데일리 4·스포티 1. 기존 일반 의상 요청 경로로 세트 문구와 원래 프레임 유지 지침 전달. 코스튬 ID 없이 프롬프트로 적용하는 일반 모드 세트이며 성별별 코스튬 참조 베이스는 미등록. 개발용 시안 10개 카드 WebP 연결. node --test --test-name-pattern='general coordi' tests/studio-ai-photo.test.cjs 는 1/1 성공(편집기 요청 대역), 유료 실제 합성 품질은 미검증.
- 2026-12-05 코디와 코스어가 WardrobeGrid·SelectField·AiPresetPager를 공용 사용. 코디 전용 2열 CSS 제거. 9개씩 3열, 선택 체크·카드 캡션 통일. node --test 관련 3건 통과(페이지 전환·스타일별 건수·생성 요청·기존 코스어 카드 검사).
- 2026-12-05 일반 모드 코디 탭 전용 아이콘을 기존 옷 아이콘 색감에 맞춰 제작. 분홍 재킷·보라 스커트 투명 PNG 96×96을 24px 공용 부품으로 표시. 코디 편집 테스트 1건 통과.
- 2026-12-05 옷과 코디 교체 확인. 탭 탐색·같은 종류 선택은 그대로, 충돌 시 그대로 두기/코디로 바꾸기/옷으로 바꾸기. 보관함 옷 참조도 포함. 편집기 자동 검사 2건 통과(양방향 취소·교체와 생성 요청).
- 2026-12-05 금색 피부 카드: 기존 가상 여성·남성 은색 카드 각각 참조해 동일 구도·흰 티·스튜디오의 금색 카드 2장 제작(Seedream HTTP 200×2, ~/Pictures/crefans-gold-models/manifest.json). 일반 피부 카드 성별 선택 경로에 연결. skin cards select 테스트 통과. 기존 공개 이미지 URL은 보존.
- 2026-12-05 일반 모드 카테고리 표시 순서를 코디 → 옷으로 변경. 기존 선택 유지. 편집기 순서·필터·선택 통합 테스트 1건 통과.

- 2026-12-05 여성·남성 짐웨어를 일반 모드 코디/스포티로 이동. 기존 생성 참조 ID, 성별, 쿠팡 매핑 유지. 코스어 선택/검색과 카탈로그에서 제외, 모드별 NEW 분리. 편집기 3건·카탈로그/신규/라이선스 11건 통과. 생성 요청은 대역으로 검증. 로컬 tsc는 공유 node_modules의 PortOne/PostHog 패키지 누락으로 전체 검증 미완료.
- 2026-12-05 코디 중분류 스포티를 짐웨어로 명칭 변경. 카탈로그 1건과 편집기 2건 통과.
- 2026-12-05 코디 선택기 5개 항목(전체·오피스룩·럭셔리·데일리·짐웨어)에 전용 SVG 로고를 연결. 공통 SelectField가 목록 및 선택 버튼에 표시. 편집기 회귀 검사 2건 통과.
- 2026-12-05 코디 로고 5개 v2 투명 SVG 및 선택기 이미지 흰 배경 제거. 오피스룩 네이비 재킷, 럭셔리 버건디 클러치, 전체 보라 격자. sharp 렌더 5개 알파 확인.
- 2026-12-05 일반 모드 코디 5개 스타일 로고를 각 의상에 맞춘 가상 성인 여성 실사 컷으로 교체. 투명 WebP 144px, 5개 알파/불투명 픽셀 검사·편집기 테스트 2건 통과.
- 2026-12-05 Seedream 5.5로 코디 실사 룩북 시안 1회 생성. 5개 투명 WebP와 로컬 이미지 교체 미리보기: ~/Pictures/crefans-original-ten/seedream-lookbook-v4/ (manifest.json, preview.png, picker-preview.png). 운영은 v3, 신규 시안은 비교용.
- 2026-12-05 오피스룩 비서 콘셉트 시안: Seedream 1회, 일정표·펜과 타이 블라우스/베스트 착장 육안 확인. 투명 office-secretary.webp와 확대 PNG는 기존 v4 시안 폴더에 저장. 운영 적용 전.
- 2026-12-05 럭셔리 코디 시안: Seedream 1회. 단발·검정 피티드 오프숄더를 400px/32px로 육안 확인. 투명 luxury-bob.webp와 미리보기는 v4 시안 폴더에 저장. 운영 적용 전.
- 2026-12-05 데일리 코디 시안: Seedream 1회, 밝은 회색 오버핏 후드티와 후드 끝을 잡는 포즈. 400px/32px 육안 확인. v4 시안 폴더에 daily-hoodie.webp 및 미리보기 저장. 운영 적용 전.
- 2026-12-05 짐웨어 시안: 기존 gym.webp 참조로 Seedream 1회, 로즈 핑크 운동 상의·팔짱 낀 옆모습 확인. v4 시안 폴더에 투명 gym-pink.webp 및 미리보기 저장. 운영 적용 전.
- 2026-12-05 짐웨어 전신 시안: Seedream 1회, 기존 핑크 모델 참조. 나이키 스타일 크롭 러닝 톱·블랙 쇼츠·흰 운동화, 양발 포함 전신 확인. Vision 누끼 및 정사각 썸네일 제작, v4 폴더 gym-pink-run.webp. 운영 적용 전.
- 2026-12-05 오피스룩 수정 시안: Seedream 1회, 턱선 똑단발·하늘색 셔츠 단독 상반신 육안 확인. 투명 office-sky-bob.webp 및 미리보기는 v4 시안 폴더. 운영 적용 전.
- 2026-12-05 코디 5종 시안의 가상 모델 설정을 만 20세로 통일. Seedream 응답 200×5, 각 프롬프트 나이 및 5종 의상·짐웨어 양발 육안 확인. v4/age20/에 투명 WebP, preview.png, manifest.json 저장. 운영 적용 전.
- 2026-12-05 럭셔리 변형: age20/luxury.png를 참조해 Seedream 1회. 검정 오프숄더의 U형 등 파임·양어깨가 보이는 후면 구도 육안 확인. age20/luxury-back.webp와 확대 PNG 저장. 운영 적용 전.
- 2026-12-05 오피스룩 하늘색 셔츠를 가슴선·허리선을 따른 여성 슬림핏으로 수정. Seedream 1회, 투명 썸네일과 최신 5종 합본 age20/preview-office-fitted.png 확인. 운영 반영 전.
- 2026-12-05 오피스룩 F컵 목표 Seedream 2개 시안 비교. 하늘색 셔츠와 단발을 유지한 사선 컷 age20/office-curve.webp 선택. 이미지상 컵 실측은 불가하며 운영 반영 전.
- 2026-12-05 오피스룩 여름 소재 변형: office-curve 참조 Seedream 1회, 어깨와 소매에 피부 톤이 은은하게 비치는 시안 확인. age20/office-voile.webp와 확대 PNG 저장. 운영 적용 전.
- 2026-12-05 오피스룩 하의를 차콜 펜슬 스커트로 교체한 시안 제작. Seedream 1회, 무릎 위 치맛단과 기존 하늘색 셔츠 확인. age20/office-pencil-skirt.webp 및 미리보기 저장. 운영 적용 전.
- 2026-12-05 오피스룩 로고용 허리 밀착 셔츠·짧은 차콜 스커트 시안. Seedream 1회, 치맛단 바로 아래 구도 확인. age20/office-mini-tucked.webp 및 48×28 축소본 저장. 운영 반영 전.
- 2026-12-05 선택기 v4에 최신 만 20세 모델 5종 연결. 오피스=office-mini-tucked, 럭셔리=luxury-back, 데일리=후드, 짐웨어=전신. 개발 릴리스, 관련 테스트 2건 통과.
- 2026-12-05 개발: 오피스룩만 기존 모델의 머리~셔츠 허리선으로 크롭, 투명 192×192 WebP v5 연결. 다른 카테고리는 v4 유지.
- 2026-12-05 개발: 짐웨어 코디 선택기 로고를 검정 크롭 톱·블랙 스플릿 쇼츠 전신 컷(v5)으로 교체. Seedream 1회, 여성 모델의 머리·양발과 밝은 반사 디테일을 육안 확인.
- 2026-12-05 짐웨어 썸네일만 기존 러닝 모델의 머리~허리 상체로 크롭. 투명 192px WebP v6.

- 2026-12-05 일반 모드 코디 노출 개편 제안(계획만). 확인 기준 ef4fec13, lib/crefans/ai-photo-coordi.ts의 일반 10종과 성별 짐웨어 2종. 여성 첫 화면은 기존 차콜 셔링 미니·체리 벨벳·테라코타 홀터·아쿠아 크롭 셔츠·화이트 롱슬리브 레깅스 5종 + 신규 시어 셔츠 미니·백리스 블랙 드레스·블랙 러닝 쇼츠·리본 발레코어 4종 = 9장. 남성 차콜 트레이닝 세트 별도 유지. 세이지 오프듀티·샌드 유틸리티·블랙 랩·코발트 트랙·모노 타이·파우더 리본은 미노출 후보. 전체/스타일 탐색에서 공통 제외, 기존 요청·보관 결과의 ID 유지. 외부 근거(확인 2026-12-05): https://partnerlounge.kakaostyle.com/trend/trend-2026-december , https://partnerlounge.kakaostyle.com/press/1358 , https://www.musinsa.com/snap/1377074857132195142 . 신규 3종은 승인된 카테고리 이미지와 실제 세트 일치부터 검증. 같은 위치에서 교대 비교하며 카드 노출 세션 대비 생성 시작 및 완료/저장 확인. 크레팬스 실측 전이며 생성·서비스 변경·배포 없음.
- 2026-12-05 일반 모드 진입 시 chooseTab으로 코디 패널을 열도록 변경. 일반 모드 내 다른 탭 선택 유지. 기준 ef4fec13. node --test --test-force-exit --test-name-pattern=coordi tests/studio-ai-photo.test.cjs 3/3 통과. 전체 121건의 실패 목록은 변경 전후 동일(42건). 로컬 검증.
- 2026-12-05 신규 코디 4종 비교 시안: Seedream 5.5 1회로 시어 셔츠 미니·백리스 블랙 드레스·블랙 러닝 쇼츠·리본 발레코어 전신 착장을 생성하고 4종 구도 육안 확인. ~/Pictures/crefans-original-ten/coordi-four-draft/lookbook.png 및 .png.json 영수증. 기존 미노출 대상 결정은 사용자 검토 후 진행.
- 2026-12-05 코디 2차 가안 4종. 기존 lookbook.png를 참조로 Seedream 5.5 1회 생성. 차콜 베스트 수트·버건디 새틴 슬립·그린 테니스·아이보리 원숄더 데님 전신과 신발 육안 확인. ~/Pictures/crefans-original-ten/coordi-four-draft/lookbook-02.png 및 영수증. 시안 단계.
- 2026-12-05 코디 3차 가안. Seedream 5.5 1회, lookbook-02 참조. 핑크 트위드·네이비 홀터 점프수트·라벤더 요가·스웨이드 미니 4개 전신 착장 확인. ~/Pictures/crefans-original-ten/coordi-four-draft/lookbook-03.png 및 .png.json. 시안 단계.
- 2026-12-05 추가 코디 12종에 앞서 공통 모델 후보만 제작. Seedream 5.5 1회, 20세 설정 가상 여성, 검정 똑단발과 도우인 메이크업 정면 컷 육안 확인. ~/Pictures/crefans-original-ten/coordi-four-draft/model-bob-douyin-01.png 및 생성 영수증. 모델 검토 대기.
- 2026-12-05 모델 2안: 참고 사진에서 보이는 밝은 표정을 텍스트로 반영. Seedream 5.5 1회, 실사 참조 업로드 없이 생성. 검정 단발·둥근 볼·눈웃음 확인. ~/Pictures/crefans-original-ten/coordi-four-draft/model-bob-douyin-02.png. 모델 선택 대기.
- 2026-12-05 승인된 가상 모델 2안으로 코디 24종 추가(스타일별 6종, ID 11~34). Seedream 5.5로 6착장씩 4회 생성, 4장 육안 확인 후 개별 WebP 제작. 원본 및 영수증 ~/Pictures/crefans-original-ten/coordi-four-draft/final-six-{0..3}.png(.json). 기존 항목 ID 및 노출 유지. 운영 후보 검사 node --test --test-force-exit --test-name-pattern=coordi tests/studio-ai-photo.test.cjs 3/3.
- 2026-12-05 코디 썸네일 얼굴 잘림: 운영 390px에서 112×144 카드에 가로형 825×480 원본이 중앙 확대되어 얼굴이 잘림을 재현. ID 11~34 원본 시트에서 전신을 다시 추출해 540×720 세로 WebP 24개 생성·크기 확인. 파일 경로 버전 변경, 코디 그리드만 상단 정렬. 코디 테스트 3/3.
- 2026-12-05 화이트 튜브톱 셋업을 일반 모드 코디 럭셔리에 배치. 기존 생성 참조 c09d74, 카탈로그 구매 링크 유지. 코스어 목록·검색 제외. 카탈로그 단일 노출, 일반 모드 룩북 포즈와 기존 의상 ID 동시 전달 등 관련 테스트 5/5.
- 2026-12-05 일반 모드 오른쪽에 기존 소형 NEW 배지 고정. 선택 전후 렌더 검사 1/1 통과. 운영 기준 da1bb0c1 조사: 신규 코디 24종 원장 등록 0건, 상위 배지는 코디 출시일·이관 코스튬 기록 기준. 동기화해도 카탈로그 그룹 outfit으로 기록. 스타일 선택기 옵션에 badge가 없음. 12/5 17시 기준 상위 true, 하위 4종 false 확인. 코디 배지 로직은 조사만 진행.
- 2026-12-05 코디 그룹 분리: 카탈로그 및 등록 동기화에 coordi/고정 ID 적용. 37종 최초 등록일 보존(초기 코디 개설일, 추가 24종 등록 커밋 시각, 이관 3종 원장). 옷 중복 0, 네 스타일 및 상위 NEW 7일 판정, 공유 이미지 37/37, 동기화 --check 729건, 카탈로그·NEW 테스트 7건 및 선택·생성 요청 4건 통과. 개발 브랜치 반영.

### 2026-12-05 개발 헤어 탭
- 원본 유지+8가지 스타일, 염색 독립 3색. 같은 가상 모델로 Seedream 5.5 시트 1장 제작 후 8개 카드와 원본 아이콘 분리. X 다운로드 원본 외부 전송 없음. 공개 카탈로그 737건 원장 및 에셋 검사, 두 모드 스타일·색상 독립 초기화와 편집 요청 테스트 통과. 개발 전용.
- 2026-12-05 헤어 원본 유지 카드에 투명 배경 되돌림 SVG를 연결. 카테고리와 스타일 사진은 기존 에셋 사용. 원본 선택·스타일/색상 테스트 2/2 통과.
- 2026-12-05 헤어 탭·원본 유지에 같은 단발 실루엣 아이콘을 연결. 머리/가발 별도 선택기, 기존 스타일 8종과 같은 모양의 가발 8종, 가발 착용 프롬프트와 색상 조합 적용. 양 모드 선택·교체·생성 요청, 카탈로그 관련 테스트 3/3. 개발 전용.
- 2026-12-06 헤어 가발 하위 분류·8종 제거. 단발 아이콘, 머리 8종·염색 유지. 이전 가입 초안 복원 시 폐기된 가발 지시 제외. 관련 UI·카탈로그 검사 3/3, 원장 737건 확인. 개발 전용.
- 2026-12-06 헤어 염색을 실제 색상칩 8종으로 확장. 모바일 4열 2행, 원래 색 복원 별도 제공. 기존 저장된 3색 프롬프트 호환. 양 모드 스타일/염색 선택·초기화 테스트 통과. 개발 전용.
- 2026-12-06 헤어 컬러 첫 칸 원본 유지, 다음 페이지 탈색 1·2·3회 및 백발 색상칩. 공용 좌우 버튼 및 스와이프 적용. 코스어·일반 모드 스타일과 컬러 독립 초기화 및 백발 생성요청 단위 검사 통과. 개발 전용.
- 2026-12-06 일반 코디 방식으로 블랙 시어 랩 셋업(coordi-35) 럭셔리 등록. 기존 제작 이미지는 카드에만 사용, 생성 요청은 의상 설명만 전송. 개발 원장 738건, 카탈로그와 에디터 요청 테스트 2건 통과. 추가 유료 호출 0건.
- 2026-12-06 블랙 시어 랩 셋업 카드 개편. 인접 시어 셔츠 미니의 모델·베이지 벽·회색 바닥·전신 프레임을 참조해 제작한 540×720 WebP로 교체. 팔·허리 비침과 불투명 크롭 이너를 생성 문구에 명시. 카탈로그 및 생성 요청 회귀 검사 2/2. 개발 배포.
- 2026-12-06 모바일 코디 카드 전신 확대. 767px 이하에서 공통 Dialog로 전체 이미지와 적용·선택 해제 버튼 제공, 닫기는 선택 보존. 데스크톱 선택 및 요청 회귀 검사 2건 통과. 개발 배포.
- 2026-12-06 일반 모드 코디 카드에 지원 성별(기존 선택 가능 판정)과 개별 코디 등록 후 7일 미만 NEW 배지를 공통 의상 배지로 표시. 코디 카탈로그 키 공유. 원장 검사·선택 및 카탈로그 회귀 검사 3건 통과. 개발 전용.
- 2026-12-06 모바일 확대 모달을 WardrobeGrid로 통합. 코디 및 AI 사진 편집기 코스프레에만 활성화. 랜딩 호출부는 기본 직접 선택 사용. PC 선택 경로 회귀 검사 2건 통과. 개발 전용.
- 2026-12-06 편집기 코디·코스프레 카드 오른쪽 위에 독립 확대 버튼(16px 아이콘)을 추가. 선택 체크는 그 아래로 이동. 랜딩은 기존 카드 마크업 그대로. 기존 적용 흐름 테스트 2건 통과. 개발 전용.

- 2026-12-06 개발 전용: 명조 게임 작품 분류와 음파 아이콘 추가. 의상 0벌, 시드림 호출 0회. 개발 원장 검사 통과.

### 2026-12-06 명조 장리 개발 의상
- ID c412fe, 작품 wuthering-waves, 여성, 원본 포즈. GameWith 2025 독자투표 1위(1,245표): https://gamewith.jp/wutheringwaves/534360 .
- 신규 카드와 마네킹 1장, 1차 후보 1장, 지우·모카 검증 2장. 사용 4/4회. 옷과 머리장식은 재현. 지우는 원본 대비 얼굴 비중·구도 변화가 커 후보 매핑 보류. 여성 마네킹 경로만 사용, 남성 거부, 라이선스 상태 변경 없음. 입력 6장·저해상도 출력 4장 기준 공개가 $0.128, 실결제 미확인.
- 영수증·대조표: ~/Pictures/crefans-costume-drafts/wuwa-changli ; 컴파일된 개발 서버에서 ID·분류·마네킹 디코드·남성 거부·미승인 베이스 폴백 확인. 프런트 원장 739개 검사 통과.
- card 1024x1536 inputs=0 sha256=ae0d37f43f1fe6a95c1eb6ab46bf137a7dd9e0474f56e8acdb93785688396547
- base 1024x1536 inputs=2 sha256=a67dd7723e9a9742c891ddc4c806081d125536884ad2eac01a74d995a2372caa
- jiwoo 1024x1280 inputs=2 sha256=2c9b5123c50b3d6e3fceedf2668c4525cbdfd0ae7a746c90d678f0344cbc4981
- moka 1024x1280 inputs=2 sha256=d55e6c7bf295c5a0219cc861ab6f6668e88ee4cf6e2416c91724e1cf53157728

- 2026-12-06 명조 의상 참조 재검토. 최초 카드는 캐릭터 원화 입력 없이 텍스트로 생성했으며 장리 두 번째 착용본에서 머리 장식·분리 소매 유실을 확인. 기존 배치의 신규 호출 스케줄러 2개를 일시 정지했다. 이미 요청된 호출은 완료될 수 있음. 장리 공식 쇼케이스 https://www.youtube.com/watch?v=jYjxjy1l6Co 확인. 동일 기본복의 정면·후면·상체 참조 확보 및 사용 범위 확인 후 장리 1벌부터 재검토. 이번 단계 배포 없음.
- 2026-12-06 장리 참조 사용 범위 재확인. 쿠로게임즈 공개 가이드 I.3(https://wutheringwaves.kurogames.com/p/en/produce.html)은 소프트웨어·상업 작품을 적용 대상에서 제외한다. 기존 의상 작업 폴더에서 별도 허락이 확인된 장리 기본복 앞·뒤 자료를 찾지 못했다. 공식 쇼케이스는 시각 대조용. 다음 단계는 권한 있는 장리 기본복 참조 확보 후 Seedream 마네킹 1장 및 육안 비교. 이번 확인 중 신규 요청·배포 0건. ps 확인 배치 두 개 정지 상태.
- 2026-12-06 로컬 장리 원화 상반신/기존 카드/두 번째 착용 3열 비교를 제작·육안 확인. 기준은 옆머리 금속 매듭과 검은 리본, 검정 목장식과 얇은 교차 끈, 흰 몸판 재단선, 어깨 아래 검정·주홍 분리 소매. 카드의 중앙 왕관 및 착용본 붉은 리본·홀터넥은 불일치. 원화에서 보이지 않는 뒷면·하의 보류. 비교 파일 ~/Pictures/crefans-costume-drafts/wuwa-full/changli/detail-check.png. 추가 유료 생성·배포 없음.
- 2026-12-06 장리 기본복 검수 기준 추가. 흰 몸판의 가슴 바로 아래 중앙에 있는 작은 컷아웃의 위치·모양·크기를 원화와 대조한다. 마네킹과 두 착용본에서 트임이 천으로 막히거나 금속 장식으로 대체되면 승인 보류.
- 2026-12-06 장리만 재생성. 사용자 제공 전신 원화 1장으로 Seedream 1024×1536 마네킹 호출 1회, 종료 1. HTTP 400 OutputImageSensitiveContentDetected.PolicyViolation, 공급사 사유는 출력 저작권 제한 가능성. 출력 0장, 매핑·배포 없음. 근거 ~/Pictures/crefans-costume-drafts/wuwa-full/changli/supplied/generate.log.

- 2026-12-06 장리 참조 자료 용도 명시. 크레팬스 내부 개발·품질 검증용. 장리 기본 의상의 디테일을 비교하는 참조 자료이며, 운영 배포 및 상업적 이용 승인은 별도 확인이 필요합니다.
- 2026-12-06 장리 원화 1장, 기존 지시에 내부 개발·품질 검증 용도 추가, Seedream 1024×1536 재요청 1회. HTTP 400 출력 저작권 제한 가능성, 생성 파일 0개, 배포 없음. 증거 ~/Pictures/crefans-costume-drafts/wuwa-full/changli/supplied/dev-qa-aemvjg5o/{prompt.txt,generate.log}.
- 2026-12-06 장리 ImageGen 마네킹 1장 생성. 삼각 트임·측면 머리 매듭·분리 소매 확인. 원화 대비 대칭 소매·꽃무늬 차이. 자체 카드+가상 성인 Seedream 1차 모델 1회 호출 HTTP 400 출력 저작권 제한 가능성. 두 얼굴 평가·배포 보류. 근거 ~/Pictures/crefans-costume-drafts/wuwa-full/changli/imagegen-trial/.
- 2026-12-06 장리 개발 시안 card-v2.png, 전신 원화와 기존 마네킹으로 ImageGen 편집 1회. 화면 오른쪽 어깨 문양·같은 팔의 불꽃, 삼각 트임 속 문양, 검은 옷단의 술 위치를 육안 대조. 아래 매듭 형태·고리 배치 차이 남아 승인 보류. Seedream 호출·배포 없음. 위치 ~/Pictures/crefans-costume-drafts/wuwa-full/changli/imagegen-trial/card-v2.png.

- 2026-12-06 장리 card-v2 사용자 승인. 개발 여성 원본 포즈 1차 모델 Seedream 1024×1280 1회 요청. 서비스 제작 성인 원본 + 승인 마네킹. base-v2.log HTTP 400 OutputImageSensitiveContentDetected.PolicyViolation, 출력 없음. 1차 모델 및 두 얼굴 검수·매핑 보류.

- 2026-12-06 명조 개발용 마네킹 58벌. 장리 승인본 동일 바이트 재사용, 57개 캐릭터별 원화로 ImageGen 개별 제작. ~/Pictures/crefans-costume-drafts/wuwa-full/imagegen-mannequins/ 의 build-sheets.cjs 실행 결과 58 unique decoded PNGs, roster slug 전수 일치. manifest.json에 PNG별 치수·SHA-256, compare-1~6.jpg 육안 대조. 참조 미노출 하의/신발은 추정, 연무 모자 등 누락 가능. 모델 매핑 및 배포 범위 밖. Seedream 추가 호출 0.
- 2026-12-06 foreverhan 명조 블로그 6속성 목록과 2212 전체 가이드 조사. 매핑 58종 중 개별 글 37, 122개 이미지 후보 및 마네킹 37종 육안 검토. 단독 전신 9·장면/부분 28·글 미확인 21. 비교표 및 전체 판정 ~/Pictures/crefans-costume-drafts/wuwa-full/blog-audit/검수결과.md, full-nine.jpg. 재생성·배포 없음.
- 2026-12-06 명조 58벌 개발 배포 대상. ImageGen 승인 장리 및 신규 57개 마네킹으로 카드·서버 WebP 일치. verify-dev-mannequins.cjs 58/58, 프런트 카탈로그 테스트 2/2, 서버 빌드 및 라이선스 테스트 1/1. 구 마네킹 기반의 미배포 착용 모델은 제외. 작품 라이선스 확인 중. 원화 차이는 blog-audit/검수결과.md 참조.
