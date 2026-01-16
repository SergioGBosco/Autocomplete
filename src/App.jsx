import { useEffect, useState } from "react"


function App() {

  const [query, setQuery] = useState("");
  const [suggerimenti, setSuggerimenti] = useState([])
  console.log(suggerimenti)

  useEffect(() => {
    if (!query.trim()) {
      setSuggerimenti([]);
      return;
    }
    fetch(`http://localhost:3333/products?search=${query}`)
      .then(res => res.json())
      .then(data => setSuggerimenti(data))
      .catch(err => console.error(err))
  }, [query])
  return (
    <>
      <div>
        <h1>Esercizio Autocomplete</h1>
        <input type="text" placeholder="Cerca..." value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      {suggerimenti.length > 0 && (
        <div>
          {suggerimenti.map((prodotto) => (
            <p key={prodotto.id}>{prodotto.name}</p>
          ))}
        </div>
      )}
    </>
  )
}

export default App
