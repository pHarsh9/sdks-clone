import { FaEye, FaFlag } from "react-icons/fa"
import { FiTarget } from 'react-icons/fi'

const Vmg = () => {
    return (
        <div>
            <div className="container">
                <div className='vmg'>
                    <div className='col-lg-4 col-md-4 cards'>
                        <div className="card">
                            <div className="vmg-card vmg-card-height">
                                <div className="icon">
                                    <FaEye fill="#e48133" />
                                </div>
                                <div className="card-body">
                                    <h5 className="card-title">Vision</h5>
                                    <p className="card-text">To create a platform that fosters unity, harmony, and collaboration among members, leveraging technology to strengthen community bonds.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-4 col-md-4 cards'>
                        <div className="card" >
                            <div className="vmg-card vmg-card-height">
                                <div className="icon">
                                    <FaFlag fill="#e48133" />
                                </div>
                                <div className="card-body">
                                    <h5 className="card-title">Mission</h5>
                                    <p className="card-text">To provide resources and initiatives that support the personal and professional growth of our members, embracing new technologies and ideas.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-4 col-md-4 cards'>
                        <div className="card">
                            <div className="vmg-card vmg-card-height">
                                <div className="icon">
                                    <FiTarget color="#e48133" />
                                </div>
                                <div className="card-body">
                                    <h5 className="card-title">Goal</h5>
                                    <p className="card-text">To establish a connected community where members can share thoughts, ideas, and information promptly, fostering creativity and proactive engagement.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Vmg
