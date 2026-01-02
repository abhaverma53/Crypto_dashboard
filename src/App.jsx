import { useState, useEffect } from "react";
import CoinCard from "./components/CoinCard";
import LimitSelector from "./components/LimitSelector";
import FilerInput from "./components/FilterInput";
import SortSelector from "./components/SortSelector";

const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState('market_cap_desc');


  // Normal api
  // useEffect(() => {
  //   fetch(API_URL)
  //     .then((res) => {
  //       if (!res.ok) {
  //         throw new Error("Failed to fetch data");
  //       }
  //       return res.json();
  //     })
  //     .then((data) => {
  //       console.log(data);
  //       setCoins(data);
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       setError(err.message);
  //       setLoading(false);
  //     });
  // }, []);

  // use of async/await

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await fetch(`${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`);

        if (!res.ok) {
          throw new Error("Failed to fetch");
        }

        const data = await res.json();
        console.log(data);
        setCoins(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, [limit]);


      const filteredCoins = coins.filter((coin) => {
        return (
          coin.name.toLowerCase().includes(filter.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(filter.toLowerCase())
        );
      })

      .slice()
      .sort((a,b) => {
        switch(sortBy) {
          case 'market_cap_desc':
            return b.market_cap - a.market_cap;
          case 'market_cap_asc':
            return a.market_cap - b.market_cap;
          case 'price_asc':
            return b.current_price - a.current_price;
          case 'price_desc':
            return a.current_price - b.current_price; 
          case 'change_desc':
            return b.price_change_percentage_24h - a.price_change_percentage_24h;
          case 'change_asc':
            return a.price_change_percentage_24h - b.price_change_percentage_24h;
        }
      })

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div>
      <h1>🚀 Crypto Dash</h1>

      {loading && <p>loading...</p>}
      {error && <div className="error">{error}</div>}
      <div>
        <FilerInput filter={filter} onFilterChange={setFilter}/>
        <LimitSelector limit={limit} onLimitChange={setLimit} />
        <SortSelector sortBy={sortBy} onSortChange={setSortBy}/>
      </div>
      

      {/* move into limit selector */}
      {/* <div className="controls">
        <label htmlFor="limit:"> Show: </label>
        <select value={limit} id="limit" onChange={(e) => setLimit(Number(e.target.value))}>
          <option value='5'> 5 </option>
          <option value='20'> 20 </option>
          <option value='30'> 30 </option>
          <option value='40'> 40 </option>
        </select>
      </div> */}
      {!loading && !error && (
        <main className="grid">
          {filteredCoins.length > 0 ?filteredCoins.map((coin) => (
            // <div className="coin-card" key={coin.id}>
            //   <div className="coin-header">
            //     <img src={coin.image} alt={coin.name} className="coin image" />
            //     <div>
            //       <h2>{coin.name}</h2>
            //       <p className="symbol">{coin.symbol.toUpperCase()}</p>
            //     </div>
            //   </div>
            //   <p>Price: ${coin.current_price.toLocaleString()}</p>
            //   <p className={coin.price_change_percentage_24h >= 0 ? "positive" : "negative"}>
            //     {coin.price_change_percentage_24h.toFixed(2)}%
            //   </p>
            //   <p>Market cap:{coin.market_cap.toLocaleString()}</p>
            // </div>
            <CoinCard key={coin.id} coin={coin}/>
          )): <p>No matches found</p>}
        </main>
      )}
      {/* {coins.map((coin) => (
        <p key={coin.id}>
          {coin.name} - ${coin.current_price}
        </p>
      ))} */}
    </div>
  );
};

export default App;
