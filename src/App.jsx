import { useCallback, useEffect, useState } from "react"

const debaunce = (callback, delay) => {
  let timeout;
  return (value) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      callback(value);
    }, delay);
  };
};


function App() {

  const fetchProdotti = (query) => {
    if (!query.trim()) {
      setSuggerimenti([]);
      return;
    }
    fetch(`http://localhost:3333/products?search=${query}`)
      .then(res => res.json())
      .then(data => setSuggerimenti(data))
      .catch(err => console.error(err))
    console.log("Ciao")
  }
  const debaunceProdotti = useCallback(debaunce(fetchProdotti, 500), [])

  const [query, setQuery] = useState("");
  const [suggerimenti, setSuggerimenti] = useState([])

  useEffect(() => {
    debaunceProdotti(query)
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
