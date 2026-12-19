import {E as e, I as t, P as n, g as r, m as i} from "./catalog.js";
var a = r.map( ({id: e, pro: t}) => t ? {
    id: e,
    pro: !0
} : {
    id: e
})
  , o = i.map( ({id: e, pro: t}) => ({
    id: e,
    flat: e,
    pro: t
}))
  , s = [{
    id: `gold-star`,
    flat: `star`,
    pro: !1
}, {
    id: `velvet-bow`,
    flat: `bow`,
    pro: !1
}, {
    id: `ruby-finial`,
    flat: `star`,
    pro: !1
}]
  , c = [{
    id: `pine-woods`,
    label: `Midnight pines`,
    zh: `雪夜松林`,
    zhTw: `雪夜松林`,
    indoor: !1,
    pro: !1
}]
  , l = new Set([`train`, `presents`, `snow-village`, `lantern-walk`])
  , u = e => a.find(t => t.id === e)
  , d = e => o.find(t => t.id === (e === `ice-crystal` ? `snowflake` : e)) ?? s.find(t => t.id === e)
  , f = e => c.find(t => t.id === e);
function p(e, t, r) {
    if (t)
        return [];
    if (`tree_style` in e) {
        let t = r && `tree_style` in r ? r : void 0;
        return n(e).filter( ({kind: e, id: n}) => t?.[`${e}_style`] !== n)
    }
    let i = r && `topper` in r ? r : void 0
      , a = [];
    return e.tree !== i?.tree && u(e.tree)?.pro && a.push({
        kind: `tree`,
        id: e.tree
    }),
    e.topper !== i?.topper && d(e.topper)?.pro && a.push({
        kind: `topper`,
        id: e.topper
    }),
    e.scene !== i?.scene && f(e.scene)?.pro && a.push({
        kind: `scene`,
        id: e.scene
    }),
    a
}
function m(e) {
    if (!e || typeof e != `object` || Array.isArray(e))
        return null;
    let t = e
      , n = u(t.tree)
      , r = d(t.topper)
      , i = f(t.scene);
    return t.base !== void 0 && !l.has(t.base) ? null : n && r && i ? {
        tree: n.id,
        topper: r.id,
        scene: i.id,
        base: `train`
    } : null
}
var h = {
    fireplace: `hearth`,
    classic: `pine-woods`,
    snowforest: `pine-woods`,
    "winter-garden": `pine-woods`,
    village: `village-lane`,
    aurora: `aurora-valley`,
    starlight: `aurora-valley`
};
function g(e, t) {
    let n = m(e);
    if (n)
        return n;
    let r = t?.tree_style
      , i = t?.topper_style
      , a = t?.scene_style;
    return {
        tree: u(r)?.id ?? `forest`,
        topper: o.find(e => e.id === i)?.id ?? o[0].id,
        scene: f(a)?.id ?? (a && Object.hasOwn(h, a) ? h[a] : `hearth`),
        base: `train`
    }
}
function _(e) {
    return {
        tree_style: u(e.tree)?.id ?? `forest`,
        topper_style: d(e.topper)?.flat ?? `star`,
        scene_style: f(e.scene)?.indoor ? `fireplace` : `snowforest`
    }
}
var v = `/assets/tree-3d/studio`
  , y = e => `${v}/trees/${u(e)?.id ?? `forest`}-thumb.webp`;
function b(e, t=448, n=512) {
    return (t - (t - e) / 3) / n
}
var x = {
    heart: b(80),
    snowflake: b(32),
    "santa-hat": b(108),
    crown: b(176),
    angel: b(32),
    star: b(49),
    bow: b(90),
    bell: b(32),
    poinsettia: b(48),
    moon: b(32),
    northstar: b(32),
    globe: b(32)
};
function S(n, r) {
    if (r)
        return {
            src: r,
            size: .22,
            anchorX: .5,
            anchorY: 2 / 3
        };
    if (!n)
        return;
    if (n === `ruby-finial`)
        return {
            src: `${v}/toppers/ruby-finial-thumb.webp`,
            size: .25,
            anchorX: .5,
            anchorY: b(20, 240, 256)
        };
    let i = e(d(n)?.flat ?? n) ?? e(`star`)
      , a = i.id === `bow` ? 276 / 512 : i.anchorX;
    return {
        src: t(i.id),
        size: i.size,
        anchorX: a,
        anchorY: x[i.id] ?? i.anchorY
    }
}
export {f as a, _ as c, g as d, S as f, v as i, p as l, o as n, d as o, y as p, a as r, u as s, c as t, m as u};
