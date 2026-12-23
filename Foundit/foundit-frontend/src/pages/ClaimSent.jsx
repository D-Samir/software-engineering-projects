import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Icon from "../components/Icon";

const STEPS = [
  ["clock", "Admin review", "Your answers are compared with the finder’s."],
  ["shield", "Pickup notice", "You’ll get a notification once your claim is approved."],
  ["box", "Pick it up", "Bring your student ID to Student Affairs, Building A."],
];

export default function ClaimSent() {
  return (
    <Layout>
      <div className="container">
        <div className="card success">
          <span className="success-icon"><Icon name="check" size={34} stroke={2.4} /></span>
          <h1>Claim request sent</h1>
          <p>Your answers are on their way to Student Affairs.<br />An admin will review your claim within one working day.</p>
          <div className="next-box">
            <h3>What happens next</h3>
            {STEPS.map(([icon, title, text]) => (
              <div className="next" key={title}><Icon name={icon} size={22} /><div><b>{title}</b><span>{text}</span></div></div>
            ))}
          </div>
          <div className="row">
            <Link to="/account?tab=claims" className="btn btn-primary btn-lg">View my claim</Link>
            <Link to="/account" className="btn btn-ghost btn-lg">Go to my account</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
