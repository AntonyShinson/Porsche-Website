import { motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ParallaxSection from './components/Parallax.jsx'
import TransparentBox from './components/TransparentBox.jsx'
import Footer from './components/Footer.jsx'
import ParallaxCard from './components/ParallaxCard.jsx'
import SideBoxes from './components/BlurrredContent.jsx'
import CarDetails from './components/CarDetails.jsx'
import BlurredContent from './components/BlurrredContent.jsx'
import Spec from './components/Spec.jsx'
import Gallery from './components/Gallery.jsx'
import SplitScroll from './components/SplitScroll.jsx'
import Grid from './components/Grid.jsx'
import Legacy from './components/Legacy.jsx'

const SectionTitle = ({ eyebrow, title, kicker }) => (
  <div className="max-w-3xl mb-10">
    <div className="text-accent text-xs uppercase tracking-[0.25em]">{eyebrow}</div>
    <h2 className="font-display text-3xl md:text-5xl font-extrabold mt-2">{title}</h2>
    {kicker && <p className="text-white/70 mt-4">{kicker}</p>}
  </div>
)

export default function App() {
  return (
    <div className="w-screen min-h-screen">
      <Navbar />
      <Hero />
      <Legacy/>
      <CarDetails/>

      <Grid/>
      

      <SplitScroll/>
      
      <Gallery/>
      <Spec/>
      <BlurredContent/>
      

    

      


      {/*
      <ParallaxSection
        id="design"
        strength={120}
        className="py-24 md:py-32"
        bg={<div className="h-full w-full bg-[radial-gradient(600px_300px_at_20%_0%,rgba(225,6,0,0.12),transparent),radial-gradient(800px_350px_at_90%_10%,rgba(255,255,255,0.06),transparent)]" />}
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Design"
            title="A silhouette that speaks in whispers."
            kicker="Minimal, purposeful, and aerodynamically honed. The Black Label concept strips away the noise to reveal pure performance lines."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <TransparentBox title="Proportions" delay={0.05}>
              The long hood, pronounced shoulders, and a tapered cabin create an unmistakable sports-car stance.
            </TransparentBox>
            <TransparentBox title="Materials" delay={0.1}>
              Satin carbon, bead-blasted aluminum, and deep black ceramics define a tactile, modern palette.
            </TransparentBox>
            <TransparentBox title="Lighting" delay={0.15}>
              A single light blade front and rear; a quiet signature that turns heads without raising its voice.
            </TransparentBox>
          </div>
        </div>
      </ParallaxSection>

      
      <section id="performance" className="relative py-24 md:py-32 bg-gradient-to-b from-black via-onyx to-black">
        <div className="absolute inset-0 bg-grid opacity-[0.04] bg-[length:36px_36px]" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <SectionTitle
            eyebrow="Performance"
            title="Precision engineered. Emotion delivered."
            kicker="Instant torque, relentless grip, and control systems tuned for human intuition."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <TransparentBox title="0–100 km/h">
              <div className="text-5xl md:text-6xl font-extrabold my-2">2.9s</div>
              Launch control, smart torque vectoring, and sticky Michelin development tires.
            </TransparentBox>
            <TransparentBox title="Braking">
              <div className="text-5xl md:text-6xl font-extrabold my-2">34 m</div>
              Carbon-ceramic rotors with red six-piston calipers, fade-free over repeated hot laps.
            </TransparentBox>
            <TransparentBox title="Aero Efficiency">
              Active flaps, a deployable rear wing, and a fully sealed underbody reduce drag when you want it—
              and add downforce when you need it.
            </TransparentBox>
            <TransparentBox title="Chassis">
              An aluminum spaceframe paired with adaptive dampers and a rear-steer system for razor turn-in.
            </TransparentBox>
          </div>
        </div>
      </section>

      {/* Craft Section with Parallax accent */}


      <ParallaxSection
        id="craft"
        strength={140}
        className="py-24 md:py-32"
        bg={<div className="h-full w-full bg-[radial-gradient(800px_400px_at_10%_20%,rgba(255,255,255,0.08),transparent),radial-gradient(600px_300px_at_80%_10%,rgba(225,6,0,0.12),transparent)]" />}
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Craft"
            title="Inside, silence. Underneath, thunder."
            kicker="Driver-first ergonomics, quiet luxury materials, and a command center for the senses."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <TransparentBox title="Cabin" delay={0.05}>
              Black-anodized controls with milled knurling. Haptic feedback where it matters, silence where it doesn’t.
            </TransparentBox>
            <TransparentBox title="Seating" delay={0.1}>
              Lightweight monoform buckets with breathable Alcantara and micro-perforated ventilation channels.
            </TransparentBox>
            <TransparentBox title="Soundstage" delay={0.15}>
              An adaptive acoustic profile that keeps the cabin composed while letting the engine sing on demand.
            </TransparentBox>
          </div>
        </div>
      </ParallaxSection>

     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black to-neutral-900 p-10">
  <div className="grid gap-10 md:grid-cols-3">
    <ParallaxCard
      image="https://source.unsplash.com/600x400/?porsche,911"
      title="Porsche 911 Turbo"
      description="Unleash performance with the legendary 911 Turbo, engineered for precision."
      delay={0.1}
    />
    <ParallaxCard
      image="https://source.unsplash.com/600x400/?porsche,interior"
      title="Luxury Interior"
      description="Step inside a cabin designed with timeless elegance and modern tech."
      delay={0.3}
    />
    <ParallaxCard
      image="https://source.unsplash.com/600x400/?porsche,gt3"
      title="Porsche GT3 RS"
      description="Track-focused design with unparalleled aerodynamics and raw power."
      delay={0.5}
    />
  </div>
</div>




      {/* Innovation Section */}
      <section id="innovation" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            eyebrow="Innovation"
            title="A digital chassis for analog souls."
            kicker="Software-defined dynamics with over-the-air finesse. The machine learns, you just drive."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {['Drive Modes', 'Torque Vectoring', 'Thermal Core', 'Over-the-Air', 'Track Coach', 'Night Vision', 'Adaptive Aero', 'Active Ride'].map((item, i) => (
              <TransparentBox key={item} title={item} delay={0.05 * (i % 4)}>
                This is concept content describing {item.toLowerCase()} with clarity and precision.
              </TransparentBox>
            ))}
          </div>
        </div>
      </section>

      {/* Build Section with big CTA */}
      <ParallaxSection
        id="build"
        strength={160}
        className="py-28 md:py-40"
        bg={<div className="h-full w-full bg-[radial-gradient(900px_500px_at_50%_0%,rgba(225,6,0,0.18),transparent)]" />}
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-extrabold"
          >
            Build your Black Label concept
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/70 mt-4 max-w-2xl mx-auto"
          >
            Choose finishes, add performance packs, and craft a silhouette that’s unmistakably yours.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <a href="#top" className="px-8 py-3 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-silver transition">Start</a>
            <a href="#innovation" className="px-8 py-3 rounded-full border border-white/40 hover:border-white transition">See Features</a>
          </motion.div>
        </div>
      </ParallaxSection>

      <Footer />
    </div>
  )
}
