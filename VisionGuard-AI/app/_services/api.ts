export const getAlerts = async () => {
  try {
    return [
      { id: "1", type_tr: "Motosiklet", type_en: "Motorcycle", level: "High", camera: "Kuzey-01", timestamp: "22:15", confidence: 0.92 },
      { id: "2", type_tr: "Binek Araç", type_en: "Car", level: "Low", camera: "Otopark-04", timestamp: "22:10", confidence: 0.88 }
    ];
  } catch (error) {
    return [];
  }
};