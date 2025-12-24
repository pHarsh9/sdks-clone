const ContactUs = () => {
    return (
        <div className='contact'>
            <div className="container">
                <h2 className='fw-bold'><span className='font-orange'>CONTACT </span>US</h2>
                <div className="underline"></div>
                <div className="row">
                    <div className="col-md-5">
                        <div className="map">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7383.253735365449!2d73.172473!3d22.29212!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc6049d634a71%3A0x7d0560d51d647146!2sKshitij%20Aura!5e0!3m2!1sen!2sin!4v1766477291015!5m2!1sen!2sin" width="100%" height="400" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>
                    </div>
                    <div className="col-md-7">
                        <div>
                            <h3>Send Us a Message</h3>
                            <div className="underline"></div>
                            <form action="">
                                <div className="row">
                                    <div className='col-md-6'>
                                        <input className="inputs" type="text" placeholder='Enter Name*' />
                                    </div>
                                    <div className='col-md-6'>
                                        <input className="inputs" type="text" placeholder='Enter Email*' />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className='col-md-6'>
                                        <input className="inputs" type="text" placeholder='Enter Subject*' />
                                    </div>
                                    <div className='col-md-6'>
                                        <input className="inputs" type="text" placeholder='Enter Phone' />
                                    </div>
                                </div>
                                <div className='col-md-12'>
                                    <textarea rows={4} className="inputs" type="text" placeholder='Enter Message' />
                                </div>
                                <div className="contact-buttons">
                                    <button className='submit'>SUBMIT</button>
                                    <button className='reset'>RESET</button>
                                </div>
                            </form>
                        </div>
                    </div>



                </div>
            </div>
        </div>
    )
}
export default ContactUs
