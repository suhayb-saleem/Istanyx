export const siteConfig = {
  name: 'Istanyx',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://istanyx.vercel.app',
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://istanyx.vercel.app'}/og-image.jpg`,
  description:
    'Istanyx helps Gulf businesses automate operations, build digital products, and scale with AI. From strategy to production — end to end.',
  links: {
    linkedin: 'https://linkedin.com/company/istanyx',
    twitter: 'https://twitter.com/istanyx',
  },
}
