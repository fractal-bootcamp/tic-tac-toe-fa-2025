import type { GameState } from "./tictactoe"

export async function listGames(): Promise<string[]> {
    const res = await fetch("/games")
    const body = await res.json()
    return body as string[]
}
export async function createGame(): Promise<string> {
    const res = await fetch("/create", {
        method: "POST"
    })
    const body: GameState = await res.json()
    return body.id
}
export async function getGame(id: string): Promise<GameState> {
    const res = await fetch("/game/" + id)
    return await res.json()
}
export async function apiMakeMove(id: string, row: number, col: number): Promise<GameState> {
    const res = await fetch("/move/" + id, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ row: row, col: col })
    })
    return await res.json()
}