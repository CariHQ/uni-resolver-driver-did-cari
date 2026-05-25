# uni-resolver-driver-did-cari

Universal Resolver driver for the `did:cari:` DID method, part of the [Cari](https://cari.global) citizen empowerment platform.

## DID Method

**Syntax:** `did:cari:<type>:<uuid>`

| Segment | Values |
|---------|--------|
| `type`  | `issuer`, `user`, `agent` |
| `uuid`  | Standard UUID v4 |

**Examples:**
- `did:cari:issuer:3f8a1b2c-4d5e-6f7a-8b9c-0d1e2f3a4b5c`
- `did:cari:user:a1b2c3d4-e5f6-7890-abcd-ef1234567890`

## Driver

The driver exposes a single endpoint implementing the [W3C DID Resolution HTTP Binding](https://w3c-ccg.github.io/did-resolution/):

```
GET /1.0/identifiers/:did
```

It looks up the DID from a CockroachDB/PostgreSQL `veramo_dids` table populated by the [Cari backend](https://github.com/CariHQ/cari-me) and returns a W3C DID Resolution Result containing an Ed25519 verification key.

## Docker image

```
ghcr.io/carihq/uni-resolver-driver-did-cari
```

Published to [GitHub Container Registry](https://github.com/CariHQ/uni-resolver-driver-did-cari/pkgs/container/uni-resolver-driver-did-cari).

## Running standalone

```bash
docker run \
  -e DATABASE_URL="postgresql://user:pass@host:26257/cari?sslmode=require" \
  -p 8080:8080 \
  ghcr.io/carihq/uni-resolver-driver-did-cari:1.0.0
```

Then resolve a DID:

```bash
curl http://localhost:8080/1.0/identifiers/did:cari:issuer:3f8a1b2c-4d5e-6f7a-8b9c-0d1e2f3a4b5c
```

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL/CockroachDB connection string |
| `DATABASE_SSL` | No | Set to `false` to disable SSL (dev only) |
| `PORT` | No | HTTP port (default: `8080`) |

## Running with Universal Resolver (docker-compose)

Add to your Universal Resolver `docker-compose.yml`:

```yaml
driver-did-cari:
  image: ghcr.io/carihq/uni-resolver-driver-did-cari:1.0.0
  environment:
    DATABASE_URL: ${driver_did_cari_DATABASE_URL}
  ports:
    - "8169:8080"
```

And in `application.yml`:

```yaml
- pattern: "^(did:cari:.+)$"
  url: ${uniresolver_web_driver_url_did_cari:http://driver-did-cari:8080/1.0/identifiers/$1}
  testIdentifiers:
    - did:cari:issuer:00000000-0000-0000-0000-000000000001
    - did:cari:user:00000000-0000-0000-0000-000000000002
```

## Development

```bash
npm install
DATABASE_URL="..." npm run dev
```

## Contact

- Email: kenroy@cari.global
- GitHub: [@kengeo](https://github.com/kengeo)

## License

Apache 2.0
