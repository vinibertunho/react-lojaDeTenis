import styles from './Contato.module.css';

const Contato = () => {
  return (
    <div className={styles.container}>
      <h1>Contato</h1>
      <form className={styles.form} onSubmit={e => e.preventDefault()}>
        <input type="text" placeholder="Seu nome" />
        <input type="email" placeholder="Seu e-mail" />
        <textarea placeholder="Como podemos ajudar?"></textarea>
        <button type="submit">Enviar Mensagem</button>
      </form>
      <div className={styles.info}>
        <p>📞 (11) 99999-9999</p>
        <p>📧 oi@pastelsneakers.com</p>
      </div>
    </div>
  );
};

export default Contato;