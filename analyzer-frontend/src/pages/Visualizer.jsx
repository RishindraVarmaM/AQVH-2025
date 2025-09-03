import React, { useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import BlochSphere from "../components/BlochSphere";
import QubitWorkbench from "../components/QubitWorkbench";

const Visualizer = () => {
  const [circuitJson, setCircuitJson] = useState(`{
  "num_qubits": 2,
  "gates": [
    {"type": "H", "qubit": 0},
    {"type": "CNOT", "control": 0, "target": 1}
  ],
  "initial_state": "00"
}`);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const predefinedCircuits = {
    "Bell State": {
      "num_qubits": 2,
      "gates": [
        {"type": "H", "qubit": 0},
        {"type": "CNOT", "control": 0, "target": 1}
      ],
      "initial_state": "00"
    },
    "GHZ State": {
      "num_qubits": 3,
      "gates": [
        {"type": "H", "qubit": 0},
        {"type": "CNOT", "control": 0, "target": 1},
        {"type": "CNOT", "control": 0, "target": 2}
      ],
      "initial_state": "000"
    },
    "Superposition": {
      "num_qubits": 1,
      "gates": [
        {"type": "H", "qubit": 0}
      ],
      "initial_state": "0"
    }
  };

  const loadPredefinedCircuit = (name) => {
    const circuit = predefinedCircuits[name];
    setCircuitJson(JSON.stringify(circuit, null, 2));
  };

  const processCircuit = () => {
    setIsProcessing(true);
    try {
      const circuit = JSON.parse(circuitJson);
      setTimeout(() => {
        const results = simulateCircuit(circuit);
        setAnalysisResults(results);
        setIsProcessing(false);
      }, 1000);
    } catch (error) {
      alert("Invalid JSON format. Please check your circuit definition.");
      setIsProcessing(false);
    }
  };

  // const simulateCircuit = (circuit) => {
  //   const { num_qubits, gates, initial_state } = circuit;
    
  //   // Simple simulation - in a real implementation, this would be more sophisticated
  //   const results = {
  //     num_qubits,
  //     qubits: []
  //   };

  //   for (let i = 0; i < num_qubits; i++) {
  //     // Calculate density matrix for each qubit
  //     const densityMatrix = [
  //       [0.5, 0.0],
  //       [0.0, 0.5]
  //     ];
      
  //     // Calculate Bloch sphere coordinates
  //     const x = Math.random() * 2 - 1;
  //     const y = Math.random() * 2 - 1;
  //     const z = Math.random() * 2 - 1;
      
  //     results.qubits.push({
  //       id: i,
  //       densityMatrix,
  //       blochCoordinates: { x, y, z },
  //       trace: 1.0,
  //       purity: 1.0
  //     });
  //   }

  //   return results;
  // };
    const simulateCircuit = (circuit) => {
    const { num_qubits, gates, initial_state } = circuit;

    // --- helpers ---
    const tensor = (a, b) => {
      // Handle scalar multiplication
      if (typeof a === "number") {
        if (a === 1) return b;
        return b.map((row) => row.map((val) => val * a));
      }
      if (typeof b === "number") {
        if (b === 1) return a;
        return a.map((row) => row.map((val) => val * b));
      }
      
      // Kronecker product of two matrices
      const res = [];
      for (let i = 0; i < a.length; i++) {
        for (let k = 0; k < b.length; k++) {
          const row = [];
          for (let j = 0; j < a[0].length; j++) {
            for (let l = 0; l < b[0].length; l++) {
              const product = a[i][j] * b[k][l];
              row.push(isNaN(product) ? 0 : product);
            }
          }
          res.push(row);
        }
      }
      return res;
    };
    

    const applyGate = (state, gate) => {
      const I = [[1,0],[0,1]];
      const X = [[0,1],[1,0]];
      const Z = [[1,0],[0,-1]];
      const H = [[1/Math.sqrt(2),1/Math.sqrt(2)],
                 [1/Math.sqrt(2),-1/Math.sqrt(2)]];
      
      let op;
      if (gate.type === "H") op = H;
      if (gate.type === "X") op = X;
      if (gate.type === "Z") op = Z;
      if (gate.type === "I") op = I;

      if (gate.type === "CNOT") {
        const size = 1 << num_qubits;
        const mat = Array.from({length:size},()=>Array(size).fill(0));
        for (let i = 0; i < size; i++) {
          const bits = i.toString(2).padStart(num_qubits,'0').split('').map(Number);
          if (bits[gate.control] === 1) {
            const flipped = [...bits];
            flipped[gate.target] = 1 - flipped[gate.target];
            const j = parseInt(flipped.join(''),2);
            mat[j][i] = 1;
          } else {
            mat[i][i] = 1;
          }
        }
        return multiplyMatVec(mat, state);
      }

      // expand single-qubit gate
      let full = 1;
      for (let q = 0; q < num_qubits; q++) {
        full = tensor(full===1?op:full, q===gate.qubit?op:I);
      }
      return multiplyMatVec(full, state);
    };

    const multiplyMatVec = (M, v) => {
      const res = Array(M.length).fill(0);
      for (let i = 0; i < M.length; i++) {
        let sum = 0;
        for (let j = 0; j < v.length; j++) {
          const product = M[i][j] * v[j];
          sum += isNaN(product) ? 0 : product;
        }
        res[i] = isNaN(sum) ? 0 : sum;
      }
      return res;
    };
    const conj = (x) => (typeof x === "number" ? x : { re: x.re, im: -x.im });

    const outerProduct = (v) => {
  const size = v.length;
  const rho = Array.from({ length: size }, () => Array(size).fill(0));
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      rho[i][j] = v[i] * (v[j]); // if you want to keep real only
      // or for complex: v[i] * conj(v[j])
    }
  }
  return rho;
};

    const partialTraceQubit = (rho, keep, n) => {
      // crude partial trace: return 2x2 reduced density matrix for one qubit
      const size = 1 << n;
      const reduced = [[0,0],[0,0]];
      for (let i=0;i<size;i++){
        for (let j=0;j<size;j++){
          const ibits = i.toString(2).padStart(n,'0').split('').map(Number);
          const jbits = j.toString(2).padStart(n,'0').split('').map(Number);
          if (ibits.filter((_,q)=>q!==keep).join('')===jbits.filter((_,q)=>q!==keep).join('')){
            reduced[ibits[keep]][jbits[keep]] += rho[i][j];
          }
        }
      }
      return reduced;
    };

    const trace = (m) => m[0][0] + m[1][1];
    
    const purity = (m) => {
      // Purity = Tr(ρ²) for a 2x2 density matrix
      // ρ² = [[ρ₀₀², ρ₀₁*ρ₁₀], [ρ₁₀*ρ₀₁, ρ₁₁²]]
      // Tr(ρ²) = ρ₀₀² + ρ₁₁² + 2*Re(ρ₀₁*ρ₁₀*)
      const rho00_sq = m[0][0] * m[0][0];
      const rho11_sq = m[1][1] * m[1][1];
      const cross_term = 2 * (m[0][1] * m[1][0]); // For real matrices, conjugate = identity
      return rho00_sq + rho11_sq + cross_term;
    };

    // --- simulation ---
    const dim = 1 << num_qubits;
    let state = Array(dim).fill(0);
    state[parseInt(initial_state,2)] = 1;

    gates.forEach(g => {
      state = applyGate(state, g);
    });

    // Debug: Log the final state for verification
    console.log(`Final state vector for ${num_qubits} qubits (initial: ${initial_state}):`, state);
    console.log(`State magnitude squared:`, state.map(x => x*x));

    const rho = outerProduct(state);
    
    // Debug: Log the global density matrix dimensions and some elements
    console.log(`Global density matrix size: ${rho.length}x${rho[0].length}`);
    console.log(`Global density matrix diagonal:`, rho.map((row, i) => row[i]));

    const results = { num_qubits, qubits: [] };
    for (let i=0;i<num_qubits;i++){
      const reduced = partialTraceQubit(rho,i,num_qubits);
      
      // Debug: Log the reduced density matrix for each qubit
      console.log(`Qubit ${i} reduced density matrix:`, reduced);
      
      // Calculate Bloch sphere coordinates from density matrix
      // For a 2x2 density matrix: ρ = (I + x*X + y*Y + z*Z)/2
      // So: x = Tr(ρ*X) = ρ₀₁ + ρ₁₀, y = Tr(ρ*Y) = i(ρ₁₀ - ρ₀₁), z = Tr(ρ*Z) = ρ₀₀ - ρ₁₁
      const x = reduced[0][1] + reduced[1][0]; // Real part of off-diagonal sum
      const y = 0; // Imaginary part is 0 for real density matrices  
      const z = reduced[0][0] - reduced[1][1]; // Difference of diagonal elements
      
      // Ensure coordinates are valid numbers
      const blochX = isNaN(x) ? 0 : x;
      const blochY = isNaN(y) ? 0 : y;
      const blochZ = isNaN(z) ? 0 : z;
      
      const traceVal = trace(reduced);
      const purityVal = purity(reduced);
      
      // Debug: Log calculated values
      console.log(`Qubit ${i} - Trace: ${traceVal}, Purity: ${purityVal}, Bloch: (${blochX}, ${blochY}, ${blochZ})`);
      
      results.qubits.push({
        id: i,
        densityMatrix: reduced,
        blochCoordinates: { 
          x: blochX,
          y: blochY,
          z: blochZ 
        },
        trace: traceVal,
        purity: purityVal
      });
    }
    return results;
  };


  return (
    <div className="container" style={{ padding: '60px 0', maxWidth: '1400px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '20px', textAlign: 'center', color: 'var(--accent)' }}>
        Quantum Circuit Input
      </h1>

      {/* New: Interactive single-qubit workbench */}
      <QubitWorkbench />

      <p style={{ textAlign: 'center', color: 'var(--gray)', marginBottom: '40px', fontSize: '1.1rem' }}>
        Define your quantum circuit in JSON format. Supported gates: H (Hadamard), X, Y, Z, CNOT
      </p>

      {/* Predefined Circuit Buttons */}
      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '40px' }}>
        {Object.keys(predefinedCircuits).map((name) => (
          <button
            key={name}
            onClick={() => loadPredefinedCircuit(name)}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 16px rgba(28, 225, 255, 0.3)'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            {name}
          </button>
        ))}
      </div>

      {/* JSON Input Area */}
      <div style={{ 
        background: 'var(--surface)', 
        borderRadius: '20px', 
        padding: '32px', 
        border: '1px solid var(--surface-border)', 
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        marginBottom: '40px'
      }}>
        <textarea
          value={circuitJson}
          onChange={(e) => setCircuitJson(e.target.value)}
          style={{
            width: '100%',
            minHeight: '300px',
            background: 'var(--dark)',
            border: '1px solid var(--surface-border)',
            borderRadius: '12px',
            padding: '20px',
            color: 'var(--light)',
            fontSize: '14px',
            fontFamily: 'monospace',
            resize: 'vertical'
          }}
          placeholder="Enter your quantum circuit in JSON format..."
        />
        
        <button
          onClick={processCircuit}
          disabled={isProcessing}
          style={{
            marginTop: '24px',
            width: '100%',
            padding: '16px',
            background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
            border: 'none',
            borderRadius: '12px',
            color: 'white',
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 16px rgba(28, 225, 255, 0.3)',
            opacity: isProcessing ? 0.7 : 1
          }}
          onMouseEnter={(e) => !isProcessing && (e.target.style.transform = 'translateY(-2px)')}
          onMouseLeave={(e) => !isProcessing && (e.target.style.transform = 'translateY(0)')}
        >
          {isProcessing ? 'Processing...' : 'Process Circuit'}
        </button>
      </div>

      {/* Analysis Results */}
      {analysisResults && (
        <div style={{ 
          background: 'var(--surface)', 
          borderRadius: '20px', 
          padding: '32px', 
          border: '1px solid var(--surface-border)', 
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
        }}>
          <h2 style={{ 
            fontSize: '2rem', 
            marginBottom: '32px', 
            textAlign: 'center', 
            color: 'var(--accent)' 
          }}>
            Analysis Results - {analysisResults.num_qubits} Qubit Circuit
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
            {analysisResults.qubits.map((qubit) => (
              <div key={qubit.id} style={{ 
                background: 'var(--dark)', 
                borderRadius: '16px', 
                padding: '24px',
                border: '1px solid var(--surface-border)'
              }}>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  marginBottom: '20px', 
                  color: 'var(--accent)',
                  textAlign: 'center'
                }}>
                  Qubit {qubit.id}
                </h3>

                {/* Density Matrix */}
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ 
                    fontSize: '1.2rem', 
                    marginBottom: '12px', 
                    color: 'var(--light)' 
                  }}>
                    Density Matrix - Qubit {qubit.id}
                  </h4>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(2, 1fr)', 
                    gap: '8px',
                    marginBottom: '12px'
                  }}>
                    {qubit.densityMatrix.map((row, i) =>
                      row.map((value, j) => (
                        <div key={`${i}-${j}`} style={{
                          background: 'var(--surface)',
                          padding: '8px',
                          borderRadius: '8px',
                          textAlign: 'center',
                          fontSize: '14px',
                          color: 'var(--light)'
                        }}>
                          {value.toFixed(4)}
                        </div>
                      ))
                    )}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--gray)' }}>
                    <div>Trace: {qubit.trace.toFixed(4)}</div>
                    <div>Purity: {qubit.purity.toFixed(4)}</div>
                  </div>
                </div>

                {/* Bloch Sphere */}
                <div>
                  <h4 style={{ 
                    fontSize: '1.2rem', 
                    marginBottom: '12px', 
                    color: 'var(--light)' 
                  }}>
                    Qubit {qubit.id} - Bloch Sphere
                  </h4>
                  <div style={{ 
                    height: '300px', 
                    background: 'var(--surface)', 
                    borderRadius: '12px',
                    marginBottom: '12px'
                  }}>
                    <BlochSphere quantumState={qubit.blochCoordinates} />
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--gray)' }}>
                    Vector: ({qubit.blochCoordinates.x.toFixed(3)}, {qubit.blochCoordinates.y.toFixed(3)}, {qubit.blochCoordinates.z.toFixed(3)})
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Visualizer;
