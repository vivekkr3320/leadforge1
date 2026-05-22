import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-12 md:py-16">
      <div className="container grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-sm">
        <div className="space-y-4">
          <div className="font-bold text-xl flex items-center gap-2 tracking-tight">
            <div className="size-6 bg-primary rounded-md flex items-center justify-center">
              <div className="size-3 bg-primary-foreground rounded-full"></div>
            </div>
            LeadForge
          </div>
          <p className="text-muted-foreground text-balance">
            Operational lead infrastructure for serious outbound teams. Search, enrich, verify, and export leads at scale.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Platform</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="#" className="hover:text-foreground">Lead Search</Link></li>
            <li><Link href="#" className="hover:text-foreground">Data Enrichment</Link></li>
            <li><Link href="#" className="hover:text-foreground">Email Verification</Link></li>
            <li><Link href="#" className="hover:text-foreground">API Docs</Link></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Company</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="#" className="hover:text-foreground">About</Link></li>
            <li><Link href="#" className="hover:text-foreground">Blog</Link></li>
            <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
            <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Legal</h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="#" className="hover:text-foreground">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-foreground">Cookie Policy</Link></li>
            <li><Link href="#" className="hover:text-foreground">GDPR</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} LeadForge Inc. All rights reserved.
      </div>
    </footer>
  )
}
