import { useEffect, useState } from "react";
import CategoryTabs from "./components/CategoryTabs";
import MenuList from "./components/MenuList";
import { categories, menuItems } from "./data/menu";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>(
    categories[0].id,
  );

  useEffect(() => {
    // آپدیت کردن تب فعال بر اساس اسکرول
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("section-", "");
            setActiveCategory(id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    const sections = document.querySelectorAll("main section");
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="hero">
        {/* اگه عکس داری، مسیرش رو اینجا بذار */}
        <img src="/images/hero.jpg" alt="ورزشکار در حال تمرین بوکس" />
        <div className="hero-text">
          <div className="eyebrow display">MENU · منو</div>
          <h1 className="display">
            قدرت را
            <br />
            <span>بنوش</span>
          </h1>
          <p>متن</p>
        </div>
      </header>

      {/* نوارهای لیمویی ضربدری */}
      <div className="tape-wrapper" aria-hidden="true">
        <div className="tape tape-1">
          <div className="tape-content display">
            <b>STAY STRONG</b>
            <i>✦</i>
            <b>NEVER QUIT</b>
            <i>✦</i>
            <b>TRAIN HARD</b>
            <i>✦</i>
            <b>STAY STRONG</b>
            <i>✦</i>
            <b>NEVER QUIT</b>
            <i>✦</i>
            <b>TRAIN HARD</b>
            <i>✦</i>
          </div>
        </div>
        <div className="tape tape-2">
          <div className="tape-content tape-content-reverse display">
            <b>STAY STRONG</b>
            <i>✦</i>
            <b>NEVER QUIT</b>
            <i>✦</i>
            <b>TRAIN HARD</b>
            <i>✦</i>
            <b>STAY STRONG</b>
            <i>✦</i>
            <b>NEVER QUIT</b>
            <i>✦</i>
            <b>TRAIN HARD</b>
            <i>✦</i>
          </div>
        </div>
      </div>

      <CategoryTabs categories={categories} active={activeCategory} />

      <main>
        {categories.map((cat) => (
          <MenuList
            key={cat.id}
            category={cat}
            items={menuItems.filter((i) => i.category === cat.id)}
          />
        ))}

        <footer className="foot">
          <div className="display">STAY STRONG</div>
          <p>
            قیمت‌ها به تومان هستند و مالیات شامل آن‌ها می‌شود.
            <br />
            سفارش حضوری در پیشخوان باشگاه.
          </p>
          <div className="tape-mini display">TRAIN HARD · NEVER QUIT</div>
        </footer>
      </main>
    </>
  );
}
