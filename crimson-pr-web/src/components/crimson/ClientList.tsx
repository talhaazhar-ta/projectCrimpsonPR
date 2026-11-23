import Image from "next/image";
import { clients, workClients } from "@/data/crimson-work";

const companies = clients.filter((c) => c.logo);
const people = clients.filter((c) => !c.logo);

/** Client logos, then the clients listed by name and role. */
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
            <li key={c.name} className="cr-reveal">
              <span className="cr-clients__tile">
                <Image src={c.logo!} alt={`${c.company} logo`} width={220} height={90} sizes="220px" />
              </span>
              <h3>{c.company}</h3>
              <p className="cr-clients__name">{c.name}</p>
              <p>{c.work}</p>
            </li>
          ))}
        </ul>

        <ul className="cr-clients__people" data-reveal-stagger>
          {people.map((c) => (
            <li key={c.name} className="cr-reveal">
              <h3>{c.name}</h3>
              <p>{c.work}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
