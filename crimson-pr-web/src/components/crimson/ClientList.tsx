import Image from "next/image";
import { clients, workClients } from "@/data/crimson-work";

// The client asked that no person be named here: only companies with a logo are shown.
const companies = clients.filter((c) => c.company && c.logo);

/** Client company logos with a short description. */
export default function ClientList() {
  return (
    <section className="cr-section cr-clients" id="clients" aria-labelledby="cr-clients-title">
      <div className="container">
        <div className="cr-head">
          <span className="cr-kicker cr-reveal">{workClients.kicker}</span>
          <h2 id="cr-clients-title" className="cr-h2 cr-reveal">{workClients.title}</h2>
        </div>

        <ul className="cr-clients__logos" data-reveal-stagger>
          {companies.map((c) => (
            <li key={c.company} className="cr-reveal">
              <span className="cr-clients__tile">
                <Image src={c.logo!} alt={`${c.company} logo`} width={220} height={90} sizes="220px" />
              </span>
              <h3>{c.company}</h3>
              <p>{c.work}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
