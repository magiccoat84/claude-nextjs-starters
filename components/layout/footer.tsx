import { FolderGit2, X } from "lucide-react"

import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-sm font-medium">{SITE_CONFIG.name}</p>
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline" className="text-xs">Next.js</Badge>
              <Badge variant="outline" className="text-xs">TypeScript</Badge>
              <Badge variant="outline" className="text-xs">Tailwind v4</Badge>
              <Badge variant="outline" className="text-xs">shadcn/ui</Badge>
            </div>
          </div>

          <Separator className="md:hidden" />

          <div className="flex items-center gap-4">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <FolderGit2 className="size-4" />
            </a>
            <a
              href={SOCIAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <X className="size-4" />
            </a>
          </div>
        </div>

        <Separator className="my-6" />

        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE_CONFIG.name} · v{SITE_CONFIG.version}
        </p>
      </div>
    </footer>
  )
}
