// CandidateRow.js — Single row for one candidate in the table

import { AVATAR_COLORS } from "../data/candidates";

// Helper: get initials from full name (e.g. "Priya Sharma" → "PS")
function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export default function CandidateRow({ candidate, index, onUpdateStatus }) {
  const { id, name, role, experience, status } = candidate;

  // Pick avatar color based on candidate id
  const [avatarBg, avatarFg] = AVATAR_COLORS[(id - 1) % AVATAR_COLORS.length];

  return (
    <tr>
      {/* Serial Number */}
      <td>
        <span className="no">{index + 1}</span>
      </td>

      {/* Candidate Name + Avatar */}
      <td>
        <div className="cand-cell">
          <div
            className="avatar"
            style={{ background: avatarBg, color: avatarFg }}
          >
            {getInitials(name)}
          </div>
          <div>
            <div className="cand-name">{name}</div>
            <div className="cand-id">#{String(id).padStart(4, "0")}</div>
          </div>
        </div>
      </td>

      {/* Role Applied For */}
      <td>
        <span className="role-pill">{role}</span>
      </td>

      {/* Experience */}
      <td>
        <span className="exp-num">{experience}</span>{" "}
        <span className="exp-unit">yr{experience !== 1 ? "s" : ""}</span>
      </td>

      {/* Current Status */}
      <td>
        <span className={`badge b-${status}`}>{status}</span>
      </td>

      {/* Action Buttons */}
      <td>
        <div className="actions">
          {/* Shortlist Button — disabled if already shortlisted or rejected */}
          <button
            type="button"
            className="btn-sl"
            onClick={() => onUpdateStatus(id, "Shortlisted")}
            disabled={status === "Shortlisted" || status === "Rejected"}
          >
            ✓ Shortlist
          </button>

          {/* Reject Button — disabled if already rejected or shortlisted */}
          <button
            type="button"
            className="btn-rj"
            onClick={() => onUpdateStatus(id, "Rejected")}
            disabled={status === "Rejected" || status === "Shortlisted"}
          >
            ✕ Reject
          </button>
        </div>
      </td>
    </tr>
  );
}
