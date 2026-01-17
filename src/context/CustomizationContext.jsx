// src/context/CustomizationContext.jsx
import React, { createContext, useContext, useState } from 'react';

const CustomizationContext = createContext();

export function useCustomization() {
  return useContext(CustomizationContext);
}

export function CustomizationProvider({ children }) {
  const [customization, setCustomization] = useState(null); // { sizeId, flavorIds, quantity, basePrice, estimatedPrice }
  const [previewResponse, setPreviewResponse] = useState(null); // respuesta del backend

  const value = {
    customization,
    setCustomization,
    previewResponse,
    setPreviewResponse
  };

  return (
    <CustomizationContext.Provider value={value}>
      {children}
    </CustomizationContext.Provider>
  );
}
