import { useState } from 'react'
import './styles.css'

export function Form({ setData }) {
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  function calculateIMC(ev) {
    ev.preventDefault()

    if(isSubmitted) {
      setWeight('')
      setHeight('')
      setData('')
      setIsSubmitted(false)
      return
    }

    const heightInMeters = height / 100
    const imc = (weight / (heightInMeters * heightInMeters)).toFixed(2)

    let result = ''
    if (imc < 17) {
      result = "Muito abaixo do peso"
    } else if (imc < 18.5) {
      result = "Abaixo do peso"
    } else if (imc < 25) {
      result = "Peso normal"
    } else if (imc < 30) {
      result = "Acima do peso"
    } else if (imc < 35) {
      result = "Obesidade I"
    } else if (imc < 40) {
      result = "Obesidade II (severa)"
    } else {
      result = "Obesidade III (mórbida)"
    }

    setData({weight, height, imc, result})
    setIsSubmitted(true)
  }

  return (
    <form onSubmit={calculateIMC}>
      <div className='formDiv'>
        <label htmlFor="weight">Peso</label>
        <input type="text" htmlFor="weight" id='weight' className='input' placeholder='KG' value={isSubmitted ? '' : weight} onChange={(ev) => setWeight(ev.target.value)} disabled={isSubmitted}/>
      </div>
      <div className='formDiv'>
        <label htmlFor="height">Altura</label>
        <input type="text" htmlFor="height" id='height' className='input' placeholder='CM' value={isSubmitted ? '' : height} onChange={(ev) => setHeight(ev.target.value)} disabled={isSubmitted}/>
      </div>
      <button type='submit' id='calculateBtn'>{isSubmitted ? "Refazer" : "Calcular"}</button>
    </form>
  )
}