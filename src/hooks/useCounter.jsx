import { useState } from 'react'

const useCounter = (initialValue = 0, isInitial = false) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => {
    
    isInitial ?   setCount(initialValue)  : setCount(0)
    
  }
    ;

  return { count, increment, decrement, reset };
}

export default useCounter