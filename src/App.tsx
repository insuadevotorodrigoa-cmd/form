import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    // Section 1
    nombreEmpresa: '',
    tipoOperacion: '',
    jurisdiccion: '',
    // Section 2
    politicaABookBBook: '',
    contratoLiquidez: '',
    markupSimbolos: '',
    sistemaKYC: '',
    regulacion: '',
    esquemaRebates: '',
    socialTradingPamm: '',
    // Section 3
    profitSplit: '',
    metodoPagoPayouts: '',
    tipoDrawdown: '',
    riskManagement: '',
    consistencyRule: '',
    permiteHFT: '',
    passRateProyeccion: '',
    // Section 4
    payoutEstructura: '',
    limitesExposicion: '',
    proveedorDataFeed: '',
    tiemposExpiracion: [] as string[],
    funcionesAdicionales: [] as string[],
    // Section 5
    pasarelasPago: '',
    monedasDeposito: [] as string[],
    monedasOtra: '',
    // Section 6
    nivelesComision: '',
    tipoPago: [] as string[],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'monedasDeposito' | 'tipoPago' | 'tiemposExpiracion' | 'funcionesAdicionales') => {
    const { value, checked } = e.target;
    setFormData(prev => {
      const currentValues = prev[field];
      if (checked) {
        return { ...prev, [field]: [...currentValues, value] };
      } else {
        return { ...prev, [field]: currentValues.filter(v => v !== value) };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle2 className="w-20 h-20 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">¡Formulario Enviado!</h1>
          <p className="text-gray-600 text-lg">
            Gracias por completar el Formulario de Configuración de Ecosistema. Hemos recibido sus datos correctamente y nuestro equipo se pondrá en contacto pronto.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="mt-8 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Enviar otra respuesta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8 font-sans text-gray-800">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-xl shadow-sm border-t-8 border-blue-600 p-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Formulario de Configuración de Ecosistema - Smart Broker Solutions
          </h1>
          <p className="text-gray-600 leading-relaxed">
            Este formulario es un requisito técnico obligatorio para la reserva de infraestructura en la nube y la emisión del contrato de servicios. La precisión en estos datos garantiza la estabilidad de su entorno de trading y CRM.
          </p>
          
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1 */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
              Sección 1: Definición del Modelo de Negocio
            </h2>
            
            <div className="space-y-8">
              {/* Tipo de Operación */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  Tipo de Operación
                </legend>
                <div className="space-y-3">
                  {['PropFirm', 'Forex Broker', 'Opciones Binarias'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="tipoOperacion"
                        value={option}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Nombre de la Empresa */}
              <div>
                <label htmlFor="nombreEmpresa" className="block text-base font-medium text-gray-900 mb-1">
                  Nombre de la Empresa
                </label>
                <p className="text-sm text-gray-500 mb-3">Indique el nombre legal de su empresa.</p>
                <input
                  type="text"
                  id="nombreEmpresa"
                  name="nombreEmpresa"
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Ej: Smart Broker Solutions LLC"
                />
              </div>

              {/* Jurisdicción de la Empresa */}
              <div>
                <label htmlFor="jurisdiccion" className="block text-base font-medium text-gray-900 mb-1">
                  Jurisdicción de la Empresa
                </label>
                <p className="text-sm text-gray-500 mb-3">Indique el país donde está registrada la entidad legal.</p>
                <input
                  type="text"
                  id="jurisdiccion"
                  name="jurisdiccion"
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Ej: San Vicente y las Granadinas, Reino Unido, etc."
                />
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
              Sección 2: Gestión de Riesgo, Liquidez y Cumplimiento
            </h2>
            
            <div className="space-y-8">
              {/* A-Book vs B-Book */}
              <div>
                <label htmlFor="politicaABookBBook" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Cuál será su política de 'B-Book' (Internalización de riesgo) para cuentas pequeñas y qué umbral de volumen disparará el paso a 'A-Book' (Cobertura externa)?
                </label>
                <textarea
                  id="politicaABookBBook"
                  name="politicaABookBBook"
                  rows={3}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Detalle su política de gestión de riesgo..."
                />
              </div>

              {/* Contrato de Liquidez */}
              <div>
                <label htmlFor="contratoLiquidez" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Tienen ya un contrato de liquidez firmado con un Prime-of-Prime (ej: LMAX, Saxo, Swissquote) o requieren que SBS actúe como consultor para la conexión via Bridge (Gold-i, OneZero)?
                </label>
                <textarea
                  id="contratoLiquidez"
                  name="contratoLiquidez"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Especifique su situación actual con proveedores de liquidez..."
                />
              </div>

              {/* Mark-up */}
              <div>
                <label htmlFor="markupSimbolos" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Qué 'Mark-up' (comisión sobre el spread) planean aplicar por grupo de símbolos?
                </label>
                <textarea
                  id="markupSimbolos"
                  name="markupSimbolos"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Ej: FX: 1 pip, Crypto: 0.5%..."
                />
              </div>

              {/* Sistema KYC */}
              <div>
                <label htmlFor="sistemaKYC" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Qué sistema de Verificación de Identidad (KYC) integrarán en el CRM de SBS?
                </label>
                <p className="text-sm text-gray-500 mb-3">Ej: Sumsub, Shufti Pro, o validación manual.</p>
                <input
                  type="text"
                  id="sistemaKYC"
                  name="sistemaKYC"
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Especifique el sistema KYC"
                />
              </div>

              {/* Regulación */}
              <div>
                <label htmlFor="regulacion" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Bajo qué regulación operarán?
                </label>
                <p className="text-sm text-gray-500 mb-3">Ej: FCA, CySEC, FSA Seychelles, Mauricio.</p>
                <input
                  type="text"
                  id="regulacion"
                  name="regulacion"
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Especifique la regulación"
                />
              </div>

              {/* Esquema de Rebates */}
              <div>
                <label htmlFor="esquemaRebates" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Cuál es su esquema de 'Rebates' para Introducting Brokers (IB)? ¿Pagarán por lote operado o por volumen nocional?
                </label>
                <textarea
                  id="esquemaRebates"
                  name="esquemaRebates"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Detalle su esquema de rebates..."
                />
              </div>

              {/* Social Trading / PAMM */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  ¿Requieren integración con herramientas de 'Social Trading' o 'PAMM/MAM' desde el día 1?
                </legend>
                <div className="space-y-3">
                  {['Sí', 'No'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="socialTradingPamm"
                        value={option}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
              Sección 3: Operativa y Riesgo (Específico para Prop Firms)
            </h2>
            
            <div className="space-y-8">
              {/* Profit Split */}
              <div>
                <label htmlFor="profitSplit" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Cuál es su política de participación en beneficios (Profit Split) y cuál es el periodo de carencia (ciclo de pago) para el primer retiro?
                </label>
                <p className="text-sm text-gray-500 mb-3">Ej: 80/20, pagos cada 14 o 30 días.</p>
                <textarea
                  id="profitSplit"
                  name="profitSplit"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Detalle su política de Profit Split y ciclo de pago..."
                />
              </div>

              {/* Método de pago Payouts */}
              <div>
                <label htmlFor="metodoPagoPayouts" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Qué método de pago principal utilizarán para los Payouts a traders?
                </label>
                <p className="text-sm text-gray-500 mb-3">Ej: Crypto, Deel, Transferencia bancaria.</p>
                <input
                  type="text"
                  id="metodoPagoPayouts"
                  name="metodoPagoPayouts"
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Especifique los métodos de pago para Payouts"
                />
              </div>

              {/* Tipo Drawdown */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  ¿El Drawdown máximo será calculado sobre el Balance inicial (Static) o será un Drawdown relativo (Trailing) basado en la equidad máxima alcanzada?
                </legend>
                <div className="space-y-3">
                  {['Balance inicial (Static)', 'Relativo (Trailing)'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="tipoDrawdown"
                        value={option}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Risk Management */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  ¿Contarán con un equipo de Risk Management propio o requieren que SBS automatice el "Hard Breach" (cierre forzoso) de todas las cuentas al tocar el límite?
                </legend>
                <div className="space-y-3">
                  {['Equipo de Risk Management propio', 'Automatización de "Hard Breach" por SBS'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="riskManagement"
                        value={option}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Consistency Rule */}
              <div>
                <label htmlFor="consistencyRule" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Qué políticas de "Consistency Rule" (Regla de Consistencia) aplicarán para evitar el juego de azar en las cuentas financiadas?
                </label>
                <textarea
                  id="consistencyRule"
                  name="consistencyRule"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Describa sus políticas de consistencia..."
                />
              </div>

              {/* Permite HFT */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  ¿Permitirán el uso de High-Frequency Trading (HFT) durante la fase de evaluación?
                </legend>
                <div className="space-y-3">
                  {['Sí', 'No'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="permiteHFT"
                        value={option}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Pass Rate */}
              <div>
                <label htmlFor="passRateProyeccion" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Cuál es el "Pass Rate" (tasa de aprobación) que han proyectado para sus desafíos y cómo planean cubrir los costos operativos de las cuentas que no pasen la evaluación?
                </label>
                <textarea
                  id="passRateProyeccion"
                  name="passRateProyeccion"
                  rows={3}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Detalle sus proyecciones y estructura de costos..."
                />
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
              Sección 4: Opciones Binarias
            </h2>
            
            <div className="space-y-8">
              {/* Payouts */}
              <div>
                <label htmlFor="payoutEstructura" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Cuál será su estructura de Payouts promedio por activo (ej: 70%, 82%, 95%) y cómo planean ajustar este porcentaje en momentos de alta volatilidad?
                </label>
                <textarea
                  id="payoutEstructura"
                  name="payoutEstructura"
                  rows={3}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Detalle su estructura de Payouts..."
                />
              </div>

              {/* Exposure Limits */}
              <div>
                <label htmlFor="limitesExposicion" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Qué límites de inversión por operación (Min/Max) y límites de exposición total por vela/minuto planean configurar en la plataforma?
                </label>
                <textarea
                  id="limitesExposicion"
                  name="limitesExposicion"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Especifique los límites de inversión y exposición..."
                />
              </div>

              {/* Data Feed */}
              <div>
                <label htmlFor="proveedorDataFeed" className="block text-base font-medium text-gray-900 mb-1">
                  ¿Qué proveedor de Data Feed utilizarán y qué filtro de "suavizado" de precios planean aplicar para evitar el scalping por latencia?
                </label>
                <textarea
                  id="proveedorDataFeed"
                  name="proveedorDataFeed"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Especifique el proveedor y filtros..."
                />
              </div>

              {/* Tiempos de Expiración */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  ¿Qué tiempos de expiración ofrecerán?
                </legend>
                <div className="space-y-3">
                  {['Turbo (60s)', 'Corto Plazo (5-15min)', 'Fin del día'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="tiemposExpiracion"
                        value={option}
                        onChange={(e) => handleCheckboxChange(e, 'tiemposExpiracion')}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Funciones Adicionales */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  ¿Ofrecerán funciones de "Sell Early" (Venta anticipada) o "Rollover"?
                </legend>
                <div className="space-y-3">
                  {['Sell Early (Venta anticipada)', 'Rollover'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="funcionesAdicionales"
                        value={option}
                        onChange={(e) => handleCheckboxChange(e, 'funcionesAdicionales')}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>

          {/* Section 5 */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
              Sección 5: Gestión de Pagos
            </h2>
            
            <div className="space-y-8">
              {/* Pasarelas de Pago */}
              <div>
                <label htmlFor="pasarelasPago" className="block text-base font-medium text-gray-900 mb-1">
                  Pasarelas de Pago (PSP) a Integrar
                </label>
                <p className="text-sm text-gray-500 mb-3">Indique nombres de pasarelas ya aprobadas o en proceso.</p>
                <textarea
                  id="pasarelasPago"
                  name="pasarelasPago"
                  rows={2}
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Ej: Stripe, PayPal, CryptoPay..."
                />
              </div>

              {/* Monedas de Depósito */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  Monedas de Depósito
                </legend>
                <div className="space-y-3">
                  {['USD', 'EUR', 'USDT', 'BTC'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="monedasDeposito"
                        value={option}
                        onChange={(e) => handleCheckboxChange(e, 'monedasDeposito')}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="monedasDeposito"
                      value="Otros"
                      onChange={(e) => handleCheckboxChange(e, 'monedasDeposito')}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Otros:</span>
                    <input
                      type="text"
                      name="monedasOtra"
                      disabled={!formData.monedasDeposito.includes('Otros')}
                      onChange={handleInputChange}
                      className="mt-1 block w-full border-b border-gray-300 focus:border-blue-500 focus:ring-0 sm:text-sm bg-transparent disabled:opacity-50 px-2 py-1"
                      placeholder="Especifique"
                    />
                  </label>
                </div>
              </fieldset>
            </div>
          </div>

          {/* Section 6 */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 border-b pb-2">
              Sección 6: Estructura de Referidos (IBs)
            </h2>
            
            <div className="space-y-8">
              {/* Niveles de Comisión */}
              <div>
                <label htmlFor="nivelesComision" className="block text-base font-medium text-gray-900 mb-1">
                  Niveles de Comisión
                </label>
                <p className="text-sm text-gray-500 mb-3">Ej: "Nivel único" o "Multinivel (3 niveles)".</p>
                <input
                  type="text"
                  id="nivelesComision"
                  name="nivelesComision"
                  onChange={handleInputChange}
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-3 border"
                  placeholder="Describa los niveles"
                />
              </div>

              {/* Tipo de Pago */}
              <fieldset>
                <legend className="text-base font-medium text-gray-900 mb-3">
                  Tipo de Pago
                </legend>
                <div className="space-y-3">
                  {['CPA', 'RevShare', 'Lote Operado'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="tipoPago"
                        value={option}
                        onChange={(e) => handleCheckboxChange(e, 'tipoPago')}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-between items-center bg-transparent pt-4 pb-12">
            <button
              type="button"
              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              onClick={() => setFormData({
                nombreEmpresa: '', tipoOperacion: '', jurisdiccion: '',
                politicaABookBBook: '', contratoLiquidez: '', markupSimbolos: '',
                sistemaKYC: '', regulacion: '', esquemaRebates: '', socialTradingPamm: '',
                profitSplit: '', metodoPagoPayouts: '', tipoDrawdown: '',
                riskManagement: '', consistencyRule: '', permiteHFT: '', passRateProyeccion: '',
                payoutEstructura: '', limitesExposicion: '', proveedorDataFeed: '',
                tiemposExpiracion: [], funcionesAdicionales: [],
                pasarelasPago: '', monedasDeposito: [], monedasOtra: '',
                nivelesComision: '', tipoPago: []
              })}
            >
              Borrar formulario
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <Send className="w-5 h-5 mr-2" />
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
