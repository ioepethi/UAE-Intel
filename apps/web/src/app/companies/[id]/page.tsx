import { getDb } from "@/lib/server";
import { getCompany, rolesForCompany, contactsForCompany } from "@uae-intel/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import TrackVisit from "@/components/TrackVisit";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export default async function CompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: idStr } = await params;
  const db = await getDb();
  const id = Number(idStr);
  const company = await getCompany(db, id);
  if (!company) {
    notFound();
  }
  const roles = (await rolesForCompany(db, id)) as Array<{
    title: string;
    person_name: string;
    person_id: number;
    start_date: string | null;
    end_date: string | null;
  }>;
  const contacts = (await contactsForCompany(db, id)) as Array<{
    type: string;
    value: string;
    verification: string;
  }>;

  return (
    <div>
      <TrackVisit
        type="company"
        id={id}
        name={company!.legal_name}
        subtitle={company!.industry}
      />

      <div className="breadcrumb">
        <Link href="/companies">Companies</Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">{company!.legal_name}</span>
      </div>

      <div className="page-header">
        <div className="page-header-text">
          <h1>{company!.legal_name}</h1>
          <p>{company!.industry ?? "Industry not verified"} · {company!.emirate ?? "Emirate not verified"}</p>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{company!.confidence_score}%</div>
          <div className="stat-label">Confidence</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{roles.length}</div>
          <div className="stat-label">People</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{contacts.length}</div>
          <div className="stat-label">Contacts</div>
        </div>
      </div>

      {company!.website && (
        <div className="callout">
          <a href={company!.website} target="_blank" rel="noopener noreferrer" className="td-strong" style={{ textDecoration: "none" }}>
            {company!.website} →
          </a>
          {company!.trading_name && company!.trading_name !== company!.legal_name && (
            <p className="text-muted mt-2" style={{ fontSize: "var(--font-size-sm)" }}>
              Trading as: {company!.trading_name}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>People</h2>
          </div>
          {roles.length === 0 ? (
            <p className="text-muted">No people recorded.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Title</th>
                    <th>Period</th>
                  </tr>
                </thead>
                <tbody>
                  {roles.map((r, i) => (
                    <tr key={i}>
                      <td className="td-strong">
                        <Link href={`/persons/${r.person_id}`}>{r.person_name}</Link>
                      </td>
                      <td>{r.title}</td>
                      <td>{r.start_date ?? "?"} — {r.end_date ?? "present"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Company Contacts</h2>
          </div>
          {contacts.length === 0 ? (
            <p className="text-muted">No public contacts discovered.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Value</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c, i) => (
                    <tr key={i}>
                      <td>{c.type.replace(/_/g, " ")}</td>
                      <td className="td-mono">{c.value}</td>
                      <td>
                        <span className="badge badge-muted">{c.verification}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="card-footer" style={{ borderTop: "none", paddingTop: 0, marginTop: 0 }}>
        <a href={`/api/export/company/${id}`} className="btn btn-secondary btn-sm">Export as JSON</a>
      </div>
    </div>
  );
}
