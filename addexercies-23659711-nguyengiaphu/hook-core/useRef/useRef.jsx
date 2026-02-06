import { useRef } from "react";

export default function UseRefDemo() {
  const clickCountRef = useRef(0);

  console.log("Component render");

  const handleClick = () => {
    clickCountRef.current += 1;
    console.log("Số lần click:", clickCountRef.current);
  };

  return (
    <div>
     
      <button onClick={handleClick}>Click</button>
    </div>
  );
}
