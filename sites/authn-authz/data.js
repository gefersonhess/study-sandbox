/* data.js — all study content for the Authentication & Authorization guided site.
 * Plain global script (no modules) so it loads from file:// without CORS issues.
 * Every link here was verified on 2026-12-19 unless marked [classic] (pre-DOI;
 * find via the named venue or DBLP). UTF-8; index.html declares charset utf-8.
 */
const COURSE = {
  title: "Authentication & Authorization",
  subtitle: "A guided, source-backed study path — foundations, formal analysis, access-control models, and the research frontier",
  updated: "2026-12-19",
  intro: {
    goal: "Deep academic understanding of authentication AND authorization + research/career opportunities. Conceptual, self-paced. Assumes a solid authentication background, so it goes deep on formal models, federation, authorization theory/systems, and the frontier.",
    note: "All sources were verified (title, author, year, working URL/DOI) on 2026-12-19. Items marked [classic] predate stable DOIs; find them via the named venue or DBLP. Check off sources as you read and checkpoints as you complete them — progress is saved in this browser only.",
    habit: "The one habit to build: authentication answers 'who are you?'; authorization answers 'what may you do?'. Keep them separate, and always name the threat model (network attacker? malicious/compromised IdP or RP? phishing? stolen token? XSS/CSRF?) before judging any mechanism. Most real-world breaks live in the gap between the two."
  },
  diagram: `graph TD
    A[Entity authentication<br/>& AKE foundations] --> D[Identity & access systems]
    B[Federation & tokens<br/>OAuth / OIDC / SAML] --> D
    C[Authorization models<br/>RBAC / ABAC / ReBAC] --> D
    D --> E[Frontier: passwordless, formal analysis,<br/>privacy-preserving, authz-at-scale, agents]`,
  stages: [
    {
      id: 1,
      title: "Foundations & formal definitions of authentication",
      tag: "The grammar",
      why: "Authentication has precise security goals (entity authentication, aliveness, agreement) and classic failure modes (replay, reflection, relay). Getting the definitions right is what separates real guarantees from folklore — even if you already use these protocols daily.",
      sources: [
        { id: "a1-hac", title: "Menezes, van Oorschot, Vanstone — Handbook of Applied Cryptography, Ch. 10 (Identification & Entity Authentication), free", url: "https://cacr.uwaterloo.ca/hac/", note: "The rigorous reference for entity-authentication concepts and attacks." },
        { id: "a1-bs", title: "Boneh & Shoup — A Graduate Course in Applied Cryptography (identification protocols, MACs)", url: "https://crypto.stanford.edu/~dabo/cryptobook/", note: "Free; modern treatment of the primitives under authentication." },
        { id: "a1-63", title: "NIST SP 800-63-4 — Digital Identity Guidelines (final, July 2025)", url: "https://pages.nist.gov/800-63-4/", note: "The identity-proofing/authenticator/federation bible; note AALs and phishing resistance (supersedes 800-63-3)." },
        { id: "a1-argon2", title: "RFC 9106 — Argon2 memory-hard password hashing (PHC winner)", url: "https://www.rfc-editor.org/rfc/rfc9106", note: "The modern password-hashing standard; understand memory-hardness." }
      ],
      concepts: [
        "Entity authentication vs message/data-origin authentication.",
        "Lowe's hierarchy: aliveness, weak agreement, (non-injective) agreement, injective agreement — and which attacks each rules out.",
        "Replay, reflection, and relay/mafia-fraud attacks; freshness (nonces, timestamps); challenge-response.",
        "Password entropy, salting, and memory-hard hashing (bcrypt/scrypt/Argon2); credential-stuffing and breach economics.",
        "Authenticator Assurance Levels (AAL1-3) and phishing resistance as a formal property."
      ],
      checkpoint: { id: "ac1", text: "Define 'aliveness' vs 'injective agreement' (Lowe) and give a protocol that provides one but not the other — e.g. show how a replay breaks injective agreement while aliveness still holds." }
    },
    {
      id: 2,
      title: "Authenticated key exchange & secure channels",
      tag: "Where authentication meets crypto",
      why: "Most authentication is delivered by an AKE inside a secure channel. The security model (BR / CK / eCK) determines what 'authenticated' actually means and which key-compromise scenarios you survive.",
      sources: [
        { id: "a2-bs", title: "Boneh & Shoup — key-exchange chapters", url: "https://crypto.stanford.edu/~dabo/cryptobook/", note: "AKE definitions and constructions." },
        { id: "a2-tls", title: "RFC 8446 — TLS 1.3 (the deployed AKE + secure channel)", url: "https://www.rfc-editor.org/rfc/rfc8446", note: "Read the handshake as the canonical modern AKE case study." },
        { id: "a2-63c", title: "NIST SP 800-63-4 (federation & assertions, channel binding context)", url: "https://pages.nist.gov/800-63-4/", note: "How assurance and binding map onto deployed auth." }
      ],
      concepts: [
        "AKE security models: Bellare-Rogaway (BR93), Canetti-Krawczyk (CK01), extended CK (eCK).",
        "Forward secrecy; key-compromise impersonation (KCI); unknown key-share attacks.",
        "SIGMA ('SIGn-and-MAc') and identity protection; why naive 'sign the transcript' fails.",
        "Channel binding / token binding; mutual TLS as client authentication.",
        "TLS 1.3 handshake: ephemeral DH, server (and optional client) auth, 0-RTT caveats."
      ],
      checkpoint: { id: "ac2", text: "Explain forward secrecy and why compromise of a server's long-term signing key in TLS 1.3 does not reveal earlier session traffic — and contrast with a static-RSA key-transport design." }
    },
    {
      id: 3,
      title: "Passwordless & phishing-resistant authentication",
      tag: "FIDO2 / WebAuthn / passkeys",
      why: "FIDO2/WebAuthn is the first widely deployed phishing-resistant authentication. Understanding its provable-security model, attestation-privacy tradeoffs, and residual attacks is essential modern knowledge — and an active research area.",
      sources: [
        { id: "a3-webauthn", title: "W3C WebAuthn (Level 2 Recommendation; Level 3 in progress)", url: "https://www.w3.org/TR/webauthn-2/", note: "The browser API and credential model; origin binding is the key idea." },
        { id: "a3-prov", title: "Bindel, Cremers, Zhao — FIDO2, CTAP 2.1, and WebAuthn 2: Provable Security and Post-Quantum Instantiation (IEEE S&P 2023)", url: "https://doi.org/10.1109/sp46215.2023.10179454", note: "The formal security model for the whole FIDO2 stack, plus a PQ variant." },
        { id: "a3-attest", title: "Bindel, Gama, Guasch, Ronen — To Attest or Not to Attest: Provable Attestation in FIDO2 (ASIACRYPT 2023)", url: "https://doi.org/10.1007/978-981-99-8736-8_10", note: "The attestation vs privacy tradeoff, made rigorous." },
        { id: "a3-ctraps", title: "Casagrande & Antonioli — CTRAPS: CTAP Client Impersonation and API Confusion on FIDO2 (EuroS&P 2025)", url: "https://arxiv.org/pdf/2412.02349", note: "Recent real attacks on the CTAP layer — the residual risk." }
      ],
      concepts: [
        "WebAuthn/CTAP2 roles: relying party, client (browser/OS), authenticator.",
        "Public-key credentials + origin binding + challenge signing = why it is phishing-resistant.",
        "Attestation and the privacy tradeoff (linkability of authenticators).",
        "User verification vs user presence; resident/discoverable credentials.",
        "Passkeys (multi-device, synced credentials) and the open sync/recovery/attestation questions.",
        "Residual attacks: CTAP API confusion, browser-in-the-middle, lost-device recovery."
      ],
      checkpoint: { id: "ac3", text: "Explain precisely why WebAuthn resists phishing where TOTP does not (origin binding + per-origin key + challenge signing), and state exactly what residual trust you place in the client/browser and the recovery path." }
    },
    {
      id: 4,
      title: "Federated identity, SSO & tokens",
      tag: "OAuth 2.0/2.1, OIDC, SAML, JWT",
      why: "Delegated authorization and federated authentication are where most real-world breaks happen. These are web-security protocols with a long history of subtle, exploited flaws — and a rich formal-analysis literature.",
      sources: [
        { id: "a4-6749", title: "RFC 6749 — The OAuth 2.0 Authorization Framework", url: "https://www.rfc-editor.org/rfc/rfc6749", note: "The base framework; know the grant types and roles." },
        { id: "a4-9700", title: "RFC 9700 — OAuth 2.0 Security Best Current Practice (2025)", url: "https://www.rfc-editor.org/rfc/rfc9700", note: "Deprecates implicit/password grants, mandates PKCE; the security reality. Feeds OAuth 2.1." },
        { id: "a4-oidc", title: "OpenID Connect Core 1.0", url: "https://openid.net/specs/openid-connect-core-1_0.html", note: "The authentication layer (ID tokens) on top of OAuth's authorization." },
        { id: "a4-jwt", title: "RFC 7519 — JSON Web Token (JWT)", url: "https://www.rfc-editor.org/rfc/rfc7519", note: "Token format; study the JOSE pitfalls (alg:none, key confusion)." },
        { id: "a4-dpop", title: "RFC 9449 — OAuth 2.0 Demonstrating Proof of Possession (DPoP)", url: "https://www.rfc-editor.org/rfc/rfc9449", note: "Sender-constrained tokens; the move away from pure bearer tokens." },
        { id: "a4-fett", title: "Fett, Küsters, Schmitz — A Comprehensive Formal Security Analysis of OAuth 2.0 (CCS 2016)", url: "https://arxiv.org/pdf/1601.01229", note: "The landmark formal web-model analysis; found real attacks." }
      ],
      concepts: [
        "OAuth roles and grant types; authorization code + PKCE; why implicit and password grants were deprecated.",
        "Mix-up, CSRF, open-redirect, and token-injection attacks.",
        "OIDC adds authentication (ID tokens) on top of OAuth authorization — and the danger of conflating the two.",
        "Bearer vs sender-constrained tokens (mTLS-bound, DPoP).",
        "JWT/JOSE pitfalls: alg:none, RS256/HS256 key confusion, missing audience/issuer checks.",
        "SAML assertions and XML signature-wrapping attacks."
      ],
      checkpoint: { id: "ac4", text: "Distinguish what OAuth 2.0 actually authenticates (nothing about the user, by itself) from what OpenID Connect adds, and name one concrete attack that follows from using a plain OAuth access token as 'proof of login'." }
    },
    {
      id: 5,
      title: "Authorization models & theory",
      tag: "DAC, MAC, RBAC, ABAC, ReBAC, capabilities",
      why: "Authorization is the other half of the problem. The model you choose determines what you can express, what you can analyze, and whether 'safety' is even decidable.",
      sources: [
        { id: "a5-rbac", title: "Ferraiolo, Sandhu, Gavrila, Kuhn, Chandramouli — Proposed NIST Standard for RBAC (ACM TISSEC 2001)", url: "https://doi.org/10.1145/501978.501980", note: "The reference RBAC model: roles, hierarchies, constraints, separation of duty." },
        { id: "a5-abac", title: "Jin, Krishnan, Sandhu — A Unified ABAC Model Covering DAC, MAC and RBAC (DBSec 2012)", url: "https://doi.org/10.1007/978-3-642-31540-4_4", note: "Shows ABAC can subsume the classical models; the attribute lens." },
        { id: "a5-162", title: "NIST SP 800-162 — Guide to ABAC (2014, WITHDRAWN 2023 — read as historical context)", url: "https://csrc.nist.gov/pubs/sp/800/162/upd1/final", note: "Influential ABAC definition; officially withdrawn, so treat as background, not current guidance." },
        { id: "a5-207", title: "NIST SP 800-207 — Zero Trust Architecture (2020)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf", note: "Per-request, least-privilege access as an architecture." }
      ],
      concepts: [
        "DAC vs MAC; Bell-LaPadula (confidentiality) and Biba (integrity) lattice models.",
        "The HRU safety problem (Harrison-Ruzzo-Ullman, 1976) and its undecidability — the theoretical ceiling.",
        "RBAC: roles, role hierarchies, constraints, static/dynamic separation of duty.",
        "ABAC: attributes + policy; expressiveness vs analyzability.",
        "ReBAC: relationship/graph-based authorization (the model behind Zanzibar).",
        "Capabilities vs ACLs; least privilege; zero trust as per-request authorization."
      ],
      checkpoint: { id: "ac5", text: "State the HRU result in one sentence and explain why 'can this subject ever obtain this permission?' is undecidable in the general model — then explain how RBAC/ABAC regain analyzability by restricting expressiveness." }
    },
    {
      id: 6,
      title: "Authorization systems & policy engines at scale",
      tag: "Zanzibar, Cedar, OPA, macaroons",
      why: "Turning a model into a correct, fast, global service is its own discipline — and increasingly where both industry and research energy concentrate.",
      sources: [
        { id: "a6-zanzibar", title: "Pang et al. — Zanzibar: Google's Consistent, Global Authorization System (USENIX ATC 2019)", url: "https://www.usenix.org/system/files/atc19-pang.pdf", note: "Relationship-based authz at planet scale; tuples + consistency tokens." },
        { id: "a6-cedar", title: "Cutler et al. — Cedar: A New Language for Expressive, Fast, Safe, and Analyzable Authorization (OOPSLA 2024)", url: "https://doi.org/10.1145/3649835", note: "Policy-as-code designed for automated analysis (SMT)." },
        { id: "a6-cedar2", title: "Disselkoen et al. — How We Built Cedar: A Verification-Guided Approach (FSE 2024)", url: "https://doi.org/10.1145/3663529.3663854", note: "The methodology: executable models, machine-checked proofs, differential testing." },
        { id: "a6-macaroons", title: "Birgisson et al. — Macaroons: Cookies with Contextual Caveats for Decentralized Authorization (NDSS 2014)", url: "https://doi.org/10.14722/ndss.2014.23212", note: "HMAC-chained delegatable tokens with attenuating caveats." },
        { id: "a6-opa", title: "Open Policy Agent (OPA / Rego) — externalized policy decisions", url: "https://www.openpolicyagent.org/", note: "The de facto policy-as-code engine in cloud-native systems." }
      ],
      concepts: [
        "Relationship-based authorization at scale: Zanzibar tuples, namespaces, userset rewrites.",
        "The 'new-enemy problem' (stale ACLs + reordered updates) and consistency tokens (zookies).",
        "Policy-as-code and decidable policy analysis (Cedar, verification-guided design, SMT solvers).",
        "Decentralized/delegated authorization: macaroons (attenuating caveats), WAVE (transitive delegation).",
        "Policy Decision Point vs Policy Enforcement Point; externalized authz (OPA).",
        "Consistency vs latency tradeoffs in a global authz service."
      ],
      checkpoint: { id: "ac6", text: "Explain Zanzibar's 'new-enemy problem' (why stale ACLs combined with reordered updates can leak access) and how consistency tokens / snapshot reads address it." }
    },
    {
      id: 7,
      title: "Privacy-preserving & decentralized identity",
      tag: "Anonymous credentials, Privacy Pass, VCs",
      why: "Standard authentication identifies by design. A large research and standards movement aims to prove authorization/attributes WITHOUT identifying — and to decentralize identity itself.",
      sources: [
        { id: "a7-pp", title: "RFC 9577 — The Privacy Pass HTTP Authentication Scheme (2024)", url: "https://www.rfc-editor.org/rfc/rfc9577", note: "Anonymous, unlinkable tokens (e.g. for rate-limiting without identity)." },
        { id: "a7-psig", title: "Belenkiy, Chase, Kohlweiss, Lysyanskaya — P-signatures and Noninteractive Anonymous Credentials (TCC 2008)", url: "https://doi.org/10.1007/978-3-540-78524-8_20", note: "A pillar of the Camenisch-Lysyanskaya anonymous-credential lineage." },
        { id: "a7-vc", title: "W3C Verifiable Credentials Data Model 2.0 (Recommendation, 2025)", url: "https://www.w3.org/TR/vc-data-model-2.0/", note: "The standards substrate for decentralized/self-sovereign identity." },
        { id: "a7-lattice", title: "Jeudy, Roux-Langlois, Sanders — Lattice Signature with Efficient Protocols, Application to Anonymous Credentials (CRYPTO 2023)", url: "https://doi.org/10.1007/978-3-031-38545-2_12", note: "Post-quantum anonymous credentials — the frontier." }
      ],
      concepts: [
        "Anonymous credentials (Camenisch-Lysyanskaya lineage): prove possession of a credential/attributes without revealing identity.",
        "The unlinkability vs revocation tension — the central hard problem.",
        "Blind signatures and Privacy Pass (anonymous tokens / rate-limiting without identity).",
        "Selective disclosure and zero-knowledge proofs of attributes.",
        "Verifiable Credentials / DIDs / self-sovereign identity and their trust, revocation, and governance problems.",
        "Post-quantum anonymous credentials and their size/efficiency challenges."
      ],
      checkpoint: { id: "ac7", text: "Describe the fundamental tension between unlinkability and revocation in anonymous credentials, and one approach (e.g. accumulator-based revocation or short-lived credentials) that partially resolves it." }
    }
  ],
  readingTracks: [
    {
      id: "A", name: "Foundations & definitions",
      blurb: "The vocabulary of authentication and the theoretical ceiling of authorization.",
      papers: [
        { id: "ra-lowe", cite: "Lowe — A Hierarchy of Authentication Specifications (CSFW 1997) [classic]", url: "", what: "Defines aliveness, weak agreement, (non-injective) agreement, injective agreement as a precise hierarchy.", take: "'Authenticated' is not one property — pin down exactly which rung a protocol achieves.", kms: "The checklist for arguing an auth protocol's guarantee; still the reference vocabulary in formal analysis." },
        { id: "ra-hru", cite: "Harrison, Ruzzo, Ullman — Protection in Operating Systems (CACM 1976) [classic]", url: "", what: "Proves the access-control 'safety' question is undecidable in the general protection model.", take: "You cannot, in general, decide whether a subject can ever gain a right — expressiveness has a hard limit.", kms: "Why practical models (RBAC/ABAC) deliberately restrict expressiveness to stay analyzable." },
        { id: "ra-hac", cite: "Menezes, van Oorschot, Vanstone — Handbook of Applied Cryptography, Ch. 10 (1996, free)", url: "https://cacr.uwaterloo.ca/hac/", what: "Rigorous catalogue of identification and entity-authentication techniques and their attacks.", take: "The classic failure modes (replay, reflection, interleaving) are enumerated and explained.", kms: "A durable reference for reasoning about challenge-response and identification." }
      ]
    },
    {
      id: "B", name: "Passwordless / FIDO2",
      blurb: "The provable-security model, the privacy tradeoffs, and the residual attacks.",
      papers: [
        { id: "rb-prov", cite: "Bindel, Cremers, Zhao — FIDO2, CTAP 2.1, WebAuthn 2: Provable Security & PQ Instantiation (S&P 2023)", url: "https://doi.org/10.1109/sp46215.2023.10179454", what: "A composable security model for the full FIDO2 stack, plus a post-quantum instantiation.", take: "Shows what the whole stack provably guarantees — and where the model's assumptions sit.", kms: "The reference security model if you build on or extend WebAuthn/CTAP." },
        { id: "rb-attest", cite: "Bindel, Gama, Guasch, Ronen — To Attest or Not to Attest (ASIACRYPT 2023)", url: "https://doi.org/10.1007/978-981-99-8736-8_10", what: "Formal treatment of FIDO2 attestation and its privacy/linkability tradeoff.", take: "Attestation buys authenticator-provenance assurance at a quantifiable privacy cost.", kms: "Directly informs the attestation policy choice every RP has to make." },
        { id: "rb-ctraps", cite: "Casagrande & Antonioli — CTRAPS: CTAP Client Impersonation & API Confusion (EuroS&P 2025)", url: "https://arxiv.org/pdf/2412.02349", what: "New attacks on the CTAP layer between client and authenticator.", take: "Phishing resistance at the WebAuthn layer doesn't mean the CTAP layer is safe.", kms: "The residual-risk reading — where deployed FIDO2 still bites." }
      ]
    },
    {
      id: "C", name: "Federation & OAuth/OIDC formal security",
      blurb: "The landmark formal analyses and the compliance reality of the OAuth ecosystem.",
      papers: [
        { id: "rc-fett", cite: "Fett, Küsters, Schmitz — A Comprehensive Formal Security Analysis of OAuth 2.0 (CCS 2016)", url: "https://arxiv.org/pdf/1601.01229", what: "Formalizes OAuth in an expressive web model and proves (fixed) security, finding real attacks en route.", take: "OAuth's security depends on web-platform details (redirects, referrer, state) that informal reasoning misses.", kms: "The methodology and the attack classes you must defend against in any OAuth deployment." },
        { id: "rc-fapi", cite: "Fett, Hosseyni, Küsters — Formal Security Analysis of the OpenID FAPI (IEEE S&P 2019)", url: "https://arxiv.org/pdf/1901.11520", what: "Extends the web-model analysis to the Financial-grade API profile (mTLS, etc.).", take: "High-assurance profiles need their own proofs; generic OAuth results don't transfer for free.", kms: "The template for analyzing a hardened OAuth profile." },
        { id: "rc-oauch", cite: "Philippaerts, Preuveneers, Joosen — OAuch: Exploring Security Compliance in the OAuth 2.0 Ecosystem (RAID 2022)", url: "https://doi.org/10.1145/3545948.3545955", what: "Measures how real OAuth providers comply with the security BCP.", take: "The spec says one thing; deployed providers routinely diverge — compliance is a gap, not a given.", kms: "A sobering empirical check on 'we follow the RFC'." },
        { id: "rc-bcp", cite: "RFC 9700 — OAuth 2.0 Security Best Current Practice (2025)", url: "https://www.rfc-editor.org/rfc/rfc9700", what: "Consolidated, mandatory-to-follow security guidance; deprecates implicit/password grants.", take: "The single document that defines 'secure OAuth' today; folded into OAuth 2.1.", kms: "Your deployment checklist." }
      ]
    },
    {
      id: "D", name: "Authorization models",
      blurb: "From HRU's limits to RBAC, ABAC, and relationship-based access control.",
      papers: [
        { id: "rd-rbac", cite: "Ferraiolo, Sandhu, Gavrila, Kuhn, Chandramouli — Proposed NIST Standard for RBAC (TISSEC 2001)", url: "https://doi.org/10.1145/501978.501980", what: "The consolidated RBAC reference model and its components.", take: "Roles + hierarchies + separation-of-duty constraints = the workhorse of enterprise authz.", kms: "The model most systems still start from; know its exact semantics." },
        { id: "rd-abac", cite: "Jin, Krishnan, Sandhu — A Unified ABAC Model Covering DAC, MAC and RBAC (DBSec 2012)", url: "https://doi.org/10.1007/978-3-642-31540-4_4", what: "Shows a single attribute-based model can express DAC, MAC and RBAC.", take: "Attributes are a superset lens; RBAC is a special case of ABAC.", kms: "Helps you decide when to generalize from roles to attributes." },
        { id: "rd-rebac", cite: "Fong — Relationship-Based Access Control: Protection Model and Policy Language (CODASPY 2011) [classic]", url: "", what: "Formalizes authorization decided by relationships in a graph.", take: "Many real policies ('owner', 'member of group that owns doc') are relationship predicates, not roles.", kms: "The academic origin of the ReBAC that Zanzibar operationalized." }
      ]
    },
    {
      id: "E", name: "Authorization systems & policy engines",
      blurb: "Turning models into global services and analyzable policy.",
      papers: [
        { id: "re-zanzibar", cite: "Pang et al. — Zanzibar: Google's Consistent, Global Authorization System (USENIX ATC 2019)", url: "https://www.usenix.org/system/files/atc19-pang.pdf", what: "A planet-scale ReBAC service: relation tuples, userset rewrites, consistency via zookies.", take: "Correctness at scale is a consistency problem; the new-enemy problem is the subtle trap.", kms: "The blueprint behind most modern 'fine-grained authz' products (SpiceDB, OpenFGA, etc.)." },
        { id: "re-cedar", cite: "Cutler et al. — Cedar: Expressive, Fast, Safe, and Analyzable Authorization (OOPSLA 2024)", url: "https://doi.org/10.1145/3649835", what: "A policy language explicitly co-designed with automated (SMT-based) analysis.", take: "You can have expressive policy AND decidable analysis if you design the language for it.", kms: "The state of the art for policy-as-code you can actually reason about." },
        { id: "re-cedar2", cite: "Disselkoen et al. — How We Built Cedar: A Verification-Guided Approach (FSE 2024)", url: "https://doi.org/10.1145/3663529.3663854", what: "The engineering method: Lean models, machine-checked proofs, differential/property testing against Rust.", take: "A repeatable recipe for building verified security infrastructure, not just a one-off proof.", kms: "A model for how to ship high-assurance authz code." },
        { id: "re-macaroons", cite: "Birgisson et al. — Macaroons: Cookies with Contextual Caveats (NDSS 2014)", url: "https://doi.org/10.14722/ndss.2014.23212", what: "HMAC-chained bearer tokens that anyone can attenuate (add caveats) but not escalate.", take: "Delegation and least-privilege can be done client-side with just chained MACs.", kms: "A clean primitive for delegated, attenuated authorization." },
        { id: "re-wave", cite: "Andersen et al. — WAVE: A Decentralized Authorization Framework with Transitive Delegation (USENIX Security 2019)", url: "https://www.osti.gov/servlets/purl/1772706", what: "Authorization with transitive delegation and no central trusted party, over untrusted storage.", take: "You can decentralize the authorization graph itself, not just the tokens.", kms: "Points toward authz for systems with no single trusted policy authority." }
      ]
    },
    {
      id: "F", name: "Privacy-preserving, decentralized & the agent frontier",
      blurb: "Prove without identifying — and the newest problem: authorizing AI agents.",
      papers: [
        { id: "rf-psig", cite: "Belenkiy, Chase, Kohlweiss, Lysyanskaya — P-signatures & Noninteractive Anonymous Credentials (TCC 2008)", url: "https://doi.org/10.1007/978-3-540-78524-8_20", what: "Non-interactive anonymous credentials from signatures + NIZK in bilinear groups.", take: "You can prove you hold a valid credential (and attributes) revealing nothing else.", kms: "A pillar of the crypto behind privacy-preserving auth / verifiable credentials." },
        { id: "rf-pp", cite: "RFC 9577 — The Privacy Pass HTTP Authentication Scheme (2024)", url: "https://www.rfc-editor.org/rfc/rfc9577", what: "Standardized anonymous, unlinkable tokens issued and redeemed over HTTP.", take: "Anonymous authorization (e.g. 'this client is not a bot') is now a deployable standard.", kms: "The practical face of privacy-preserving authentication." },
        { id: "rf-lattice", cite: "Jeudy, Roux-Langlois, Sanders — Lattice Signature w/ Efficient Protocols → Anonymous Credentials (CRYPTO 2023)", url: "https://doi.org/10.1007/978-3-031-38545-2_12", what: "Makes anonymous credentials from lattice assumptions, i.e. post-quantum.", take: "Privacy-preserving auth can survive quantum — but size/efficiency is the live challenge.", kms: "Where PQ meets privacy-preserving identity; a research-frontier anchor." },
        { id: "rf-agents", cite: "Tallam — Authorization Propagation in Multi-Agent AI Systems: Identity Governance as Infrastructure (2026)", url: "https://arxiv.org/pdf/2605.05440", what: "Frames delegated authority, capability tokens, and propagation for autonomous agents.", take: "Agents acting on your behalf break classic user-centric authz assumptions.", kms: "The emerging problem statement for agentic authorization." },
        { id: "rf-agenra", cite: "Shivakumar, Priya, Gao — Agenra: A Language and Verified Core for Stateful LLM Agent Authorization (2026)", url: "https://arxiv.org/pdf/2608.22868", what: "A policy language + verified core for scoping and revoking LLM-agent permissions over time.", take: "Verified, stateful authorization is being pushed into the agent setting right now.", kms: "A concrete, very recent research direction at the authz/AI boundary." }
      ]
    }
  ],
  readingOrder: [
    "Track A (Lowe + HRU + HAC) — the authentication vocabulary and the authorization ceiling. Short; do not skip.",
    "Given your authN strength: skim Tracks B & C for the formal-security lens — focus on what the proofs/attacks actually cover vs. assume.",
    "Track D — authorization models; absorb the HRU → RBAC → ABAC → ReBAC progression.",
    "Track E — how models become global systems (Zanzibar) and analyzable policy (Cedar + how it was built).",
    "Track F — privacy-preserving + decentralized identity + the AI-agent authorization frontier (the most open space).",
    "Read each paper's 'limitations/future work' — that is where the open problems in the Research Topics page come from."
  ],
  capstone: "Pick one real sign-in or authorization flow you know (e.g. 'Sign in with Google' via OIDC, or your app's RBAC/ABAC). Write a 1-2 page analysis: the precise authentication vs authorization goal, the threat model, which RFC 9700 / formal-analysis findings apply, and — for the authz side — whether RBAC/ABAC/ReBAC fits and why. Name one residual attack you cannot fully rule out. That note is a genuine portfolio/interview artifact.",
  community: [
    { name: "ACM SACMAT", url: "https://www.sacmat.org/", note: "Symposium on Access Control Models and Technologies — THE venue for authorization research." },
    { name: "USENIX Security / IEEE S&P / ACM CCS / NDSS / EuroS&P", url: "https://www.usenix.org/conferences", note: "Where most authentication/federation/web-identity security papers land." },
    { name: "IACR ePrint Archive", url: "https://eprint.iacr.org", note: "The crypto side: anonymous credentials, FIDO2 proofs, Privacy Pass. Set filters for 'anonymous credentials', 'FIDO2', 'OAuth'." },
    { name: "IETF — OAuth WG, Privacy Pass, SCIM, OATH", url: "https://datatracker.ietf.org/wg/oauth/about/", note: "Where OAuth/DPoP/token standards and Privacy Pass are built; commenting on drafts is open and visible." },
    { name: "OpenID Foundation (OIDC, FAPI)", url: "https://openid.net/foundation/", note: "OpenID Connect and the high-assurance FAPI profiles." },
    { name: "W3C — WebAuthn, Verifiable Credentials, DID Working Groups", url: "https://www.w3.org/groups/", note: "Passwordless auth and decentralized-identity standards." },
    { name: "FIDO Alliance", url: "https://fidoalliance.org/", note: "FIDO2/CTAP/passkeys specifications and certification." },
    { name: "OASIS (SAML, XACML)", url: "https://www.oasis-open.org/", note: "The federation and policy-language standards bodies." },
    { name: "NIST (SP 800-63 digital identity process)", url: "https://csrc.nist.gov/projects", note: "The SP 800-63 public-comment process is a real way to engage." },
    { name: "Internet Identity Workshop (IIW)", url: "https://internetidentityworkshop.com/", note: "Practitioner/standards unconference — the deployment pulse of identity." }
  ],
  researchIntro: {
    lede: "Open research directions in authentication and authorization, framed for a Masters or PhD. Each is genuinely active (anchored to recent primary work), with a narrower Masters angle and a PhD-scale angle.",
    mastersVsPhd: "Rough guide, not a rule. A Masters contribution is usually narrower and bounded: a focused implementation + rigorous evaluation, a formal model of one protocol/extension, an empirical security/usability study of a deployed system, or an attack + fix. A PhD contribution is novel and sustained over years: a new scheme with proofs, a reusable formal model of an evolving ecosystem, a new access-control model/algorithm, or a verified system that redefines what is feasible — typically 3+ papers forming a coherent thesis.",
    disclaimer: "This is research-literacy guidance, not formal supervision. Topic viability depends heavily on advisor/lab fit and whether you lean formal methods, cryptography, systems, or usable security. The access-control community centers on SACMAT; web/identity security on USENIX/CCS/S&P/NDSS; credential crypto on IACR venues. Check what is already in submission (IACR ePrint, arXiv cs.CR) before committing, and talk to supervisors early.",
    proposalTips: [
      "Separate the two questions explicitly: 'who are you?' (authN) and 'what may you do?' (authZ). Conflating them is the root of many flaws and many muddled proposals.",
      "State the threat model precisely: network attacker, malicious/compromised IdP or RP, phishing, token theft, XSS/CSRF, malicious insider — each changes what counts as secure.",
      "Pick your rigor lens and commit to one: symbolic/formal (Tamarin, ProVerif, web-infrastructure model), computational proofs, systems measurement, or usable-security study.",
      "Chase standardization/deployment pull (IETF OAuth WG, W3C WebAuthn/VC, FIDO Alliance, OpenID FAPI, NIST SP 800-63) — it funds the work and makes it land."
    ]
  },
  researchTopics: [
    {
      id: "art-formal", title: "Formal security analysis of identity protocols", builds: "Stage 3 + 4", heat: "Active",
      question: "Can we build maintainable, machine-checkable models of the evolving OAuth 2.1 / OIDC / FAPI / WebAuthn ecosystem that keep pace with new drafts and extensions, and systematically find attacks before deployment?",
      why: "The landmark analyses (OAuth 2016, FAPI 2019, FIDO2 2023) are one-off, labor-intensive efforts; the protocols keep changing (DPoP, CIBA, passkeys, OAuth 2.1). Keeping formal models current and compositional is largely unsolved.",
      anchors: [
        { cite: "Fett, Küsters, Schmitz — Comprehensive Formal Security Analysis of OAuth 2.0 (CCS 2016)", url: "https://arxiv.org/pdf/1601.01229" },
        { cite: "Fett, Hosseyni, Küsters — Formal Security Analysis of the OpenID FAPI (S&P 2019)", url: "https://arxiv.org/pdf/1901.11520" },
        { cite: "Bindel, Cremers, Zhao — FIDO2/CTAP2.1/WebAuthn2 Provable Security (S&P 2023)", url: "https://doi.org/10.1109/sp46215.2023.10179454" }
      ],
      masters: "Model one OAuth extension (DPoP, PAR, or token exchange) or one WebAuthn extension in Tamarin/ProVerif or the web-infrastructure model and verify a stated property.",
      phd: "A reusable, compositional formal model of the OAuth/OIDC/WebAuthn ecosystem that tracks drafts, supports extensions, and discovers new cross-protocol attacks."
    },
    {
      id: "art-pq", title: "Post-quantum authentication & anonymous credentials", builds: "Stage 3 + 7", heat: "Very active",
      question: "How do we make passwordless authentication (FIDO2) and anonymous/attribute credentials quantum-resistant with practical sizes, latency, and proofs — including on constrained authenticators?",
      why: "NIST PQC is standardized but the identity stack (WebAuthn signatures, anonymous credentials, selective disclosure) is not yet practically post-quantum; lattice credentials are promising but large. The 'PQ instantiation' in recent work is a starting point, not a finished answer.",
      anchors: [
        { cite: "Bindel, Cremers, Zhao — FIDO2 ... Post-Quantum Instantiation (S&P 2023)", url: "https://doi.org/10.1109/sp46215.2023.10179454" },
        { cite: "Jeudy, Roux-Langlois, Sanders — Lattice Anonymous Credentials (CRYPTO 2023)", url: "https://doi.org/10.1007/978-3-031-38545-2_12" }
      ],
      masters: "Implement and benchmark a PQ WebAuthn signer or a lattice anonymous-credential prototype; characterize size/latency vs the classical baseline.",
      phd: "An efficient post-quantum passwordless-auth or anonymous-credential scheme with practical parameters and provable security, ideally deployable on real authenticators."
    },
    {
      id: "art-passkey", title: "Passkey security, recovery & usability", builds: "Stage 3", heat: "Active, deploying",
      question: "How do you make passkey account recovery, cross-device sync, and attestation privacy both secure and usable — including the 'lost all my devices' case that currently falls back to weak methods?",
      why: "Passkeys are rolling out at scale, but recovery and sync re-introduce the phishing/social-engineering attack surface that passkeys were meant to remove; residual CTAP-layer and browser-in-the-middle attacks persist. This is an open, usability-critical problem.",
      anchors: [
        { cite: "Casagrande & Antonioli — CTRAPS: CTAP Client Impersonation & API Confusion (EuroS&P 2025)", url: "https://arxiv.org/pdf/2412.02349" },
        { cite: "Bindel, Gama, Guasch, Ronen — To Attest or Not to Attest (ASIACRYPT 2023)", url: "https://doi.org/10.1007/978-981-99-8736-8_10" }
      ],
      masters: "Empirical security/usability study of passkey recovery flows across major providers, or an attack evaluation of a specific sync/recovery path.",
      phd: "A provably secure and usable account-recovery / passkey-sync design that preserves phishing resistance end to end."
    },
    {
      id: "art-scale", title: "Authorization at scale & consistency", builds: "Stage 6", heat: "Active, industry pull",
      question: "What are the right consistency models and evaluation algorithms for global relationship-based authorization — balancing the new-enemy problem, latency, and correctness of graph evaluation?",
      why: "Zanzibar launched a wave of systems (SpiceDB, OpenFGA), but consistency-vs-latency tradeoffs, formal correctness of userset-rewrite evaluation, and multi-region semantics remain actively researched and under-specified.",
      anchors: [
        { cite: "Pang et al. — Zanzibar: Google's Consistent, Global Authorization System (USENIX ATC 2019)", url: "https://www.usenix.org/system/files/atc19-pang.pdf" },
        { cite: "Cutler et al. — Cedar (OOPSLA 2024)", url: "https://doi.org/10.1145/3649835" }
      ],
      masters: "Build or benchmark a Zanzibar-style engine; characterize the consistency/latency tradeoff and reproduce the new-enemy scenario.",
      phd: "A new consistency model or graph-evaluation algorithm for relationship-based authz with proven safety and better performance than Zanzibar-style zookies."
    },
    {
      id: "art-policy", title: "Verified & analyzable authorization policy languages", builds: "Stage 5 + 6", heat: "Active",
      question: "Can real-world authorization policy be made fully analyzable (reachability, least-privilege, drift/anomaly detection) while keeping the evaluation engine itself formally verified?",
      why: "Cedar showed verification-guided policy-as-code is feasible, but decidable analysis for richer policies, cross-policy reasoning, and verified evaluators for languages like Rego/OPA are open — and highly valued in industry.",
      anchors: [
        { cite: "Cutler et al. — Cedar: Expressive, Fast, Safe, Analyzable Authorization (OOPSLA 2024)", url: "https://doi.org/10.1145/3649835" },
        { cite: "Disselkoen et al. — How We Built Cedar: A Verification-Guided Approach (FSE 2024)", url: "https://doi.org/10.1145/3663529.3663854" }
      ],
      masters: "Build an SMT-backed policy-analysis tool for Cedar or Rego answering a specific question (e.g. 'can any principal ever reach this action?').",
      phd: "A policy language + verified analyzer with decidable, expressive analysis and a machine-checked evaluator, or verified analysis for an existing widely-used language."
    },
    {
      id: "art-privacy", title: "Privacy-preserving authentication at web scale", builds: "Stage 7", heat: "Active",
      question: "How do you deliver anonymous authorization, rate-limiting, and attribute proofs at web scale while resolving the unlinkability-vs-revocation tension and keeping tokens small and fast?",
      why: "Privacy Pass is standardized and anonymous credentials are mature in theory, but revocation, rate-limiting without identity, and efficient selective disclosure at scale remain active research and deployment gaps.",
      anchors: [
        { cite: "RFC 9577 — The Privacy Pass HTTP Authentication Scheme (2024)", url: "https://www.rfc-editor.org/rfc/rfc9577" },
        { cite: "Belenkiy, Chase, Kohlweiss, Lysyanskaya — P-signatures & Noninteractive Anonymous Credentials (TCC 2008)", url: "https://doi.org/10.1007/978-3-540-78524-8_20" }
      ],
      masters: "Implement and evaluate a Privacy-Pass-style or attribute-based-credential deployment; measure the unlinkability/performance tradeoff.",
      phd: "A new anonymous-credential or anonymous-token scheme that resolves a revocation / unlinkability / efficiency tension, with proofs and a practical implementation."
    },
    {
      id: "art-ssi", title: "Decentralized identity & verifiable credentials", builds: "Stage 7", heat: "Contested, standardizing",
      question: "What trust-establishment, revocation, selective-disclosure, and governance mechanisms make verifiable credentials / DIDs actually deployable — and what are their formal privacy guarantees?",
      why: "VC Data Model 2.0 is a W3C Recommendation, but trust roots, revocation at scale, selective disclosure, wallet security, and governance are unresolved and sometimes contested; formal privacy models are thin.",
      anchors: [
        { cite: "W3C Verifiable Credentials Data Model 2.0 (Recommendation, 2025)", url: "https://www.w3.org/TR/vc-data-model-2.0/" },
        { cite: "Andersen et al. — WAVE: Decentralized Authorization with Transitive Delegation (USENIX Security 2019)", url: "https://www.osti.gov/servlets/purl/1772706" }
      ],
      masters: "Security/privacy analysis of a VC/DID deployment or a selective-disclosure scheme (e.g. SD-JWT / BBS+); reproduce a linkability or revocation weakness.",
      phd: "A decentralized-identity architecture with sound trust/revocation and a formal privacy model, or a verified selective-disclosure credential system."
    },
    {
      id: "art-agents", title: "AuthN/AuthZ for AI agents & autonomous workloads", builds: "Stage 5 + 6", heat: "Newest, fundable",
      question: "How do you delegate, scope, propagate, and revoke authority for autonomous/LLM agents acting on a user's behalf — with least privilege, auditability, and verified enforcement across multi-agent chains?",
      why: "Agents break the classic user-centric model: authority must flow through chains of delegation with confused-deputy risks everywhere. Capability tokens, scoped delegation, and verified enforcement for agents are brand-new and rapidly attracting attention and funding.",
      anchors: [
        { cite: "Tallam — Authorization Propagation in Multi-Agent AI Systems (2026)", url: "https://arxiv.org/pdf/2605.05440" },
        { cite: "Shivakumar, Priya, Gao — Agenra: A Language and Verified Core for Stateful LLM Agent Authorization (2026)", url: "https://arxiv.org/pdf/2608.22868" }
      ],
      masters: "Design and evaluate a capability-token / scoped-delegation scheme for an agent framework; demonstrate confused-deputy prevention.",
      phd: "A verified authorization model for multi-agent systems (delegation, propagation, revocation, least privilege) with formal guarantees and a working enforcement core."
    }
  ],
  blog: {
    lede: "Writing is the fastest way to find the holes in your understanding. These prompts turn each stage's concepts and checkpoints into publishable posts - using your authentication background and an authorization-depth focus as the angle that makes them worth reading.",
    principle: "If you can't explain it simply, you don't understand it (the Feynman test). Explaining forces every implicit step to become explicit - which is exactly where misunderstandings hide. Learning in public also builds a visible track record for the opportunities you're after.",
    types: [
      { name: "Explainer", desc: "Teach one concept to a smart non-expert. Consolidates - you discover the step you were hand-waving. One idea, one diagram, done." },
      { name: "Teardown", desc: "Apply concepts to a real system, standard, or paper. Synthesis - you connect theory to artifacts and usually find a subtlety the source glossed over." },
      { name: "Argument", desc: "Take a defensible position and defend it, steelmanning the other side. Evaluation - the deepest level, where original thinking shows and readers engage." }
    ],
    tips: [
      "Cite primary sources (the standard, the paper, the RFC) and link them - it keeps you honest and makes the post trustworthy.",
      "Include one diagram or a concrete attack trace per post; if you can't draw it, you don't fully get it yet.",
      "End every post with 'What I'm still unsure about' - it invites correction and marks your growth over time.",
      "Ship small and often: a tight 800-word explainer beats an unpublished 5,000-word magnum opus.",
      "Every stage checkpoint in this site is already an essay prompt - start there."
    ],
    series: { title: "Auditing 'Sign in with Google'", desc: "a multi-part teardown of a real OIDC flow under an explicit threat model: what it authenticates, which RFC 9700 mitigations apply, and what the formal-analysis papers caught - one post per attack class, mirroring the capstone." },
    topics: [
      { id: "ba1", title: "Aliveness vs agreement: the guarantee you're actually making", type: "Explainer", level: "Starter", ties: "Stage 1", angle: "Make Lowe's hierarchy concrete; exhibit a protocol that is 'alive' but fails injective agreement (a replay) and explain why that matters.", proves: "You wield precise authentication definitions, not vibes." },
      { id: "ba2", title: "Why WebAuthn kills phishing and TOTP doesn't", type: "Explainer", level: "Starter", ties: "Stage 3", angle: "Origin binding + per-origin key + challenge signing, with one diagram - then state exactly what trust still lives in the browser/client.", proves: "You can explain the single most important modern authN property." },
      { id: "ba3", title: "OAuth authenticates nothing: the OAuth-vs-OIDC confusion", type: "Explainer", level: "Core", ties: "Stage 4", angle: "Show one concrete 'access token as proof of login' attack and why OIDC's ID token exists.", proves: "You separate authZ from authN crisply - your stated strength, demonstrated." },
      { id: "ba4", title: "RBAC vs ABAC vs ReBAC: a pick-the-model decision guide", type: "Explainer", level: "Core", ties: "Stage 5", angle: "When each fits, with the expressiveness-vs-analyzability tradeoff front and center and a worked example of each.", proves: "Model-selection judgment, not just definitions." },
      { id: "ba5", title: "The HRU result in plain English", type: "Explainer", level: "Core", ties: "Stage 5", angle: "Why 'can this subject ever obtain this permission?' is undecidable in the general model, and how RBAC/ABAC regain analyzability.", proves: "You make a theory result matter to practitioners." },
      { id: "ba6", title: "What the Fett-Kusters-Schmitz OAuth proof actually covers", type: "Teardown", level: "Ambitious", ties: "Stage 4", angle: "What the web model captures, what's explicitly out of scope, and which real attacks the analysis caught.", proves: "You can read a formal-analysis paper critically, not reverentially." },
      { id: "ba7", title: "How Zanzibar avoids the 'new-enemy problem'", type: "Teardown", level: "Core", ties: "Stage 6", angle: "Explain consistency tokens (zookies) and why stale ACLs + reordered updates can leak access without them.", proves: "You see authorization as a distributed-systems/consistency problem." },
      { id: "ba8", title: "Cedar's trick: making authorization policy analyzable", type: "Teardown", level: "Core", ties: "Stage 6", angle: "Which language-design choices enable SMT analysis, and what verification-guided development buys you.", proves: "You connect PL/formal methods to access control." },
      { id: "ba9", title: "RFC 9700 as a checklist against a real OAuth deployment", type: "Teardown", level: "Core", ties: "Stage 4", angle: "Walk a deployment against the security BCP; highlight what's commonly non-compliant in the wild (cite the OAuch study).", proves: "Standard-to-practice operationalization." },
      { id: "ba10", title: "Stop conflating authentication and authorization", type: "Argument", level: "Core", ties: "All stages", angle: "A field guide to the bug classes the conflation causes, drawn from real examples; make the separation a design rule.", proves: "Your core thesis, defended with concrete cases." },
      { id: "ba11", title: "Bearer tokens are a liability", type: "Argument", level: "Core", ties: "Stage 4", angle: "The case for sender-constrained tokens (DPoP / mTLS binding) - and an honest account of when plain bearer is acceptable.", proves: "You reason about token-theft threat models, not dogma." },
      { id: "ba12", title: "Who authorizes the agents?", type: "Argument", level: "Ambitious", ties: "Frontier", angle: "Why delegated authority for AI agents breaks classic user-centric authz (confused deputy everywhere), and what capability tokens / scoped delegation offer.", proves: "You can stake out a forward position on a genuinely open problem." }
    ]
  }
};
