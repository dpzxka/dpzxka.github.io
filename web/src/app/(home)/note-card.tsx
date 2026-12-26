'use client'

import Card from '@/components/card'
import { useCenterStore } from '@/hooks/use-center'
import { CARD_SPACING } from '@/consts'
import { useSize } from '@/hooks/use-size'
import { useBlogIndex } from '@/hooks/use-blog-index'
import Link from 'next/link'
import { useMemo } from 'react'
import cardStyles from '@/config/card-styles.json'

export default function NoteCard() {
	const center = useCenterStore()
	const { maxSM } = useSize()
	const { items } = useBlogIndex()

	const stats = useMemo(() => {
		const tags = new Map<string, number>()
		for (const item of items) {
			for (const t of item.tags || []) tags.set(t, (tags.get(t) || 0) + 1)
		}
		const topTags = [...tags.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
		return { count: items.length, topTags }
	}, [items])

	const hiCardStyles = cardStyles.hiCard
	const articleCardStyles = cardStyles.articleCard

	// 与中间列的头像卡、问候卡左对齐，落在问候卡正下方，和左侧「最新文章」同一水平线。
	const x = center.x - hiCardStyles.width / 2
	const y = center.y + hiCardStyles.height / 2 + CARD_SPACING

	if (maxSM) return null

	return (
		<Card order={7} width={hiCardStyles.width} height={articleCardStyles.height} x={x} y={y} className='home-note space-y-3 overflow-hidden'>
			<div className='flex items-baseline justify-between'>
				<h2 className='text-secondary font-averia text-xs tracking-[0.25em] uppercase'>Notebook</h2>
				<span className='font-averia text-xs font-medium text-brand'>{stats.count} 篇手记</span>
			</div>
			<div className='flex items-baseline gap-3'>
				<span className='font-display text-[24px] leading-snug text-primary'>把学到的</span>
				<span className='font-display text-[24px] leading-snug text-linear'>慢慢记下来</span>
			</div>
			<div className='flex flex-wrap gap-2 pt-1'>
				{stats.topTags.map(([tag]) => (
					<Link
						key={tag}
						href='/tags'
						className='rounded-full border border-[#EEDDD2] bg-[#FFFBF7] px-2.5 py-1 text-[11px] text-secondary transition-colors hover:border-brand/40 hover:text-brand'>
						{tag}
					</Link>
				))}
				{stats.topTags.length === 0 && <span className='text-xs text-secondary/60'>记录 HarmonyOS / Android 的日常</span>}
			</div>
		</Card>
	)
}
