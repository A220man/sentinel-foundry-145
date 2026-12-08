# Changelog

## 1.7.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.6.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.5.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## Unreleased — work-in-progress checkpoint

Mode commands now validate and normalize their argument. `handleModeCommand`
rejects unknown spellings such as `turbo` with an `Invalid mode` message instead
of treating them as the current mode, trims and lower-cases accepted values
before storing them, and treats an empty argument as a query. `setDefaultMode`
applies the same normalization and rejects unknown modes.

Copilot mid-session mode gating now recognizes all Copilot host spellings
(`GitHub-Copilot`, `copilot-cli`, `Copilot`, ...), not just the exact string
`copilot`. Previously those variants were treated as non-Copilot hosts and
mid-session mode changes were wrongly reported as applied immediately.

# Changelog

## 1.4.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.3.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.2.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.1.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.0.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

