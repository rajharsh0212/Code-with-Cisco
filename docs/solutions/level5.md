# Level 5 Solution: Satellite Broadcast & Hardware Dead-End (Year 2030)

## Threat Analysis
The Clockbreakers are recording the satellite broadcast downlink of the Stormline Mobile Command Center. The command center runs legacy 2015-era hardware that lacks the memory and processing instructions to execute lattice-based PQC algorithms. Replacing the hardware requires Horizon Defense monitoring to go offline for 6 days.

## Cryptographic Gap
Quantum-resistant algorithms (ML-KEM, ML-DSA) are computationally heavy and require larger packet sizes. Legacy VPN devices cannot run them without hardware replacement. However, taking critical infrastructure offline for a hardware refresh during an active operation violates the constraint of uptime and continuity.

## Solution
*   **Correct Choice:** **Option B** — *Apply compensating controls now — hourly symmetric rekey from a PQC-derived key pool (RFC 8784), strict ACLs isolating Stormline, and data policy prohibiting long-horizon research — then swap hardware at the next gap.*
*   **Rationale:**
    - RFC 8784 allows mixing an out-of-band distributed symmetric key (Preshared Key) into the IKEv2 session key generation.
    - Since symmetric cryptography is naturally quantum-resistant, mixing a true PQC-distributed key makes the tunnel secure against Shor's algorithm.
    - Combining this with strict micro-segmentation (ACLs) and data policies avoids downtime during operational windows and buys time to schedule a physical hardware refresh later.
