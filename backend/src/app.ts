import express from "express";
import cors from "cors";
import serviceRoutes from "./modules/services/service.route";
import dependencyRoutes from "./modules/dependency/dependency.route";
import simulationRoutes from "./modules/simulation/simulation.route";
import dashboardRoutes from "./modules/dashboard/dashboard.route";
import graphRoutes from "./modules/graph/graph.route";
import morgan from 'morgan'
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();
app.use(cors());

app.use(express.json());
app.use(morgan("dev"))

app.use("/api/services", serviceRoutes);
app.use("/api/dependencies", dependencyRoutes);
app.use("/api/simulation", simulationRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use("/api/graph", graphRoutes);

app.use(errorMiddleware);

export default app;
