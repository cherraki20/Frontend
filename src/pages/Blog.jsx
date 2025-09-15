import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Tag, Newspaper } from "lucide-react";
import { blogPosts as posts } from "../data/blogPosts";

const TABS = ["Tout", "CV", "Entretien", "Réseau", "Tendances", "Marché"];

export default function Blog() {
  const [activeTab, setActiveTab] = useState("Tout");
  const [activeTag, setActiveTag] = useState(null);

  const visible = useMemo(() => {
    let list = [...posts];
    if (activeTab !== "Tout") list = list.filter((p) => p.tags.includes(activeTab));
    if (activeTag) list = list.filter((p) => p.tags.includes(activeTag));
    return list;
  }, [activeTab, activeTag]);

  const featured = visible[0];
  const rest = visible.slice(1);

  const onImgError = (e) => {
    e.currentTarget.src = "/images/placeholder.jpg"; // اختياري: إلى عندك بلاسيهولدر محلي
  };

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Blog</h1>
        <p className="text-muted-foreground">
          Conseils carrière, tendances du marché et histoires inspirantes.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => {
              setActiveTab(t);
              setActiveTag(null);
            }}
            className={
              "px-4 py-2 rounded-full border text-sm transition " +
              (t === activeTab
                ? "bg-primary text-primary-foreground border-transparent"
                : "bg-card border-border hover:bg-accent")
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* Featured */}
      {featured && (
        <Link to={`/blog/${featured.slug}`} className="block mb-8 group">
          <article className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="overflow-hidden rounded-2xl border border-border">
              <div className="w-full aspect-[16/10]">
                <img
                  src={featured.cover}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={onImgError}
                />
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <Newspaper className="w-4 h-4" />
                <span>
                  {featured.date} • {featured.readMin} min
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-3 group-hover:underline">
                {featured.title}
              </h2>
              <p className="text-muted-foreground mb-4">{featured.excerpt}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {featured.tags.map((t, i) => (
                  <button
                    key={i}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTag(t === activeTag ? null : t);
                    }}
                    className={
                      "inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border transition " +
                      (t === activeTag
                        ? "bg-primary text-primary-foreground border-transparent"
                        : "border-border hover:bg-accent")
                    }
                  >
                    <Tag className="w-3 h-3" /> {t}
                  </button>
                ))}
              </div>
            </div>
          </article>
        </Link>
      )}

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="group">
            <article className="overflow-hidden rounded-2xl border border-border bg-card hover:shadow-lg transition">
              <div className="h-44 w-full overflow-hidden">
                <img
                  src={p.cover}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={onImgError}
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                  <Newspaper className="w-4 h-4" />
                  <span>
                    {p.date} • {p.readMin} min
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:underline">
                  {p.title}
                </h3>
                <p className="text-muted-foreground mb-3 line-clamp-3">{p.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t, ti) => (
                    <span
                      key={ti}
                      className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border border-border"
                    >
                      <Tag className="w-3 h-3" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
