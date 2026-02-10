'use client';

import { useState } from 'react';
import { Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    alert('¡Gracias por contactarnos! Nos pondremos en contacto a la brevedad.');
    setFormData({ name: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-neutral-900 mb-4">
            Contactanos
          </h2>
          <p className="text-lg text-neutral-600 font-light">
            Estamos para ayudarte a encontrar la propiedad ideal. Dejanos tu consulta y nos comunicaremos a la brevedad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="+54 11 XXXX-XXXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                  placeholder="Contanos qué propiedad estás buscando o qué consulta tenés..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-500 text-white px-8 py-4 rounded-lg font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Enviando...</span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Enviar mensaje</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="lg:pl-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-100">
              <h3 className="text-2xl font-light text-neutral-900 mb-8">
                Información de contacto
              </h3>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-50 rounded-lg p-3 flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-neutral-500 mb-1">Teléfono</h4>
                    <a 
                      href="tel:+541148263833" 
                      className="text-lg text-neutral-900 hover:text-primary-500 transition-colors"
                    >
                      +54 11 4826-3833
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary-50 rounded-lg p-3 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-neutral-500 mb-1">Dirección</h4>
                    <address className="text-lg text-neutral-900 not-italic leading-relaxed">
                      Billinghurst 1575, C1425DTE<br />
                      Cdad. Autónoma de Buenos Aires,<br />
                      Argentina
                    </address>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-neutral-100">
                <p className="text-sm text-neutral-600 font-light leading-relaxed">
                  Nuestro horario de atención es de lunes a viernes de 9:00 a 18:00 hs. También podés visitarnos en nuestra oficina con cita previa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}