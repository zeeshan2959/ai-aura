import Header from '../components/header/header'
import { AuraCore } from '../components/aura-core/aura-core'
import CTASection from '../components/cta-section/cta-section'
import Footer from '../components/footer/footer'
import { WhatIsAiAura } from '../components/what-is-aiaura/what-is-aiaura'

export const AboutUs = () => {
  return (
    <div className='bg-[#000f2c]'>
      <Header />
      <WhatIsAiAura />
      <AuraCore  withoutHeading={true}/>
      <CTASection />
      <Footer />
    </div>
  )
}
