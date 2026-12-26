import { useCenterStore } from '@/hooks/use-center'
import Card from '@/components/card'
import { getActiveThemeId, getAvatarUrl, useConfigStore } from '@/stores/config-store'
import BambooPortrait from './bamboo-portrait'
import cardStyles from '@/config/card-styles.json'
import Link from 'next/link'

function getGreeting(hour: number) {
	if (hour >= 5 && hour < 11) return '早上好'
	if (hour >= 11 && hour < 14) return '中午好'
	if (hour >= 14 && hour < 18) return '下午好'
	if (hour >= 18 && hour < 23) return '晚上好'
	return '夜深了'
}

export default function HiCard() {
	const center = useCenterStore()
	const { siteContent } = useConfigStore()
	const bamboo = getActiveThemeId(siteContent) === 'bamboo-ink'
	const greeting = getGreeting(new Date().getHours())
	const styles = cardStyles.hiCard
	const username = siteContent.meta.username || 'XKADPZ'
	const tagline = siteContent.meta.description || '想要和你一起领会这世间的所有的美好'

	const x = center.x - styles.width / 2
	const y = center.y - styles.height / 2

	const profile = (
		<>
			<Link href='/about' className='hi-card-avatar-frame relative mx-auto inline-block'>
				<img
					src={getAvatarUrl(siteContent)}
					alt='avatar'
					className='hi-card-avatar mx-auto rounded-full border-4 border-white/70 object-cover'
					style={{ width: 120, height: 120, boxShadow: '0 18px 36px -10px rgba(217, 119, 107, 0.35)' }}
				/>
			</Link>
			<div className='font-averia text-secondary mt-4 text-sm tracking-[0.3em]'>{greeting}</div>
			<h1 className='font-display mt-2 text-[30px] leading-tight tracking-wide text-primary'>
				我是 <span className='text-linear'>{username}</span>
			</h1>
			<p className='font-averia text-secondary mt-3 text-[15px] leading-relaxed'>
				{tagline}
			</p>
			<div className='mx-auto mt-4 h-px w-16 bg-linear opacity-60' />
			<p className='text-secondary/90 mt-3 text-xs tracking-widest'>HarmonyOS · Android · 手记</p>
		</>
	)

	return (
		<Card
			order={styles.order}
			width={styles.width}
			height={styles.height}
			x={x}
			y={y}
			className='home-profile relative text-center max-sm:static max-sm:translate-0'>
			{bamboo ? <BambooPortrait>{profile}</BambooPortrait> : profile}
		</Card>
	)
}
