"use client"

import { SearchIcon } from "lucide-react"
import { Button } from "@/app/theme_2/_components/ui/button"
import { CartPopover } from "@/app/theme_2/_components/carts/cart-popover"
import Link from "next/link"
import { linkHrefs } from "@/app/theme_2/_constants"
import { useTranslations } from "next-intl"

export const Header = () => {
  const t = useTranslations("Theme2.header")
  const tHeaderFooter = useTranslations("Theme2.headerFooter")

  return (
    <header className="py-4 border-b bg-background border-b-[#E7E7E7] sticky top-0 z-40">
      <div className="flex items-center justify-between container">
        <ul className="flex items-center gap-5 font-medium max-md:hidden">
          {linkHrefs.map((link, index) => (
            <li key={index}>
              <Link
                className="hover:text-primary transition-colors"
                href={link.href}
              >
                {tHeaderFooter(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="md:absolute md:left-1/2 md:-translate-x-1/2">
          <Link href="/" className="text-xl font-bold">
            {t("brandLogo")}
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <Button variant="secondary" size="icon" className="size-10.5">
            <span className="sr-only">{t("search")}</span>
            <SearchIcon className="size-6" />
          </Button>
          <CartPopover />
        </div>
      </div>
    </header>
  )
}
