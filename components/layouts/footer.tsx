import Image from "next/image"

interface FooterProps {
  language?: "en" | "am"
}

export function Footer({ language = "en" }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container flex flex-col items-center justify-center gap-4 py-8 px-4">
        <Image src="/woldia-logo.jpg" alt="Woldia University Logo" width={64} height={64} className="rounded-full" />
        <div className="text-center">
          <p className="text-sm font-semibold text-foreground">
            {language === "en" ? "Woldia University" : "ወልድያ ዩኒቨርሲቲ"}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {language === "en" ? "Teacher Performance Evaluation System" : "የመምህራን አፈጻጸም ግምገማ ስርዓት"}
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {language === "en" ? "All rights reserved" : "መብቱ በህግ የተጠበቀ"}
        </p>
      </div>
    </footer>
  )
}
