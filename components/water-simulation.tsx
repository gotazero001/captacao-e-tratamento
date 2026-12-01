"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, CloudRain, Droplets, Filter, ShieldCheck, Waves } from "lucide-react"
import styles from "./water-simulation.module.css"

const stages = [
  {
    id: "chuva",
    number: "01",
    title: "Chuva no telhado",
    shortTitle: "Telhado",
    description: "A água da chuva cai sobre o telhado. Mantê-lo limpo ajuda a reduzir folhas, poeira e outros resíduos que chegam ao sistema.",
    image: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kWyrZK8BTFkTgOQBPMumpnfOrlHV8e.png",
      alt: "Chuva escorrendo por telhas de barro até uma calha",
      caption: "Exemplo de telhado inclinado conduzindo a água da chuva para a calha.",
    },
    icon: CloudRain,
  },
  {
    id: "calha",
    number: "02",
    title: "Calhas e condutores",
    shortTitle: "Calhas",
    description: "As calhas recolhem a água do telhado e os tubos conduzem o fluxo para a próxima etapa.",
    image: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-1WsoqSS772Fsbv0OvgDGCB4gkQmUxY.webp",
      alt: "Calha branca conectada a um tubo condutor de água da chuva",
      caption: "Exemplo de calha ligada ao tubo que conduz a água até o sistema.",
    },
    icon: Waves,
  },
  {
    id: "descarte",
    number: "03",
    title: "Descarte da primeira água",
    shortTitle: "Descarte",
    description: "A primeira água da chuva pode carregar sujeira acumulada no telhado. O sistema de descarte separa esse início do restante da água captada.",
    image: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-d1VRTVggh0KkUYZBcN1VxtwCgX5OQH.png",
      alt: "Tubo vertical azul-esverdeado de descarte inicial conectado à tubulação da cisterna",
      caption: "Exemplo de tubo de descarte inicial, que separa a primeira água da chuva.",
    },
    icon: ShieldCheck,
  },
  {
    id: "filtro",
    number: "04",
    title: "Filtro",
    shortTitle: "Filtro",
    description: "A água passa por camadas filtrantes que ajudam a reter partículas. Filtrar não torna a água potável: o tratamento deve ser adequado ao uso pretendido.",
    image: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vzkm8VrVf1WqjcT4YwaUDN828d8vkB.png",
      alt: "Peça de PVC com tela filtrante verde usada para reter resíduos",
      caption: "Exemplo de tela instalada em uma peça de PVC para reter resíduos maiores.",
    },
    icon: Filter,
  },
  {
    id: "cisterna",
    number: "05",
    title: "Armazenamento na cisterna",
    shortTitle: "Cisterna",
    description: "Depois das etapas anteriores, a água é guardada em um recipiente fechado e protegido da luz e de contaminantes. Pode ser aproveitada para usos não potáveis, como limpeza e irrigação.",
    image: {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fXiSLSOV66F6YjAq7kI2LNHUfEMgNT.png",
      alt: "Cisterna caseira feita com um tambor azul conectado a tubulações de PVC",
      caption: "Exemplo de cisterna caseira com tambor e tubulações de PVC.",
    },
    icon: Droplets,
  },
]

export function WaterSimulation() {
  const [activeStage, setActiveStage] = useState(0)
  const stage = stages[activeStage]
  const StageIcon = stage.icon

  return (
    <section id="simulacao" className={`simulation-section ${styles.scope}`} aria-labelledby="simulation-title">
      <div className="simulation-intro">
        <p className="eyebrow">Percurso interativo</p>
        <h2 id="simulation-title">Por onde a água passa?</h2>
        <p className="simulation-lead">Siga os cinco passos na ordem. Selecione uma etapa para ver o que acontece com a água da chuva.</p>
      </div>

      <div className="simple-simulation">
        <nav className="simple-stepper" aria-label="Etapas do percurso da água">
          {stages.map((item, index) => {
            const Icon = item.icon
            const isCurrent = index === activeStage
            const isComplete = index < activeStage

            return (
              <button
                key={item.id}
                type="button"
                className={`simple-step ${isCurrent ? "is-current" : ""} ${isComplete ? "is-complete" : ""}`}
                onClick={() => setActiveStage(index)}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`Etapa ${item.number}: ${item.title}${isCurrent ? ", selecionada" : ""}`}
              >
                <span className="simple-step-icon"><Icon aria-hidden="true" /></span>
                <span className="simple-step-number">{item.number}</span>
                <span className="simple-step-title">{item.shortTitle}</span>
              </button>
            )
          })}
        </nav>

        <article className="simple-stage-card" aria-live="polite" aria-atomic="true">
          <div className="simple-stage-copy">
            <p className="simple-stage-eyebrow">Etapa {activeStage + 1} de {stages.length}</p>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
          </div>
          {stage.image ? (
            <figure className="stage-example">
              <img src={stage.image.src} alt={stage.image.alt} loading="lazy" />
              <figcaption>{stage.image.caption}</figcaption>
            </figure>
          ) : (
            <div className={`simple-stage-visual visual-${stage.id}`} aria-hidden="true">
              <StageIcon />
              <span>{stage.shortTitle}</span>
            </div>
          )}
          <div className="simple-stage-controls">
            <button type="button" className="simple-nav-button" onClick={() => setActiveStage((current) => Math.max(0, current - 1))} disabled={activeStage === 0}>
              <ArrowLeft aria-hidden="true" /> Voltar
            </button>
            <span className="simple-stage-counter">{stage.number} / 05</span>
            <button type="button" className="simple-nav-button simple-next-button" onClick={() => setActiveStage((current) => Math.min(stages.length - 1, current + 1))} disabled={activeStage === stages.length - 1}>
              Próxima etapa <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>

      <p className="simulation-note"><ShieldCheck aria-hidden="true" /> Simulação educativa: água de chuva precisa de tratamento adequado antes do consumo.</p>
    </section>
  )
}
