import Link from "next/link";
import * as motion from "motion/react-client";

const Header = () => {

  return (
    <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="text-center">
      <Link href="/">
        <div className="d-flex align-items-center justify-content-center gap-2">
          <h1 className="fs-4xl">Fangman</h1>
          <motion.img
            src="/icon.png"
            alt="icon"
            id="icon"
            loading="eager"
            width={0} height={0} sizes="100vh"
            style={{ width: "auto", height: "4vh" }}
          />
        </div>
      </Link>
      <p>A hangman game for Veterinary Technicians</p>
    </motion.div>
  )
}

export default Header;