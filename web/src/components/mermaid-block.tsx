'use client'

import { useEffect, useState } from 'react'

let mermaidPromise: Promise<any> | null = null
function loadMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then(m => {
      const mermaid = m.default ?? m
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        theme: 'base',
        themeVariables: {
          background: '#FFFCF9',
          primaryColor: '#FFF9F5',
          primaryTextColor: '#3E2F2A',
          primaryBorderColor: '#C25A4D',
          lineColor: '#8C7B72',
          secondaryColor: '#F6D9CF',
          tertiaryColor: '#FAF6F1',
          fontFamily: '"Noto Sans SC", system-ui, sans-serif'
        }
      })
      return mermaid
    })
  }
  return mermaidPromise
}

export function MermaidBlock({ code }: { code: string }) {
  const [svg, setSvg] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    const id = 'mermaid-' + Math.random().toString(36).slice(2, 10)
    loadMermaid()
      .then(async mermaid => {
        const res = await mermaid.render(id, code)
        if (!cancelled) setSvg(res.svg)
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(String(err))
      })
    return () => {
      cancelled = true
    }
  }, [code])

  if (error) {
    return (
      <div className='my-4 overflow-auto rounded-lg border border-red-200 bg-red-50/60 p-3 text-sm'>
        <div className='mb-2 text-red-600'>Mermaid 图表渲染失败：</div>
        <pre className='whitespace-pre-wrap text-xs'>{code}</pre>
      </div>
    )
  }

  if (!svg) {
    return <div className='text-secondary my-4 text-center text-xs'>图表加载中...</div>
  }

  return <div className='my-4 flex justify-center overflow-x-auto rounded-lg border border-[#EFE3D8] bg-[#FFFCF9] p-3' dangerouslySetInnerHTML={{ __html: svg }} />
}
