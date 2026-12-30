import { UserRound } from "lucide-react";

import "./Team.css";

const team = [
  {
    id: 1,
    name: "Profissional 01",
    specialty: "Clínica Geral e Estética",
    registration: "CRO-SP 00000 (ilustrativo)",
    description: "Prevenção, restaurações e planejamento do sorriso.",
  },
  {
    id: 2,
    name: "Profissional 02",
    specialty: "Ortodontia e Odontopediatria",
    registration: "CRO-SP 00000 (ilustrativo)",
    description: "Alinhamento dentário e cuidado com os pequenos.",
  },
  {
    id: 3,
    name: "Profissional 03",
    specialty: "Implantodontia",
    registration: "CRO-SP 00000 (ilustrativo)",
    description: "Reabilitação oral e reposição de dentes ausentes.",
  },
];

function Team() {
  return (
    <section className="team" id="equipe">
      <div className="team__container">
        <span className="team__eyebrow">NOSSA EQUIPE</span>

        <h2 className="team__title">
          Quem cuida do <span>seu sorriso</span>
        </h2>

        <p className="team__description">
          Profissionais dedicados a oferecer um atendimento próximo,
          claro e cuidadoso.
        </p>

        <div className="team__grid">
          {team.map((member) => (
            <article className="team-card" key={member.id}>
              <div className="team-card__avatar" aria-hidden="true">
                <UserRound size={44} strokeWidth={1.3} />
              </div>

              <h3 className="team-card__name">{member.name}</h3>
              <p className="team-card__specialty">{member.specialty}</p>
              <p className="team-card__description">{member.description}</p>
              <p className="team-card__registration">{member.registration}</p>
            </article>
          ))}
        </div>

        <span className="team__disclaimer">
          Conteúdo demonstrativo — equipe e registros CRO fictícios.
        </span>
      </div>
    </section>
  );
}

export default Team;
