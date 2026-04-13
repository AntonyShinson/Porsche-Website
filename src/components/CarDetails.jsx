import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const imageReveal = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut", delay: 0.1 },
  },
};

export default function CarDetails() {
  return (
    <div className="car-details-container">

      {/* Row 1 → Image Left | Text Right */}
      <motion.section
        className="car-details-section"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4, margin: "-80px" }}
        variants={reveal}
      >
        <motion.img
          src="/images/porsche-headlight.jpg"
          alt="Porsche 911 LED headlight"
          className="car-details-img"
          variants={imageReveal}
          whileHover={{ scale: 1.02 }}
        />
        <motion.div className="car-details-text" variants={reveal}>
          <h3>Primary Features</h3>
          <ul>
            <li>19-inch wheels</li>
            <li>LED headlights</li>
            <li>Rain-sensing wipers</li>
            <li>Push-button start</li>
            <li>Forward collision warning</li>
            <li>Lane departure warning</li>
            <li>Front & rear parking sensors</li>
          </ul>
        </motion.div>
      </motion.section>

      {/* Row 2 → Text Left | Image Right */}
      <motion.section
        className="car-details-section"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4, margin: "-80px" }}
        variants={reveal}
      >
        <motion.div className="car-details-text" variants={reveal}>
          <h3>Technical Specifications</h3>
          <ul>
            <li><b>Transmission:</b> 7-Speed Automatic</li>
            <li><b>Engine:</b> 4.0L I4 24V DOHC</li>
            <li><b>Drivetrain:</b> AWD</li>
            <li><b>Power:</b> 502 hp</li>
            <li><b>Consumption:</b> 27–28 mpg</li>
          </ul>
        </motion.div>
        <motion.img
          src="/images/porsche-rear.jpg"
          alt="Porsche 911 rear view"
          className="car-details-img"
          variants={imageReveal}
          whileHover={{ scale: 1.02 }}
        />
      </motion.section>

      {/* Row 3 → Image Left | Text Right */}
      <motion.section
        className="car-details-section"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4, margin: "-80px" }}
        variants={reveal}
      >
        <motion.img
          src="/images/porsche-back.jpg"
          alt="Porsche 911 rear three-quarter"
          className="car-details-img"
          variants={imageReveal}
          whileHover={{ scale: 1.02 }}
        />
        <motion.div className="car-details-text" variants={reveal}>
          <h3>Additional Features</h3>
          <ul>
            <li>Keyless access</li>
            <li>Power moonroof</li>
            <li>Heated front seats</li>
            <li>Heated steering wheel</li>
            <li>Wireless device charging</li>
            <li>Harman Kardon stereo</li>
          </ul>
        </motion.div>
      </motion.section>

      {/* Row 4 → Text Left | Image Right */}
      <motion.section
        className="car-details-section"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4, margin: "-80px" }}
        variants={reveal}
      >
        <motion.div className="car-details-text" variants={reveal}>
          <h3>Interior & Exterior</h3>
          <ul>
            <li><b>Body type:</b> Coupe</li>
            <li><b>Fuel type:</b> Gasoline</li>
            <li><b>Exterior color:</b> Black</li>
            <li><b>Interior color:</b> Black</li>
            <li><b>Seats:</b> 2</li>
          </ul>
        </motion.div>
        <motion.img
          src="/images/porsche-front.jpg"
          alt="Porsche 911 front quarter"
          className="car-details-img"
          variants={imageReveal}
          whileHover={{ scale: 1.02 }}
        />
      </motion.section>
    </div>
  );
}
