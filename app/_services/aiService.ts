const API_KEY = "REPLACE_WITH_YOUR_API_KEY"; 
const PROJECT_ID = "REPLACE_WITH_YOUR_PROJECT_ID";

const VERSION = "2";
export const analyzeVehicle = async (base64Data: string) => {
  const url = `https://detect.roboflow.com/${PROJECT_ID}/${VERSION}?api_key=${API_KEY}`;
  
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: base64Data.replace(/^data:image\/(png|jpg|jpeg);base64,/, "")
    });
    return await response.json();
  } catch (error) {
    console.error("VisionGuard AI Service Error:", error);
    throw error;
  }
};
