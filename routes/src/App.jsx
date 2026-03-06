
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from './pages/Home';
import Productos from './pages/Productos';
import Contacto from './pages/Contacto';
import Navbar from './components/Navbar';
import Servicios from './pages/Servicios';
import Nosotros from './pages/Nosotros';

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/servicios' element={<Servicios/>} />
      <Route path='/nosotros' element={<Nosotros/>} />
      <Route path='/contacto' element={<Contacto/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
