import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          {children}
        </div>
      </div>
      <div className="hidden lg:flex flex-col justify-between bg-zinc-950 p-12 text-zinc-50">
        <div className="font-bold text-xl flex items-center gap-2">
          <div className="size-8 bg-primary rounded-md flex items-center justify-center">
            <div className="size-4 bg-primary-foreground rounded-full"></div>
          </div>
          LeadForge
        </div>
        <div className="space-y-4 max-w-md">
          <h2 className="text-3xl font-bold">The modern lead infrastructure.</h2>
          <p className="text-zinc-400">
            "LeadForge replaced three different tools in our outbound stack. The API is incredibly fast, and the data accuracy is unmatched in the industry."
          </p>
          <div className="pt-4 flex items-center gap-4">
            <div className="size-10 rounded-full bg-zinc-800"></div>
            <div>
              <p className="font-medium">Sarah Jenkins</p>
              <p className="text-sm text-zinc-500">VP of Growth @ TechFlow</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
