import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Start every new page at the top (unless the link points to a section like /#how-it-works)
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}
