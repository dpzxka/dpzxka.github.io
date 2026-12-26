'use client'

import Link from 'next/link'
import dayjs from 'dayjs'
import { motion } from 'motion/react'
import { ArrowUpRight, BookOpen, Compass, PenLine, Sparkles } from 'lucide-react'
import { useBlogIndex } from '@/hooks/use-blog-index'

const weeklyTags = new Set(['一周小记', '周刊'])

export default function WeeklyPage() {
	const { items, loading } = useBlogIndex()
	const issues = items
		.filter(item => item.tags?.some(tag => weeklyTags.has(tag)))
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

	return (
		<div className='flex flex-col items-center gap-6 px-6 pt-24 pb-16 max-sm:px-4 max-sm:pt-20'>
			<motion.section
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				className='card relative w-full max-w-[840px] overflow-hidden p-8 max-sm:p-6'>
				<div className='pointer-events-none absolute -top-20 -right-12 h-56 w-56 rounded-full bg-[#F3D8CC]/65 blur-3xl' />
				<div className='relative'>
					<div className='text-secondary/70 flex items-center gap-2 font-averia text-xs tracking-[0.3em] uppercase'>
						<Compass className='text-brand h-3.5 w-3.5' />
						Weekly notes
					</div>
					<div className='mt-3 flex items-end justify-between gap-6 max-sm:block'>
						<div>
							<h1 className='font-display text-4xl text-primary max-sm:text-3xl'>一周小记</h1>
							<p className='text-secondary mt-3 max-w-[620px] text-sm leading-relaxed'>
								记录这一周值得读、值得试和正在折腾的东西。这里会收集移动开发、AI 工具、开源项目，以及一些属于自己的小发现。
							</p>
						</div>
						<div className='text-secondary/70 shrink-0 text-right font-averia text-sm max-sm:mt-5 max-sm:text-left'>
							<div><b className='text-brand text-2xl font-medium'>{issues.length}</b> 期</div>
							<div className='mt-1'>慢慢更新</div>
						</div>
					</div>
				</div>
			</motion.section>

			{issues.map((issue, index) => (
				<motion.article
					key={issue.slug}
					initial={{ opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.06 + index * 0.05 }}
					className='card relative w-full max-w-[840px] p-7 max-sm:p-5'>
					<Link href={`/blog/${issue.slug}`} className='group block'>
						<div className='flex items-center justify-between gap-4'>
							<div className='text-secondary/65 flex items-center gap-2 text-xs'>
								<span className='bg-brand h-2 w-2 rounded-full' />
								{dayjs(issue.date).format('YYYY.MM.DD')}
							</div>
							<ArrowUpRight className='text-secondary/40 h-4 w-4 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand' />
						</div>
						<h2 className='font-display mt-3 text-2xl text-primary transition-colors group-hover:text-brand max-sm:text-xl'>
							{issue.title || issue.slug}
						</h2>
						{issue.summary && <p className='text-secondary/80 mt-2 text-sm leading-6'>{issue.summary}</p>}
						<div className='mt-4 flex flex-wrap gap-2'>
							{(issue.tags ?? []).filter(tag => !weeklyTags.has(tag)).slice(0, 4).map(tag => (
								<span key={tag} className='rounded-full border border-[#F0C8BC] bg-[#FFF1EC] px-2.5 py-1 text-[11px] text-[#A94B40]'>
									{tag}
								</span>
							))}
						</div>
					</Link>
				</motion.article>
			))}

			{!loading && issues.length === 0 && (
				<motion.section
					initial={{ opacity: 0, y: 14 }}
					animate={{ opacity: 1, y: 0 }}
					className='card relative w-full max-w-[840px] p-8 max-sm:p-6'>
					<div className='flex items-start gap-4'>
						<div className='bg-brand/10 text-brand grid h-11 w-11 shrink-0 place-items-center rounded-full'>
							<PenLine className='h-5 w-5' />
						</div>
						<div>
							<h2 className='font-display text-2xl text-primary'>第一期正在路上</h2>
							<p className='text-secondary/80 mt-2 text-sm leading-6'>
								准备好一篇文章后，加上「一周小记」标签，它就会自动出现在这里。
							</p>
						</div>
					</div>

					<div className='mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4'>
						{[
							{ icon: BookOpen, label: '本周值得读' },
							{ icon: Sparkles, label: 'AI 与工具' },
							{ icon: Compass, label: '移动开发' },
							{ icon: PenLine, label: '我在折腾' }
						].map(item => {
							const Icon = item.icon
							return (
								<div key={item.label} className='border-border/70 bg-[#FFFBF7]/70 flex items-center gap-2 rounded-xl border px-3 py-3 text-xs text-secondary'>
									<Icon className='text-brand/80 h-4 w-4 shrink-0' />
									{item.label}
								</div>
							)
						})}
					</div>
				</motion.section>
			)}

			{loading && <div className='text-secondary py-8 text-sm'>加载中...</div>}
		</div>
	)
}
