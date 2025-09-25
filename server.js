import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));

// Endpoint para enviar datos a la API externa
app.post('/api/send-email', async (req, res) => {
  try {
    console.log('Enviando datos a API externa...');
    
    const { 
      name, 
      position, 
      company, 
      email, 
      phone, 
      meters, 
      people, 
      calculatorResults 
    } = req.body;

    // Función para formatear números con puntos
    const formatNumber = (num) => {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };

    // Generar HTML para el email
    const htmlContent = `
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
          .contact-item { background: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #3b82f6; }
          .contact-item { background: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #2F7EFF; }
          .contact-item strong { color: #1e293b; display: block; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px; }
          .contact-item span { color: #64748b; font-size: 16px; }
          .office-info { background: #eff6ff; padding: 20px; border-radius: 8px; border-left: 4px solid #2563eb; margin-bottom: 20px; }
          .office-info { background: #eff6ff; padding: 20px; border-radius: 8px; border-left: 4px solid #2F7EFF; margin-bottom: 20px; }
          .office-info h3 { margin: 0 0 15px; color: #2F7EFF; font-size: 18px; }
          .office-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
          .office-stat { text-align: center; }
          .office-stat .number { font-size: 24px; font-weight: bold; color: #1e40af; }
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
          <!-- Header -->
          <div class="header">
            <h1>🏢 Nuevo Lead - Calculadora BICG</h1>
            <p>Un potencial cliente ha calculado su ahorro de oficina</p>
          </div>

          <div class="content">
            <!-- Información de Contacto -->
            <div class="section">
              <h2>👤 Información de Contacto</h2>
              <div class="contact-grid">
                <div class="contact-item">
                  <strong>Nombre</strong>
                  <span>${name}</span>
                </div>
                <div class="contact-item">
                  <strong>Cargo</strong>
                  <span>${position}</span>
                </div>
                <div class="contact-item">
                  <strong>Empresa</strong>
                  <span>${company}</span>
                </div>
                <div class="contact-item">
                  <strong>Email</strong>
                  <span><a href="mailto:${email}" style="color: #2F7EFF; text-decoration: none;">${email}</a></span>
                </div>
                <div class="contact-item">
                  <strong>Teléfono</strong>
                  <span><a href="tel:${phone}" style="color: #2F7EFF; text-decoration: none;">${phone}</a></span>
                </div>
              </div>
            </div>

            <!-- Datos de la Oficina -->
            <div class="section">
              <h2>🏢 Datos de la Oficina</h2>
              <div class="office-info">
                <h3>Configuración Actual</h3>
                <div class="office-stats">
                  <div class="office-stat">
                    <div class="number">${formatNumber(meters)}</div>
                    <div class="label">Metros Cuadrados</div>
                  </div>
                  <div class="office-stat">
                    <div class="number">${formatNumber(people)}</div>
                    <div class="label">Empleados</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Resultados de la Calculadora -->
            ${calculatorResults ? `
            <div class="section">
              <h2>💰 Resultados de la Calculadora</h2>
              
              <!-- Ahorro Principal -->
              <div class="savings-highlight">
                <div class="amount">${formatNumber(calculatorResults.ahorroCostes)} €</div>
                <div class="description">Ahorro Anual Estimado</div>
              </div>

              <!-- Beneficios Adicionales -->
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
            ` : ''}

            <!-- Timestamp -->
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

          <!-- Footer -->
          <div class="footer">
            <p>📧 Este email fue generado automáticamente desde la Calculadora BICG</p>
            <p>🌐 <a href="https://bicg.com" style="color: #3b82f6; text-decoration: none;">bicg.com</a></p>
            <p>🌐 <a href="https://bicg.com" style="color: #2F7EFF; text-decoration: none;">bicg.com</a></p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Preparar datos para el endpoint externo
    const dataToSend = {
      name,
      position,
      company,
      email,
      phone,
      meters,
      people,
      calculatorResults,
      htmlContent,
      timestamp: new Date().toISOString(),
      source: 'BICG Calculator'
    };

    console.log('Datos a enviar:', dataToSend);

    // Enviar a la API externa
    const response = await fetch('https://z958kf86-1337.usw3.devtunnels.ms/surveys/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dataToSend)
    });

    console.log('Respuesta de API externa:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error de API externa:', errorText);
      throw new Error(`API externa respondió con status ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    console.log('Datos enviados exitosamente a API externa');

    res.json({ 
      success: true, 
      message: 'Datos enviados correctamente a la API externa',
      externalResponse: result
    });

  } catch (error) {
    console.error('Error enviando a API externa:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error enviando los datos a la API externa',
      error: error.message
    });
  }
});

// Endpoint para enviar datos a Strapi
app.post('/api/submit-survey', async (req, res) => {
  try {
    console.log('Enviando datos a Strapi...');
    
    const payload = req.body;
    console.log('Payload a enviar:', payload);

    // Enviar a la API externa de Strapi
    const response = await fetch('https://z958kf86-1337.usw3.devtunnels.ms/api/survey-submissions/submit', {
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

    res.json({ 
      success: true, 
      message: 'Datos enviados correctamente a Strapi',
      strapiResponse: result
    });

  } catch (error) {
    console.error('Error enviando a Strapi:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error enviando los datos a Strapi',
      error: error.message
    });
  }
});

// Servir archivos estáticos en producción
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log('API externa configurada: https://z958kf86-1337.usw3.devtunnels.ms/surveys/send-email');
});