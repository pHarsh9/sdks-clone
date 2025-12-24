import { FaPhone, FaFacebook, FaInstagram } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { IoMdMail } from 'react-icons/io'
import logo from '../assets/logo.png'

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg fixed-top bg-body-tertiary">
            <div className="container-fluid mt-0 navbar-top">
                <div className="container navbar-top-main">
                    <div className="contact-info">
                        <span><FaPhone/> Tel: +91 9876543210</span> <span><IoMdMail/> info@savlisamaj.com</span><span><FaLocationDot/> Savli, Vadodara, Gujarat</span>
                    </div>
                    <div className="social-icons">
                        <span><FaFacebook/></span>
                        <span><FaInstagram/></span>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="container-fluid navbar-bottom">
                    <div>
                        <a className="navbar-brand logo py-5" href="/">
                            <img src={logo} width={100} alt="" />
                            <span className='logo-text'>સાવલી દશા ખડાયતા સમાજ</span>
                        </a>
                    </div>
                    <div>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNavDropdown">
                            <ul className="navbar-nav nav-right-text">
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        About us
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li><a className="dropdown-item" href="/about-us">About us</a></li>
                                        <li><a className="dropdown-item" href="/">Core Committee</a></li>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/">Members</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/">Events</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">News</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">Gallery</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">Contact us</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">Login</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
