"use client";

import { useState } from "react";
import { ArrowRight, CheckCheck, MessageCircle } from "lucide-react";
import { flowSteps } from "./content";
import s from "@/client/shared/ui/product/ProductDemo.module.css";
import m from "@/client/shared/ui/product/MiniDemos.module.css";

const detail = [
  [
    "O pedido entra sem ninguém digitar de novo.",
    "A pessoa preenche o formulário do site e o contato aparece no CRM.",
  ],
  [
    "Você sabe quem é e o que quer.",
    "Nome, pedido e origem ficam no mesmo registro, e não espalhados em conversas.",
  ],
  [
    "Todo contato tem dono.",
    "Quem ficou de responder recebe o aviso e aparece como responsável.",
  ],
  [
    "Você vê em que pé está.",
    "Orçamento enviado, reunião marcada ou visita feita: cada contato mostra a etapa atual.",
  ],
  [
    "Ninguém é esquecido.",
    "O próximo passo fica anotado para a equipe retomar a conversa.",
  ],
];

export function FlowDiagram() {
  const [active, setActive] = useState(0);
  return (
    <figure
      className={s.demo}
      aria-label="Explorar o fluxo ilustrativo do Site com CRM"
    >
      <div
        className={m.flowNav}
        role="group"
        aria-label="Etapas do fluxo do CRM"
      >
        {flowSteps.map((step, i) => (
          <button
            className={m.flowButton}
            type="button"
            key={step.title}
            aria-pressed={active === i}
            aria-controls="crm-flow-detail"
            onClick={() => setActive(i)}
          >
            <span>0{i + 1}</span>
            {step.title}
          </button>
        ))}
      </div>
      <div className={m.flowDetail} id="crm-flow-detail">
        <div aria-live="polite">
          <p className={m.eyebrow}>ETAPA 0{active + 1}</p>
          <h3>{detail[active][0]}</h3>
          <p>{detail[active][1]}</p>
          <button
            className={m.action}
            type="button"
            onClick={() => setActive((active + 1) % flowSteps.length)}
          >
            {active === flowSteps.length - 1
              ? "Voltar ao início"
              : "Explorar próxima etapa"}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
        <div className={m.record}>
          <div className={m.person}>
            <span className={m.avatar}>MC</span>
            <div>
              <strong>Marina Costa</strong>
              <small>Studio Aurora · Exemplo</small>
            </div>
            <MessageCircle
              size={16}
              style={{ marginLeft: "auto", color: "var(--pd-green)" }}
              aria-hidden="true"
            />
          </div>
          <span className={m.badge}>
            <CheckCheck size={12} aria-hidden="true" />
            {flowSteps[active].title}
          </span>
          <dl>
            <dt>Origem</dt>
            <dd>Formulário do site</dd>
            <dt>Interesse</dt>
            <dd>Orçamento de reforma</dd>
            <dt>Responsável</dt>
            <dd>{active >= 2 ? "Ana Souza" : "A definir"}</dd>
            <dt>Próximo passo</dt>
            <dd>
              {active >= 3 ? "Retomar o orçamento" : "Responder o contato"}
            </dd>
          </dl>
        </div>
      </div>
      <figcaption className={`${m.caption} mt-6`}>
        O fluxo contratado é definido conforme sua operação.
      </figcaption>
    </figure>
  );
}
