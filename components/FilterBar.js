// FilterBar.js — Role and Status dropdowns + Reset button

import { ROLES, STATUSES } from "../data/candidates";

export default function FilterBar({
  roleFilter,
  setRoleFilter,
  statusFilter,
  setStatusFilter,
  onReset,
}) {
  return (
    <div className="filters">
      {/* Role Filter */}
      <div className="fg">
        <label htmlFor="role-select">Role</label>
        <select
          id="role-select"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          {ROLES.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* Status Filter */}
      <div className="fg">
        <label htmlFor="status-select">Status</label>
        <select
          id="status-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Reset Button */}
      <button type="button" className="btn-reset" onClick={onReset}>
        ↺ Reset
      </button>
    </div>
  );
}
