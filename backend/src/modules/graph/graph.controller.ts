import { Request, Response } from "express";
import { GraphService } from "./graph.service";
import { ApiResponse } from "../../utils/ApiResponse";

const graphService = new GraphService();

export class GraphController {
  async getGraph(req: Request, res: Response) {
    const graph = await graphService.getGraph();
    console.log(graph);

    res.json(new ApiResponse(200, graph, "Graph fetched successfully"));
  }

  async getPath(req: Request, res: Response) {
    const { source, target } = req.query;

    const path = await graphService.getDependencyPath(
      source as string,
      target as string,
    );

    res.json(
      new ApiResponse(200, path, "Dependency path fetched successfully"),
    );
  }
}
