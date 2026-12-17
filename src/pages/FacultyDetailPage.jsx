import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  FileText,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Share2,
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import FacultyAvatar from '../components/common/FacultyAvatar';
import { FACULTY_LIST, getFacultyById } from '../data/facultyData';
import { fetchFacultyDetail, reportCabinStatus } from '../utils/api';
import { isSaved, toggleSaved } from '../utils/storage';

export default function FacultyDetailPage() {
  const { id } = useParams();
  const [faculty, setFaculty] = useState(() => getFacultyById(id));
  const [verifying, setVerifying] = useState(false);

  const [saved, setSaved] = useState(() => isSaved(faculty.id));
  const [showDirections, setShowDirections] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    let active = true;
    const local = getFacultyById(id);
    setFaculty(local);
    setSaved(isSaved(local.id));
    setShowDirections(false);
    document.title = `${local.name} — SRM Faculty Finder`;

    fetchFacultyDetail(id).then((data) => {
      if (active && data?.faculty) {
        setFaculty(data.faculty);
        document.title = `${data.faculty.name} — SRM Faculty Finder`;
      }
    });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(''), 2200);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const handleBookmark = () => {
    const nowSaved = toggleSaved(faculty.id);
    setSaved(nowSaved);
    setToastMsg(nowSaved ? `Saved ${faculty.shortName}` : 'Removed from saved');
  };

  const handleVerifyCabin = async () => {
    if (verifying) return;
    setVerifying(true);
    try {
      await reportCabinStatus(faculty.id, 'verified');
      setToastMsg('Cabin location verified');
    } catch {
      setToastMsg('Could not reach server');
    } finally {
      setVerifying(false);
    }
  };

  const handleShare = () => {
    const shareText = `${faculty.name} — ${faculty.building}, ${faculty.floor}, ${faculty.cabin}`;
    if (navigator.share) {
      navigator.share({ title: faculty.name, text: shareText, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(`${shareText} (${window.location.href})`)
        .then(() => setToastMsg('Cabin details copied'))
        .catch(() => setToastMsg(shareText));
    } else {
      setToastMsg(shareText);
    }
  };

  return (
    <div className="min-h-screen directory-gradient text-text-primary flex flex-col overflow-x-hidden">
      <Navbar variant="sky" />

      {/* Sky-Blue Banner */}
      <div className="px-4 sm:px-6 pt-5 pb-18">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <Link
            to="/directory"
            className="min-h-[44px] px-3.5 -ml-1 rounded-xl inline-flex items-center gap-2 text-sm font-medium text-ink-navy bg-white/80 border border-white hover:bg-white transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Back to directory</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBookmark}
              aria-label="Bookmark faculty"
              aria-pressed={saved}
              className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                saved
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white/85 border-white text-ink-navy hover:bg-white'
              }`}
            >
              <Bookmark
                className="w-[18px] h-[18px]"
                fill={saved ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share faculty cabin"
              className="w-11 h-11 rounded-xl bg-white/85 border border-white text-ink-navy flex items-center justify-center hover:bg-white transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Share2 className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 -mt-12 pb-16">
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 rounded-2xl bg-card-white border border-border p-6 sm:p-8 flex flex-col gap-8">
            {/* Identity Row */}
            <section aria-label="Faculty profile" className="flex items-start gap-4 sm:gap-5">
              <FacultyAvatar
                src={faculty.photo}
                alt={faculty.name}
                initials={faculty.initials}
                gradient={faculty.avatarGradient}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover object-top border border-border shrink-0"
                textSizeClass="text-2xl"
              />
              <div className="min-w-0 flex-1 pt-1">
                <h1 className="text-xl sm:text-3xl font-semibold tracking-tight text-text-primary">
                  {faculty.name}
                </h1>
                <p className="text-sm sm:text-base font-medium text-text-primary mt-1">
                  {faculty.designation}
                </p>
                <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
                  {faculty.departmentFull}
                </p>
              </div>
            </section>

            {/* Cabin Wayfinding Plate */}
            <section
              aria-label="Cabin location"
              className="rounded-2xl bg-amber-tint border border-amber-border p-5 sm:p-6 flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-text shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-amber-text">Cabin location</span>
                </div>
                <div className="flex items-center gap-2 text-amber-text">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="text-xs text-amber-text">{faculty.verified}</span>
                  <button
                    type="button"
                    onClick={handleVerifyCabin}
                    disabled={verifying}
                    className="ml-1 px-2 py-0.5 rounded-md bg-amber-border/50 hover:bg-amber-border text-ink-navy text-[11px] font-medium transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {verifying ? 'Saving...' : 'Confirm'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x divide-amber-border">
                <div className="sm:pr-3">
                  <span className="text-xs text-amber-text block">Building</span>
                  <p className="text-lg sm:text-xl font-semibold text-ink-navy mt-1">
                    {faculty.building}
                  </p>
                </div>
                <div className="sm:px-4">
                  <span className="text-xs text-amber-text block">Floor</span>
                  <p className="text-lg sm:text-xl font-semibold text-ink-navy mt-1">
                    {faculty.floor}
                  </p>
                </div>
                <div className="sm:pl-4">
                  <span className="text-xs text-amber-text block">Cabin</span>
                  <p className="text-lg sm:text-xl font-semibold text-ink-navy mt-1 tabular-nums">
                    {faculty.cabin}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-amber-border">
                <span className="w-2 h-2 rounded-full bg-success shrink-0" />
                <span className="text-sm text-ink-navy">{faculty.availability}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowDirections((prev) => !prev)}
                aria-expanded={showDirections}
                className="w-full min-h-[48px] rounded-xl bg-ink-navy text-white flex items-center justify-center gap-2 text-sm font-medium hover:opacity-90 active:scale-[0.99] transition-[opacity,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-amber-tint"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>
                  {showDirections ? 'Hide walking directions' : 'Show walking directions'}
                </span>
              </button>

              {showDirections && (
                <div className="pt-4 border-t border-amber-border">
                  <ol className="flex flex-col gap-2 list-decimal list-inside text-sm text-ink-navy leading-relaxed">
                    {faculty.directions.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </section>

            {/* About */}
            <section aria-label="About faculty" className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-text-primary">About</h2>
              <p className="text-sm leading-relaxed text-text-secondary">{faculty.about}</p>
              <div className="flex flex-wrap items-center gap-2">
                {faculty.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-lg bg-surface border border-border px-3 py-1.5 text-xs font-medium text-text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Research & Publications */}
            <section aria-label="Research and publications" className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-text-primary">
                Research and publications
              </h2>
              <div className="flex flex-col gap-3">
                {faculty.publications.map((pub) => (
                  <article
                    key={pub.title}
                    className="rounded-xl bg-surface border border-border p-4 flex items-center gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-lg bg-card-white border border-border flex items-center justify-center text-text-secondary shrink-0">
                      {pub.icon === 'book' ? (
                        <BookOpen className="w-[18px] h-[18px]" aria-hidden="true" />
                      ) : (
                        <FileText className="w-[18px] h-[18px]" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium text-text-primary">{pub.title}</h3>
                      <p className="text-xs text-text-secondary mt-0.5">{pub.venue}</p>
                    </div>
                  </article>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  setToastMsg(`Showing featured 2 of ${faculty.totalPublications} publications`)
                }
                className="min-h-[40px] text-sm font-medium text-primary hover:underline w-fit text-left rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                View all {faculty.totalPublications} publications
              </button>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <section
              aria-label="Contact actions"
              className="rounded-2xl bg-card-white border border-border p-6 flex flex-col gap-4"
            >
              <h2 className="text-base font-semibold text-text-primary">Contact</h2>
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${faculty.phone}`}
                  className="min-h-[48px] rounded-xl bg-ink-navy text-white flex items-center justify-center gap-2 text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call office</span>
                </a>
                <a
                  href={`mailto:${faculty.email}`}
                  className="min-h-[48px] rounded-xl bg-surface-muted text-text-primary border border-border flex items-center justify-center gap-2 text-sm font-medium hover:bg-border/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send email</span>
                </a>
              </div>
            </section>

            <section
              aria-label="Other faculty"
              className="rounded-2xl bg-card-white border border-border p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-text-primary">Other faculty</h2>
                <Link
                  to="/directory"
                  className="text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Directory
                </Link>
              </div>
              <div className="flex flex-col gap-2">
                {FACULTY_LIST.filter((item) => item.id !== faculty.id).map((item) => (
                  <Link
                    key={item.id}
                    to={`/faculty/${item.id}`}
                    className="min-h-[48px] rounded-xl p-2.5 flex items-center gap-3 hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <FacultyAvatar
                      src={item.photo}
                      alt={item.name}
                      initials={item.initials}
                      gradient={item.avatarGradient}
                      className="w-10 h-10 rounded-lg object-cover object-top shrink-0 border border-border"
                      textSizeClass="text-xs"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-text-primary truncate">{item.name}</p>
                      <p className="text-xs text-text-secondary truncate tabular-nums">
                        {item.building} · {item.cabin}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 rounded-xl bg-ink-navy text-white px-4 py-2.5 text-xs font-medium border border-white/10 shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
