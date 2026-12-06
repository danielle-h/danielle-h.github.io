// p5.js sketches. Each one has an embeddable page at /sketches/<slug>/ (used in iframes, also by other sites).
// The sketch code itself lives in public/processing/<folder>/ and is served unchanged.

export interface Sketch {
  slug: string;
  title: string;
  holder: string; // id of the element the sketch draws into
  scripts: string[]; // helper scripts, loaded before the main one
  main: string; // main script, loaded inside the holder
  parameters: { name: string; description: string }[];
  image?: string;
}

export const sketches: Sketch[] = [
  {
    slug: 'bursting-spheres',
    title: 'Bursting Spheres',
    holder: 'sketch-spheres',
    scripts: ['/processing/bursting-spheres/movingSphere.js', '/processing/bursting-spheres/burstingSpheres.js'],
    main: '/processing/bursting-spheres/main.js',
    parameters: [{ name: 'fullscreen', description: 'if true fills the screen and bursts are random, otherwise 400 by 400 and interactive' }],
  },
  {
    slug: 'diffusion',
    title: 'Diffusion',
    holder: 'sketch-diffusion',
    scripts: ['/processing/diffusion/diffusingDrop.js', '/processing/diffusion/point.js'],
    main: '/processing/diffusion/diffusion.js',
    parameters: [
      { name: 'diffusionSpeed', description: 'the speed of the diffusion. Low looks like ink on paper. High looks like dust clouds.' },
      { name: 'runTime', description: 'the number of milliseconds the sketch runs before restarting' },
      { name: 'numDrops', description: 'the number of diffusing drops' },
      { name: 'fullscreen', description: 'if true fills the screen, otherwise 400 by 400' },
    ],
  },
  {
    slug: 'vines',
    title: 'Vines',
    holder: 'sketch-holder',
    scripts: ['/processing/vines/vine.js', '/processing/vines/flower.js', '/processing/vines/leaf.js'],
    main: '/processing/vines/growing-vines.js',
    parameters: [
      { name: 'maxVines', description: 'the maximum number of vines before restart' },
      { name: 'fullscreen', description: 'if true fills the screen, otherwise 400 by 400' },
    ],
  },
];

export const P5 = 'https://cdn.jsdelivr.net/npm/p5@1.5.0/lib/p5.js';
