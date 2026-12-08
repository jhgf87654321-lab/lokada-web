import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Design from './pages/Design'
import Home from './pages/Home'
import { Contact, Legal, Privacy } from './pages/Legal'
import Product from './pages/Product'
import Robot from './pages/Robot'
import Services from './pages/Services'
import Workwear from './pages/Workwear'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="workwear" element={<Workwear />} />
          <Route path="workwear/:id" element={<Product />} />
          <Route path="robot" element={<Robot />} />
          <Route path="about" element={<About />} />
          <Route path="design" element={<Design />} />
          <Route path="legal" element={<Legal />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
