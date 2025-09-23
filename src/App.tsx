import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { initialState, makeMove, type GameState } from './tictactoe.ts'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Game from './Game.tsx'

// Create a client
const queryClient = new QueryClient()

function App() {

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Game></Game>
      </QueryClientProvider>
    </>
  )
}

export default App
