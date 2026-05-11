import styles from './Sobre.module.css';

const Sobre = () => {
  return (
    <div className={styles.container}>
      <h1>Sobre a PastelSneakers</h1>
      <p>Nascemos em 2024 com o propósito de suavizar o streetwear.</p>
      <div className={styles.boxes}>
        <div className={styles.box}><h3>Missão</h3><p>Trazer leveza ao caminhar.</p></div>
        <div className={styles.box}><h3>Visão</h3><p>Ser a maior loja de nicho do Brasil.</p></div>
        <div className={styles.box}><h3>Valores</h3><p>Qualidade, Estética e Conforto.</p></div>
      </div>
    </div>
  );
};

export default Sobre;