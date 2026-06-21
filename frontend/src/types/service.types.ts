export interface Service{
    id:string;
    name:string;
    owner?: string;
    criticality: number;
    status: "HEALTHY" | "DEGRADED" | "FAILED"
}