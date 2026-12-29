// A relaxed stance for still renders of the bare rig.
export function stance(rig, THREE) {
  const E = (n, x, y, z) => { const b = rig.bone(n); b.aq.setFromEuler(new THREE.Euler(x, y, z, 'YXZ')); };
  E('thighL', -0.16, 0.18, 0.10); E('shinL', 0.22, 0, 0); E('footL', -0.07, 0, -0.10);
  E('thighR', -0.04, -0.22, -0.13); E('shinR', 0.1, 0, 0); E('footR', -0.06, 0, 0.13);
  rig.bone('pelvis').ap.set(0, -0.07, 0);
  E('upperL', -0.12, 0.1, 0.24); E('foreL', -0.55, 0, 0); E('handL', 0, 0, 0);
  E('upperR', -0.05, -0.1, -0.28); E('foreR', -0.75, 0, 0);
  E('head', 0.02, 0.18, 0); E('spine', 0.02, 0.08, 0);
  for (const s of ['L', 'R']) for (let i = 0; i < 4; i++) { const k = s === 'L' ? -1 : 1; E('fa' + i + s, 0, 0, k * 0.75); E('fb' + i + s, 0, 0, k * 0.9); }
  rig.bone('blade').scaleY = 0.001;
}
