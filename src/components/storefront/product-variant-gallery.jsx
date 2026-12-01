'use client'

import { useMemo, useState, useRef } from 'react'
import Image from 'next/image'
import { getProductVariantColors, getProductVariantImages } from '@/lib/format'

function normalizeColorForCompare(value = '') {
  return value?.toString().trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
}

function getDisplayColor(product, color) {
  const normalizedColor = normalizeColorForCompare(color)
  const declaredColor = product.colors?.find((item) => normalizeColorForCompare(item) === normalizedColor)
  return declaredColor || color
}

export function ProductVariantGallery({ product, selectedColor, onColorChange }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [imageErrors, setImageErrors] = useState(new Set())
  
  const containerRef = useRef(null)
  const sliderRef = useRef(null)
  const touchStartRef = useRef(0)
  const touchEndRef = useRef(0)

  const variantMap = useMemo(() => product.variantMap || {}, [product.variantMap])

  const colors = useMemo(() => {
    const variantEntries = Object.values(variantMap)
    if (variantEntries.length > 0) {
      return variantEntries.map((v) => v.color).filter(Boolean)
    }
    const declared = product.colors?.filter(Boolean) || []
    if (declared.length > 0) return declared
    return getProductVariantColors(product)
  }, [variantMap, product])

  const activeColor = colors.find((color) => normalizeColorForCompare(color) === normalizeColorForCompare(selectedColor)) || colors[0] || ''
  const [galleryColor, setGalleryColor] = useState(activeColor)
  if (galleryColor !== activeColor) {
    setGalleryColor(activeColor)
    setCurrentIndex(0)
    setIsAnimating(false)
    setImageErrors(new Set())
  }

  const mappedImages = activeColor ? getProductVariantImages(product, activeColor) : []
  const allImages = mappedImages.length > 0 ? mappedImages : product.images || []
  
  // Filter out images that have errored
  const galleryImages = allImages.filter((img) => !imageErrors.has(img))
<<<<<<< HEAD

  // Reset when color changes
  useEffect(() => {
    setCurrentIndex(0)
    setIsAnimating(false)
    setImageErrors(new Set())
  }, [activeColor])
=======
  const visibleIndex = Math.min(currentIndex, Math.max(0, galleryImages.length - 1))
>>>>>>> 7da3b2f (Fix storefront image delivery without Vercel optimization)

  // Handle touch start
  const handleTouchStart = (e) => {
    touchStartRef.current = e.changedTouches[0].screenX
    touchEndRef.current = e.changedTouches[0].screenX
  }

  // Handle touch move
  const handleTouchMove = (e) => {
    touchEndRef.current = e.changedTouches[0].screenX
  }

  // Handle touch end
  const handleTouchEnd = () => {
    if (isAnimating) return
    if (galleryImages.length <= 1) return

    const swipeThreshold = 50
    const diff = touchStartRef.current - touchEndRef.current

    if (Math.abs(diff) > swipeThreshold) {
      setIsAnimating(true)
      if (diff > 0) {
<<<<<<< HEAD
        setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
      } else {
        setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
=======
        // Swiped left - next image
        setCurrentIndex((visibleIndex + 1) % galleryImages.length)
      } else {
        // Swiped right - prev image
        setCurrentIndex((visibleIndex - 1 + galleryImages.length) % galleryImages.length)
>>>>>>> 7da3b2f (Fix storefront image delivery without Vercel optimization)
      }
      setTimeout(() => setIsAnimating(false), 500)
    }

    touchStartRef.current = 0
    touchEndRef.current = 0
  }

  if (galleryImages.length === 0) {
    return (
      <div className="w-full bg-cream-100 rounded-lg" style={{ aspectRatio: '3 / 4' }} />
    )
  }

  return (
    <div className="w-full">
      {/* Gallery Container */}
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-lg bg-cream-100 cursor-grab active:cursor-grabbing select-none"
        style={{ aspectRatio: '3 / 4' }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slider */}
        <div
          ref={sliderRef}
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${visibleIndex * 100}%)`,
          }}
        >
          {galleryImages.map((image, idx) => (
            <div
              key={`${image}-${idx}`}
              className="relative w-full h-full flex-shrink-0 flex items-center justify-center bg-cream-100"
            >
              <Image
                src={image}
                alt={`${product.title} - image ${idx + 1}`}
                fill
<<<<<<< HEAD
                priority={idx === 0}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 60vw"
                quality={75}
=======
                loading={idx === visibleIndex ? 'eager' : 'lazy'}
                fetchPriority={idx === visibleIndex ? 'high' : 'low'}
>>>>>>> 7da3b2f (Fix storefront image delivery without Vercel optimization)
                className="object-cover"
                draggable="false"
                onError={() => {
                  setImageErrors((prev) => new Set([...prev, image]))
                }}
              />
            </div>
          ))}
        </div>

        {/* Counter */}
        {galleryImages.length > 1 && (
          <div className="absolute bottom-4 left-4 z-20 bg-black/50 backdrop-blur-sm text-white px-3 py-1.5 rounded text-xs sm:text-sm font-medium">
            {visibleIndex + 1}/{galleryImages.length}
          </div>
        )}

        {/* Dots */}
        {galleryImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2 px-3 py-2 bg-black/30 backdrop-blur-sm rounded-full">
            {galleryImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true)
                    setCurrentIndex(idx)
                    setTimeout(() => setIsAnimating(false), 500)
                  }
                }}
                className={`transition-all duration-300 rounded-full h-2 ${
                  idx === visibleIndex
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/60 hover:bg-white/80'
                }`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Color Selection */}
      {colors.length > 0 && (
        <div className="mt-6 rounded-lg border border-border-light bg-cream-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-secondary">Colour</p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                {activeColor ? `Selected: ${getDisplayColor(product, activeColor)}` : 'Choose a colour'}
              </p>
            </div>
            {mappedImages.length > 0 && (
              <p className="text-xs text-text-light">{mappedImages.length} image{mappedImages.length > 1 ? 's' : ''}</p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            {colors.map((color) => {
              const normalizedColor = normalizeColorForCompare(color)
              const isActive = normalizedColor === normalizeColorForCompare(activeColor)
              const variant = variantMap[normalizedColor]
              const isOutOfStock = variant?.stock <= 0

              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => !isOutOfStock && onColorChange?.(color)}
                  disabled={isOutOfStock}
                  aria-pressed={isActive}
                  aria-label={`${color}${isOutOfStock ? ' (out of stock)' : ''}`}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'border-rose-400 bg-rose-50 text-rose-400'
                      : isOutOfStock
                        ? 'border-border-light bg-cream-100 text-text-light cursor-not-allowed opacity-50'
                        : 'border-border-light bg-white text-text-primary hover:border-rose-250 hover:bg-rose-50'
                  }`}
                >
                  <span className="flex flex-col items-start">
                    <span>{getDisplayColor(product, color)}</span>
                    {isOutOfStock && (
                      <span className="text-xs opacity-75">Out of stock</span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
