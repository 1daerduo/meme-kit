'use client'

import { useState, useRef, useCallback } from 'react'

export default function MemeEditor() {
  const [image, setImage] = useState<string>('')
  const [topText, setTopText] = useState('')
  const [bottomText, setBottomText] = useState('')
  const [fontSize, setFontSize] = useState(40)
  const [textColor, setTextColor] = useState('#FFFFFF')
  const [outlineColor, setOutlineColor] = useState('#000000')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setImage(ev.target?.result as string)
    reader.readAsDataURL(file)
  }, [])

  const drawMeme = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !image) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `bold ${fontSize}px Impact, sans-serif`

      if (topText) {
        const y1 = fontSize + 10
        ctx.strokeStyle = outlineColor
        ctx.lineWidth = fontSize / 8
        ctx.strokeText(topText, canvas.width / 2, y1)
        ctx.fillStyle = textColor
        ctx.fillText(topText, canvas.width / 2, y1)
      }

      if (bottomText) {
        const y2 = canvas.height - fontSize - 10
        ctx.strokeStyle = outlineColor
        ctx.lineWidth = fontSize / 8
        ctx.strokeText(bottomText, canvas.width / 2, y2)
        ctx.fillStyle = textColor
        ctx.fillText(bottomText, canvas.width / 2, y2)
      }
    }
    img.src = image
  }, [image, topText, bottomText, fontSize, textColor, outlineColor])

  const download = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.download = 'meme.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  const copyToClipboard = async () => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'))
      if (blob) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        alert('已复制到剪贴板！')
      }
    } catch {
      alert('复制失败，请使用下载功能')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-5xl mx-auto py-8 px-4">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">MemeKit 表情包生成器</h1>
          <p className="text-gray-600 text-lg">上传图片 · 添加文字 · 秒变表情包</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-5">
            {/* Upload */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="font-semibold text-gray-800 mb-3">📷 选择图片</h2>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full text-sm file:mr-4 file:py-2.5 file:px-5 file:rounded-lg file:border-0 file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
              />
              {image && <p className="text-xs text-green-600 mt-2">✅ 图片已加载</p>}
            </div>

            {/* Text inputs */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
              <h2 className="font-semibold text-gray-800 mb-3">✏️ 添加文字</h2>
              <div>
                <label className="text-sm text-gray-600 block mb-1">顶部文字</label>
                <input
                  type="text"
                  value={topText}
                  onChange={e => setTopText(e.target.value)}
                  placeholder="输入顶部文字..."
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">底部文字</label>
                <input
                  type="text"
                  value={bottomText}
                  onChange={e => setBottomText(e.target.value)}
                  placeholder="输入底部文字..."
                  className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
                />
              </div>
            </div>

            {/* Style controls */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
              <h2 className="font-semibold text-gray-800 mb-3">🎨 文字样式</h2>
              <div>
                <label className="text-sm text-gray-600 block mb-1">字体大小: {fontSize}px</label>
                <input
                  type="range"
                  min="16"
                  max="80"
                  value={fontSize}
                  onChange={e => setFontSize(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">文字颜色</label>
                  <input type="color" value={textColor} onChange={e => setTextColor(e.target.value)} className="w-full h-10 border rounded-lg cursor-pointer" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">描边颜色</label>
                  <input type="color" value={outlineColor} onChange={e => setOutlineColor(e.target.value)} className="w-full h-10 border rounded-lg cursor-pointer" />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={drawMeme}
                disabled={!image}
                className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-medium disabled:opacity-50 transition"
              >
                🎨 生成表情包
              </button>
            </div>
            <div className="flex gap-3">
              <button
                onClick={download}
                disabled={!image}
                className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-medium disabled:opacity-50 transition"
              >
                📥 下载 PNG
              </button>
              <button
                onClick={copyToClipboard}
                disabled={!image}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 transition"
              >
                📋 复制到剪贴板
              </button>
            </div>
          </div>

          {/* Preview */}
          <div>
            <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-6 min-h-[500px] flex items-center justify-center sticky top-4">
              <canvas ref={canvasRef} className="max-w-full rounded-lg shadow-sm" />
              {!image && (
                <div className="text-center text-gray-400 py-12">
                  <div className="text-6xl mb-4">😀</div>
                  <p className="text-lg font-medium">上传图片开始制作</p>
                  <p className="text-sm mt-2">支持 JPG、PNG、WebP、GIF</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-sm text-gray-500">
          <p>MemeKit · 免费在线表情包生成器 · 纯浏览器处理，隐私安全</p>
        </footer>
      </div>
    </div>
  )
}
