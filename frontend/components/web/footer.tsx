import Link from "next/link"
import {
  ShoppingBag,
} from "lucide-react"

const footerLinks = [
  { name: "Home", href: "/home" },
  { name: "All Products", href: "/products" },
  { name: "Cart", href: "/cart" },
]

export function Footer() {
  return (
    <footer className="border-t dark:bg-slate-950">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/home"
              className="flex items-center gap-2 text-xl font-bold"
            >
              <ShoppingBag className="size-5" />
              ShopHub
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Discover quality products and enjoy a simple,
              secure, and reliable shopping experience.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold">Shop</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} ShopHub. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  )
}