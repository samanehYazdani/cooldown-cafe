// import MenuItem from "./MenuItem";
// import type { MenuItemType } from "../data/menu";

// interface MenuListProps {
//   items: MenuItemType[];
// }

// export default function MenuList({ items }: MenuListProps) {
//   if (items.length === 0) {
//     return <p className="empty">آیتمی وجود ندارد</p>;
//   }

//   return (
//     <div className="menu-list">
//       {items.map((item) => (
//         <MenuItem key={item.id} item={item} />
//       ))}
//     </div>
//   );
// }
import MenuItem from "./MenuItem";
import type { MenuItemType, Category } from "../data/menu";

interface MenuListProps {
  category: Category;
  items: MenuItemType[];
}

export default function MenuList({ category, items }: MenuListProps) {
  return (
    <section id={`section-${category.id}`}>
      <div className="sec-head">
        <div>
          <div className="sec-bar"></div>
          <h2 className="sec-title">{category.title}</h2>
        </div>
        <div className="sec-num">{category.num}</div>
      </div>
      <div className="card">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
