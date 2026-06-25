import './App.css'
import Lista from "./lista.jsx"

function Titulo() {
  return <h2>Julia Vitoria Zimmermann</h2>
}

function Mensagem() {
  return <h1>  Eu faço parte do curso de Desenvolvimento de Sistemas,<br></br>
    Eu nasci e moro em <b>Guaramirim - Santa Catarina</b>
  </h1>
}

function App() {
  return (
    <div className="caixa">
      <Titulo/>
      <Mensagem/>
      <Lista/>
      </div>
     )
}

export default App;