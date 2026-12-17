![Manche Web](assets/banner.svg)

# Manche Web

Official Manche Systems landing page and interactive workspace preview for dependency engineering. The landing layout, six embedded illustrations and animation behavior originate from the supplied Tallyfold template. Branding, copy and navigation were adapted for Manche.

## Run locally

Serve the repository root (including `src/`):

```sh
python -m http.server 8080
```

Open http://localhost:8080 and select Open workspace. Supported workspace views: Graph, Signal, Lab, Record and Developer Kit.

## Repository structure

- `index.html`: landing markup and original embedded illustration geometry.
- `workspace.html`: workspace markup and illustrative preview.
- `src/styles/`: landing and workspace styles, attribution, and six scoped SVG animation stylesheets.
- `src/scripts/`: separate early theme scripts and page interaction controllers.
- `scripts/check.mjs`: static asset, route and JavaScript syntax validation.
- `CNAME`: custom domain configuration, preserved.
- `LICENSE.md`: code license and third-party illustration terms.

## Status and limitations

Static audit confirmed local landing anchors, workspace route names, viewport metadata and responsive CSS. Browser interaction, mobile visual rendering, provider access, Pages configuration and domain propagation have not been independently verified in this audit. No live monitoring, EVM execution or deployed onchain registry is claimed.

## Licensing

Keep attribution and applicable license terms. Illos illustrations are embedded in the website only and excluded from the MIT grant; do not redistribute them separately. Original Manche brand assets are not automatically licensed for reuse.

[Documentation](https://github.com/manchesystems/docs) · [GitHub](https://github.com/manchesystems) · [Official X](https://x.com/MancheSystemsHQ) · [Website](https://manchesystems.pro)

## Automated validation

Run `node scripts/check.mjs` (Node.js 22+) to validate local routes, anchors, required files and the custom domain configuration. The check also verifies all local stylesheet/script paths, parses JavaScript files, and checks the six illustration stylesheets. This is a static check, not a browser or live-network test.

## Architecture

The site uses native HTML, CSS and JavaScript with separate page-specific assets and no build step. The extraction preserves the original markup and script bodies, stylesheet order, SVG geometry, and animation rules. Serve from the repository root or GitHub Pages; do not copy only the HTML files. This refactor does not migrate the UI to a framework or change the existing design.

## Token contract

- Token: `$MANCHE`
- Network: Robinhood Chain
- Contract address: `0xa54ee2ffa869fa5096b54323258cacb7e5982e46`

This is the project-supplied token address, not a deployment address for the experimental evidence registry.
