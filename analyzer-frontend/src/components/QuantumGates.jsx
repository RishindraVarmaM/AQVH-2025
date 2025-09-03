import { multiply, sqrt } from "mathjs";

export const GATES = {
  I: [[1,0],[0,1]],
  X: [[0,1],[1,0]],
  Z: [[1,0],[0,-1]],
  H: multiply(1/sqrt(2), [[1,1],[1,-1]]),
  CNOT: [
    [1,0,0,0],
    [0,1,0,0],
    [0,0,0,1],
    [0,0,1,0]
  ]
};


