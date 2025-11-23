const ListaDesejos = ({ produtos }) => {
  return (
    <div>
      <h2>Lista de Desejos</h2>
      <ul>
        {produtos.map((item, index) => (
          <li key={index}>
            {item.nome} — R$ {item.preco}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaDesejos;