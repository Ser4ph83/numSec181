import { useState } from 'react'
import './App.css'

function App() {
  const [numSecreto] = useState(Math.floor(Math.random() * 10) + 1)
  const [palpite, setPalpite] = useState("")
  const [resultado, setResultado] = useState("Aguardando palpite...")
  const [tentativas, setTentativas] = useState(0)
  const [imagem, setImagem] = useState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1bewqQ2PmFAVavrFInW0UPNPQyFV_BQW14Q&s")

  const handleChange = (event) => {
    const valorDigitado = event.target.value
    setPalpite(valorDigitado)
  }

  const verificarPalpite = () => {
    const num = Number(palpite)

    if (isNaN(num) || palpite === "") {
      setResultado("⚠️ Digite um número válido!")
      return
    }

    setTentativas(tentativas + 1)

    if (num === numSecreto) {
      setResultado(`🎯 Acertou mizeravii com ${tentativas + 1} tentativas!`)
      setImagem("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMUglkI31HmelQtIeWkdg-JEQ9YFcrGElelg&s")
    } else {
      let dica = ""
      const diferenca = Math.abs(num - numSecreto)

      if (num > numSecreto) {
        dica = "💡 O número secreto é menor. "
        setImagem("https://static.vecteezy.com/system/resources/previews/011/794/079/non_2x/young-businesswoman-pointing-fingers-down-3d-cartoon-illustration-png.png")
      } else {
        dica = "💡 O número secreto é maior. "
        setImagem("https://static.vecteezy.com/system/resources/previews/010/871/630/non_2x/3d-businessman-pointing-his-hands-up-illustration-png.png")
      }

      if (diferenca === 1) {
        dica += "🔥 Está quente!!"
      } else if (diferenca === 2) {
        dica += "😏 Quase quente!"
      } else if (diferenca >= 4) {
        dica += "🥶 Esfriou geral!!"
      }

      setResultado(`ErrouUUU! ${dica}`)
    }
  }

  return (
    <div className="container">
      <img src={imagem} className="logo" alt="Imagem do jogo" />
      <h1>Jogo do Número Secreto com React</h1>
      <p>Digite um número entre 1 e 10 e veja se acerta o número secreto!</p>

      <input 
        type="number" 
        placeholder="Digite um número" 
        value={palpite}
        onChange={handleChange}
      />
      <button onClick={verificarPalpite}>Chutar</button>

      <h2>{resultado}</h2>
      <p>Você digitou: <strong>{palpite}</strong></p>
      <p>Tentativas: {tentativas}</p>
    </div>
  )
}

export default App
