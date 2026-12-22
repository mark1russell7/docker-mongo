---
"@mark1russell7/docker-mongo": minor
---

The shipped `docker-compose.yml` and `composeFile` now use the image `mongo:9.0`. MongoDB supports the update of a
data volume from 8.0 when its `featureCompatibilityVersion` is 8.0. A volume of 7.0 goes through 8.0 first.
