import { Link, useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import Icon from "../components/Icon";

export default function ReportPosted() {
  const { state } = useLocation();
  const item = state?.item;
  const found = !item || item.type === "found";

  const steps = found
    ? [["box", "Hand it in", "Bring found items to Student Affairs, Ground floor, Building A."],
       ["shield", "Ownership is checked", "Only the real owner can collect the item."],
       ["bell", "Keep an eye on your updates", "Track reports and claims in your account."]]
    : [["search", "We’ll look for a match", "We’ll notify you when a matching item is reported."],
       ["shield", "Ownership is checked", "You’ll answer a question to prove the item is yours."],
       ["bell", "Keep an eye on your updates", "Track reports and claims in your account."]];

  return (
    <Layout>
      <div className="container">
        <div className="card success">
          <span className="success-icon"><Icon name="check" size={34} stroke={2.4} /></span>
          <h1>Your report is posted</h1>
          <p>Thanks for looking out for your campus.<br />Your report is now visible to the university community.</p>
          <div className="next-box">
            <h3>What happens next</h3>
            {steps.map(([icon, title, text]) => (
              <div className="next" key={title}><Icon name={icon} size={22} /><div><b>{title}</b><span>{text}</span></div></div>
            ))}
          </div>
          <div className="row">
            <Link to={item ? `/items/${item.id}` : "/account"} className="btn btn-primary btn-lg">View my report</Link>
            <Link to="/account" className="btn btn-ghost btn-lg">Go to my account</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
