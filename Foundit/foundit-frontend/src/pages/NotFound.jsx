import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import EmptyState from "../components/EmptyState";

export default function NotFound() {
  return (
    <Layout>
      <div className="container" style={{ paddingTop: 48 }}>
        <div className="card">
          <EmptyState icon="search" title="We couldn’t find that page" text="The link may be old or mistyped." action={<Link to="/" className="btn btn-primary">Back to home</Link>} />
        </div>
      </div>
    </Layout>
  );
}
