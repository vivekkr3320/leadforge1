import Link from "next/link"
import { Button, buttonVariants } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="font-bold text-xl flex items-center gap-2 tracking-tight">
            <div className="size-7 bg-primary rounded-md flex items-center justify-center shadow-sm">
              <div className="size-3.5 bg-primary-foreground rounded-full"></div>
            </div>
            LeadForge
          </Link>
          <nav className="hidden md:flex items-center gap-6 ml-10 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <Link href="#api" className="hover:text-foreground transition-colors">API</Link>
            <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
            <Link href="#faq" className="hover:text-foreground transition-colors">FAQ</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4">
            Sign In
          </Link>
          <Link href="/dashboard" className={buttonVariants({ className: "rounded-full px-6" })}>
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}
