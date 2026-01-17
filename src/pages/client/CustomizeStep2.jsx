// src/pages/client/CustomizeStep2.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { configuratorService } from '../../services/configuratorService';
import { debounce } from '../../utils/debounce';
import { useCustomization } from '../../context/CustomizationContext';

export default function CustomizeStep2() {
  const navigate = useNavigate();
  const { customization, setCustomization, previewResponse, setPreviewResponse } = useCustomization();

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [error, setError] = useState(null);

  // selección de decoraciones
  const [selectedDecorIds, setSelectedDecorIds] = useState(customization?.decorIds || []);
  const [selectedColorId, setSelectedColorId] = useState(customization?.colorId || null);
  const [customMessage, setCustomMessage] = useState(customization?.customMessage || '');

  // fallback mock
  const mockGroups = [
    {
      code: 'DECORACION',
      name: 'Decoraciones',
      values: [
        { option_value_id: 100, name: 'Flores comestibles', price_modifier: 20.0, image_url: '/images/mock_flores.png' },
        { option_value_id: 101, name: 'Chispas de colores', price_modifier: 12.0, image_url: '/images/mock_chispas.png' }
      ]
    },
    {
      code: 'COLOR',
      name: 'Color principal',
      values: [
        { option_value_id: 200, name: 'Rosa pastel', hex: '#F9C6D0' },
        { option_value_id: 201, name: 'Celeste', hex: '#A6D4F5' }
      ]
    }
  ];

  // cargar grupos
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    configuratorService.getOptionsStep2?.()
      .then(groupsData => {
        if (!mounted) return;
        setGroups(Array.isArray(groupsData) ? groupsData : (groupsData.groups || groupsData));
      })
      .catch(err => {
        console.warn('⚠️ No se pudo obtener opciones extra, usando mock', err);
        setGroups(mockGroups);
      })
      .finally(() => { if (mounted) setLoading(false); });

    return () => { mounted = false; };
  }, []);

  const getGroup = (code) => groups.find(g => g.code === code) || { values: [] };

  // manejadores
  const toggleDecor = (id) => {
    setSelectedDecorIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const selectColor = (id) => setSelectedColorId(id);

  // llamada preview
  const callPreview = useCallback(debounce(async (payload) => {
    try {
      setPreviewLoading(true);
      const resp = await configuratorService.preview(payload);
      setPreviewResponse(resp);
    } catch (err) {
      console.error('Error en preview step2', err);
      setError('Error actualizando vista previa.');
    } finally {
      setPreviewLoading(false);
    }
  }, 450), [setPreviewResponse]);

  // dispara preview cuando cambian selecciones
  useEffect(() => {
    if (loading) return;
    const payload = {
      ...customization,
      decorOptionIds: selectedDecorIds,
      colorOptionId: selectedColorId,
      customMessage
    };
    callPreview(payload);
  }, [selectedDecorIds, selectedColorId, customMessage, loading, callPreview]);

  const handleNext = () => {
    setCustomization({
      ...customization,
      decorIds: selectedDecorIds,
      colorId: selectedColorId,
      customMessage,
      estimatedPrice: previewResponse?.estimatedPrice ?? customization?.estimatedPrice
    });
    navigate('/personalizar/checkout'); // o paso3 si decides más pasos
  };

  const handleBack = () => navigate('/personalizar/paso1');

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <main className="flex-grow container mx-auto px-4 md:px-8 py-12">
        <h1 className="text-3xl font-bold text-center text-pink-500 mb-6">
          🎂 Diseña tu torta — Paso 2
        </h1>

        {loading && <div className="text-center py-8">Cargando opciones...</div>}

        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Opciones */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Decoraciones */}
              <div className="bg-white border rounded p-4">
                <h3 className="font-semibold mb-3">Decoraciones</h3>
                {getGroup('DECORACION').values.map(opt => (
                  <label key={opt.option_value_id} className="flex items-center gap-3">
                    <input type="checkbox"
                           checked={selectedDecorIds.includes(opt.option_value_id)}
                           onChange={() => toggleDecor(opt.option_value_id)} />
                    <span>{opt.name} (+ S/ {opt.price_modifier})</span>
                  </label>
                ))}
              </div>

              {/* Colores */}
              <div className="bg-white border rounded p-4">
                <h3 className="font-semibold mb-3">Color principal</h3>
                {getGroup('COLOR').values.map(opt => (
                  <label key={opt.option_value_id} className="flex items-center gap-3">
                    <input type="radio"
                           checked={selectedColorId === opt.option_value_id}
                           onChange={() => selectColor(opt.option_value_id)} />
                    <span>{opt.name}</span>
                    <div className="w-5 h-5 rounded-full border" style={{ backgroundColor: opt.hex }}></div>
                  </label>
                ))}
              </div>

              {/* Mensaje personalizado */}
              <div className="bg-white border rounded p-4">
                <h3 className="font-semibold mb-3">Mensaje en la torta</h3>
                <textarea
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full p-2 border rounded"
                  placeholder="Ej: ¡Feliz cumpleaños Ana!"
                />
              </div>

              {/* Precio */}
              <div className="bg-white border rounded p-4 text-center">
                {previewLoading ? (
                  <p>Recalculando precio...</p>
                ) : (
                  <>
                    <div className="text-sm text-gray-500">Precio estimado</div>
                    <div className="text-2xl font-bold text-pink-500 mt-2">
                      S/ { previewResponse?.estimatedPrice?.toFixed(2) ?? customization?.estimatedPrice ?? '—' }
                    </div>
                  </>
                )}
              </div>

              {/* Navegación */}
              <div className="flex gap-2">
                <button onClick={handleBack} className="px-4 py-2 border rounded">Atrás</button>
                <button 
                  onClick={handleNext} 
                  className="flex-1 px-4 py-2 bg-pink-500 text-white rounded"
                >
                  Finalizar
                </button>
              </div>
            </div>

            {/* Preview */}
            <div className="lg:col-span-2">
              <div className="bg-white border rounded p-6">
                <h3 className="font-semibold mb-4">Vista previa</h3>
                <div className="relative mx-auto w-full max-w-xl h-96 bg-gray-50 flex items-center justify-center rounded">
                  {(previewResponse?.previewLayerUrls ?? []).length === 0 ? (
                    <p className="text-gray-400">Selecciona decoraciones y colores</p>
                  ) : (
                    previewResponse.previewLayerUrls.map((url, idx) => (
                      <img key={idx}
                           src={typeof url === 'string' ? url : url.src}
                           alt={`layer-${idx}`}
                           className="absolute w-3/4 object-contain"
                           style={{ zIndex: 20 + idx }}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>

          </div>
        )}

        {error && <div className="mt-4 text-red-600 text-center">{error}</div>}
      </main>
    </div>
  );
}
