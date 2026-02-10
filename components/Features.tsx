'use client'

import Image from 'next/image'
import { Award, Users, MapPin, Home, FileText, TrendingUp } from 'lucide-react'
import { useState } from 'react'

export default function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const features = [
    {
      icon: Award,
      title: 'Experiencia Comprobada',
      description: 'Más de 112 clientes satisfechos confían en nuestro conocimiento del mercado inmobiliario de Buenos Aires.',
      stat: '4.7★'
    },
    {
      icon: Users,
      title: 'Atención Personalizada',
      description: 'Servicio profesional y cercano en cada operación, acompañándote desde el primer contacto hasta la firma.',
      stat: '112+'
    },
    {
      icon: MapPin,
      title: 'Ubicación Estratégica',
      description: 'Oficina en Palermo para brindarte un servicio accesible y conocimiento profundo de la zona.',
      stat: 'Palermo'
    },
    {
      icon: Home,
      title: 'Amplia Cartera',
      description: 'Propiedades en venta y alquiler en las mejores ubicaciones de Buenos Aires, adaptadas a tus necesidades.',
      stat: 'Venta & Alquiler'
    },
    {
      icon: FileText,
      title: 'Asesoramiento Integral',
      description: 'Te guiamos en cada etapa: valuación, documentación, negociación y escrituración.',
      stat: '360°'
    },
    {
      icon: TrendingUp,
      title: 'Conocimiento del Mercado',
      description: 'Análisis actualizado de tendencias y precios para que tomes las mejores decisiones de inversión.',
      stat: 'Market Intel'
    }
  ]

  return (
    <section id="features" className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <h2 className="text-4xl font-semibold text-gray-900 tracking-tight lg:text-5xl">
            Por qué elegir SANDE Propiedades
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Tu inmobiliaria de confianza en Buenos Aires. Experiencia, profesionalismo y compromiso con cada cliente.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative bg-white border border-gray-200 rounded-lg p-8 transition-all duration-300 hover:border-primary-500 hover:shadow-md"
              >
                {/* Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-50 text-primary-500 transition-colors duration-300 group-hover:bg-primary-500 group-hover:text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-primary-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {feature.stat}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover indicator */}
                <div 
                  className="absolute bottom-0 left-0 h-1 bg-primary-500 transition-all duration-300 rounded-b-lg"
                  style={{ width: hoveredIndex === index ? '100%' : '0%' }}
                />
              </div>
            )
          })}
        </div>

        {/* Supporting Images */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-sm">
            <Image
              src="/images/servicios-feature-1770752374065.png"
              alt="Servicios profesionales de SANDE Propiedades"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-sm">
            <Image
              src="/images/servicios-feature-1770752374499.png"
              alt="Equipo profesional y atención personalizada"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-24 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary-50 rounded-full">
            <Award className="w-5 h-5 text-primary-500" />
            <span className="text-sm font-medium text-gray-900">
              Más de 112 clientes satisfechos nos respaldan
            </span>
            <span className="text-sm font-semibold text-primary-500">
              4.7★
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}