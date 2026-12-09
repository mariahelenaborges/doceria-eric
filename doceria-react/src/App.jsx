import { useState, useEffect } from 'react'

function App() {
  const [produtos, setProdutos] = useState([])
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function buscarProdutos() {
      try {
        const resposta = await fetch('http://localhost:3000/api/produtos')

        if (!resposta.ok) {
          setErro('Não foi possível carregar os produtos')
          return
        }

        const dados = await resposta.json()
        setProdutos(dados)
      } catch {
        setErro('O servidor está desligado?')
      }
    }

    buscarProdutos()
  }, [])

  return (
    <div className="container py-4">
      <h1 className="mb-4">Produtos da Doceria</h1>

      {erro && <div className="alert alert-danger">{erro}</div>}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Descrição</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.id}>
              <td>{produto.nome}</td>
              <td>{produto.categoria ? produto.categoria.nome : 'Sem categoria'}</td>
              <td>R$ {produto.preco.toFixed(2).replace('.', ',')}</td>
              <td>{produto.descricao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App