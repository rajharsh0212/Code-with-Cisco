# Level 7 Solution: Fallback & Downgrade Attacks (Year 2032)

## Threat Analysis
The Clockbreakers place a man-in-the-middle downgrade relay at the WAN carrier hand-offs. The relay strips out ML-KEM proposals from IKEv2 initiation messages. Both VPN gateways see that the other peer "fails" to support PQC, and gracefully fall back to classical ECDH tunnels, exposing traffic to recording.

## Cryptographic Gap
During PQC migration, networks typically operate in "fallback mode" (permitting classical-only connections) to maintain compatibility with unupgraded sites. An active attacker exploits this by simulating fallback conditions.

## Solution
*   **Correct Choice:** **Option A** — *Deploy the crypto-audit SIEM to log every handshake and alert on classical-only negotiation, then disable classical fallback on each fully-confirmed migrated segment.*
*   **Rationale:**
    - Disabling classical fallback network-wide immediately (Option B) would cause unmigrated or compensated legacy tunnels (like Stormline command) to drop.
    - Implementing a centralized crypto-audit SIEM gives visibility into which tunnels are actively negotiating hybrid PQC vs classical.
    - Once a segment is confirmed PQC-ready, fallback is disabled on that specific tunnel, blocking the downgrade vector safely.
