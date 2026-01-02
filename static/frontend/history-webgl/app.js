// Initialize Three.js Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0f0f0);
scene.fog = new THREE.FogExp2(0xf0f0f0, 0.005); // White fog for ink wash effect

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(10, 20, 10);
scene.add(directionalLight);

// Simplex Noise
const simplex = new SimplexNoise();

// Terrain Generation
function createMountainRange(zOffset) {
    const geometry = new THREE.PlaneGeometry(300, 200, 60, 40);
    const positions = geometry.attributes.position;
    
    for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        
        // Calculate world Z for continuous noise
        // Mesh center Z is at: -zOffset - 100
        // Local Y maps to World -Z
        const worldZ = -zOffset - 100 - y;
        
        // Noise generation
        // Base low frequency noise
        let noise = simplex.noise2D(x * 0.01, worldZ * 0.01) * 20;
        // Detail high frequency noise
        noise += simplex.noise2D(x * 0.05, worldZ * 0.05) * 5;
        
        // Create a valley in the center for the camera path
        // x goes from -150 to 150
        // Use absolute value to raise sides
        let valley = Math.abs(x) * 0.8;
        
        // "Willow dark, flowers bright" effect: Widen the valley as we go deeper (zOffset increases)
        // If zOffset > 600, make it a lake (wide flat bottom)
        if (zOffset > 500) {
            // Flatten the center more aggressively
             // The further we go, the wider the lake
            const lakeFactor = Math.min((zOffset - 500) / 500, 1.0); // 0 to 1
            const wideValley = Math.max(0, Math.abs(x) - 50 * lakeFactor); // Flat bottom of width 100*lakeFactor
            valley = wideValley * 0.8;
        }

        // Smooth the valley floor
        valley = Math.pow(valley / 20, 2) * 10;
        
        // Combine: Base height + Noise + Valley walls
        // We want the ground to be roughly at y = -20
        const height = noise + valley - 30;
        
        // Apply height to Z (since Plane is XY, we rotate it later, or just map height to Z here)
        // Actually, let's keep Plane in XY and treat Z as height, then rotate mesh -90 deg X
        positions.setZ(i, height);
    }
    
    geometry.computeVertexNormals();
    
    // Ink wash style material: Black/Grey
    // We can use vertex colors to make tops darker or lighter
    const material = new THREE.MeshLambertMaterial({ 
        color: 0x222222, 
        side: THREE.DoubleSide,
        flatShading: true 
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.z = -zOffset - 100; // Move into the screen
    mesh.position.y = -20;
    
    return mesh;
}

// State
let cameraTargetZ = 0;
const mountains = [];
let currentStep = 0;
const stepDistance = 100;
let generatedChunks = 0;

// History Content
const historySteps = [
    {
        title: "剪纸探源",
        content: "剪纸艺术的起源可以追溯到南北朝时期。那时的先民们开始尝试用金银箔、丝织品剪裁出简单的图案，用于祭祀神明和装饰发髻。这种质朴的艺术形式，被称为'胜'，是窗花艺术的前身，寄托了人们对美好生活的向往和对神灵的敬畏。早期的剪纸不仅是装饰品，更是一种精神寄托，承载着祈福攘灾的文化内涵。"
    },
    {
        title: "唐宋风华",
        content: "到了唐宋时期，随着造纸术的成熟与普及，剪纸艺术迎来了繁荣。唐代诗人杜甫在诗中写道：'暖汤濯我足，剪纸招我魂'，可见当时剪纸已用于招魂等民俗活动。宋代，剪纸开始成为节日庆典中不可或缺的装饰，出现了专门的'剪纸人'。题材也从单一的几何纹样发展为花鸟虫鱼、人物故事，图案日趋丰富精美，开始贴于窗户之上，有了'窗花'的雏形。"
    },
    {
        title: "明清鼎盛",
        content: "明清两代是窗花艺术的鼎盛黄金期。窗花正式成为了春节等传统节日的标志性装饰，'贴窗花'成为家家户户的年俗。无论宫廷还是民间，窗花艺术都得到了极大的发展。题材涵盖神话传说（如八仙过海）、戏曲故事（如西厢记）、花鸟瑞兽（如喜鹊登梅），寓意吉祥如意。不同地域形成了各自独特的风格，如北方的粗犷豪放与南方的细腻秀丽，百花齐放。"
    },
    {
        title: "现代传承",
        content: "如今，窗花已被列入国家级非物质文化遗产，并入选联合国教科文组织人类非物质文化遗产代表作名录。它不仅是节日的点缀，更成为了中国传统文化的各种符号，走向世界舞台。现代艺术家们正在用激光切割等新技术，结合现代审美，传承并创新这一古老的艺术。从乡村窑洞到城市高楼，窗花依然以其独特的红火魅力，温暖着中国人的心。"
    }
];

// Initialize Terrain
for (let i = 0; i < 5; i++) {
    const m = createMountainRange(i * 200);
    scene.add(m);
    mountains.push(m);
    generatedChunks++;
}

// --- Water Plane ---
// Create a long water plane that stretches underneath
const waterGeometry = new THREE.PlaneGeometry(300, 2000, 1, 1);
const waterMaterial = new THREE.MeshBasicMaterial({ 
    color: 0x111111, // Dark ink water
    transparent: true,
    opacity: 0.8
});
const water = new THREE.Mesh(waterGeometry, waterMaterial);
water.rotation.x = -Math.PI / 2;
water.position.y = -28; // Just above the lowest valley point
water.position.z = -500;
scene.add(water);

// --- Fisherman Boat ---
const boatGroup = new THREE.Group();
scene.add(boatGroup);

function createFishermanBoat() {
    const group = new THREE.Group();
    
    // Hull
    const hullGeo = new THREE.BoxGeometry(4, 1, 10);
    // Deform hull to be boat-like (tapered ends)
    const hullPos = hullGeo.attributes.position;
    for(let i=0; i<hullPos.count; i++){
        const z = hullPos.getZ(i);
        if(Math.abs(z) > 3) {
            hullPos.setX(i, hullPos.getX(i) * 0.5);
        }
    }
    hullGeo.computeVertexNormals();
    const hullMat = new THREE.MeshLambertMaterial({ color: 0x000000 });
    const hull = new THREE.Mesh(hullGeo, hullMat);
    group.add(hull);
    
    // Fisherman Body
    const bodyGeo = new THREE.CylinderGeometry(0.5, 0.8, 2, 8);
    const bodyMat = new THREE.MeshLambertMaterial({ color: 0x000000 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.set(0, 1.5, 0);
    group.add(body);
    
    // Hat (Cone)
    const hatGeo = new THREE.ConeGeometry(1.5, 0.5, 16);
    const hat = new THREE.Mesh(hatGeo, bodyMat);
    hat.position.set(0, 2.8, 0);
    group.add(hat);
    
    // Oar
    const oarGeo = new THREE.CylinderGeometry(0.1, 0.1, 8, 4);
    const oar = new THREE.Mesh(oarGeo, bodyMat);
    oar.rotation.z = Math.PI / 4;
    oar.position.set(2, 1, 0);
    oar.name = "oar"; // Tag for animation
    group.add(oar);
    
    return group;
}

const fisherman = createFishermanBoat();
// Position boat further down the river
fisherman.position.set(0, -28, -400); 
boatGroup.add(fisherman);

// Interaction
const contentBox = document.getElementById('content-box');
const h1 = contentBox.querySelector('h1');
const p = contentBox.querySelector('p');
const stamp = contentBox.querySelector('.stamp');
const instruction = document.querySelector('.instruction');

let isAnimating = false;

function updateContent() {
    // Hide content
    contentBox.classList.remove('visible');
    
    setTimeout(() => {
        // Update text
        if (currentStep < historySteps.length) {
            const data = historySteps[currentStep];
            h1.textContent = data.title;
            p.textContent = data.content;
            stamp.textContent = currentStep === 0 ? "窗花" : "历史";
            instruction.textContent = "点击屏幕继续前行";
            instruction.style.display = "block";
        } else {
            // End
            h1.textContent = "旅程继续";
            p.textContent = "在无尽的水墨山水中，感受中国文化的博大精深... 点击重新开始旅程。";
            instruction.textContent = "点击重新开始";
            instruction.style.display = "block";
        }
        
        // Show content
        contentBox.classList.add('visible');
        
        // Allow clicking again after content is shown
        setTimeout(() => {
            isAnimating = false;
        }, 500);
        
    }, 1000); // Wait for fade out
}

function resetJourney() {
    // Reset State
    currentStep = 0;
    cameraTargetZ = 0;
    camera.position.z = 50;
    
    // Update content to initial state
    const data = historySteps[0];
    h1.textContent = "剪纸探源"; // Reset to title
    p.textContent = "点击屏幕，在水墨山水中前行，探索中国窗花艺术的千年历史。"; // Reset to intro
    stamp.textContent = "窗花";
    instruction.textContent = "点击屏幕继续前行";
    
    isAnimating = false;
}

function handleInteraction() {
    if (isAnimating) return; // Debounce
    isAnimating = true;

    // Check if we are at the end and need to restart
    if (currentStep >= historySteps.length) {
        resetJourney();
        return;
    }

    cameraTargetZ -= stepDistance;
    currentStep++;
    updateContent();
    
    // Add new mountain ahead
    const m = createMountainRange(generatedChunks * 200);
    scene.add(m);
    mountains.push(m);
    generatedChunks++;
    
    // Cleanup old mountains to save memory
    if (mountains.length > 10) {
        const old = mountains.shift();
        scene.remove(old);
        old.geometry.dispose();
        old.material.dispose();
    }
}

// Listen for clicks
window.addEventListener('click', handleInteraction);
window.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent ghost clicks
    handleInteraction();
}, { passive: false });


// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Smooth camera movement
    // camera.position.z starts at 0 (default)
    // We want to move negative Z (forward)
    camera.position.z += (cameraTargetZ - camera.position.z) * 0.05;
    
    // Gentle floating
    camera.position.y = Math.sin(Date.now() * 0.001) * 0.5;

    // Animate Boat and Fisherman
    const time = Date.now() * 0.002;
    fisherman.position.y = -28 + Math.sin(time) * 0.2; // Bobbing
    // Move boat forward slowly to simulate rowing
    //fisherman.position.z -= 0.05; 
    
    // Oar animation
    const oar = fisherman.getObjectByName("oar");
    if (oar) {
        // Rowing motion: complex rotation
        oar.rotation.z = Math.PI / 4 + Math.sin(time) * 0.5;
        oar.rotation.x = Math.cos(time) * 0.2;
    }
    
    // Move water plane to follow camera (infinite water)
    water.position.z = camera.position.z - 500;

    renderer.render(scene, camera);
}

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start
camera.position.z = 50; // Start a bit back
cameraTargetZ = 0; // First target
animate();
