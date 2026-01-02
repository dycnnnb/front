import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { App as VueApp, createApp } from "vue";
import ProjectSection from "../vue/ProjectSection.vue";

export function VueProjectSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const appRef = useRef<VueApp<Element> | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }
    const app = createApp(ProjectSection, {
      navigateToGallery: () => navigate("/gallery")
    });
    app.mount(containerRef.current);
    appRef.current = app;
    return () => {
      if (appRef.current) {
        appRef.current.unmount();
        appRef.current = null;
      }
    };
  }, [navigate]);

  return <div ref={containerRef} />;
}

