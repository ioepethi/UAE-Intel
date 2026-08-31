import { getDb } from "@/lib/server";
import { searchPersons, findCompaniesByName } from "@uae-intel/db";
import Link from "next/link";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string; company?: string; emirate?: string; industry?: string }>;
}) {
  const sp = await searchParams;
  const db = await getDb();
  const persons = sp.name
    ? await searchPersons(db, {
      name: sp.name,
      emirate: sp.emirate as never,
      industry: sp.industry as never,
    })
    : [];
  const companies = sp.company
    ? await findCompaniesByName(db, sp.company)
    : [];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1>Dashboard</h1>
          <p>Search the local intelligence database or start a new discovery.</p>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{persons.length}</div>
          <div className="stat-label">Persons matched</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{companies.length}</div>
          <div className="stat-label">Companies matched</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">7</div>
          <div className="stat-label">Emirates covered</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Search Database</h2>
        </div>
        <form method="get" className="form-row">
          <div className="form-group">
            <label htmlFor="name">Person name</label>
            <input id="name" name="name" defaultValue={sp.name ?? ""} placeholder="e.g. Mohammed Al-Falasi" />
          </div>
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" defaultValue={sp.company ?? ""} placeholder="e.g. Emaar Properties" />
          </div>
          <div className="form-group" style={{ flex: "1 1 120px" }}>
            <label htmlFor="emirate">Emirate</label>
            <select id="emirate" name="emirate" defaultValue={sp.emirate ?? ""}>
              <option value="">Any</option>
              <option>Dubai</option>
              <option>Abu Dhabi</option>
              <option>Sharjah</option>
              <option>Ajman</option>
              <option>Ras Al Khaimah</option>
              <option>Fujairah</option>
              <option>Umm Al Quwain</option>
            </select>
          </div>
          <button type="submit" className="btn">Search</button>
        </form>
      </div>

      {persons.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2>Persons ({persons.length})</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {persons.map((p) => (
                  <tr key={p.id}>
                    <td className="td-strong">
                      <Link href={`/persons/${p.id}`}>{p.full_name}</Link>
                    </td>
                    <td>{p.current_title ?? "—"}</td>
                    <td>{p.location ?? "—"}</td>
                    <td>
                      <ConfidenceBadge score={p.confidence_score} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {companies.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2>Companies ({companies.length})</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Industry</th>
                  <th>Emirate</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((c) => (
                  <tr key={c.id}>
                    <td className="td-strong">
                      <Link href={`/companies/${c.id}`}>{c.legal_name}</Link>
                    </td>
                    <td>{c.industry ?? "—"}</td>
                    <td>{c.emirate ?? "—"}</td>
                    <td>
                      <ConfidenceBadge score={c.confidence_score} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!sp.name && !sp.company && (
        <div className="empty">
          <EmptySearchIcon />
          <h3>No search yet</h3>
          <p>
            Search for a person or company above, or{" "}
            <Link href="/discover">start a new discovery</Link>.
          </p>
        </div>
      )}
    </div>
  );
}

function ConfidenceBadge({ score }: { score: number }) {
  const cls = score >= 75 ? "badge-success" : score >= 50 ? "badge-warning" : "badge-error";
  return <span className={`badge ${cls}`}>{score}%</span>;
}

function EmptySearchIcon() {
  return (
    <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
