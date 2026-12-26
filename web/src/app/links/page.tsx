'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Compass, Rss } from 'lucide-react'
import list from './list.json'

type Tone = 'coral' | 'apricot' | 'sage' | 'lavender'

type LinkItem = {
	name: string
	link: string
	avatar?: string
	avatarMode?: 'contain' | 'icon'
	descr: string
	tags?: string[]
}

type LinkGroup = {
	name: string
	desc: string
	tone?: Tone
	items: LinkItem[]
}

const groups = list as LinkGroup[]

const toneStyles: Record<Tone, { dot: string; mark: string; badge: string; line: string }> = {
	coral: {
		dot: 'bg-[#C25A4D]',
		mark: 'from-[#C25A4D] to-[#E9A58B] text-white',
		badge: 'border-[#F0C8BC] bg-[#FFF1EC] text-[#A94B40]',
		line: 'from-[#C25A4D]/50 via-[#E9A58B]/20 to-transparent'
	},
	apricot: {
		dot: 'bg-[#D99054]',
		mark: 'from-[#D99054] to-[#F1C58E] text-white',
		badge: 'border-[#F2D5B4] bg-[#FFF6E9] text-[#A66B35]',
		line: 'from-[#D99054]/50 via-[#F1C58E]/20 to-transparent'
	},
	sage: {
		dot: 'bg-[#789A82]',
		mark: 'from-[#789A82] to-[#B7CFAE] text-white',
		badge: 'border-[#C9DEC9] bg-[#F0F7ED] text-[#557A5F]',
		line: 'from-[#789A82]/50 via-[#B7CFAE]/20 to-transparent'
	},
	lavender: {
		dot: 'bg-[#9A789F]',
		mark: 'from-[#9A789F] to-[#D0B3D2] text-white',
		badge: 'border-[#DDC9E0] bg-[#F8F0F8] text-[#765B7B]',
		line: 'from-[#9A789F]/50 via-[#D0B3D2]/20 to-transparent'
	}
}

function hostname(link: string) {
	try {
		return new URL(link).hostname.replace(/^www\./, '')
	} catch {
		return link
	}
}

function mark(name: string) {
	return name
		.split(/\s+/)
		.filter(Boolean)
		.slice(0, 2)
		.map(word => word[0])
		.join('')
		.toUpperCase()
}

function faviconSources(item: LinkItem) {
	try {
		const url = new URL(item.link)
		const host = url.hostname
		return [...new Set([
			item.avatar,
			`${url.origin}/favicon.ico`,
			`https://icons.duckduckgo.com/ip3/${host}.ico`,
			`https://www.google.com/s2/favicons?domain=${host}&sz=128`
		].filter(Boolean))]
	} catch {
		return item.avatar ? [item.avatar] : []
	}
}

function SiteMark({ item, className }: { item: LinkItem; className: string }) {
	const sources = faviconSources(item)
	const [sourceIndex, setSourceIndex] = useState(0)
	const source = sources[sourceIndex]
	const image = source ? (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src={source}
			alt={`${item.name} 网站图标`}
			className={item.avatarMode === 'icon'
				? 'absolute left-1/2 top-0 h-auto w-[132%] max-w-none -translate-x-1/2'
				: 'relative z-[1] h-full w-full scale-[1.06] rounded-full object-cover'}
			onError={() => setSourceIndex(index => Math.min(index + 1, sources.length))}
		/>
	) : null

	return (
		<div className={`relative grid place-items-center overflow-hidden rounded-full border-2 border-[#FFFBF7]/90 bg-gradient-to-br font-display text-base text-white shadow-[0_8px_18px_-10px_rgba(194,90,77,0.65)] ${className}`}>
			<span className='absolute inset-0 grid place-items-center' aria-hidden='true'>
				{mark(item.name)}
			</span>
			{item.avatarMode === 'icon' && image ? (
				<span className='absolute inset-1 z-[1] overflow-hidden rounded-full'>{image}</span>
			) : image}
		</div>
	)
}

export default function LinksPage() {
	const total = groups.reduce((n, group) => n + group.items.length, 0)

	return (
		<div className='flex flex-col items-center px-6 pt-24 pb-16 max-sm:px-4 max-sm:pt-20'>
			<div className='w-full max-w-[1120px] space-y-6'>
				<motion.section
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					className='card relative overflow-hidden p-8 max-sm:p-6'>
					<div className='pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full bg-[#F3D8CC]/65 blur-2xl' />
					<div className='relative flex items-end justify-between gap-6 max-sm:block'>
						<div>
							<div className='text-secondary/70 flex items-center gap-2 font-averia text-xs tracking-[0.3em] uppercase'>
								<Compass className='text-brand h-3.5 w-3.5' />
								Reading map
							</div>
							<h1 className='font-display mt-2 text-4xl text-primary max-sm:text-3xl'>友链与灵感地图</h1>
							<p className='text-secondary mt-3 max-w-[680px] text-sm leading-relaxed'>
								把常看的博客、周刊、开发文档和 AI 资讯整理成一张小地图。按主题打开，几分钟就能找到下一篇想读的内容。
							</p>
						</div>
						<div className='text-secondary/70 shrink-0 text-right font-averia text-sm max-sm:mt-5 max-sm:text-left'>
							<div className='flex items-center gap-2 max-sm:flex-row-reverse max-sm:justify-end'>
								<Rss className='text-brand h-4 w-4' />
								<span><b className='text-brand text-2xl font-medium'>{total}</b> 个入口</span>
							</div>
							<div className='mt-1'>{groups.length} 个主题分组</div>
						</div>
					</div>
				</motion.section>

				{groups.map((group, groupIndex) => {
					const tone = toneStyles[group.tone ?? 'coral']
					return (
						<motion.section
							key={group.name}
							initial={{ opacity: 0, y: 14 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.05 + groupIndex * 0.06 }}
							className='card relative p-7 max-sm:p-5'>
							<div className='mb-5 flex items-end justify-between gap-4 max-sm:mb-4'>
								<div className='min-w-0'>
									<div className='flex items-center gap-2.5'>
										<span className={`h-2.5 w-2.5 shrink-0 rounded-full ${tone.dot}`} />
										<h2 className='font-display text-2xl text-primary max-sm:text-xl'>{group.name}</h2>
									</div>
									<p className='text-secondary/75 mt-1.5 text-sm leading-relaxed'>{group.desc}</p>
								</div>
								<span className='text-secondary/50 shrink-0 font-averia text-xs tracking-wider max-sm:hidden'>
									{String(group.items.length).padStart(2, '0')} LINKS
								</span>
							</div>
							<div className={`mb-5 h-px bg-gradient-to-r ${tone.line}`} />
							<div className='grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3'>
								{group.items.map((item, itemIndex) => (
									<a
										key={item.link + item.name}
										href={item.link}
										target='_blank'
										rel='noreferrer'
										className='group flex min-h-[178px] flex-col rounded-2xl border border-[#F0E4DA] bg-[#FFFBF7] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#E8CFC1] hover:bg-[#FFF8F4] hover:shadow-[0_16px_30px_-20px_rgba(194,90,77,0.5)]'>
										<div className='flex items-center gap-3'>
											<SiteMark item={item} className={`h-[52px] w-[52px] shrink-0 ${tone.mark}`} />
											<div className='min-w-0 flex-1'>
												<div className='flex items-center gap-2'>
													<h3 className='text-primary min-w-0 truncate text-[15px] font-semibold group-hover:text-brand'>{item.name}</h3>
													<span className='text-secondary/35 shrink-0 text-xs'>#{String(itemIndex + 1).padStart(2, '0')}</span>
												</div>
												<p className='text-secondary/50 mt-1 truncate text-[11px]'>{hostname(item.link)}</p>
											</div>
											<ArrowUpRight className='text-secondary/35 h-4 w-4 shrink-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand' />
										</div>
										<p className='text-secondary/80 mt-4 line-clamp-3 text-xs leading-5'>{item.descr}</p>
										<div className='mt-auto flex items-end justify-between gap-2 pt-3'>
											<div className='flex min-w-0 flex-wrap gap-1'>
												{(item.tags ?? []).slice(0, 2).map(tag => (
													<span key={tag} className={`rounded-full border px-2 py-0.5 text-[10px] ${tone.badge}`}>{tag}</span>
												))}
											</div>
										</div>
									</a>
								))}
							</div>
						</motion.section>
					)
				})}
			</div>
		</div>
	)
}
