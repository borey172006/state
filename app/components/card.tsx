"use client"

import { increment } from "@/public/lib/feature/counter/countersikce"
import { useAppDispatch, useAppSelector } from "@/public/lib/hook"




export default function Card() {
  // Get global state
  const count = useAppSelector(( state) => state.counter.value)

  // dispatch action
  const dispatch = useAppDispatch()

  return (
    <section>
      <p>Calling Global State: {count}</p>
      <button onClick={() => dispatch(increment())}>
        Increase Button
      </button>
    </section>
  )
}