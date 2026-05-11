import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
	return (
		<footer className={styles.footer}>
			<div>
				<strong>PastelSneakers</strong>
				<p>Moda urbana com presença, contraste e conforto.</p>
			</div>
			<nav className={styles.links}>
				<Link to="/">Home</Link>
				<Link to="/sobre">Sobre</Link>
				<Link to="/servicos">Produtos</Link>
				<Link to="/contato">Contato</Link>
			</nav>
		</footer>
	);
};

export default Footer;
