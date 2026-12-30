import { useState } from "react";

import { clinic, whatsappUrl } from "../../config/clinic";
import "./Contact.css";

function formatPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) return digits;

  const areaCode = digits.slice(0, 2);
  const number = digits.slice(2);
  const split = digits.length === 11 ? 5 : 4;

  if (number.length <= split) return `(${areaCode}) ${number}`;

  return `(${areaCode}) ${number.slice(0, split)}-${number.slice(split)}`;
}

function Contact() {
  const [phone, setPhone] = useState("");
  const [sentUrl, setSentUrl] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const url = whatsappUrl(
      `Olá! Meu nome é ${data.get("name").trim()}.\n` +
        `Telefone: ${data.get("phone")}\n\n` +
        data.get("message").trim()
    );

    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  return (
    <section className="contact" id="contato">
      <div className="contact__container">

        <div className="contact__info">
          <span className="contact__eyebrow">
            ENTRE EM CONTATO
          </span>

          <h2 className="contact__title">
            Vamos cuidar do seu sorriso?
          </h2>

          <p className="contact__description">
            Estamos prontos para receber você.
            Entre em contato e agende sua avaliação.
          </p>

          <div className="contact__details">
            <div className="contact__detail">
              <h3>Telefone</h3>
              <p><a href={clinic.phoneHref}>{clinic.phone}</a></p>
            </div>

            <div className="contact__detail">
              <h3>Endereço</h3>
              <p>{clinic.address}</p>
            </div>

            <div className="contact__detail">
              <h3>Horário de atendimento</h3>
              <p>{clinic.hours}</p>
            </div>
          </div>

          <p className="contact__demo">
            Endereço e horário ilustrativos. O telefone e o WhatsApp são do
            desenvolvedor deste site.
          </p>
        </div>

        <div className="contact__form-wrapper">
          <h3 className="contact__form-title">
            Envie sua mensagem
          </h3>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="name">Nome completo</label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                pattern=".*\S.*"
                title="Digite seu nome"
                placeholder="Digite seu nome"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="phone">Telefone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel-national"
                value={phone}
                onChange={(event) => setPhone(formatPhone(event.target.value))}
                pattern="\(\d{2}\) \d{4,5}-\d{4}"
                title="Digite o DDD e o número do telefone"
                placeholder="(00) 00000-0000"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Mensagem</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Como podemos ajudar?"
                required
              />
            </div>

            <button type="submit" className="contact__button">
              Enviar pelo WhatsApp
            </button>

            <p className="contact__status" role="status">
              {sentUrl && (
                <>
                  Conclua o envio no WhatsApp. Se ele não abriu,{" "}
                  <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                    clique aqui
                  </a>
                  .
                </>
              )}
            </p>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;