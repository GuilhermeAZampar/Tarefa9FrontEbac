import { useState } from 'react'
import './App.css'
import Lista from './Lista'

function App() {

  const [produtos,setProdutos] = useState([
    {id:1,nome:"Teclado",preco:12.00,descricao:"Teclado gamer"},
    {id:2,nome:"Liquidificador",preco:120.00,descricao:"Liquidificador de vidro"}
  ])

  const [produto,setProduto] = useState({
    nome:'',
    preco:'',
    descricao:''
  })

  const handleSubmit = (e) =>{
    e.preventDefault()

    if(produto.nome.trim() === '' || produto.preco === '' || produto.descricao.trim() === '') return

    const novo = {
      id: produtos[produtos.length - 1].id + 1,
      nome: produto.nome,
      preco: produto.preco,
      descricao: produto.descricao
    }

    setProdutos([...produtos,novo])

    setProduto({
      nome:'',
      preco:'',
      descricao:''
    })
  }

  return(
    <main>
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          value={produto.nome}
          placeholder="Nome produto"
          onChange={(e)=>setProduto({...produto,nome:e.target.value})}
        />

        <input
          type="number"
          value={produto.preco}
          placeholder="Preço produto"
          onChange={(e)=>setProduto({...produto,preco:e.target.value})}
        />

        <input
          type="text"
          value={produto.descricao}
          placeholder="Descrição produto"
          onChange={(e)=>setProduto({...produto,descricao:e.target.value})}
        />

        <button type="submit">Cadastrar</button>

      </form>

      <ul>
        {produtos.map(prod =>
          <Lista
            key={prod.id}
            nome={prod.nome}
            preco={prod.preco}
            descricao={prod.descricao}
          />
        )}
      </ul>
    </main>
  )
}

export default App