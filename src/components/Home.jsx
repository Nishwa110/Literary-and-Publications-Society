import leftHalf from '../assets/logo-left.png?inline'
import rightHalf from '../assets/logo-right.png?inline'
import './Home.css'

function Home() {
  return (
    <main id="home" className="hero">
      <div className="split-logo" role="img" aria-label="LPS logo, Resurrecting Literature">
        <img src={leftHalf} alt="" className="half left-half" />
        <img src={rightHalf} alt="" className="half right-half" />
      </div>
    </main>
  )
}

export default Home
