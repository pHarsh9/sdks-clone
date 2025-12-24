import Navbar from '../components/Navbar'
import Carousel from '../components/home/Carousel'
import AboutUsComp from '../components/AboutUsComp'
import ContactUs from '../components/ContactUs'
import Footer from '../components/Footer'
import Gallery from '../components/Gallery'
import Vmg from '../components/home/Vmg'
import Service from '../components/home/Service'

const Home = () => {

  return (
    <div>
        <Navbar />
        <Carousel />
        <AboutUsComp currentPage={"home"} />
        <Vmg />
        <Service />
        <Gallery />
        <ContactUs />
        <Footer />
    </div>
  )
}

export default Home
