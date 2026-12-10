import { useEffect, useRef } from "react";
import type { Category } from "../data/menu";

interface CategoryTabsProps {
  categories: Category[];
  active: string;
}

export default function CategoryTabs({
  categories,
  active,
}: CategoryTabsProps) {
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // اسکرول کردن تب فعال به وسط صفحه
    const activeTab = tabsRef.current?.querySelector(".tab.active");
    if (activeTab) {
      activeTab.scrollIntoView({
        block: "nearest",
        inline: "center",
        behavior: "smooth",
      });
    }
  }, [active]);

  const handleClick = (id: string) => {
    document
      .getElementById(`section-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="tabs" ref={tabsRef}>
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          className={`tab ${active === c.id ? "active" : ""}`}
          onClick={() => handleClick(c.id)}
        >
          {c.title}
        </button>
      ))}
    </nav>
  );
}
