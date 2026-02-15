"use client"
import { SearchIcon } from "lucide-react"
import { Button } from "../ui/button"
import { CartPopover } from "../carts/cart-popover"
import Link from "next/link"
import { linkHrefs } from "../../_constants"
import { useTranslations } from "next-intl"
import { useEffect, useRef } from "react"
import { useDomain } from "../../store/domain"
import { IShopResponse } from "@/app/theme_2/types/shop"
import Image from "next/image"
import { api } from "@/lib/api-client"

export const Header = () => {
  const t = useTranslations("Theme2.header")
  const tHeaderFooter = useTranslations("Theme2.headerFooter")
  const domain = useDomain((state) => state.domain)
  const setDomain = useDomain((state) => state.setDomain)
  const hasFetchedDomain = useRef(false)

  const prepareDomain = (domain: string) => {
    if (domain === "http://localhost:3000/") {
      return "fldemo.store"
    }
    return domain
  }

  useEffect(() => {
    const getDomain = async () => {
      const res = await api.getTyped<
        "/shops/domain",
        { message: string; success: boolean; data: IShopResponse }
      >("/shops/domain", {
        headers: {
          // domain: prepareDomain(window.location.href) ?? "",
        },
      })
      if (res.message === "success") {
        setDomain(res.data)
      }
    }
    // getDomain()
  }, [domain?.shop_id, setDomain])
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
