function Lista({nome,preco,descricao}){
  return(
    <li>
      <h3>{nome}</h3>
      <p>R$ {preco}</p>
      <p>{descricao}</p>
    </li>
  )
}

export default Lista