# Level 6 Solution: supply chain & Predictable PRNG (Year 2031)

## Threat Analysis
The Clockbreakers have compromised the internal network. They used a stolen RSA code-signing key from 2026 to sign a backdated, malicious switch firmware image. Furthermore, device key generation uses a weak Pseudo-Random Number Generator (PRNG) whose seed relies on uptime and MAC address.

## Cryptographic Gap
1.  **Supply Chain Trust:** Stolen RSA private keys allow retroactive signing of fake firmware. Because the signature validates correctly against the trust root, standard perimeter tools will not flag the image as malicious.
2.  **Entropy Starvation:** Predictable PRNGs generate encryption keys that can be mathematically reconstructed by an attacker who knows the seed variables, regardless of how strong the algorithm itself is.

## Solution
*   **Correct Choice:** **Option C** — *Install QRNG-backed HSMs at HQ, re-key from certified quantum entropy, migrate code-signing to ML-DSA, and move SSH/TACACS+/HTTPS to PQC-TLS 1.3.*
*   **Rationale:**
    - Upgrading code-signing to ML-DSA signatures blocks the retroactive RSA forgery.
    - Installing Quantum Random Number Generator (QRNG) hardware Security Modules (HSMs) ensures that all encryption keys are generated from true quantum entropy (photonic noise), making them mathematically unpredictable.
