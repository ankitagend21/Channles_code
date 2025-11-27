import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";
import { DeviceEventEmitter, PixelRatio } from "react-native";

interface FontScaleContextType {
  fontScale: number;
  refreshKey: number; // Key to trigger a re-render
  setFontScale: (scale: number) => void;
}

// Create Context
const FontScaleContext = createContext<FontScaleContextType | undefined>(undefined);

// Provider Component
export const FontScaleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [fontScale, setFontScale] = useState<number>(1);
  const [refreshKey, setRefreshKey] = useState<number>(0); // Key for triggering a refresh

  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener("onFontScaleChanged", (font: number) => {
     // console.log("Font size changed - Refreshing app...", font);
      setFontScale(font);
      setRefreshKey((prev) => prev + 1); // Change key to trigger a full app re-render
    });

    return () => subscription.remove();
  }, []);

  return (
    <FontScaleContext.Provider value={{ fontScale, refreshKey, setFontScale }}>
      {children}
    </FontScaleContext.Provider>
  );
};

// Custom Hook
export const useFontScale = (): FontScaleContextType => {
  const context = useContext(FontScaleContext);
  if (!context) {
    throw new Error("useFontScale must be used within a FontScaleProvider");
  }
  return context;
};
