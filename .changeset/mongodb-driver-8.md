---
"@mark1russell7/docker-mongo": minor
---

The package uses the MongoDB driver 8 (`mongodb` `^8.0.0`, was `^7.0.0`). The types `Db` and `MongoClient` of the public API come from that driver. The driver needs Node 22.24.0 or later, so the `engines` range of the package is `>=22.24.0`.

The field `options` of `IndexConfig` has the type `IndexOptions`, was `CreateIndexesOptions`. It holds options of the index only, for example `unique`. The server refuses an option of the command there, for example `commitQuorum` or `maxTimeMS`. To set such an option, call `createIndex` of the driver through `withConnection`. MINOR: a breaking change before 1.0.0.
