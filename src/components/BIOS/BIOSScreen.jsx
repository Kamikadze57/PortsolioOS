import React, { useEffect, useState } from "react";
import css from "./BIOSScreen.module.css";

const BIOSScreen = ({ onComplete }) => {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={css.container}>
      <header className={css.header}>
        <svg className={css.biosLogo}>
          <use href="/icons.svg#logo"></use>
        </svg>
        <p>AMERICAN MEGADEVELOPER<br/>CORE BIOS (C) 2026</p>
      </header>

      <main className={css.specs}>
        <p>
          BIOS Version: <span className={css.cyanText}>12.07.2007-Release</span>
        </p>
        <p>Gate A20 Emulation Status: Successful</p>
        <br />
        <p>CPU: Intel(R) Core(TM) I5-10400F @ 2.90GHz</p>
        <p>Speed: 2900MHz (6 Cores, 12 Threads)</p>
        <p>
          RAM Testing: 49152MB <span className={css.yellowText}>OK</span>
        </p>
        <p>
          Primary Storage: NVMe SSD Samsung 970 EVO Plus 512GB <span className={css.yellowText}>OK</span>
        </p>
        <p>GPU: NVIDIA GeForce RTX 3070 (VRAM 8192MB)</p>
        <br />
        <p>USB Devices Total: 1 Keyboard, 1 Mouse, 2 Hubs</p>
        <p>DHCP IP Address: 192.168.1.105</p>
        <p>All systems nominal. Initializing OS boot sequence...</p>
        <br />
        <p>Loading Windows{dots}</p>
      </main>

      <footer className={css.footer}>Press DEL to enter SETUP, F12 for Boot Menu (Or just sit back and enjoy)</footer>
    </div>
  );
};

export default BIOSScreen;
