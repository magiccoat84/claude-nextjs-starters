export const SITE_CONFIG = {
  name: "Next Starter Kit",
  description: "Next.js + TypeScript + Tailwind CSS v4 + shadcn/ui 기반 모던 웹 스타터킷",
  version: "1.0.0",
  author: "Next Starter Kit",
} as const

export const NAV_ITEMS = [
  { label: "홈", href: "/" },
  { label: "기능", href: "#features" },
  { label: "컴포넌트", href: "#showcase" },
] as const

export const SOCIAL_LINKS = {
  github: "https://github.com",
  twitter: "https://twitter.com",
} as const
