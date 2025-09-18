//import logo from './logo.svg';
//import './App.css';
// import Demo from './components/DemoReact'
// import Catalog from './components/Catalog';

import { Route, Routes , Link} from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Category from "./pages/Category";
import Navigation from "./components/Navbar";
import Forecast from "./components/Forecast";
import 'bootstrap/dist/css/bootstrap.min.css';
import Product from "./pages/Product";
import STATE from "./context/initState";
import { GlobalProvider } from "./context/context";
import { useState } from "react";
function App() {
  const[data,setData] = useState(STATE);
  return (
    <GlobalProvider value={{data,setData}}>
    <div className="App">
      <div>
        <Navigation/>
        <div style={{ padding: '20px' }}></div> 
      </div>
      <main>
        <div className="container">
          <Routes>
            <Route path="/" Component={Home} />
            <Route path="/category/:slug" Component={Category} />
            <Route path="/product/:id" Component={Product} />
            <Route path="/cart" Component={Cart} />
            <Route path="/forecast" Component={Forecast}/>
          </Routes>
        </div>
      </main>
    </div>
    </GlobalProvider>
  );
}

export default App;
