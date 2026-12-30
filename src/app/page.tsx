"use client";
import * as motion from "motion/react-client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/header";

const Home = () => {
  // Handle hangman display animation
  const [currentHangman, setCurrentHangman] = useState(0);
  const hangmanAnimationDelay = 250;
  useEffect(() => {
    setTimeout(() => {
      setCurrentHangman(currentHangman >= 7 ? 0 : currentHangman + 1);
    }, hangmanAnimationDelay);
  }, [currentHangman]);

  return (
    // <AnimateView>
      <motion.div className="container">
        <br />
        <Header />
        <hr />
        {/* Home page body */}
        <div className="text-center">
          <motion.img
            src={`/states/hangman${currentHangman}.png`}
            alt="hangman display"
            id="hangman-home-display"
            loading="eager"
            width={0} height={0} sizes="100vh"
            style={{ width: "auto", height: "15vh" }}
          />
          <br />
          <Link href={"/game"} >
            <motion.button whileHover={{ scale: 1.25 }} whileTap={{ scale: 1.25 }}
              className="btn-solid theme-info m-4">
              Play <i className="bi bi-arrow-right-circle"></i>
            </motion.button>
          </Link>
        </div>
      </motion.div>
    // </AnimateView>
  );
}

export default Home;