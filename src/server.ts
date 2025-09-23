import express from "express";
import ViteExpress from "vite-express";
import { initialState, makeMove, type GameState } from "./tictactoe";

const app = express();
app.use(express.json())

let gameState = initialState

type MoveRequest = {
    row: number,
    col: number
}

app.get("/game", (_, res) => res.json(gameState));
app.post("/move", (req, res) => {
    const moveReq = req.body as MoveRequest
    gameState = makeMove(gameState, moveReq.row, moveReq.col)
    res.json(gameState)
})

ViteExpress.listen(app, 3000, () => console.log("Server is listening..."));
