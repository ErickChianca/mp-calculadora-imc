import './styles.css'

export function Table() {
  return (
    <table id='table'>
      <thead>
        <tr className='tableHeaderRow'>
          <th className='tableHeader'>IMG</th>
          <th className='tableHeader'>Classificação</th>
        </tr>
      </thead>
      <tbody>
        <tr className='tableRow'>
          <td className='tableLine'>Menos de 17</td>
          <td className='tableLine'>Muito abaixo do peso</td>
        </tr>
        <tr className='tableRow'>
          <td className='tableLine'>Entre 17 e 18,49</td>
          <td className='tableLine'>Abaixo do peso</td>
        </tr>
        <tr className='tableRow'>
          <td className='tableLine'>Entre 18,5 e 24,99</td>
          <td className='tableLine'>Peso normal</td>
        </tr>
        <tr className='tableRow'>
          <td className='tableLine'>Entre 25 e 29,99</td>
          <td className='tableLine'>Acima do peso</td>
        </tr>
        <tr className='tableRow'>
          <td className='tableLine'>Entre 30 e 34,99</td>
          <td className='tableLine'>Obesidade I</td>
        </tr>
        <tr className='tableRow'>
          <td className='tableLine'>Entre 35 e 39,99</td>
          <td className='tableLine'>Obesidade II (severa)</td>
        </tr>
        <tr className='tableRow'>
          <td className='tableLine'>Acima de 40</td>
          <td className='tableLine'>Obesidade III (mórbida)</td>
        </tr>
      </tbody>
    </table>
  )
}