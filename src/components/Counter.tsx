type Props = {
  onIncrement: () => void;
};

function Counter({ onIncrement }: Props) {
  return (
    <button className="btn btn-primary" onClick={onIncrement}>
      count++
    </button>
  );
}

export default Counter;