# Changelog

## 0.4.0

### Minor Changes

- 14aa95f: The package uses the MongoDB driver 8 (`mongodb` `^8.0.0`, was `^7.0.0`). The types `Db` and `MongoClient` of the public API come from that driver. The driver needs Node 22.24.0 or later, so the `engines` range of the package is `>=22.24.0`.
  
  The field `options` of `IndexConfig` has the type `IndexOptions`, was `CreateIndexesOptions`. It holds options of the index only, for example `unique`. The server refuses an option of the command there, for example `commitQuorum` or `maxTimeMS`. To set such an option, call `createIndex` of the driver through `withConnection`. MINOR: a breaking change before 1.0.0.

## 0.3.0

### Minor Changes

- 0c7a270: The shipped `docker-compose.yml` and `composeFile` now use the image `mongo:9.0`. MongoDB supports the update of a
  data volume from 8.0 when its `featureCompatibilityVersion` is 8.0. A volume of 7.0 goes through 8.0 first.

## 0.2.0

### Minor Changes

- 5aba8df: The package now uses the MongoDB driver 7 (`mongodb` `^7.0.0`, was `^6.12.0`). The types `Db`, `IndexSpecification` and `CreateIndexesOptions` of the public API come from that driver, so their shape can change. The driver needs Node 20.19.0 or later, so the `engines` range of the package is now `>=20.19.0`.

## 0.1.5

### Patch Changes

- 4273be2: An automated dependency update changes the shipped files, so this PATCH ships them.
- 57662ce: An automated dependency update changes the shipped files, so this PATCH ships them.

## 0.1.4

An automated dependency update changes the shipped files, so this PATCH ships them.

## 0.1.3

A PATCH release, with no change to the API.

- The package does not ship `dist/.tsbuildinfo`. This file is a build cache of TypeScript, and the code does not use it.
- The development tools are newer: `@mark1russell7/api-report` 0.5.3 and `@mark1russell7/conventions` 0.40.6.

## 0.1.2

A PATCH release: bug fixes, with no change to the API.

- The `mongo:8.0` image did not start on Linux kernels 6.19 to 7.0.13 (MongoDB SERVER-121912). The shipped `docker-compose.yml` and `composeFile` set `GLIBC_TUNABLES=glibc.pthread.rseq=1` in the container.
- A replica set with a user did not start, because `mongod` refuses authorization in a replica set without a key file. `composeFile` makes a key file on the volume of the configuration.
- `connectionUri` adds `directConnection=true` for a replica set. The one member records a host name of the container, and that name does not resolve from the host.
- `resolveMongoConfig` reports `MONGO_USER` without `MONGO_PASSWORD`. The container makes no user without the password.
- A new CI job starts the Compose file of four settings and connects to each server.
