import styles from './Card.module.css';

const Card = ({ nome, preco, cor, descricao, foto, aoClicar }) => {
  return (
    // Usamos a cor pastel na borda superior para um detalhe elegante
    <div className={styles.card} style={{ borderTop: `6px solid ${cor}` }}>
      
      {/* Container da Imagem Real */}
      <div className={styles.containerImagem}>
        <img src={foto} alt={nome} className={styles.fotoTenis} />
      </div>

      <div className={styles.info}>
        <h3>{nome}</h3>
        <p className={styles.descricao}>{descricao}</p>
        
        <div className={styles.footerCard}>
          <span className={styles.preco}>R$ {preco}</span>
          <button className={styles.botao} onClick={aoClicar}>
            Carrinho
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;