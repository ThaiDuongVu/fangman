import Link from "next/link";
import * as motion from "motion/react-client";

const Header = () => {

  return (
    <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="text-center">
      <Link href="/"><h1 className="fs-4xl">Fangman</h1></Link>
      <p>A hangman game for Veterinary Technicians</p>
    </motion.div>
  )
}

export default Header;