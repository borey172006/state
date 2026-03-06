"use client"

import { increment } from "@/public/lib/feature/counter/countersikce"
import { useAppDispatch, useAppSelector } from "@/public/lib/hook"




export default function TextCard() {
  // Get global state
  const count = useAppSelector(( state) => state.counter.value)

  // dispatch action
  const dispatch = useAppDispatch()

  return (
    <section>
      <p>Text-Card: {count}</p>
    </section>
  )
}