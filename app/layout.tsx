import {VideoJobNotice} from '@/components/crefans/VideoJobNotice';
import type { Metadata, Viewport } from "next";
import PresentationProviders from "@/components/providers/PresentationProviders";
import StyledComponentsRegistry from "@/lib/AntdRegistry";
import ApplicationProviders from "@/components/providers/ApplicationProviders";
import { Suspense } from "react";
import Script from "next/script";
import { DelayedSpinner } from "@/components/ui/DelayedSpinner";
import "antd/dist/reset.css";
import "./globals.css";
import { X_PIXEL_BASE_CODE } from "@/lib/analytics/x-pixel";
import { OPENAI_PIXEL_BASE_CODE } from "@/lib/analytics/openai-pixel";
import { DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo/site";

// Site-wide search and share defaults (lib/seo/site.ts); public service pages refine them, private ones opt out.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SITE_KEYWORDS,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "ko_KR", url: "/", title: SITE_TITLE, description: SITE_DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
  // 2026-12-06 user request: AdSense site ownership check only. No ad script is loaded, so members see no ads (사용자 "회원가입한 모든 사람에게는 광고가 있으면 안된다 당분간").
  other: { "google-adsense-account": "ca-pub-4580847561680200" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <script id="devtools-shortcuts" dangerouslySetInnerHTML={{__html: `
          window.addEventListener('keydown', function (event) {
            const plainF12 = event.key === 'F12' && !event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey;
            const mac = navigator.platform.startsWith('Mac');
            const panelKey = ['KeyI', 'KeyJ', 'KeyC'].includes(event.code);
            const panelShortcut = mac
              ? event.metaKey && event.altKey && !event.ctrlKey && !event.shiftKey
              : event.ctrlKey && event.shiftKey && !event.metaKey && !event.altKey;
            const macInspect = mac && event.metaKey && event.shiftKey && !event.ctrlKey && !event.altKey && event.code === 'KeyC';
            if (plainF12 || (panelKey && panelShortcut) || macInspect) {
              event.preventDefault();
            }
          }, true);
        `}} />
        {/* Google Tag Manager - 프로덕션 환경에서만 로드 */}
        {process.env.NEXT_PUBLIC_APP_ENV === "prod" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-TJT3DRTV');
              `,
            }}
          />
        )}

        {/* Google Analytics - 프로덕션 환경에서만 로드 */}
        {process.env.NEXT_PUBLIC_APP_ENV === "prod" && (
          <>
            <script
              async
              src="https://www.googletagmanager.com/gtag/js?id=G-C03XMCFWTM"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-C03XMCFWTM');
                `,
              }}
            />
          </>
        )}
        {/* X conversion tracking base code (pixel rjls2), 2026-11-21 사용자 요청. 운영 빌드에는 NEXT_PUBLIC_APP_ENV 가 없어 조건 없이 모든 페이지에 로드.
            2026-11-23: 결제·카드등록 복귀 쿼리가 주소에 있으면 uwt.js 로드를 미룬다 (lib/analytics/x-pixel.ts) */}
        {(
          <Script id="x-pixel" strategy="afterInteractive">
            {X_PIXEL_BASE_CODE}
          </Script>
        )}
        {/* OpenAI Ads measurement pixel (2026-12-11). Empty until OPENAI_PIXEL_ID is set (lib/analytics/openai-pixel.ts). */}
        {OPENAI_PIXEL_BASE_CODE && (
          <Script id="openai-pixel" strategy="afterInteractive">
            {OPENAI_PIXEL_BASE_CODE}
          </Script>
        )}
      </head>
      <body>
        {/* Google Tag Manager (noscript) - 프로덕션 환경에서만 표시 */}
        {process.env.NEXT_PUBLIC_APP_ENV === "prod" && (
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-TJT3DRTV"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <StyledComponentsRegistry>
          <PresentationProviders>
              <ApplicationProviders><VideoJobNotice/>
                <Suspense fallback={<DelayedSpinner />}>{children}</Suspense>
              </ApplicationProviders>
            </PresentationProviders>
        </StyledComponentsRegistry>

        {/* Beusable RUM - 프로덕션 환경에서만 로드 */}
        {process.env.NEXT_PUBLIC_APP_ENV === "prod" && (
          <script
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w, d, a){
                    w.__beusablerumclient__ = {
                        load : function(src){
                            var b = d.createElement("script");
                            b.src = src; b.async=true; b.type = "text/javascript";
                            d.getElementsByTagName("head")[0].appendChild(b);
                        }
                    };w.__beusablerumclient__.load(a + "?url=" + encodeURIComponent(d.URL));
                })(window, document, "//rum.beusable.net/load/b250905e064716u981");
              `,
            }}
          />
        )}
      </body>
    </html>
  );
}
