import { Link, Route, Routes } from "react-router";
import "./App.css";
import Productos from "./pages/Productos";
import Contacto from "./pages/Contacto";
import { Alumno } from "./components/Alumno";
import { PartidoPopular } from "./pages/PartidoPopular";
import { PartidoSocialista } from "./pages/PartidoSocialista";
import { Vox1 } from "./pages/Vox";
import { FA } from "./pages/FrenteAmplio";
import Eje01 from "./pages/eje01";
import Eje02 from "./pages/eje02";
import Eje03 from "./pages/eje03";
import Eje04 from "./pages/eje04";
import Eje05 from "./pages/eje05";
import Eje06 from "./pages/eje06";
import Eje07 from "./pages/eje07";
import Eje08 from "./pages/eje08";
import Eje09 from "./pages/eje09";
import Eje10 from "./pages/eje10";
import Eje11 from "./pages/eje11";
import Eje12 from "./pages/eje12";

function App() {
  return (
    <>
      <nav className="flex gap-6 justify-center">
        <Link to="/">Página Principal</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/partidopopular">Partido Popular</Link>
        <Link to="/partidosocialista">Partido Socialista Obrero Español</Link>
        <Link to="/vox">Vox</Link>
        <Link to="/frenteamplio">Frente Amplio</Link>
        <Link to="/eje01">EJE 01</Link>
        <Link to="/eje02">EJE 02</Link>
        <Link to="/eje03">EJE 03</Link>
        <Link to="/eje04">EJE 04</Link>
        <Link to="/eje05">EJE 05</Link>
        <Link to="/eje06">EJE 06</Link>
        <Link to="/eje07">EJE 07</Link>
        <Link to="/eje08">EJE 08</Link>
        <Link to="/eje09">EJE 09</Link>
        <Link to="/eje10">EJE 10</Link>
        <Link to="/eje11">EJE 11</Link>
        <Link to="/eje12">EJE 12</Link>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <main className="mt-36 text-center">
              <h1 className="text-4xl text-blue-700 p-4">Bienvenido</h1>
              <Alumno nombre="Anxo" edad={20} />
            </main>
          }
        />
        <Route path="/productos" element={<Productos />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/partidopopular" element={<PartidoPopular />} />
        <Route path="/partidosocialista" element={<PartidoSocialista />} />
        <Route path="/vox" element={<Vox1 />} />
        <Route path="/frenteamplio" element={<FA />} />
        <Route path="/eje01" element={<Eje01 />} />
        <Route path="/eje02" element={<Eje02 />} />
        <Route path="/eje03" element={<Eje03 />} />
        <Route path="/eje04" element={<Eje04 />} />
        <Route path="/eje05" element={<Eje05 />} />
        <Route path="/eje06" element={<Eje06 />} />
        <Route path="/eje07" element={<Eje07 />} />
        <Route path="/eje08" element={<Eje08 />} />
        <Route path="/eje09" element={<Eje09 />} />
        <Route path="/eje10" element={<Eje10 />} />
        <Route path="/eje11" element={<Eje11 />} />
        <Route path="/eje12" element={<Eje12 />} />
      </Routes>
    </>
  );
}

export default App;
