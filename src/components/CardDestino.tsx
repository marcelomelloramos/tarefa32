import Image from "next/image";
import type { Destino } from "../types/Destino";
import styles from "./CardDestino.module.css";

interface CardDestinoProps {
  destino: Destino;
}

export default function CardDestino({ destino }: CardDestinoProps) {
  // O Lighthouse identificou a primeira foto como elemento LCP.
  const imagemPrincipal = destino.id === 1;

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src={destino.imagem}
          alt={`Vista turística de ${destino.nome}`}
          fill
          sizes="(max-width: 700px) 90vw, (max-width: 1200px) 45vw, 535px"
          loading={imagemPrincipal ? "eager" : "lazy"}
          fetchPriority={imagemPrincipal ? "high" : "auto"}
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <span className={styles.country}>{destino.pais}</span>
        <h2 className={styles.title}>{destino.nome}</h2>
        <p className={styles.description}>{destino.descricao}</p>
      </div>
    </article>
  );
}
