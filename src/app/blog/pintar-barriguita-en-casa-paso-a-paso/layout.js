import { BlogData } from '@/database/blog/blog_database'

const post = BlogData.find(p => p.slug === 'pintar-barriguita-en-casa-paso-a-paso')

const absoluteImage = post?.image?.startsWith('http')
  ? post.image
  : `https://www.croko.co${post?.image || ''}`

export const metadata = {
  title: `${post?.title || 'Blog'} | Pinta Barriguitas Croko`,
  description: post?.description || '',
  alternates: {
    canonical: 'https://www.croko.co/blog/pintar-barriguita-en-casa-paso-a-paso',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: 'https://www.croko.co/blog/pintar-barriguita-en-casa-paso-a-paso',
    title: post?.title || '',
    description: post?.description || '',
    images: [absoluteImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: post?.title || '',
    description: post?.description || '',
    images: [absoluteImage],
  },
};

export default function PintarBarriguitaEnCasaLayout({ children }) {
  return children;
}
