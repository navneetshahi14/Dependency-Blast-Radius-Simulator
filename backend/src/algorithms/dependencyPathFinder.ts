import { Graph } from "./types/graph.types";

export function findDependencyPath(
    graph: Graph,
    start:string,
    target:string,
    path: string[] = [],
    visited = new Set<string>()
):string[] | null {
    
    if(start === target) return [...path,start];

    if(visited.has(start)) return null;

    visited.add(start)

    for(const neighbour of graph[start] || []){
        const result = findDependencyPath(
            graph,
            neighbour,
            target,
            [...path,start],
            visited
        );

        if(result){
            return result
        }
    }

    return null;
}