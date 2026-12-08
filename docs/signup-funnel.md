# 회원가입 이탈 분석

2026-11-28. 구현 기준: `components/crefans/AccountPages.tsx`, `lib/analytics/signup-funnel.ts`, 기존 `components/service/ServiceRouter.tsx`와 `features/service/useServiceModel.ts`. 현재 상태/검증은 PROGRESS.md. 운영 반영 전에는 새 이벤트 데이터가 없다. 과거 자료로 새 단계별 원인을 소급해서 확정하지 않는다.

## 수집 계약

기존 `signup_view`는 가입 화면이 실제 표시될 때, `signup_completed`는 가입 API 성공 때 기록한다. 완료 화면 방문을 가입 성공으로 세지 않는다. 신규 이벤트는 live 모델에서만 전송하고 기존 PostHog 키/서비스 경로 제한을 따른다. 서비스 장애나 분석 전송 오류가 가입을 막지 않는다.

| 이벤트 | 발생 | 허용 속성 |
| --- | --- | --- |
| signup_step_viewed | 연락처→계정→약관 진입, 뒤로 가기도 기록 | signup_step: contact/account/agreements |
| signup_gate_observed | 해당 화면에서 진행을 막는 조건 조합 관측 | signup_step, blockers(고정 코드 배열) |
| signup_operation_started | 이메일 전송/확인·본인인증·가입 실제 요청 직전 | operation |
| signup_operation_succeeded | 요청의 성공 응답 | operation, duration_bucket |
| signup_operation_failed | 실패 응답/예외 | operation, duration_bucket, reason(고정 범주) |

모든 신규 이벤트에 `flow_version=signup_v1`. operation은 email_send/email_verify/identity_verify/create_account. 시간은 under_1s/1_5s/5_15s/over_15s 구간. 임의 오류코드/메시지는 보내지 않고 rate_limited/invite_required/account_exists/verification_rejected/popup_blocked/identity_incomplete/identity_failed/request_failed/transport_or_unexpected로 제한한다. 본인인증은 2026-12-08부터 POPUP_BLOCKED→popup_blocked, IDENTITY_INCOMPLETE→identity_incomplete(팝업 닫힘·시간 초과·시작 불가), IDENTITY_FAILED·IDENTITY_PROVIDER_UNAVAILABLE→identity_failed로 구분한다(인증 흐름 자체는 바꾸지 않음). 알려지지 않은 오류는 request_failed로 모으며 서버 로그와 별도 조사한다. 오류코드 목록을 늘릴 때도 고정 허용값만 추가한다.

blockers는 이메일/전화 미확인, 비밀번호 최소 길이 미충족/확인 불일치, 닉네임 미입력, 정책 준비 안 됨, 필수 약관/개인정보 동의 누락, 본인인증/연령 확인/추천인 고지 누락이다. **입력값·길이·이메일 도메인·실제 오류 원문은 보내지 않는다.** 빈 blockers는 당시 단계 진행 가능을 뜻하며 약관 동의 단계만 준비됐다고 전체 가입 성공을 뜻하지 않는다. 조건 조합은 마운트당 한 번만 기록하므로 키 입력 빈도나 체류시간으로 해석하지 않는다. StrictMode의 동일 단계 중복 효과는 억제하고 뒤로 가기/재진입은 유지한다.

전화 인증은 기존 비동기 확인을 바꾸지 않는다. 연락처 단계의 phone_unverified 해제 여부는 알 수 있지만 SMS 전송·확인별 실패 사유는 이번 범위에 없다. PASS 취소/앱 이동은 실패 원인으로 단정하지 않는다. 공급사에서 돌아오지 않은 요청은 started만 있을 수 있다.

## 분석 화면 구성

권장 대시보드 이름: `가입 방문 → 가입 완료 / signup_v1`. 운영 데이터 연결 뒤 아래 항목을 만든다. 이 문서는 대시보드를 외부 계정에 생성했다는 증거가 아니다.

1. 핵심 퍼널: signup_view → signup_step_viewed(account) → signup_step_viewed(agreements) → signup_operation_started(create_account) → signup_completed. 순서형, 동일 익명 distinct_id 기준. 권장 관찰창 24시간(분석 기준이며 가입 정책이 아님), 빠른 문제 탐지는 별도 30분 창으로 비교. 이미 가입한 회원의 완료 화면 방문은 첫 단계가 아니다.
2. 이메일 인증 퍼널: email_send 시작→성공→email_verify 성공→account 진입. 이메일 공급사 지연, 코드 실패/재시도 횟수를 별도 집계.
3. 최종 실패: create_account 시작 대비 성공/실패 건수와 reason별 추이. 요청 건수와 방문자 수를 분리한다. 재시도 후 성공한 사람을 영구 이탈자로 세지 않는다.
4. 미완료 코호트: signup_view가 있고 그 뒤 관찰창 안에 signup_completed가 없는 익명 방문자. 아직 24시간이 지나지 않은 방문자는 `관찰 중`; 확정 미완료 집계에서 제외한다. 마지막 단계 및 마지막 blockers를 함께 표시하되 이것을 사용자의 심리적 이탈 이유라고 단정하지 않는다.
5. 운영 분류: 가입 요청 전 중단 / 가입 실패 후 미완료 / 인증 요청 후 미응답 / 뒤늦은 완료. 운영체제·브라우저·기기 유형·일자별로 비교. URL 쿼리·referral 코드·next 원문·개인정보로 분해하지 않는다.
6. 체류 시간: step_viewed 간 경과와 operation 시간 구간. 마지막 이벤트 이후의 시간은 측정 불가. 탭 닫기 이벤트는 신뢰 가능한 완료/이탈 판정 근거로 쓰지 않는다.

PostHog에서 첫 방문 집계 기간에 관찰창을 더해 조회하고 첫 단계 시간만 대상 기간으로 필터한다. 최근 불완전 기간은 숨긴다. 예: 11/28 방문의 24시간 전환율은 11/29 동시각 이후에 판단. 같은 사람이 다른 브라우저/쿠키 차단/쿠키 삭제/다른 기기에서 완료하면 연결할 수 없다. 광고 차단·네트워크 실패로 이벤트가 누락될 수 있으므로 전체 서버 가입 수와 일별 차이를 점검한다. 분석 데이터로 개별 미가입자의 신원이나 연락처를 알아내는 기능은 제공하지 않는다.

## 개인정보·녹화

가입 경로는 기존 `replayAllowed` 제외를 유지한다. 가입 입력/본인인증 화면을 녹화하기 위해 허용 목록을 확장하지 않는다. 새 identify·개인 식별자·추가 저장소·장기 방문 ID를 만들지 않고 기존 익명 쿠키/세션 체계를 사용한다. 실제 고객 이벤트 전송은 기존 개인정보 처리방침·설정 범위에서만 시행한다. 이번 변경은 신규 외부 서비스·수신자·개인정보 원문 수집을 추가하지 않는다.

## 검증 및 운영 확인

`node --test tests/signup-funnel.test.cjs tests/signup-autologin.test.cjs`: 허용 속성, 실패/재시도, 분석 오류 시 가입 보존, 대역 제외, 임의 입력 배제. `node --test --test-name-pattern='signup|PASS|email' tests/crefans-account.test.cjs`: 실제 컴포넌트 단계와 API 오류, 전송된 값의 개인정보 부재. `npm run typecheck`. 분석 이벤트 자체를 테스트에 수집하고 임의 이메일/오류문을 넣어도 출력에 남지 않는 대조 검사를 포함한다.

운영 활성화 후 별도의 합성 QA 계정으로 단계별 이벤트와 가입 완료를 PostHog 실제 수신 화면에서 대조해야 한다. 현재 로컬 대역 검사는 실제 PostHog 수신·전환율·이탈 원인을 증명하지 않는다. 외부 대시보드 생성, 실제 가입/공급사 인증, 과거 이탈 분석은 별도 확인 항목이다.

## 근거 (2026-11-28 확인)

- [PostHog Funnels](https://posthog.com/docs/product-analytics/funnels): 전환 관찰창, 불완전 기간 제외, 단계와 분해. 적용 판단: 완료되지 않은 최신 방문은 이탈로 즉시 확정하지 않는다.
- [PostHog Paths](https://posthog.com/docs/product-analytics/paths): 경로 전환 수와 퍼널의 고유 방문자 수는 다름. 적용 판단: 탐색 경로를 전환율 분모로 혼용하지 않는다.
- [PostHog Replay privacy](https://posthog.com/docs/session-replay/privacy): 입력 마스킹·차단. 적용 판단: 가입 녹화 제외 유지, 의미 있는 고정 코드만 추가.

24시간/30분 관찰창은 서비스 운영 정책이 아닌 초기 분석 권장값이다. 샘플 규모와 실제 가입 지연 분포를 확인한 후 조정한다.
