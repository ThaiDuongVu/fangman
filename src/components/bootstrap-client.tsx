"use client";
import { useEffect } from "react";

const BootstrapClient = () => {
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("bootstrap/dist/js/bootstrap.bundle.js");
  }, []);

  return null;
}

export default BootstrapClient;
