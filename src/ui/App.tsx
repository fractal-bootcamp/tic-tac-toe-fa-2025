import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { makeMove, type GameState } from '../tictactoe.ts'
import { QueryClient, QueryClientProvider, useMutation, useQuery } from '@tanstack/react-query'
import Game from './Game.tsx'
import { createGame, listGames } from '../api.ts'

// Create a client
const queryClient = new QueryClient()

function App() {

  const [selectedId, setSelectedId] = useState<string | undefined>(undefined)
  function idClick(id: string) {
    setSelectedId(id)
  }
  return (
    <>
      <QueryClientProvider client={queryClient}>
        {
          selectedId ? <Game selectedId={selectedId}></Game> : <GameSelector idClick={idClick}></GameSelector>
        }
      </QueryClientProvider>
    </>
  )
}

function GameSelector({ idClick }: { idClick: (id: string) => void }) {
  // Mutations
  const createGameMutation = useMutation({
    mutationFn: createGame,
    onSuccess: (data) => {
      idClick(data)
    }
  })
  const { isPending, error, data } = useQuery({ queryKey: ['games'], queryFn: listGames })
  if (!data) {
    return <div>Loading Games...</div>
  } else {
    return (<>
      <div className="flex flex-col gap-4">
        <button key="newGame" onClick={() => createGameMutation.mutate()}>Create Game</button>
        {data.map(id => (<button key={id} onClick={() => idClick(id)}>{id}</button>))}
      </div>
    </>
    )
  }
}

export default App
