Product images live in this folder and are served from the site root.

Supported extensions (tried in order until one loads):
  .webp, .jpg, .jpeg, .png

Save your photo as <name> with any of those extensions. Names used in
src/data/products.js:

  monocrystalline-solar-panels
  hybrid-inverters
  off-grid-inverters
  lithium-batteries
  integrated-solar-streetlights
  split-type-solar-streetlights
  mounting-structures-cabling
  charge-controllers-monitoring

Notes:
- Any supported extension works — no code change needed. To change the
  list, pass your own: localImage('hybrid-inverters', ['avif', 'webp']).
- Recommended size: 1200x900 (4:3) or wider; images are cropped to fill the card.
- Until a file exists, the card automatically shows the generated placeholder.
