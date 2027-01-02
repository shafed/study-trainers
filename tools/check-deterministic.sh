#!/usr/bin/env bash
# Deterministic trainer checks: no browser, no network, no npm dependencies.
# Browser tests (*-browser.test.cjs, *.test.py) are excluded on purpose: they need playwright.
set -euo pipefail
cd "$(dirname "$0")/.."

node --test \
  tests/trainer-variants.test.cjs \
  tests/trainer-card.test.cjs \
  tests/trainer-assessment.test.cjs \
  tests/trainer-template.test.cjs \
  tests/trainer-utilities.test.cjs \
  tests/trainer-modules.test.cjs \
  tests/trainer-domain.test.cjs \
  tests/trainer-assets.test.cjs \
  tests/trainer-bank-source.test.cjs \
  tests/trainer-practice-content.test.cjs \
  tests/trainer-parser-parity.test.cjs \
  tests/study-editor-broker.test.mjs \
  tests/trainer-journal-store.test.cjs \
  tests/diffeq-bank-source.test.cjs \
  tests/diffeq-grade-storage.test.cjs \
  tests/trainer-one-grade.test.cjs \
  tests/trainer-pages.test.cjs \
  tests/trainer-audit.test.cjs

node tools/audit-trainers.cjs

node tools/format-trainer-banks.cjs --check

node tools/build-study-editor-broker.mjs --check
node tools/test-live-trainers.cjs
PYTHONDONTWRITEBYTECODE=1 python3 tests/card-bank-source.test.py

if [[ "${BANK_MIGRATION_BASE:-}" =~ ^[0-9a-f]{40}$ && "$BANK_MIGRATION_BASE" != "0000000000000000000000000000000000000000" ]]; then
  node tools/check-bank-migration.cjs "$BANK_MIGRATION_BASE" "$(git rev-parse HEAD)"
fi
