// Header.js — Top section of the dashboard

export default function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="hdr">
      <div className="hdr-top">
        <div>
          <h1>
            Candidate <span className="accent">Shortlisting</span> Dashboard
          </h1>
          <p className="hdr-sub">
            Review applicants and manage your recruitment pipeline
          </p>
        </div>
        <div className="hdr-date">{today}</div>
      </div>
    </div>
  );
}
