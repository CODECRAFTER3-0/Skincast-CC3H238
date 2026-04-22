import React, { useState, useEffect } from 'react';
import { useAnalysis } from "../../context/AnalysisContext";

const MyAnalysis = () => {
  const { analysis } = useAnalysis();

  const [analysisData, setAnalysisData] = useState(null);
  const [history, setHistory] = useState([]);
  const [viewMode, setViewMode] = useState('current');

  /* 🔥 Convert AQI */
  const formatAQI = (aqi) => {
    if (!aqi) return { value: 0, label: "N/A" };

    if (aqi <= 50) return { value: 1, label: "Good" };
    if (aqi <= 100) return { value: 2, label: "Moderate" };
    if (aqi <= 150) return { value: 3, label: "Unhealthy (Sensitive)" };
    if (aqi <= 200) return { value: 4, label: "Unhealthy" };
    return { value: 5, label: "Hazardous" };
  };

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('analysisHistory')) || [];
    setHistory(savedHistory);

    if (analysis) {
      const formatted = {
        ...analysis,
        aqi: formatAQI(analysis.aqi),
      };

      setAnalysisData(formatted);
    } else if (savedHistory.length > 0) {
      setAnalysisData(savedHistory[0]);
    }
  }, [analysis]);

  if (!analysisData) {
    return <div className="text-center mt-10">Loading analysis...</div>;
  }

  const { weather, aqi, recommendation, date, time } = analysisData;

  const switchToHistory = () => setViewMode('history');
  const switchToCurrent = () => setViewMode('current');

  /* ---------------- CURRENT VIEW ---------------- */
  const renderCurrentAnalysis = () => (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary flex items-center gap-2">
          🔬 Skin Analysis
        </h1>
        <p className="text-sm text-gray-500">
          {date} {time}
        </p>
      </div>

      {/* WEATHER + AQI */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

        {/* WEATHER */}
        <div className="bg-white/30 p-5 rounded-xl">
          <p className="text-2xl font-bold">
            {weather?.temp}°C
          </p>
          <p>{weather?.condition}</p>
          <p>Humidity: {weather?.humidity}%</p>
          <p>UV: {weather?.uvi}</p>
        </div>

        {/* AQI */}
        <div className="bg-white/30 p-5 rounded-xl">
          <p className="text-2xl font-bold">
            AQI {aqi.value}
          </p>
          <p>{aqi.label}</p>
        </div>
      </div>

      {/* RECOMMENDATIONS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div>
          <h3>✨ Ingredients</h3>
          {recommendation?.ingredients?.map((i, idx) => (
            <p key={idx}>{i}</p>
          ))}
        </div>

        <div>
          <h3>⚠️ Avoid</h3>
          {recommendation?.avoid?.map((i, idx) => (
            <p key={idx}>{i}</p>
          ))}
        </div>

        <div>
          <h3>🌿 Remedies</h3>
          {recommendation?.remedies?.map((i, idx) => (
            <p key={idx}>{i}</p>
          ))}
        </div>

        <div>
          <h3>🛍️ Products</h3>
          {recommendation?.productTypes?.map((i, idx) => (
            <p key={idx}>{i}</p>
          ))}
        </div>

      </div>

      <div className="mt-6 text-center">
        <button onClick={switchToHistory}>
          View History ({history.length})
        </button>
      </div>
    </>
  );

  /* ---------------- HISTORY VIEW ---------------- */
  const renderHistoryView = () => (
    <>
      <button onClick={switchToCurrent}>← Back</button>

      {history.map((item) => (
        <div key={item.id} className="p-4 border mb-2">
          <p>{item.date} {item.time}</p>
          <p>Location: {item.location}</p>
        </div>
      ))}
    </>
  );

  return (
    <div className="p-6">
      {viewMode === "current"
        ? renderCurrentAnalysis()
        : renderHistoryView()}
    </div>
  );
};

export default MyAnalysis;