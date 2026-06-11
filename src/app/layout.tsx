import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MemeKit - 在线表情包生成器',
  description: '免费在线表情包生成器，上传图片添加文字，制作专属表情包。支持熊猫头、蘑菇头等经典模板。',
  keywords: ['表情包生成器', 'meme maker', '斗图神器', '在线表情包制作'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
