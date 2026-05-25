import express from "express";
import { isValidCariDID, resolveCariDID } from "./resolver.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/1.0/identifiers/:did", async (req, res) => {
  const did = decodeURIComponent(req.params.did);

  if (!isValidCariDID(did)) {
    return res.status(400).json({
      "@context": "https://w3id.org/did-resolution/v1",
      didDocument: null,
      didDocumentMetadata: {},
      didResolutionMetadata: {
        error: "invalidDid",
        message: `Not a valid did:cari: identifier: ${did}`,
      },
    });
  }

  try {
    const didDocument = await resolveCariDID(did);

    if (!didDocument) {
      return res.status(404).json({
        "@context": "https://w3id.org/did-resolution/v1",
        didDocument: null,
        didDocumentMetadata: {},
        didResolutionMetadata: { error: "notFound" },
      });
    }

    res.set("Content-Type", "application/did+ld+json");
    res.json({
      "@context": "https://w3id.org/did-resolution/v1",
      didDocument,
      didDocumentMetadata: { created: undefined },
      didResolutionMetadata: { contentType: "application/did+ld+json" },
    });
  } catch (err) {
    console.error("Resolution error:", err.message);
    res.status(500).json({
      "@context": "https://w3id.org/did-resolution/v1",
      didDocument: null,
      didDocumentMetadata: {},
      didResolutionMetadata: { error: "internalError" },
    });
  }
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", method: "did:cari" });
});

app.listen(PORT, () => {
  console.log(`did:cari resolver listening on port ${PORT}`);
});
