import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { counterActions } from '../store/counter';

export default function Counter() {
    const dispatch = useDispatch();
    console.log('pressing in Counter')
    const counter = useSelector(state => {
        console.log(state);
        return state.counter.counter;
    })

    function increment() {
        dispatch(counterActions.increment(1))
    }

    function decrement() {
        dispatch(counterActions.decrement(1))
    }

  return (
    <div>
        {counter}
        <br />
        <div>
            <button onClick={increment} >INC</button>
            <button onClick={decrement}>DEC</button>
        </div>
    </div>
  )
}
