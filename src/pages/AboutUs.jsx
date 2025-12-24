import Navbar from "../components/Navbar"
import AboutUsComp from "../components/AboutUsComp"
import Footer from "../components/Footer"
import Breadcrumb from "../components/aboutus/Breadcrumb"
import SavliAbout from "../components/aboutus/SavliAbout"

const AboutUs = () => {
  return (
    <div>
      <Navbar />
      <Breadcrumb />
      <SavliAbout />
      <AboutUsComp />
      <Footer />
    </div>
  )
}

export default AboutUs
