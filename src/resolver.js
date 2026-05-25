import { queryOne } from "./db.js";

const DID_PATTERN =
  /^did:cari:([^:]+):([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

export function isValidCariDID(did) {
  return DID_PATTERN.test(did);
}

export async function resolveCariDID(did) {
  const row = await queryOne("SELECT * FROM veramo_dids WHERE did = $1", [did]);
  if (!row) return null;

  const keys = row.keys || [];
  const key = keys[0];
  if (!key?.publicKeyHex) return null;

  return {
    "@context": [
      "https://www.w3.org/ns/did/v1",
      "https://w3id.org/security/suites/ed25519-2020/v1",
    ],
    id: did,
    controller: did,
    verificationMethod: [
      {
        id: `${did}#key-1`,
        type: "Ed25519VerificationKey2020",
        controller: did,
        publicKeyHex: key.publicKeyHex,
      },
    ],
    authentication: [`${did}#key-1`],
    assertionMethod: [`${did}#key-1`],
    capabilityInvocation: [`${did}#key-1`],
    capabilityDelegation: [`${did}#key-1`],
    service: [],
  };
}
