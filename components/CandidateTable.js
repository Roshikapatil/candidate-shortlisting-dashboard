// CandidateTable.js — Full table with all candidate rows

import CandidateRow from "./CandidateRow";

export default function CandidateTable({ candidates, onUpdateStatus }) {
  return (
    <div className="tbl-wrap">
      <table>
        {/* Column widths */}
        <colgroup>
          <col style={{ width: "5%" }} />
          <col style={{ width: "22%" }} />
          <col style={{ width: "22%" }} />
          <col style={{ width: "10%" }} />
          <col style={{ width: "14%" }} />
          <col style={{ width: "27%" }} />
        </colgroup>

        {/* Table Header */}
        <thead>
          <tr>
            <th>#</th>
            <th>Candidate Name</th>
            <th>Role Applied For</th>
            <th>Exp.</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {candidates.length === 0 ? (
            // Empty state when no candidates match filters
            <tr>
              <td colSpan={6}>
                <div className="empty">
                  <div className="empty-ico">🔍</div>
                  <h3>No candidates found</h3>
                  <p>Try adjusting your filters.</p>
                </div>
              </td>
            </tr>
          ) : (
            candidates.map((candidate, idx) => (
              <CandidateRow
                key={candidate.id}
                candidate={candidate}
                index={idx}
                onUpdateStatus={onUpdateStatus}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
