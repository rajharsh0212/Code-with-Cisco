# Level 4 Solution: Cloud Backbone Tap (Year 2029)

## Threat Analysis
The Helix Island Genetics Center replicates 400 TB of sensitive genomic data to AWS/Azure cloud storage networks every night. The Clockbreakers have placed a tap at a Tier-1 Internet backbone gateway to harvest the replica streams.

## Cryptographic Gap
Although the WAN tunnel is AES-256 encrypted, the key agreement uses classical ECDH on the public Internet. Shor's algorithm will recover the session keys in 2065 and decrypt the entire database. If the cloud provider's managed VPN gateways do not support hybrid PQC negotiations in 2029, the transport remains vulnerable.

## Solution
*   **Correct Choice:** **Option B** — *Encrypt the genomic datasets at the application layer with a PQC-safe KEM before they enter the tunnel, and enable hybrid on the tunnel when the provider supports it.*
*   **Rationale:**
    - Since you do not control the cloud provider's network interface, you must secure the data payload itself before it leaves Helix Island.
    - Encrypting the files at the application layer with an ML-KEM envelope acts as a powerful **compensating control**.
    - Even when the tunnel's outer ECDH keys are broken in 2065, the inner payload remains encrypted with a quantum-safe algorithm.
