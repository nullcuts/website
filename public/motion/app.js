const films = [
  {name:'Above the blue', genre:'Space documentary', time:10, description:'Earth’s cloud cover curves toward the dark edge of space.', source:'/assets/video-01.mp4'},
  {name:'City in motion', genre:'City portrait', time:8, description:'Evening light cuts through a canyon of city towers.', source:'/assets/video-02.mp4'},
  {name:'Into the alpine', genre:'Travel journal', time:9, description:'Follow the river from the pine forest to the distant snowfields.', source:'/assets/video-03.mp4'}
];
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const video = $('#film');
const player = $('#player');
const cover = $('.player-cover');
const seek = $('#seek');
const toggle = $('.toggle');
const expand = $('.expand');
const assetNames = ['--stars', '--city', '--signal'];
let selectedFilm = 0;
let sourceSet = false;
let pendingSeek = null;

const formatTime = (seconds) => {
  const whole = Math.floor(seconds);
  return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
};

function updateClock() {
  const duration = Number.isFinite(video.duration) && sourceSet ? video.duration : films[selectedFilm].time;
  const position = pendingSeek ?? video.currentTime;
  seek.max = duration;
  seek.value = position;
  seek.setAttribute('aria-valuetext', Math.floor(position) + ' of ' + Math.floor(duration) + ' seconds');
  $('#elapsed').textContent = formatTime(position);
  $('#duration').textContent = formatTime(duration);
}

function setPlaybackState() {
  const playing = !video.paused && !video.ended;
  const label = playing ? 'Pause' : video.ended ? 'Replay' : 'Play';
  toggle.setAttribute('aria-label', label);
  toggle.querySelector('use').setAttribute('href', playing ? '#i-pause' : '#i-play');
}

function setVideoSource() {
  if (sourceSet) return;
  video.preload = 'metadata';
  video.src = films[selectedFilm].source;
  sourceSet = true;
}

function chooseFilm(index) {
  if (selectedFilm === index) return;
  selectedFilm = index;
  const film = films[index];
  video.pause();
  sourceSet = false;
  pendingSeek = null;
  video.removeAttribute('src');
  video.load();
  cover.hidden = false;
  cover.setAttribute('aria-label', 'Play ' + film.name);
  cover.style.setProperty('--selected-film', 'var(' + assetNames[index] + ')');
  video.setAttribute('aria-label', film.name);
  $('#cover-genre').textContent = film.genre.toUpperCase();
  $('#cover-name').textContent = film.name;
  $('#film-description').textContent = film.description + ' Silent motion study.';

  setPlaybackState();
  updateClock();
}

async function playFilm() {
  setVideoSource();
  try {
    await video.play();
  } catch (error) {
    if (error.name === 'AbortError') return;
    $('#film-description').textContent = 'The film could not play in this browser.';
  }
}

const cinema = $('#cinema');
function screenFilm(index) {
  chooseFilm(index);
  $('#cinema-title').textContent = films[index].name;
  cinema.showModal();
  if (sourceSet) video.currentTime = 0;
  playFilm();
}
{
  const chapter = $('.poster-flight');
  const stage = $('.poster-flight__stage');
  const scene = $('.poster-flight__scene');
  const posters = $$('.flight-poster');
  const copy = $('.poster-flight__copy');
  const replay = copy.querySelector('.poster-flight__replay');
  const mark = replay.querySelector('svg');
  const markDuration = 1.7;
  mark.pauseAnimations();
  mark.setCurrentTime(markDuration);
  let replayStarted = null;
  let replayFinishedAt = null;

  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  function replayMark() {
    if (reduced.matches || replayStarted !== null) return;
    replayStarted = performance.now();
    replayFinishedAt = null;
    mark.setCurrentTime(0);
    requestDraw();
  }

  replay.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') replayMark();
  });
  replay.addEventListener('click', replayMark);
  const canvas = document.createElement('canvas');
  canvas.className = 'poster-flight__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  scene.append(canvas);

  const vertexSource = `
    attribute vec2 uv;
    uniform vec2 size, wallCenter, cursor;
    uniform float influence, reach, layerBias;
    varying mediump float flex;
    uniform vec4 wallBasis;
    uniform float settle, hover, tileScale, paperBow;
    uniform vec3 center, rotation;
    uniform float aspect, cameraTilt, cameraZ;
    uniform mediump float curl;
    varying mediump vec2 cardUV;

    vec2 turn(vec2 point, float angle) {
      float s = sin(angle), c = cos(angle);
      return vec2(c * point.x - s * point.y, s * point.x + c * point.y);
    }

    void main() {
      vec2 point = uv - .5;
      float bend = (point.y * point.y * 2.5 + point.x * point.x * .9) * curl;
      bend += hover * .065 * sin((point.y + .5) * 3.14159);
      vec3 p = vec3(point * size, bend * size.y);
      p.yz = turn(p.yz, rotation.x);
      p.zx = turn(p.zx, rotation.y);
      p.xy = turn(p.xy, rotation.z);
      p += center;
      p.yz = turn(p.yz, cameraTilt);
      float depth = cameraZ - p.z;
      gl_Position = vec4(p.x * 2.0 / aspect, p.y * 2.0, depth - .35, depth);
      vec2 tile = point * tileScale * .94;

      vec2 wall = wallCenter + wallBasis.xy * tile.x + wallBasis.zw * tile.y;
      wall.y += paperBow * (.20 - point.x * point.x) * (.4 + point.y);

      vec4 landingPosition = vec4(wall, .895, 1.);
      // Move the centre along the flight path. Bend the paper relative
      // to that centre so its edges cannot stretch across the screen.
      vec3 origin = center;
      origin.yz = turn(origin.yz, cameraTilt);
      float originDepth = cameraZ - origin.z;
      vec2 projectedCenter = 2. * origin.xy / vec2(aspect * originDepth, originDepth);
      vec4 projected = gl_Position / gl_Position.w;
      // The leading corner lands first. The rest of the sheet catches up
      // over the last part of the glide.
      float glide = smoothstep(0., .94, settle);
      float tip = .5 + .65 * point.y - .35 * point.x;
      float contact = smoothstep(.17 - .14 * tip, 1. - .19 * tip, settle);
      vec2 path = mix(projectedCenter, wallCenter, glide);
      float arc = 6.75 * settle * pow(1. - settle, 2.);
      path += arc * vec2(.145/aspect,.135);

      vec2 local = mix(projected.xy - projectedCenter, wall - wallCenter, contact);
      float tail = (1. - tip) * (1. - tip);
      float landingFlex = smoothstep(.46,.69,settle) * (1. - smoothstep(.76,1.,settle));
      local += landingFlex * tail * vec2(-.055/aspect,.10);
      // One depth per sheet keeps bowed edges from cutting through adjacent artwork.
      float cardDepth = 1. - .35 / originDepth;
      float glideDepth = mix(cardDepth, landingPosition.z, glide) + layerBias;
      gl_Position = vec4(path + local, glideDepth, 1.);

      vec2 delta = (gl_Position.xy - cursor) * vec2(aspect, 1.);
      float proximity = dot(delta,delta) / (reach * reach);
      flex = influence * exp(-1.2 * proximity);
      float bow = flex * (1. - .62 * min(proximity, 1.));
      gl_Position.xy += bow * vec2(-.009/aspect,.024);
      gl_Position.xy += .045 * flex * delta / vec2(aspect,1.);
      cardUV = uv;
    }
  `;

  const fragmentSource = `
    precision mediump float;
    varying mediump float flex;
    uniform sampler2D paper;
    uniform float fringe, shade;
    uniform mediump float haze;
    uniform mediump float curl;
    varying mediump vec2 cardUV;

    void main() {
      vec2 uv = cardUV;
      if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
      vec2 edge = max(abs(uv - .5) - vec2(.467,.477), 0.0) * vec2(1.0,1.5);
      if (length(edge) > .033) discard;

      vec2 axis = normalize(vec2(uv.x - .5, (uv.y - .5) * .80) + vec2(.0001));
      float rim = smoothstep(.30,.50,max(abs(uv.x-.5),abs(uv.y-.5)));
      float dispersion = (.001 + fringe + .022 * flex) * rim;
      float face = flex * (1. - .48 * rim);
      vec2 shift = axis * dispersion + vec2(.009,.003) * face;
      shift += vec2(.22,.08) * fringe * (1.-rim);
      vec3 base = texture2D(paper,uv).rgb;
      vec3 spread = vec3(texture2D(paper,uv-shift).r,base.g,texture2D(paper,uv+shift).b);
      vec3 ink = mix(base,spread,.76);
      // A soft spectral reflection makes the bend visible even on flat-color artwork.
      vec3 spectrum = cos(6.28318 * (face * .70 + vec3(.04,.37,.70)));
      ink += .035 * face * spectrum;
      // Feather the outer lip through blue, violet and amber as the paper bends.
      float depth = min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
      vec3 rimWidth = .42 * dispersion * mix(vec3(.30,.72,1.25),vec3(1.25,.65,.30),
                                      smoothstep(-.4,.4,axis.y+.4*axis.x));
      vec3 glow = 1.-smoothstep(rimWidth,rimWidth + vec3(.002),vec3(depth));
      float strength = clamp(.83*haze+.75*flex,0.,1.);
      ink = mix(ink,vec3(.965,.955,.97),glow*strength*.85);
      gl_FragColor = vec4(ink * shade + abs(curl)*.035,1.0);
    }
  `;

  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (start, end, amount) => start + (end - start) * amount;
  const smooth = value => value * value * value * (value * (value * 6 - 15) + 10);
  const phase = (position, start, end) => smooth(clamp((position - start) / (end - start)));

  let render;
  let ready = false;
  let visible = false;
  let frame = 0;
  let progress = 0;
  let scrollDistance = 1;
  let width = 1;
  let height = 1;
  let lastTime = 0;
  let pan = 0;
  let targetPan = 0;
  let entrance = 0;
  let ringYaw = 0;
  let fold = 0;
  let contactX = 0, contactY = 0, influence = 0;
  let pointerX = -1e5, pointerY = -1e5;

  function requestDraw() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }

  function measure() {
    width = stage.clientWidth || 1;
    height = stage.clientHeight || 1;
    scrollDistance = Math.max(1, chapter.offsetHeight - height);
    const density = Math.min(devicePixelRatio || 1, 1.75, 2300 / width);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    requestDraw();
  }

  async function makeArtwork(poster) {
    const surface = document.createElement('canvas');
    surface.width = 320;
    surface.height = 480;
    const paint = surface.getContext('2d');
    const image = new Image();
    const background = getComputedStyle(poster).backgroundImage;
    image.src = background.replace(/^url\(["']?|["']?\)$/g, '');
    await image.decode();
    const scale = Math.max(surface.width / image.width, surface.height / image.height);
    const w = image.width * scale;
    const h = image.height * scale;
    paint.drawImage(image, (surface.width - w) / 2, (surface.height - h) / 2, w, h);
    const tint = getComputedStyle(poster).getPropertyValue('--paper').trim();
    paint.globalCompositeOperation = 'multiply';
    paint.globalAlpha = .34;
    paint.fillStyle = tint;
    paint.fillRect(0, 0, 320, 480);
    paint.globalAlpha = 1;
    paint.globalCompositeOperation = 'source-over';
    const fade = paint.createLinearGradient(0, 0, 0, 480);
    fade.addColorStop(0, '#110e0e90');
    fade.addColorStop(.22, '#110e0e00');
    fade.addColorStop(.53, '#110e0e00');
    fade.addColorStop(1, '#120d0ce0');
    paint.fillStyle = fade;
    paint.fillRect(0, 0, 320, 480);
    paint.fillStyle = '#f8f0db';
    paint.fillRect(22, 397, 35, 2);
    paint.font = '55px Georgia';
    paint.fillText(poster.lastElementChild.textContent, 20, 449, 280);
    return surface;
  }

  async function createRenderer() {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) return;

    function compile(type, code) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      return shader;
    }

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const uniforms = Object.fromEntries(
      ['cursor','influence','reach','layerBias','size','wallCenter','wallBasis','paperBow','settle','hover','tileScale','center','rotation','aspect','curl','cameraTilt','cameraZ','fringe','shade','haze']
        .map(name => [name, gl.getUniformLocation(program, name)])
    );
    const vertices = [];
    const indices = [];
    const divisions = 16;
    const stride = divisions + 1;
    for (let row = 0; row <= divisions; row++) {
      for (let column = 0; column <= divisions; column++) {
        vertices.push(column / divisions, row / divisions);
        if (column === divisions || row === divisions) continue;
        const a = row * stride + column;
        indices.push(a, a+1, a+stride, a+1, a+stride+1, a+stride);
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    const uv = gl.getAttribLocation(program, 'uv');
    gl.enableVertexAttribArray(uv);
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const textures = new Map();
    const cards = await Promise.all(posters.map(poster => {
      const title = poster.lastElementChild.textContent;
      if (!textures.has(title)) {
        textures.set(title, makeArtwork(poster).then(surface => {
          const texture = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, surface);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          return texture;
        }));
      }
      return textures.get(title);
    }));

    const count = 30;
    const tau = Math.PI * 2;
    const rearGate = Math.PI;
    const firstRelease = .23;
    const lastRelease = .785;
    const spinRate = tau * (count - 1) / count / (lastRelease - firstRelease);

    const hovered = new Float32Array(121);
    return function renderCards(scroll, velocity, elapsed) {
      const position = Math.min(1, scroll / .76);
      const settle = phase(position, .76, 1);
      const travel = clamp((scroll - .76) / .24);
      const rect = stage.getBoundingClientRect();
      const mask = phase(position, .70, 1);
      stage.style.setProperty('--wall-mask', mask);
      const wallWidth = width * (width <= 700 ? 1 : .493);
      const wallHeight = height * (width <= 700 ? .59 : 1);
      const unit = Math.max(wallWidth / 4.4, wallHeight / 5.8);
      const cursorX = pointerX - rect.left;
      const cursorY = pointerY - rect.top;
      const active = cursorX >= 0 && cursorX <= width && cursorY >= 0 && cursorY <= height;
      const ease = 1 - Math.exp(-elapsed / 82);
      if (active) {
        const follow = influence < .002 ? 1 : ease;
        contactX = mix(contactX, cursorX, follow);
        contactY = mix(contactY, cursorY, follow);
      }
      influence = mix(influence, Number(active), 1 - Math.exp(-elapsed / (active ? 125 : 260)));
      if (Math.abs(Number(active)-influence) > .001 || (active && Math.hypot(cursorX-contactX,cursorY-contactY) > .2)) requestDraw();
      gl.uniform2f(uniforms.cursor, 2*contactX/width-1, 1-2*contactY/height);
      gl.uniform1f(uniforms.influence, influence);
      gl.uniform1f(uniforms.reach, Math.max(.12, Math.min(.38, 1.48*unit/height)));
      const dx = (cursorX - wallWidth / 2) / unit;
      const dy = (cursorY - wallHeight / 2) / unit;
      // Invert the two projected axes to pick the sheet under the pointer.
      const localRow = (dy + .28 * dx) / 1.3312;
      const pickedRow = Math.round(localRow);
      const rowTravel = row => (row % 2 === 0 ? 1 : -1) * (.32 + travel * 1.18);
      const localCol = dx - .79 * localRow - rowTravel(pickedRow);
      const pickedCol = Math.round(localCol);
      const canHover = settle > .98 && cursorX >= 0 && cursorX < wallWidth
        && cursorY >= 0 && cursorY < wallHeight && Math.abs(localRow - pickedRow) < .47
        && Math.abs(localCol - pickedCol) < .47;
      gl.uniform4f(uniforms.wallBasis, 2*unit/width, .56*unit/height,
        -1.58*unit/width, 2.22*unit/height);
      gl.uniform1f(uniforms.settle, settle);
      const aspect = width / height;
      const narrow = width <= 700;
      const orbitWeight = 1 - phase(position, .28, .83);
      const overRing = Math.hypot((cursorX-width/2) / Math.min(width*.46,height*.55),
                                   (cursorY-height/2) / Math.min(height*.39,width*.46)) < 1;
      const targetFold = overRing ? orbitWeight * .17 : 0;
      fold = mix(fold, targetFold, 1 - Math.exp(-elapsed / 360));
      if (Math.abs(fold - targetFold) > .001) requestDraw();
      const ringOnScreen = rect.top < innerHeight * .82 && rect.bottom > 0;
      if (ringOnScreen && entrance < 1 && orbitWeight > 0) {
        entrance = Math.min(1, entrance + elapsed / 1500);
        requestDraw();
      }
      const arrival = 1 - Math.pow(1 - entrance, 3);
      const handoff = phase(position, .065, firstRelease);
      if (ringOnScreen && handoff === 0) {
        ringYaw = (ringYaw + elapsed * .00040 * arrival) % tau;
        requestDraw();
      }
      // Take the shortest turn back to the existing scroll release pose.
      const releaseOffset = Math.atan2(Math.sin(ringYaw), Math.cos(ringYaw));
      const entranceYaw = (.45 * (1 - arrival) + releaseOffset) * (1 - handoff);
      const gather = mix(.55 + .45 * arrival, 1, phase(position, 0, .26));
      const landing = phase(position, .42, .94);
      const outerRadius = Math.min(.48, aspect * .45);
      const radius = outerRadius * .84;
      const unroll = phase(position, .14, .52);
      const frontDrop = unroll * (narrow ? .065 : .098);
      const pitch = -.925;
      const yaw = -.61;
      const roll = -.105;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uniforms.aspect, aspect);
      gl.uniform1f(uniforms.cameraZ, mix(1.15, 1.03, landing));
      gl.uniform1f(uniforms.cameraTilt, mix(.384, 0, landing));


      for (let slot = 0; slot < 121; slot++) {
        const wallRow = Math.floor(slot / 11) - 5;
        const wallCol = slot % 11 - 5;
        const core = wallRow >= -2 && wallRow <= 2 && wallCol >= -3 && wallCol <= 2;
        if (!core && settle <= .001) continue;
        // Lay the far row first, then advance toward the viewer.
        const rowOrder = wallRow + 2;
        const across = rowOrder % 2 === 0 ? wallCol + 3 : 2 - wallCol;
        const index = core ? rowOrder * 6 + across : slot % count;
        const columnOffset = wallCol + rowTravel(wallRow);
        const approach = phase(position, .48, .95);
        gl.uniform1f(uniforms.paperBow, -.095 * (1 - approach));
        const bandX = width * (.47 + .122 * (wallCol + .5) + .025 * wallRow);
        const wallX = mix(bandX, wallWidth / 2 + unit * (columnOffset + .79 * wallRow), approach);
        const bandY = height * (.11 + .103 * (wallRow + 2) - .009 * wallCol);
        const wallY = mix(bandY, wallHeight / 2 + unit * (1.11 * wallRow - .28 * columnOffset), approach);
        gl.uniform4f(uniforms.wallBasis, mix(.192, 2*unit/width, approach),
          mix(.030, .56*unit/height, approach), mix(-.076, -1.58*unit/width, approach),
          mix(.182, 2.22*unit/height, approach));
        if (!core && (wallX < -unit || wallX > wallWidth + unit || wallY < -unit || wallY > wallHeight + unit)) continue;

        gl.uniform2f(uniforms.wallCenter, 2 * wallX / width - 1, 1 - 2 * wallY / height);


        gl.uniform1f(uniforms.layerBias, -slot * .000015);
        gl.uniform1f(uniforms.tileScale, core ? 1 : settle);
        const release = mix(firstRelease, lastRelease, index / (count - 1));
        // Carry the tangential velocity through release and gradually turn upstage.
        const airborne = Math.max(0, position - release);
        const beforeGate = Math.min(position, release) + .093 * (1 - Math.exp(-airborne / .093));
        // The first sheets exit at the rear centre. The camera tracks the
        // dwindling fan toward the right as the landing surface approaches.
        const gate = rearGate - 1.50 * phase(beforeGate, .40, .76);
        const angle = gate - index * tau / count
          - Math.PI * (1 - gather) + spinRate * Math.max(0, beforeGate - firstRelease)
          + entranceYaw + (pan + fold * .30) * orbitWeight;
        const flight = smooth(clamp(airborne / .205));
        const arc = Math.sin(Math.PI * flight);
        // Several sheets share each opening spoke, then fan into separate ring slots.
        const spoke = Math.floor(index / 5) * tau / 6;
        const fan = (index % 5) * tau / count;
        const openingAngle = angle + fan * (1 - gather);
        const orbitRadius = radius * mix(1.45 + .10 * Math.sin(spoke), 1, gather) * (1 - .25 * fold);
        const ringX = Math.sin(openingAngle) * orbitRadius;
        const ringZ = Math.cos(openingAngle) * orbitRadius;
        const ringY = (1 - gather) * .24 * Math.cos(spoke);
        // The standing sheets stay on the foreground arc. Each released
        // sheet sweeps up the right side before touching its own wall cell.
        const x = ringX * (1 + .24 * unroll) + phase(position, .45, .78) * aspect * .14 + arc * Math.min(aspect * .07, .11);
        const y = ringY - frontDrop + arc * .21;
        const z = ringZ + unroll * .075 - flight * .18;
        const radialYaw = openingAngle - Math.PI / 2 + .44 * fold;
        // Continue through the nearest face-on orientation across the angle seam.
        const turnDelta = Math.atan2(Math.sin(-.18-radialYaw), Math.cos(-.18-radialYaw));
        const launchYaw = radialYaw + turnDelta * phase(airborne, 0, .085);
        const finalYaw = radialYaw + turnDelta + yaw + .18;
        const turnOver = phase(airborne, .025, .17);
        const cardWidth = outerRadius * (.53 - fold * .035);
        // Pick in the same projected space as the moving paper, throughout
        // the release, flight and landing, not just on the finished wall.
        const tilt = mix(.384, 0, landing);
        const py = y * Math.cos(tilt) - z * Math.sin(tilt);
        const pz = y * Math.sin(tilt) + z * Math.cos(tilt);
        const depth = mix(1.15, 1.03, landing) - pz;
        const screenX = width * .5 + x * height / depth;
        const screenY = height * .5 - py * height / depth;
        const glide = clamp(flight / .94);
        const glideBlend = glide * glide * (3 - 2 * glide);
        const flightArc = 6.75 * flight * (1 - flight) ** 2;
        const hitX = mix(screenX, wallX, glideBlend) + flightArc * .0725 * height;
        const hitY = mix(screenY, wallY, glideBlend) - flightArc * .0675 * height;
        const reachX = mix(cardWidth * height / depth * .62, unit * .64, flight);
        const reachY = mix(cardWidth * Math.SQRT2 * height / depth * .53, unit * .69, flight);
        const distance = Math.hypot((cursorX-hitX)/reachX, (cursorY-hitY)/reachY);
        const inside = cursorX >= 0 && cursorX < width && cursorY >= 0 && cursorY < height;
        const proximity = inside ? 1 - phase(distance, .12, 1.3) : 0;
        const targetHover = mix(proximity * .85,
          Number(canHover && pickedRow === wallRow && pickedCol === wallCol), settle);
        const diff = targetHover - hovered[slot];
        hovered[slot] += diff * (1 - Math.exp(-elapsed / (diff > 0 ? 180 : 380)));
        if (Math.abs(diff) > .001) requestDraw();
        gl.uniform1f(uniforms.hover, hovered[slot]);
        const curl = .055 + arc * .55 + .18 * fold * (1 - flight) + hovered[slot] * .05;
        const texture = cards[((wallRow + 5) * 5 + wallCol + 5) % cards.length];
        gl.uniform1f(uniforms.settle, core ? flight : 1);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform2f(uniforms.size, cardWidth, cardWidth * Math.SQRT2);
        gl.uniform3f(uniforms.center, x, y, z);
        gl.uniform3f(uniforms.rotation, pitch * turnOver - arc * .13 - hovered[slot] * .035, mix(launchYaw, finalYaw, turnOver), roll * flight + arc * (.15 + .038 * Math.sin(index * 1.7)));
        const haze = clamp((.20 + .66 * Math.pow(Math.abs(Math.cos(openingAngle)), 2) + arc * .18) * (1 - settle)
          + settle * .6 * phase(-wallX / wallWidth, -.20, .05));
        gl.uniform1f(uniforms.haze, haze);
        gl.uniform1f(uniforms.fringe, .001 + haze * .024 + Math.min(.008, Math.abs(velocity) * .020));
        gl.uniform1f(uniforms.curl, curl);
        gl.uniform1f(uniforms.shade, mix(.85 + .15 * Math.abs(Math.sin(angle)), 1, flight));
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      }
    };
  }

  function draw(now) {
    frame = 0;
    const target = clamp(-chapter.getBoundingClientRect().top / scrollDistance);
    const elapsed = lastTime ? Math.min(now - lastTime, 48) : 16;
    lastTime = now;
    const delta = target - progress;
    progress = Math.abs(delta) < .00055 ? target : mix(progress, target, 1 - Math.exp(-elapsed / 125));
    pan = Math.abs(targetPan - pan) < .002 ? targetPan : mix(pan, targetPan, 1 - Math.exp(-elapsed / 240));
    const animated = ready && !reduced.matches;
    if (animated) render(progress, delta, elapsed);
    const reveal = animated ? phase(progress, .59, .755) : 1;
    copy.style.setProperty('--reveal', reveal.toFixed(3));
    const markProgress = animated ? clamp((progress - .608) / .147) : 1;
    let markTime = markProgress * markDuration;
    if (replayStarted !== null) {
      markTime = Math.min(markDuration, Math.max(0, (now - replayStarted) / 1000));
      if (markTime < markDuration) {
        requestDraw();
      } else {
        replayStarted = null;
        replayFinishedAt = target;
      }
    }
    if (replayFinishedAt !== null) {
      if (Math.abs(target - replayFinishedAt) < .001) markTime = markDuration;
      else replayFinishedAt = null;
    }
    if (Math.abs(mark.getCurrentTime() - markTime) > .0005) mark.setCurrentTime(markTime);
    copy.inert = reveal < .4;
    if (animated && (progress !== target || pan !== targetPan)) requestDraw();
  }

  function setMotion() {
    const animated = ready && !reduced.matches;
    chapter.classList.toggle('has-motion', animated);
    replay.disabled = reduced.matches;
    if (reduced.matches) {
      replayStarted = null;
      replayFinishedAt = null;
    }
    if (!animated) {
      copy.inert = false;
      mark.setCurrentTime(markDuration);
    }
    measure();
  }

  createRenderer().then(drawCards => {
    render = drawCards;
    ready = Boolean(render);
    setMotion();
  }).catch(error => {
    console.warn("Poster animation unavailable", error);
    setMotion();
  });
  canvas.addEventListener('webglcontextlost', () => {
    ready = false;
    setMotion();
  });
  new ResizeObserver(measure).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    lastTime = 0;
    if (!visible && entry.boundingClientRect.top >= innerHeight) {
      entrance = 0;
      ringYaw = 0;
    }
    if (visible) {
      measure();
      progress = clamp(-chapter.getBoundingClientRect().top / scrollDistance);
    }
  }).observe(chapter);
  addEventListener('scroll', requestDraw, {passive:true});
  addEventListener('resize', measure, {passive:true});
  stage.addEventListener('pointermove', event => {
    if (!ready || reduced.matches || event.pointerType !== 'mouse') return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    targetPan = (event.clientX / width - .5) * .13;
    requestDraw();
  });
  stage.addEventListener('pointerleave', () => {
    pointerX = pointerY = -1e5;
    targetPan = 0;
    requestDraw();
  });
  reduced.addEventListener('change', setMotion);
}

$('#exit-cinema').addEventListener('click', () => cinema.close());
cinema.addEventListener('close', () => video.pause());
cinema.addEventListener('click', event => {
  if (event.target === cinema) {
    const box = cinema.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) cinema.close();
  }
});
cover.addEventListener('click', playFilm);
toggle.addEventListener('click', () => video.paused || video.ended ? playFilm() : video.pause());
video.addEventListener('click', () => video.paused ? playFilm() : video.pause());
video.addEventListener('playing', () => {
  if (document.activeElement === cover) toggle.focus({preventScroll:true});
  cover.hidden = true;
  setPlaybackState();
});
['pause', 'ended'].forEach((event) => video.addEventListener(event, setPlaybackState));
['durationchange', 'timeupdate', 'seeked'].forEach((event) => video.addEventListener(event, updateClock));
video.addEventListener('loadedmetadata', () => {
  if (pendingSeek !== null) {
    video.currentTime = pendingSeek;
    pendingSeek = null;
  }
  updateClock();
});
seek.addEventListener('input', () => {
  const position = Number(seek.value);
  setVideoSource();
  if (video.readyState >= 1) video.currentTime = position;
  else pendingSeek = position;
  if (position > 0) cover.hidden = true;
  updateClock();
});

const supportsFullscreen = document.fullscreenEnabled || typeof video.webkitEnterFullscreen === 'function';
expand.hidden = !supportsFullscreen;
expand.addEventListener('click', async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  else if (document.fullscreenEnabled) await player.requestFullscreen();
  else {
    await playFilm();
    if (!video.paused) video.webkitEnterFullscreen();
  }
});
document.addEventListener('fullscreenchange', () => {
  expand.setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
});

$$('[data-watch]').forEach((link) => link.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (!cinema.open) {
    event.preventDefault();
    screenFilm(Number(link.dataset.watch) || 0);
  }
}));

const nav = $('.nav');
const menu = $('.menu-button');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !nav.classList.contains('open')) return;
  setMenu(false);
  menu.focus();
});
window.matchMedia('(max-width: 730px)').addEventListener('change', () => setMenu(false));

// Each scene reads native scroll position. Nothing intercepts wheel or touch input.
(() => {
  const burn = document.querySelector('.film-burn');
  const motion = matchMedia('(prefers-reduced-motion:no-preference)');
  const sections = [burn];
  const onscreen = new Set();
  let scheduled = 0;
  const clamp = value => Math.max(0,Math.min(1,value));

  function paint(){
    scheduled=0;
    if(!motion.matches || document.hidden)return;
    const height=window.innerHeight;
    for(const section of onscreen){
      const box=section.getBoundingClientRect();
      const crossing=clamp((height-box.top)/(height+box.height));
      burn.style.setProperty('--burn-x',(crossing-.5)*47+'%');
    }
  }
  function request(){if(!scheduled && motion.matches && onscreen.size)scheduled=requestAnimationFrame(paint);}
  function reset(){
    burn.style.removeProperty('--burn-x');
    request();
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>entry.isIntersecting?onscreen.add(entry.target):onscreen.delete(entry.target));
    request();
  },{rootMargin:'120px 0px'});
  sections.forEach(el=>observer.observe(el));
  window.addEventListener('scroll',request,{passive:true});
  window.addEventListener('resize',reset,{passive:true});
  document.addEventListener('visibilitychange',request);
  motion.addEventListener('change',reset);
  reset();
})();

// Draw the footer stock on its own curve so the perforations follow the film.
(() => {
  const panel=document.querySelector('.end-frame');
  const canvas=panel.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const count=160;
  const centers=new Float32Array(count+1), widths=new Float32Array(count+1);
  let distance=0,phase=0,extra=0,visible=false,raf=0,previous=0,lastScroll=scrollY;
  let pointerActive=false, aimX=.5, aimY=130, lensX=.5, lensY=130, exposure=0;
  function track(event){
    if(reduce.matches || !visible)return;
    const bounds=panel.getBoundingClientRect();
    aimX=Math.max(0,Math.min(1,(event.clientX-bounds.left)/bounds.width));
    aimY=(event.clientY-bounds.top)/bounds.height*260;
    if(!pointerActive && exposure<.01){lensX=aimX;lensY=aimY;}
    pointerActive=true;
  }
  function release(){pointerActive=false;}
  panel.addEventListener('pointermove',track,{passive:true});
  panel.addEventListener('pointerdown',track,{passive:true});
  panel.addEventListener('pointerleave',release);
  panel.addEventListener('pointercancel',release);
  panel.addEventListener('pointerup',event=>{if(event.pointerType!=='mouse')release();});
  function y(t,side){
    const i=Math.min(count-1,Math.floor(t*count)),f=t*count-i;
    return centers[i]+(centers[i+1]-centers[i])*f+side*(widths[i]+(widths[i+1]-widths[i])*f);
  }
  function edge(start,end,side,steps,move){
    for(let i=0;i<=steps;i++){
      const t=start+(end-start)*i/steps,x=t*1200;
      if(i===0 && move)ctx.moveTo(x,y(t,side));else ctx.lineTo(x,y(t,side));
    }
  }
  function band(start,end,a,b,steps){
    edge(start,end,a,steps,true);edge(end,start,b,steps,false);ctx.closePath();
  }
  function marks(pitch,length,a,b,steps,color){
    ctx.beginPath();
    for(let x=(distance%pitch)-pitch;x<1;x+=pitch){
      const left=Math.max(0,x),right=Math.min(1,x+length);
      if(right>left)band(left,right,a,b,steps);
    }
    ctx.fillStyle=color;ctx.fill();
  }
  function draw(){
    ctx.setTransform(canvas.width/1200,0,0,canvas.height/260,0,0);
    ctx.clearRect(0,0,1200,260);
    for(let i=0;i<=count;i++){
      const t=i/count, bend=t*6.05-.37+.20*Math.sin(phase);
      centers[i]=142+43*Math.sin(bend)-35*t+5*Math.sin(phase+t*4);
      if(exposure>.002){
        const dx=(t-lensX)*panelAspect;
        const influence=Math.exp(-dx*dx*15)*exposure;
        centers[i]+=influence*Math.max(-12,Math.min(12,(lensY-centers[i])*.35));
      }
      widths[i]=13+30*(.5+.5*Math.cos(7.4*t+.6+.19*Math.sin(phase)))**1.5;
    }
    ctx.beginPath();band(0,1,-1,1,count);ctx.fillStyle='#ff6227';ctx.fill();
    marks(1/25,.035,-.62,.62,6,'#b5381c');
    marks(1/75,.0065,-.89,-.755,2,'#351b13');
    marks(1/75,.0065,.755,.89,2,'#351b13');
    ctx.beginPath();
    for(let i=0;i<25;i++)edge(0,1,-.97+i*.08,count,true);
    ctx.strokeStyle='rgba(67,23,14,.38)';ctx.lineWidth=.42;ctx.stroke();
  }
  let panelAspect=4.6;
  function resize(){
    panelAspect=panel.clientWidth/Math.max(1,panel.clientHeight);
    const scale=Math.min(devicePixelRatio,1.6,2400/panel.clientWidth);
    canvas.width=Math.max(1,Math.round(panel.clientWidth*scale));
    canvas.height=Math.max(1,Math.round(panel.clientHeight*scale));
    if(visible)draw();
  }
  function tick(now){
    const dt=Math.min(.05,(now-previous)/1000);previous=now;
    const follow=1-Math.exp(-dt*13);
    lensX+=(aimX-lensX)*follow;
    lensY+=(aimY-lensY)*follow;
    const gap=Math.max(0,Math.abs(aimY-y(aimX,0))-(y(aimX,1)-y(aimX,0)));
    const target=pointerActive?Math.max(0,1-gap/22):0;
    exposure+=(target-exposure)*(1-Math.exp(-dt*(target>exposure?8:5)));
    extra*=Math.exp(-dt*2.4);
    distance+=dt*(.017+extra);phase+=dt*(.60+extra*3);
    draw();raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);
    const running=visible&&!reduce.matches&&!document.hidden;
    panel.classList.toggle('film-running',visible);
    if(!running){release();exposure=0;}
    if(visible)draw();
    if(running){previous=performance.now();raf=requestAnimationFrame(tick);}
  }
  addEventListener('scroll',()=>{
    if(visible&&!reduce.matches)extra=Math.min(.13,extra+Math.abs(scrollY-lastScroll)*.00017);
    lastScroll=scrollY;
  },{passive:true});
  new ResizeObserver(resize).observe(panel);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(panel);
  reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
})();


// Assemble the cards around the statement, then carry the completed grid past it.
(() => {
  const section=document.querySelector('.studio-features');
  const stage=section.querySelector('.feature-stage');
  const intro=section.querySelector('.feature-intro');
  const grid=section.querySelector('.tool-grid');
  const cards=[...grid.children];
  const motion=matchMedia('(min-width:1001px) and (prefers-reduced-motion:no-preference)');
  const clamp=n=>Math.max(0,Math.min(1,n));
  let poses=[], travel=0, height=0, lift=0, startY=0, visible=false, pending=0;

  let shown=0, lastTime=0;
  function paint(now=performance.now(),snap=false){
    pending=0;
    if(!motion.matches)return;
    const goal=clamp(-section.getBoundingClientRect().top/travel);
    const elapsed=Math.max(1,Math.min(32,now-lastTime));
    lastTime=now;
    shown=snap?goal:shown+(goal-shown)*(-Math.expm1(-elapsed/88));
    if(Math.abs(goal-shown)<.0002)shown=goal;
    // Keep a clear opening around the headline while the middle pair arrives.
    const heading=clamp(shown/.37);
    const close=1-(1-clamp(shown/.69))**3;
    const drift=lift*shown*shown*(2-shown);
    intro.style.opacity=1-Math.sin(heading*Math.PI/2);
    intro.style.transform='translateY('+(-drift*.5)+'px) scale('+(1-.16*heading)+')';
    grid.style.transform='translate3d(0,'+(startY-drift)+'px,0)';
    cards.forEach((card,i)=>{
      const pose=poses[i], t=clamp((shown-pose.delay)/.48);
      const remaining=(1-t)**4;
      const arc=4*remaining*(1-remaining);
      const x=pose.x*remaining+pose.curve*arc;
      const y=pose.y*remaining+pose.direction*height*.105*(1-close)+pose.arcY*arc;
      card.style.transform=t===1&&close===1?'none':'translate3d('+x+'px,'+y+'px,'+(-130*remaining)+'px) rotateX('+pose.direction*12*remaining+'deg) rotateY('+(-pose.side*15*remaining)+'deg) rotateZ('+pose.direction*pose.side*7*remaining+'deg) scale('+(1-.08*remaining)+')';
      card.style.opacity=.32+.68*clamp(t*1.8);
      card.style.filter=t<.66?'blur('+(2.5*(1-t/.66))+'px)':'none';
      card.inert=t<.6;
    });
    if(shown!==goal)queue();
  }
  function measure(){
    if(!motion.matches){
      section.classList.remove('assembling');intro.style.opacity='';intro.style.transform='';grid.style.transform='';
      cards.forEach(card=>{card.style.cssText='';card.inert=false;});
      return;
    }
    section.classList.add('assembling');
    height=stage.offsetHeight;
    const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const width=stage.clientWidth, gridHeight=grid.offsetHeight;
    startY=Math.max(48,(height-gridHeight)/2+height*.10);
    lift=Math.max(56,startY+gridHeight-height+32);
    travel=height*2.58+Math.max(0,lift-height*.2);
    section.style.setProperty('--feature-track',(height+travel)+'px');
    poses=cards.map((card,i)=>{
      const row=Math.floor(i/columns), side=(i%columns)-1, direction=row?1:-1;
      const center=card.offsetTop+startY+card.offsetHeight/2;
      const verticalDistance=direction<0?center+card.offsetHeight*.67:height-center+card.offsetHeight*.67;
      const distance=Math.max(100,verticalDistance);
      return {side,direction,x:side*Math.min(width*.42,distance*.94),y:direction*distance,
        curve:side*distance*.15,arcY:side?direction*-distance*.09:0,
        delay:(row+2*Math.abs(side))*.068};
    });
    cancelAnimationFrame(pending);paint(performance.now(),true);
  }
  function queue(){if(visible&&motion.matches&&!pending)pending=requestAnimationFrame(paint);}
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;queue();},{rootMargin:'100px'}).observe(section);
  new ResizeObserver(measure).observe(grid);
  window.addEventListener('resize',measure,{passive:true});
  window.addEventListener('scroll',queue,{passive:true});
  motion.addEventListener('change',measure);
  // A deep link to the tools should land on the assembled grid.
  function showGrid(){
    if(location.hash==='#studio-tools'&&motion.matches){
      window.scrollTo({top:section.getBoundingClientRect().top+scrollY+travel*.73,behavior:'instant'});
      cancelAnimationFrame(pending);paint(performance.now(),true);
    }
  }
  measure();window.addEventListener('hashchange',showGrid);
  if(document.readyState==='complete')showGrid();else window.addEventListener('load',showGrid,{once:true});
})();
