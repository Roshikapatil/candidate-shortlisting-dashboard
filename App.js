// App.js — Main file: state management + assembles all components

import { useState } from "react";

import { INITIAL_CANDIDATES } from "./data/candidates";
import Header         from "./components/Header";
import SummaryCards   from "./components/SummaryCards";
import FilterBar      from "./components/FilterBar";
import CandidateTable from "./components/CandidateTable";

import "./styles/App.css";

export default function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [candidates,   setCandidates]   = useState(INITIAL_CANDIDATES);
  const [roleFilter,   setRoleFilter]   = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");

  // ── Update candidate status (Shortlist / Reject) ───────────────────────────
  const updateStatus = (id, newStatus) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  // ── Reset both filters ─────────────────────────────────────────────────────
  const handleReset = () => {
    setRoleFilter("All Roles");
    setStatusFilter("All Status");
  };

  // ── Filter candidates based on selected role and status ────────────────────
  const filtered = candidates.filter((c) => {
    const matchRole   = roleFilter   === "All Roles"   || c.role   === roleFilter;
    const matchStatus = statusFilter === "All Status"  || c.status === statusFilter;
    return matchRole && matchStatus;
  });

  // ── Summary counts ─────────────────────────────────────────────────────────
  const total       = candidates.length;
  const applied     = candidates.filter((c) => c.status === "Applied").length;
  const shortlisted = candidates.filter((c) => c.status === "Shortlisted").length;
  const rejected    = candidates.filter((c) => c.status === "Rejected").length;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="page">

      {/* 1. Header — title and date */}
      <Header />

      {/* 2. Summary Cards — total, applied, shortlisted, rejected */}
      <SummaryCards
        total={total}
        applied={applied}
        shortlisted={shortlisted}
        rejected={rejected}
      />

      {/* 3. Filter Bar — role and status dropdowns + reset */}
      <FilterBar
        roleFilter={roleFilter}
        setRoleFilter={setRoleFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onReset={handleReset}
      />

      {/* Results count */}
      <div className="meta">
        Showing <strong>{filtered.length}</strong> of {total} candidates
      </div>

      {/* 4. Candidate Table — filtered list with shortlist/reject buttons */}
      <CandidateTable
        candidates={filtered}
        onUpdateStatus={updateStatus}
      />

    </div>
  );
}
