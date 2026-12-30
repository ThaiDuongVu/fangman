import * as motion from "motion/react-client";
import Title from "./title";

const Header = () => {

  return (
    <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="text-center">
      <Title />
      <p>A hangman game for Veterinary Technicians</p>
    </motion.div>
  )
}

export default Header;