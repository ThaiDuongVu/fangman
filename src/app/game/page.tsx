"use client";
import * as motion from "motion/react-client";
import { useAnimate } from "motion/react";
import Link from "next/link";
import Header from "@/components/header";
import LetterButton from "@/components/letter-button";
import { useCallback, useEffect, useState } from "react";
import { charIndicesInString, clamp, strReplaceAt, uniqueCharsInString } from "../helper";

const MIN_HANGMAN_STATE = 0;
const MAX_HANGMAN_STATE = 7;
const WIN_LOSS_DELAY = 500;

interface WordData {
  word: string;
  hint: string;
  img: string;
  explain: string;
}

const Game = () => {
  //#region Hooks

  // Game state
  const [gameState, setGameState] = useState("in-game");
  const [hangmanState, setHangmanState] = useState(MIN_HANGMAN_STATE);
  const [hangmanImg, setHangmanImg] = useState(`/states/hangman${hangmanState}.png`);
  // Word data
  const [wordData, setWordData] = useState<WordData>({
    word: "", hint: "", img: "", explain: "",
  });
  const [wordLetters, setWordLetters] = useState<string[]>([]);
  // Current guess
  const [currentGuess, setCurrentGuess] = useState("");
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [correctGuessCount, setCorrectGuessCount] = useState(0);
  // Postgame
  const [win, setWin] = useState(false);
  // Animation
  const [guessScope, guessAnimate] = useAnimate();
  const [hangmanScope, hangmanAnimate] = useAnimate();

  //#endregion

  const generateWordData = async () => {
    // Fetch words fromd dataset
    const wordData: WordData[] = [];
    const res = await fetch("/data.json");
    const data = await res.json();
    data.forEach((word: WordData) => {
      wordData.push(word);
    })
    // Random index
    const index = Math.floor(Math.random() * wordData.length);
    // Return word data
    return wordData[index];
  }

  //#region Game state handlers

  const startGame = useCallback(() => {
    generateWordData().then((wordData) => {
      setGameState("in-game");
      setHangmanState(MIN_HANGMAN_STATE);
      setHangmanImg(`/states/hangman${hangmanState}.png`);
      setCurrentGuess("");
      setGuessedLetters([]);
      setCorrectGuessCount(0);
      setWin(false);
      setWordData(wordData);
      setWordLetters(uniqueCharsInString(wordData.word));
      setCurrentGuess(wordData.word.replace(/\S/g, "_"));
      console.log(uniqueCharsInString(wordData.word));
    });
  }, [])

  const winGame = () => {
    setWin(true);
    // TODO: Add score system
    setGameState("post-game");
  }

  const loseGame = () => {
    setGameState("post-game");
  }

  useEffect(startGame, [startGame]);

  //#endregion

  // Reveal a correct letter
  const revealLetter = async (word: string, letter: string) => {
    // Reveal text
    const indices = charIndicesInString(word, letter);
    let tempGuess = currentGuess;
    indices.forEach((index) => tempGuess = strReplaceAt(tempGuess, letter, index));
    setCurrentGuess(tempGuess);
    // Reveal animation
    await guessAnimate(
      guessScope.current,
      { y: [0, -5, 0] },
      { duration: 0.25, ease: "easeInOut" }
    );
  }

  // Reveal hangman state
  const revealState = async (state: number) => {
    setHangmanState(state);
    setHangmanImg(`/states/hangman${state}.png`);
    // Reveal animation
    await hangmanAnimate(
      hangmanScope.current,
      { rotate: [2.5, -2.5, 2.5, -2.5, 0] },
      { duration: 0.25, ease: "easeInOut" }
    );
  }

  // Handle guessing a letter
  const guess = (letter: string) => {
    // Correct guess, reveal letter
    if (wordData.word.includes(letter)) {
      revealLetter(wordData.word, letter);
      setCorrectGuessCount(correctGuessCount + 1);
      // Check win condition
      if (correctGuessCount + 1 >= wordLetters.length)
        setTimeout(winGame, WIN_LOSS_DELAY);
    }
    // Incorrect guess, increment hangman state
    else {
      const nextHangmanState = clamp(hangmanState + 1, MIN_HANGMAN_STATE, MAX_HANGMAN_STATE);
      revealState(nextHangmanState);
      // Check loss condition
      if (nextHangmanState >= MAX_HANGMAN_STATE)
        setTimeout(loseGame, WIN_LOSS_DELAY);
    }

    // Add letter to word list
    setGuessedLetters([...guessedLetters, letter]);
  }

  //#region Game components

  const keyboardDisplay = () => {
    return <div id="keyboard-display">
      <LetterButton letter="a" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.1} />
      <LetterButton letter="b" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.2} />
      <LetterButton letter="c" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.3} />
      <LetterButton letter="d" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.4} />
      <LetterButton letter="e" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.5} />
      <LetterButton letter="f" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.6} />
      <LetterButton letter="g" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.7} />
      <br />
      <LetterButton letter="h" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.1} />
      <LetterButton letter="i" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.2} />
      <LetterButton letter="j" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.3} />
      <LetterButton letter="k" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.4} />
      <LetterButton letter="l" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.5} />
      <LetterButton letter="m" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.6} />
      <LetterButton letter="n" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.7} />
      <br />
      <LetterButton letter="o" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.1} />
      <LetterButton letter="p" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.2} />
      <LetterButton letter="q" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.3} />
      <LetterButton letter="r" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.4} />
      <LetterButton letter="s" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.5} />
      <LetterButton letter="t" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.6} />
      <LetterButton letter="u" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.7} />
      <br />
      <LetterButton letter="v" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.2} />
      <LetterButton letter="w" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.3} />
      <LetterButton letter="x" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.4} />
      <LetterButton letter="y" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.5} />
      <LetterButton letter="z" word={wordData.word} guessedList={guessedLetters} guessFunction={guess} transition={0.6} />
      <br />
    </div>
  }

  //#endregion

  //#region Game displays

  const ingameDisplay = () => {
    return (
      <div className="text-center">
        {/* Hangman progress */}
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          className="progress mx-auto"
          role="progressbar"
          aria-label="Example 1px high"
          aria-valuemin={0} aria-valuemax={100} style={{ height: "0.5rem", maxWidth: "20rem" }}>
          <div
            className="progress-bar progress-bar-striped bg-danger"
            style={{ width: `${(hangmanState / MAX_HANGMAN_STATE) * 100}%` }}>
          </div>
        </motion.div>
        {/* Hint display */}
        <p className="fs-lg" id="hint-display">{wordData.hint}</p>

        {/* Hangman state display */}
        <motion.img ref={hangmanScope}
          src={hangmanImg}
          alt="hangman state"
          id="hangman-state-display"
          loading="eager"
          width={0} height={0} sizes="100vh"
          style={{ width: "auto", height: "15vh" }}
        />
        <br />
        <br />

        {/* Current guess display */}
        <motion.p ref={guessScope}
          className="fs-2xl fg-info text-uppercase"
          id="guess-display"
          style={{ letterSpacing: "0.5rem" }}>
          {currentGuess}
        </motion.p>
        <hr />

        {/* Keyboard display */}
        {keyboardDisplay()}
      </div>
    );
  }

  const postgameDisplay = () => {
    return (
      <div className="text-center">
        {/* Postgame text */}
        {
          win
            ?
            <span className="fs-lg fg-success">You got it! :D</span>
            :
            <span className="fs-lg fg-danger">Oops, maybe next time :(</span>
        }
        {/* Postgame word */}
        <p>
          <span className="fs-2xl fg-info text-uppercase" id="postgame-word">{wordData.word}</span>
          <span className="fs-lg" id="postgame-hint">: {wordData.hint}</span>
          <br />
        </p>
        {/* Postgame image */}
        <motion.img initial={{ scale: 0 }} animate={{ scale: 1 }}
          src={wordData.img}
          alt="postgame img"
          id="postgame-img"
          loading="eager"
          width={0} height={0} sizes="100vh"
          style={{ width: "auto", height: "30vh" }}
        />
        <br />
        <br />
        <p>{wordData.explain}</p>
        <hr />
        <Link href={"/"}>
          <motion.button className="btn-solid theme-info m-4"
            whileHover={{ scale: 1.25 }} whileTap={{ scale: 1.25 }}>
            Go back <i className="bi bi-arrow-left-circle"></i>
          </motion.button>
        </Link>
        <motion.button whileHover={{ scale: 1.25 }} whileTap={{ scale: 1.25 }}
          type="button" className="btn-solid theme-info m-4" onClick={startGame}>
          Another word! <i className="bi bi-arrow-repeat"></i>
        </motion.button>
      </div>
    )
  }

  //#endregion

  return (
    // <AnimateView>
    <main className="container">
      <br />
      <Header />
      <hr />
      {/* Display view based on game state */}
      {gameState === "in-game" ? ingameDisplay() : postgameDisplay()}
    </main>
    // </AnimateView>
  )
}

export default Game;