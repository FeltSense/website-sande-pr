import Link from 'next/link';
import { Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-semibold text-white mb-4">
              SANDE Propiedades
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-md">
              Tu inmobiliaria de confianza en Buenos Aires con más de 112 clientes 
              satisfechos y 4.7 estrellas de calificación.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="text-white font-medium">4.7</span>
              </div>
              <span>•</span>
              <span>112+ clientes</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-medium mb-4">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="#servicios" 
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Servicios
                </Link>
              </li>
              <li>
                <Link 
                  href="#nosotros" 
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link 
                  href="#contacto" 
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-medium mb-4">Contacto</h4>
            <div className="space-y-4">
              <a 
                href="tel:+541148263833" 
                className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors duration-200 group"
              >
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500 group-hover:text-primary-400 transition-colors" />
                <span>+54 11 4826-3833</span>
              </a>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-primary-500" />
                <span className="leading-relaxed">
                  Billinghurst 1575, C1425DTE<br />
                  Cdad. Autónoma de Buenos Aires<br />
                  Argentina
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} SANDE Propiedades. Todos los derechos reservados.
            </p>
            <p className="text-slate-500 text-sm">
              Buenos Aires, Argentina
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}