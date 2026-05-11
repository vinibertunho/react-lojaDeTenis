import Card from '../../Card/Card';
import styles from './Servicos.module.css';

const Servicos = () => {
  const estoqueTenis = [
    { 
      id: 1, 
      nome: "Jordan 1 Retro High 'University Blue'", 
      preco: "1.890,00", 
      cor: "#D6E4F0", 
      desc: "O clássico do basquete com o drip imbatível do UNC.",
      imagem: "https://sneakerpolitics.com/cdn/shop/articles/Air_Jordan_1_Retro_High_University_Blue_Sneaker_PoliticsFULL.jpg?v=1614715362" 
    },
    { 
      id: 2, 
      nome: "Dunk Low 'Coast'", 
      preco: "1.450,00", 
      cor: "#F4F9F9", 
      desc: "Estética clean para quem domina o streetwear.",
      imagem: "https://lksneakers.com.br/cdn/shop/products/tenis-nike-dunk-low-coast-feminino-azul-689900.jpg?v=1710449731&width=1200" 
    },
    { 
      id: 3, 
      nome: "Yeezy Boost 350 'Hyperspace'", 
      preco: "2.100,00", 
      cor: "#E8F9FD", 
      desc: "Conforto absoluto com o design futurista de Kanye.",
      imagem: "https://cdn-images.farfetch-contents.com/13/93/35/14/13933514_21696684_1000.jpg" 
    },
    { 
      id: 4, 
      nome: "Jordan 1 Mid 'Light Smoke Grey'", 
      preco: "1.200,00", 
      cor: "#F2F2F2", 
      desc: "O equilíbrio perfeito entre o luxo e o asfalto.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6yURn2lgR8UUlVLQS4P-fVFd_uaf8gwmQ9Q&s" 
    },
    { 
      id: 6, 
      nome: "Dunk Low 'Rose Whisper'", 
      preco: "1.150,00", 
      cor: "#FAF3F3", 
      desc: "Tons terrosos pastéis para um look premium.",
      imagem: "https://droper-media.us-southeast-1.linodeobjects.com/362022183728580.webp" 
    },
    { 
      id: 7, 
      nome: "Air Force 1 'Shadow Pastel'", 
      preco: "890,00", 
      cor: "#F5F5F5", 
      desc: "Camadas de cores suaves no sneaker mais icônico do mundo.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaYPs_emu4dWSWvTV2h4WJ8xSsvY1gs1TaTA&s" 
    },
    { 
      id: 8, 
      nome: "New Balance 550 'Aime Leon Dore'", 
      preco: "2.500,00", 
      cor: "#F9F7F7", 
      desc: "O auge do lifestyle retro-moderno.",
      imagem: "https://droper-media.us-southeast-1.linodeobjects.com/1262023124622324.webp" 
    },
    { 
      id: 5, 
      nome: "Jordan 4 'Military Blue'", 
      preco: "2.800,00", 
      cor: "#EBf4f6",
      desc: "O peso pesado da cultura sneakerhead.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv5oXFUxL_x0Cg7Aa5K5ttmE-G6a_SaT6IjQ&s" 
    }
  ];

 // Função para simular ida ao carrinho
  const irParaCarrinho = () => {
    navigate('/equipe'); // Você pode mudar para a rota da sua página extra
  };

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h1>Hype & Pastel Sneakers</h1>
        <p>A curadoria mais exclusiva do mercado. Sneakers originais com o drip que você merece.</p>
      </div>

      <div className={styles.vitrine}>
        {estoqueTenis.map((tenis) => (
          <Card 
            key={tenis.id} 
            nome={tenis.nome} 
            preco={tenis.preco} 
            cor={tenis.cor}
            descricao={tenis.desc} 
            foto={tenis.imagem}
            aoClicar={irParaCarrinho} // Passando a função para o Card
          />
        ))}
      </div>
    </section>
  );
};

export default Servicos;