import React from 'react'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Navbar from './components/global/Navbar'
import HomePage from './pages/HomePage'
import Footer from './components/global/Footer'
import CompanyOverview from './pages/CompanyOverview'
import OurLegacy from './pages/OurLegacy'
import Leadership from './pages/Leadership'
import ResidentialProperties from './pages/ResidentialProperties'
import CommercialProperties from './pages/CommercialProperties'
import OngoingProjects from './pages/OngoingProjects'
import CompletedProperties from './pages/CompletedProperties'
import LandownersPage from './pages/LandownersPage'
import BusinessesPage from './pages/BusinessesPage'
import ConstructionStatus from './pages/ConstructionStatus'
import NRBPage from './pages/NRBPage'
import ContactPage from './pages/ContactPage'
const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path ="/" element = {<HomePage/>}/>
        <Route path ="/about" element = {<CompanyOverview/>}/>
        <Route path ="/legacy" element = {<OurLegacy/>}/>
        <Route path ="/leadership" element = {<Leadership/>}/>
        <Route path ="/residential" element = {<ResidentialProperties/>}/>
        <Route path ="/commercial" element = {<CommercialProperties/>}/>
        <Route path ="/projects" element = {<OngoingProjects/>}/>
        <Route path ="/completed" element = {<CompletedProperties/>}/>
        <Route path ="/landowners" element = {<LandownersPage/>}/>
        <Route path ="/businesses" element = {<BusinessesPage/>}/>
        <Route path ="/construction-status" element = {<ConstructionStatus/>}/>
        <Route path ="/nrb" element = {<NRBPage/>}/>
        <Route path ="/contact" element = {<ContactPage/>}/>
      </Routes>
      
     
      <Footer/>
    </BrowserRouter>
  )
}

export default App
