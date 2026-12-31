## Pack version

This repo ships the pack, so `product.yml` and `ravintio-north-star/component.yml` hold the same version. In P4 of every run, set both with `node ravintio-north-star/scripts/version-files.mjs set {version}`. Then run `version-files.mjs check`. If the two files differ, never raise the PR. Agents in other repos read `component.yml` to see if their copy is old.
