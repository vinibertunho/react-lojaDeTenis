import Card from '../../Card/Card';
import styles from './Home.module.css';

const Home = () => {
  const destaques = [
    { id: 1, nome: "Air Soft Blue", preco: "350,00", cor: "#e3f2fd" },
    { id: 2, nome: "Cotton Candy High", preco: "420,00", cor: "#fce4ec" },
    { id: 3, nome: "Mint Runner", preco: "380,00", cor: "#e8f5e9" }
  ];

  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <h1>Estilo que caminha com você</h1>
        <p>A primeira loja especializada em sneakers de tons pastéis.</p>
      </header>
      <section className={styles.grid}>
        {destaques.map(item => (
          <Card key={item.id} nome={item.nome} preco={item.preco} cor={item.cor} />
        ))}
      </section>
    </div>
  );
};

export default Home;