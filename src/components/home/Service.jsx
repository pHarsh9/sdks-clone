import { FaClock } from "react-icons/fa"
import { FaUsers } from "react-icons/fa6"
import { SiTicktick } from 'react-icons/si'

const Service = () => {
  return (
    <div>
      <div className="abt-bottom ">
                <div className="counter-container">
                    <div className="counter-card">
                        <div className="vmg-card">
                            <FaClock className="counter-icon"/>
                            <h2>32+</h2>
                            <p>Years of Service</p>
                        </div>
                    </div>
                    <div className="counter-card">
                        <div className="vmg-card">
                            <FaUsers className="counter-icon"/>
                            <h2>1000+</h2>
                            <p>Active Members</p>
                        </div>
                    </div>
                    <div className="counter-card">
                        <div className="vmg-card">
                            <SiTicktick className="counter-icon"/>
                            <h2>20+</h2>
                            <p>Events Hosted</p>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default Service
