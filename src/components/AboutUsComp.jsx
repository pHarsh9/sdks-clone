import handshake from '../assets/handshake.jpg'
import { useNavigate } from 'react-router-dom'

const AboutUs = ({ currentPage }) => {
    const navigate = useNavigate()
    return (
        <div className=''>
            <div className='aboutus container'>
                <div className='col-lg-6 col-md-12'>
                    <h4 style={{ color: "#888" }}>ABOUT US</h4>
                    <div className="underline"></div>
                    <div>
                        <h2>WELCOME TO <span className='font-orange'>SAVLI DASHA KHADAYATA SAMAJ</span>, A COMMUNITY DEDICATED TO UNITY AND DEVELOPMENT.</h2>
                        <p style={{ color: "#555" }}>Established in 1992 in Vadodara, Gujarat,<span className='fw-bold'> Savli Dasha Khadayata Samaj</span> serves as a unifying platform for its members. Under the leadership of <span className='fw-bold'>President Vipul K. Shah</span>, the organization has embraced technology by launching a website and social media channels to foster unity and facilitate the exchange of ideas among members.</p>
                        <p style={{ color: "#555" }}>Secretary Bhavesh P. Shah supports this vision, actively contributing to the community’s development and embracing new initiatives for the betterment of the Samaj.</p>
                    </div>
                </div>
                <div className='col-lg-6 col-md-12'>
                    <div>
                        <img src={handshake} className='aboutus-img' alt="" />
                    </div>
                </div>
                <div className="row">
                    {
                        currentPage === "home" &&
                        <div className="col-lg-12">
                            <button className='knowmore text-light' onClick={() => navigate('/about-us')}>
                                Know More
                            </button>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}

export default AboutUs
