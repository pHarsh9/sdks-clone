import multicaro1 from '../assets/multicaro1.jpg'
import multicaro2 from '../assets/multicaro2.jpg'
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";

const Gallery = () => {
  return (
    <section className='custom-gallery-section'>
      <div className='container'>
        <h2>OUR <span className='font-orange'>GALLERY</span></h2>
        <div className="underline">
        </div>
        <div id="multiImageCarousel" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#multiImageCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#multiImageCarousel" data-bs-slide-to="1"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="row">
                <div className="col-md-4">
                  <img src={multicaro1} className="d-block w-100" alt="Image 1" />
                </div>
                <div className="col-md-4">
                  <img src={multicaro2} className="d-block w-100" alt="Image 2" />
                </div>
                <div className="col-md-4">
                  <img src={multicaro1} className="d-block w-100" alt="Image 3" />
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="row">
                <div className="col-md-4">
                  <img src={multicaro2} className="d-block w-100" alt="Image 4" />
                </div>
                <div className="col-md-4">
                  <img src={multicaro1} className="d-block w-100" alt="Image 5" />
                </div>
                <div className="col-md-4">
                  <img src={multicaro2} className="d-block w-100" alt="Image 6" />
                </div>
              </div>
            </div>
          </div>
          <div className="buttons">
            <div className='arrow'>
              <button className="slick" type="button" data-bs-target="#multiImageCarousel" data-bs-slide="prev">
                <span><MdKeyboardArrowLeft size={25} /></span>
              </button>
              <button className="slick" type="button" data-bs-target="#multiImageCarousel" data-bs-slide="next">
                <span><MdKeyboardArrowRight size={25} /></span>
              </button>
            </div>
            <div>
              <button className='vm-btn'>View More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery
