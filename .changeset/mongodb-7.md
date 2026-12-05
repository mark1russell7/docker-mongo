---
"@mark1russell7/docker-mongo": minor
---

The package now uses the MongoDB driver 7 (`mongodb` `^7.0.0`, was `^6.12.0`). The types `Db`, `IndexSpecification` and `CreateIndexesOptions` of the public API come from that driver, so their shape can change. The driver needs Node 20.19.0 or later, so the `engines` range of the package is now `>=20.19.0`.
