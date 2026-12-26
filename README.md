# Al Dente | Landing page para clínica odontológica

Landing page responsiva feita com React e Vite.

## Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento
npm run lint     # verificação do código
npm run build    # gera a versão de produção em dist/
npm run preview  # visualiza a versão de produção
```

## Antes de publicar

Os dados atuais são de exemplo. Substitua:

- **Telefone, WhatsApp, endereço, horário e responsável técnico:** `src/config/clinic.js`
- **Equipe:** `src/sections/Team/Team.jsx`
- **Depoimentos:** `src/sections/Testimonials/Testimonials.jsx`
- **Imagens dos tratamentos (opcional):** `public/images/treatments/`, com os caminhos definidos em `src/sections/Treatments/Treatments.jsx`

O formulário de contato não usa servidor: ele abre o WhatsApp da clínica com a mensagem preenchida, e o visitante confirma o envio por lá.
