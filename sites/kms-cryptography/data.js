/* data.js — all study content for the KMS cryptography guided site.
 * Plain global script (no modules) so it loads from file:// without CORS issues.
 * Every link here was verified on 2026-12-19 (see the companion markdown artifacts).
 */
const COURSE = {
  title: "Cryptography for Key Management Systems",
  subtitle: "A guided, source-backed study path — foundations to research frontier",
  updated: "2026-12-19",
  intro: {
    goal: "Deep academic understanding of key management + career/research opportunities. Conceptual, self-paced.",
    note: "All sources were verified (title, author, year, working URL/DOI) on 2026-12-19. Items marked [pre-DOI] predate stable DOIs; find them via the listed venue or the IACR ePrint Archive. Check off sources as you read and checkpoints as you complete them — progress is saved in this browser only.",
    habit: "The one habit to build: always name the adversary and the security goal before evaluating any mechanism. A KMS answers \u201cwho can use which key, under what conditions, and what happens on compromise\u201d \u2014 meaningless without a threat model."
  },
  diagram: `graph TD
    A[Provable-security foundations] --> D[KMS design & operation]
    B[Applied primitives & protocols] --> D
    C[Systems, hardware & standards] --> D
    D --> E[Research frontier:<br/>threshold, DKG, transparency, PQC]`,
  stages: [
    {
      id: 1,
      title: "Provable-security foundations",
      tag: "The grammar",
      why: "Key management decisions (rotation, separation, wrapping, derivation) are only justifiable in terms of security definitions. Without the definitions you are pattern-matching to best-practice checklists.",
      sources: [
        { id: "s1-kl", title: "Katz & Lindell, Introduction to Modern Cryptography, 3rd ed. (CRC Press, 2021, 648pp)", url: "https://www.cs.umd.edu/~jkatz/imc.html", note: "The standard rigorous-but-readable graduate intro. Definitions-first." },
        { id: "s1-bs", title: "Boneh & Shoup, A Graduate Course in Applied Cryptography (free, maintained)", url: "https://crypto.stanford.edu/~dabo/cryptobook/", note: "Best free deep reference; leans applied, which suits a KMS builder." },
        { id: "s1-joy", title: "Rosulek, The Joy of Cryptography (free, MIT Press open access)", url: "https://www.joyofcryptography.com/", note: "Community favorite (r/cryptography); the cleanest free on-ramp to the provable-security mindset. A strong complement to Katz-Lindell." },
        { id: "s1-gold", title: "Goldreich, Foundations of Cryptography, Vols 1\u20132 (CUP, 2001/2004) \u2014 optional", url: "https://www.wisdom.weizmann.ac.il/~oded/foc-book.html", note: "Only if you want to go toward research-level theory." }
      ],
      concepts: [
        "Security definitions as games/experiments; the adversary model (CPA, CCA, chosen-message).",
        "Reductions and computational-hardness assumptions (what \u201csecure assuming factoring is hard\u201d buys you).",
        "IND-CPA vs IND-CCA, and why CCA matters the moment a key/ciphertext crosses a trust boundary.",
        "PRFs, PRPs, pseudorandomness \u2014 the abstraction under symmetric crypto.",
        "Information-theoretic vs computational security (sets up secret sharing later)."
      ],
      checkpoint: { id: "c1", text: "Write the IND-CCA game, and explain why a KMS that decrypts arbitrary wrapped keys on request is a CCA oracle \u2014 and what that implies for your wrap format." }
    },
    {
      id: 2,
      title: "Applied primitives & protocols",
      tag: "The vocabulary",
      why: "These are the objects a KMS stores, derives, wraps, and hands out.",
      sources: [
        { id: "s2-bs", title: "Boneh\u2013Shoup chapters: AEAD, hash functions, KDFs, PKE, key exchange, signatures", url: "https://crypto.stanford.edu/~dabo/cryptobook/", note: "Primary reading for this stage." },
        { id: "s2-hkdf", title: "RFC 5869 \u2014 HKDF (HMAC-based key derivation)", url: "https://www.rfc-editor.org/rfc/rfc5869", note: "Extract-then-expand; the modern KDF idiom." },
        { id: "s2-3394", title: "RFC 3394 \u2014 AES Key Wrap", url: "https://www.rfc-editor.org/rfc/rfc3394", note: "Canonical key-encrypting-key wrap primitive." },
        { id: "s2-5649", title: "RFC 5649 \u2014 AES Key Wrap with Padding", url: "https://www.rfc-editor.org/rfc/rfc5649", note: "Padded variant for arbitrary-length keys." },
        { id: "s2-108", title: "NIST SP 800-108 Rev. 1 \u2014 Key Derivation Using PRFs (HMAC/CMAC/KMAC)", url: "https://csrc.nist.gov/pubs/sp/800/108/r1/upd1/final", note: "Directly relevant to key hierarchies. A Rev. 2 pre-draft is open for comment (due 2026-12-18)." },
        { id: "s2-38", title: "NIST SP 800-38 series \u2014 block cipher modes (incl. 38D GCM, 38F key wrap)", url: "https://csrc.nist.gov/publications/sp800", note: "AEAD and key-wrap modes." }
      ],
      concepts: [
        "AEAD (AES-GCM, ChaCha20-Poly1305): confidentiality + integrity + associated data \u2014 where you bind key metadata/policy.",
        "KDFs and key hierarchies: root/master \u2192 key-encrypting-key (KEK) \u2192 data-encrypting-key (DEK). The backbone of envelope encryption.",
        "Key wrapping vs generic AEAD: why dedicated wrap modes exist.",
        "KEMs (modern framing of public-key key establishment) and key agreement (DH, ECDH).",
        "Nonce/IV management failures \u2014 a top real-world KMS/crypto bug class."
      ],
      checkpoint: { id: "c2", text: "Diagram the envelope-encryption path for one object in your KMS: where the DEK is generated, which KEK wraps it, what metadata is authenticated, and what an attacker who steals ciphertext+wrapped-DEK (but not the KEK) learns. Name the primitive at each arrow." }
    },
    {
      id: 3,
      title: "Key management as a discipline",
      tag: "The standards \u2014 your home turf",
      why: "This is your core domain and the shared vocabulary of every serious KMS team, auditor, and job interview in the space.",
      sources: [
        { id: "s3-57p1", title: "NIST SP 800-57 Part 1 Rev. 5 \u2014 Recommendation for Key Management: General (2020)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf", note: "Canonical reference: key types, lifecycle, cryptoperiods, protection requirements." },
        { id: "s3-57p1r6", title: "NIST SP 800-57 Part 1 Rev. 6 \u2014 initial public draft (2025-12-05)", url: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r6/ipd", note: "Read alongside Rev. 5 to see where the field is moving (comment period closed Feb 2026)." },
        { id: "s3-57p2", title: "NIST SP 800-57 Part 2 Rev. 1 \u2014 Best Practices for Key Management Organizations (2019)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57Pt2r1.pdf", note: "Policy and security-planning requirements. Under NIST review as of 2025." },
        { id: "s3-57p3", title: "NIST SP 800-57 Part 3 Rev. 1 \u2014 Application-Specific Guidance (2015)", url: "https://csrc.nist.gov/pubs/sp/800/57/pt3/r1/final", note: "Using crypto features of real systems. Under NIST review as of 2025." },
        { id: "s3-130", title: "NIST SP 800-130 \u2014 A Framework for Designing CKMS (2013)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-130.pdf", note: "Literally a design checklist \u2014 map each requirement onto your own system." },
        { id: "s3-152", title: "NIST SP 800-152 \u2014 A Profile for U.S. Federal CKMS (2015)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-152.pdf", note: "A worked, concrete instantiation of 800-130." }
      ],
      concepts: [
        "The key lifecycle: generation \u2192 distribution \u2192 storage \u2192 use \u2192 rotation \u2192 revocation \u2192 archival/escrow \u2192 destruction. Know the security goal at each transition.",
        "Cryptoperiods and why rotation helps (and the honest answer about when it doesn't).",
        "Key separation / key usage (a key should do one job) and key binding (metadata/policy authenticated with the key).",
        "Protection of metadata, not just key bits \u2014 a Rev. 5 emphasis.",
        "Mapping SP 800-130's documentation requirements onto a real architecture."
      ],
      checkpoint: { id: "c3", text: "Take SP 800-130's topic list and produce a one-page gap analysis of your current KMS: which requirements you meet, which you've implicitly skipped, and the threat-model justification for each skip. (Also an excellent interview artifact.)" }
    },
    {
      id: 4,
      title: "Where keys physically live",
      tag: "Hardware, TEEs, interop",
      why: "Academic soundness meets physical reality. Key compromise is usually a systems/hardware failure, not a broken cipher.",
      sources: [
        { id: "s4-fips140", title: "FIPS 140-3 / NIST CMVP \u2014 security requirements for cryptographic modules", url: "https://csrc.nist.gov/projects/cryptographic-module-validation-program", note: "The validation regime HSMs are certified against." },
        { id: "s4-pkcs11", title: "PKCS#11 v3.1 (OASIS Standard, 2023) \u2014 the \u201cCryptoki\u201d API for HSMs/tokens", url: "https://docs.oasis-open.org/pkcs11/pkcs11-spec/v3.1/os/pkcs11-spec-v3.1-os.html", note: "Read the object/session/mechanism model." },
        { id: "s4-kmip", title: "KMIP v3.0 (OASIS CSD02, 2026) \u2014 the KMS interoperability wire protocol", url: "https://docs.oasis-open.org/kmip/kmip-spec/v3.0/kmip-spec-v3.0.html", note: "Latest ratified line is v2.x; v3.0 is in committee draft." },
        { id: "s4-cmp", title: "Kuzminykh, Ghita, Shiaeles \u2014 Comparative Analysis of Cryptographic KMS (2020)", url: "https://arxiv.org/pdf/2109.09905", note: "Open-access survey/context." },
        { id: "s4-auto", title: "Automotive HSMs \u2014 Architectural Challenges and Security Implications (2026)", url: "https://arxiv.org/pdf/2608.25216", note: "Good embedded/root-of-trust framing." },
        { id: "s4-sgx", title: "Brorsson et al. \u2014 On the Suitability of Using SGX for Secure Key Storage in the Cloud (2020)", url: "https://portal.research.lu.se/files/80413111/TrustBus2020_paper_11_1_.pdf", note: "TEE threat-model realism." }
      ],
      concepts: [
        "HSM trust model: what a FIPS 140-3 level actually guarantees vs. what people assume; tamper response; key never leaves in cleartext.",
        "TEEs (SGX, TrustZone, SEV, TDX) vs HSMs: different threat models, different failure modes (side channels!).",
        "PKCS#11 object model and why API-level attacks (key-wrapping/\u201cdecrypt as wrap\u201d confusions) are a real literature.",
        "KMIP and interop: how a KMS exposes lifecycle operations over the wire.",
        "Root of trust / key hierarchy anchored in hardware."
      ],
      checkpoint: { id: "c4", text: "Explain the difference between \u201cthe key is in an HSM\u201d and \u201cthe key is safe\u201d against: (a) a cloud insider, (b) a compromised app server with a valid PKCS#11 session, (c) a side-channel attacker. Different answers for each \u2014 that's the point." }
    },
    {
      id: 5,
      title: "Distributing trust",
      tag: "The research frontier & the opportunities",
      why: "Where modern key management is going, where most open research is, and where career differentiation lies. The theme: no single party or device should ever hold a usable key. A full annotated reading list for this stage is on the Reading List page.",
      sources: [
        { id: "s5-8214", title: "NISTIR 8214 \u2014 Threshold Schemes for Cryptographic Primitives (2019)", url: "https://doi.org/10.6028/nist.ir.8214", note: "The best single map of the threshold landscape." },
        { id: "s5-mptc", title: "NIST Multi-Party Threshold Cryptography (MPTC) project", url: "https://csrc.nist.gov/projects/threshold-cryptography", note: "Follow for the live standardization effort \u2014 a real contribution opportunity." },
        { id: "s5-dkg", title: "Gennaro, Jarecki, Krawczyk, Rabin \u2014 Secure Distributed Key Generation (2007)", url: "https://doi.org/10.1007/s00145-006-0347-3", note: "The canonical dealer-less DKG; fixes a subtle bias flaw." },
        { id: "s5-frost", title: "Komlo & Goldberg \u2014 FROST (SAC 2020); now RFC 9591 (2024)", url: "https://www.rfc-editor.org/rfc/rfc9591", note: "The threshold-Schnorr design that reached standardization." },
        { id: "s5-fips203", title: "NIST FIPS 203 \u2014 ML-KEM (2024)", url: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf", note: "Standardized lattice KEM; your PQC key-establishment target." }
      ],
      concepts: [
        "(t,n) secret sharing and the leap to computing with a key nobody reconstructs (threshold signing/decryption).",
        "DKG: generating a shared key with no trusted dealer; honest-but-curious vs Byzantine; synchronous vs asynchronous.",
        "Proactive secret sharing: refreshing shares so an attacker must compromise t parties within one epoch \u2014 the rigorous version of rotation.",
        "Threshold signatures as the modern alternative to a single HSM-held signing key (custody, CAs, validators).",
        "Key transparency as accountability for the identity\u2192key binding problem your KMS implicitly solves.",
        "PQC migration: hybrid KEMs; crypto-agility as a KMS design requirement."
      ],
      checkpoint: { id: "c5", text: "Pick one key your KMS holds singly (e.g., a signing key). Sketch how a threshold version changes the compromise story: how many parties must an attacker control, what breaks the liveness/safety tradeoff, and what new failure modes (share refresh, network model) you've introduced." }
    },
    {
      id: 6,
      title: "Adversarial reality & side channels",
      tag: "Keep yourself honest",
      why: "Keys leak through implementation, not math. Also a rich, publishable research area.",
      sources: [
        { id: "s6-eprint", title: "IACR ePrint Archive \u2014 set a feed filter for your topics", url: "https://eprint.iacr.org", note: "Where most of this literature appears first and free." }
      ],
      concepts: [
        "Side-channel attacks: timing, cache (Flush+Reload), power; constant-time implementation discipline.",
        "Fault attacks and why signing is especially fragile.",
        "API attacks on key-management interfaces (the PKCS#11 attack literature).",
        "Randomness failures (entropy at key-generation time \u2014 a recurring KMS CVE theme).",
        "Formal verification of protocols/implementations (Tamarin, ProVerif, HACL*/verified crypto)."
      ],
      checkpoint: { id: "c6", text: "For your KMS's key-generation path, write the entropy story end to end: source, seeding, failure detection. Most real breaks in KMS history trace here." }
    }
  ],
  // Stage 5 deep-dive reading list.
  readingTracks: [
    {
      id: "A", name: "Foundations: secret sharing & VSS",
      blurb: "Honest-dealer \u2192 verify-the-dealer \u2192 information-theoretic secrecy.",
      papers: [
        { id: "r-shamir", cite: "Shamir \u2014 How to Share a Secret (CACM 1979) [pre-DOI; ACM DL]", url: "", what: "The ~2-page origin of (t,n) threshold secret sharing via polynomial interpolation.", take: "Any t of n shares reconstruct; any t\u22121 reveal nothing (information-theoretic).", kms: "Cleanest model for \u201csplit a master key so no one custodian holds it\u201d \u2014 but assumes an honest dealer." },
        { id: "r-feldman", cite: "Feldman \u2014 Non-Interactive VSS (FOCS 1987) [pre-DOI; IEEE/ePrint]", url: "", what: "Adds verifiability via homomorphic (discrete-log) commitments to the polynomial coefficients.", take: "Shareholders can check consistency \u2014 defends against a malicious dealer.", kms: "The jump from \u201ctrust the dealer\u201d to \u201cverify the dealer.\u201d Prerequisite for dealer-less generation." },
        { id: "r-pedersen", cite: "Pedersen \u2014 Non-Interactive & IT-Secure VSS (CRYPTO 1991) [pre-DOI; Springer/ePrint]", url: "", what: "VSS whose secrecy is information-theoretic, using Pedersen commitments.", take: "Feldman leaks a commitment to the secret; Pedersen does not.", kms: "Knowing which VSS flavor a DKG builds on tells you exactly what secrecy you inherit." }
      ]
    },
    {
      id: "B", name: "Threshold cryptosystems & DKG",
      blurb: "Compute-without-reconstructing; dealer-less generation; scalable/async variants.",
      papers: [
        { id: "r-df", cite: "Desmedt & Frankel \u2014 Threshold Cryptosystems (CRYPTO 1989) [pre-DOI; Springer]", url: "", what: "Coined the field: distribute a private key so decryption/signing needs t parties, key never reconstructed.", take: "The leap from sharing a static secret to computing with a key that is never assembled.", kms: "The alternative to a single HSM-held private key \u2014 read it to internalize why that exists." },
        { id: "r-gennaro", cite: "Gennaro, Jarecki, Krawczyk, Rabin \u2014 Secure DKG (J. Cryptology 2007; Eurocrypt 1999)", url: "https://doi.org/10.1007/s00145-006-0347-3", what: "Canonical DKG with no trusted dealer; fixes a subtle bias in naive parallel-VSS constructions.", take: "DKG is not just parallel VSS \u2014 adversarial contributions can bias the key unless you're careful.", kms: "The correctness/bias pitfall you must not reinvent when generating a key across nodes/HSMs." },
        { id: "r-tomescu", cite: "Tomescu et al. \u2014 Towards Scalable Threshold Cryptosystems (IEEE S&P 2020)", url: "https://doi.org/10.1109/sp40000.2020.00059", what: "Scales threshold cryptosystems to large n via fast polynomial-commitment/interpolation (BLS).", take: "Classical schemes are ~O(n\u00b2); real committees need this engineering.", kms: "Bridges theory and \u201ccan I run this at committee scale.\u201d" },
        { id: "r-das", cite: "Das, Xiang, Kokoris-Kogias, Ren \u2014 Practical Async High-threshold DKG (USENIX Sec 2023)", url: "https://www.usenix.org/system/files/usenixsecurity23-das.pdf", what: "DKG in the asynchronous network model (no timing assumptions) at high threshold, practically.", take: "Sync-vs-async is the biggest determinant of real-world robustness; async matches adversarial networks.", kms: "If your nodes span unreliable networks, synchronous DKG assumptions can be a latent liveness/safety bug." }
      ]
    },
    {
      id: "C", name: "Proactive & dynamic-committee sharing",
      blurb: "Rotation done rigorously, plus committee churn.",
      papers: [
        { id: "r-herzberg", cite: "Herzberg, Jarecki, Krawczyk, Yung \u2014 Proactive Secret Sharing (CRYPTO 1995) [pre-DOI]", url: "", what: "Periodically re-randomizes shares (same secret) so an attacker must corrupt t parties within one epoch.", take: "What key rotation should mean cryptographically: it bounds the adversary's time window.", kms: "Directly reframes your rotation story \u2014 compare it to what your KMS actually does today." },
        { id: "r-churp", cite: "Maram et al. \u2014 CHURP: Dynamic-Committee Proactive Secret Sharing (CCS 2019)", url: "https://doi.org/10.1145/3319535.3363203", what: "Proactive sharing where committee membership itself can change between epochs, with low communication.", take: "Real systems lose/add nodes; static-committee schemes don't survive churn.", kms: "The model you need if keys are custodied by a changing set of nodes/operators." }
      ]
    },
    {
      id: "D", name: "Threshold signatures (the deployed edge)",
      blurb: "RSA \u2192 BLS \u2192 Schnorr/FROST \u2192 ECDSA. FROST/RFC 9591 is the practical default.",
      papers: [
        { id: "r-shoup", cite: "Shoup \u2014 Practical Threshold Signatures (Eurocrypt 2000) [pre-DOI; Springer/ePrint]", url: "", what: "The classic practical threshold RSA signature scheme.", take: "Shows threshold signing is deployable, not just theoretical.", kms: "RSA-based CAs / signing services map naturally onto this." },
        { id: "r-boldyreva", cite: "Boldyreva \u2014 Threshold/Multi/Blind Signatures from GDH (PKC 2003) [pre-DOI]", url: "", what: "Threshold BLS \u2014 signatures that aggregate cleanly and are non-interactive to combine.", take: "BLS aggregation makes threshold signing unusually simple; why validators adopted it.", kms: "The reference point if you want the least-chatty threshold signing." },
        { id: "r-frost", cite: "Komlo & Goldberg \u2014 FROST (SAC 2020); RFC 9591 (2024)", url: "https://www.rfc-editor.org/rfc/rfc9591", what: "Round-optimized threshold Schnorr with preprocessing; effectively two-round signing.", take: "The design that moved threshold signing to standardized and implementable. The RFC is the key practical document.", kms: "Likely your default target for threshold signing. Read the paper for why, the RFC for how." },
        { id: "r-gg", cite: "Gennaro & Goldfeder \u2014 Fast Multiparty Threshold ECDSA (CCS 2018)", url: "https://doi.org/10.1145/3243734.3243859", what: "Practical threshold ECDSA (the hard case) with no trusted setup.", take: "ECDSA dominates deployed systems, so thresholdizing it is high-impact and subtle.", kms: "Launched the practical line for custody/wallets. Follow up with identifiable-abort work (e.g. CGGMP'20) before deploying \u2014 real security subtleties exist." }
      ]
    },
    {
      id: "E", name: "Key transparency",
      blurb: "Accountability for identity\u2192key bindings; deployed in E2E messaging.",
      papers: [
        { id: "r-coniks", cite: "Melara et al. \u2014 CONIKS: Bringing Key Transparency to End Users (USENIX Sec 2015)", url: "https://www.usenix.org/conference/usenixsecurity15/technical-sessions/presentation/melara", what: "A key directory that commits to its bindings; users verify their own key wasn't equivocated, with privacy.", take: "You can hold a key server accountable without fully trusting it (privacy-preserving append-only authenticated dictionary).", kms: "If your KMS publishes/maps public keys, this is the founding transparency paper auditors increasingly want." },
        { id: "r-seemless", cite: "Chase, Deshpande, Ghosh, Malvai \u2014 SEEMless (CCS 2019)", url: "https://doi.org/10.1145/3319535.3363202", what: "A more efficient, formally-analyzed key-transparency directory (verifiable append-only history, strong privacy).", take: "Tightens CONIKS; introduces machinery (append-only ZK sets) later systems reuse.", kms: "The design most production key-transparency systems descend from." },
        { id: "r-parakeet", cite: "Malvai et al. \u2014 Parakeet: Practical Key Transparency (NDSS 2023)", url: "https://doi.org/10.14722/ndss.2023.24545", what: "A deployed-scale key-transparency design (compaction, storage, distributed operation).", take: "The gap between a transparency scheme and a service at billions of users is mostly systems engineering.", kms: "Read for the operational reality of running transparency, not just the crypto." }
      ]
    },
    {
      id: "F", name: "Post-quantum key establishment & agility",
      blurb: "ML-KEM; hybrid; crypto-agility as a first-class KMS requirement.",
      papers: [
        { id: "r-fips203", cite: "NIST FIPS 203 \u2014 ML-KEM (2024)", url: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf", what: "The standardized lattice KEM (from CRYSTALS-Kyber) for quantum-resistant key establishment.", take: "KEM, not key-agreement: understand encapsulate/decapsulate and how the shared secret feeds a KDF.", kms: "Your PQC migration target. Consider key sizes, storage, and where it slots into your hierarchy." },
        { id: "r-hybrid", cite: "Hybrid key establishment & crypto-agility (IETF CFRG / TLS WG, NIST guidance)", url: "https://datatracker.ietf.org/rg/cfrg/about/", what: "Combining a classical (ECDH) and a PQC KEM so you're safe if either holds.", take: "Nobody flips a switch to pure PQC; hybrids are the transition. The real problem is crypto-agility.", kms: "Treat agility as first-class: algorithm IDs in key metadata, versioned wrap formats, migration paths." }
      ]
    }
  ],
  readingOrder: [
    "A1 Shamir \u2192 A2 Feldman \u2192 A3 Pedersen (foundations; short, everything references them).",
    "B1 Desmedt\u2013Frankel \u2192 B2 Gennaro DKG (conceptual core: compute-without-reconstructing; dealer-less + bias pitfall).",
    "C1 Herzberg \u2192 C2 CHURP (reframes rotation; do your rotation gap-analysis here).",
    "D3 FROST + RFC 9591 first, then D4 Gennaro\u2013Goldfeder ECDSA; D1 Shoup / D2 Boldyreva as context.",
    "B3 Tomescu / B4 Das (scalability and the async model \u2014 the \u201ccan I run this\u201d papers).",
    "Track E (CONIKS \u2192 SEEMless \u2192 Parakeet) \u2014 independent; most relevant if you publish identity\u2192key maps.",
    "Track F (FIPS 203 \u2192 hybrid/agility) \u2014 read in parallel throughout; it cuts across everything."
  ],
  capstone: "Pick one key your KMS holds singly (e.g., a signing key). Write a 1\u20132 page design note: which Track-D scheme you'd use, how you'd generate it (Track B: dealer-less? sync or async?), how you'd refresh it (Track C), and your PQC-agility plan (Track F). Name the threat model and the new failure modes you've introduced. That note is a genuine portfolio/interview artifact.",
  community: [
    { name: "IACR ePrint Archive", url: "https://eprint.iacr.org", note: "Most papers here first and free. Set a filter for \u201cthreshold,\u201d \u201ckey management,\u201d \u201cdistributed key generation.\u201d" },
    { name: "Real World Crypto (RWC)", url: "https://rwc.iacr.org/", note: "IACR event bridging research and deployed systems \u2014 the single best venue to track for KMS-relevant work. Watch the recordings." },
    { name: "IACR conferences", url: "https://iacr.org/", note: "CRYPTO, Eurocrypt, Asiacrypt (theory); CHES (hardware/embedded \u2014 directly KMS-relevant); PKC, TCC, FSE." },
    { name: "Systems-security venues", url: "https://www.usenix.org/conferences", note: "USENIX Security, ACM CCS, IEEE S&P (\u201cOakland\u201d), NDSS \u2014 where HSM/TEE/KMS systems papers land." },
    { name: "NIST crypto projects", url: "https://csrc.nist.gov/projects", note: "MPTC, PQC, the SP 800-57 Rev 6 comment process. Commenting on drafts is a legitimate, visible way to build a reputation." },
    { name: "OASIS (KMIP, PKCS#11)", url: "https://www.oasis-open.org/", note: "The interoperability/API standards bodies for KMS." },
    { name: "IETF CFRG", url: "https://datatracker.ietf.org/rg/cfrg/about/", note: "Crypto Forum Research Group \u2014 where applied crypto becomes RFCs (HKDF, FROST, hybrid KEX)." }
  ],
  researchIntro: {
    lede: "Open research directions in key management, framed for a Masters or PhD. Each is genuinely active (anchored to recent primary work), with a narrower Masters angle and a PhD-scale angle.",
    mastersVsPhd: "Rough guide, not a rule. A Masters contribution is usually narrower and bounded: a focused implementation + rigorous evaluation, a reproducible benchmark/SoK, a security analysis of one deployed system, or extending one scheme. A PhD contribution is novel and sustained over years: a new scheme with proofs, a new security model/attack class, or a systems artifact that redefines what is feasible \u2014 typically 3+ papers forming a coherent thesis.",
    disclaimer: "This is research-literacy guidance, not formal supervision. Topic viability depends heavily on advisor/lab fit, your math/systems background, and what is already in submission (check IACR ePrint for the newest, often unpublished, work before committing). Talk to potential supervisors early \u2014 the best topic is one where a specific lab has momentum and funding.",
    proposalTips: [
      "State the adversary model and security goal first \u2014 a crisp threat model is half a crypto proposal.",
      "Find the gap, not the topic: read the 'future work' / 'limitations' sections of the 3\u20135 most recent papers in an area; that is where open problems are named by the people closest to them.",
      "Scope to a falsifiable claim you can evaluate (a proof, a benchmark, an attack, a formal model) within your degree's time budget.",
      "Prefer areas with an active standardization or deployment pull (NIST MPTC/PQC, IETF, real KMS products) \u2014 it funds the work and makes it matter."
    ]
  },
  researchTopics: [
    {
      id: "rt-tpqc", title: "Threshold post-quantum signatures & KEMs", builds: "Stage 5", heat: "Very active",
      question: "Classical threshold schemes (FROST, threshold ECDSA/BLS) rely on discrete-log structure that quantum computers break. Making threshold signing/decryption work efficiently over lattice (ML-DSA/ML-KEM-style) assumptions \u2014 with distributed key generation, robustness, and small signatures \u2014 is largely open.",
      why: "NIST standardized ML-KEM/ML-DSA (2024) but not their threshold variants; the NIST MPTC project is actively soliciting work here. Lattice noise and rejection sampling make naive thresholdizing blow up in rounds and size. A 2026 PhD thesis and fresh preprints exist but practicality is unsettled \u2014 a textbook 'wide open' space.",
      anchors: [
        { cite: "De Sclavis, Nardelli, Pedicini \u2014 Thresholding Post-Quantum Signatures (2026)", url: "https://arxiv.org/pdf/2608.26792" },
        { cite: "Niot \u2014 Achieving Practical Post-Quantum Threshold Signatures from Lattices (PhD thesis, 2026)", url: "https://theses.fr/2026URENS017/document" },
        { cite: "NIST Multi-Party Threshold Cryptography (MPTC) project", url: "https://csrc.nist.gov/projects/threshold-cryptography" }
      ],
      masters: "Implement and benchmark an existing lattice threshold signature prototype; characterize its round complexity, signature/share sizes, and failure modes vs. a FROST baseline.",
      phd: "Design a new lattice threshold signature or KEM with dealer-less DKG and provable security (incl. robustness/identifiable abort) that materially beats the state of the art in rounds or size."
    },
    {
      id: "rt-adkg", title: "Asynchronous & scalable distributed key generation", builds: "Stage 5", heat: "Active",
      question: "Can DKG run efficiently with no timing assumptions (asynchronous network), at large committee size, tolerating Byzantine faults \u2014 with low communication and fast reconfiguration?",
      why: "Still being actively improved: communication cost and liveness under asynchrony are open. The gap between synchronous theory and the adversarial, partitionable networks real KMS nodes live on is exactly where latent safety/liveness bugs hide.",
      anchors: [
        { cite: "Das, Xiang, Kokoris-Kogias, Ren \u2014 Practical Asynchronous High-threshold DKG (USENIX Security 2023)", url: "https://www.usenix.org/system/files/usenixsecurity23-das.pdf" },
        { cite: "Abraham, Bacho, Loss, Stern \u2014 Nearly Quadratic Asynchronous DKG from Recursive Consensus (PODC 2026)", url: "https://doi.org/10.1145/3796701.3815942" }
      ],
      masters: "Reproduce and stress-test an async DKG implementation under injected network partitions and crash/Byzantine faults; measure where its guarantees degrade.",
      phd: "New async DKG with improved communication/round complexity or dynamic reconfiguration, with formal proofs in a realistic network/adversary model."
    },
    {
      id: "rt-agility", title: "PQC migration & crypto-agility for key management", builds: "Stage 3 + 5", heat: "Active, applied",
      question: "How should a KMS represent, negotiate, and swap algorithms (hybrid classical+PQC) without re-architecting \u2014 including key metadata, versioned wrap formats, and safe migration of long-lived keys? 'Harvest-now-decrypt-later' makes this urgent for data at rest.",
      why: "The research-challenges agenda was named years ago and is still largely unsolved in practice; FIPS 203/204 (2024) turned it from theory into an engineering/standards problem with many open sub-questions (agility metrics, migration correctness, performance).",
      anchors: [
        { cite: "Ott, Peikert et al. \u2014 Identifying Research Challenges in PQC Migration and Cryptographic Agility (2019)", url: "https://arxiv.org/pdf/1909.07353" },
        { cite: "NIST FIPS 203 \u2014 ML-KEM (2024)", url: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf" }
      ],
      masters: "Design a crypto-agility layer for an open-source KMS (algorithm IDs in key metadata, hybrid wrap format) and evaluate migration correctness + overhead.",
      phd: "A formal model of crypto-agility and provably-safe migration for long-lived keys, or metrics/mechanisms that make agility measurable and verifiable across a key hierarchy."
    },
    {
      id: "rt-kt", title: "Key transparency at scale (and post-quantum)", builds: "Stage 5", heat: "Active, deploying",
      question: "How do you make identity\u2192key bindings auditable at billions of users with strong privacy, efficient auditing without heavy gossip, and post-quantum-secure authenticated data structures?",
      why: "Moving from research into real E2E-messaging deployments, which surfaces open problems in storage/compaction, third-party auditing models, formal verification of the whole system, and PQC-secure commitments.",
      anchors: [
        { cite: "Malvai et al. \u2014 Parakeet: Practical Key Transparency (NDSS 2023)", url: "https://doi.org/10.14722/ndss.2023.24545" },
        { cite: "Chase, Deshpande, Ghosh, Malvai \u2014 SEEMless (CCS 2019)", url: "https://doi.org/10.1145/3319535.3363202" }
      ],
      masters: "Formally model or empirically audit a deployed key-transparency protocol; quantify the client-side verification and storage costs.",
      phd: "A key-transparency system with a new privacy/efficiency tradeoff, post-quantum-secure data structures, or a machine-checked security proof of an end-to-end deployment."
    },
    {
      id: "rt-proactive", title: "Proactive & dynamic-committee security for long-term custody", builds: "Stage 5", heat: "Active",
      question: "How do you keep a shared key secure for years against a mobile adversary while the custodian set churns \u2014 refreshing shares with minimal communication and strong robustness?",
      why: "This is the rigorous version of 'rotation.' Dynamic committees (nodes joining/leaving) and low-communication refresh are still being pushed; directly relevant to blockchain custody, CAs, and any long-lived KMS key.",
      anchors: [
        { cite: "Maram et al. \u2014 CHURP: Dynamic-Committee Proactive Secret Sharing (CCS 2019)", url: "https://doi.org/10.1145/3319535.3363203" },
        { cite: "Hemenway, Noble, Rabin \u2014 Proactive Secret Sharing with Constant Communication (TCC 2023)", url: "https://doi.org/10.1007/978-3-031-48618-0_12" }
      ],
      masters: "Implement a dynamic-committee proactive scheme and measure refresh cost / availability under churn.",
      phd: "New proactive secret sharing with better communication, asynchrony, or post-quantum share refresh, with proofs against a mobile Byzantine adversary."
    },
    {
      id: "rt-formal", title: "Formal verification of key-management protocols & APIs", builds: "Stage 4 + 6", heat: "Growing",
      question: "Can we machine-check the security of KMS interfaces and protocols \u2014 PKCS#11/KMIP operation sets, key-wrapping APIs, lifecycle state machines \u2014 and ship verified implementations, closing the long-known API-level attack classes?",
      why: "API attacks on key-management interfaces (e.g. wrap/decrypt confusions) are a recurring, under-formalized problem. High-assurance crypto (Tamarin/ProVerif models, verified implementations) is a maturing but under-applied toolset in the KMS setting.",
      anchors: [
        { cite: "PKCS#11 v3.1 (OASIS, 2023) \u2014 the API surface to model", url: "https://docs.oasis-open.org/pkcs11/pkcs11-spec/v3.1/os/pkcs11-spec-v3.1-os.html" },
        { cite: "IACR ePrint Archive (search: PKCS#11, API security, Tamarin)", url: "https://eprint.iacr.org" }
      ],
      masters: "Build a Tamarin/ProVerif model of a subset of PKCS#11 or KMIP and check for known key-extraction attacks.",
      phd: "A verified key-management API / lifecycle with machine-checked security, or a general framework that rules out the API attack class by construction."
    },
    {
      id: "rt-hw", title: "Hardware roots of trust: PUFs, TEEs, side channels", builds: "Stage 4 + 6", heat: "Active (incl. embedded/IoT)",
      question: "Can keys be generated/stored from hardware roots of trust (PUFs) or in TEEs with proven resistance to side-channel/fault attacks, reliable key reconstruction, and a sound threat model \u2014 especially on constrained and automotive/IoT devices?",
      why: "PUF-based key generation needs fuzzy extractors with strong entropy guarantees; TEEs (SGX/TrustZone) have a documented history of side-channel breaks. The physical-security-meets-PQC frontier is explicitly open.",
      anchors: [
        { cite: "Shamsoshoara et al. \u2014 Survey on PUF-based security for IoT (2020)", url: "https://doi.org/10.1016/j.comnet.2020.107593" },
        { cite: "Chowdhury et al. \u2014 Physical Security in the Post-Quantum Era: SCA, RNGs, PUFs (2021)", url: "https://arxiv.org/pdf/2005.04344" },
        { cite: "Brorsson et al. \u2014 On the Suitability of SGX for Secure Key Storage in the Cloud (2020)", url: "https://portal.research.lu.se/files/80413111/TrustBus2020_paper_11_1_.pdf" }
      ],
      masters: "Evaluate a PUF key-generation pipeline (entropy, bit-error rate, helper-data leakage) or a TEE key-store against a specific side-channel.",
      phd: "A provably side-channel/fault-resistant hardware key store, or PUF+fuzzy-extractor constructions with rigorous entropy and post-quantum security guarantees."
    },
    {
      id: "rt-cloud", title: "Cloud, multi-tenant & secrets management at scale", builds: "Stage 3 + 4", heat: "Applied, systems",
      question: "How do you provide strong cross-tenant key isolation, policy/access-control correctness, and auditable key use in cloud KMS and orchestrators (Kubernetes/secret stores) \u2014 ideally with confidential computing and formal policy guarantees?",
      why: "Secrets sprawl and misconfiguration are dominant real-world failure modes; the academic treatment (formal policy models, isolation proofs, SoKs) lags practice. A good home for systems-leaning or applied-security researchers.",
      anchors: [
        { cite: "Shamim, Bhuiyan, Rahman \u2014 XI Commandments of Kubernetes Security: a SoK (SecDev 2020)", url: "https://arxiv.org/pdf/2006.15275" },
        { cite: "Mo, Tarkhani, Haddadi \u2014 ML with Confidential Computing: a SoK (ACM CSUR 2024)", url: "https://arxiv.org/pdf/2208.10134" }
      ],
      masters: "Empirically study secret-management misconfigurations across real deployments, or benchmark a confidential-computing-backed KMS design.",
      phd: "A formal model of multi-tenant key isolation / policy correctness with proofs, or a new architecture that provably confines key use under a realistic cloud threat model."
    }
  ],
  blog: {
    lede: "Writing is the fastest way to find the holes in your understanding. These prompts turn each stage's concepts and checkpoints into publishable posts - using your KMS-practitioner vantage point as the angle that makes them worth reading.",
    principle: "If you can't explain it simply, you don't understand it (the Feynman test). Explaining forces every implicit step to become explicit - which is exactly where misunderstandings hide. Learning in public also builds a visible track record for the opportunities you're after.",
    types: [
      { name: "Explainer", desc: "Teach one concept to a smart non-expert. Consolidates - you discover the step you were hand-waving. One idea, one diagram, done." },
      { name: "Teardown", desc: "Apply concepts to a real system, standard, or paper. Synthesis - you connect theory to artifacts and usually find a subtlety the source glossed over." },
      { name: "Argument", desc: "Take a defensible position and defend it, steelmanning the other side. Evaluation - the deepest level, where original thinking shows and readers engage." }
    ],
    tips: [
      "Cite primary sources (the standard, the paper, the RFC) and link them - it keeps you honest and makes the post trustworthy.",
      "Include one diagram or worked example per post; if you can't draw it, you don't fully get it yet.",
      "End every post with 'What I'm still unsure about' - it invites correction and marks your growth over time.",
      "Ship small and often: a tight 800-word explainer beats an unpublished 5,000-word magnum opus.",
      "Every stage checkpoint in this site is already an essay prompt - start there."
    ],
    series: { title: "Thresholdizing my KMS", desc: "a multi-part series taking one signing key from single-HSM custody to a threshold scheme: dealer-less generation (DKG), proactive refresh, and a PQC-agility plan - mirroring the Stage 5 capstone, one post per step." },
    topics: [
      { id: "bk1", title: "IND-CCA, explained with a key-wrap oracle", type: "Explainer", level: "Starter", ties: "Stage 1", angle: "Teach IND-CCA using your own KMS unwrap endpoint as the decryption oracle; show why an unauthenticated unwrap turns your service into an attacker's tool.", proves: "You can turn a formal definition into a concrete system consequence." },
      { id: "bk2", title: "Envelope encryption from first principles", type: "Explainer", level: "Starter", ties: "Stage 2", angle: "Build the root -> KEK -> DEK hierarchy with one diagram; spell out what each layer defends and what an attacker who steals the ciphertext + wrapped DEK (but not the KEK) actually learns.", proves: "Command of key hierarchies and of binding metadata via associated data." },
      { id: "bk3", title: "Secret sharing in two pages: Shamir, then why it isn't enough", type: "Explainer", level: "Core", ties: "Stage 5", angle: "Derive Shamir from the polynomial up, then show why the honest-dealer assumption fails and VSS exists.", proves: "You grasp the foundation and, more importantly, its limits." },
      { id: "bk4", title: "'It's in an HSM' is not a threat model", type: "Explainer", level: "Core", ties: "Stage 4", angle: "Walk one key through three adversaries: a cloud insider, a compromised app with a valid PKCS#11 session, and a side-channel attacker. Different answers each time.", proves: "Threat-model reasoning that goes past the compliance checkbox." },
      { id: "bk5", title: "Reading SP 800-130 as a checklist against my own KMS", type: "Teardown", level: "Core", ties: "Stage 3", angle: "A public gap analysis of a (real or sanitized) KMS against the framework: what you meet, what you skip, and the threat-model reason for each skip.", proves: "You can operationalize a standard - and it doubles as a hiring signal." },
      { id: "bk6", title: "FROST, built up from Shamir", type: "Teardown", level: "Ambitious", ties: "Stage 5", angle: "Shamir -> threshold Schnorr -> what RFC 9591 actually standardized; land the 'aha' of signing without ever reconstructing the key.", proves: "You can teach a frontier primitive from fundamentals." },
      { id: "bk7", title: "The DKG bias bug nobody warns you about", type: "Teardown", level: "Ambitious", ties: "Stage 5", angle: "Why naively running n VSS instances in parallel biases the shared key, and precisely what Gennaro et al. fixed.", proves: "You read a hard paper and extracted the crux." },
      { id: "bk8", title: "Key transparency for a KMS person", type: "Teardown", level: "Core", ties: "Stage 5", angle: "What CONIKS -> Parakeet actually solve, mapped onto the identity-to-key binding problem your KMS already has implicitly.", proves: "You connect a messaging-world idea to your own domain." },
      { id: "bk9", title: "Why single-party key custody is the wrong default in 2026", type: "Argument", level: "Ambitious", ties: "Stage 5", angle: "Make the threshold case - and be honest about the new failure modes (share refresh, network model) you take on in exchange.", proves: "You can argue a position and steelman the counter-argument." },
      { id: "bk10", title: "Your 'key rotation' probably isn't what you think it is", type: "Argument", level: "Core", ties: "Stage 5", angle: "Calendar rotation vs proactive secret sharing (Herzberg): what each actually bounds about the adversary.", proves: "You distinguish security folklore from the rigorous property." },
      { id: "bk11", title: "Crypto-agility is a KMS design requirement, not a feature", type: "Argument", level: "Core", ties: "Stage 6", angle: "Algorithm IDs in key metadata, versioned wrap formats, hybrid PQC migration - argue it belongs in the core design, not bolted on later.", proves: "You translate PQC pressure into concrete architecture." },
      { id: "bk12", title: "The entropy story nobody writes down", type: "Argument", level: "Core", ties: "Stage 6", angle: "Audit a key-generation path end to end (source, seeding, failure detection) and argue that this unglamorous spot is where most real KMS breaks live.", proves: "Investigative rigor on the failure mode people ignore." }
    ]
  }
};
