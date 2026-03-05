import { useState } from "react";
import Counter from "./Counter";

type Props = {
  name: string;
  major: string;
};

function StudentCard({ name, major }: Props) {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(count + 1);

  return (
    <div className="card mx-auto" style={{ width: "18rem" }}>
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{major}</p>
        <p>Count: {count}</p>
        <Counter onIncrement={handleIncrement} />
      </div>
    </div>
  );
}

export default StudentCard;