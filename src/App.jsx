import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import HowItWorks from './pages/HowItWorks'
import Apply from './pages/Apply'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="apply" element={<Apply />} />
      </Route>
    </Routes>
  )
}
