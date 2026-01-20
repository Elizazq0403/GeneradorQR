import { useState } from 'react';
import QRCode from 'qrcode';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [qr, setQr] = useState('');
  const [error, setError] = useState('');

  // CONFIGURACIÓN CORREGIDA
  const settings = {
    width: 500,
    margin: 4,  // ↑ Aumentado para mejor legibilidad
    errorCorrectionLevel: 'H',
    // NO especificar versión - cálculo automático
    color: {
      dark: '#000000',
      light: '#ffffff',
    },
  };

  const generateQR = async () => {
    setError('');
    setQr(''); // Limpiar QR anterior
    
    if (!url.trim()) {
      setError('Por favor ingresa una URL');
      return;
    }
    
    console.log(`Generando QR para URL de ${url.length} caracteres`);
    
    try {
      // Generar con configuración automática
      const qrCode = await QRCode.toDataURL(url, settings);
      setQr(qrCode);
      console.log('✅ QR generado exitosamente');
    } catch (error) {
      console.error('❌ Error generando QR:', error);
      
      // Mensaje de error más amigable
      if (error.message.includes('Minimum version required')) {
        setError('URL demasiado larga. Intentando con versión automática...');
        
        // Reintentar sin configuración
        try {
          const qrCode = await QRCode.toDataURL(url);
          setQr(qrCode);
          setError(''); // Limpiar error
        } catch (retryError) {
          setError(`Error: ${retryError.message}. Intenta con una URL más corta.`);
        }
      } else {
        setError(`Error: ${error.message}`);
      }
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Generador de Códigos QR</h1>
      
      {error && (
        <div style={{ 
          color: '#d32f2f', 
          backgroundColor: '#ffebee', 
          padding: '15px', 
          margin: '10px 0',
          borderRadius: '5px',
          border: '1px solid #ffcdd2'
        }}>
          <strong>⚠️ Error:</strong> {error}
        </div>
      )}
      
      <div style={{ margin: '20px 0' }}>
        <input
          type="text"
          placeholder="https://ejemplo.com"
          onChange={(e) => setUrl(e.target.value)}
          value={url}
          style={{ 
            width: '80%', 
            maxWidth: '500px',
            padding: '12px', 
            fontSize: '16px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        <br />
        <small style={{ color: '#666' }}>
          Longitud actual: {url.length} caracteres
          {url.length > 50 && ' (URL larga - QR más complejo)'}
        </small>
      </div>
      
      <button 
        onClick={generateQR}
        style={{ 
          padding: '12px 24px', 
          background: '#1976d2', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        Generar QR
      </button>
      
      {qr && (
        <div style={{ 
          marginTop: '30px', 
          textAlign: 'center',
          padding: '20px',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px'
        }}>
          <h3>✅ QR Generado:</h3>
          <img 
            src={qr} 
            alt="QR Code" 
            style={{ 
              maxWidth: '300px', 
              width: '100%',
              border: '1px solid #ddd',
              padding: '10px',
              backgroundColor: 'white'
            }} 
          />
          <br />
          <div style={{ marginTop: '15px' }}>
            <a 
              href={qr} 
              download="codigo-qr.png"
              style={{
                display: 'inline-block',
                padding: '10px 20px',
                background: '#388e3c',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
                fontWeight: 'bold'
              }}
            >
              ⬇️ Descargar QR
            </a>
          </div>
          <div style={{ 
            marginTop: '10px', 
            fontSize: '12px', 
            color: '#666' 
          }}>
            Escanea este código con la cámara de tu teléfono
          </div>
        </div>
      )}
      
      <div style={{ 
        marginTop: '30px', 
        padding: '15px', 
        backgroundColor: '#e3f2fd',
        borderRadius: '5px',
        fontSize: '14px'
      }}>
        <strong>💡 Consejo:</strong> Para URLs largas como la tuya (103 caracteres), 
        el QR será más complejo. Considera:
        <ul style={{ margin: '10px 0 0 20px' }}>
          <li>Usar un acortador de URLs (bit.ly, tinyurl.com)</li>
          <li>Verificar que la URL no tenga partes duplicadas</li>
          <li>Imprimir el QR con buen tamaño (mínimo 3x3 cm)</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
