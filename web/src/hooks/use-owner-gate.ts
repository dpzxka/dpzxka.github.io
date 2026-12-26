'use client'

import { useEffect, useState } from 'react'

const OWNER_FLAG = 'xkadpz:owner'
const OWNER_HASH = process.env.NEXT_PUBLIC_OWNER_HASH || ''

export async function verifyOwnerPassphrase(passphrase: string): Promise<boolean> {
	if (!OWNER_HASH || !passphrase.trim()) return false
	const bytes = new TextEncoder().encode(passphrase.trim())
	const digest = await crypto.subtle.digest('SHA-256', bytes)
	const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
	return hex.toLowerCase() === OWNER_HASH.toLowerCase()
}

export function useOwnerGate() {
	const [unlocked, setUnlocked] = useState(false)

	useEffect(() => {
		try {
			setUnlocked(sessionStorage.getItem(OWNER_FLAG) === '1')
		} catch {
			// sessionStorage may be unavailable in private contexts.
		}
	}, [])

	const unlock = async (passphrase: string) => {
		const ok = await verifyOwnerPassphrase(passphrase)
		if (ok) {
			try {
				sessionStorage.setItem(OWNER_FLAG, '1')
			} catch {
				// Keep unlock state in memory for this tab only.
			}
			setUnlocked(true)
		}
		return ok
	}

	const lock = () => {
		try {
			sessionStorage.removeItem(OWNER_FLAG)
		} catch {
			// ignore
		}
		setUnlocked(false)
	}

	return { unlocked, unlock, lock, configured: Boolean(OWNER_HASH) }
}
