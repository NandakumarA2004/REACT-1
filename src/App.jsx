import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import History from './Pages/History.jsx'
import Header from './components/Header.jsx'
import Version from './Pages/Version.jsx'
import Comparion from './Pages/Comparion.jsx'
import Components from './Pages/Components.jsx'
import Footer from './components/Footer.jsx'

function App() {




  return (
  
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/History" element={<History />} />
        <Route path="/Version" element={<Version />} />
         <Route path="/Comparion" element={<Comparion />} />
          <Route path="/Components" element={<Components />} />
       
      </Routes>
      <Footer />
    </>
  )
}

export default App