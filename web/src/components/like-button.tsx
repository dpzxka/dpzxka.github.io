import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Heart } from 'lucide-react'
import clsx from 'clsx'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { BLOG_SLUG_KEY } from '@/consts'

type LikeButtonProps = {
	slug?: string
	className?: string
	delay?: number
}

const storageKey = (slug: string) => `xkadpz:like:${BLOG_SLUG_KEY}${slug}`

export default function LikeButton({ slug = 'home', delay, className }: LikeButtonProps) {
	const key = storageKey(slug)
	const [liked, setLiked] = useState(false)
	const [show, setShow] = useState(false)
	const [justLiked, setJustLiked] = useState(false)
	const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

	useEffect(() => {
		try {
			setLiked(localStorage.getItem(key) === '1')
		} catch {
			// ignore storage errors
		}
	}, [key])

	useEffect(() => {
		if (delay === 0) return
		const timer = setTimeout(() => setShow(true), delay ?? 1000)
		return () => clearTimeout(timer)
	}, [delay])

	useEffect(() => {
		if (!justLiked) return
		const timer = setTimeout(() => setJustLiked(false), 600)
		return () => clearTimeout(timer)
	}, [justLiked])

	const handleLike = useCallback(() => {
		if (liked) {
			toast('已经点过赞啦，谢谢你喜欢 💕')
			return
		}
		setLiked(true)
		setJustLiked(true)
		try {
			localStorage.setItem(key, '1')
		} catch {
			// ignore storage errors
		}

		setParticles(
			Array.from({ length: 6 }, (_, i) => ({
				id: Date.now() + i,
				x: Math.random() * 60 - 30,
				y: Math.random() * 60 - 30
			}))
		)
		setTimeout(() => setParticles([]), 1000)
		toast('谢谢你的喜欢 💕')
	}, [key, liked])

	if (show || delay === 0)
		return (
			<motion.button
				initial={delay === 0 ? false : { opacity: 0, scale: 0.6 }}
				animate={{ opacity: 1, scale: 1 }}
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
				aria-label={liked ? '已点赞' : '点赞'}
				title={liked ? '已点赞' : '点个赞吧'}
				onClick={handleLike}
				className={clsx('card heartbeat-container relative overflow-visible rounded-full p-3', className)}>
				<AnimatePresence>
					{particles.map(particle => (
						<motion.div
							key={particle.id}
							className='pointer-events-none absolute inset-0 flex items-center justify-center'
							initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
							animate={{
								opacity: [1, 1, 0],
								scale: [0, 1.2, 0.8],
								x: particle.x,
								y: particle.y
							}}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.8, ease: 'easeOut' }}>
							<Heart className='fill-[#D86A5E] text-[#C25A4D]' size={12} />
						</motion.div>
					))}
				</AnimatePresence>

				{liked && (
					<motion.span
						initial={{ scale: 0.4 }}
						animate={{ scale: 1 }}
						className={cn('absolute -top-1.5 -right-1.5 size-3 rounded-full bg-rose-400 shadow-xs')}
					/>
				)}
				<motion.div animate={justLiked ? { scale: [1, 1.4, 1], rotate: [0, -10, 10, 0] } : {}} transition={{ duration: 0.6, ease: 'easeOut' }}>
					<Heart className={clsx('heartbeat', liked ? 'fill-[#B8493D] text-[#A53E33]' : 'fill-[#E8968B] text-[#C25A4D]')} size={22} />
				</motion.div>
			</motion.button>
		)
}
