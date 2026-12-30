import * as motion from "motion/react-client";
import { useState } from "react";
import { useAnimate } from "motion/react";

interface LetterButtonProps {
  letter: string;
  word: string;
  guessedList: string[];
  guessFunction: (letter: string) => void,
  transition: number
}

const LetterButton = ({ letter, word, guessedList, guessFunction, transition }: LetterButtonProps) => {
  const buttonDisabled = () => guessedList.includes(letter);
  const [currentTheme, setCurrentTheme] = useState("theme-info");
  const [btnScope, btnAnimate] = useAnimate();

  return (
    <motion.button ref={btnScope}
      initial={{ scale: 0 }}
      animate={{ scale: 1, transition: { duration: transition } }}
      whileHover={{ scale: 1.25 }}
      whileTap={{ scale: 1.25 }}
      type="button"
      className={`m-1 ${buttonDisabled() ? "btn-subtle" : "btn-solid"} ${currentTheme}`}
      onClick={async () => {
        if (word.includes(letter)) {
          setCurrentTheme("theme-success")
          // Correct letter animation
          await btnAnimate(
            btnScope.current,
            { y: [0, -10, 0] },
            { duration: 0.25, ease: "easeInOut" }
          );
        } else {
          setCurrentTheme("theme-danger");
          // Incorrect letter animation
          await btnAnimate(
            btnScope.current,
            { rotate: [5, -5, 5, -5, 0] },
            { duration: 0.25, ease: "easeInOut" }
          );
        }
        guessFunction(letter);
      }}
      disabled={buttonDisabled()}>
      <strong>{letter.toUpperCase()}</strong>
    </motion.button>
  )
}

export default LetterButton;