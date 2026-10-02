import express from "express";
import cors from "cors";
import menuRouter from "./routes/menu.js";
import ordersRouter from "./routes/orders.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/menu", menuRouter);
app.use("/orders", ordersRouter);

const port = process.env.PORT ?? 3001;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
