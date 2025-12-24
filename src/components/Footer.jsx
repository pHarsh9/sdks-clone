import { FaFacebook, FaInstagram } from "react-icons/fa"
import logo from '../assets/logo.png'
const Footer = () => {
    return (
        <div className='footer'>
            <div className="container footer-main">
                <div className="footer-row">
                    <div className="col-lg-4 col-md-6">
                        <div className="logo-footer">
                            <div className="logo-text">
                                <img height={48} width={100} src={logo} alt="" />
                                <h4 className='font-orange'>સાવલી દશા ખડાયતા સમાજ</h4>
                            </div>
                        </div>
                        <p>We strive to bring together our community and foster growth through educational, cultural, and social initiatives.</p>
                        <div className='footer-icons'>
                            <a href="/"><FaFacebook fill="#e48133" /></a>
                            <a href="/"><FaInstagram fill="#e48133" /></a>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-3">
                        <h5 className='font-orange footer-heading'>Useful Links</h5>
                        <ul><div className="row">
                            <div className="col-md-6">
                                <li>About us</li>
                                <li>Members</li>
                                <li>Events</li>
                            </div>
                            <div className="col-md-6">
                                <li>News</li>
                                <li>Gallery</li>
                                <li>Contact us</li>
                            </div>
                        </div>
                        </ul>
                    </div>
                    <div className="col-lg-4 col-md-3">
                        <h5 className='font-orange footer-heading'>Contact Info</h5>
                        <p className='footer-contact'>Email: info@savlisamaj.com</p>
                        <p className='footer-contact'>Phone: +91 9876543210</p>
                        <p className='footer-contact'>Address: Savli, Vadodara, Gujarat, India</p>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container custom-footer">
                    <p style={{ color: "#fff" }}>&copy; 2025 Savli Samaj. All rights reserved.</p>
                    <h6>Design By : <a className='footer-link' href="https://www.barodaweb.com/" target='blank'>BarodaWeb | The E-catalogue Designer.</a></h6>
                </div>
            </div>
        </div>
    )
}

export default Footer
