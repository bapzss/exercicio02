const HistoricoCompras = ({ compras }) => {
  return (
    <div>
      <h2>Histórico de Compras</h2>
      <ul>
        {compras.map((item, index) => (
          <li key={index}>
            {item.nome} — R$ {item.preco}
            <br />
            Data: {item.data}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoricoCompras;