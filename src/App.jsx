import React, { useState } from "react";
import BIOSScreen from "./components/BIOS/BIOSScreen";
import LockScreen from "./components/LockScreen/LockScreen";

function App() {
  // 'bios', 'lock', 'desktop'
  const [currentScreen, setCurrentScreen] = useState("bios");

  const handleBIOSComplete = () => {
    setCurrentScreen("lock");
  };
  const handleLockComplete = () => {
    setCurrentScreen("desktop");
  };

  return (
    <>
      {currentScreen === "bios" && <BIOSScreen onComplete={handleBIOSComplete} />}
      {currentScreen === "lock" && <LockScreen onComplete={handleLockComplete} />}
      {currentScreen === "desktop" && (
        <div>
          <h2>[Рабочий стол Windows 11 — Шаг 3]</h2>
        </div>
      )}
    </>
  );
}

export default App;
