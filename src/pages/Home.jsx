import FAQ from '../components/landing/FAQ'
import FlyingPartners from '../components/landing/FlyingPartners'
import Footer from '../components/landing/Footer'
import HeroSection from '../components/landing/HeroSection'
import PopularDestinations from '../components/landing/PopularDestinations'
import Promotions from '../components/landing/Promotions'
import WhyAirGlobe from '../components/landing/WhyAirGlobe'

export default function Home({ setScreen, setSearchCriteria }) {
  return (
    <>
      <HeroSection setScreen={setScreen} setSearchCriteria={setSearchCriteria} />
      <Promotions />
      <PopularDestinations setScreen={setScreen} />
      <FlyingPartners />
      <WhyAirGlobe />
      <FAQ />
      <Footer />
    </>
  )
}
