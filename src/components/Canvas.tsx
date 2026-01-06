//composant React qui va contenir ton canvas WebGL

//sample code 

import { useEffect, useRef } from "react";
import Experience from "../three/Experience";

export default function Canvas() {
  const container = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!container.current) return;

    const experience = new Experience(container.current);

    return () => experience.destroy();
  }, []);

  return <div ref={container} className="webgl" style={{ width: "100vw", height: "100vh" }} />;
}