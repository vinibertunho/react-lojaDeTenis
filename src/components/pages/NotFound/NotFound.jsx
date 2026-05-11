import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.container}>
      <h1>404</h1>
      <p>Caminho errado! Esse tênis não existe.</p>
      <Link to="/" className={styles.link}>Voltar para a Loja</Link>
    </div>
  );
};

export default NotFound;