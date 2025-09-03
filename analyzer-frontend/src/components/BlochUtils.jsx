import { abs, acos, arg } from "mathjs";

// Convert qubit state [α, β] to Bloch angles
export function stateToBloch([alpha, beta]) {
  const theta = 2 * acos(abs(alpha));
  const phi = arg(beta) - arg(alpha);
  return { theta, phi };
}
