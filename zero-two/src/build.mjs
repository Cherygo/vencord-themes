import { readFileSync, writeFileSync } from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url))
const svgURL = data => 'url("data:image/svg+xml;base64,' + Buffer.from(data).toString('base64') + '")'

// A single, static illustration per scene. Keep highlights aligned to the 16:9 cover crop.
function lights(scene) {
    let seed = 1202
    const random = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296
    const shapes = []
    const sunset = scene === 'sunset'
    const colors = sunset ? ['#fff0bb', '#ffad87'] : ['#d3f5ff', '#ff629d']
    for (let i = 0; i < 68; i++) {
        if (scene === 'roses') {
            const x = (i % 2 ? 0 : 1100) + random() * 500
            const r = 1 + random() * 2.2
            shapes.push(`<g transform="translate(${x} ${random()*900})"><circle r="${r*2.7}" fill="#ff296a" opacity=".25"/><circle r="${r}" fill="#fff1ee"/></g>`)
        } else {
            const left = i < 43
            const x = (left ? (sunset ? 370 : 422) : 1335) + (random() - random()) * 108
            const y = 614 + random() * (left ? 144 : 125)
            shapes.push(`<ellipse cx="${x}" cy="${y}" rx="${2+random()*11}" ry="${.5+random()}" fill="${colors[left ? 0 : 1]}"/>`)
        }
    }
    const body = shapes.join('').replace(/\d+\.\d+/g, value => Number(value).toFixed(1))
    const viewBox = scene === 'roses' ? '0 0 1600 900' : '0 610 1600 160'
    return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice">${body}</svg>`)
}

for (const [scene, name] of [['roses', 'Thorn-Garden'], ['signal', 'Phantom-Signal'], ['sunset', 'Phantom-Sunset']]) {
    const files = [scene + '.css', 'base.css', 'surfaces.css']
    if (scene !== 'roses') files.push('lake.css')
    const css = files.map(read).join('\n')
        .replace(/url\("(home|disc|silhouette)\.svg"\)/g, (_, asset) => svgURL(read(scene + '-' + asset + '.svg')))
        .replace('url("lights.svg")', lights(scene))
        .replace('url("petals.svg")', () => svgURL(read('petals.svg')))
    const image = read(scene + '.avif').toString('base64')
    const result = css + '\n#app-mount { background-image: var(--zt-shading), url("data:image/avif;base64,' + image + '"); }\n'
    const file = new URL('../Zero-Two-' + name + '.theme.css', import.meta.url)
    writeFileSync(file, result)
    console.log(file.pathname, Buffer.byteLength(result), 'bytes')
}
