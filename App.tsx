import React from 'react';
import CounterScreen from './components/CounterScreen';

export default function App() {
  const [count, setCount] = React.useState(0);
  const [step, setStep] = React.useState(1);
  const [history, setHistory] = React.useState<number[]>([0]);

  const updateCount = React.useCallback((next: number) => {
    setCount(next);
    setHistory(current => [next, ...current].slice(0, 5));
  }, []);

  const increment = React.useCallback(() => {
    updateCount(count + step);
  }, [count, step, updateCount]);

  const decrement = React.useCallback(() => {
    updateCount(Math.max(0, count - step));
  }, [count, step, updateCount]);

  const reset = React.useCallback(() => {
    updateCount(0);
  }, [updateCount]);

  const increaseStep = React.useCallback(() => {
    setStep(current => Math.min(10, current + 1));
  }, []);

  const decreaseStep = React.useCallback(() => {
    setStep(current => Math.max(1, current - 1));
  }, []);

  return (
    <CounterScreen
      count={count}
      step={step}
      history={history}
      onIncrement={increment}
      onDecrement={decrement}
      onReset={reset}
      onStepUp={increaseStep}
      onStepDown={decreaseStep}
    />
  );
}
