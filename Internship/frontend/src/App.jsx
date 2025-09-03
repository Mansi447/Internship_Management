import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css'
import InternConnectHomepage from './pages/InternConnectHomepage'

function App() {
  // const [count, setCount] = useState(0)

  return (
   <Router>
      <Routes>
        <Route path="/" element={<InternConnectHomepage />} />
        
      </Routes>
    </Router>
  );
}

export default App
