"use client";
import Link from "next/link";
import { useState } from "react";

type Resource = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  thumbnail_url: string | null;
  is_free: boolean;
  created_at: string;
};

const categories = [
  "All",
  "Green Screen",
  "Memes & Reactions",
  "Sounds",
  "Overlays",
  "Templates",
  "Other",
];

export default function ResourceFilters({
  resources,
}: {
  resources: Resource[];
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredResources = resources.filter((r) => {
    const matchesCategory =
      activeCategory === "All" || r.category === activeCategory;

    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      r.title.toLowerCase().includes(searchText) ||
      (r.description || "").toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <div className="search-box" style={{ marginBottom: "22px" }}>
        <input
          type="search"
          placeholder="Search creator resources..."
          aria-label="Search creator resources"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "14px 16px",
            border: "1px solid #444",
            borderRadius: "10px",
            background: "#111",
            color: "#fff",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />
      </div>

      <div className="chips">
        {categories.map((category) => (
          <button
            type="button"
            className={
              activeCategory === category ? "chip active" : "chip"
            }
            key={category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredResources.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">✳</div>
          <h3>
            {resources.length === 0
              ? "Your library starts here."
              : "No resources found."}
          </h3>
          <p>
            {resources.length === 0
              ? "Publish your first resource from the admin dashboard."
              : "Try another search or category."}
          </p>
        </div>
      ) : (
        <div className="cards">
          {filteredResources.map((r) => (
            <article className="resource" key={r.id}>
             <Link className="resource-open" href={`/resource/${r.id}`}> <div className="thumb">
                {r.thumbnail_url ? (
                  <img src={r.thumbnail_url} alt={r.title} />
                ) : (
                  <span>✳</span>
                )}
                <label>{r.category}</label>
              </div></Link>

              <div className="resource-body">
                <Link
  className="resource-title"
  href={`/resource/${r.id}`}
>
  {r.title}
</Link>
                <p>
                  {r.description ||
                    "A useful asset for your next creation."}
                </p>
                <div className="resource-foot">
                  <span>{r.is_free ? "FREE" : "PREMIUM"}</span>
                  <a href={`/api/download/${r.id}`}>
                    Download ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}