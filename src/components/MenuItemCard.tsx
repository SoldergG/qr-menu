import { MenuItem } from "@/lib/menu-data";

const BADGE_LABELS: Record<string, string> = {
  new: "New",
  popular: "Popular",
  vegan: "Vegan",
  spicy: "Spicy",
};

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <div className="flex gap-3 py-4 border-b" style={{ borderColor: "var(--border)" }}>
      {/* Emoji icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{ background: "var(--surface2)" }}
      >
        {item.image ?? "🍽️"}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-base" style={{ color: "var(--text)" }}>{item.name}</h3>
            {item.badges && item.badges.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {item.badges.map((b) => (
                  <span key={b} className={`badge badge-${b}`}>
                    {b === "popular" ? "⭐" : b === "vegan" ? "🌱" : b === "spicy" ? "🌶️" : "✨"}{" "}
                    {BADGE_LABELS[b]}
                  </span>
                ))}
              </div>
            )}
          </div>
          <span className="font-bold text-base flex-shrink-0" style={{ color: "var(--accent)" }}>
            €{item.price.toFixed(2)}
          </span>
        </div>

        <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--muted)" }}>
          {item.description}
        </p>

        {item.allergens && item.allergens.length > 0 && (
          <p className="text-xs mt-1.5" style={{ color: "var(--muted)", opacity: 0.7 }}>
            ⚠️ Contains: {item.allergens.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
