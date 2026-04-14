import { Routes, Route, Navigate } from 'react-router-dom'
import NotFound from '../not-found/NotFound'
import Home from '../home/Home'
import History from '../history/History'
import About from '../about/About'

export default function Main() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/home" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}