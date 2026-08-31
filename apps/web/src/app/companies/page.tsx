import { getDb } from "@/lib/server";
import { findCompaniesByName } from "@uae-intel/db";
import Link from "next/link";
import RecentHistory from "@/components/RecentHistory";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export default async function CompaniesPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string }>;
}) {
  const sp = await searchParams;
  const db = await getDb();
  const companies = await findCompaniesByName(db, sp.name ?? "");

  return (
    <div>
      <div className="page-header">
        <div className="page-header-text">
          <h1>Companies</h1>
          <p>Companies saved from Discover and Deep Research runs.</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Search</h2>
        </div>
        <form method="get" className="form-row">
          <div className="form-group" style={{ flex: "1 1 240px" }}>
            <label htmlFor="name">Company name</label>
            <input id="name" name="name" defaultValue={sp.name ?? ""} placeholder="e.g. Emaar Properties" />
          </div>
          <button type="submit" className="btn">Search</button>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>{companies.length > 0 ? `${companies.length} companies` : "Search for a company"}</h2>
        </div>
        {companies.length === 0 ? (
          <div className="empty">
            <EmptyIcon />
            <h3>{sp.name ? "No matches" : "Nothing here yet"}</h3>
            <p>
              Run a <Link href="/discover">Discover</Link> search or{" "}
              <Link href="/research">Deep Research</Link> request to populate this list.
            </p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Industry</th>
                  <th>Emirate</th>
                  <th>Website</th>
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
                      {c.website ? (
                        <a href={c.website} target="_blank" rel="noopener noreferrer">Visit</a>
                      ) : "—"}
                    </td>
                    <td>
                      <span className={`badge ${c.confidence_score >= 75 ? "badge-success" : c.confidence_score >= 50 ? "badge-warning" : "badge-error"}`}>
                        {c.confidence_score}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <RecentHistory filterType="company" />
    </div>
  );
}

function EmptyIcon() {
  return (
    <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4v18" />
      <path d="M19 21V11l-6-4" />
    </svg>
  );
}
