import Link from "next/link";
import * as motion from "motion/react-client";
import Title from "@/components/title";

const NotFound = () => {
  return (
    <main className="container text-center">
      <br />
      <Title />
      <p>Oops! Page not found</p>
      <hr />
      <Link href={"/"}>
        <motion.button className="btn-solid theme-info m-4"
          whileHover={{ scale: 1.25 }} whileTap={{ scale: 1.25 }}>
          Home <i className="bi bi-house"></i>
        </motion.button>
      </Link>
    </main>
  );
}

export default NotFound;