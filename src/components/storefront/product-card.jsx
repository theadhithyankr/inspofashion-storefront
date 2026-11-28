'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { formatPrice } from '@/lib/format'
import { SoldOutBadge } from './sold-out-badge'

export function ProductCard({ product, priority = false }) {
  const [isHovering, setIsHovering] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const image = product.images?.[0] || product.image_url
  const secondaryImage = product.images?.[1] || null

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div 
        className="relative aspect-[3/4] overflow-hidden bg-cream-100 mb-4 rounded-lg"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Skeleton loading state */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-cream-100 via-cream-50 to-cream-100 animate-pulse z-10" />
        )}

        {/* Primary image */}
        {image && (
          <Image
            src={image}
            alt={product.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            quality={50}
            placeholder="empty"
            onLoad={() => setImageLoaded(true)}
            className={`object-cover transition-all duration-500 ${
              product.is_sold_out ? 'grayscale' : 'group-hover:scale-105'
            } ${isHovering && secondaryImage ? 'opacity-0' : 'opacity-100'}`}
            loading={priority ? 'eager' : 'lazy'}
          />
        )}

        {/* Secondary image on hover */}
        {secondaryImage && (
          <Image
            src={secondaryImage}
            alt={`${product.title} - alternate view`}
            fill
            priority={false}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            quality={50}
            placeholder="empty"
            className={`absolute inset-0 object-cover transition-all duration-500 hidden sm:block ${
              product.is_sold_out ? 'grayscale' : 'group-hover:scale-105'
            } ${isHovering ? 'opacity-100' : 'opacity-0'}`}
            loading="lazy"
          />
        )}

        {/* Soft backdrop blur overlay for sold out */}
        {product.is_sold_out && (
          <div className="absolute inset-0 backdrop-blur-sm bg-black/3 z-10 transition-opacity duration-500 opacity-100" />
        )}

        {/* Featured label */}
        {product.is_featured && (
          <span className="absolute left-4 top-4 bg-rose-400 text-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] z-10 rounded-md">
            Featured
          </span>
        )}

        {/* Sold out badge */}
        {product.is_sold_out && <SoldOutBadge position="center" />}
      </div>

      {/* Product info */}
      <div className="space-y-2.5">
        {/* Product name - editorial feel */}
        <h3 className={`font-display text-base sm:text-lg leading-tight font-normal tracking-tight ${
          product.is_sold_out ? 'text-text-light' : 'text-text-primary group-hover:text-rose-400'
        } transition-colors duration-200`}>
          {product.title}
        </h3>

        {/* Category and price */}
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-[0.1em] text-text-secondary font-medium">
            {product.category}
          </p>
          <p className={`text-sm font-semibold ${
            product.is_sold_out ? 'text-text-light' : 'text-rose-400'
          }`}>
            {formatPrice(product.price)}
          </p>
        </div>

        {/* Colors info - subtle */}
        {product.colors?.length > 0 && (
          <p className="text-xs uppercase tracking-[0.1em] text-text-light font-normal">
            {product.colors.length} colour{product.colors.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </Link>
  )
}
