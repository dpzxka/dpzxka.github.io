'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import dayjs from 'dayjs'
import { useBlogIndex } from '@/hooks/use-blog-index'
import { blogCategories, getBlogCategory } from '@/lib/blog-taxonomy'

type TagItem = { name: string; count: number }
type ViewMode = 'categories' | 'tags'

const tagAliases: Record<string, string> = {
	'harmonyos': 'HarmonyOS',
	'arkts': 'ArkTS',
	'android': 'Android',
	'arengine': 'AR Engine',
	'augmented reality': 'AR',
	'animation': 'Animation',
	'mvvm': 'MVVM',
	'ui': 'UI',
	'pc': 'PC'
}

const categoryTone: Record<string, { dot: string; active: string; soft: string }> = {
	coral: { dot: 'bg-[#C25A4D]', active: 'border-[#EAB2A5] bg-[#FFF0EB]', soft: 'bg-[#FFF7F3]' },
	sage: { dot: 'bg-[#789A82]', active: 'border-[#BFD5C3] bg-[#F0F7ED]', soft: 'bg-[#F7FAF5]' },
	lavender: { dot: 'bg-[#9A789F]', active: 'border-[#D9C3DC] bg-[#F8F0F8]', soft: 'bg-[#FCF8FC]' }
}

function normalizeTag(tag: string) {
	return tagAliases[tag.trim().toLowerCase()] ?? tag.trim()
}

export default function TagsPage() {
	const { items, loading } = useBlogIndex()
	const [view, setView] = useState<ViewMode>('categories')
	const [active, setActive] = useState<string>('全部')

	const tags = useMemo<TagItem[]>(() => {
		const map = new Map<string, number>()
		for (const post of items) {
			for (const tag of post.tags || []) {
				const name = normalizeTag(tag)
				map.set(name, (map.get(name) || 0) + 1)
			}
		}
		return [...map.entries()]
			.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'))
			.map(([name, count]) => ({ name, count }))
	}, [items])

	const topicTags = tags.filter(tag => tag.count >= 2)
	const categoryItems = useMemo(() => {
		return blogCategories.map(category => ({
			...category,
			count: items.filter(post => getBlogCategory(post) === category.name).length
		}))
	}, [items])

	const filtered = useMemo(() => {
		const list = active === '全部'
			? items
			: view === 'categories'
				? items.filter(post => getBlogCategory(post) === active)
				: items.filter(post => (post.tags || []).some(tag => normalizeTag(tag) === active))
		return [...list].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
	}, [items, active, view])

	const switchView = (next: ViewMode) => {
		setView(next)
		setActive('全部')
	}

	return (
		<div className='flex flex-col items-center px-6 pt-24 pb-16 max-sm:px-4 max-sm:pt-20'>
			<div className='w-full max-w-[980px] space-y-6'>
				<motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className='card relative p-8 max-sm:p-6'>
					<div className='font-averia text-secondary/70 text-xs tracking-[0.35em] uppercase'>Taxonomy</div>
					<div className='mt-2 flex items-end justify-between gap-4 max-sm:flex-col max-sm:items-start'>
						<div>
							<h1 className='font-display text-4xl text-primary max-sm:text-3xl'>分类与标签</h1>
							<p className='text-secondary mt-2 text-sm leading-relaxed'>先按分类找到方向，再用标签缩小范围。</p>
						</div>
						<div className='text-secondary/70 font-averia text-right text-sm max-sm:text-left'>
							<span className='text-brand text-lg font-medium'>{blogCategories.length}</span> 个分类 · <span className='text-brand text-lg font-medium'>{topicTags.length}</span> 个主题标签 · <span className='text-brand text-lg font-medium'>{items.length}</span> 篇文章
						</div>
					</div>

					<div className='mt-6 flex gap-2 border-b border-[#F0E4DA] pb-3'>
						{([['categories', '分类'], ['tags', '标签']] as const).map(([key, label]) => (
							<button
								key={key}
								onClick={() => switchView(key)}
								className={`rounded-full px-4 py-2 text-sm transition-all ${view === key ? 'bg-[#F6D9CF] font-medium text-primary shadow-sm' : 'text-secondary hover:bg-[#FFF7F3] hover:text-primary'}`}>
								{label}
								<span className='ml-1.5 text-xs opacity-70'>{key === 'categories' ? blogCategories.length : topicTags.length}</span>
							</button>
						))}
					</div>
				</motion.section>

				<motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className='card relative p-8 max-sm:p-6'>
					{view === 'categories' ? (
						<div className='divide-y divide-[#F0E4DA] overflow-hidden rounded-2xl border border-[#F0E4DA] bg-[#FFFBF7]'>
							<button
								onClick={() => setActive('全部')}
								className={`group flex min-h-[78px] w-full items-center gap-4 px-5 py-4 text-left transition-colors max-sm:gap-3 max-sm:px-4 ${active === '全部' ? 'bg-[#FFF0EB]' : 'hover:bg-[#FFF8F4]'}`}>
								<span className='h-2.5 w-2.5 shrink-0 rounded-full bg-brand' />
								<span className='min-w-0 flex-1'>
									<span className='font-display block text-xl text-primary'>全部文章</span>
									<span className='text-secondary/70 mt-1 block text-xs'>按时间查看所有文章，适合从最新内容开始阅读。</span>
								</span>
								<span className='text-secondary/60 flex shrink-0 items-center gap-2 font-averia text-xs'>
									{items.length} 篇
									<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
								</span>
							</button>
							{categoryItems.map(category => {
								const tone = categoryTone[category.tone]
								return (
									<button
										key={category.name}
										onClick={() => setActive(category.name)}
										className={`group flex min-h-[78px] w-full items-center gap-4 px-5 py-4 text-left transition-colors max-sm:gap-3 max-sm:px-4 ${active === category.name ? tone.active : 'hover:bg-[#FFF8F4]'}`}>
										<span className={`h-2.5 w-2.5 shrink-0 rounded-full ${tone.dot}`} />
										<span className='min-w-0 flex-1'>
											<span className='font-display block text-xl text-primary'>{category.name}</span>
											<span className='text-secondary/70 mt-1 block text-xs'>{category.description}</span>
										</span>
										<span className='text-secondary/60 flex shrink-0 items-center gap-2 font-averia text-xs'>
											{category.count} 篇
											<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
										</span>
									</button>
								)
							})}
						</div>
					) : (
						<div className='flex flex-wrap gap-2.5'>
							<button onClick={() => setActive('全部')} className={`rounded-full border px-4 py-2 text-sm transition-all ${active === '全部' ? 'border-brand/30 bg-[#F6D9CF] text-primary shadow-sm' : 'border-[#ECDDD2] bg-[#FFFBF7] text-secondary hover:border-brand/30 hover:text-primary'}`}>
								全部 <span className='ml-1.5 text-xs'>{items.length}</span>
							</button>
							{topicTags.map(tag => (
								<button key={tag.name} onClick={() => setActive(tag.name)} className={`rounded-full border px-4 py-2 text-sm transition-all ${active === tag.name ? 'border-brand/30 bg-[#F6D9CF] text-primary shadow-sm' : 'border-[#ECDDD2] bg-[#FFFBF7] text-secondary hover:border-brand/30 hover:text-primary'}`}>
									{tag.name} <span className='ml-1.5 text-xs'>{tag.count}</span>
								</button>
							))}
						</div>
					)}
				</motion.section>

				<motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className='card relative p-8 max-sm:p-6'>
					<div className='mb-5 flex items-center justify-between'>
						<h2 className='font-averia text-secondary/80 text-sm tracking-[0.2em]'>{active === '全部' ? '全部文章' : `# ${active}`}</h2>
						<span className='text-secondary/60 text-xs'>{filtered.length} 篇</span>
					</div>
					<div className='space-y-1'>
						{filtered.map((post, i) => (
							<motion.div key={post.slug} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.015, 0.25) }}>
								<Link href={`/blog/${post.slug}`} className='group flex items-start gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-[#FBF1EC]'>
									<span className='text-secondary/60 mt-0.5 w-[92px] shrink-0 font-mono text-xs'>{dayjs(post.date).format('YYYY-MM-DD')}</span>
									<div className='min-w-0 flex-1'>
										<div className='text-primary truncate text-[15px] font-medium transition-colors group-hover:text-brand'>{post.title || post.slug}</div>
										{post.summary && <div className='text-secondary/75 mt-1 line-clamp-1 text-xs'>{post.summary}</div>}
									</div>
									<div className='hidden flex-wrap justify-end gap-1.5 sm:flex'>
										<span className='rounded-full bg-[#F6D9CF] px-2 py-0.5 text-[11px] text-primary/75'>{getBlogCategory(post)}</span>
										{(post.tags || []).slice(0, 2).map(tag => <span key={tag} className='rounded-full bg-[#F7EEE8] px-2 py-0.5 text-[11px] text-secondary/80'>{normalizeTag(tag)}</span>)}
									</div>
								</Link>
							</motion.div>
						))}
						{!loading && filtered.length === 0 && <div className='text-secondary/60 py-10 text-center text-sm'>这个筛选下还没有文章</div>}
						{loading && <div className='text-secondary/60 py-10 text-center text-sm'>加载中...</div>}
					</div>
				</motion.section>
			</div>
		</div>
	)
}
