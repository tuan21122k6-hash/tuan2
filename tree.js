const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["assets/GLTFLoader-Bys75qdO.js", "assets/three.module-BqpmyK2v.js", "assets/DRACOLoader-CdJuVh_S.js"]))) => i.map(i => d[i]);
import {A as e, C as t, O as n, S as r, V as i, f as a, j as o, n as s, o as c, p as l} from "./catalog.js";
import {a as u, i as d, s as f} from "./space.js";
import {a as p, i as m, n as h, r as g, t as _} from "./shine.js";
import {BatchedMesh as v, Box3 as y, BoxGeometry as b, BufferAttribute as x, BufferGeometry as S, CanvasTexture as C, Color as w, ConeGeometry as ee, CylinderGeometry as te, DirectionalLight as T, DynamicDrawUsage as ne, Euler as E, Float32BufferAttribute as D, Fog as re, Group as ie, HemisphereLight as ae, IcosahedronGeometry as oe, InstancedMesh as O, Line as se, Line3 as k, LineBasicMaterial as ce, LineLoop as le, LineSegments as ue, LinearFilter as de, MathUtils as A, Matrix4 as fe, Mesh as j, MeshBasicMaterial as pe, MeshLambertMaterial as me, MeshPhysicalMaterial as he, MeshStandardMaterial as ge, Object3D as _e, PMREMGenerator as ve, PerspectiveCamera as ye, Plane as be, PlaneGeometry as xe, PointLight as Se, Points as Ce, PointsMaterial as we, Quaternion as Te, Ray as Ee, Raycaster as De, SRGBColorSpace as Oe, Scene as ke, ShaderMaterial as Ae, ShadowMaterial as je, Sphere as Me, SphereGeometry as Ne, Texture as Pe, Triangle as M, Vector2 as Fe, Vector3 as N, Vector4 as Ie, WebGLRenderer as Le} from "./three-model.js";
var Re = class extends ke {
    constructor() {
        super(),
        this.name = `RoomEnvironment`,
        this.position.y = -3.5;
        let e = new b;
        e.deleteAttribute(`uv`);
        let t = new ge({
            side: 1
        })
          , n = new ge
          , r = new Se(16777215,900,28,2);
        r.position.set(.418, 16.199, .3),
        this.add(r);
        let i = new j(e,t);
        i.position.set(-.757, 13.219, .717),
        i.scale.set(31.713, 28.305, 28.591),
        this.add(i);
        let a = new O(e,n,6)
          , o = new _e;
        o.position.set(-10.906, 2.009, 1.846),
        o.rotation.set(0, -.195, 0),
        o.scale.set(2.328, 7.905, 4.651),
        o.updateMatrix(),
        a.setMatrixAt(0, o.matrix),
        o.position.set(-5.607, -.754, -.758),
        o.rotation.set(0, .994, 0),
        o.scale.set(1.97, 1.534, 3.955),
        o.updateMatrix(),
        a.setMatrixAt(1, o.matrix),
        o.position.set(6.167, .857, 7.803),
        o.rotation.set(0, .561, 0),
        o.scale.set(3.927, 6.285, 3.687),
        o.updateMatrix(),
        a.setMatrixAt(2, o.matrix),
        o.position.set(-2.017, .018, 6.124),
        o.rotation.set(0, .333, 0),
        o.scale.set(2.002, 4.566, 2.064),
        o.updateMatrix(),
        a.setMatrixAt(3, o.matrix),
        o.position.set(2.291, -.756, -2.621),
        o.rotation.set(0, -.286, 0),
        o.scale.set(1.546, 1.552, 1.496),
        o.updateMatrix(),
        a.setMatrixAt(4, o.matrix),
        o.position.set(-2.193, -.369, -5.547),
        o.rotation.set(0, .516, 0),
        o.scale.set(3.875, 3.487, 2.986),
        o.updateMatrix(),
        a.setMatrixAt(5, o.matrix),
        this.add(a);
        let s = new j(e,ze(50));
        s.position.set(-16.116, 14.37, 8.208),
        s.scale.set(.1, 2.428, 2.739),
        this.add(s);
        let c = new j(e,ze(50));
        c.position.set(-16.109, 18.021, -8.207),
        c.scale.set(.1, 2.425, 2.751),
        this.add(c);
        let l = new j(e,ze(17));
        l.position.set(14.904, 12.198, -1.832),
        l.scale.set(.15, 4.265, 6.331),
        this.add(l);
        let u = new j(e,ze(43));
        u.position.set(-.462, 8.89, 14.52),
        u.scale.set(4.38, 5.441, .088),
        this.add(u);
        let d = new j(e,ze(20));
        d.position.set(3.235, 11.486, -12.541),
        d.scale.set(2.5, 2, .1),
        this.add(d);
        let f = new j(e,ze(100));
        f.position.set(0, 20, 0),
        f.scale.set(1, .1, 1),
        this.add(f)
    }
    dispose() {
        let e = new Set;
        this.traverse(t => {
            t.isMesh && (e.add(t.geometry),
            e.add(t.material))
        }
        );
        for (let t of e)
            t.dispose()
    }
}
;
function ze(e) {
    return new me({
        color: 0,
        emissive: 16777215,
        emissiveIntensity: e
    })
}
function Be(e) {
    return () => (e = Math.imul(e, 1664525) + 1013904223 >>> 0,
    e / 4294967296)
}
function Ve(e) {
    let t = new Set
      , n = new Set;
    e.traverse(e => {
        let r = e;
        if (r instanceof O && r.dispose(),
        r.geometry && t.add(r.geometry),
        r.material)
            for (let e of Array.isArray(r.material) ? r.material : [r.material])
                n.add(e)
    }
    );
    let r = new Set;
    for (let e of n) {
        let {map: t, bumpMap: n, normalMap: i} = e;
        t && r.add(t),
        n && r.add(n),
        i && r.add(i),
        e.dispose()
    }
    for (let e of r)
        e.dispose();
    for (let e of t)
        e.dispose()
}
function He(e) {
    return new Promise( (t, n) => {
        let r = new Image;
        r.decoding = `async`;
        let i = window.setTimeout( () => a(!1), 6500);
        function a(e) {
            window.clearTimeout(i),
            r.onload = r.onerror = null,
            e ? t(r) : n(Error(`Could not load 3D artwork`))
        }
        r.onload = () => a(!0),
        r.onerror = () => a(!1),
        r.src = e
    }
    )
}
function P(e, t, n) {
    let r = document.createElement(`canvas`);
    r.width = e,
    r.height = t;
    let i = r.getContext(`2d`);
    if (!i)
        throw Error(`Canvas unavailable`);
    n(i);
    let a = new C(r);
    return a.colorSpace = Oe,
    a
}
function Ue(e, t) {
    let n = P(64, 64, e => {
        let t = e.createRadialGradient(32, 32, 3, 32, 32, 32);
        t.addColorStop(0, `#101921`),
        t.addColorStop(.42, `rgba(16,25,33,.55)`),
        t.addColorStop(1, `rgba(16,25,33,0)`),
        e.fillStyle = t,
        e.fillRect(0, 0, 64, 64)
    }
    )
      , r = new j(new xe(e * 2,e * 2),new pe({
        map: n,
        transparent: !0,
        depthWrite: !1,
        opacity: t,
        polygonOffset: !0,
        polygonOffsetFactor: -3
    }));
    return r.rotation.x = -Math.PI / 2,
    r.position.y = .023,
    r
}
var F = {
    block: () => new b(1,1,1),
    hill: () => new Ne(1,18,10),
    stone: () => new oe(1,1),
    cone: () => new ee(1,1,13,1),
    column: () => new te(1,1,1,16),
    gable: () => new te(1,1,1,3)
}
  , I = new _e;
function We(e, t, n, r, i) {
    I.rotation.set(...r, `YXZ`),
    I.position.set(...t),
    I.scale.set(...n),
    I.updateMatrix(),
    e.setMatrixAt(i, I.matrix)
}
var Ge = class {
    entries = new Map;
    add(e, t, n, r, i=[0, 0, 0]) {
        let a = typeof t == `string` ? {
            color: t
        } : t
          , o = JSON.stringify([e, a])
          , s = this.entries.get(o) ?? {
            shape: e,
            paint: a,
            objects: []
        };
        s.objects.push({
            position: n,
            scale: r,
            angles: i
        }),
        this.entries.set(o, s)
    }
    finish(e) {
        let t = new Map;
        for (let {shape: n, paint: r, objects: i} of this.entries.values()) {
            let a = t.get(n) ?? F[n]();
            t.set(n, a);
            let o = r.glow ? new pe({
                color: r.color
            }) : new ge({
                color: r.color,
                roughness: r.roughness ?? .92,
                metalness: r.metalness ?? 0
            })
              , s = new O(a,o,i.length);
            i.forEach( ({position: e, scale: t, angles: n}, r) => We(s, e, t, n, r)),
            e.add(s)
        }
        this.entries.clear()
    }
    rod(e, t, n, r) {
        let i = new N(...t)
          , a = new N(...n)
          , o = a.clone().sub(i)
          , s = new E().setFromQuaternion(new Te().setFromUnitVectors(new N(0,1,0), o.clone().normalize()), `YXZ`)
          , c = i.lerp(a, .5);
        this.add(`column`, e, [c.x, c.y, c.z], [r, o.length(), r], [s.x, s.y, s.z])
    }
}
;
function Ke(e, t, n) {
    e.getWorldQuaternion(t.quaternion).invert().multiply(n)
}
function L(e, t, n) {
    let r = [];
    return function(i, a) {
        if (this.visible) {
            r.length = 0,
            j.prototype.raycast.call(this, i, r);
            for (let i of r) {
                if (!i.uv)
                    continue;
                let r = Math.min(e - 1, Math.floor(i.uv.x * e));
                n[(Math.min(t - 1, Math.floor((1 - i.uv.y) * t)) * e + r) * 4 + 3] >= 24 && a.push(i)
            }
        }
    }
}
async function qe(e) {
    let t = await He(e)
      , n = document.createElement(`canvas`)
      , i = 96 / Math.max(t.naturalWidth, t.naturalHeight)
      , a = n.width = Math.max(1, Math.round(t.naturalWidth * i))
      , o = n.height = Math.max(1, Math.round(t.naturalHeight * i))
      , c = n.getContext(`2d`, {
        willReadFrequently: !0
    });
    if (!c)
        throw Error(`Could not measure ornament artwork`);
    c.drawImage(t, 0, 0, a, o);
    let l = c.getImageData(0, 0, a, o).data
      , u = (e, t) => l[(t * a + e) * 4 + 3]
      , d = a
      , f = 0
      , p = o
      , m = 0;
    for (let e = 0; e < o; e++)
        for (let t = 0; t < a; t++)
            u(t, e) < 24 || (d = Math.min(d, t),
            f = Math.max(f, t + 1),
            p = Math.min(p, e),
            m = Math.max(m, e + 1));
    if (f <= d || m <= p)
        throw Error(`Empty ornament artwork`);
    let h = Math.max(f - d, m - p)
      , g = (f - d) / h
      , _ = (m - p) / h
      , v = (d + f) / 2
      , y = (p + m) / 2
      , b = new xe(g,_)
      , x = b.attributes.uv;
    for (let e = 0; e < x.count; e++)
        x.setXY(e, (d + x.getX(e) * (f - d)) / a, 1 - (m - x.getY(e) * (m - p)) / o);
    let S = [[.5, .56], [.28, .52], [.72, .52], [.5, .79], [.5, .3]].map( ([e,t]) => {
        let n = d + e * (f - d)
          , r = p + t * (m - p)
          , i = 1 / 0
          , a = new N;
        for (let e = p; e < m; e++)
            for (let t = d; t < f; t++) {
                if (u(t, e) < 128)
                    continue;
                let o = (t + .5 - n) ** 2 + (e + .5 - r) ** 2;
                o >= i || (i = o,
                a.set((t + .5 - v) / h, (y - e - .5) / h, 0))
            }
        return a
    }
    )
      , C = new Pe(t);
    C.colorSpace = Oe,
    C.needsUpdate = !0;
    let w = new pe({
        map: C,
        transparent: !0,
        alphaTest: .09,
        toneMapped: !1,
        fog: !1
    })
      , ee = L(a, o, l);
    return {
        width: g,
        height: _,
        samples: S,
        canvas: {
            map: C,
            width: a / h,
            height: o / h,
            x: (a / 2 - v) / h,
            y: (y - o / 2) / h
        },
        create(e) {
            let {anchorX: t, anchorY: n} = r(e) ?? s[0]
              , i = new j(b,w);
            return i.position.set((v - t * a) / h, (n * o - y) / h, 0),
            i.raycast = ee,
            i
        },
        dispose() {
            b.dispose(),
            w.dispose(),
            C.dispose()
        }
    }
}
var Je = class {
    entries = new Map;
    get(t) {
        let n = e((r(t) ?? s[0]).id)
          , i = this.entries.get(n) ?? qe(n);
        return this.entries.delete(n),
        this.entries.set(n, i),
        i
    }
    trim(e) {
        for (let[t,n] of this.entries) {
            if (this.entries.size <= 26)
                break;
            e.has(n) || (this.entries.delete(t),
            n.then(e => e.dispose(), () => {}
            ))
        }
    }
    dispose() {
        for (let e of this.entries.values())
            e.then(e => e.dispose(), () => {}
            );
        this.entries.clear()
    }
}
  , Ye = new Map;
function Xe(e) {
    let t = Ye.get(e);
    if (t)
        return Ye.delete(e),
        Ye.set(e, t),
        t;
    let n = He(`./${e}`).catch( () => {
        Ye.get(e) === n && Ye.delete(e)
    }
    );
    if (Ye.set(e, n),
    Ye.size > 6) {
        let e = Ye.keys().next().value;
        e && Ye.delete(e)
    }
    return n
}
async function Ze(e, t) {
    let n = Xe(`${e}.webp`)
      , r = t && u(e)?.indoor ? Xe(`${e}-panes.png`) : void 0
      , i = await n;
    return i ? {
        photo: i,
        panes: r
    } : void 0
}
var Qe = `
  varying vec2 screenPoint;

  void main() {
    screenPoint = vec2(uv.x, 1.0 - uv.y);
    gl_Position = vec4(position.xy, 0.99, 1.0);
  }
`
  , R = `
  uniform sampler2D room;
  uniform vec4 frame;
  uniform float elapsed;
  uniform vec3 edgeColor;
  varying vec2 screenPoint;

  #ifdef WINDOW_SNOW
    uniform sampler2D panes;
  #endif
  #ifdef SNOW
    uniform vec2 viewport;
    vec3 randomCell(vec2 cell) {
      return fract(sin(vec3(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(61.4, 137.9)),
        dot(cell, vec2(419.2, 93.7)))) * 43758.5453);
    }

    float flakes(vec2 point, float stride, float speed, float drift, float size) {
      vec2 moving = point + vec2(elapsed * drift + 4.0 * sin(elapsed * 0.72 + point.y * 0.021), -elapsed * speed);
      vec2 cell = floor(moving / stride);
      vec3 seed = randomCell(cell);
      vec2 center = stride * (0.17 + seed.xy * 0.66);
      float d = length(mod(moving, stride) - center);
      float radius = size * (0.54 + seed.z * 0.59);
      return (1.0 - smoothstep(radius * 0.51, radius * 1.57, d)) * (0.35 + 0.65 * seed.z);
    }
  #endif

  void main() {
    vec2 uv = (screenPoint - frame.xy) / frame.zw;
    vec2 nearEdge = vec2(0.10, 0.15) * smoothstep(vec2(-0.07), vec2(0.11), frame.xy);
    vec2 farEdge = vec2(0.14, 0.16) * (1.0 - smoothstep(vec2(0.93), vec2(1.12), frame.xy + frame.zw));
    vec2 feather = smoothstep(vec2(0.0), max(nearEdge, 0.0001), uv)
      * smoothstep(vec2(0.0), max(farEdge, 0.0001), 1.0 - uv);
    float blend = feather.x * feather.y;
    vec3 photo = texture2D(room, clamp(vec2(uv.x, 1.0 - uv.y), 0.0001, 0.9999)).rgb;
    vec3 shade = edgeColor * mix(.70, 1.18, smoothstep(.36, 1.02, uv.y));
    vec3 color = mix(shade, photo, blend);
    #ifdef SNOW
      float exposure = 1.0;
      #ifdef WINDOW_SNOW
        exposure = blend * texture2D(panes, clamp(vec2(uv.x, 1.0 - uv.y), 0.0, 1.0)).r;
      #endif
      if (exposure > 0.01) {
        vec2 pixel = screenPoint * viewport;
        #ifdef WINDOW_SNOW
          const vec2 spacing = vec2(35.0, 68.0);
        #else
          const vec2 spacing = vec2(61.0, 112.0);
        #endif
        float fine = flakes(pixel, spacing.x, 16.0, 3.0, 1.2);
        float nearFlakes = flakes(pixel + vec2(113.0, 192.0), spacing.y, 38.0, 7.0, 2.35);
        color = mix(color, vec3(.84, .92, 1.0), exposure * min(.9, .49 * fine + .81 * nearFlakes));
      }
    #endif
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;
function $e({photo: e, panes: t}, n, r, i) {
    let a = new ie
      , o = new Pe(e);
    o.colorSpace = Oe,
    o.needsUpdate = !0;
    let s = new Ie(0,0,1,1)
      , c = i && t ? new Pe : null
      , l = !1
      , u = t?.then(e => {
        !l && c && e && (c.image = e,
        c.needsUpdate = !0)
    }
    )
      , d = new Fe(1,1)
      , f = {
        value: 0
    }
      , p = new j(new xe(2,2),new Ae({
        uniforms: {
            frame: {
                value: s
            },
            room: {
                value: o
            },
            panes: {
                value: c
            },
            viewport: {
                value: d
            },
            elapsed: f,
            edgeColor: {
                value: new w(r ? `#352520` : `#142433`)
            }
        },
        defines: c ? {
            SNOW: 1,
            WINDOW_SNOW: 1
        } : i && !r ? {
            SNOW: 1
        } : {},
        vertexShader: Qe,
        fragmentShader: R,
        toneMapped: !1,
        depthWrite: !1,
        depthTest: !1
    }));
    p.frustumCulled = !1,
    p.renderOrder = -100;
    let m = new j(new xe(11,11),new je({
        color: r ? `#251813` : `#1a293e`,
        opacity: r ? .42 : .35,
        depthWrite: !1
    }));
    return m.rotation.x = -Math.PI / 2,
    m.position.y = -.012,
    m.receiveShadow = !0,
    a.add(p, m),
    {
        group: a,
        maskReady: u,
        fit(t, i, a, o) {
            d.set(t, i);
            let c = e.naturalWidth / e.naturalHeight
              , l = Math.min(1, Math.max(0, (1.15 - t / i) / .65))
              , u = Math.min(i * 1.11, Math.max(i * (.91 - l * .15), t / c))
              , f = u * c
              , p = n === `candle-loft` ? .47 - l * .21 : n === `hearth` ? .456 - l * .12 : .488 - l * .022;
            s.set((a - f * p) / t, (o - u * (r ? .808 : .804)) / i, f / t, u / i)
        },
        setTime(e) {
            f.value = e
        },
        dispose() {
            l = !0,
            o.dispose(),
            c?.dispose()
        }
    }
}
var et = {
    classic: {
        sky: [`#0b2929`, `#245a51`, `#719688`],
        floor: `#8faeaa`,
        cold: `#bddfd5`,
        key: `#ffdfad`,
        bounce: `#53666c`,
        fog: `#49746e`
    },
    snowforest: {
        sky: [`#101d37`, `#314d70`, `#9db3bc`],
        floor: `#9cb8d3`,
        cold: `#bddfff`,
        key: `#ffe0b4`,
        bounce: `#596779`,
        fog: `#68839e`
    },
    fireplace: {
        sky: [`#2b161d`, `#74433b`, `#a76a42`],
        floor: `#59342a`,
        cold: `#d0c1c1`,
        key: `#ffcc98`,
        bounce: `#7b5b63`,
        fog: `#573437`
    },
    village: {
        sky: [`#152143`, `#414e71`, `#bc9492`],
        floor: `#a1aec9`,
        cold: `#c9d7ff`,
        key: `#ffd6aa`,
        bounce: `#707492`,
        fog: `#7b7f9d`
    },
    aurora: {
        sky: [`#0a1533`, `#183b52`, `#527e87`],
        floor: `#7fa5b0`,
        cold: `#b8d9ff`,
        key: `#c1ffe1`,
        bounce: `#526a97`,
        fog: `#45677c`
    },
    starlight: {
        sky: [`#12172e`, `#3b3562`, `#9c7399`],
        floor: `#a098bd`,
        cold: `#d3d9ff`,
        key: `#f9d4bd`,
        bounce: `#6d618c`,
        fog: `#75618f`
    },
    glasshouse: {
        sky: [`#263949`, `#487b83`, `#dec0a2`],
        floor: `#867e78`,
        cold: `#c0f0e7`,
        key: `#ffe5bd`,
        bounce: `#6e877b`,
        fog: `#78999b`
    },
    "winter-garden": {
        sky: [`#283650`, `#626578`, `#dfa893`],
        floor: `#b2afc0`,
        cold: `#cdd9ef`,
        key: `#ffdbb6`,
        bounce: `#7f7485`,
        fog: `#a08b9e`
    }
};
function tt(e) {
    let t = new xe(110,110,42,42);
    t.rotateX(-Math.PI / 2);
    let n = t.getAttribute(`position`)
      , r = []
      , i = new w(e.floor)
      , a = new w(e.fog)
      , o = new w;
    for (let e = 0; e < n.count; e++) {
        let t = n.getX(e)
          , s = n.getZ(e)
          , c = Math.min(1, Math.max(0, (Math.hypot(t, s) - 3.2) / 7))
          , l = Math.cos(t * .43 + s * .21) * Math.sin(s * .46) * c;
        n.setY(e, .43 * l - c * .28),
        o.copy(i).lerp(a, .07 + .19 * c + l * .08),
        r.push(o.r, o.g, o.b)
    }
    return t.setAttribute(`color`, new D(r,3)),
    t.computeVertexNormals(),
    new j(t,new ge({
        vertexColors: !0,
        roughness: .96
    }))
}
function nt(e, t, n, r, i) {
    let a = i % 2 ? `#1d4b48` : `#315951`;
    e.add(`column`, `#514044`, [t, r * .09, n], [r * .033, r * .31, r * .033]);
    for (let i = 0; i < 4; i++) {
        let o = r * (.29 - i * .041)
          , s = r * (.265 + i * .164);
        e.add(`cone`, a, [t, s, n], [o, r * .53, o]),
        e.add(`cone`, `#c2d5d7`, [t, s + r * .051, n], [o * .86, r * .49, o * .86])
    }
}
var rt = {
    color: `#ffbd72`,
    glow: !0
}
  , it = {
    color: `#ffe3a1`,
    glow: !0
};
function at(e, t, n, r, i=1) {
    let a = `#87674c`;
    e.add(`block`, a, [t, r + .07 * i, n], [.54 * i, .14 * i, .47 * i]),
    e.add(`block`, rt, [t, r + .29 * i, n], [.34 * i, .3 * i, .3 * i]);
    for (let o of [-1, 1])
        for (let s of [-1, 1])
            e.add(`block`, a, [t + o * .21 * i, r + .29 * i, n + s * .18 * i], [.055 * i, .36 * i, .055 * i]);
    e.add(`cone`, a, [t, r + .52 * i, n], [.34 * i, .23 * i, .34 * i])
}
function ot(e) {
    for (let t of [-1, 1]) {
        for (let n = 0; n < 6; n++) {
            let r = t * (2.8 + .94 * n)
              , i = -4.5 - n * .33;
            e.add(`block`, `#614b41`, [r, .39, i], [.15, .83, .15]),
            e.add(`hill`, `#edf2ea`, [r, .81, i], [.15, .07, .15]),
            n < 5 && e.rod(`#70564b`, [r, .53, i], [r + t * .94, .53, i - .33], .07)
        }
        at(e, t * 2.8, -4.35, .86, .73)
    }
}
function st(e, t, n, r, i) {
    let a = i === 1 ? `#9c6658` : `#74616a`;
    e.add(`block`, a, [t, .83 * r, n], [2.3 * r, 1.66 * r, 1.6 * r]),
    e.add(`gable`, a, [t, 1.86 * r, n], [1.32 * r, 1.59 * r, .45 * r], [-Math.PI / 2, 0, 0]);
    for (let i of [-1, 1]) {
        let a = i * -.6;
        e.add(`block`, `#735968`, [t + i * .62 * r, 1.91 * r, n], [1.49 * r, .26 * r, 1.97 * r], [0, 0, a]),
        e.add(`block`, `#e0e2eb`, [t + i * .65 * r, 2.055 * r, n], [1.5 * r, .14 * r, 1.98 * r], [0, 0, a]);
        let o = t + i * .65 * r;
        e.add(`block`, `#573b40`, [o, .89 * r, n + .81 * r], [.66 * r, .72 * r, .11 * r]),
        e.add(`block`, rt, [o, .91 * r, n + .874 * r], [.48 * r, .51 * r, .035 * r]),
        e.add(`block`, `#86604e`, [o, .91 * r, n + .9 * r], [.053 * r, .51 * r, .042 * r])
    }
    e.add(`block`, `#805b58`, [t + .69 * r, 2.35 * r, n - .39 * r], [.29 * r, .72 * r, .34 * r]),
    e.add(`block`, `#e8e5e9`, [t + .69 * r, 2.74 * r, n - .39 * r], [.35 * r, .091 * r, .41 * r])
}
function ct(e, t, n, r, i) {
    e.add(`block`, i, [t, r * .35, n], [r, r * .7, r * .83], [0, .11, 0]),
    e.add(`block`, `#c5a47d`, [t, r * .355, n], [.15 * r, .72 * r, .845 * r], [0, .11, 0]),
    e.add(`block`, `#c5a47d`, [t, r * .355, n], [r * 1.012, .72 * r, .13 * r], [0, .11, 0]),
    e.add(`hill`, `#c5a47d`, [t, r * .76, n], [.25 * r, .08 * r, .09 * r], [0, -.16, .11])
}
function lt(e) {
    e.add(`block`, `#73423b`, [0, 4, -7.8], [31, 8, .3]),
    e.add(`block`, `#512d2a`, [0, .62, -7.55], [31, 1.24, .28]),
    e.add(`block`, `#98664d`, [0, 1.28, -7.38], [31, .09, .18]);
    for (let t = -13; t <= 13; t++)
        e.add(`block`, `#68413b`, [t * .82, .61, -7.4], [.65, .98, .07]),
        e.add(`block`, t % 2 ? `#6b4334` : `#754d3b`, [t * .9, -.095, 1], [.883, .17, 20]);
    e.add(`column`, `#7c434a`, [0, -.015, 0], [2.67, .045, 2.12]),
    e.add(`column`, `#bb8a69`, [0, .009, 0], [2.48, .008, 1.96]),
    e.add(`column`, `#895053`, [0, .015, 0], [2.36, .008, 1.84]);
    let t = -3.92;
    e.add(`block`, `#4d292b`, [t, .8, -5.42], [2.69, 1.56, .18]),
    e.add(`block`, `#794a41`, [t, 2.15, -5.62], [2.9, .89, 1.24]);
    for (let n of [-1, 1])
        e.add(`block`, `#936056`, [t + n * 1.2, .85, -5.07], [.53, 1.7, 1.1]);
    e.add(`block`, `#ad7c60`, [t, 1.78, -5.05], [3, .26, 1.33]),
    e.add(`block`, `#5b3531`, [t, .11, -4.91], [3.13, .22, 1.5]);
    for (let n = 0; n < 7; n++) {
        let r = (n - 3) * .16;
        e.add(`hill`, n % 2 ? it : rt, [t + r, .4 + n % 3 * .07, -5.1], [.14, .36 + n % 3 * .07, .13], [0, 0, r * .75])
    }
    e.add(`hill`, `#544034`, [t, .27, -4.95], [.67, .13, .26]);
    for (let t = 0; t < 10; t++)
        e.add(`hill`, `#365249`, [-5.14 + t * .26, 1.68 - Math.sin(t * Math.PI / 9) * .13, -4.33], [.24, .11, .12]);
    let n = 3.91;
    e.add(`block`, `#cd9472`, [n, 3.08, -7.45], [3.04, 3.53, .19]),
    e.add(`block`, {
        color: `#31506a`,
        glow: !0
    }, [n, 3.08, -7.33], [2.83, 3.32, .045]);
    for (let t = -1; t <= 1; t++)
        e.add(`block`, `#ab7f66`, [n + t * .94, 3.08, -7.28], [.072, 3.36, .07]);
    for (let t of [2.6, 3.68])
        e.add(`block`, `#ab7f66`, [n, t, -7.27], [2.91, .074, .079]);
    ct(e, 1.95, -.71, .56, `#3e6353`),
    ct(e, 2.38, -1.04, .42, `#99545d`),
    ct(e, -2.15, -1.52, .49, `#a66a53`)
}
function ut(e) {
    let t = `#244c50`;
    for (let t = -8; t <= 8; t++)
        for (let n = -3; n <= 5; n++)
            e.add(`block`, (t + n) % 2 ? `#768481` : `#c4b4a2`, [t * 1.25, -.075, n * -1.25], [1.219, .15, 1.219]);
    for (let n = -6; n <= 6; n++) {
        let r = n * 1.53;
        e.add(`block`, t, [r, 2.8, -6], [.11, 5.6, .1]),
        n < 6 && (e.add(`block`, `#718a86`, [r + .765, .36, -6.05], [1.43, .72, .16]),
        e.add(`block`, `#abc0a9`, [r + .765, .72, -5.98], [1.52, .105, .22]))
    }
    for (let n of [1.07, 3.52, 5.56])
        e.add(`block`, t, [0, n, -5.98], [18.46, .077, .13]);
    for (let n of [-5.8, -2.7, .44])
        for (let r of [-1, 1])
            e.rod(t, [r * 6.4, .05, n], [r * 6.4, 4.25, n], .07),
            e.rod(t, [r * 6.4, 4.25, n], [r * 5.47, 5.52, n], .064),
            e.rod(t, [r * 5.47, 5.52, n], [r * 3.7, 6.57, n], .064),
            e.rod(t, [r * 3.7, 6.57, n], [0, 7.36, n], .064);
    for (let t of [-1, 1]) {
        let n = t * 2.54;
        e.add(`column`, `#a27b64`, [n, .34, -2.44], [.43, .65, .43]),
        e.add(`hill`, `#416c61`, [n, .78, -2.44], [.62, .66, .58]),
        e.add(`hill`, `#709681`, [n, 1.3, -2.44], [.43, .49, .39]),
        at(e, t * 4, -4.92, .04, .8)
    }
}
function dt(e, t, n, r) {
    let i = `#8d8294`;
    for (let a of [-1, 1])
        e.add(`block`, i, [t + a * r, r * .69, n], [.26 * r, 1.38 * r, .4 * r]),
        e.add(`block`, `#d1c6d3`, [t + a * r, .15 * r, n], [.39 * r, .27 * r, .54 * r]);
    for (let a = 0; a <= 12; a++) {
        let o = a / 12 * Math.PI
          , s = t + Math.cos(o) * r
          , c = (.99 * Math.sin(o) + 1.35) * r;
        e.add(`block`, a % 2 ? i : `#a89aad`, [s, c, n], [.29 * r, .3 * r, .38 * r], [0, 0, o]),
        e.add(`stone`, `#e3dce6`, [s, c + .18 * r, n - .03], [.18 * r, .063 * r, .21 * r])
    }
}
function ft(e) {
    let t = 3.94
      , n = -11.1;
    e.add(`column`, `#504868`, [t, 1.13, n], [1.13, 2.26, 1.13]),
    e.add(`hill`, `#665779`, [t, 2.27, n], [1.22, 1, 1.17]),
    e.add(`column`, `#b2a5bc`, [t, 2.25, n], [1.27, .11, 1.27]),
    e.add(`block`, rt, [3.78, 1.19, -9.969999999999999], [.26, .7, .08]),
    e.rod(`#a98b89`, [3.75, 3.02, -10.28], [3.64, 3.81, -10.86], .066)
}
function pt(e, t, n, r) {
    for (let n = -5; n <= 5; n++) {
        let i = 5.5 * n;
        e.add(`hill`, n % 2 ? t.fog : t.floor, [i, -.65, -17.5 - r() * 7], [5.4, 2.2 + r() * 1.84, 4.9], [0, 0, (r() - .5) * .31])
    }
    let i = n ? 43 : 23;
    for (let t = 0; t < i; t++) {
        let i = (r() - .5) * 38
          , a = -6 - r() * 21;
        a > -11 && Math.abs(i) < 2.7 || nt(e, i, a, .95 + r() * (n ? 4.4 : 2.1), t)
    }
    for (let t = 0; t < 14; t++) {
        let t = (r() - .5) * 30
          , n = -4 - r() * 14;
        e.add(`stone`, `#919eaa`, [t, .1, n], [.33 + r() * .38, .24, .44], [0, r() * 2, .12]),
        e.add(`hill`, `#cedbdf`, [t, .28, n], [.37, .105, .44])
    }
}
function mt(e, t=!1, n=150) {
    let r = new Float32Array(n * 3);
    for (let i = 0; i < n; i++)
        r[i * 3] = (e() - .5) * (t ? 35 : 88),
        r[i * 3 + 1] = t ? e() * 12 : 4.8 + e() * 30,
        r[i * 3 + 2] = t ? 3 - e() * 19 : -36 - e() * 12;
    let i = new S;
    i.setAttribute(`position`, new D(r,3));
    let a = P(24, 24, e => {
        let t = e.createRadialGradient(12, 12, 0, 12, 12, 12);
        t.addColorStop(0, `#fff`),
        t.addColorStop(.31, `rgba(255,255,255,.58)`),
        t.addColorStop(1, `rgba(255,255,255,0)`),
        e.fillStyle = t,
        e.fillRect(0, 0, 24, 24)
    }
    );
    return new Ce(i,new we({
        size: t ? .105 : .225,
        map: a,
        color: t ? `#e4f6ff` : `#fff1d9`,
        opacity: t ? .76 : .82,
        transparent: !0,
        depthWrite: !1,
        fog: !1
    }))
}
function ht() {
    let e = new ie;
    for (let t = 0; t < 3; t++) {
        let n = new S
          , r = []
          , i = []
          , a = []
          , o = new w(t === 1 ? `#b191f5` : `#64ecc0`);
        for (let e = 0; e <= 72; e++) {
            let n = e / 72
              , s = (n - .5) * 46
              , c = Math.sin(s * .16 + t * 1.39);
            for (let l = 0; l <= 8; l++) {
                let u = l / 8;
                r.push(s, 8.3 + t * 1.61 + c * 1.7 + u * (4.5 + c * 1.3), -28 - t * 2.31 + Math.cos(s * .22) * 2);
                let d = Math.sin(Math.PI * n) * Math.sin(Math.PI * u) ** 1.6 * (1 - u * .46) * .38;
                i.push(o.r, o.g, o.b, d);
                let f = e * 9 + l;
                l < 8 && e < 72 && a.push(f, f + 1, f + 9, f + 1, f + 10, f + 9)
            }
        }
        n.setAttribute(`position`, new D(r,3)),
        n.setAttribute(`color`, new D(i,4)),
        n.setIndex(a),
        e.add(new j(n,new pe({
            side: 2,
            vertexColors: !0,
            transparent: !0,
            depthWrite: !1,
            fog: !1,
            blending: 2,
            toneMapped: !1
        })))
    }
    return e
}
var gt = {
    hearth: `fireplace`,
    "candle-loft": `fireplace`,
    glasshouse: `glasshouse`,
    "pine-woods": `snowforest`,
    "village-lane": `village`,
    "aurora-valley": `aurora`
};
function _t(e, t, r, i, a=!1) {
    let o = gt[e] ?? e
      , s = et[o] ?? et.classic
      , c = u(e)?.indoor ?? n(o)
      , l = new ie
      , d = i ? $e(i, e, c, r !== !1) : null
      , f = new w(c ? `#ffdcad` : s.key).lerp(new w(`#fff3e8`), .65)
      , p = new T(f,c ? 2.35 : 2.2);
    p.position.set(e === `hearth` ? 4.1 : -4.2, 7, 4.8);
    let m = new T(c ? `#a8cbf4` : s.cold,1.08);
    m.position.set(e === `hearth` ? -4.8 : 4.8, 5.5, -3.8);
    let h = new T(`#fff7ee`,1);
    h.position.set(e === `hearth` ? -2.4 : 2.4, 2.8, 7.5);
    let g = new Se(`#ffa25d`,!t && e === `hearth` ? 15 : 0,11,2);
    g.position.set(d ? 4.5 : -3.5, 1.07, -4.3);
    let _ = new w(c ? `#605139` : s.bounce).lerp(new w(`#bcb6ad`), .66);
    l.add(new ae(c ? `#fff3e6` : s.cold,_,.96), p, m, h, g),
    d && (l.add(d.group, p.target),
    p.target.position.y = 1.95,
    p.castShadow = !0,
    p.shadow.mapSize.setScalar(a ? 512 : 1024),
    Object.assign(p.shadow.camera, {
        left: -4.4,
        right: 4.4,
        top: 4.6,
        bottom: -4.6,
        near: 1,
        far: 18
    }),
    p.shadow.camera.updateProjectionMatrix(),
    p.shadow.normalBias = .021,
    p.shadow.bias = -4e-4,
    p.shadow.radius = 3);
    let v = Be([...o].reduce( (e, t) => e * 37 + t.charCodeAt(0), 81))
      , y = new Ge;
    if (!t && !d) {
        if (o === `fireplace`)
            lt(y);
        else {
            let e = tt(s);
            o === `glasshouse` && (e.position.y = -.13),
            l.add(e),
            pt(y, s, o === `snowforest` || o === `glasshouse`, v)
        }
        if (o === `classic` && ot(y),
        o === `snowforest` && (nt(y, -3.4, -3.8, 4, 1),
        nt(y, 3.8, -5.4, 4.85, 0),
        at(y, -2.25, -1.3, .05, .85),
        at(y, 2.53, -2.1, .04, .65)),
        o === `village` && (st(y, -3.3, -7.4, 1.1, 1),
        st(y, 3.37, -8.8, 1.26, -1),
        st(y, 6.5, -12, 1.33, 1),
        st(y, -6.4, -12.3, .91, -1),
        at(y, 2.26, -3.68, .08)),
        o === `aurora` && (l.add(ht(), mt(v)),
        y.add(`column`, {
            color: `#779eb1`,
            roughness: .36
        }, [0, .02, -7.8], [6.9, .031, 4.72])),
        o === `starlight` && (l.add(mt(v)),
        ft(y),
        at(y, -3.16, -3.7, .04, .81),
        y.add(`hill`, {
            color: `#ffdfae`,
            glow: !0
        }, [-7.7, 9.1, -29], [.83, .83, .81])),
        o === `glasshouse` && ut(y),
        o === `winter-garden`) {
            dt(y, -3.11, -6.2, 1.28),
            dt(y, 2.94, -6.8, 1.48);
            for (let e of [-1, 1]) {
                for (let t = 0; t < 6; t++) {
                    let n = e * (2.21 + .48 * t);
                    y.add(`hill`, `#61766f`, [n, .34, -3.7 - t * .53], [.41, .52, .48]),
                    y.add(`hill`, `#c8c2c8`, [n, .65, -3.73 - t * .53], [.33, .24, .43])
                }
                at(y, e * 2.33, -2.82, .17, .69)
            }
        }
        y.finish(l)
    }
    let b = !d && (r ?? (!t || !c)) ? mt(v, !0, c ? 140 : 48) : null;
    b && (!t && o === `fireplace` ? (b.scale.set(.077, .268, 1e-4),
    b.position.set(3.91, 1.47, -7.303),
    b.material.size = .066) : !t && c && (b.position.z = -10),
    l.add(b));
    let x = t || d ? null : P(32, 192, e => {
        let t = e.createLinearGradient(0, 0, 0, 192);
        t.addColorStop(0, s.sky[0]),
        t.addColorStop(.46, s.sky[1]),
        t.addColorStop(.74, s.sky[2]),
        t.addColorStop(1, s.fog),
        e.fillStyle = t,
        e.fillRect(0, 0, 32, 192)
    }
    );
    return {
        group: l,
        sky: x,
        room: d,
        fog: t || d ? null : new re(s.fog,c ? 19 : 18,53),
        flakes: b,
        dispose() {
            d?.dispose(),
            d && p.shadow.dispose(),
            x?.dispose()
        }
    }
}
var vt = 16
  , yt = .0175
  , bt = 17.5 * yt
  , xt = 56
  , St = typeof Intl.Segmenter == `function` ? new Intl.Segmenter(void 0,{
    granularity: `grapheme`
}) : void 0
  , Ct = [new N, new N(-.42,0,0), new N(.42,0,0), new N(0,-.35,0), new N(0,.35,0)]
  , wt = [{
    fill: `rgba(11, 20, 18, 0.50)`,
    border: `rgba(255, 241, 217, 0.14)`,
    line: .75,
    text: `rgba(255, 244, 224, 0.88)`
}, {
    fill: `rgba(18, 32, 26, 0.82)`,
    border: `rgba(236, 193, 109, 0.88)`,
    line: .9,
    text: `#fff5de`
}];
function Tt(e, t, n) {
    let r = document.createElement(`canvas`);
    r.dir = `auto`,
    r.textContent = e;
    let i = r.getContext(`2d`);
    if (!i)
        throw Error(`Could not draw the wish name`);
    let a = `500 10.5px ${t}`;
    i.font = a;
    let o = e;
    if (i.measureText(o).width > xt) {
        let t = St ? Array.from(St.segment(e), e => e.segment) : Array.from(e);
        do
            t.pop(),
            o = t.join(``) + `…`;
        while (t.length && i.measureText(o).width > xt)
    }
    let s = Math.ceil(i.measureText(o).width) + 10
      , c = Math.max(2, Math.min(3, Math.ceil(window.devicePixelRatio || 1)));
    r.width = s * c,
    r.height = vt * c * 2,
    i.scale(c, c),
    i.font = a,
    i.textAlign = `center`,
    i.textBaseline = `middle`;
    for (let[e,t] of wt.entries()) {
        let n = e * vt;
        i.shadowColor = `transparent`,
        i.shadowBlur = 0,
        i.shadowOffsetY = 0,
        i.beginPath(),
        i.roundRect ? i.roundRect(.75, n + .75, s - 1.5, 14.5, 6) : i.rect(.75, n + .75, s - 1.5, 14.5),
        i.fillStyle = t.fill,
        i.fill(),
        i.strokeStyle = t.border,
        i.lineWidth = t.line,
        i.stroke(),
        i.shadowColor = `rgba(0, 0, 0, 0.45)`,
        i.shadowBlur = 1.5,
        i.shadowOffsetY = .5,
        i.fillStyle = t.text,
        i.fillText(o, s / 2, n + vt / 2 + .4)
    }
    let l = new C(r);
    l.colorSpace = Oe,
    l.generateMipmaps = !1,
    l.minFilter = de,
    l.repeat.y = .5,
    l.offset.y = n ? 0 : .5;
    let u = new j(new xe(1,1),new pe({
        map: l,
        transparent: !0,
        alphaTest: .09,
        depthTest: !0,
        depthWrite: !0,
        toneMapped: !1,
        fog: !1
    }))
      , d = vt * c;
    return u.raycast = L(r.width, d, i.getImageData(0, 0, r.width, d).data),
    {
        mesh: u,
        fit(e, t) {
            u.scale.set(s * e, vt * e, 1),
            u.position.y = t - 9.5 * e
        },
        highlight(e) {
            let t = e ? 0 : .5;
            return l.offset.y !== t && (l.offset.y = t,
            !0)
        },
        dispose() {
            l.dispose(),
            u.material.dispose(),
            u.geometry.dispose()
        }
    }
}
var Et = `
  uniform float extent;
  varying vec2 artUV;
  void main() {
    artUV = (vec2(uv.x, 1.0 - uv.y) - 0.5) * extent + 0.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
  , Dt = `
  uniform sampler2D artwork;
  uniform float seconds, motion, phase, tier, legacy;
  uniform vec3 tint;
  uniform vec4 glints[6], motes[6];
  varying vec2 artUV;
  const float TAU = 6.2831853;

  float ink(vec2 p) {
    if (any(lessThan(p, vec2(0.0))) || any(greaterThan(p, vec2(1.0)))) return 0.0;
    return texture2D(artwork, vec2(p.x, 1.0 - p.y)).a;
  }
  void over(inout vec4 layer, vec3 rgb, float opacity) {
    float a = clamp(opacity, 0.0, 1.0);
    layer = vec4(mix(layer.rgb, rgb, a), a + layer.a * (1.0 - a));
  }
  float star(vec2 p, float size, float pixel) {
    vec2 q = abs(p) / size;
    float crossWidth = clamp(pixel / size, 0.055, 0.16);
    float crossLight = (1.0 - smoothstep(0.0, crossWidth, min(q.x, q.y))) * (1.0 - smoothstep(0.0, 0.5, max(q.x, q.y)));
    return max(crossLight, 1.0 - smoothstep(0.035, 0.19, length(q)));
  }

  void main() {
    vec2 p = artUV, v = p - 0.5;
    float mask = ink(p), outside = 1.0 - mask;
    float t = seconds + phase;
    float radius = length(v);
    float pixel = clamp(max(fwidth(p.x), fwidth(p.y)), 0.004, 0.045);
    float breath = 0.91 + motion * 0.09 * sin(TAU * t / (legacy > 0.5 ? 2.8 : 5.6));
    vec4 layer = vec4(0.0);

    float reach = legacy > 0.5 ? (tier >= 4.0 ? 1.0 : 0.82) : 0.55;
    float aura = 1.0 - smoothstep(0.08, reach, radius);
    over(layer, tint, outside * aura * aura * breath * (legacy > 0.5 ? 0.83 : 0.57));
    if (legacy > 0.5 && tier >= 3.0) {
      float azimuth = atan(v.y, v.x);
      float rays = pow(max(0.0, cos(12.0 * (azimuth - motion * t * TAU / 16.0))), 8.0);
      if (tier >= 4.0) rays += 0.5 * pow(max(0.0, cos(12.0 * (azimuth + motion * t * TAU / 24.0))), 8.0);
      over(layer, tint, outside * rays * (1.0 - smoothstep(0.18, reach, radius)) * 0.65);
    }
    if (legacy < 0.5 && tier >= 4.0) {
      vec2 rimUV = v / (tier >= 5.0 ? 1.075 : 1.055) + 0.5;
      float blur = max(0.012, pixel * 0.6);
      float edge = (ink(rimUV + vec2(blur,0.0)) + ink(rimUV - vec2(blur,0.0)) +
                    ink(rimUV + vec2(0.0,blur)) + ink(rimUV - vec2(0.0,blur))) * 0.25;
      over(layer, tint, outside * edge * breath * 0.94);
    }
    if (legacy < 0.5 && motion > 0.5) {
      float period = tier >= 5.0 ? 4.6 : tier >= 4.0 ? 5.6 : 7.0;
      float sweep = fract((t + 0.52) / period) / 0.34;
      float x = p.x + 0.32 * v.y - mix(-0.42, 1.42, smoothstep(0.0, 1.0, sweep));
      float band = 1.0 - smoothstep(0.012, tier >= 5.0 ? 0.29 : 0.18, abs(x));
      vec3 sheen = mix(tint, vec3(1.0), 0.53);
      if (tier >= 5.0) {
        sheen = mix(vec3(1.0,0.29,0.49), vec3(0.23,0.82,1.0), smoothstep(-0.16,0.16,x));
        sheen = mix(sheen, vec3(1.0,0.93,0.75), 1.0 - smoothstep(0.01,0.12,abs(x)));
      }
      over(layer, sheen, mask * band * 0.79);
      for (int i = 0; i < 6; i++) {
        vec4 spot = motes[i];
        if (spot.z <= 0.0) continue;
        float rise = fract((t - spot.w) / 7.0);
        vec2 delta = p - (spot.xy - vec2(0.0, 7.0 * spot.z * rise));
        float dust = 1.0 - smoothstep(spot.z * 0.16, spot.z * 0.56 + pixel * 0.32, length(delta));
        over(layer, vec3(1.0,0.79,0.42), dust * sin(3.14159 * rise));
      }
      if (tier >= 5.0) {
        float orbit = TAU * t / 6.4;
        vec2 d = v - vec2(cos(orbit) * 0.44, sin(orbit) * 0.40);
        over(layer, vec3(1.0,0.76,0.42), 0.75 * (1.0 - smoothstep(0.009,0.075,length(d))));
        over(layer, vec3(1.0,0.97,0.87), 1.0 - smoothstep(0.009,0.028 + pixel * 0.25,length(d)));
      }
    }
    if (motion > 0.5 || legacy > 0.5) {
      for (int i = 0; i < 6; i++) {
        vec4 s = glints[i];
        if (s.z <= 0.0) continue;
        float period = legacy > 0.5 ? 2.6 : tier == 3.0 ? 3.6 : 5.2;
        float pulse = motion > 0.5 ? pow(0.5 + 0.5 * cos(TAU * (t - s.w) / period), 3.0) : 0.78;
        vec2 d = p - s.xy;
        if (legacy > 0.5) {
          float a = 0.78 + pulse * 0.4;
          d = mat2(cos(a), -sin(a), sin(a), cos(a)) * d;
        }
        over(layer, mix(tint, vec3(1.0), 0.68), pulse * star(d, s.z * (0.55 + pulse * 0.52), pixel));
      }
    }
    if (layer.a < 0.004) discard;
    gl_FragColor = vec4(layer.rgb / layer.a, layer.a);
    #include <colorspace_fragment>
  }
`;
function Ot(e, t=!1) {
    return Array.from({
        length: 6
    }, (n, r) => {
        let i = e[r];
        if (!i)
            return new Ie(0,0,0,0);
        let[a,o,s,c] = i
          , l = t ? s / 2 : 0;
        return new Ie((a + l) / 100,(o + l) / 100,s / 100,c)
    }
    )
}
var kt = [``, `#e3d8ff`, `#ffcf76`, `#ff95b1`, `#ffd372`]
  , At = [``, ``, ``, `#e1eeff`, `#ffd377`, `#ffc5a1`]
  , jt = class {
    time = {
        value: 0
    };
    motion = {
        value: 1
    };
    quad = new xe(1,1);
    materials = [];
    create(e, t, n, r) {
        let {legacy: i} = e
          , a = Math.min(e.tier, 5)
          , o = i ? 2.16 : 1.14
          , s = new Ae({
            vertexShader: Et,
            fragmentShader: Dt,
            transparent: !0,
            depthWrite: !1,
            toneMapped: !1,
            uniforms: {
                artwork: {
                    value: n.map
                },
                seconds: this.time,
                motion: this.motion,
                phase: {
                    value: t * .89
                },
                extent: {
                    value: o
                },
                tier: {
                    value: a
                },
                legacy: {
                    value: +!!i
                },
                tint: {
                    value: new w((i ? kt : At)[a])
                },
                glints: {
                    value: Ot(i ? m.slice(0, g[a]) : _[a] ?? [], i)
                },
                motes: {
                    value: Ot(i ? [] : h[a] ?? [])
                }
            }
        });
        this.materials.push(s);
        let c = new j(this.quad,s);
        return c.position.set(r.position.x + n.x, r.position.y + n.y, .002),
        c.scale.set(n.width * o, n.height * o, 1),
        c.renderOrder = 1,
        c
    }
    clear() {
        for (let e of this.materials)
            e.dispose();
        this.materials.length = 0
    }
    dispose() {
        this.clear(),
        this.quad.dispose()
    }
}
  , Mt = {
    forest: [[`#153f2b`, `#5f934a`]],
    mint: [[`#37694e`, `#a4d2a0`]],
    ice: [[`#18516c`, `#83cde6`]],
    rose: [[`#90374f`, `#fa9fa9`]],
    lavender: [[`#583d73`, `#c6a3df`]],
    midnight: [[`#102747`, `#5279ae`]],
    snow: [[`#91859a`, `#fff4e7`]],
    rainbow: [[`#573575`, `#be8ddf`], [`#294e80`, `#77ace2`], [`#396c48`, `#a4d189`], [`#ab792a`, `#ffcf64`], [`#a9502c`, `#fd9454`], [`#8e3241`, `#ef7377`]]
}
  , z = 4.62
  , Nt = 1.85
  , Pt = .44
  , B = Math.PI * 2
  , Ft = 6
  , It = {
    forest: {
        shape: `classic`,
        bands: [[`#0b3823`, `#31985a`]],
        shadowFloor: .42,
        tipLift: .28,
        tipTint: `#a8f7cb`,
        glintA: `#fff3cc`,
        glintB: `#beffe8`,
        spiralCore: `#fff8de`,
        spiralGold: `#ffcf62`,
        spiralAmber: `#e39129`,
        coreTint: .74
    },
    mint: {
        shape: `classic`,
        bands: [[`#1e563f`, `#84d4a2`]],
        shadowFloor: .46,
        tipLift: .24,
        tipTint: `#d8ffea`,
        glintA: `#fff6d8`,
        glintB: `#c8fff2`,
        spiralCore: `#fff9e4`,
        spiralGold: `#ffd46e`,
        spiralAmber: `#e49630`,
        coreTint: .76
    },
    ice: {
        shape: `classic`,
        bands: [[`#104161`, `#64c4e6`]],
        shadowFloor: .44,
        tipLift: .28,
        tipTint: `#dff8ff`,
        glintA: `#f2fdff`,
        glintB: `#ffe6ad`,
        spiralCore: `#fff9e8`,
        spiralGold: `#ffd87d`,
        spiralAmber: `#e39e46`,
        coreTint: .76
    },
    rose: {
        shape: `classic`,
        bands: [[`#631f3a`, `#f28aa0`]],
        shadowFloor: .46,
        tipLift: .24,
        tipTint: `#ffe2ea`,
        glintA: `#fff4e0`,
        glintB: `#ffd2e4`,
        spiralCore: `#fff8eb`,
        spiralGold: `#ffd074`,
        spiralAmber: `#e89542`,
        coreTint: .78
    },
    lavender: {
        shape: `classic`,
        bands: [[`#392259`, `#b68ede`]],
        shadowFloor: .46,
        tipLift: .26,
        tipTint: `#f2e2ff`,
        glintA: `#fff5dd`,
        glintB: `#e5d2ff`,
        spiralCore: `#fff8e8`,
        spiralGold: `#ffd270`,
        spiralAmber: `#e09438`,
        coreTint: .76
    },
    midnight: {
        shape: `classic`,
        bands: [[`#0c2045`, `#4b7dc6`]],
        shadowFloor: .42,
        tipLift: .3,
        tipTint: `#b8dcff`,
        glintA: `#ffefbd`,
        glintB: `#b5dcff`,
        spiralCore: `#fff8dc`,
        spiralGold: `#ffca58`,
        spiralAmber: `#e08b26`,
        coreTint: .72
    },
    snow: {
        shape: `classic`,
        bands: [[`#747f96`, `#f6f2ec`]],
        shadowFloor: .56,
        tipLift: .18,
        tipTint: `#ffffff`,
        glintA: `#fff3c8`,
        glintB: `#d8eeff`,
        spiralCore: `#fff8e0`,
        spiralGold: `#ffce64`,
        spiralAmber: `#e2912e`,
        coreTint: .84
    },
    rainbow: {
        shape: `classic`,
        bands: Mt.rainbow,
        shadowFloor: .48,
        tipLift: .22,
        tipTint: `#fff9e8`,
        glintA: `#fff6d8`,
        glintB: `#dff6ff`,
        spiralCore: `#fff8e2`,
        spiralGold: `#ffce62`,
        spiralAmber: `#e28f2a`,
        coreTint: .76
    },
    sakura: {
        shape: `blossom`,
        bands: [[`#842848`, `#ffbacd`]],
        shadowFloor: .48,
        tipLift: .28,
        tipTint: `#fff4f7`,
        glintA: `#fff6e6`,
        glintB: `#ffc8dc`,
        spiralCore: `#fff5f7`,
        spiralGold: `#ffb8cc`,
        spiralAmber: `#f488a4`,
        coreTint: .74
    },
    candy: {
        shape: `candy`,
        swirlMode: 1,
        bands: [[`#b81228`, `#ff3b54`], [`#b81228`, `#ff4d64`], [`#ded4c8`, `#fffcf7`], [`#ded4c8`, `#fffcf7`], [`#d46a82`, `#ffb0c4`], [`#ded4c8`, `#fffcf7`]],
        shadowFloor: .68,
        tipLift: .18,
        tipTint: `#ffffff`,
        glintA: `#fff8e6`,
        glintB: `#ffd1dc`,
        spiralCore: `#fffaf0`,
        spiralGold: `#ffd278`,
        spiralAmber: `#ee8868`,
        coreTint: .82
    },
    gold: {
        shape: `cone`,
        bands: [[`#8c5212`, `#f6cb64`]],
        shadowFloor: .54,
        tipLift: .34,
        tipTint: `#fff7d2`,
        glintA: `#fffbe6`,
        glintB: `#ffe082`,
        spiralCore: `#fffdf0`,
        spiralGold: `#ffd86e`,
        spiralAmber: `#e59624`,
        coreTint: .72
    },
    velvet: {
        shape: `cone`,
        bands: [[`#520c1f`, `#c92b48`]],
        shadowFloor: .48,
        tipLift: .26,
        tipTint: `#ff9cb2`,
        glintA: `#fff2ce`,
        glintB: `#ffc985`,
        spiralCore: `#fff9e2`,
        spiralGold: `#ffd06a`,
        spiralAmber: `#de8a2c`,
        coreTint: .68
    },
    aurora: {
        shape: `whirl`,
        swirlMode: 2,
        bands: [[`#0c3b44`, `#47dfa4`], [`#22245e`, `#8776e8`], [`#0e4858`, `#5be6d4`], [`#2d2266`, `#a48cf5`], [`#104f4f`, `#6ef2b8`], [`#1b3168`, `#7ec4f8`]],
        shadowFloor: .44,
        tipLift: .34,
        tipTint: `#c8fff4`,
        glintA: `#d8fff8`,
        glintB: `#e6d4ff`,
        spiralCore: `#f2fffc`,
        spiralGold: `#9cf2e6`,
        spiralAmber: `#9888f0`,
        coreTint: .72
    },
    nordic: {
        shape: `whirl`,
        bands: [[`#113850`, `#76c4de`]],
        shadowFloor: .44,
        tipLift: .32,
        tipTint: `#e6f9ff`,
        glintA: `#f2fcff`,
        glintB: `#ffe9b8`,
        spiralCore: `#f8fdff`,
        spiralGold: `#bce6ff`,
        spiralAmber: `#7ab8e6`,
        coreTint: .76
    },
    shortcake: {
        shape: `cloud`,
        bands: [[`#a17a65`, `#fff1de`]],
        shadowFloor: .68,
        tipLift: .18,
        tipTint: `#ffffff`,
        glintA: `#fff7dc`,
        glintB: `#ffe2be`,
        spiralCore: `#fffaf0`,
        spiralGold: `#ffd57a`,
        spiralAmber: `#e39b42`,
        coreTint: .84
    },
    retro: {
        shape: `cloud`,
        bands: [[`#134832`, `#42a264`]],
        shadowFloor: .56,
        tipLift: .24,
        tipTint: `#a8f2be`,
        glintA: `#fff3c8`,
        glintB: `#ffd278`,
        spiralCore: `#fff8de`,
        spiralGold: `#ffcf62`,
        spiralAmber: `#e39129`,
        coreTint: .78
    }
};
function Lt(e) {
    return (It[e] ?? It.forest).shape
}
function Rt(e) {
    let t = It[e] ?? It.forest
      , n = []
      , r = [];
    for (let e = 0; e < Ft; e++) {
        let i = t.bands[Math.min(e, t.bands.length - 1)];
        n.push(new w(i[0])),
        r.push(new w(i[1]))
    }
    return {
        inner: n,
        outer: r,
        count: t.bands.length,
        theme: t
    }
}
function V(e) {
    return (e() + e() + e() - 1.5) / 1.5
}
function zt(e, t) {
    let n = A.clamp((t - Pt) / 4.18, 0, 1);
    switch (e) {
    case `cone`:
        return 1.84 * (1 - n * .988) ** .92;
    case `whirl`:
        return 1.88 * (1 - n * .992) ** .78 * (1 + .06 * Math.sin(n * Math.PI * 1.1));
    case `cloud`:
        {
            let e = 1.92 * (1 - n * .94) ** .62
              , t = .86 + .22 * Math.sin(Math.min(1, n * 4.2) * Math.PI * 4 - Math.PI * .35) ** 2;
            return e * A.lerp(t, 1, n ** 3)
        }
    case `blossom`:
        return 1.88 * (1 - n * .955) ** .64 * (1 + .06 * Math.sin(n * Math.PI));
    case `candy`:
        return 1.86 * (1 - n * .97) ** .76 * (1 + .08 * (1 - n * 5 % 1) ** 1.3 * (1 - n * .45));
    default:
        return 1.92 * (1 - n * .955) ** .64 * (1 + .14 * (1 - n * 5 % 1) ** 1.45 * (1 - n * .38))
    }
}
function Bt(e) {
    let t = new S;
    return t.setAttribute(`position`, new D(e.positions,3)),
    t.setAttribute(`aMeta`, new D(e.meta,4)),
    t.setAttribute(`aNormal`, new D(e.normals,3)),
    t
}
var Vt = `
  uniform float uTime;
  uniform float uProjScale;
  uniform float uMotion;
  uniform float uBandCount;
  uniform float uSwirlMode;
  uniform float uShadowFloor;
  uniform float uTipLift;
  uniform vec3 uTipTint;
  uniform vec3 uInner[${Ft}];
  uniform vec3 uOuter[${Ft}];

  attribute vec4 aMeta;   // x: shade (0..1), y: crown level (0..1), z: world size, w: seed (0..1)
  attribute vec3 aNormal; // approximate local foliage shading normal

  varying vec3 vColor;
  varying float vSparkle;

  const float TAU = 6.2831853;

  void sampleBand(float u, out vec3 innerCol, out vec3 outerCol) {
    float last = max(0.0, uBandCount - 1.0);
    float scaled = clamp(u, 0.0, 1.0) * last;
    int lo = int(floor(scaled));
    int hi = min(int(last), lo + 1);
    float f = smoothstep(0.08, 0.92, scaled - float(lo));
    vec3 iLo = uInner[0], iHi = uInner[0], oLo = uOuter[0], oHi = uOuter[0];
    for (int i = 0; i < ${Ft}; i++) {
      if (i == lo) { iLo = uInner[i]; oLo = uOuter[i]; }
      if (i == hi) { iHi = uInner[i]; oHi = uOuter[i]; }
    }
    innerCol = mix(iLo, iHi, f);
    outerCol = mix(oLo, oHi, f);
  }

  void resolveColors(vec3 pos, float level, out vec3 innerCol, out vec3 outerCol) {
    if (uSwirlMode > 1.5) {
      // Aurora iridescent ribbon wave: shifts smoothly across teal, emerald, cyan, and violet.
      float angle = atan(pos.x, pos.z) / TAU;
      float wave = fract(level * 1.35 + angle * 1.2 + 0.12 * sin(level * 9.0 + uTime * 0.45 * uMotion));
      sampleBand(wave, innerCol, outerCol);
    } else if (uSwirlMode > 0.5) {
      // Candy-cane crisp helical stripes wrapping 3 strands around the tree.
      float angle = atan(pos.x, pos.z) / TAU;
      float stripe = fract(angle * 3.0 + level * 2.15);
      sampleBand(stripe, innerCol, outerCol);
    } else {
      sampleBand(level, innerCol, outerCol);
    }
  }
`
  , Ht = `
  ${Vt}

  void main() {
    float shade = aMeta.x;
    float level = aMeta.y;
    float size = aMeta.z;
    float seed = aMeta.w;

    vec3 pos = position;
    float tipFlex = smoothstep(0.42, 1.0, shade) * uMotion;
    pos.x += sin(uTime * 1.35 + pos.y * 2.2 + seed * 6.2831) * 0.008 * tipFlex;
    pos.z += cos(uTime * 1.15 + pos.y * 1.9 + seed * 6.2831) * 0.008 * tipFlex;
    pos.y += sin(uTime * 1.7 + seed * 12.566) * 0.004 * tipFlex;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;

    float px = size * uProjScale / max(0.6, -mvPosition.z);
    gl_PointSize = clamp(px, 1.35, 7.2);

    vec3 innerCol, outerCol;
    resolveColors(pos, level, innerCol, outerCol);

    vec3 deepShadow = innerCol * uShadowFloor;
    vec3 richBody = mix(innerCol, outerCol, smoothstep(0.24, 0.88, shade));
    vec3 baseCol = mix(deepShadow, richBody, smoothstep(0.02, 0.46, shade));

    vec3 worldN = normalize(mat3(modelMatrix) * aNormal);
    vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
    float keyLight = max(0.0, dot(worldN, normalize(vec3(-0.34, 0.80, 0.49))));
    float fillLight = max(0.0, dot(worldN, normalize(vec3(0.42, 0.30, 0.85))));
    float rim = pow(max(0.0001, 1.0 - abs(dot(worldN, viewDir))), 2.3) * smoothstep(0.38, 0.98, shade);

    float lightGain = 0.68 + keyLight * 0.42 + fillLight * 0.14;
    vec3 tipHighlight = mix(outerCol, uTipTint, 0.50);
    float tipGlow = smoothstep(0.72, 1.0, shade);
    vec3 lit = baseCol * lightGain + tipHighlight * (rim * uTipLift + tipGlow * 0.16);

    lit *= 0.85 + 0.30 * fract(seed * 19.73);
    float twinkle = pow(max(0.0001, 0.5 + 0.5 * sin(uTime * (2.0 + seed * 3.1) + seed * 62.83)), 9.0);
    float glintGate = smoothstep(0.79, 0.985, fract(seed * 47.3)) * smoothstep(0.48, 0.95, shade);
    vSparkle = twinkle * glintGate * (0.42 + 0.58 * uMotion);
    vColor = lit;
  }
`
  , Ut = `
  varying vec3 vColor;
  varying float vSparkle;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.46) discard;

    float core = smoothstep(0.46, 0.06, r);
    vec3 col = vColor * (0.78 + 0.30 * core);
    col += vec3(0.96, 1.0, 0.93) * vSparkle * smoothstep(0.32, 0.0, r) * 0.88;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
  , Wt = `
  ${Vt}

  varying float vAlpha;

  void main() {
    float shade = aMeta.x;
    float level = aMeta.y;
    float size = aMeta.z;
    float seed = aMeta.w;

    vec3 pos = position;
    float tipFlex = smoothstep(0.35, 1.0, shade) * uMotion;
    pos.x += sin(uTime * 1.35 + pos.y * 2.2 + seed * 6.2831) * 0.011 * tipFlex;
    pos.z += cos(uTime * 1.15 + pos.y * 1.9 + seed * 6.2831) * 0.011 * tipFlex;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;

    float px = size * uProjScale / max(0.6, -mvPosition.z);
    gl_PointSize = clamp(px, 1.75, 20.0);

    vec3 innerCol, outerCol;
    resolveColors(pos, level, innerCol, outerCol);

    vec3 worldN = normalize(mat3(modelMatrix) * aNormal);
    vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
    float keyLight = max(0.0, dot(worldN, normalize(vec3(-0.34, 0.80, 0.49))));
    float rim = pow(max(0.0001, 1.0 - abs(dot(worldN, viewDir))), 2.1);

    vec3 baseCol = mix(innerCol * (uShadowFloor + 0.14), outerCol, smoothstep(0.18, 0.86, shade));
    vec3 highlight = mix(outerCol, uTipTint, 0.48);
    vColor = baseCol * (0.76 + keyLight * 0.35) + highlight * (rim * uTipLift * 0.9 + smoothstep(0.68, 1.0, shade) * 0.14);
    vAlpha = mix(0.18, 0.40, shade) * (0.86 + 0.14 * sin(uTime * 1.6 + seed * 31.4) * uMotion);
    vSparkle = 0.0;
  }
`
  , Gt = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r2 = dot(p, p);
    if (r2 > 0.25) discard;

    float soft = exp(-r2 * 16.0) * smoothstep(0.25, 0.11, r2);
    float alpha = soft * vAlpha;
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(vColor, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
  , Kt = `
  uniform float uBandCount;
  uniform float uCoreTint;
  uniform vec3 uInner[${Ft}];
  varying vec3 vColor;

  void main() {
    float level = clamp((position.y - ${Pt.toFixed(2)}) / ${4.18 .toFixed(2)}, 0.0, 1.0);
    float last = max(0.0, uBandCount - 1.0);
    float scaled = level * last;
    int lo = int(floor(scaled));
    int hi = min(int(last), lo + 1);
    float f = smoothstep(0.08, 0.92, scaled - float(lo));
    vec3 cLo = uInner[0], cHi = uInner[0];
    for (int i = 0; i < ${Ft}; i++) {
      if (i == lo) cLo = uInner[i];
      if (i == hi) cHi = uInner[i];
    }
    vec3 worldN = normalize(mat3(modelMatrix) * normal);
    float keyLight = max(0.0, dot(worldN, normalize(vec3(-0.34, 0.78, 0.52))));
    vec3 base = mix(cLo, cHi, f) * uCoreTint;
    vColor = base * (0.76 + 0.24 * keyLight + 0.14 * level);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
  , qt = `
  varying vec3 vColor;
  void main() {
    gl_FragColor = vec4(vColor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
  , Jt = `
  uniform float uProjScale;

  attribute vec3 aColor;
  attribute float aSize;

  varying vec3 vColor;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aSize * uProjScale / max(0.6, -mvPosition.z), 1.3, 9.0);

    vec3 worldN = normalize(mat3(modelMatrix) * normalize(vec3(position.x, 0.12, position.z)));
    float keyLight = max(0.0, dot(worldN, normalize(vec3(-0.35, 0.72, 0.60))));
    vColor = aColor * (0.72 + keyLight * 0.42);
  }
`
  , Yt = `
  varying vec3 vColor;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.46) discard;
    float shade = 0.80 + 0.24 * smoothstep(0.46, 0.08, r);
    gl_FragColor = vec4(vColor * shade, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
function Xt(e, t, n) {
    return `
  const float TAU = 6.2831853;
  const float TURNS = ${e.toFixed(3)};
  const float BASE_Y = 0.72;
  const float TOP_Y = 4.55;

  float spiralRadius(float t) {
    float crownT = clamp((mix(BASE_Y, TOP_Y, t) - ${Pt.toFixed(2)}) / ${4.18 .toFixed(2)}, 0.0, 1.0);
    float env = ${(1.88 * t).toFixed(3)} * pow(1.0 - crownT * 0.96, ${n.toFixed(3)});
    float swell = 1.0 + 0.07 * sin(t * 3.14159 * 1.15);
    return env * mix(1.06, 1.03, smoothstep(0.15, 0.88, t)) * swell + 0.05 * (1.0 - t);
  }

  vec3 spiralPoint(float t, vec4 ribbon, float seed, float uTime, float uMotion) {
    float ribbonWave = sin(t * 11.0 - uTime * 0.7 * uMotion);
    float theta = -1.75 + t * TURNS * TAU + ribbon.w;
    float y = mix(BASE_Y, TOP_Y, t) + ribbon.z * (1.0 - t * 0.50) + ribbonWave * 0.062 * (1.0 - t * 0.65);
    float r = max(0.025, spiralRadius(t) + ribbon.y * (1.0 - t * 0.55) + cos(t * 9.0) * 0.036 * (1.0 - t));
    float drift = uMotion * 0.024 * (1.0 - t * 0.45);
    return vec3(
      sin(theta) * r + sin(uTime * 1.45 + seed * 40.0) * drift,
      y + cos(uTime * 1.2 + seed * 31.0) * drift * 0.75,
      cos(theta) * r + cos(uTime * 1.35 + seed * 27.0) * drift
    );
  }
`
}
function Zt(e, t, n, r) {
    let i = Xt(e, t, n)
      , a = r ? -.014 : .017;
    return {
        dustVertex: `
    uniform float uTime;
    uniform float uProjScale;
    uniform float uMotion;
    uniform vec3 uCoreColor;
    uniform vec3 uGoldColor;
    uniform vec3 uAmberColor;

    attribute vec4 aRibbon;
    attribute vec3 aSpark;

    varying vec3 vColor;
    varying float vAlpha;

    ${i}

    void main() {
      float seed = aSpark.z;
      float flowSpeed = (${a.toFixed(4)} + ${(r ? -.008 : .011).toFixed(4)} * fract(seed * 7.3)) * uMotion;
      float t = fract(aRibbon.x + uTime * flowSpeed);
      vec3 pos = spiralPoint(t, aRibbon, seed, uTime, uMotion);

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mvPosition;

      float endFade = smoothstep(0.0, 0.09, t) * smoothstep(1.0, 0.93, t);
      float wavePulse = 0.70 + 0.30 * sin(t * 14.0 - uTime * 2.0 * uMotion);
      float twinkle = mix(0.55, 1.25, pow(max(0.0001, 0.5 + 0.5 * sin(uTime * (2.2 + seed * 3.6) + seed * 62.83)), 3.0));
      float liveTwinkle = mix(0.92, twinkle, uMotion);

      float px = aSpark.x * (0.88 + 0.22 * liveTwinkle) * uProjScale / max(0.6, -mvPosition.z);
      gl_PointSize = clamp(px, 1.6, 18.0);

      float e = aSpark.y;
      vec3 goldTone = mix(uAmberColor, uGoldColor, smoothstep(0.08, 0.72, e));
      vColor = mix(goldTone, uCoreColor, smoothstep(0.68, 1.0, e) * 0.68);
      vAlpha = endFade * wavePulse * mix(0.32, 0.84, e) * clamp(liveTwinkle, 0.45, 1.12);
    }
  `,
        sparkVertex: `
    uniform float uTime;
    uniform float uProjScale;
    uniform float uMotion;
    uniform vec3 uCoreColor;
    uniform vec3 uGoldColor;

    attribute vec4 aRibbon;
    attribute vec3 aSpark;

    varying vec3 vColor;
    varying float vAlpha;
    varying float vCross;

    ${i}

    void main() {
      float seed = aSpark.z;
      float flowSpeed = (${(a * 1.1).toFixed(4)} + ${(r ? -.01 : .013).toFixed(4)} * fract(seed * 7.3)) * uMotion;
      float t = fract(aRibbon.x + uTime * flowSpeed);
      vec3 pos = spiralPoint(t, aRibbon, seed, uTime, uMotion);

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mvPosition;

      float endFade = smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.93, t);
      float wavePulse = 0.65 + 0.35 * sin(t * 14.0 - uTime * 2.1 * uMotion);
      float twinkle = pow(max(0.0001, 0.5 + 0.5 * sin(uTime * (2.6 + seed * 4.2) + seed * 62.83)), 4.0);
      float liveTwinkle = mix(0.75, 0.28 + 1.05 * twinkle, uMotion);

      float px = aSpark.x * (0.85 + 0.32 * liveTwinkle) * uProjScale / max(0.6, -mvPosition.z);
      gl_PointSize = clamp(px, 2.0, 24.0);

      vColor = mix(uGoldColor, uCoreColor, 0.45 + 0.50 * aSpark.y);
      vAlpha = endFade * wavePulse * mix(0.28, 0.72, aSpark.y) * clamp(liveTwinkle, 0.25, 1.15);
      vCross = smoothstep(0.55, 0.96, aSpark.y);
    }
  `
    }
}
var Qt = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float soft = exp(-r * r * 14.0) * smoothstep(0.5, 0.14, r);
    float core = smoothstep(0.24, 0.0, r);
    float alpha = clamp((soft * 0.75 + core * 0.55) * vAlpha, 0.0, 0.92);
    if (alpha < 0.008) discard;

    vec3 col = vColor * (0.94 + 0.22 * core);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`
  , $t = `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vCross;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float halo = exp(-r * r * 18.0) * smoothstep(0.5, 0.14, r);
    float core = smoothstep(0.18, 0.0, r);
    vec2 q = abs(p);
    float rays = (1.0 - smoothstep(0.0, 0.048, min(q.x, q.y))) * (1.0 - smoothstep(0.0, 0.48, max(q.x, q.y)));
    float shape = halo * 0.72 + core * 0.75 + rays * vCross * 0.72;
    float alpha = clamp(shape * vAlpha, 0.0, 0.90);
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(vColor, alpha);
    #include <colorspace_fragment>
  }
`
  , en = `
  uniform float uTime;
  uniform float uProjScale;
  uniform float uMotion;
  uniform vec3 uGlintA;
  uniform vec3 uGlintB;

  attribute vec4 aStar;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float phase = aStar.w * 6.2831853;
    float breath = 0.50 + 0.50 * sin(uTime * aStar.z + phase);
    float glint = pow(max(0.0001, 0.5 + 0.5 * sin(uTime * (aStar.z * 1.4) + phase * 1.7)), 6.0);
    float energy = mix(0.82, breath * 0.65 + glint * 0.65, uMotion);

    float px = aStar.x * (0.80 + 0.34 * energy) * uProjScale / max(0.6, -mvPosition.z);
    gl_PointSize = clamp(px, 2.0, 22.0);

    vColor = mix(uGlintA, uGlintB, aStar.y) * (0.92 + 0.28 * glint * uMotion);
    vAlpha = clamp(0.32 + 0.58 * energy, 0.18, 0.88);
  }
`
  , tn = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float halo = exp(-r * r * 18.0) * smoothstep(0.5, 0.14, r);
    float core = smoothstep(0.16, 0.0, r);
    vec2 q = abs(p);
    float crossLight = (1.0 - smoothstep(0.0, 0.045, min(q.x, q.y))) * (1.0 - smoothstep(0.0, 0.48, max(q.x, q.y)));
    float shape = halo * 0.72 + core * 0.84 + crossLight * 0.74;
    float alpha = clamp(shape * vAlpha, 0.0, 0.90);
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(vColor + vec3(0.22) * core, alpha);
    #include <colorspace_fragment>
  }
`;
function nn(e, t, n) {
    return new Ae({
        vertexShader: e,
        fragmentShader: t,
        uniforms: n,
        transparent: !0,
        depthWrite: !1,
        depthTest: !0,
        toneMapped: !1,
        blending: 5,
        blendEquation: 100,
        blendSrc: 204,
        blendDst: 201,
        blendEquationAlpha: 100,
        blendSrcAlpha: 201,
        blendDstAlpha: 205
    })
}
function rn(e, t, n, r, i, a, o, s) {
    let c = e.map(e => Math.max(.01, e.from.distanceTo(e.to) * (.26 + e.radius * 3.5) * e.density))
      , l = new Float32Array(c.length)
      , u = 0;
    for (let e = 0; e < c.length; e++)
        u += c[e],
        l[e] = u;
    function d() {
        let t = s() * u
          , n = 0
          , r = l.length - 1;
        for (; n < r; ) {
            let e = n + r >>> 1;
            l[e] < t ? n = e + 1 : r = e
        }
        return e[n]
    }
    let f = new Float32Array(n * 3)
      , p = new Float32Array(n * 4)
      , m = new Float32Array(n * 3)
      , h = new N
      , g = new N
      , _ = new N
      , v = new N(0,1,0)
      , y = new N
      , b = new N;
    for (let e = 0; e < n; e++) {
        let n = d()
          , c = s() ** +o;
        h.subVectors(n.to, n.from);
        let l = h.length();
        l > 1e-4 ? h.multiplyScalar(1 / l) : h.set(0, 1, 0),
        g.crossVectors(v, h),
        g.lengthSq() < 1e-5 && g.set(1, 0, 0),
        g.normalize(),
        _.crossVectors(h, g).normalize();
        let u = (1 - c * (n.feathery ? .66 : .4)) ** 1.06
          , x = n.radius * u * a
          , S = n.flatness ?? .72
          , C = V(s) * x
          , w = V(s) * x * S;
        y.copy(n.from).lerp(n.to, c).addScaledVector(g, C).addScaledVector(_, w),
        y.y < .36 && (y.y = .36 + s() * .05),
        f[e * 3] = y.x,
        f[e * 3 + 1] = y.y,
        f[e * 3 + 2] = y.z;
        let ee = Math.hypot(y.x, y.z)
          , te = Math.max(.14, zt(t, y.y))
          , T = A.clamp(ee / te, 0, 1.15)
          , ne = A.clamp(.5 + w / Math.max(.012, x * S) * .5, 0, 1)
          , E = A.clamp(n.shade * .34 + T * .36 + c * .16 * n.tipBias + ne * .24 + (s() - .5) * .12, 0, 1)
          , D = A.clamp((y.y - Pt) / 4.18, 0, 1)
          , re = A.lerp(i, r, A.clamp(c * .55 + s() * .45, 0, 1));
        p[e * 4] = E,
        p[e * 4 + 1] = D,
        p[e * 4 + 2] = re,
        p[e * 4 + 3] = s(),
        b.set(y.x, 0, y.z),
        b.lengthSq() > 1e-5 ? b.normalize() : b.set(0, 1, 0),
        b.y += .28 + (ne - .45) * .92,
        b.normalize(),
        m[e * 3] = b.x,
        m[e * 3 + 1] = b.y,
        m[e * 3 + 2] = b.z
    }
    return {
        positions: f,
        meta: p,
        normals: m
    }
}
function an(e, t) {
    let n = new Float32Array(e.positions.length + t.positions.length);
    n.set(e.positions, 0),
    n.set(t.positions, e.positions.length);
    let r = new Float32Array(e.meta.length + t.meta.length);
    r.set(e.meta, 0),
    r.set(t.meta, e.meta.length);
    let i = new Float32Array(e.normals.length + t.normals.length);
    return i.set(e.normals, 0),
    i.set(t.normals, e.normals.length),
    {
        positions: n,
        meta: r,
        normals: i
    }
}
function on(e, t) {
    let n = []
      , r = []
      , i = [{
        yBot: .62,
        yTop: 1.56,
        rOut: 1.88,
        rIn: .78,
        boughs: 11,
        phase: .15,
        droop: .19,
        fronds: 4
    }, {
        yBot: 1.32,
        yTop: 2.24,
        rOut: 1.54,
        rIn: .62,
        boughs: 10,
        phase: 2.55,
        droop: .18,
        fronds: 4
    }, {
        yBot: 2,
        yTop: 2.86,
        rOut: 1.22,
        rIn: .47,
        boughs: 9,
        phase: 4.95,
        droop: .17,
        fronds: 4
    }, {
        yBot: 2.62,
        yTop: 3.44,
        rOut: .9,
        rIn: .33,
        boughs: 8,
        phase: 1.05,
        droop: .16,
        fronds: 3
    }, {
        yBot: 3.2,
        yTop: 3.96,
        rOut: .6,
        rIn: .2,
        boughs: 7,
        phase: 3.45,
        droop: .15,
        fronds: 3
    }]
      , a = {
        yBot: 3.74,
        yTop: 4.3,
        rOut: .36,
        rIn: .09,
        boughs: 6,
        phase: 5.8
    }
      , o = {
        yBot: 4.16,
        yTop: z,
        rOut: .16,
        rIn: 0,
        boughs: 5,
        phase: 1.9
    };
    i.forEach( (e, a) => {
        let o = a / (i.length - 1)
          , s = A.lerp(e.yBot, e.yTop, .32);
        for (let i = 0; i < e.boughs; i++) {
            let a = e.phase + i * B / e.boughs + (t() - .5) * .1
              , c = new N(Math.sin(a),0,Math.cos(a))
              , l = new N(Math.cos(a),0,-Math.sin(a))
              , u = s + (t() - .5) * .05
              , d = e.rOut * (1.03 + t() * .12)
              , f = e.droop + (t() - .5) * .04
              , p = .105 + t() * .045 + o * .045
              , m = (t() - .5) * .09
              , h = .42 + t() * .16
              , g = e => {
                let t = d * (.055 * Math.sin(Math.PI * e) - f * e * e + p * e ** 3.6);
                return new N(0,u + t,0).addScaledVector(c, .08 + d * e).addScaledVector(l, d * m * e * e)
            }
              , _ = g(.24)
              , v = g(.62)
              , y = g(1)
              , b = d * .118 + .032;
            n.push({
                from: _,
                to: v,
                radius: b * .96,
                shade: h + .16,
                tipBias: .5,
                density: 1.05,
                feathery: !0,
                flatness: .66
            }, {
                from: v,
                to: y,
                radius: b * .66,
                shade: h + .4,
                tipBias: .96,
                density: 1.32,
                feathery: !0,
                flatness: .58
            }),
            r.push(y.clone());
            for (let i of [-1, 1])
                for (let a = 0; a < e.fronds; a++) {
                    let o = .34 + a / e.fronds * .58 + t() * .04
                      , s = Math.sin(Math.PI * Math.min(.95, o * .88 + .08))
                      , c = d * (.21 + t() * .09) * s + .034
                      , u = g(Math.max(.2, o - .1));
                    u.y += .015;
                    let f = g(Math.min(1.06, o + .19 + t() * .06)).addScaledVector(l, i * c);
                    f.y -= d * (.035 + t() * .03) * o - .012;
                    let p = d * (.05 + t() * .018) + .022
                      , m = Math.min(1, h + .24 + o * .36 + t() * .08);
                    n.push({
                        from: u,
                        to: f,
                        radius: p,
                        shade: m,
                        tipBias: .8 + o * .2,
                        density: .95,
                        feathery: !0,
                        flatness: .6
                    }),
                    o > .5 && r.push(f.clone())
                }
        }
    }
    );
    for (let e = 0; e < 24; e++) {
        let t = e / 23
          , i = e * 2.39996
          , a = .4 * (1 - t) ** 1.05
          , o = 3.74 + t * .74
          , s = new N(0,o - .05,0)
          , c = e === 23 ? new N(0,z,0) : new N(Math.sin(i) * a,o + .11 + .05 * t,Math.cos(i) * a);
        n.push({
            from: s,
            to: c,
            radius: .06 * (1 - t * .58) + .015,
            shade: .44 + t * .48,
            tipBias: .92,
            density: 1.25,
            feathery: !0,
            flatness: .7
        }),
        r.push(c.clone())
    }
    let s = r.map(e => Math.hypot(e.x, e.z)).sort( (e, t) => e - t)
      , c = s[Math.min(s.length - 1, Math.floor(s.length * .97))]
      , l = s[s.length - 1]
      , u = Math.min(1.9000000000000001 / c, 1.9600000000000002 / l);
    for (let e of n)
        e.from.x *= u,
        e.from.z *= u,
        e.to.x *= u,
        e.to.z *= u,
        e.radius *= Math.sqrt(u);
    for (let e of r)
        e.x *= u,
        e.z *= u;
    let d = [...i, {
        ...a,
        droop: .1,
        fronds: 0
    }, {
        ...o,
        droop: .04,
        fronds: 0
    }]
      , f = d.map( (e, t) => {
        let n = e.yTop - e.yBot
          , r = (e.rOut + e.rIn) * .5;
        return Math.max(.05, r * n * (1 + t * .14))
    }
    )
      , p = new Float32Array(f.length)
      , m = 0;
    for (let e = 0; e < f.length; e++)
        m += f[e],
        p[e] = m;
    function h() {
        let e = t() * m
          , n = 0
          , r = p.length - 1;
        for (; n < r; ) {
            let t = n + r >>> 1;
            p[t] < e ? n = t + 1 : r = t
        }
        return {
            spec: d[n],
            idx: n
        }
    }
    function g(e, n, r, i) {
        let a = new Float32Array(e * 3)
          , o = new Float32Array(e * 4)
          , s = new Float32Array(e * 3)
          , c = new N;
        for (let l = 0; l < e; l++) {
            let {spec: e, idx: f} = h(), p = f === d.length - 1, m = !p && !i && t() < .19, g = t() * B, _ = .5 + .5 * Math.cos(e.boughs * (g - e.phase)), v = Math.cos(e.boughs * 2 * (g - e.phase) + .7), y, b, x, S;
            if (m) {
                let n = t() ** .72
                  , r = 1 + (.18 * (_ - .3) + .05 * v)
                  , i = Math.max(.04, e.rOut * u * r * A.lerp(.42, .96, n))
                  , a = -.12 * _ * n;
                b = A.clamp(e.yBot + .02 + a - (1 - n) * .06 + V(t) * .03, .44, z),
                y = Math.sin(g) * i,
                x = Math.cos(g) * i,
                S = A.clamp(.04 + .18 * n + .08 * _ + (t() - .5) * .07, 0, 1),
                c.set(Math.sin(g) * .72, -.52, Math.cos(g) * .72).normalize()
            } else {
                let n = p ? t() < .22 ? .62 + t() * .38 : 1 - Math.sqrt(1 - t() * .985) : 1 - Math.sqrt(1 - t() * .96)
                  , r = (1 - n) ** (p ? .96 : .84)
                  , a = A.lerp(e.rIn, e.rOut, r) * u
                  , o = 1 + (.19 * (_ - .3) + .055 * v) * (1 - n * .74) ** 1.05
                  , s = i ? .84 + t() * .2 : t() < .22 ? .28 + t() * .44 : .68 + t() ** .46 * .34
                  , l = Math.max(.008, a * o * s)
                  , d = p ? 0 : (-.14 * _ * (1 - n) ** 1.7 + .06 * _ * (1 - n) ** 4) * s;
                b = A.clamp(A.lerp(e.yBot, e.yTop, n) + d + V(t) * .03, .44, z),
                y = Math.sin(g) * l,
                x = Math.cos(g) * l;
                let f = p ? 0 : A.smoothstep(n, .46, .92)
                  , m = (1 - n) ** 1.25 * (.22 + .24 * _);
                S = A.clamp((.22 + .38 * s + m + .14 * _) * (1 - .74 * f) + (t() - .5) * .1, 0, 1);
                let h = .44 + .32 * (1 - n) - .3 * f;
                c.set(Math.sin(g) * (.82 + .18 * _), h, Math.cos(g) * (.82 + .18 * _)).normalize()
            }
            a[l * 3] = y,
            a[l * 3 + 1] = b,
            a[l * 3 + 2] = x;
            let C = A.clamp((b - Pt) / 4.18, 0, 1);
            o[l * 4] = S,
            o[l * 4 + 1] = C,
            o[l * 4 + 2] = A.lerp(n, r, t()),
            o[l * 4 + 3] = t(),
            s[l * 3] = c.x,
            s[l * 3 + 1] = c.y,
            s[l * 3 + 2] = c.z
        }
        return {
            positions: a,
            meta: o,
            normals: s
        }
    }
    let _ = e ? 36e3 : 64e3
      , v = e ? 10500 : 19e3
      , y = Math.round(_ * .52)
      , b = _ - y
      , x = Math.round(v * .5)
      , S = v - x;
    return {
        coreCloud: an(g(y, .017, .036, !1), rn(n, `classic`, b, .016, .035, 1.12, .84, t)),
        veilCloud: an(g(x, .032, .07, !0), rn(n, `classic`, S, .03, .068, 1.38, .72, t)),
        outerTips: r,
        trunkHeight: .64,
        coreScale: .46,
        spiralTurns: 2.35,
        spiralOffset: 1,
        spiralStyle: `ribbon`
    }
}
function sn(e, t) {
    let n = e ? 26e3 : 46e3
      , r = e ? 8500 : 14500
      , i = [];
    function a(e, n, r, i) {
        let a = new Float32Array(e * 3)
          , o = new Float32Array(e * 4)
          , s = new Float32Array(e * 3)
          , c = new N;
        for (let l = 0; l < e; l++) {
            let e = t() < .07 ? .74 + t() * .26 : 1 - Math.sqrt(1 - t() * .992), u = A.lerp(.5, z, e), d = zt(`cone`, u), f = t() < (i ? .36 : .24), p;
            p = f ? Math.floor(t() * 3) * B / 3 + e * 2.2 * B + V(t) * .14 : t() * B;
            let m = Math.cos(7 * p - e * 9)
              , h = 1 + .065 * m * (1 - e * .55) + (f ? .035 : 0)
              , g = f ? 1 + V(t) * .025 : 1 - t() ** 2.2 * (i ? .12 : .26)
              , _ = Math.max(.008, d * h * g)
              , v = V(t) * .024 * (1 - e * .6)
              , y = Math.sin(p) * _
              , b = A.clamp(u + v, .44, z)
              , x = Math.cos(p) * _;
            a[l * 3] = y,
            a[l * 3 + 1] = b,
            a[l * 3 + 2] = x;
            let S = A.clamp(.34 + .34 * g + .22 * (.5 + .5 * m) + (f ? .24 : 0) + (t() - .5) * .1, 0, 1);
            o[l * 4] = S,
            o[l * 4 + 1] = e,
            o[l * 4 + 2] = A.lerp(n, r, f ? .65 + t() * .35 : t()),
            o[l * 4 + 3] = t();
            let C = -.36 * Math.sin(7 * p - e * 9);
            c.set(Math.sin(p) + Math.cos(p) * C, .38, Math.cos(p) - Math.sin(p) * C).normalize(),
            s[l * 3] = c.x,
            s[l * 3 + 1] = c.y,
            s[l * 3 + 2] = c.z
        }
        return {
            positions: a,
            meta: o,
            normals: s
        }
    }
    for (let e = 0; e < 20; e++) {
        let t = e / 19
          , n = A.lerp(.6, z, t)
          , r = zt(`cone`, n) * 1.02
          , a = Math.max(4, Math.round(16 * (1 - t * .72)));
        for (let t = 0; t < a; t++) {
            let o = t * B / a + e * .31;
            i.push(new N(Math.sin(o) * r,n,Math.cos(o) * r))
        }
    }
    return i.push(new N(0,z,0)),
    {
        coreCloud: a(n, .015, .034, !1),
        veilCloud: a(r, .03, .066, !0),
        outerTips: i,
        trunkHeight: .58,
        coreScale: .4,
        spiralTurns: 2.85,
        spiralOffset: .99,
        spiralStyle: `ribbon`
    }
}
function cn(e, t) {
    let n = e ? 32e3 : 58e3
      , r = e ? 9500 : 17e3
      , i = []
      , a = 2.05;
    function o(e, n, r, i) {
        let o = new Float32Array(e * 3)
          , c = new Float32Array(e * 4)
          , l = new Float32Array(e * 3)
          , u = new N;
        for (let d = 0; d < e; d++) {
            let e = t() < .07 ? .76 + t() * .24 : 1 - Math.sqrt(1 - t() * .992), f = A.lerp(.5, z, e), p = zt(`whirl`, f), m = t() < (i ? .4 : .48), h, g, _, v;
            if (m) {
                h = t() * B;
                let n = 3 * (h - e * a * B)
                  , r = .5 + .5 * Math.cos(n)
                  , o = A.smoothstep(e, 0, .09)
                  , s = p * A.lerp(.6, .66 + .16 * r, o)
                  , c = i ? .8 + t() * .22 : t() < .24 ? .18 + t() * .52 : .66 + t() ** .46 * .36;
                g = Math.max(.008, s * c);
                let l = -.06 * (1 - r) * (1 - e * .6);
                _ = A.clamp(f + l + V(t) * .032, .46, z),
                v = A.clamp(.1 + .28 * c + .26 * r + .12 * e + (t() - .5) * .1, 0, 1);
                let d = -.28 * Math.sin(n);
                u.set(Math.sin(h) + Math.cos(h) * d, .44 + .2 * r, Math.cos(h) - Math.sin(h) * d).normalize()
            } else {
                let n = d % 3 * B / 3 + e * a * B
                  , r = t() ** (i ? .56 : .68)
                  , o = r ** 2 * (.28 + .08 * Math.sin(e * 12)) * (1 - e * .68);
                h = n + (t() - .5) * .58 * (.62 + .38 * r),
                g = Math.max(.01, p * (.56 + .52 * r) + V(t) * .04 * (1 - e * .55)),
                _ = A.clamp(f - .12 * (1 - r) * (1 - e) + o + V(t) * .036, .46, z),
                v = A.clamp(.34 + .46 * r + .24 * r ** 2.5 + (t() - .5) * .12, 0, 1),
                u.set(Math.sin(h) * (.72 + .28 * r), .52 + .44 * r, Math.cos(h) * (.72 + .28 * r)).normalize()
            }
            o[d * 3] = Math.sin(h) * g,
            o[d * 3 + 1] = _,
            o[d * 3 + 2] = Math.cos(h) * g,
            c[d * 4] = v,
            c[d * 4 + 1] = e,
            c[d * 4 + 2] = A.lerp(r, n, m ? t() : s(v, t())),
            c[d * 4 + 3] = t(),
            l[d * 3] = u.x,
            l[d * 3 + 1] = u.y,
            l[d * 3 + 2] = u.z
        }
        return {
            positions: o,
            meta: c,
            normals: l
        }
    }
    function s(e, t) {
        return A.clamp(e * .45 + t * .55, 0, 1)
    }
    for (let e = 0; e < 48; e++) {
        let t = e / 47
          , n = A.lerp(.62, 4.57, t)
          , r = zt(`whirl`, n) * 1.04;
        for (let e = 0; e < 3; e++) {
            let o = e * B / 3 + t * a * B
              , s = .24 * (1 - t * .68);
            i.push(new N(Math.sin(o) * r,Math.min(z, n + s),Math.cos(o) * r))
        }
    }
    return i.push(new N(0,z,0)),
    {
        coreCloud: o(n, .017, .036, !1),
        veilCloud: o(r, .032, .07, !0),
        outerTips: i,
        trunkHeight: .64,
        coreScale: .52,
        spiralTurns: 2.05,
        spiralOffset: 1.03,
        spiralStyle: `ribbon`
    }
}
function ln(e, t) {
    let n = []
      , r = []
      , i = [{
        y: 1,
        ringR: 1.24,
        count: 8,
        rx: .69,
        ry: .5,
        rz: .69
    }, {
        y: 1.98,
        ringR: .96,
        count: 7,
        rx: .59,
        ry: .45,
        rz: .59
    }, {
        y: 2.9,
        ringR: .68,
        count: 6,
        rx: .49,
        ry: .4,
        rz: .49
    }, {
        y: 3.7,
        ringR: .4,
        count: 5,
        rx: .38,
        ry: .34,
        rz: .38
    }];
    i.forEach( (e, a) => {
        if (n.push({
            center: new N(0,e.y + .06,0),
            rx: e.ringR * .84,
            ry: e.ry * .96,
            rz: e.ringR * .84,
            shadeBias: .3
        }),
        a < i.length - 1) {
            let t = (e.y + i[a + 1].y) * .5
              , r = (e.ringR + i[a + 1].ringR) * .38;
            n.push({
                center: new N(0,t,0),
                rx: r,
                ry: .36,
                rz: r,
                shadeBias: .22
            })
        }
        for (let i = 0; i < e.count; i++) {
            let o = a * .55 + i * B / e.count + (t() - .5) * .14
              , s = e.ringR * (.94 + t() * .12)
              , c = Math.sin(o) * s
              , l = e.y + (t() - .5) * .07
              , u = Math.cos(o) * s
              , d = e.rx * (.92 + t() * .16)
              , f = e.ry * (.92 + t() * .14);
            n.push({
                center: new N(c,l,u),
                rx: d,
                ry: f,
                rz: d,
                shadeBias: .48
            });
            let p = s + d * .88;
            r.push(new N(Math.sin(o) * p,l,Math.cos(o) * p)),
            r.push(new N(Math.sin(o) * (s + d * .72),l + f * .45,Math.cos(o) * (s + d * .72)))
        }
    }
    ),
    n.push({
        center: new N(0,4.24,0),
        rx: .34,
        ry: .36,
        rz: .34,
        shadeBias: .58
    }),
    n.push({
        center: new N(0,4.46,0),
        rx: .14,
        ry: .18,
        rz: .14,
        shadeBias: .72
    }),
    r.push(new N(0,z,0));
    let a = n.map(e => e.rx * e.ry * e.rz)
      , o = new Float32Array(a.length)
      , s = 0;
    for (let e = 0; e < a.length; e++)
        s += a[e],
        o[e] = s;
    function c() {
        let e = t() * s
          , r = 0
          , i = o.length - 1;
        for (; r < i; ) {
            let t = r + i >>> 1;
            o[t] < e ? r = t + 1 : i = t
        }
        return n[r]
    }
    function l(e, n, r, i) {
        let a = new Float32Array(e * 3)
          , o = new Float32Array(e * 4)
          , s = new Float32Array(e * 3)
          , l = new N;
        for (let u = 0; u < e; u++) {
            let e = c()
              , d = t() * B
              , f = 2 * t() - 1
              , p = Math.sqrt(Math.max(0, 1 - f * f))
              , m = i ? .8 + t() * .28 : .48 + t() ** .45 * .54
              , h = p * Math.cos(d)
              , g = f
              , _ = p * Math.sin(d)
              , v = e.center.x + h * e.rx * m
              , y = A.clamp(e.center.y + g * e.ry * m, .46, z)
              , b = e.center.z + _ * e.rz * m;
            a[u * 3] = v,
            a[u * 3 + 1] = y,
            a[u * 3 + 2] = b;
            let x = A.clamp(.5 + g * .5, 0, 1)
              , S = A.clamp(e.shadeBias * .35 + m * .35 + x * .34 + (t() - .5) * .1, 0, 1)
              , C = A.clamp((y - Pt) / 4.18, 0, 1);
            o[u * 4] = S,
            o[u * 4 + 1] = C,
            o[u * 4 + 2] = A.lerp(n, r, t()),
            o[u * 4 + 3] = t(),
            l.set(h * .85 + v * .12, g * .85 + .25, _ * .85 + b * .12).normalize(),
            s[u * 3] = l.x,
            s[u * 3 + 1] = l.y,
            s[u * 3 + 2] = l.z
        }
        return {
            positions: a,
            meta: o,
            normals: s
        }
    }
    let u = e ? 25e3 : 45e3
      , d = e ? 8500 : 14500;
    return {
        coreCloud: l(u, .016, .036, !1),
        veilCloud: l(d, .032, .072, !0),
        outerTips: r,
        trunkHeight: .64,
        coreScale: .48,
        spiralTurns: 2.25,
        spiralOffset: 1.03,
        spiralStyle: `ribbon`
    }
}
function un(e, t) {
    let n = []
      , r = []
      , i = []
      , a = [{
        y: .76,
        r: 1.42,
        count: 10,
        rise: .22,
        puffR: .5
    }, {
        y: 1.38,
        r: 1.26,
        count: 9,
        rise: .22,
        puffR: .46
    }, {
        y: 2,
        r: 1.06,
        count: 8,
        rise: .21,
        puffR: .42
    }, {
        y: 2.62,
        r: .84,
        count: 7,
        rise: .2,
        puffR: .38
    }, {
        y: 3.22,
        r: .6,
        count: 6,
        rise: .19,
        puffR: .34
    }, {
        y: 3.78,
        r: .36,
        count: 5,
        rise: .16,
        puffR: .28
    }];
    i.push({
        from: new N(0,.42,0),
        to: new N(.04,1.7,-.03),
        r0: .095,
        r1: .064
    }, {
        from: new N(.04,1.7,-.03),
        to: new N(-.03,3.05,.02),
        r0: .064,
        r1: .038
    }, {
        from: new N(-.03,3.05,.02),
        to: new N(0,4.1,0),
        r0: .038,
        r1: .015
    }),
    a.forEach( (e, o) => {
        if (n.push({
            center: new N(0,e.y + e.rise * .55,0),
            rx: e.r * .64,
            ry: e.puffR * .92,
            shade: .24
        }),
        o < a.length - 1) {
            let t = a[o + 1];
            n.push({
                center: new N(0,(e.y + t.y) * .5 + .16,0),
                rx: (e.r + t.r) * .4,
                ry: .38,
                shade: .18
            })
        }
        for (let a = 0; a < e.count; a++) {
            let s = o * 2.39996 + a * B / e.count + (t() - .5) * .16
              , c = e.r * (.9 + t() * .14)
              , l = new N(0,e.y - .06,0)
              , u = new N(Math.sin(s) * c * .54,e.y + e.rise * .42,Math.cos(s) * c * .54)
              , d = new N(Math.sin(s + (t() - .5) * .12) * c,e.y + e.rise + (t() - .5) * .08,Math.cos(s + (t() - .5) * .12) * c)
              , f = u.clone().lerp(d, .42);
            i.push({
                from: l,
                to: u,
                r0: .052 - o * .006,
                r1: .032 - o * .004
            }),
            i.push({
                from: u,
                to: f,
                r0: .032 - o * .004,
                r1: .015
            });
            let p = e.puffR * (.92 + t() * .16)
              , m = p * .88;
            n.push({
                center: d.clone(),
                rx: p,
                ry: m,
                shade: .54 + t() * .24
            }),
            n.push({
                center: u.clone().add(new N(0,.08,0)),
                rx: p * .88,
                ry: m * .9,
                shade: .36 + t() * .22
            }),
            r.push(d.clone().add(new N(Math.sin(s) * p * .72,.03,Math.cos(s) * p * .72)));
            for (let e of [-1, 1]) {
                let i = s + e * (.26 + t() * .12)
                  , a = u.clone().lerp(d, .7).add(new N(Math.sin(i) * p * .58,(t() - .32) * .18,Math.cos(i) * p * .58))
                  , o = p * (.76 + t() * .18);
                n.push({
                    center: a,
                    rx: o,
                    ry: o * .88,
                    shade: .42 + t() * .26
                }),
                r.push(a.clone().add(new N(Math.sin(i) * o * .68,0,Math.cos(i) * o * .68)))
            }
        }
    }
    ),
    n.push({
        center: new N(0,4.18,0),
        rx: .36,
        ry: .34,
        shade: .62
    }),
    n.push({
        center: new N(0,4.44,0),
        rx: .18,
        ry: .22,
        shade: .78
    }),
    r.push(new N(0,z,0));
    let o = e ? 1400 : 2400
      , s = new Float32Array(o * 3)
      , c = new Float32Array(o * 3)
      , l = new Float32Array(o)
      , u = new w(`#47261f`)
      , d = new w(`#754437`)
      , f = new w
      , p = new N;
    for (let e = 0; e < o; e++) {
        let n = i[Math.floor(t() * i.length)]
          , r = t()
          , a = A.lerp(n.r0, n.r1, r) * (.7 + t() * .45)
          , o = t() * B;
        p.copy(n.from).lerp(n.to, r),
        s[e * 3] = p.x + Math.cos(o) * a,
        s[e * 3 + 1] = p.y + V(t) * a * .65,
        s[e * 3 + 2] = p.z + Math.sin(o) * a,
        f.copy(u).lerp(d, .25 + t() * .65),
        c[e * 3] = f.r,
        c[e * 3 + 1] = f.g,
        c[e * 3 + 2] = f.b,
        l[e] = .014 + t() * .014
    }
    let m = n.map(e => e.rx * e.rx * e.ry)
      , h = new Float32Array(m.length)
      , g = 0;
    for (let e = 0; e < m.length; e++)
        g += m[e],
        h[e] = g;
    function _() {
        let e = t() * g
          , r = 0
          , i = h.length - 1;
        for (; r < i; ) {
            let t = r + i >>> 1;
            h[t] < e ? r = t + 1 : i = t
        }
        return n[r]
    }
    function v(e, n, r, i) {
        let a = new Float32Array(e * 3)
          , o = new Float32Array(e * 4)
          , s = new Float32Array(e * 3)
          , c = new N;
        for (let l = 0; l < e; l++) {
            let e = _()
              , u = t() * B
              , d = 2 * t() - 1
              , f = Math.sqrt(Math.max(0, 1 - d * d))
              , p = i ? .78 + t() * .3 : t() < .3 ? .18 + t() * .54 : .56 + t() ** .44 * .46
              , m = f * Math.cos(u)
              , h = d
              , g = f * Math.sin(u)
              , v = e.center.x + m * e.rx * p
              , y = A.clamp(e.center.y + h * e.ry * p, .48, z)
              , b = e.center.z + g * e.rx * p;
            a[l * 3] = v,
            a[l * 3 + 1] = y,
            a[l * 3 + 2] = b;
            let x = A.clamp(.5 + h * .5, 0, 1)
              , S = A.clamp(e.shade * .38 + p * .34 + x * .34 + (t() - .5) * .1, 0, 1)
              , C = A.clamp((y - Pt) / 4.18, 0, 1);
            o[l * 4] = S,
            o[l * 4 + 1] = C,
            o[l * 4 + 2] = A.lerp(n, r, t()),
            o[l * 4 + 3] = t(),
            c.set(m * .85 + v * .14, h * .85 + .3, g * .85 + b * .14).normalize(),
            s[l * 3] = c.x,
            s[l * 3 + 1] = c.y,
            s[l * 3 + 2] = c.z
        }
        return {
            positions: a,
            meta: o,
            normals: s
        }
    }
    let y = e ? 32e3 : 56e3
      , b = e ? 10500 : 18e3;
    return {
        coreCloud: v(y, .017, .039, !1),
        veilCloud: v(b, .034, .074, !0),
        outerTips: r,
        trunkHeight: .68,
        trunkWoodCloud: {
            positions: s,
            colors: c,
            sizes: l
        },
        coreScale: .5,
        spiralTurns: 2.15,
        spiralOffset: 1.04,
        spiralStyle: `petals`
    }
}
function dn(e, t) {
    let n = e ? 25e3 : 45e3
      , r = e ? 8e3 : 14e3
      , i = [];
    function a(e, n, r, i) {
        let a = new Float32Array(e * 3)
          , o = new Float32Array(e * 4)
          , s = new Float32Array(e * 3)
          , c = new N;
        for (let l = 0; l < e; l++) {
            let e = t() < .07 ? .74 + t() * .26 : 1 - Math.sqrt(1 - t() * .992)
              , u = A.lerp(.52, z, e)
              , d = t() * B
              , f = e * 5 % 1
              , p = .88 + .22 * (1 - f) ** 1.25 * (1 - e * .45)
              , m = 1 + .05 * Math.cos(6 * d + e * 13.5)
              , h = zt(`candy`, u) * p * m
              , g = i ? .88 + t() * .16 : .72 + t() ** .55 * .3
              , _ = Math.max(.01, h * g)
              , v = -.1 * (1 - f) ** 2 * (1 - e * .6) * g
              , y = Math.sin(d) * _
              , b = A.clamp(u + v + V(t) * .028, .44, z)
              , x = Math.cos(d) * _;
            a[l * 3] = y,
            a[l * 3 + 1] = b,
            a[l * 3 + 2] = x;
            let S = A.clamp(.26 + .44 * g + .24 * (1 - f) ** .9 + (t() - .5) * .1, 0, 1);
            o[l * 4] = S,
            o[l * 4 + 1] = e,
            o[l * 4 + 2] = A.lerp(n, r, t()),
            o[l * 4 + 3] = t(),
            c.set(Math.sin(d), .42 + .25 * (1 - f), Math.cos(d)).normalize(),
            s[l * 3] = c.x,
            s[l * 3 + 1] = c.y,
            s[l * 3 + 2] = c.z
        }
        return {
            positions: a,
            meta: o,
            normals: s
        }
    }
    for (let e = 0; e < 20; e++) {
        let t = e / 19
          , n = A.lerp(.62, z, t)
          , r = t * 5 % 1
          , a = zt(`candy`, n) * (.92 + .18 * (1 - r) ** 1.25) * 1.01
          , o = Math.max(4, Math.round(16 * (1 - t * .72)));
        for (let t = 0; t < o; t++) {
            let r = t * B / o + e * .34;
            i.push(new N(Math.sin(r) * a,n,Math.cos(r) * a))
        }
    }
    return i.push(new N(0,z,0)),
    {
        coreCloud: a(n, .015, .034, !1),
        veilCloud: a(r, .03, .066, !0),
        outerTips: i,
        trunkHeight: .58,
        coreScale: .4,
        spiralTurns: 2.45,
        spiralOffset: 1.02,
        spiralStyle: `ribbon`
    }
}
function fn(e, t, n) {
    switch (e) {
    case `cone`:
        return sn(t, n);
    case `whirl`:
        return cn(t, n);
    case `cloud`:
        return ln(t, n);
    case `blossom`:
        return un(t, n);
    case `candy`:
        return dn(t, n);
    default:
        return on(t, n)
    }
}
function pn(e, t, n) {
    let r = []
      , i = [];
    for (let n = 0; n <= 34; n++) {
        let a = n / 34
          , o = A.lerp(.62, 4.26, a)
          , s = Math.max(.008, zt(e, o) * t * (1 - .36 * a ** 2.2));
        for (let e = 0; e <= 34; e++) {
            let t = e / 34 * B
              , c = 1 + .03 * Math.cos(t * 6 + a * 10)
              , l = n === 34 ? .004 : n === 0 ? .1 : s * c;
            if (r.push(Math.sin(t) * l, o, Math.cos(t) * l),
            n < 34 && e < 34) {
                let t = n * 35 + e
                  , r = t + 34 + 1;
                i.push(t, r, t + 1, t + 1, r, r + 1)
            }
        }
    }
    let a = new S;
    a.setAttribute(`position`, new D(r,3)),
    a.setIndex(i),
    a.computeVertexNormals();
    let o = {
        uBandCount: {
            value: n.count
        },
        uCoreTint: {
            value: n.theme.coreTint
        },
        uInner: {
            value: n.inner.map(e => e.clone())
        }
    }
      , s = new Ae({
        name: `Particle tree core`,
        vertexShader: Kt,
        fragmentShader: qt,
        uniforms: o,
        colorWrite: !1,
        depthWrite: !0,
        transparent: !1,
        toneMapped: !0,
        polygonOffset: !0,
        polygonOffsetFactor: 3,
        polygonOffsetUnits: 3
    })
      , c = new j(a,s);
    return c.name = `Canopy occlusion core`,
    c.renderOrder = -2,
    c.castShadow = !0,
    c.receiveShadow = !1,
    {
        mesh: c,
        uniforms: o
    }
}
function mn(e, t, n, r) {
    let i = new ie;
    i.name = `Particle trunk`;
    let a = new te(.066,.165,t,20,8);
    a.translate(0, t * .49, 0);
    let o = a.getAttribute(`position`);
    for (let e = 0; e < o.count; e++) {
        let t = o.getX(e)
          , n = o.getY(e)
          , r = o.getZ(e)
          , i = Math.atan2(r, t)
          , a = Math.max(0, .22 - n) * .56 * (.72 + .28 * Math.sin(i * 5 + .4))
          , s = 1 + Math.sin(i * 7 + n * 4) * .065 + a;
        o.setXYZ(e, t * s, n, r * s)
    }
    a.computeVertexNormals();
    let s = new pe({
        name: `Trunk core`,
        color: `#3d2619`
    })
      , c = new j(a,s);
    c.castShadow = !0,
    c.receiveShadow = !1,
    i.add(c);
    let l = e ? 1300 : 2200
      , u = l + (n ? n.sizes.length : 0)
      , d = new Float32Array(u * 3)
      , f = new Float32Array(u * 3)
      , p = new Float32Array(u)
      , m = new w(`#3a2316`)
      , h = new w(`#64412c`)
      , g = new w(`#855a3e`)
      , _ = new w;
    for (let e = 0; e < l; e++) {
        let n = r() ** .85
          , i = n * (t + .02)
          , a = r() * B
          , o = Math.max(0, .22 - i) * .64 * (.7 + .3 * Math.sin(a * 5 + .4))
          , s = Math.sin(a * 9 + i * 6) * .075
          , c = A.lerp(.178, .076, Math.min(1, i / t)) * (1 + o + s) * (.93 + r() * .14);
        d[e * 3] = Math.cos(a) * c,
        d[e * 3 + 1] = i,
        d[e * 3 + 2] = Math.sin(a) * c;
        let l = A.clamp(.24 + (s + .08) * 3 + r() * .38 - n * .14, 0, 1);
        _.copy(m).lerp(h, Math.min(1, l * 1.3)),
        l > .62 && _.lerp(g, (l - .62) * 1.3),
        f[e * 3] = _.r,
        f[e * 3 + 1] = _.g,
        f[e * 3 + 2] = _.b,
        p[e] = .017 + r() * .02
    }
    n && (d.set(n.positions, l * 3),
    f.set(n.colors, l * 3),
    p.set(n.sizes, l));
    let v = new S;
    v.setAttribute(`position`, new D(d,3)),
    v.setAttribute(`aColor`, new D(f,3)),
    v.setAttribute(`aSize`, new D(p,1));
    let y = new Ae({
        vertexShader: Jt,
        fragmentShader: Yt,
        uniforms: {
            uProjScale: {
                value: 900
            }
        },
        transparent: !1,
        depthWrite: !0,
        toneMapped: !0
    })
      , b = new Ce(v,y);
    return b.name = `Bark particles`,
    i.add(b),
    {
        group: i,
        material: y
    }
}
function hn(e, t, n, r, i) {
    let a = e === `cone` ? .92 : e === `whirl` ? .72 : e === `candy` ? .76 : .64
      , o = t.spiralStyle === `petals`
      , {dustVertex: s, sparkVertex: c} = Zt(t.spiralTurns, t.spiralOffset, a, o);
    function l(n, i, a) {
        let s = new Float32Array(n * 3)
          , c = new Float32Array(n * 4)
          , l = new Float32Array(n * 3);
        for (let u = 0; u < n; u++) {
            let n = r()
              , d = r() < i
              , f = o ? 1.55 : 1
              , p = (d ? a ? .085 : .105 : .23) * f
              , m = (d ? a ? .072 : .088 : .19) * f
              , h = (d ? a ? .075 : .095 : .2) * f;
            if (c[u * 4] = n,
            c[u * 4 + 1] = V(r) * p,
            c[u * 4 + 2] = V(r) * m,
            c[u * 4 + 3] = V(r) * h,
            a) {
                let e = r() < .24;
                l[u * 3] = e ? .068 + r() * .042 : .034 + r() * .028,
                l[u * 3 + 1] = e ? .78 + r() * .22 : .36 + r() * .4
            } else
                l[u * 3] = (d ? .026 + r() * .03 : .018 + r() * .024) * (o ? 1.25 : 1),
                l[u * 3 + 1] = d ? .45 + r() * .48 : .12 + r() * .34;
            l[u * 3 + 2] = r();
            let g = A.lerp(.72, z, n)
              , _ = zt(e, g) * 1.15
              , v = n * t.spiralTurns * B;
            s[u * 3] = Math.sin(v) * _,
            s[u * 3 + 1] = g,
            s[u * 3 + 2] = Math.cos(v) * _
        }
        let u = new S;
        return u.setAttribute(`position`, new D(s,3)),
        u.setAttribute(`aRibbon`, new D(c,4)),
        u.setAttribute(`aSpark`, new D(l,3)),
        u
    }
    let u = {
        uTime: {
            value: 0
        },
        uProjScale: {
            value: 900
        },
        uMotion: {
            value: 1
        },
        uCoreColor: {
            value: new w(i.spiralCore)
        },
        uGoldColor: {
            value: new w(i.spiralGold)
        },
        uAmberColor: {
            value: new w(i.spiralAmber)
        }
    }
      , d = new Ae({
        vertexShader: s,
        fragmentShader: Qt,
        uniforms: u,
        transparent: !0,
        depthWrite: !1,
        depthTest: !0,
        toneMapped: !1
    })
      , f = new Ce(l(n ? 1400 : 2500, .46, !1),d);
    f.name = `Golden stardust ribbon dust`,
    f.frustumCulled = !1,
    f.renderOrder = 2;
    let p = {
        uTime: {
            value: 0
        },
        uProjScale: {
            value: 900
        },
        uMotion: {
            value: 1
        },
        uCoreColor: {
            value: new w(i.spiralCore)
        },
        uGoldColor: {
            value: new w(i.spiralGold)
        }
    }
      , m = nn(c, $t, p)
      , h = new Ce(l(n ? 480 : 860, .65, !0),m);
    return h.name = `Golden stardust ribbon sparkles`,
    h.frustumCulled = !1,
    h.renderOrder = 3,
    {
        dustPoints: f,
        sparkPoints: h,
        dustUniforms: u,
        sparkUniforms: p
    }
}
function gn(e, t, n, r) {
    let i = t ? 175 : 300
      , a = new Float32Array(i * 3)
      , o = new Float32Array(i * 4);
    for (let t = 0; t < i; t++) {
        let r = e[Math.floor(n() * e.length)]
          , i = .72 + n() * .32;
        a[t * 3] = r.x * i + (n() - .5) * .07,
        a[t * 3 + 1] = A.clamp(r.y + (n() - .42) * .08, .48, 4.5600000000000005),
        a[t * 3 + 2] = r.z * i + (n() - .5) * .07;
        let s = n() < .16;
        o[t * 4] = s ? .086 + n() * .042 : .04 + n() * .032,
        o[t * 4 + 1] = n() < .24 ? .72 + n() * .28 : n() * .22,
        o[t * 4 + 2] = 1.15 + n() * 2.1,
        o[t * 4 + 3] = n()
    }
    let s = new S;
    s.setAttribute(`position`, new D(a,3)),
    s.setAttribute(`aStar`, new D(o,4));
    let c = {
        uTime: {
            value: 0
        },
        uProjScale: {
            value: 900
        },
        uMotion: {
            value: 1
        },
        uGlintA: {
            value: new w(r.glintA)
        },
        uGlintB: {
            value: new w(r.glintB)
        }
    }
      , l = nn(en, tn, c)
      , u = new Ce(s,l);
    return u.name = `Canopy fairy starlights`,
    u.renderOrder = 2,
    {
        points: u,
        uniforms: c
    }
}
function _n(e, t=`forest`) {
    let n = Rt(t)
      , r = n.theme.shape
      , a = new ie;
    a.name = `Starlight particle tree (${r})`;
    let o = Be([...r].reduce( (e, t) => e * 37 + t.charCodeAt(0), 31947))
      , s = fn(r, e, o)
      , c = pn(r, s.coreScale, n)
      , l = mn(e, s.trunkHeight, s.trunkWoodCloud, o)
      , u = () => ({
        uTime: {
            value: 0
        },
        uProjScale: {
            value: 900
        },
        uMotion: {
            value: 1
        },
        uBandCount: {
            value: n.count
        },
        uSwirlMode: {
            value: n.theme.swirlMode ?? 0
        },
        uShadowFloor: {
            value: n.theme.shadowFloor
        },
        uTipLift: {
            value: n.theme.tipLift
        },
        uTipTint: {
            value: new w(n.theme.tipTint)
        },
        uInner: {
            value: n.inner.map(e => e.clone())
        },
        uOuter: {
            value: n.outer.map(e => e.clone())
        }
    })
      , d = u()
      , f = u()
      , p = new Ae({
        vertexShader: Ht,
        fragmentShader: Ut,
        uniforms: d,
        transparent: !1,
        depthWrite: !0,
        toneMapped: !0
    })
      , m = new Ae({
        vertexShader: Wt,
        fragmentShader: Gt,
        uniforms: f,
        transparent: !0,
        depthWrite: !1,
        depthTest: !0,
        toneMapped: !0
    })
      , h = new Ce(Bt(s.coreCloud),p);
    h.name = `Particle foliage needles`;
    let g = new Ce(Bt(s.veilCloud),m);
    g.name = `Particle foliage halo`,
    g.renderOrder = 0;
    let _ = hn(r, s, e, o, n.theme)
      , v = gn(s.outerTips, e, o, n.theme);
    a.add(c.mesh, l.group, h, g, v.points, _.dustPoints, _.sparkPoints);
    let y = s.outerTips;
    function b(e, t) {
        let n = t + .065
          , i = Math.max(.14, zt(r, n))
          , a = Math.sin(e)
          , o = Math.cos(e)
          , s = 1 / 0
          , c = y[0];
        for (let e of y) {
            if (e.y < t)
                continue;
            let r = a * e.x + o * e.z
              , l = o * e.x - a * e.z
              , u = 2 * (e.y - n) ** 2 + 2.8 * l ** 2 + (r - i) ** 2;
            u < s && (s = u,
            c = e)
        }
        return c
    }
    function x(e, t) {
        let n = new _e;
        n.name = e,
        n.position.copy(t),
        a.add(n)
    }
    let S = i.map( ([e,t], n) => {
        let r = e * Math.PI / 180
          , i = z - t * 4.07 - .065 + .11 * Math.cos(2 * r - t * B)
          , a = b(r, i);
        return x(`WishHook${String(n).padStart(2, `0`)}`, a),
        {
            x: a.x,
            y: a.y,
            z: a.z,
            angle: r,
            mountY: i
        }
    }
    )
      , C = new N(0,z,0);
    x(`TreeTip`, C),
    x(`CrownRadius`, new N(Nt,0,0));
    function ee(e, t, n, r) {
        let i = 0
          , a = .04;
        for (let o of y) {
            if (o.y < n - a || o.y > t + a)
                continue;
            let s = Math.hypot(o.x, o.z);
            if (s < .05)
                continue;
            let c = Math.atan2(o.x, o.z);
            Math.abs(Math.atan2(Math.sin(c - e), Math.cos(c - e))) <= Math.atan2(r * .45, s) + .05 && (i = Math.max(i, s * 1.03))
        }
        return i
    }
    let te = t;
    function T(e) {
        if (e === te)
            return;
        te = e;
        let t = Rt(e);
        for (let e of [d, f]) {
            e.uBandCount.value = t.count,
            e.uSwirlMode.value = t.theme.swirlMode ?? 0,
            e.uShadowFloor.value = t.theme.shadowFloor,
            e.uTipLift.value = t.theme.tipLift,
            e.uTipTint.value.set(t.theme.tipTint);
            for (let n = 0; n < Ft; n++)
                e.uInner.value[n].copy(t.inner[n]),
                e.uOuter.value[n].copy(t.outer[n])
        }
        c.uniforms.uBandCount.value = t.count,
        c.uniforms.uCoreTint.value = t.theme.coreTint;
        for (let e = 0; e < Ft; e++)
            c.uniforms.uInner.value[e].copy(t.inner[e]);
        _.dustUniforms.uCoreColor.value.set(t.theme.spiralCore),
        _.dustUniforms.uGoldColor.value.set(t.theme.spiralGold),
        _.dustUniforms.uAmberColor.value.set(t.theme.spiralAmber),
        _.sparkUniforms.uCoreColor.value.set(t.theme.spiralCore),
        _.sparkUniforms.uGoldColor.value.set(t.theme.spiralGold),
        v.uniforms.uGlintA.value.set(t.theme.glintA),
        v.uniforms.uGlintB.value.set(t.theme.glintB)
    }
    function ne(e, t, n) {
        d.uTime.value = e,
        d.uProjScale.value = t,
        d.uMotion.value = n,
        f.uTime.value = e,
        f.uProjScale.value = t,
        f.uMotion.value = n,
        l.material.uniforms.uProjScale.value = t,
        _.dustUniforms.uTime.value = e,
        _.dustUniforms.uProjScale.value = t,
        _.dustUniforms.uMotion.value = n,
        _.sparkUniforms.uTime.value = e,
        _.sparkUniforms.uProjScale.value = t,
        _.sparkUniforms.uMotion.value = n,
        v.uniforms.uTime.value = e,
        v.uniforms.uProjScale.value = t,
        v.uniforms.uMotion.value = n
    }
    return {
        group: a,
        shape: r,
        height: z,
        tip: C,
        radius: Nt,
        hang: e => S[e % S.length],
        paint: T,
        update: ne,
        clearance: ee
    }
}
var vn = {
    lacquer: {
        roughness: .32,
        clearcoat: .62,
        clearcoatRoughness: .19,
        envMapIntensity: .95
    },
    ceramic: {
        roughness: .49,
        clearcoat: .28,
        clearcoatRoughness: .25,
        specularIntensity: .66
    },
    pearl: {
        roughness: .28,
        clearcoat: .55,
        clearcoatRoughness: .17,
        iridescence: .43,
        sheen: .26,
        sheenRoughness: .46,
        sheenLift: .08
    },
    gold: {
        roughness: .34,
        metalness: .88,
        envMapIntensity: 1.16
    },
    silver: {
        roughness: .29,
        metalness: .92,
        envMapIntensity: 1.1
    },
    wood: {
        roughness: .83,
        specularIntensity: .24
    },
    plush: {
        roughness: .97,
        specularIntensity: .15,
        sheen: .76,
        sheenRoughness: .75,
        sheenLift: .065
    },
    satin: {
        roughness: .55,
        specularIntensity: .48,
        sheen: .6,
        sheenRoughness: .45,
        sheenLift: .08
    },
    velvet: {
        roughness: .94,
        specularIntensity: .18,
        sheen: .85,
        sheenRoughness: .6,
        sheenLift: .07
    },
    paper: {
        roughness: .81,
        specularIntensity: .32
    },
    crystal: {
        roughness: .16,
        clearcoat: .48,
        clearcoatRoughness: .11,
        iridescence: .12,
        envMapIntensity: 1.16
    },
    glass: {
        roughness: .11,
        clearcoat: .62,
        clearcoatRoughness: .1,
        opacity: .31,
        envMapIntensity: 1.22
    },
    foliage: {
        roughness: .92,
        specularIntensity: .19
    },
    snow: {
        roughness: .94,
        specularIntensity: .25,
        sheen: .21,
        sheenRoughness: .77,
        sheenLift: .06
    },
    frost: {
        roughness: .89,
        specularIntensity: .24,
        sheen: .18,
        sheenRoughness: .72,
        sheenLift: .07
    },
    light: {
        roughness: .35,
        glow: 1.2
    }
}
  , yn = new w(`#ffffff`);
function bn(e) {
    let t = e.split(`·`)[0].trim().toLowerCase();
    return Object.hasOwn(vn, t) ? vn[t] : void 0
}
function xn(e, t) {
    let n = e.color.clone()
      , r = new he({
        name: e.name,
        color: n,
        vertexColors: e.vertexColors,
        side: e.side,
        normalMap: e.normalMap,
        normalScale: e.normalScale.clone(),
        roughness: t.roughness,
        metalness: t.metalness ?? 0,
        clearcoat: t.clearcoat ?? 0,
        clearcoatRoughness: t.clearcoatRoughness ?? 0,
        specularIntensity: t.specularIntensity ?? 1,
        envMapIntensity: t.envMapIntensity ?? 1,
        iridescence: t.iridescence ?? 0,
        iridescenceIOR: 1.32,
        iridescenceThicknessRange: [180, 520]
    });
    if (t.sheen) {
        r.sheen = t.sheen,
        r.sheenRoughness = t.sheenRoughness ?? .5;
        let i = e.vertexColors ? /#([0-9a-f]{6})/i.exec(e.name)?.[1] : void 0;
        r.sheenColor = (i ? new w(`#${i}`) : n.clone()).lerp(yn, t.sheenLift ?? .4)
    }
    return t.opacity !== void 0 && (r.transparent = !0,
    r.opacity = t.opacity,
    r.depthWrite = !1),
    t.glow && (r.emissive = n.clone(),
    r.emissiveIntensity = t.glow,
    r.toneMapped = !1),
    r
}
var Sn = new WeakMap;
function Cn(e) {
    e.traverse(e => {
        if (!(e instanceof j))
            return;
        let t = e => {
            let t = Sn.get(e);
            if (t)
                return t;
            let n = bn(e.name);
            if (!n || !(`color` in e))
                return e;
            let r = xn(e, n);
            return Sn.set(e, r),
            e.dispose(),
            r
        }
        ;
        e.material = Array.isArray(e.material) ? e.material.map(t) : t(e.material),
        e.castShadow = !(Array.isArray(e.material) ? e.material.some(e => e.transparent) : e.material.transparent),
        e.receiveShadow = !0
    }
    )
}
var wn = class {
    compact;
    controller = new AbortController;
    parser;
    decoder;
    constructor(e) {
        this.compact = e
    }
    getParser() {
        return this.parser ??= Promise.all([p( () => import(`./GLTFLoader-Bys75qdO.js`), __vite__mapDeps([0, 1])), p( () => import(`./DRACOLoader-CdJuVh_S.js`), __vite__mapDeps([2, 1]))]).then( ([{GLTFLoader: e},{DRACOLoader: t}]) => {
            let n = new t().setDecoderPath(`${d}/draco/`).setDecoderConfig({
                type: `wasm`
            }).setWorkerLimit(this.compact ? 1 : 3);
            return this.decoder = n,
            new e().setDRACOLoader(n)
        }
        )
    }
    async load(e) {
        let t = this.controller.signal;
        if (t.aborted)
            return;
        let n = new AbortController
          , r = window.setTimeout( () => n.abort(), 4200);
        try {
            let[r,i] = await Promise.all([this.getParser(), fetch(`${d}/${e}.glb`, {
                signal: AbortSignal.any([t, n.signal])
            })]);
            if (!i.ok || t.aborted)
                return;
            let a = await i.arrayBuffer();
            if (t.aborted)
                return;
            let {scene: o} = await r.parseAsync(a, ``);
            return Cn(o),
            o
        } catch {
            return
        } finally {
            window.clearTimeout(r)
        }
    }
    dispose() {
        this.controller.abort(),
        this.decoder?.dispose()
    }
}
  , Tn = new N
  , En = new N;
function Dn(e, t, n, r, i, a) {
    let o = Math.hypot(n.x, n.z);
    e.clearance && (o = Math.max(o, e.clearance(n.angle, r, i, a)));
    let s = Math.atan2(a / 2, Math.max(.12, o))
      , c = Math.max(1, Math.ceil((r - i) / .05))
      , l = new De;
    l.firstHitOnly = !0;
    for (let a of [-1, -.5, 0, .5, 1]) {
        let u = n.angle + s * a
          , d = Math.sin(u)
          , f = Math.cos(u);
        En.set(-d, 0, -f).transformDirection(e.group.matrixWorld);
        for (let n = 0; n <= c; n++) {
            let a = i + (r - i) * n / c;
            Tn.set(d * (e.radius + 1), a, f * (e.radius + 1)).applyMatrix4(e.group.matrixWorld),
            l.set(Tn, En);
            let s = t?.raycast(l)[0];
            if (s) {
                let t = e.group.worldToLocal(s.point);
                o = Math.max(o, Math.hypot(t.x, t.z))
            }
        }
    }
    return o + .048 + a * .2
}
var On = 1.25
  , kn = 65535
  , An = 2 ** -24
  , jn = Symbol(`SKIP_GENERATION`)
  , Mn = {
    strategy: 0,
    maxDepth: 40,
    targetLeafSize: 10,
    useSharedArrayBuffer: !1,
    setBoundingBox: !0,
    onProgress: null,
    indirect: !1,
    verbose: !0,
    range: null,
    [jn]: !1
};
function H(e, t, n) {
    return n.min.x = t[e],
    n.min.y = t[e + 1],
    n.min.z = t[e + 2],
    n.max.x = t[e + 3],
    n.max.y = t[e + 4],
    n.max.z = t[e + 5],
    n
}
function Nn(e) {
    let t = -1
      , n = -1 / 0;
    for (let r = 0; r < 3; r++) {
        let i = e[r + 3] - e[r];
        i > n && (n = i,
        t = r)
    }
    return t
}
function Pn(e, t, n) {
    for (let r = 0; r < 3; r++) {
        let i = t[e + 2 * r]
          , a = t[e + 2 * r + 1]
          , o = i - a
          , s = i + a;
        o < n[r] && (n[r] = o),
        s > n[r + 3] && (n[r + 3] = s)
    }
}
function Fn(e) {
    let t = e[3] - e[0]
      , n = e[4] - e[1]
      , r = e[5] - e[2];
    return 2 * (t * n + n * r + r * t)
}
function U(e, t) {
    return t[e + 15] === kn
}
function W(e, t) {
    return t[e + 6]
}
function G(e, t) {
    return t[e + 14]
}
function K(e) {
    return e + 8
}
function q(e, t) {
    return e + t[e + 6] * 8
}
function In(e, t) {
    return t[e + 7]
}
function J(e) {
    return e
}
function Ln(e, t, n, r, i) {
    let a = 1 / 0
      , o = 1 / 0
      , s = 1 / 0
      , c = -1 / 0
      , l = -1 / 0
      , u = -1 / 0
      , d = 1 / 0
      , f = 1 / 0
      , p = 1 / 0
      , m = -1 / 0
      , h = -1 / 0
      , g = -1 / 0
      , _ = e.offset || 0;
    for (let r = (t - _) * 6, i = (t + n - _) * 6; r < i; r += 6) {
        let t = e[r + 0]
          , n = e[r + 1]
          , i = t - n
          , _ = t + n;
        i < a && (a = i),
        _ > c && (c = _),
        t < d && (d = t),
        t > m && (m = t);
        let v = e[r + 2]
          , y = e[r + 3]
          , b = v - y
          , x = v + y;
        b < o && (o = b),
        x > l && (l = x),
        v < f && (f = v),
        v > h && (h = v);
        let S = e[r + 4]
          , C = e[r + 5]
          , w = S - C
          , ee = S + C;
        w < s && (s = w),
        ee > u && (u = ee),
        S < p && (p = S),
        S > g && (g = S)
    }
    r[0] = a,
    r[1] = o,
    r[2] = s,
    r[3] = c,
    r[4] = l,
    r[5] = u,
    i[0] = d,
    i[1] = f,
    i[2] = p,
    i[3] = m,
    i[4] = h,
    i[5] = g
}
var Rn = 8
  , zn = 8
  , Bn = new Int32Array(Rn)
  , Vn = new Float32Array(48)
  , Hn = new Float32Array(48)
  , Un = new Float32Array(6)
  , Wn = new Float32Array(6)
  , Gn = new Int32Array(zn)
  , Kn = new Float32Array(48);
function qn(e, t, n, r) {
    for (let i = 0; i < 3; i++) {
        let a = t[e + 2 * i]
          , o = t[e + 2 * i + 1]
          , s = a - o
          , c = a + o;
        s < n[r + i] && (n[r + i] = s),
        c > n[r + i + 3] && (n[r + i + 3] = c)
    }
}
function Jn(e, t) {
    let n = e[t + 3] - e[t]
      , r = e[t + 4] - e[t + 1]
      , i = e[t + 5] - e[t + 2];
    return 2 * (n * r + r * i + i * n)
}
function Yn(e, t, n, r, i, a) {
    let o = -1
      , s = 0;
    if (a === 0)
        o = Nn(t),
        o !== -1 && (s = (t[o] + t[o + 3]) / 2);
    else if (a === 1)
        o = Nn(e),
        o !== -1 && (s = Xn(n, r, i, o));
    else if (a === 2) {
        let a = Fn(e)
          , c = On * i
          , l = n.offset || 0
          , u = (r - l) * 6
          , d = (r + i - l) * 6;
        for (let e = 0; e < 3; e++) {
            let r = t[e]
              , l = (t[e + 3] - r) / Rn;
            if (i < zn) {
                for (let t = 0; t < i; t++) {
                    let r = u + t * 6
                      , i = n[r + 2 * e]
                      , a = t;
                    for (; a > 0 && n[Gn[a - 1] + 2 * e] > i; )
                        Gn[a] = Gn[a - 1],
                        a--;
                    Gn[a] = r
                }
                for (let e = 0; e < 3; e++)
                    Un[e] = 1 / 0,
                    Un[e + 3] = -1 / 0,
                    Wn[e] = 1 / 0,
                    Wn[e + 3] = -1 / 0;
                for (let e = i - 1; e >= 0; e--)
                    Pn(Gn[e], n, Wn),
                    Kn.set(Wn, e * 6);
                for (let t = 0; t < i - 1; t++) {
                    Pn(Gn[t], n, Un);
                    let r = n[Gn[t + 1] + 2 * e];
                    if (n[Gn[t] + 2 * e] === r)
                        continue;
                    let l = t + 1
                      , u = i - l
                      , d = Fn(Un) / a
                      , f = Jn(Kn, l * 6) / a
                      , p = 1 + On * (d * l + f * u);
                    p < c && (o = e,
                    c = p,
                    s = r)
                }
            } else {
                for (let e = 0; e < Rn; e++) {
                    Bn[e] = 0;
                    for (let t = 0; t < 3; t++)
                        Vn[e * 6 + t] = 1 / 0,
                        Vn[e * 6 + t + 3] = -1 / 0
                }
                for (let t = u; t < d; t += 6) {
                    let i = ~~((n[t + 2 * e] - r) / l);
                    i >= Rn && (i = 7),
                    Bn[i]++,
                    qn(t, n, Vn, i * 6)
                }
                for (let e = 0; e < 6; e++)
                    Hn[42 + e] = Vn[42 + e];
                for (let e = 6; e >= 0; e--) {
                    let t = e * 6
                      , n = t + 6;
                    for (let e = 0; e < 3; e++)
                        Hn[t + e] = Math.min(Vn[t + e], Hn[n + e]),
                        Hn[t + e + 3] = Math.max(Vn[t + e + 3], Hn[n + e + 3])
                }
                let t = 0;
                for (let n = 0; n < 7; n++) {
                    let u = n * 6
                      , d = Bn[n];
                    if (d !== 0)
                        for (let e = 0; e < 3; e++)
                            t === 0 ? (Un[e] = Vn[u + e],
                            Un[e + 3] = Vn[u + e + 3]) : (Un[e] = Math.min(Un[e], Vn[u + e]),
                            Un[e + 3] = Math.max(Un[e + 3], Vn[u + e + 3]));
                    t += d;
                    let f = 0
                      , p = 0;
                    t !== 0 && (f = Fn(Un) / a);
                    let m = i - t;
                    m !== 0 && (p = Jn(Hn, u + 6) / a);
                    let h = 1 + On * (f * t + p * m);
                    h < c && (o = e,
                    c = h,
                    s = r + l + n * l)
                }
            }
        }
    } else
        console.warn(`BVH: Invalid build strategy value ${a} used.`);
    return {
        axis: o,
        pos: s
    }
}
function Xn(e, t, n, r) {
    let i = 0
      , a = e.offset;
    for (let o = t, s = t + n; o < s; o++)
        i += e[(o - a) * 6 + r * 2];
    return i / n
}
function Zn(e, t, n, r, i, a) {
    let o = r
      , s = r + i - 1
      , c = a.pos
      , l = a.axis * 2
      , u = n.offset || 0;
    for (; ; ) {
        for (; o <= s && n[(o - u) * 6 + l] < c; )
            o++;
        for (; o <= s && n[(s - u) * 6 + l] >= c; )
            s--;
        if (o < s) {
            for (let n = 0; n < t; n++) {
                let r = e[o * t + n];
                e[o * t + n] = e[s * t + n],
                e[s * t + n] = r
            }
            for (let e = 0; e < 6; e++) {
                let t = o - u
                  , r = s - u
                  , i = n[t * 6 + e];
                n[t * 6 + e] = n[r * 6 + e],
                n[r * 6 + e] = i
            }
            o++,
            s--
        } else
            return o
    }
}
var Qn = 2 ** 32
  , $n = new Float32Array(6)
  , er = new Float32Array(6);
function tr(e, t, n, r, i, a) {
    let {maxDepth: o, verbose: s, targetLeafSize: c, _strictLeafSize: l=1 / 0, strategy: u, onProgress: d, useSharedArrayBuffer: f=!1} = i
      , p = e.primitiveBuffer
      , m = e.primitiveBufferStride
      , h = new (f ? SharedArrayBuffer : ArrayBuffer)(32 * Math.max(1, 2 * Math.ceil(r) - 1))
      , g = new Float32Array(h)
      , _ = new Uint32Array(h)
      , v = new Uint16Array(h)
      , y = 0
      , b = !1;
    return Ln(t, n, r, $n, er),
    C(n, r, 0),
    h.slice(0, y * 32);
    function x(e) {
        d && d((e - a.offset) / a.count)
    }
    function S(e, t, n) {
        let r = e * 2;
        _[e + 6] = t,
        v[r + 14] = n,
        v[r + 15] = kn,
        x(t + n)
    }
    function C(e, n, r) {
        let i = y++
          , a = i * 8;
        g.set($n, a),
        !b && r >= o && (b = !0,
        s && console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));
        let d = n > l;
        if (n <= c && !d || r >= o) {
            S(a, e, n);
            return
        }
        let f = Yn($n, er, t, e, n, u)
          , h = f.axis === -1 ? -1 : Zn(p, m, t, e, n, f);
        if (f.axis === -1 || h === e || h === e + n) {
            if (!d) {
                S(a, e, n);
                return
            }
            f.axis = Math.max(0, Nn($n)),
            h = e + Math.max(1, Math.floor(n / 2))
        }
        _[a + 7] = f.axis;
        let v = h - e;
        Ln(t, e, v, $n, er),
        C(e, v, r + 1);
        let x = y - i;
        if (x > Qn)
            throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);
        _[a + 6] = x;
        let w = n - v;
        Ln(t, h, w, $n, er),
        C(h, w, r + 1)
    }
}
function nr(e, t) {
    let n = e.getRootRanges(t.range)
      , r = n[0]
      , i = n[n.length - 1]
      , a = {
        offset: r.offset,
        count: i.offset + i.count - r.offset
    }
      , o = new Float32Array(6 * a.count);
    o.offset = a.offset,
    e.computePrimitiveBounds(a.offset, a.count, o),
    e._roots = n.map(n => tr(e, o, n.offset, n.count, t, a))
}
var rr = class {
    constructor(e) {
        this._getNewPrimitive = e,
        this._primitives = []
    }
    getPrimitive() {
        let e = this._primitives;
        return e.length === 0 ? this._getNewPrimitive() : e.pop()
    }
    releasePrimitive(e) {
        this._primitives.push(e)
    }
}
, Y = new class {
    constructor() {
        this.float32Array = null,
        this.uint16Array = null,
        this.uint32Array = null;
        let e = []
          , t = null;
        this.setBuffer = n => {
            t && e.push(t),
            t = n,
            this.float32Array = new Float32Array(n),
            this.uint16Array = new Uint16Array(n),
            this.uint32Array = new Uint32Array(n)
        }
        ,
        this.clearBuffer = () => {
            t = null,
            this.float32Array = null,
            this.uint16Array = null,
            this.uint32Array = null,
            e.length !== 0 && this.setBuffer(e.pop())
        }
    }
}
, ir, ar, or = [], sr = new rr( () => new y);
function cr(e, t, n, r, i, a) {
    ir = sr.getPrimitive(),
    ar = sr.getPrimitive(),
    or.push(ir, ar),
    Y.setBuffer(e._roots[t]);
    let o = lr(0, e.geometry, n, r, i, a);
    Y.clearBuffer(),
    sr.releasePrimitive(ir),
    sr.releasePrimitive(ar),
    or.pop(),
    or.pop();
    let s = or.length;
    return s > 0 && (ar = or[s - 1],
    ir = or[s - 2]),
    o
}
function lr(e, t, n, r, i=null, a=0, o=0) {
    let {float32Array: s, uint16Array: c, uint32Array: l} = Y
      , u = e * 2;
    if (U(u, c)) {
        let t = W(e, l)
          , n = G(u, c);
        return H(J(e), s, ir),
        r(t, n, !1, o, a + e / 8, ir)
    }
    {
        let u = K(e), d = q(e, l), f = u, p = d, m, h, g, _;
        if (i && (g = ir,
        _ = ar,
        H(J(f), s, g),
        H(J(p), s, _),
        m = i(g),
        h = i(_),
        h < m)) {
            f = d,
            p = u;
            let e = m;
            m = h,
            h = e,
            g = _
        }
        g || (g = ir,
        H(J(f), s, g));
        let v = U(f * 2, c), y = n(g, v, m, o + 1, a + f / 8), b;
        if (y === 2) {
            let e = w(f);
            b = r(e, ee(f) - e, !0, o + 1, a + f / 8, g)
        } else
            b = y && lr(f, t, n, r, i, a, o + 1);
        if (b)
            return !0;
        _ = ar,
        H(J(p), s, _);
        let x = U(p * 2, c), S = n(_, x, h, o + 1, a + p / 8), C;
        if (S === 2) {
            let e = w(p);
            C = r(e, ee(p) - e, !0, o + 1, a + p / 8, _)
        } else
            C = S && lr(p, t, n, r, i, a, o + 1);
        return !!C;
        function w(e) {
            let {uint16Array: t, uint32Array: n} = Y
              , r = e * 2;
            for (; !U(r, t); )
                e = K(e),
                r = e * 2;
            return W(e, n)
        }
        function ee(e) {
            let {uint16Array: t, uint32Array: n} = Y
              , r = e * 2;
            for (; !U(r, t); )
                e = q(e, n),
                r = e * 2;
            return W(e, n) + G(r, t)
        }
    }
}
var ur = new Y.constructor
  , dr = new Y.constructor
  , fr = new rr( () => new y)
  , pr = new y
  , mr = new y
  , hr = new y
  , gr = new y
  , _r = !1;
function vr(e, t, n, r) {
    if (_r)
        throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);
    _r = !0;
    let i = e._roots, a = t._roots, o, s = 0, c = 0, l = new fe().copy(n).invert();
    for (let e = 0, t = i.length; e < t; e++) {
        ur.setBuffer(i[e]),
        c = 0;
        let t = fr.getPrimitive();
        H(J(0), ur.float32Array, t),
        t.applyMatrix4(l);
        for (let e = 0, i = a.length; e < i && (dr.setBuffer(a[e]),
        o = yr(0, 0, n, l, r, s, c, 0, 0, t),
        dr.clearBuffer(),
        c += a[e].byteLength / 32,
        !o); e++)
            ;
        if (fr.releasePrimitive(t),
        ur.clearBuffer(),
        s += i[e].byteLength / 32,
        o)
            break
    }
    return _r = !1,
    o
}
function yr(e, t, n, r, i, a=0, o=0, s=0, c=0, l=null, u=!1) {
    let d, f;
    u ? (d = dr,
    f = ur) : (d = ur,
    f = dr);
    let p = d.float32Array
      , m = d.uint32Array
      , h = d.uint16Array
      , g = f.float32Array
      , _ = f.uint32Array
      , v = f.uint16Array
      , y = e * 2
      , b = t * 2
      , x = U(y, h)
      , S = U(b, v)
      , C = !1;
    if (S && x)
        C = u ? i(W(t, _), G(t * 2, v), W(e, m), G(e * 2, h), c, o + t / 8, s, a + e / 8) : i(W(e, m), G(e * 2, h), W(t, _), G(t * 2, v), s, a + e / 8, c, o + t / 8);
    else if (S) {
        let l = fr.getPrimitive();
        H(J(t), g, l),
        l.applyMatrix4(n);
        let d = K(e)
          , f = q(e, m);
        H(J(d), p, pr),
        H(J(f), p, mr);
        let h = l.intersectsBox(pr)
          , _ = l.intersectsBox(mr);
        C = h && yr(t, d, r, n, i, o, a, c, s + 1, l, !u) || _ && yr(t, f, r, n, i, o, a, c, s + 1, l, !u),
        fr.releasePrimitive(l)
    } else {
        let d = K(t)
          , f = q(t, _);
        H(J(d), g, hr),
        H(J(f), g, gr);
        let h = l.intersectsBox(hr)
          , v = l.intersectsBox(gr);
        if (h && v)
            C = yr(e, d, n, r, i, a, o, s, c + 1, l, u) || yr(e, f, n, r, i, a, o, s, c + 1, l, u);
        else if (h) {
            if (x)
                C = yr(e, d, n, r, i, a, o, s, c + 1, l, u);
            else {
                let t = fr.getPrimitive();
                t.copy(hr).applyMatrix4(n);
                let l = K(e)
                  , f = q(e, m);
                H(J(l), p, pr),
                H(J(f), p, mr);
                let h = t.intersectsBox(pr)
                  , g = t.intersectsBox(mr);
                C = h && yr(d, l, r, n, i, o, a, c, s + 1, t, !u) || g && yr(d, f, r, n, i, o, a, c, s + 1, t, !u),
                fr.releasePrimitive(t)
            }
        } else if (v) {
            if (x)
                C = yr(e, f, n, r, i, a, o, s, c + 1, l, u);
            else {
                let t = fr.getPrimitive();
                t.copy(gr).applyMatrix4(n);
                let l = K(e)
                  , d = q(e, m);
                H(J(l), p, pr),
                H(J(d), p, mr);
                let h = t.intersectsBox(pr)
                  , g = t.intersectsBox(mr);
                C = h && yr(f, l, r, n, i, o, a, c, s + 1, t, !u) || g && yr(f, d, r, n, i, o, a, c, s + 1, t, !u),
                fr.releasePrimitive(t)
            }
        }
    }
    return C
}
var br = new class {
    constructor() {
        let e = null
          , t = null
          , n = null
          , r = !1;
        this.root = null,
        this.buffer = null,
        this.uint32Array = null,
        this.uint16Array = null,
        this.setBVH = (i, a) => {
            if (r)
                throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);
            this.root = a,
            this.buffer = e = i._roots[a],
            this.uint16Array = n = new Uint16Array(e),
            this.uint32Array = t = new Uint32Array(e)
        }
        ,
        this.reset = () => {
            this.root = null,
            this.buffer = e = null,
            this.uint16Array = n = null,
            this.uint32Array = t = null
        }
        ,
        this.getRangeStart = e => {
            let r = e * 2;
            for (; !U(r, n); )
                e = K(e),
                r = e * 2;
            return W(e, t)
        }
        ,
        this.getRangeEnd = e => {
            let r = e * 2;
            for (; !U(r, n); )
                e = q(e, t),
                r = e * 2;
            return W(e, t) + G(r, n)
        }
        ;
        let i = (e, r, a) => {
            let o = U(r * 2, n);
            if (!e(a, o, r) && !o) {
                let n = K(r)
                  , o = q(r, t);
                i(e, n, a + 1),
                i(e, o, a + 1)
            }
        }
        ;
        this.traverseBuffer = e => {
            if (r)
                throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);
            r = !0;
            try {
                i(e, 0, 0)
            } finally {
                r = !1
            }
        }
        ,
        this.traverse = r => {
            this.traverseBuffer( (i, a, o) => {
                if (a) {
                    let s = o * 2
                      , c = t[o + 6]
                      , l = n[s + 14];
                    return r(i, a, new Float32Array(e,o * 4,6), c, l)
                }
                {
                    let n = In(o, t);
                    return r(i, a, new Float32Array(e,o * 4,6), n)
                }
            }
            )
        }
    }
}
  , xr = new y
  , Sr = new Float32Array(6)
  , Cr = class {
    constructor() {
        this._roots = null,
        this.primitiveBuffer = null,
        this.primitiveBufferStride = null
    }
    init(e) {
        e = {
            ...Mn,
            ...e
        },
        `maxLeafSize` in e && (console.warn(`BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.`),
        e = {
            ...e,
            targetLeafSize: e.maxLeafSize
        }),
        nr(this, e)
    }
    getRootRanges() {
        throw Error(`BVH: getRootRanges() not implemented`)
    }
    writePrimitiveBounds() {
        throw Error(`BVH: writePrimitiveBounds() not implemented`)
    }
    writePrimitiveRangeBounds(e, t, n, r) {
        let i = 1 / 0
          , a = 1 / 0
          , o = 1 / 0
          , s = -1 / 0
          , c = -1 / 0
          , l = -1 / 0;
        for (let n = e, r = e + t; n < r; n++) {
            this.writePrimitiveBounds(n, Sr, 0);
            let[e,t,r,u,d,f] = Sr;
            e < i && (i = e),
            u > s && (s = u),
            t < a && (a = t),
            d > c && (c = d),
            r < o && (o = r),
            f > l && (l = f)
        }
        return n[r + 0] = i,
        n[r + 1] = a,
        n[r + 2] = o,
        n[r + 3] = s,
        n[r + 4] = c,
        n[r + 5] = l,
        n
    }
    computePrimitiveBounds(e, t, n) {
        let r = n.offset || 0;
        for (let i = e, a = e + t; i < a; i++) {
            this.writePrimitiveBounds(i, Sr, 0);
            let[e,t,a,o,s,c] = Sr
              , l = (e + o) / 2
              , u = (t + s) / 2
              , d = (a + c) / 2
              , f = (o - e) / 2
              , p = (s - t) / 2
              , m = (c - a) / 2
              , h = (i - r) * 6;
            n[h + 0] = l,
            n[h + 1] = f + (Math.abs(l) + f) * An,
            n[h + 2] = u,
            n[h + 3] = p + (Math.abs(u) + p) * An,
            n[h + 4] = d,
            n[h + 5] = m + (Math.abs(d) + m) * An
        }
        return n
    }
    shiftPrimitiveOffsets(e) {
        let t = this._indirectBuffer;
        if (t)
            for (let n = 0, r = t.length; n < r; n++)
                t[n] += e;
        else {
            let t = this._roots;
            for (let n = 0; n < t.length; n++) {
                let r = t[n]
                  , i = new Uint32Array(r)
                  , a = new Uint16Array(r)
                  , o = r.byteLength / 32;
                for (let t = 0; t < o; t++) {
                    let n = 8 * t;
                    U(2 * n, a) && (i[n + 6] += e)
                }
            }
        }
    }
    traverse(e, t=0) {
        br.setBVH(this, t),
        br.traverse(e),
        br.reset()
    }
    refit() {
        let e = this._roots;
        for (let t = 0, n = e.length; t < n; t++) {
            let n = e[t]
              , r = new Uint32Array(n)
              , i = new Uint16Array(n)
              , a = new Float32Array(n)
              , o = n.byteLength / 32;
            for (let e = o - 1; e >= 0; e--) {
                let t = e * 8
                  , n = t * 2;
                if (U(n, i)) {
                    let e = W(t, r)
                      , o = G(n, i);
                    this.writePrimitiveRangeBounds(e, o, Sr, 0),
                    a.set(Sr, t)
                } else {
                    let e = K(t)
                      , n = q(t, r);
                    for (let r = 0; r < 3; r++) {
                        let i = a[e + r]
                          , o = a[e + r + 3]
                          , s = a[n + r]
                          , c = a[n + r + 3];
                        a[t + r] = i < s ? i : s,
                        a[t + r + 3] = o > c ? o : c
                    }
                }
            }
        }
    }
    getBoundingBox(e) {
        return e.makeEmpty(),
        this._roots.forEach(t => {
            H(0, new Float32Array(t), xr),
            e.union(xr)
        }
        ),
        e
    }
    shapecast(e) {
        let {boundsTraverseOrder: t, intersectsBounds: n, intersectsRange: r, intersectsPrimitive: i, scratchPrimitive: a, iterate: o} = e;
        if (r && i) {
            let e = r;
            r = (t, n, r, s, c) => e(t, n, r, s, c) ? !0 : o(t, n, this, i, r, s, a)
        } else
            r ||= i ? (e, t, n, r) => o(e, t, this, i, n, r, a) : (e, t, n) => n;
        let s = !1
          , c = 0
          , l = this._roots;
        for (let e = 0, i = l.length; e < i; e++) {
            let i = l[e];
            if (s = cr(this, e, n, r, t, c),
            s)
                break;
            c += i.byteLength / 32
        }
        return s
    }
    bvhcast(e, t, n) {
        let {intersectsRanges: r} = n;
        return vr(this, e, t, r)
    }
}
;
function wr() {
    return typeof SharedArrayBuffer < `u`
}
function Tr(e) {
    return e.index ? e.index.count : e.attributes.position.count
}
function Er(e) {
    return Tr(e) / 3
}
function Dr(e, t=ArrayBuffer) {
    return e > 65535 ? new Uint32Array(new t(4 * e)) : new Uint16Array(new t(2 * e))
}
function Or(e, t) {
    if (!e.index) {
        let n = e.attributes.position.count
          , r = Dr(n, t.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer);
        e.setIndex(new x(r,1));
        for (let e = 0; e < n; e++)
            r[e] = e
    }
}
function kr(e, t, n) {
    let r = Tr(e) / n
      , i = t || e.drawRange
      , a = i.start / n
      , o = (i.start + i.count) / n
      , s = Math.max(0, a)
      , c = Math.min(r, o) - s;
    return {
        offset: Math.floor(s),
        count: Math.floor(c)
    }
}
function Ar(e, t) {
    return e.groups.map(e => ({
        offset: e.start / t,
        count: e.count / t
    }))
}
function jr(e, t, n) {
    let r = kr(e, t, n)
      , i = Ar(e, n);
    if (!i.length)
        return [r];
    let a = []
      , o = r.offset
      , s = r.offset + r.count
      , c = Tr(e) / n
      , l = [];
    for (let e of i) {
        let {offset: t, count: n} = e
          , r = t
          , i = t + (isFinite(n) ? n : c - t);
        r < s && i > o && (l.push({
            pos: Math.max(o, r),
            isStart: !0
        }),
        l.push({
            pos: Math.min(s, i),
            isStart: !1
        }))
    }
    l.sort( (e, t) => e.pos === t.pos ? e.type === `end` ? -1 : 1 : e.pos - t.pos);
    let u = 0
      , d = null;
    for (let e of l) {
        let t = e.pos;
        u !== 0 && t !== d && a.push({
            offset: d,
            count: t - d
        }),
        u += e.isStart ? 1 : -1,
        d = t
    }
    return a
}
function Mr(e, t) {
    let n = e[e.length - 1]
      , r = n.offset + n.count > 2 ** 16
      , i = e.reduce( (e, t) => e + t.count, 0)
      , a = r ? 4 : 2
      , o = t ? new SharedArrayBuffer(i * a) : new ArrayBuffer(i * a)
      , s = r ? new Uint32Array(o) : new Uint16Array(o)
      , c = 0;
    for (let t = 0; t < e.length; t++) {
        let {offset: n, count: r} = e[t];
        for (let e = 0; e < r; e++)
            s[c + e] = n + e;
        c += r
    }
    return s
}
var Nr = class extends Cr {
    get indirect() {
        return !!this._indirectBuffer
    }
    get primitiveStride() {
        return null
    }
    get primitiveBufferStride() {
        return this.indirect ? 1 : this.primitiveStride
    }
    set primitiveBufferStride(e) {}
    get primitiveBuffer() {
        return this.indirect ? this._indirectBuffer : this.geometry.index.array
    }
    set primitiveBuffer(e) {}
    constructor(e, t={}) {
        if (!e.isBufferGeometry)
            throw Error(`BVH: Only BufferGeometries are supported.`);
        if (e.index && e.index.isInterleavedBufferAttribute)
            throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);
        if (t.useSharedArrayBuffer && !wr())
            throw Error(`BVH: SharedArrayBuffer is not available.`);
        super(),
        this.geometry = e,
        this.resolvePrimitiveIndex = t.indirect ? e => this._indirectBuffer[e] : e => e,
        this.primitiveBuffer = null,
        this.primitiveBufferStride = null,
        this._indirectBuffer = null,
        t = {
            ...Mn,
            ...t
        },
        t[jn] || this.init(t)
    }
    init(e) {
        let {geometry: t, primitiveStride: n} = this;
        if (e.indirect) {
            let r = Mr(jr(t, e.range, n), e.useSharedArrayBuffer);
            this._indirectBuffer = r
        } else
            Or(t, e);
        super.init(e),
        !t.boundingBox && e.setBoundingBox && (t.boundingBox = this.getBoundingBox(new y))
    }
    getRootRanges(e) {
        return this.indirect ? [{
            offset: 0,
            count: this._indirectBuffer.length
        }] : jr(this.geometry, e, this.primitiveStride)
    }
    raycastObject3D() {
        throw Error(`BVH: raycastObject3D() not implemented`)
    }
}
  , Pr = class {
    constructor() {
        this.min = 1 / 0,
        this.max = -1 / 0
    }
    setFromPointsField(e, t) {
        let n = 1 / 0
          , r = -1 / 0;
        for (let i = 0, a = e.length; i < a; i++) {
            let a = e[i][t];
            n = a < n ? a : n,
            r = a > r ? a : r
        }
        this.min = n,
        this.max = r
    }
    setFromPoints(e, t) {
        let n = 1 / 0
          , r = -1 / 0;
        for (let i = 0, a = t.length; i < a; i++) {
            let a = t[i]
              , o = e.dot(a);
            n = o < n ? o : n,
            r = o > r ? o : r
        }
        this.min = n,
        this.max = r
    }
    isSeparated(e) {
        return this.min > e.max || e.min > this.max
    }
}
;
Pr.prototype.setFromBox = (function() {
    let e = new N;
    return function(t, n) {
        let r = n.min
          , i = n.max
          , a = 1 / 0
          , o = -1 / 0;
        for (let n = 0; n <= 1; n++)
            for (let s = 0; s <= 1; s++)
                for (let c = 0; c <= 1; c++) {
                    e.x = r.x * n + i.x * (1 - n),
                    e.y = r.y * s + i.y * (1 - s),
                    e.z = r.z * c + i.z * (1 - c);
                    let l = t.dot(e);
                    a = Math.min(l, a),
                    o = Math.max(l, o)
                }
        this.min = a,
        this.max = o
    }
}
)();
var Fr = (function() {
    let e = new N
      , t = new N
      , n = new N;
    return function(r, i, a) {
        let o = r.start
          , s = e
          , c = i.start
          , l = t;
        n.subVectors(o, c),
        e.subVectors(r.end, r.start),
        t.subVectors(i.end, i.start);
        let u = n.dot(l), d = l.dot(s), f = l.dot(l), p = n.dot(s), m = s.dot(s) * f - d * d, h, g;
        h = m === 0 ? 0 : (u * d - p * f) / m,
        g = (u + h * d) / f,
        a.x = h,
        a.y = g
    }
}
)()
  , Ir = (function() {
    let e = new Fe
      , t = new N
      , n = new N;
    return function(r, i, a, o) {
        Fr(r, i, e);
        let s = e.x
          , c = e.y;
        if (s >= 0 && s <= 1 && c >= 0 && c <= 1)
            r.at(s, a),
            i.at(c, o);
        else if (s >= 0 && s <= 1)
            c < 0 ? i.at(0, o) : i.at(1, o),
            r.closestPointToPoint(o, !0, a);
        else if (c >= 0 && c <= 1)
            s < 0 ? r.at(0, a) : r.at(1, a),
            i.closestPointToPoint(a, !0, o);
        else {
            let e;
            e = s < 0 ? r.start : r.end;
            let l;
            l = c < 0 ? i.start : i.end;
            let u = t
              , d = n;
            if (r.closestPointToPoint(l, !0, t),
            i.closestPointToPoint(e, !0, n),
            u.distanceToSquared(l) <= d.distanceToSquared(e)) {
                a.copy(u),
                o.copy(l);
                return
            }
            a.copy(e),
            o.copy(d);
            return
        }
    }
}
)()
  , Lr = (function() {
    let e = new N
      , t = new N
      , n = new be
      , r = new k;
    return function(i, a) {
        let {radius: o, center: s} = i
          , {a: c, b: l, c: u} = a;
        if (r.start = c,
        r.end = l,
        r.closestPointToPoint(s, !0, e).distanceTo(s) <= o || (r.start = c,
        r.end = u,
        r.closestPointToPoint(s, !0, e).distanceTo(s) <= o) || (r.start = l,
        r.end = u,
        r.closestPointToPoint(s, !0, e).distanceTo(s) <= o))
            return !0;
        let d = a.getPlane(n);
        if (Math.abs(d.distanceToPoint(s)) <= o) {
            let e = d.projectPoint(s, t);
            if (a.containsPoint(e))
                return !0
        }
        return !1
    }
}
)()
  , Rr = [`x`, `y`, `z`]
  , zr = 1e-15
  , Br = zr * zr;
function Vr(e) {
    return Math.abs(e) < zr
}
var Hr = class extends M {
    constructor(...e) {
        super(...e),
        this.isExtendedTriangle = !0,
        this.satAxes = [, , , , ].fill().map( () => new N),
        this.satBounds = [, , , , ].fill().map( () => new Pr),
        this.points = [this.a, this.b, this.c],
        this.plane = new be,
        this.isDegenerateIntoSegment = !1,
        this.isDegenerateIntoPoint = !1,
        this.degenerateSegment = new k,
        this.needsUpdate = !0
    }
    intersectsSphere(e) {
        return Lr(e, this)
    }
    update() {
        let e = this.a
          , t = this.b
          , n = this.c
          , r = this.points
          , i = this.satAxes
          , a = this.satBounds
          , o = i[0]
          , s = a[0];
        this.getNormal(o),
        s.setFromPoints(o, r);
        let c = i[1]
          , l = a[1];
        c.subVectors(e, t),
        l.setFromPoints(c, r);
        let u = i[2]
          , d = a[2];
        u.subVectors(t, n),
        d.setFromPoints(u, r);
        let f = i[3]
          , p = a[3];
        f.subVectors(n, e),
        p.setFromPoints(f, r);
        let m = c.length()
          , h = u.length()
          , g = f.length();
        this.isDegenerateIntoPoint = !1,
        this.isDegenerateIntoSegment = !1,
        m < zr ? h < zr || g < zr ? this.isDegenerateIntoPoint = !0 : (this.isDegenerateIntoSegment = !0,
        this.degenerateSegment.start.copy(e),
        this.degenerateSegment.end.copy(n)) : h < zr ? g < zr ? this.isDegenerateIntoPoint = !0 : (this.isDegenerateIntoSegment = !0,
        this.degenerateSegment.start.copy(t),
        this.degenerateSegment.end.copy(e)) : g < zr && (this.isDegenerateIntoSegment = !0,
        this.degenerateSegment.start.copy(n),
        this.degenerateSegment.end.copy(t)),
        this.plane.setFromNormalAndCoplanarPoint(o, e),
        this.needsUpdate = !1
    }
}
;
Hr.prototype.closestPointToSegment = (function() {
    let e = new N
      , t = new N
      , n = new k;
    return function(r, i=null, a=null) {
        this.needsUpdate && this.update();
        let {start: o, end: s} = r, c = this.points, l, u = 1 / 0;
        if (this.plane.distanceToPoint(o) * this.plane.distanceToPoint(s) < 0 && this.plane.intersectLine(r, e) !== null && this.containsPoint(e))
            return i && i.copy(e),
            a && a.copy(e),
            0;
        for (let o = 0; o < 3; o++) {
            let s = (o + 1) % 3;
            n.start.copy(c[o]),
            n.end.copy(c[s]),
            Ir(n, r, e, t),
            l = e.distanceToSquared(t),
            l < u && (u = l,
            i && i.copy(e),
            a && a.copy(t))
        }
        return this.closestPointToPoint(o, e),
        l = o.distanceToSquared(e),
        l < u && (u = l,
        i && i.copy(e),
        a && a.copy(o)),
        this.closestPointToPoint(s, e),
        l = s.distanceToSquared(e),
        l < u && (u = l,
        i && i.copy(e),
        a && a.copy(s)),
        Math.sqrt(u)
    }
}
)(),
Hr.prototype.intersectsTriangle = (function() {
    let e = new Hr
      , t = new Pr
      , n = new Pr
      , r = new N
      , i = new N
      , a = new N
      , o = new N
      , s = new k
      , c = new k
      , l = new N
      , u = new Fe
      , d = new Fe;
    function f(e, i, a, s) {
        let c = r;
        !e.isDegenerateIntoPoint && !e.isDegenerateIntoSegment ? c.copy(e.plane.normal) : c.copy(i.plane.normal);
        let l = e.satBounds
          , u = e.satAxes;
        for (let r = 1; r < 4; r++) {
            let a = l[r]
              , s = u[r];
            if (t.setFromPoints(s, i.points),
            a.isSeparated(t) || (o.copy(c).cross(s),
            t.setFromPoints(o, e.points),
            n.setFromPoints(o, i.points),
            t.isSeparated(n)))
                return !1
        }
        let d = i.satBounds
          , f = i.satAxes;
        for (let r = 1; r < 4; r++) {
            let a = d[r]
              , s = f[r];
            if (t.setFromPoints(s, e.points),
            a.isSeparated(t) || (o.crossVectors(c, s),
            t.setFromPoints(o, e.points),
            n.setFromPoints(o, i.points),
            t.isSeparated(n)))
                return !1
        }
        return a && (s || console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),
        a.start.set(0, 0, 0),
        a.end.set(0, 0, 0)),
        !0
    }
    function p(e, t, n, r, i, a, o, s, c, l, u) {
        let d = o / (o - s);
        l.x = r + (i - r) * d,
        u.start.subVectors(t, e).multiplyScalar(d).add(e),
        d = o / (o - c),
        l.y = r + (a - r) * d,
        u.end.subVectors(n, e).multiplyScalar(d).add(e)
    }
    function m(e, t, n, r, i, a, o, s, c, l, u) {
        if (i > 0)
            p(e.c, e.a, e.b, r, t, n, c, o, s, l, u);
        else if (a > 0)
            p(e.b, e.a, e.c, n, t, r, s, o, c, l, u);
        else if (s * c > 0 || o != 0)
            p(e.a, e.b, e.c, t, n, r, o, s, c, l, u);
        else if (s != 0)
            p(e.b, e.a, e.c, n, t, r, s, o, c, l, u);
        else if (c != 0)
            p(e.c, e.a, e.b, r, t, n, c, o, s, l, u);
        else
            return !0;
        return !1
    }
    function h(e, t, n, i) {
        let a = t.degenerateSegment
          , o = e.plane.distanceToPoint(a.start)
          , s = e.plane.distanceToPoint(a.end);
        return Vr(o) ? Vr(s) ? f(e, t, n, i) : (n && (n.start.copy(a.start),
        n.end.copy(a.start)),
        e.containsPoint(a.start)) : Vr(s) ? (n && (n.start.copy(a.end),
        n.end.copy(a.end)),
        e.containsPoint(a.end)) : e.plane.intersectLine(a, r) != null && (n && (n.start.copy(r),
        n.end.copy(r)),
        e.containsPoint(r))
    }
    function g(e, t, n) {
        let r = t.a;
        return Vr(e.plane.distanceToPoint(r)) && e.containsPoint(r) ? (n && (n.start.copy(r),
        n.end.copy(r)),
        !0) : !1
    }
    function _(e, t, n) {
        let i = e.degenerateSegment
          , a = t.a;
        return i.closestPointToPoint(a, !0, r),
        a.distanceToSquared(r) < Br && (n && (n.start.copy(a),
        n.end.copy(a)),
        !0)
    }
    function v(e, t, n, o) {
        if (e.isDegenerateIntoSegment) {
            if (t.isDegenerateIntoSegment) {
                let o = e.degenerateSegment
                  , s = t.degenerateSegment
                  , c = i
                  , l = a;
                o.delta(c),
                s.delta(l);
                let u = r.subVectors(s.start, o.start)
                  , d = c.x * l.y - c.y * l.x;
                if (Vr(d))
                    return !1;
                let f = (u.x * l.y - u.y * l.x) / d
                  , p = -(c.x * u.y - c.y * u.x) / d;
                return f < 0 || f > 1 || p < 0 || p > 1 ? !1 : Vr(o.start.z + c.z * f - (s.start.z + l.z * p)) ? (n && (n.start.copy(o.start).addScaledVector(c, f),
                n.end.copy(o.start).addScaledVector(c, f)),
                !0) : !1
            }
            return t.isDegenerateIntoPoint ? _(e, t, n) : h(t, e, n, o)
        }
        if (e.isDegenerateIntoPoint)
            return t.isDegenerateIntoPoint ? t.a.distanceToSquared(e.a) < Br && (n && (n.start.copy(e.a),
            n.end.copy(e.a)),
            !0) : t.isDegenerateIntoSegment ? _(t, e, n) : g(t, e, n);
        if (t.isDegenerateIntoPoint)
            return g(e, t, n);
        if (t.isDegenerateIntoSegment)
            return h(e, t, n, o)
    }
    return function(t, n=null, r=!1) {
        this.needsUpdate && this.update(),
        t.isExtendedTriangle ? t.needsUpdate && t.update() : (e.copy(t),
        e.update(),
        t = e);
        let o = v(this, t, n, r);
        if (o !== void 0)
            return o;
        let p = this.plane
          , h = t.plane
          , g = h.distanceToPoint(this.a)
          , _ = h.distanceToPoint(this.b)
          , y = h.distanceToPoint(this.c);
        Vr(g) && (g = 0),
        Vr(_) && (_ = 0),
        Vr(y) && (y = 0);
        let b = g * _
          , x = g * y;
        if (b > 0 && x > 0)
            return !1;
        let S = p.distanceToPoint(t.a)
          , C = p.distanceToPoint(t.b)
          , w = p.distanceToPoint(t.c);
        Vr(S) && (S = 0),
        Vr(C) && (C = 0),
        Vr(w) && (w = 0);
        let ee = S * C
          , te = S * w;
        if (ee > 0 && te > 0)
            return !1;
        i.copy(p.normal),
        a.copy(h.normal);
        let T = i.cross(a)
          , ne = 0
          , E = Math.abs(T.x)
          , D = Math.abs(T.y);
        D > E && (E = D,
        ne = 1),
        Math.abs(T.z) > E && (ne = 2);
        let re = Rr[ne]
          , ie = this.a[re]
          , ae = this.b[re]
          , oe = this.c[re]
          , O = t.a[re]
          , se = t.b[re]
          , k = t.c[re];
        if (m(this, ie, ae, oe, b, x, g, _, y, u, s) || m(t, O, se, k, ee, te, S, C, w, d, c))
            return f(this, t, n, r);
        if (u.y < u.x) {
            let e = u.y;
            u.y = u.x,
            u.x = e,
            l.copy(s.start),
            s.start.copy(s.end),
            s.end.copy(l)
        }
        if (d.y < d.x) {
            let e = d.y;
            d.y = d.x,
            d.x = e,
            l.copy(c.start),
            c.start.copy(c.end),
            c.end.copy(l)
        }
        return u.y < d.x || d.y < u.x ? !1 : (n && (d.x > u.x ? n.start.copy(c.start) : n.start.copy(s.start),
        d.y < u.y ? n.end.copy(c.end) : n.end.copy(s.end)),
        !0)
    }
}
)(),
Hr.prototype.distanceToPoint = (function() {
    let e = new N;
    return function(t) {
        return this.closestPointToPoint(t, e),
        t.distanceTo(e)
    }
}
)(),
Hr.prototype.distanceToTriangle = (function() {
    let e = new N
      , t = new N
      , n = [`a`, `b`, `c`]
      , r = new k
      , i = new k;
    return function(a, o=null, s=null) {
        let c = o || s ? r : null;
        if (this.intersectsTriangle(a, c, !0))
            return (o || s) && (o && c.getCenter(o),
            s && c.getCenter(s)),
            0;
        let l = 1 / 0;
        for (let t = 0; t < 3; t++) {
            let r, i = n[t], c = a[i];
            this.closestPointToPoint(c, e),
            r = c.distanceToSquared(e),
            r < l && (l = r,
            o && o.copy(e),
            s && s.copy(c));
            let u = this[i];
            a.closestPointToPoint(u, e),
            r = u.distanceToSquared(e),
            r < l && (l = r,
            o && o.copy(u),
            s && s.copy(e))
        }
        for (let c = 0; c < 3; c++) {
            let u = n[c]
              , d = n[(c + 1) % 3];
            r.set(this[u], this[d]);
            for (let c = 0; c < 3; c++) {
                let u = n[c]
                  , d = n[(c + 1) % 3];
                i.set(a[u], a[d]),
                Ir(r, i, e, t);
                let f = e.distanceToSquared(t);
                f < l && (l = f,
                o && o.copy(e),
                s && s.copy(t))
            }
        }
        return Math.sqrt(l)
    }
}
)();
var X = class {
    constructor(e, t, n) {
        this.isOrientedBox = !0,
        this.min = new N,
        this.max = new N,
        this.matrix = new fe,
        this.invMatrix = new fe,
        this.points = Array(8).fill().map( () => new N),
        this.satAxes = [, , , ].fill().map( () => new N),
        this.satBounds = [, , , ].fill().map( () => new Pr),
        this.alignedSatBounds = [, , , ].fill().map( () => new Pr),
        this.needsUpdate = !1,
        e && this.min.copy(e),
        t && this.max.copy(t),
        n && this.matrix.copy(n)
    }
    set(e, t, n) {
        this.min.copy(e),
        this.max.copy(t),
        this.matrix.copy(n),
        this.needsUpdate = !0
    }
    copy(e) {
        this.min.copy(e.min),
        this.max.copy(e.max),
        this.matrix.copy(e.matrix),
        this.needsUpdate = !0
    }
}
;
X.prototype.update = (function() {
    return function() {
        let e = this.matrix
          , t = this.min
          , n = this.max
          , r = this.points;
        for (let i = 0; i <= 1; i++)
            for (let a = 0; a <= 1; a++)
                for (let o = 0; o <= 1; o++) {
                    let s = r[1 * i | 2 * a | 4 * o];
                    s.x = i ? n.x : t.x,
                    s.y = a ? n.y : t.y,
                    s.z = o ? n.z : t.z,
                    s.applyMatrix4(e)
                }
        let i = this.satBounds
          , a = this.satAxes
          , o = r[0];
        for (let e = 0; e < 3; e++) {
            let t = a[e]
              , n = i[e]
              , s = r[1 << e];
            t.subVectors(o, s),
            n.setFromPoints(t, r)
        }
        let s = this.alignedSatBounds;
        s[0].setFromPointsField(r, `x`),
        s[1].setFromPointsField(r, `y`),
        s[2].setFromPointsField(r, `z`),
        this.invMatrix.copy(this.matrix).invert(),
        this.needsUpdate = !1
    }
}
)(),
X.prototype.intersectsBox = (function() {
    let e = new Pr;
    return function(t) {
        this.needsUpdate && this.update();
        let n = t.min
          , r = t.max
          , i = this.satBounds
          , a = this.satAxes
          , o = this.alignedSatBounds;
        if (e.min = n.x,
        e.max = r.x,
        o[0].isSeparated(e) || (e.min = n.y,
        e.max = r.y,
        o[1].isSeparated(e)) || (e.min = n.z,
        e.max = r.z,
        o[2].isSeparated(e)))
            return !1;
        for (let n = 0; n < 3; n++) {
            let r = a[n]
              , o = i[n];
            if (e.setFromBox(r, t),
            o.isSeparated(e))
                return !1
        }
        return !0
    }
}
)(),
X.prototype.intersectsTriangle = (function() {
    let e = new Hr
      , t = [, , , ]
      , n = new Pr
      , r = new Pr
      , i = new N;
    return function(a) {
        this.needsUpdate && this.update(),
        a.isExtendedTriangle ? a.needsUpdate && a.update() : (e.copy(a),
        e.update(),
        a = e);
        let o = this.satBounds
          , s = this.satAxes;
        t[0] = a.a,
        t[1] = a.b,
        t[2] = a.c;
        for (let e = 0; e < 3; e++) {
            let r = o[e]
              , i = s[e];
            if (n.setFromPoints(i, t),
            r.isSeparated(n))
                return !1
        }
        let c = a.satBounds
          , l = a.satAxes
          , u = this.points;
        for (let e = 0; e < 3; e++) {
            let t = c[e]
              , r = l[e];
            if (n.setFromPoints(r, u),
            t.isSeparated(n))
                return !1
        }
        for (let e = 0; e < 3; e++) {
            let a = s[e];
            for (let e = 0; e < 4; e++) {
                let o = l[e];
                if (i.crossVectors(a, o),
                n.setFromPoints(i, t),
                r.setFromPoints(i, u),
                n.isSeparated(r))
                    return !1
            }
        }
        return !0
    }
}
)(),
X.prototype.closestPointToPoint = (function() {
    return function(e, t) {
        return this.needsUpdate && this.update(),
        t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min, this.max).applyMatrix4(this.matrix),
        t
    }
}
)(),
X.prototype.distanceToPoint = (function() {
    let e = new N;
    return function(t) {
        return this.closestPointToPoint(t, e),
        t.distanceTo(e)
    }
}
)(),
X.prototype.distanceToBox = (function() {
    let e = [`x`, `y`, `z`]
      , t = Array(12).fill().map( () => new k)
      , n = Array(12).fill().map( () => new k)
      , r = new N
      , i = new N;
    return function(a, o=0, s=null, c=null) {
        if (this.needsUpdate && this.update(),
        this.intersectsBox(a))
            return (s || c) && (a.getCenter(i),
            this.closestPointToPoint(i, r),
            a.closestPointToPoint(r, i),
            s && s.copy(r),
            c && c.copy(i)),
            0;
        let l = o * o
          , u = a.min
          , d = a.max
          , f = this.points
          , p = 1 / 0;
        for (let e = 0; e < 8; e++) {
            let t = f[e];
            i.copy(t).clamp(u, d);
            let n = t.distanceToSquared(i);
            if (n < p && (p = n,
            s && s.copy(t),
            c && c.copy(i),
            n < l))
                return Math.sqrt(n)
        }
        let m = 0;
        for (let r = 0; r < 3; r++)
            for (let i = 0; i <= 1; i++)
                for (let a = 0; a <= 1; a++) {
                    let o = (r + 1) % 3
                      , s = (r + 2) % 3
                      , c = i << o | a << s
                      , l = 1 << r | i << o | a << s
                      , p = f[c]
                      , h = f[l];
                    t[m].set(p, h);
                    let g = e[r]
                      , _ = e[o]
                      , v = e[s]
                      , y = n[m]
                      , b = y.start
                      , x = y.end;
                    b[g] = u[g],
                    b[_] = i ? u[_] : d[_],
                    b[v] = a ? u[v] : d[v],
                    x[g] = d[g],
                    x[_] = i ? u[_] : d[_],
                    x[v] = a ? u[v] : d[v],
                    m++
                }
        for (let e = 0; e <= 1; e++)
            for (let t = 0; t <= 1; t++)
                for (let n = 0; n <= 1; n++) {
                    i.x = e ? d.x : u.x,
                    i.y = t ? d.y : u.y,
                    i.z = n ? d.z : u.z,
                    this.closestPointToPoint(i, r);
                    let a = i.distanceToSquared(r);
                    if (a < p && (p = a,
                    s && s.copy(r),
                    c && c.copy(i),
                    a < l))
                        return Math.sqrt(a)
                }
        for (let e = 0; e < 12; e++) {
            let a = t[e];
            for (let e = 0; e < 12; e++) {
                let t = n[e];
                Ir(a, t, r, i);
                let o = r.distanceToSquared(i);
                if (o < p && (p = o,
                s && s.copy(r),
                c && c.copy(i),
                o < l))
                    return Math.sqrt(o)
            }
        }
        return Math.sqrt(p)
    }
}
)();
var Ur = new class extends rr {
    constructor() {
        super( () => new Hr)
    }
}
  , Wr = new N
  , Gr = new N;
function Kr(e, t, n={}, r=0, i=1 / 0) {
    let a = r * r
      , o = i * i
      , s = 1 / 0
      , c = null;
    if (e.shapecast({
        boundsTraverseOrder: e => (Wr.copy(t).clamp(e.min, e.max),
        Wr.distanceToSquared(t)),
        intersectsBounds: (e, t, n) => n < s && n < o,
        intersectsTriangle: (e, n) => {
            e.closestPointToPoint(t, Wr);
            let r = t.distanceToSquared(Wr);
            return r < s && (Gr.copy(Wr),
            s = r,
            c = n),
            r < a
        }
    }),
    s === 1 / 0)
        return null;
    let l = Math.sqrt(s);
    return n.point ? n.point.copy(Gr) : n.point = Gr.clone(),
    n.distance = l,
    n.faceIndex = c,
    n
}
var qr = !0
  , Jr = new N
  , Yr = new N
  , Xr = new N
  , Zr = new Fe
  , Qr = new Fe
  , $r = new Fe
  , ei = new N
  , ti = new N
  , ni = new N
  , ri = new N;
function ii(e, t, n, r, i, a, o, s) {
    let c;
    if (c = a === 1 ? e.intersectTriangle(r, n, t, !0, i) : e.intersectTriangle(t, n, r, a !== 2, i),
    c === null)
        return null;
    let l = e.origin.distanceTo(i);
    return l < o || l > s ? null : {
        distance: l,
        point: i.clone()
    }
}
function ai(e, t, n, r, i, a, o, s, c, l, u) {
    Jr.fromBufferAttribute(t, a),
    Yr.fromBufferAttribute(t, o),
    Xr.fromBufferAttribute(t, s);
    let d = ii(e, Jr, Yr, Xr, ri, c, l, u);
    if (d) {
        if (r) {
            Zr.fromBufferAttribute(r, a),
            Qr.fromBufferAttribute(r, o),
            $r.fromBufferAttribute(r, s),
            d.uv = new Fe;
            let e = M.getInterpolation(ri, Jr, Yr, Xr, Zr, Qr, $r, d.uv);
            qr || (d.uv = e)
        }
        if (i) {
            Zr.fromBufferAttribute(i, a),
            Qr.fromBufferAttribute(i, o),
            $r.fromBufferAttribute(i, s),
            d.uv1 = new Fe;
            let e = M.getInterpolation(ri, Jr, Yr, Xr, Zr, Qr, $r, d.uv1);
            qr || (d.uv1 = e)
        }
        if (n) {
            ei.fromBufferAttribute(n, a),
            ti.fromBufferAttribute(n, o),
            ni.fromBufferAttribute(n, s),
            d.normal = new N;
            let t = M.getInterpolation(ri, Jr, Yr, Xr, ei, ti, ni, d.normal);
            d.normal.dot(e.direction) > 0 && d.normal.multiplyScalar(-1),
            qr || (d.normal = t)
        }
        let t = {
            a,
            b: o,
            c: s,
            normal: new N,
            materialIndex: 0
        };
        if (M.getNormal(Jr, Yr, Xr, t.normal),
        d.face = t,
        d.faceIndex = a,
        qr) {
            let e = new N;
            M.getBarycoord(ri, Jr, Yr, Xr, e),
            d.barycoord = e
        }
    }
    return d
}
function oi(e) {
    return e && e.isMaterial ? e.side : e
}
function si(e, t, n, r, i, a, o) {
    let s = r * 3
      , c = s + 0
      , l = s + 1
      , u = s + 2
      , {index: d, groups: f} = e;
    e.index && (c = d.getX(c),
    l = d.getX(l),
    u = d.getX(u));
    let {position: p, normal: m, uv: h, uv1: g} = e.attributes;
    if (Array.isArray(t)) {
        let e = r * 3;
        for (let s = 0, d = f.length; s < d; s++) {
            let {start: d, count: _, materialIndex: v} = f[s];
            if (e >= d && e < d + _) {
                let e = oi(t[v])
                  , s = ai(n, p, m, h, g, c, l, u, e, a, o);
                if (s) {
                    if (s.faceIndex = r,
                    s.face.materialIndex = v,
                    i)
                        i.push(s);
                    else
                        return s
                }
            }
        }
    } else {
        let e = oi(t)
          , s = ai(n, p, m, h, g, c, l, u, e, a, o);
        if (s) {
            if (s.faceIndex = r,
            s.face.materialIndex = 0,
            i)
                i.push(s);
            else
                return s
        }
    }
    return null
}
function Z(e, t, n, r) {
    let i = e.a
      , a = e.b
      , o = e.c
      , s = t
      , c = t + 1
      , l = t + 2;
    n && (s = n.getX(s),
    c = n.getX(c),
    l = n.getX(l)),
    i.x = r.getX(s),
    i.y = r.getY(s),
    i.z = r.getZ(s),
    a.x = r.getX(c),
    a.y = r.getY(c),
    a.z = r.getZ(c),
    o.x = r.getX(l),
    o.y = r.getY(l),
    o.z = r.getZ(l)
}
function ci(e, t, n, r, i, a, o, s) {
    let {geometry: c, _indirectBuffer: l} = e;
    for (let e = r, l = r + i; e < l; e++)
        si(c, t, n, e, a, o, s)
}
function li(e, t, n, r, i, a, o) {
    let {geometry: s, _indirectBuffer: c} = e
      , l = 1 / 0
      , u = null;
    for (let e = r, c = r + i; e < c; e++) {
        let r;
        r = si(s, t, n, e, null, a, o),
        r && r.distance < l && (u = r,
        l = r.distance)
    }
    return u
}
function ui(e, t, n, r, i, a, o) {
    let {geometry: s} = n
      , {index: c} = s
      , l = s.attributes.position;
    for (let n = e, s = t + e; n < s; n++) {
        let e;
        if (e = n,
        Z(o, e * 3, c, l),
        o.needsUpdate = !0,
        r(o, e, i, a))
            return !0
    }
    return !1
}
function di(e, t=null) {
    t && Array.isArray(t) && (t = new Set(t));
    let n = e.geometry, r = n.index ? n.index.array : null, i = n.attributes.position, a, o, s, c, l = 0, u = e._roots;
    for (let e = 0, t = u.length; e < t; e++)
        a = u[e],
        o = new Uint32Array(a),
        s = new Uint16Array(a),
        c = new Float32Array(a),
        d(0, l),
        l += a.byteLength;
    function d(e, n, a=!1) {
        let l = e * 2;
        if (U(l, s)) {
            let t = W(e, o)
              , n = G(l, s)
              , a = 1 / 0
              , u = 1 / 0
              , d = 1 / 0
              , f = -1 / 0
              , p = -1 / 0
              , m = -1 / 0;
            for (let e = 3 * t, o = 3 * (t + n); e < o; e++) {
                let t = r[e]
                  , n = i.getX(t)
                  , o = i.getY(t)
                  , s = i.getZ(t);
                n < a && (a = n),
                n > f && (f = n),
                o < u && (u = o),
                o > p && (p = o),
                s < d && (d = s),
                s > m && (m = s)
            }
            return c[e + 0] !== a || c[e + 1] !== u || c[e + 2] !== d || c[e + 3] !== f || c[e + 4] !== p || c[e + 5] !== m ? (c[e + 0] = a,
            c[e + 1] = u,
            c[e + 2] = d,
            c[e + 3] = f,
            c[e + 4] = p,
            c[e + 5] = m,
            !0) : !1
        }
        {
            let r = K(e)
              , i = q(e, o)
              , s = a
              , l = !1
              , u = !1;
            if (t) {
                if (!s) {
                    let e = r / 8 + n / 32
                      , a = i / 8 + n / 32;
                    l = t.has(e),
                    u = t.has(a),
                    s = !l && !u
                }
            } else
                l = !0,
                u = !0;
            let f = s || l
              , p = s || u
              , m = !1;
            f && (m = d(r, n, s));
            let h = !1;
            p && (h = d(i, n, s));
            let g = m || h;
            if (g)
                for (let t = 0; t < 3; t++) {
                    let n = r + t
                      , a = i + t
                      , o = c[n]
                      , s = c[n + 3]
                      , l = c[a]
                      , u = c[a + 3];
                    c[e + t] = o < l ? o : l,
                    c[e + t + 3] = s > u ? s : u
                }
            return g
        }
    }
}
function fi(e, t, n, r, i) {
    let a, o, s, c, l, u, d = 1 / n.direction.x, f = 1 / n.direction.y, p = 1 / n.direction.z, m = n.origin.x, h = n.origin.y, g = n.origin.z, _ = t[e], v = t[e + 3], y = t[e + 1], b = t[e + 3 + 1], x = t[e + 2], S = t[e + 3 + 2];
    return d >= 0 ? (a = (_ - m) * d,
    o = (v - m) * d) : (a = (v - m) * d,
    o = (_ - m) * d),
    f >= 0 ? (s = (y - h) * f,
    c = (b - h) * f) : (s = (b - h) * f,
    c = (y - h) * f),
    a > c || s > o || ((s > a || isNaN(a)) && (a = s),
    (c < o || isNaN(o)) && (o = c),
    p >= 0 ? (l = (x - g) * p,
    u = (S - g) * p) : (l = (S - g) * p,
    u = (x - g) * p),
    a > u || l > o) ? !1 : ((l > a || a !== a) && (a = l),
    (u < o || o !== o) && (o = u),
    a <= i && o >= r)
}
function pi(e, t, n, r, i, a, o, s) {
    let {geometry: c, _indirectBuffer: l} = e;
    for (let e = r, u = r + i; e < u; e++)
        si(c, t, n, l ? l[e] : e, a, o, s)
}
function mi(e, t, n, r, i, a, o) {
    let {geometry: s, _indirectBuffer: c} = e
      , l = 1 / 0
      , u = null;
    for (let e = r, d = r + i; e < d; e++) {
        let r;
        r = si(s, t, n, c ? c[e] : e, null, a, o),
        r && r.distance < l && (u = r,
        l = r.distance)
    }
    return u
}
function hi(e, t, n, r, i, a, o) {
    let {geometry: s} = n
      , {index: c} = s
      , l = s.attributes.position;
    for (let s = e, u = t + e; s < u; s++) {
        let e;
        if (e = n.resolveTriangleIndex(s),
        Z(o, e * 3, c, l),
        o.needsUpdate = !0,
        r(o, e, i, a))
            return !0
    }
    return !1
}
function gi(e, t, n, r, i, a, o) {
    Y.setBuffer(e._roots[t]),
    fi(0, Y.float32Array, r, a, o) && _i(0, e, n, r, i, a, o),
    Y.clearBuffer()
}
function _i(e, t, n, r, i, a, o) {
    let {float32Array: s, uint16Array: c, uint32Array: l} = Y
      , u = e * 2;
    if (U(u, c))
        ci(t, n, r, W(e, l), G(u, c), i, a, o);
    else {
        let c = K(e);
        fi(c, s, r, a, o) && _i(c, t, n, r, i, a, o);
        let u = q(e, l);
        fi(u, s, r, a, o) && _i(u, t, n, r, i, a, o)
    }
}
var vi = [`x`, `y`, `z`];
function yi(e, t, n, r, i, a) {
    Y.setBuffer(e._roots[t]);
    let o = null;
    return fi(0, Y.float32Array, r, i, a) && (o = bi(0, e, n, r, i, a)),
    Y.clearBuffer(),
    o
}
function bi(e, t, n, r, i, a) {
    let {float32Array: o, uint16Array: s, uint32Array: c} = Y
      , l = e * 2;
    if (U(l, s))
        return li(t, n, r, W(e, c), G(l, s), i, a);
    {
        let s = In(e, c), l = vi[s], u = r.direction[l] >= 0, d, f;
        u ? (d = K(e),
        f = q(e, c)) : (d = q(e, c),
        f = K(e));
        let p = fi(d, o, r, i, a) ? bi(d, t, n, r, i, a) : null;
        if (p) {
            let e = p.point[l];
            if (u ? e <= o[f + s] : e >= o[f + s + 3])
                return p
        }
        let m = fi(f, o, r, i, a) ? bi(f, t, n, r, i, a) : null;
        return p && m ? p.distance <= m.distance ? p : m : p || m || null
    }
}
var xi = new y
  , Si = new Hr
  , Ci = new Hr
  , wi = new fe
  , Ti = new X
  , Ei = new X;
function Di(e, t, n, r) {
    Y.setBuffer(e._roots[t]);
    let i = Oi(0, e, n, r);
    return Y.clearBuffer(),
    i
}
function Oi(e, t, n, r, i=null) {
    let {float32Array: a, uint16Array: o, uint32Array: s} = Y
      , c = e * 2;
    if (i === null && (n.boundingBox || n.computeBoundingBox(),
    Ti.set(n.boundingBox.min, n.boundingBox.max, r),
    i = Ti),
    U(c, o)) {
        let i = t.geometry
          , l = i.index
          , u = i.attributes.position
          , d = n.index
          , f = n.attributes.position
          , p = W(e, s)
          , m = G(c, o);
        if (wi.copy(r).invert(),
        n.boundsTree)
            return H(J(e), a, Ei),
            Ei.matrix.copy(wi),
            Ei.needsUpdate = !0,
            n.boundsTree.shapecast({
                intersectsBounds: e => Ei.intersectsBox(e),
                intersectsTriangle: e => {
                    e.a.applyMatrix4(r),
                    e.b.applyMatrix4(r),
                    e.c.applyMatrix4(r),
                    e.needsUpdate = !0;
                    for (let t = p * 3, n = (m + p) * 3; t < n; t += 3)
                        if (Z(Ci, t, l, u),
                        Ci.needsUpdate = !0,
                        e.intersectsTriangle(Ci))
                            return !0;
                    return !1
                }
            });
        {
            let e = Er(n);
            for (let t = p * 3, n = (m + p) * 3; t < n; t += 3) {
                Z(Si, t, l, u),
                Si.a.applyMatrix4(wi),
                Si.b.applyMatrix4(wi),
                Si.c.applyMatrix4(wi),
                Si.needsUpdate = !0;
                for (let t = 0, n = e * 3; t < n; t += 3)
                    if (Z(Ci, t, d, f),
                    Ci.needsUpdate = !0,
                    Si.intersectsTriangle(Ci))
                        return !0
            }
        }
    } else {
        let o = K(e)
          , c = q(e, s);
        return H(J(o), a, xi),
        !!(i.intersectsBox(xi) && Oi(o, t, n, r, i) || (H(J(c), a, xi),
        i.intersectsBox(xi) && Oi(c, t, n, r, i)))
    }
}
var ki = new fe
  , Ai = new X
  , ji = new X
  , Mi = new N
  , Ni = new N
  , Pi = new N
  , Fi = new N;
function Ii(e, t, n, r={}, i={}, a=0, o=1 / 0) {
    t.boundingBox || t.computeBoundingBox(),
    Ai.set(t.boundingBox.min, t.boundingBox.max, n),
    Ai.needsUpdate = !0;
    let s = e.geometry
      , c = s.attributes.position
      , l = s.index
      , u = t.attributes.position
      , d = t.index
      , f = Ur.getPrimitive()
      , p = Ur.getPrimitive()
      , m = Mi
      , h = Ni
      , g = null
      , _ = null;
    i && (g = Pi,
    _ = Fi);
    let v = 1 / 0
      , y = null
      , b = null;
    return ki.copy(n).invert(),
    ji.matrix.copy(ki),
    e.shapecast({
        boundsTraverseOrder: e => Ai.distanceToBox(e),
        intersectsBounds: (e, t, n) => n < v && n < o && (t && (ji.min.copy(e.min),
        ji.max.copy(e.max),
        ji.needsUpdate = !0),
        !0),
        intersectsRange: (e, r) => {
            if (t.boundsTree)
                return t.boundsTree.shapecast({
                    boundsTraverseOrder: e => ji.distanceToBox(e),
                    intersectsBounds: (e, t, n) => n < v && n < o,
                    intersectsRange: (t, i) => {
                        for (let o = t, s = t + i; o < s; o++) {
                            Z(p, 3 * o, d, u),
                            p.a.applyMatrix4(n),
                            p.b.applyMatrix4(n),
                            p.c.applyMatrix4(n),
                            p.needsUpdate = !0;
                            for (let t = e, n = e + r; t < n; t++) {
                                Z(f, 3 * t, l, c),
                                f.needsUpdate = !0;
                                let e = f.distanceToTriangle(p, m, g);
                                if (e < v && (h.copy(m),
                                _ && _.copy(g),
                                v = e,
                                y = t,
                                b = o),
                                e < a)
                                    return !0
                            }
                        }
                    }
                });
            {
                let i = Er(t);
                for (let t = 0, o = i; t < o; t++) {
                    Z(p, 3 * t, d, u),
                    p.a.applyMatrix4(n),
                    p.b.applyMatrix4(n),
                    p.c.applyMatrix4(n),
                    p.needsUpdate = !0;
                    for (let n = e, i = e + r; n < i; n++) {
                        Z(f, 3 * n, l, c),
                        f.needsUpdate = !0;
                        let e = f.distanceToTriangle(p, m, g);
                        if (e < v && (h.copy(m),
                        _ && _.copy(g),
                        v = e,
                        y = n,
                        b = t),
                        e < a)
                            return !0
                    }
                }
            }
        }
    }),
    Ur.releasePrimitive(f),
    Ur.releasePrimitive(p),
    v === 1 / 0 ? null : (r.point ? r.point.copy(h) : r.point = h.clone(),
    r.distance = v,
    r.faceIndex = y,
    i && (i.point ? i.point.copy(_) : i.point = _.clone(),
    i.point.applyMatrix4(ki),
    h.applyMatrix4(ki),
    i.distance = h.sub(i.point).length(),
    i.faceIndex = b),
    r)
}
function Li(e, t=null) {
    t && Array.isArray(t) && (t = new Set(t));
    let n = e.geometry, r = n.index ? n.index.array : null, i = n.attributes.position, a, o, s, c, l = 0, u = e._roots;
    for (let e = 0, t = u.length; e < t; e++)
        a = u[e],
        o = new Uint32Array(a),
        s = new Uint16Array(a),
        c = new Float32Array(a),
        d(0, l),
        l += a.byteLength;
    function d(n, a, l=!1) {
        let u = n * 2;
        if (U(u, s)) {
            let t = W(n, o)
              , a = G(u, s)
              , l = 1 / 0
              , d = 1 / 0
              , f = 1 / 0
              , p = -1 / 0
              , m = -1 / 0
              , h = -1 / 0;
            for (let n = t, o = t + a; n < o; n++) {
                let t = 3 * e.resolveTriangleIndex(n);
                for (let e = 0; e < 3; e++) {
                    let n = t + e;
                    n = r ? r[n] : n;
                    let a = i.getX(n)
                      , o = i.getY(n)
                      , s = i.getZ(n);
                    a < l && (l = a),
                    a > p && (p = a),
                    o < d && (d = o),
                    o > m && (m = o),
                    s < f && (f = s),
                    s > h && (h = s)
                }
            }
            return c[n + 0] !== l || c[n + 1] !== d || c[n + 2] !== f || c[n + 3] !== p || c[n + 4] !== m || c[n + 5] !== h ? (c[n + 0] = l,
            c[n + 1] = d,
            c[n + 2] = f,
            c[n + 3] = p,
            c[n + 4] = m,
            c[n + 5] = h,
            !0) : !1
        }
        {
            let e = K(n)
              , r = q(n, o)
              , i = l
              , s = !1
              , u = !1;
            if (t) {
                if (!i) {
                    let n = e / 8 + a / 32
                      , o = r / 8 + a / 32;
                    s = t.has(n),
                    u = t.has(o),
                    i = !s && !u
                }
            } else
                s = !0,
                u = !0;
            let f = i || s
              , p = i || u
              , m = !1;
            f && (m = d(e, a, i));
            let h = !1;
            p && (h = d(r, a, i));
            let g = m || h;
            if (g)
                for (let t = 0; t < 3; t++) {
                    let i = e + t
                      , a = r + t
                      , o = c[i]
                      , s = c[i + 3]
                      , l = c[a]
                      , u = c[a + 3];
                    c[n + t] = o < l ? o : l,
                    c[n + t + 3] = s > u ? s : u
                }
            return g
        }
    }
}
function Ri(e, t, n, r, i, a, o) {
    Y.setBuffer(e._roots[t]),
    fi(0, Y.float32Array, r, a, o) && zi(0, e, n, r, i, a, o),
    Y.clearBuffer()
}
function zi(e, t, n, r, i, a, o) {
    let {float32Array: s, uint16Array: c, uint32Array: l} = Y
      , u = e * 2;
    if (U(u, c))
        pi(t, n, r, W(e, l), G(u, c), i, a, o);
    else {
        let c = K(e);
        fi(c, s, r, a, o) && zi(c, t, n, r, i, a, o);
        let u = q(e, l);
        fi(u, s, r, a, o) && zi(u, t, n, r, i, a, o)
    }
}
var Bi = [`x`, `y`, `z`];
function Vi(e, t, n, r, i, a) {
    Y.setBuffer(e._roots[t]);
    let o = null;
    return fi(0, Y.float32Array, r, i, a) && (o = Hi(0, e, n, r, i, a)),
    Y.clearBuffer(),
    o
}
function Hi(e, t, n, r, i, a) {
    let {float32Array: o, uint16Array: s, uint32Array: c} = Y
      , l = e * 2;
    if (U(l, s))
        return mi(t, n, r, W(e, c), G(l, s), i, a);
    {
        let s = In(e, c), l = Bi[s], u = r.direction[l] >= 0, d, f;
        u ? (d = K(e),
        f = q(e, c)) : (d = q(e, c),
        f = K(e));
        let p = fi(d, o, r, i, a) ? Hi(d, t, n, r, i, a) : null;
        if (p) {
            let e = p.point[l];
            if (u ? e <= o[f + s] : e >= o[f + s + 3])
                return p
        }
        let m = fi(f, o, r, i, a) ? Hi(f, t, n, r, i, a) : null;
        return p && m ? p.distance <= m.distance ? p : m : p || m || null
    }
}
var Ui = new y
  , Wi = new Hr
  , Gi = new Hr
  , Ki = new fe
  , qi = new X
  , Ji = new X;
function Yi(e, t, n, r) {
    Y.setBuffer(e._roots[t]);
    let i = Xi(0, e, n, r);
    return Y.clearBuffer(),
    i
}
function Xi(e, t, n, r, i=null) {
    let {float32Array: a, uint16Array: o, uint32Array: s} = Y
      , c = e * 2;
    if (i === null && (n.boundingBox || n.computeBoundingBox(),
    qi.set(n.boundingBox.min, n.boundingBox.max, r),
    i = qi),
    U(c, o)) {
        let i = t.geometry
          , l = i.index
          , u = i.attributes.position
          , d = n.index
          , f = n.attributes.position
          , p = W(e, s)
          , m = G(c, o);
        if (Ki.copy(r).invert(),
        n.boundsTree)
            return H(J(e), a, Ji),
            Ji.matrix.copy(Ki),
            Ji.needsUpdate = !0,
            n.boundsTree.shapecast({
                intersectsBounds: e => Ji.intersectsBox(e),
                intersectsTriangle: e => {
                    e.a.applyMatrix4(r),
                    e.b.applyMatrix4(r),
                    e.c.applyMatrix4(r),
                    e.needsUpdate = !0;
                    for (let n = p, r = m + p; n < r; n++)
                        if (Z(Gi, 3 * t.resolveTriangleIndex(n), l, u),
                        Gi.needsUpdate = !0,
                        e.intersectsTriangle(Gi))
                            return !0;
                    return !1
                }
            });
        {
            let e = Er(n);
            for (let n = p, r = m + p; n < r; n++) {
                Z(Wi, 3 * t.resolveTriangleIndex(n), l, u),
                Wi.a.applyMatrix4(Ki),
                Wi.b.applyMatrix4(Ki),
                Wi.c.applyMatrix4(Ki),
                Wi.needsUpdate = !0;
                for (let t = 0, n = e * 3; t < n; t += 3)
                    if (Z(Gi, t, d, f),
                    Gi.needsUpdate = !0,
                    Wi.intersectsTriangle(Gi))
                        return !0
            }
        }
    } else {
        let o = K(e)
          , c = q(e, s);
        return H(J(o), a, Ui),
        !!(i.intersectsBox(Ui) && Xi(o, t, n, r, i) || (H(J(c), a, Ui),
        i.intersectsBox(Ui) && Xi(c, t, n, r, i)))
    }
}
var Zi = new fe
  , Qi = new X
  , $i = new X
  , ea = new N
  , ta = new N
  , na = new N
  , ra = new N;
function ia(e, t, n, r={}, i={}, a=0, o=1 / 0) {
    t.boundingBox || t.computeBoundingBox(),
    Qi.set(t.boundingBox.min, t.boundingBox.max, n),
    Qi.needsUpdate = !0;
    let s = e.geometry
      , c = s.attributes.position
      , l = s.index
      , u = t.attributes.position
      , d = t.index
      , f = Ur.getPrimitive()
      , p = Ur.getPrimitive()
      , m = ea
      , h = ta
      , g = null
      , _ = null;
    i && (g = na,
    _ = ra);
    let v = 1 / 0
      , y = null
      , b = null;
    return Zi.copy(n).invert(),
    $i.matrix.copy(Zi),
    e.shapecast({
        boundsTraverseOrder: e => Qi.distanceToBox(e),
        intersectsBounds: (e, t, n) => n < v && n < o && (t && ($i.min.copy(e.min),
        $i.max.copy(e.max),
        $i.needsUpdate = !0),
        !0),
        intersectsRange: (r, i) => {
            if (t.boundsTree) {
                let s = t.boundsTree;
                return s.shapecast({
                    boundsTraverseOrder: e => $i.distanceToBox(e),
                    intersectsBounds: (e, t, n) => n < v && n < o,
                    intersectsRange: (t, o) => {
                        for (let x = t, S = t + o; x < S; x++) {
                            let t = s.resolveTriangleIndex(x);
                            Z(p, 3 * t, d, u),
                            p.a.applyMatrix4(n),
                            p.b.applyMatrix4(n),
                            p.c.applyMatrix4(n),
                            p.needsUpdate = !0;
                            for (let t = r, n = r + i; t < n; t++) {
                                let n = e.resolveTriangleIndex(t);
                                Z(f, 3 * n, l, c),
                                f.needsUpdate = !0;
                                let r = f.distanceToTriangle(p, m, g);
                                if (r < v && (h.copy(m),
                                _ && _.copy(g),
                                v = r,
                                y = t,
                                b = x),
                                r < a)
                                    return !0
                            }
                        }
                    }
                })
            }
            {
                let o = Er(t);
                for (let t = 0, s = o; t < s; t++) {
                    Z(p, 3 * t, d, u),
                    p.a.applyMatrix4(n),
                    p.b.applyMatrix4(n),
                    p.c.applyMatrix4(n),
                    p.needsUpdate = !0;
                    for (let n = r, o = r + i; n < o; n++) {
                        let r = e.resolveTriangleIndex(n);
                        Z(f, 3 * r, l, c),
                        f.needsUpdate = !0;
                        let i = f.distanceToTriangle(p, m, g);
                        if (i < v && (h.copy(m),
                        _ && _.copy(g),
                        v = i,
                        y = n,
                        b = t),
                        i < a)
                            return !0
                    }
                }
            }
        }
    }),
    Ur.releasePrimitive(f),
    Ur.releasePrimitive(p),
    v === 1 / 0 ? null : (r.point ? r.point.copy(h) : r.point = h.clone(),
    r.distance = v,
    r.faceIndex = y,
    i && (i.point ? i.point.copy(_) : i.point = _.clone(),
    i.point.applyMatrix4(Zi),
    h.applyMatrix4(Zi),
    i.distance = h.sub(i.point).length(),
    i.faceIndex = b),
    r)
}
function aa(e, t, n) {
    return e === null ? null : (e.point.applyMatrix4(t.matrixWorld),
    e.distance = e.point.distanceTo(n.ray.origin),
    e.object = t,
    e)
}
var oa = new X
  , sa = new Ee
  , ca = new N
  , la = new fe
  , ua = new N
  , da = [`getX`, `getY`, `getZ`]
  , fa = class e extends Nr {
    static serialize(e, t={}) {
        t = {
            cloneBuffers: !0,
            ...t
        };
        let n = e.geometry
          , r = e._roots
          , i = e._indirectBuffer
          , a = n.getIndex()
          , o = {
            version: 1,
            roots: null,
            index: null,
            indirectBuffer: null
        };
        return t.cloneBuffers ? (o.roots = r.map(e => e.slice()),
        o.index = a ? a.array.slice() : null,
        o.indirectBuffer = i ? i.slice() : null) : (o.roots = r,
        o.index = a ? a.array : null,
        o.indirectBuffer = i),
        o
    }
    static deserialize(t, n, r={}) {
        r = {
            setIndex: !0,
            indirect: !!t.indirectBuffer,
            ...r
        };
        let {index: i, roots: a, indirectBuffer: o} = t;
        t.version || (console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),
        c(a));
        let s = new e(n,{
            ...r,
            [jn]: !0
        });
        if (s._roots = a,
        s._indirectBuffer = o || null,
        r.setIndex) {
            let e = n.getIndex();
            if (e === null) {
                let e = new x(t.index,1,!1);
                n.setIndex(e)
            } else
                e.array !== i && (e.array.set(i),
                e.needsUpdate = !0)
        }
        return s;
        function c(e) {
            for (let t = 0; t < e.length; t++) {
                let n = e[t]
                  , r = new Uint32Array(n)
                  , i = new Uint16Array(n);
                for (let e = 0, t = n.byteLength / 32; e < t; e++) {
                    let t = 8 * e;
                    U(2 * t, i) || (r[t + 6] = r[t + 6] / 8 - e)
                }
            }
        }
    }
    get primitiveStride() {
        return 3
    }
    get resolveTriangleIndex() {
        return this.resolvePrimitiveIndex
    }
    constructor(e, t={}) {
        t.maxLeafTris && (console.warn(`MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.`),
        t = {
            ...t,
            targetLeafSize: t.maxLeafTris
        }),
        super(e, t)
    }
    shiftTriangleOffsets(e) {
        return super.shiftPrimitiveOffsets(e)
    }
    writePrimitiveBounds(e, t, n) {
        let r = this.geometry
          , i = this._indirectBuffer
          , a = r.attributes.position
          , o = r.index ? r.index.array : null
          , s = (i ? i[e] : e) * 3
          , c = s + 0
          , l = s + 1
          , u = s + 2;
        o && (c = o[c],
        l = o[l],
        u = o[u]);
        for (let e = 0; e < 3; e++) {
            let r = a[da[e]](c)
              , i = a[da[e]](l)
              , o = a[da[e]](u)
              , s = r;
            i < s && (s = i),
            o < s && (s = o);
            let d = r;
            i > d && (d = i),
            o > d && (d = o),
            t[n + e] = s,
            t[n + e + 3] = d
        }
        return t
    }
    computePrimitiveBounds(e, t, n) {
        let r = this.geometry
          , i = this._indirectBuffer
          , a = r.attributes.position
          , o = r.index ? r.index.array : null
          , s = a.normalized;
        if (e < 0 || t + e - n.offset > n.length / 6)
            throw Error(`MeshBVH: compute triangle bounds range is invalid.`);
        let c = a.array
          , l = a.offset || 0
          , u = 3;
        a.isInterleavedBufferAttribute && (u = a.data.stride);
        let d = [`getX`, `getY`, `getZ`]
          , f = n.offset;
        for (let r = e, p = e + t; r < p; r++) {
            let e = (i ? i[r] : r) * 3
              , t = (r - f) * 6
              , p = e + 0
              , m = e + 1
              , h = e + 2;
            o && (p = o[p],
            m = o[m],
            h = o[h]),
            s || (p = p * u + l,
            m = m * u + l,
            h = h * u + l);
            for (let e = 0; e < 3; e++) {
                let r, i, o;
                s ? (r = a[d[e]](p),
                i = a[d[e]](m),
                o = a[d[e]](h)) : (r = c[p + e],
                i = c[m + e],
                o = c[h + e]);
                let l = r;
                i < l && (l = i),
                o < l && (l = o);
                let u = r;
                i > u && (u = i),
                o > u && (u = o);
                let f = (u - l) / 2
                  , g = e * 2;
                n[t + g + 0] = l + f,
                n[t + g + 1] = f + (Math.abs(l) + f) * An
            }
        }
        return n
    }
    raycastObject3D(e, t, n=[]) {
        let {material: r} = e;
        if (r === void 0)
            return;
        la.copy(e.matrixWorld).invert(),
        sa.copy(t.ray).applyMatrix4(la),
        ua.setFromMatrixScale(e.matrixWorld),
        ca.copy(sa.direction).multiply(ua);
        let i = ca.length()
          , a = t.near / i
          , o = t.far / i;
        if (t.firstHitOnly === !0) {
            let i = this.raycastFirst(sa, r, a, o);
            i = aa(i, e, t),
            i && n.push(i)
        } else {
            let i = this.raycast(sa, r, a, o);
            for (let r = 0, a = i.length; r < a; r++) {
                let a = aa(i[r], e, t);
                a && n.push(a)
            }
        }
        return n
    }
    refit(e=null) {
        return (this.indirect ? Li : di)(this, e)
    }
    raycast(e, t=0, n=0, r=1 / 0) {
        let i = this._roots
          , a = []
          , o = this.indirect ? Ri : gi;
        for (let s = 0, c = i.length; s < c; s++)
            o(this, s, t, e, a, n, r);
        return a
    }
    raycastFirst(e, t=0, n=0, r=1 / 0) {
        let i = this._roots
          , a = null
          , o = this.indirect ? Vi : yi;
        for (let s = 0, c = i.length; s < c; s++) {
            let i = o(this, s, t, e, n, r);
            i != null && (a == null || i.distance < a.distance) && (a = i)
        }
        return a
    }
    intersectsGeometry(e, t) {
        let n = !1
          , r = this._roots
          , i = this.indirect ? Yi : Di;
        for (let a = 0, o = r.length; a < o && (n = i(this, a, e, t),
        !n); a++)
            ;
        return n
    }
    shapecast(e) {
        let t = Ur.getPrimitive()
          , n = super.shapecast({
            ...e,
            intersectsPrimitive: e.intersectsTriangle,
            scratchPrimitive: t,
            iterate: this.indirect ? hi : ui
        });
        return Ur.releasePrimitive(t),
        n
    }
    bvhcast(t, n, r) {
        let {intersectsRanges: i, intersectsTriangles: a} = r
          , o = Ur.getPrimitive()
          , s = this.geometry.index
          , c = this.geometry.attributes.position
          , l = this.indirect ? e => {
            let t = this.resolveTriangleIndex(e);
            Z(o, t * 3, s, c)
        }
        : e => {
            Z(o, e * 3, s, c)
        }
          , u = Ur.getPrimitive()
          , d = t.geometry.index
          , f = t.geometry.attributes.position
          , p = t.indirect ? e => {
            let n = t.resolveTriangleIndex(e);
            Z(u, n * 3, d, f)
        }
        : e => {
            Z(u, e * 3, d, f)
        }
        ;
        if (a) {
            if (!(t instanceof e))
                throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);
            let r = (e, t, r, i, s, c, d, f) => {
                for (let m = r, h = r + i; m < h; m++) {
                    p(m),
                    u.a.applyMatrix4(n),
                    u.b.applyMatrix4(n),
                    u.c.applyMatrix4(n),
                    u.needsUpdate = !0;
                    for (let n = e, r = e + t; n < r; n++)
                        if (l(n),
                        o.needsUpdate = !0,
                        a(o, u, n, m, s, c, d, f))
                            return !0
                }
                return !1
            }
            ;
            if (i) {
                let e = i;
                i = function(t, n, i, a, o, s, c, l) {
                    return e(t, n, i, a, o, s, c, l) ? !0 : r(t, n, i, a, o, s, c, l)
                }
            } else
                i = r
        }
        return super.bvhcast(t, n, {
            intersectsRanges: i
        })
    }
    intersectsBox(e, t) {
        return oa.set(e.min, e.max, t),
        oa.needsUpdate = !0,
        this.shapecast({
            intersectsBounds: e => oa.intersectsBox(e),
            intersectsTriangle: e => oa.intersectsTriangle(e)
        })
    }
    intersectsSphere(e) {
        return this.shapecast({
            intersectsBounds: t => e.intersectsBox(t),
            intersectsTriangle: t => t.intersectsSphere(e)
        })
    }
    closestPointToGeometry(e, t, n={}, r={}, i=0, a=1 / 0) {
        return (this.indirect ? ia : Ii)(this, e, t, n, r, i, a)
    }
    closestPointToPoint(e, t={}, n=0, r=1 / 0) {
        return Kr(this, e, t, n, r)
    }
}
  , pa = new S
  , Q = new fe
  , ma = new fe
  , ha = new y
  , ga = new Me
  , _a = new N
  , va = new Ee
  , ya = new j
  , ba = {}
  , xa = class extends Cr {
    constructor(e, t={}) {
        t = {
            precise: !1,
            includeInstances: !0,
            matrixWorld: Array.isArray(e) ? new fe : e.matrixWorld,
            targetLeafSize: 1,
            ...t
        },
        super();
        let n = new Set;
        wa(e, n);
        let r = Array.from(n)
          , i = Math.ceil(Math.log2(r.length))
          , a = (1 << i) - 1;
        this.objects = r,
        this.idBits = i,
        this.idMask = a,
        this.primitiveBuffer = null,
        this.primitiveBufferStride = 1,
        this.precise = t.precise,
        this.includeInstances = t.includeInstances,
        this.matrixWorld = t.matrixWorld,
        this.init(t)
    }
    getObjectFromId(e) {
        let {idMask: t, objects: n} = this;
        return n[Sa(e, t)]
    }
    getInstanceFromId(e) {
        let {idMask: t, idBits: n} = this;
        return Ca(e, n, t)
    }
    init(e) {
        let {objects: t, idBits: n, matrixWorld: r} = this;
        ma.copy(r).invert(),
        this.primitiveBuffer = new Uint32Array(this._countPrimitives(t)),
        this._fillPrimitiveBuffer(t, n, this.primitiveBuffer),
        super.init(e)
    }
    refit(...e) {
        ma.copy(this.matrixWorld).invert(),
        super.refit(...e)
    }
    writePrimitiveBounds(e, t, n) {
        let {primitiveBuffer: r} = this;
        this._getPrimitiveBoundingBox(r[e], ma, ha);
        let {min: i, max: a} = ha;
        t[n + 0] = i.x,
        t[n + 1] = i.y,
        t[n + 2] = i.z,
        t[n + 3] = a.x,
        t[n + 4] = a.y,
        t[n + 5] = a.z
    }
    getRootRanges() {
        return [{
            offset: 0,
            count: this.primitiveBuffer.length
        }]
    }
    shapecast(e) {
        return super.shapecast({
            ...e,
            intersectsPrimitive: e.intersectsObject,
            scratchPrimitive: null,
            iterate: Ea
        })
    }
    raycast(e, t=[]) {
        let {matrixWorld: n, includeInstances: r} = this
          , {firstHitOnly: i} = e
          , a = [];
        ma.copy(n).invert(),
        va.copy(e.ray).applyMatrix4(ma);
        let o = 1 / 0
          , s = null;
        return this.shapecast({
            boundsTraverseOrder: e => e.distanceToPoint(va.origin),
            intersectsBounds: t => {
                if (i) {
                    if (!va.intersectBox(t, _a))
                        return 0;
                    let r;
                    return t.containsPoint(va.origin) ? r = 0 : (_a.applyMatrix4(n),
                    r = e.ray.origin.distanceTo(_a)),
                    +(r < o)
                }
                return +!!va.intersectsBox(t)
            }
            ,
            intersectsObject(n, c) {
                if (n.visible) {
                    if (a.length = 0,
                    n.isInstancedMesh && r)
                        ya.geometry = n.geometry,
                        ya.material = n.material,
                        n.getMatrixAt(c, ya.matrixWorld),
                        ya.matrixWorld.premultiply(n.matrixWorld),
                        ya.raycast(e, a),
                        a.forEach(e => {
                            e.object = n,
                            e.instanceId = c
                        }
                        ),
                        ya.material = null;
                    else if (n.isBatchedMesh && r) {
                        if (!n.getVisibleAt(c))
                            return;
                        let t = n.getGeometryIdAt(c)
                          , r = n.getGeometryRangeAt(t, ba);
                        pa.index = n.geometry.index,
                        pa.attributes = n.geometry.attributes,
                        pa.setDrawRange(r.start, r.count),
                        ya.geometry = pa,
                        ya.material = n.material,
                        n.getMatrixAt(c, ya.matrixWorld),
                        ya.matrixWorld.premultiply(n.matrixWorld),
                        ya.raycast(e, a),
                        a.forEach(e => {
                            e.object = n,
                            e.batchId = c
                        }
                        ),
                        ya.material = null,
                        pa.index = null,
                        pa.attributes = null,
                        pa.setDrawRange(0, 1 / 0)
                    } else
                        n.raycast(e, a);
                    i ? a.forEach(e => {
                        e.distance < o && (o = e.distance,
                        s = e)
                    }
                    ) : t.push(...a)
                }
            }
        }),
        i && s && t.push(s),
        t
    }
    _getPrimitiveBoundingBox(e, t, n) {
        let {objects: r, idMask: i, idBits: a, precise: o, includeInstances: s} = this
          , c = Sa(e, i)
          , l = Ca(e, a, i)
          , u = r[c];
        if (!s && (u.isInstancedMesh || u.isBatchedMesh))
            u.boundingBox || u.computeBoundingBox(),
            u.boundingSphere || u.computeBoundingSphere(),
            Q.copy(u.matrixWorld).premultiply(t),
            ga.copy(u.boundingSphere).applyMatrix4(Q),
            n.copy(u.boundingBox).applyMatrix4(Q),
            Da(n, ga);
        else if (o) {
            if (u.isInstancedMesh)
                u.getMatrixAt(l, Q),
                Q.premultiply(u.matrixWorld).premultiply(t),
                Ta(u.geometry, Q, n);
            else if (u.isBatchedMesh) {
                let e = u.getGeometryIdAt(l)
                  , r = u.getGeometryRangeAt(e, ba);
                pa.index = u.geometry.index,
                pa.attributes = u.geometry.attributes,
                pa.setDrawRange(r.start, r.count),
                u.getMatrixAt(l, Q),
                Q.premultiply(u.matrixWorld).premultiply(t),
                Ta(pa, Q, n),
                pa.attributes = null
            } else
                Q.copy(u.matrixWorld).premultiply(t),
                n.setFromObject(u, !0).applyMatrix4(t)
        } else if (u.isInstancedMesh)
            u.geometry.boundingBox || u.geometry.computeBoundingBox(),
            u.geometry.boundingSphere || u.geometry.computeBoundingSphere(),
            u.getMatrixAt(l, Q),
            Q.premultiply(u.matrixWorld).premultiply(t),
            ga.copy(u.geometry.boundingSphere).applyMatrix4(Q),
            n.copy(u.geometry.boundingBox).applyMatrix4(Q),
            Da(n, ga);
        else if (u.isBatchedMesh) {
            let e = u.getGeometryIdAt(l);
            u.getMatrixAt(l, Q),
            Q.premultiply(u.matrixWorld).premultiply(t),
            u.getBoundingSphereAt(e, ga).applyMatrix4(Q),
            u.getBoundingBoxAt(e, n).applyMatrix4(Q),
            Da(n, ga)
        } else
            n.setFromObject(u, !1).applyMatrix4(t)
    }
    _countPrimitives(e) {
        let {includeInstances: t} = this
          , n = 0;
        return e.forEach(e => {
            if (e.isInstancedMesh && t)
                n += e.count;
            else if (e.isBatchedMesh && t) {
                if (!(`instanceCount` in e))
                    throw Error(`ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.`);
                n += e.instanceCount
            } else
                n++
        }
        ),
        n
    }
    _fillPrimitiveBuffer(e, t, n) {
        let {includeInstances: r} = this
          , i = 0;
        e.forEach( (e, a) => {
            if (e.isInstancedMesh && r) {
                let r = e.count;
                for (let e = 0; e < r; e++)
                    n[i] = e << t | a,
                    i++
            } else if (e.isBatchedMesh && r) {
                let {instanceCount: r, maxInstanceCount: o} = e
                  , s = 0
                  , c = 0;
                for (; s < r && c < o; ) {
                    try {
                        e.getVisibleAt(c),
                        n[i] = c << t | a,
                        s++,
                        i++
                    } catch {}
                    c++
                }
            } else
                n[i] = a,
                i++
        }
        )
    }
}
;
function Sa(e, t) {
    return e & t
}
function Ca(e, t, n) {
    return (e & ~n) >>> t
}
function wa(e, t=new Set) {
    Array.isArray(e) ? e.forEach(e => wa(e, t)) : e.traverse(e => {
        (e.isMesh || e.isLine || e.isPoints) && t.add(e)
    }
    )
}
function Ta(e, t, n) {
    n.makeEmpty();
    let r = e.drawRange
      , i = e.index
      , a = e.attributes.position
      , o = r.start
      , s = i ? i.count : a.count
      , c = Math.min(s - o, r.count);
    for (let e = o, r = o + c; e < r; e++) {
        let r = e;
        i && (r = i.getX(r)),
        _a.fromBufferAttribute(a, r).applyMatrix4(t),
        n.expandByPoint(_a)
    }
    return n
}
function Ea(e, t, n, r, i, a) {
    let {primitiveBuffer: o, objects: s, idMask: c, idBits: l} = n;
    for (let n = e, u = t + e; n < u; n++) {
        let e = o[n]
          , t = Sa(e, c)
          , u = Ca(e, l, c)
          , d = s[t];
        if (r(d, u, i, a))
            return !0
    }
    return !1
}
function Da(e, t) {
    _a.copy(t.center).addScalar(-t.radius),
    e.min.max(_a),
    _a.copy(t.center).addScalar(t.radius),
    e.max.min(_a)
}
var Oa = {
    Mesh: j.prototype.raycast,
    Line: se.prototype.raycast,
    LineSegments: ue.prototype.raycast,
    LineLoop: le.prototype.raycast,
    Points: Ce.prototype.raycast,
    BatchedMesh: v.prototype.raycast
}
  , $ = new j
  , ka = [];
function Aa(e, t) {
    if (this.isBatchedMesh)
        ja.call(this, e, t);
    else {
        let {geometry: n} = this;
        if (n.boundsTree)
            n.boundsTree.raycastObject3D(this, e, t);
        else {
            let n;
            if (this instanceof j)
                n = Oa.Mesh;
            else if (this instanceof ue)
                n = Oa.LineSegments;
            else if (this instanceof le)
                n = Oa.LineLoop;
            else if (this instanceof se)
                n = Oa.Line;
            else if (this instanceof Ce)
                n = Oa.Points;
            else
                throw Error(`BVH: Fallback raycast function not found.`);
            n.call(this, e, t)
        }
    }
}
function ja(e, t) {
    if (this.boundsTrees) {
        let n = this.boundsTrees
          , r = this._drawInfo || this._instanceInfo
          , i = this._drawRanges || this._geometryInfo
          , a = this.matrixWorld;
        $.material = this.material,
        $.geometry = this.geometry;
        let o = $.geometry.boundsTree
          , s = $.geometry.drawRange;
        $.geometry.boundingSphere === null && ($.geometry.boundingSphere = new Me);
        for (let o = 0, s = r.length; o < s; o++) {
            if (!this.getVisibleAt(o))
                continue;
            let s = r[o].geometryIndex;
            if ($.geometry.boundsTree = n[s],
            this.getMatrixAt(o, $.matrixWorld).premultiply(a),
            !$.geometry.boundsTree) {
                this.getBoundingBoxAt(s, $.geometry.boundingBox),
                this.getBoundingSphereAt(s, $.geometry.boundingSphere);
                let e = i[s];
                $.geometry.setDrawRange(e.start, e.count)
            }
            $.raycast(e, ka);
            for (let e = 0, n = ka.length; e < n; e++) {
                let n = ka[e];
                n.object = this,
                n.batchId = o,
                t.push(n)
            }
            ka.length = 0
        }
        $.geometry.boundsTree = o,
        $.geometry.drawRange = s,
        $.material = null,
        $.geometry = null
    } else
        Oa.BatchedMesh.call(this, e, t)
}
function Ma(e) {
    return e instanceof j && (Array.isArray(e.material) ? e.material : [e.material]).some(e => e.visible && e.depthWrite && !e.name.startsWith(`Light`))
}
function Na(e, t) {
    this.geometry.boundsTree ??= new fa(this.geometry,{
        indirect: !0
    }),
    Aa.call(this, e, t)
}
function Pa(e) {
    e.updateWorldMatrix(!0, !0);
    let t = [];
    e.traverse(e => {
        Ma(e) && (!(e instanceof O) && (e.geometry.index?.count ?? e.geometry.attributes.position.count) > 900 && (e.raycast = Na),
        t.push(e))
    }
    );
    let n = {
        matrixWorld: e.matrixWorld,
        targetLeafSize: 1
    };
    return t.length ? new xa(t,n) : void 0
}
function Fa(e, t, n, r) {
    let i = Pa(t), a = n ? new y().setFromObject(n).max.y : -1 / 0, o, s = !1, c = new De;
    c.firstHitOnly = !0;
    let l = new N
      , u = new N
      , d = [];
    function f(t, l) {
        return u.subVectors(l, t),
        c.far = u.length() - .002,
        c.set(t, u.normalize()),
        d.length = 0,
        e?.raycast(c, d).length || i?.raycast(c, d).length || c.intersectObjects(r, !1, d).length ? !1 : !n || Math.min(t.y, l.y) > a || (s = !0,
        o ??= Pa(n),
        !o?.raycast(c, d).length)
    }
    return {
        get nearTrain() {
            return s
        },
        pick(e, t) {
            c.setFromCamera(t, e),
            c.far = 1 / 0,
            d.length = 0;
            let n = c.intersectObjects(r, !1, d)[0];
            if (n)
                return f(e.position, n.point) ? n.object : null
        },
        isExposed(e, t, n) {
            return t.visible && n.some(n => f(e, l.copy(n).applyMatrix4(t.matrixWorld)))
        }
    }
}
var Ia = [7, 9, 15, 0, 13, 2]
  , La = [...Ia, 4, 8, 11, 6, 1, 12, 3, 14, 10, 5]
  , Ra = l.map( ([e,t]) => l.map( ([n,r]) => 1 - Math.cos(e - n) + 4 * (t - r) ** 2));
function za(e) {
    return 1 - .16 * Math.min(1, Math.max(0, e * 2 / a - 1))
}
function Ba(e, t) {
    let n = La.slice(0, e)
      , r = l.map( (e, t) => t).filter(e => !n.includes(e));
    for (; n.length < t && r.length; ) {
        let e = 0
          , t = -1;
        r.forEach( (r, i) => {
            let a = Math.min(...n.map(e => Ra[r][e]));
            a > t && (e = i,
            t = a)
        }
        ),
        n.push(r.splice(e, 1)[0])
    }
    return n
}
function Va(e) {
    let t = e.map( (e, t) => ({
        index: t,
        tier: o(e.ornament)
    }))
      , n = t.filter( ({tier: e}) => e > 0).length;
    if (!n)
        return {
            wishes: e,
            openingAngle: 0
        };
    t.sort( (e, t) => t.tier - e.tier);
    let r = Ba(n, e.length)
      , i = [...e];
    t.forEach( ({index: t}, n) => {
        i[t] = {
            ...e[t],
            slot: r[n]
        }
    }
    );
    let a = Ia.slice(0, n).map(e => l[e][0]);
    return {
        wishes: i,
        openingAngle: -(Math.min(...a) + Math.max(...a)) / 2 - Math.PI / 18
    }
}
var Ha = new N
  , Ua = new N
  , Wa = new N
  , Ga = new N
  , Ka = Math.PI * 2
  , qa = Ka / 48
  , Ja = 3e3
  , Ya = .08
  , Xa = Math.hypot(1, Ya);
function Za(e, t) {
    let n = 0
      , r = 0
      , i = 0
      , a = new N;
    for (let o of t ? [e, t] : [e])
        o.updateWorldMatrix(!0, !0),
        o.traverse(e => {
            if (!(e instanceof j))
                return;
            let t = e.geometry.getAttribute(`position`);
            for (let o = 0; o < t.count; o++)
                a.fromBufferAttribute(t, o).applyMatrix4(e.matrixWorld),
                n = Math.max(n, Math.hypot(a.x, a.z)),
                r = Math.max(r, a.y),
                i = Math.min(i, a.y)
        }
        );
    return {
        radius: n,
        top: r,
        bottom: i
    }
}
function _buildWindmill() {
    let group = new ie;
    group.name = `Brass LED Windmill`;

    // Procedural wood texture for the square base
    let woodCanvas = document.createElement(`canvas`);
    woodCanvas.width = 256;
    woodCanvas.height = 256;
    let wctx = woodCanvas.getContext(`2d`);
    wctx.fillStyle = `#d8b382`;
    wctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
        let wave = Math.sin(y * 0.14) * 8 + Math.sin(y * 0.43) * 4;
        wctx.fillStyle = `rgba(145, 96, 48, ${0.05 + 0.04 * Math.sin(y * 0.27)})`;
        wctx.fillRect(0, y, 256, 1.5);
        if (y % 12 === 0) {
            wctx.fillStyle = `rgba(120, 75, 32, 0.08)`;
            wctx.fillRect(0, y + wave * 0.15, 256, 1);
        }
    }
    let woodTex = new C(woodCanvas);
    woodTex.colorSpace = Oe;

    let woodMat = new ge({
        map: woodTex,
        roughness: .68,
        metalness: .04
    });
    let brassMat = new ge({
        color: `#dfb056`,
        metalness: .86,
        roughness: .24
    });
    let solderMat = new ge({
        color: `#cfd5dc`,
        metalness: .9,
        roughness: .22
    });
    let motorMat = new ge({
        color: `#9aa1ab`,
        metalness: .78,
        roughness: .32
    });
    let pcbMat = new ge({
        color: `#1a703c`,
        roughness: .45,
        metalness: .15
    });
    let darkMat = new ge({
        color: `#22262c`,
        roughness: .5,
        metalness: .2
    });
    let redMat = new ge({
        color: `#d6343a`,
        roughness: .4,
        metalness: .1
    });
    let filCoreMat = new pe({
        color: `#fff9e8`
    });
    let filGlowMat = new pe({
        color: `#ffae38`,
        transparent: !0,
        opacity: .38,
        depthWrite: !1,
        blending: 2
    });
    let filHaloMat = new pe({
        color: `#ff9119`,
        transparent: !0,
        opacity: .14,
        depthWrite: !1,
        blending: 2
    });

    let upAxis = new N(0, 1, 0);
    let tmpDir = new N;
    let tmpMid = new N;

    function addWire(p1, p2, radius, mat, parent) {
        tmpDir.subVectors(p2, p1);
        let len = tmpDir.length();
        if (len < 1e-5) return;
        let mesh = new j(new te(radius, radius, len, 8), mat);
        tmpMid.addVectors(p1, p2).multiplyScalar(.5);
        mesh.position.copy(tmpMid);
        mesh.quaternion.setFromUnitVectors(upAxis, tmpDir.normalize());
        parent.add(mesh);
        return mesh;
    }

    // 1. Wooden Base
    let baseH = .14;
    let baseW = 1.54;
    let baseMain = new j(new b(baseW, baseH, baseW), woodMat);
    baseMain.position.set(0, baseH * .5, 0);
    baseMain.castShadow = !0;
    baseMain.receiveShadow = !0;
    let baseTop = new j(new b(baseW - .06, .02, baseW - .06), woodMat);
    baseTop.position.set(0, baseH + .01, 0);
    baseTop.receiveShadow = !0;
    group.add(baseMain, baseTop);

    // 2. Green PCB & electronics on front of wooden base
    let pcbY = baseH + .028;
    let pcb = new j(new b(.48, .022, .62), pcbMat);
    pcb.position.set(0, pcbY, .30);
    group.add(pcb);

    let capBody = new j(new te(.044, .044, .13, 12), darkMat);
    capBody.position.set(-.13, pcbY + .075, .18);
    let capTop = new j(new te(.042, .042, .01, 12), solderMat);
    capTop.position.set(-.13, pcbY + .142, .18);
    let trimpot = new j(new b(.14, .07, .14), new ge({ color: `#1d9a8c`, roughness: .4 }));
    trimpot.position.set(.02, pcbY + .045, .24);
    let knobBase = new j(new b(.14, .09, .14), darkMat);
    knobBase.position.set(.04, pcbY + .055, .47);
    let knobRed = new j(new te(.045, .045, .09, 12), redMat);
    knobRed.position.set(.04, pcbY + .12, .49);
    group.add(capBody, capTop, trimpot, knobBase, knobRed);

    // 3. Brass Wire Lattice Tower
    let towerGroup = new ie;
    let yBot = baseH + .015;
    let yTop = 2.84;
    let zCenter = -.06;
    let botHX = .31, botHZ = .29;
    let topHX = .105, topHZ = .13;
    let tiers = 7;

    function towerCorners(t) {
        let y = yBot + (yTop - yBot) * t;
        let hx = botHX + (topHX - botHX) * t;
        let hz = botHZ + (topHZ - botHZ) * t;
        return [
            new N(-hx, y, zCenter + hz),
            new N( hx, y, zCenter + hz),
            new N( hx, y, zCenter - hz),
            new N(-hx, y, zCenter - hz)
        ];
    }

    let botC = towerCorners(0);
    let topC = towerCorners(1);
    for (let i = 0; i < 4; i++) {
        addWire(botC[i], topC[i], .014, brassMat, towerGroup);
    }

    for (let k = 0; k < tiers; k++) {
        let c0 = towerCorners(k / tiers);
        let c1 = towerCorners((k + 1) / tiers);
        for (let f = 0; f < 4; f++) {
            let fn = (f + 1) % 4;
            // Horizontal ring at top of tier
            addWire(c1[f], c1[fn], .0095, brassMat, towerGroup);
            // X-bracing on each face
            addWire(c0[f], c1[fn], .0075, brassMat, towerGroup);
            addWire(c0[fn], c1[f], .0075, brassMat, towerGroup);
        }
    }
    group.add(towerGroup);

    // 4. Motor / Axle Housing at top of tower
    let motorGroup = new ie;
    let motorBox = new j(new b(.18, .18, .28), motorMat);
    motorBox.position.set(0, yTop, zCenter - .01);
    let hubZ = zCenter + .25;
    let axleLen = hubZ - (zCenter + .11);
    let axle = new j(new te(.022, .022, axleLen, 12), solderMat);
    axle.rotation.x = Math.PI / 2;
    axle.position.set(0, yTop, zCenter + .11 + axleLen * .5);
    let hubCap = new j(new Ne(.052, 14, 12), solderMat);
    hubCap.position.set(0, yTop, hubZ);
    motorGroup.add(motorBox, axle, hubCap);
    group.add(motorGroup);

    // 5. 5-Blade Rotating Rotor with Brass Wire Frame & Glowing LED Filaments
    let rotor = new ie;
    rotor.position.set(0, yTop, hubZ);
    let bladeCount = 5;
    let bladeR = 1.88;

    for (let i = 0; i < bladeCount; i++) {
        let blade = new ie;
        blade.rotation.z = i * (Math.PI * 2 / bladeCount);

        let pHub = new N(0, 0, 0);
        let pStraightStart = new N(.03, .02, -.006);
        let pElbow = new N(-.41, .56, .006);
        let pTip = new N(0, bladeR, 0);

        // Outer asymmetric brass wire frame
        addWire(pStraightStart, pTip, .011, brassMat, blade);
        addWire(pHub, pElbow, .011, brassMat, blade);
        addWire(pElbow, pTip, .011, brassMat, blade);

        // Solder cap at tip
        let tipCap = new j(new Ne(.024, 10, 8), solderMat);
        tipCap.position.copy(pTip);
        blade.add(tipCap);

        // LED Filament inside blade
        let pFilStart = new N(-.085, .36, 0);
        let pFilEnd = new N(-.018, 1.56, 0);
        addWire(pHub, pFilStart, .0065, solderMat, blade);
        addWire(pFilEnd, pTip, .0065, solderMat, blade);

        let filBead = new j(new Ne(.017, 8, 8), solderMat);
        filBead.position.copy(pFilStart);
        blade.add(filBead);

        addWire(pFilStart, pFilEnd, .020, filCoreMat, blade);
        addWire(pFilStart, pFilEnd, .048, filGlowMat, blade);
        addWire(pFilStart, pFilEnd, .092, filHaloMat, blade);

        rotor.add(blade);
    }

    // Warm golden PointLights at the rotor
    let frontLight = new Se(`#ffbe55`, 2.6, 6.2, 1.35);
    frontLight.position.set(0, 0, .45);
    let backLight = new Se(`#ffae38`, 1.4, 4.5, 1.5);
    backLight.position.set(0, 0, -.32);
    rotor.add(frontLight, backLight);

    group.add(rotor);

    let totalH = yTop + bladeR;
    return {
        group,
        rotor,
        shape: `windmill`,
        height: totalH,
        tip: new N(0, totalH, 0),
        radius: 1.95,
        hang: () => ({ x: 0, y: 1, z: 0, angle: 0, mountY: 1 }),
        paint() {},
        update() {},
        clearance: () => 0
    };
}
function _addTopStar(tipGroup) {
    let pts = 5, outerR = .21, innerR = .095, fZ = .08, bZ = -.08, perim = [];
    for (let idx = 0; idx < pts * 2; idx++) {
        let rad = idx % 2 === 0 ? outerR : innerR, ang = idx * Math.PI / pts + Math.PI / 2;
        perim.push(new N(Math.cos(ang) * rad, Math.sin(ang) * rad, 0));
    }
    let pos = [], fA = new N(0, 0, fZ), bA = new N(0, 0, bZ);
    for (let idx = 0; idx < perim.length; idx++) {
        let p1 = perim[idx], p2 = perim[(idx + 1) % perim.length];
        pos.push(fA.x, fA.y, fA.z, p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        pos.push(bA.x, bA.y, bA.z, p2.x, p2.y, p2.z, p1.x, p1.y, p1.z);
    }
    let sg = new S;
    sg.setAttribute(`position`, new D(pos, 3));
    sg.computeVertexNormals();
    let sm = new ge({
        color: `#ffd24c`,
        emissive: `#ffa726`,
        emissiveIntensity: .68,
        roughness: .28,
        metalness: .25
    });
    let starMesh = new j(sg, sm);
    starMesh.position.set(0, .12, 0);
    let starLight = new Se(`#ffd26a`, 1.6, 3.2, 1.5);
    starLight.position.set(0, .12, .12);
    tipGroup.add(starMesh, starLight);
}
function _buildGifts(giftGroup, treeObj) {
    while (giftGroup.children.length) {
        let ch = giftGroup.children[0];
        giftGroup.remove(ch);
        Ve(ch);
    }
    let palettes = [
        [`#d6343a`, `#ffd166`],
        [`#1d8a56`, `#f8f9fa`],
        [`#f4ede0`, `#d6343a`],
        [`#2c6bed`, `#ffd166`],
        [`#9b5de5`, `#ffe699`],
        [`#e09f3e`, `#b51724`],
        [`#f15bb5`, `#ffffff`],
        [`#118ab2`, `#ffd166`]
    ];
    function makeGiftBox(size, boxCol, ribCol, idx, hanging) {
        let boxGroup = new ie;
        let boxMat = new ge({ color: boxCol, roughness: .42, metalness: .08 });
        let ribMat = new ge({ color: ribCol, roughness: .32, metalness: .25 });
        let body = new j(new b(size, size * .86, size), boxMat);
        body.position.y = size * .43;
        let lid = new j(new b(size * 1.08, size * .18, size * 1.08), boxMat);
        lid.position.y = size * .88;
        let rib1 = new j(new b(size * 1.1, size * .96, size * .18), ribMat);
        rib1.position.y = size * .48;
        let rib2 = new j(new b(size * .18, size * .96, size * 1.1), ribMat);
        rib2.position.y = size * .48;
        let bow = new j(new Ne(size * .14, 10, 8), ribMat);
        bow.scale.set(1.3, .75, .9);
        bow.position.y = size * 1.02;
        boxGroup.add(body, lid, rib1, rib2, bow);
        if (hanging) {
            let cord = new j(new te(.008, .008, size * .75, 6), ribMat);
            cord.position.y = size * 1.38;
            boxGroup.add(cord);
        }
        boxGroup.traverse(m => {
            if (m.isMesh) m.userData.giftIndex = idx;
        });
        return boxGroup;
    }
    let groundSpecs = [
        { a: .52, r: 1.38, s: .28, rot: .3 },
        { a: 2.08, r: 1.44, s: .25, rot: -.4 },
        { a: 3.68, r: 1.40, s: .27, rot: .6 },
        { a: 5.22, r: 1.35, s: .24, rot: -.2 }
    ];
    groundSpecs.forEach((sp, idx) => {
        let [bc, rc] = palettes[idx];
        let gBox = makeGiftBox(sp.s, bc, rc, idx, false);
        gBox.position.set(Math.sin(sp.a) * sp.r, .01, Math.cos(sp.a) * sp.r);
        gBox.rotation.y = sp.rot;
        giftGroup.add(gBox);
    });
}
function _makeRaycaster() {
    return new De;
}
function Qa(e, n, r) {
    let i = e.parentElement
      , a = new Le({
        canvas: e,
        alpha: !0,
        antialias: !0,
        powerPreference: `default`,
        failIfMajorPerformanceCaveat: !0
    });
    a.outputColorSpace = Oe,
    a.toneMapping = 7,
    a.toneMappingExposure = 1,
    a.shadowMap.type = 1,
    a.shadowMap.autoUpdate = !1;
    let o = !1;
    a.debug.onShaderError = () => {
        o = !0
    }
    ;
    let s = new ke
      , l = new ve(a)
      , d = new Re
      , p = l.fromScene(d, .035);
    d.dispose(),
    l.dispose(),
    s.environment = p.texture,
    s.environmentIntensity = .44;
    let m = new ye(36,0,.1,150)
      , h = new ie
      , g = new ie
      , _ = new ie;
    s.add(h, g, _);
    let v = new ie
      , y = new ue(new S,new ce({
        color: `#ad8351`,
        transparent: !0,
        opacity: .79,
        depthWrite: !1
    }));
    h.add(v, y);
    let b = new ie
      , giftGroup = new ie
      , giftRay = _makeRaycaster();
    h.add(giftGroup);
    s.add(b);
    let windmillSpin = !0, windmillSpeed = 1;
    let x = Ue(2.3, .5);
    x.position.y = .006,
    s.add(x);
    let C, w, ee = `forest`, te = [], T = [], E, re, ae = new Map, oe, O, se = new Te, k = new N(1 / 0,1 / 0,1 / 0), le = getComputedStyle(i).fontFamily || `system-ui, sans-serif`, de = new Fe, A = new Fe, fe = !1, j, pe, me = new jt, he = !1, ge, _e = ``, be = ``, xe = 0, Se = Promise.resolve(), Ce = ``, we = {
        radius: 0,
        top: 0,
        bottom: 0
    }, Ee, De = 0, Ae = 0, je = 0, Me = 0, Ne = 0, Pe = !1, M = !1, Ie = !1, ze = !1, Be = !0, He = !0, P = 0, F = 0, I = 0, We = 0, Ge = 0, L = 0, qe = 0, Ye = 0, Xe = 0, Qe = 0, R = null, $e = window.matchMedia(`(prefers-reduced-motion: reduce)`), et = navigator.deviceMemory, tt = (navigator.hardwareConcurrency || 8) <= 4 || !!(et && et <= 4), nt = new wn(tt), rt = new Je, it = window.matchMedia(`(pointer: coarse)`).matches, at = it && !tt ? 32e5 : 2275e3, ot = it ? tt ? 2.5 : 3 : tt ? 1.22 : 1.7, st = tt || it ? 1e3 / 30 : 1e3 / 45;
    function ct() {
        !Ie && !qe && Be && !document.hidden && Pe && (qe = requestAnimationFrame(wt))
    }
    function lt() {
        He = !0,
        ct()
    }
    function ut() {
        R && (R = null,
        Me = performance.now())
    }
    function dt() {
        Qe = 0,
        (ze || document.hidden || !Be) && ut(),
        lt()
    }
    function ft() {
        if (!F || !I)
            return;
        let e = 2 * Math.tan(m.fov * Math.PI / 360) * I * Xa / F
          , t = Math.min(yt, e) * za(T.length);
        for (let e of T)
            e.plate?.fit(t / e.face.scale.x, -e.height / 2)
    }
    function pt() {
        let t = i.getBoundingClientRect()
          , r = n.getBoundingClientRect();
        if (P = t.width,
        F = t.height,
        !w || !P || !F || !r.width || !r.height)
            return;
        let o = Math.min(window.devicePixelRatio || 1, ot, Math.sqrt(at / (P * F)));
        (a.getPixelRatio() !== o || e.width !== Math.floor(P * o) || e.height !== Math.floor(F * o)) && a.setDrawingBufferSize(P, F, o);
        let s = Math.min(r.height * .76, r.width * 1.15)
          , c = he ? 2.05 : w.height + .7
          , l = 2 * Math.tan(Math.PI * m.fov / 360)
          , u = he ? 1.6 : 2 * (w.radius + .25) * .9;
        I = Math.max(c * F / (l * s), u * F / (l * r.width * .98));
        let d = r.left - t.left + r.width / 2
          , f = r.top - t.top + r.height / 2
          , p = w.height * .5 + .13;
        if (we.radius && !he) {
            let e = 2 * F / (l * .97)
              , t = Ya * (we.top - p) / Xa
              , n = we.radius * Math.hypot(e / r.width, 1 / Xa) + t
              , i = (p - we.bottom + we.radius * Ya) / Xa
              , a = we.radius / Xa + t + i * e / r.height;
            I = Math.max(I, n / Xa, a / Xa)
        }
        let h = he ? s * p / (w.height + .7) * 1.04 : F * p / (l * (I * Xa ** 2 + Ya * p));
        C?.room?.fit(P, F, d, f + h),
        m.setViewOffset(P, F, P * .5 - d, F * .5 - f, P, F),
        ft(),
        lt()
    }
    function mt(e, t, n=0, r=0, i=0) {
        return Ha.set(i, (n + r) / 2, 0).applyMatrix4(e.matrixWorld),
        Ua.setFromMatrixColumn(m.matrixWorld, 0).multiplyScalar(t / 2).add(Ha).project(m),
        Ha.project(m),
        Wa.set(i, r, 0).applyMatrix4(e.matrixWorld).project(m),
        {
            x: (Ha.x + 1) * P / 2,
            y: (1 - Ha.y) * F / 2,
            width: Math.abs(Ua.x - Ha.x) * P,
            height: (Ha.y - Wa.y) * F,
            depth: Ha.z
        }
    }
    function ht() {
        let e = pe && T.find( ({key: e}) => e === pe);
        if (!e)
            return;
        let t = -e.mount.rotation.y - h.rotation.y;
        L = h.rotation.y + Math.atan2(Math.sin(t), Math.cos(t))
    }
    function gt() {
        let e = T.flatMap(e => e.mount.visible ? e.cord : []);
        y.geometry.dispose(),
        y.geometry = new S,
        y.geometry.setAttribute(`position`, new D(e,3)),
        y.visible = e.length > 0
    }
    function vt() {
        for (let e of T) {
            let t = ae.get(e.key);
            e.mount.visible = (!E || E.has(e.key)) && !(t && t.start === void 0),
            t || e.mount.scale.setScalar(1)
        }
        gt()
    }
    function xt(e) {
        let t = O?.pick(m, e);
        return t && T.find(e => e.body === t || e.plate?.mesh === t)?.key
    }
    function St(t, n, r) {
        let i = e.getBoundingClientRect();
        return !i.width || !i.height ? !1 : (r.set((t - i.left) * 2 / i.width - 1, 1 - (n - i.top) * 2 / i.height),
        !0)
    }
    function wt(e) {
        if (qe = 0,
        Ie || !Be || document.hidden || !w || !Pe || !I)
            return;
        let t = !$e.matches && !ze;
        if (!He && (!t || e - Qe < st - 2)) {
            t && ct();
            return
        }
        let n = Qe ? e - Qe : 0;
        if (t && n < 800 && M && e - je > 1800 && n > Math.max(50, st * 1.65) ? Ye++ : Ye = Math.max(0, Ye - 1),
        Qe = e,
        Ye > 21) {
            Ye = 0;
            let e = a.getPixelRatio()
              , t = it ? 1.75 : .9;
            if (it && st < 1e3 / 24)
                st = 1e3 / 24;
            else if (e > t + .01)
                ot = Math.max(t, e * .85),
                pt();
            else if (!it || n > 125) {
                r.fail();
                return
            }
        }
        let i = t ? Math.min(n, 64) / 1e3 : 0;
        if (Xe += i,
        me.time.value = Xe,
        me.motion.value = +!$e.matches,
        Ee && t && (Ee.rotation.y = (Ee.rotation.y - .34 * i) % Ka),
        C?.room?.setTime(Xe),
        t && C?.flakes) {
            let e = C.flakes.geometry.getAttribute(`position`);
            for (let t = 0; t < e.count; t++) {
                let n = Xe * (.19 + t % 7 * .046) % 12;
                e.setY(t, (te[t] + 12 - n) % 12)
            }
            e.needsUpdate = !0
        }
        t && w.glow && (w.glow.opacity = .32 + Math.sin(Xe * 1.7) * .035);
        t && (g.rotation.y = Math.sin(Xe * .9) * .28);
        t && windmillSpin && w.rotor && (w.rotor.rotation.z = (w.rotor.rotation.z - i * windmillSpeed * .65) % Ka);
        let c = F * a.getPixelRatio() / (2 * Math.tan(m.fov * Math.PI / 360));
        w.update?.(Xe, c, +!$e.matches),
        M || (je = t ? e : 0,
        je && (h.rotation.y = L,
        We = I * 1.32,
        Ge = (he ? w.height - .04 : w.height * .5 + .13) + .55));
        let l = je ? Math.min(1, (e - je) / 1700) : 1
          , u = t ? M ? l < 1 ? .045 + l * .06 : E ? .12 : .24 : 0 : 1
          , d = h.rotation.y;
        if (h.rotation.y += (L - h.rotation.y) * u,
        !1) {
            let t = 0;
            L += t,
            h.rotation.y += t
        }
        if (!R && Math.abs(L) >= Ka) {
            let e = Math.trunc(L / Ka) * Ka;
            L -= e,
            h.rotation.y -= e
        }
        let f = he ? w.height - .04 : w.height * .5 + .13;
        Ge += (f - Ge) * u,
        We += (I - We) * u,
        m.position.set(0, Ge + We * Ya, We),
        m.lookAt(Ga.set(0, Ge, 0));
        for (let[n,r] of ae) {
            let i = T.find(e => e.key === n);
            if (!i) {
                ae.delete(n);
                continue
            }
            if (r.start === void 0) {
                if (t && e - r.queued < 500 && Math.cos(i.mount.rotation.y + h.rotation.y) < .78)
                    continue;
                r.start = e,
                i.mount.visible = !0,
                gt(),
                He = !0
            }
            let a = t ? Math.min(1, (e - r.start) / 420) - 1 : 0;
            i.mount.scale.setScalar(Math.max(.001, 1 + 2.70158 * a ** 3 + 1.70158 * a ** 2)),
            a >= 0 && (ae.delete(n),
            He = !0)
        }
        let p = He || Math.abs(k.x - h.rotation.y) > 5e-5 || Math.abs(k.y - Ge) > 5e-5 || Math.abs(k.z - We) > 5e-5;
        if (p) {
            m.getWorldQuaternion(se);
            for (let e of T)
                Ke(e.mount, e.face, se)
        }
        let v = Math.abs(h.rotation.y - d) > 1e-4 || Ee && t;
        a.shadowMap.enabled && (He || v && e - De >= (it ? st * 3 : 65)) && (a.shadowMap.needsUpdate = !0,
        De = e);
        try {
            a.render(s, m)
        } catch {
            r.fail();
            return
        }
        if (o) {
            r.fail();
            return
        }
        if (p || t && Ee && O?.nearTrain) {
            k.set(h.rotation.y, Ge, We);
            let t = !it || !O || He || e - Ae >= 120;
            t && (Ae = e),
            T.length && (O ??= Fa(oe, b, Ee, T.flatMap(e => e.plate ? [e.body, e.plate.mesh] : [e.body]))),
            r.project(T.map(e => {
                let n = e.plate?.mesh
                  , r = n ? n.position.y - n.scale.y / 2 : -e.height / 2
                  , i = Math.max(e.width, n?.scale.x ?? 0) * e.face.scale.x;
                return t && (e.reachable = !!(O?.isExposed(m.position, e.body, e.samples) || n && O?.isExposed(m.position, n, Ct))),
                {
                    key: e.key,
                    reachable: e.reachable,
                    position: e.mount.visible ? mt(e.body, i, e.height / 2, r) : null
                }
            }
            ), mt(g, w.radius * 2), mt(_, w.radius * 2))
        }
        He = t && l < 1;
        let y = fe && !R && xt(A);
        for (let e of T)
            e.plate?.highlight(e.isNew || e.key === j || e.key === y || e.key === re) && (He = !0);
        M || (M = !0,
        r.ready()),
        (t || He) && ct()
    }
    function Et(e) {
        if (M && !ze && !R && e.isPrimary && e.button === 0) {
            if (e.currentTarget === n) {
                if (e.target?.closest(`button, a, input`))
                    return;
                n.setPointerCapture(e.pointerId)
            }
            L = h.rotation.y,
            R = {
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY,
                angle: L,
                dragging: !1
            }
        }
    }
    function Dt(e) {
        if (!R || e.pointerId !== R.id)
            return;
        let t = e.clientX - R.x;
        !R.dragging && (Math.abs(t) < 8 || Math.abs(t) < Math.abs(e.clientY - R.y)) || (!R.dragging && !n.hasPointerCapture(e.pointerId) && n.setPointerCapture(e.pointerId),
        R.dragging = !0,
        h.rotation.y = L = R.angle + t * .0108,
        lt())
    }
    function Ot(e) {
        R && e.pointerId === R.id && (e.type !== `lostpointercapture` || e.target === n) && (e.type === `pointerup` && R.dragging && Dt(e),
        ut())
    }
    let kt = new ResizeObserver(pt);
    kt.observe(i),
    kt.observe(n);
    let At = new IntersectionObserver( ([e]) => {
        Be = e.isIntersecting,
        dt()
    }
    );
    At.observe(n);
    let Mt = e => {
        e.preventDefault(),
        r.fail()
    }
    ;
    e.addEventListener(`webglcontextlost`, Mt),
    document.addEventListener(`visibilitychange`, dt),
    $e.addEventListener(`change`, dt),
    i.addEventListener(`pointerdown`, Et, !0),
    n.addEventListener(`pointerdown`, Et),
    window.addEventListener(`pointermove`, Dt),
    window.addEventListener(`pointerup`, Ot, !0),
    window.addEventListener(`pointercancel`, Ot, !0),
    window.addEventListener(`blur`, ut),
    n.addEventListener(`lostpointercapture`, Ot);
    function z(e, t, n, r) {
        C && (s.remove(C.group),
        Ve(C.group),
        C.dispose()),
        C = _t(e, t, n, r, tt),
        C.room?.maskReady?.then(lt),
        s.add(C.group),
        s.background = C.sky,
        s.fog = C.fog,
        a.shadowMap.enabled = !!C.room;
        let i = C.flakes?.geometry.getAttribute(`position`);
        i instanceof D && i.setUsage(ne),
        te = i ? Array.from({
            length: i.count
        }, (e, t) => i.getY(t)) : [],
        pt()
    }
    let Nt = Promise.resolve();
    function Pt(e) {
        w ? w.paint?.(e) : (w = _buildWindmill(),
        h.add(w.group),
        g.position.copy(w.tip),
        _buildGifts(giftGroup, w),
        _.position.set(0, 0, w.radius * .62),
        _.updateMatrixWorld(),
        oe = void 0,
        O = void 0,
        pt())
    }
    async function B(e) {
        if (Ie)
            return;
        let n = u(e.scene)?.id ?? `pine-woods`
          , i = !!e.customBackground
          , a = JSON.stringify([n, i, e.snow]);
        if (be !== a) {
            be = a;
            let t = ++xe;
            i ? (z(n, i, e.snow),
            Se = Promise.resolve()) : Se = Ze(n, e.snow !== !1).then(r => {
                !Ie && t === xe && z(n, !1, e.snow, r)
            }
            )
        }
        let o = he !== !!e.focusTopper;
        he = !!e.focusTopper,
        ee = f(e.tree)?.id ?? `forest`,
        Pt(ee);
        let s = w?.shape ?? `classic`
          , {wishes: l, openingAngle: d} = Va(e.ornaments ?? []);
        (!Ce || ge !== e.wishPage) && (ge = e.wishPage,
        _e = ``,
        ut(),
        Me = 0,
        L = h.rotation.y = d),
        o && pt();
        let p = l.find(e => e.isNew)
          , m = p ? JSON.stringify([p.key, p.slot, p.ornament]) : ``;
        function b() {
            if (m === _e || (_e = m,
            !p || !w || R))
                return;
            Me = performance.now() + Ja;
            let {angle: e} = w.hang(p.slot)
              , t = -e - h.rotation.y;
            Math.cos(t) < Math.cos(Math.PI / 6) && (L = h.rotation.y + Math.atan2(Math.sin(t), Math.cos(t)))
        }
        let x = JSON.stringify([s, m, l.map( ({key: e, slot: t, ornament: n, name: r}) => [e, t, n, r])]);
        if (Ce === x) {
            await Promise.all([Se, Nt]),
            !Ie && Ce === x && (b(),
            lt());
            return
        }
        Ce = x;
        let S = ++Ne;
        if (T.length && w) {
            r.project(T.map( ({key: e}) => ({
                key: e,
                position: null,
                reachable: !1
            })), mt(g, w.radius * 2), mt(_, w.radius * 2));
            for (let e of T)
                e.plate?.dispose();
            T = [],
            v.clear(),
            me.clear(),
            y.visible = !1,
            O = void 0,
            lt()
        }
        let C = l.map(e => rt.get(e.ornament))
          , te = await Promise.all([Promise.all(C), Se, Nt]).catch(e => {
            if (!Ie && S === Ne)
                throw e;
            return null
        }
        );
        if (!te || Ie || S !== Ne || !w)
            return;
        b();
        let[ne] = te;
        O = void 0;
        let E = w;
        l.length && (oe ??= Pa(E.group)),
        E.group.updateWorldMatrix(!0, !0);
        let D = za(l.length);
        T = l.map( ({key: e, slot: n, ornament: r, name: i, isNew: a}, o) => {
            let s = ne[o]
              , l = s.create(r)
              , u = E.hang(n)
              , d = t(r)
              , f = u.mountY ?? u.y - .065
              , p = Math.min(1, (1 - f / E.height) / .58)
              , m = E.radius * 2 * c * (.78 + .1 * p) * D * ((d?.tier ?? 0) >= 5 ? 1.08 : 1)
              , h = f + l.position.y * m
              , g = s.height * m / 2
              , _ = Dn(E, oe, u, h + g, h - g - (i ? bt * D : 0), s.width * m)
              , y = new ie;
            y.position.set(Math.sin(u.angle) * _, f, Math.cos(u.angle) * _),
            y.rotation.y = u.angle;
            let b = [u.x, u.y, u.z, y.position.x, f, y.position.z]
              , x = new ie;
            x.scale.setScalar(m),
            y.add(x),
            x.add(l);
            let S = i ? Tt(i, le, !!a) : void 0;
            return S && l.add(S.mesh),
            v.add(y),
            d && x.add(me.create(d, n, s.canvas, l)),
            {
                key: e,
                mount: y,
                face: x,
                body: l,
                plate: S,
                isNew: !!a,
                reachable: !1,
                cord: b,
                artwork: s.canvas,
                samples: s.samples,
                width: s.width,
                height: s.height
            }
        }
        ),
        ht(),
        ft(),
        vt(),
        rt.trim(new Set(C)),
        Pe = !0,
        lt()
    }
    return {
        setLook: B,
        setWindmillSpin(spin, speed = 1) {
            windmillSpin = !!spin;
            windmillSpeed = Number.isFinite(speed) ? speed : 1;
            lt();
        },
        focusEntrance(e) {
            pe !== e && (pe = e,
            ht(),
            lt())
        },
        ornamentBounds(t) {
            if (!M || !Pe)
                return;
            let n = T.find(e => e.key === t);
            if (!n)
                return;
            let r = n.artwork
              , i = mt(n.body, r.width * n.face.scale.x, r.y + r.height / 2, r.y - r.height / 2, r.x)
              , a = e.getBoundingClientRect();
            return new DOMRect(a.left + i.x - i.width / 2,a.top + i.y - i.height / 2,i.width,i.height)
        },
        replayOrder() {
            if (!M || !T.length)
                return [];
            E = new Set,
            re = void 0,
            ae.clear(),
            vt(),
            lt();
            let e = e => {
                let t = (-e - L) % Ka;
                return t < 0 ? t + Ka : t
            }
            ;
            return T.map(t => ({
                key: t.key,
                turn: e(t.mount.rotation.y),
                y: t.mount.position.y
            })).sort( (e, t) => e.turn - t.turn || t.y - e.y).map( ({key: e}) => e)
        },
        replay(e, t) {
            if (e) {
                E = e;
                let n = t === re ? void 0 : T.find(e => e.key === t);
                if (n) {
                    ae.set(n.key, {
                        queued: performance.now()
                    });
                    let e = (-n.mount.rotation.y - L) % Ka;
                    e < 0 && (e += Ka),
                    e < Ka - 1e-4 && (L += e)
                }
                re = t
            } else {
                if (!E)
                    return;
                E = re = void 0,
                ae.clear(),
                Me = performance.now()
            }
            vt(),
            lt()
        },
        pickGift(e, t) {
            if (!St(e, t, de) || !giftGroup.children.length)
                return null;
            giftRay.setFromCamera(de, m);
            let hits = giftRay.intersectObjects(giftGroup.children, !0);
            for (let hit of hits) {
                if (hit.object.userData.giftIndex !== void 0)
                    return hit.object.userData.giftIndex;
            }
            return null;
        },
        pickWish(e, t) {
            if (!St(e, t, de))
                return;
            let n = xt(de);
            if (n !== void 0 || !it)
                return n;
            let {x: r, y: i} = de;
            for (let[e,t] of [[-5, 0], [5, 0], [0, -5], [0, 5]]) {
                let n = xt(de.set(r + 2 * e / P, i + 2 * t / F));
                if (n)
                    return n
            }
        },
        hoverWish(e, t) {
            let n = e !== void 0 && t !== void 0 && St(e, t, de);
            (n !== fe || n && !de.equals(A)) && (fe = n,
            n && A.copy(de),
            lt())
        },
        focusWish(e) {
            e !== j && (j = e,
            e && !R && (Me = performance.now() + Ja),
            lt())
        },
        pause(e) {
            ze !== e && (ze = e,
            dt())
        },
        dispose() {
            Ie = !0,
            cancelAnimationFrame(qe),
            kt.disconnect(),
            At.disconnect(),
            e.removeEventListener(`webglcontextlost`, Mt),
            document.removeEventListener(`visibilitychange`, dt),
            $e.removeEventListener(`change`, dt),
            i.removeEventListener(`pointerdown`, Et, !0),
            n.removeEventListener(`pointerdown`, Et),
            window.removeEventListener(`pointermove`, Dt),
            window.removeEventListener(`pointerup`, Ot, !0),
            window.removeEventListener(`pointercancel`, Ot, !0),
            window.removeEventListener(`blur`, ut),
            n.removeEventListener(`lostpointercapture`, Ot);
            for (let e of T)
                e.plate?.dispose();
            v.clear(),
            rt.dispose(),
            nt.dispose(),
            me.dispose(),
            w && Ve(w.group),
            Ve(y),
            Ve(b),
            Ee && Ve(Ee),
            Ve(x),
            C && (Ve(C.group),
            C.dispose()),
            p.dispose(),
            a.dispose(),
            a.forceContextLoss()
        }
    }
}
export {Qa as openSpace};
