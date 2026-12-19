import path from 'node:path';

export const workbenchPins = Object.freeze({
  '0.9.0': 'D06E7F5B1BB37B9F876510C30F9A20CCA7DCFDFE88A5D7787FB1907ED32B5D73',
  '0.9.1': '43C81BDE7BB91F2F25844BD8A95839A014B5B0F85E30C09166998D4A851C8C31',
  '0.8.3': '16ACE78A7EC9B3305B080E7ADA2510328219D0E44BEDFC77681B643CDC0A0247',
  '0.8.2': '9CA73C41D4480D66C3F6D6BBCB764AC8C64EAB874A42209B27629FD10EA7B4C1',
  '0.8.1': 'F0F622EDDB67EC9E716A15FB0C7BF00EB4709FDAF253D4FC4AC2BAA250E01648',
  '0.8.0': 'B7F002932BC9841BC61491AA2E757999B601C7E24F3B0F8D35CA28786AF6C569'
});

export const maintenanceVersion = '0.9.1';
export function workbenchPaths(root) {
  const versions = [maintenanceVersion, ...Object.keys(workbenchPins).filter(v => v !== maintenanceVersion)];
  return [path.join(root, 'app', 'three-view-workbench.html'),
    ...versions.map(v => path.join(root, '发布包', 'v' + v, 'app', 'three-view-workbench.html'))];
}
