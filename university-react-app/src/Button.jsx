//This is functional component

import { useState } from 'react'

function Button() {
    const [count , setCount] = useState(0);
  return (
    <button
      type="button"
      className="counter"
      onClick={() => setCount((count) => count + 1)}
    >
      Count is {count}
    </button>
  );
}

export default Button;