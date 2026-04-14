import { Navigate, Route, Routes } from 'react-router-dom'
import Home from '../pages/home/Home'
import History from '../pages/history/History'
import About from '../pages/about/About'

export default function Router() {
  return (
    <Routes>
      <Route path='/' element={<Navigate to='/home' />} />
      <Route path='/home' element={<Home />} />
      <Route path='/history' element={<History />} />
      <Route path='/about' element={<About />} />
    </Routes>
  )
}