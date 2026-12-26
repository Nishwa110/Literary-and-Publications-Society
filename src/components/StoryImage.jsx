import { useEffect, useRef, useState } from 'react'
import picture from '../assets/story.svg?inline'

function StoryImage() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  // start the animation only when the picture is scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="story-picture">
      <img src={picture} alt="Books, a quill and an ink pot" className={visible ? 'show' : ''} />
      <p className="caption">Areeb Khan, founder of LPS</p>
    </div>
  )
}

export default StoryImage
