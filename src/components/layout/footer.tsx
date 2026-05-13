import Link from "next/link";
import { Landmark } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-10 grid gap-6 md:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Landmark className="h-5 w-5 text-primary" />
            Finnowell
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">
            Digital business lending for India's growth-stage operators.
          </p>
        </div>
        <div className="text-sm">
          <div className="font-medium mb-3">Product</div>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="/#how">How it works</Link></li>
            <li><Link href="/#features">Features</Link></li>
            <li><Link href="/register">Apply</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="font-medium mb-3">Company</div>
          <ul className="space-y-2 text-muted-foreground">
            <li>support@finnowell.example</li>
            <li>+91 22 0000 0000</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-xs text-muted-foreground flex justify-between">
          <span>© {new Date().getFullYear()} Finnowell</span>
          <span>All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
