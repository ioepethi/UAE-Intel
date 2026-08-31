import { getDb } from "@/lib/server";
import {
  getPerson,
  rolesForPerson,
  contactsForPerson,
  relationshipsForPerson,
} from "@uae-intel/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import TrackVisit from "@/components/TrackVisit";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export default async function PersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: idStr } = await params;
  const db = await getDb();
  const id = Number(idStr);
  const person = await getPerson(db, id);
  if (!person) {
    notFound();
  }
  const roles = (await rolesForPerson(db, id)) as Array<{
    title: string;
    company_name: string;
    company_id: number;
    start_date: string | null;
    end_date: string | null;
    confidence: number;
  }>;
  const contacts = (await contactsForPerson(db, id)) as Array<{
    type: string;
    value: string;
    verification: string;
    confidence: number;
    source_id: number;
  }>;
  const rels = (await relationshipsForPerson(db, id)) as Array<{
    relationship_type: string;
    related_person_name: string | null;
    related_company_name: string | null;
    confidence: number;
  }>;

  return (
    <div>
      <TrackVisit
        type="person"
        id={id}
        name={person!.full_name}
        subtitle={person!.current_title}
      />

      <div className="breadcrumb">
        <Link href="/persons">Persons</Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">{person!.full_name}</span>
      </div>

      <div className="page-header">
        <div className="page-header-text">
          <h1>{person!.full_name}</h1>
          <p>{person!.current_title ?? "Title not verified"} · {person!.location ?? "Location not verified"}</p>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{person!.confidence_score}%</div>
          <div className="stat-label">Identity confidence</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{roles.length}</div>
          <div className="stat-label">Roles</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{contacts.length}</div>
          <div className="stat-label">Contacts</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{rels.length}</div>
          <div className="stat-label">Relationships</div>
        </div>
      </div>

      {person!.linkedin_url && (
        <div className="callout">
          <a href={person!.linkedin_url} target="_blank" rel="noopener noreferrer" className="td-strong" style={{ textDecoration: "none" }}>
            View LinkedIn Profile →
          </a>
        </div>
      )}

      {person!.name_variations.length > 0 && (
        <div className="card">
          <h3>Name variations</h3>
          <div className="tag-list">
            {person!.name_variations.map((v, i) => (
              <span key={i} className="badge badge-muted">{v}</span>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <h2>Roles</h2>
          </div>
          {roles.length === 0 ? (
            <p className="text-muted">No roles recorded.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Title</th>
                    <th>Period</th>
                  </tr>
                </thead>
                <tbody>
                  {roles.map((r, i) => (
                    <tr key={i}>
                      <td className="td-strong">
                        <Link href={`/companies/${r.company_id}`}>{r.company_name}</Link>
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
            <h2>Business Contacts</h2>
          </div>
          {contacts.length === 0 ? (
            <p className="text-muted">No public business contacts discovered.</p>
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
                        <span className={`badge ${c.verification === "VERIFIED" || c.verification === "HIGH" ? "badge-success" : c.verification === "MEDIUM" ? "badge-warning" : "badge-error"}`}>
                          {c.verification}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {rels.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2>Business Network</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Related entity</th>
                  <th>Relationship</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {rels.map((r, i) => (
                  <tr key={i}>
                    <td className="td-strong">{r.related_person_name ?? r.related_company_name ?? "—"}</td>
                    <td>{r.relationship_type}</td>
                    <td>{r.confidence}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="card-footer" style={{ borderTop: "none", paddingTop: 0, marginTop: 0 }}>
        <a href={`/api/export/person/${id}`} className="btn btn-secondary btn-sm">Export as JSON</a>
      </div>
    </div>
  );
}
