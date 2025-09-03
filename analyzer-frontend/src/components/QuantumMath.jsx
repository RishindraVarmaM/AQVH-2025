import { multiply, kron, complex } from "mathjs";

// Start qubit in |0>
export function initQubit() {
  return [complex(1,0), complex(0,0)];
}

// Apply gate to state vector
export function applyGate(state, gate) {
  return multiply(gate, state);
}

// Multi-qubit state via tensor product
export function tensorProduct(...states) {
  return states.reduce((a,b) => kron(a,b));
}
