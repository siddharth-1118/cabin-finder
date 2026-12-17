import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Building2,
  ChevronRight,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import FacultyAvatar from '../components/common/FacultyAvatar';
import { BUILDINGS, DEPARTMENTS, FACULTY_LIST } from '../data/facultyData';
import { fetchFacultyList } from '../utils/api';
import { getSavedIds, toggleSaved } from '../utils/storage';

const QUICK_BLOCKS = [
  'Tech Park 1',
  'Tech Park 2',
  'UB',
  'CRC',
  'HiTech Block',
  'Bio Tech Block',
];

export default function DirectoryPage() {
  const location = useLocation();
  const searchInputRef = useRef(null);
  const buildingsRef = useRef(null);

  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);

  const [query, setQuery] = useState(() => params.get('q') || '');
  const [activeDept, setActiveDept] = useState(() => {
    const dept = (params.get('dept') || '').toUpperCase();
    return DEPARTMENTS.includes(dept) ? dept : 'ALL';
  });
  const [activeBuilding, setActiveBuilding] = useState(null);
  const [facultyList, setFacultyList] = useState(FACULTY_LIST);
  const [savedOnly, setSavedOnly] = useState(() => location.hash === '#saved');
  const [savedIds, setSavedIds] = useState(() => getSavedIds());

  useEffect(() => {
    let active = true;
    fetchFacultyList().then((items) => {
      if (active) setFacultyList(items);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const nextQ = params.get('q') || '';
    const nextDept = (params.get('dept') || '').toUpperCase();
    setQuery(nextQ);
    setActiveDept(DEPARTMENTS.includes(nextDept) ? nextDept : 'ALL');
  }, [params]);

  useEffect(() => {
    if (location.hash === '#saved') {
      setSavedOnly(true);
    } else if (location.hash === '#buildings' && buildingsRef.current) {
      setTimeout(() => {
        buildingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [location.hash]);

  const filteredFaculty = useMemo(() => {
    const q = query.trim().toLowerCase();
    return facultyList.filter((faculty) => {
      const matchesDept = activeDept === 'ALL' || faculty.department === activeDept;
      const matchesBuilding = !activeBuilding || faculty.building === activeBuilding;
      const matchesSaved = !savedOnly || savedIds.includes(faculty.id);
      const matchesQuery =
        !q ||
        faculty.name.toLowerCase().includes(q) ||
        faculty.department.toLowerCase().includes(q) ||
        faculty.designation.toLowerCase().includes(q) ||
        faculty.building.toLowerCase().includes(q) ||
        faculty.floor.toLowerCase().includes(q) ||
        faculty.cabin.toLowerCase().includes(q) ||
        faculty.tags.some((tag) => tag.toLowerCase().includes(q));
      return (
        matchesDept &&
        matchesBuilding &&
        matchesSaved &&
        matchesQuery
      );
    });
  }, [facultyList, activeDept, activeBuilding, savedOnly, savedIds, query]);

  const buildingCounts = useMemo(() => {
    const counts = {};
    facultyList.forEach((f) => {
      counts[f.building] = (counts[f.building] || 0) + 1;
    });
    return counts;
  }, [facultyList]);

  const hasActiveFilter =
    activeDept !== 'ALL' ||
    activeBuilding !== null ||
    savedOnly ||
    query.trim().length > 0;

  const resetAllFilters = () => {
    setActiveDept('ALL');
    setActiveBuilding(null);
    setSavedOnly(false);
    setQuery('');
  };

  const handleToggleSave = (id) => {
    toggleSaved(id);
    setSavedIds(getSavedIds());
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    searchInputRef.current?.blur();
  };

  return (
    <div className="min-h-screen directory-gradient text-text-primary flex flex-col overflow-x-hidden">
      <Navbar
        variant="sky"
        savedCount={savedIds.length}
        savedActive={savedOnly}
        onDirectoryClick={() => {
          resetAllFilters();
          searchInputRef.current?.focus();
        }}
        onSavedClick={() => setSavedOnly((prev) => !prev)}
        onBuildingsClick={() =>
          buildingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-6 sm:pt-8 pb-14 flex flex-col gap-7 sm:gap-8">
        {/* Highlighted Search Header */}
        <section className="flex flex-col items-center text-center gap-4 pt-1 sm:pt-2">
          <div className="flex flex-col gap-1.5 max-w-xl">
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-primary">
              SRM Campus Directory
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-navy">
              {savedOnly ? 'Saved faculty cabins' : 'Find any faculty cabin'}
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary">
              Search instantly by faculty name, cabin number, floor, building, or research area.
            </p>
          </div>

          {/* Primary Search Pill (Highlight Feature) */}
          <div className="w-full max-w-2xl">
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 w-full rounded-full bg-white p-1.5 pl-4 sm:pl-6 shadow-[0_16px_42px_-12px_rgba(15,60,150,0.2)] border border-sky-200/90 focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary/60 transition-all"
            >
              <Search
                className="w-5 h-5 text-primary shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <label htmlFor="faculty-search" className="sr-only">
                Search faculty name, department, building, floor, or cabin
              </label>
              <input
                ref={searchInputRef}
                id="faculty-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, cabin 804, Tech Park 1, AI..."
                className="w-full min-w-0 border-0 bg-transparent p-0 text-sm sm:text-base font-medium text-ink-navy placeholder:text-text-secondary/75 focus:outline-none focus:ring-0"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  className="w-9 h-9 rounded-full bg-sky-50 text-text-secondary hover:bg-sky-100 hover:text-ink-navy flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="submit"
                className="min-h-[44px] px-4 sm:px-5 rounded-full bg-ink-navy text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-primary active:scale-95 transition-all shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Quick Campus Block Chips */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-3">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-text-secondary mr-0.5">
                <Building2 className="w-3 h-3 text-primary" aria-hidden="true" />
                Blocks:
              </span>
              {QUICK_BLOCKS.map((block) => {
                const isSelected = activeBuilding === block;
                return (
                  <button
                    key={block}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setActiveBuilding((prev) => (prev === block ? null : block))
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isSelected
                        ? 'bg-primary text-white shadow-xs'
                        : 'bg-white/90 border border-sky-200/80 text-ink-navy hover:bg-white hover:border-primary/40'
                    }`}
                  >
                    {block}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Department & Availability Filters */}
        <section
          aria-label="Browse by department"
          className="rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-[0_8px_28px_-10px_rgba(15,60,150,0.1)] p-4 sm:p-5 flex flex-col gap-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-ink-navy">Filter by department</h2>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 text-primary hover:bg-sky-100 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Reset all
                </button>
              )}
            </div>
            <span className="text-xs sm:text-sm font-medium text-text-secondary tabular-nums">
              {filteredFaculty.length} {savedOnly ? 'saved' : 'faculty'} found
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {['ALL', ...DEPARTMENTS].map((dept) => {
              const active = activeDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveDept(dept)}
                  className={`min-h-[40px] px-4 rounded-xl text-xs sm:text-sm font-medium shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'bg-ink-navy text-white shadow-sm'
                      : 'bg-sky-50/70 text-ink-navy/80 border border-sky-100 hover:bg-sky-100/80 hover:text-ink-navy'
                  }`}
                >
                  {dept === 'ALL' ? 'All departments' : dept}
                </button>
              );
            })}
          </div>
        </section>

        {/* Faculty Cards Grid */}
        <section aria-label="Faculty cabins">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredFaculty.map((faculty) => {
              const saved = savedIds.includes(faculty.id);
              return (
                <article
                  key={faculty.id}
                  className="rounded-2xl bg-white border border-sky-100 shadow-[0_12px_30px_-12px_rgba(15,60,150,0.12)] hover:shadow-[0_18px_38px_-12px_rgba(31,79,216,0.2)] hover:border-sky-300 transition-all p-5 flex flex-col gap-4"
                >
                  {/* Card Top Row: Avatar & Bookmark */}
                  <div className="flex items-start justify-between gap-3">
                    <FacultyAvatar
                      src={faculty.photo}
                      alt={faculty.name}
                      initials={faculty.initials}
                      gradient={faculty.avatarGradient}
                      className="w-12 h-12 rounded-xl object-cover object-top shrink-0 shadow-xs"
                      textSizeClass="text-base"
                    />

                    <button
                      type="button"
                      onClick={() => handleToggleSave(faculty.id)}
                      aria-label={`Save ${faculty.name}`}
                      aria-pressed={saved}
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        saved
                          ? 'bg-primary text-white border-primary shadow-xs'
                          : 'bg-sky-50/70 border-sky-100 text-ink-navy/70 hover:bg-sky-100 hover:text-ink-navy'
                      }`}
                    >
                      <Bookmark
                        className="w-[18px] h-[18px]"
                        fill={saved ? 'currentColor' : 'none'}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Identity */}
                  <div>
                    <h3 className="text-lg font-semibold text-ink-navy leading-snug">
                      {faculty.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary mt-0.5 flex flex-wrap items-center gap-1.5">
                      <span>{faculty.designation}</span>
                      <span aria-hidden="true" className="text-sky-300">·</span>
                      <span className="font-semibold text-primary">{faculty.department}</span>
                    </p>
                  </div>

                  {/* Structured Sky-Blue Cabin Plate */}
                  <div className="rounded-xl bg-sky-50/90 border border-sky-200/75 px-3.5 py-2.5 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white border border-sky-200/70 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink-navy truncate tabular-nums">
                        {faculty.building} · {faculty.cabin}
                      </p>
                      <p className="text-xs text-text-secondary truncate">{faculty.floor}</p>
                    </div>
                  </div>

                  {/* Pinned View Cabin Button */}
                  <Link
                    to={`/faculty/${faculty.id}`}
                    className="mt-auto w-full min-h-[44px] rounded-xl bg-ink-navy text-white pl-4 pr-2 flex items-center justify-between text-sm font-medium hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <span>View cabin</span>
                    <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </Link>
                </article>
              );
            })}

            {filteredFaculty.length === 0 && (
              <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4 rounded-2xl bg-white border border-sky-100 shadow-sm p-10 flex flex-col items-center justify-center text-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 text-primary flex items-center justify-center">
                  <Search className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-semibold text-ink-navy">
                    {savedOnly
                      ? 'No saved faculty yet'
                      : 'No matching faculty found'}
                  </p>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1">
                    {savedOnly
                      ? 'Tap the bookmark icon on any faculty card to save it here for quick access.'
                      : 'Try searching a different name, department, building, or cabin number.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="min-h-[44px] rounded-full bg-ink-navy text-white px-6 text-sm font-medium hover:bg-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Show all faculty
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Campus Buildings Filter Strip */}
        <section
          ref={buildingsRef}
          id="buildings"
          aria-label="Browse by building"
          className="flex flex-col gap-3 pt-2"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-navy">Browse by building</h2>
            {activeBuilding && (
              <button
                type="button"
                onClick={() => setActiveBuilding(null)}
                className="text-xs font-medium text-primary hover:underline"
              >
                Show all buildings
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {BUILDINGS.map((item) => {
              const active = activeBuilding === item.name;
              const count = buildingCounts[item.name] || 0;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() =>
                    setActiveBuilding((prev) => (prev === item.name ? null : item.name))
                  }
                  className={`text-left rounded-2xl border p-4 flex flex-col gap-1.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'bg-sky-50 border-primary ring-2 ring-primary/15 shadow-sm'
                      : 'bg-white border-sky-100 hover:border-sky-300 shadow-[0_6px_20px_-10px_rgba(15,60,150,0.1)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink-navy">{item.name}</span>
                    <Building2
                      className={`w-4 h-4 shrink-0 ${active ? 'text-primary' : 'text-sky-500'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-xs text-text-secondary">{item.summary}</span>
                  <span className="text-[11px] font-medium text-primary tabular-nums">
                    {count} {count === 1 ? 'faculty' : 'faculty'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
