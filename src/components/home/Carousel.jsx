import caro1 from '../../assets/caro1.png'
import caro2 from '../../assets/caro2.png'

const Carousel = () => {
    return (
        <section className='carousel-sec'>
            <div id="carouselExampleAutoplaying" className="carousel slide pt-5" data-bs-ride="carousel">
                <div class="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1" aria-label="Slide 2"></button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={caro1} className="d-block w-100 caro-img" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src={caro2} className="d-block w-100 caro-img" alt="..." />
                        <div className="banneroverlay">
                            <div>
                                <p style={{ fontSize: 30, color: "#ff9900" }}>સાવલી દશા ખડાયતા સમાજ</p>
                                <p style={{ fontSize: 30 }}> વડોદરામાં આપણું સ્વાગત છે.</p>
                                <p>વડોદરામાં સ્થાયી સાવલી દશા ખડાયતા સમાજના સભ્યો માટે 1992 થી આ સમાજની સ્થાપના આપણા વડીલોએ કરેલી છે.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Carousel
