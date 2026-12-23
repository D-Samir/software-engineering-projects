import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children, white = false }) {
  return (
    <div className={"page" + (white ? " page-white" : "")}>
      <Navbar />
      <main className="page-main">{children}</main>
      <Footer />
    </div>
  );
}
