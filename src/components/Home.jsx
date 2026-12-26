import leftHalf from '../assets/logo-left.png?inline'
import rightHalf from '../assets/logo-right.png?inline'
import decorLeft from '../assets/decor-left.svg?inline'
import decorRight from '../assets/decor-right.svg?inline'
import StoryImage from './StoryImage.jsx'
import './Home.css'

function Home() {
  return (
    <main id="home">
      <div className="hero">
        <img src={decorLeft} alt="" className="decor decor-left" />
        <img src={decorRight} alt="" className="decor decor-right" />

        <div className="split-logo" role="img" aria-label="LPS logo, Resurrecting Literature">
          <img src={leftHalf} alt="" className="half left-half" />
          <img src={rightHalf} alt="" className="half right-half" />
        </div>
      </div>

      <section className="about">
        <h2>What is LPS?</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum sed.
        </p>
      </section>

      <div className="story-row">
        <section className="about">
          <h2>Our Story</h2>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet consectetur adipisci velit sed quia.
          </p>
        </section>

        <StoryImage />
      </div>
    </main>
  )
}

export default Home
