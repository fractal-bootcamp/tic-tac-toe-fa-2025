import express from "express";
import ViteExpress from "vite-express";
import { createGame, initialState, makeMove, type GameState } from "./tictactoe";
import * as db from "./db/db";

const app = express();
app.use(express.json())

type MoveRequest = {
    row: number,
    col: number
}

app.get("/game/:id", async (req, res) => {
    const gameState = await db.getGame(req.params.id)
    res.json(gameState)
});
app.get("/games", async (req, res) => {
    const ids = await db.listGames()
    res.json(ids)
})
app.post("/create", async (req, res) => {
    const newGame = createGame()
    await db.insertGame(newGame)
    res.json(newGame)
})
app.post("/move/:id", async (req, res) => {
    const moveReq = req.body as MoveRequest
    const gameState = await db.getGame(req.params.id)
    const newGameState = makeMove(gameState, moveReq.row, moveReq.col)
    await db.updateGame(newGameState)
    res.json(newGameState)
})

ViteExpress.listen(app, 3000, () => console.log("Server is listening..."));
