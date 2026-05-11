import styles from './Equipe.module.css';

const Equipe = () => {
  return (
    <div className={styles.container}>
      <h1>Nossa Equipe</h1>
      <div className={styles.lista}>
        <div className={styles.membro}>🎨 <strong>Alves Desing</strong> - Curadoria de Cores</div>
        <div className={styles.membro}>👟 <strong>Bertunho</strong> - Especialista em Calçados</div>
      </div>
    </div>
  );
};

export default Equipe;