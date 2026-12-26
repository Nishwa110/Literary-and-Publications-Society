import leftHalf from '../assets/logo-left.png?inline'
import rightHalf from '../assets/logo-right.png?inline'
import decorLeft from '../assets/decor-left.svg?inline'
import decorRight from '../assets/decor-right.svg?inline'
import './Home.css'

function Home() {
  return (
    <main id="home" className="hero">
      <img src={decorLeft} alt="" className="decor decor-left" />
      <img src={decorRight} alt="" className="decor decor-right" />

      <div className="split-logo" role="img" aria-label="LPS logo, Resurrecting Literature">
        <img src={leftHalf} alt="" className="half left-half" />
        <img src={rightHalf} alt="" className="half right-half" />
      </div>
    </main>
  )
}

export default Home
