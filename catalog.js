const e = g => `/assets/ornaments/${g}.webp`, t = () => null, n = [];
var r = [[-6, .381], [148, .811], [-136, .602], [92, .172], [-68, .811], [44, .602], [174, .381], [-28, .172], [-140, .811], [-96, .381], [76, .811], [4, .811], [134, .602], [-46, .602], [84, .381], [-148, .172]]
  , i = [{
    id: `forest`,
    label: `Forest`
}]
  , a = [{
    id: `star`,
    label: `Star`,
    size: .24,
    anchorX: .5,
    anchorY: .751953,
    sink: .2
}, {
    id: `santa-hat`,
    label: `Santa hat`,
    size: .28,
    anchorX: .419922,
    anchorY: .839844,
    sink: .3
}, {
    id: `bow`,
    label: `Bow`,
    size: .24,
    anchorX: .5,
    anchorY: .509766,
    sink: .26
}, {
    id: `heart`,
    label: `Heart`,
    size: .24,
    anchorX: .5,
    anchorY: .873047,
    sink: .46
}, {
    id: `snowflake`,
    label: `Snowflake`,
    size: .24,
    anchorX: .5,
    anchorY: .871094,
    sink: .5
}, {
    id: `bell`,
    label: `Bell`,
    size: .24,
    anchorX: .5,
    anchorY: .871094,
    sink: .34
}, {
    id: `crown`,
    label: `Crown`,
    size: .26,
    anchorX: .5,
    anchorY: .86,
    sink: .22,
    pro: !0
}, {
    id: `angel`,
    label: `Angel`,
    size: .26,
    anchorX: .5,
    anchorY: .86,
    sink: .26,
    pro: !0
}, {
    id: `poinsettia`,
    label: `Poinsettia`,
    size: .26,
    anchorX: .5,
    anchorY: .86,
    sink: .4,
    pro: !0
}, {
    id: `moon`,
    label: `Moon`,
    size: .26,
    anchorX: .5,
    anchorY: .86,
    sink: .36,
    pro: !0
}, {
    id: `northstar`,
    label: `North star`,
    size: .26,
    anchorX: .5,
    anchorY: .86,
    sink: .2,
    pro: !0
}, {
    id: `globe`,
    label: `Snow globe`,
    size: .24,
    anchorX: .5,
    anchorY: .86,
    sink: .24,
    pro: !0
}]
  , o = `snowforest`
  , s = [{
    id: `snowforest`,
    label: `Snowy forest`,
    version: `v2`
}]
  , c = [...s]
  , l = e => e === `2d` || e === `3d`
  , u = e => e === `3d` ? `3d` : `2d`
  , d = [{
    id: `red-bauble`,
    label: `Red bauble`,
    anchorX: .497,
    anchorY: .084
}, {
    id: `blue-bauble`,
    label: `Blue bauble`,
    anchorX: .496,
    anchorY: .084
}, {
    id: `bell`,
    label: `Bell`,
    anchorX: .484,
    anchorY: .086
}, {
    id: `candy-cane`,
    label: `Candy cane`,
    anchorX: .537,
    anchorY: .084
}, {
    id: `snowflake`,
    label: `Snowflake`,
    anchorX: .496,
    anchorY: .084
}, {
    id: `gingerbread`,
    label: `Gingerbread`,
    anchorX: .489,
    anchorY: .082
}, {
    id: `snowman`,
    label: `Snowman`,
    anchorX: .486,
    anchorY: .081
}, {
    id: `santa`,
    label: `Santa`,
    anchorX: .471,
    anchorY: .081
}, {
    id: `reindeer`,
    label: `Reindeer`,
    anchorX: .494,
    anchorY: .091
}, {
    id: `penguin`,
    label: `Penguin`,
    anchorX: .525,
    anchorY: .083
}, {
    id: `stocking`,
    label: `Stocking`,
    anchorX: .613,
    anchorY: .087
}, {
    id: `gift`,
    label: `Gift`,
    anchorX: .542,
    anchorY: .118
}, {
    id: `envelope`,
    label: `Envelope`,
    anchorX: .494,
    anchorY: .181
}, {
    id: `mittens`,
    label: `Mittens`,
    anchorX: .488,
    anchorY: .153
}, {
    id: `bow`,
    label: `Bow`,
    anchorX: .533,
    anchorY: .157
}, {
    id: `holly`,
    label: `Holly`,
    anchorX: .473,
    anchorY: .156
}, {
    id: `pinecone`,
    label: `Pinecone`,
    anchorX: .509,
    anchorY: .088
}, {
    id: `house`,
    label: `Gingerbread house`,
    anchorX: .502,
    anchorY: .086
}, {
    id: `cocoa`,
    label: `Cocoa`,
    anchorX: .408,
    anchorY: .101
}, {
    id: `horse`,
    label: `Rocking horse`,
    anchorX: .509,
    anchorY: .261
}]
  , f = `decomytree_ornament`
  , p = [{
    id: `sparkle`,
    tier: 3,
    cents: 499
}, {
    id: `dazzle`,
    tier: 4,
    cents: 999
}, {
    id: `wonder`,
    tier: 5,
    cents: 1999
}]
  , m = (e, t, n, r={}) => ({
    id: `shine-${e}`,
    label: t,
    tier: n,
    cents: p.find(e => e.tier === n).cents,
    anchorX: .5,
    anchorY: .084,
    ...r
})
  , h = [{
    id: `shine-pearl`,
    label: `Pearl bauble`,
    tier: 1,
    cents: 99,
    anchorX: .5,
    anchorY: .084,
    legacy: !0,
    retired: !0
}, {
    id: `shine-star`,
    label: `Golden star`,
    tier: 2,
    cents: 199,
    anchorX: .5,
    anchorY: .084,
    legacy: !0,
    retired: !0
}, {
    id: `shine-heart`,
    label: `Ruby heart`,
    tier: 3,
    cents: 499,
    anchorX: .5,
    anchorY: .084,
    legacy: !0,
    retired: !0
}, {
    id: `shine-jewel`,
    label: `Royal jewel egg`,
    tier: 4,
    cents: 999,
    anchorX: .5,
    anchorY: .084,
    legacy: !0,
    retired: !0
}, m(`teddy`, `Teddy bear`, 3), m(`bunny`, `Bunny`, 3), m(`dino`, `Little dino`, 3), m(`puppy`, `Puppy`, 3), m(`koala`, `Koala`, 3), m(`panda`, `Panda`, 3), m(`star-v2`, `Golden star`, 3, {
    asset: `shine-star`
}), m(`matryoshka`, `Nesting doll`, 3), m(`unicorn`, `Unicorn`, 4), m(`lucky-cat`, `Lucky cat`, 4), m(`rocket`, `Rocket`, 4), m(`heart-v2`, `Ruby heart`, 4, {
    asset: `shine-heart`
}), m(`pearl-v2`, `Pearl bauble`, 4, {
    asset: `shine-pearl`
}), m(`nutcracker`, `Nutcracker`, 4), m(`crystal-bear`, `Crystal bear`, 5), m(`crystal-bunny`, `Crystal bunny`, 5), m(`dragon`, `Golden dragon`, 5, {
    version: `v2`
}), m(`jewel-v2`, `Royal jewel egg`, 5), m(`castle`, `Castle snow globe`, 5, {
    retired: !0
}), m(`carousel`, `Carousel`, 5, {
    retired: !0
}), ...n.map( ({id: e, label: t, cents: n}) => ({
    id: e,
    label: t,
    cents: n,
    currency: `USD`,
    tier: 6,
    anchorX: .5,
    anchorY: .12
}))];
function g(e, t) {
    return p.map(n => ({
        ...n,
        cents: Number.isSafeInteger(e?.[n.id]) && e[n.id] > 0 ? e[n.id] : n.cents,
        currency: typeof t?.[n.id] == `string` && t[n.id] ? t[n.id] : `USD`
    }))
}
function _(e, t) {
    let n = g(e, t);
    return h.map(e => {
        if (e.tier === 6)
            return e;
        if (e.legacy)
            return {
                ...e,
                currency: `USD`
            };
        let t = n.find(t => t.tier === e.tier);
        return {
            ...e,
            cents: t.cents,
            currency: t.currency
        }
    }
    )
}
var v = (e, t, n) => t || n ? _(t, n).find(t => t.id === e) : h.find(t => t.id === e);
function y(e, t, n) {
    let r = v(e, t, n);
    return r && !r.retired ? r : void 0
}
var b = e => v(e)?.tier ?? 0
  , x = [[.5, .22], [.25, .41], [.5, .41], [.75, .41], [.125, .6], [.375, .6], [.625, .6], [.875, .6], [.125, .79], [.375, .79], [.625, .79], [.875, .79]]
  , S = x.length
  , C = r.map( ([e,t]) => [e * Math.PI / 180, t])
  , w = C.length
  , T = e => e === `3d` ? w : S;
function E(e, t) {
    return Math.floor(Math.max(0, e) / T(t)) + 1
}
function D(e, t, n) {
    let r = T(n)
      , i = Math.max(1, Math.ceil(e / r));
    return {
        page: t === `last` ? i : Math.min(i, Math.max(1, Number.parseInt(t || `1`, 10) || 1)),
        pages: i,
        pageSize: r
    }
}
var O = 512 / 800
  , k = .07
  , A = .16
  , j = .02
  , M = .21
  , N = 1e3
  , P = 1048576
  , F = {
    "audio/webm": `webm`,
    "audio/mp4": `m4a`,
    "audio/ogg": `ogg`
}
  , I = e => {
    let t = B(e) || i[0];
    return `/assets/trees/${t.asset || `tree-${t.id}.webp`}`
}
  , L = e => `/assets/toppers/topper-${V(e)?.id || a[0].id}.webp`
  , R = n => {
    let r = t(n);
    if (r)
        return e(r.gift);
    let i = G(n);
    return `/assets/ornaments/ornament-${i?.asset || n}${i?.version ? `-${i.version}` : ``}.webp`
}
  , z = (e, t) => {
    let n = H(e)
      , r = n?.fallback ? H(n.fallback) ?? n : n
      , i = r?.version;
    return `/assets/scenes/scene-${r?.id || e}${i ? `-${i}` : ``}-${t}.webp`
}
  , B = e => i.find(t => t.id === e)
  , V = e => a.find(t => t.id === e)
  , H = e => c.find(t => t.id === e)
  , U = e => H(e || `classic`)?.indoor === !0;
function W(e) {
    return [...B(e.tree_style)?.pro ? [{
        kind: `tree`,
        id: e.tree_style
    }] : [], ...V(e.topper_style)?.pro ? [{
        kind: `topper`,
        id: e.topper_style
    }] : [], ...H(e.scene_style)?.pro ? [{
        kind: `scene`,
        id: e.scene_style
    }] : []]
}
var G = e => d.find(t => t.id === e) || v(e);
function K(e) {
    return [...e].length
}
var q = [{
    id: `spam`,
    label: `Spam or ads`
}, {
    id: `harassment`,
    label: `Harassment or bullying`
}, {
    id: `hate`,
    label: `Hate or violence`
}, {
    id: `personal_info`,
    label: `Personal information`
}, {
    id: `other`,
    label: `Something else`
}];
export {R as A, D as B, v as C, B as D, V as E, z as F, L as I, I as L, _ as M, g as N, U as O, W as P, E as R, G as S, y as T, r as V, O as _, f as a, N as b, q as c, c as d, w as f, i as g, k as h, M as i, b as j, l as k, s as l, a as m, d as n, A as o, C as p, j as r, S as s, o as t, x as u, P as v, H as w, K as x, F as y, u as z};
