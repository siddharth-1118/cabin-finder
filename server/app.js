import express from 'express';
import { BUILDINGS, DEPARTMENTS, FACULTY_LIST } from '../src/data/facultyData.js';

const app = express();

app.use(express.json({ limit: '100kb' }));

// In-memory store for cabin verification reports during runtime
const cabinReports = new Map();

function filterFaculty({ q = '', dept = '', building = '', available = '' }) {
  const query = String(q).trim().toLowerCase();
  const normalizedDept = String(dept).trim().toUpperCase();
  const normalizedBuilding = String(building).trim();
  const onlyAvailable = String(available).toLowerCase() === 'true';

  return FACULTY_LIST.filter((faculty) => {
    const matchesDept =
      !normalizedDept || normalizedDept === 'ALL' || faculty.department === normalizedDept;
    const matchesBuilding =
      !normalizedBuilding ||
      faculty.building.toLowerCase() === normalizedBuilding.toLowerCase();
    const matchesAvailable = !onlyAvailable || Boolean(faculty.isAvailable);
    const matchesQuery =
      !query ||
      faculty.name.toLowerCase().includes(query) ||
      faculty.department.toLowerCase().includes(query) ||
      faculty.designation.toLowerCase().includes(query) ||
      faculty.building.toLowerCase().includes(query) ||
      faculty.floor.toLowerCase().includes(query) ||
      faculty.cabin.toLowerCase().includes(query) ||
      faculty.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesDept && matchesBuilding && matchesAvailable && matchesQuery;
  });
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'srm-faculty-finder-api',
    facultyCount: FACULTY_LIST.length,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/faculty', (req, res) => {
  const { q, dept, building, available } = req.query;
  const faculty = filterFaculty({ q, dept, building, available });

  res.json({
    faculty,
    total: faculty.length,
    departments: DEPARTMENTS,
    buildings: BUILDINGS,
  });
});

app.get('/api/faculty/:id', (req, res) => {
  const faculty = FACULTY_LIST.find((f) => f.id === req.params.id);
  if (!faculty) {
    return res.status(404).json({ error: 'Faculty member not found' });
  }

  const related = FACULTY_LIST.filter((f) => f.id !== faculty.id).slice(0, 4);
  const reports = cabinReports.get(faculty.id) || [];

  return res.json({
    faculty,
    related,
    reports,
  });
});

app.get('/api/buildings', (_req, res) => {
  const buildings = BUILDINGS.map((b) => ({
    ...b,
    facultyCount: FACULTY_LIST.filter((f) => f.building === b.name).length,
  }));
  res.json({ buildings });
});

app.get('/api/departments', (_req, res) => {
  const departments = DEPARTMENTS.map((name) => ({
    name,
    facultyCount: FACULTY_LIST.filter((f) => f.department === name).length,
  }));
  res.json({ departments });
});

app.post('/api/faculty/:id/report', (req, res) => {
  const faculty = FACULTY_LIST.find((f) => f.id === req.params.id);
  if (!faculty) {
    return res.status(404).json({ error: 'Faculty member not found' });
  }

  const type = req.body?.type === 'moved' ? 'moved' : 'verified';
  const note = typeof req.body?.note === 'string' ? req.body.note.trim().slice(0, 240) : '';

  const entry = {
    type,
    note,
    reportedAt: new Date().toISOString(),
  };

  const existing = cabinReports.get(faculty.id) || [];
  existing.unshift(entry);
  cabinReports.set(faculty.id, existing.slice(0, 10));

  return res.status(201).json({
    ok: true,
    id: faculty.id,
    report: entry,
  });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

export default app;
