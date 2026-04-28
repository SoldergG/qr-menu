"use client";

import { useState } from "react";
import { RESTAURANT, CATEGORIES, MENU_ITEMS } from "@/lib/menu-data";
import MenuItemCard from "@/components/MenuItemCard";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("entradas");
  const [search, setSearch] = useState("");

  const filtered = MENU_ITEMS.filter((item) => {
    const matchCat = item.category === activeCategory;
    const matchSearch = search === "" ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    return matchSearch ? (search ? matchSearch : matchCat) : false;
  });

  const displayItems = search
    ? MENU_ITEMS.filter((i) =>
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.description.toLowerCase().includes(search.toLowerCase())
      )
    : filtered;

  return (
    <div className="min-h-screen fade-in" style={{ background: "var(--bg)" }}>
      {/* Header */}
      <header className="text-center px-6 pt-8 pb-6">
        <div className="text-5xl mb-3">{RESTAURANT.logo}</div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--text)" }}>{RESTAURANT.name}</h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>{RESTAURANT.tagline}</p>
        <div className="flex items-center justify-center gap-3 mt-3 text-xs" style={{ color: "var(--muted)" }}>
          <span>📍 {RESTAURANT.address}</span>
        </div>
        <div className="flex items-center justify-center gap-3 mt-1 text-xs" style={{ color: "var(--muted)" }}>
          <span>🕐 {RESTAURANT.hours}</span>
          <span>·</span>
          <span>📞 {RESTAURANT.phone}</span>
        </div>
      </header>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className="relative max-w-lg mx-auto">
          <input
            type="search"
            placeholder="Search menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-3 pl-10 pr-4 rounded-xl border text-sm"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text)",
              fontFamily: "inherit",
            }}
          />
          <svg className="absolute left-3 top-3.5 w-4 h-4" style={{ color: "var(--muted)" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
      </div>

      {/* Category tabs */}
      {!search && (
        <div className="overflow-x-auto px-4 mb-4">
          <div className="flex gap-2 pb-1 max-w-lg mx-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0"
                style={{
                  background: activeCategory === cat.id ? "var(--accent)" : "var(--surface)",
                  color: activeCategory === cat.id ? "white" : "var(--muted)",
                  border: `1px solid ${activeCategory === cat.id ? "var(--accent)" : "var(--border)"}`,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Menu items */}
      <main className="px-4 pb-20 max-w-lg mx-auto">
        {!search && (
          <div className="mb-3">
            <h2 className="text-lg font-bold" style={{ color: "var(--text)" }}>
              {CATEGORIES.find((c) => c.id === activeCategory)?.emoji}{" "}
              {CATEGORIES.find((c) => c.id === activeCategory)?.name}
            </h2>
            {CATEGORIES.find((c) => c.id === activeCategory)?.description && (
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                {CATEGORIES.find((c) => c.id === activeCategory)?.description}
              </p>
            )}
          </div>
        )}

        {search && (
          <p className="text-sm mb-3" style={{ color: "var(--muted)" }}>
            {displayItems.length} result{displayItems.length !== 1 ? "s" : ""} for &ldquo;{search}&rdquo;
          </p>
        )}

        {displayItems.length === 0 ? (
          <div className="text-center py-12" style={{ color: "var(--muted)" }}>
            <p className="text-4xl mb-2">🔍</p>
            <p>Nothing found</p>
          </div>
        ) : (
          <div>
            {displayItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* WiFi card */}
        <div
          className="mt-8 p-4 rounded-xl border text-center"
          style={{ background: "var(--surface2)", borderColor: "var(--border)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--muted)" }}>Free WiFi</p>
          <p className="font-bold text-lg" style={{ color: "var(--text)" }}>{RESTAURANT.wifi}</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>Password: {RESTAURANT.wifiPassword}</p>
        </div>

        <p className="text-xs text-center mt-6" style={{ color: "var(--muted)" }}>
          Prices include VAT · Ask staff about allergens
        </p>
      </main>
    </div>
  );
}
