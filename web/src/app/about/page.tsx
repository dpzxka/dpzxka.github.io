'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Github, ArrowUpRight, NotebookPen, Tag } from 'lucide-react'
import { useMarkdownRender } from '@/hooks/use-markdown-render'
import { pushAbout, type AboutData } from './services/push-about'
import LikeButton from '@/components/like-button'
import initialData from './list.json'
import { useEditPage } from '@/hooks/use-edit-page'
import { EditToolbar, EditToolbarActionButton } from '@/components/edit-toolbar'
import { getAvatarUrl, useConfigStore } from '@/stores/config-store'
import { useBlogIndex } from '@/hooks/use-blog-index'

const HIGHLIGHTS = [
	{ label: '主要方向', value: 'HarmonyOS / ArkTS' },
	{ label: '也在写', value: 'Android · Java · 工具' },
	{ label: '博客基调', value: '温柔但认真' }
]

export default function Page() {
	const [data, setData] = useState<AboutData>(initialData as AboutData)
	const [originalData, setOriginalData] = useState<AboutData>(initialData as AboutData)
	const [isPreviewMode, setIsPreviewMode] = useState(false)

	const { siteContent } = useConfigStore()
	const { items: blogs } = useBlogIndex()
	const { content, loading } = useMarkdownRender(data.content)

	const { isEditMode, setIsEditMode, enterEditMode, isSaving, hideEditButton, keyInputRef, buttonText, handleSaveClick, handlePemChange } =
		useEditPage({
			onEnterEdit: () => setIsPreviewMode(false)
		})

	const persist = async () => {
		await pushAbout(data)
		setOriginalData(data)
		setIsPreviewMode(false)
	}

	const handleCancel = () => {
		setData(originalData)
		setIsEditMode(false)
		setIsPreviewMode(false)
	}

	const avatarUrl = getAvatarUrl(siteContent)
	const siteTitle = siteContent.meta.title || '小白兔与小猪猪'

	return (
		<>
			<input ref={keyInputRef} type='file' accept='.pem' className='hidden' onChange={handlePemChange} />

			<div className='flex flex-col items-center px-6 pt-28 pb-16 max-sm:px-3'>
				<div className='w-full max-w-[920px]'>
					{isEditMode ? (
						isPreviewMode ? (
							<div className='space-y-6'>
								<div className='card relative p-8'>
									<div className='font-averia text-secondary/70 text-xs tracking-widest uppercase'>ABOUT · PREVIEW</div>
									<h1 className='font-display text-primary mt-2 text-3xl'>{data.title || '标题预览'}</h1>
									<p className='text-secondary mt-2 text-base'>{data.description || '描述预览'}</p>
								</div>
								{loading ? <div className='text-secondary text-center text-sm'>预览渲染中...</div> : <div className='card relative p-8'><div className='prose prose-sm max-w-none'>{content}</div></div>}
							</div>
						) : (
							<div className='space-y-5'>
								<div className='card relative space-y-4 p-6'>
									<input type='text' placeholder='标题' className='text-primary w-full rounded-xl border border-black/8 bg-white/60 px-4 py-3 text-xl font-bold' value={data.title} onChange={e => setData({ ...data, title: e.target.value })} />
									<input type='text' placeholder='一句话描述' className='text-secondary w-full rounded-xl border border-black/8 bg-white/60 px-4 py-2.5 text-sm' value={data.description} onChange={e => setData({ ...data, description: e.target.value })} />
								</div>
								<div className='card relative p-6'>
									<textarea placeholder='Markdown 内容' className='text-primary min-h-[420px] w-full resize-none bg-transparent text-sm leading-relaxed' value={data.content} onChange={e => setData({ ...data, content: e.target.value })} />
								</div>
							</div>
						)
					) : (
						<div className='space-y-5'>
							<motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className='card relative overflow-hidden p-8 max-sm:p-6'>
								<div className='pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#F3D8CC]/60 blur-2xl' />
								<div className='flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between'>
									<div className='flex items-start gap-5 max-sm:flex-col max-sm:gap-4'>
										<Link href='/' className='shrink-0'>
											{/* eslint-disable-next-line @next/next/no-img-element */}
											<img src={avatarUrl} alt={siteTitle} className='h-[76px] w-[76px] rounded-full border-4 border-white/70 object-cover transition-transform duration-300 hover:scale-105' style={{ boxShadow: '0 16px 30px -10px rgba(217,119,107,0.35)' }} />
										</Link>
										<div className='min-w-0'>
											<div className='text-secondary/75 flex items-center gap-2 text-xs'>
												<span className='font-averia tracking-[0.2em] uppercase'>{siteTitle}</span>
												<span className='opacity-40'>/</span>
												<span>已写 {blogs.length} 篇手记</span>
											</div>
											<h1 className='font-display text-primary mt-2 text-4xl tracking-tight max-sm:text-3xl'>{data.title}</h1>
											<p className='text-secondary mt-3 max-w-[560px] text-[15px] leading-relaxed'>{data.description}</p>
										</div>
									</div>
									<div className='flex shrink-0 items-center gap-3 self-start sm:self-center'>
										<a href='https://github.com/dpzxka' target='_blank' rel='noreferrer' aria-label='GitHub' title='GitHub' className='bg-card hover:border-brand/40 flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#F0E1D8] transition-all hover:scale-105 hover:text-brand'>
											<Github className='h-5 w-5' />
										</a>
										<LikeButton slug='open-source' delay={0} />
									</div>
								</div>
							</motion.section>

							<div className='grid grid-cols-1 items-start gap-5 md:grid-cols-12'>
								<motion.article initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: 0.05 }} className='card relative p-8 max-sm:p-6 md:col-span-8'>
									{loading ? <div className='text-secondary py-12 text-center text-sm'>加载中...</div> : <div className='prose prose-sm max-w-none leading-7'>{content}</div>}
								</motion.article>

								<div className='space-y-5 md:col-span-4'>
									<motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: 0.1 }} className='card relative p-6'>
										<div className='font-averia text-brand text-xs tracking-[0.25em] uppercase'>Profile</div>
										<dl className='mt-4 divide-y divide-[#F0E6DD] text-sm'>
											{HIGHLIGHTS.map(item => (
												<div key={item.label} className='flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0'>
													<dt className='text-secondary/80'>{item.label}</dt>
													<dd className='text-primary font-medium'>{item.value}</dd>
												</div>
											))}
										</dl>
									</motion.div>

									<motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: 0.15 }} className='card relative p-6'>
										<div className='font-averia text-secondary/70 text-xs tracking-[0.25em] uppercase'>Elsewhere</div>
										<div className='mt-3 flex flex-col gap-1.5 text-[13px]'>
											<Link href='/blog' className='text-primary hover:text-brand group flex items-center justify-between rounded-xl px-2.5 py-2.5 transition-colors hover:bg-[#FBF3EE]'>
												<span className='flex items-center gap-2'><NotebookPen className='h-4 w-4 text-secondary/70' />全部文章归档</span>
												<ArrowUpRight className='text-secondary/50 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
											</Link>
											<Link href='/tags' className='text-primary hover:text-brand group flex items-center justify-between rounded-xl px-2.5 py-2.5 transition-colors hover:bg-[#FBF3EE]'>
												<span className='flex items-center gap-2'><Tag className='h-4 w-4 text-secondary/70' />按标签浏览</span>
												<ArrowUpRight className='text-secondary/50 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
											</Link>
											<a href='https://github.com/dpzxka' target='_blank' rel='noreferrer' className='text-primary hover:text-brand group flex items-center justify-between rounded-xl px-2.5 py-2.5 transition-colors hover:bg-[#FBF3EE]'>
												<span className='flex items-center gap-2'><Github className='h-4 w-4 text-secondary/70' />GitHub 主页</span>
												<ArrowUpRight className='text-secondary/50 h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
											</a>
										</div>
									</motion.div>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>

			<EditToolbar
				isEditMode={isEditMode}
				isSaving={isSaving}
				hideEditButton={hideEditButton}
				buttonText={buttonText}
				onEdit={enterEditMode}
				onCancel={handleCancel}
				onSave={() => handleSaveClick(persist)}
				className='fixed top-4 right-6 z-10'
				editButtonClassName='bg-white/60'
				extraEditActions={<EditToolbarActionButton onClick={() => setIsPreviewMode(prev => !prev)} label={isPreviewMode ? '继续编辑' : '预览'} disabled={isSaving} />}
			/>
		</>
	)
}
