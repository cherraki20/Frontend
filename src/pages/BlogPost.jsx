// src/pages/BlogPost.jsx
import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Newspaper, Tag } from "lucide-react";
import { blogPosts } from "../data/blogPosts";

function renderContent(md = "") {
  return md.split("\n").map((line, i) => {
    const t = line.trim();
    if (!t) return <br key={i} />;
    if (t.startsWith("## "))
      return <h2 key={i} className="text-xl font-semibold mt-4 mb-2">{t.replace("## ", "")}</h2>;
    if (t.startsWith("- "))
      return <li key={i} className="ml-5 list-disc text-muted-foreground">{t.replace("- ", "")}</li>;
    return <p key={i} className="text-muted-foreground">{t}</p>;
  });
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = useMemo(() => blogPosts.find((p) => p.slug === slug), [slug]);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto p-6 md:p-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
          <ArrowLeft className="w-4 h-4" /> Retour au blog
        </Link>
        <h1 className="text-2xl font-bold mt-4">Article introuvable</h1>
        <p className="text-muted-foreground mt-2">Le lien est peut-être incorrect.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
        <ArrowLeft className="w-4 h-4" /> Retour au blog
      </Link>

      <h1 className="text-3xl md:text-4xl font-bold mt-3 mb-3">{post.title}</h1>
      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
        <Newspaper className="w-4 h-4" />
        <span>{post.date} • {post.readMin} min</span>
        <span>•</span>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((t, i) => (
            <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-border">
              <Tag className="w-3 h-3" /> {t}
            </span>
          ))}
        </div>
      </div>

      {post.cover && (
        <div className="rounded-xl overflow-hidden border border-border mb-6">
          <img src={post.cover} alt={post.title} className="w-full h-[260px] object-cover" loading="lazy" />
        </div>
      )}

      <div className="prose prose-sm max-w-none">
        {renderContent(post.content)}
      </div>
    </div>
  );
}
