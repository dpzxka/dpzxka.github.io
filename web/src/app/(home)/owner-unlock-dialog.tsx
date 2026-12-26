'use client'

import { useState, type FormEvent } from 'react'
import { DialogModal } from '@/components/dialog-modal'
import { LockKeyhole } from 'lucide-react'

interface OwnerUnlockDialogProps {
	open: boolean
	onClose: () => void
	onUnlock: (passphrase: string) => Promise<boolean>
}

export default function OwnerUnlockDialog({ open, onClose, onUnlock }: OwnerUnlockDialogProps) {
	const [passphrase, setPassphrase] = useState('')
	const [error, setError] = useState('')
	const [busy, setBusy] = useState(false)

	const submit = async (e: FormEvent) => {
		e.preventDefault()
		if (busy) return
		setBusy(true)
		setError('')
		const ok = await onUnlock(passphrase)
		setBusy(false)
		if (ok) {
			setPassphrase('')
			onClose()
		} else {
			setError('口令不对，再试一次')
		}
	}

	return (
		<DialogModal open={open} onClose={onClose} className='w-full max-w-[340px]'>
			<form
				onSubmit={submit}
				className='rounded-2xl border border-border bg-card p-6 shadow-[0_18px_60px_rgba(62,47,42,0.18)] backdrop-blur-xl'>
				<div className='flex items-center gap-2 text-primary'>
					<LockKeyhole size={18} className='text-brand' />
					<h2 className='font-averia text-lg font-medium'>站点设置</h2>
				</div>
				<p className='mt-2 text-xs leading-relaxed text-secondary'>仅限站长本人解锁，访客看不到设置入口。</p>
				<input
					type='password'
					autoFocus
					value={passphrase}
					onChange={e => {
						setPassphrase(e.target.value)
						if (error) setError('')
					}}
					placeholder='输入站长口令'
					aria-label='站长口令'
					className='mt-4 w-full rounded-xl border border-border bg-white/80 px-3.5 py-2.5 text-sm text-primary outline-none placeholder:text-secondary/60 focus:border-brand'
				/>
				{error && <p className='mt-2 text-xs text-brand'>{error}</p>}
				<div className='mt-5 flex justify-end gap-2'>
					<button type='button' onClick={onClose} className='rounded-xl px-3.5 py-2 text-xs text-secondary hover:text-primary'>
						取消
					</button>
					<button type='submit' disabled={busy} className='brand-btn !h-auto !rounded-xl !px-4 !py-2 !text-xs disabled:opacity-60'>
						{busy ? '验证中…' : '解锁'}
					</button>
				</div>
			</form>
		</DialogModal>
	)
}
