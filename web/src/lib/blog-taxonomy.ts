import type { BlogIndexItem } from '@/app/blog/types'

export type BlogCategory = {
	name: string
	description: string
	tone: 'coral' | 'sage' | 'lavender'
}

export const blogCategories: BlogCategory[] = [
	{
		name: '鸿蒙开发',
		description: 'HarmonyOS、ArkTS、ArkUI 与端侧工程实践',
		tone: 'coral'
	},
	{
		name: 'Android',
		description: 'Android 基础、系统原理与工程经验',
		tone: 'sage'
	},
	{
		name: 'Java',
		description: 'Java 基础语法、面向对象与常用机制',
		tone: 'lavender'
	}
]

export function getBlogCategory(post: Pick<BlogIndexItem, 'tags' | 'title'>) {
	const tags = post.tags.map(tag => tag.trim().toLowerCase())

	if (tags.some(tag => ['harmonyos', 'arkts', '鸿蒙', '鸿蒙开发', 'ohpm'].includes(tag)) || post.title.includes('鸿蒙')) {
		return '鸿蒙开发'
	}
	if (tags.includes('android') || post.title.toLowerCase().includes('android')) return 'Android'
	if (tags.includes('java') || post.title.toLowerCase().includes('java')) return 'Java'
	return '其他'
}
