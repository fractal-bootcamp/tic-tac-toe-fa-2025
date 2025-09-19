import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { initialState, makeMove, type GameState } from './tictactoe.ts'

function App() {
  const [state, setState] = useState(initialState)

  function cellClick(row: number, col: number) {
    setState(makeMove(state, row, col))
  }

  function Cell(props: { row: number, col: number }) {
    return (
      <>
        <div onClick={() => cellClick(props.row, props.col)} className='bg-gray-200 p-4 min-w-14 min-h-14 rounded-2xl shadow-2xl'>
          {state.board[props.row][props.col]}
        </div>
      </>
    )
  }

  return (
    <>
      <div className='flex flex-col gap-4'>
        {state.winner === undefined ? "" : <div>Winner! {state.winner}</div>}
        <div className="flex flex-row gap-4">
          <Cell row={0} col={0}></Cell>
          <Cell row={0} col={1}></Cell>
          <Cell row={0} col={2}></Cell>
        </div>
        <div className="flex flex-row gap-4">
          <Cell row={1} col={0}></Cell>
          <Cell row={1} col={1}></Cell>
          <Cell row={1} col={2}></Cell>
        </div>
        <div className="flex flex-row gap-4">
          <Cell row={2} col={0}></Cell>
          <Cell row={2} col={1}></Cell>
          <Cell row={2} col={2}></Cell>
        </div>
      </div>
    </>
  )
}

export default App
