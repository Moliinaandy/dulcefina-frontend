// src/pages/client/CustomizeStep1.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { configuratorService } from '../../services/configuratorService';
import { debounce } from '../../utils/debounce';
import { useCustomization } from '../../context/CustomizationContext';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';

const CUSTOM_CAKE_PRODUCT_ID = 5;

export default function CustomizeStep1() {
  const navigate = useNavigate();
  const { customization, setCustomization, previewResponse, setPreviewResponse } = useCustomization();

  const { user } = useAuth();
  const { addItem } = useCart();

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedFlavorIds, setSelectedFlavorIds] = useState(customization?.flavorIds || []);
  const [selectedSizeId, setSelectedSizeId] = useState(customization?.sizeId || null);
  const [selectedColorId, setSelectedColorId] = useState(customization?.colorId || null); // único estado para color
  const [quantity, setQuantity] = useState(customization?.quantity || 1);
  const [basePrice, setBasePrice] = useState(customization?.basePrice ?? 50.0);

  // --- CONFIG: preview map ---
  const previewMap = {
    '8_porciones_solo': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039923/8_porciones_vainilla_dxirsb.png',
    '12_porciones_solo': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039922/12_porciones_vainilla_gleqwp.png',
    '20_porciones_solo': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039925/20_porciones_vainilla_bjxogh.png',

    '8_porciones_chocolate': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039924/8_porciones_chocolate_q8fpbr.png',
    '8_porciones_vainilla': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039923/8_porciones_vainilla_dxirsb.png',
    '12_porciones_chocolate': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039922/12_porciones_chocolate_urmysf.png',
    '12_porciones_vainilla': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039922/12_porciones_vainilla_gleqwp.png',
    '20_porciones_chocolate': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039922/20_porciones_chocolate_cmlhao.png',
    '20_porciones_vainilla': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759039925/20_porciones_vainilla_bjxogh.png',

    '8_porciones_rosa_pastel': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759046327/8_12_porciones_rosa_k7i70y.png',
    '12_porciones_rosa_pastel': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759046327/8_12_porciones_rosa_k7i70y.png',

    '8_porciones_celeste': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759046326/8_12_porciones_celeste_p7uv9c.png',
    '12_porciones_celeste': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759046326/8_12_porciones_celeste_p7uv9c.png',

    '20_porciones_rosa_pastel': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759046327/20_porciones_rosa_iph4k7.png',
    '20_porciones_celeste': 'https://res.cloudinary.com/dd4abcfd0/image/upload/v1759046327/20_porciones_celeste_p0rb6b.png',
  };

  const generatePreviewUrl = (key) => previewMap[key] ?? null;

  const mockGroups = [
    {
      code: 'SABOR',
      name: 'Sabores',
      values: [
        { id: 1, name: 'Chocolate', slug: 'chocolate', priceModifier: 15.0 },
        { id: 2, name: 'Vainilla', slug: 'vainilla', priceModifier: 10.0 }
      ]
    },
    {
      code: 'TAMANIO',
      name: 'Tamaños',
      values: [
        { id: 10, name: '8 porciones', slug: '8_porciones', multiplier: 1.0, priceModifier: 0.0 },
        { id: 11, name: '12 porciones', slug: '12_porciones', multiplier: 1.4, priceModifier: 20.0 },
        { id: 12, name: '20 porciones', slug: '20_porciones', multiplier: 2.4, priceModifier: 0.0 }
      ]
    },
    {
      code: 'COLOR',
      name: 'Colores',
      values: [
        { id: 100, name: 'Rosa pastel', slug: 'rosa_pastel', priceModifier: 0.0 },
        { id: 101, name: 'Celeste', slug: 'celeste', priceModifier: 0.0 }
      ]
    }
  ];

  const normalizeGroups = (rawGroups) => {
    if (!Array.isArray(rawGroups)) return mockGroups;
    return rawGroups.map(g => {
      const values = Array.isArray(g.values) ? g.values.map(v => {
        const id = v.option_value_id ?? v.optionValueId ?? v.id;
        const name = v.name ?? '';
        const slug = v.slug ?? (v.name ? v.name.toLowerCase().replace(/\s+/g, '_') : '');
        const priceModifier = Number(v.price_modifier ?? v.priceModifier ?? 0) || 0;
        const multiplier = Number(v.multiplier ?? 1) || 1;
        const imageUrl = v.image_url ?? null;
        return { id, name, slug, priceModifier, multiplier, imageUrl };
      }) : [];
      return { code: g.code ?? '', name: g.name ?? '', values };
    });
  };

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    configuratorService.getOptions()
      .then(groupsData => {
        if (!mounted) return;
        const raw = Array.isArray(groupsData) ? groupsData : (groupsData?.groups ?? groupsData);
        const normalized = normalizeGroups(raw);

        const validFlavorIds = new Set((normalized.find(g => g.code === 'SABOR')?.values || []).map(v => v.id));
        const validSizeIds = new Set((normalized.find(g => g.code === 'TAMANIO')?.values || []).map(v => v.id));
        const validColorIds = new Set((normalized.find(g => g.code === 'COLOR')?.values || []).map(v => v.id));

        setSelectedFlavorIds(prev => prev.filter(id => validFlavorIds.has(id)));
        if (selectedSizeId && !validSizeIds.has(selectedSizeId)) setSelectedSizeId(null);
        if (selectedColorId && !validColorIds.has(selectedColorId)) setSelectedColorId(null);

        setGroups(normalized);
      })
      .catch(err => {
        console.warn('No se pudo obtener opciones del backend, usando mock', err);
        setGroups(mockGroups);
      })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  const getGroup = (code) => groups.find(g => g.code === code) || { values: [] };

  const handleFlavorChange = (e, id) => {
    const checked = e.target.checked;
    setSelectedFlavorIds(prev => checked ? [...prev, id] : prev.filter(x => x !== id));
  };

  const handleColorSelect = (id) => setSelectedColorId(id);
  const selectSize = (id) => setSelectedSizeId(id);

  useEffect(() => {
    setPreviewResponse(null);
  }, [selectedFlavorIds, selectedSizeId, selectedColorId, setPreviewResponse]);

  const computeLocalPrice = () => {
    const size = getGroup('TAMANIO').values.find(v => v.id === selectedSizeId);
    const multiplier = size?.multiplier ?? 1;
    const sizeExtra = size?.priceModifier ?? 0;

    const flavorsExtra = getGroup('SABOR').values
      .filter(v => selectedFlavorIds.includes(v.id))
      .reduce((sum, v) => sum + (v.priceModifier || 0), 0);

    const color = getGroup('COLOR').values.find(v => v.id === selectedColorId);
    const colorExtra = color ? (color.priceModifier || 0) : 0;

    const subtotal = (basePrice * multiplier) + sizeExtra + flavorsExtra + colorExtra;
    return Number((subtotal * quantity).toFixed(2));
  };

  const callPreview = useCallback(debounce(async (payload) => {
    try {
      setPreviewLoading(true);
      const resp = await configuratorService.preview(payload);
      setPreviewResponse(resp);
    } catch {
      setError('Error calculando vista previa.');
      setPreviewResponse(null);
    } finally {
      setPreviewLoading(false);
    }
  }, 400), [setPreviewResponse]);

  useEffect(() => {
    if (loading) return;

    const cleanOptionValueIds = [
      ...selectedFlavorIds.map(x => Number(x)).filter(x => !Number.isNaN(x)),
      selectedColorId ? Number(selectedColorId) : null
    ].filter(Boolean);

    const payload = {
      quantity: Number(quantity) || 1,
      sizeOptionId: selectedSizeId ? Number(selectedSizeId) : null,
      optionValueIds: cleanOptionValueIds,
      basePrice: Number(basePrice) || 0
    };

    console.log('-> preview payload', payload);
    callPreview(payload);
  }, [selectedFlavorIds, selectedSizeId, selectedColorId, quantity, basePrice, loading]);

  const getCombinationPreviewUrl = () => {
    const size = getGroup('TAMANIO').values.find(v => v.id === selectedSizeId);
    if (!size) return null;

    if (selectedColorId) {
      const color = getGroup('COLOR').values.find(v => v.id === selectedColorId);
      if (color) {
        const key = `${size.slug}_${color.slug}`;
        return generatePreviewUrl(key);
      }
    }

    if (selectedFlavorIds.length === 0) {
      return generatePreviewUrl(`${size.slug}_solo`);
    }

    if (selectedFlavorIds.length === 1) {
      const flavor = getGroup('SABOR').values.find(v => v.id === selectedFlavorIds[0]);
      if (flavor) return generatePreviewUrl(`${size.slug}_${flavor.slug}`);
    }

    return null;
  };

  const previewLayersLocal = () => {
    const layers = [];
    const size = getGroup('TAMANIO').values.find(v => v.id === selectedSizeId);
    if (size?.imageUrl) layers.push({ id: `size-${size.id}`, src: size.imageUrl, z: 1 });

    const selected = getGroup('SABOR').values.filter(v => selectedFlavorIds.includes(v.id));
    selected.forEach((v, i) => v.imageUrl && layers.push({ id: `flavor-${v.id}`, src: v.imageUrl, z: 10 + i }));

    const color = getGroup('COLOR').values.find(v => v.id === selectedColorId);
    if (color?.imageUrl) layers.push({ id: `color-${color.id}`, src: color.imageUrl, z: 100 });

    return layers;
  };

  const finalPrice = previewResponse?.estimatedPrice ?? computeLocalPrice();
  const isDisabled = !selectedSizeId || selectedFlavorIds.length === 0;

  const handleNext = () => {
    setCustomization({
      sizeId: selectedSizeId,
      flavorIds: selectedFlavorIds,
      colorId: selectedColorId,
      quantity,
      basePrice,
      estimatedPrice: finalPrice
    });
    navigate('/personalizar/paso2');
  };

  const handleAddToCart = async () => {
    if (isDisabled) return;
    if (!user) {
      toast.error("Por favor, inicia sesión para agregar al carrito.");
      navigate('/login');
      return;
    }

    // construir el objeto de personalización para el JSON
    const sizeObj = getGroup('TAMANIO').values.find(v => v.id === selectedSizeId);
    const flavorObjs = getGroup('SABOR').values.filter(v => selectedFlavorIds.includes(v.id));
    const colorObj = getGroup('COLOR').values.find(v => v.id === selectedColorId);

    const customizationDetails = {
      Tamaño: sizeObj?.name || 'N/A',
      Sabores: flavorObjs.length > 0 ? flavorObjs.map(f => f.name).join(', ') : 'N/A',
      Color: colorObj?.name || 'Ninguno'
    };
    const customizationJson = JSON.stringify(customizationDetails);

    // construir el DTO (AddToCartRequest)
    const request = {
      productId: CUSTOM_CAKE_PRODUCT_ID,
      quantity: quantity,
      unitPrice: finalPrice / quantity,
      customization: customizationJson
    };

    // llamar al servicio del contexto
    try {
      await addItem(request);
      toast.success('¡Pastel personalizado agregado al carrito!');
      navigate('/cart');
    } catch (err) {
      console.error("Error al agregar pastel personalizado:", err);
      toast.error("Hubo un error al agregar tu pastel. Intenta de nuevo.");
    }
  };

  const combinationUrl = getCombinationPreviewUrl();
  const layersFromPreviewResponse = previewResponse?.previewLayerUrls ?? null;
  const finalLayers = combinationUrl ? [combinationUrl] : (layersFromPreviewResponse?.length ? layersFromPreviewResponse : previewLayersLocal());

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-700">
      <main className="flex-grow container mx-auto px-4 md:px-8 py-12">


        {loading && <div className="text-center py-8">Cargando opciones...</div>}

        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              {/* Tamaño */}
              <div className="bg-white border rounded p-4">
                <h3 className="font-semibold mb-3">Tamaño</h3>
                {getGroup('TAMANIO').values.map(size => (
                  <label key={`size-${size.id}`} className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="cake-size"
                      checked={selectedSizeId === size.id}
                      onChange={() => selectSize(size.id)}
                    />
                    <span>{size.name}</span>
                  </label>
                ))}
              </div>

              {/* Sabores */}
              <div className="bg-white border rounded p-4">
                <h3 className="font-semibold mb-3">Sabores</h3>
                {getGroup('SABOR').values.map(fl => (
                  <label key={`flavor-${fl.id}`} className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={selectedFlavorIds.includes(fl.id)}
                      onChange={(e) => handleFlavorChange(e, fl.id)}
                    />
                    <span>{fl.name} {fl.priceModifier ? `(+ S/ ${fl.priceModifier.toFixed(2)})` : ''}</span>
                  </label>
                ))}
              </div>

              {/* Colores */}
              <div className="bg-white border rounded p-4">
                <h3 className="font-semibold mb-3">Color (opcional)</h3>
                {getGroup('COLOR').values.map(col => (
                  <label key={`color-${col.id}`} className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="cake-color"
                      checked={selectedColorId === col.id}
                      onChange={() => handleColorSelect(col.id)}
                    />
                    <span>{col.name}</span>
                  </label>
                ))}
              </div>

              {/* Cantidad y precio */}
              <div className="bg-white border rounded p-4">
                <h3 className="font-semibold mb-3">Cantidad</h3>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-24 px-2 py-1 border rounded mr-3"
                />
                <span>Precio base:</span>
                <input
                  type="number"
                  value={basePrice}
                  onChange={(e) => setBasePrice(Number(e.target.value) || 0)}
                  className="w-28 px-2 py-1 border rounded ml-2"
                />
              </div>

              {/* Precio estimado */}
              <div className="bg-white border rounded p-4 text-center">
                {previewLoading ? (
                  <p>Calculando precio...</p>
                ) : (
                  <>
                    <div className="text-sm text-gray-500">Precio estimado</div>
                    <div className="text-2xl font-bold text-rose-400 mt-2">
                      S/ {finalPrice.toFixed(2)}
                    </div>
                  </>
                )}
              </div>

              {/* Acciones */}
              <div className="flex flex-col gap-2">
                {/* Botón para "Añadir al Carrito" */}
                <button
                  onClick={handleAddToCart}
                  className="w-full px-4 py-3 bg-rose-500 text-white font-semibold rounded disabled:opacity-50"
                  disabled={isDisabled}
                >
                  Añadir al Carrito
                </button>

                {/* Botón Siguiente */}
                <button
                  onClick={handleNext}
                  className="w-full px-4 py-2 bg-emerald-300 text-white rounded disabled:opacity-50"
                  disabled={isDisabled}
                >
                  Siguiente Paso
                </button>

                <button
                  onClick={() => { setSelectedFlavorIds([]); setSelectedSizeId(null); setSelectedColorId(null); setQuantity(1); setBasePrice(50.0); }}
                  className="w-full px-4 py-2 border rounded"
                >
                  Limpiar
                </button>
              </div>
            </div>

            {/* derecha: preview */}
            <div className="lg:col-span-2">
              <div className="bg-white border rounded p-6">
                <div className="relative mx-auto w-full max-w-xl h-96 bg-gray-50 flex items-center justify-center rounded overflow-hidden">
                  {finalLayers.length === 0 ? (
                    <p className="text-gray-400">Seleccionar sus preferencias</p>
                  ) : (
                    finalLayers.map((layer, idx) => {
                      const url = typeof layer === 'string' ? layer : (layer.src || '');
                      const key = typeof layer === 'object' && layer.id ? layer.id : `${url}-${idx}`;
                      return (
                        <img
                          key={key}
                          src={url}
                          alt={`preview-${idx}`}
                          className="absolute w-3/4 object-contain"
                          style={{ zIndex: 10 + idx }}
                        />
                      );
                    })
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
