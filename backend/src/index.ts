import express, { Application, Request, Response } from "express"
import "dotenv/config"
const app: Application = express()
const PORT = process.env.PORT || 8080

app.get('/', (req: Request, res: Response) => {
    return res.send("hey It's working...")
})


app.listen(PORT, () => console.log(`Server is running on PORT: ${PORT}`))