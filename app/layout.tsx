// Version: 1.0.1 - Triggering Vercel deployment update
import type { Metadata } from 'next'
import { Inter, Noto_Sans_KR } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _notoSansKR = Noto_Sans_KR({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800', '900'], variable: '--font-noto-sans-kr' })

export const metadata: Metadata = {
  title: 'Joy Studio | 매출 설계형 상세페이지 & 마케팅 퍼널',
  description: '와디즈 480+ 프로젝트 경험으로 증명된 전환 설계. 기획부터 상세페이지, 마케팅 트래픽 퍼널까지 연결합니다.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${_inter.variable} ${_notoSansKR.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
