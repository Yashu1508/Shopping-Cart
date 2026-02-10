import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {increseby1, decreaseby1, increaseby10, decreaseby10 } from '../redux/counterSlice'

const Counter1 = () => {
    const counter = useSelector((state)=>state.counter)
    const dispatch = useDispatch();
  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={()=> dispatch(increseby1())}>Increaseby1</button>
      <button onClick={()=> dispatch(decreaseby1())}>Decreaseby1</button>
      <button onClick={()=> dispatch(increaseby10())}>Increaseby10</button>
      <button onClick={()=> dispatch(decreaseby10())}>Decreaseby10</button>
    </div>
  )
}

export default Counter1
