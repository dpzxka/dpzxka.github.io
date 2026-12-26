'use client'

import Card from '@/components/card'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { useCenterStore } from '@/hooks/use-center'
import { CARD_SPACING } from '@/consts'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { cn } from '@/lib/utils'
import { useSize } from '@/hooks/use-size'
import { getAvatarUrl, useConfigStore } from '@/stores/config-store'
import cardStyles from '@/config/card-styles.json'
import { BookOpen, House, Tag, UserRound, Link2, NotebookPen } from 'lucide-react'

const list = [
	{ icon: House, label: '首页', href: '/' },
	{ icon: BookOpen, label: '文章归档', href: '/blog' },
	{ icon: NotebookPen, label: '一周小记', href: '/weekly' },
	{ icon: Tag, label: '标签', href: '/tags' },
	{ icon: UserRound, label: '关于我', href: '/about' },
	{ icon: Link2, label: '友链', href: '/links' }
]

const extraSize = 8

export default function NavCard() {
	const pathname = usePathname()
	const center = useCenterStore()
	const [show, setShow] = useState(false)
	const { maxSM, maxTablet } = useSize()
	const [hoveredIndex, setHoveredIndex] = useState<number>(0)
	const { siteContent } = useConfigStore()
	const styles = cardStyles.navCard
	const hiCardStyles = cardStyles.hiCard

	const activeIndex = useMemo(() => {
		const index = list.findIndex(item => (item.href === '/' ? pathname === '/' : pathname === item.href || pathname.startsWith(item.href + '/')))
		return index >= 0 ? index : undefined
	}, [pathname])

	useEffect(() => {
		setShow(true)
	}, [])

	useEffect(() => {
		if (activeIndex !== undefined) setHoveredIndex(activeIndex)
	}, [activeIndex])

	let form = useMemo(() => {
		if (pathname == '/') return 'full'
		else if (pathname.startsWith('/write')) return 'mini'
		else return 'icons'
	}, [pathname])
	if (maxTablet) form = 'icons'

	const itemHeight = form === 'full' ? 52 : 28

	let position = useMemo(() => {
		if (form === 'full') {
			const x = center.x - hiCardStyles.width / 2 - styles.width - CARD_SPACING
			const y = center.y + hiCardStyles.height / 2 - styles.height
			return { x, y }
		}

		return {
			x: 24,
			y: 16
		}
	}, [form, center, styles, hiCardStyles])

	const size = useMemo(() => {
		if (form === 'mini') return { width: 64, height: 64 }
		else if (form === 'icons') return { width: 400, height: 64 }
		else return { width: styles.width, height: styles.height }
	}, [form, styles])

	useEffect(() => {
		if (form === 'icons' && activeIndex !== undefined && hoveredIndex !== activeIndex) {
			const timer = setTimeout(() => {
				setHoveredIndex(activeIndex)
			}, 1500)
			return () => clearTimeout(timer)
		}
	}, [hoveredIndex, activeIndex, form])

	if (maxTablet) position = { x: center.x - size.width / 2, y: 16 }

	if (show)
		return (
			<Card
				order={styles.order}
				width={size.width}
				height={size.height}
				x={position.x}
				y={position.y}
				className={clsx('home-nav overflow-hidden', form === 'mini' && 'p-3', form === 'icons' && 'flex items-center gap-6 p-3')}>
				<Link className='flex items-center gap-3 whitespace-nowrap' href='/'>
					<img
						src={getAvatarUrl(siteContent)}
						alt='avatar'
						width={40}
						height={40}
						style={{ boxShadow: '0 12px 20px -5px rgba(217,119,107,0.25)' }}
						className='nav-card-avatar h-10 w-10 shrink-0 rounded-full border border-white/70 object-cover'
					/>
					{form === 'full' && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.2, delay: 0.08 }}
							className='flex flex-col whitespace-nowrap'>
							<span className='font-display text-[22px] leading-none text-primary'>{siteContent.meta.title}</span>
							<span className='text-secondary/90 mt-1 text-[11px] tracking-widest'>温柔记录生活与技术</span>
						</motion.div>
					)}
				</Link>

				{(form === 'full' || form === 'icons') && (
					<>
						{form !== 'icons' && (
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.2, delay: 0.1 }}
								className='font-averia text-secondary/90 mt-6 text-xs tracking-[0.25em] whitespace-nowrap uppercase'>
								Navigation
							</motion.div>
						)}

						<motion.div
							initial={form === 'full' ? { opacity: 0 } : false}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.2, delay: 0.12 }}
							className={cn('relative mt-2 space-y-2', form === 'icons' && 'mt-0 flex items-center gap-6 space-y-0')}>
							<motion.div
								className='nav-hover-pill absolute max-w-[230px] rounded-full border border-[#F0DDD3]'
								layoutId='nav-hover'
								initial={false}
								animate={
									form === 'icons'
										? {
												left: hoveredIndex * (itemHeight + 24) - extraSize,
												top: -extraSize,
												width: itemHeight + extraSize * 2,
												height: itemHeight + extraSize * 2
											}
										: { top: hoveredIndex * (itemHeight + 8), left: 0, width: '100%', height: itemHeight }
								}
								transition={{
									type: 'spring',
									stiffness: 400,
									damping: 30
								}}
								style={{ backgroundImage: 'linear-gradient(to right bottom, rgba(246,217,207,0.55) 0%, rgba(255,249,245,0.9) 100%)' }}
							/>

							{list.map((item, index) => {
								const Icon = item.icon
								const active = hoveredIndex === index
								return (
									<Link
										key={item.href}
										href={item.href}
										className={cn(
											'relative z-10 flex items-center gap-3 rounded-full text-[15px] whitespace-nowrap transition-colors',
											active ? 'text-primary' : 'text-secondary',
											form === 'icons' ? 'p-0' : 'px-5 py-3'
										)}
										onMouseEnter={() => setHoveredIndex(index)}>
										<div className='flex h-7 w-7 shrink-0 items-center justify-center'>
											<Icon className={cn('h-[22px] w-[22px]', active ? 'text-brand' : 'text-secondary/80')} strokeWidth={active ? 2.2 : 1.8} />
										</div>
										{form !== 'icons' && <span className={clsx('whitespace-nowrap', active && 'font-medium')}>{item.label}</span>}
									</Link>
								)
							})}
						</motion.div>
					</>
				)}
			</Card>
		)
}
