import './styles.css'

export function Data({data}) {
  if(!data) {
    return <p>Preencha o formulário fazer o cálculo de IMC!</p>
  }

  return (
    <table id='resultsTable'>
      <thead>
        <tr className='resultsTitlesTr'>
          <th className='resultsTitles'>Peso</th>
          <th className='resultsTitles'>Altura</th>
          <th className='resultsTitles'>IMC</th>
          <th className='resultsTitles'>Resultado</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className='resultsLine'>{data.weight}</td>
          <td className='resultsLine'>{data.height}</td>
          <td className='resultsLine'>{data.imc}</td>
          <td className='resultsLine'>{data.result}</td>
        </tr>
      </tbody>
    </table>
  )
} 