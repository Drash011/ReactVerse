import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./app/store";
import { decrement, increment, reset } from "./features/counter/counterSlice";

export default function App() {
  const count = useSelector((state: RootState) => state.counter);

  const dispatch = useDispatch();

  return (
    <>
      <h1>Hello Redux</h1>

      <h3>Counter: {count}</h3>

      <div>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
      </div>
    </>
  );
}
