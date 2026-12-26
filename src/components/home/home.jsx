import PixelWave from '../pixel-wave/pixel-wave'
import './home.css'

function Home() {
  return (
    <section id="home" className="home">
      <PixelWave intensity={0.42} opacity={0.6} />
    </section>
  )
}

export default Home
