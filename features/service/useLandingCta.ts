'use client';
import {captureEvent,type LandingCtaPlace} from '@/lib/analytics/posthog';
import type {AiPhotoKind} from '@/types/crefans-studio-management';
// 2026-11-20 이탈 분석(랜딩 37개 중 24개가 체험으로 넘어가지 않음): PostHog masks click text, so the landing CTAs could not be told
// apart. Each fixed CTA reports its place only (no text, URL or ids); no-op without NEXT_PUBLIC_POSTHOG_KEY.
export function trackLandingCta(place:LandingCtaPlace){captureEvent('landing_cta_clicked',{place});}
// 2026-11-27 이탈 분석 수정안 5: 랜딩에서 체험 버튼을 누르지 않은 29/54세션은 마스킹 때문에 무엇을 눌렀는지 알 수 없었다.
// 프리셋 탐색기의 탭 전환과 카드 선택을 고정 이벤트로 남긴다. 속성은 카탈로그 분류 키(kind)뿐이며 문구·프리셋 이름·ID는 보내지 않는다.
export function trackLandingBrowse(name:'landing_tab_changed'|'landing_preset_clicked',kind:AiPhotoKind){captureEvent(name,{kind});}
