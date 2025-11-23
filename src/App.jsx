import Carrinho from "./Carrinho";
import ListaDesejos from "./ListaDesejos";
import HistoricoCompras from "./HistoricoCompras";

function App() {
  const carrinho = [
    { nome: "Camisa Oversized", preco: 80 },
    { nome: "Boné Street", preco: 50 }
  ];

  const listaDesejos = [
    { nome: "Jaqueta Premium", preco: 250 },
    { nome: "Calça Cargo", preco: 120 }
  ];

  const historicoCompras = [
    { nome: "Tênis Branco", preco: 300, data: "20/11/2025" },
    { nome: "Camiseta Preta", preco: 60, data: "19/11/2025" }
  ];

  return (
    <div>
      <h1>Minha Loja</h1>

      <Carrinho produtos={carrinho} />
      <ListaDesejos produtos={listaDesejos} />
      <HistoricoCompras compras={historicoCompras} />
    </div>
  );
}

export default App;
