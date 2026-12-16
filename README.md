# Manche Systems — Web

> Understand What Connects.

Manche is designing blockchain dependency intelligence infrastructure for Robinhood Chain. This repository contains the V2 website and interactive workspace preview.

## Run locally

Open `index.html` in a modern browser, or serve the repository with:

```sh
python -m http.server 8080
```

Visit http://localhost:8080. The preview is self-contained; no build step or wallet is required.

## V2 capabilities

- Responsive landing page with original Manche animated SVG illustrations, theme switching, and architecture views.
- Example dependency graph with two visualization modes, node inspection, bounded traversal, and JSON export.
- Read-only JSON-RPC inspection of chain ID, block, bytecode, balances and standard ERC-1967 proxy implementation storage. Availability depends on endpoint support and CORS; live RPC has not been independently verified in the preview environment.
- Locally collected snapshot comparison and deterministic traversal of the example graph.
- Local evidence report export and SHA-256 digest where Web Crypto is supported.

## Implementation status

This is a product preview, not production infrastructure. Example graphs and Lab scenarios are illustrative. Full tracing, persistent monitoring, historical indexing, EVM fork testing, onchain registry deployment and developer packages are not implemented here. No token contract is supplied.

## Source and licensing

The layout and animation foundation is adapted from Tallyfold V1 (MIT). The six V2 technical illustrations are original Manche illustrations replacing the reference artwork. Original code and font license notices are retained in [LICENSE.md](LICENSE.md). Third-party assets and brand marks retain their own terms.

## Engineering repositories

[Core](https://github.com/manchesystems/core) · [Graph](https://github.com/manchesystems/graph) · [Signal](https://github.com/manchesystems/signal) · [Lab](https://github.com/manchesystems/lab) · [Contracts](https://github.com/manchesystems/contracts) · [SDK](https://github.com/manchesystems/sdk) · [CLI](https://github.com/manchesystems/cli) · [MCP](https://github.com/manchesystems/mcp) · [Indexer](https://github.com/manchesystems/indexer)

[Manche Systems](https://github.com/manchesystems) · [X](https://x.com/MancheSystemsHQ)
