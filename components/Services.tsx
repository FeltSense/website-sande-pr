'use client'

import Image from 'next/image'
import { Home, Key, FileText, TrendingUp, Users, Award } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Venta de Propiedades',
      description: 'Asesoramiento personalizado en la venta de tu propiedad. Valoración profesional, marketing efectivo y negociación experta para obtener el mejor precio.',
      image: '/images/servicios-feature-1770752382069.png'
    },
    {
      icon: Key,
      title: 'Alquiler y Administración',
      description: 'Gestión integral de alquileres. Selección de inquilinos, contratos, cobranzas y mantenimiento. Tu propiedad en manos confiables.',
      image: '/images/servicios-feature-1770752383487.png'
    },
    {
      icon: FileText,
      title: 'Asesoría Legal',
      description: 'Acompañamiento en todos los aspectos legales de la operación. Escrituración, verificaciones dominiales y trámites ante organismos oficiales.',
      featured: false
    },
    {
      icon: TrendingUp,
      title: 'Tasaciones',
      description: 'Valuaciones precisas basadas en análisis de mercado actualizado. Informes detallados para venta, alquiler o inversión.',
      featured: false
    },
    {
      icon: Users,
      title: 'Inversores',
      description: 'Oportunidades de inversión seleccionadas. Análisis de rentabilidad y proyección a futuro para maximizar tu capital.',
      featured: false
    },
    {
      icon: Award,
      title: 'Postventa',
      description: 'Seguimiento post-operación para asegurar tu satisfacción. Porque nuestra relación no termina con la firma del contrato.',
      featured: false
    }
  ]

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <p className="text-primary-600 font-medium mb-4 tracking-wide uppercase text-sm">
            Servicios Profesionales
          </p>
          <h2 className="text-5xl font-light text-gray-900 mb-6">
            Todo lo que necesitás para tu próximo paso inmobiliario
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            Acompañamos cada operación con experiencia, transparencia y compromiso. 
            Más de 112 clientes confían en nosotros para sus decisiones más importantes.
          </p>
        </div>

        {/* Featured Services with Images */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.slice(0, 2).map((service, index) => {
            const Icon = service.icon
            return (
              <div 
                key={index}
                className="group relative bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 shadow-lg">
                      <Icon className="w-7 h-7 text-primary-600" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-100 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.slice(2).map((service, index) => {
            const Icon = service.icon
            return (
              <div 
                key={index}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Trust Badge */}
        <div className="mt-20 p-10 bg-primary-50 rounded-2xl border border-primary-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Tu tranquilidad es nuestra prioridad
              </h3>
              <p className="text-gray-600 font-light">
                Cada servicio está respaldado por nuestro equipo de profesionales matriculados 
                y años de experiencia en el mercado inmobiliario de Buenos Aires.
              </p>
            </div>
            <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-light text-primary-600 mb-1">112+</div>
                <div className="text-sm text-gray-600">Clientes</div>
              </div>
              <div className="w-px h-12 bg-primary-200" />
              <div className="text-center">
                <div className="text-4xl font-light text-primary-600 mb-1">4.7</div>
                <div className="text-sm text-gray-600">Calificación</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}