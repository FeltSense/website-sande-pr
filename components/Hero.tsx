'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Phone, ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-main-hero-1770752373760.png"
          alt="Buenos Aires Real Estate"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 sm:py-40">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((star) => (
                <Star key={star} className="w-4 h-4 fill-accent-400 text-accent-400" />
              ))}
              <Star className="w-4 h-4 fill-accent-400/70 text-accent-400/70" />
            </div>
            <span className="text-white/90 text-sm font-light">4.7 • 112+ clientes satisfechos</span>
          </div>

          {/* Headline */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-light leading-tight text-white mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Tu inmobiliaria de{' '}
            <span className="font-semibold text-primary-400">confianza</span> en Buenos Aires
          </h1>

          {/* Subheadline */}
          <p
            className={`text-xl sm:text-2xl text-white/80 font-light leading-relaxed mb-12 max-w-2xl transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Más de una década conectando personas con sus hogares ideales. Experiencia, compromiso y conocimiento del mercado porteño.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {/* Primary CTA */}
            <Link
              href="tel:+541148263833"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              <span>Llamar: +54 11 4826-3833</span>
            </Link>

            {/* Secondary CTA */}
            <Link
              href="#features"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <span>Conocer más</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={`flex flex-wrap items-center gap-8 mt-16 pt-8 border-t border-white/10 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div>
              <div className="text-3xl font-light text-white mb-1">112+</div>
              <div className="text-sm text-white/60 font-light">Clientes felices</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-light text-white mb-1">4.7★</div>
              <div className="text-sm text-white/60 font-light">Calificación promedio</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-light text-white mb-1">10+</div>
              <div className="text-sm text-white/60 font-light">Años de experiencia</div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Overlay Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  )
}