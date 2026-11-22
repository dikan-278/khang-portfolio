"use client";

import { useEffect } from "react";

type ScrollCraftApi = { destroy: () => void };
type ScrollCraftGlobal = { mount: (root: Element) => ScrollCraftApi };

declare global {
  interface Window {
    ScrollCraft?: ScrollCraftGlobal;
  }
}

const SRC = "/scrollcraft/scrollcraft.js";

// Loads the scroll-craft engine (served verbatim from public/scrollcraft) once
// the page has hydrated, mounts it over the document, and tears it down on
// unmount. The engine reads data-sc-* attributes from the markup React
// rendered; it never generates DOM of its own.
export default function ScrollCraftMount() {
  useEffect(() => {
    let api: ScrollCraftApi | null = null;
    let cancelled = false;

    const mount = () => {
      if (cancelled || !window.ScrollCraft) return;
      api = window.ScrollCraft.mount(document.body);
    };

    if (window.ScrollCraft) {
      mount();
    } else {
      let script = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = SRC;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", mount, { once: true });
    }

    return () => {
      cancelled = true;
      api?.destroy();
    };
  }, []);

  return null;
}
