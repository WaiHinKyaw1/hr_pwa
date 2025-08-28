"use client";

import { useEffect, useState } from "react";

export default function InstallPWAButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
    const isInstalledBefore = localStorage.getItem("pwaInstalled") === "true";

    if (!isStandalone && !isInstalledBefore) {
      setShowButton(true);
    }

    // Listen for beforeinstallprompt
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowButton(true);
    };
    window.addEventListener("beforeinstallprompt", handler);

    // Listen for appinstalled event
    const handleAppInstalled = () => {
      console.log("PWA installed ✅");
      setShowButton(false);
      localStorage.setItem("pwaInstalled", "true");
    };
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert("This browser does not support installing this app.");
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      console.log("User installed app");
      setShowButton(false);
      localStorage.setItem("pwaInstalled", "true");
    } else {
      console.log("User cancelled install");
    }

    setDeferredPrompt(null);
  };

  if (!showButton) return null;

  return (
    <button
      onClick={handleInstallClick}
        style={{
            padding: "8px 16px",
            fontSize: "14px",
            cursor: "pointer",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#385679ff",
            color: "#fff",
        }}
    >
    Install App
    </button>
  );
}
