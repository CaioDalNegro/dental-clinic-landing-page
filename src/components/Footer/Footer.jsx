import { clinic, whatsappUrl } from "../../config/clinic";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div>
          <p className="footer__logo">
            AL <strong>DENTE</strong>
          </p>
          <p className="footer__text">
            Odontologia com cuidado personalizado em cada detalhe.
          </p>
        </div>

        <nav className="footer__column" aria-label="Rodapé">
          <h2 className="footer__heading">Navegação</h2>
          <a href="#sobre">Sobre nós</a>
          <a href="#tratamentos">Tratamentos</a>
          <a href="#equipe">Nossa equipe</a>
          <a href="#depoimentos">Depoimentos</a>
          <a href="#contato">Contato</a>
        </nav>

        <div className="footer__column">
          <h2 className="footer__heading">Atendimento</h2>
          <a href={clinic.phoneHref}>{clinic.phone}</a>
          <a
            href={whatsappUrl("Olá! Gostaria de agendar uma avaliação.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <p>{clinic.address}</p>
          <p>{clinic.hours}</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          © {new Date().getFullYear()} {clinic.name}. Todos os direitos
          reservados.
        </p>
        <p>Responsável técnico: {clinic.technicalManager}</p>
        <p className="footer__demo">
          Site de demonstração: a clínica é fictícia. Equipe, registros CRO,
          endereço, horários e depoimentos são ilustrativos.
        </p>
        <p className="footer__credit">
          Desenvolvido por{" "}
          <a
            href="https://caiodalnegro.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Caio Dal Negro
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
