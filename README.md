![Manche Web](assets/banner.svg)

# Manche Web

Official Manche Systems landing page and interactive workspace preview for dependency engineering. The landing layout, six embedded illustrations and animation behavior originate from the supplied Tallyfold template. Branding, copy and navigation were adapted for Manche.

## Run locally

Keep `index.html` and `workspace.html` together:

```sh
python -m http.server 8080
```

Open http://localhost:8080 and select Open workspace. Supported workspace views: Graph, Signal, Lab, Record and Developer Kit.

## Repository structure

- `index.html`: original adapted landing page and embedded illustration assets.
- `workspace.html`: interactive preview with illustrative analyses and unverified read-only RPC capability.
- `CNAME`: custom domain configuration, preserved.
- `LICENSE.md`: code license and third-party illustration terms.

## Status and limitations

Static audit confirmed local landing anchors, workspace route names, viewport metadata and responsive CSS. Browser interaction, mobile visual rendering, provider access, Pages configuration and domain propagation have not been independently verified in this audit. No live monitoring, EVM execution or deployed onchain registry is claimed.

## Licensing

Keep attribution and applicable license terms. Illos illustrations are embedded in the website only and excluded from the MIT grant; do not redistribute them separately. Original Manche brand assets are not automatically licensed for reuse.

[Documentation](https://github.com/manchesystems/docs) · [GitHub](https://github.com/manchesystems) · [Official X](https://x.com/MancheSystemsHQ) · [Website](https://manchesystems.pro)

## Automated validation

Run `node scripts/check.mjs` (Node.js 22+) to validate local routes, anchors, required files and the custom domain configuration. This is a static check, not a browser or live-network test.
