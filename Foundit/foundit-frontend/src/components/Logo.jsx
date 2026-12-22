import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function Logo({ to = "/" }) {
  return (
    <Link to={to} className="logo">
      <span className="logo-mark"><Icon name="search" size={18} stroke={2.4} /></span>
      FoundIt
    </Link>
  );
}
