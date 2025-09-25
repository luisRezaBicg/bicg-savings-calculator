import React, { useState } from 'react';

interface ContactFormProps {
  calculatorResults?: {
    ahorroCostes: number;
    productividadHoras: number;
    capacidadCrecimiento: number;
    incidenciasHoras: number;
    sostenibilidadKg: number;
    sostenibilidadTon: number | null;
  };
  metros?: number;
  personas?: number;
  show: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ calculatorResults, metros, personas, show }) => {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    company: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [notification, setNotification] = useState<{
    show: boolean;
    type: 'success' | 'error';
    message: string;
  }>({ show: false, type: 'success', message: '' });

  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const sendEmailData = async () => {
    try {
      // Generar contenido HTML del email
      const generateEmailHTML = () => {
        if (!calculatorResults || !metros || !personas) return '';
        
        return `
          <!DOCTYPE html>
          <html lang="es">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BICG - Nuevo Lead Calculadora</title>
            <style>
              body { font-family: 'Raleway', 'Roboto', Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; }
              .container { max-width: 800px; margin: 0 auto; background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
              .header { background: linear-gradient(135deg, #1e293b, #334155); color: white; padding: 30px; text-align: center; }
              .header h1 { margin: 0; font-size: 28px; font-weight: bold; }
              .header p { margin: 10px 0 0; font-size: 16px; opacity: 0.9; }
              .content { padding: 30px; }
              .section { margin-bottom: 30px; }
              .section h2 { color: #1e293b; font-size: 20px; margin-bottom: 15px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; }
              .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 20px; }
              .contact-item { background: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #2F7EFF; }
              .contact-item strong { color: #1e293b; display: block; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px; }
              .contact-item span { color: #64748b; font-size: 16px; }
              .office-info { background: #eff6ff; padding: 20px; border-radius: 8px; border-left: 4px solid #2F7EFF; margin-bottom: 20px; }
              .office-info h3 { margin: 0 0 15px; color: #2F7EFF; font-size: 18px; }
              .office-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
              .office-stat { text-align: center; }
              .office-stat .number { font-size: 24px; font-weight: bold; color: #2F7EFF; }
              .office-stat .label { font-size: 14px; color: #64748b; margin-top: 5px; }
              .savings-highlight { background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 25px; border-radius: 12px; text-align: center; margin-bottom: 25px; }
              .savings-highlight .amount { font-size: 36px; font-weight: bold; margin-bottom: 10px; }
              .savings-highlight .description { font-size: 16px; opacity: 0.9; }
              .benefits-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; }
              .benefit-card { background: white; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px; text-align: center; }
              .benefit-card .icon { font-size: 32px; margin-bottom: 10px; }
              .benefit-card .value { font-size: 20px; font-weight: bold; color: #1e293b; margin-bottom: 5px; }
              .benefit-card .label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
              .footer { background: #f8fafc; padding: 20px; text-align: center; color: #64748b; font-size: 12px; border-top: 1px solid #e2e8f0; }
              .timestamp { color: #94a3b8; font-size: 14px; margin-top: 20px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🏢 Nuevo Lead - Calculadora BICG</h1>
                <p>Un potencial cliente ha calculado su ahorro de oficina</p>
              </div>
              <div class="content">
                <div class="section">
                  <h2>👤 Información de Contacto</h2>
                  <div class="contact-grid">
                    <div class="contact-item">
                      <strong>Nombre</strong>
                      <span>${formData.name}</span>
                    </div>
                    <div class="contact-item">
                      <strong>Cargo</strong>
                      <span>${formData.position}</span>
                    </div>
                    <div class="contact-item">
                      <strong>Empresa</strong>
                      <span>${formData.company}</span>
                    </div>
                    <div class="contact-item">
                      <strong>Email</strong>
                      <span><a href="mailto:${formData.email}" style="color: #2F7EFF; text-decoration: none;">${formData.email}</a></span>
                    </div>
                    <div class="contact-item">
                      <strong>Teléfono</strong>
                      <span><a href="tel:${formData.phone}" style="color: #2F7EFF; text-decoration: none;">${formData.phone}</a></span>
                    </div>
                  </div>
                </div>
                <div class="section">
                  <h2>🏢 Datos de la Oficina</h2>
                  <div class="office-info">
                    <h3>Configuración Actual</h3>
                    <div class="office-stats">
                      <div class="office-stat">
                        <div class="number">${formatNumber(metros)}</div>
                        <div class="label">Metros Cuadrados</div>
                      </div>
                      <div class="office-stat">
                        <div class="number">${formatNumber(personas)}</div>
                        <div class="label">Empleados</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="section">
                  <h2>💰 Resultados de la Calculadora</h2>
                  <div class="savings-highlight">
                    <div class="amount">${formatNumber(calculatorResults.ahorroCostes)} €</div>
                    <div class="description">Ahorro Anual Estimado</div>
                  </div>
                  <div class="benefits-grid">
                    <div class="benefit-card">
                      <div class="icon">⏱️</div>
                      <div class="value">${formatNumber(Math.round(calculatorResults.productividadHoras))}</div>
                      <div class="label">Horas Productividad</div>
                    </div>
                    <div class="benefit-card">
                      <div class="icon">👥</div>
                      <div class="value">${calculatorResults.capacidadCrecimiento > 0 ? '+' + formatNumber(calculatorResults.capacidadCrecimiento) : '0'}</div>
                      <div class="label">Personas Adicionales</div>
                    </div>
                    <div class="benefit-card">
                      <div class="icon">🔧</div>
                      <div class="value">${formatNumber(calculatorResults.incidenciasHoras)}</div>
                      <div class="label">Horas Sin Incidencias</div>
                    </div>
                    <div class="benefit-card">
                      <div class="icon">🌱</div>
                      <div class="value">${formatNumber(calculatorResults.sostenibilidadKg)}</div>
                      <div class="label">KG CO₂ Reducido</div>
                    </div>
                  </div>
                </div>
                <div class="timestamp">
                  📅 Calculado el: ${new Date().toLocaleDateString('es-ES', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
              <div class="footer">
                <p>📧 Este email fue generado automáticamente desde la Calculadora BICG</p>
                <p>🌐 <a href="https://bicg.com" style="color: #2F7EFF; text-decoration: none;">bicg.com</a></p>
              </div>
            </div>
          </body>
          </html>
        `;
      };

      // Preparar respuestas de la encuesta
      const surveyAnswers = [];
      
      if (metros) {
        surveyAnswers.push({
          questionId: 1,
          selectedOptions: null,
          openAnswer: String(metros)
        });
      }
      
      if (personas) {
        surveyAnswers.push({
          questionId: 2,
          selectedOptions: null,
          openAnswer: String(personas)
        });
      }
      
      // Preparar payload para Strapi
      const payload = {
        contactInformation: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          comments: `Cargo: ${formData.position}. Cálculo realizado el ${new Date().toLocaleDateString('es-ES')}`
        },
        surveyData: {
          surveyId: 1, // ID de "Office Savings Calculator" en Strapi
          answers: surveyAnswers
        },
        emailContent: generateEmailHTML()
      };

      console.log('Enviando datos a Strapi:', payload);

      // Enviar a la API externa
      // const response = await fetch('https://z958kf86-1337.usw3.devtunnels.ms/api/survey-submissions/submit', {
      const response = await fetch('http://localhost:3001/api/submit-survey', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      console.log('Respuesta de Strapi:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error de Strapi:', errorText);
        throw new Error(`Strapi respondió con status ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      console.log('Datos enviados exitosamente a Strapi');

      setNotification({
        show: true,
        type: 'success',
        message: '¡Datos enviados correctamente! Nos pondremos en contacto contigo pronto.'
      });
      
      // Resetear formulario
      setFormData({
        name: '',
        position: '',
        company: '',
        email: '',
        phone: ''
      });
      setAcceptedPolicy(false);
      
      // Ocultar notificación después de 5 segundos
      setTimeout(() => {
        setNotification({ show: false, type: 'success', message: '' });
      }, 5000);

    } catch (error) {
      console.error('Error enviando a Strapi:', error);
      setNotification({
        show: true,
        type: 'error',
        message: 'Error enviando los datos. Por favor, inténtalo de nuevo.'
      });
      
      // Ocultar notificación después de 5 segundos
      setTimeout(() => {
        setNotification({ show: false, type: 'error', message: '' });
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio';
    if (!formData.position.trim()) newErrors.position = 'El cargo es obligatorio';
    if (!formData.company.trim()) newErrors.company = 'La empresa es obligatoria';
    if (!formData.phone.trim()) newErrors.phone = 'El teléfono es obligatorio';
    
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Introduce un email válido';
    }
    
    if (!acceptedPolicy) {
      newErrors.policy = 'Debes aceptar la política de privacidad';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    setIsSubmitting(true);

    // Enviar datos al servidor Strapi
    sendEmailData();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name: fieldName, value } = e.target;
    
    if (errors[fieldName]) {
      setErrors(prev => ({...prev, [fieldName]: ''}));
    }
    
    setFormData({
      ...formData,
      [fieldName]: value
    });
  };

  if (!show) return null;

  return (
    <section className="py-20 bg-slate-50 relative">
      {/* Notificación personalizada */}
      {notification.show && (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full mx-4 ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white p-4 rounded-lg shadow-lg flex items-center space-x-3 animate-pulse`}>
          <div className="flex-shrink-0">
            {notification.type === 'success' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
          <div className="flex-1">
            <p className="font-semibold">{notification.message}</p>
          </div>
          <button 
            onClick={() => setNotification({ show: false, type: 'success', message: '' })}
            className="flex-shrink-0 ml-4 text-white hover:text-gray-200 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-slate-800">
            ¿Quieres conocer en detalle cómo conseguir este ahorro?
          </h2>
          <p className="text-lg text-slate-600">
            Déjanos tus datos y te contactamos para explicarte cómo.
          </p>
        </div>

        <div className={`${calculatorResults && metros && personas ? 'w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch' : 'max-w-2xl mx-auto'}`}>
          
          {/* Formulario de Contacto */}
          <div className="w-full h-full flex flex-col">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-lg shadow-lg h-full flex flex-col">
              <h3 className={`text-2xl font-bold text-slate-800 mb-8 ${calculatorResults && metros && personas ? 'text-left' : 'sr-only'}`}>
                📞 Información de Contacto
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 flex-grow">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[#2F7EFF] focus:ring-[#2F7EFF]'
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Cargo *
                  </label>
                  <input
                    type="text"
                    name="position"
                    required
                    value={formData.position}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.position ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[#2F7EFF] focus:ring-[#2F7EFF]'
                    }`}
                  />
                  {errors.position && <p className="text-red-500 text-sm mt-1">{errors.position}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Empresa *
                  </label>
                  <input
                    type="text"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.company ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[#2F7EFF] focus:ring-[#2F7EFF]'
                    }`}
                  />
                  {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[#2F7EFF] focus:ring-[#2F7EFF]'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-[#2F7EFF] focus:ring-[#2F7EFF]'
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedPolicy}
                    onChange={(e) => {
                      setAcceptedPolicy(e.target.checked);
                      if (errors.policy) {
                        setErrors(prev => ({...prev, policy: ''}));
                      }
                    }}
                    className="mt-1 w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                  />
                  <span className="text-sm text-slate-700 leading-relaxed">
                    He leído y acepto la{' '}
                    <a 
                      href="https://bicg.com/politica-de-privacidad/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#2F7EFF] hover:text-[#1E6FFF] underline font-medium"
                    >
                      Política de privacidad
                    </a>
                    *
                  </span>
                </label>
                {errors.policy && <p className="text-red-500 text-sm mt-2">{errors.policy}</p>}
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-12 py-4 rounded-lg font-semibold text-xl transition-all duration-200 shadow-lg hover:shadow-xl ${
                    isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-900 text-white'
                  }`}
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar'}
                </button>
              </div>
            </form>
          </div>

          {/* Resumen de Resultados */}
          {calculatorResults && metros && personas && (
            <div className="w-full bg-slate-100 p-10 rounded-lg shadow-lg h-full flex flex-col">
              {/* Título principal con icono */}
              <div className="flex items-center justify-center mb-8">
                <svg className="w-8 h-8 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h3 className="text-2xl font-bold text-slate-800">
                  Tu Resumen de Ahorro
                </h3>
              </div>
              
              <div className="space-y-6 flex-grow">
                {/* Datos de oficina */}
                <div className="bg-white rounded-lg p-6 text-center">
                  <h4 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-4">DATOS DE TU OFICINA</h4>
                  <div className="space-y-2">
                    <p className="text-lg font-bold text-slate-800">
                      Metros cuadrados: {formatNumber(metros)} m²
                    </p>
                    <p className="text-lg font-bold text-slate-800">
                      Número de personas: {formatNumber(personas)}
                    </p>
                  </div>
                </div>

                {/* Ahorro principal */}
                <div className="bg-white rounded-lg p-8 text-center">
                  <h4 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-4">AHORRO ANUAL</h4>
                  <div className="text-5xl font-bold text-slate-800 mb-2">
                    {formatNumber(calculatorResults.ahorroCostes)} €
                  </div>
                </div>

                {/* Beneficios adicionales con icono */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center">
                    <svg className="w-8 h-8 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <h4 className="text-2xl font-bold text-slate-800">Beneficios Adicionales</h4>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-6 text-center">
                      <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">PRODUCTIVIDAD</h5>
                      <div className="text-2xl font-bold text-[#2f7fff]">
                        {formatNumber(Math.round(calculatorResults.productividadHoras))} h/año
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 text-center">
                      <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">CRECIMIENTO</h5>
                      <div className="text-2xl font-bold text-[#04bfbf]">
                        {calculatorResults.capacidadCrecimiento > 0 
                          ? `+${formatNumber(calculatorResults.capacidadCrecimiento)} personas` 
                          : '0 personas'
                        }
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 text-center">
                      <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">MENOS INCIDENCIAS</h5>
                      <div className="text-2xl font-bold text-[#98d934]">
                        {formatNumber(calculatorResults.incidenciasHoras)} h/año
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-6 text-center">
                      <h5 className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-3">CO₂ REDUCIDO</h5>
                      <div className="text-2xl font-bold text-[#ff2f92]">
                        {formatNumber(calculatorResults.sostenibilidadKg)} kg/año
                      </div>
                      {calculatorResults.sostenibilidadTon && (
                        <div className="text-sm text-slate-600 mt-1">
                          (-{calculatorResults.sostenibilidadTon} ton)
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default ContactForm;