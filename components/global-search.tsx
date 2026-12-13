"use client"

import { useState } from "react"
import { Search, X } from "lucide-react"

export interface GlobalSearchItem {
  id: string
  label: string
  sub?: string
  group: string
  tab: "dorks" | "payloads" | "tools" | "xss-exploit"
  search?: string
  filter?: string
}

export function GlobalSearch({
  items,
  placeholder,
  noResults,
  onGo,
}: {
  items: GlobalSearchItem[]
  placeholder: string
  noResults: string
  onGo: (item: GlobalSearchItem) => void
}) {
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)

  const query = q.trim().toLowerCase()
  const results = query.length < 2
    ? []
    : items
        .filter((it) => it.label.toLowerCase().includes(query) || (it.sub ?? "").toLowerCase().includes(query))
        .slice(0, 40)

  const grouped = results.reduce<Record<string, GlobalSearchItem[]>>((acc, it) => {
    (acc[it.group] ??= []).push(it)
    return acc
  }, {})

  return (
    <div className="relative max-w-2xl mx-auto mb-8">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
      <input
        type="text"
        value={q}
        placeholder={placeholder}
        onChange={(e) => { setQ(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        aria-label={placeholder}
        className="w-full pl-11 pr-10 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 transition-all"
      />
      {q && (
        <button onClick={() => { setQ(""); setOpen(false) }} aria-label="clear" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white z-10">
          <X className="h-4 w-4" />
        </button>
      )}
      {open && query.length >= 2 && (
        <div className="absolute z-50 mt-2 w-full max-h-96 overflow-y-auto rounded-xl border border-white/15 bg-gray-900/95 backdrop-blur-md shadow-2xl text-left">
          {results.length === 0 && <p className="px-4 py-3 text-sm text-gray-500">{noResults}</p>}
          {Object.entries(grouped).map(([group, list]) => (
            <div key={group} className="py-1">
              <p className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-500">{group}</p>
              {list.map((it) => (
                <button
                  key={it.id}
                  onMouseDown={(e) => { e.preventDefault(); onGo(it); setOpen(false) }}
                  className="w-full px-4 py-2 flex flex-col items-start hover:bg-white/10 transition-colors"
                >
                  <span className="text-sm text-white">{it.label}</span>
                  {it.sub && <span className="text-[11px] text-gray-500 line-clamp-1">{it.sub}</span>}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
