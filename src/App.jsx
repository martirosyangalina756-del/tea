import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { Home } from "./pages/Home/Home";
import products from './products.json'

console.log(products);


function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Home bestsellersList={products.slice(0, 4)}/>
      </main>
      <Footer />
    </>
  );
}

export default App;
