'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Excelente atención desde el primer contacto. Me ayudaron a encontrar el departamento perfecto en Palermo en menos de dos semanas. Muy profesionales y conocedores del mercado porteño.",
      name: "María González",
      role: "Compradora - Palermo",
      rating: 5,
      image: "/images/testimonial-testimonios-0-1770752365893.jpg"
    },
    {
      quote: "La mejor experiencia que tuve vendiendo una propiedad. El equipo de SANDE se encargó de todo el proceso y lograron vender mi casa en Belgrano por encima del precio estimado.",
      name: "Roberto Fernández",
      role: "Vendedor - Belgrano",
      rating: 5,
      image: "/images/testimonial-testimonios-0-1770752367323.jpg"
    },
    {
      quote: "Confié en ellos para el alquiler de mi departamento y no me arrepiento. Muy transparentes, honestos y siempre disponibles para consultas. Los recomiendo totalmente.",
      name: "Lucía Martínez",
      role: "Propietaria - Caballito",
      rating: 5,
      image: "/images/testimonial-testimonios-0-1770752368079.jpg"
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Más de 112 clientes satisfechos confían en nosotros
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>

              <blockquote className="mb-8">
                <p className="text-gray-700 leading-relaxed font-light">
                  "{testimonial.quote}"
                </p>
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 font-light">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 px-8 py-6 bg-white rounded-lg shadow-sm">
            <div>
              <div className="text-4xl font-light text-primary-500 mb-1">
                112+
              </div>
              <div className="text-sm text-gray-600 font-light">
                Clientes satisfechos
              </div>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-4xl font-light text-primary-500">
                  4.7
                </span>
                <Star className="w-6 h-6 fill-accent-500 text-accent-500" />
              </div>
              <div className="text-sm text-gray-600 font-light">
                Calificación promedio
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}