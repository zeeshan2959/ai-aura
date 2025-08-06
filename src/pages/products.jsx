import Header from '../components/header/header'
import CTASection from '../components/cta-section/cta-section'
import Footer from '../components/footer/footer'
import { HeadingWithDescription } from '../components/common/heading-with-description'
import { ContactForm } from '../components/contact-form/conatct-form'

export const Products = () => {
  return (
    <div className='bg-[#000f2c]'>
      <Header />
      <HeadingWithDescription containerClass="py-10" headingOne="Our" headingTow="Products" description="Products page is in progress, comming soon..."/>
      <CTASection />
      <Footer />
    </div>
  )
}
