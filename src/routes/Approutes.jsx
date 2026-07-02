import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout.jsx'

import About from '../pages/About.jsx'
import Donation from '../pages/Donation.jsx'
import HomePage from '../pages/HomePage.jsx'
import Pelestari from '../pages/Pelestari.jsx'
import Pemberdayaan from '../pages/Pemberdayaan.jsx'


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<About />} />
        <Route path="donation" element={<Donation />} />
        <Route path="pelestari" element={<Pelestari />} />
        <Route path="pemberdayaan" element={<Pemberdayaan />} />
      </Route>
    </Routes>
  )
}