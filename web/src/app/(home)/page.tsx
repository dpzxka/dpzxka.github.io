'use client'

import './bamboo-home.css'
import './bamboo-opening.css'
import './home-responsive.css'
import HiCard from '@/app/(home)/hi-card'
import ArtCard from '@/app/(home)/art-card'
import ClockCard from '@/app/(home)/clock-card'
import CalendarCard from '@/app/(home)/calendar-card'
import QuickActions from '@/app/(home)/quick-actions'
import SocialButtons from '@/app/(home)/social-buttons'
import NoteCard from '@/app/(home)/note-card'
import ArticleCard from '@/app/(home)/article-card'
import OwnerUnlockDialog from '@/app/(home)/owner-unlock-dialog'
import BeianCard from './beian-card'
import { useSize } from '@/hooks/use-size'
import { useOwnerGate } from '@/hooks/use-owner-gate'
import { getActiveThemeId, useConfigStore } from '@/stores/config-store'
import dynamic from 'next/dynamic'
import { useEffect, useLayoutEffect, useState } from 'react'

const ConfigDialog = dynamic(() => import('./config-dialog'), { ssr: false })

export default function Home() {
	const { maxSM, init } = useSize()
	const { siteContent } = useConfigStore()
	const { unlocked, unlock, configured } = useOwnerGate()
	const [ownerDialogOpen, setOwnerDialogOpen] = useState(false)
	const [configDialogOpen, setConfigDialogOpen] = useState(false)
	const [opening, setOpening] = useState(() => getActiveThemeId(siteContent) === 'bamboo-ink')

	useLayoutEffect(() => {
		if (!opening || !init) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setOpening(false)
			return
		}

		const wasInert = document.body.inert
		document.body.inert = true

		// 只等待本次开场的 CSS 动画，排除常驻的动效和其他页面的过渡。
		let active = true
		const frame = requestAnimationFrame(() => {
			const animations = document.getAnimations().filter(a => a instanceof CSSAnimation && a.animationName.startsWith('bamboo-'))
			Promise.allSettled(animations.map(a => a.finished)).then(() => {
				if (active) setOpening(false)
			})
		})
		return () => {
			active = false
			cancelAnimationFrame(frame)
			document.body.inert = wasInert
		}
	}, [init, opening])

	// 站长专属入口：Ctrl/⌘ + . 解锁或直接打开站点设置，访客无感知。
	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key === '.') {
				e.preventDefault()
				if (unlocked) setConfigDialogOpen(true)
				else setOwnerDialogOpen(true)
			}
		}
		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [unlocked])

	return (
		<>
			<div data-opening={opening || undefined} className='home-cards max-sm:flex max-sm:flex-col max-sm:items-center max-sm:gap-6 max-sm:pt-28 max-sm:pb-20'>
				<ArtCard />
				<HiCard />
				{!maxSM && <ClockCard />}
				{!maxSM && <CalendarCard />}
				{!maxSM && <NoteCard />}
				<ArticleCard />
				{!maxSM && <QuickActions ownerUnlocked={unlocked} onOpenSettings={() => setConfigDialogOpen(true)} />}
				{maxSM && <SocialButtons />}
				<BeianCard />
			</div>
			{configured && (
				<OwnerUnlockDialog
					open={ownerDialogOpen}
					onClose={() => setOwnerDialogOpen(false)}
					onUnlock={unlock}
				/>
			)}
			{unlocked && <ConfigDialog open={configDialogOpen} onClose={() => setConfigDialogOpen(false)} />}
		</>
	)
}
