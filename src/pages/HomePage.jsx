import React from 'react'
import Hero from '../components/home/Hero'
import LuxuryFeatures from '../components/home/LuxuryFeatures'
import LuxuryCollection from '../components/home/LuxuryCollection'
import BusinessesInitiatives from '../components/home/BusinessesInitiatives'
import WhyWeLead from '../components/home/WhyWeLead'

const HomePage = () => {
  return (
    <div>
      <Hero/>
      <LuxuryFeatures/>
      <LuxuryCollection/>
      <BusinessesInitiatives/>
      <WhyWeLead/>
    </div>
  )
}

export default HomePage
