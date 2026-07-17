# Level 1 Solution: Passive Fibre Tap (Year 2026)

## Threat Analysis
The Clockbreakers have tapped the fiber optic cables connecting Headquarters (Citadel HQ) to the Aurora Research Center. They are performing a **Harvest-Now-Decrypt-Later (HNDL)** attack: copying the encrypted ciphertext streams to decrypt them in 2065 once their large-scale quantum computers are online.

## Cryptographic Gap
Although the Aurora tunnel uses textbook classical security (IKEv2, Diffie-Hellman P-384, AES-256), the key exchange relies on the discrete logarithm problem. Ephemeral Diffie-Hellman (ECDH) ensures that a compromise of the long-term private key does not expose past sessions (Perfect Forward Secrecy). However, Shor's algorithm on a quantum computer can solve the discrete log problem on the recorded ephemeral exchange itself, rendering PFS useless.

## Solution
*   **Correct Choice:** **Option C** — *Enable hybrid IKEv2 key exchange: ECDH P-384 + ML-KEM-1024 (RFC 9370).*
*   **Rationale:**
    - RFC 9370 allows IKEv2 to perform multiple key exchanges in a single negotiation.
    - By combining classical ECDH P-384 with lattice-based post-quantum key encapsulation mechanism (ML-KEM-1024), the session keys are derived from both.
    - An attacker must break **both** algorithms to decrypt the session. Even if a future quantum computer breaks ECDH, the ML-KEM layer remains secure, protecting the data on the tape.
