import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { type GameState } from './tictactoe.ts'
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiMakeMove, getGame } from './api.ts'

export default function Game({ selectedId }: { selectedId: string }) {
    const queryClient = useQueryClient()
    const { isPending, error, data } = useQuery({ queryKey: ['game'], queryFn: () => getGame(selectedId) })
    const state = data as GameState

    async function mutationMakeMove(args: { row: number, col: number, id: string }) {
        return apiMakeMove(args.id, args.row, args.col)
    }

    const mutation = useMutation({
        mutationFn: mutationMakeMove,
        onSuccess: () => {
            // Invalidate and refetch
            queryClient.invalidateQueries({ queryKey: ['game'] })
        },
    })

    function cellClick(row: number, col: number) {
        mutation.mutate({ id: selectedId, row: row, col: col })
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

    if (isPending) {
        return (<div>Loading...</div>)
    } else {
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
}