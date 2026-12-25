# Stage 5 — Distributing Trust in Key Management: An Annotated Reading List

**Companion to:** `kms-cryptography-curriculum.md` (Stage 5).
**Theme:** The frontier where key management is heading — *no single party or
device should ever hold a usable key.* Secret sharing → verifiable sharing →
threshold cryptosystems → distributed key generation → proactive refresh →
threshold signatures (deployed), plus two parallel tracks: **key transparency**
(accountability for identity→key bindings) and **post-quantum key establishment**.
**Author:** Feynman · **Date:** 2026-12-19

> **How to use this.** Entries are grouped into tracks, roughly classics →
> frontier within each. Every entry has: **[what it is]**, **[take-away]** (the one
> idea to extract), and **[for your KMS]** (why a KMS builder should care). A
> suggested *sequenced* reading order is at the end. Links/DOIs are verified as of
> 2026-12-19 unless marked **[pre-DOI — find via venue/IACR ePrint]**, meaning the
> paper predates stable DOIs and I did not fabricate one; locate it via
> https://eprint.iacr.org or the Springer/IEEE proceedings. Citation counts (where
> noted) are from OpenAlex and are rough popularity signals, not quality measures.

---

## The dependency map

```mermaid
graph TD
    SS[Secret sharing<br/>Shamir 1979] --> VSS[Verifiable secret sharing<br/>Feldman 87, Pedersen 91]
    SS --> TC[Threshold cryptosystems<br/>Desmedt-Frankel 89]
    VSS --> DKG[Distributed key generation<br/>Gennaro et al. 99/07]
    TC --> DKG
    VSS --> PSS[Proactive / dynamic<br/>Herzberg 95, CHURP 19]
    DKG --> TS[Threshold signatures]
    PSS --> TS
    TS --> SCH[Schnorr: FROST / RFC 9591]
    TS --> BLS[BLS threshold]
    TS --> ECDSA[Threshold ECDSA<br/>custody/wallets]
    DKG --> ASYNC[Async / scalable DKG<br/>Das 23, Tomescu 20]

    KT1[Key transparency<br/>CONIKS 15] --> KT2[SEEMless 19 / Parakeet 23<br/>deployed in E2E messaging]

    PQ1[PQC key establishment<br/>ML-KEM / FIPS 203] --> PQ2[Hybrid + crypto-agility]

    classDef cls fill:#eef,stroke:#88a;
    class SS,VSS,TC,DKG,PSS,TS,SCH,BLS,ECDSA,ASYNC cls;
```

The left/center subgraph is the **distributed-trust core**. **Key transparency**
and **PQC** are parallel, independently useful tracks you can read in any order.

---

## Track A — Foundations: secret sharing and verifiable secret sharing

**A1. Shamir, *How to Share a Secret* (CACM 22(11):612–613, 1979).**
**[pre-DOI — find via ACM Digital Library]**
- *[what it is]* The ~2-page origin of (t,n) threshold secret sharing via
  polynomial interpolation over a finite field.
- *[take-away]* Any t of n shares reconstruct the secret; any t−1 reveal
  *nothing* (information-theoretic). This is the mathematical bedrock of every
  paper below.
- *[for your KMS]* The cleanest mental model for "split a master key so no one
  custodian holds it." But note its limitation (A2): it assumes an *honest
  dealer* and honest shareholders.

**A2. Feldman, *A Practical Scheme for Non-Interactive Verifiable Secret Sharing*
(FOCS 1987).** **[pre-DOI — find via IEEE / IACR ePrint]**
- *[what it is]* Adds *verifiability* via homomorphic (discrete-log) commitments
  to the polynomial coefficients.
- *[take-away]* Shareholders can check their share is consistent without a trusted
  dealer being trusted for correctness — defends against a *malicious* dealer.
- *[for your KMS]* This is the jump from "trust the dealer" to "verify the dealer."
  Essential before you can do dealer-less key generation.

**A3. Pedersen, *Non-Interactive and Information-Theoretic Secure Verifiable Secret
Sharing* (CRYPTO 1991).** **[pre-DOI — find via Springer LNCS / IACR ePrint]**
- *[what it is]* VSS whose *secrecy* is information-theoretic (unconditional),
  using Pedersen commitments.
- *[take-away]* Feldman leaks a commitment to the secret; Pedersen does not.
  The Feldman-vs-Pedersen distinction recurs constantly in DKG design.
- *[for your KMS]* When you read later DKG papers, knowing which VSS flavor they
  build on tells you exactly what secrecy guarantee you inherit.

---

## Track B — Threshold cryptosystems and distributed key generation (DKG)

**B1. Desmedt & Frankel, *Threshold Cryptosystems* (CRYPTO 1989).**
**[pre-DOI — find via Springer LNCS]**
- *[what it is]* Coined the field: distribute a *private key* so that decryption/
  signing requires t parties, and the key is never reconstructed in one place.
- *[take-away]* The conceptual leap from "share a static secret" to "**compute with
  a key that is never assembled**." This is the whole point of threshold crypto.
- *[for your KMS]* This is the alternative to a single HSM-held private key. Read
  it to internalize *why* that alternative exists.

**B2. Gennaro, Jarecki, Krawczyk, Rabin, *Secure Distributed Key Generation for
Discrete-Log Based Cryptosystems* (J. Cryptology 20(1):51–83, 2007; orig.
Eurocrypt 1999).** https://doi.org/10.1007/s00145-006-0347-3 · ~525 cites
- *[what it is]* The canonical DKG: n parties jointly generate a shared key pair
  with **no trusted dealer**, secure against active adversaries. Famously fixes a
  subtle bias flaw in naive "run n Feldman-VSS in parallel" constructions.
- *[take-away]* DKG is *not* just parallel VSS — adversarial share contributions
  can bias the key unless you're careful. The fix (and why it's needed) is the
  lesson.
- *[for your KMS]* If you ever generate a key across multiple nodes/HSMs, this is
  the correctness/bias pitfall you must not reinvent.

**B3. Tomescu, Chen, Zheng, Abraham, Pinkas, Golan Gueta, Devadas, *Towards
Scalable Threshold Cryptosystems* (IEEE S&P 2020).**
https://doi.org/10.1109/sp40000.2020.00059 · ~126 cites
- *[what it is]* Makes threshold cryptosystems scale to large n using fast
  polynomial-commitment and interpolation techniques (BLS-based).
- *[take-away]* The classical schemes are O(n²)-ish; real deployments (hundreds+
  of parties) need the engineering this paper introduces.
- *[for your KMS]* Bridges theory and "can I actually run this at committee scale."

**B4. Das, Xiang, Kokoris-Kogias, Ren, *Practical Asynchronous High-threshold
Distributed Key Generation and Distributed Polynomial Sampling* (USENIX Security
2023).** https://www.usenix.org/system/files/usenixsecurity23-das.pdf
- *[what it is]* DKG that works in the **asynchronous** network model (no timing
  assumptions) at high threshold, practically.
- *[take-away]* The sync-vs-async distinction is the single biggest determinant of
  real-world robustness. Async is harder but matches the open internet / adversarial
  networks.
- *[for your KMS]* If your KMS nodes span unreliable networks, synchronous DKG
  assumptions can be a latent liveness/safety bug. Read this for the modern baseline.

> *Optional modern follow-ons:* Gurkan et al., *Aggregatable Distributed Key
> Generation* (Eurocrypt 2021), https://doi.org/10.1007/978-3-030-77870-5_6 —
> gossip-friendly DKG with public verifiability. Abraham, Bacho, Loss, Stern,
> *Nearly Quadratic Asynchronous DKG from Recursive Consensus* (PODC 2026),
> https://doi.org/10.1145/3796701.3815942 — pushes async DKG communication cost down.

---

## Track C — Proactive and dynamic-committee secret sharing (rigorous "rotation")

**C1. Herzberg, Jarecki, Krawczyk, Yung, *Proactive Secret Sharing, or: How to Cope
with Perpetual Leakage* (CRYPTO 1995).** **[pre-DOI — find via Springer LNCS /
IACR ePrint]**
- *[what it is]* Periodically **re-randomizes the shares** (same secret, fresh
  shares) so an attacker must corrupt t parties *within one epoch*.
- *[take-away]* This is what "key rotation" *should* mean cryptographically: it
  bounds the adversary's time window, not just the key's calendar age.
- *[for your KMS]* Directly reframes your rotation story. Compare it honestly to
  what your KMS actually does on "rotation" today.

**C2. Maram, Zhang, Wang, Low, Zhang, Juels, Song, *CHURP: Dynamic-Committee
Proactive Secret Sharing* (ACM CCS 2019).** https://doi.org/10.1145/3319535.3363203
· ~134 cites
- *[what it is]* Proactive secret sharing where the **committee membership itself
  can change** between epochs (churn), with low communication.
- *[take-away]* Real distributed systems lose and add nodes; static-committee
  proactive schemes don't survive that. CHURP handles churn.
- *[for your KMS]* If keys are custodied by a changing set of nodes/operators, this
  is the model you need — not plain Herzberg.

---

## Track D — Threshold signatures (the deployed edge)

**D1. Shoup, *Practical Threshold Signatures* (Eurocrypt 2000).**
**[pre-DOI — find via Springer LNCS / IACR ePrint]**
- *[what it is]* The classic practical **threshold RSA** signature scheme.
- *[take-away]* Shows threshold signing is deployable, not just theoretical — a
  touchstone for everything after.
- *[for your KMS]* RSA-based CAs / signing services map naturally onto this.

**D2. Boldyreva, *Threshold Signatures, Multisignatures and Blind Signatures Based
on the Gap-Diffie-Hellman-Group Signature Scheme* (PKC 2003).**
**[pre-DOI — find via Springer LNCS / IACR ePrint]**
- *[what it is]* **Threshold BLS** — signatures that aggregate cleanly and are
  non-interactive to combine.
- *[take-away]* BLS's aggregation makes threshold signing unusually simple; this is
  why blockchains/validators adopted it widely.
- *[for your KMS]* If you want the least-chatty threshold signing, BLS is the
  reference point.

**D3. Komlo & Goldberg, *FROST: Flexible Round-Optimized Schnorr Threshold
Signatures* (SAC 2020).** https://doi.org/10.1007/978-3-030-81652-0_2 · ~305 cites
**— now standardized as RFC 9591 (2024)** https://www.rfc-editor.org/rfc/rfc9591
- *[what it is]* Round-optimized **threshold Schnorr** with a preprocessing stage,
  so signing is effectively two rounds (or one with precomputation).
- *[take-away]* The design that moved threshold signing from "research" to
  "standardized, implementable." The **RFC is the single most important practical
  document in this whole track.**
- *[for your KMS]* If you add threshold signing, FROST/RFC 9591 is likely your
  default target. Read the paper for *why*, the RFC for *how*.

**D4. Gennaro & Goldfeder, *Fast Multiparty Threshold ECDSA with Fast Trustless
Setup* (ACM CCS 2018).** https://doi.org/10.1145/3243734.3243859 · ~360 cites
- *[what it is]* Practical **threshold ECDSA** (the hard case — ECDSA is unfriendly
  to thresholdizing) with no trusted setup.
- *[take-away]* ECDSA dominates deployed systems (TLS, blockchains), so making it
  threshold-able is high-impact and notoriously subtle (abort/identifiable-abort
  issues followed in later work).
- *[for your KMS]* If you must thresholdize *existing* ECDSA keys (wallets,
  custody), this launched the practical line. Follow up with the
  identifiable-abort literature (e.g., CGGMP'20) before deploying — threshold ECDSA
  has had real security subtleties.

> *Modern follow-on:* Wong, Ma, Yin, Chow, *Real Threshold ECDSA* (NDSS 2023),
> https://doi.org/10.14722/ndss.2023.24817 — robustness/self-healing against
> denial-of-service aborts.

---

## Track E — Key transparency (accountability for identity → key bindings)

This track addresses the problem your KMS implicitly solves whenever it answers
"which public key belongs to this identity?" — and how to make that answer
*auditable* rather than *trusted*.

**E1. Melara, Blankstein, Bonneau, Felten, Freedman, *CONIKS: Bringing Key
Transparency to End Users* (USENIX Security 2015).**
https://www.usenix.org/conference/usenixsecurity15/technical-sessions/presentation/melara
· ~207 cites
- *[what it is]* A key directory where the provider commits to its bindings in an
  authenticated data structure, and users can verify their *own* key wasn't
  equivocated — with privacy for other users.
- *[take-away]* You can hold a key server *accountable* without fully trusting it.
  The core primitive is a privacy-preserving, append-only authenticated dictionary.
- *[for your KMS]* If your KMS publishes/maps public keys, "transparency" is the
  accountability property auditors increasingly want. This is the founding paper.

**E2. Chase, Deshpande, Ghosh, Malvai, *SEEMless: Secure End-to-End Encrypted
Messaging with less trust* (ACM CCS 2019).** https://doi.org/10.1145/3319535.3363202
· ~50 cites
- *[what it is]* A more efficient, formally-analyzed key-transparency directory
  (verifiable append-only history with strong privacy).
- *[take-away]* Tightens CONIKS's efficiency and security model; introduces the
  machinery (persistent/append-only zero-knowledge sets) later systems reuse.
- *[for your KMS]* The design most production key-transparency systems descend from.

**E3. Malvai, Kokoris-Kogias, Sonnino, Ghosh, Ozturk, Lewi, Lawlor, *Parakeet:
Practical Key Transparency for End-to-End Encrypted Messaging* (NDSS 2023).**
https://doi.org/10.14722/ndss.2023.24545 · ~55 cites
- *[what it is]* A *deployed-scale* key-transparency design (compaction, storage,
  distributed operation) — the lineage behind real E2E messaging deployments.
- *[take-away]* The gap between a transparency *scheme* and a transparency *service*
  at billions of users is mostly systems engineering; this paper is where that gets
  solved.
- *[for your KMS]* Read this for the operational reality of running transparency,
  not just the crypto.

---

## Track F — Post-quantum key establishment and crypto-agility

**F1. NIST FIPS 203, *Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM)*
(2024).** https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf
- *[what it is]* The standardized lattice **KEM** (from CRYSTALS-Kyber) for
  quantum-resistant key establishment.
- *[take-away]* KEM, not key-agreement: understand the encapsulate/decapsulate API
  and how a shared secret feeds a KDF. (Watch the Nov-2025 errata note on the CSRC
  page.)
- *[for your KMS]* Your PQC migration target for key establishment. Think about key
  sizes, storage, and where ML-KEM slots into your existing hierarchy.

**F2. Hybrid key establishment & crypto-agility (standards-track reading).**
- *[what it is]* The deployment pattern of combining a classical (e.g., ECDH) and a
  PQC KEM so you're safe if *either* holds — tracked in IETF (TLS hybrid design,
  CFRG) and NIST guidance.
- *[take-away]* Nobody flips a switch to pure PQC; hybrids are the transition. The
  real engineering problem is **crypto-agility**: swapping primitives without
  re-architecting.
- *[for your KMS]* Treat crypto-agility as a *first-class KMS design requirement*
  (algorithm identifiers in key metadata, versioned wrap formats, migration paths).
  Follow the IETF CFRG / TLS WG drafts for the current hybrid consensus.

> *Frontier note:* "Threshold meets PQC" (threshold lattice signatures/KEMs) is an
> active, still-maturing research area — a legitimate place to contribute. Track it
> via the NIST MPTC project (below) and IACR ePrint.

---

## The connective tissue (read these to orient the whole stage)

- **NISTIR 8214 — Threshold Schemes for Cryptographic Primitives (2019):**
  https://doi.org/10.6028/nist.ir.8214 — the best single map of the threshold
  landscape and the standardization questions.
- **NIST Multi-Party Threshold Cryptography (MPTC) project:**
  https://csrc.nist.gov/projects/threshold-cryptography — follow for the live
  standardization effort and calls for feedback (a real contribution opportunity).

---

## Suggested sequenced reading order

A dependency-respecting path. Read for *ideas*, not every proof.

1. **A1 Shamir** → **A2 Feldman** → **A3 Pedersen** — the foundations; don't skip,
   they're short and everything references them.
2. **B1 Desmedt–Frankel** → **B2 Gennaro et al. DKG** — the conceptual core
   (compute-without-reconstructing; dealer-less generation and its bias pitfall).
3. **C1 Herzberg proactive** → **C2 CHURP** — reframes rotation; do your KMS
   rotation gap-analysis here.
4. **D3 FROST + RFC 9591** first (most practical), then **D4 Gennaro–Goldfeder
   ECDSA**; **D1 Shoup / D2 Boldyreva** as historical context as needed.
5. **B3 Tomescu / B4 Das** — scalability and the async network model (the "can I
   run this for real" papers).
6. **Track E (CONIKS → SEEMless → Parakeet)** — can be read independently whenever;
   most relevant if your KMS publishes identity→key mappings.
7. **Track F (FIPS 203 → hybrid/agility)** — read in parallel throughout; it's a
   requirement that cuts across everything else.

**Capstone exercise (ties to the Stage 5 checkpoint):** pick one key your KMS holds
singly (e.g., a signing key). Write a 1–2 page design note: which scheme from
Track D you'd use, how you'd generate it (Track B: dealer-less? sync or async?),
how you'd refresh it (Track C), and your PQC-agility plan (Track F). Name the
threat model and the new failure modes you've introduced. That note is a genuine
portfolio/interview artifact.

---

## Sources (verified 2026-12-19 unless marked pre-DOI)

- Shamir, How to Share a Secret, CACM 1979 — *[pre-DOI; ACM DL]*
- Feldman, Non-Interactive VSS, FOCS 1987 — *[pre-DOI; IEEE/ePrint]*
- Pedersen, Non-Interactive & IT-Secure VSS, CRYPTO 1991 — *[pre-DOI; Springer/ePrint]*
- Desmedt & Frankel, Threshold Cryptosystems, CRYPTO 1989 — *[pre-DOI; Springer]*
- Gennaro, Jarecki, Krawczyk, Rabin, Secure DKG (2007): https://doi.org/10.1007/s00145-006-0347-3
- Gurkan et al., Aggregatable DKG (2021): https://doi.org/10.1007/978-3-030-77870-5_6
- Abraham, Bacho, Loss, Stern, Nearly Quadratic Async DKG (PODC 2026): https://doi.org/10.1145/3796701.3815942
- Tomescu et al., Towards Scalable Threshold Cryptosystems (S&P 2020): https://doi.org/10.1109/sp40000.2020.00059
- Das, Xiang, Kokoris-Kogias, Ren, Practical Async High-threshold DKG (USENIX Sec 2023): https://www.usenix.org/system/files/usenixsecurity23-das.pdf
- Herzberg, Jarecki, Krawczyk, Yung, Proactive Secret Sharing, CRYPTO 1995 — *[pre-DOI; Springer/ePrint]*
- Maram et al., CHURP (CCS 2019): https://doi.org/10.1145/3319535.3363203
- Shoup, Practical Threshold Signatures, Eurocrypt 2000 — *[pre-DOI; Springer/ePrint]*
- Boldyreva, Threshold/Multi/Blind Signatures (GDH), PKC 2003 — *[pre-DOI; Springer/ePrint]*
- Komlo & Goldberg, FROST (SAC 2020): https://doi.org/10.1007/978-3-030-81652-0_2
- RFC 9591, FROST (2024): https://www.rfc-editor.org/rfc/rfc9591
- Gennaro & Goldfeder, Fast Multiparty Threshold ECDSA (CCS 2018): https://doi.org/10.1145/3243734.3243859
- Wong, Ma, Yin, Chow, Real Threshold ECDSA (NDSS 2023): https://doi.org/10.14722/ndss.2023.24817
- Melara et al., CONIKS (USENIX Sec 2015): https://www.usenix.org/conference/usenixsecurity15/technical-sessions/presentation/melara
- Chase, Deshpande, Ghosh, Malvai, SEEMless (CCS 2019): https://doi.org/10.1145/3319535.3363202
- Malvai et al., Parakeet (NDSS 2023): https://doi.org/10.14722/ndss.2023.24545
- NIST FIPS 203, ML-KEM (2024): https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf
- NISTIR 8214 (2019): https://doi.org/10.6028/nist.ir.8214
- NIST MPTC project: https://csrc.nist.gov/projects/threshold-cryptography
- IACR ePrint Archive (home for most of the above): https://eprint.iacr.org
