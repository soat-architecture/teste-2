import express from 'express'
import { router } from './interfaces/http/routes'
const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/hello", (_req, res) => {
    res.json({ message: "Hello World!" });
});

app.use('/api', router);

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
