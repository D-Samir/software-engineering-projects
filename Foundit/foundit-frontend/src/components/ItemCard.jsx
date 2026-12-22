import { Link } from "react-router-dom";
import Icon from "./Icon";
import Badge from "./Badge";

// The "tag" card: pastel top with a tag hole, dashed tear line, then the details.
export default function ItemCard({ item, small = false, className = "", style }) {
  return (
    <Link to={`/items/${item.id}`} className={"tag-card " + className} style={style}>
      <div className="tag-top" style={{ background: item.tint, color: item.tone, height: small ? 150 : 180 }}>
        <Badge status={item.type} />
        <span className="tag-hole" />
        {item.photo ? <img src={item.photo} alt="" className="tag-photo" /> : <Icon name={item.icon} size={small ? 52 : 60} stroke={1.4} />}
        {item.private && (
          <span className="privacy-chip"><Icon name="eyeOff" size={13} stroke={2} /> Details hidden for privacy</span>
        )}
      </div>
      <div className="tag-body">
        <h3 className="tag-title">{item.title}</h3>
        <div className="meta"><Icon name="pin" size={16} /> {item.location}</div>
        <div className="meta"><Icon name="clock" size={16} /> {item.dateLabel}</div>
      </div>
    </Link>
  );
}
