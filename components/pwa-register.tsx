"use client"

import { useEffect } from "react"

/**
 * Registers the service worker for offline support.
 * Uses a relative URL ("sw.js") so it resolves correctly both in local dev
 * (served at /) and on GitHub Pages (served under /hacking-dorks/).
 */
export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return
    if (!("serviceWorker" in navigator)) return
    const onLoad = () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* registration failure is non-fatal: the app still works online */
      })
    }
    window.addEventListener("load", onLoad)
    return () => window.removeEventListener("load", onLoad)
  }, [])
  return null
}
