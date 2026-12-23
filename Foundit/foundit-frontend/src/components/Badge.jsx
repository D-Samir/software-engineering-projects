const LABELS = {
  lost: "Lost", found: "Found", pending: "Pending", approved: "Approved",
  returned: "Returned", rejected: "Rejected", open: "Open", matched: "Matched",
};

export default function Badge({ status, dot = true, children }) {
  return <span className={`badge badge-${status}${dot ? "" : " no-dot"}`}>{children || LABELS[status] || status}</span>;
}
