import React, { useEffect, useState } from "react";
import css from "./BIOSScreen.module.css";

const BIOSScreen = ({ onComplete }) => {
  const [dots, setDots] = useState("");
  const [isSetupOpen, setIsSetupOpen] = useState(false);

  // Portfolio interactive settings
  const [settings, setSettings] = useState({
    soundFX: true,
    smoothAnimations: true,
    highContrastMode: false,
    developerMode: true,
  });

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Dots animation timer
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Complete timer (currently disabled for setup testing)
  useEffect(() => {
    const timer = setTimeout(() => {
      // onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Keydown listener for entering Setup (Delete) or Exiting Setup (Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Delete" || e.key === "Del") {
        setIsSetupOpen(true);
      }
      if (e.key === "Escape" && isSetupOpen) {
        setIsSetupOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSetupOpen]);

  // Current Time UEFI Header
  const [uefiTime, setUefiTime] = useState("");
  const [uefiDate, setUefiDate] = useState("");

  // State for visitor PC characteristics
  const [userHardware, setUserHardware] = useState({
    ram: "Detecting...",
    cores: "Detecting...",
    gpu: "NVIDIA / AMD Graphics",
    language: navigator.language || "uk-UA",
  });

  // Effect for visitor PC characteristics detection via WebGL & Navigator
  useEffect(() => {
    // RAM estimation (navigator.deviceMemory returns GB values like 4, 8)
    const ramSize = navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "Not Detected";
    // CPU threads
    const cpuThreads = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} Threads` : "Not Detected";
    // Viewport
    const detectedViewport = window.innerWidth && window.innerHeight ? `${window.innerWidth}px W / ${window.innerHeight}px H` : "Not Detected";
    // Operational System
    const getOS = () => {
      const ua = navigator.userAgent;
      if (ua.includes("Win")) return "Windows";
      if (ua.includes("Mac")) return "macOS";
      if (ua.includes("Linux")) return "Linux";
      if (ua.includes("Android")) return "Android";
      if (ua.includes("like Mac") || ua.includes("iPhone") || ua.includes("iPad")) return "iOS";
      return navigator.platform || "Unknown OS";
    };
    const detectedOS = getOS();
    // Internet connection
    const detectedConnection = navigator.connection?.effectiveType ? `${navigator.connection.effectiveType.toUpperCase()}` : "Not Detected";
    // GPU via WebGL (cleaned up string)
    let detectedGpu = "Dedicated Gaming GPU";
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (gl) {
        const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
        if (debugInfo) {
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
          if (renderer) {
            let cleanName = renderer;
            // Extract clean GPU model from ANGLE wrapper
            if (renderer.includes("ANGLE")) {
              const match = renderer.match(/\(.*?,\s*([^()]+)(?:\s*\([^)]*\))?/);
              if (match && match[1]) {
                cleanName = match[1].trim();
              }
            }
            // Strip trailing Direct3D or driver info
            cleanName = cleanName.split("Direct3D")[0].trim();
            detectedGpu = cleanName || renderer;
          }
        }
      }
    } catch (e) {}

    setUserHardware({
      ram: ramSize,
      cores: cpuThreads,
      gpu: detectedGpu,
      viewport: detectedViewport,
      os: detectedOS,
      connection: detectedConnection,
      language: navigator.language,
    });

    // 4. Clock update interval
    const updateClock = () => {
      const now = new Date();
      setUefiTime(now.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" }));
      setUefiDate(now.toLocaleDateString("uk-UA", { day: "2-digit", month: "2-digit", year: "numeric" }));
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  if (isSetupOpen) {
    return (
      <div className={css.container}>
        <header className={css.setupHeader}>
          <div className={css.setupHeaderLeft}>
            <svg className={css.biosLogo}>
              <use href="/icons.svg#logo"></use>
            </svg>
            <span className={css.headerTitle}>UEFI BIOS Utility - EZ Mode</span>
          </div>
          <div className={css.cyanText}>
            {uefiDate} | {uefiTime} | Lang: {userHardware.language}
          </div>
        </header>
        <main className={css.setupMain}>
          <div>
            <h6 className={css.cyanText}>=== GUEST HARDWARE ===</h6>
            <ul className={css.VisitorHardwareList}>
              <li className={css.VisitorHardwareItem}>
                <p>
                  Detected GPU: <span className={css.yellowText}>{userHardware.gpu}</span>
                </p>
              </li>
              <li className={css.VisitorHardwareItem}>
                <p>
                  CPU Threads: <span className={css.yellowText}>{userHardware.cores}</span>
                </p>
              </li>
              <li className={css.VisitorHardwareItem}>
                <p>
                  Estimated RAM: <span className={css.yellowText}>{userHardware.ram}</span>
                </p>
              </li>
              <li className={css.VisitorHardwareItem}>
                <p>
                  Viewport: <span className={css.yellowText}>{userHardware.viewport}</span>
                </p>
              </li>
              <li className={css.VisitorHardwareItem}>
                <p>
                  OS: <span className={css.yellowText}>{userHardware.os}</span>
                </p>
              </li>
              <li className={css.VisitorHardwareItem}>
                <p>
                  Internet Connection: <span className={css.yellowText}>{userHardware.connection}</span>
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h6 className={css.cyanText}>=== CANDIDATE PROFILE ===</h6>
            <ul className={css.candidateList}>
              <li className={css.candidateItem}>
                <p>
                  Developer: <span className={css.yellowText}>Pavlo Savitskyi</span>
                </p>
              </li>
              <li className={css.candidateItem}>
                <p>
                  Location: <span className={css.yellowText}>Ukraine</span>
                </p>
              </li>
              <li className={css.candidateItem}>
                <p>
                  Education: <span className={css.yellowText}>VNTU & KMVPUZT</span>
                </p>
              </li>
              <li className={css.candidateItem}>
                <p>
                  Languages: <span className={css.yellowText}>Ukrainian (Native), English (B2)</span>
                </p>
              </li>
              <li className={css.candidateItem}>
                <p>
                  GitHub:{" "}
                  <a href="https://github.com/Kamikadze57" className={css.yellowText}>
                    Kamikadze57
                  </a>
                </p>
              </li>
              <li className={css.candidateItem}>
                <p>
                  Core Stack: <span className={css.yellowText}>Vanilla, React, TypeScript, Vite</span>
                </p>
              </li>
            </ul>
          </div>

          <div className={css.mainBottom}>
            <h6 className={css.cyanText}>=== SYSTEM CONFIGURATION ===</h6>
            <ul className={css.settingsList}>
              <li className={css.settingItem}>
                <p onClick={() => toggleSetting("soundFX")}>
                  UI Sound Effects: <span className={css.yellowText}>{settings.soundFX ? "ENABLED" : "DISABLED"}</span> (Click to toggle)
                </p>
              </li>
              <li className={css.settingItem}>
                <p onClick={() => toggleSetting("smoothAnimations")}>
                  Smooth Animations: <span className={css.yellowText}>{settings.smoothAnimations ? "ENABLED" : "DISABLED"}</span> (Click to toggle)
                </p>
              </li>
              <li className={css.settingItem}>
                <p onClick={() => toggleSetting("highContrastMode")}>
                  High Contrast Mode: <span className={css.yellowText}>{settings.highContrastMode ? "ENABLED" : "DISABLED"}</span> (Click to toggle)
                </p>
              </li>
              <li className={css.settingItem}>
                <p onClick={() => toggleSetting("developerMode")}>
                  Developer Console Log: <span className={css.yellowText}>{settings.developerMode ? "ENABLED" : "DISABLED"}</span> (Click to toggle)
                </p>
              </li>
            </ul>
          </div>
        </main>
        <footer className={css.footer}>
          <span>Press ESC or click Exit to boot System</span>
          <button onClick={() => setIsSetupOpen(false)} className={css.exitButton}>
            Save & Exit (ESC)
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className={css.container}>
      <header className={css.header}>
        <svg className={css.biosLogo}>
          <use href="/icons.svg#logo"></use>
        </svg>
        <p>
          UKRAINIAN MEGADEVELOPER
          <br />
          CORE BIOS (C) 2026
        </p>
      </header>
      <main>
        <ul className={css.webSpecsList}>
          <li className={css.webSpecsItem}>
            <p>
              BIOS Version: <span className={css.cyanText}>12.07.2007-Release</span>
            </p>
          </li>
          <li className={css.webSpecsItem}>
            <p>
              Engine: React & Vite <span className={css.yellowText}>OK</span>
            </p>
          </li>
        </ul>
        <ul className={css.hardwareSpecsList}>
          <li className={css.hardwareSpecsItem}>
            <p>CPU: Intel(R) Core(TM) I5-10400F @ 2.90GHz</p>
          </li>
          <li className={css.hardwareSpecsItem}>
            <p>Speed: 2900MHz (6 Cores, 12 Threads)</p>
          </li>
          <li className={css.hardwareSpecsItem}>
            <p>
              RAM Testing: 49152MB <span className={css.yellowText}>OK</span>
            </p>
          </li>
          <li className={css.hardwareSpecsItem}>
            <p>
              Primary Storage: NVMe SSD Samsung 970 EVO Plus 512GB <span className={css.yellowText}>OK</span>
            </p>
          </li>
          <li className={css.hardwareSpecsItem}>
            <p>GPU: NVIDIA GeForce RTX 3070 (VRAM 8192MB)</p>
          </li>
        </ul>
        <ul className={css.anotherSpecsList}>
          <li className={css.anotherSpecsItem}>
            <p>Peripherals: Keyboard, Mouse, Monitor</p>
          </li>
          <li className={css.anotherSpecsItem}>
            Network Status: Localhost 127.0.0.1 (No Escape) <span className={css.yellowText}>SECURE</span>
          </li>
          <li className={css.anotherSpecsItem}>
            <p>All systems nominal. Initializing OS boot sequence...</p>
          </li>
        </ul>
        <p>Loading Windows{dots}</p>
      </main>
      <footer className={css.footer}>Press DEL to enter SETUP (Or just sit back and enjoy)</footer>
    </div>
  );
};

export default BIOSScreen;
