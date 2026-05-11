import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>👟 PastelSneakers</div>
      <ul className={styles.links}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/sobre">Sobre</Link></li>
        <li><Link to="/servicos">Produtos</Link></li>
        <li><Link to="/contato">Contato</Link></li>
        <li><Link to="/equipe">Equipe</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;