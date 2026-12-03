import * as THREE from 'three/webgpu'

const text = `
 ██████╗  █████╗ ██╗██╗  ██╗██████╗ ████████╗    ███╗   ██╗███████╗██╗  ██╗████████╗   ██╗██╗   ██╗
██╔════╝ ██╔══██╗██║██║ ██╔╝██╔══██╗╚══██╔══╝    ████╗  ██║██╔════╝╚██╗██╔╝╚══██╔══╝   ██║╚██╗ ██╔╝
███████╗ ███████║██║█████═╝ ███████║   ██║       ██╔██╗ ██║█████╗   ╚███╔╝    ██║      ██║ ╚████╔╝ 
╚════██║ ██╔══██║██║██╔═██╗ ██╔══██║   ██║       ██║╚██╗██║██╔══╝   ██╔██╗    ██║ ██   ██║  ╚██╔╝  
███████║ ██║  ██║██║██║  ██╗██║  ██║   ██║       ██║ ╚████║███████╗██╔╝ ██╗   ██║ ╚█████╔╝   ██║   
╚══════╝ ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝       ╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝   ╚═╝  ╚════╝    ╚═╝   

╔═ Intro ═══════════════╗
║ Welcome to Saikat Nextjy Game Dev & 3D Portfolio!
║ Built with Three.js, Rapier 3D Physics Engine & Vite.
╚═══════════════════════╝

╔═ Debug ═══════════════╗
║ You can access the debug mode by adding #debug at the end of the URL and reloading.
║ Press [V] to toggle the free camera.
╚═══════════════════════╝

╔═ Three.js & Physics ══╗
║ Three.js Release: ${THREE.REVISION}
║ Physics Engine: Rapier 3D
╚═══════════════════════╝
`
let finalText = ''
let finalStyles = []
const stylesSet = {
    letter: 'color: #ffffff; font: 400 1em monospace;',
    pipe: 'color: #D66FFF; font: 400 1em monospace;',
}
let currentStyle = null
for (let i = 0; i < text.length; i++) {
    const char = text[i]

    const style = char.match(/[╔║═╗╚╝╔╝]/) ? 'pipe' : 'letter'
    if (style !== currentStyle) {
        currentStyle = style
        finalText += '%c'

        finalStyles.push(stylesSet[currentStyle])
    }
    finalText += char
}

export default [finalText, ...finalStyles]