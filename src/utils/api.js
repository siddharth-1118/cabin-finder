import { FACULTY_LIST, getFacultyById } from '../data/facultyData';

export async function fetchFacultyList(filters = {}) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.dept && filters.dept !== 'ALL') params.set('dept', filters.dept);
  if (filters.building) params.set('building', filters.building);

  const qs = params.toString();
  const url = qs ? `/api/faculty?${qs}` : '/api/faculty';

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data.faculty)) {
      return data.faculty;
    }
  } catch {
    // Fallback to bundled data if API is unavailable
  }
  return FACULTY_LIST;
}

export async function fetchFacultyDetail(id) {
  try {
    const res = await fetch(`/api/faculty/${encodeURIComponent(id)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.faculty) {
      return data;
    }
  } catch {
    // Fallback to bundled data if API is unavailable
  }
  const fallback = getFacultyById(id);
  return {
    faculty: fallback,
    related: FACULTY_LIST.filter((f) => f.id !== fallback.id).slice(0, 4),
    reports: [],
  };
}

export async function reportCabinStatus(id, type = 'verified', note = '') {
  const res = await fetch(`/api/faculty/${encodeURIComponent(id)}/report`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, note }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
