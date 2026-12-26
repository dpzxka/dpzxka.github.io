import Card from '@/components/card'
import { useCenterStore } from '@/hooks/use-center'
import { useConfigStore } from '@/stores/config-store'
import { CARD_SPACING } from '@/consts'
import Link from 'next/link'
import cardStyles from '@/config/card-styles.json'

export default function ArtCard() {
	const center = useCenterStore()
	const { siteContent } = useConfigStore()
	const styles = cardStyles.artCard
	const hiCardStyles = cardStyles.hiCard

	const x = center.x - styles.width / 2
	const y = center.y - hiCardStyles.height / 2 - styles.height - CARD_SPACING

	const artImages = siteContent.artImages ?? []
	const currentId = siteContent.currentArtImageId
	const currentArt = (currentId ? artImages.find(item => item.id === currentId) : undefined) ?? artImages[0]
	const artUrl = currentArt?.url || '/images/art/cat.png'

	return (
		<Card className='home-art p-2 max-sm:static max-sm:translate-0' order={styles.order} width={styles.width} height={styles.height} x={x} y={y}>
			<Link href='/about' aria-label='关于我' className='group block h-full overflow-hidden rounded-[inherit] focus-visible:outline-offset-[-4px]'>
				<img src={artUrl} alt='cover' className='art-card-img h-full w-full rounded-[32px] object-cover transition-transform duration-700 group-hover:scale-[1.03]' />
				<div className='pointer-events-none absolute inset-x-4 bottom-4 rounded-2xl border border-[#E6D2C5] bg-[#FFFBF7] px-4 py-2'>
					<div className='font-averia text-[11px] tracking-[0.25em] text-secondary'>LITTLE NOTES</div>
					<div className='font-display text-lg text-primary'>小白兔与小猪猪的小站</div>
				</div>
			</Link>
		</Card>
	)
}
