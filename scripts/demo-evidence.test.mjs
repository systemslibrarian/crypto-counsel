import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadApp } from './app-runtime.mjs';

const corpus = JSON.parse(readFileSync(new URL('../corpus.json', import.meta.url), 'utf8'));
const html = process.env.COUNSEL_APP_HTML || fileURLToPath(new URL('../index.html', import.meta.url));
const algorithmMirror = readFileSync(new URL('../algorithms.ts', import.meta.url), 'utf8');

test('Search Vault retrieval distinguishes the search token from decryption keys', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_search_vault');
  const context = app.getContext('What key does the Search Vault server use to find postings, and what keys stay with the client?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /client keeps the long-term derivation keys and the posting and document decryption keys/);
  assert.match(doc.text, /uses the search token as the HMAC key for that query's index addresses/);
  assert.match(doc.text, /versioned domain labels and length-framed inputs/);
  assert.match(doc.text, /keywords are trimmed, lowercased, and encoded as UTF-8/);
  assert.match(doc.text, /each posting is sealed with AES-256-GCM and binds its index address as associated data/);
});

test('Falcon Seal retrieval distinguishes valid signature bytes from signer identity', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_falcon_seal');
  const context = app.getContext('What does Falcon Seal verification establish about the message and who signed it?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /the exact message verifies under the supplied public key/);
  assert.match(doc.text, /Identifying the signer requires a trusted association between that key and the signer/);
  assert.match(doc.text, /Layer A's pasted JSON contains its own public key/);
  assert.match(doc.text, /Its illustrative pass establishes neither authorship nor possession of a private key/);
  assert.match(doc.text, /Layer C is the real Falcon-1024 reference implementation compiled to WebAssembly/);
});

test('Shelf Oracle retrieval distinguishes the private-retrieval routes and noise readbacks', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_shelf_oracle');
  const context = app.getContext('How does Shelf Oracle compare one-server and two-server PIR, SealPIR, and the noise margin?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /downloading the whole database is the single-server information-theoretic baseline/);
  assert.match(doc.text, /two-server XOR route assumes uniform masks and non-collusion/);
  assert.match(doc.text, /direct BFV route uploads one encrypted selector per record/);
  assert.match(doc.text, /compressed BFV route reduces the number of uploaded ciphertexts and still scans its fixed shelf/);
  assert.match(doc.text, /nonpositive measured margin removes the strict rounding guarantee/);
  assert.match(doc.text, /checks the decoded bytes separately/);
});

test('PAKE Gate retrieval separates the classroom SRP profile from its RFC references', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_pake_gate');
  const context = app.getContext('What does PAKE Gate teach about SRP-6a, RFC 2945, and RFC 5054?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /uses SHA-256 with the 4096-bit group and generator 5 from RFC 5054 Appendix A/);
  assert.match(doc.text, /RFC 5054's TLS-SRP profile uses SHA-1/);
  assert.match(doc.text, /RFC 2945 describes the earlier SRP-3 exchange/);
  assert.match(doc.text, /A passive recording alone gives an observer no direct offline password test/);
});

test('Sphinx Mix retrieval distinguishes its sample and packet format from Lightning', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_sphinx_mix');
  const context = app.getContext('What does Sphinx Mix teach about the fixed packet length, the Peel sample, and Lightning BOLT #4?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /a 1,248-byte teaching packet with a 176-byte routing block and a 16-byte header MAC/);
  assert.match(doc.text, /a 1,366-byte onion packet with a 1,300-byte routing-information field/);
  assert.match(doc.text, /require Lightning's own wire format and test vectors/);
  assert.match(doc.text, /Peel creates its own three-hop sample, separate from Build/);
  assert.match(doc.text, /compares the delivery identifier and the exact recovered message bytes with the expected sample/);
});

test('SM2 Forge retrieval separates the national encryption example from the TLS profile', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_sm2_forge');
  const context = app.getContext('What does SM2 Forge teach about RFC 8998, signer identifiers, and SM2 encryption?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /SM2 signatures for authentication, ECDHE over curveSM2 for key agreement, and SM4 for record protection/);
  assert.match(doc.text, /The separate SM2 public-key encryption exercise uses national-standard examples outside the TLS profile/);
  assert.match(doc.text, /CertificateVerify uses TLSv1\.3\+GM\+Cipher\+Suite/);
  assert.match(doc.text, /1234567812345678 for checking the peer's SM2 certificate, subject to the issuing CA's choice/);
  assert.match(doc.text, /23 and 16 ASCII bytes, encoded as the big-endian bit lengths 00b8 and 0080/);
  assert.match(doc.text, /SM2 specifies its own signing and verification equations in GB\/T 32918\.2-2016/);
  assert.match(doc.text, /ECDSA also requires nonce discipline and uses different signature equations/);
  assert.match(doc.text, /compares specific fixture components and signature verification/);
  assert.doesNotMatch(doc.text, /same arithmetic that breaks ECDSA/i);
});

test('X3DH Wire retrieval names XEdDSA, optional prekey and classroom AEAD scope', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_x3dh_wire');
  const context = app.getContext('What does X3DH Wire teach about the signed prekey and initial message?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /XEdDSA verifies the signed prekey against the X25519 identity key in the offered bundle/);
  assert.match(doc.text, /Identifying Bob requires an independently trusted identity-key comparison/);
  assert.match(doc.text, /three required Diffie–Hellman outputs and a fourth only when the one-time prekey is used/);
  assert.match(doc.text, /the classroom AES-GCM call omits the encoded identity keys as associated data/);
});

test('SPHINCS+ Ledger retrieval distinguishes signed message bytes from the collection', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_sphincs_ledger');
  const context = app.getContext('What does SPHINCS+ Ledger teach about signing and the browser ledger?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /each signature covers the exact UTF-8 message bytes under its own public key/i);
  assert.match(doc.text, /author and timestamp are unsigned/i);
  assert.match(doc.text, /does not authenticate entry order or completeness/i);
  assert.match(doc.text, /identifying a signer requires an independently trusted public-key binding/i);
  assert.match(doc.text, /browser application is for teaching/i);
});

test('Lattice Fault retrieval scopes the simulated trace and its current inputs', () => {
  const app = loadApp(html);
  app.load(corpus);
  const document = corpus.find((entry) => entry.id === 'demo_crypto_lab_lattice_fault');
  const context = app.getContext('What does Lattice Fault teach?');
  assert.ok(context.sources.find((source) => source.id === document.id)?.complete);
  assert.match(context.text, /eight-value toy calculation.*one planted coefficient/);
  assert.match(context.text, /does not run ML-KEM decapsulation or capture hardware measurements/);
  assert.match(context.text, /Changing the inputs clears the earlier correlation result/);
});

test('named Key Exchange retrieval distinguishes the classroom calculation from TLS', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Key Exchange teach?');
  const document = corpus.find((entry) => entry.id === 'demo_crypto_lab_key_exchange');
  assert.ok(context.sources.find((source) => source.id === document.id)?.complete);
  assert.match(context.text, /educational HKDF calculation from a visible toy DH value and ML-KEM secret/);
  assert.match(context.text, /separate X25519MLKEM768 comparison/);
  assert.match(context.text, /2,048-bit modulus with a 224-bit subgroup at 112 bits of comparable classical strength/);
  assert.match(context.text, /does not give the runtime of the classroom search/);
});

test('Protocol Compose retrieval scopes the record-composition checklist', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_protocol_compose');
  const context = app.getContext('What does Protocol Compose teach?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.match(context.text, /covers the selected construction and verification order/);
  assert.match(context.text, /replay handling require separate review/);
  assert.match(context.text, /SSH’s original binary packet format authenticates the sequence number and the unencrypted packet/);
  assert.match(context.text, /Equal SSH payloads can have different MAC inputs/);
  assert.match(context.text, /Eligible CBC suites could negotiate Encrypt-then-MAC under RFC 7366/);
});

test('named WEP retrieval preserves source-backed attack distinctions and teaching limits', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_wep_crack');
  const context = app.getContext('What does WEP Crack teach?');
  assert.ok(context.text.includes(doc.text), 'complete WEP teaching evidence must reach the model');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.match(context.text, /FMS and KoreK are different attacks and are not implemented/);
  assert.match(context.text, /200,000-candidate and 30-second budget/);
  assert.match(context.text, /not a guarantee for this browser/);
});

test('named Search Vault retrieval preserves the limits of observable leakage', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Search Vault teach?');
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_search_vault');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /can fit the same observations even with exact background statistics/);
  assert.match(doc.text, /does not measure a realistic error range/);
  assert.match(doc.text, /does not measure a plaintext baseline/);
  assert.match(context.text, /each posting is sealed with AES-256-GCM and binds its index address as associated data/);
  assert.match(context.text, /Document bodies use a separate per-document key without that posting address/);
  assert.match(context.text, /one probe per matching posting plus a final miss/);
  assert.match(context.text, /FHE cost depends on the chosen computation, workload and parameters/);
});

test('named Rekey Relay retrieval scopes the classroom adaptation and rotation', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_rekey_relay');
  const context = app.getContext('What does Rekey Relay teach?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /original uses multiplication modulo a prime/);
  assert.match(doc.text, /separate HKDF-SHA-256 and AES-256-GCM wrapper/);
  assert.match(doc.text, /encrypts one new message under a fresh key pair/);
  assert.match(doc.text, /Existing ciphertexts keep their old keys and delegations/);
  assert.match(doc.text, /Alice’s key is refused for Bob’s transformed copy/);
  assert.match(doc.text, /Alice can still decrypt an original ciphertext she kept/);
});

test('named Syndrome Hints retrieval scopes exact hints to nonzero positions', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Syndrome Hints teach?');
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_syndrome_hints');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /reading w arbitrary positions can leave support unknown/);
  assert.match(doc.text, /A separate panel models information about a block's weight/);
  assert.match(context.text, /toy errors of weights 3 and 6 need three and six exact support hints/);
  assert.match(context.text, /does not rank HQC and Classic McEliece/);
  assert.doesNotMatch(context.text, /low-weight schemes are more hint-fragile/);
});

test('named Protocol Checker retrieval distinguishes exhaustion and the search cap', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Protocol Checker teach?');
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_protocol_checker');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /a witness, an exhausted configured model, or an inconclusive stop at the state cap/);
  assert.match(doc.text, /Peer authentication requires a separate goal/);
  assert.match(doc.text, /only with the corresponding decryption key/);
  assert.doesNotMatch(doc.text, /a ciphertext addressed to someone else/);
});

test('named SPDZ Forge retrieval scopes authentication and abort', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does SPDZ Forge teach?');
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_spdz_forge');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /A failed check requires rejecting the candidate result/);
  assert.match(doc.text, /independent of a hidden uniform key/);
  assert.match(doc.text, /Opening the sum requires combining the result shares/);
  assert.match(doc.text, /knows one operand can infer the other/);
});

test('the LMS and HSS algorithm entry distinguishes interoperability from signing conformance', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What are LMS and HSS and can I use them for firmware?');
  const doc = corpus.find((entry) => entry.id === 'lms_hss');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /Leighton–Micali Signatures/);
  assert.match(doc.text, /RFC 8554 specifies the algorithms and wire formats/);
  assert.match(doc.text, /SP 800-208 profiles selected parameter sets and signing implementations/);
  assert.match(doc.text, /CNSA 2.0.*also specifies ML-DSA/);
  assert.match(doc.text, /persist the updated allocation state before releasing a signature/);
  assert.match(doc.text, /require a conforming hardware cryptographic module/);
  assert.doesNotMatch(doc.text, /Levinshtein/);
});

test('the ChaCha20-Poly1305 course reference requires unique nonces under each key', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('How does ChaCha20-Poly1305 in RFC 8439 ensure nonce uniqueness with TLS records?');
  const doc = corpus.find(entry => entry.id === 'chacha20poly');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /Every encryption under a given key needs a unique nonce/);
  assert.match(doc.text, /Do not use random 96-bit nonces as a substitute for uniqueness/);
  assert.match(doc.text, /padded record sequence number and the traffic IV/);
  assert.match(doc.text, /Constant-time behavior still depends on the implementation and platform/);
  assert.doesNotMatch(doc.text, /safe random generation|eliminating cache-timing attacks/);
});

test('FALCON-512 reference distinguishes signing arithmetic from deployment timing', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does FALCON-512 signing require of native or emulated arithmetic?');
  const doc = corpus.find(entry => entry.id === 'falcon512');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /selected Falcon for standardization in 2022/);
  assert.match(doc.text, /native floating-point operations or emulate its floating-point arithmetic using integer operations/);
  assert.match(doc.text, /compiler and target processor/);
  assert.match(doc.text, /does not establish the numerical precision or side-channel behavior of a deployed signer/);
  assert.match(doc.text, /does not validate the timing behavior of a production signer/);
});

test('RSA-OAEP references distinguish encryption from signatures and count bytes', () => {
  const app = loadApp(html);
  app.load(corpus);
  for (const [bits, limit, ciphertext] of [[2048, 190, 256], [4096, 446, 512]]) {
    const id = 'rsa_oaep_' + bits;
    const doc = corpus.find(entry => entry.id === id);
    const context = app.getContext('What is RSA-OAEP-' + bits + ' used for, and what is its byte limit?');
    assert.ok(context.sources.find(source => source.id === id)?.complete);
    assert.ok(context.text.includes(doc.text));
    assert.ok(doc.text.includes('the maximum plaintext is ' + limit + ' bytes'));
    assert.ok(doc.text.includes('Ciphertext occupies ' + ciphertext + ' bytes'));
    assert.match(doc.text, /Java JAR signing, code signing and document signing require a digital signature scheme/);
    assert.match(doc.text, /RFC 8017 §8 specifies RSA signature schemes/);
    assert.doesNotMatch(doc.text, /Use Cases:.*signing/);
  }
});

test('the HQC reference distinguishes selection and assumption diversity from a security guarantee', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('Why did NIST select the code-based HQC key-encapsulation mechanism?');
  const doc = corpus.find(entry => entry.id === 'hqc');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /selected HQC for standardization on March 11, 2025/);
  assert.match(doc.text, /standard as forthcoming/);
  assert.match(doc.text, /diversifies the assumptions/);
  assert.match(doc.text, /does not establish that HQC stays secure under every advance/);
  assert.match(doc.text, /named parameter sets, the encoded objects being compared and the measurement context/);
  assert.doesNotMatch(doc.text, /If lattice problems are broken, HQC remains secure/);
});

test('the OT Extension entry scopes setup assumptions and the receiver byte counter', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('How does OT Extension use base OTs and what are receiver correction bytes?');
  const doc = corpus.find(entry => entry.id === 'ot_extension');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /Symmetric extension work does not make a classical base setup post-quantum/);
  assert.match(doc.text, /base OTs must still be supplied/);
  assert.match(doc.text, /semi-honest protocol in §3/);
  assert.match(doc.text, /receiver correction bytes cover one direction/);
  assert.match(doc.text, /Sender payloads, setup and framing have separate costs/);
  assert.doesNotMatch(doc.text, /Post-Quantum Security Bits:/);
});

test('the two PIR entries distinguish full download, replicated queries, and computational assumptions', () => {
  const app = loadApp(html);
  app.load(corpus);
  const fixtures = [
    ['it_pir', 'How does Information-Theoretic PIR work with one server and multiple servers?', [
      /downloading the complete database hides the desired index/,
      /two-server XOR example uses a uniformly random query mask/,
      /different collusion thresholds/,
      /Query privacy is separate/,
    ]],
    ['cpir', 'What does Computational PIR guarantee for a private query?', [
      /Computational assumptions/,
      /client encrypts its selector under its own key/,
      /each scan the full teaching shelf/,
      /preprocessing or amortize work/,
      /Query privacy is separate/,
    ]],
  ];
  for (const [id, question, checks] of fixtures) {
    const context = app.getContext(question);
    const doc = corpus.find(entry => entry.id === id);
    assert.ok(context.sources.find(source => source.id === id)?.complete, id);
    assert.ok(context.text.includes(doc.text), id);
    for (const check of checks) assert.match(doc.text, check);
    assert.doesNotMatch(doc.text, /Security Bits:/);
  }
});

test('the SM2 Encryption entry identifies the encryption standard and the separate TLS roles', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does GB/T 32918.4-2016 SM2 Encryption establish about sender identity?');
  const doc = corpus.find(entry => entry.id === 'sm2_enc');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /GB\/T 32918\.4-2016 specifies SM2 public-key encryption/);
  assert.match(doc.text, /14888-3:2018 concerns digital signatures/);
  assert.match(doc.text, /does not authenticate the sender/);
  assert.match(doc.text, /SM2 with SM3 for signatures, ephemeral ECDH over curveSM2 for key establishment, and SM4-GCM or SM4-CCM for traffic encryption/);
  assert.match(doc.text, /does not use the SM2 public-key encryption scheme or the separate SM2 key-exchange protocol/);
  assert.match(doc.text, /does not establish compatibility with a different envelope or wire format/);
});

test('the SPDZ algorithm entry separates online security from preprocessing', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What preprocessing and security guarantees does SPDZ use?');
  const doc = corpus.find((entry) => entry.id === 'spdz');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /no single bit-strength rating across variants/);
  assert.match(doc.text, /online phase assumes correct, authenticated preprocessing material/);
  assert.match(doc.text, /original preprocessing uses somewhat homomorphic encryption/);
  assert.match(doc.text, /MASCOT is a later variant with oblivious-transfer-based preprocessing/);
  assert.match(doc.text, /Reject a candidate output after a failed authentication check/);
  assert.doesNotMatch(doc.text, /Security Bits:/);
});

test('named SPAKE Gate retrieval distinguishes completed exchanges, exposed roles, and dictionary limits', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does SPAKE Gate teach?');
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_spake_gate');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /exposure of the registration record enables impersonation of the server role/);
  assert.match(doc.text, /The client role requires a separate client secret/);
  assert.match(doc.text, /An exhausted list establishes only that none of those candidates matched/);
});

test('named PAKE Gate retrieval distinguishes the effects of SRP verifier exposure', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does PAKE Gate teach?');
  const document = corpus.find((entry) => entry.id === 'demo_crypto_lab_pake_gate');
  assert.ok(context.sources.find((source) => source.id === document.id)?.complete);
  assert.ok(context.text.includes(document.text));
  assert.match(document.text, /impersonate the server to that user and test password guesses offline/);
  assert.match(document.text, /does not let someone log in as the client to the legitimate server/);
});

test('JWT Forge retrieval distinguishes unsecured JWS from signature verification', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does JWT Forge teach about unsecured JWS and its verifier policy?');
  assert.ok(context.sources.some(source => source.id === 'demo_crypto_lab_jwt_forge' && source.complete));
  assert.match(context.text, /The `none` identifier marks an unsecured JWS with no signature or MAC to verify/);
  assert.match(context.text, /switch between the Hardened demo and Vulnerable verifiers/);
  assert.match(context.text, /Issuer, audience, token type, replay and authorization checks are outside the lesson/);
});

test('source chips cite the actual README, algorithm category and standalone demo', () => {
  const app = loadApp(html);
  app.load(corpus);
  assert.equal(app.sourceChipHref({ id: 'crypto_lab_readme' }), 'https://github.com/systemslibrarian/crypto-lab/blob/main/README.md');
  assert.equal(app.sourceChipHref({ id: 'crypto_compare_readme' }), 'https://github.com/systemslibrarian/crypto-compare/blob/main/README.md');
  assert.equal(app.sourceChipHref({ id: 'demo_crypto_lab_wep_crack' }), 'https://systemslibrarian.github.io/crypto-lab-wep-crack/');
  const algorithm = corpus.find((entry) => /^Algorithm:/m.test(entry.text));
  assert.ok(app.sourceChipHref({ id: algorithm.id }).startsWith('https://crypto-compare.systemslibrarian.dev/'));
});

test('oversized evidence stays bounded and explicitly reports omitted text', () => {
  const app = loadApp(html);
  app.load(Array.from({ length: 5 }, (_, i) => ({ id: `demo_long_${i}`, text: `Demo Repository: Long Evidence ${i}\n${'long evidence '.repeat(2400)}END_OF_DOCUMENT_${i}` })));
  const context = app.getContext('long evidence');
  assert.ok(context.text.length <= 24000, 'context must remain within the total budget');
  assert.match(context.text, /Incomplete excerpt/);
  assert.match(context.text, /omitted text may contain teaching limits/);
  assert.ok(context.sources.length > 0);
  for (const source of context.sources) {
    assert.equal(source.complete, false);
    assert.ok(context.text.includes(source.id), 'only included excerpts are cited');
  }
});

test('unloaded corpus provides no invented sources', () => {
  const app = loadApp(html);
  app.load([]);
  const context = app.getContext('What does WEP Crack teach?');
  assert.equal(context.text, '');
  assert.equal(context.sources.length, 0);
});

test('named Hybrid Wire retrieval scopes the timing and added payload', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_hybrid_wire');
  const context = app.getContext('What does the X25519 ML-KEM Hybrid Wire browser benchmark count?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /2,272 raw additional bytes/);
  assert.match(doc.text, /50 rounds per path in the current browser/);
  assert.match(doc.text, /Network and TLS handshake processing are outside that measurement/);
});

test('Shelf Oracle retrieval scopes the direct scan and security comparison', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_shelf_oracle');
  const context = app.getContext('What does Shelf Oracle teach?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /one encrypted selector per record on the current shelf\. The default shelf has 64 records/);
  assert.match(doc.text, /compressed BFV exercise always scans its own fixed 64-record catalog/);
  assert.match(doc.text, /probes eight records online after client-specific setup/);
  assert.match(doc.text, /The table uses a different error distribution/);
  assert.match(doc.text, /makes no 128-bit security claim/);
});

test('Sphinx Mix retrieval distinguishes sender entropy from delivery evidence', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_sphinx_mix');
  const context = app.getContext('What does crypto-lab-sphinx-mix report when a pool holds all packets?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /with or without cover traffic/);
  assert.match(doc.text, /If nothing is delivered, sender entropy is unavailable/);
  assert.match(doc.text, /effective size is 2\^H/);
});

test('Format Ward grounding preserves the scope of the reported FF3-1 result', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_format_ward');
  const context = app.getContext('What does crypto-lab-format-ward say about the FF3-1 domain size?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /N=1,000 denotes one Feistel half/);
  assert.match(doc.text, /N\^2=1,000,000 values/);
  assert.match(doc.text, /distinguishing with advantage at least 0\.1/);
  assert.match(doc.text, /checksum such as Luhn or an application business rule can still reject ciphertext/);
  assert.match(doc.text, /reversible encryption and does not establish PCI DSS compliance/);
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /paired ciphertexts under fresh chosen tweaks/);
  assert.match(doc.text, /predicted success about 0\.951 against the valid-guess baseline 1\/3/);
  assert.match(doc.text, /parameter precondition does not hold on the toy domain/);
  assert.match(doc.text, /eight no-change findings and no blocked decision/);
  assert.match(doc.text, /does not claim to recover AES keys, break conforming FF3-1 parameters/);
});

test('Salamander grounding separates commitment games from their literature boundaries', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_salamander');
  const context = app.getContext('What does crypto-lab-salamander teach about GCM and CAU-C1?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def build_input\(\) -> bytes:/);
  assert.match(doc.text, /8,192 keys is about 0\.865/);
  assert.match(doc.text, /2,048 keys it is 0\.117, not 0\.118/);
  assert.match(doc.text, /scoped WebCrypto evidence to standard GCM/);
  assert.match(doc.text, /Poly1305's separate restrictions and arithmetic from GCM's equation/);
  assert.match(doc.text, /surveys early nonconforming OPAQUE implementations rather than describing an attack this lab builds/);
  assert.match(doc.text, /candidate set and an observable acceptance signal/);
  assert.match(doc.text, /unused general `ghash\(\{ aad, ct \}\)` path adds a spurious zero ciphertext block/);
  assert.match(doc.text, /five fixed findings and one blocked decision/);
  assert.match(doc.text, /status is BLOCKED rather than complete/);
});

test('OTP Vault grounding separates perfect secrecy from biased and reused-pad games', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_otp_vault');
  const context = app.getContext('What does crypto-lab-otp-vault teach about fresh, biased and reused pads?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def adversary\(oracle\) -> int:/);
  assert.match(doc.text, /success one half and unnormalized distinguishing advantage zero/);
  assert.match(doc.text, /one-byte success is exactly 3807\/4096/);
  assert.match(doc.text, /two sequential challenge queries under one pad/);
  assert.match(doc.text, /not an AES or ChaCha20 implementation/);
  assert.match(doc.text, /revised third edition \(2025\)/);
  assert.match(doc.text, /Definition 3\.18 and Proposition 3\.19/);
  assert.match(doc.text, /two fixed and five no-change findings, with no blocked decision/);
  assert.match(doc.text, /does not create a chosen-plaintext oracle/);
});

test('Vigenère Break grounding separates recovery measurements from period heuristics', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_vigenere_break');
  const context = app.getContext('What does crypto-lab-vigenere-break teach about its Python recovery game?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /3–6-letter repeating key/);
  assert.match(doc.text, /12–16 letters/);
  assert.match(doc.text, /predicted to succeed about 0\.9375 in the short mode and 0\.544 in the long mode/);
  assert.match(doc.text, /finite zero counts do not make the best prior guess's exact probability literally zero/);
  assert.match(doc.text, /proper divisors or multiples can preserve language-shaped columns/);
  assert.match(doc.text, /first threshold crossing is a bounded heuristic/);
  assert.match(doc.text, /four wording\/citation fixes, three no-change findings and no cryptographic-logic change/);
  assert.match(doc.text, /does not report a distinguishing advantage for this recovery game/);
});

test('Enclave Breach grounding preserves page-trace predictions and the blocked decoder decision', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_enclave_breach');
  const context = app.getContext('What does crypto-lab-enclave-breach teach about its Python page-trace game?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def adversary\(oracle\) -> int:/);
  assert.match(doc.text, /fault counts are 5 and 7/);
  assert.match(doc.text, /both have count 9/);
  assert.match(doc.text, /exact success 1\/2/);
  assert.match(doc.text, /shared immutable release 2026\.12\.10\.1/);
  assert.match(doc.text, /synchronous page fault aborts/);
  assert.match(doc.text, /Accuracy pass remains BLOCKED/);
  assert.match(doc.text, /exponent 0 has three faults and exponent 1 has four/);
  assert.match(doc.text, /fully erased observation also supports zero known bits/);
  assert.match(doc.text, /preserving exponentiation, page schedules, the default 0xb5 vector/);
});

test('McEliece Gate grounding identifies both published 348864 key sizes', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('How large are the mceliece348864 public and private keys in McEliece Gate?');
  assert.ok(context.sources.find(source => source.id === 'demo_crypto_lab_mceliece_gate')?.complete);
  assert.match(context.text, /public key is 261,120 bytes \(255 KiB\) and the private key is 6,492 bytes/);
  assert.doesNotMatch(context.text, /261 KB private key/);
});

test('named Masked Core retrieval scopes the result to the finite classroom fixture', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Masked Core teach?');
  const id = 'demo_crypto_lab_masked_core';
  const doc = corpus.find((entry) => entry.id === id);
  assert.ok(context.sources.find((source) => source.id === id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /finite seeded first-order trial with masking does not resolve the byte/);
  assert.match(doc.text, /measured ranks apply to the simulated leakage, seed, and trace budget/);
  assert.doesNotMatch(doc.text, /never converges/);
});

test('named Shelf Oracle retrieval keeps its 40-trial result scoped to the short shelf', () => {
  const app = loadApp(html);
  app.load(corpus);
  const id = 'demo_crypto_lab_shelf_oracle';
  const doc = corpus.find((entry) => entry.id === id);
  const context = app.getContext('What does Shelf Oracle teach?');
  assert.ok(context.sources.find((source) => source.id === id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /40-trial classroom comparison on a 16-position shelf/);
  assert.match(doc.text, /privacy argument relies on decision Ring-LWE/);
  assert.doesNotMatch(doc.text, /right every time/);
});

test('named Educational RSA retrieval scopes OAEP and PSS to PKCS #1 and protocol requirements', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Educational RSA teach?');
  const document = corpus.find((entry) => entry.id === 'demo_crypto_lab_rsa_educational');
  assert.ok(context.sources.find((source) => source.id === document.id)?.complete);
  assert.ok(context.text.includes(document.text));
  assert.match(document.text, /Production protocols specify the RSA scheme[.]/);
  assert.match(document.text, /retains the v1[.]5 schemes for compatibility/);
  assert.match(document.text, /compares deterministic textbook RSA ciphertext with randomized WebCrypto RSA-OAEP ciphertext/);
});

test('AES Modes grounding records the fixed GCM edge and post-pass source-cap blocker', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_aes_modes');
  const context = app.getContext('What is the AES Modes accuracy boundary?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /zero denominator now reports insufficient information instead of manufacturing H = 0/);
  assert.match(doc.text, /quantum-AES guidance sourced beyond this lab's already-exceeded five-primary-source cap/);
  assert.match(doc.text, /Accuracy track is explicitly blocked/);
  assert.equal(doc.reviewed.lab_commit, '126bc73efebe2063a6ddb7f0e88813a206b2d822');
});

test('DC-net grounding separates graph-specific anonymity from accountability systems', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_dc_net');
  const context = app.getContext('What does the DC-net Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def adversary\(oracle\) -> int:/);
  assert.match(doc.text, /exact success 1\/2 and unnormalized advantage 0/);
  assert.match(doc.text, /Coalition \{B, D\}.*exact success 1 with advantage 1/s);
  assert.match(doc.text, /eager, lazy and hybrid verification modes/);
  assert.match(doc.text, /none of those mechanisms are inherited by the basic browser model/);
});

test('Educational RSA grounding keeps textbook equality separate from the OAEP control', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_rsa_educational');
  const context = app.getContext('How does the Educational RSA Python Challenge compare textbook RSA and OAEP?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def adversary\(oracle\) -> int:/);
  assert.match(doc.text, /win every trial/);
  assert.match(doc.text, /expected success approximately 1\/2/);
  assert.match(doc.text, /ciphertext variation alone is not a proof of OAEP security/);
  assert.match(doc.text, /two fixed and three no-change dispositions/);
  assert.match(doc.text, /RFC 8017 citation now names K[.] Moriarty as editor/);
  assert.match(doc.text, /Accuracy track is explicitly blocked pending a source substitution/);
  assert.equal(doc.reviewed.lab_commit, 'a7e729599f10add5dd95844f69ca7ed30238d742');
});

test('Patron Shield grounding owns uniform, biased and colluding privacy games', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_patron_shield');
  const context = app.getContext('What does the Patron Shield Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def adversary\(oracle\) -> int:/);
  assert.match(doc.text, /exact success 1\/2 and advantage 0/);
  assert.match(doc.text, /exact success 3\/4/);
  assert.match(doc.text, /exact success 1/);
  assert.match(doc.text, /replicated XOR\/subset PIR rather than Shamir secret sharing/);
});

test('Bcrypt Forge grounding scopes recovery rates and corrected work claims', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_bcrypt_forge');
  const context = app.getContext('What does the Bcrypt Forge Python recovery game measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /62\/229 targets at cost 4 and 3\/229 at cost 8/);
  assert.match(doc.text, /Eksblowfish round count rather than generic bcrypt iterations/);
  assert.match(doc.text, /bcryptjs 3\.0\.3/);
  assert.match(doc.text, /timings and tuning assumptions as local/);
  assert.match(doc.text, /does not claim that bcrypt is universally obsolete/);
});

test('ChaCha20 Stream grounding keeps nonce reuse and implementation claims scoped', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_chacha20_stream');
  const context = app.getContext('What does the ChaCha20 Stream Python recovery game show?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /reused-key-and-nonce game/);
  assert.match(doc.text, /fresh-nonce control/);
  assert.match(doc.text, /256 GiB, not 256 GB/);
  assert.match(doc.text, /requires nonce uniqueness under a key/);
  assert.match(doc.text, /does not establish end-to-end side-channel or fault resistance/);
  assert.match(doc.text, /not a break of ordinary full 20-round ChaCha20/);
});

test('Blind Relay grounding separates the split view from metadata and collusion controls', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_blind_relay');
  const context = app.getContext('What does the Blind Relay Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /def adversary\(oracle\) -> int:/);
  assert.match(doc.text, /equalized split-view game has success 1\/2/);
  assert.match(doc.text, /padding hides the declared length join but not arbitrary traffic correlation/);
  assert.match(doc.text, /not a deployment deanonymization rate/);
});

test('Card Trick grounding owns the exact finite dealer probabilities', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_card_trick');
  const context = app.getContext('What does the Card Trick Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /exact success 1\/2 for the uniform dealer, 5\/8 for the four-depth dealer and 1 for the fixed cut/);
  assert.match(doc.text, /not generalized to every physical shuffle/);
});

test('Covert Channel grounding scopes the detector to its synthetic carrier model', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_covert_channel_studio');
  const context = app.getContext('What does the Covert Channel Studio Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /exact balanced success 0[.]9 for the declared fixture/);
  assert.match(doc.text, /only inside a declared carrier and detector model/);
  assert.match(doc.text, /not presented as a calibrated probability/);
});

test('DP Noise grounding distinguishes an ideal expectation from a finite estimate', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_dp_noise');
  const context = app.getContext('What does the DP Noise Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /exp\(epsilon\)\/\(1\+exp\(epsilon\)\)/);
  assert.match(doc.text, /measured estimate can land on either side/);
  assert.match(doc.text, /about 1[.]019996 times that line/);
});

test('ORAM Vault grounding keeps the access-trace experiment inside its model', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_oram_vault');
  const context = app.getContext('What does the ORAM Vault Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /direct-address positive control.*exact success 1/s);
  assert.match(doc.text, /Path ORAM game.*success 1\/2/s);
  assert.match(doc.text, /does not inherit multi-client integrity or access control/);
});

test('OT Gate grounding separates the invalid-point control from validated OT', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_ot_gate');
  const context = app.getContext('What does the OT Gate Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /valid prime-order group.*success is 1\/2/s);
  assert.match(doc.text, /invalid torsion-point positive control.*exact success 1/s);
  assert.match(doc.text, /original CDH-only UC proof has a gap/);
  assert.match(doc.text, /extension remains explicitly semi-honest/);
});

test('Pseudorandom Code grounding owns the weak-key and normal-key predictions', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_pseudorandom_code');
  const context = app.getContext('What does the Pseudorandom Code Python Challenge measure?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /exact weak-key success 0[.]7025 and signed advantage 0[.]405/);
  assert.match(doc.text, /normal-key no-repeat control has success 1\/2/);
  assert.match(doc.text, /frequency and runs tests cannot replace cryptanalysis/);
});

test('Phantom Vault answers keep the exact input encoding and trimming rules', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Phantom Vault teach?');
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_phantom_vault');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.match(context.text, /entered UTF-8 bytes, including spaces, without Unicode normalization/);
  assert.match(context.text, /trims surrounding whitespace from service and username, while preserving their case/);
  assert.match(context.text, /same passphrase, service, username, version, output length and character classes/);
  assert.match(context.text, /Reusing the service context by itself does not establish that passwords match/);
  assert.match(context.text, /storage-oriented PBKDF2 profile with salt requirements/);
});

test('named Shelf Oracle retrieval distinguishes observed residuals from modeled growth', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('What does Shelf Oracle teach?');
  const document = corpus.find((entry) => entry.id === 'demo_crypto_lab_shelf_oracle');
  assert.ok(context.sources.find((source) => source.id === document.id)?.complete);
  assert.ok(context.text.includes(document.text));
  assert.match(document.text, /errors can reinforce or offset each other/);
  assert.match(document.text, /measured rounding margin can rise or fall between steps/);
  assert.match(document.text, /six-sigma estimate models typical noise/);
});

test('Harvest Vault and Grover retrieval keeps the planning baseline and query scope', () => {
  const app = loadApp(html);
  app.load(corpus);
  const harvest = app.getContext('What does Harvest Vault teach?');
  const grover = app.getContext('What does Crypto Lab Grover teach?');
  assert.ok(harvest.sources.find(source => source.id === 'demo_crypto_lab_harvest_vault')?.complete);
  assert.match(harvest.text, /fixed 2026 baseline/);
  assert.match(harvest.text, /notice encrypted at the 2026 planning baseline expires in 2031/);
  assert.match(harvest.text, /session keys depend on quantum-vulnerable key establishment/);
  assert.ok(grover.sources.find(source => source.id === 'demo_crypto_lab_grover')?.complete);
  assert.match(grover.text, /2\^128 for a 256-bit key/);
  assert.match(grover.text, /Query counts do not measure gate count, elapsed time or practical feasibility/);
  for (const id of ['aes256gcm', 'aes256gcmsiv']) {
    assert.match(corpus.find(row => row.id === id).text, /ideal generic AES-256 key-search query count/);
  }
});

test('named GGH Trapdoor retrieval preserves the actual-noise qualification', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_ggh_trapdoor');
  const context = app.getContext('What does GGH Trapdoor teach?');
  assert.ok(context.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(context.text, /uniform draw can still contain only ±3/);
  assert.match(context.text, /Use the displayed error vector to decide/);
  assert.match(context.text, /original GGH paper evaluates round-off at dimensions 80–160/);
  assert.match(context.text, /published Internet challenges used dimensions 200–400 and fixed the error magnitude at 3/);
});

test('second Distinguish batch grounding records each Challenge and accuracy boundary', () => {
  const expected = [
    ['demo_crypto_lab_residue_gate', '6b3ad530140b0bde69f6c4d37a5147470407d7df', /canonical root-oracle query/, /no new discrepancy/],
    ['demo_crypto_lab_ring_sign', 'e51c811fc1aeab6677553e5a3b18059d4544973b', /one-transcript signer ambiguity/, /conditional computational model/],
    ['demo_crypto_lab_shadow_vault', 'a273636597affcc6409805ba6e99e45978666e76', /leaky one-byte length marker/, /passphrase meter as a heuristic/],
    ['demo_crypto_lab_split_point', 'a47be9d74854fb7da18bbbbee9648b32bb594231', /either one copied DPF key or both keys/, /five earlier corrections/],
    ['demo_crypto_lab_stego_suite', 'b87d1448b71713a6974e0a204972651134ab5649', /pair-count classifier/, /blocked under the five-source cap/],
    ['demo_crypto_lab_subliminal_channels', '4e8d723d521e02dc16cb3527ce8f639f9efdd407', /deterministic RFC 6979 signing/, /never mislabeled as verifier disagreement/],
    ['demo_crypto_lab_subverted_cipher', 'eef51f19f10ddbc16ea70e4b1b21c57fb2060a0d', /outsider and the subversion-key holder/, /all-block counter uniqueness requirement/],
    ['demo_crypto_lab_token_tell', '050612d6cfa7a9ab7c308355d0c875712f4e26ca', /exact 11\/12 fixture success and 5\/6 signed advantage/, /without a manifest/],
  ];

  for (const [id, commit, challenge, accuracy] of expected) {
    const doc = corpus.find((entry) => entry.id === id);
    assert.ok(doc, `${id} must stay in the corpus`);
    assert.match(doc.text, /## Python Challenge and literature accuracy rollout/);
    assert.match(doc.text, challenge);
    assert.match(doc.text, accuracy);
    assert.deepEqual(doc.reviewed, { lab_commit: commit, date: '2026-12-12' });
  }
});

test('first Search batch grounding records each Challenge and accuracy boundary', () => {
  const expected = [
    ['demo_crypto_lab_aes_anatomy', 'd9c6a8c25c81d4cbe41506683cf9c2e57df3b981', /late-round chosen-location fault oracle/, /TLS RFC 9846 and July 2026 modified-seven-round claim families/],
    ['demo_crypto_lab_air_stream', '231f9d8837aec177a13a25a6eea2fb09848cb7ff', /exact 32-byte target/, /KAT agreement is not a constant-time result/],
    ['demo_crypto_lab_ascon', '318abe3e5a90fb9690a357fb9d66ed49e3e3ec9e', /reused Ascon first-block mask/, /removed universal .* figures and the “Smallest” superlative/],
    // Re-reviewed 2026-12-17 at the commit that added Exhibits 12-14; the
    // Challenge and accuracy text this batch grounded is unchanged and still
    // asserted below, so only the review pin moves.
    ['demo_crypto_lab_attribute_gate', 'dfdffb460f3d97c60915421cd097bf254d679283', /strongest Bob\/Eve splice measured 0\/10/, /48-character parser rule/, '2026-12-17'],
    ['demo_crypto_lab_babel_hash', 'd5891c2d1544b405a3ac80de729c39500df6f612', /prefix-MAC length-extension programs measured 10\/10/, /BLAKE3 tree\/XOF and Grover sources/],
    ['demo_crypto_lab_biham_lens', 'b2738c35846670927b809fb0a5d806d654fa9ce9', /explicit eligible-key distribution/, /211 of 2,000 keys/],
    ['demo_crypto_lab_bitcoin_wallet', '241d1bfd4dfae56700549d8249fdb672b193fe05', /different checksum-valid final word/, /non-hardened child private key/],
    ['demo_crypto_lab_broken_trust', '4ea5b0a900bb6adaadb465022833b9a2b3c6bcc8', /5,000 masking-bit relations/, /zero score means consistency/],
    ['demo_crypto_lab_ciphertext_mirror', '0aca0cab8f3df37c29a8db2cc8784c2b9e4e3ee1', /352 synthetic threshold comparisons/, /implicit rejection selects the real or fallback shared secret/],
    ['demo_crypto_lab_cold_boot', '30e041ad20d09ce1e96ab088741111be6586082b', /independently decayed 176-byte expanded-key image/, /sleep and hibernation separately/],
  ];

  for (const [id, commit, challenge, accuracy, date = '2026-12-13'] of expected) {
    const doc = corpus.find((entry) => entry.id === id);
    assert.ok(doc, `${id} must stay in the corpus`);
    assert.match(doc.text, /## Python Challenge and literature accuracy rollout/);
    assert.match(doc.text, challenge);
    assert.match(doc.text, accuracy);
    assert.deepEqual(doc.reviewed, { lab_commit: commit, date });
  }
});

test('second Search implementation batch grounds each Challenge and accuracy correction', () => {
  const expected = [
    ['demo_crypto_lab_corrupted_oracle', '34e0e3f0f7e2d3aa793fa71d980b4b9215c28a49', /exact next 30-byte output/, /false claim that the same construction sits behind OpenBSD/],
    ['demo_crypto_lab_dead_sea_cipher', 'f1fd4f11bac3f2989680d2dfb789b8a967d95685', /all 3,120 message\/key cases/, /separates the AES primitive from GCM/],
    ['demo_crypto_lab_dedup_vault', '1c305575e7c47f367a71a90e27a8e5c572eb1e6b', /14\/40 against its exact 3\/8 prediction/, /upload timing, reference counts and deletion metadata/],
    ['demo_crypto_lab_dkg_gate', 'f2019153e30bd3f74234d1ba9ea194edd4b7135e', /sixteen visible real subset-sum keys/, /corrects the GJKR abstraction and probability wording/],
    ['demo_crypto_lab_drbg_arena', '1a7a896977ff45da2d12fd93df9a8be55a2028c9', /20\/20 exact predictions without reseeding and 0\/20/, /raw-source health tests from post-output statistical diagnostics/],
  ];

  for (const [id, commit, challenge, accuracy] of expected) {
    const doc = corpus.find((entry) => entry.id === id);
    assert.ok(doc, `${id} must stay in the corpus`);
    assert.match(doc.text, /## Python Challenge and literature accuracy rollout/);
    assert.match(doc.text, challenge);
    assert.match(doc.text, accuracy);
    assert.deepEqual(doc.reviewed, { lab_commit: commit, date: '2026-12-13' });
  }
});

test('Drift Key grounding separates the measured attack from fuzzy-extractor bounds', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_drift_key');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Drift Key Python Challenge measure?');
  assert.ok(doc, 'Drift Key must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /independently derived success 0\.49193966417259494/);
  assert.match(doc.text, /blind valid reading succeeds on 121 of 32,768/);
  assert.match(doc.text, /separates the theorem's entropy-loss bound from the lab's exact product-distribution attack probability/);
  assert.match(doc.text, /two correlated helpers require a reusable-helper model/);
  assert.match(doc.text, /does not establish active robustness against modified helper data/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '50ef9ebaa7e243c5362a3d67f9591afdbe5d64a4',
    date: '2026-12-13',
  });
});

test('Enigma Forge grounding scopes exact recovery and keeps the historical lineages distinct', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_enigma_forge');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Enigma Forge Python Challenge recover?');
  assert.ok(doc, 'Enigma Forge must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /eligible state space has 16,224 starts and a blind baseline of 1\/16,224/);
  assert.match(doc.text, /650 pairs in the full 17,576-state space converge/);
  assert.match(doc.text, /measured 10\/10 for the known-good search and 0\/10 for the negative control/);
  assert.match(doc.text, /separates reciprocity from no-self-encryption/);
  assert.match(doc.text, /Polish bomba, Turing-Welchman Bombe and U\.S\. Navy systems/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '5522ede86d702c4a7d6eabe1aa6de9907a978282',
    date: '2026-12-13',
  });
});

test('Entropy Collapse grounding scopes recovery to the declared weak-seed model', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_entropy_collapse');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Entropy Collapse Python Challenge recover?');
  assert.ok(doc, 'Entropy Collapse must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /twelve-bit boot-seed model/);
  assert.match(doc.text, /known-good program measured 10\/10 in the native kit and 10\/10 in the live browser/);
  assert.match(doc.text, /blind candidate index has baseline 1\/4,096/);
  assert.match(doc.text, /not a weakness in SHA-256, HMAC or a correctly seeded HMAC_DRBG/);
  assert.match(doc.text, /distinguishes the 4,096-candidate classroom model from a claim about source min-entropy/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '72ec9a1d3a08668de622a35c701628c294418167',
    date: '2026-12-13',
  });
});

test('Export Grade grounding scopes TEA1 recovery and separates the AES attack models', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_export_grade');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Export Grade Python Challenge recover?');
  assert.ok(doc, 'Export Grade must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh 32-bit TEA1 working register from a declared 256-candidate window/);
  assert.match(doc.text, /blind-window baseline is 1\/256/);
  assert.match(doc.text, /known-good program measured 10\/10 in the native kit and 10\/10 in the live browser/);
  assert.match(doc.text, /full-codebook AES-128 SIM time is 2\^125\.31, a 2\.69-bit advantage/);
  assert.match(doc.text, /passive candidate validation needs the public frame plus enough known plaintext and ciphertext/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: 'bbb63cbe9f572d56ae8d809e3ad4d20a099451a9',
    date: '2026-12-13',
  });
});

test('Factor Forge grounding scopes weak-semiprime recovery and its source boundaries', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_factor_forge');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Factor Forge Python Challenge recover?');
  assert.ok(doc, 'Factor Forge must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> tuple\[bytes, bytes\]:/);
  assert.match(doc.text, /fresh 48-bit teaching semiprime/);
  assert.match(doc.text, /independently prime and their product is N/);
  assert.match(doc.text, /recovered 10\/10 fresh targets in the accepted live run/);
  assert.match(doc.text, /five no-change findings/);
  assert.match(doc.text, /not evidence that general production RSA is broken/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '5865f731ebda14d4c5382ff5f6565e10c32e9fd1',
    date: '2026-12-14',
  });
});

test('Feistel Forge grounding scopes reduced 2DES recovery and its theorem boundaries', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_feistel_forge');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Feistel Forge Python Challenge recover?');
  assert.ok(doc, 'Feistel Forge must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /two fresh eight-bit DES key indices/);
  assert.match(doc.text, /requires both ciphertexts to match/);
  assert.match(doc.text, /recovered 10\/10 fresh targets in the accepted live run/);
  assert.match(doc.text, /four no-change findings/);
  assert.match(doc.text, /not evidence that full-width DES keys can be recovered/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '89ccec8c05a4b5d49ea2b7cdacec61028c46f11a',
    date: '2026-12-14',
  });
});

test('FROST grounding scopes three-session share recovery and the source-cap boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_frost_threshold');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the FROST Threshold Python Challenge recover?');
  assert.ok(doc, 'FROST Threshold must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh 3-of-5 Shamir group/);
  assert.match(doc.text, /three non-singular response transcripts/);
  assert.match(doc.text, /multiplies the answer by the Ed25519 base point/);
  assert.match(doc.text, /recovered 10\/10 fresh targets in the accepted live run/);
  assert.match(doc.text, /all-zero control recovered 0\/10/);
  assert.match(doc.text, /five-source cap leaves the broader accountable-threshold BLS and adaptive-corruption research claim families outside/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: 'ea155e6185eeaa971f408ed8a92c7ec36169513d',
    date: '2026-12-14',
  });
});

test('Function Key grounding scopes authorized vector recovery and the five-source accuracy close', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_function_key');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Function Key Python Challenge recover?');
  assert.ok(doc, 'Function Key must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh four-coordinate hidden vector/);
  assert.match(doc.text, /invalid and duplicate requests consume budget/);
  assert.match(doc.text, /real TypeScript `keyDer` and `decrypt` path/);
  assert.match(doc.text, /recovered 10\/10 fresh vectors in the accepted live run/);
  assert.match(doc.text, /fixed all-zero control recovered 0\/10/);
  assert.match(doc.text, /not an attack on ABDP15 or evidence that functional encryption is broken/);
  assert.match(doc.text, /accuracy pass closed 0 fixed, 0 blocked and 5 no-change findings/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '594526db485501ab73d36ced551bdadab6dfd59c',
    date: '2026-12-14',
  });
});

test('Garbled Gate grounding scopes reused-label recovery and the corrected OT boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_garbled_gate');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Garbled Gate Python Challenge recover?');
  assert.ok(doc, 'Garbled Gate must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /one fresh garbled AND gate/);
  assert.match(doc.text, /real TypeScript `evaluateAndGateDemo` path/);
  assert.match(doc.text, /complete two-input transcript/);
  assert.match(doc.text, /recovered 10\/10 fresh hidden bits on the deployed origin/);
  assert.match(doc.text, /no-query fixed-zero control recovered 0\/10/);
  assert.match(doc.text, /withdraws the proceedings version's UC-security claim/);
  assert.match(doc.text, /not a break of fresh single-use garbling/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '085d6d9aacdc98518b6968992bc1ccebfb4862c7',
    date: '2026-12-14',
  });
});

test('GGH Trapdoor grounding owns mod-six recovery and the five-source accuracy boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_ggh_trapdoor');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the GGH Trapdoor Python Challenge recover?');
  assert.ok(doc, 'GGH Trapdoor must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /real TypeScript `gghKeygen`, `encrypt` and `reEncryptionCheck` path/);
  assert.match(doc.text, /one free `info\(\)` call and no hidden-oracle queries/);
  assert.match(doc.text, /solves the row congruence modulo two and modulo three/);
  assert.match(doc.text, /blind binary vector succeeds with probability 2\^-8/);
  assert.match(doc.text, /On the deployed origin.*recovered 10\/10 fresh messages/);
  assert.match(doc.text, /out-of-alphabet control recovered 0\/10/);
  assert.match(doc.text, /four of five published challenge dimensions/);
  assert.match(doc.text, /forgery-capable basis is not necessarily the original private basis/);
  assert.match(doc.text, /shared-trapdoor paper does not establish security for this toy page/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: 'dac86db95129fa05c99760bf3db863c10f303bb4',
    date: '2026-12-14',
  });
});

test('Ghost Commit grounding owns reachable-history recovery and the revocation boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_ghost_commit');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Ghost Commit Python Challenge recover?');
  assert.ok(doc, 'Ghost Commit must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh 96-bit lowercase-hex credential suffix/);
  assert.match(doc.text, /real Git commit, tree and blob objects/);
  assert.match(doc.text, /one `info\(\)` call, six `commit\(oid\)` calls and 48 combined/);
  assert.match(doc.text, /capability-bound parent, tree and blob links/);
  assert.match(doc.text, /exact credential bytes, a matching reachable non-HEAD history finding and a clean HEAD-only scan/);
  assert.match(doc.text, /recovered 10\/10 fresh repositories/);
  assert.match(doc.text, /fixed blind-suffix control recovered 0\/10/);
  assert.match(doc.text, /blind suffix succeeds with probability 2\^-96/);
  assert.match(doc.text, /0 fixed, 0 blocked and 5 no-change findings/);
  assert.match(doc.text, /not a hash collision or preimage attack/);
  assert.match(doc.text, /does not recall copies or revoke the exposed credential/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '1fe6ef2a12a8b3a66aee61d00c701fb4488a4f6d',
    date: '2026-12-14',
  });
});

test('Glass Box grounding owns production-trace DCA recovery and the five-source boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_glass_box');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Glass Box Python Challenge recover?');
  assert.ok(doc, 'Glass Box must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh AES-128 key and fresh internal encodings/);
  assert.match(doc.text, /authoritative Chow-style table network/);
  assert.match(doc.text, /free `info\(\)` call declares the 256-trace budget/);
  assert.match(doc.text, /returns two packed bytes/);
  assert.match(doc.text, /absolute difference of the two means/);
  assert.match(doc.text, /two fresh, withheld AES plaintext\/ciphertext pairs/);
  assert.match(doc.text, /reviewed strict-winner margin/);
  assert.match(doc.text, /recovered 10\/10 fresh keys/);
  assert.match(doc.text, /fixed-key control recovered 0\/10/);
  assert.match(doc.text, /blind key succeeds with probability 2\^-128/);
  assert.match(doc.text, /0 fixed, 0 blocked and 5 no-change findings/);
  assert.match(doc.text, /does not claim that DCA breaks every white-box design/);
  assert.match(doc.text, /implements only BGE step A1/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: 'e9124c0758e4947ae1c0b45f3a4f41d6773dbb72',
    date: '2026-12-14',
  });
});

test('Good Randomness grounding owns PIN recovery and the output-versus-seed boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_good_randomness');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Good Randomness Python Challenge recover?');
  assert.ok(doc, 'Good Randomness must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh uniformly sampled four-digit PIN/);
  assert.match(doc.text, /fresh public 12-byte nonce/);
  assert.match(doc.text, /real lab ChaCha20 implementation/);
  assert.match(doc.text, /One free `info\(\)` call/);
  assert.match(doc.text, /10,000-candidate budget/);
  assert.match(doc.text, /one to 256 candidates per `derive\(pins\)` call/);
  assert.match(doc.text, /exact four ASCII decimal bytes/);
  assert.match(doc.text, /independently reproduces all 32 observed bytes/);
  assert.match(doc.text, /recovered 3\/3 native and 10\/10 live/);
  assert.match(doc.text, /blind PIN baseline is 1\/10,000/);
  assert.match(doc.text, /0 fixed, 0 blocked and 5 no-change findings/);
  assert.match(doc.text, /visual randomness tests do not establish seed strength/);
  assert.match(doc.text, /fixed nonce makes the toy mapping reproducible/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: 'c2e040d1ca2bfb03fb94c1040cb3869890649278',
    date: '2026-12-14',
  });
});

test('Hash Zoo grounding owns the one-inverse free-start preimage boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_hash_zoo');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Hash Zoo Python Challenge recover?');
  assert.ok(doc, 'Hash Zoo must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh public 16-byte AES message-key/);
  assert.match(doc.text, /fresh hidden non-zero 16-byte chaining input/);
  assert.match(doc.text, /call `info\(\)` exactly once/);
  assert.match(doc.text, /call `inverse\(block\)` exactly once/);
  assert.match(doc.text, /return exactly 16 raw bytes/);
  assert.match(doc.text, /independently re-encrypts it to reproduce the target/);
  assert.match(doc.text, /restores Davies–Meyer feed-forward to require a strict mismatch/);
  assert.match(doc.text, /recovered 3\/3 native and 10\/10 production-browser trials/);
  assert.match(doc.text, /success probability 1\/\(2\^128−1\)/);
  assert.match(doc.text, /0 fixed, 0 blocked and 5 no-change findings/);
  assert.match(doc.text, /fixes 1,024-byte internal chunks independently of application update calls/);
  assert.match(doc.text, /not automatically reachable from a prescribed IV/);
  assert.match(doc.text, /do not claim a general AES inversion/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '71a2c1fefda7f38e1c246cdeb3028b4ac930c7ad',
    date: '2026-12-16',
  });
});

test('Honey Encryption grounding owns the one-known-pair recovery boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_honey_encryption');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the Honey Encryption Python Challenge recover?');
  assert.ok(doc, 'Honey Encryption must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes:/);
  assert.match(doc.text, /fresh uniformly chosen password from a 32-password dictionary/);
  assert.match(doc.text, /fresh known card and target card/);
  assert.match(doc.text, /fresh DTE seeds and salts/);
  assert.match(doc.text, /must be called exactly once/);
  assert.match(doc.text, /aligned plausible candidates/);
  assert.match(doc.text, /calls `decrypt\(password\)` exactly once/);
  assert.match(doc.text, /returns exactly 16 ASCII decimal bytes/);
  assert.match(doc.text, /independent decryption of both the known and target ciphertexts/);
  assert.match(doc.text, /Luhn validity alone is not success/);
  assert.match(doc.text, /baseline 1\/32/);
  assert.match(doc.text, /3\/3 native and 10\/10 production-browser trials/);
  assert.match(doc.text, /All 17 Challenge mutations and 9 retained lab mutations were killed/);
  assert.match(doc.text, /0 fixed, 0 blocked and 5 no-change findings/);
  assert.match(doc.text, /uniform account distribution and independent messages/);
  assert.match(doc.text, /repeated-use security does not follow automatically/);
  assert.match(doc.text, /Password-policy measurements are context rather than a honey-encryption theorem/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '4cc8c5d7105130c5c91c17b781adc36a0805ae73',
    date: '2026-12-16',
  });
});

test('HPKE Envelope grounding owns the compromised-recipient Auth forgery boundary', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_hpke_envelope');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the HPKE Envelope Python Challenge forge?');
  assert.ok(doc, 'HPKE Envelope must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def forge\(oracle\) -> tuple\[bytes, bytes\]:/);
  assert.match(doc.text, /fresh sender and recipient X25519 keys/);
  assert.match(doc.text, /must be called exactly once/);
  assert.match(doc.text, /compromised `skR`, public `pkR` and `pkS`/);
  assert.match(doc.text, /never exposes `skS`/);
  assert.match(doc.text, /exactly 11 bounded primitive calls/);
  assert.match(doc.text, /authoritative RFC 9180 `SetupAuthR` and `Open` path/);
  assert.match(doc.text, /exact chosen plaintext/);
  assert.match(doc.text, /3\/3 native and 10\/10 production-browser forgeries/);
  assert.match(doc.text, /random-tag control measured 0\/10/);
  assert.match(doc.text, /`2\^-128` AES-GCM tag baseline/);
  assert.match(doc.text, /All 23 Challenge mutations and 19 retained Sign-then-Encrypt mutations were killed/);
  assert.match(doc.text, /0 fixed, 0 blocked and 5 no-change findings/);
  assert.match(doc.text, /recipient-compromise KCI boundary/);
  assert.match(doc.text, /do not add replay protection or establish general side-channel resilience/);
  assert.match(doc.text, /not claimed as a proof of this lab’s bespoke bounded profile/);
  assert.deepEqual(doc.reviewed, {
    lab_commit: '902af90dea7a456062026e88b9670a39604175aa',
    date: '2026-12-17',
  });
});

test('HQC Timing grounding scopes exact support recovery to its synthetic model', () => {
  const doc = corpus.find((entry) => entry.id === 'demo_crypto_lab_hqc_timing');
  const context = loadApp(html);
  context.load(corpus);
  const retrieved = context.getContext('What does the HQC Timing Python Challenge recover?');
  assert.ok(doc, 'HQC Timing must stay in the corpus');
  assert.ok(retrieved.sources.find((source) => source.id === doc.id)?.complete);
  assert.ok(retrieved.text.includes(doc.text));
  assert.match(doc.text, /def recover\(oracle\) -> bytes/);
  assert.match(doc.text, /four-of-sixteen secret support/);
  assert.match(doc.text, /256-query plan/);
  assert.match(doc.text, /probability 1\/1,820/);
  assert.match(doc.text, /constant-time control removes the modeled weight-dependent term/);
  assert.match(doc.text, /Neither exercise implements historical HQC ciphertexts/);
  assert.match(doc.text, /5,441 decoding requests/);
  assert.equal(doc.reviewed?.lab_commit, 'be31f1992c6e75ce551aa660dcba99538e72e211');
});

test('BIKE comparison distinguishes FIPS 203 from HQC selection', () => {
  const app = loadApp(html);
  app.load(corpus);
  const context = app.getContext('Is BIKE a standardized KEM, or should I use ML-KEM or HQC?');
  assert.ok(context.sources.some((source) => source.id === 'bike'));
  const bike = corpus.find((entry) => entry.id === 'bike');
  const hqc = corpus.find((entry) => entry.id === 'hqc');
  assert.match(bike.text, /ML-KEM is standardized in FIPS 203\. HQC was selected for standardization and has no published NIST standard yet\./);
  assert.match(hqc.text, /Status: Selected by NIST, standard in development/);
  assert.doesNotMatch(context.text, /HQC for standardized deployments/);
});

test('FROST reference separates the informational signing specification from key setup', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find(entry => entry.id === 'frost');
  const context = app.getContext('What does RFC 9591 say about FROST threshold Schnorr signing and key generation?');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /informational IRTF Crypto Forum Research Group specification/);
  assert.match(doc.text, /without reconstructing the group private key during signing/);
  assert.match(doc.text, /leaves distributed key generation out of scope/);
  assert.match(doc.text, /trusted-dealer example in Appendix C/);
  assert.match(doc.text, /application handles absent signers and recovery after an abort/);
});

test('verifiable sharing references separate dealer consistency, hiding, and binding', () => {
  const app = loadApp(html);
  app.load(corpus);
  const feldman = corpus.find(entry => entry.id === 'feldman_vss');
  const pedersen = corpus.find(entry => entry.id === 'pedersen_vss');
  const feldmanContext = app.getContext('What do Feldman VSS commitments establish about a trusted dealer and Shamir shares?');
  const pedersenContext = app.getContext('What conditions make Pedersen VSS commitments hiding and computationally binding?');
  assert.ok(feldmanContext.sources.find(source => source.id === feldman.id)?.complete);
  assert.ok(pedersenContext.sources.find(source => source.id === pedersen.id)?.complete);
  assert.match(feldman.text, /same authenticated commitment list/);
  assert.match(feldman.text, /deterministic and do not provide hiding/);
  assert.match(feldman.text, /Distributed key generation requires a separate protocol/);
  assert.match(pedersen.text, /Fresh, uniform, independent blinding/);
  assert.match(pedersen.text, /no participant know the discrete-log relation/);
  assert.match(pedersen.text, /does not certify the randomness used by the dealer/);
});

test('XMSS reference separates signer state and the NIST deployment profile', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find(entry => entry.id === 'xmss');
  const context = app.getContext('How does XMSS handle one-time leaf state under NIST SP 800-208?');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.match(doc.text, /Each leaf index is used at most once/);
  assert.match(doc.text, /Persist the updated signing index before releasing a signature/);
  assert.match(doc.text, /hardware cryptographic module that does not permit export/);
  assert.match(doc.text, /does not establish profile compliance/);
});

test('HKDF reference separates salt, context, and output length', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find(entry => entry.id === 'hkdf');
  const context = app.getContext('What does HKDF-SHA-256 do with salt, context information and output length?');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.match(doc.text, /If the salt is absent, RFC 5869 uses HashLen zero bytes/);
  assert.match(doc.text, /output limit is 8,160 bytes/);
  assert.match(doc.text, /Expansion does not add entropy to the input secret/);
  assert.match(doc.text, /password-specific KDF/);
});

test('AES-GCM-SIV and Nonce Guard references scope repeated inputs and recommended nonces', () => {
  const app = loadApp(html);
  app.load(corpus);
  const algorithm = corpus.find(entry => entry.id === 'aes256gcmsiv');
  const demo = corpus.find(entry => entry.id === 'demo_crypto_lab_nonce_guard');
  const algorithmContext = app.getContext('What nonce policy does RFC 8452 recommend for AES-256-GCM-SIV?');
  const demoContext = app.getContext('What does Nonce Guard demonstrate about AES-GCM-SIV repeated inputs and associated data?');
  assert.ok(algorithmContext.sources.find(source => source.id === algorithm.id)?.complete);
  assert.ok(demoContext.sources.find(source => source.id === demo.id)?.complete);
  assert.match(algorithm.text, /recommends random 96-bit nonces and advises against intentional reuse/);
  assert.match(algorithm.text, /plaintext and associated data reproduces the encrypted result/);
  assert.match(demo.text, /length is visible regardless/i);
  assert.match(demo.text, /mandatory-to-implement suite is TLS_AES_128_GCM_SHA256/);
  assert.doesNotMatch(demo.text, /keystream is never reused/i);
});

test('PLONK reference scopes use of a universal setup and its proof byte example', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find(entry => entry.id === 'plonk');
  const context = app.getContext('What setup and proof encoding does KZG-based PLONK in snarkjs use?');
  assert.ok(context.sources.find(source => source.id === doc.id)?.complete);
  assert.match(doc.text, /supported degree bound/);
  assert.match(doc.text, /A circuit still has to be compiled and preprocessed/);
  assert.match(doc.text, /768 proof-data bytes, with public inputs supplied separately/);
  assert.match(doc.text, /upstream Zcash Halo 2 uses a different commitment backend/);
});

test('key exchange references distinguish raw X25519 and ML-KEM wire objects', () => {
  const app = loadApp(html);
  app.load(corpus);
  const checks = [
    ['curve25519', 'What does Curve25519 / X25519 RFC 7748 require for a 32-byte output and the all-zero check?', /TLS 1.3 requires that check and abort/],
    ['mlkem768', 'What does FIPS 203 say about ML-KEM-768 output sizes?', /1,184-byte encapsulation key, a 1,088-byte ciphertext/],
    ['mlkem1024', 'What are ML-KEM-1024 encapsulation key and ciphertext sizes?', /1,568-byte encapsulation key, a 1,568-byte ciphertext/]
  ];
  for (const [id, query, assertion] of checks) {
    const doc = corpus.find(entry => entry.id === id);
    const context = app.getContext(query);
    assert.ok(context.sources.find(source => source.id === id)?.complete);
    assert.match(doc.text, assertion);
  }
});

test('AES-CMAC reference states NIST Appendix B per-key message-span limits', () => {
  const app = loadApp(html);
  app.load(corpus);
  const doc = corpus.find(entry => entry.id === 'cmac_aes');
  const context = app.getContext('What per-key usage bounds does NIST SP 800-38B Appendix B recommend for AES-CMAC?');
  assert.ok(context.sources.find(source => source.id === 'cmac_aes')?.complete);
  assert.ok(context.text.includes(doc.text));
  assert.match(doc.text, /birthday-collision scale of about 2\^64 messages; that is not a safe per-key allowance/);
  assert.match(doc.text, /no more than 2\^48 messages per key for general-purpose AES-CMAC use/);
  assert.match(doc.text, /higher confidence, it recommends measuring the total message span in blocks and limiting that span to no more than 2\^48 blocks/);
  assert.match(doc.text, /counting all implementations that share the key/);
  assert.doesNotMatch(doc.text, /safe message volume to ~2\^64 blocks per key/);
  assert.match(algorithmMirror, /For general-purpose AES-CMAC use, SP 800-38B Appendix B recommends at most 2\^48 messages per key/);
  assert.match(algorithmMirror, /birthday-collision scale near 2\^64 arbitrary messages/);
  assert.doesNotMatch(algorithmMirror, /safe message volume to ~2\^64 blocks per key/);
});
