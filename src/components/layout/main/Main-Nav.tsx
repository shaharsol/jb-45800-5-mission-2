import { Navigate, Route, Routes } from 'react-router-dom'
import NotFound from '../not-found/NotFound'
import About from '../about/About'
import Home from '../Home/Home'
import History1 from '../history1/History1'


export default function Main() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Home" />} />
      <Route path="/Home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/history1" element={<History1 />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
