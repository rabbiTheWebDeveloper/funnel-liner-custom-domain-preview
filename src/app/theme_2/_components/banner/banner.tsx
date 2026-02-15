"use client"

import { useCallback, useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { Button } from "../ui/button"
import Link from "next/link"
import { useTranslations } from "next-intl"

export const Banner = () => {
  const t = useTranslations("Theme2.banner")
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const bannerSlides = [
    {
      id: 1,
      title: t("slide1.title"),
      subtitle: t("slide1.subtitle"),
      buttonText: t("slide1.buttonText"),
      buttonLink: "/shop",
      backgroundImage: "/temp/temp-slider-1.png",
    },
    {
      id: 2,
      title: t("slide2.title"),
      subtitle: t("slide2.subtitle"),
      buttonText: t("slide2.buttonText"),
      buttonLink: "/shop",
      backgroundImage: "/temp/temp-slider-1.png",
    },
    {
      id: 3,
      title: t("slide3.title"),
      subtitle: t("slide3.subtitle"),
      buttonText: t("slide3.buttonText"),
      buttonLink: "/shop",
      backgroundImage: "/temp/temp-slider-1.png",
    },
  ]

  useEffect(() => {
    if (!emblaApi) return

    const updateIndex = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    emblaApi.on("select", updateIndex)
    emblaApi.on("reInit", updateIndex)

    return () => {
      emblaApi.off("select", updateIndex)
      emblaApi.off("reInit", updateIndex)
    }
  }, [emblaApi])

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  )

  return (
    <div className="relative overflow-hidden">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {bannerSlides.map((slide) => (
            <div
              key={slide.id}
              className="relative min-w-0 flex-[0_0_100%] h-[600px] md:h-[800px]"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${slide.backgroundImage})`,
                }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />
              </div>

              {/* Content */}
              <div className="relative h-full flex items-center justify-center">
                <div className="container mx-auto px-4 text-center text-white">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-2xl mx-auto leading-[150%]">
                    {slide.title}
                  </h1>
                  <p className="text-base md:text-lg lg:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                    {slide.subtitle}
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="px-8 py-6 text-lg rounded-md"
                  >
                    <Link href={slide.buttonLink}>{slide.buttonText}</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-10">
        {bannerSlides.map((_slide, index) => (
          <button
            key={index}
            type="button"
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === selectedIndex
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/75"
            }`}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
