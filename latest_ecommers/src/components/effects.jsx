import { useEffect, useState } from "react";

function Effects() {
  const [click, setClick] = useState(0);

  useEffect(() => {
    console.log("effect", click);
  }, [click]);

  return (
    <>
      <p>Click count: {click}</p>
      <button type="button" onClick={() => setClick((current) => current + 1)}>
        Click
      </button>
    </>
  );
}

export default Effects;
