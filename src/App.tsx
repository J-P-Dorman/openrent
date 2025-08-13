import { useEffect, useState } from "react";
import "./App.scss";
import LogoFull from './assets/logo-full.svg';
import LogoHouse from "./assets/logo-house.svg";
import LogoSpinner from "./assets/logo-spinner.svg";
import Heart from "./assets/heart.svg";
import Slide1 from './assets/slides/slide-1.jpg';
import Slide2 from './assets/slides/slide-2.jpg';
import Slide3 from './assets/slides/slide-3.jpg';

const images = [
  Slide1,
  Slide2,
  Slide3,
  Slide1,
  Slide2,
  Slide3
];

const App = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(images.length - 1);
  const [logoDegrees, setLogoDegrees] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPrevSlide((prev) => prev + 1 < images.length -1 ? prev + 1 : 0);
      setActiveSlide((prev) => prev + 1 < images.length -1 ? prev + 1 : 0);
      setLogoDegrees((prev) => prev + 180);
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <header className="solid">
        <div id="header-left">
          <img src={LogoFull} />
        </div>

        <div id="header-right">
          <div className="header-section">About</div>
          <div className="header-section">Pricing & Services</div>
          <div className="header-section">
            <button className="btn-success">Add Listing</button>
          </div>
          <div className="header-section">Sign In</div>
        </div>
      </header>

      <section id="hero">
        <div id="hero-left">

          <div id="logo-background">
            <div id="logo-background-main">
      
            </div>
            <div id="logo-background-triangle"></div>
          </div>
          <div id="logo-wrapper">
                <div id="logo-size-fix">
                  <img id="logo-house" src={LogoHouse} />
                  <img id="logo-arrows" style={{transform: `rotate(${logoDegrees}deg)`}} src={LogoSpinner} />
                </div>
              </div>
              <div id="hero-title-container">
                <div id="hero-title-wrapper">
                <div id="hero-title">Renting the way it should be</div>
                <div id="hero-subtitle">The destination for finding, advertising, and managing rental property</div>
                </div>
              </div>
        </div>

        <div id="hero-right">
          <div id="slideshow-container">
            <div id="slideshow-track">
              {images.map((image, i) => (
                <div id={`slide-${i}`} className={`slide ${i === activeSlide ? 'active' : ''} ${i === prevSlide ? 'prev' : ''}`} >
                  <img src={image} />
                </div>
                
              ))}
            </div>
          </div>

          <div id="message-box-container">
            <div id="message-box-body">
              <div id="message-box-header" className="text-faded">
                I am a...
              </div>
              <div id="message-box-buttons">
                <button
                  className="btn-primary"
                  onClick={() => {
                    console.log("Good for you");
                  }}
                >
                  Tenant
                </button>
                <button
                  className="btn-primary"
                  onClick={() => {
                    console.log("Good for you");
                  }}
                >
                  Landlord
                </button>
              </div>
              <div id="message-box-footer">
                <span className="text-faded">7.8 million people like you</span>
                <img id="heart" src={Heart} />
                <span className="text-faded">OpenRent</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div id="further-content">
            Out of time, further page content goes here...
        </div>
      </section>
    </>
  );
}

export default App;
