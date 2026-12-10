import type { MenuItemType } from "../data/menu";

interface MenuItemProps {
  item: MenuItemType;
}

export default function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="item">
      <div className="item-main">
        <div className="item-name">
          {item.title}
          {item.tag && <span className="tag">{item.tag}</span>}
        </div>
        <div className="item-desc">{item.description}</div>
      </div>
      <div className="item-price">
        {item.price ? item.price.toLocaleString("fa-IR") : "—"}
      </div>
    </div>
  );
}
