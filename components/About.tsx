'use client'

import Image from 'next/image'
import { Home, Users, Star, Award } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block px-4 py-2 bg-primary-50 rounded-full mb-6">
              <span className="text-primary-600 font-medium text-sm">Nuestra Historia</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6">
              Más que una inmobiliaria,{' '}
              <span className="font-semibold text-primary-600">tu socio de confianza</span>
            </h2>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p className="text-lg">
                En SANDE Propiedades entendemos que comprar, vender o alquilar una propiedad 
                es una de las decisiones más importantes de tu vida. Por eso, nos dedicamos 
                a acompañarte en cada paso del proceso con profesionalismo y compromiso.
              </p>
              
              <p>
                Con años de experiencia en el mercado inmobiliario de Buenos Aires, conocemos 
                cada barrio, cada oportunidad y cada detalle que hace la diferencia. Nuestro 
                equipo está formado por profesionales apasionados que trabajan para encontrar 
                la solución perfecta para vos.
              </p>
              
              <p>
                Lo que nos distingue es nuestra cercanía: no somos solo intermediarios, somos 
                asesores que construyen relaciones de largo plazo. Cada cliente es único, y 
                así tratamos cada propiedad y cada negociación.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="border-l-2 border-primary-500 pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-5 h-5 text-primary-600" />
                  <span className="text-3xl font-semibold text-gray-900">112+</span>
                </div>
                <p className="text-sm text-gray-600">Clientes Satisfechos</p>
              </div>

              <div className="border-l-2 border-accent-500 pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-5 h-5 text-accent-600" />
                  <span className="text-3xl font-semibold text-gray-900">4.7</span>
                </div>
                <p className="text-sm text-gray-600">Calificación Promedio</p>
              </div>

              <div className="border-l-2 border-secondary-500 pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <Home className="w-5 h-5 text-secondary-600" />
                  <span className="text-3xl font-semibold text-gray-900">500+</span>
                </div>
                <p className="text-sm text-gray-600">Propiedades Gestionadas</p>
              </div>

              <div className="border-l-2 border-primary-500 pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-5 h-5 text-primary-600" />
                  <span className="text-3xl font-semibold text-gray-900">10+</span>
                </div>
                <p className="text-sm text-gray-600">Años de Experiencia</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/nosotros-background-1770752382377.png"
              alt="Equipo de SANDE Propiedades en Buenos Aires"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Nuestros <span className="font-semibold text-primary-600">Valores</span>
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Los principios que guían cada decisión y cada relación que construimos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Confianza</h4>
              <p className="text-gray-600 leading-relaxed">
                Construimos relaciones basadas en la transparencia, honestidad y compromiso 
                con tus intereses.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-accent-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Cercanía</h4>
              <p className="text-gray-600 leading-relaxed">
                No somos una empresa más: te conocemos, te escuchamos y trabajamos para vos 
                como si fueras familia.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-6">
                <Home className="w-6 h-6 text-secondary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Experiencia</h4>
              <p className="text-gray-600 leading-relaxed">
                Conocemos Buenos Aires como la palma de nuestra mano. Cada barrio, cada 
                oportunidad, cada detalle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}