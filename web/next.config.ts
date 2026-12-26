import { NextConfig } from 'next'
import { codeInspectorPlugin } from 'code-inspector-plugin'

const nextConfig: NextConfig = {
	devIndicators: false,
	reactStrictMode: false,
	reactCompiler: true,
	pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
	typescript: {
		ignoreBuildErrors: true
	},
	experimental: {
		scrollRestoration: false
	},
	turbopack: {
		rules: {
			'*.svg': {
				loaders: ['@svgr/webpack'],
				as: '*.js'
			}
			// ...codeInspectorPlugin({
			// 	bundler: 'turbopack'
			// })
		},

		resolveExtensions: ['.mdx', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.json', 'css']
	},
	webpack: config => {
		config.module.rules.push({
			test: /\.svg$/i,
			use: [{ loader: '@svgr/webpack', options: { svgo: false } }]
		})

		return config
	},

	async redirects() {
		return [
			{
				source: '/zh',
				destination: '/',
				permanent: true
			},
			{
				source: '/en',
				destination: '/',
				permanent: true
			},
			{
				source: '/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:title',
				destination: '/blog/:title',
				permanent: true
			}, // migrated-hexo-redirects
			{ source: '/projects', destination: '/blog', permanent: false },
			{ source: '/projects/:path*', destination: '/blog', permanent: false },
			{ source: '/pictures', destination: '/', permanent: false },
			{ source: '/pictures/:path*', destination: '/', permanent: false },
			{ source: '/bloggers', destination: '/links', permanent: false },
			{ source: '/bloggers/:path*', destination: '/links', permanent: false },
			{ source: '/share', destination: '/links', permanent: false },
			{ source: '/share/:path*', destination: '/links', permanent: false },
			{ source: '/snippets', destination: '/blog', permanent: false },
			{ source: '/snippets/:path*', destination: '/blog', permanent: false },
			{ source: '/guide', destination: '/about', permanent: false },
			{ source: '/guide/:path*', destination: '/about', permanent: false },
			{ source: '/image-toolbox', destination: '/', permanent: false },
			{ source: '/write', destination: '/', permanent: false },
			{ source: '/write/:path*', destination: '/', permanent: false }
		]
	}
}

export default nextConfig
