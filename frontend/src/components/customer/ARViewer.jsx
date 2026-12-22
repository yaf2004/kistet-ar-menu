import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

// Loads an actual GLB in Google's model-viewer and hands off to native phone AR.
export default function ARViewer({ item, onClose }) {
  const viewerRef = useRef(null);
  const [modelViewerReady, setModelViewerReady] = useState(false);

  useEffect(() => {
    const existing = customElements.get("model-viewer");
    if (existing) {
      existing.meshoptDecoderLocation = "https://unpkg.com/meshoptimizer@0.18.1/meshopt_decoder.js";
      setModelViewerReady(true);
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
    script.onload = () => {
      const ModelViewerElement = customElements.get("model-viewer");
      if (ModelViewerElement) {
        ModelViewerElement.meshoptDecoderLocation = "https://unpkg.com/meshoptimizer@0.18.1/meshopt_decoder.js";
      }
      setModelViewerReady(true);
    };
    document.head.appendChild(script);
    return () => {
      // The custom element is intentionally kept registered for subsequent views.
    };
  }, []);

  if (!item) return null;
  const hasModel = Boolean(item.model_3d_url);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-gradient-to-br from-stone-950 via-stone-800 to-amber-950">
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/60 to-transparent">
        <div className="text-white">
          <p className="font-semibold text-sm">{item.name}</p>
          {item.price && <p className="text-xs text-white/70">{item.price}</p>}
        </div>
        <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white" aria-label="Close AR viewer">
          <X size={18} />
        </button>
      </div>

      {hasModel && modelViewerReady ? (
        <>
          {/* eslint-disable-next-line react/no-unknown-property */}
          <model-viewer
            ref={viewerRef}
            src={item.model_3d_url}
            alt={item.name}
            ar
            ar-modes="webxr scene-viewer quick-look"
            camera-controls
            auto-rotate
            shadow-intensity="1"
            exposure="1.1"
            environment-image="neutral"
            skybox-image="https://modelviewer.dev/shared-assets/environments/spruit_sunrise_1k_HDR.hdr"
            style={{ width: "100%", height: "100%", backgroundColor: "transparent" }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent text-center">
            <p className="text-white text-sm font-medium">Tap the AR icon in the bottom-right of the viewer to place this dish on your table.</p>
            <p className="text-white/60 text-xs mt-1">Drag to rotate · Pinch or scroll to zoom</p>
          </div>
        </>
      ) : hasModel && !modelViewerReady ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-white/70 text-sm">Loading 3D model...</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          {item.image_url ? (
            <img src={item.image_url} alt={item.name} className="max-w-full max-h-[70vh] rounded-2xl object-contain" />
          ) : (
            <p className="text-white/60 text-sm">No image available</p>
          )}
          <p className="text-white/60 text-xs mt-6 text-center max-w-xs">A 3D AR view is not available for this item yet.</p>
        </div>
      )}
    </div>
  );
}
