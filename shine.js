var e = function(e) {
    return `/` + e
}
  , t = {}
  , n = function(n, r, i) {
    let a = Promise.resolve();
    if (r && r.length > 0) {
        let n = document.getElementsByTagName(`link`)
          , o = document.querySelector(`meta[property=csp-nonce]`)
          , s = o?.nonce || o?.getAttribute(`nonce`);
        function c(e) {
            return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
                status: `fulfilled`,
                value: e
            }), e => ({
                status: `rejected`,
                reason: e
            }))))
        }
        function l(e) {
            return import.meta.resolve ? import.meta.resolve(e) : new URL(e,import.meta.url).href
        }
        a = c(r.map(r => {
            if (r = e(r, i),
            r = l(r),
            r in t)
                return;
            t[r] = !0;
            let a = r.endsWith(`.css`);
            for (let e = n.length - 1; e >= 0; e--) {
                let t = n[e];
                if (t.href === r && (!a || t.rel === `stylesheet`))
                    return
            }
            let o = document.createElement(`link`);
            if (o.rel = a ? `stylesheet` : `modulepreload`,
            a || (o.as = `script`),
            o.crossOrigin = ``,
            o.href = r,
            s && o.setAttribute(`nonce`, s),
            document.head.appendChild(o),
            a)
                return new Promise( (e, t) => {
                    o.addEventListener(`load`, e),
                    o.addEventListener(`error`, () => t(Error(`Unable to preload CSS for ${r}`)))
                }
                )
        }
        ))
    }
    function o(e) {
        let t = new Event(`vite:preloadError`,{
            cancelable: !0
        });
        if (t.payload = e,
        window.dispatchEvent(t),
        !t.defaultPrevented)
            throw e
    }
    return a.then(e => {
        for (let t of e || [])
            t.status === `rejected` && o(t.reason);
        return n().catch(o)
    }
    )
}
  , r = [0, 2, 3, 4, 6]
  , i = [[-14, 16, 24, 0], [88, 48, 18, -1.1], [6, 86, 16, -1.9], [78, 2, 20, -.5], [-24, 60, 14, -1.5], [104, 14, 15, -2.2]]
  , a = {
    3: [[28, 32, 16, 0], [72, 50, 13, -1.2], [40, 78, 12, -2.4]],
    4: [[30, 34, 22, 0]],
    5: [[30, 32, 30, 0], [70, 60, 24, -2.6]]
}
  , o = {
    4: [[14, 88, 4, 0], [84, 82, 3.5, -2.4], [24, 70, 3, -4.6], [76, 66, 3, -1.3]],
    5: [[12, 90, 4, 0], [86, 84, 3.5, -2.4], [50, 94, 3, -4.6], [20, 72, 3, -1.3], [80, 64, 3.5, -5.2], [34, 92, 2.5, -3.5]]
};
export {n as a, i, o as n, r, a as t};
