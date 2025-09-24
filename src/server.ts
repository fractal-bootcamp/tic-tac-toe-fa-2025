import express from "express";
import ViteExpress from "vite-express";
import { createGame, initialState, makeMove, type GameState } from "./tictactoe";

const app = express();
app.use(express.json())

let games = new Map<string, GameState>()

type MoveRequest = {
    row: number,
    col: number
}

app.get("/game/:id", (req, res) => {
    const gameState = games.get(req.params.id)
    res.json(gameState)
});
app.get("/games", (req, res) => {
    res.json([...games.keys()])
})
app.post("/create", (req, res) => {
    const newGame = createGame()
    games.set(newGame.id, newGame)
    res.json(newGame)
})
app.post("/move/:id", (req, res) => {
    const moveReq = req.body as MoveRequest
    const gameState = games.get(req.params.id)
    if (!gameState) {
        res.status(404)
        return
    }
    const newGameState = makeMove(gameState, moveReq.row, moveReq.col)
    games.set(gameState.id, newGameState)
    res.json(newGameState)
})

ViteExpress.listen(app, 3000, () => console.log("Server is listening..."));
