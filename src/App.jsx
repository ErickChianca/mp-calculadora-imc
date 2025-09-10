import { useState } from "react"
import { Data } from "./components/Data"
import { Form } from "./components/Form"
import { Table } from "./components/Table"

function App() {
  const [data, setData] = useState(null)

return (
  <main>
    <section className="mainContent">
      <Form setData={setData}/>
      <Data data={data}/>
      <Table />
    </section>
  </main>
  )
}

export default App
