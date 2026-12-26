'use client'

import { ANIMATION_DELAY, CARD_SPACING } from '@/consts'
import { Settings2, Shuffle } from 'lucide-react'
import { motion } from 'motion/react'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { getActiveThemeId, useConfigStore } from '@/stores/config-store'
import { useCenterStore } from '@/hooks/use-center'
import { useSize } from '@/hooks/use-size'
import { useBlogIndex } from '@/hooks/use-blog-index'
import LikeButton from '@/components/like-button'
import { SOCIAL_ICONS } from './social-buttons'
import cardStyles from '@/config/card-styles.json'

interface SocialButtonConfig {
	id: string
	type: keyof typeof SOCIAL_ICONS
	value: string
	label?: string
	order: number
}

interface QuickActionsProps {
	ownerUnlocked?: boolean
	onOpenSettings?: () => void
}

export default function QuickActions({ ownerUnlocked = false, onOpenSettings }: QuickActionsProps) {
	const center = useCenterStore()
	const { siteContent } = useConfigStore()
	const theme = getActiveThemeId(siteContent)
	const bamboo = theme === 'bamboo-ink'
	const immediate = theme === 'cream-peach'
	const { maxSM, init } = useSize()
	const { items } = useBlogIndex()
	const router = useRouter()

	const hiCardStyles = cardStyles.hiCard
	const clockCardStyles = cardStyles.clockCard

	const [show, setShow] = useState(false)

	useEffect(() => {
		if (bamboo || immediate) return
		const timer = setTimeout(() => setShow(true), cardStyles.writeButtons.order * ANIMATION_DELAY * 1000)
		return () => clearTimeout(timer)
	}, [bamboo])

	const sortedButtons = useMemo(() => {
		const buttons = (siteContent.socialButtons || []) as SocialButtonConfig[]
		return [...buttons].sort((a, b) => a.order - b.order)
	}, [siteContent.socialButtons])

	if (maxSM) return null
	if (bamboo || immediate ? !init : !show) return null

	// 与时钟、日历左对齐，形成右侧一列的起点。
	const x = center.x + CARD_SPACING + hiCardStyles.width / 2
	const y = center.y - clockCardStyles.offset - clockCardStyles.height - 46 - CARD_SPACING / 2

	const buttonMotion = {
		initial: bamboo ? (false as const) : immediate ? { opacity: 1, scale: 0.96 } : { opacity: 0, scale: 0.6 },
		animate: { opacity: 1, scale: 1 },
		whileHover: bamboo ? undefined : { scale: 1.05 },
		whileTap: bamboo ? undefined : { scale: 0.95 }
	}

	const goRandom = () => {
		if (!items.length) return
		const pick = items[Math.floor(Math.random() * items.length)]
		router.push(`/blog/${encodeURIComponent(pick.slug)}`)
	}

	return (
		<motion.div
			initial={{ left: x, top: y }}
			animate={{ left: x, top: y }}
			className='home-actions absolute flex items-center gap-2.5'
			aria-label='站点快捷操作'>
			{sortedButtons.map(button => {
				const Icon = SOCIAL_ICONS[button.type]
				if (!Icon || button.type === 'link') return null
				const title = button.label || button.type
				return (
					<motion.a
						key={button.id}
						href={button.value}
						target='_blank'
						rel='noreferrer'
						title={title}
						aria-label={title}
						{...buttonMotion}
						className={`card btn relative flex size-[46px] items-center justify-center rounded-xl p-0 transition-colors ${button.type === 'github' ? 'border-[#3E2F2A] bg-[#3E2F2A] text-white hover:border-brand hover:bg-brand' : 'text-primary hover:text-brand'}`}>
						<Icon className='size-5' />
					</motion.a>
				)
			})}

			<LikeButton className='!relative !flex !size-[46px] !items-center !justify-center !rounded-xl !p-0' delay={0} />

			<motion.button
				onClick={goRandom}
				{...buttonMotion}
				style={bamboo ? undefined : { boxShadow: 'inset 0 0 12px rgba(255, 255, 255, 0.4)' }}
				className='home-write brand-btn whitespace-nowrap !h-[46px] !rounded-xl'
				title='随机读一篇'>
				<Shuffle size={16} strokeWidth={2} aria-hidden />
				<span>随机一篇</span>
			</motion.button>

			{ownerUnlocked && onOpenSettings && (
				<motion.button
					onClick={onOpenSettings}
					{...buttonMotion}
					className='card btn relative flex size-[46px] items-center justify-center rounded-xl p-0 text-primary transition-colors hover:border-brand/50 hover:text-brand'
					title='站点设置'
					aria-label='站点设置'>
					<Settings2 className='size-5' />
				</motion.button>
			)}
		</motion.div>
	)
}
