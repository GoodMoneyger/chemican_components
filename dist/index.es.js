var up = (e) => {
  throw TypeError(e);
};
var fp = (e, t, n) => t.has(e) || up("Cannot " + n);
var wt = (e, t, n) => (fp(e, t, "read from private field"), n ? n.call(e) : t.get(e)), hp = (e, t, n) => t.has(e) ? up("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Rl = (e, t, n, r) => (fp(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n);
import * as m from "react";
import E, { forwardRef as Cg, createElement as Dl, useState as ht, useLayoutEffect as $u, createContext as Di, useContext as fi, useCallback as Me, useRef as yt, useEffect as yn, useMemo as Jr, useInsertionEffect as m2, memo as g2, startTransition as v2, useImperativeHandle as b2 } from "react";
import * as as from "react-dom";
import { flushSync as bd } from "react-dom";
var ia = { exports: {} }, Ms = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pp;
function y2() {
  if (pp) return Ms;
  pp = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, s) {
    var i = null;
    if (s !== void 0 && (i = "" + s), o.key !== void 0 && (i = "" + o.key), "key" in o) {
      s = {};
      for (var a in o)
        a !== "key" && (s[a] = o[a]);
    } else s = o;
    return o = s.ref, {
      $$typeof: e,
      type: r,
      key: i,
      ref: o !== void 0 ? o : null,
      props: s
    };
  }
  return Ms.Fragment = t, Ms.jsx = n, Ms.jsxs = n, Ms;
}
var Os = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mp;
function x2() {
  return mp || (mp = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(P) {
      if (P == null) return null;
      if (typeof P == "function")
        return P.$$typeof === N ? null : P.displayName || P.name || null;
      if (typeof P == "string") return P;
      switch (P) {
        case x:
          return "Fragment";
        case v:
          return "Profiler";
        case w:
          return "StrictMode";
        case _:
          return "Suspense";
        case k:
          return "SuspenseList";
        case R:
          return "Activity";
        case I:
          return "ViewTransition";
      }
      if (typeof P == "object")
        switch (typeof P.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), P.$$typeof) {
          case C:
            return "Portal";
          case S:
            return P.displayName || "Context";
          case g:
            return (P._context.displayName || "Context") + ".Consumer";
          case b:
            var F = P.render;
            return P = P.displayName, P || (P = F.displayName || F.name || "", P = P !== "" ? "ForwardRef(" + P + ")" : "ForwardRef"), P;
          case M:
            return F = P.displayName || null, F !== null ? F : e(P.type) || "Memo";
          case O:
            F = P._payload, P = P._init;
            try {
              return e(P(F));
            } catch {
            }
        }
      return null;
    }
    function t(P) {
      return "" + P;
    }
    function n(P) {
      try {
        t(P);
        var F = !1;
      } catch {
        F = !0;
      }
      if (F) {
        F = console;
        var q = F.error, W = typeof Symbol == "function" && Symbol.toStringTag && P[Symbol.toStringTag] || P.constructor.name || "Object";
        return q.call(
          F,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          W
        ), t(P);
      }
    }
    function r(P) {
      if (P === x) return "<>";
      if (typeof P == "object" && P !== null && P.$$typeof === O)
        return "<...>";
      try {
        var F = e(P);
        return F ? "<" + F + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var P = T.A;
      return P === null ? null : P.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function i(P) {
      if (V.call(P, "key")) {
        var F = Object.getOwnPropertyDescriptor(P, "key").get;
        if (F && F.isReactWarning) return !1;
      }
      return P.key !== void 0;
    }
    function a(P, F) {
      function q() {
        G || (G = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          F
        ));
      }
      q.isReactWarning = !0, Object.defineProperty(P, "key", {
        get: q,
        configurable: !0
      });
    }
    function c() {
      var P = e(this.type);
      return z[P] || (z[P] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), P = this.props.ref, P !== void 0 ? P : null;
    }
    function l(P, F, q, W, $, U) {
      var le = q.ref;
      return P = {
        $$typeof: y,
        type: P,
        key: F,
        props: q,
        _owner: W
      }, (le !== void 0 ? le : null) !== null ? Object.defineProperty(P, "ref", {
        enumerable: !1,
        get: c
      }) : Object.defineProperty(P, "ref", { enumerable: !1, value: null }), P._store = {}, Object.defineProperty(P._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(P, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(P, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: $
      }), Object.defineProperty(P, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: U
      }), Object.freeze && (Object.freeze(P.props), Object.freeze(P)), P;
    }
    function u(P, F, q, W, $, U) {
      var le = F.children;
      if (le !== void 0)
        if (W)
          if (L(le)) {
            for (W = 0; W < le.length; W++)
              d(le[W]);
            Object.freeze && Object.freeze(le);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else d(le);
      if (V.call(F, "key")) {
        le = e(P);
        var X = Object.keys(F).filter(function(be) {
          return be !== "key";
        });
        W = 0 < X.length ? "{key: someKey, " + X.join(": ..., ") + ": ...}" : "{key: someKey}", H[le + W] || (X = 0 < X.length ? "{" + X.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          W,
          le,
          X,
          le
        ), H[le + W] = !0);
      }
      if (le = null, q !== void 0 && (n(q), le = "" + q), i(F) && (n(F.key), le = "" + F.key), "key" in F) {
        q = {};
        for (var K in F)
          K !== "key" && (q[K] = F[K]);
      } else q = F;
      return le && a(
        q,
        typeof P == "function" ? P.displayName || P.name || "Unknown" : P
      ), l(
        P,
        le,
        q,
        o(),
        $,
        U
      );
    }
    function d(P) {
      h(P) ? P._store && (P._store.validated = 1) : typeof P == "object" && P !== null && P.$$typeof === O && (P._payload.status === "fulfilled" ? h(P._payload.value) && P._payload.value._store && (P._payload.value._store.validated = 1) : P._store && (P._store.validated = 1));
    }
    function h(P) {
      return typeof P == "object" && P !== null && P.$$typeof === y;
    }
    var p = E, y = Symbol.for("react.transitional.element"), C = Symbol.for("react.portal"), x = Symbol.for("react.fragment"), w = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), S = Symbol.for("react.context"), b = Symbol.for("react.forward_ref"), _ = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), M = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), R = Symbol.for("react.activity"), I = Symbol.for("react.view_transition"), N = Symbol.for("react.client.reference"), T = p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = Object.prototype.hasOwnProperty, L = Array.isArray, D = console.createTask ? console.createTask : function() {
      return null;
    };
    p = {
      react_stack_bottom_frame: function(P) {
        return P();
      }
    };
    var G, z = {}, B = p.react_stack_bottom_frame.bind(
      p,
      s
    )(), j = D(r(s)), H = {};
    Os.Fragment = x, Os.jsx = function(P, F, q) {
      var W = 1e4 > T.recentlyCreatedOwnerStacks++;
      if (W) {
        var $ = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var U = Error("react-stack-top-frame");
        Error.stackTraceLimit = $;
      } else U = B;
      return u(
        P,
        F,
        q,
        !1,
        U,
        W ? D(r(P)) : j
      );
    }, Os.jsxs = function(P, F, q) {
      var W = 1e4 > T.recentlyCreatedOwnerStacks++;
      if (W) {
        var $ = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var U = Error("react-stack-top-frame");
        Error.stackTraceLimit = $;
      } else U = B;
      return u(
        P,
        F,
        q,
        !0,
        U,
        W ? D(r(P)) : j
      );
    };
  })()), Os;
}
var gp;
function w2() {
  return gp || (gp = 1, process.env.NODE_ENV === "production" ? ia.exports = y2() : ia.exports = x2()), ia.exports;
}
var f = w2();
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
var C2 = {
  outline: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  },
  filled: {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    stroke: "none"
  }
};
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $e = (e, t, n, r) => {
  const o = Cg(
    ({
      color: s = "currentColor",
      size: i = 24,
      stroke: a = 2,
      title: c,
      className: l,
      children: u,
      ...d
    }, h) => Dl(
      "svg",
      {
        ref: h,
        ...C2[e],
        width: i,
        height: i,
        className: ["tabler-icon", `tabler-icon-${t}`, l].filter(Boolean).join(" "),
        ...e === "filled" ? {
          fill: s
        } : {
          strokeWidth: a,
          stroke: s
        },
        ...d
      },
      [
        c && Dl("title", { key: "svg-title" }, c),
        ...r.map(([p, y]) => Dl(p, y)),
        ...Array.isArray(u) ? u : [u]
      ]
    )
  );
  return o.displayName = `${n}`, o;
};
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S2 = [["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0", key: "svg-0" }], ["path", { d: "M12 8v4", key: "svg-1" }], ["path", { d: "M12 16h.01", key: "svg-2" }]], _2 = /* @__PURE__ */ $e("outline", "alert-circle", "AlertCircle", S2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k2 = [["path", { d: "M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12", key: "svg-0" }], ["path", { d: "M16 3l0 4", key: "svg-1" }], ["path", { d: "M8 3l0 4", key: "svg-2" }], ["path", { d: "M4 11l16 0", key: "svg-3" }], ["path", { d: "M8 15h2v2h-2l0 -2", key: "svg-4" }]], E2 = /* @__PURE__ */ $e("outline", "calendar-event", "CalendarEvent", k2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P2 = [["path", { d: "M5 12l5 5l10 -10", key: "svg-0" }]], Sg = /* @__PURE__ */ $e("outline", "check", "Check", P2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M2 = [["path", { d: "M6 9l6 6l6 -6", key: "svg-0" }]], Ni = /* @__PURE__ */ $e("outline", "chevron-down", "ChevronDown", M2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O2 = [["path", { d: "M15 6l-6 6l6 6", key: "svg-0" }]], R2 = /* @__PURE__ */ $e("outline", "chevron-left", "ChevronLeft", O2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D2 = [["path", { d: "M9 6l6 6l-6 6", key: "svg-0" }]], Fu = /* @__PURE__ */ $e("outline", "chevron-right", "ChevronRight", D2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N2 = [["path", { d: "M6 15l6 -6l6 6", key: "svg-0" }]], I2 = /* @__PURE__ */ $e("outline", "chevron-up", "ChevronUp", N2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A2 = [["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", key: "svg-0" }], ["path", { d: "M9 12l2 2l4 -4", key: "svg-1" }]], T2 = /* @__PURE__ */ $e("outline", "circle-check", "CircleCheck", A2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j2 = [["path", { d: "M12 18.004h-5.343c-2.572 -.004 -4.657 -2.011 -4.657 -4.487c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.38 0 2.57 .811 3.128 1.986", key: "svg-0" }], ["path", { d: "M19 22v-6", key: "svg-1" }], ["path", { d: "M22 19l-3 -3l-3 3", key: "svg-2" }]], $2 = /* @__PURE__ */ $e("outline", "cloud-up", "CloudUp", j2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F2 = [["path", { d: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-0" }], ["path", { d: "M11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-1" }], ["path", { d: "M11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-2" }]], _g = /* @__PURE__ */ $e("outline", "dots-vertical", "DotsVertical", F2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const W2 = [["path", { d: "M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-0" }], ["path", { d: "M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-1" }], ["path", { d: "M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-2" }], ["path", { d: "M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-3" }], ["path", { d: "M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-4" }], ["path", { d: "M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-5" }]], kg = /* @__PURE__ */ $e("outline", "grip-vertical", "GripVertical", W2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L2 = [["path", { d: "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12", key: "svg-0" }], ["path", { d: "M9 4v16", key: "svg-1" }], ["path", { d: "M15 10l-2 2l2 2", key: "svg-2" }]], V2 = /* @__PURE__ */ $e("outline", "layout-sidebar-left-collapse", "LayoutSidebarLeftCollapse", L2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z2 = [["path", { d: "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12", key: "svg-0" }], ["path", { d: "M9 4v16", key: "svg-1" }], ["path", { d: "M14 10l2 2l-2 2", key: "svg-2" }]], B2 = /* @__PURE__ */ $e("outline", "layout-sidebar-left-expand", "LayoutSidebarLeftExpand", z2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H2 = [["path", { d: "M12 6l0 -3", key: "svg-0" }], ["path", { d: "M16.25 7.75l2.15 -2.15", key: "svg-1" }], ["path", { d: "M18 12l3 0", key: "svg-2" }], ["path", { d: "M16.25 16.25l2.15 2.15", key: "svg-3" }], ["path", { d: "M12 18l0 3", key: "svg-4" }], ["path", { d: "M7.75 16.25l-2.15 2.15", key: "svg-5" }], ["path", { d: "M6 12l-3 0", key: "svg-6" }], ["path", { d: "M7.75 7.75l-2.15 -2.15", key: "svg-7" }]], G2 = /* @__PURE__ */ $e("outline", "loader", "Loader", H2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y2 = [["path", { d: "M4 6l16 0", key: "svg-0" }], ["path", { d: "M4 12l16 0", key: "svg-1" }], ["path", { d: "M4 18l16 0", key: "svg-2" }]], U2 = /* @__PURE__ */ $e("outline", "menu-2", "Menu2", Y2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K2 = [["path", { d: "M5 12l14 0", key: "svg-0" }]], q2 = /* @__PURE__ */ $e("outline", "minus", "Minus", K2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X2 = [["path", { d: "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4", key: "svg-0" }], ["path", { d: "M13.5 6.5l4 4", key: "svg-1" }]], Eg = /* @__PURE__ */ $e("outline", "pencil", "Pencil", X2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z2 = [["path", { d: "M3.06 13a9 9 0 1 0 .49 -4.087", key: "svg-0" }], ["path", { d: "M3 4.001v5h5", key: "svg-1" }], ["path", { d: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-2" }]], Pg = /* @__PURE__ */ $e("outline", "restore", "Restore", Z2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q2 = [["path", { d: "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", key: "svg-0" }], ["path", { d: "M21 21l-6 -6", key: "svg-1" }]], Wu = /* @__PURE__ */ $e("outline", "search", "Search", Q2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J2 = [["path", { d: "M4 7h16", key: "svg-0" }], ["path", { d: "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12", key: "svg-1" }], ["path", { d: "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3", key: "svg-2" }], ["path", { d: "M10 12l4 4m0 -4l-4 4", key: "svg-3" }]], eC = /* @__PURE__ */ $e("outline", "trash-x", "TrashX", J2);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tC = [["path", { d: "M4 7l16 0", key: "svg-0" }], ["path", { d: "M10 11l0 6", key: "svg-1" }], ["path", { d: "M14 11l0 6", key: "svg-2" }], ["path", { d: "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12", key: "svg-3" }], ["path", { d: "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3", key: "svg-4" }]], Mg = /* @__PURE__ */ $e("outline", "trash", "Trash", tC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nC = [["path", { d: "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0", key: "svg-0" }], ["path", { d: "M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2", key: "svg-1" }]], rC = /* @__PURE__ */ $e("outline", "user", "User", nC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oC = [["path", { d: "M18 6l-12 12", key: "svg-0" }], ["path", { d: "M6 6l12 12", key: "svg-1" }]], Lu = /* @__PURE__ */ $e("outline", "x", "X", oC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sC = [["path", { d: "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm.01 13l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-.01 -8a1 1 0 0 0 -.993 .883l-.007 .117v4l.007 .117a1 1 0 0 0 1.986 0l.007 -.117v-4l-.007 -.117a1 1 0 0 0 -.993 -.883z", key: "svg-0" }]], iC = /* @__PURE__ */ $e("filled", "alert-circle-filled", "AlertCircleFilled", sC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const aC = [["path", { d: "M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-1.293 5.953a1 1 0 0 0 -1.32 -.083l-.094 .083l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.403 1.403l.083 .094l2 2l.094 .083a1 1 0 0 0 1.226 0l.094 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z", key: "svg-0" }]], Og = /* @__PURE__ */ $e("filled", "circle-check-filled", "CircleCheckFilled", aC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cC = [["path", { d: "M17 3.34a10 10 0 1 1 -15 8.66l.005 -.324a10 10 0 0 1 14.995 -8.336m-5 11.66a1 1 0 0 0 -1 1v.01a1 1 0 0 0 2 0v-.01a1 1 0 0 0 -1 -1m0 -7a1 1 0 0 0 -1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0 -1 -1", key: "svg-0" }]], vp = /* @__PURE__ */ $e("filled", "exclamation-circle-filled", "ExclamationCircleFilled", cC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lC = [["path", { d: "M9 3a1 1 0 0 1 .608 .206l.1 .087l2.706 2.707h6.586a3 3 0 0 1 2.995 2.824l.005 .176v8a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-11a3 3 0 0 1 2.824 -2.995l.176 -.005h4z", key: "svg-0" }]], bp = /* @__PURE__ */ $e("filled", "folder-filled", "FolderFilled", lC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dC = [["path", { d: "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 9h-1l-.117 .007a1 1 0 0 0 0 1.986l.117 .007v3l.007 .117a1 1 0 0 0 .876 .876l.117 .007h1l.117 -.007a1 1 0 0 0 .876 -.876l.007 -.117l-.007 -.117a1 1 0 0 0 -.764 -.857l-.112 -.02l-.117 -.006v-3l-.007 -.117a1 1 0 0 0 -.876 -.876l-.117 -.007zm.01 -3l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007z", key: "svg-0" }]], Ia = /* @__PURE__ */ $e("filled", "info-circle-filled", "InfoCircleFilled", dC);
/**
 * @license @tabler/icons-react v3.57.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uC = [["path", { d: "M12 2a5 5 0 0 1 5 5v3a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3v-3a5 5 0 0 1 5 -5m0 12a2 2 0 0 0 -1.995 1.85l-.005 .15a2 2 0 1 0 2 -2m0 -10a3 3 0 0 0 -3 3v3h6v-3a3 3 0 0 0 -3 -3", key: "svg-0" }]], fC = /* @__PURE__ */ $e("filled", "lock-filled", "LockFilled", uC);
var hC = Object.defineProperty, Vu = (e, t) => hC(e, "name", { value: t, configurable: !0 });
function yd(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Vu(yd, "setRef");
function eo(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((o) => {
      const s = yd(o, t);
      return !n && typeof s == "function" && (n = !0), s;
    });
    if (n)
      return () => {
        for (let o = 0; o < r.length; o++) {
          const s = r[o];
          typeof s == "function" ? s() : yd(e[o], null);
        }
      };
  };
}
Vu(eo, "composeRefs");
function xe(...e) {
  return m.useCallback(eo(...e), e);
}
Vu(xe, "useComposedRefs");
var pC = Object.defineProperty, Rg = (e, t) => pC(e, "name", { value: t, configurable: !0 });
function mC(e) {
  return !(!e || {}.toString.call(e) !== "[object Function]");
}
Rg(mC, "isFunction");
function Dg(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
Rg(Dg, "isPromiseLike");
var gC = Object.defineProperty, Ng = (e, t) => gC(e, "name", { value: t, configurable: !0 }), yp = m[" use ".trim().toString()], vC = Symbol.for("react.lazy");
function zu(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === vC && "_payload" in e && Dg(e._payload);
}
Ng(zu, "isLazyComponent");
function Ig(e) {
  let t = e;
  for (; zu(t) && typeof yp == "function"; )
    t = yp(t._payload);
  return t;
}
Ng(Ig, "useUnwrappedLazy");
var bC = Object.defineProperty, Ln = (e, t) => bC(e, "name", { value: t, configurable: !0 }), xp = m[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function wn(e) {
  const t = m.forwardRef((n, r) => {
    let { children: o, ...s } = n, i = null, a = !1;
    const c = [];
    o = Ig(o), m.Children.forEach(o, (h) => {
      var p;
      if (Fg(h)) {
        a = !0;
        const y = h;
        let C = "child" in y.props ? y.props.child : y.props.children;
        for (; zu(C) && typeof xp == "function"; )
          C = xp(C._payload);
        i = yC(y, C), c.push((p = i == null ? void 0 : i.props) == null ? void 0 : p.children);
      } else
        c.push(h);
    }), i ? i = m.cloneElement(i, void 0, c) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !a && m.Children.count(o) === 1 && m.isValidElement(o) && (i = o)
    );
    const l = i ? $g(i) : void 0, u = xe(r, l);
    if (!i) {
      if (o || o === 0)
        throw new Error(
          a ? wC(e) : xC(e)
        );
      return o;
    }
    const d = jg(s, i.props ?? {});
    return i.type !== m.Fragment && (d.ref = r ? u : l), m.cloneElement(i, d);
  });
  return t.displayName = `${e}.Slot`, t;
}
Ln(wn, "createSlot");
var ao = /* @__PURE__ */ wn("Slot"), Ag = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Bu(e) {
  const t = /* @__PURE__ */ Ln((n) => "child" in n ? n.children(n.child) : n.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = Ag, t;
}
Ln(Bu, "createSlottable");
var Tg = /* @__PURE__ */ Bu("Slottable"), yC = /* @__PURE__ */ Ln((e, t) => "child" in e.props ? m.isValidElement(t) ? m.cloneElement(t, void 0, e.props.children(t.props.children)) : null : m.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function jg(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r], s = t[r];
    /^on[A-Z]/.test(r) ? o && s ? n[r] = (...a) => {
      const c = s(...a);
      return o(...a), c;
    } : o && (n[r] = o) : r === "style" ? n[r] = { ...o, ...s } : r === "className" ? n[r] = [o, s].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = Wg(s, o));
  }
  return { ...e, ...n };
}
Ln(jg, "mergeProps");
function $g(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
Ln($g, "getElementRef");
function Fg(e) {
  return m.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Ag;
}
Ln(Fg, "isSlottable");
function Wg(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Ln(Wg, "concatAriaDescribedby");
var xC = /* @__PURE__ */ Ln((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), wC = /* @__PURE__ */ Ln((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), CC = Object.defineProperty, SC = (e, t) => CC(e, "name", { value: t, configurable: !0 }), _C = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], ue = _C.reduce((e, t) => {
  const n = /* @__PURE__ */ wn(`Primitive.${t}`), r = m.forwardRef((o, s) => {
    const { asChild: i, ...a } = o, c = i ? n : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ f.jsx(c, { ...a, ref: s });
  });
  return r.displayName = `Primitive.${t}`, { ...e, [t]: r };
}, {});
function kc(e, t) {
  e && as.flushSync(() => e.dispatchEvent(t));
}
SC(kc, "dispatchDiscreteCustomEvent");
var kC = Object.defineProperty, EC = (e, t) => kC(e, "name", { value: t, configurable: !0 }), Lg = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), Hu = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ EC(function(t, n) {
    return /* @__PURE__ */ f.jsx(
      ue.span,
      {
        ...t,
        ref: n,
        style: { ...Lg, ...t.style }
      }
    );
  }, "VisuallyHidden")
), PC = Object.defineProperty, on = (e, t) => PC(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function MC(e, t) {
  const n = m.createContext(t);
  n.displayName = e + "Context";
  const r = /* @__PURE__ */ on((s) => {
    const { children: i, ...a } = s, c = m.useMemo(() => a, Object.values(a));
    return /* @__PURE__ */ f.jsx(n.Provider, { value: c, children: i });
  }, "Provider");
  r.displayName = e + "Provider";
  function o(s, i = {}) {
    const { optional: a = !1 } = i, c = m.useContext(n);
    if (c) return c;
    if (t !== void 0) return t;
    if (!a)
      throw new Error(`\`${s}\` must be used within \`${e}\``);
  }
  return on(o, "useContext"), [r, o];
}
on(MC, "createContext");
// @__NO_SIDE_EFFECTS__
function ct(e, t = []) {
  let n = [];
  function r(s, i) {
    const a = m.createContext(i);
    a.displayName = s + "Context";
    const c = n.length;
    n = [...n, i];
    const l = /* @__PURE__ */ on((d) => {
      var w;
      const { scope: h, children: p, ...y } = d, C = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || a, x = m.useMemo(() => y, Object.values(y));
      return /* @__PURE__ */ f.jsx(C.Provider, { value: x, children: p });
    }, "Provider");
    l.displayName = s + "Provider";
    function u(d, h, p = {}) {
      var w;
      const { optional: y = !1 } = p, C = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || a, x = m.useContext(C);
      if (x) return x;
      if (i !== void 0) return i;
      if (!y)
        throw new Error(`\`${d}\` must be used within \`${s}\``);
    }
    return on(u, "useContext"), [l, u];
  }
  on(r, "createContext");
  const o = /* @__PURE__ */ on(() => {
    const s = n.map((i) => m.createContext(i));
    return /* @__PURE__ */ on(function(a) {
      const c = (a == null ? void 0 : a[e]) || s;
      return m.useMemo(
        () => ({ [`__scope${e}`]: { ...a, [e]: c } }),
        [a, c]
      );
    }, "useScope");
  }, "createScope");
  return o.scopeName = e, [r, Vg(o, ...t)];
}
on(ct, "createContextScope");
function Vg(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = /* @__PURE__ */ on(() => {
    const r = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return /* @__PURE__ */ on(function(s) {
      const i = r.reduce((a, { useScope: c, scopeName: l }) => {
        const d = c(s)[`__scope${l}`];
        return { ...a, ...d };
      }, {});
      return m.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    }, "useComposedScopes");
  }, "createScope");
  return n.scopeName = t.scopeName, n;
}
on(Vg, "composeContextScopes");
var Le = globalThis != null && globalThis.document ? m.useLayoutEffect : () => {
}, OC = Object.defineProperty, ft = (e, t) => OC(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Ii(e) {
  const t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ ct(t), [o, s] = n(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), i = /* @__PURE__ */ ft((C) => {
    const { scope: x, children: w } = C, v = m.useRef(null), g = m.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ f.jsx(o, { scope: x, itemMap: g, collectionRef: v, children: w });
  }, "CollectionProvider");
  i.displayName = t;
  const a = e + "CollectionSlot", c = /* @__PURE__ */ wn(a), l = m.forwardRef(
    (C, x) => {
      const { scope: w, children: v } = C, g = s(a, w), S = xe(x, g.collectionRef);
      return /* @__PURE__ */ f.jsx(c, { ref: S, children: v });
    }
  );
  l.displayName = a;
  const u = e + "CollectionItemSlot", d = "data-radix-collection-item", h = /* @__PURE__ */ wn(u), p = m.forwardRef(
    (C, x) => {
      const { scope: w, children: v, ...g } = C, S = m.useRef(null), b = xe(x, S), _ = s(u, w);
      return m.useEffect(() => (_.itemMap.set(S, { ref: S, ...g }), () => void _.itemMap.delete(S))), /* @__PURE__ */ f.jsx(h, { [d]: "", ref: b, children: v });
    }
  );
  p.displayName = u;
  function y(C) {
    const x = s(e + "CollectionConsumer", C);
    return m.useCallback(() => {
      const v = x.collectionRef.current;
      if (!v) return [];
      const g = Array.from(v.querySelectorAll(`[${d}]`));
      return Array.from(x.itemMap.values()).sort(
        (_, k) => g.indexOf(_.ref.current) - g.indexOf(k.ref.current)
      );
    }, [x.collectionRef, x.itemMap]);
  }
  return ft(y, "useCollection"), [
    { Provider: i, Slot: l, ItemSlot: p },
    y,
    r
  ];
}
ft(Ii, "createCollection");
var wp = /* @__PURE__ */ new WeakMap(), Je, Xt, aa = (Xt = class extends Map {
  constructor(n) {
    super(n);
    hp(this, Je);
    Rl(this, Je, [...super.keys()]), wp.set(this, !0);
  }
  set(n, r) {
    return wp.get(this) && !this.has(n) && wt(this, Je).push(n), super.set(n, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(n, r, o) {
    const s = this.has(r), i = s ? this.size : this.size + 1, a = Gu(n), c = a >= 0 ? Math.min(a, i - 1) : Math.max(i + a, 0);
    if (s ? wt(this, Je).indexOf(r) === c : c === this.size)
      return this.set(r, o), this;
    const l = wt(this, Je).filter((d) => d !== r);
    l.splice(c, 0, r);
    const u = l.map((d) => [
      d,
      d === r ? o : this.get(d)
    ]);
    this.clear();
    for (const [d, h] of u)
      this.set(d, h);
    return this;
  }
  with(n, r, o) {
    const s = new Xt(this);
    return s.insert(n, r, o), s;
  }
  before(n) {
    const r = wt(this, Je).indexOf(n) - 1;
    if (!(r < 0))
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(n, r, o) {
    const s = wt(this, Je).indexOf(n);
    if (s === -1)
      return this;
    const i = wt(this, Je).indexOf(r), a = i !== -1 && i < s ? s - 1 : s;
    return this.insert(a, r, o);
  }
  after(n) {
    let r = wt(this, Je).indexOf(n);
    if (r = r === -1 || r === this.size - 1 ? -1 : r + 1, r !== -1)
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(n, r, o) {
    const s = wt(this, Je).indexOf(n);
    if (s === -1)
      return this;
    const i = wt(this, Je).indexOf(r), a = i !== -1 && i <= s ? s : s + 1;
    return this.insert(a, r, o);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Rl(this, Je, []), super.clear();
  }
  delete(n) {
    const r = super.delete(n);
    return r && wt(this, Je).splice(wt(this, Je).indexOf(n), 1), r;
  }
  deleteAt(n) {
    const r = this.keyAt(n);
    return r !== void 0 ? this.delete(r) : !1;
  }
  at(n) {
    const r = Aa(wt(this, Je), n);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(n) {
    const r = Aa(wt(this, Je), n);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(n) {
    return wt(this, Je).indexOf(n);
  }
  keyAt(n) {
    return Aa(wt(this, Je), n);
  }
  from(n, r) {
    const o = this.indexOf(n);
    if (o === -1)
      return;
    let s = o + r;
    return s < 0 && (s = 0), s >= this.size && (s = this.size - 1), this.at(s);
  }
  keyFrom(n, r) {
    const o = this.indexOf(n);
    if (o === -1)
      return;
    let s = o + r;
    return s < 0 && (s = 0), s >= this.size && (s = this.size - 1), this.keyAt(s);
  }
  find(n, r) {
    let o = 0;
    for (const s of this) {
      if (Reflect.apply(n, r, [s, o, this]))
        return s;
      o++;
    }
  }
  findIndex(n, r) {
    let o = 0;
    for (const s of this) {
      if (Reflect.apply(n, r, [s, o, this]))
        return o;
      o++;
    }
    return -1;
  }
  filter(n, r) {
    const o = [];
    let s = 0;
    for (const i of this)
      Reflect.apply(n, r, [i, s, this]) && o.push(i), s++;
    return new Xt(o);
  }
  map(n, r) {
    const o = [];
    let s = 0;
    for (const i of this)
      o.push([i[0], Reflect.apply(n, r, [i, s, this])]), s++;
    return new Xt(o);
  }
  reduce(...n) {
    const [r, o] = n, s = n.length > 1;
    if (!s && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let i = 0, a = o;
    for (const c of this)
      i === 0 && !s ? a = c : a = Reflect.apply(r, this, [a, c, i, this]), i++;
    return a;
  }
  reduceRight(...n) {
    const [r, o] = n, s = n.length > 1;
    if (!s && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let i = o;
    for (let a = this.size - 1; a >= 0; a--) {
      const c = this.entryAt(a);
      a === this.size - 1 && !s ? i = c : i = Reflect.apply(r, this, [i, c, a, this]);
    }
    return i;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(n) {
    if (typeof n != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const r = [...this.entries()].sort(n);
    this.clear();
    for (const [o, s] of r)
      this.set(o, s);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(n) {
    if (typeof n != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const r = [...this.entries()].sort(n);
    return new Xt(r);
  }
  toReversed() {
    const n = new Xt();
    for (let r = this.size - 1; r >= 0; r--) {
      const o = this.keyAt(r), s = this.get(o);
      n.set(o, s);
    }
    return n;
  }
  toSpliced(...n) {
    const r = [...this.entries()];
    return r.splice(...n), new Xt(r);
  }
  slice(n, r) {
    const o = new Xt();
    for (const s of wt(this, Je).slice(n, r))
      o.set(s, this.get(s));
    return o;
  }
  every(n, r) {
    let o = 0;
    for (const s of this) {
      if (!Reflect.apply(n, r, [s, o, this]))
        return !1;
      o++;
    }
    return !0;
  }
  some(n, r) {
    let o = 0;
    for (const s of this) {
      if (Reflect.apply(n, r, [s, o, this]))
        return !0;
      o++;
    }
    return !1;
  }
}, Je = new WeakMap(), ft(Xt, "OrderedDict"), Xt);
function Aa(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const n = zg(e, t);
  return n === -1 ? void 0 : e[n];
}
ft(Aa, "at");
function zg(e, t) {
  const n = e.length, r = Gu(t), o = r >= 0 ? r : n + r;
  return o < 0 || o >= n ? -1 : o;
}
ft(zg, "toSafeIndex");
function Gu(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
ft(Gu, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function Bg(e) {
  const t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ ct(t), [o, s] = n(t);
  o.displayName = e + "CollectionStableContextProvider";
  const [i, a] = n(t);
  i.displayName = e + "CollectionStatefulContextProvider";
  const c = /* @__PURE__ */ ft(({ state: _, ...k }) => _ ? /* @__PURE__ */ f.jsx(u, { ...k, state: _ }) : /* @__PURE__ */ f.jsx(l, { ...k }), "CollectionProvider");
  c.displayName = t;
  const l = /* @__PURE__ */ ft((_) => {
    const k = v();
    return /* @__PURE__ */ f.jsx(u, { ..._, state: k });
  }, "CollectionInit");
  l.displayName = e + "CollectionInit";
  const u = /* @__PURE__ */ ft((_) => {
    const { scope: k, children: M, state: O } = _, R = m.useRef(null), [I, N] = m.useState(
      null
    ), T = xe(R, N), [V, L] = O, D = m.useRef(
      new aa()
    ), G = m.useCallback(() => {
      const z = D.current;
      return Yg(z) || z.sort(Ta), z;
    }, []);
    return m.useEffect(() => {
      if (!I)
        return;
      const z = Ug(() => {
        L((B) => {
          const j = B.toSorted(Ta);
          return j.some(([P], F) => B.keyAt(F) !== P) ? j : B;
        });
      });
      return z.observe(I, {
        childList: !0,
        subtree: !0
      }), () => {
        z.disconnect();
      };
    }, [I, L]), /* @__PURE__ */ f.jsx(
      o,
      {
        scope: k,
        collectionElementRef: T,
        collectionElementRefObject: R,
        getCollection: G,
        setCollection: L,
        registryRef: D,
        children: /* @__PURE__ */ f.jsx(
          i,
          {
            scope: k,
            collectionElement: I,
            collection: V,
            children: M
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  u.displayName = e + "CollectionProviderImpl";
  const d = e + "CollectionSlot", h = /* @__PURE__ */ wn(d), p = m.forwardRef(
    (_, k) => {
      const { scope: M, children: O } = _, R = s(d, M), I = xe(k, R.collectionElementRef);
      return /* @__PURE__ */ f.jsx(h, { ref: I, children: O });
    }
  );
  p.displayName = d;
  const y = e + "CollectionItemSlot", C = "data-radix-collection-item", x = /* @__PURE__ */ wn(y), w = m.forwardRef(
    (_, k) => {
      const { scope: M, children: O, ...R } = _, I = m.useRef(null), N = s(y, M), { setCollection: T, registryRef: V } = N, L = m.useRef(R);
      Hg(L.current, R) || (L.current = R);
      const D = L.current, G = m.useCallback(
        (j) => {
          const H = V.current;
          j ? H.set(j, {
            ...L.current,
            element: j
          }) : I.current && H.delete(I.current);
        },
        [V]
      ), z = xe(k, G, I);
      Le(() => {
        const j = I.current, H = V.current;
        j && H.has(j) && H.set(j, { ...D, element: j });
      }, [D, V]);
      const B = m.useRef(null);
      return m.useEffect(() => {
        const j = I.current, H = B.current;
        ((H == null ? void 0 : H.element) ?? null) === j && (!j || (H == null ? void 0 : H.itemData) === D) || (B.current = j ? { element: j, itemData: D } : null, T((P) => {
          const F = new aa(P);
          return H && H.element !== j && F.delete(H.element), j && F.set(j, { ...D, element: j }), F.sort(Ta);
        }));
      }), m.useEffect(() => () => {
        const j = B.current;
        B.current = null, j && T((H) => {
          if (!H.has(j.element))
            return H;
          const P = new aa(H);
          return P.delete(j.element), P;
        });
      }, [T]), /* @__PURE__ */ f.jsx(x, { [C]: "", ref: z, children: O });
    }
  );
  w.displayName = y;
  function v() {
    return m.useState(new aa());
  }
  ft(v, "useInitCollection");
  function g(_) {
    const { collection: k } = a(e + "CollectionConsumer", _);
    return k;
  }
  ft(g, "useCollection");
  function S(_) {
    const { getCollection: k } = s(e + "CollectionConsumer", _);
    return k;
  }
  return ft(S, "useGetCollection"), [
    { Provider: c, Slot: p, ItemSlot: w },
    {
      createCollectionScope: r,
      useCollection: g,
      useGetCollection: S,
      useInitCollection: v
    }
  ];
}
ft(Bg, "createCollection");
function Hg(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (const o of n)
    if (!Object.prototype.hasOwnProperty.call(t, o) || e[o] !== t[o]) return !1;
  return !0;
}
ft(Hg, "shallowEqual");
function Gg(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(Gg, "isElementPreceding");
function Yg(e) {
  let t;
  for (const n of e.keys()) {
    if (t) {
      const r = t.compareDocumentPosition(n);
      if (!(r & Node.DOCUMENT_POSITION_DISCONNECTED) && r & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    t = n;
  }
  return !0;
}
ft(Yg, "isInDocumentOrder");
function Ta(e, t) {
  return !e[1].element || !t[1].element ? 0 : Gg(e[1].element, t[1].element) ? -1 : 1;
}
ft(Ta, "sortByDocumentPosition");
function Ug(e) {
  return new MutationObserver((n) => {
    for (const r of n)
      if (r.type === "childList") {
        e();
        return;
      }
  });
}
ft(Ug, "getChildListObserver");
var Kg = !!(typeof window < "u" && window.document && window.document.createElement), RC = Object.defineProperty, cs = (e, t) => RC(e, "name", { value: t, configurable: !0 });
function J(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return /* @__PURE__ */ cs(function(o) {
    if (e == null || e(o), n === !1 || !o || !o.defaultPrevented)
      return t == null ? void 0 : t(o);
  }, "handleEvent");
}
cs(J, "composeEventHandlers");
function DC(e) {
  var t;
  if (!Kg)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
cs(DC, "getOwnerWindow");
function xd(e) {
  if (!Kg)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
cs(xd, "getOwnerDocument");
function qg(e, t = !1) {
  const { activeElement: n } = xd(e);
  if (!(n != null && n.nodeName))
    return null;
  if (Xg(n) && n.contentDocument)
    return qg(n.contentDocument.body, t);
  if (t) {
    const r = n.getAttribute("aria-activedescendant");
    if (r) {
      const o = xd(n).getElementById(r);
      if (o)
        return o;
    }
  }
  return n;
}
cs(qg, "getActiveElement");
function Xg(e) {
  return e.tagName === "IFRAME";
}
cs(Xg, "isFrame");
var NC = Object.defineProperty, IC = (e, t) => NC(e, "name", { value: t, configurable: !0 }), Cp = m[" useEffectEvent ".trim().toString()], Sp = m[" useInsertionEffect ".trim().toString()];
function Zg(e) {
  if (typeof Cp == "function")
    return Cp(e);
  const t = m.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Sp == "function" ? Sp(() => {
    t.current = e;
  }) : Le(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => {
    var r;
    return (r = t.current) == null ? void 0 : r.call(t, ...n);
  }), []);
}
IC(Zg, "useEffectEvent");
var AC = Object.defineProperty, Ai = (e, t) => AC(e, "name", { value: t, configurable: !0 }), TC = m[" useInsertionEffect ".trim().toString()] || Le;
function Nt({
  prop: e,
  defaultProp: t,
  onChange: n = /* @__PURE__ */ Ai(() => {
  }, "onChange"),
  caller: r
}) {
  const [o, s, i] = Qg({
    defaultProp: t,
    onChange: n
  }), a = e !== void 0, c = a ? e : o, l = m.useCallback(
    (u) => {
      var d;
      if (a) {
        const h = Jg(u) ? u(e) : u;
        h !== e && ((d = i.current) == null || d.call(i, h));
      } else
        s(u);
    },
    [a, e, s, i]
  );
  return [c, l];
}
Ai(Nt, "useControllableState");
function Qg({
  defaultProp: e,
  onChange: t
}) {
  const [n, r] = m.useState(e), o = m.useRef(n), s = m.useRef(t);
  return TC(() => {
    s.current = t;
  }, [t]), m.useEffect(() => {
    var i;
    o.current !== n && ((i = s.current) == null || i.call(s, n), o.current = n);
  }, [n, o]), [n, r, s];
}
Ai(Qg, "useUncontrolledState");
function Jg(e) {
  return typeof e == "function";
}
Ai(Jg, "isFunction");
var _p = Symbol("RADIX:SYNC_STATE");
function jC(e, t, n, r) {
  const { prop: o, defaultProp: s, onChange: i, caller: a } = t, c = o !== void 0, l = Zg(i), u = [{ ...n, state: s }];
  r && u.push(r);
  const [d, h] = m.useReducer(
    (x, w) => {
      if (w.type === _p)
        return { ...x, state: w.state };
      const v = e(x, w);
      return c && !Object.is(v.state, x.state) && l(v.state), v;
    },
    ...u
  ), p = d.state, y = m.useRef(p);
  m.useEffect(() => {
    y.current !== p && (y.current = p, c || l(p));
  }, [p, y, c]);
  const C = m.useMemo(() => o !== void 0 ? { ...d, state: o } : d, [d, o]);
  return m.useEffect(() => {
    c && !Object.is(o, d.state) && h({ type: _p, state: o });
  }, [o, d.state, c]), [C, h];
}
Ai(jC, "useControllableStateReducer");
var $C = Object.defineProperty, or = (e, t) => $C(e, "name", { value: t, configurable: !0 });
function ev(e, t) {
  return m.useReducer((n, r) => t[n][r] ?? n, e);
}
or(ev, "useStateMachine");
var Gt = /* @__PURE__ */ or((e) => {
  const { present: t, children: n } = e, r = tv(t), o = typeof n == "function" ? n({ present: r.isPresent }) : m.Children.only(n), s = nv(r.ref, rv(o));
  return typeof n == "function" || r.isPresent ? m.cloneElement(o, { ref: s }) : null;
}, "Presence");
function tv(e) {
  const [t, n] = m.useState(), r = m.useRef(null), o = m.useRef(e), s = m.useRef("none"), i = m.useRef(void 0), a = e ? "mounted" : "unmounted", [c, l] = ev(a, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return m.useEffect(() => {
    c === "mounted" ? (s.current = i.current ?? No(r.current), i.current = void 0) : s.current = "none";
  }, [c]), Le(() => {
    const u = r.current, d = o.current;
    if (d !== e) {
      const p = s.current, y = No(u);
      e ? (i.current = y, l("MOUNT")) : y === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(d && p !== y ? "ANIMATION_OUT" : "UNMOUNT"), o.current = e;
    }
  }, [e, l]), Le(() => {
    if (t) {
      let u;
      const d = t.ownerDocument.defaultView ?? window, h = /* @__PURE__ */ or((y) => {
        const x = No(r.current).includes(CSS.escape(y.animationName));
        if (y.target === t && x && (l("ANIMATION_END"), !o.current)) {
          const w = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", u = d.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w);
          });
        }
      }, "handleAnimationEnd"), p = /* @__PURE__ */ or((y) => {
        y.target === t && (s.current = No(r.current));
      }, "handleAnimationStart");
      return t.addEventListener("animationstart", p), t.addEventListener("animationcancel", h), t.addEventListener("animationend", h), () => {
        d.clearTimeout(u), t.removeEventListener("animationstart", p), t.removeEventListener("animationcancel", h), t.removeEventListener("animationend", h);
      };
    } else
      l("ANIMATION_END");
  }, [t, l]), {
    isPresent: ["mounted", "unmountSuspended"].includes(c),
    ref: m.useCallback((u) => {
      if (u) {
        const d = getComputedStyle(u);
        r.current = d, i.current = No(d);
      } else
        r.current = null;
      n(u);
    }, [])
  };
}
or(tv, "usePresence");
function wd(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
or(wd, "setRef");
function nv(...e) {
  const t = m.useRef(e);
  return t.current = e, m.useCallback((n) => {
    const r = t.current;
    let o = !1;
    const s = r.map((i) => {
      const a = wd(i, n);
      return !o && typeof a == "function" && (o = !0), a;
    });
    if (o)
      return () => {
        for (let i = 0; i < s.length; i++) {
          const a = s[i];
          typeof a == "function" ? a() : wd(r[i], null);
        }
      };
  }, []);
}
or(nv, "useStableComposedRefs");
function No(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
or(No, "getAnimationName");
function rv(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
or(rv, "getElementRef");
var FC = Object.defineProperty, WC = (e, t) => FC(e, "name", { value: t, configurable: !0 }), LC = m[" useId ".trim().toString()] || (() => {
}), VC = 0;
function Ze(e) {
  const [t, n] = m.useState(LC());
  return Le(() => {
    e || n((r) => r ?? String(VC++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
WC(Ze, "useId");
var zC = Object.defineProperty, Ti = (e, t) => zC(e, "name", { value: t, configurable: !0 }), Yu = "Collapsible", [BC, ov] = /* @__PURE__ */ ct(Yu), [HC, Uu] = BC(Yu), GC = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ti(function(t, n) {
    const {
      __scopeCollapsible: r,
      open: o,
      defaultOpen: s,
      disabled: i,
      onOpenChange: a,
      ...c
    } = t, [l, u] = Nt({
      prop: o,
      defaultProp: s ?? !1,
      onChange: a,
      caller: Yu
    });
    return /* @__PURE__ */ f.jsx(
      HC,
      {
        scope: r,
        disabled: i,
        contentId: Ze(),
        open: l,
        onOpenToggle: m.useCallback(() => u((d) => !d), [u]),
        children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            "data-state": Ec(l),
            "data-disabled": i ? "" : void 0,
            ...c,
            ref: n
          }
        )
      }
    );
  }, "Collapsible")
), YC = "CollapsibleTrigger", UC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ti(function(t, n) {
    const { __scopeCollapsible: r, ...o } = t, s = Uu(YC, r);
    return /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        "aria-controls": s.open ? s.contentId : void 0,
        "aria-expanded": s.open || !1,
        "data-state": Ec(s.open),
        "data-disabled": s.disabled ? "" : void 0,
        disabled: s.disabled,
        ...o,
        ref: n,
        onClick: J(t.onClick, s.onOpenToggle)
      }
    );
  }, "CollapsibleTrigger")
), sv = "CollapsibleContent", KC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ti(function(t, n) {
    const { forceMount: r, ...o } = t, s = Uu(sv, t.__scopeCollapsible);
    return /* @__PURE__ */ f.jsx(Gt, { present: r || s.open, children: ({ present: i }) => /* @__PURE__ */ f.jsx(qC, { ...o, ref: n, present: i }) });
  }, "CollapsibleContent")
), qC = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ti(function(t, n) {
  const { __scopeCollapsible: r, present: o, children: s, ...i } = t, a = Uu(sv, r), [c, l] = m.useState(o), u = m.useRef(null), d = xe(n, u), h = m.useRef(0), p = h.current, y = m.useRef(0), C = y.current, x = a.open || c, w = m.useRef(x), v = m.useRef(void 0);
  return m.useEffect(() => {
    const g = requestAnimationFrame(() => w.current = !1);
    return () => cancelAnimationFrame(g);
  }, []), Le(() => {
    const g = u.current;
    if (g) {
      v.current = v.current || {
        transitionDuration: g.style.transitionDuration,
        animationName: g.style.animationName
      }, g.style.transitionDuration = "0s", g.style.animationName = "none";
      const S = g.getBoundingClientRect();
      h.current = S.height, y.current = S.width, w.current || (g.style.transitionDuration = v.current.transitionDuration, g.style.animationName = v.current.animationName), l(o);
    }
  }, [a.open, o]), /* @__PURE__ */ f.jsx(
    ue.div,
    {
      "data-state": Ec(a.open),
      "data-disabled": a.disabled ? "" : void 0,
      id: a.contentId,
      hidden: !x,
      ...i,
      ref: d,
      style: {
        "--radix-collapsible-content-height": p ? `${p}px` : void 0,
        "--radix-collapsible-content-width": C ? `${C}px` : void 0,
        ...t.style
      },
      children: x && s
    }
  );
}, "CollapsibleContentImpl"));
function Ec(e) {
  return e ? "open" : "closed";
}
Ti(Ec, "getState");
var XC = Object.defineProperty, ZC = (e, t) => XC(e, "name", { value: t, configurable: !0 }), QC = {
  LTR: "ltr"
}, JC = m.createContext(void 0);
function co(e) {
  const t = m.useContext(JC);
  return e || t || QC.LTR;
}
ZC(co, "useDirection");
var eS = Object.defineProperty, Qt = (e, t) => eS(e, "name", { value: t, configurable: !0 }), tS = {
  Multiple: "multiple"
}, Rs = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, nS = {
  LTR: "ltr"
}, Vn = "Accordion", rS = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [Ku, { useGetCollection: oS, createCollectionScope: sS }] = /* @__PURE__ */ Bg(Vn), [Pc, W7] = /* @__PURE__ */ ct(Vn, [
  sS,
  ov
]), qu = ov(), kp = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qt(function(t, n) {
    const { type: r, ...o } = t, s = o, i = o;
    return /* @__PURE__ */ f.jsx(Ku.Provider, { scope: t.__scopeAccordion, children: r === tS.Multiple ? /* @__PURE__ */ f.jsx(lS, { ...i, ref: n }) : /* @__PURE__ */ f.jsx(cS, { ...s, ref: n }) });
  }, "Accordion")
), [iv, iS] = Pc(Vn), [av, aS] = Pc(
  Vn,
  { collapsible: !1 }
), cS = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qt(function(t, n) {
    const {
      value: r,
      defaultValue: o,
      onValueChange: s = /* @__PURE__ */ Qt(() => {
      }, "onValueChange"),
      collapsible: i = !1,
      ...a
    } = t, [c, l] = Nt({
      prop: r,
      defaultProp: o ?? "",
      onChange: s,
      caller: Vn
    });
    return /* @__PURE__ */ f.jsx(
      iv,
      {
        scope: t.__scopeAccordion,
        value: m.useMemo(() => c ? [c] : [], [c]),
        onItemOpen: l,
        onItemClose: m.useCallback(() => i && l(""), [i, l]),
        children: /* @__PURE__ */ f.jsx(av, { scope: t.__scopeAccordion, collapsible: i, children: /* @__PURE__ */ f.jsx(cv, { ...a, ref: n }) })
      }
    );
  }, "AccordionImplSingle")
), lS = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Qt(function(t, n) {
  const {
    value: r,
    defaultValue: o,
    onValueChange: s = /* @__PURE__ */ Qt(() => {
    }, "onValueChange"),
    ...i
  } = t, [a, c] = Nt({
    prop: r,
    defaultProp: o ?? [],
    onChange: s,
    caller: Vn
  }), l = m.useCallback(
    (d) => c((h = []) => [...h, d]),
    [c]
  ), u = m.useCallback(
    (d) => c((h = []) => h.filter((p) => p !== d)),
    [c]
  );
  return /* @__PURE__ */ f.jsx(
    iv,
    {
      scope: t.__scopeAccordion,
      value: a,
      onItemOpen: l,
      onItemClose: u,
      children: /* @__PURE__ */ f.jsx(av, { scope: t.__scopeAccordion, collapsible: !0, children: /* @__PURE__ */ f.jsx(cv, { ...i, ref: n }) })
    }
  );
}, "AccordionImplMultiple")), [dS, Mc] = Pc(Vn), cv = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Qt(function(t, n) {
    const {
      __scopeAccordion: r,
      disabled: o,
      dir: s,
      orientation: i = Rs.Vertical,
      ...a
    } = t, c = m.useRef(null), l = xe(c, n), u = oS(r), h = co(s) === nS.LTR, p = J(t.onKeyDown, (y) => {
      var R;
      if (!rS.includes(y.key))
        return;
      const C = u(), x = y.target, w = C.filter(([, I]) => !I.element.disabled), v = w.findIndex(([, I]) => I.element === x), g = w.size;
      if (v === -1)
        return;
      y.preventDefault();
      let S = v;
      const b = 0, _ = g - 1, k = /* @__PURE__ */ Qt(() => {
        S = v + 1, S > _ && (S = b);
      }, "moveNext"), M = /* @__PURE__ */ Qt(() => {
        S = v - 1, S < b && (S = _);
      }, "movePrev");
      switch (y.key) {
        case "Home":
          S = b;
          break;
        case "End":
          S = _;
          break;
        case "ArrowRight":
          i === Rs.Horizontal && (h ? k() : M());
          break;
        case "ArrowDown":
          i === Rs.Vertical && k();
          break;
        case "ArrowLeft":
          i === Rs.Horizontal && (h ? M() : k());
          break;
        case "ArrowUp":
          i === Rs.Vertical && M();
          break;
      }
      const O = S % g;
      (R = w.at(O)) == null || R.element.focus();
    });
    return /* @__PURE__ */ f.jsx(
      dS,
      {
        scope: r,
        disabled: o,
        direction: s,
        orientation: i,
        children: /* @__PURE__ */ f.jsx(Ku.Slot, { scope: r, children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            ...a,
            "data-orientation": i,
            ref: l,
            onKeyDown: o ? void 0 : p
          }
        ) })
      }
    );
  }, "AccordionImpl")
), Cd = "AccordionItem", [uS, Xu] = Pc(Cd), fS = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Qt(function(t, n) {
    const { __scopeAccordion: r, value: o, ...s } = t, i = Mc(Cd, r), a = iS(Cd, r), c = qu(r), l = Ze(), u = o && a.value.includes(o) || !1, d = i.disabled || t.disabled;
    return /* @__PURE__ */ f.jsx(
      uS,
      {
        scope: r,
        open: u,
        disabled: d,
        triggerId: l,
        children: /* @__PURE__ */ f.jsx(
          GC,
          {
            "data-orientation": i.orientation,
            "data-state": Zu(u),
            ...c,
            ...s,
            ref: n,
            disabled: d,
            open: u,
            onOpenChange: (h) => {
              h ? a.onItemOpen(o) : a.onItemClose(o);
            }
          }
        )
      }
    );
  }, "AccordionItem")
), hS = "AccordionHeader", pS = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qt(function(t, n) {
    const { __scopeAccordion: r, ...o } = t, s = Mc(Vn, r), i = Xu(hS, r);
    return /* @__PURE__ */ f.jsx(
      ue.h3,
      {
        "data-orientation": s.orientation,
        "data-state": Zu(i.open),
        "data-disabled": i.disabled ? "" : void 0,
        ...o,
        ref: n
      }
    );
  }, "AccordionHeader")
), Ep = "AccordionTrigger", mS = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qt(function(t, n) {
    const { __scopeAccordion: r, ...o } = t, s = Mc(Vn, r), i = Xu(Ep, r), a = aS(Ep, r), c = qu(r);
    return /* @__PURE__ */ f.jsx(Ku.ItemSlot, { scope: r, children: /* @__PURE__ */ f.jsx(
      UC,
      {
        "aria-disabled": i.open && !a.collapsible || void 0,
        "data-orientation": s.orientation,
        id: i.triggerId,
        ...c,
        ...o,
        ref: n
      }
    ) });
  }, "AccordionTrigger")
), gS = "AccordionContent", vS = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qt(function(t, n) {
    const { __scopeAccordion: r, ...o } = t, s = Mc(Vn, r), i = Xu(gS, r), a = qu(r);
    return /* @__PURE__ */ f.jsx(
      KC,
      {
        role: "region",
        "aria-labelledby": i.triggerId,
        "data-orientation": s.orientation,
        ...a,
        ...o,
        ref: n,
        style: {
          "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
          "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
          ...t.style
        }
      }
    );
  }, "AccordionContent")
);
function Zu(e) {
  return e ? "open" : "closed";
}
Qt(Zu, "getState");
var bS = Object.defineProperty, yS = (e, t) => bS(e, "name", { value: t, configurable: !0 }), Pp = m[" useInsertionEffect ".trim().toString()];
function It(e) {
  const t = m.useRef(e);
  return typeof Pp == "function" ? Pp(() => {
    t.current = e;
  }) : Le(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => {
    var r;
    return (r = t.current) == null ? void 0 : r.call(t, ...n);
  }), []);
}
yS(It, "useCallbackRef");
var xS = Object.defineProperty, st = (e, t) => xS(e, "name", { value: t, configurable: !0 }), Sd = "dismissableLayer.update", wS = "dismissableLayer.pointerDownOutside", CS = "dismissableLayer.focusOutside", Mp, Qu = m.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), ls = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ st(function(t, n) {
    const {
      disableOutsidePointerEvents: r = !1,
      deferPointerDownOutside: o = !1,
      onEscapeKeyDown: s,
      onPointerDownOutside: i,
      onFocusOutside: a,
      onInteractOutside: c,
      onDismiss: l,
      ...u
    } = t, d = m.useContext(Qu), [h, p] = m.useState(null), y = (h == null ? void 0 : h.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, C] = m.useState({}), x = xe(n, p), w = Array.from(d.layers), [v] = [
      ...d.layersWithOutsidePointerEventsDisabled
    ].slice(-1), g = v ? w.indexOf(v) : -1, S = h ? w.indexOf(h) : -1, b = d.layersWithOutsidePointerEventsDisabled.size > 0 || r, _ = S >= g, k = m.useRef(!1), M = dv(
      (N) => {
        i == null || i(N), c == null || c(N), N.defaultPrevented || l == null || l();
      },
      {
        ownerDocument: y,
        deferPointerDownOutside: o,
        isDeferredPointerDownOutsideRef: k,
        dismissableSurfaces: d.dismissableSurfaces,
        shouldHandlePointerDownOutside: m.useCallback(
          (N) => {
            if (!(N instanceof Node))
              return !1;
            const T = [...d.branches].some(
              (V) => V.contains(N)
            );
            return _ && !T;
          },
          [d.branches, _]
        )
      }
    ), O = uv((N) => {
      if (o && k.current)
        return;
      const T = N.target;
      [...d.branches].some((L) => L.contains(T)) || (a == null || a(N), c == null || c(N), N.defaultPrevented || l == null || l());
    }, y), R = h ? S === w.length - 1 : !1, I = It((N) => {
      N.key === "Escape" && (N.isComposing || N.keyCode === 229 || (s == null || s(N), !N.defaultPrevented && l && (N.preventDefault(), l())));
    });
    return m.useEffect(() => {
      if (R)
        return y.addEventListener("keydown", I, { capture: !0 }), () => y.removeEventListener("keydown", I, { capture: !0 });
    }, [y, R, I]), m.useEffect(() => {
      if (h)
        return r && (d.layersWithOutsidePointerEventsDisabled.size === 0 && (Mp = y.body.style.pointerEvents, y.body.style.pointerEvents = "none"), d.layersWithOutsidePointerEventsDisabled.add(h)), d.layers.add(h), _d(), () => {
          r && (d.layersWithOutsidePointerEventsDisabled.delete(h), d.layersWithOutsidePointerEventsDisabled.size === 0 && (y.body.style.pointerEvents = Mp));
        };
    }, [h, y, r, d]), m.useEffect(() => () => {
      h && (d.layers.delete(h), d.layersWithOutsidePointerEventsDisabled.delete(h), _d());
    }, [h, d]), m.useEffect(() => {
      const N = /* @__PURE__ */ st(() => C({}), "handleUpdate");
      return document.addEventListener(Sd, N), () => document.removeEventListener(Sd, N);
    }, []), /* @__PURE__ */ f.jsx(
      ue.div,
      {
        ...u,
        ref: x,
        style: {
          pointerEvents: b ? _ ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: J(t.onFocusCapture, O.onFocusCapture),
        onBlurCapture: J(t.onBlurCapture, O.onBlurCapture),
        onPointerDownCapture: J(
          t.onPointerDownCapture,
          M.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), SS = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ st(function(t, n) {
  const r = m.useContext(Qu), o = m.useRef(null), s = xe(n, o);
  return m.useEffect(() => {
    const i = o.current;
    if (i)
      return r.branches.add(i), () => {
        r.branches.delete(i);
      };
  }, [r.branches]), /* @__PURE__ */ f.jsx(ue.div, { ...t, ref: s });
}, "DismissableLayerBranch")), Op = /* @__PURE__ */ st(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function lv() {
  const e = m.useContext(Qu), [t, n] = m.useState(null);
  return m.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), t.addEventListener("click", Op), () => {
        e.dismissableSurfaces.delete(t), t.removeEventListener("click", Op);
      };
  }, [t, e.dismissableSurfaces]), n;
}
st(lv, "useDismissableLayerSurface");
var _S = /* @__PURE__ */ st(() => !0, "IS_TRUE");
function dv(e, t) {
  const {
    ownerDocument: n = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: o,
    dismissableSurfaces: s,
    shouldHandlePointerDownOutside: i = _S
  } = t, a = It(e), c = m.useRef(!1), l = m.useRef(!1), u = m.useRef(/* @__PURE__ */ new Map()), d = m.useRef((h) => {
  });
  return m.useEffect(() => {
    let h = !0;
    const p = /* @__PURE__ */ new Set();
    function y() {
      l.current = !1, o.current = !1, u.current.clear();
    }
    st(y, "resetOutsideInteraction");
    function C() {
      return Array.from(u.current.values()).some(Boolean);
    }
    st(C, "isOutsideInteractionIntercepted");
    function x(b) {
      if (!l.current)
        return;
      const _ = b.target;
      if (_ instanceof Node && [...s].some((M) => M.contains(_)) || u.current.set(b.type, !0), b.type === "click") {
        const M = window.setTimeout(() => {
          p.delete(M), l.current && d.current(b);
        }, 0);
        p.add(M);
      }
    }
    st(x, "handleInteractionCapture");
    function w(b) {
      l.current && u.current.set(b.type, !1);
    }
    st(w, "handleInteractionBubble");
    const v = /* @__PURE__ */ st((b) => {
      if (b.target && !c.current) {
        let _ = function() {
          n.removeEventListener("click", d.current);
          const M = C();
          y(), M || Ju(
            wS,
            a,
            k,
            { discrete: !0 }
          );
        };
        if (st(_, "handleAndDispatchPointerDownOutsideEvent"), !i(b.target)) {
          n.removeEventListener("click", d.current), y(), c.current = !1;
          return;
        }
        const k = { originalEvent: b };
        l.current = !0, o.current = r && b.button === 0, u.current.clear(), !r || b.button !== 0 ? _() : (n.removeEventListener("click", d.current), d.current = (M) => {
          if (M.isTrusted) {
            _();
            return;
          }
          queueMicrotask(() => {
            h && l.current && _();
          });
        }, n.addEventListener("click", d.current, { once: !0 }));
      } else
        n.removeEventListener("click", d.current), y();
      c.current = !1;
    }, "handlePointerDown"), g = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const b of g)
      n.addEventListener(b, x, !0), n.addEventListener(b, w);
    const S = window.setTimeout(() => {
      p.delete(S), n.addEventListener("pointerdown", v);
    }, 0);
    return p.add(S), () => {
      h = !1, y();
      for (const b of p)
        window.clearTimeout(b);
      n.removeEventListener("pointerdown", v), n.removeEventListener("click", d.current);
      for (const b of g)
        n.removeEventListener(b, x, !0), n.removeEventListener(b, w);
    };
  }, [
    n,
    a,
    r,
    o,
    s,
    i
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ st(() => c.current = !0, "onPointerDownCapture")
  };
}
st(dv, "usePointerDownOutside");
function uv(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = It(e), r = m.useRef(!1);
  return m.useEffect(() => {
    const o = /* @__PURE__ */ st((s) => {
      s.target && !r.current && Ju(CS, n, { originalEvent: s }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", o), () => t.removeEventListener("focusin", o);
  }, [t, n]), {
    onFocusCapture: /* @__PURE__ */ st(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ st(() => r.current = !1, "onBlurCapture")
  };
}
st(uv, "useFocusOutside");
function _d() {
  const e = new CustomEvent(Sd);
  document.dispatchEvent(e);
}
st(_d, "dispatchUpdate");
function Ju(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target, s = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? kc(o, s) : o.dispatchEvent(s);
}
st(Ju, "handleAndDispatchCustomEvent");
var kS = Object.defineProperty, it = (e, t) => kS(e, "name", { value: t, configurable: !0 }), Nl = "focusScope.autoFocusOnMount", Il = "focusScope.autoFocusOnUnmount", Rp = { bubbles: !1, cancelable: !0 }, Oc = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ it(function(t, n) {
    const {
      loop: r = !1,
      trapped: o = !1,
      branches: s,
      onMountAutoFocus: i,
      onUnmountAutoFocus: a,
      ...c
    } = t, [l, u] = m.useState(null), d = It(i), h = It(a), p = m.useRef(null), y = xe(n, u), C = m.useRef(s);
    m.useEffect(() => {
      C.current = s;
    });
    const x = m.useCallback(
      (g) => {
        if (!g)
          return !1;
        if (l != null && l.contains(g))
          return !0;
        const S = C.current;
        return S ? S.some((b) => b.contains(g)) : !1;
      },
      [l]
    ), w = m.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    m.useEffect(() => {
      if (!o)
        return;
      function g(k) {
        if (w.paused || !l)
          return;
        const M = k.target;
        x(M) ? p.current = M : Xn(p.current, { select: !0 });
      }
      it(g, "handleFocusIn");
      function S(k) {
        if (w.paused || !l)
          return;
        const M = k.relatedTarget;
        M !== null && (x(M) || Xn(p.current, { select: !0 }));
      }
      it(S, "handleFocusOut");
      function b(k) {
        if (document.activeElement === document.body && !x(p.current)) {
          for (const O of k)
            if (O.removedNodes.length > 0) {
              Xn(l);
              return;
            }
        }
      }
      it(b, "handleMutations"), document.addEventListener("focusin", g), document.addEventListener("focusout", S);
      const _ = new MutationObserver(b);
      return l && _.observe(l, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", g), document.removeEventListener("focusout", S), _.disconnect();
      };
    }, [o, l, w.paused, x]), m.useEffect(() => {
      if (l) {
        Dp.add(w);
        const g = document.activeElement;
        if (!l.contains(g)) {
          const b = new CustomEvent(Nl, Rp);
          l.addEventListener(Nl, d), l.dispatchEvent(b), b.defaultPrevented || (hv(bv(ef(l)), { select: !0 }), document.activeElement === g && Xn(l));
        }
        return () => {
          l.removeEventListener(Nl, d);
          const b = l.ownerDocument, _ = CustomEvent;
          setTimeout(() => {
            const k = new _(Il, Rp);
            l.addEventListener(Il, h), l.dispatchEvent(k), k.defaultPrevented || Xn(g ?? b.body, { select: !0 }), l.removeEventListener(Il, h), Dp.remove(w);
          }, 0);
        };
      }
    }, [l, d, h, w]);
    const v = m.useCallback(
      (g) => {
        if (!r && !o || w.paused || g.nativeEvent.isComposing || g.keyCode === 229)
          return;
        const S = g.key === "Tab" && !g.altKey && !g.ctrlKey && !g.metaKey, b = document.activeElement;
        if (S && b) {
          const _ = g.currentTarget, [k, M] = pv(_);
          k && M ? !g.shiftKey && b === M ? (g.preventDefault(), r && Xn(k, { select: !0 })) : g.shiftKey && b === k && (g.preventDefault(), r && Xn(M, { select: !0 })) : b === _ && g.preventDefault();
        }
      },
      [r, o, w.paused]
    );
    return /* @__PURE__ */ f.jsx(ue.div, { tabIndex: -1, ...c, ref: y, onKeyDown: v });
  }, "FocusScope")
), fv = m.createContext(null);
function Rc({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ f.jsx(fv.Provider, { value: e, children: t }) : t;
}
it(Rc, "FocusScopeBranchProvider");
function Dc() {
  const [e, t] = m.useState([]), n = m.useMemo(
    () => ({
      add: /* @__PURE__ */ it((r) => t((o) => o.includes(r) ? o : [...o, r]), "add"),
      remove: /* @__PURE__ */ it((r) => t((o) => o.filter((s) => s !== r)), "remove")
    }),
    []
  );
  return { nodes: e, registry: n };
}
it(Dc, "useFocusScopeBranchRegistry");
function Nc(e) {
  const t = m.useContext(fv);
  m.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
it(Nc, "useFocusScopeBranch");
function hv(e, { select: t = !1 } = {}) {
  const n = document.activeElement;
  for (const r of e)
    if (Xn(r, { select: t }), document.activeElement !== n) return;
}
it(hv, "focusFirst");
function pv(e) {
  const t = ef(e), n = kd(t, e), r = kd(t.reverse(), e);
  return [n, r];
}
it(pv, "getTabbableEdges");
function ef(e) {
  const t = [], r = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ it((o) => {
      const s = o.tagName === "INPUT" && o.type === "hidden";
      return o.disabled || o.hidden || s ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; r.nextNode(); )
    t.push(r.currentNode);
  return t;
}
it(ef, "getTabbableCandidates");
function kd(e, t) {
  const n = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of e)
    if (!(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : mv(r, { upTo: t })))
      return r;
}
it(kd, "findVisible");
function mv(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
it(mv, "isHidden");
function gv(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
it(gv, "isSelectableInput");
function Xn(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const r = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== r && gv(e) && t && e.select();
  }
}
it(Xn, "focus");
var Dp = vv();
function vv() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      t !== n && (n == null || n.pause()), e = Ed(e, t), e.unshift(t);
    },
    remove(t) {
      var n;
      e = Ed(e, t), (n = e[0]) == null || n.resume();
    }
  };
}
it(vv, "createFocusScopesStack");
function Ed(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
it(Ed, "arrayRemove");
function bv(e) {
  return e.filter((t) => t.tagName !== "A");
}
it(bv, "removeLinks");
var ES = Object.defineProperty, PS = (e, t) => ES(e, "name", { value: t, configurable: !0 }), ds = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ PS(function(t, n) {
    var c;
    const { container: r, ...o } = t, [s, i] = m.useState(!1);
    Le(() => i(!0), []);
    const a = r || s && ((c = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : c.body);
    return a ? as.createPortal(/* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n }), a) : null;
  }, "Portal")
), MS = Object.defineProperty, tf = (e, t) => MS(e, "name", { value: t, configurable: !0 }), ca = 0, _n = null;
function OS(e) {
  return us(), e.children;
}
tf(OS, "FocusGuards");
function us() {
  m.useEffect(() => {
    _n || (_n = { start: Pd(), end: Pd() });
    const { start: e, end: t } = _n;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), ca++, () => {
      ca === 1 && (_n == null || _n.start.remove(), _n == null || _n.end.remove(), _n = null), ca = Math.max(0, ca - 1);
    };
  }, []);
}
tf(us, "useFocusGuards");
function Pd() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
tf(Pd, "createFocusGuard");
var On = function() {
  return On = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, On.apply(this, arguments);
};
function yv(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function RS(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, s; r < o; r++)
    (s || !(r in t)) && (s || (s = Array.prototype.slice.call(t, 0, r)), s[r] = t[r]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ja = "right-scroll-bar-position", $a = "width-before-scroll-bar", DS = "with-scroll-bars-hidden", NS = "--removed-body-scroll-bar-size";
function Al(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function IS(e, t) {
  var n = ht(function() {
    return {
      // value
      value: e,
      // last callback
      callback: t,
      // "memoized" public interface
      facade: {
        get current() {
          return n.value;
        },
        set current(r) {
          var o = n.value;
          o !== r && (n.value = r, n.callback(r, o));
        }
      }
    };
  })[0];
  return n.callback = t, n.facade;
}
var AS = typeof window < "u" ? m.useLayoutEffect : m.useEffect, Np = /* @__PURE__ */ new WeakMap();
function TS(e, t) {
  var n = IS(null, function(r) {
    return e.forEach(function(o) {
      return Al(o, r);
    });
  });
  return AS(function() {
    var r = Np.get(n);
    if (r) {
      var o = new Set(r), s = new Set(e), i = n.current;
      o.forEach(function(a) {
        s.has(a) || Al(a, null);
      }), s.forEach(function(a) {
        o.has(a) || Al(a, i);
      });
    }
    Np.set(n, e);
  }, [e]), n;
}
function jS(e) {
  return e;
}
function $S(e, t) {
  t === void 0 && (t = jS);
  var n = [], r = !1, o = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(s) {
      var i = t(s, r);
      return n.push(i), function() {
        n = n.filter(function(a) {
          return a !== i;
        });
      };
    },
    assignSyncMedium: function(s) {
      for (r = !0; n.length; ) {
        var i = n;
        n = [], i.forEach(s);
      }
      n = {
        push: function(a) {
          return s(a);
        },
        filter: function() {
          return n;
        }
      };
    },
    assignMedium: function(s) {
      r = !0;
      var i = [];
      if (n.length) {
        var a = n;
        n = [], a.forEach(s), i = n;
      }
      var c = function() {
        var u = i;
        i = [], u.forEach(s);
      }, l = function() {
        return Promise.resolve().then(c);
      };
      l(), n = {
        push: function(u) {
          i.push(u), l();
        },
        filter: function(u) {
          return i = i.filter(u), n;
        }
      };
    }
  };
  return o;
}
function FS(e) {
  e === void 0 && (e = {});
  var t = $S(null);
  return t.options = On({ async: !0, ssr: !1 }, e), t;
}
var xv = function(e) {
  var t = e.sideCar, n = yv(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return m.createElement(r, On({}, n));
};
xv.isSideCarExport = !0;
function WS(e, t) {
  return e.useMedium(t), xv;
}
var wv = FS(), Tl = function() {
}, Ic = m.forwardRef(function(e, t) {
  var n = m.useRef(null), r = m.useState({
    onScrollCapture: Tl,
    onWheelCapture: Tl,
    onTouchMoveCapture: Tl
  }), o = r[0], s = r[1], i = e.forwardProps, a = e.children, c = e.className, l = e.removeScrollBar, u = e.enabled, d = e.shards, h = e.sideCar, p = e.noRelative, y = e.noIsolation, C = e.inert, x = e.allowPinchZoom, w = e.as, v = w === void 0 ? "div" : w, g = e.gapMode, S = yv(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), b = h, _ = TS([n, t]), k = On(On({}, S), o);
  return m.createElement(
    m.Fragment,
    null,
    u && m.createElement(b, { sideCar: wv, removeScrollBar: l, shards: d, noRelative: p, noIsolation: y, inert: C, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: g }),
    i ? m.cloneElement(m.Children.only(a), On(On({}, k), { ref: _ })) : m.createElement(v, On({}, k, { className: c, ref: _ }), a)
  );
});
Ic.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ic.classNames = {
  fullWidth: $a,
  zeroRight: ja
};
var LS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function VS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = LS();
  return t && e.setAttribute("nonce", t), e;
}
function zS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function BS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var HS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = VS()) && (zS(t, n), BS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, GS = function() {
  var e = HS();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Cv = function() {
  var e = GS(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, YS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, jl = function(e) {
  return parseInt(e || "", 10) || 0;
}, US = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [jl(n), jl(r), jl(o)];
}, KS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return YS;
  var t = US(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, qS = Cv(), Yo = "data-scroll-locked", XS = function(e, t, n, r) {
  var o = e.left, s = e.top, i = e.right, a = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(DS, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(a, "px ").concat(r, `;
  }
  body[`).concat(Yo, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(r, ";"),
    n === "margin" && `
    padding-left: `.concat(o, `px;
    padding-top: `).concat(s, `px;
    padding-right: `).concat(i, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(a, "px ").concat(r, `;
    `),
    n === "padding" && "padding-right: ".concat(a, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(ja, ` {
    right: `).concat(a, "px ").concat(r, `;
  }
  
  .`).concat($a, ` {
    margin-right: `).concat(a, "px ").concat(r, `;
  }
  
  .`).concat(ja, " .").concat(ja, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat($a, " .").concat($a, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Yo, `] {
    `).concat(NS, ": ").concat(a, `px;
  }
`);
}, Ip = function() {
  var e = parseInt(document.body.getAttribute(Yo) || "0", 10);
  return isFinite(e) ? e : 0;
}, ZS = function() {
  m.useEffect(function() {
    return document.body.setAttribute(Yo, (Ip() + 1).toString()), function() {
      var e = Ip() - 1;
      e <= 0 ? document.body.removeAttribute(Yo) : document.body.setAttribute(Yo, e.toString());
    };
  }, []);
}, QS = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  ZS();
  var s = m.useMemo(function() {
    return KS(o);
  }, [o]);
  return m.createElement(qS, { styles: XS(s, !t, o, n ? "" : "!important") });
}, Md = !1;
if (typeof window < "u")
  try {
    var la = Object.defineProperty({}, "passive", {
      get: function() {
        return Md = !0, !0;
      }
    });
    window.addEventListener("test", la, la), window.removeEventListener("test", la, la);
  } catch {
    Md = !1;
  }
var wo = Md ? { passive: !1 } : !1, JS = function(e) {
  return e.tagName === "TEXTAREA";
}, Sv = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !JS(e) && n[t] === "visible")
  );
}, e_ = function(e) {
  return Sv(e, "overflowY");
}, t_ = function(e) {
  return Sv(e, "overflowX");
}, Ap = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = _v(e, r);
    if (o) {
      var s = kv(e, r), i = s[1], a = s[2];
      if (i > a)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, n_ = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, r_ = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, _v = function(e, t) {
  return e === "v" ? e_(t) : t_(t);
}, kv = function(e, t) {
  return e === "v" ? n_(t) : r_(t);
}, o_ = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, s_ = function(e, t, n, r, o) {
  var s = o_(e, window.getComputedStyle(t).direction), i = s * r, a = n.target, c = t.contains(a), l = !1, u = i > 0, d = 0, h = 0;
  do {
    if (!a)
      break;
    var p = kv(e, a), y = p[0], C = p[1], x = p[2], w = C - x - s * y;
    (y || w) && _v(e, a) && (d += w, h += y);
    var v = a.parentNode;
    a = v && v.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? v.host : v;
  } while (
    // portaled content
    !c && a !== document.body || // self content
    c && (t.contains(a) || t === a)
  );
  return (u && Math.abs(d) < 1 || !u && Math.abs(h) < 1) && (l = !0), l;
}, da = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Tp = function(e) {
  return [e.deltaX, e.deltaY];
}, jp = function(e) {
  return e && "current" in e ? e.current : e;
}, i_ = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, a_ = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, c_ = 0, Co = [];
function l_(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), r = m.useRef(), o = m.useState(c_++)[0], s = m.useState(Cv)[0], i = m.useRef(e);
  m.useEffect(function() {
    i.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var C = RS([e.lockRef.current], (e.shards || []).map(jp), !0).filter(Boolean);
      return C.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), C.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var a = m.useCallback(function(C, x) {
    if ("touches" in C && C.touches.length === 2 || C.type === "wheel" && C.ctrlKey)
      return !i.current.allowPinchZoom;
    var w = da(C), v = n.current, g = "deltaX" in C ? C.deltaX : v[0] - w[0], S = "deltaY" in C ? C.deltaY : v[1] - w[1], b, _ = C.target, k = Math.abs(g) > Math.abs(S) ? "h" : "v";
    if ("touches" in C && k === "h" && _.type === "range")
      return !1;
    var M = window.getSelection(), O = M && M.anchorNode, R = O ? O === _ || O.contains(_) : !1;
    if (R)
      return !1;
    var I = Ap(k, _);
    if (!I)
      return !0;
    if (I ? b = k : (b = k === "v" ? "h" : "v", I = Ap(k, _)), !I)
      return !1;
    if (!r.current && "changedTouches" in C && (g || S) && (r.current = b), !b)
      return !0;
    var N = r.current || b;
    return s_(N, x, C, N === "h" ? g : S);
  }, []), c = m.useCallback(function(C) {
    var x = C;
    if (!(!Co.length || Co[Co.length - 1] !== s)) {
      var w = "deltaY" in x ? Tp(x) : da(x), v = t.current.filter(function(b) {
        return b.name === x.type && (b.target === x.target || x.target === b.shadowParent) && i_(b.delta, w);
      })[0];
      if (v && v.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!v) {
        var g = (i.current.shards || []).map(jp).filter(Boolean).filter(function(b) {
          return b.contains(x.target);
        }), S = g.length > 0 ? a(x, g[0]) : !i.current.noIsolation;
        S && x.cancelable && x.preventDefault();
      }
    }
  }, []), l = m.useCallback(function(C, x, w, v) {
    var g = { name: C, delta: x, target: w, should: v, shadowParent: d_(w) };
    t.current.push(g), setTimeout(function() {
      t.current = t.current.filter(function(S) {
        return S !== g;
      });
    }, 1);
  }, []), u = m.useCallback(function(C) {
    n.current = da(C), r.current = void 0;
  }, []), d = m.useCallback(function(C) {
    l(C.type, Tp(C), C.target, a(C, e.lockRef.current));
  }, []), h = m.useCallback(function(C) {
    l(C.type, da(C), C.target, a(C, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return Co.push(s), e.setCallbacks({
      onScrollCapture: d,
      onWheelCapture: d,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, wo), document.addEventListener("touchmove", c, wo), document.addEventListener("touchstart", u, wo), function() {
      Co = Co.filter(function(C) {
        return C !== s;
      }), document.removeEventListener("wheel", c, wo), document.removeEventListener("touchmove", c, wo), document.removeEventListener("touchstart", u, wo);
    };
  }, []);
  var p = e.removeScrollBar, y = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    y ? m.createElement(s, { styles: a_(o) }) : null,
    p ? m.createElement(QS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function d_(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const u_ = WS(wv, l_);
var ji = m.forwardRef(function(e, t) {
  return m.createElement(Ic, On({}, e, { ref: t, sideCar: u_ }));
});
ji.classNames = Ic.classNames;
var f_ = Object.defineProperty, cr = (e, t) => f_(e, "name", { value: t, configurable: !0 }), Ds = /* @__PURE__ */ new WeakMap(), ua = /* @__PURE__ */ new WeakMap(), $l = 0, Fl = /* @__PURE__ */ new Map(), h_ = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), p_ = "[aria-live], [data-radix-aria-hidden-exclude]", Od = "radix-aria-hidden-exclude-mount", Rd = "radix-aria-hidden-exclude-unmount";
function Ev(e) {
  e.dispatchEvent(new Event(Od, { bubbles: !0, composed: !0 }));
}
cr(Ev, "notifyExcludedElementMounted");
function Pv(e) {
  e.dispatchEvent(
    new Event(Rd, { bubbles: !0, composed: !0 })
  );
}
cr(Pv, "notifyExcludedElementUnmounting");
function nf(e) {
  return e && (e.host || nf(e.parentNode));
}
cr(nf, "unwrapHost");
function Mv(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const r of t)
    if (e.contains(r))
      n.add(r);
    else {
      const o = nf(r);
      o && e.contains(o) && n.add(o);
    }
  return n;
}
cr(Mv, "correctTargets");
function rf(e, t, n, r) {
  const o = Mv(t, e), s = Fl.get(n) ?? /* @__PURE__ */ new WeakMap();
  Fl.set(n, s);
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new WeakSet(), c = new Set(o);
  for (const b of t.querySelectorAll(p_))
    c.add(b);
  let l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = !1;
  return h(t, c), $l++, t.addEventListener(Od, w), t.addEventListener(Rd, v), () => {
    d = !0, t.removeEventListener(Od, w), t.removeEventListener(Rd, v);
    for (const b of i)
      y(b);
    $l--, $l || (Ds = /* @__PURE__ */ new WeakMap(), ua = /* @__PURE__ */ new WeakMap(), Fl.clear());
  };
  function h(b, _) {
    l = /* @__PURE__ */ new Set(), u = new Set(c);
    for (const k of _)
      g(k);
    S(b), l.clear(), u.clear();
  }
  function p(b) {
    const _ = b.getAttribute(r), k = r === "inert" ? _ !== null : _ !== null && _ !== "false", M = (Ds.get(b) || 0) + 1, O = (s.get(b) || 0) + 1;
    Ds.set(b, M), s.set(b, O), i.add(b), M === 1 && k && ua.set(b, !0), O === 1 && b.setAttribute(n, "true"), k || b.setAttribute(r, "true");
  }
  function y(b) {
    const _ = Ds.get(b) - 1, k = s.get(b) - 1;
    Ds.set(b, _), s.set(b, k), i.delete(b), _ || (ua.has(b) || b.removeAttribute(r), ua.delete(b)), k || b.removeAttribute(n);
  }
  function C(b) {
    for (const _ of c)
      if (b.contains(_))
        return !0;
    return !1;
  }
  function x(b) {
    for (const _ of c)
      if (_.contains(b))
        return !0;
    return !1;
  }
  function w(b) {
    const _ = b.target;
    let k = null, M = !1, O = _;
    for (; O && O !== t; ) {
      if (i.has(O)) {
        k = O;
        break;
      }
      a.has(O) && (M = !0), O = O.parentElement;
    }
    k ? (c.add(_), y(k), h(k, [_])) : M && c.add(_);
  }
  function v(b) {
    const _ = b.target;
    if (!c.has(_))
      return;
    const k = [];
    let M = _.parentElement;
    for (; M && M !== t; )
      k.push(M), M = M.parentElement;
    queueMicrotask(() => {
      if (d || _.isConnected)
        return;
      c.delete(_);
      let O = null;
      for (const R of k)
        if (R.isConnected) {
          if (C(R) || x(R))
            break;
          a.has(R) && (O = R);
        }
      if (O) {
        for (const R of i)
          O.contains(R) && y(R);
        p(O);
      }
    });
  }
  function g(b) {
    !b || l.has(b) || (l.add(b), g(b.parentNode));
  }
  function S(b) {
    if (!(!b || u.has(b))) {
      a.add(b);
      for (const _ of b.children)
        if (!h_.has(_.localName))
          if (l.has(_))
            S(_);
          else
            try {
              p(_);
            } catch {
            }
    }
  }
}
cr(rf, "applyAttributeToOthers");
function fs(e, t, n = "data-aria-hidden") {
  return rf(e, t, n, "aria-hidden");
}
cr(fs, "hideOthers");
function Ov(e, t, n = "data-inert-ed") {
  return rf(e, t, n, "inert");
}
cr(Ov, "inertOthers");
function Rv() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
cr(Rv, "supportsInert");
function m_(e, t, n = "data-suppressed") {
  return (Rv() ? Ov : fs)(e, t, n);
}
cr(m_, "suppressOthers");
var g_ = Object.defineProperty, Yt = (e, t) => g_(e, "name", { value: t, configurable: !0 }), of = "Dialog", [Dv, L7] = /* @__PURE__ */ ct(of), [v_, zn] = Dv(of), Ac = /* @__PURE__ */ Yt((e) => {
  const {
    __scopeDialog: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    modal: i = !0
  } = e, a = m.useRef(null), c = m.useRef(null), { nodes: l, registry: u } = Dc(), [d, h] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: s,
    caller: of
  }), p = Ze(), y = Ze(), [C, x] = m.useState(p), [w, v] = m.useState(y), [g, S] = m.useState(() => /* @__PURE__ */ new Set()), [b, _] = m.useState(0);
  return /* @__PURE__ */ f.jsx(
    v_,
    {
      scope: t,
      triggerRef: a,
      contentRef: c,
      contentId: w || y,
      setContentId: v,
      titleId: C || p,
      setTitleId: x,
      descriptionIds: g,
      setDescriptionIds: S,
      titlePresent: b > 0,
      descriptionPresent: g.size > 0,
      setTitleCount: _,
      open: d,
      onOpenChange: h,
      onOpenToggle: m.useCallback(() => h((k) => !k), [h]),
      modal: i,
      branchNodes: l,
      branchRegistry: u,
      children: n
    }
  );
}, "Dialog"), b_ = "DialogTrigger", y_ = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Yt(function(t, n) {
    const { __scopeDialog: r, ...o } = t, s = zn(b_, r), i = xe(n, s.triggerRef);
    return /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.open ? s.contentId : void 0,
        "data-state": Fc(s.open),
        ...o,
        ref: i,
        onClick: J(t.onClick, s.onOpenToggle)
      }
    );
  }, "DialogTrigger")
), Nv = "DialogPortal", [x_, Iv] = Dv(Nv, {
  forceMount: void 0
}), Tc = /* @__PURE__ */ Yt((e) => {
  const { __scopeDialog: t, forceMount: n, children: r, container: o } = e, s = zn(Nv, t);
  return /* @__PURE__ */ f.jsx(x_, { scope: t, forceMount: n, children: m.Children.map(r, (i) => /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: i }) })) });
}, "DialogPortal"), Dd = "DialogOverlay", jc = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Yt(function(t, n) {
    const r = Iv(Dd, t.__scopeDialog), { forceMount: o = r.forceMount, ...s } = t, i = zn(Dd, t.__scopeDialog);
    return i.modal ? /* @__PURE__ */ f.jsx(Gt, { present: o || i.open, children: /* @__PURE__ */ f.jsx(C_, { ...s, ref: n }) }) : null;
  }, "DialogOverlay")
), w_ = /* @__PURE__ */ wn("DialogOverlay.RemoveScroll"), C_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Yt(function(t, n) {
    const { __scopeDialog: r, ...o } = t, s = zn(Dd, r), i = lv(), a = xe(n, i);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ f.jsx(
        ji,
        {
          as: w_,
          allowPinchZoom: !0,
          shards: m.useMemo(
            () => [s.contentRef, ...s.branchNodes.map((c) => ({ current: c }))],
            [s.contentRef, s.branchNodes]
          ),
          children: /* @__PURE__ */ f.jsx(
            ue.div,
            {
              "data-state": Fc(s.open),
              ...o,
              ref: a,
              style: { pointerEvents: "auto", ...o.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), hi = "DialogContent", $c = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Yt(function(t, n) {
    const r = Iv(hi, t.__scopeDialog), { forceMount: o = r.forceMount, ...s } = t, i = zn(hi, t.__scopeDialog);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || i.open, children: i.modal ? /* @__PURE__ */ f.jsx(S_, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(__, { ...s, ref: n }) });
  }, "DialogContent")
), S_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Yt(function(t, n) {
    const r = zn(hi, t.__scopeDialog), o = m.useRef(null), s = xe(n, r.contentRef, o);
    return m.useEffect(() => {
      const i = o.current;
      if (i) {
        const a = i.ownerDocument;
        return fs(/* @__PURE__ */ new Set([i]), a.body);
      }
    }, []), /* @__PURE__ */ f.jsx(
      Av,
      {
        ...t,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: J(t.onCloseAutoFocus, (i) => {
          var a;
          i.preventDefault(), (a = r.triggerRef.current) == null || a.focus();
        }),
        onPointerDownOutside: J(t.onPointerDownOutside, (i) => {
          const a = i.detail.originalEvent, c = a.button === 0 && a.ctrlKey === !0;
          (a.button === 2 || c) && i.preventDefault();
        }),
        onFocusOutside: J(
          t.onFocusOutside,
          (i) => i.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), __ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Yt(function(t, n) {
    const r = zn(hi, t.__scopeDialog), o = m.useRef(!1), s = m.useRef(!1);
    return /* @__PURE__ */ f.jsx(
      Av,
      {
        ...t,
        ref: n,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (i) => {
          var a, c;
          (a = t.onCloseAutoFocus) == null || a.call(t, i), i.defaultPrevented || (o.current || (c = r.triggerRef.current) == null || c.focus(), i.preventDefault()), o.current = !1, s.current = !1;
        },
        onInteractOutside: (i) => {
          var l, u;
          (l = t.onInteractOutside) == null || l.call(t, i), i.defaultPrevented || (o.current = !0, i.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const a = i.target;
          ((u = r.triggerRef.current) == null ? void 0 : u.contains(a)) && i.preventDefault(), i.detail.originalEvent.type === "focusin" && s.current && i.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), Av = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Yt(function(t, n) {
    const {
      __scopeDialog: r,
      trapFocus: o,
      onOpenAutoFocus: s,
      onCloseAutoFocus: i,
      "aria-describedby": a,
      children: c,
      id: l,
      ...u
    } = t, d = zn(hi, r);
    us();
    const { setContentId: h } = d;
    return Le(() => (h(af(l) || void 0), () => h(void 0)), [l, h]), /* @__PURE__ */ f.jsx(Rc, { registry: d.branchRegistry, children: /* @__PURE__ */ f.jsx(
      Oc,
      {
        asChild: !0,
        loop: !0,
        trapped: o,
        branches: d.branchNodes,
        onMountAutoFocus: s,
        onUnmountAutoFocus: i,
        children: /* @__PURE__ */ f.jsx(
          ls,
          {
            role: "dialog",
            id: d.contentId,
            "aria-labelledby": d.titlePresent ? d.titleId : void 0,
            "aria-describedby": d.descriptionPresent ? jv(a, ...d.descriptionIds) : a,
            "data-state": Fc(d.open),
            ...u,
            ref: n,
            deferPointerDownOutside: !0,
            onDismiss: () => d.onOpenChange(!1),
            children: c
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), sf = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Yt(function(t, n) {
    const { __scopeDialog: r, id: o, ...s } = t, i = zn("DialogTitle", r), { setTitleCount: a, setTitleId: c } = i;
    return Le(() => (a((l) => l + 1), () => a((l) => l - 1)), [a]), Le(() => (c(af(o) || void 0), () => c(void 0)), [o, c]), /* @__PURE__ */ f.jsx(ue.h2, { id: i.titleId, ...s, ref: n });
  }, "DialogTitle")
), k_ = "DialogClose", Tv = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Yt(function(t, n) {
    const { __scopeDialog: r, ...o } = t, s = zn(k_, r);
    return /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        ...o,
        ref: n,
        onClick: J(t.onClick, () => s.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function jv(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of n.trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Yt(jv, "concatAriaDescribedby");
function Fc(e) {
  return e ? "open" : "closed";
}
Yt(Fc, "getState");
function af(e) {
  return typeof e == "number" ? String(e) : e;
}
Yt(af, "toValidId");
var E_ = Object.defineProperty, cf = (e, t) => E_(e, "name", { value: t, configurable: !0 }), Wl = !1;
function $v() {
  const [e, t] = m.useState(Wl);
  return m.useEffect(() => {
    Wl || (Wl = !0, t(!0));
  }, []), e;
}
cf($v, "useIsHydrated");
var Fv = m[" useSyncExternalStore ".trim().toString()];
function Wv() {
  return () => {
  };
}
cf(Wv, "subscribe");
function Lv() {
  return Fv(
    Wv,
    () => !0,
    () => !1
  );
}
cf(Lv, "useIsHydratedModern");
var Wc = typeof Fv == "function" ? Lv : $v, P_ = Object.defineProperty, M_ = (e, t) => P_(e, "name", { value: t, configurable: !0 });
function $i(e) {
  const [t, n] = m.useState(void 0);
  return Le(() => {
    if (e) {
      n({ width: e.offsetWidth, height: e.offsetHeight });
      let r = 0;
      const o = new ResizeObserver((s) => {
        if (!Array.isArray(s) || !s.length)
          return;
        const i = s[0];
        window.cancelAnimationFrame(r), r = window.requestAnimationFrame(() => {
          let a, c;
          if ("borderBoxSize" in i) {
            const l = i.borderBoxSize, u = Array.isArray(l) ? l[0] : l;
            a = u.inlineSize, c = u.blockSize;
          } else
            a = e.offsetWidth, c = e.offsetHeight;
          n({ width: a, height: c });
        });
      });
      return o.observe(e, { box: "border-box" }), () => {
        window.cancelAnimationFrame(r), o.unobserve(e);
      };
    } else
      n(void 0);
  }, [e]), t;
}
M_($i, "useSize");
var O_ = Object.defineProperty, sr = (e, t) => O_(e, "name", { value: t, configurable: !0 }), lf = "Checkbox", [R_, V7] = /* @__PURE__ */ ct(lf), [D_, df] = R_(lf);
function Vv(e) {
  const {
    __scopeCheckbox: t,
    checked: n,
    children: r,
    defaultChecked: o,
    disabled: s,
    form: i,
    name: a,
    onCheckedChange: c,
    required: l,
    value: u = "on",
    // @ts-expect-error
    internal_do_not_use_render: d
  } = e, [h, p] = Nt({
    prop: n,
    defaultProp: o ?? !1,
    onChange: c,
    caller: lf
  }), [y, C] = m.useState(null), [x, w] = m.useState(null), [v, g] = m.useState(null), S = Wc(), b = y ? !!i || !!y.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !S
  ), _ = {
    checked: h,
    disabled: s,
    setChecked: p,
    control: y,
    setControl: C,
    name: a,
    form: i,
    value: u,
    userClick: v,
    onUserClick: g,
    required: l,
    defaultChecked: sn(o) ? !1 : o,
    isFormControl: b,
    bubbleInput: x,
    setBubbleInput: w
  };
  return /* @__PURE__ */ f.jsx(
    D_,
    {
      scope: t,
      ..._,
      children: zv(d) ? d(_) : r
    }
  );
}
sr(Vv, "CheckboxProvider");
var N_ = "CheckboxTrigger", I_ = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ sr(function({ __scopeCheckbox: t, onKeyDown: n, onClick: r, ...o }, s) {
    const {
      control: i,
      value: a,
      disabled: c,
      checked: l,
      required: u,
      setControl: d,
      setChecked: h,
      onUserClick: p,
      isFormControl: y,
      bubbleInput: C
    } = df(N_, t), x = xe(s, d), w = m.useRef(l);
    return m.useEffect(() => {
      const v = i == null ? void 0 : i.form;
      if (v) {
        const g = /* @__PURE__ */ sr(() => h(w.current), "reset");
        return v.addEventListener("reset", g), () => v.removeEventListener("reset", g);
      }
    }, [i, h]), /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": sn(l) ? "mixed" : l,
        "aria-required": u,
        "data-state": uf(l),
        "data-disabled": c ? "" : void 0,
        disabled: c,
        value: a,
        ...o,
        ref: x,
        onKeyDown: J(n, (v) => {
          v.key === "Enter" && v.preventDefault();
        }),
        onClick: J(r, (v) => {
          const g = v.isPropagationStopped();
          p({
            requestedChecked: sn(l) ? !0 : !l,
            hasConsumerStoppedPropagation: g
          }), h((S) => sn(S) ? !0 : !S), C && y && (g || v.stopPropagation());
        })
      }
    );
  }, "CheckboxTrigger")
), A_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ sr(function(t, n) {
    const {
      __scopeCheckbox: r,
      name: o,
      checked: s,
      defaultChecked: i,
      required: a,
      disabled: c,
      value: l,
      onCheckedChange: u,
      form: d,
      ...h
    } = t;
    return /* @__PURE__ */ f.jsx(
      Vv,
      {
        __scopeCheckbox: r,
        checked: s,
        defaultChecked: i,
        disabled: c,
        required: a,
        onCheckedChange: u,
        name: o,
        form: d,
        value: l,
        internal_do_not_use_render: ({ isFormControl: p }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            I_,
            {
              ...h,
              ref: n,
              __scopeCheckbox: r
            }
          ),
          p && /* @__PURE__ */ f.jsx(
            F_,
            {
              __scopeCheckbox: r
            }
          )
        ] })
      }
    );
  }, "Checkbox")
), T_ = "CheckboxIndicator", j_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ sr(function(t, n) {
    const { __scopeCheckbox: r, forceMount: o, ...s } = t, i = df(T_, r);
    return /* @__PURE__ */ f.jsx(
      Gt,
      {
        present: o || sn(i.checked) || i.checked === !0,
        children: /* @__PURE__ */ f.jsx(
          ue.span,
          {
            "data-state": uf(i.checked),
            "data-disabled": i.disabled ? "" : void 0,
            ...s,
            ref: n,
            style: { pointerEvents: "none", ...t.style }
          }
        )
      }
    );
  }, "CheckboxIndicator")
), $_ = "CheckboxBubbleInput", F_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ sr(function({ __scopeCheckbox: t, onClick: n, ...r }, o) {
    const {
      control: s,
      userClick: i,
      checked: a,
      defaultChecked: c,
      required: l,
      disabled: u,
      name: d,
      value: h,
      form: p,
      bubbleInput: y,
      setBubbleInput: C
    } = df($_, t), x = xe(o, C), w = $i(s), v = m.useRef(!1), g = m.useRef(a), S = m.useRef(i), b = m.useRef(null);
    m.useEffect(() => {
      const k = y;
      if (!k) return;
      const M = window.HTMLInputElement.prototype, R = Object.getOwnPropertyDescriptor(
        M,
        "checked"
      ).set;
      if (!R) return;
      const I = g.current !== a;
      g.current = a;
      const N = i !== null && i !== S.current;
      if (S.current = i, N)
        b.current = I ? null : i, I && (k.indeterminate = sn(a), R.call(k, sn(a) ? !1 : a)), k.dispatchEvent(
          new Event("click", { bubbles: !i.hasConsumerStoppedPropagation })
        );
      else if (I) {
        const T = b.current;
        b.current = null;
        const V = (T == null ? void 0 : T.requestedChecked) === a;
        v.current = !0, k.indeterminate = sn(a), R.call(k, sn(a) ? !1 : a), k.dispatchEvent(
          new Event("click", {
            bubbles: !(V && T.hasConsumerStoppedPropagation)
          })
        ), v.current = !1;
      }
    }, [y, a, i]);
    const _ = m.useRef(sn(a) ? !1 : a);
    return /* @__PURE__ */ f.jsx(
      ue.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: c ?? _.current,
        required: l,
        disabled: u,
        name: d,
        value: h,
        form: p,
        ...r,
        tabIndex: -1,
        ref: x,
        onClick: J(n, (k) => {
          v.current && k.stopPropagation();
        }),
        style: {
          ...r.style,
          ...w,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }, "CheckboxBubbleInput")
);
function zv(e) {
  return typeof e == "function";
}
sr(zv, "isFunction");
function sn(e) {
  return e === "indeterminate";
}
sr(sn, "isIndeterminate");
function uf(e) {
  return sn(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
sr(uf, "getState");
const W_ = ["top", "right", "bottom", "left"], Pr = Math.min, Jn = Math.max, Ja = Math.round, fa = Math.floor, er = (e) => ({
  x: e,
  y: e
}), L_ = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Bv(e, t, n) {
  return Jn(e, Pr(t, n));
}
function ir(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Mr(e) {
  return e.split("-")[0];
}
function hs(e) {
  return e.split("-")[1];
}
function ff(e) {
  return e === "x" ? "y" : "x";
}
function hf(e) {
  return e === "y" ? "height" : "width";
}
function Nn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function pf(e) {
  return ff(Nn(e));
}
function V_(e, t, n) {
  n === void 0 && (n = !1);
  const r = hs(e), o = pf(e), s = hf(o);
  let i = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = ec(i)), [i, ec(i)];
}
function z_(e) {
  const t = ec(e);
  return [Nd(e), t, Nd(t)];
}
function Nd(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const $p = ["left", "right"], Fp = ["right", "left"], B_ = ["top", "bottom"], H_ = ["bottom", "top"];
function G_(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Fp : $p : t ? $p : Fp;
    case "left":
    case "right":
      return t ? B_ : H_;
    default:
      return [];
  }
}
function Y_(e, t, n, r) {
  const o = hs(e);
  let s = G_(Mr(e), n === "start", r);
  return o && (s = s.map((i) => i + "-" + o), t && (s = s.concat(s.map(Nd)))), s;
}
function ec(e) {
  const t = Mr(e);
  return L_[t] + e.slice(t.length);
}
function U_(e) {
  var t, n, r, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function Hv(e) {
  return typeof e != "number" ? U_(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function tc(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: o
  } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n
  };
}
function Wp(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const s = Nn(t), i = pf(t), a = hf(i), c = Mr(t), l = s === "y", u = r.x + r.width / 2 - o.width / 2, d = r.y + r.height / 2 - o.height / 2, h = r[a] / 2 - o[a] / 2;
  let p;
  switch (c) {
    case "top":
      p = {
        x: u,
        y: r.y - o.height
      };
      break;
    case "bottom":
      p = {
        x: u,
        y: r.y + r.height
      };
      break;
    case "right":
      p = {
        x: r.x + r.width,
        y: d
      };
      break;
    case "left":
      p = {
        x: r.x - o.width,
        y: d
      };
      break;
    default:
      p = {
        x: r.x,
        y: r.y
      };
  }
  const y = hs(t);
  return y && (p[i] += h * (y === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function K_(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: s,
    rects: i,
    elements: a,
    strategy: c
  } = e, {
    boundary: l = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: p = 0
  } = ir(t, e), y = Hv(p), x = a[h ? d === "floating" ? "reference" : "floating" : d], w = tc(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(x))) == null || n ? x : x.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating)),
    boundary: l,
    rootBoundary: u,
    strategy: c
  })), v = d === "floating" ? {
    x: r,
    y: o,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, g = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)), S = await (s.isElement == null ? void 0 : s.isElement(g)) && await (s.getScale == null ? void 0 : s.getScale(g)) || {
    x: 1,
    y: 1
  }, b = tc(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: v,
    offsetParent: g,
    strategy: c
  }) : v);
  return {
    top: (w.top - b.top + y.top) / S.y,
    bottom: (b.bottom - w.bottom + y.bottom) / S.y,
    left: (w.left - b.left + y.left) / S.x,
    right: (b.right - w.right + y.right) / S.x
  };
}
const q_ = 50, X_ = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: s = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: K_
  }, c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let l = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: d
  } = Wp(l, r, c), h = r, p = 0;
  const y = {};
  for (let C = 0; C < s.length; C++) {
    const x = s[C];
    if (!x)
      continue;
    const {
      name: w,
      fn: v
    } = x, {
      x: g,
      y: S,
      data: b,
      reset: _
    } = await v({
      x: u,
      y: d,
      initialPlacement: r,
      placement: h,
      strategy: o,
      middlewareData: y,
      rects: l,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = g ?? u, d = S ?? d, y[w] = {
      ...y[w],
      ...b
    }, _ && p < q_ && (p++, typeof _ == "object" && (_.placement && (h = _.placement), _.rects && (l = _.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : _.rects), {
      x: u,
      y: d
    } = Wp(l, h, c)), C = -1);
  }
  return {
    x: u,
    y: d,
    placement: h,
    strategy: o,
    middlewareData: y
  };
}, Z_ = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: r,
      placement: o,
      rects: s,
      platform: i,
      elements: a,
      middlewareData: c
    } = t, {
      element: l,
      padding: u = 0
    } = ir(e, t) || {};
    if (l == null)
      return {};
    const d = Hv(u), h = {
      x: n,
      y: r
    }, p = pf(o), y = hf(p), C = await i.getDimensions(l), x = p === "y", w = x ? "top" : "left", v = x ? "bottom" : "right", g = x ? "clientHeight" : "clientWidth", S = s.reference[y] + s.reference[p] - h[p] - s.floating[y], b = h[p] - s.reference[p], _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(l));
    let k = _ ? _[g] : 0;
    (!k || !await (i.isElement == null ? void 0 : i.isElement(_))) && (k = a.floating[g] || s.floating[y]);
    const M = S / 2 - b / 2, O = k / 2 - C[y] / 2 - 1, R = Pr(d[w], O), I = Pr(d[v], O), N = k - C[y] - I, T = k / 2 - C[y] / 2 + M, V = Bv(R, T, N), L = !c.arrow && hs(o) != null && T !== V && s.reference[y] / 2 - (T < R ? R : I) - C[y] / 2 < 0, D = L ? T < R ? T - R : T - N : 0;
    return {
      [p]: h[p] + D,
      data: {
        [p]: V,
        centerOffset: T - V - D,
        ...L && {
          alignmentOffset: D
        }
      },
      reset: L
    };
  }
}), Q_ = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        middlewareData: s,
        rects: i,
        initialPlacement: a,
        platform: c,
        elements: l
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: h,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: y = "none",
        flipAlignment: C = !0,
        ...x
      } = ir(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = Mr(o), v = Nn(a), g = Mr(a) === a, S = await (c.isRTL == null ? void 0 : c.isRTL(l.floating)), b = h || (g || !C ? [ec(a)] : z_(a)), _ = y !== "none";
      !h && _ && b.push(...Y_(a, C, y, S));
      const k = [a, ...b], M = await c.detectOverflow(t, x), O = [];
      let R = ((r = s.flip) == null ? void 0 : r.overflows) || [];
      if (u && O.push(M[w]), d) {
        const V = V_(o, i, S);
        O.push(M[V[0]], M[V[1]]);
      }
      if (R = [...R, {
        placement: o,
        overflows: O
      }], !O.every((V) => V <= 0)) {
        var I, N;
        const V = (((I = s.flip) == null ? void 0 : I.index) || 0) + 1, L = k[V];
        if (L && (!(d === "alignment" ? v !== Nn(L) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        R.every((z) => Nn(z.placement) === v ? z.overflows[0] > 0 : !0)))
          return {
            data: {
              index: V,
              overflows: R
            },
            reset: {
              placement: L
            }
          };
        let D = (N = R.filter((G) => G.overflows[0] <= 0).sort((G, z) => G.overflows[1] - z.overflows[1])[0]) == null ? void 0 : N.placement;
        if (!D)
          switch (p) {
            case "bestFit": {
              var T;
              const G = (T = R.filter((z) => {
                if (_) {
                  const B = Nn(z.placement);
                  return B === v || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  B === "y";
                }
                return !0;
              }).map((z) => [z.placement, z.overflows.filter((B) => B > 0).reduce((B, j) => B + j, 0)]).sort((z, B) => z[1] - B[1])[0]) == null ? void 0 : T[0];
              G && (D = G);
              break;
            }
            case "initialPlacement":
              D = a;
              break;
          }
        if (o !== D)
          return {
            reset: {
              placement: D
            }
          };
      }
      return {};
    }
  };
};
function Lp(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Vp(e) {
  return W_.some((t) => e[t] >= 0);
}
const J_ = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: r
      } = t, {
        strategy: o = "referenceHidden",
        ...s
      } = ir(e, t);
      switch (o) {
        case "referenceHidden": {
          const i = await r.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), a = Lp(i, n.reference);
          return {
            data: {
              referenceHiddenOffsets: a,
              referenceHidden: Vp(a)
            }
          };
        }
        case "escaped": {
          const i = await r.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), a = Lp(i, n.floating);
          return {
            data: {
              escapedOffsets: a,
              escaped: Vp(a)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Gv = /* @__PURE__ */ new Set(["left", "top"]);
async function ek(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, s = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), i = Mr(n), a = hs(n), c = Nn(n) === "y", l = Gv.has(i) ? -1 : 1, u = s && c ? -1 : 1, d = ir(t, e);
  let {
    mainAxis: h,
    crossAxis: p,
    alignmentAxis: y
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return a && typeof y == "number" && (p = a === "end" ? y * -1 : y), c ? {
    x: p * u,
    y: h * l
  } : {
    x: h * l,
    y: p * u
  };
}
const tk = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: o,
        y: s,
        placement: i,
        middlewareData: a
      } = t, c = await ek(t, e);
      return i === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
        x: o + c.x,
        y: s + c.y,
        data: {
          ...c,
          placement: i
        }
      };
    }
  };
}, nk = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: o,
        platform: s
      } = t, {
        mainAxis: i = !0,
        crossAxis: a = !1,
        limiter: c = {
          fn: (v) => {
            let {
              x: g,
              y: S
            } = v;
            return {
              x: g,
              y: S
            };
          }
        },
        ...l
      } = ir(e, t), u = {
        x: n,
        y: r
      }, d = await s.detectOverflow(t, l), h = Nn(o), p = ff(h);
      let y = u[p], C = u[h];
      const x = (v, g) => Bv(g + d[v === "y" ? "top" : "left"], g, g - d[v === "y" ? "bottom" : "right"]);
      i && (y = x(p, y)), a && (C = x(h, C));
      const w = c.fn({
        ...t,
        [p]: y,
        [h]: C
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - r,
          enabled: {
            [p]: i,
            [h]: a
          }
        }
      };
    }
  };
}, rk = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, r;
      const {
        x: o,
        y: s,
        placement: i,
        rects: a,
        middlewareData: c
      } = t, {
        offset: l = 0,
        mainAxis: u = !0,
        crossAxis: d = !0
      } = ir(e, t), h = {
        x: o,
        y: s
      }, p = Nn(i), y = ff(p);
      let C = h[y], x = h[p];
      const w = ir(l, t), v = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (r = w.crossAxis) != null ? r : 0
      };
      if (u) {
        const b = y === "y" ? "height" : "width", _ = a.reference[y] - a.floating[b] + v.mainAxis, k = a.reference[y] + a.reference[b] - v.mainAxis;
        C < _ ? C = _ : C > k && (C = k);
      }
      if (d) {
        var g, S;
        const b = y === "y" ? "width" : "height", _ = Gv.has(Mr(i)), k = a.reference[p] - a.floating[b] + (_ && ((g = c.offset) == null ? void 0 : g[p]) || 0) + (_ ? 0 : v.crossAxis), M = a.reference[p] + a.reference[b] + (_ ? 0 : ((S = c.offset) == null ? void 0 : S[p]) || 0) - (_ ? v.crossAxis : 0);
        x < k ? x = k : x > M && (x = M);
      }
      return {
        [y]: C,
        [p]: x
      };
    }
  };
}, ok = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: r,
        platform: o,
        elements: s
      } = t, {
        apply: i = () => {
        },
        ...a
      } = ir(e, t), c = await o.detectOverflow(t, a), l = Mr(n), u = hs(n), d = Nn(n) === "y", {
        width: h,
        height: p
      } = r.floating;
      let y, C;
      l === "top" || l === "bottom" ? (y = l, C = u === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (C = l, y = u === "end" ? "top" : "bottom");
      const x = p - c.top - c.bottom, w = h - c.left - c.right, v = Pr(p - c[y], x), g = Pr(h - c[C], w), S = t.middlewareData.shift, b = !S;
      let _ = v, k = g;
      S != null && S.enabled.x && (k = w), S != null && S.enabled.y && (_ = x), b && !u && (d ? k = h - 2 * Jn(c.left, c.right) : _ = p - 2 * Jn(c.top, c.bottom)), await i({
        ...t,
        availableWidth: k,
        availableHeight: _
      });
      const M = await o.getDimensions(s.floating);
      return h !== M.width || p !== M.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Lc() {
  return typeof window < "u";
}
function ps(e) {
  return Yv(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ht(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function lr(e) {
  var t;
  return (t = (Yv(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Yv(e) {
  return Lc() ? e instanceof Node || e instanceof Ht(e).Node : !1;
}
function Tn(e) {
  return Lc() ? e instanceof Element || e instanceof Ht(e).Element : !1;
}
function Ir(e) {
  return Lc() ? e instanceof HTMLElement || e instanceof Ht(e).HTMLElement : !1;
}
function zp(e) {
  return !Lc() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ht(e).ShadowRoot;
}
function Vc(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = jn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && o !== "inline" && o !== "contents";
}
function sk(e) {
  return /^(table|td|th)$/.test(ps(e));
}
function zc(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const ik = /transform|translate|scale|rotate|perspective|filter/, ak = /paint|layout|strict|content/, Lr = (e) => !!e && e !== "none";
let Ll;
function mf(e) {
  const t = Tn(e) ? jn(e) : e;
  return Lr(t.transform) || Lr(t.translate) || Lr(t.scale) || Lr(t.rotate) || Lr(t.perspective) || !gf() && (Lr(t.backdropFilter) || Lr(t.filter)) || ik.test(t.willChange || "") || ak.test(t.contain || "");
}
function ck(e) {
  let t = to(e);
  for (; Ir(t) && !pi(t); ) {
    if (mf(t))
      return t;
    if (zc(t))
      return null;
    t = to(t);
  }
  return null;
}
function gf() {
  return Ll == null && (Ll = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Ll;
}
function pi(e) {
  return /^(html|body|#document)$/.test(ps(e));
}
function jn(e) {
  return Ht(e).getComputedStyle(e);
}
function Bc(e) {
  return Tn(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function to(e) {
  if (ps(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    zp(e) && e.host || // Fallback.
    lr(e)
  );
  return zp(t) ? t.host : t;
}
function Uv(e) {
  const t = to(e);
  return pi(t) ? (e.ownerDocument || e).body : Ir(t) && Vc(t) ? t : Uv(t);
}
function mi(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Uv(e), s = o === ((r = e.ownerDocument) == null ? void 0 : r.body), i = Ht(o);
  if (s) {
    const a = Id(i);
    return t.concat(i, i.visualViewport || [], Vc(o) ? o : [], a && n ? mi(a) : []);
  } else
    return t.concat(o, mi(o, [], n));
}
function Id(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Kv(e) {
  const t = jn(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = Ir(e), s = o ? e.offsetWidth : n, i = o ? e.offsetHeight : r, a = Ja(n) !== s || Ja(r) !== i;
  return a && (n = s, r = i), {
    width: n,
    height: r,
    $: a
  };
}
function vf(e) {
  return Tn(e) ? e : e.contextElement;
}
function Uo(e) {
  const t = vf(e);
  if (!Ir(t))
    return er(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: s
  } = Kv(t);
  let i = (s ? Ja(n.width) : n.width) / r, a = (s ? Ja(n.height) : n.height) / o;
  return (!i || !Number.isFinite(i)) && (i = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: i,
    y: a
  };
}
const lk = /* @__PURE__ */ er(0);
function qv(e) {
  const t = Ht(e);
  return !gf() || !t.visualViewport ? lk : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function dk(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Ht(e);
}
function no(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), s = vf(e);
  let i = er(1);
  t && (r ? Tn(r) && (i = Uo(r)) : i = Uo(e));
  const a = dk(s, n, r) ? qv(s) : er(0);
  let c = (o.left + a.x) / i.x, l = (o.top + a.y) / i.y, u = o.width / i.x, d = o.height / i.y;
  if (s && r) {
    const h = Ht(s), p = Tn(r) ? Ht(r) : r;
    let y = h, C = Id(y);
    for (; C && p !== y; ) {
      const x = Uo(C), w = C.getBoundingClientRect(), v = jn(C), g = w.left + (C.clientLeft + parseFloat(v.paddingLeft)) * x.x, S = w.top + (C.clientTop + parseFloat(v.paddingTop)) * x.y;
      c *= x.x, l *= x.y, u *= x.x, d *= x.y, c += g, l += S, y = Ht(C), C = Id(y);
    }
  }
  return tc({
    width: u,
    height: d,
    x: c,
    y: l
  });
}
function Hc(e, t) {
  const n = Bc(e).scrollLeft;
  return t ? t.left + n : no(lr(e)).left + n;
}
function Xv(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - Hc(e, n), o = n.top + t.scrollTop;
  return {
    x: r,
    y: o
  };
}
function uk(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const s = o === "fixed", i = lr(r), a = t ? zc(t.floating) : !1;
  if (r === i || a && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, l = er(1);
  const u = er(0), d = Ir(r);
  if ((d || !s) && ((ps(r) !== "body" || Vc(i)) && (c = Bc(r)), d)) {
    const p = no(r);
    l = Uo(r), u.x = p.x + r.clientLeft, u.y = p.y + r.clientTop;
  }
  const h = i && !d && !s ? Xv(i, c) : er(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * l.x + u.x + h.x,
    y: n.y * l.y - c.scrollTop * l.y + u.y + h.y
  };
}
function fk(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function hk(e) {
  const t = Bc(e), n = e.ownerDocument.body, r = Jn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = Jn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Hc(e);
  const i = -t.scrollTop;
  return jn(n).direction === "rtl" && (s += Jn(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: o,
    x: s,
    y: i
  };
}
const pk = 25;
function mk(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", o = Ht(e), s = lr(e), i = o.visualViewport;
  let a = s.clientWidth, c = s.clientHeight, l = 0, u = 0;
  if (i) {
    const h = !gf() || t === "fixed";
    r ? h || (l = -i.offsetLeft, u = -i.offsetTop) : (a = i.width, c = i.height, h && (l = i.offsetLeft, u = i.offsetTop));
  }
  if (Hc(s) <= 0) {
    const h = s.ownerDocument, p = h.body, y = getComputedStyle(p), C = h.compatMode === "CSS1Compat" && parseFloat(y.marginLeft) + parseFloat(y.marginRight) || 0, x = Math.abs(s.clientWidth - p.clientWidth - C), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? x / 2 : x;
    w <= pk && (a -= w);
  }
  return {
    width: a,
    height: c,
    x: l,
    y: u
  };
}
function gk(e, t) {
  const n = no(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, s = Uo(e), i = e.clientWidth * s.x, a = e.clientHeight * s.y, c = o * s.x, l = r * s.y;
  return {
    width: i,
    height: a,
    x: c,
    y: l
  };
}
function Bp(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = mk(e, n, t);
  else if (t === "document")
    r = hk(lr(e));
  else if (Tn(t))
    r = gk(t, n);
  else {
    const o = qv(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return tc(r);
}
function vk(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = mi(e, [], !1).filter((a) => Tn(a) && ps(a) !== "body"), o = null;
  const s = jn(e).position === "fixed";
  let i = s ? to(e) : e;
  for (; Tn(i) && !pi(i); ) {
    const a = jn(i), c = mf(i), l = o ? o.position : s ? "fixed" : "";
    !c && (l === "fixed" || l === "absolute" && a.position === "static") ? r = r.filter((d) => d !== i) : o = a, i = to(i);
  }
  return t.set(e, r), r;
}
function bk(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const i = [...n === "clippingAncestors" ? zc(t) ? [] : vk(t, this._c) : [].concat(n), r], a = Bp(t, i[0], o);
  let c = a.top, l = a.right, u = a.bottom, d = a.left;
  for (let h = 1; h < i.length; h++) {
    const p = Bp(t, i[h], o);
    c = Jn(p.top, c), l = Pr(p.right, l), u = Pr(p.bottom, u), d = Jn(p.left, d);
  }
  return {
    width: l - d,
    height: u - c,
    x: d,
    y: c
  };
}
function yk(e) {
  const {
    width: t,
    height: n
  } = Kv(e);
  return {
    width: t,
    height: n
  };
}
function xk(e, t, n) {
  const r = Ir(t), o = lr(t), s = n === "fixed", i = no(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = er(0);
  if ((r || !s) && ((ps(t) !== "body" || Vc(o)) && (a = Bc(t)), r)) {
    const h = no(t, !0, s, t);
    c.x = h.x + t.clientLeft, c.y = h.y + t.clientTop;
  }
  !r && o && (c.x = Hc(o));
  const l = o && !r && !s ? Xv(o, a) : er(0), u = i.left + a.scrollLeft - c.x - l.x, d = i.top + a.scrollTop - c.y - l.y;
  return {
    x: u,
    y: d,
    width: i.width,
    height: i.height
  };
}
function Vl(e) {
  return jn(e).position === "static";
}
function Hp(e, t) {
  if (!Ir(e) || jn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return lr(e) === n && (n = n.ownerDocument.body), n;
}
function Zv(e, t) {
  const n = Ht(e);
  if (zc(e))
    return n;
  if (!Ir(e)) {
    let o = to(e);
    for (; o && !pi(o); ) {
      if (Tn(o) && !Vl(o))
        return o;
      o = to(o);
    }
    return n;
  }
  let r = Hp(e, t);
  for (; r && sk(r) && Vl(r); )
    r = Hp(r, t);
  return r && pi(r) && Vl(r) && !mf(r) ? n : r || ck(e) || n;
}
const wk = async function(e) {
  const t = this.getOffsetParent || Zv, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: xk(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function Ck(e) {
  return jn(e).direction === "rtl";
}
const Sk = {
  convertOffsetParentRelativeRectToViewportRelativeRect: uk,
  getDocumentElement: lr,
  getClippingRect: bk,
  getOffsetParent: Zv,
  getElementRects: wk,
  getClientRects: fk,
  getDimensions: yk,
  getScale: Uo,
  isElement: Tn,
  isRTL: Ck
};
function Qv(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function _k(e, t, n) {
  let r = null, o;
  const s = lr(e);
  function i() {
    var u;
    clearTimeout(o), (u = r) == null || u.disconnect(), r = null;
  }
  function a(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), i();
    const h = e.getBoundingClientRect(), {
      left: p,
      top: y,
      width: C,
      height: x
    } = h;
    if (u || t(), !C || !x)
      return;
    const w = fa(y), v = fa(s.clientWidth - (p + C)), g = fa(s.clientHeight - (y + x)), S = fa(p), _ = {
      rootMargin: -w + "px " + -v + "px " + -g + "px " + -S + "px",
      threshold: Jn(0, Pr(1, d)) || 1
    };
    let k = !0;
    function M(O) {
      const R = O[0].intersectionRatio;
      if (!Qv(h, e.getBoundingClientRect()))
        return a();
      if (R !== d) {
        if (!k)
          return a();
        R ? a(!1, R) : o = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      k = !1;
    }
    try {
      r = new IntersectionObserver(M, {
        ..._,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(M, _);
    }
    r.observe(e);
  }
  const c = Ht(e), l = () => a(n);
  return c.addEventListener("resize", l), a(!0), () => {
    c.removeEventListener("resize", l), i();
  };
}
function kk(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: s = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = r, l = vf(e), u = o || s ? [...l ? mi(l) : [], ...t ? mi(t) : []] : [];
  u.forEach((w) => {
    o && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const d = l && a ? _k(l, n, s) : null;
  let h = -1, p = null;
  i && (p = new ResizeObserver((w) => {
    let [v] = w;
    v && v.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var g;
      (g = p) == null || g.observe(t);
    })), n();
  }), l && !c && p.observe(l), t && p.observe(t));
  let y, C = c ? no(e) : null;
  c && x();
  function x() {
    const w = no(e);
    C && !Qv(C, w) && n(), C = w, y = requestAnimationFrame(x);
  }
  return n(), () => {
    var w;
    u.forEach((v) => {
      o && v.removeEventListener("scroll", n), s && v.removeEventListener("resize", n);
    }), d == null || d(), (w = p) == null || w.disconnect(), p = null, c && cancelAnimationFrame(y);
  };
}
const Ek = tk, Pk = nk, Mk = Q_, Ok = ok, Rk = J_, Gp = Z_, Dk = rk, Nk = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = n ?? {}, s = {
    ...Sk,
    ...o.platform,
    _c: r
  };
  return X_(e, t, {
    ...o,
    platform: s
  });
};
var Ik = typeof document < "u", Ak = function() {
}, Fa = Ik ? $u : Ak;
function nc(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (r = n; r-- !== 0; )
        if (!nc(e[r], t[r]))
          return !1;
      return !0;
    }
    if (o = Object.keys(e), n = o.length, n !== Object.keys(t).length)
      return !1;
    for (r = n; r-- !== 0; )
      if (!{}.hasOwnProperty.call(t, o[r]))
        return !1;
    for (r = n; r-- !== 0; ) {
      const s = o[r];
      if (!(s === "_owner" && e.$$typeof) && !nc(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Jv(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Yp(e, t) {
  const n = Jv(e);
  return Math.round(t * n) / n;
}
function zl(e) {
  const t = m.useRef(e);
  return Fa(() => {
    t.current = e;
  }), t;
}
function Tk(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: r = [],
    platform: o,
    elements: {
      reference: s,
      floating: i
    } = {},
    transform: a = !0,
    whileElementsMounted: c,
    open: l
  } = e, [u, d] = m.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [h, p] = m.useState(r);
  nc(h, r) || p(r);
  const [y, C] = m.useState(null), [x, w] = m.useState(null), v = m.useCallback((z) => {
    z !== _.current && (_.current = z, C(z));
  }, []), g = m.useCallback((z) => {
    z !== k.current && (k.current = z, w(z));
  }, []), S = s || y, b = i || x, _ = m.useRef(null), k = m.useRef(null), M = m.useRef(u), O = c != null, R = zl(c), I = zl(o), N = zl(l), T = m.useCallback(() => {
    if (!_.current || !k.current)
      return;
    const z = {
      placement: t,
      strategy: n,
      middleware: h
    };
    I.current && (z.platform = I.current), Nk(_.current, k.current, z).then((B) => {
      const j = {
        ...B,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: N.current !== !1
      };
      V.current && !nc(M.current, j) && (M.current = j, as.flushSync(() => {
        d(j);
      }));
    });
  }, [h, t, n, I, N]);
  Fa(() => {
    l === !1 && M.current.isPositioned && (M.current.isPositioned = !1, d((z) => ({
      ...z,
      isPositioned: !1
    })));
  }, [l]);
  const V = m.useRef(!1);
  Fa(() => (V.current = !0, () => {
    V.current = !1;
  }), []), Fa(() => {
    if (S && (_.current = S), b && (k.current = b), S && b) {
      if (R.current)
        return R.current(S, b, T);
      T();
    }
  }, [S, b, T, R, O]);
  const L = m.useMemo(() => ({
    reference: _,
    floating: k,
    setReference: v,
    setFloating: g
  }), [v, g]), D = m.useMemo(() => ({
    reference: S,
    floating: b
  }), [S, b]), G = m.useMemo(() => {
    const z = {
      position: n,
      left: 0,
      top: 0
    };
    if (!D.floating)
      return z;
    const B = Yp(D.floating, u.x), j = Yp(D.floating, u.y);
    return a ? {
      ...z,
      transform: "translate(" + B + "px, " + j + "px)",
      ...Jv(D.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: B,
      top: j
    };
  }, [n, a, D.floating, u.x, u.y]);
  return m.useMemo(() => ({
    ...u,
    update: T,
    refs: L,
    elements: D,
    floatingStyles: G
  }), [u, T, L, D, G]);
}
const jk = (e) => {
  function t(n) {
    return {}.hasOwnProperty.call(n, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(n) {
      const {
        element: r,
        padding: o
      } = typeof e == "function" ? e(n) : e;
      return r && t(r) ? r.current != null ? Gp({
        element: r.current,
        padding: o
      }).fn(n) : {} : r ? Gp({
        element: r,
        padding: o
      }).fn(n) : {};
    }
  };
}, $k = (e, t) => {
  const n = Ek(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Fk = (e, t) => {
  const n = Pk(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Wk = (e, t) => ({
  fn: Dk(e).fn,
  options: [e, t]
}), Lk = (e, t) => {
  const n = Mk(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Vk = (e, t) => {
  const n = Ok(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, zk = (e, t) => {
  const n = Rk(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Bk = (e, t) => {
  const n = jk(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
var Hk = Object.defineProperty, Gk = (e, t) => Hk(e, "name", { value: t, configurable: !0 }), Yk = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Gk(function(t, n) {
    const { children: r, width: o = 10, height: s = 5, ...i } = t;
    return /* @__PURE__ */ f.jsx(
      ue.svg,
      {
        ...i,
        ref: n,
        width: o,
        height: s,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: t.asChild ? r : /* @__PURE__ */ f.jsx("polygon", { points: "0,0 30,0 15,10" })
      }
    );
  }, "Arrow")
), Uk = Object.defineProperty, tr = (e, t) => Uk(e, "name", { value: t, configurable: !0 }), Up = {
  Partial: "partial"
}, Kp = {
  Optimized: "optimized",
  Always: "always"
}, eb = "Popper", [tb, Ar] = /* @__PURE__ */ ct(eb), [Kk, nb] = tb(eb), Gc = /* @__PURE__ */ tr((e) => {
  const { __scopePopper: t, children: n } = e, [r, o] = m.useState(null), [s, i] = m.useState(void 0);
  return /* @__PURE__ */ f.jsx(
    Kk,
    {
      scope: t,
      anchor: r,
      onAnchorChange: o,
      placementState: s,
      setPlacementState: i,
      children: n
    }
  );
}, "Popper"), qk = "PopperAnchor", Fi = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ tr(function(t, n) {
    const { __scopePopper: r, virtualRef: o, ...s } = t, i = nb(qk, r), a = m.useRef(null), c = i.onAnchorChange, l = m.useCallback(
      (C) => {
        a.current = C, C && c(C);
      },
      [c]
    ), u = xe(n, l), d = m.useRef(null);
    m.useEffect(() => {
      if (!o)
        return;
      const C = d.current;
      d.current = o.current, C !== d.current && c(d.current);
    });
    const h = i.placementState && Uc(i.placementState), p = h == null ? void 0 : h[0], y = h == null ? void 0 : h[1];
    return o ? null : /* @__PURE__ */ f.jsx(
      ue.div,
      {
        "data-radix-popper-side": p,
        "data-radix-popper-align": y,
        ...s,
        ref: u
      }
    );
  }, "PopperAnchor")
), rb = "PopperContent", [Xk, Zk] = tb(rb), Yc = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ tr(function(t, n) {
    var X, K, be, ye, ne, de, ge;
    const {
      __scopePopper: r,
      side: o = "bottom",
      sideOffset: s = 0,
      align: i = "center",
      alignOffset: a = 0,
      arrowPadding: c = 0,
      avoidCollisions: l = !0,
      collisionBoundary: u = [],
      collisionPadding: d = 0,
      sticky: h = Up.Partial,
      hideWhenDetached: p = !1,
      updatePositionStrategy: y = Kp.Optimized,
      onPlaced: C,
      ...x
    } = t, w = nb(rb, r), [v, g] = m.useState(null), S = xe(n, g), [b, _] = m.useState(null), k = $i(b), M = (k == null ? void 0 : k.width) ?? 0, O = (k == null ? void 0 : k.height) ?? 0, R = o + (i !== "center" ? "-" + i : ""), I = typeof d == "number" ? d : { top: 0, right: 0, bottom: 0, left: 0, ...d }, N = Array.isArray(u) ? u : [u], T = N.length > 0, V = {
      padding: I,
      boundary: N.filter(ob),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: T
    }, { refs: L, floatingStyles: D, placement: G, isPositioned: z, middlewareData: B } = Tk({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: R,
      whileElementsMounted: /* @__PURE__ */ tr((...Ye) => kk(...Ye, {
        animationFrame: y === Kp.Always
      }), "whileElementsMounted"),
      elements: {
        reference: w.anchor
      },
      middleware: [
        $k({ mainAxis: s + O, alignmentAxis: a }),
        l && Fk({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...h === Up.Partial ? { limiter: Wk() } : {},
          ...V
        }),
        l && Lk({ ...V }),
        Vk({
          ...V,
          apply: /* @__PURE__ */ tr(({ elements: Ye, rects: Re, availableWidth: kt, availableHeight: gt }) => {
            const { width: xt, height: Fe } = Re.reference, rt = Ye.floating.style;
            rt.setProperty("--radix-popper-available-width", `${kt}px`), rt.setProperty("--radix-popper-available-height", `${gt}px`), rt.setProperty("--radix-popper-anchor-width", `${xt}px`), rt.setProperty("--radix-popper-anchor-height", `${Fe}px`);
          }, "apply")
        }),
        b && Bk({ element: b, padding: c }),
        tE({ arrowWidth: M, arrowHeight: O }),
        p && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        zk(
          T ? { strategy: "referenceHidden", ...V } : {
            strategy: "referenceHidden",
            padding: V.padding,
            altBoundary: V.altBoundary
          }
        )
      ]
    }), j = w.setPlacementState;
    Le(() => (j(G), () => {
      j(void 0);
    }), [G, j]);
    const [H, P] = Uc(G), F = It(C);
    Le(() => {
      z && (F == null || F());
    }, [z, F]);
    const q = (X = B.arrow) == null ? void 0 : X.x, W = (K = B.arrow) == null ? void 0 : K.y, $ = ((be = B.arrow) == null ? void 0 : be.centerOffset) !== 0, [U, le] = m.useState();
    return Le(() => {
      v && le(window.getComputedStyle(v).zIndex);
    }, [v]), /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: L.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...D,
          transform: z ? D.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: U,
          "--radix-popper-transform-origin": [
            (ye = B.transformOrigin) == null ? void 0 : ye.x,
            (ne = B.transformOrigin) == null ? void 0 : ne.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((de = B.hide) == null ? void 0 : de.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: t.dir,
        children: /* @__PURE__ */ f.jsx(
          Xk,
          {
            scope: r,
            placedSide: H,
            placedAlign: P,
            onArrowChange: _,
            arrowX: q,
            arrowY: W,
            shouldHideArrow: $,
            children: /* @__PURE__ */ f.jsx(
              ue.div,
              {
                "data-side": H,
                "data-align": P,
                ...x,
                ref: S,
                style: {
                  ...x.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: z ? (ge = x.style) == null ? void 0 : ge.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
), Qk = "PopperArrow", Jk = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
}, eE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ tr(function(t, n) {
    const { __scopePopper: r, ...o } = t, s = Zk(Qk, r), i = Jk[s.placedSide];
    return (
      // we have to use an extra wrapper because `ResizeObserver` (used by `useSize`)
      // doesn't report size as we'd expect on SVG elements.
      // it reports their bounding box which is effectively the largest path inside the SVG.
      /* @__PURE__ */ f.jsx(
        "span",
        {
          ref: s.onArrowChange,
          style: {
            position: "absolute",
            left: s.arrowX,
            top: s.arrowY,
            [i]: 0,
            transformOrigin: {
              top: "",
              right: "0 0",
              bottom: "center 0",
              left: "100% 0"
            }[s.placedSide],
            transform: {
              top: "translateY(100%)",
              right: "translateY(50%) rotate(90deg) translateX(-50%)",
              bottom: "rotate(180deg)",
              left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[s.placedSide],
            visibility: s.shouldHideArrow ? "hidden" : void 0
          },
          children: /* @__PURE__ */ f.jsx(
            Yk,
            {
              ...o,
              ref: n,
              style: {
                ...o.style,
                // ensures the element can be measured correctly (mostly for if SVG)
                display: "block"
              }
            }
          )
        }
      )
    );
  }, "PopperArrow")
);
function ob(e) {
  return e !== null;
}
tr(ob, "isNotNull");
var tE = /* @__PURE__ */ tr((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var x, w, v;
    const { placement: n, rects: r, middlewareData: o } = t, i = ((x = o.arrow) == null ? void 0 : x.centerOffset) !== 0, a = i ? 0 : e.arrowWidth, c = i ? 0 : e.arrowHeight, [l, u] = Uc(n), d = { start: "0%", center: "50%", end: "100%" }[u], h = (((w = o.arrow) == null ? void 0 : w.x) ?? 0) + a / 2, p = (((v = o.arrow) == null ? void 0 : v.y) ?? 0) + c / 2;
    let y = "", C = "";
    return l === "bottom" ? (y = i ? d : `${h}px`, C = `${-c}px`) : l === "top" ? (y = i ? d : `${h}px`, C = `${r.floating.height + c}px`) : l === "right" ? (y = `${-c}px`, C = i ? d : `${p}px`) : l === "left" && (y = `${r.floating.width + c}px`, C = i ? d : `${p}px`), { data: { x: y, y: C } };
  }
}), "transformOrigin");
function Uc(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
tr(Uc, "getSideAndAlignFromPlacement");
var nE = Object.defineProperty, lo = (e, t) => nE(e, "name", { value: t, configurable: !0 }), Bl = "rovingFocusGroup.onEntryFocus", rE = { bubbles: !1, cancelable: !0 }, Kc = "RovingFocusGroup", [Ad, sb, oE] = /* @__PURE__ */ Ii(Kc), [sE, ms] = /* @__PURE__ */ ct(
  Kc,
  [oE]
), qp = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, iE = {
  RTL: "rtl"
}, [aE, cE] = sE(Kc), bf = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ lo(function(t, n) {
    return /* @__PURE__ */ f.jsx(Ad.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ f.jsx(Ad.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ f.jsx(lE, { ...t, ref: n }) }) });
  }, "RovingFocusGroup")
), lE = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ lo(function(t, n) {
  const {
    __scopeRovingFocusGroup: r,
    orientation: o,
    loop: s = !1,
    dir: i,
    currentTabStopId: a,
    defaultCurrentTabStopId: c,
    onCurrentTabStopIdChange: l,
    onEntryFocus: u,
    preventScrollOnEntryFocus: d = !1,
    ...h
  } = t, p = m.useRef(null), y = xe(n, p), C = co(i), [x, w] = Nt({
    prop: a,
    defaultProp: c ?? null,
    onChange: l,
    caller: Kc
  }), [v, g] = m.useState(!1), S = It(u), b = sb(r), _ = m.useRef(!1), [k, M] = m.useState(0);
  return m.useEffect(() => {
    const O = p.current;
    if (O)
      return O.addEventListener(Bl, S), () => O.removeEventListener(Bl, S);
  }, [S]), /* @__PURE__ */ f.jsx(
    aE,
    {
      scope: r,
      orientation: o,
      dir: C,
      loop: s,
      currentTabStopId: x,
      onItemFocus: m.useCallback(
        (O) => w(O),
        [w]
      ),
      onItemShiftTab: m.useCallback(() => g(!0), []),
      onFocusableItemAdd: m.useCallback(
        () => M((O) => O + 1),
        []
      ),
      onFocusableItemRemove: m.useCallback(
        () => M((O) => O - 1),
        []
      ),
      children: /* @__PURE__ */ f.jsx(
        ue.div,
        {
          tabIndex: v || k === 0 ? -1 : 0,
          "data-orientation": o,
          ...h,
          ref: y,
          style: { outline: "none", ...t.style },
          onMouseDown: J(t.onMouseDown, () => {
            _.current = !0;
          }),
          onFocus: J(t.onFocus, (O) => {
            const R = !_.current;
            if (O.target === O.currentTarget && R && !v) {
              const I = new CustomEvent(Bl, rE);
              if (O.currentTarget.dispatchEvent(I), !I.defaultPrevented) {
                const N = b().filter((G) => G.focusable), T = N.find((G) => G.active), V = N.find((G) => G.id === x), D = [T, V, ...N].filter(
                  Boolean
                ).map((G) => G.ref.current);
                xf(D, d);
              }
            }
            _.current = !1;
          }),
          onBlur: J(t.onBlur, () => g(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), dE = "RovingFocusGroupItem", yf = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ lo(function(t, n) {
    const {
      __scopeRovingFocusGroup: r,
      focusable: o = !0,
      active: s = !1,
      tabStopId: i,
      children: a,
      ...c
    } = t, l = Ze(), u = i || l, d = cE(dE, r), h = d.currentTabStopId === u, p = sb(r), { onFocusableItemAdd: y, onFocusableItemRemove: C, currentTabStopId: x } = d, w = Wc();
    return Le(() => {
      if (!(!w || !o))
        return y(), () => C();
    }, [w, o, y, C]), m.useEffect(() => {
      if (!(w || !o))
        return y(), () => C();
    }, [w, o, y, C]), /* @__PURE__ */ f.jsx(
      Ad.ItemSlot,
      {
        scope: r,
        id: u,
        focusable: o,
        active: s,
        children: /* @__PURE__ */ f.jsx(
          ue.span,
          {
            tabIndex: h ? 0 : -1,
            "data-orientation": d.orientation,
            ...c,
            ref: n,
            onMouseDown: J(t.onMouseDown, (v) => {
              o ? d.onItemFocus(u) : v.preventDefault();
            }),
            onFocus: J(t.onFocus, () => d.onItemFocus(u)),
            onKeyDown: J(t.onKeyDown, (v) => {
              if (v.key === "Tab" && v.shiftKey) {
                d.onItemShiftTab();
                return;
              }
              if (v.target !== v.currentTarget) return;
              const g = ab(v, d.orientation, d.dir);
              if (g !== void 0) {
                if (v.metaKey || v.ctrlKey || v.altKey || v.shiftKey) return;
                v.preventDefault();
                let b = p().filter((_) => _.focusable).map((_) => _.ref.current);
                if (g === "last") b.reverse();
                else if (g === "prev" || g === "next") {
                  g === "prev" && b.reverse();
                  const _ = b.indexOf(v.currentTarget);
                  b = d.loop ? cb(b, _ + 1) : b.slice(_ + 1);
                }
                setTimeout(() => xf(b));
              }
            }),
            children: typeof a == "function" ? a({ isCurrentTabStop: h, hasTabStop: x != null }) : a
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), uE = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function ib(e, t) {
  return t !== iE.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
lo(ib, "getDirectionAwareKey");
function ab(e, t, n) {
  const r = ib(e.key, n);
  if (!(t === qp.Vertical && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === qp.Horizontal && ["ArrowUp", "ArrowDown"].includes(r)))
    return uE[r];
}
lo(ab, "getFocusIntent");
function xf(e, t = !1) {
  const n = document.activeElement;
  for (const r of e)
    if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
lo(xf, "focusFirst");
function cb(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
lo(cb, "wrapArray");
var fE = Object.defineProperty, Be = (e, t) => fE(e, "name", { value: t, configurable: !0 }), hE = ["Enter", " "], pE = ["ArrowDown", "PageUp", "Home"], lb = ["ArrowUp", "PageDown", "End"], mE = [...pE, ...lb], qc = "Menu", [Td, gE, vE] = /* @__PURE__ */ Ii(qc), [uo, db] = /* @__PURE__ */ ct(qc, [
  vE,
  Ar,
  ms
]), wf = Ar(), ub = ms(), [bE, Wi] = uo(qc), [yE, Cf] = uo(qc), xE = /* @__PURE__ */ Be((e) => {
  const { __scopeMenu: t, open: n = !1, children: r, dir: o, onOpenChange: s, modal: i = !0 } = e, a = wf(t), [c, l] = m.useState(null), u = m.useRef(!1), d = It(s), h = co(o);
  return m.useEffect(() => {
    const p = /* @__PURE__ */ Be(() => {
      u.current = !0, document.addEventListener("pointerdown", y, { capture: !0, once: !0 }), document.addEventListener("pointermove", y, { capture: !0, once: !0 });
    }, "handleKeyDown"), y = /* @__PURE__ */ Be(() => u.current = !1, "handlePointer");
    return document.addEventListener("keydown", p, { capture: !0 }), () => {
      document.removeEventListener("keydown", p, { capture: !0 }), document.removeEventListener("pointerdown", y, { capture: !0 }), document.removeEventListener("pointermove", y, { capture: !0 });
    };
  }, []), m.useEffect(() => {
    if (!n)
      return;
    const p = /* @__PURE__ */ Be(() => d(!1), "handleBlur");
    return window.addEventListener("blur", p), () => window.removeEventListener("blur", p);
  }, [n, d]), /* @__PURE__ */ f.jsx(Gc, { ...a, children: /* @__PURE__ */ f.jsx(
    bE,
    {
      scope: t,
      open: n,
      onOpenChange: d,
      content: c,
      onContentChange: l,
      children: /* @__PURE__ */ f.jsx(
        yE,
        {
          scope: t,
          onClose: m.useCallback(() => d(!1), [d]),
          isUsingKeyboardRef: u,
          dir: h,
          modal: i,
          children: r
        }
      )
    }
  ) });
}, "Menu"), wE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Be(function(t, n) {
    const { __scopeMenu: r, ...o } = t, s = wf(r);
    return /* @__PURE__ */ f.jsx(Fi, { ...s, ...o, ref: n });
  }, "MenuAnchor")
), fb = "MenuPortal", [CE, SE] = uo(fb, {
  forceMount: void 0
}), _E = /* @__PURE__ */ Be((e) => {
  const { __scopeMenu: t, forceMount: n, children: r, container: o } = e, s = Wi(fb, t);
  return /* @__PURE__ */ f.jsx(CE, { scope: t, forceMount: n, children: /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: r }) }) });
}, "MenuPortal"), Er = "MenuContent", [kE, hb] = uo(Er), EE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Be(function(t, n) {
    const r = SE(Er, t.__scopeMenu), { forceMount: o = r.forceMount, ...s } = t, i = Wi(Er, t.__scopeMenu), a = Cf(Er, t.__scopeMenu);
    return /* @__PURE__ */ f.jsx(Td.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ f.jsx(Gt, { present: o || i.open, children: /* @__PURE__ */ f.jsx(Td.Slot, { scope: t.__scopeMenu, children: a.modal ? /* @__PURE__ */ f.jsx(PE, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(ME, { ...s, ref: n }) }) }) });
  }, "MenuContent")
), PE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(t, n) {
    const r = Wi(Er, t.__scopeMenu), o = m.useRef(null), s = xe(n, o);
    return m.useEffect(() => {
      const i = o.current;
      if (i) {
        const a = i.ownerDocument;
        return fs(/* @__PURE__ */ new Set([i]), a.body);
      }
    }, []), /* @__PURE__ */ f.jsx(
      pb,
      {
        ...t,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        disableOutsideScroll: !0,
        onFocusOutside: J(
          t.onFocusOutside,
          (i) => i.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => r.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), ME = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Be(function(t, n) {
  const r = Wi(Er, t.__scopeMenu);
  return /* @__PURE__ */ f.jsx(
    pb,
    {
      ...t,
      ref: n,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => r.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), OE = /* @__PURE__ */ wn("MenuContent.ScrollLock"), pb = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(t, n) {
    const {
      __scopeMenu: r,
      loop: o = !1,
      trapFocus: s,
      onOpenAutoFocus: i,
      onCloseAutoFocus: a,
      disableOutsidePointerEvents: c,
      onEntryFocus: l,
      onEscapeKeyDown: u,
      onPointerDownOutside: d,
      onFocusOutside: h,
      onInteractOutside: p,
      onDismiss: y,
      disableOutsideScroll: C,
      ...x
    } = t, w = Wi(Er, r), v = Cf(Er, r), g = wf(r), S = ub(r), b = gE(r), [_, k] = m.useState(null), M = m.useRef(null), [O, R] = m.useState(null);
    Nc(O);
    const { nodes: I, registry: N } = Dc(), T = !!(s || C), V = xe(
      n,
      M,
      w.onContentChange,
      R
    ), L = m.useRef(0), D = m.useRef(""), G = m.useRef(0), z = m.useRef(null), B = m.useRef("right"), j = m.useRef(0), H = m.useMemo(
      () => C ? [M, ...I.map(($) => ({ current: $ }))] : [],
      [M, I, C]
    ), P = C ? ji : m.Fragment, F = C ? {
      as: OE,
      allowPinchZoom: !0,
      shards: H
    } : void 0, q = /* @__PURE__ */ Be(($) => {
      var ge, Ye;
      const U = D.current + $, le = b().filter((Re) => !Re.disabled), X = document.activeElement, K = (ge = le.find((Re) => Re.ref.current === X)) == null ? void 0 : ge.textValue, be = le.map((Re) => Re.textValue), ye = yb(be, U, K), ne = (Ye = le.find((Re) => Re.textValue === ye)) == null ? void 0 : Ye.ref.current;
      function de(Re) {
        D.current = Re, window.clearTimeout(L.current), Re !== "" && (L.current = window.setTimeout(() => de(""), 1e3));
      }
      Be(de, "updateSearch"), de(U), ne && setTimeout(() => ne.focus());
    }, "handleTypeaheadSearch");
    m.useEffect(() => () => window.clearTimeout(L.current), []), us();
    const W = m.useCallback(($) => {
      var X, K;
      let U = B.current;
      return $.type === "pointerleave" && $.clientX !== j.current && (U = $.clientX > j.current ? "right" : "left"), U === ((X = z.current) == null ? void 0 : X.side) && wb($, (K = z.current) == null ? void 0 : K.area);
    }, []);
    return /* @__PURE__ */ f.jsx(
      kE,
      {
        scope: r,
        searchRef: D,
        onItemEnter: m.useCallback(
          ($) => {
            (!w.open || W($)) && $.preventDefault();
          },
          [w.open, W]
        ),
        onItemLeave: m.useCallback(
          ($) => {
            var U;
            !w.open || W($) || ((U = M.current) == null || U.focus(), k(null));
          },
          [w.open, W]
        ),
        onTriggerLeave: m.useCallback(
          ($) => {
            W($) && $.preventDefault();
          },
          [W]
        ),
        pointerGraceTimerRef: G,
        onPointerGraceIntentChange: m.useCallback(($) => {
          z.current = $;
        }, []),
        children: /* @__PURE__ */ f.jsx(Rc, { registry: T ? N : null, children: /* @__PURE__ */ f.jsx(P, { ...F, children: /* @__PURE__ */ f.jsx(
          Oc,
          {
            asChild: !0,
            trapped: s,
            branches: I,
            onMountAutoFocus: J(i, ($) => {
              var U;
              $.preventDefault(), (U = M.current) == null || U.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: a,
            children: /* @__PURE__ */ f.jsx(
              ls,
              {
                asChild: !0,
                disableOutsidePointerEvents: c,
                onEscapeKeyDown: u,
                onPointerDownOutside: d,
                onFocusOutside: h,
                onInteractOutside: p,
                onDismiss: y,
                children: /* @__PURE__ */ f.jsx(
                  bf,
                  {
                    asChild: !0,
                    ...S,
                    dir: v.dir,
                    orientation: "vertical",
                    loop: o,
                    currentTabStopId: _,
                    onCurrentTabStopIdChange: k,
                    onEntryFocus: J(l, ($) => {
                      v.isUsingKeyboardRef.current || $.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ f.jsx(
                      Yc,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": mb(w.open),
                        "data-radix-menu-content": "",
                        dir: v.dir,
                        ...g,
                        ...x,
                        ref: V,
                        style: { outline: "none", ...x.style },
                        onKeyDown: J(x.onKeyDown, ($) => {
                          const le = $.target.closest("[data-radix-menu-content]") === $.currentTarget, X = $.ctrlKey || $.altKey || $.metaKey, K = $.key.length === 1;
                          le && ($.key === "Tab" && $.preventDefault(), !X && K && q($.key));
                          const be = M.current;
                          if ($.target !== be || !mE.includes($.key)) return;
                          $.preventDefault();
                          const ne = b().filter((de) => !de.disabled).map((de) => de.ref.current);
                          lb.includes($.key) && ne.reverse(), vb(ne);
                        }),
                        onBlur: J(t.onBlur, ($) => {
                          $.currentTarget.contains($.target) || (window.clearTimeout(L.current), D.current = "");
                        }),
                        onPointerMove: J(
                          t.onPointerMove,
                          rc(($) => {
                            const U = $.target, le = j.current !== $.clientX;
                            if ($.currentTarget.contains(U) && le) {
                              const X = $.clientX > j.current ? "right" : "left";
                              B.current = X, j.current = $.clientX;
                            }
                          })
                        )
                      }
                    )
                  }
                )
              }
            )
          }
        ) }) })
      }
    );
  }, "MenuContentImpl")
), RE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Be(function(t, n) {
    const { __scopeMenu: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n });
  }, "MenuLabel")
), jd = "MenuItem", Xp = "menu.itemSelect", DE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(t, n) {
    const { disabled: r = !1, onSelect: o, ...s } = t, i = m.useRef(null), a = Cf(jd, t.__scopeMenu), c = hb(jd, t.__scopeMenu), l = xe(n, i), u = m.useRef(!1), d = /* @__PURE__ */ Be(() => {
      const h = i.current;
      if (!r && h) {
        const p = new CustomEvent(Xp, { bubbles: !0, cancelable: !0 });
        h.addEventListener(Xp, (y) => o == null ? void 0 : o(y), { once: !0 }), kc(h, p), p.defaultPrevented ? u.current = !1 : a.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ f.jsx(
      NE,
      {
        ...s,
        ref: l,
        disabled: r,
        onClick: J(t.onClick, d),
        onPointerDown: (h) => {
          var p;
          (p = t.onPointerDown) == null || p.call(t, h), u.current = !0;
        },
        onPointerUp: J(t.onPointerUp, (h) => {
          var p;
          u.current || (p = h.currentTarget) == null || p.click();
        }),
        onKeyDown: J(t.onKeyDown, (h) => {
          r || h.target !== h.currentTarget || c.searchRef.current !== "" && h.key === " " || hE.includes(h.key) && (h.currentTarget.click(), h.preventDefault());
        })
      }
    );
  }, "MenuItem")
), NE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Be(function(t, n) {
    const { __scopeMenu: r, disabled: o = !1, textValue: s, ...i } = t, a = hb(jd, r), c = ub(r), l = m.useRef(null), u = xe(n, l), [d, h] = m.useState(!1), [p, y] = m.useState("");
    return m.useEffect(() => {
      const C = l.current;
      C && y((C.textContent ?? "").trim());
    }, [i.children]), /* @__PURE__ */ f.jsx(
      Td.ItemSlot,
      {
        scope: r,
        disabled: o,
        textValue: s ?? p,
        children: /* @__PURE__ */ f.jsx(yf, { asChild: !0, ...c, focusable: !o, children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            role: "menuitem",
            "data-highlighted": d ? "" : void 0,
            "aria-disabled": o || void 0,
            "data-disabled": o ? "" : void 0,
            ...i,
            ref: u,
            onPointerMove: J(
              t.onPointerMove,
              rc((C) => {
                o ? a.onItemLeave(C) : (a.onItemEnter(C), C.defaultPrevented || C.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: J(
              t.onPointerLeave,
              rc((C) => a.onItemLeave(C))
            ),
            onFocus: J(t.onFocus, () => h(!0)),
            onBlur: J(t.onBlur, () => h(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), IE = "MenuRadioGroup", [z7, B7] = uo(
  IE,
  { value: void 0, onValueChange: /* @__PURE__ */ Be(() => {
  }, "onValueChange") }
), AE = "MenuItemIndicator", [H7, G7] = uo(
  AE,
  { checked: !1 }
), TE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Be(function(t, n) {
    const { __scopeMenu: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(
      ue.div,
      {
        role: "separator",
        "aria-orientation": "horizontal",
        ...o,
        ref: n
      }
    );
  }, "MenuSeparator")
), jE = "MenuSub", [Y7, U7] = uo(jE);
function mb(e) {
  return e ? "open" : "closed";
}
Be(mb, "getOpenState");
function gb(e) {
  return e === "indeterminate";
}
Be(gb, "isIndeterminate");
function $E(e) {
  return gb(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
Be($E, "getCheckedState");
function vb(e) {
  const t = document.activeElement;
  for (const n of e)
    if (n === t || (n.focus(), document.activeElement !== t)) return;
}
Be(vb, "focusFirst");
function bb(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
Be(bb, "wrapArray");
function yb(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((l) => l === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let i = bb(e, Math.max(s, 0));
  o.length === 1 && (i = i.filter((l) => l !== n));
  const c = i.find(
    (l) => l.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
Be(yb, "getNextMatch");
function xb(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let s = 0, i = t.length - 1; s < t.length; i = s++) {
    const a = t[s], c = t[i], l = a.x, u = a.y, d = c.x, h = c.y;
    u > r != h > r && n < (d - l) * (r - u) / (h - u) + l && (o = !o);
  }
  return o;
}
Be(xb, "isPointInPolygon");
function wb(e, t) {
  if (!t) return !1;
  const n = { x: e.clientX, y: e.clientY };
  return xb(n, t);
}
Be(wb, "isPointerInGraceArea");
function rc(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
Be(rc, "whenMouse");
var FE = Object.defineProperty, fo = (e, t) => FE(e, "name", { value: t, configurable: !0 }), Sf = "DropdownMenu", [WE, K7] = /* @__PURE__ */ ct(
  Sf,
  [db]
), ho = db(), [LE, Cb] = WE(Sf), VE = /* @__PURE__ */ fo((e) => {
  const {
    __scopeDropdownMenu: t,
    children: n,
    dir: r,
    open: o,
    defaultOpen: s,
    onOpenChange: i,
    modal: a = !0
  } = e, c = ho(t), l = m.useRef(null), [u, d] = Nt({
    prop: o,
    defaultProp: s ?? !1,
    onChange: i,
    caller: Sf
  });
  return /* @__PURE__ */ f.jsx(
    LE,
    {
      scope: t,
      triggerId: Ze(),
      triggerRef: l,
      contentId: Ze(),
      open: u,
      onOpenChange: d,
      onOpenToggle: m.useCallback(() => d((h) => !h), [d]),
      modal: a,
      children: /* @__PURE__ */ f.jsx(xE, { ...c, open: u, onOpenChange: d, dir: r, modal: a, children: n })
    }
  );
}, "DropdownMenu"), zE = "DropdownMenuTrigger", BE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ fo(function(t, n) {
    const { __scopeDropdownMenu: r, disabled: o = !1, ...s } = t, i = Cb(zE, r), a = ho(r), c = xe(n, i.triggerRef);
    return /* @__PURE__ */ f.jsx(wE, { asChild: !0, ...a, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        id: i.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": i.open,
        "aria-controls": i.open ? i.contentId : void 0,
        "data-state": i.open ? "open" : "closed",
        "data-disabled": o ? "" : void 0,
        disabled: o,
        ...s,
        ref: c,
        onPointerDown: J(t.onPointerDown, (l) => {
          !o && l.button === 0 && l.ctrlKey === !1 && (i.onOpenToggle(), i.open || l.preventDefault());
        }),
        onKeyDown: J(t.onKeyDown, (l) => {
          o || (["Enter", " "].includes(l.key) && i.onOpenToggle(), l.key === "ArrowDown" && i.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(l.key) && l.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), HE = /* @__PURE__ */ fo((e) => {
  const { __scopeDropdownMenu: t, ...n } = e, r = ho(t);
  return /* @__PURE__ */ f.jsx(_E, { ...r, ...n });
}, "DropdownMenuPortal"), GE = "DropdownMenuContent", YE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ fo(function(t, n) {
    const { __scopeDropdownMenu: r, ...o } = t, s = Cb(GE, r), i = ho(r), a = m.useRef(!1);
    return /* @__PURE__ */ f.jsx(
      EE,
      {
        id: s.contentId,
        "aria-labelledby": s.triggerId,
        ...i,
        ...o,
        ref: n,
        onCloseAutoFocus: J(t.onCloseAutoFocus, (c) => {
          var l;
          a.current || (l = s.triggerRef.current) == null || l.focus(), a.current = !1, c.preventDefault();
        }),
        onInteractOutside: J(t.onInteractOutside, (c) => {
          const l = c.detail.originalEvent, u = l.button === 0 && l.ctrlKey === !0, d = l.button === 2 || u;
          (!s.modal || d) && (a.current = !0);
        }),
        style: {
          ...t.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }, "DropdownMenuContent")
), UE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ fo(function(t, n) {
    const { __scopeDropdownMenu: r, ...o } = t, s = ho(r);
    return /* @__PURE__ */ f.jsx(RE, { ...s, ...o, ref: n });
  }, "DropdownMenuLabel")
), Zp = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ fo(function(t, n) {
    const { __scopeDropdownMenu: r, ...o } = t, s = ho(r);
    return /* @__PURE__ */ f.jsx(DE, { ...s, ...o, ref: n });
  }, "DropdownMenuItem")
), KE = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ fo(function(t, n) {
  const { __scopeDropdownMenu: r, ...o } = t, s = ho(r);
  return /* @__PURE__ */ f.jsx(TE, { ...s, ...o, ref: n });
}, "DropdownMenuSeparator")), qE = Object.defineProperty, Sb = (e, t) => qE(e, "name", { value: t, configurable: !0 });
function XE(e, t) {
  return e.width === t.width && e.height === t.height && e.top === t.top && e.right === t.right && e.bottom === t.bottom && e.left === t.left;
}
Sb(XE, "rectEquals");
function $d(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
Sb($d, "clamp");
var ZE = Object.defineProperty, Bn = (e, t) => ZE(e, "name", { value: t, configurable: !0 }), _f = "Popover", [_b, q7] = /* @__PURE__ */ ct(_f, [
  Ar
]), Xc = Ar(), [QE, po] = _b(_f), kb = /* @__PURE__ */ Bn((e) => {
  const {
    __scopePopover: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    modal: i = !1
  } = e, a = Xc(t), c = m.useRef(null), [l, u] = m.useState(!1), [d, h] = m.useState(0), [p, y] = m.useState(0), [C, x] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: s,
    caller: _f
  });
  return /* @__PURE__ */ f.jsx(Gc, { ...a, children: /* @__PURE__ */ f.jsx(
    QE,
    {
      scope: t,
      contentId: Ze(),
      titleId: Ze(),
      descriptionId: Ze(),
      titlePresent: d > 0,
      descriptionPresent: p > 0,
      setTitleCount: h,
      setDescriptionCount: y,
      triggerRef: c,
      open: C,
      onOpenChange: x,
      onOpenToggle: m.useCallback(() => x((w) => !w), [x]),
      hasCustomAnchor: l,
      onCustomAnchorAdd: m.useCallback(() => u(!0), []),
      onCustomAnchorRemove: m.useCallback(() => u(!1), []),
      modal: i,
      children: n
    }
  ) });
}, "Popover"), JE = "PopoverAnchor", eP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Bn(function(t, n) {
    const { __scopePopover: r, ...o } = t, s = po(JE, r), i = Xc(r), { onCustomAnchorAdd: a, onCustomAnchorRemove: c } = s;
    return m.useEffect(() => (a(), () => c()), [a, c]), /* @__PURE__ */ f.jsx(Fi, { ...i, ...o, ref: n });
  }, "PopoverAnchor")
), tP = "PopoverTrigger", Eb = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Bn(function(t, n) {
    const { __scopePopover: r, ...o } = t, s = po(tP, r), i = Xc(r), a = xe(n, s.triggerRef), c = /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.open ? s.contentId : void 0,
        "data-state": Ef(s.open),
        ...o,
        ref: a,
        onClick: J(t.onClick, s.onOpenToggle)
      }
    );
    return s.hasCustomAnchor ? c : /* @__PURE__ */ f.jsx(Fi, { asChild: !0, ...i, children: c });
  }, "PopoverTrigger")
), Pb = "PopoverPortal", [nP, rP] = _b(Pb, {
  forceMount: void 0
}), Mb = /* @__PURE__ */ Bn((e) => {
  const { __scopePopover: t, forceMount: n, children: r, container: o } = e, s = po(Pb, t);
  return /* @__PURE__ */ f.jsx(nP, { scope: t, forceMount: n, children: /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: r }) }) });
}, "PopoverPortal"), gi = "PopoverContent", kf = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const r = rP(gi, t.__scopePopover), { forceMount: o = r.forceMount, ...s } = t, i = po(gi, t.__scopePopover);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || i.open, children: i.modal ? /* @__PURE__ */ f.jsx(sP, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(iP, { ...s, ref: n }) });
  }, "PopoverContent")
), oP = /* @__PURE__ */ wn("PopoverContent.RemoveScroll"), sP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const r = po(gi, t.__scopePopover), o = m.useRef(null), s = xe(n, o), i = m.useRef(!1), { nodes: a, registry: c } = Dc();
    return m.useEffect(() => {
      const l = o.current;
      if (l) {
        const u = l.ownerDocument;
        return fs(/* @__PURE__ */ new Set([l]), u.body);
      }
    }, []), /* @__PURE__ */ f.jsx(
      ji,
      {
        as: oP,
        allowPinchZoom: !0,
        shards: m.useMemo(
          () => [o, ...a.map((l) => ({ current: l }))],
          [o, a]
        ),
        children: /* @__PURE__ */ f.jsx(
          Ob,
          {
            ...t,
            ref: s,
            branchNodes: a,
            branchRegistry: c,
            trapFocus: r.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: J(t.onCloseAutoFocus, (l) => {
              var u;
              l.preventDefault(), i.current || (u = r.triggerRef.current) == null || u.focus();
            }),
            onPointerDownOutside: J(
              t.onPointerDownOutside,
              (l) => {
                const u = l.detail.originalEvent, d = u.button === 0 && u.ctrlKey === !0, h = u.button === 2 || d;
                i.current = h;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: J(
              t.onFocusOutside,
              (l) => l.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), iP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const r = po(gi, t.__scopePopover), o = m.useRef(!1), s = m.useRef(!1);
    return /* @__PURE__ */ f.jsx(
      Ob,
      {
        ...t,
        ref: n,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (i) => {
          var a, c;
          (a = t.onCloseAutoFocus) == null || a.call(t, i), i.defaultPrevented || (o.current || (c = r.triggerRef.current) == null || c.focus(), i.preventDefault()), o.current = !1, s.current = !1;
        },
        onInteractOutside: (i) => {
          var l, u;
          (l = t.onInteractOutside) == null || l.call(t, i), i.defaultPrevented || (o.current = !0, i.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const a = i.target;
          ((u = r.triggerRef.current) == null ? void 0 : u.contains(a)) && i.preventDefault(), i.detail.originalEvent.type === "focusin" && s.current && i.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), Ob = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const {
      __scopePopover: r,
      trapFocus: o,
      onOpenAutoFocus: s,
      onCloseAutoFocus: i,
      disableOutsidePointerEvents: a,
      onEscapeKeyDown: c,
      onPointerDownOutside: l,
      onFocusOutside: u,
      onInteractOutside: d,
      "aria-describedby": h,
      branchNodes: p,
      branchRegistry: y,
      ...C
    } = t, x = po(gi, r), w = Xc(r), [v, g] = m.useState(null), S = xe(n, g);
    return Nc(v), us(), /* @__PURE__ */ f.jsx(Rc, { registry: y, children: /* @__PURE__ */ f.jsx(
      Oc,
      {
        asChild: !0,
        loop: !0,
        trapped: o,
        branches: p,
        onMountAutoFocus: s,
        onUnmountAutoFocus: i,
        children: /* @__PURE__ */ f.jsx(
          ls,
          {
            asChild: !0,
            disableOutsidePointerEvents: a,
            onInteractOutside: d,
            onEscapeKeyDown: c,
            onPointerDownOutside: l,
            onFocusOutside: u,
            onDismiss: () => x.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ f.jsx(
              Yc,
              {
                "data-state": Ef(x.open),
                role: "dialog",
                id: x.contentId,
                "aria-labelledby": x.titlePresent ? x.titleId : void 0,
                "aria-describedby": x.descriptionPresent ? Rb(h, x.descriptionId) : h,
                ...w,
                ...C,
                ref: S,
                style: {
                  ...C.style,
                  "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
                  "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
                  "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
                  "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
                  "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
                }
              }
            )
          }
        )
      }
    ) });
  }, "PopoverContentImpl")
);
function Ef(e) {
  return e ? "open" : "closed";
}
Bn(Ef, "getState");
function Rb(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Bn(Rb, "concatAriaDescribedby");
var aP = Object.defineProperty, dr = (e, t) => aP(e, "name", { value: t, configurable: !0 }), Db = "Progress", Pf = 100, [cP, X7] = /* @__PURE__ */ ct(Db), [lP, dP] = cP(Db), uP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ dr(function(t, n) {
    const {
      __scopeProgress: r,
      value: o = null,
      max: s,
      getValueLabel: i = Nb,
      ...a
    } = t;
    (s || s === 0) && !Fd(s) && console.error(Ib(`${s}`, "Progress"));
    const c = Fd(s) ? s : Pf;
    o !== null && !Wd(o, c) && console.error(Ab(`${o}`, "Progress"));
    const l = Wd(o, c) ? o : null, u = vi(l) ? i(l, c) : void 0;
    return /* @__PURE__ */ f.jsx(lP, { scope: r, value: l, max: c, children: /* @__PURE__ */ f.jsx(
      ue.div,
      {
        "aria-valuemax": c,
        "aria-valuemin": 0,
        "aria-valuenow": vi(l) ? l : void 0,
        "aria-valuetext": u,
        role: "progressbar",
        "data-state": Mf(l, c),
        "data-value": l ?? void 0,
        "data-max": c,
        ...a,
        ref: n
      }
    ) });
  }, "Progress")
), fP = "ProgressIndicator", hP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ dr(function(t, n) {
    const { __scopeProgress: r, ...o } = t, s = dP(fP, r);
    return /* @__PURE__ */ f.jsx(
      ue.div,
      {
        "data-state": Mf(s.value, s.max),
        "data-value": s.value ?? void 0,
        "data-max": s.max,
        ...o,
        ref: n
      }
    );
  }, "ProgressIndicator")
);
function Nb(e, t) {
  return `${Math.round(e / t * 100)}%`;
}
dr(Nb, "defaultGetValueLabel");
function Mf(e, t) {
  return e == null ? "indeterminate" : e === t ? "complete" : "loading";
}
dr(Mf, "getProgressState");
function vi(e) {
  return typeof e == "number";
}
dr(vi, "isNumber");
function Fd(e) {
  return vi(e) && !isNaN(e) && e > 0;
}
dr(Fd, "isValidMaxNumber");
function Wd(e, t) {
  return vi(e) && !isNaN(e) && e <= t && e >= 0;
}
dr(Wd, "isValidValueNumber");
function Ib(e, t) {
  return `Invalid prop \`max\` of value \`${e}\` supplied to \`${t}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Pf}\`.`;
}
dr(Ib, "getInvalidMaxError");
function Ab(e, t) {
  return `Invalid prop \`value\` of value \`${e}\` supplied to \`${t}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Pf} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
dr(Ab, "getInvalidValueError");
var pP = Object.defineProperty, Dt = (e, t) => pP(e, "name", { value: t, configurable: !0 }), Tb = "Radio", [mP, jb] = /* @__PURE__ */ ct(Tb), [gP, Zc] = mP(Tb);
function $b(e) {
  const {
    __scopeRadio: t,
    checked: n = !1,
    children: r,
    disabled: o,
    form: s,
    name: i,
    onCheck: a,
    required: c,
    value: l = "on",
    // @ts-expect-error
    internal_do_not_use_render: u
  } = e, [d, h] = m.useState(null), [p, y] = m.useState(null), [C, x] = m.useState(null), w = Wc(), v = d ? !!s || !!d.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !w
  ), g = {
    checked: n,
    disabled: o,
    required: c,
    name: i,
    form: s,
    value: l,
    control: d,
    setControl: h,
    userClick: C,
    onUserClick: x,
    isFormControl: v,
    bubbleInput: p,
    setBubbleInput: y,
    onCheck: /* @__PURE__ */ Dt(() => a == null ? void 0 : a(), "onCheck")
  };
  return /* @__PURE__ */ f.jsx(gP, { scope: t, ...g, children: Fb(u) ? u(g) : r });
}
Dt($b, "RadioProvider");
var vP = "RadioTrigger", bP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function({ __scopeRadio: t, onClick: n, ...r }, o) {
    const {
      checked: s,
      disabled: i,
      value: a,
      setControl: c,
      onCheck: l,
      onUserClick: u,
      isFormControl: d,
      bubbleInput: h
    } = Zc(vP, t), p = xe(o, c);
    return /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "radio",
        "aria-checked": s,
        "data-state": Of(s),
        "data-disabled": i ? "" : void 0,
        disabled: i,
        value: a,
        ...r,
        ref: p,
        onClick: J(n, (y) => {
          const C = y.isPropagationStopped();
          s || (u({ hasConsumerStoppedPropagation: C }), l()), h && d && (C || y.stopPropagation());
        })
      }
    );
  }, "RadioTrigger")
), yP = "RadioIndicator", xP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function(t, n) {
    const { __scopeRadio: r, forceMount: o, ...s } = t, i = Zc(yP, r);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || i.checked, children: /* @__PURE__ */ f.jsx(
      ue.span,
      {
        "data-state": Of(i.checked),
        "data-disabled": i.disabled ? "" : void 0,
        ...s,
        ref: n
      }
    ) });
  }, "RadioIndicator")
), wP = "RadioBubbleInput", CP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function({ __scopeRadio: t, onClick: n, ...r }, o) {
    const {
      control: s,
      checked: i,
      required: a,
      disabled: c,
      name: l,
      value: u,
      form: d,
      bubbleInput: h,
      setBubbleInput: p,
      userClick: y
    } = Zc(wP, t), C = xe(o, p), x = $i(s), w = m.useRef(!1), v = m.useRef(i), g = m.useRef(y), S = m.useRef(null);
    m.useEffect(() => {
      const _ = h;
      if (!_) return;
      const k = window.HTMLInputElement.prototype, O = Object.getOwnPropertyDescriptor(
        k,
        "checked"
      ).set;
      if (!O) return;
      const R = v.current !== i;
      v.current = i;
      const I = y !== null && y !== g.current;
      if (g.current = y, I)
        S.current = R ? null : y, R && O.call(_, i), _.dispatchEvent(
          new Event("click", { bubbles: !y.hasConsumerStoppedPropagation })
        );
      else if (R) {
        const N = S.current;
        S.current = null;
        const T = i && N !== null;
        w.current = !0, O.call(_, i), _.dispatchEvent(
          new Event("click", {
            bubbles: !(T && N.hasConsumerStoppedPropagation)
          })
        ), w.current = !1;
      }
    }, [h, i, y]);
    const b = m.useRef(i);
    return /* @__PURE__ */ f.jsx(
      ue.input,
      {
        type: "radio",
        "aria-hidden": !0,
        defaultChecked: b.current,
        required: a,
        disabled: c,
        name: l,
        value: u,
        form: d,
        ...r,
        tabIndex: -1,
        ref: C,
        onClick: J(n, (_) => {
          w.current && _.stopPropagation();
        }),
        style: {
          ...r.style,
          ...x,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }, "RadioBubbleInput")
);
function Fb(e) {
  return typeof e == "function";
}
Dt(Fb, "isFunction");
function Of(e) {
  return e ? "checked" : "unchecked";
}
Dt(Of, "getState");
var SP = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], Rf = "RadioGroup", [_P, Z7] = /* @__PURE__ */ ct(Rf, [
  ms,
  jb
]), Wb = ms(), Qc = jb(), [kP, EP] = _P(Rf), PP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function(t, n) {
    const {
      __scopeRadioGroup: r,
      name: o,
      form: s,
      defaultValue: i,
      value: a,
      required: c = !1,
      disabled: l = !1,
      orientation: u,
      dir: d,
      loop: h = !0,
      onValueChange: p,
      ...y
    } = t, C = Wb(r), x = co(d), [w, v] = Nt({
      prop: a,
      defaultProp: i ?? null,
      onChange: p,
      caller: Rf
    }), [g, S] = m.useState(null), b = xe(n, S), _ = m.useRef(w);
    return m.useEffect(() => {
      const k = s ? g == null ? void 0 : g.ownerDocument.getElementById(s) : g == null ? void 0 : g.closest("form");
      if (k instanceof HTMLFormElement) {
        const M = /* @__PURE__ */ Dt(() => v(_.current), "reset");
        return k.addEventListener("reset", M), () => k.removeEventListener("reset", M);
      }
    }, [g, s, v]), /* @__PURE__ */ f.jsx(
      kP,
      {
        scope: r,
        name: o,
        form: s,
        required: c,
        disabled: l,
        value: w,
        onValueChange: v,
        children: /* @__PURE__ */ f.jsx(
          bf,
          {
            asChild: !0,
            ...C,
            orientation: u,
            dir: x,
            loop: h,
            children: /* @__PURE__ */ f.jsx(
              ue.div,
              {
                role: "radiogroup",
                "aria-required": c,
                "aria-orientation": u,
                "aria-disabled": l || void 0,
                "data-disabled": l ? "" : void 0,
                dir: x,
                ...y,
                ref: b
              }
            )
          }
        )
      }
    );
  }, "RadioGroup")
), MP = "RadioGroupItemProvider", OP = "RadioGroupItemTrigger";
function Lb(e) {
  const {
    __scopeRadioGroup: t,
    value: n,
    disabled: r,
    children: o,
    // @ts-expect-error
    internal_do_not_use_render: s
  } = e, i = EP(MP, t), a = Qc(t), c = i.disabled || r;
  return /* @__PURE__ */ f.jsx(
    $b,
    {
      ...a,
      checked: i.value === n,
      disabled: c,
      required: i.required,
      name: i.name,
      form: i.form,
      value: n,
      onCheck: () => i.onValueChange(n),
      internal_do_not_use_render: s,
      children: o
    }
  );
}
Dt(Lb, "RadioGroupItemProvider");
var RP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Dt(function(t, n) {
  const { __scopeRadioGroup: r, ...o } = t, s = Wb(r), i = Qc(r), { checked: a, disabled: c } = Zc(OP, i.__scopeRadio), l = m.useRef(null), u = xe(n, l), d = m.useRef(!1);
  return m.useEffect(() => {
    const h = /* @__PURE__ */ Dt((y) => {
      SP.includes(y.key) && (d.current = !0);
    }, "handleKeyDown"), p = /* @__PURE__ */ Dt(() => d.current = !1, "handleKeyUp");
    return document.addEventListener("keydown", h), document.addEventListener("keyup", p), () => {
      document.removeEventListener("keydown", h), document.removeEventListener("keyup", p);
    };
  }, []), /* @__PURE__ */ f.jsx(
    yf,
    {
      asChild: !0,
      ...s,
      focusable: !c,
      active: a,
      children: /* @__PURE__ */ f.jsx(
        bP,
        {
          ...i,
          ...o,
          ref: u,
          onKeyDown: J(o.onKeyDown, (h) => {
            h.key === "Enter" && h.preventDefault();
          }),
          onFocus: J(o.onFocus, () => {
            var h;
            d.current && ((h = l.current) == null || h.click());
          })
        }
      )
    }
  );
}, "RadioGroupItemTrigger")), DP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function(t, n) {
    const { __scopeRadioGroup: r, value: o, disabled: s, ...i } = t;
    return /* @__PURE__ */ f.jsx(
      Lb,
      {
        __scopeRadioGroup: r,
        value: o,
        disabled: s,
        internal_do_not_use_render: ({ isFormControl: a }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            RP,
            {
              ...i,
              ref: n,
              __scopeRadioGroup: r
            }
          ),
          a && /* @__PURE__ */ f.jsx(
            NP,
            {
              __scopeRadioGroup: r
            }
          )
        ] })
      }
    );
  }, "RadioGroupItem")
), NP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Dt(function(t, n) {
  const { __scopeRadioGroup: r, ...o } = t, s = Qc(r);
  return /* @__PURE__ */ f.jsx(CP, { ...s, ...o, ref: n });
}, "RadioGroupItemBubbleInput")), IP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Dt(function(t, n) {
    const { __scopeRadioGroup: r, ...o } = t, s = Qc(r);
    return /* @__PURE__ */ f.jsx(xP, { ...s, ...o, ref: n });
  }, "RadioGroupIndicator")
), AP = Object.defineProperty, Ee = (e, t) => AP(e, "name", { value: t, configurable: !0 }), Ld = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, TP = {
  RTL: "rtl"
}, jP = [" ", "Enter", "ArrowUp", "ArrowDown"], $P = [" ", "Enter"], Qo = "Select", [Jc, el, FP] = /* @__PURE__ */ Ii(Qo), [mo, Q7] = /* @__PURE__ */ ct(Qo, [
  FP,
  Ar
]), tl = Ar(), [WP, Tr] = mo(Qo), [LP, VP] = mo(Qo);
function Vb(e) {
  const {
    __scopeSelect: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    value: i,
    defaultValue: a,
    onValueChange: c,
    dir: l,
    name: u,
    autoComplete: d,
    disabled: h,
    required: p,
    form: y,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: C
  } = e, x = tl(t), [w, v] = m.useState(null), [g, S] = m.useState(null), [b, _] = m.useState(!1), k = co(l), [M, O] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: s,
    caller: Qo
  }), [R, I] = Nt({
    prop: i,
    defaultProp: a,
    onChange: c,
    caller: Qo
  }), N = m.useRef(null), T = m.useRef(!1), [V, L] = m.useState(null), D = /* @__PURE__ */ Ee(($) => {
    L({
      value: $,
      hasConsumerStoppedPropagation: T.current
    }), I($);
  }, "handleUserSelect"), G = m.useRef(R);
  m.useEffect(() => {
    const $ = y ? w == null ? void 0 : w.ownerDocument.getElementById(y) : w == null ? void 0 : w.form;
    if ($ instanceof HTMLFormElement) {
      const U = /* @__PURE__ */ Ee(() => I(G.current), "reset");
      return $.addEventListener("reset", U), () => $.removeEventListener("reset", U);
    }
  }, [y, w, I]);
  const z = w ? !!y || !!w.closest("form") : !0, [B, j] = m.useState(/* @__PURE__ */ new Set()), H = Ze(), P = Array.from(B).map(($) => $.props.value).join(";"), F = m.useCallback(($) => {
    j((U) => new Set(U).add($));
  }, []), q = m.useCallback(($) => {
    j((U) => {
      const le = new Set(U);
      return le.delete($), le;
    });
  }, []), W = {
    required: p,
    trigger: w,
    onTriggerChange: v,
    valueNode: g,
    onValueNodeChange: S,
    valueNodeHasChildren: b,
    onValueNodeHasChildrenChange: _,
    contentId: H,
    value: R,
    onValueChange: I,
    hasConsumerStoppedPropagationRef: T,
    userSelection: V,
    onUserSelect: D,
    open: M,
    onOpenChange: O,
    dir: k,
    triggerPointerDownPosRef: N,
    disabled: h,
    name: u,
    autoComplete: d,
    form: y,
    nativeOptions: B,
    nativeSelectKey: P,
    isFormControl: z
  };
  return /* @__PURE__ */ f.jsx(Gc, { ...x, children: /* @__PURE__ */ f.jsx(WP, { scope: t, ...W, children: /* @__PURE__ */ f.jsx(Jc.Provider, { scope: t, children: /* @__PURE__ */ f.jsx(
    LP,
    {
      scope: t,
      onNativeOptionAdd: F,
      onNativeOptionRemove: q,
      children: Gb(C) ? C(W) : n
    }
  ) }) }) });
}
Ee(Vb, "SelectProvider");
var zP = /* @__PURE__ */ Ee((e) => {
  const { __scopeSelect: t, children: n, ...r } = e;
  return /* @__PURE__ */ f.jsx(
    Vb,
    {
      __scopeSelect: t,
      ...r,
      internal_do_not_use_render: ({ isFormControl: o }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        n,
        o ? /* @__PURE__ */ f.jsx(
          CM,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), BP = "SelectTrigger", HP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, disabled: o = !1, ...s } = t, i = tl(r), a = Tr(BP, r), c = a.disabled || o, l = xe(n, a.onTriggerChange), u = el(r), d = m.useRef("touch"), [h, p, y] = Nf((x) => {
      const w = u().filter((S) => !S.disabled), v = w.find((S) => S.value === a.value), g = If(w, x, v);
      g !== void 0 && a.onUserSelect(g.value);
    }), C = /* @__PURE__ */ Ee((x) => {
      c || (a.onOpenChange(!0), y()), x && (a.triggerPointerDownPosRef.current = {
        x: Math.round(x.pageX),
        y: Math.round(x.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ f.jsx(Fi, { asChild: !0, ...i, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": a.open ? a.contentId : void 0,
        "aria-expanded": a.open,
        "aria-required": a.required,
        "aria-autocomplete": "none",
        dir: a.dir,
        "data-state": a.open ? "open" : "closed",
        disabled: c,
        "data-disabled": c ? "" : void 0,
        "data-placeholder": Li(a.value) ? "" : void 0,
        ...s,
        ref: l,
        onClick: J(s.onClick, (x) => {
          x.currentTarget.focus(), d.current !== "mouse" && C(x);
        }),
        onPointerDown: J(s.onPointerDown, (x) => {
          d.current = x.pointerType;
          const w = x.target;
          w.hasPointerCapture(x.pointerId) && w.releasePointerCapture(x.pointerId), x.button === 0 && x.ctrlKey === !1 && x.pointerType === "mouse" && (C(x), x.preventDefault());
        }),
        onKeyDown: J(s.onKeyDown, (x) => {
          const w = h.current !== "";
          !(x.ctrlKey || x.altKey || x.metaKey) && x.key.length === 1 && (a.hasConsumerStoppedPropagationRef.current = x.isPropagationStopped(), p(x.key)), !(w && x.key === " ") && jP.includes(x.key) && (C(), x.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), GP = "SelectValue", YP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, className: o, style: s, children: i, placeholder: a = "", ...c } = t, l = Tr(GP, r), { onValueNodeHasChildrenChange: u } = l, d = i !== void 0, h = xe(n, l.onValueNodeChange);
    Le(() => {
      u(d);
    }, [u, d]);
    const p = Li(l.value);
    return /* @__PURE__ */ f.jsx(
      ue.span,
      {
        ...c,
        asChild: p ? !1 : c.asChild,
        ref: h,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ f.jsx(m.Fragment, { children: p ? a : i }, p ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), UP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, children: o, ...s } = t;
    return /* @__PURE__ */ f.jsx(ue.span, { "aria-hidden": !0, ...s, ref: n, children: o || "▼" });
  }, "SelectIcon")
), KP = "SelectPortal", [qP, XP] = mo(KP, {
  forceMount: void 0
}), ZP = /* @__PURE__ */ Ee((e) => {
  const { __scopeSelect: t, forceMount: n, ...r } = e;
  return /* @__PURE__ */ f.jsx(qP, { scope: e.__scopeSelect, forceMount: n, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, ...r }) });
}, "SelectPortal"), ro = "SelectContent", QP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const r = XP(ro, t.__scopeSelect), { forceMount: o = r.forceMount, ...s } = t, i = Tr(ro, t.__scopeSelect), [a, c] = m.useState();
    return Le(() => {
      c(new DocumentFragment());
    }, []), /* @__PURE__ */ f.jsx(Gt, { present: o || i.open, children: ({ present: l }) => l ? /* @__PURE__ */ f.jsx(tM, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(JP, { ...s, fragment: a }) });
  }, "SelectContent")
), JP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ee(function(t, n) {
  const { __scopeSelect: r, children: o, fragment: s } = t;
  return s ? as.createPortal(
    /* @__PURE__ */ f.jsx(zb, { scope: r, children: /* @__PURE__ */ f.jsx(Jc.Slot, { scope: r, children: /* @__PURE__ */ f.jsx("div", { ref: n, children: o }) }) }),
    s
  ) : null;
}, "SelectContentFragment")), gn = 10, [zb, jr] = mo(ro), eM = /* @__PURE__ */ wn("SelectContent.RemoveScroll"), tM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r } = t, {
      position: o = Ld.ItemAligned,
      onCloseAutoFocus: s,
      onEscapeKeyDown: i,
      onPointerDownOutside: a,
      //
      // PopperContent props
      side: c,
      sideOffset: l,
      align: u,
      alignOffset: d,
      arrowPadding: h,
      collisionBoundary: p,
      collisionPadding: y,
      sticky: C,
      hideWhenDetached: x,
      avoidCollisions: w,
      //
      ...v
    } = t, g = Tr(ro, r), [S, b] = m.useState(null), [_, k] = m.useState(null), M = xe(n, b), [O, R] = m.useState(null), [I, N] = m.useState(
      null
    ), T = el(r), [V, L] = m.useState(!1), D = m.useRef(!1), G = m.useRef(!1), z = m.useRef(!1);
    m.useEffect(() => {
      if (S) {
        const K = S.ownerDocument;
        return fs(/* @__PURE__ */ new Set([S]), K.body);
      }
    }, [S]), us();
    const B = m.useCallback(
      (K) => {
        const [be, ...ye] = T().map((ge) => ge.ref.current), [ne] = ye.slice(-1), de = document.activeElement;
        for (const ge of K)
          if (ge === de || (ge == null || ge.scrollIntoView({ block: "nearest" }), ge === be && _ && (_.scrollTop = 0), ge === ne && _ && (_.scrollTop = _.scrollHeight), ge == null || ge.focus(), document.activeElement !== de)) return;
      },
      [T, _]
    ), j = m.useCallback(
      () => B([O, S]),
      [B, O, S]
    );
    m.useEffect(() => {
      V && j();
    }, [V, j]);
    const { onOpenChange: H, triggerPointerDownPosRef: P } = g;
    m.useEffect(() => {
      if (S) {
        let K = { x: 0, y: 0 };
        const be = /* @__PURE__ */ Ee((ne) => {
          var de, ge;
          K = {
            x: Math.abs(Math.round(ne.pageX) - (((de = P.current) == null ? void 0 : de.x) ?? 0)),
            y: Math.abs(Math.round(ne.pageY) - (((ge = P.current) == null ? void 0 : ge.y) ?? 0))
          };
        }, "handlePointerMove"), ye = /* @__PURE__ */ Ee((ne) => {
          K.x <= 10 && K.y <= 10 ? ne.preventDefault() : ne.composedPath().includes(S) || H(!1), document.removeEventListener("pointermove", be), P.current = null;
        }, "handlePointerUp");
        return P.current !== null && (document.addEventListener("pointermove", be), document.addEventListener("pointerup", ye, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", be), document.removeEventListener("pointerup", ye, { capture: !0 });
        };
      }
    }, [S, H, P]), m.useEffect(() => {
      const K = /* @__PURE__ */ Ee(() => H(!1), "close");
      return window.addEventListener("blur", K), window.addEventListener("resize", K), () => {
        window.removeEventListener("blur", K), window.removeEventListener("resize", K);
      };
    }, [H]);
    const [F, q] = Nf((K) => {
      const be = T().filter((de) => !de.disabled), ye = be.find((de) => de.ref.current === document.activeElement), ne = If(be, K, ye);
      ne && setTimeout(() => {
        var de;
        return (de = ne.ref.current) == null ? void 0 : de.focus();
      });
    }), W = m.useCallback(
      (K, be, ye) => {
        const ne = !G.current;
        ne && (G.current = !0);
        const de = !D.current && !ye;
        g.value !== void 0 && g.value === be || de ? (R(K), de && (D.current = !0)) : ne && R(K);
      },
      [g.value]
    ), $ = m.useCallback(() => S == null ? void 0 : S.focus(), [S]), U = m.useCallback(
      (K, be, ye) => {
        if (!K) return;
        const ne = !z.current;
        ne && (z.current = !0);
        const de = !D.current && !ye;
        (g.value !== void 0 && g.value === be || de || ne) && N(K);
      },
      [g.value]
    ), le = o === Ld.Popper ? Qp : nM, X = le === Qp ? {
      side: c,
      sideOffset: l,
      align: u,
      alignOffset: d,
      arrowPadding: h,
      collisionBoundary: p,
      collisionPadding: y,
      sticky: C,
      hideWhenDetached: x,
      avoidCollisions: w
    } : {};
    return /* @__PURE__ */ f.jsx(
      zb,
      {
        scope: r,
        content: S,
        viewport: _,
        onViewportChange: k,
        itemRefCallback: W,
        selectedItem: O,
        onItemLeave: $,
        itemTextRefCallback: U,
        focusSelectedItem: j,
        selectedItemText: I,
        position: o,
        isPositioned: V,
        searchRef: F,
        children: /* @__PURE__ */ f.jsx(ji, { as: eM, allowPinchZoom: !0, children: /* @__PURE__ */ f.jsx(
          Oc,
          {
            asChild: !0,
            trapped: g.open,
            onMountAutoFocus: (K) => {
              K.preventDefault();
            },
            onUnmountAutoFocus: J(s, (K) => {
              var be;
              (be = g.trigger) == null || be.focus({ preventScroll: !0 }), K.preventDefault();
            }),
            children: /* @__PURE__ */ f.jsx(
              ls,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: i,
                onPointerDownOutside: a,
                onFocusOutside: (K) => K.preventDefault(),
                onDismiss: () => g.onOpenChange(!1),
                children: /* @__PURE__ */ f.jsx(
                  le,
                  {
                    role: "listbox",
                    id: g.contentId,
                    "data-state": g.open ? "open" : "closed",
                    dir: g.dir,
                    onContextMenu: (K) => K.preventDefault(),
                    ...v,
                    ...X,
                    onPlaced: () => L(!0),
                    ref: M,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...v.style
                    },
                    onKeyDown: J(v.onKeyDown, (K) => {
                      const be = K.ctrlKey || K.altKey || K.metaKey;
                      if (K.key === "Tab" && K.preventDefault(), !be && K.key.length === 1 && q(K.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(K.key)) {
                        let ne = T().filter((de) => !de.disabled).map((de) => de.ref.current);
                        if (["ArrowUp", "End"].includes(K.key) && (ne = ne.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(K.key)) {
                          const de = K.target, ge = ne.indexOf(de);
                          ne = ne.slice(ge + 1);
                        }
                        setTimeout(() => B(ne)), K.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), nM = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ee(function(t, n) {
  const { __scopeSelect: r, onPlaced: o, ...s } = t, i = Tr(ro, r), a = jr(ro, r), [c, l] = m.useState(null), [u, d] = m.useState(null), h = xe(n, d), p = el(r), y = m.useRef(!1), C = m.useRef(!0), { viewport: x, selectedItem: w, selectedItemText: v, focusSelectedItem: g } = a, S = m.useCallback(() => {
    if (i.trigger && i.valueNode && c && u && x && w && v) {
      const M = i.trigger.getBoundingClientRect(), O = u.getBoundingClientRect(), R = i.valueNode.getBoundingClientRect(), I = v.getBoundingClientRect();
      if (i.dir !== TP.RTL) {
        const ye = I.left - O.left, ne = R.left - ye, de = M.left - ne, ge = M.width + de, Ye = Math.max(ge, O.width), Re = window.innerWidth - gn, kt = $d(ne, [
          gn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(gn, Re - Ye)
        ]);
        c.style.minWidth = ge + "px", c.style.left = kt + "px";
      } else {
        const ye = O.right - I.right, ne = window.innerWidth - R.right - ye, de = window.innerWidth - M.right - ne, ge = M.width + de, Ye = Math.max(ge, O.width), Re = window.innerWidth - gn, kt = $d(ne, [
          gn,
          Math.max(gn, Re - Ye)
        ]);
        c.style.minWidth = ge + "px", c.style.right = kt + "px";
      }
      const N = p(), T = window.innerHeight - gn * 2, V = x.scrollHeight, L = window.getComputedStyle(u), D = parseInt(L.borderTopWidth, 10), G = parseInt(L.paddingTop, 10), z = parseInt(L.borderBottomWidth, 10), B = parseInt(L.paddingBottom, 10), j = D + G + V + B + z, H = Math.min(w.offsetHeight * 5, j), P = window.getComputedStyle(x), F = parseInt(P.paddingTop, 10), q = parseInt(P.paddingBottom, 10), W = M.top + M.height / 2 - gn, $ = T - W, U = w.offsetHeight / 2, le = w.offsetTop + U, X = D + G + le, K = j - X;
      if (X <= W) {
        const ye = N.length > 0 && w === N[N.length - 1].ref.current;
        c.style.bottom = "0px";
        const ne = u.clientHeight - x.offsetTop - x.offsetHeight, de = Math.max(
          $,
          U + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ye ? q : 0) + ne + z
        ), ge = X + de;
        c.style.height = ge + "px";
      } else {
        const ye = N.length > 0 && w === N[0].ref.current;
        c.style.top = "0px";
        const de = Math.max(
          W,
          D + x.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ye ? F : 0) + U
        ) + K;
        c.style.height = de + "px", x.scrollTop = X - W + x.offsetTop;
      }
      c.style.margin = `${gn}px 0`, c.style.minHeight = H + "px", c.style.maxHeight = T + "px", o == null || o(), requestAnimationFrame(() => y.current = !0);
    }
  }, [
    p,
    i.trigger,
    i.valueNode,
    c,
    u,
    x,
    w,
    v,
    i.dir,
    o
  ]);
  Le(() => S(), [S]);
  const [b, _] = m.useState();
  Le(() => {
    u && _(window.getComputedStyle(u).zIndex);
  }, [u]);
  const k = m.useCallback(
    (M) => {
      M && C.current === !0 && (S(), g == null || g(), C.current = !1);
    },
    [S, g]
  );
  return /* @__PURE__ */ f.jsx(
    rM,
    {
      scope: r,
      contentWrapper: c,
      shouldExpandOnScrollRef: y,
      onScrollButtonChange: k,
      children: /* @__PURE__ */ f.jsx(
        "div",
        {
          ref: l,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: b
          },
          children: /* @__PURE__ */ f.jsx(
            ue.div,
            {
              ...s,
              ref: h,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...s.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), Qp = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ee(function(t, n) {
  const {
    __scopeSelect: r,
    align: o = "start",
    collisionPadding: s = gn,
    ...i
  } = t, a = tl(r);
  return /* @__PURE__ */ f.jsx(
    Yc,
    {
      ...a,
      ...i,
      ref: n,
      align: o,
      collisionPadding: s,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...i.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [rM, Df] = mo(ro, {}), Jp = "SelectViewport", oM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, nonce: o, ...s } = t, i = jr(Jp, r), a = Df(Jp, r), c = xe(n, i.onViewportChange), l = m.useRef(0);
    return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: o
        }
      ),
      /* @__PURE__ */ f.jsx(Jc.Slot, { scope: r, children: /* @__PURE__ */ f.jsx(
        ue.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...s,
          ref: c,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflowX: "hidden",
            overflowY: "auto",
            ...s.style
          },
          onScroll: J(s.onScroll, (u) => {
            const d = u.currentTarget, { contentWrapper: h, shouldExpandOnScrollRef: p } = a;
            if (p != null && p.current && h) {
              const y = Math.abs(l.current - d.scrollTop);
              if (y > 0) {
                const C = window.innerHeight - gn * 2, x = parseFloat(h.style.minHeight), w = parseFloat(h.style.height), v = Math.max(x, w);
                if (v < C) {
                  const g = v + y, S = Math.min(C, g), b = g - S;
                  h.style.height = S + "px", h.style.bottom === "0px" && (d.scrollTop = b > 0 ? b : 0, h.style.justifyContent = "flex-end");
                }
              }
            }
            l.current = d.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), sM = "SelectGroup", [iM, aM] = mo(sM), cM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, ...o } = t, s = Ze();
    return /* @__PURE__ */ f.jsx(iM, { scope: r, id: s, children: /* @__PURE__ */ f.jsx(ue.div, { role: "group", "aria-labelledby": s, ...o, ref: n }) });
  }, "SelectGroup")
), lM = "SelectLabel", dM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, ...o } = t, s = aM(lM, r);
    return /* @__PURE__ */ f.jsx(ue.div, { id: s.id, ...o, ref: n });
  }, "SelectLabel")
), Vd = "SelectItem", [uM, Bb] = mo(Vd), fM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const {
      __scopeSelect: r,
      value: o,
      disabled: s = !1,
      textValue: i,
      ...a
    } = t, c = Tr(Vd, r), l = jr(Vd, r), u = c.value === o, [d, h] = m.useState(i ?? ""), [p, y] = m.useState(!1), C = It(
      (S) => {
        var b;
        return (b = l.itemRefCallback) == null ? void 0 : b.call(l, S, o, s);
      }
    ), x = xe(n, C), w = Ze(), v = m.useRef("touch");
    function g(S) {
      c.hasConsumerStoppedPropagationRef.current = S.isPropagationStopped(), c.onUserSelect(o), c.onOpenChange(!1);
    }
    return Ee(g, "handleSelect"), /* @__PURE__ */ f.jsx(
      uM,
      {
        scope: r,
        value: o,
        disabled: s,
        textId: w,
        isSelected: u,
        onItemTextChange: m.useCallback((S) => {
          h((b) => b || ((S == null ? void 0 : S.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ f.jsx(
          Jc.ItemSlot,
          {
            scope: r,
            value: o,
            disabled: s,
            textValue: d,
            children: /* @__PURE__ */ f.jsx(
              ue.div,
              {
                role: "option",
                "aria-labelledby": w,
                "data-highlighted": p ? "" : void 0,
                "aria-selected": u && p,
                "data-state": u ? "checked" : "unchecked",
                "aria-disabled": s || void 0,
                "data-disabled": s ? "" : void 0,
                tabIndex: s ? void 0 : -1,
                ...a,
                ref: x,
                onFocus: J(a.onFocus, () => y(!0)),
                onBlur: J(a.onBlur, () => y(!1)),
                onClick: J(a.onClick, (S) => {
                  s || v.current !== "mouse" && g(S);
                }),
                onPointerUp: J(a.onPointerUp, (S) => {
                  s || v.current === "mouse" && g(S);
                }),
                onPointerDown: J(a.onPointerDown, (S) => {
                  v.current = S.pointerType;
                }),
                onPointerMove: J(a.onPointerMove, (S) => {
                  var b;
                  v.current = S.pointerType, s ? (b = l.onItemLeave) == null || b.call(l) : v.current === "mouse" && S.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: J(a.onPointerLeave, (S) => {
                  var b;
                  S.currentTarget === document.activeElement && ((b = l.onItemLeave) == null || b.call(l));
                }),
                onKeyDown: J(a.onKeyDown, (S) => {
                  var _;
                  s || S.target !== S.currentTarget || ((_ = l.searchRef) == null ? void 0 : _.current) !== "" && S.key === " " || ($P.includes(S.key) && g(S), S.key === " " && S.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), ha = "SelectItemText", hM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, className: o, style: s, ...i } = t, a = Tr(ha, r), c = jr(ha, r), l = Bb(ha, r), u = VP(ha, r), [d, h] = m.useState(null), p = It(
      (g) => {
        var S;
        return (S = c.itemTextRefCallback) == null ? void 0 : S.call(c, g, l.value, l.disabled);
      }
    ), y = xe(
      n,
      h,
      l.onItemTextChange,
      p
    ), C = d == null ? void 0 : d.textContent, x = m.useMemo(
      () => /* @__PURE__ */ f.jsx("option", { value: l.value, disabled: l.disabled, children: C }, l.value),
      [l.disabled, l.value, C]
    ), { onNativeOptionAdd: w, onNativeOptionRemove: v } = u;
    return Le(() => (w(x), () => v(x)), [w, v, x]), /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx(ue.span, { id: l.textId, ...i, ref: y }),
      l.isSelected && a.valueNode && !a.valueNodeHasChildren && !Li(a.value) ? as.createPortal(i.children, a.valueNode) : null
    ] });
  }, "SelectItemText")
), pM = "SelectItemIndicator", mM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, ...o } = t;
    return Bb(pM, r).isSelected ? /* @__PURE__ */ f.jsx(ue.span, { "aria-hidden": !0, ...o, ref: n }) : null;
  }, "SelectItemIndicator")
), em = "SelectScrollUpButton", gM = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ee(function(t, n) {
  const r = jr(em, t.__scopeSelect), o = Df(em, t.__scopeSelect), [s, i] = m.useState(!1), a = xe(n, o.onScrollButtonChange);
  return Le(() => {
    if (r.viewport && r.isPositioned) {
      let c = function() {
        const u = l.scrollTop > 0;
        i(u);
      };
      Ee(c, "handleScroll");
      const l = r.viewport;
      return c(), l.addEventListener("scroll", c), () => l.removeEventListener("scroll", c);
    }
  }, [r.viewport, r.isPositioned]), s ? /* @__PURE__ */ f.jsx(
    Hb,
    {
      ...t,
      ref: a,
      onAutoScroll: () => {
        const { viewport: c, selectedItem: l } = r;
        c && l && (c.scrollTop = c.scrollTop - l.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollUpButton")), tm = "SelectScrollDownButton", vM = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ee(function(t, n) {
  const r = jr(tm, t.__scopeSelect), o = Df(tm, t.__scopeSelect), [s, i] = m.useState(!1), a = xe(n, o.onScrollButtonChange);
  return Le(() => {
    if (r.viewport && r.isPositioned) {
      let c = function() {
        const u = l.scrollHeight - l.clientHeight, d = Math.ceil(l.scrollTop) < u;
        i(d);
      };
      Ee(c, "handleScroll");
      const l = r.viewport;
      return c(), l.addEventListener("scroll", c), () => l.removeEventListener("scroll", c);
    }
  }, [r.viewport, r.isPositioned]), s ? /* @__PURE__ */ f.jsx(
    Hb,
    {
      ...t,
      ref: a,
      onAutoScroll: () => {
        const { viewport: c, selectedItem: l } = r;
        c && l && (c.scrollTop = c.scrollTop + l.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollDownButton")), Hb = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ee(function(t, n) {
  const { __scopeSelect: r, onAutoScroll: o, ...s } = t, i = jr("SelectScrollButton", r), a = m.useRef(null), c = el(r), l = m.useCallback(() => {
    a.current !== null && (window.clearInterval(a.current), a.current = null);
  }, []);
  return m.useEffect(() => () => l(), [l]), Le(() => {
    var d;
    const u = c().find((h) => h.ref.current === document.activeElement);
    (d = u == null ? void 0 : u.ref.current) == null || d.scrollIntoView({ block: "nearest" });
  }, [c]), /* @__PURE__ */ f.jsx(
    ue.div,
    {
      "aria-hidden": !0,
      ...s,
      ref: n,
      style: { flexShrink: 0, ...s.style },
      onPointerDown: J(s.onPointerDown, () => {
        a.current === null && (a.current = window.setInterval(o, 50));
      }),
      onPointerMove: J(s.onPointerMove, () => {
        var u;
        (u = i.onItemLeave) == null || u.call(i), a.current === null && (a.current = window.setInterval(o, 50));
      }),
      onPointerLeave: J(s.onPointerLeave, () => {
        l();
      })
    }
  );
}, "SelectScrollButtonImpl")), bM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { "aria-hidden": !0, ...o, ref: n });
  }, "SelectSeparator")
), yM = "SelectArrow", xM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ee(function(t, n) {
    const { __scopeSelect: r, ...o } = t, s = tl(r);
    return jr(yM, r).position === Ld.Popper ? /* @__PURE__ */ f.jsx(eE, { ...s, ...o, ref: n }) : null;
  }, "SelectArrow")
), wM = "SelectBubbleInput", CM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ee(function({ __scopeSelect: t, ...n }, r) {
    const o = Tr(wM, t), { value: s, onValueChange: i, required: a, disabled: c, name: l, autoComplete: u, form: d, userSelection: h } = o, { nativeOptions: p, nativeSelectKey: y } = o, C = m.useRef(null), x = xe(r, C), w = s ?? "", v = m.useRef(w), g = m.useRef(h), S = m.useRef(!1), b = Array.from(p).some(
      (_) => (_.props.value ?? "") === ""
    );
    return m.useEffect(() => {
      const _ = C.current;
      if (!_) return;
      const k = window.HTMLSelectElement.prototype, O = Object.getOwnPropertyDescriptor(
        k,
        "value"
      ).set, R = h !== null && h !== g.current;
      g.current = h;
      const I = v.current !== w;
      v.current = w;
      const N = R && I;
      if (R && !I && h.value !== w && !h.hasConsumerStoppedPropagation && O) {
        S.current = !0;
        try {
          O.call(_, h.value), _.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          S.current = !1, O.call(_, w);
        }
        return;
      }
      const T = N && !h.hasConsumerStoppedPropagation;
      if (I && O) {
        const V = new Event("change", { bubbles: T });
        O.call(_, w), _.dispatchEvent(V);
      }
    }, [w, h]), /* @__PURE__ */ f.jsxs(
      ue.select,
      {
        "aria-hidden": !0,
        required: a,
        tabIndex: -1,
        name: l,
        autoComplete: u,
        disabled: c,
        form: d,
        onChange: (_) => {
          S.current || i(_.target.value);
        },
        ...n,
        style: { ...Lg, ...n.style },
        ref: x,
        defaultValue: w,
        children: [
          Li(s) && !b ? /* @__PURE__ */ f.jsx("option", { value: "" }) : null,
          Array.from(p)
        ]
      },
      y
    );
  }, "SelectBubbleInput")
);
function Gb(e) {
  return typeof e == "function";
}
Ee(Gb, "isFunction");
function Li(e) {
  return e === "" || e === void 0;
}
Ee(Li, "shouldShowPlaceholder");
function Nf(e) {
  const t = It(e), n = m.useRef(""), r = m.useRef(0), o = m.useCallback(
    (i) => {
      const a = n.current + i;
      t(a);
      function c(l) {
        n.current = l, window.clearTimeout(r.current), l !== "" && (r.current = window.setTimeout(() => c(""), 1e3));
      }
      Ee(c, "updateSearch"), c(a);
    },
    [t]
  ), s = m.useCallback(() => {
    n.current = "", window.clearTimeout(r.current);
  }, []);
  return m.useEffect(() => () => window.clearTimeout(r.current), []), [n, o, s];
}
Ee(Nf, "useTypeaheadSearch");
function If(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((l) => l === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let i = Yb(e, Math.max(s, 0));
  o.length === 1 && (i = i.filter((l) => l !== n));
  const c = i.find(
    (l) => l.textValue.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
Ee(If, "findNextItem");
function Yb(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
Ee(Yb, "wrapArray");
var SM = Object.defineProperty, Or = (e, t) => SM(e, "name", { value: t, configurable: !0 }), Af = "Switch", [_M, J7] = /* @__PURE__ */ ct(Af), [kM, Tf] = _M(Af);
function Ub(e) {
  const {
    __scopeSwitch: t,
    checked: n,
    children: r,
    defaultChecked: o,
    disabled: s,
    form: i,
    name: a,
    onCheckedChange: c,
    required: l,
    value: u = "on",
    // @ts-expect-error
    internal_do_not_use_render: d
  } = e, [h, p] = Nt({
    prop: n,
    defaultProp: o ?? !1,
    onChange: c,
    caller: Af
  }), [y, C] = m.useState(null), [x, w] = m.useState(null), [v, g] = m.useState(null), S = Wc(), b = y ? !!i || !!y.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !S
  ), _ = {
    checked: h,
    setChecked: p,
    disabled: s,
    control: y,
    setControl: C,
    name: a,
    form: i,
    value: u,
    userClick: v,
    onUserClick: g,
    required: l,
    defaultChecked: o,
    isFormControl: b,
    bubbleInput: x,
    setBubbleInput: w
  };
  return /* @__PURE__ */ f.jsx(kM, { scope: t, ..._, children: Kb(d) ? d(_) : r });
}
Or(Ub, "SwitchProvider");
var EM = "SwitchTrigger", PM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Or(function({ __scopeSwitch: t, onClick: n, ...r }, o) {
    const {
      control: s,
      form: i,
      value: a,
      disabled: c,
      checked: l,
      required: u,
      setControl: d,
      setChecked: h,
      onUserClick: p,
      isFormControl: y,
      bubbleInput: C
    } = Tf(EM, t), x = xe(o, d), w = m.useRef(l);
    return m.useEffect(() => {
      const v = i ? s == null ? void 0 : s.ownerDocument.getElementById(i) : s == null ? void 0 : s.form;
      if (v instanceof HTMLFormElement) {
        const g = /* @__PURE__ */ Or(() => h(w.current), "reset");
        return v.addEventListener("reset", g), () => v.removeEventListener("reset", g);
      }
    }, [s, i, h]), /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": l,
        "aria-required": u,
        "data-state": jf(l),
        "data-disabled": c ? "" : void 0,
        disabled: c,
        value: a,
        ...r,
        ref: x,
        onClick: J(n, (v) => {
          const g = v.isPropagationStopped();
          p({ requestedChecked: !l, hasConsumerStoppedPropagation: g }), h((S) => !S), C && y && (g || v.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), MM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Or(function(t, n) {
    const {
      __scopeSwitch: r,
      name: o,
      checked: s,
      defaultChecked: i,
      required: a,
      disabled: c,
      value: l,
      onCheckedChange: u,
      form: d,
      ...h
    } = t;
    return /* @__PURE__ */ f.jsx(
      Ub,
      {
        __scopeSwitch: r,
        checked: s,
        defaultChecked: i,
        disabled: c,
        required: a,
        onCheckedChange: u,
        name: o,
        form: d,
        value: l,
        internal_do_not_use_render: ({ isFormControl: p }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            PM,
            {
              ...h,
              ref: n,
              __scopeSwitch: r
            }
          ),
          p && /* @__PURE__ */ f.jsx(
            NM,
            {
              __scopeSwitch: r
            }
          )
        ] })
      }
    );
  }, "Switch")
), OM = "SwitchThumb", RM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Or(function(t, n) {
    const { __scopeSwitch: r, ...o } = t, s = Tf(OM, r);
    return /* @__PURE__ */ f.jsx(
      ue.span,
      {
        "data-state": jf(s.checked),
        "data-disabled": s.disabled ? "" : void 0,
        ...o,
        ref: n
      }
    );
  }, "SwitchThumb")
), DM = "SwitchBubbleInput", NM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Or(function({ __scopeSwitch: t, onClick: n, ...r }, o) {
    const {
      control: s,
      userClick: i,
      checked: a,
      defaultChecked: c,
      required: l,
      disabled: u,
      name: d,
      value: h,
      form: p,
      bubbleInput: y,
      setBubbleInput: C
    } = Tf(DM, t), x = xe(o, C), w = $i(s), v = m.useRef(!1), g = m.useRef(a), S = m.useRef(i), b = m.useRef(null);
    m.useEffect(() => {
      const k = y;
      if (!k) return;
      const M = window.HTMLInputElement.prototype, R = Object.getOwnPropertyDescriptor(
        M,
        "checked"
      ).set;
      if (!R)
        return;
      const I = g.current !== a;
      g.current = a;
      const N = i !== null && i !== S.current;
      if (S.current = i, N)
        b.current = I ? null : i, I && R.call(k, a), k.dispatchEvent(
          new Event("click", { bubbles: !i.hasConsumerStoppedPropagation })
        );
      else if (I) {
        const T = b.current;
        b.current = null;
        const V = (T == null ? void 0 : T.requestedChecked) === a;
        v.current = !0, R.call(k, a), k.dispatchEvent(
          new Event("click", {
            bubbles: !(V && T.hasConsumerStoppedPropagation)
          })
        ), v.current = !1;
      }
    }, [y, a, i]);
    const _ = m.useRef(a);
    return /* @__PURE__ */ f.jsx(
      ue.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: c ?? _.current,
        required: l,
        disabled: u,
        name: d,
        value: h,
        form: p,
        ...r,
        tabIndex: -1,
        ref: x,
        onClick: J(n, (k) => {
          v.current && k.stopPropagation();
        }),
        style: {
          ...r.style,
          ...w,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }, "SwitchBubbleInput")
);
function Kb(e) {
  return typeof e == "function";
}
Or(Kb, "isFunction");
function jf(e) {
  return e ? "checked" : "unchecked";
}
Or(jf, "getState");
var IM = Object.defineProperty, Vi = (e, t) => IM(e, "name", { value: t, configurable: !0 }), qb = {
  Automatic: "automatic",
  Manual: "manual"
}, $f = "Tabs", [AM, e6] = /* @__PURE__ */ ct($f, [
  ms
]), Xb = ms(), [TM, Zb] = AM($f), jM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vi(function(t, n) {
    const {
      __scopeTabs: r,
      value: o,
      onValueChange: s,
      defaultValue: i,
      orientation: a = "horizontal",
      dir: c,
      activationMode: l = qb.Automatic,
      ...u
    } = t, d = co(c), [h, p] = Nt({
      prop: o,
      onChange: s,
      defaultProp: i ?? "",
      caller: $f
    });
    return /* @__PURE__ */ f.jsx(
      TM,
      {
        scope: r,
        baseId: Ze(),
        value: h,
        onValueChange: p,
        orientation: a,
        dir: d,
        activationMode: l,
        children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            dir: d,
            "data-orientation": a,
            ...u,
            ref: n
          }
        )
      }
    );
  }, "Tabs")
), $M = "TabsList", FM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vi(function(t, n) {
    const { __scopeTabs: r, loop: o = !0, ...s } = t, i = Zb($M, r), a = Xb(r);
    return /* @__PURE__ */ f.jsx(
      bf,
      {
        asChild: !0,
        ...a,
        orientation: i.orientation,
        dir: i.dir,
        loop: o,
        children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            role: "tablist",
            "aria-orientation": i.orientation,
            ...s,
            ref: n
          }
        )
      }
    );
  }, "TabsList")
), WM = "TabsTrigger", LM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Vi(function(t, n) {
    const { __scopeTabs: r, value: o, disabled: s = !1, ...i } = t, a = Zb(WM, r), c = Xb(r), l = Qb(a.baseId, o), u = Jb(a.baseId, o), d = o === a.value;
    return /* @__PURE__ */ f.jsx(
      yf,
      {
        asChild: !0,
        ...c,
        focusable: !s,
        active: d,
        children: /* @__PURE__ */ f.jsx(
          ue.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": d,
            "aria-controls": u,
            "data-state": d ? "active" : "inactive",
            "data-disabled": s ? "" : void 0,
            disabled: s,
            id: l,
            ...i,
            ref: n,
            onMouseDown: J(t.onMouseDown, (h) => {
              !s && h.button === 0 && h.ctrlKey === !1 ? (h.currentTarget.focus(), a.onValueChange(o)) : h.preventDefault();
            }),
            onKeyDown: J(t.onKeyDown, (h) => {
              s || h.target !== h.currentTarget || [" ", "Enter"].includes(h.key) && a.onValueChange(o);
            }),
            onFocus: J(t.onFocus, () => {
              const h = a.activationMode !== qb.Manual;
              !d && !s && h && a.onValueChange(o);
            })
          }
        )
      }
    );
  }, "TabsTrigger")
);
function Qb(e, t) {
  return `${e}-trigger-${t}`;
}
Vi(Qb, "makeTriggerId");
function Jb(e, t) {
  return `${e}-content-${t}`;
}
Vi(Jb, "makeContentId");
var VM = Object.defineProperty, We = (e, t) => VM(e, "name", { value: t, configurable: !0 }), nm = m[" startTransition ".trim().toString()], ey = "ToastProvider", [Ff, ty, zM] = /* @__PURE__ */ Ii("Toast"), zd = {
  Left: "left",
  Right: "right"
}, rm = {
  Foreground: "foreground"
}, [ny, t6] = /* @__PURE__ */ ct("Toast", [zM]), [BM, nl] = ny(ey);
function Wa(e) {
  typeof nm == "function" ? nm(e) : e();
}
We(Wa, "scheduleUpdate");
var HM = /* @__PURE__ */ We((e) => {
  const {
    __scopeToast: t,
    label: n = "Notification",
    duration: r = 5e3,
    swipeDirection: o = zd.Right,
    swipeThreshold: s = 50,
    announcerContainer: i,
    children: a
  } = e, [c, l] = m.useState(null), [u, d] = m.useState(0), h = m.useRef(!1), p = m.useCallback((x) => {
    Wa(() => l(x));
  }, []), y = m.useCallback(() => {
    Wa(() => d((x) => x + 1));
  }, []), C = m.useCallback(() => {
    Wa(() => d((x) => x - 1));
  }, []);
  return n.trim() || console.error(
    `Invalid prop \`label\` supplied to \`${ey}\`. Expected non-empty \`string\`.`
  ), /* @__PURE__ */ f.jsx(Ff.Provider, { scope: t, children: /* @__PURE__ */ f.jsx(
    BM,
    {
      scope: t,
      label: n,
      duration: r,
      swipeDirection: o,
      swipeThreshold: s,
      toastCount: u,
      viewport: c,
      onViewportChange: p,
      onToastAdd: y,
      onToastRemove: C,
      isClosePausedRef: h,
      announcerContainer: i,
      children: a
    }
  ) });
}, "ToastProvider"), GM = "ToastViewport", YM = ["F8"], Bd = "toast.viewportPause", Hd = "toast.viewportResume", UM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(t, n) {
    const {
      __scopeToast: r,
      hotkey: o = YM,
      label: s = "Notifications ({hotkey})",
      ...i
    } = t, a = nl(GM, r), c = ty(r), l = m.useRef(null), u = m.useRef(null), d = m.useRef(null), h = m.useRef(null), p = xe(n, h, a.onViewportChange), y = o.join("+").replace(/Key/g, "").replace(/Digit/g, ""), C = a.toastCount > 0;
    Le(() => {
      const w = l.current;
      if (w)
        return Ev(w), () => Pv(w);
    }, []), m.useEffect(() => {
      const w = /* @__PURE__ */ We((v) => {
        var S;
        o.length !== 0 && o.every((b) => v[b] || v.code === b) && ((S = h.current) == null || S.focus());
      }, "handleKeyDown");
      return document.addEventListener("keydown", w), () => document.removeEventListener("keydown", w);
    }, [o]), m.useEffect(() => {
      const w = l.current, v = h.current;
      if (C && w && v) {
        const g = /* @__PURE__ */ We(() => {
          if (!a.isClosePausedRef.current) {
            const k = new CustomEvent(Bd);
            v.dispatchEvent(k), a.isClosePausedRef.current = !0;
          }
        }, "handlePause"), S = /* @__PURE__ */ We(() => {
          if (a.isClosePausedRef.current) {
            const k = new CustomEvent(Hd);
            v.dispatchEvent(k), a.isClosePausedRef.current = !1;
          }
        }, "handleResume"), b = /* @__PURE__ */ We((k) => {
          !w.contains(k.relatedTarget) && S();
        }, "handleFocusOutResume"), _ = /* @__PURE__ */ We(() => {
          w.contains(document.activeElement) || S();
        }, "handlePointerLeaveResume");
        return w.addEventListener("focusin", g), w.addEventListener("focusout", b), w.addEventListener("pointermove", g), w.addEventListener("pointerleave", _), window.addEventListener("blur", g), window.addEventListener("focus", S), () => {
          w.removeEventListener("focusin", g), w.removeEventListener("focusout", b), w.removeEventListener("pointermove", g), w.removeEventListener("pointerleave", _), window.removeEventListener("blur", g), window.removeEventListener("focus", S);
        };
      }
    }, [C, a.isClosePausedRef]);
    const x = m.useCallback(
      ({ tabbingDirection: w }) => {
        const g = c().map((S) => {
          const b = S.ref.current, _ = [b, ...iy(b)];
          return w === "forwards" ? _ : _.reverse();
        });
        return (w === "forwards" ? g.reverse() : g).flat();
      },
      [c]
    );
    return m.useEffect(() => {
      const w = h.current;
      if (w) {
        const v = /* @__PURE__ */ We((g) => {
          var _, k, M;
          const S = g.altKey || g.ctrlKey || g.metaKey;
          if (g.key === "Tab" && !S) {
            const O = document.activeElement, R = g.shiftKey;
            if (g.target === w && R) {
              (_ = u.current) == null || _.focus();
              return;
            }
            const T = x({ tabbingDirection: R ? "backwards" : "forwards" }), V = T.findIndex((L) => L === O);
            La(T.slice(V + 1)) ? g.preventDefault() : R ? (k = u.current) == null || k.focus() : (M = d.current) == null || M.focus();
          }
        }, "handleKeyDown");
        return w.addEventListener("keydown", v), () => w.removeEventListener("keydown", v);
      }
    }, [c, x]), /* @__PURE__ */ f.jsxs(
      SS,
      {
        ref: l,
        role: "region",
        "aria-label": s.replace("{hotkey}", y),
        "data-radix-aria-hidden-exclude": "",
        tabIndex: -1,
        style: { pointerEvents: C ? void 0 : "none" },
        children: [
          C && /* @__PURE__ */ f.jsx(
            om,
            {
              ref: u,
              onFocusFromOutsideViewport: () => {
                const w = x({
                  tabbingDirection: "forwards"
                });
                La(w);
              }
            }
          ),
          /* @__PURE__ */ f.jsx(Ff.Slot, { scope: r, children: /* @__PURE__ */ f.jsx(ue.ol, { tabIndex: -1, ...i, ref: p }) }),
          C && /* @__PURE__ */ f.jsx(
            om,
            {
              ref: d,
              onFocusFromOutsideViewport: () => {
                const w = x({
                  tabbingDirection: "backwards"
                });
                La(w);
              }
            }
          )
        ]
      }
    );
  }, "ToastViewport")
), KM = "ToastFocusProxy", om = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ We(function(t, n) {
    const { __scopeToast: r, onFocusFromOutsideViewport: o, ...s } = t, i = nl(KM, r);
    return /* @__PURE__ */ f.jsx(
      Hu,
      {
        tabIndex: 0,
        ...s,
        ref: n,
        style: { position: "fixed" },
        onFocus: (a) => {
          var u;
          const c = a.relatedTarget;
          !((u = i.viewport) != null && u.contains(c)) && o();
        }
      }
    );
  }, "ToastFocusProxy")
), rl = "Toast", qM = "toast.swipeStart", XM = "toast.swipeMove", ZM = "toast.swipeCancel", QM = "toast.swipeEnd", JM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ We(function(t, n) {
    const { forceMount: r, open: o, defaultOpen: s, onOpenChange: i, ...a } = t, [c, l] = Nt({
      prop: o,
      defaultProp: s ?? !0,
      onChange: i,
      caller: rl
    });
    return /* @__PURE__ */ f.jsx(Gt, { present: r || c, children: /* @__PURE__ */ f.jsx(
      nO,
      {
        open: c,
        ...a,
        ref: n,
        onClose: () => l(!1),
        onPause: It(t.onPause),
        onResume: It(t.onResume),
        onSwipeStart: J(t.onSwipeStart, (u) => {
          u.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: J(t.onSwipeMove, (u) => {
          const { x: d, y: h } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "move"), u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${d}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${h}px`);
        }),
        onSwipeCancel: J(t.onSwipeCancel, (u) => {
          u.currentTarget.setAttribute("data-swipe", "cancel"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: J(t.onSwipeEnd, (u) => {
          const { x: d, y: h } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "end"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${d}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${h}px`), l(!1);
        })
      }
    ) });
  }, "Toast")
), [eO, tO] = ny(rl, {
  onClose() {
  }
}), nO = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(t, n) {
    const {
      __scopeToast: r,
      type: o = rm.Foreground,
      duration: s,
      open: i,
      onClose: a,
      onEscapeKeyDown: c,
      onPause: l,
      onResume: u,
      onSwipeStart: d,
      onSwipeMove: h,
      onSwipeCancel: p,
      onSwipeEnd: y,
      ...C
    } = t, x = nl(rl, r), w = ty(r), [v, g] = m.useState(null), S = xe(n, g), b = m.useRef(null), _ = m.useRef(null), k = s || x.duration, M = m.useRef(0), O = m.useRef(k), R = m.useRef(0), { onToastAdd: I, onToastRemove: N } = x, T = It(() => {
      var G;
      (v == null ? void 0 : v.contains(document.activeElement)) && ((G = x.viewport) == null || G.focus()), a();
    }), V = m.useCallback(
      (D) => {
        !D || D === 1 / 0 || (window.clearTimeout(R.current), M.current = (/* @__PURE__ */ new Date()).getTime(), R.current = window.setTimeout(T, D));
      },
      [T]
    );
    m.useEffect(() => {
      const D = x.viewport;
      if (D) {
        const G = /* @__PURE__ */ We(() => {
          V(O.current), u == null || u();
        }, "handleResume"), z = /* @__PURE__ */ We(() => {
          const B = (/* @__PURE__ */ new Date()).getTime() - M.current;
          O.current = O.current - B, window.clearTimeout(R.current), l == null || l();
        }, "handlePause");
        return D.addEventListener(Bd, z), D.addEventListener(Hd, G), () => {
          D.removeEventListener(Bd, z), D.removeEventListener(Hd, G);
        };
      }
    }, [x.viewport, k, l, u, V]), m.useEffect(() => {
      O.current = k, i && !x.isClosePausedRef.current && V(k);
    }, [i, k, x.isClosePausedRef, V]), m.useEffect(() => () => {
      window.clearTimeout(R.current);
    }, []), m.useEffect(() => (I(), () => N()), [I, N]);
    const L = m.useMemo(() => v ? Wf(v) : null, [v]);
    return x.viewport ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      L && /* @__PURE__ */ f.jsx(
        rO,
        {
          __scopeToast: r,
          role: "status",
          "aria-live": o === rm.Foreground ? "assertive" : "polite",
          children: L
        }
      ),
      /* @__PURE__ */ f.jsx(eO, { scope: r, onClose: T, children: as.createPortal(
        /* @__PURE__ */ f.jsx(Ff.ItemSlot, { scope: r, children: /* @__PURE__ */ f.jsx(
          ls,
          {
            asChild: !0,
            onEscapeKeyDown: J(c, (D) => {
              w().some(
                (z) => {
                  var B;
                  return (B = z.ref.current) == null ? void 0 : B.contains(D.target);
                }
              ) || T();
            }),
            children: /* @__PURE__ */ f.jsx(
              ue.li,
              {
                tabIndex: 0,
                "data-state": i ? "open" : "closed",
                "data-swipe-direction": x.swipeDirection,
                ...C,
                ref: S,
                style: { userSelect: "none", touchAction: "none", ...t.style },
                onKeyDown: J(t.onKeyDown, (D) => {
                  D.key === "Escape" && (c == null || c(D.nativeEvent), D.nativeEvent.defaultPrevented || T());
                }),
                onPointerDown: J(t.onPointerDown, (D) => {
                  D.button === 0 && (b.current = { x: D.clientX, y: D.clientY });
                }),
                onPointerMove: J(t.onPointerMove, (D) => {
                  if (!b.current) return;
                  const G = D.clientX - b.current.x, z = D.clientY - b.current.y, B = !!_.current, j = ["left", "right"].includes(x.swipeDirection), H = ["left", "up"].includes(x.swipeDirection) ? Math.min : Math.max, P = j ? H(0, G) : 0, F = j ? 0 : H(0, z), q = D.pointerType === "touch" ? 10 : 2, W = { x: P, y: F }, $ = { originalEvent: D, delta: W };
                  B ? (_.current = W, $s(XM, h, $, {
                    discrete: !1
                  })) : sm(W, x.swipeDirection, q) ? (_.current = W, $s(qM, d, $, {
                    discrete: !1
                  }), D.target.setPointerCapture(D.pointerId)) : (Math.abs(G) > q || Math.abs(z) > q) && (b.current = null);
                }),
                onPointerUp: J(t.onPointerUp, (D) => {
                  const G = _.current, z = D.target;
                  if (z.hasPointerCapture(D.pointerId) && z.releasePointerCapture(D.pointerId), _.current = null, b.current = null, G) {
                    const B = D.currentTarget, j = { originalEvent: D, delta: G };
                    sm(G, x.swipeDirection, x.swipeThreshold) ? $s(QM, y, j, {
                      discrete: !0
                    }) : $s(
                      ZM,
                      p,
                      j,
                      {
                        discrete: !0
                      }
                    ), B.addEventListener("click", (H) => H.preventDefault(), {
                      once: !0
                    });
                  }
                })
              }
            )
          }
        ) }),
        x.viewport
      ) })
    ] }) : null;
  }, "ToastImpl")
), rO = /* @__PURE__ */ We((e) => {
  const { __scopeToast: t, children: n, ...r } = e, o = nl(rl, t), [s, i] = m.useState(!1), [a, c] = m.useState(!1);
  return oy(() => i(!0)), m.useEffect(() => {
    const l = window.setTimeout(() => c(!0), 1e3);
    return () => window.clearTimeout(l);
  }, []), a ? null : /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o.announcerContainer || void 0, children: /* @__PURE__ */ f.jsx(Hu, { ...r, children: s && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    o.label,
    " ",
    n
  ] }) }) });
}, "ToastAnnounce"), oO = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(t, n) {
    const { __scopeToast: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n });
  }, "ToastTitle")
), sO = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ We(function(t, n) {
    const { __scopeToast: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n });
  }, "ToastDescription")
), iO = "ToastAction", aO = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(t, n) {
    const { altText: r, ...o } = t;
    return r.trim() ? /* @__PURE__ */ f.jsx(ry, { altText: r, asChild: !0, children: /* @__PURE__ */ f.jsx(lO, { ...o, ref: n }) }) : (console.error(
      `Invalid prop \`altText\` supplied to \`${iO}\`. Expected non-empty \`string\`.`
    ), null);
  }, "ToastAction")
), cO = "ToastClose", lO = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(t, n) {
    const { __scopeToast: r, ...o } = t, s = tO(cO, r);
    return /* @__PURE__ */ f.jsx(ry, { asChild: !0, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        ...o,
        ref: n,
        onClick: J(t.onClick, s.onClose)
      }
    ) });
  }, "ToastClose")
), ry = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ We(function(t, n) {
  const { __scopeToast: r, altText: o, ...s } = t;
  return /* @__PURE__ */ f.jsx(
    ue.div,
    {
      "data-radix-toast-announce-exclude": "",
      "data-radix-toast-announce-alt": o || void 0,
      ...s,
      ref: n
    }
  );
}, "ToastAnnounceExclude"));
function Wf(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((r) => {
    if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), sy(r)) {
      const o = r.ariaHidden || r.hidden || r.style.display === "none", s = r.dataset.radixToastAnnounceExclude === "";
      if (!o)
        if (s) {
          const i = r.dataset.radixToastAnnounceAlt;
          i && t.push(i);
        } else
          t.push(...Wf(r));
    }
  }), t;
}
We(Wf, "getAnnounceTextContent");
function $s(e, t, n, { discrete: r }) {
  const o = n.originalEvent.currentTarget, s = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? kc(o, s) : o.dispatchEvent(s);
}
We($s, "handleAndDispatchCustomEvent");
var sm = /* @__PURE__ */ We((e, t, n = 0) => {
  const r = Math.abs(e.x), o = Math.abs(e.y), s = r > o;
  return t === zd.Left || t === zd.Right ? s && r > n : !s && o > n;
}, "isDeltaInDirection");
function oy(e = () => {
}) {
  const t = It(e);
  Le(() => {
    let n = 0, r = 0;
    return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)), () => {
      window.cancelAnimationFrame(n), window.cancelAnimationFrame(r);
    };
  }, [t]);
}
We(oy, "useNextFrame");
function sy(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
We(sy, "isHTMLElement");
function iy(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ We((r) => {
      const o = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
We(iy, "getTabbableCandidates");
function La(e) {
  const t = document.activeElement;
  return e.some((n) => n === t ? !0 : (n.focus(), document.activeElement !== t));
}
We(La, "focusFirst");
var dO = Object.defineProperty, pt = (e, t) => dO(e, "name", { value: t, configurable: !0 }), [Lf, n6] = /* @__PURE__ */ ct("Tooltip", [
  Ar
]), Vf = Ar(), uO = "TooltipProvider", fO = 700, Gd = "tooltip.open", [hO, zf] = Lf(uO), pO = /* @__PURE__ */ pt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: n = fO,
    skipDelayDuration: r = 300,
    disableHoverableContent: o = !1,
    children: s
  } = e, i = m.useRef(!0), a = m.useRef(!1), c = m.useRef(0);
  return m.useEffect(() => {
    const l = c.current;
    return () => window.clearTimeout(l);
  }, []), /* @__PURE__ */ f.jsx(
    hO,
    {
      scope: t,
      isOpenDelayedRef: i,
      delayDuration: n,
      onOpen: m.useCallback(() => {
        r <= 0 || (window.clearTimeout(c.current), i.current = !1);
      }, [r]),
      onClose: m.useCallback(() => {
        r <= 0 || (window.clearTimeout(c.current), c.current = window.setTimeout(
          () => i.current = !0,
          r
        ));
      }, [r]),
      isPointerInTransitRef: a,
      onPointerInTransitChange: m.useCallback((l) => {
        a.current = l;
      }, []),
      disableHoverableContent: o,
      children: s
    }
  );
}, "TooltipProvider"), Yd = "Tooltip", [mO, zi] = Lf(Yd), gO = /* @__PURE__ */ pt((e) => {
  const {
    __scopeTooltip: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    disableHoverableContent: i,
    delayDuration: a
  } = e, c = zf(Yd, e.__scopeTooltip), l = Vf(t), [u, d] = m.useState(null), [h, p] = m.useState(void 0), y = Ze(), C = m.useRef(0), x = i ?? c.disableHoverableContent, w = a ?? c.delayDuration, v = m.useRef(!1), [g, S] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: /* @__PURE__ */ pt((R) => {
      R ? (c.onOpen(), document.dispatchEvent(new CustomEvent(Gd))) : c.onClose(), s == null || s(R);
    }, "onChange"),
    caller: Yd
  }), b = m.useMemo(() => g ? v.current ? "delayed-open" : "instant-open" : "closed", [g]), _ = m.useCallback(() => {
    window.clearTimeout(C.current), C.current = 0, v.current = !1, S(!0);
  }, [S]), k = m.useCallback(() => {
    window.clearTimeout(C.current), C.current = 0, S(!1);
  }, [S]), M = m.useCallback(() => {
    window.clearTimeout(C.current), C.current = window.setTimeout(() => {
      v.current = !0, S(!0), C.current = 0;
    }, w);
  }, [w, S]);
  m.useEffect(() => () => {
    C.current && (window.clearTimeout(C.current), C.current = 0);
  }, []);
  const O = h ?? y;
  return /* @__PURE__ */ f.jsx(Gc, { ...l, children: /* @__PURE__ */ f.jsx(
    mO,
    {
      scope: t,
      contentId: O,
      setContentId: p,
      open: g,
      stateAttribute: b,
      trigger: u,
      onTriggerChange: d,
      onTriggerEnter: m.useCallback(() => {
        c.isOpenDelayedRef.current ? M() : _();
      }, [c.isOpenDelayedRef, M, _]),
      onTriggerLeave: m.useCallback(() => {
        x ? k() : (window.clearTimeout(C.current), C.current = 0);
      }, [k, x]),
      onOpen: _,
      onClose: k,
      disableHoverableContent: x,
      children: n
    }
  ) });
}, "Tooltip"), im = "TooltipTrigger", vO = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ pt(function(t, n) {
    const { __scopeTooltip: r, "aria-describedby": o, ...s } = t, i = zi(im, r), a = zf(im, r), c = Vf(r), l = m.useRef(null), u = xe(n, l, i.onTriggerChange), d = m.useRef(!1), h = m.useRef(!1), p = m.useCallback(() => d.current = !1, []);
    return m.useEffect(() => () => document.removeEventListener("pointerup", p), [p]), /* @__PURE__ */ f.jsx(Fi, { asChild: !0, ...c, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        "aria-describedby": i.open ? my(o, i.contentId) : o,
        "data-state": i.stateAttribute,
        ...s,
        ref: u,
        onPointerMove: J(t.onPointerMove, (y) => {
          y.pointerType !== "touch" && !h.current && !a.isPointerInTransitRef.current && (i.onTriggerEnter(), h.current = !0);
        }),
        onPointerLeave: J(t.onPointerLeave, () => {
          i.onTriggerLeave(), h.current = !1;
        }),
        onPointerDown: J(t.onPointerDown, () => {
          i.open && i.onClose(), d.current = !0, document.addEventListener("pointerup", p, { once: !0 });
        }),
        onFocus: J(t.onFocus, () => {
          d.current || i.onOpen();
        }),
        onBlur: J(t.onBlur, i.onClose),
        onClick: J(t.onClick, i.onClose)
      }
    ) });
  }, "TooltipTrigger")
), ay = "TooltipPortal", [bO, yO] = Lf(ay, {
  forceMount: void 0
}), xO = /* @__PURE__ */ pt((e) => {
  const { __scopeTooltip: t, forceMount: n, children: r, container: o } = e, s = zi(ay, t);
  return /* @__PURE__ */ f.jsx(bO, { scope: t, forceMount: n, children: /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: r }) }) });
}, "TooltipPortal"), bi = "TooltipContent", wO = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ pt(function(t, n) {
    const r = yO(bi, t.__scopeTooltip), { forceMount: o = r.forceMount, side: s = "top", ...i } = t, a = zi(bi, t.__scopeTooltip);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || a.open, children: a.disableHoverableContent ? /* @__PURE__ */ f.jsx(cy, { side: s, ...i, ref: n }) : /* @__PURE__ */ f.jsx(CO, { side: s, ...i, ref: n }) });
  }, "TooltipContent")
), CO = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ pt(function(t, n) {
  const r = zi(bi, t.__scopeTooltip), o = zf(bi, t.__scopeTooltip), s = m.useRef(null), i = xe(n, s), [a, c] = m.useState(null), { trigger: l, onClose: u } = r, d = s.current, { onPointerInTransitChange: h } = o, p = m.useCallback(() => {
    c(null), h(!1);
  }, [h]), y = m.useCallback(
    (C, x) => {
      const w = C.currentTarget, v = { x: C.clientX, y: C.clientY }, g = ly(v, w.getBoundingClientRect()), S = dy(v, g), b = uy(x.getBoundingClientRect()), _ = hy([...S, ...b]);
      c(_), h(!0);
    },
    [h]
  );
  return m.useEffect(() => () => p(), [p]), m.useEffect(() => {
    if (l && d) {
      const C = /* @__PURE__ */ pt((w) => y(w, d), "handleTriggerLeave"), x = /* @__PURE__ */ pt((w) => y(w, l), "handleContentLeave");
      return l.addEventListener("pointerleave", C), d.addEventListener("pointerleave", x), () => {
        l.removeEventListener("pointerleave", C), d.removeEventListener("pointerleave", x);
      };
    }
  }, [l, d, y, p]), m.useEffect(() => {
    if (a) {
      const C = /* @__PURE__ */ pt((x) => {
        const w = x.target, v = { x: x.clientX, y: x.clientY }, g = (l == null ? void 0 : l.contains(w)) || (d == null ? void 0 : d.contains(w)), S = !fy(v, a);
        g ? p() : S && (p(), u());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", C), () => document.removeEventListener("pointermove", C);
    }
  }, [l, d, a, u, p]), /* @__PURE__ */ f.jsx(cy, { ...t, ref: i });
}, "TooltipContentHoverable")), SO = /* @__PURE__ */ Bu("TooltipContent"), cy = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pt(function(t, n) {
    const {
      __scopeTooltip: r,
      children: o,
      "aria-label": s,
      id: i,
      onEscapeKeyDown: a,
      onPointerDownOutside: c,
      ...l
    } = t, u = zi(bi, r), d = Vf(r), { onClose: h } = u, [p, y] = m.useState(null), C = xe(n, y);
    Nc(p), m.useEffect(() => (document.addEventListener(Gd, h), () => document.removeEventListener(Gd, h)), [h]), m.useEffect(() => {
      if (u.trigger) {
        const w = /* @__PURE__ */ pt((v) => {
          v.target instanceof Node && v.target.contains(u.trigger) && h();
        }, "handleScroll");
        return window.addEventListener("scroll", w, { capture: !0 }), () => window.removeEventListener("scroll", w, { capture: !0 });
      }
    }, [u.trigger, h]);
    const { setContentId: x } = u;
    return Le(() => (x(i), () => {
      x(void 0);
    }), [i, x]), /* @__PURE__ */ f.jsx(
      ls,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: a,
        onPointerDownOutside: c,
        onFocusOutside: (w) => w.preventDefault(),
        onDismiss: h,
        children: /* @__PURE__ */ f.jsxs(
          Yc,
          {
            "data-state": u.stateAttribute,
            role: s ? void 0 : "tooltip",
            id: s ? void 0 : u.contentId,
            ...d,
            ...l,
            ref: C,
            style: {
              ...l.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ f.jsx(SO, { children: o }),
              s ? /* @__PURE__ */ f.jsx(Hu, { id: u.contentId, role: "tooltip", children: s }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function ly(e, t) {
  const n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), o = Math.abs(t.right - e.x), s = Math.abs(t.left - e.x);
  switch (Math.min(n, r, o, s)) {
    case s:
      return "left";
    case o:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
pt(ly, "getExitSideFromRect");
function dy(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push(
        { x: e.x - n, y: e.y + n },
        { x: e.x + n, y: e.y + n }
      );
      break;
    case "bottom":
      r.push(
        { x: e.x - n, y: e.y - n },
        { x: e.x + n, y: e.y - n }
      );
      break;
    case "left":
      r.push(
        { x: e.x + n, y: e.y - n },
        { x: e.x + n, y: e.y + n }
      );
      break;
    case "right":
      r.push(
        { x: e.x - n, y: e.y - n },
        { x: e.x - n, y: e.y + n }
      );
      break;
  }
  return r;
}
pt(dy, "getPaddedExitPoints");
function uy(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: o, y: r }
  ];
}
pt(uy, "getPointsFromRect");
function fy(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let s = 0, i = t.length - 1; s < t.length; i = s++) {
    const a = t[s], c = t[i], l = a.x, u = a.y, d = c.x, h = c.y;
    u > r != h > r && n < (d - l) * (r - u) / (h - u) + l && (o = !o);
  }
  return o;
}
pt(fy, "isPointInPolygon");
function hy(e) {
  const t = e.slice();
  return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), py(t);
}
pt(hy, "getHull");
function py(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    for (; t.length >= 2; ) {
      const s = t[t.length - 1], i = t[t.length - 2];
      if ((s.x - i.x) * (o.y - i.y) >= (s.y - i.y) * (o.x - i.x)) t.pop();
      else break;
    }
    t.push(o);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r];
    for (; n.length >= 2; ) {
      const s = n[n.length - 1], i = n[n.length - 2];
      if ((s.x - i.x) * (o.y - i.y) >= (s.y - i.y) * (o.x - i.x)) n.pop();
      else break;
    }
    n.push(o);
  }
  return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
pt(py, "getHullPresorted");
function my(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
pt(my, "concatAriaDescribedby");
function gy(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (n = gy(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function vy() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++) (e = arguments[n]) && (t = gy(e)) && (r && (r += " "), r += t);
  return r;
}
const am = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, cm = vy, ve = (e, t) => (n) => {
  var r;
  if ((t == null ? void 0 : t.variants) == null) return cm(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
  const { variants: o, defaultVariants: s } = t, i = Object.keys(o).map((l) => {
    const u = n == null ? void 0 : n[l], d = s == null ? void 0 : s[l];
    if (u === null) return null;
    const h = am(u) || am(d);
    return o[l][h];
  }), a = n && Object.entries(n).reduce((l, u) => {
    let [d, h] = u;
    return h === void 0 || (l[d] = h), l;
  }, {}), c = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((l, u) => {
    let { class: d, className: h, ...p } = u;
    return Object.entries(p).every((y) => {
      let [C, x] = y;
      return Array.isArray(x) ? x.includes({
        ...s,
        ...a
      }[C]) : {
        ...s,
        ...a
      }[C] === x;
    }) ? [
      ...l,
      d,
      h
    ] : l;
  }, []);
  return cm(e, i, c, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
}, _O = (e, t) => {
  const n = new Array(e.length + t.length);
  for (let r = 0; r < e.length; r++)
    n[r] = e[r];
  for (let r = 0; r < t.length; r++)
    n[e.length + r] = t[r];
  return n;
}, kO = (e, t) => ({
  classGroupId: e,
  validator: t
}), by = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
  nextPart: e,
  validators: t,
  classGroupId: n
}), oc = "-", lm = [], EO = "arbitrary..", PO = (e) => {
  const t = OO(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (i) => {
      if (i.startsWith("[") && i.endsWith("]"))
        return MO(i);
      const a = i.split(oc), c = a[0] === "" && a.length > 1 ? 1 : 0;
      return yy(a, c, t);
    },
    getConflictingClassGroupIds: (i, a) => {
      if (a) {
        const c = r[i], l = n[i];
        return c ? l ? _O(l, c) : c : l || lm;
      }
      return n[i] || lm;
    }
  };
}, yy = (e, t, n) => {
  if (e.length - t === 0)
    return n.classGroupId;
  const o = e[t], s = n.nextPart.get(o);
  if (s) {
    const l = yy(e, t + 1, s);
    if (l) return l;
  }
  const i = n.validators;
  if (i === null)
    return;
  const a = t === 0 ? e.join(oc) : e.slice(t).join(oc), c = i.length;
  for (let l = 0; l < c; l++) {
    const u = i[l];
    if (u.validator(a))
      return u.classGroupId;
  }
}, MO = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
  return r ? EO + r : void 0;
})(), OO = (e) => {
  const {
    theme: t,
    classGroups: n
  } = e;
  return RO(n, t);
}, RO = (e, t) => {
  const n = by();
  for (const r in e) {
    const o = e[r];
    Bf(o, n, r, t);
  }
  return n;
}, Bf = (e, t, n, r) => {
  const o = e.length;
  for (let s = 0; s < o; s++) {
    const i = e[s];
    DO(i, t, n, r);
  }
}, DO = (e, t, n, r) => {
  if (typeof e == "string") {
    NO(e, t, n);
    return;
  }
  if (typeof e == "function") {
    IO(e, t, n, r);
    return;
  }
  AO(e, t, n, r);
}, NO = (e, t, n) => {
  const r = e === "" ? t : xy(t, e);
  r.classGroupId = n;
}, IO = (e, t, n, r) => {
  if (TO(e)) {
    Bf(e(r), t, n, r);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(kO(n, e));
}, AO = (e, t, n, r) => {
  const o = Object.entries(e), s = o.length;
  for (let i = 0; i < s; i++) {
    const [a, c] = o[i];
    Bf(c, xy(t, a), n, r);
  }
}, xy = (e, t) => {
  let n = e;
  const r = t.split(oc), o = r.length;
  for (let s = 0; s < o; s++) {
    const i = r[s];
    let a = n.nextPart.get(i);
    a || (a = by(), n.nextPart.set(i, a)), n = a;
  }
  return n;
}, TO = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, jO = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const o = (s, i) => {
    n[s] = i, t++, t > e && (t = 0, r = n, n = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(s) {
      let i = n[s];
      if (i !== void 0)
        return i;
      if ((i = r[s]) !== void 0)
        return o(s, i), i;
    },
    set(s, i) {
      s in n ? n[s] = i : o(s, i);
    }
  };
}, Fs = "!", dm = ":", $O = [], um = (e, t, n, r, o) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: n,
  maybePostfixModifierPosition: r,
  isExternal: o
}), FO = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: n
  } = e;
  let r = (o) => {
    const s = [];
    let i = 0, a = 0, c = 0, l;
    const u = o.length;
    for (let x = 0; x < u; x++) {
      const w = o[x];
      if (i === 0 && a === 0) {
        if (w === dm) {
          s.push(o.slice(c, x)), c = x + 1;
          continue;
        }
        if (w === "/") {
          l = x;
          continue;
        }
      }
      if (w === "[") i++;
      else if (w === "]") i--;
      else if (w === "(") a++;
      else if (w === ")") a--;
      else if (w === "\\") x++;
      else if (w === '"' || w === "'")
        for (; ++x < u; ) {
          const v = o[x];
          if (v === "\\") x++;
          else if (v === w) break;
        }
    }
    const d = s.length === 0 ? o : o.slice(c);
    let h = d, p = !1;
    d.endsWith(Fs) ? (h = d.slice(0, -1), p = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      d.startsWith(Fs) && (h = d.slice(1), p = !0)
    );
    const y = p && d.startsWith(Fs) ? Fs.length : 0, C = l && l > c ? l - c - y : void 0;
    return um(s, p, h, C);
  };
  if (t) {
    const o = t + dm, s = r;
    r = (i) => i.startsWith(o) ? s(i.slice(o.length)) : um($O, !1, i, void 0, !0);
  }
  if (n) {
    const o = r;
    r = (s) => n({
      className: s,
      parseClassName: o
    });
  }
  return r;
}, WO = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((n, r) => {
    t.set(n, 1e6 + r);
  }), (n) => {
    const r = [];
    let o = [];
    for (let s = 0; s < n.length; s++) {
      const i = n[s], a = i[0] === "[", c = t.has(i);
      a || c ? (o.length > 0 && (o.sort(), r.push(...o), o = []), r.push(i)) : o.push(i);
    }
    return o.length > 0 && (o.sort(), r.push(...o)), r;
  };
}, LO = (e) => ({
  cache: jO(e.cacheSize),
  parseClassName: FO(e),
  sortModifiers: WO(e),
  postfixLookupClassGroupIds: VO(e),
  ...PO(e)
}), VO = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
  if (n)
    for (let r = 0; r < n.length; r++)
      t[n[r]] = !0;
  return t;
}, zO = /\s+/, BO = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: r,
    getConflictingClassGroupIds: o,
    sortModifiers: s,
    postfixLookupClassGroupIds: i
  } = t, a = [], c = e.trim().split(zO);
  let l = "";
  for (let u = c.length - 1; u >= 0; u -= 1) {
    const d = c[u], {
      isExternal: h,
      modifiers: p,
      hasImportantModifier: y,
      baseClassName: C,
      maybePostfixModifierPosition: x
    } = n(d);
    if (h) {
      l = d + (l.length > 0 ? " " + l : l);
      continue;
    }
    let w = !!x, v;
    if (w) {
      const k = C.substring(0, x);
      v = r(k);
      const M = v && i[v] ? r(C) : void 0;
      M && M !== v && (v = M, w = !1);
    } else
      v = r(C);
    if (!v) {
      if (!w) {
        l = d + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (v = r(C), !v) {
        l = d + (l.length > 0 ? " " + l : l);
        continue;
      }
      w = !1;
    }
    const g = p.length === 0 ? "" : p.length === 1 ? p[0] : s(p).join(":"), S = y ? g + Fs : g, b = S + v;
    if (a.indexOf(b) > -1)
      continue;
    a.push(b);
    const _ = o(v, w);
    for (let k = 0; k < _.length; ++k) {
      const M = _[k];
      a.push(S + M);
    }
    l = d + (l.length > 0 ? " " + l : l);
  }
  return l;
}, HO = (...e) => {
  let t = 0, n, r, o = "";
  for (; t < e.length; )
    (n = e[t++]) && (r = wy(n)) && (o && (o += " "), o += r);
  return o;
}, wy = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = wy(e[r])) && (n && (n += " "), n += t);
  return n;
}, fm = (e, ...t) => {
  let n, r, o, s;
  const i = (c) => {
    const l = t.reduce((u, d) => d(u), e());
    return n = LO(l), r = n.cache.get, o = n.cache.set, s = a, a(c);
  }, a = (c) => {
    const l = r(c);
    if (l)
      return l;
    const u = BO(c, n);
    return o(c, u), u;
  };
  return s = i, (...c) => s(HO(...c));
}, GO = [], dt = (e) => {
  const t = (n) => n[e] || GO;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, Cy = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Sy = /^\((?:(\w[\w-]*):)?(.+)\)$/i, YO = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, UO = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, KO = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, qO = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, _y = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, XO = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, ZO = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, QO = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, gr = (e) => YO.test(e), Se = (e) => !!e && !Number.isNaN(Number(e)), kn = (e) => !!e && Number.isInteger(Number(e)), Hl = (e) => e.endsWith("%") && Se(e.slice(0, -1)), qn = (e) => UO.test(e), ky = () => !0, JO = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (KO.test(e) || qO.test(e)) && !_y.test(e)
), eR = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  XO.test(e) && !_y.test(e)
), Hf = () => !1, tR = (e) => ZO.test(e), nR = (e) => QO.test(e), rR = (e) => !ae(e) && !ce(e), oR = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), sR = (e) => ur(e, My, Hf), ae = (e) => Cy.test(e), Vr = (e) => ur(e, Oy, JO), iR = (e) => ur(e, Ry, eR), aR = (e) => ur(e, vR, Se), cR = (e) => ur(e, Ny, ky), lR = (e) => ur(e, Dy, Hf), dR = (e) => ur(e, Ey, Hf), uR = (e) => ur(e, Py, nR), pa = (e) => ur(e, Iy, tR), ce = (e) => Sy.test(e), So = (e) => $r(e, Oy), fR = (e) => $r(e, Ry, !0), hR = (e) => $r(e, Dy), hm = (e) => $r(e, Ey), pR = (e) => $r(e, My), mR = (e) => $r(e, Py), ma = (e) => $r(e, Iy, !0), gR = (e) => $r(e, Ny, !0), ur = (e, t, n) => {
  const r = Cy.exec(e);
  return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, $r = (e, t, n = !1) => {
  const r = Sy.exec(e);
  return r ? r[1] ? t(r[1]) : n : !1;
}, Ey = (e) => e === "position" || e === "percentage", Py = (e) => e === "image" || e === "url", My = (e) => e === "length" || e === "size" || e === "bg-size", Oy = (e) => e === "length", Ry = (e) => e !== "color", vR = (e) => e === "number", Dy = (e) => e === "family-name", Ny = (e) => e === "number" || e === "weight", Iy = (e) => e === "shadow", pm = () => {
  const e = dt("color"), t = dt("font"), n = dt("text"), r = dt("font-weight"), o = dt("tracking"), s = dt("leading"), i = dt("breakpoint"), a = dt("container"), c = dt("spacing"), l = dt("radius"), u = dt("shadow"), d = dt("inset-shadow"), h = dt("text-shadow"), p = dt("drop-shadow"), y = dt("blur"), C = dt("perspective"), x = dt("aspect"), w = dt("ease"), v = dt("animate"), g = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], S = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], b = () => [...S(), ce, ae], _ = () => ["auto", "hidden", "clip", "visible", "scroll"], k = () => ["auto", "contain", "none"], M = () => [ce, ae, c], O = () => [gr, "full", "auto", ...M()], R = () => [kn, "none", "subgrid", ce, ae], I = () => ["auto", {
    span: ["full", kn, ce, ae]
  }, kn, ce, ae], N = () => [kn, "auto", ce, ae], T = () => ["auto", "min", "max", "fr", Se, ce, ae], V = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], L = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], D = () => ["auto", ...M()], G = () => [gr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...M()], z = () => [a, gr, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...M()], B = () => [gr, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...M()], j = () => [e, ce, ae], H = () => [...S(), hm, dR, {
    position: [ce, ae]
  }], P = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], F = () => ["auto", "cover", "contain", pR, sR, {
    size: [ce, ae]
  }], q = () => [Hl, So, Vr], W = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    l,
    ce,
    ae
  ], $ = () => ["", Se, So, Vr], U = () => ["solid", "dashed", "dotted", "double"], le = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], X = () => [Se, Hl, fR, iR], K = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    y,
    ce,
    ae
  ], be = () => ["none", Se, ce, ae], ye = () => ["none", Se, ce, ae], ne = () => [Se, ce, ae], de = () => [gr, "full", ...M()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [qn],
      breakpoint: [qn],
      color: [ky],
      container: [qn],
      "drop-shadow": [qn],
      ease: ["in", "out", "in-out"],
      font: [rR],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [qn],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [qn],
      shadow: [qn],
      spacing: ["px", Se],
      text: [qn],
      "text-shadow": [qn],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", gr, ae, ce, x]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", ce, ae]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [oR],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Se, "auto", ae, ce, a]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": g()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": g()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", ce, ae]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: b()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: _()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": _()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": _()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: k()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": k()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": k()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: O()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": O()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": O()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": O(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: O()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": O(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: O()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": O()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": O()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: O()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: O()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: O()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: O()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [kn, "auto", ce, ae]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [gr, "full", "auto", a, ...M()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [Se, gr, "auto", "initial", "none", ce, ae]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Se, ce, ae]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Se, ce, ae]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [kn, "first", "last", "none", ce, ae]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": R()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: I()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": N()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": N()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": R()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: I()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": N()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": N()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": T()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": T()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: M()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": M()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": M()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...V(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...L(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...L()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...V()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...L(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...L(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": V()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...L(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...L()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: M()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: M()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: M()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: M()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: M()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: M()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: M()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: M()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: M()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: M()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: M()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: D()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: D()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: D()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: D()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: D()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: D()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: D()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: D()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: D()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: D()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: D()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": M()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": M()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: G()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...z()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...z()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...z()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...B()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...B()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...B()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [a, "screen", ...G()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          a,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...G()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          a,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [i]
          },
          ...G()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...G()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...G()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...G()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", n, So, Vr]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [r, gR, cR]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Hl, ce, ae]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [hR, lR, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [ce, ae]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [o, ce, ae]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Se, "none", ce, ae]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          s,
          ...M()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", ce, ae]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", ce, ae]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: j()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: j()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...U(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Se, "from-font", "auto", So, hm, Vr]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: j()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [Se, "auto", ce, ae]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: M()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [kn, ce, ae]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ce, ae]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", ce, ae]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: H()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: P()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: F()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, kn, ce, ae],
          radial: ["", ce, ae],
          conic: ["", kn, ce, ae]
        }, mR, uR]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: j()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: q()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: q()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: q()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: j()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: j()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: j()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: W()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": W()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": W()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": W()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": W()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": W()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": W()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": W()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": W()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": W()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": W()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": W()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": W()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": W()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": W()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: $()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": $()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": $()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": $()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": $()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": $()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": $()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": $()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": $()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": $()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": $()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": $()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": $()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...U(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...U(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: j()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": j()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": j()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": j()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": j()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": j()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": j()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": j()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": j()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": j()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": j()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: j()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...U(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Se, ce, ae]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Se, So, Vr]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: j()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          u,
          ma,
          pa
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: j()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", d, ma, pa]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": j()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: $()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: j()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Se, Vr]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": j()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": $()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": j()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", h, ma, pa]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": j()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [Se, ce, ae]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...le(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": le()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [Se, ce, ae]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": X()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": X()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": j()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": j()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": X()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": X()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": j()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": j()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": X()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": X()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": j()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": j()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": X()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": X()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": j()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": j()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": X()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": X()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": j()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": j()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": X()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": X()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": j()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": j()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": X()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": X()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": j()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": j()
      }],
      "mask-image-radial": [{
        "mask-radial": [ce, ae]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": X()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": X()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": j()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": j()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": b()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Se, ce, ae]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": X()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": X()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": j()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": j()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: H()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: P()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: F()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", ce, ae]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          ce,
          ae
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: K()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [Se, ce, ae]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Se, ce, ae]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          p,
          ma,
          pa
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": j()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", Se, ce, ae]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Se, ce, ae]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Se, ce, ae]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Se, ce, ae]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Se, ce, ae]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          ce,
          ae
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": K()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [Se, ce, ae]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Se, ce, ae]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Se, ce, ae]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Se, ce, ae]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Se, ce, ae]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Se, ce, ae]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Se, ce, ae]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Se, ce, ae]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": M()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": M()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": M()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", ce, ae]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [Se, "initial", ce, ae]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", w, ce, ae]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Se, ce, ae]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", v, ce, ae]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [C, ce, ae]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": b()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: be()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": be()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": be()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": be()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ye()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ye()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ye()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ye()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: ne()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": ne()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": ne()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [ce, ae, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: b()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: de()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": de()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": de()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": de()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [kn, ce, ae]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: j()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: j()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ce, ae]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": j()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": j()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": M()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": M()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": M()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": M()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": M()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": M()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": M()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": M()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": M()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": M()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": M()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": M()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": M()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": M()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": M()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": M()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": M()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": M()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": M()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": M()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": M()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": M()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", ce, ae]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...j()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Se, So, Vr, aR]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...j()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, bR = (e, {
  cacheSize: t,
  prefix: n,
  experimentalParseClassName: r,
  extend: o = {},
  override: s = {}
}) => (Io(e, "cacheSize", t), Io(e, "prefix", n), Io(e, "experimentalParseClassName", r), ga(e.theme, s.theme), ga(e.classGroups, s.classGroups), ga(e.conflictingClassGroups, s.conflictingClassGroups), ga(e.conflictingClassGroupModifiers, s.conflictingClassGroupModifiers), Io(e, "postfixLookupClassGroups", s.postfixLookupClassGroups), Io(e, "orderSensitiveModifiers", s.orderSensitiveModifiers), va(e.theme, o.theme), va(e.classGroups, o.classGroups), va(e.conflictingClassGroups, o.conflictingClassGroups), va(e.conflictingClassGroupModifiers, o.conflictingClassGroupModifiers), Ud(e, o, "postfixLookupClassGroups"), Ud(e, o, "orderSensitiveModifiers"), e), Io = (e, t, n) => {
  n !== void 0 && (e[t] = n);
}, ga = (e, t) => {
  if (t)
    for (const n in t)
      Io(e, n, t[n]);
}, va = (e, t) => {
  if (t)
    for (const n in t)
      Ud(e, t, n);
}, Ud = (e, t, n) => {
  const r = t[n];
  r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, yR = (e, ...t) => typeof e == "function" ? fm(pm, e, ...t) : fm(() => bR(pm(), e), ...t), xR = [
  "xxxs",
  "xxs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "xxl",
  "xxxl"
], wR = yR({
  extend: {
    theme: {
      spacing: [...xR]
    },
    classGroups: {
      "bg-image": [{ bg: ["row-overlay-fade"] }],
      z: [
        {
          z: [
            "slight",
            "sticky-content",
            "sticky-bar",
            "page-header",
            "navigation",
            "floating",
            "action-bar",
            "drawer",
            "dialog",
            "dropdown",
            "tooltip",
            "toast",
            "max"
          ]
        }
      ]
    }
  }
}), A = (...e) => wR(vy(e)), bt = (e, t = {}) => {
  if (!e) return null;
  const { size: n = 16, className: r } = t;
  if (typeof e == "function") {
    const o = e;
    return E.createElement(o, { size: n, className: r });
  }
  if (typeof e == "object" && e && "$$typeof" in e && "render" in e && typeof e.render == "function") {
    const o = e;
    return E.createElement(o, { size: n, className: r });
  }
  return e;
}, Ay = (e, t) => {
  if (typeof e == "string" || typeof e == "number") return e;
  if (e !== null && typeof e == "object" && "id" in e) {
    const { id: n } = e;
    if (typeof n == "string" || typeof n == "number") return n;
  }
  throw new Error(
    `${t}: values must be strings, numbers, or objects with a string or number \`id\`. Pass \`getItemValue\` for any other shape.`
  );
}, CR = ve(
  `bg-surface-primary border-divider-default shadow-overlay text-body-primary
  py-xxs rounded-md z-dropdown min-w-32 overflow-hidden`,
  {
    variants: {
      size: {
        sm: "min-w-32",
        md: "min-w-48",
        lg: "min-w-64"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
), SR = ve(
  `focus:bg-interactive-neutral-hover px-md min-h-10 py-1.5 relative flex
  cursor-pointer items-center transition-colors outline-none select-none
  data-[disabled]:pointer-events-none data-[disabled]:opacity-50`,
  {
    variants: {
      intent: {
        default: "text-body-primary hover:bg-interactive-neutral-hover",
        danger: `text-interactive-alert-default
        hover:bg-interactive-neutral-alert-hover`
      }
    },
    defaultVariants: {
      intent: "default"
    }
  }
), sc = E.forwardRef(
  ({
    children: e,
    onSelect: t,
    disabled: n,
    intent: r = "default",
    icon: o,
    className: s,
    asChild: i = !1,
    ...a
  }, c) => {
    const l = {
      ref: c,
      asChild: i,
      className: A(SR({ intent: r }), s),
      ...a
    };
    return t !== void 0 && (l.onSelect = t), n !== void 0 && (l.disabled = n), i ? /* @__PURE__ */ f.jsx(Zp, { ...l, children: e }) : /* @__PURE__ */ f.jsxs(Zp, { ...l, children: [
      bt(o, { size: 16, className: "mr-xs" }),
      e
    ] });
  }
);
sc.displayName = "DropdownItem";
const _R = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  KE,
  {
    ref: n,
    className: A(
      "border-divider-default -mx-xxs my-0 h-px border-b",
      e
    ),
    ...t
  }
));
_R.displayName = "DropdownSeparator";
const kR = E.forwardRef(({ children: e, className: t, ...n }, r) => /* @__PURE__ */ f.jsx(
  UE,
  {
    ref: r,
    className: A(
      "text-body-secondary px-xs py-1.5 text-sm font-semibold",
      t
    ),
    ...n,
    children: e
  }
));
kR.displayName = "DropdownLabel";
const ol = E.forwardRef(({ className: e, size: t, sideOffset: n = 4, ...r }, o) => /* @__PURE__ */ f.jsx(HE, { children: /* @__PURE__ */ f.jsx(
  YE,
  {
    ref: o,
    className: A(CR({ size: t }), e),
    sideOffset: n,
    ...r
  }
) }));
ol.displayName = "DropdownContent";
const sl = ({
  children: e,
  open: t,
  onOpenChange: n,
  modal: r = !0,
  ...o
}) => {
  const s = {
    modal: r,
    ...o
  };
  return t !== void 0 && (s.open = t), n !== void 0 && (s.onOpenChange = n), /* @__PURE__ */ f.jsx(VE, { ...s, children: e });
};
sl.displayName = "Dropdown";
const il = E.forwardRef(({ className: e, asChild: t = !1, ...n }, r) => /* @__PURE__ */ f.jsx(
  BE,
  {
    ref: r,
    asChild: t,
    className: e,
    ...n
  }
));
il.displayName = "DropdownTrigger";
const r6 = ({
  userName: e,
  loggedAsRole: t,
  children: n,
  className: r = ""
}) => /* @__PURE__ */ f.jsx("div", { className: r, children: /* @__PURE__ */ f.jsxs(sl, { children: [
  /* @__PURE__ */ f.jsx(
    il,
    {
      asChild: !0,
      className: `rounded-sm bg-surface-tertiary ring-interactive-focused
            cursor-pointer hover:ring-4 data-[state=open]:ring-4`,
      children: /* @__PURE__ */ f.jsxs("div", { className: "group gap-0.5 h-6.5 py-0 px-2 flex items-center", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "gap-0.5 flex flex-1 items-center", children: [
          /* @__PURE__ */ f.jsx(rC, { size: 16, className: "flex-[0_0_16px]" }),
          /* @__PURE__ */ f.jsx("span", { className: "text-sm text-body-primary", children: e })
        ] }),
        /* @__PURE__ */ f.jsx(
          Ni,
          {
            size: 16,
            className: `text-shape-light flex-[0_0_16px]
                group-data-[state=open]:rotate-180`
          }
        )
      ] })
    }
  ),
  /* @__PURE__ */ f.jsxs(ol, { align: "end", className: "py-0 min-w-auto", children: [
    /* @__PURE__ */ f.jsxs(
      "p",
      {
        className: `h-6.75 px-3 py-0 text-sm font-medium leading-6.75
              text-body-success border-b-surface-default border-b text-center`,
        children: [
          /* @__PURE__ */ f.jsx(
            "span",
            {
              className: `bg-shape-accent-lime-soft w-2 h-2 mr-1 inline-block
                rounded-[50%]`
            }
          ),
          t
        ]
      }
    ),
    n
  ] })
] }) }), Ty = E.forwardRef(
  ({
    type: e = "multiple",
    collapsible: t = !0,
    value: n,
    defaultValue: r,
    onValueChange: o,
    ...s
  }, i) => e === "single" ? /* @__PURE__ */ f.jsx(
    kp,
    {
      ref: i,
      type: "single",
      collapsible: t,
      ...n !== void 0 && { value: n },
      ...r !== void 0 && {
        defaultValue: r
      },
      ...o !== void 0 && {
        onValueChange: o
      },
      ...s
    }
  ) : /* @__PURE__ */ f.jsx(
    kp,
    {
      ref: i,
      type: "multiple",
      ...n !== void 0 && { value: n },
      ...r !== void 0 && {
        defaultValue: r
      },
      ...o !== void 0 && {
        onValueChange: o
      },
      ...s
    }
  )
);
Ty.displayName = "Accordion";
const jy = E.forwardRef(
  ({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
    fS,
    {
      ref: n,
      className: A(
        `bg-surface-primary rounded-sm mt-2 first:mt-0 overflow-hidden
        data-[disabled]:opacity-30`,
        e
      ),
      ...t
    }
  )
);
jy.displayName = "AccordionItem";
const $y = E.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx(pS, { className: "flex", children: /* @__PURE__ */ f.jsxs(
  mS,
  {
    ref: r,
    className: A(
      `text-body-primary py-sm px-md text-lg font-bold
        focus-visible:ring-interactive-focused flex flex-1 items-center
        justify-between leading-[1.2] transition-all focus-visible:ring-4
        focus-visible:outline-none data-[disabled]:pointer-events-none
        [&[data-state=open]>svg]:rotate-180`,
      e
    ),
    ...n,
    children: [
      t,
      /* @__PURE__ */ f.jsx(
        Ni,
        {
          size: 22,
          className: `text-shape-primary shrink-0 transition-transform
          duration-200`
        }
      )
    ]
  }
) }));
$y.displayName = "AccordionTrigger";
const Fy = E.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx(
  vS,
  {
    ref: r,
    className: A(
      "text-body-secondary px-md pt-xs pb-md overflow-hidden",
      e
    ),
    ...n,
    children: t
  }
));
Fy.displayName = "AccordionContent";
const o6 = Object.assign(Ty, {
  Item: jy,
  Trigger: $y,
  Content: Fy
}), mm = ve(
  `px-xxs text-xs font-bold h-4.5 relative inline-flex flex-shrink-0
  items-center justify-center leading-none`,
  {
    variants: {
      intent: {
        default: `rounded-sm bg-shape-accent-lime-pale
        text-shape-interactive-primary-selected`,
        new: "rounded-sm text-accent-purple-soft bg-shape-accent-purple-pale",
        autofill: "rounded-sm bg-shape-accent-green-pale text-accent-green-soft",
        danger: `rounded-sm border-interactive-alert-default text-body-alert
        pl-4.5 border border-dashed`
      }
    },
    defaultVariants: {
      intent: "default"
    }
  }
), ER = E.forwardRef(
  ({
    intent: e = "default",
    icon: t,
    className: n,
    children: r,
    asChild: o = !1,
    ...s
  }, i) => {
    const c = t || (e === "danger" ? iC : void 0);
    return o ? /* @__PURE__ */ f.jsx(
      ao,
      {
        className: A(mm({ intent: e }), n),
        ref: i,
        ...s,
        children: r
      }
    ) : /* @__PURE__ */ f.jsxs(
      "span",
      {
        className: A(mm({ intent: e }), n),
        ref: i,
        ...s,
        children: [
          e === "danger" && c && bt(c, {
            className: "w-3 h-3 absolute left-1 top-1/2 transform -translate-y-1/2"
          }),
          r
        ]
      }
    );
  }
);
ER.displayName = "Badge";
const PR = ve("gap-xxs flex items-center", {
  variants: {
    size: {
      sm: "text-sm",
      md: "text-md"
    }
  },
  defaultVariants: {
    size: "sm"
  }
}), ba = ve(
  `text-body-primary hover:text-interactive-primary-hover
  focus-visible:ring-interactive-focused rounded truncate overflow-hidden
  transition-colors focus-visible:ring-2 focus-visible:outline-none`,
  {
    variants: {
      isActive: {
        true: "text-body-primary font-normal cursor-default",
        false: "text-body-primary cursor-pointer underline"
      }
    },
    defaultVariants: {
      isActive: !1
    }
  }
), MR = ve("text-shape-primary flex-shrink-0", {
  variants: {
    size: {
      sm: "size-4",
      md: "size-5"
    }
  },
  defaultVariants: {
    size: "sm"
  }
}), OR = E.forwardRef(
  ({
    items: e,
    size: t,
    separator: n = Fu,
    maxItems: r,
    className: o,
    "aria-label": s = "breadcrumb",
    ...i
  }, a) => {
    let c = e;
    if (r && e.length > r) {
      const l = e[0], u = e.slice(-(r - 1));
      c = [l, { label: "…" }, ...u];
    }
    return /* @__PURE__ */ f.jsx(
      "nav",
      {
        ref: a,
        "aria-label": s,
        className: A(PR({ size: t }), o),
        ...i,
        children: /* @__PURE__ */ f.jsx("ol", { className: "gap-xxs m-0 p-0 min-w-0 flex list-none items-center", children: c.map((l, u) => {
          const d = u === c.length - 1, h = l.label === "…";
          return /* @__PURE__ */ f.jsxs(E.Fragment, { children: [
            /* @__PURE__ */ f.jsx("li", { className: "min-w-0 flex items-center", children: h ? /* @__PURE__ */ f.jsx(
              "span",
              {
                className: A(ba({ isActive: !0 })),
                children: l.label
              }
            ) : l.asChild ? /* @__PURE__ */ f.jsx(
              ao,
              {
                onClick: l.onClick,
                className: A(
                  ba({ isActive: d })
                ),
                "aria-current": d ? "page" : void 0,
                children: l.label
              }
            ) : l.href || l.onClick ? /* @__PURE__ */ f.jsx(
              "a",
              {
                href: l.href,
                onClick: l.onClick,
                className: A(
                  ba({ isActive: d })
                ),
                "aria-current": d ? "page" : void 0,
                children: l.label
              }
            ) : /* @__PURE__ */ f.jsx(
              "span",
              {
                className: A(ba({ isActive: !0 })),
                "aria-current": d ? "page" : void 0,
                children: l.label
              }
            ) }),
            !d && /* @__PURE__ */ f.jsx(
              "li",
              {
                className: "flex items-center",
                "aria-hidden": "true",
                role: "presentation",
                children: /* @__PURE__ */ f.jsx(
                  n,
                  {
                    className: A(MR({ size: t }))
                  }
                )
              }
            )
          ] }, `${l.label}-${u}`);
        }) })
      }
    );
  }
);
OR.displayName = "Breadcrumbs";
const RR = ve(
  "bg-surface-disabled rounded relative w-full overflow-hidden",
  {
    variants: {
      size: {
        sm: "h-1",
        md: "h-2"
      }
    },
    defaultVariants: {
      size: "sm"
    }
  }
), Wy = E.forwardRef(
  ({
    value: e,
    max: t = 100,
    indeterminate: n = !1,
    size: r = "sm",
    className: o,
    ...s
  }, i) => /* @__PURE__ */ f.jsx(
    uP,
    {
      ref: i,
      className: A(RR({ size: r }), o),
      value: e,
      max: t,
      ...s,
      children: /* @__PURE__ */ f.jsx(
        hP,
        {
          className: A(
            "bg-shape-interactive-primary-default h-full transition-transform",
            {
              "animate-indeterminate": n
            }
          ),
          style: n ? void 0 : { transform: `translateX(-${100 - e / t * 100}%)` }
        }
      )
    }
  )
);
Wy.displayName = "ProgressIndicator.Linear";
const DR = ve("flex items-center", {
  variants: {
    size: {
      sm: "gap-x-xs",
      md: "gap-x-md gap-y-md"
    },
    layout: {
      row: "flex-row",
      column: "flex-col"
    }
  },
  defaultVariants: {
    size: "md",
    layout: "row"
  }
}), NR = {
  sm: "h-5 w-5",
  md: "h-9 w-9"
}, ic = {
  sm: 12,
  md: 10
}, gm = {
  sm: (50 - ic.sm / 2).toString(),
  md: (50 - ic.md / 2).toString()
}, Ly = E.forwardRef(
  ({ layout: e = "row", size: t = "md", children: n, className: r, ...o }, s) => /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: s,
      role: "status",
      className: A(DR({ size: t, layout: e }), r),
      ...o,
      children: [
        /* @__PURE__ */ f.jsxs(
          "svg",
          {
            width: "100",
            height: "100",
            viewBox: "0 0 100 100",
            fill: "currentColor",
            xmlns: "http://www.w3.org/2000/svg",
            className: A(NR[t], "animate-spin text-transparent"),
            children: [
              /* @__PURE__ */ f.jsx(
                "circle",
                {
                  cx: "50",
                  cy: "50",
                  r: gm[t],
                  stroke: "var(--token-color-shape-accent-gray-pale)",
                  strokeWidth: ic[t]
                }
              ),
              /* @__PURE__ */ f.jsx(
                "circle",
                {
                  cx: "50",
                  cy: "50",
                  r: gm[t],
                  stroke: "var(--token-color-shape-interactive-primary-default)",
                  strokeWidth: ic[t],
                  strokeLinecap: "round",
                  strokeDasharray: "141.37 282.74",
                  strokeDashoffset: "0"
                }
              )
            ]
          }
        ),
        n
      ]
    }
  )
);
Ly.displayName = "ProgressIndicator.Circular";
const al = {
  Linear: Wy,
  Circular: Ly
}, Gl = ve(
  `gap-xxs rounded font-normal box-border inline-flex shrink-0 cursor-pointer
  items-center justify-center border whitespace-nowrap decoration-1
  focus-visible:ring-4 focus-visible:outline-none disabled:cursor-not-allowed
  disabled:no-underline`,
  {
    variants: {
      intent: {
        primary: `bg-interactive-primary-default text-interactive-inverse
        hover:bg-interactive-primary-hover active:bg-interactive-primary-active
        disabled:text-interactive-disabled disabled:bg-interactive-disabled
        border-transparent`,
        secondary: `bg-interactive-neutral-default
        text-interactive-primary-default hover:bg-interactive-neutral-hover
        active:bg-interactive-neutral-active disabled:bg-interactive-disabled
        disabled:text-interactive-disabled
        enabled:border-interactive-primary-default border`,
        tertiary: `bg-interactive-neutral-default text-interactive-heavy
        hover:bg-interactive-neutral-hover active:bg-interactive-neutral-active
        enabled:border-interactive-default disabled:bg-interactive-disabled
        disabled:text-interactive-disabled border`,
        text: `text-interactive-primary-default
        hover:text-interactive-primary-hover hover:bg-interactive-neutral-hover
        active:bg-interactive-neutral-active
        active:text-interactive-primary-active
        disabled:text-interactive-disabled border-transparent
        disabled:bg-transparent`
      },
      danger: {
        true: "focus-visible:ring-interactive-alert-focused",
        false: "focus-visible:ring-interactive-focused"
      },
      size: {
        icon: "",
        // To be used with icon-only buttons only
        xs: "px-sm h-8 min-w-15",
        sm: "px-md h-10 min-w-20",
        md: "min-w-24 h-11.5",
        lg: "h-14 min-w-34 text-lg",
        xl: "h-17 min-w-43 text-xl"
      },
      iconOnly: {
        true: "min-w-0 p-0! aspect-square h-auto"
      },
      textOnly: {
        true: ""
      }
    },
    compoundVariants: [
      {
        iconOnly: !0,
        intent: "text",
        class: "text-shape-interactive-primary-default"
      },
      { textOnly: !0, size: "md", class: "px-lg" },
      { textOnly: !0, size: "lg", class: "px-xl" },
      { textOnly: !0, size: "xl", class: "px-xxl" },
      { iconOnly: !1, size: "md", class: "px-lg" },
      { iconOnly: !1, size: "lg", class: "px-xl" },
      { iconOnly: !1, size: "xl", class: "px-xxl" },
      { iconOnly: !1, size: "icon", class: "px-sm h-8 min-w-15 text-sm" },
      // Fallback, should only be used with icon only
      { iconOnly: !0, size: "icon", class: "p-0" },
      { iconOnly: !0, size: "xs", class: "size-8" },
      { iconOnly: !0, size: "sm", class: "size-10" },
      { iconOnly: !0, size: "md", class: "size-11.5" },
      { iconOnly: !0, size: "lg", class: "size-14" },
      { iconOnly: !0, size: "xl", class: "size-17" },
      {
        intent: "primary",
        danger: !0,
        class: `bg-interactive-alert-default hover:bg-interactive-alert-hover
        active:bg-interactive-alert-active`
      },
      {
        intent: "secondary",
        danger: !0,
        class: `bg-interactive-neutral-default text-interactive-alert-default
        hover:bg-interactive-neutral-alert-active
        active:bg-interactive-neutral-alert-active
        enabled:border-interactive-alert-default`
      },
      {
        intent: "tertiary",
        danger: !0,
        class: `text-interactive-alert-default
        hover:bg-interactive-neutral-alert-hover
        active:bg-interactive-neutral-alert-active border-none`
      },
      {
        intent: "text",
        danger: !0,
        class: `text-interactive-alert-default
        hover:text-interactive-alert-hover
        hover:bg-interactive-neutral-alert-hover
        active:bg-interactive-neutral-alert-active
        active:text-interactive-alert-active`
      }
    ],
    defaultVariants: {
      intent: "primary",
      size: "md"
    }
  }
), ya = ve("", {
  variants: {
    text: {
      true: ""
    },
    iconOnly: {
      true: ""
    },
    size: {
      icon: "size-4",
      xs: "size-4",
      sm: "size-5",
      md: "size-5",
      lg: "size-6",
      xl: "size-7"
    }
  },
  defaultVariants: {
    size: "md"
  }
}), Ke = E.forwardRef(
  ({
    intent: e,
    size: t,
    className: n,
    icon: r,
    trailingIcon: o,
    asChild: s = !1,
    loading: i = !1,
    danger: a = !1,
    children: c,
    ...l
  }, u) => {
    const d = s ? ao : "button", h = !!((r || o) && !c && !(r && o)), p = !!(c && !r && !o), y = i || l.disabled;
    return i ? /* @__PURE__ */ f.jsxs(
      d,
      {
        ref: u,
        className: A(
          Gl({ intent: e, size: t, iconOnly: h, textOnly: p, danger: a }),
          "relative",
          n
        ),
        ...l,
        disabled: y,
        children: [
          /* @__PURE__ */ f.jsxs("span", { className: "gap-xxs invisible flex items-center", children: [
            bt(r, {
              className: A(
                ya({ size: t, iconOnly: h, text: e === "text" })
              )
            }),
            c,
            bt(o, {
              className: A(
                ya({ size: t, iconOnly: h, text: e === "text" })
              )
            })
          ] }),
          /* @__PURE__ */ f.jsx("span", { className: "inset-0 absolute flex items-center justify-center", children: /* @__PURE__ */ f.jsx(al.Circular, { size: "sm", layout: "row" }) })
        ]
      }
    ) : r || o ? /* @__PURE__ */ f.jsxs(
      d,
      {
        ref: u,
        className: A(
          Gl({ intent: e, size: t, iconOnly: h, textOnly: p, danger: a }),
          n
        ),
        ...l,
        disabled: y,
        children: [
          bt(r, {
            className: A(
              ya({ size: t, iconOnly: h, text: e === "text" })
            )
          }),
          c,
          bt(o, {
            className: A(
              ya({ size: t, iconOnly: h, text: e === "text" })
            )
          })
        ]
      }
    ) : /* @__PURE__ */ f.jsx(
      d,
      {
        ref: u,
        className: A(
          Gl({ intent: e, size: t, textOnly: p, danger: a }),
          n
        ),
        children: c,
        ...l,
        disabled: y
      }
    );
  }
);
Ke.displayName = "Button";
function IR(e, t, n = "long") {
  return new Intl.DateTimeFormat("en-US", {
    // Enforces engine to render the time. Without the option JavaScriptCore omits it.
    hour: "numeric",
    timeZone: e,
    timeZoneName: n
  }).format(t).split(/\s/g).slice(2).join(" ");
}
const Yl = {}, Ws = {};
function Qr(e, t) {
  try {
    const r = (Yl[e] || (Yl[e] = new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      timeZoneName: "longOffset"
    }).format))(t).split("GMT")[1];
    return r in Ws ? Ws[r] : vm(r, r.split(":"));
  } catch {
    if (e in Ws) return Ws[e];
    const n = e == null ? void 0 : e.match(AR);
    return n ? vm(e, n.slice(1)) : NaN;
  }
}
const AR = /([+-]\d\d):?(\d\d)?/;
function vm(e, t) {
  const n = +(t[0] || 0), r = +(t[1] || 0), o = +(t[2] || 0) / 60;
  return Ws[e] = n * 60 + r > 0 ? n * 60 + r + o : n * 60 - r - o;
}
class In extends Date {
  //#region static
  constructor(...t) {
    super(), t.length > 1 && typeof t[t.length - 1] == "string" && (this.timeZone = t.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(Qr(this.timeZone, this)) ? this.setTime(NaN) : t.length ? typeof t[0] == "number" && (t.length === 1 || t.length === 2 && typeof t[1] != "number") ? this.setTime(t[0]) : typeof t[0] == "string" ? this.setTime(+new Date(t[0])) : t[0] instanceof Date ? this.setTime(+t[0]) : (this.setTime(+new Date(...t)), Vy(this), Kd(this)) : this.setTime(Date.now());
  }
  static tz(t, ...n) {
    return n.length ? new In(...n, t) : new In(Date.now(), t);
  }
  //#endregion
  //#region time zone
  withTimeZone(t) {
    return new In(+this, t);
  }
  getTimezoneOffset() {
    const t = -Qr(this.timeZone, this);
    return t > 0 ? Math.floor(t) : Math.ceil(t);
  }
  //#endregion
  //#region time
  setTime(t) {
    return Date.prototype.setTime.apply(this, arguments), Kd(this), +this;
  }
  //#endregion
  //#region date-fns integration
  [Symbol.for("constructDateFrom")](t) {
    return new In(+new Date(t), this.timeZone);
  }
  //#endregion
}
const bm = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
  if (!bm.test(e)) return;
  const t = e.replace(bm, "$1UTC");
  In.prototype[t] && (e.startsWith("get") ? In.prototype[e] = function() {
    return this.internal[t]();
  } : (In.prototype[e] = function() {
    return Date.prototype[t].apply(this.internal, arguments), TR(this), +this;
  }, In.prototype[t] = function() {
    return Date.prototype[t].apply(this, arguments), Kd(this), +this;
  }));
});
function Kd(e) {
  e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-Qr(e.timeZone, e) * 60));
}
function TR(e) {
  Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), Vy(e);
}
function Vy(e) {
  const t = Qr(e.timeZone, e), n = t > 0 ? Math.floor(t) : Math.ceil(t), r = /* @__PURE__ */ new Date(+e);
  r.setUTCHours(r.getUTCHours() - 1);
  const o = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), s = -(/* @__PURE__ */ new Date(+r)).getTimezoneOffset(), i = o - s, a = Date.prototype.getHours.apply(e) !== e.internal.getUTCHours();
  i && a && e.internal.setUTCMinutes(e.internal.getUTCMinutes() + i);
  const c = o - n;
  c && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + c);
  const l = /* @__PURE__ */ new Date(+e);
  l.setUTCSeconds(0);
  const u = o > 0 ? l.getSeconds() : (l.getSeconds() - 60) % 60, d = Math.round(-(Qr(e.timeZone, e) * 60)) % 60;
  (d || u) && (e.internal.setUTCSeconds(e.internal.getUTCSeconds() + d), Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + d + u));
  const h = Qr(e.timeZone, e), p = h > 0 ? Math.floor(h) : Math.ceil(h), C = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - p, x = p !== n, w = C - c;
  if (x && w) {
    Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + w);
    const v = Qr(e.timeZone, e), g = v > 0 ? Math.floor(v) : Math.ceil(v), S = p - g;
    S && (e.internal.setUTCMinutes(e.internal.getUTCMinutes() + S), Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + S));
  }
}
class Rt extends In {
  //#region static
  static tz(t, ...n) {
    return n.length ? new Rt(...n, t) : new Rt(Date.now(), t);
  }
  //#endregion
  //#region representation
  toISOString() {
    const [t, n, r] = this.tzComponents(), o = `${t}${n}:${r}`;
    return this.internal.toISOString().slice(0, -1) + o;
  }
  toString() {
    return `${this.toDateString()} ${this.toTimeString()}`;
  }
  toDateString() {
    const [t, n, r, o] = this.internal.toUTCString().split(" ");
    return `${t == null ? void 0 : t.slice(0, -1)} ${r} ${n} ${o}`;
  }
  toTimeString() {
    const t = this.internal.toUTCString().split(" ")[4], [n, r, o] = this.tzComponents();
    return `${t} GMT${n}${r}${o} (${IR(this.timeZone, this)})`;
  }
  toLocaleString(t, n) {
    return Date.prototype.toLocaleString.call(this, t, {
      ...n,
      timeZone: (n == null ? void 0 : n.timeZone) || this.timeZone
    });
  }
  toLocaleDateString(t, n) {
    return Date.prototype.toLocaleDateString.call(this, t, {
      ...n,
      timeZone: (n == null ? void 0 : n.timeZone) || this.timeZone
    });
  }
  toLocaleTimeString(t, n) {
    return Date.prototype.toLocaleTimeString.call(this, t, {
      ...n,
      timeZone: (n == null ? void 0 : n.timeZone) || this.timeZone
    });
  }
  //#endregion
  //#region private
  tzComponents() {
    const t = this.getTimezoneOffset(), n = t > 0 ? "-" : "+", r = String(Math.floor(Math.abs(t) / 60)).padStart(2, "0"), o = String(Math.abs(t) % 60).padStart(2, "0");
    return [n, r, o];
  }
  //#endregion
  withTimeZone(t) {
    return new Rt(+this, t);
  }
  //#region date-fns integration
  [Symbol.for("constructDateFrom")](t) {
    return new Rt(+new Date(t), this.timeZone);
  }
  //#endregion
}
const zy = 6048e5, jR = 864e5, ym = Symbol.for("constructDateFrom");
function at(e, t) {
  return typeof e == "function" ? e(t) : e && typeof e == "object" && ym in e ? e[ym](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Ve(e, t) {
  return at(t || e, e);
}
function By(e, t, n) {
  const r = Ve(e, n == null ? void 0 : n.in);
  return isNaN(t) ? at(e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
function Hy(e, t, n) {
  const r = Ve(e, n == null ? void 0 : n.in);
  if (isNaN(t)) return at(e, NaN);
  if (!t)
    return r;
  const o = r.getDate(), s = at(e, r.getTime());
  s.setMonth(r.getMonth() + t + 1, 0);
  const i = s.getDate();
  return o >= i ? s : (r.setFullYear(
    s.getFullYear(),
    s.getMonth(),
    o
  ), r);
}
let $R = {};
function Bi() {
  return $R;
}
function Jo(e, t) {
  var a, c, l, u;
  const n = Bi(), r = (t == null ? void 0 : t.weekStartsOn) ?? ((c = (a = t == null ? void 0 : t.locale) == null ? void 0 : a.options) == null ? void 0 : c.weekStartsOn) ?? n.weekStartsOn ?? ((u = (l = n.locale) == null ? void 0 : l.options) == null ? void 0 : u.weekStartsOn) ?? 0, o = Ve(e, t == null ? void 0 : t.in), s = o.getDay(), i = (s < r ? 7 : 0) + s - r;
  return o.setDate(o.getDate() - i), o.setHours(0, 0, 0, 0), o;
}
function yi(e, t) {
  return Jo(e, { ...t, weekStartsOn: 1 });
}
function Gy(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in), r = n.getFullYear(), o = at(n, 0);
  o.setFullYear(r + 1, 0, 4), o.setHours(0, 0, 0, 0);
  const s = yi(o), i = at(n, 0);
  i.setFullYear(r, 0, 4), i.setHours(0, 0, 0, 0);
  const a = yi(i);
  return n.getTime() >= s.getTime() ? r + 1 : n.getTime() >= a.getTime() ? r : r - 1;
}
function xm(e) {
  const t = Ve(e), n = new Date(
    Date.UTC(
      t.getFullYear(),
      t.getMonth(),
      t.getDate(),
      t.getHours(),
      t.getMinutes(),
      t.getSeconds(),
      t.getMilliseconds()
    )
  );
  return n.setUTCFullYear(t.getFullYear()), +e - +n;
}
function gs(e, ...t) {
  const n = at.bind(
    null,
    t.find((r) => typeof r == "object")
  );
  return t.map(n);
}
function xi(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in);
  return n.setHours(0, 0, 0, 0), n;
}
function Gf(e, t, n) {
  const [r, o] = gs(
    n == null ? void 0 : n.in,
    e,
    t
  ), s = xi(r), i = xi(o), a = +s - xm(s), c = +i - xm(i);
  return Math.round((a - c) / jR);
}
function FR(e, t) {
  const n = Gy(e, t), r = at(e, 0);
  return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), yi(r);
}
function WR(e, t, n) {
  return By(e, t * 7, n);
}
function LR(e, t, n) {
  return Hy(e, t * 12, n);
}
function VR(e, t) {
  let n, r = t == null ? void 0 : t.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = at.bind(null, o));
    const s = Ve(o, r);
    (!n || n < s || isNaN(+s)) && (n = s);
  }), at(r, n || NaN);
}
function zR(e, t) {
  let n, r = t == null ? void 0 : t.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = at.bind(null, o));
    const s = Ve(o, r);
    (!n || n > s || isNaN(+s)) && (n = s);
  }), at(r, n || NaN);
}
function BR(e, t, n) {
  const [r, o] = gs(
    n == null ? void 0 : n.in,
    e,
    t
  );
  return +xi(r) == +xi(o);
}
function Yy(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function HR(e) {
  return !(!Yy(e) && typeof e != "number" || isNaN(+Ve(e)));
}
function Uy(e, t, n) {
  const [r, o] = gs(
    n == null ? void 0 : n.in,
    e,
    t
  ), s = r.getFullYear() - o.getFullYear(), i = r.getMonth() - o.getMonth();
  return s * 12 + i;
}
function GR(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in), r = n.getMonth();
  return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
function Ky(e, t) {
  const [n, r] = gs(e, t.start, t.end);
  return { start: n, end: r };
}
function YR(e, t) {
  const { start: n, end: r } = Ky(t == null ? void 0 : t.in, e);
  let o = +n > +r;
  const s = o ? +n : +r, i = o ? r : n;
  i.setHours(0, 0, 0, 0), i.setDate(1);
  let a = 1;
  const c = [];
  for (; +i <= s; )
    c.push(at(n, i)), i.setMonth(i.getMonth() + a);
  return o ? c.reverse() : c;
}
function UR(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in);
  return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
function KR(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in), r = n.getFullYear();
  return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
function qy(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in);
  return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function qR(e, t) {
  const { start: n, end: r } = Ky(t == null ? void 0 : t.in, e);
  let o = +n > +r;
  const s = o ? +n : +r, i = o ? r : n;
  i.setHours(0, 0, 0, 0), i.setMonth(0, 1);
  let a = 1;
  const c = [];
  for (; +i <= s; )
    c.push(at(n, i)), i.setFullYear(i.getFullYear() + a);
  return o ? c.reverse() : c;
}
function Xy(e, t) {
  var a, c, l, u;
  const n = Bi(), r = (t == null ? void 0 : t.weekStartsOn) ?? ((c = (a = t == null ? void 0 : t.locale) == null ? void 0 : a.options) == null ? void 0 : c.weekStartsOn) ?? n.weekStartsOn ?? ((u = (l = n.locale) == null ? void 0 : l.options) == null ? void 0 : u.weekStartsOn) ?? 0, o = Ve(e, t == null ? void 0 : t.in), s = o.getDay(), i = (s < r ? -7 : 0) + 6 - (s - r);
  return o.setDate(o.getDate() + i), o.setHours(23, 59, 59, 999), o;
}
function XR(e, t) {
  return Xy(e, { ...t, weekStartsOn: 1 });
}
const ZR = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
}, QR = (e, t, n) => {
  let r;
  const o = ZR[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n != null && n.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function Ko(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const JR = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, eD = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, tD = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, nD = {
  date: Ko({
    formats: JR,
    defaultWidth: "full"
  }),
  time: Ko({
    formats: eD,
    defaultWidth: "full"
  }),
  dateTime: Ko({
    formats: tD,
    defaultWidth: "full"
  })
}, rD = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, oD = (e, t, n, r) => rD[e];
function Rn(e) {
  return (t, n) => {
    const r = n != null && n.context ? String(n.context) : "standalone";
    let o;
    if (r === "formatting" && e.formattingValues) {
      const i = e.defaultFormattingWidth || e.defaultWidth, a = n != null && n.width ? String(n.width) : i;
      o = e.formattingValues[a] || e.formattingValues[i];
    } else {
      const i = e.defaultWidth, a = n != null && n.width ? String(n.width) : e.defaultWidth;
      o = e.values[a] || e.values[i];
    }
    const s = e.argumentCallback ? e.argumentCallback(t) : t;
    return o[s];
  };
}
const sD = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, iD = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, aD = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
}, cD = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
}, lD = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
}, dD = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
}, uD = (e, t) => {
  const n = Number(e), r = n % 100;
  if (r > 20 || r < 10)
    switch (r % 10) {
      case 1:
        return n + "st";
      case 2:
        return n + "nd";
      case 3:
        return n + "rd";
    }
  return n + "th";
}, fD = {
  ordinalNumber: uD,
  era: Rn({
    values: sD,
    defaultWidth: "wide"
  }),
  quarter: Rn({
    values: iD,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: Rn({
    values: aD,
    defaultWidth: "wide"
  }),
  day: Rn({
    values: cD,
    defaultWidth: "wide"
  }),
  dayPeriod: Rn({
    values: lD,
    defaultWidth: "wide",
    formattingValues: dD,
    defaultFormattingWidth: "wide"
  })
};
function Dn(e) {
  return (t, n = {}) => {
    const r = n.width, o = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], s = t.match(o);
    if (!s)
      return null;
    const i = s[0], a = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(a) ? pD(a, (d) => d.test(i)) : (
      // [TODO] -- I challenge you to fix the type
      hD(a, (d) => d.test(i))
    );
    let l;
    l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      n.valueCallback(l)
    ) : l;
    const u = t.slice(i.length);
    return { value: l, rest: u };
  };
}
function hD(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function pD(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function Zy(e) {
  return (t, n = {}) => {
    const r = t.match(e.matchPattern);
    if (!r) return null;
    const o = r[0], s = t.match(e.parsePattern);
    if (!s) return null;
    let i = e.valueCallback ? e.valueCallback(s[0]) : s[0];
    i = n.valueCallback ? n.valueCallback(i) : i;
    const a = t.slice(o.length);
    return { value: i, rest: a };
  };
}
const mD = /^(\d+)(th|st|nd|rd)?/i, gD = /\d+/i, vD = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, bD = {
  any: [/^b/i, /^(a|c)/i]
}, yD = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, xD = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, wD = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, CD = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, SD = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, _D = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, kD = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, ED = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
}, PD = {
  ordinalNumber: Zy({
    matchPattern: mD,
    parsePattern: gD,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: Dn({
    matchPatterns: vD,
    defaultMatchWidth: "wide",
    parsePatterns: bD,
    defaultParseWidth: "any"
  }),
  quarter: Dn({
    matchPatterns: yD,
    defaultMatchWidth: "wide",
    parsePatterns: xD,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: Dn({
    matchPatterns: wD,
    defaultMatchWidth: "wide",
    parsePatterns: CD,
    defaultParseWidth: "any"
  }),
  day: Dn({
    matchPatterns: SD,
    defaultMatchWidth: "wide",
    parsePatterns: _D,
    defaultParseWidth: "any"
  }),
  dayPeriod: Dn({
    matchPatterns: kD,
    defaultMatchWidth: "any",
    parsePatterns: ED,
    defaultParseWidth: "any"
  })
}, Ao = {
  code: "en-US",
  formatDistance: QR,
  formatLong: nD,
  formatRelative: oD,
  localize: fD,
  match: PD,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function MD(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in);
  return Gf(n, qy(n)) + 1;
}
function Yf(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in), r = +yi(n) - +FR(n);
  return Math.round(r / zy) + 1;
}
function Qy(e, t) {
  var u, d, h, p;
  const n = Ve(e, t == null ? void 0 : t.in), r = n.getFullYear(), o = Bi(), s = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((d = (u = t == null ? void 0 : t.locale) == null ? void 0 : u.options) == null ? void 0 : d.firstWeekContainsDate) ?? o.firstWeekContainsDate ?? ((p = (h = o.locale) == null ? void 0 : h.options) == null ? void 0 : p.firstWeekContainsDate) ?? 1, i = at((t == null ? void 0 : t.in) || e, 0);
  i.setFullYear(r + 1, 0, s), i.setHours(0, 0, 0, 0);
  const a = Jo(i, t), c = at((t == null ? void 0 : t.in) || e, 0);
  c.setFullYear(r, 0, s), c.setHours(0, 0, 0, 0);
  const l = Jo(c, t);
  return +n >= +a ? r + 1 : +n >= +l ? r : r - 1;
}
function OD(e, t) {
  var a, c, l, u;
  const n = Bi(), r = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((c = (a = t == null ? void 0 : t.locale) == null ? void 0 : a.options) == null ? void 0 : c.firstWeekContainsDate) ?? n.firstWeekContainsDate ?? ((u = (l = n.locale) == null ? void 0 : l.options) == null ? void 0 : u.firstWeekContainsDate) ?? 1, o = Qy(e, t), s = at((t == null ? void 0 : t.in) || e, 0);
  return s.setFullYear(o, 0, r), s.setHours(0, 0, 0, 0), Jo(s, t);
}
function Uf(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in), r = +Jo(n, t) - +OD(n, t);
  return Math.round(r / zy) + 1;
}
function Te(e, t) {
  const n = e < 0 ? "-" : "", r = Math.abs(e).toString().padStart(t, "0");
  return n + r;
}
const vr = {
  // Year
  y(e, t) {
    const n = e.getFullYear(), r = n > 0 ? n : 1 - n;
    return Te(t === "yy" ? r % 100 : r, t.length);
  },
  // Month
  M(e, t) {
    const n = e.getMonth();
    return t === "M" ? String(n + 1) : Te(n + 1, 2);
  },
  // Day of the month
  d(e, t) {
    return Te(e.getDate(), t.length);
  },
  // AM or PM
  a(e, t) {
    const n = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.toUpperCase();
      case "aaa":
        return n;
      case "aaaaa":
        return n[0];
      case "aaaa":
      default:
        return n === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(e, t) {
    return Te(e.getHours() % 12 || 12, t.length);
  },
  // Hour [0-23]
  H(e, t) {
    return Te(e.getHours(), t.length);
  },
  // Minute
  m(e, t) {
    return Te(e.getMinutes(), t.length);
  },
  // Second
  s(e, t) {
    return Te(e.getSeconds(), t.length);
  },
  // Fraction of second
  S(e, t) {
    const n = t.length, r = e.getMilliseconds(), o = Math.trunc(
      r * Math.pow(10, n - 3)
    );
    return Te(o, t.length);
  }
}, _o = {
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
}, wm = {
  // Era
  G: function(e, t, n) {
    const r = e.getFullYear() > 0 ? 1 : 0;
    switch (t) {
      // AD, BC
      case "G":
      case "GG":
      case "GGG":
        return n.era(r, { width: "abbreviated" });
      // A, B
      case "GGGGG":
        return n.era(r, { width: "narrow" });
      // Anno Domini, Before Christ
      case "GGGG":
      default:
        return n.era(r, { width: "wide" });
    }
  },
  // Year
  y: function(e, t, n) {
    if (t === "yo") {
      const r = e.getFullYear(), o = r > 0 ? r : 1 - r;
      return n.ordinalNumber(o, { unit: "year" });
    }
    return vr.y(e, t);
  },
  // Local week-numbering year
  Y: function(e, t, n, r) {
    const o = Qy(e, r), s = o > 0 ? o : 1 - o;
    if (t === "YY") {
      const i = s % 100;
      return Te(i, 2);
    }
    return t === "Yo" ? n.ordinalNumber(s, { unit: "year" }) : Te(s, t.length);
  },
  // ISO week-numbering year
  R: function(e, t) {
    const n = Gy(e);
    return Te(n, t.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(e, t) {
    const n = e.getFullYear();
    return Te(n, t.length);
  },
  // Quarter
  Q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      // 1, 2, 3, 4
      case "Q":
        return String(r);
      // 01, 02, 03, 04
      case "QQ":
        return Te(r, 2);
      // 1st, 2nd, 3rd, 4th
      case "Qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "QQQ":
        return n.quarter(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "QQQQQ":
        return n.quarter(r, {
          width: "narrow",
          context: "formatting"
        });
      // 1st quarter, 2nd quarter, ...
      case "QQQQ":
      default:
        return n.quarter(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      // 1, 2, 3, 4
      case "q":
        return String(r);
      // 01, 02, 03, 04
      case "qq":
        return Te(r, 2);
      // 1st, 2nd, 3rd, 4th
      case "qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "qqq":
        return n.quarter(r, {
          width: "abbreviated",
          context: "standalone"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "qqqqq":
        return n.quarter(r, {
          width: "narrow",
          context: "standalone"
        });
      // 1st quarter, 2nd quarter, ...
      case "qqqq":
      default:
        return n.quarter(r, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      case "M":
      case "MM":
        return vr.M(e, t);
      // 1st, 2nd, ..., 12th
      case "Mo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "MMM":
        return n.month(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // J, F, ..., D
      case "MMMMM":
        return n.month(r, {
          width: "narrow",
          context: "formatting"
        });
      // January, February, ..., December
      case "MMMM":
      default:
        return n.month(r, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      // 1, 2, ..., 12
      case "L":
        return String(r + 1);
      // 01, 02, ..., 12
      case "LL":
        return Te(r + 1, 2);
      // 1st, 2nd, ..., 12th
      case "Lo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "LLL":
        return n.month(r, {
          width: "abbreviated",
          context: "standalone"
        });
      // J, F, ..., D
      case "LLLLL":
        return n.month(r, {
          width: "narrow",
          context: "standalone"
        });
      // January, February, ..., December
      case "LLLL":
      default:
        return n.month(r, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(e, t, n, r) {
    const o = Uf(e, r);
    return t === "wo" ? n.ordinalNumber(o, { unit: "week" }) : Te(o, t.length);
  },
  // ISO week of year
  I: function(e, t, n) {
    const r = Yf(e);
    return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : Te(r, t.length);
  },
  // Day of the month
  d: function(e, t, n) {
    return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : vr.d(e, t);
  },
  // Day of year
  D: function(e, t, n) {
    const r = MD(e);
    return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : Te(r, t.length);
  },
  // Day of week
  E: function(e, t, n) {
    const r = e.getDay();
    switch (t) {
      // Tue
      case "E":
      case "EE":
      case "EEE":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "EEEEE":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "EEEEEE":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      // Tuesday
      case "EEEE":
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(e, t, n, r) {
    const o = e.getDay(), s = (o - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      // Numerical value (Nth day of week with current locale or weekStartsOn)
      case "e":
        return String(s);
      // Padded numerical value
      case "ee":
        return Te(s, 2);
      // 1st, 2nd, ..., 7th
      case "eo":
        return n.ordinalNumber(s, { unit: "day" });
      case "eee":
        return n.day(o, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "eeeee":
        return n.day(o, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "eeeeee":
        return n.day(o, {
          width: "short",
          context: "formatting"
        });
      // Tuesday
      case "eeee":
      default:
        return n.day(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(e, t, n, r) {
    const o = e.getDay(), s = (o - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      // Numerical value (same as in `e`)
      case "c":
        return String(s);
      // Padded numerical value
      case "cc":
        return Te(s, t.length);
      // 1st, 2nd, ..., 7th
      case "co":
        return n.ordinalNumber(s, { unit: "day" });
      case "ccc":
        return n.day(o, {
          width: "abbreviated",
          context: "standalone"
        });
      // T
      case "ccccc":
        return n.day(o, {
          width: "narrow",
          context: "standalone"
        });
      // Tu
      case "cccccc":
        return n.day(o, {
          width: "short",
          context: "standalone"
        });
      // Tuesday
      case "cccc":
      default:
        return n.day(o, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(e, t, n) {
    const r = e.getDay(), o = r === 0 ? 7 : r;
    switch (t) {
      // 2
      case "i":
        return String(o);
      // 02
      case "ii":
        return Te(o, t.length);
      // 2nd
      case "io":
        return n.ordinalNumber(o, { unit: "day" });
      // Tue
      case "iii":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "iiiii":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "iiiiii":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      // Tuesday
      case "iiii":
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(e, t, n) {
    const o = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return n.dayPeriod(o, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return n.dayPeriod(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(e, t, n) {
    const r = e.getHours();
    let o;
    switch (r === 12 ? o = _o.noon : r === 0 ? o = _o.midnight : o = r / 12 >= 1 ? "pm" : "am", t) {
      case "b":
      case "bb":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return n.dayPeriod(o, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return n.dayPeriod(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(e, t, n) {
    const r = e.getHours();
    let o;
    switch (r >= 17 ? o = _o.evening : r >= 12 ? o = _o.afternoon : r >= 4 ? o = _o.morning : o = _o.night, t) {
      case "B":
      case "BB":
      case "BBB":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return n.dayPeriod(o, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return n.dayPeriod(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(e, t, n) {
    if (t === "ho") {
      let r = e.getHours() % 12;
      return r === 0 && (r = 12), n.ordinalNumber(r, { unit: "hour" });
    }
    return vr.h(e, t);
  },
  // Hour [0-23]
  H: function(e, t, n) {
    return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : vr.H(e, t);
  },
  // Hour [0-11]
  K: function(e, t, n) {
    const r = e.getHours() % 12;
    return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : Te(r, t.length);
  },
  // Hour [1-24]
  k: function(e, t, n) {
    let r = e.getHours();
    return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : Te(r, t.length);
  },
  // Minute
  m: function(e, t, n) {
    return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : vr.m(e, t);
  },
  // Second
  s: function(e, t, n) {
    return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : vr.s(e, t);
  },
  // Fraction of second
  S: function(e, t) {
    return vr.S(e, t);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(e, t, n) {
    const r = e.getTimezoneOffset();
    if (r === 0)
      return "Z";
    switch (t) {
      // Hours and optional minutes
      case "X":
        return Sm(r);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XX`
      case "XXXX":
      case "XX":
        return Br(r);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XXX`
      case "XXXXX":
      case "XXX":
      // Hours and minutes with `:` delimiter
      default:
        return Br(r, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      // Hours and optional minutes
      case "x":
        return Sm(r);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xx`
      case "xxxx":
      case "xx":
        return Br(r);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xxx`
      case "xxxxx":
      case "xxx":
      // Hours and minutes with `:` delimiter
      default:
        return Br(r, ":");
    }
  },
  // Timezone (GMT)
  O: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      // Short
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + Cm(r, ":");
      // Long
      case "OOOO":
      default:
        return "GMT" + Br(r, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      // Short
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + Cm(r, ":");
      // Long
      case "zzzz":
      default:
        return "GMT" + Br(r, ":");
    }
  },
  // Seconds timestamp
  t: function(e, t, n) {
    const r = Math.trunc(+e / 1e3);
    return Te(r, t.length);
  },
  // Milliseconds timestamp
  T: function(e, t, n) {
    return Te(+e, t.length);
  }
};
function Cm(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = Math.trunc(r / 60), s = r % 60;
  return s === 0 ? n + String(o) : n + String(o) + t + Te(s, 2);
}
function Sm(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + Te(Math.abs(e) / 60, 2) : Br(e, t);
}
function Br(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = Te(Math.trunc(r / 60), 2), s = Te(r % 60, 2);
  return n + o + t + s;
}
const _m = (e, t) => {
  switch (e) {
    case "P":
      return t.date({ width: "short" });
    case "PP":
      return t.date({ width: "medium" });
    case "PPP":
      return t.date({ width: "long" });
    case "PPPP":
    default:
      return t.date({ width: "full" });
  }
}, Jy = (e, t) => {
  switch (e) {
    case "p":
      return t.time({ width: "short" });
    case "pp":
      return t.time({ width: "medium" });
    case "ppp":
      return t.time({ width: "long" });
    case "pppp":
    default:
      return t.time({ width: "full" });
  }
}, RD = (e, t) => {
  const n = e.match(/(P+)(p+)?/) || [], r = n[1], o = n[2];
  if (!o)
    return _m(e, t);
  let s;
  switch (r) {
    case "P":
      s = t.dateTime({ width: "short" });
      break;
    case "PP":
      s = t.dateTime({ width: "medium" });
      break;
    case "PPP":
      s = t.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      s = t.dateTime({ width: "full" });
      break;
  }
  return s.replace("{{date}}", _m(r, t)).replace("{{time}}", Jy(o, t));
}, DD = {
  p: Jy,
  P: RD
}, ND = /^D+$/, ID = /^Y+$/, AD = ["D", "DD", "YY", "YYYY"];
function TD(e) {
  return ND.test(e);
}
function jD(e) {
  return ID.test(e);
}
function $D(e, t, n) {
  const r = FD(e, t, n);
  if (console.warn(r), AD.includes(e)) throw new RangeError(r);
}
function FD(e, t, n) {
  const r = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const WD = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, LD = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, VD = /^'([^]*?)'?$/, zD = /''/g, BD = /[a-zA-Z]/;
function Ls(e, t, n) {
  var u, d, h, p, y, C, x, w;
  const r = Bi(), o = (n == null ? void 0 : n.locale) ?? r.locale ?? Ao, s = (n == null ? void 0 : n.firstWeekContainsDate) ?? ((d = (u = n == null ? void 0 : n.locale) == null ? void 0 : u.options) == null ? void 0 : d.firstWeekContainsDate) ?? r.firstWeekContainsDate ?? ((p = (h = r.locale) == null ? void 0 : h.options) == null ? void 0 : p.firstWeekContainsDate) ?? 1, i = (n == null ? void 0 : n.weekStartsOn) ?? ((C = (y = n == null ? void 0 : n.locale) == null ? void 0 : y.options) == null ? void 0 : C.weekStartsOn) ?? r.weekStartsOn ?? ((w = (x = r.locale) == null ? void 0 : x.options) == null ? void 0 : w.weekStartsOn) ?? 0, a = Ve(e, n == null ? void 0 : n.in);
  if (!HR(a))
    throw new RangeError("Invalid time value");
  let c = t.match(LD).map((v) => {
    const g = v[0];
    if (g === "p" || g === "P") {
      const S = DD[g];
      return S(v, o.formatLong);
    }
    return v;
  }).join("").match(WD).map((v) => {
    if (v === "''")
      return { isToken: !1, value: "'" };
    const g = v[0];
    if (g === "'")
      return { isToken: !1, value: HD(v) };
    if (wm[g])
      return { isToken: !0, value: v };
    if (g.match(BD))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + g + "`"
      );
    return { isToken: !1, value: v };
  });
  o.localize.preprocessor && (c = o.localize.preprocessor(a, c));
  const l = {
    firstWeekContainsDate: s,
    weekStartsOn: i,
    locale: o
  };
  return c.map((v) => {
    if (!v.isToken) return v.value;
    const g = v.value;
    (!(n != null && n.useAdditionalWeekYearTokens) && jD(g) || !(n != null && n.useAdditionalDayOfYearTokens) && TD(g)) && $D(g, t, String(e));
    const S = wm[g[0]];
    return S(a, g, o.localize, l);
  }).join("");
}
function HD(e) {
  const t = e.match(VD);
  return t ? t[1].replace(zD, "'") : e;
}
function GD(e, t) {
  const n = Ve(e, t == null ? void 0 : t.in), r = n.getFullYear(), o = n.getMonth(), s = at(n, 0);
  return s.setFullYear(r, o + 1, 0), s.setHours(0, 0, 0, 0), s.getDate();
}
function YD(e, t) {
  return Ve(e, t == null ? void 0 : t.in).getMonth();
}
function UD(e, t) {
  return Ve(e, t == null ? void 0 : t.in).getFullYear();
}
function KD(e, t) {
  return +Ve(e) > +Ve(t);
}
function qD(e, t) {
  return +Ve(e) < +Ve(t);
}
function XD(e, t, n) {
  const [r, o] = gs(
    n == null ? void 0 : n.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear() && r.getMonth() === o.getMonth();
}
function ZD(e, t, n) {
  const [r, o] = gs(
    n == null ? void 0 : n.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear();
}
function QD(e, t, n) {
  const r = Ve(e, n == null ? void 0 : n.in), o = r.getFullYear(), s = r.getDate(), i = at(e, 0);
  i.setFullYear(o, t, 15), i.setHours(0, 0, 0, 0);
  const a = GD(i);
  return r.setMonth(t, Math.min(s, a)), r;
}
function JD(e, t, n) {
  const r = Ve(e, n == null ? void 0 : n.in);
  return isNaN(+r) ? at(e, NaN) : (r.setFullYear(t), r);
}
const km = 5, eN = 4;
function tN(e, t) {
  const n = t.startOfMonth(e), r = n.getDay() > 0 ? n.getDay() : 7, o = t.addDays(e, -r + 1), s = t.addDays(o, km * 7 - 1);
  return t.getMonth(e) === t.getMonth(s) ? km : eN;
}
function ex(e, t) {
  const n = t.startOfMonth(e), r = n.getDay();
  return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
function nN(e, t) {
  const n = ex(e, t), r = tN(e, t);
  return t.addDays(n, r * 7 - 1);
}
const rN = {
  lessThanXSeconds: {
    one: "1秒未満",
    other: "{{count}}秒未満",
    oneWithSuffix: "約1秒",
    otherWithSuffix: "約{{count}}秒"
  },
  xSeconds: {
    one: "1秒",
    other: "{{count}}秒"
  },
  halfAMinute: "30秒",
  lessThanXMinutes: {
    one: "1分未満",
    other: "{{count}}分未満",
    oneWithSuffix: "約1分",
    otherWithSuffix: "約{{count}}分"
  },
  xMinutes: {
    one: "1分",
    other: "{{count}}分"
  },
  aboutXHours: {
    one: "約1時間",
    other: "約{{count}}時間"
  },
  xHours: {
    one: "1時間",
    other: "{{count}}時間"
  },
  xDays: {
    one: "1日",
    other: "{{count}}日"
  },
  aboutXWeeks: {
    one: "約1週間",
    other: "約{{count}}週間"
  },
  xWeeks: {
    one: "1週間",
    other: "{{count}}週間"
  },
  aboutXMonths: {
    one: "約1か月",
    other: "約{{count}}か月"
  },
  xMonths: {
    one: "1か月",
    other: "{{count}}か月"
  },
  aboutXYears: {
    one: "約1年",
    other: "約{{count}}年"
  },
  xYears: {
    one: "1年",
    other: "{{count}}年"
  },
  overXYears: {
    one: "1年以上",
    other: "{{count}}年以上"
  },
  almostXYears: {
    one: "1年近く",
    other: "{{count}}年近く"
  }
}, oN = (e, t, n) => {
  n = n || {};
  let r;
  const o = rN[e];
  return typeof o == "string" ? r = o : t === 1 ? n.addSuffix && o.oneWithSuffix ? r = o.oneWithSuffix : r = o.one : n.addSuffix && o.otherWithSuffix ? r = o.otherWithSuffix.replace("{{count}}", String(t)) : r = o.other.replace("{{count}}", String(t)), n.addSuffix ? n.comparison && n.comparison > 0 ? r + "後" : r + "前" : r;
}, sN = {
  full: "y年M月d日EEEE",
  long: "y年M月d日",
  medium: "y/MM/dd",
  short: "y/MM/dd"
}, iN = {
  full: "H時mm分ss秒 zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, aN = {
  full: "{{date}} {{time}}",
  long: "{{date}} {{time}}",
  medium: "{{date}} {{time}}",
  short: "{{date}} {{time}}"
}, cN = {
  date: Ko({
    formats: sN,
    defaultWidth: "full"
  }),
  time: Ko({
    formats: iN,
    defaultWidth: "full"
  }),
  dateTime: Ko({
    formats: aN,
    defaultWidth: "full"
  })
}, lN = {
  lastWeek: "先週のeeeeのp",
  yesterday: "昨日のp",
  today: "今日のp",
  tomorrow: "明日のp",
  nextWeek: "翌週のeeeeのp",
  other: "P"
}, dN = (e, t, n, r) => lN[e], uN = {
  narrow: ["BC", "AC"],
  abbreviated: ["紀元前", "西暦"],
  wide: ["紀元前", "西暦"]
}, fN = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["第1四半期", "第2四半期", "第3四半期", "第4四半期"]
}, hN = {
  narrow: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
  abbreviated: [
    "1月",
    "2月",
    "3月",
    "4月",
    "5月",
    "6月",
    "7月",
    "8月",
    "9月",
    "10月",
    "11月",
    "12月"
  ],
  wide: [
    "1月",
    "2月",
    "3月",
    "4月",
    "5月",
    "6月",
    "7月",
    "8月",
    "9月",
    "10月",
    "11月",
    "12月"
  ]
}, pN = {
  narrow: ["日", "月", "火", "水", "木", "金", "土"],
  short: ["日", "月", "火", "水", "木", "金", "土"],
  abbreviated: ["日", "月", "火", "水", "木", "金", "土"],
  wide: ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"]
}, mN = {
  narrow: {
    am: "午前",
    pm: "午後",
    midnight: "深夜",
    noon: "正午",
    morning: "朝",
    afternoon: "午後",
    evening: "夜",
    night: "深夜"
  },
  abbreviated: {
    am: "午前",
    pm: "午後",
    midnight: "深夜",
    noon: "正午",
    morning: "朝",
    afternoon: "午後",
    evening: "夜",
    night: "深夜"
  },
  wide: {
    am: "午前",
    pm: "午後",
    midnight: "深夜",
    noon: "正午",
    morning: "朝",
    afternoon: "午後",
    evening: "夜",
    night: "深夜"
  }
}, gN = {
  narrow: {
    am: "午前",
    pm: "午後",
    midnight: "深夜",
    noon: "正午",
    morning: "朝",
    afternoon: "午後",
    evening: "夜",
    night: "深夜"
  },
  abbreviated: {
    am: "午前",
    pm: "午後",
    midnight: "深夜",
    noon: "正午",
    morning: "朝",
    afternoon: "午後",
    evening: "夜",
    night: "深夜"
  },
  wide: {
    am: "午前",
    pm: "午後",
    midnight: "深夜",
    noon: "正午",
    morning: "朝",
    afternoon: "午後",
    evening: "夜",
    night: "深夜"
  }
}, vN = (e, t) => {
  const n = Number(e);
  switch (String(t == null ? void 0 : t.unit)) {
    case "year":
      return `${n}年`;
    case "quarter":
      return `第${n}四半期`;
    case "month":
      return `${n}月`;
    case "week":
      return `第${n}週`;
    case "date":
      return `${n}日`;
    case "hour":
      return `${n}時`;
    case "minute":
      return `${n}分`;
    case "second":
      return `${n}秒`;
    default:
      return `${n}`;
  }
}, bN = {
  ordinalNumber: vN,
  era: Rn({
    values: uN,
    defaultWidth: "wide"
  }),
  quarter: Rn({
    values: fN,
    defaultWidth: "wide",
    argumentCallback: (e) => Number(e) - 1
  }),
  month: Rn({
    values: hN,
    defaultWidth: "wide"
  }),
  day: Rn({
    values: pN,
    defaultWidth: "wide"
  }),
  dayPeriod: Rn({
    values: mN,
    defaultWidth: "wide",
    formattingValues: gN,
    defaultFormattingWidth: "wide"
  })
}, yN = /^第?\d+(年|四半期|月|週|日|時|分|秒)?/i, xN = /\d+/i, wN = {
  narrow: /^(B\.?C\.?|A\.?D\.?)/i,
  abbreviated: /^(紀元[前後]|西暦)/i,
  wide: /^(紀元[前後]|西暦)/i
}, CN = {
  narrow: [/^B/i, /^A/i],
  any: [/^(紀元前)/i, /^(西暦|紀元後)/i]
}, SN = {
  narrow: /^[1234]/i,
  abbreviated: /^Q[1234]/i,
  wide: /^第[1234一二三四１２３４]四半期/i
}, _N = {
  any: [/(1|一|１)/i, /(2|二|２)/i, /(3|三|３)/i, /(4|四|４)/i]
}, kN = {
  narrow: /^([123456789]|1[012])/,
  abbreviated: /^([123456789]|1[012])月/i,
  wide: /^([123456789]|1[012])月/i
}, EN = {
  any: [
    /^1\D/,
    /^2/,
    /^3/,
    /^4/,
    /^5/,
    /^6/,
    /^7/,
    /^8/,
    /^9/,
    /^10/,
    /^11/,
    /^12/
  ]
}, PN = {
  narrow: /^[日月火水木金土]/,
  short: /^[日月火水木金土]/,
  abbreviated: /^[日月火水木金土]/,
  wide: /^[日月火水木金土]曜日/
}, MN = {
  any: [/^日/, /^月/, /^火/, /^水/, /^木/, /^金/, /^土/]
}, ON = {
  any: /^(AM|PM|午前|午後|正午|深夜|真夜中|夜|朝)/i
}, RN = {
  any: {
    am: /^(A|午前)/i,
    pm: /^(P|午後)/i,
    midnight: /^深夜|真夜中/i,
    noon: /^正午/i,
    morning: /^朝/i,
    afternoon: /^午後/i,
    evening: /^夜/i,
    night: /^深夜/i
  }
}, DN = {
  ordinalNumber: Zy({
    matchPattern: yN,
    parsePattern: xN,
    valueCallback: function(e) {
      return parseInt(e, 10);
    }
  }),
  era: Dn({
    matchPatterns: wN,
    defaultMatchWidth: "wide",
    parsePatterns: CN,
    defaultParseWidth: "any"
  }),
  quarter: Dn({
    matchPatterns: SN,
    defaultMatchWidth: "wide",
    parsePatterns: _N,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: Dn({
    matchPatterns: kN,
    defaultMatchWidth: "wide",
    parsePatterns: EN,
    defaultParseWidth: "any"
  }),
  day: Dn({
    matchPatterns: PN,
    defaultMatchWidth: "wide",
    parsePatterns: MN,
    defaultParseWidth: "any"
  }),
  dayPeriod: Dn({
    matchPatterns: ON,
    defaultMatchWidth: "any",
    parsePatterns: RN,
    defaultParseWidth: "any"
  })
}, NN = {
  code: "ja",
  formatDistance: oN,
  formatLong: cN,
  formatRelative: dN,
  localize: bN,
  match: DN,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
}, Kf = {
  ...Ao,
  labels: {
    labelDayButton: (e, t, n, r) => {
      let o;
      r && typeof r.format == "function" ? o = r.format.bind(r) : o = (i, a) => Ls(i, a, { locale: Ao, ...n });
      let s = o(e, "PPPP");
      return t.today && (s = `Today, ${s}`), t.selected && (s = `${s}, selected`), s;
    },
    labelMonthDropdown: "Choose the Month",
    labelNext: "Go to the Next Month",
    labelPrevious: "Go to the Previous Month",
    labelWeekNumber: (e) => `Week ${e}`,
    labelYearDropdown: "Choose the Year",
    labelGrid: (e, t, n) => {
      let r;
      return n && typeof n.format == "function" ? r = n.format.bind(n) : r = (o, s) => Ls(o, s, { locale: Ao, ...t }), r(e, "LLLL yyyy");
    },
    labelGridcell: (e, t, n, r) => {
      let o;
      r && typeof r.format == "function" ? o = r.format.bind(r) : o = (i, a) => Ls(i, a, { locale: Ao, ...n });
      let s = o(e, "PPPP");
      return t != null && t.today && (s = `Today, ${s}`), s;
    },
    labelNav: "Navigation bar",
    labelWeekNumberHeader: "Week Number",
    labelWeekday: (e, t, n) => {
      let r;
      return n && typeof n.format == "function" ? r = n.format.bind(n) : r = (o, s) => Ls(o, s, { locale: Ao, ...t }), r(e, "cccc");
    }
  }
};
class _t {
  /**
   * Creates an instance of `DateLib`.
   *
   * @param options Configuration options for the date library.
   * @param overrides Custom overrides for the date library functions.
   */
  constructor(t, n) {
    this.Date = Date, this.today = () => {
      var r;
      return (r = this.overrides) != null && r.today ? this.overrides.today() : this.options.timeZone ? Rt.tz(this.options.timeZone) : new this.Date();
    }, this.newDate = (r, o, s) => {
      var i;
      return (i = this.overrides) != null && i.newDate ? this.overrides.newDate(r, o, s) : this.options.timeZone ? new Rt(r, o, s, this.options.timeZone) : new Date(r, o, s);
    }, this.addDays = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addDays ? this.overrides.addDays(r, o) : By(r, o);
    }, this.addMonths = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addMonths ? this.overrides.addMonths(r, o) : Hy(r, o);
    }, this.addWeeks = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addWeeks ? this.overrides.addWeeks(r, o) : WR(r, o);
    }, this.addYears = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addYears ? this.overrides.addYears(r, o) : LR(r, o);
    }, this.differenceInCalendarDays = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(r, o) : Gf(r, o);
    }, this.differenceInCalendarMonths = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(r, o) : Uy(r, o);
    }, this.eachMonthOfInterval = (r) => {
      var o;
      return (o = this.overrides) != null && o.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(r) : YR(r);
    }, this.eachYearOfInterval = (r) => {
      var a;
      const o = (a = this.overrides) != null && a.eachYearOfInterval ? this.overrides.eachYearOfInterval(r) : qR(r), s = new Set(o.map((c) => this.getYear(c)));
      if (s.size === o.length)
        return o;
      const i = [];
      return s.forEach((c) => {
        i.push(new Date(c, 0, 1));
      }), i;
    }, this.endOfBroadcastWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(r) : nN(r, this);
    }, this.endOfISOWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfISOWeek ? this.overrides.endOfISOWeek(r) : XR(r);
    }, this.endOfMonth = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfMonth ? this.overrides.endOfMonth(r) : GR(r);
    }, this.endOfWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.endOfWeek ? this.overrides.endOfWeek(r, o) : Xy(r, this.options);
    }, this.endOfYear = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfYear ? this.overrides.endOfYear(r) : KR(r);
    }, this.format = (r, o, s) => {
      var a;
      const i = (a = this.overrides) != null && a.format ? this.overrides.format(r, o, this.options) : Ls(r, o, this.options);
      return this.options.numerals && this.options.numerals !== "latn" ? this.replaceDigits(i) : i;
    }, this.getISOWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.getISOWeek ? this.overrides.getISOWeek(r) : Yf(r);
    }, this.getMonth = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.getMonth ? this.overrides.getMonth(r, this.options) : YD(r, this.options);
    }, this.getYear = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.getYear ? this.overrides.getYear(r, this.options) : UD(r, this.options);
    }, this.getWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.getWeek ? this.overrides.getWeek(r, this.options) : Uf(r, this.options);
    }, this.isAfter = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isAfter ? this.overrides.isAfter(r, o) : KD(r, o);
    }, this.isBefore = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isBefore ? this.overrides.isBefore(r, o) : qD(r, o);
    }, this.isDate = (r) => {
      var o;
      return (o = this.overrides) != null && o.isDate ? this.overrides.isDate(r) : Yy(r);
    }, this.isSameDay = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isSameDay ? this.overrides.isSameDay(r, o) : BR(r, o);
    }, this.isSameMonth = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isSameMonth ? this.overrides.isSameMonth(r, o) : XD(r, o);
    }, this.isSameYear = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isSameYear ? this.overrides.isSameYear(r, o) : ZD(r, o);
    }, this.max = (r) => {
      var o;
      return (o = this.overrides) != null && o.max ? this.overrides.max(r) : VR(r);
    }, this.min = (r) => {
      var o;
      return (o = this.overrides) != null && o.min ? this.overrides.min(r) : zR(r);
    }, this.setMonth = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.setMonth ? this.overrides.setMonth(r, o) : QD(r, o);
    }, this.setYear = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.setYear ? this.overrides.setYear(r, o) : JD(r, o);
    }, this.startOfBroadcastWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(r, this) : ex(r, this);
    }, this.startOfDay = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfDay ? this.overrides.startOfDay(r) : xi(r);
    }, this.startOfISOWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfISOWeek ? this.overrides.startOfISOWeek(r) : yi(r);
    }, this.startOfMonth = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfMonth ? this.overrides.startOfMonth(r) : UR(r);
    }, this.startOfWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.startOfWeek ? this.overrides.startOfWeek(r, this.options) : Jo(r, this.options);
    }, this.startOfYear = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfYear ? this.overrides.startOfYear(r) : qy(r);
    }, this.options = { locale: Kf, ...t }, this.overrides = n;
  }
  /**
   * Generates a mapping of Arabic digits (0-9) to the target numbering system
   * digits.
   *
   * @since 9.5.0
   * @returns A record mapping Arabic digits to the target numerals.
   */
  getDigitMap() {
    const { numerals: t = "latn" } = this.options, n = new Intl.NumberFormat("en-US", {
      numberingSystem: t
    }), r = {};
    for (let o = 0; o < 10; o++)
      r[o.toString()] = n.format(o);
    return r;
  }
  /**
   * Replaces Arabic digits in a string with the target numbering system digits.
   *
   * @since 9.5.0
   * @param input The string containing Arabic digits.
   * @returns The string with digits replaced.
   */
  replaceDigits(t) {
    const n = this.getDigitMap();
    return t.replace(/\d/g, (r) => n[r] || r);
  }
  /**
   * Formats a number using the configured numbering system.
   *
   * @since 9.5.0
   * @param value The number to format.
   * @returns The formatted number as a string.
   */
  formatNumber(t) {
    return this.replaceDigits(t.toString());
  }
  /**
   * Returns the preferred ordering for month and year labels for the current
   * locale.
   */
  getMonthYearOrder() {
    var n;
    const t = (n = this.options.locale) == null ? void 0 : n.code;
    return t && _t.yearFirstLocales.has(t) ? "year-first" : "month-first";
  }
  /**
   * Formats the month/year pair respecting locale conventions.
   *
   * @since 9.11.0
   */
  formatMonthYear(t) {
    const { locale: n, timeZone: r, numerals: o } = this.options, s = n == null ? void 0 : n.code;
    if (s && _t.yearFirstLocales.has(s))
      try {
        return new Intl.DateTimeFormat(s, {
          month: "long",
          year: "numeric",
          timeZone: r,
          numberingSystem: o
        }).format(t);
      } catch {
      }
    const i = this.getMonthYearOrder() === "year-first" ? "y LLLL" : "LLLL y";
    return this.format(t, i);
  }
}
_t.yearFirstLocales = /* @__PURE__ */ new Set([
  "eu",
  "hu",
  "ja",
  "ja-Hira",
  "ja-JP",
  "ko",
  "ko-KR",
  "lt",
  "lt-LT",
  "lv",
  "lv-LV",
  "mn",
  "mn-MN",
  "zh",
  "zh-CN",
  "zh-HK",
  "zh-TW"
]);
const Hn = new _t();
class tx {
  constructor(t, n, r = Hn) {
    this.date = t, this.displayMonth = n, this.outside = !!(n && !r.isSameMonth(t, n)), this.dateLib = r, this.isoDate = r.format(t, "yyyy-MM-dd"), this.displayMonthId = r.format(n, "yyyy-MM"), this.dateMonthId = r.format(t, "yyyy-MM");
  }
  /**
   * Checks if this day is equal to another `CalendarDay`, considering both the
   * date and the displayed month.
   *
   * @param day The `CalendarDay` to compare with.
   * @returns `true` if the days are equal, otherwise `false`.
   */
  isEqualTo(t) {
    return this.dateLib.isSameDay(t.date, this.date) && this.dateLib.isSameMonth(t.displayMonth, this.displayMonth);
  }
}
class IN {
  constructor(t, n) {
    this.date = t, this.weeks = n;
  }
}
class AN {
  constructor(t, n) {
    this.days = n, this.weekNumber = t;
  }
}
function TN(e) {
  return E.createElement("button", { ...e });
}
function jN(e) {
  return E.createElement("span", { ...e });
}
function $N(e) {
  const { size: t = 24, orientation: n = "left", className: r } = e;
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: handled by the parent component
    E.createElement(
      "svg",
      { className: r, width: t, height: t, viewBox: "0 0 24 24" },
      n === "up" && E.createElement("polygon", { points: "6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28" }),
      n === "down" && E.createElement("polygon", { points: "6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72" }),
      n === "left" && E.createElement("polygon", { points: "16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20" }),
      n === "right" && E.createElement("polygon", { points: "8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20" })
    )
  );
}
function FN(e) {
  const { day: t, modifiers: n, ...r } = e;
  return E.createElement("td", { ...r });
}
function WN(e) {
  const { day: t, modifiers: n, ...r } = e, o = E.useRef(null);
  return E.useEffect(() => {
    var s;
    n.focused && ((s = o.current) == null || s.focus());
  }, [n.focused]), E.createElement("button", { ref: o, ...r });
}
var pe;
(function(e) {
  e.Root = "root", e.Chevron = "chevron", e.Day = "day", e.DayButton = "day_button", e.CaptionLabel = "caption_label", e.Dropdowns = "dropdowns", e.Dropdown = "dropdown", e.DropdownRoot = "dropdown_root", e.Footer = "footer", e.MonthGrid = "month_grid", e.MonthCaption = "month_caption", e.MonthsDropdown = "months_dropdown", e.Month = "month", e.Months = "months", e.Nav = "nav", e.NextMonthButton = "button_next", e.PreviousMonthButton = "button_previous", e.Week = "week", e.Weeks = "weeks", e.Weekday = "weekday", e.Weekdays = "weekdays", e.WeekNumber = "week_number", e.WeekNumberHeader = "week_number_header", e.YearsDropdown = "years_dropdown";
})(pe || (pe = {}));
var Ue;
(function(e) {
  e.disabled = "disabled", e.hidden = "hidden", e.outside = "outside", e.focused = "focused", e.today = "today";
})(Ue || (Ue = {}));
var bn;
(function(e) {
  e.range_end = "range_end", e.range_middle = "range_middle", e.range_start = "range_start", e.selected = "selected";
})(bn || (bn = {}));
var Kt;
(function(e) {
  e.weeks_before_enter = "weeks_before_enter", e.weeks_before_exit = "weeks_before_exit", e.weeks_after_enter = "weeks_after_enter", e.weeks_after_exit = "weeks_after_exit", e.caption_after_enter = "caption_after_enter", e.caption_after_exit = "caption_after_exit", e.caption_before_enter = "caption_before_enter", e.caption_before_exit = "caption_before_exit";
})(Kt || (Kt = {}));
function LN(e) {
  const { options: t, className: n, components: r, classNames: o, ...s } = e, i = [o[pe.Dropdown], n].join(" "), a = t == null ? void 0 : t.find(({ value: c }) => c === s.value);
  return E.createElement(
    "span",
    { "data-disabled": s.disabled, className: o[pe.DropdownRoot] },
    E.createElement(r.Select, { className: i, ...s }, t == null ? void 0 : t.map(({ value: c, label: l, disabled: u }) => E.createElement(r.Option, { key: c, value: c, disabled: u }, l))),
    E.createElement(
      "span",
      { className: o[pe.CaptionLabel], "aria-hidden": !0 },
      a == null ? void 0 : a.label,
      E.createElement(r.Chevron, { orientation: "down", size: 18, className: o[pe.Chevron] })
    )
  );
}
function VN(e) {
  return E.createElement("div", { ...e });
}
function zN(e) {
  return E.createElement("div", { ...e });
}
function BN(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return E.createElement("div", { ...r }, e.children);
}
function HN(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return E.createElement("div", { ...r });
}
function GN(e) {
  return E.createElement("table", { ...e });
}
function YN(e) {
  return E.createElement("div", { ...e });
}
const nx = Di(void 0);
function Hi() {
  const e = fi(nx);
  if (e === void 0)
    throw new Error("useDayPicker() must be used within a custom component.");
  return e;
}
function UN(e) {
  const { components: t } = Hi();
  return E.createElement(t.Dropdown, { ...e });
}
function KN(e) {
  const { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: o, ...s } = e, { components: i, classNames: a, labels: { labelPrevious: c, labelNext: l } } = Hi(), u = Me((h) => {
    o && (n == null || n(h));
  }, [o, n]), d = Me((h) => {
    r && (t == null || t(h));
  }, [r, t]);
  return E.createElement(
    "nav",
    { ...s },
    E.createElement(
      i.PreviousMonthButton,
      { type: "button", className: a[pe.PreviousMonthButton], tabIndex: r ? void 0 : -1, "aria-disabled": r ? void 0 : !0, "aria-label": c(r), onClick: d },
      E.createElement(i.Chevron, { disabled: r ? void 0 : !0, className: a[pe.Chevron], orientation: "left" })
    ),
    E.createElement(
      i.NextMonthButton,
      { type: "button", className: a[pe.NextMonthButton], tabIndex: o ? void 0 : -1, "aria-disabled": o ? void 0 : !0, "aria-label": l(o), onClick: u },
      E.createElement(i.Chevron, { disabled: o ? void 0 : !0, orientation: "right", className: a[pe.Chevron] })
    )
  );
}
function qN(e) {
  const { components: t } = Hi();
  return E.createElement(t.Button, { ...e });
}
function XN(e) {
  return E.createElement("option", { ...e });
}
function ZN(e) {
  const { components: t } = Hi();
  return E.createElement(t.Button, { ...e });
}
function QN(e) {
  const { rootRef: t, ...n } = e;
  return E.createElement("div", { ...n, ref: t });
}
function JN(e) {
  return E.createElement("select", { ...e });
}
function e4(e) {
  const { week: t, ...n } = e;
  return E.createElement("tr", { ...n });
}
function t4(e) {
  return E.createElement("th", { ...e });
}
function n4(e) {
  return E.createElement(
    "thead",
    { "aria-hidden": !0 },
    E.createElement("tr", { ...e })
  );
}
function r4(e) {
  const { week: t, ...n } = e;
  return E.createElement("th", { ...n });
}
function o4(e) {
  return E.createElement("th", { ...e });
}
function s4(e) {
  return E.createElement("tbody", { ...e });
}
function i4(e) {
  const { components: t } = Hi();
  return E.createElement(t.Dropdown, { ...e });
}
const a4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Button: TN,
  CaptionLabel: jN,
  Chevron: $N,
  Day: FN,
  DayButton: WN,
  Dropdown: LN,
  DropdownNav: VN,
  Footer: zN,
  Month: BN,
  MonthCaption: HN,
  MonthGrid: GN,
  Months: YN,
  MonthsDropdown: UN,
  Nav: KN,
  NextMonthButton: qN,
  Option: XN,
  PreviousMonthButton: ZN,
  Root: QN,
  Select: JN,
  Week: e4,
  WeekNumber: r4,
  WeekNumberHeader: o4,
  Weekday: t4,
  Weekdays: n4,
  Weeks: s4,
  YearsDropdown: i4
}, Symbol.toStringTag, { value: "Module" }));
function Zn(e, t, n = !1, r = Hn) {
  let { from: o, to: s } = e;
  const { differenceInCalendarDays: i, isSameDay: a } = r;
  return o && s ? (i(s, o) < 0 && ([o, s] = [s, o]), i(t, o) >= (n ? 1 : 0) && i(s, t) >= (n ? 1 : 0)) : !n && s ? a(s, t) : !n && o ? a(o, t) : !1;
}
function qf(e) {
  return !!(e && typeof e == "object" && "before" in e && "after" in e);
}
function cl(e) {
  return !!(e && typeof e == "object" && "from" in e);
}
function Xf(e) {
  return !!(e && typeof e == "object" && "after" in e);
}
function Zf(e) {
  return !!(e && typeof e == "object" && "before" in e);
}
function rx(e) {
  return !!(e && typeof e == "object" && "dayOfWeek" in e);
}
function ox(e, t) {
  return Array.isArray(e) && e.every(t.isDate);
}
function Qn(e, t, n = Hn) {
  const r = Array.isArray(t) ? t : [t], { isSameDay: o, differenceInCalendarDays: s, isAfter: i } = n;
  return r.some((a) => {
    if (typeof a == "boolean")
      return a;
    if (n.isDate(a))
      return o(e, a);
    if (ox(a, n))
      return a.some((c) => o(e, c));
    if (cl(a))
      return Zn(a, e, !1, n);
    if (rx(a))
      return Array.isArray(a.dayOfWeek) ? a.dayOfWeek.includes(e.getDay()) : a.dayOfWeek === e.getDay();
    if (qf(a)) {
      const c = s(a.before, e), l = s(a.after, e), u = c > 0, d = l < 0;
      return i(a.before, a.after) ? d && u : u || d;
    }
    return Xf(a) ? s(e, a.after) > 0 : Zf(a) ? s(a.before, e) > 0 : typeof a == "function" ? a(e) : !1;
  });
}
function c4(e, t, n, r, o) {
  const { disabled: s, hidden: i, modifiers: a, showOutsideDays: c, broadcastCalendar: l, today: u = o.today() } = t, { isSameDay: d, isSameMonth: h, startOfMonth: p, isBefore: y, endOfMonth: C, isAfter: x } = o, w = n && p(n), v = r && C(r), g = {
    [Ue.focused]: [],
    [Ue.outside]: [],
    [Ue.disabled]: [],
    [Ue.hidden]: [],
    [Ue.today]: []
  }, S = {};
  for (const b of e) {
    const { date: _, displayMonth: k } = b, M = !!(k && !h(_, k)), O = !!(w && y(_, w)), R = !!(v && x(_, v)), I = !!(s && Qn(_, s, o)), N = !!(i && Qn(_, i, o)) || O || R || // Broadcast calendar will show outside days as default
    !l && !c && M || l && c === !1 && M, T = d(_, u);
    M && g.outside.push(b), I && g.disabled.push(b), N && g.hidden.push(b), T && g.today.push(b), a && Object.keys(a).forEach((V) => {
      const L = a == null ? void 0 : a[V];
      L && Qn(_, L, o) && (S[V] ? S[V].push(b) : S[V] = [b]);
    });
  }
  return (b) => {
    const _ = {
      [Ue.focused]: !1,
      [Ue.disabled]: !1,
      [Ue.hidden]: !1,
      [Ue.outside]: !1,
      [Ue.today]: !1
    }, k = {};
    for (const M in g) {
      const O = g[M];
      _[M] = O.some((R) => R === b);
    }
    for (const M in S)
      k[M] = S[M].some((O) => O === b);
    return {
      ..._,
      // custom modifiers should override all the previous ones
      ...k
    };
  };
}
function l4(e, t, n = {}) {
  return Object.entries(e).filter(([, o]) => o === !0).reduce((o, [s]) => (n[s] ? o.push(n[s]) : t[Ue[s]] ? o.push(t[Ue[s]]) : t[bn[s]] && o.push(t[bn[s]]), o), [t[pe.Day]]);
}
function d4(e) {
  return {
    ...a4,
    ...e
  };
}
function u4(e) {
  const t = {
    "data-mode": e.mode ?? void 0,
    "data-required": "required" in e ? e.required : void 0,
    "data-multiple-months": e.numberOfMonths && e.numberOfMonths > 1 || void 0,
    "data-week-numbers": e.showWeekNumber || void 0,
    "data-broadcast-calendar": e.broadcastCalendar || void 0,
    "data-nav-layout": e.navLayout || void 0
  };
  return Object.entries(e).forEach(([n, r]) => {
    n.startsWith("data-") && (t[n] = r);
  }), t;
}
function sx() {
  const e = {};
  for (const t in pe)
    e[pe[t]] = `rdp-${pe[t]}`;
  for (const t in Ue)
    e[Ue[t]] = `rdp-${Ue[t]}`;
  for (const t in bn)
    e[bn[t]] = `rdp-${bn[t]}`;
  for (const t in Kt)
    e[Kt[t]] = `rdp-${Kt[t]}`;
  return e;
}
function ix(e, t, n) {
  return (n ?? new _t(t)).formatMonthYear(e);
}
const f4 = ix;
function h4(e, t, n) {
  return (n ?? new _t(t)).format(e, "d");
}
function p4(e, t = Hn) {
  return t.format(e, "LLLL");
}
function m4(e, t, n) {
  return (n ?? new _t(t)).format(e, "cccccc");
}
function g4(e, t = Hn) {
  return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`);
}
function v4() {
  return "";
}
function ax(e, t = Hn) {
  return t.format(e, "yyyy");
}
const b4 = ax, y4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  formatCaption: ix,
  formatDay: h4,
  formatMonthCaption: f4,
  formatMonthDropdown: p4,
  formatWeekNumber: g4,
  formatWeekNumberHeader: v4,
  formatWeekdayName: m4,
  formatYearCaption: b4,
  formatYearDropdown: ax
}, Symbol.toStringTag, { value: "Module" }));
function x4(e) {
  return e != null && e.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption), e != null && e.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption), {
    ...y4,
    ...e
  };
}
function Qf(e, t, n, r) {
  let o = (r ?? new _t(n)).format(e, "PPPP");
  return t.today && (o = `Today, ${o}`), t.selected && (o = `${o}, selected`), o;
}
const w4 = Qf;
function Jf(e, t, n) {
  return (n ?? new _t(t)).formatMonthYear(e);
}
const C4 = Jf;
function cx(e, t, n, r) {
  let o = (r ?? new _t(n)).format(e, "PPPP");
  return t != null && t.today && (o = `Today, ${o}`), o;
}
function lx(e) {
  return "Choose the Month";
}
function dx() {
  return "";
}
const S4 = "Go to the Next Month";
function ux(e, t) {
  return S4;
}
function fx(e) {
  return "Go to the Previous Month";
}
function hx(e, t, n) {
  return (n ?? new _t(t)).format(e, "cccc");
}
function px(e, t) {
  return `Week ${e}`;
}
function mx(e) {
  return "Week Number";
}
function gx(e) {
  return "Choose the Year";
}
const _4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  labelCaption: C4,
  labelDay: w4,
  labelDayButton: Qf,
  labelGrid: Jf,
  labelGridcell: cx,
  labelMonthDropdown: lx,
  labelNav: dx,
  labelNext: ux,
  labelPrevious: fx,
  labelWeekNumber: px,
  labelWeekNumberHeader: mx,
  labelWeekday: hx,
  labelYearDropdown: gx
}, Symbol.toStringTag, { value: "Module" })), mn = (e, t, n) => t || (n ? typeof n == "function" ? n : (...r) => n : e);
function k4(e, t) {
  var r;
  const n = ((r = t.locale) == null ? void 0 : r.labels) ?? {};
  return {
    ..._4,
    ...e ?? {},
    labelDayButton: mn(Qf, e == null ? void 0 : e.labelDayButton, n.labelDayButton),
    labelMonthDropdown: mn(lx, e == null ? void 0 : e.labelMonthDropdown, n.labelMonthDropdown),
    labelNext: mn(ux, e == null ? void 0 : e.labelNext, n.labelNext),
    labelPrevious: mn(fx, e == null ? void 0 : e.labelPrevious, n.labelPrevious),
    labelWeekNumber: mn(px, e == null ? void 0 : e.labelWeekNumber, n.labelWeekNumber),
    labelYearDropdown: mn(gx, e == null ? void 0 : e.labelYearDropdown, n.labelYearDropdown),
    labelGrid: mn(Jf, e == null ? void 0 : e.labelGrid, n.labelGrid),
    labelGridcell: mn(cx, e == null ? void 0 : e.labelGridcell, n.labelGridcell),
    labelNav: mn(dx, e == null ? void 0 : e.labelNav, n.labelNav),
    labelWeekNumberHeader: mn(mx, e == null ? void 0 : e.labelWeekNumberHeader, n.labelWeekNumberHeader),
    labelWeekday: mn(hx, e == null ? void 0 : e.labelWeekday, n.labelWeekday)
  };
}
function E4(e, t, n, r, o) {
  const { startOfMonth: s, startOfYear: i, endOfYear: a, eachMonthOfInterval: c, getMonth: l } = o;
  return c({
    start: i(e),
    end: a(e)
  }).map((h) => {
    const p = r.formatMonthDropdown(h, o), y = l(h), C = t && h < s(t) || n && h > s(n) || !1;
    return { value: y, label: p, disabled: C };
  });
}
function P4(e, t = {}, n = {}) {
  let r = { ...t == null ? void 0 : t[pe.Day] };
  return Object.entries(e).filter(([, o]) => o === !0).forEach(([o]) => {
    r = {
      ...r,
      ...n == null ? void 0 : n[o]
    };
  }), r;
}
function M4(e, t, n, r) {
  const o = r ?? e.today(), s = n ? e.startOfBroadcastWeek(o, e) : t ? e.startOfISOWeek(o) : e.startOfWeek(o), i = [];
  for (let a = 0; a < 7; a++) {
    const c = e.addDays(s, a);
    i.push(c);
  }
  return i;
}
function O4(e, t, n, r, o = !1) {
  if (!e || !t)
    return;
  const { startOfYear: s, endOfYear: i, eachYearOfInterval: a, getYear: c } = r, l = s(e), u = i(t), d = a({ start: l, end: u });
  return o && d.reverse(), d.map((h) => {
    const p = n.formatYearDropdown(h, r);
    return {
      value: c(h),
      label: p,
      disabled: !1
    };
  });
}
function R4(e, t = {}) {
  var a;
  const { weekStartsOn: n, locale: r } = t, o = n ?? ((a = r == null ? void 0 : r.options) == null ? void 0 : a.weekStartsOn) ?? 0, s = (c) => {
    const l = typeof c == "number" || typeof c == "string" ? new Date(c) : c;
    return new Rt(l.getFullYear(), l.getMonth(), l.getDate(), 12, 0, 0, e);
  }, i = (c) => {
    const l = s(c);
    return new Date(l.getFullYear(), l.getMonth(), l.getDate(), 0, 0, 0, 0);
  };
  return {
    today: () => s(Rt.tz(e)),
    newDate: (c, l, u) => new Rt(c, l, u, 12, 0, 0, e),
    startOfDay: (c) => s(c),
    startOfWeek: (c, l) => {
      const u = s(c), d = (l == null ? void 0 : l.weekStartsOn) ?? o, h = (u.getDay() - d + 7) % 7;
      return u.setDate(u.getDate() - h), u;
    },
    startOfISOWeek: (c) => {
      const l = s(c), u = (l.getDay() - 1 + 7) % 7;
      return l.setDate(l.getDate() - u), l;
    },
    startOfMonth: (c) => {
      const l = s(c);
      return l.setDate(1), l;
    },
    startOfYear: (c) => {
      const l = s(c);
      return l.setMonth(0, 1), l;
    },
    endOfWeek: (c, l) => {
      const u = s(c), p = ((((l == null ? void 0 : l.weekStartsOn) ?? o) + 6) % 7 - u.getDay() + 7) % 7;
      return u.setDate(u.getDate() + p), u;
    },
    endOfISOWeek: (c) => {
      const l = s(c), u = (7 - l.getDay()) % 7;
      return l.setDate(l.getDate() + u), l;
    },
    endOfMonth: (c) => {
      const l = s(c);
      return l.setMonth(l.getMonth() + 1, 0), l;
    },
    endOfYear: (c) => {
      const l = s(c);
      return l.setMonth(11, 31), l;
    },
    eachMonthOfInterval: (c) => {
      const l = s(c.start), u = s(c.end), d = [], h = new Rt(l.getFullYear(), l.getMonth(), 1, 12, 0, 0, e), p = u.getFullYear() * 12 + u.getMonth();
      for (; h.getFullYear() * 12 + h.getMonth() <= p; )
        d.push(new Rt(h, e)), h.setMonth(h.getMonth() + 1, 1);
      return d;
    },
    // Normalize to noon once before arithmetic (avoid DST/midnight edge cases),
    // mutate the same TZDate, and return it.
    addDays: (c, l) => {
      const u = s(c);
      return u.setDate(u.getDate() + l), u;
    },
    addWeeks: (c, l) => {
      const u = s(c);
      return u.setDate(u.getDate() + l * 7), u;
    },
    addMonths: (c, l) => {
      const u = s(c);
      return u.setMonth(u.getMonth() + l), u;
    },
    addYears: (c, l) => {
      const u = s(c);
      return u.setFullYear(u.getFullYear() + l), u;
    },
    eachYearOfInterval: (c) => {
      const l = s(c.start), u = s(c.end), d = [], h = new Rt(l.getFullYear(), 0, 1, 12, 0, 0, e);
      for (; h.getFullYear() <= u.getFullYear(); )
        d.push(new Rt(h, e)), h.setFullYear(h.getFullYear() + 1, 0, 1);
      return d;
    },
    getWeek: (c, l) => {
      var d;
      const u = i(c);
      return Uf(u, {
        weekStartsOn: (l == null ? void 0 : l.weekStartsOn) ?? o,
        firstWeekContainsDate: (l == null ? void 0 : l.firstWeekContainsDate) ?? ((d = r == null ? void 0 : r.options) == null ? void 0 : d.firstWeekContainsDate) ?? 1
      });
    },
    getISOWeek: (c) => {
      const l = i(c);
      return Yf(l);
    },
    differenceInCalendarDays: (c, l) => {
      const u = i(c), d = i(l);
      return Gf(u, d);
    },
    differenceInCalendarMonths: (c, l) => {
      const u = i(c), d = i(l);
      return Uy(u, d);
    }
  };
}
const Gi = (e) => e instanceof HTMLElement ? e : null, Ul = (e) => [
  ...e.querySelectorAll("[data-animated-month]") ?? []
], D4 = (e) => Gi(e.querySelector("[data-animated-month]")), Kl = (e) => Gi(e.querySelector("[data-animated-caption]")), ql = (e) => Gi(e.querySelector("[data-animated-weeks]")), N4 = (e) => Gi(e.querySelector("[data-animated-nav]")), I4 = (e) => Gi(e.querySelector("[data-animated-weekdays]"));
function A4(e, t, { classNames: n, months: r, focused: o, dateLib: s }) {
  const i = yt(null), a = yt(r), c = yt(!1);
  $u(() => {
    const l = a.current;
    if (a.current = r, !t || !e.current || // safety check because the ref can be set to anything by consumers
    !(e.current instanceof HTMLElement) || // validation required for the animation to work as expected
    r.length === 0 || l.length === 0 || r.length !== l.length)
      return;
    const u = s.isSameMonth(r[0].date, l[0].date), d = s.isAfter(r[0].date, l[0].date), h = d ? n[Kt.caption_after_enter] : n[Kt.caption_before_enter], p = d ? n[Kt.weeks_after_enter] : n[Kt.weeks_before_enter], y = i.current, C = e.current.cloneNode(!0);
    if (C instanceof HTMLElement ? (Ul(C).forEach((g) => {
      if (!(g instanceof HTMLElement))
        return;
      const S = D4(g);
      S && g.contains(S) && g.removeChild(S);
      const b = Kl(g);
      b && b.classList.remove(h);
      const _ = ql(g);
      _ && _.classList.remove(p);
    }), i.current = C) : i.current = null, c.current || u || // skip animation if a day is focused because it can cause issues to the animation and is better for a11y
    o)
      return;
    const x = y instanceof HTMLElement ? Ul(y) : [], w = Ul(e.current);
    if (w != null && w.every((v) => v instanceof HTMLElement) && x && x.every((v) => v instanceof HTMLElement)) {
      c.current = !0, e.current.style.isolation = "isolate";
      const v = N4(e.current);
      v && (v.style.zIndex = "1"), w.forEach((g, S) => {
        const b = x[S];
        if (!b)
          return;
        g.style.position = "relative", g.style.overflow = "hidden";
        const _ = Kl(g);
        _ && _.classList.add(h);
        const k = ql(g);
        k && k.classList.add(p);
        const M = () => {
          c.current = !1, e.current && (e.current.style.isolation = ""), v && (v.style.zIndex = ""), _ && _.classList.remove(h), k && k.classList.remove(p), g.style.position = "", g.style.overflow = "", g.contains(b) && g.removeChild(b);
        };
        b.style.pointerEvents = "none", b.style.position = "absolute", b.style.overflow = "hidden", b.setAttribute("aria-hidden", "true");
        const O = I4(b);
        O && (O.style.opacity = "0");
        const R = Kl(b);
        R && (R.classList.add(d ? n[Kt.caption_before_exit] : n[Kt.caption_after_exit]), R.addEventListener("animationend", M));
        const I = ql(b);
        I && I.classList.add(d ? n[Kt.weeks_before_exit] : n[Kt.weeks_after_exit]), g.insertBefore(b, g.firstChild);
      });
    }
  });
}
function T4(e, t, n, r) {
  const o = e[0], s = e[e.length - 1], { ISOWeek: i, fixedWeeks: a, broadcastCalendar: c } = n ?? {}, { addDays: l, differenceInCalendarDays: u, differenceInCalendarMonths: d, endOfBroadcastWeek: h, endOfISOWeek: p, endOfMonth: y, endOfWeek: C, isAfter: x, startOfBroadcastWeek: w, startOfISOWeek: v, startOfWeek: g } = r, S = c ? w(o, r) : i ? v(o) : g(o), b = c ? h(s) : i ? p(y(s)) : C(y(s)), _ = t && (c ? h(t) : i ? p(t) : C(t)), k = _ && x(b, _) ? _ : b, M = u(k, S), O = d(s, o) + 1, R = [];
  for (let T = 0; T <= M; T++) {
    const V = l(S, T);
    R.push(V);
  }
  const N = (c ? 35 : 42) * O;
  if (a && R.length < N) {
    const T = N - R.length;
    for (let V = 0; V < T; V++) {
      const L = l(R[R.length - 1], 1);
      R.push(L);
    }
  }
  return R;
}
function j4(e) {
  const t = [];
  return e.reduce((n, r) => {
    const o = r.weeks.reduce((s, i) => s.concat(i.days.slice()), t.slice());
    return n.concat(o.slice());
  }, t.slice());
}
function $4(e, t, n, r) {
  const { numberOfMonths: o = 1 } = n, s = [];
  for (let i = 0; i < o; i++) {
    const a = r.addMonths(e, i);
    if (t && a > t)
      break;
    s.push(a);
  }
  return s;
}
function Em(e, t, n, r) {
  const { month: o, defaultMonth: s, today: i = r.today(), numberOfMonths: a = 1 } = e;
  let c = o || s || i;
  const { differenceInCalendarMonths: l, addMonths: u, startOfMonth: d } = r;
  if (n && l(n, c) < a - 1) {
    const h = -1 * (a - 1);
    c = u(n, h);
  }
  return t && l(c, t) < 0 && (c = t), d(c);
}
function F4(e, t, n, r) {
  const { addDays: o, endOfBroadcastWeek: s, endOfISOWeek: i, endOfMonth: a, endOfWeek: c, getISOWeek: l, getWeek: u, startOfBroadcastWeek: d, startOfISOWeek: h, startOfWeek: p } = r, y = e.reduce((C, x) => {
    const w = n.broadcastCalendar ? d(x, r) : n.ISOWeek ? h(x) : p(x), v = n.broadcastCalendar ? s(x) : n.ISOWeek ? i(a(x)) : c(a(x)), g = t.filter((k) => k >= w && k <= v), S = n.broadcastCalendar ? 35 : 42;
    if (n.fixedWeeks && g.length < S) {
      const k = t.filter((M) => {
        const O = S - g.length;
        return M > v && M <= o(v, O);
      });
      g.push(...k);
    }
    const b = g.reduce((k, M) => {
      const O = n.ISOWeek ? l(M) : u(M), R = k.find((N) => N.weekNumber === O), I = new tx(M, x, r);
      return R ? R.days.push(I) : k.push(new AN(O, [I])), k;
    }, []), _ = new IN(x, b);
    return C.push(_), C;
  }, []);
  return n.reverseMonths ? y.reverse() : y;
}
function W4(e, t) {
  let { startMonth: n, endMonth: r } = e;
  const { startOfYear: o, startOfDay: s, startOfMonth: i, endOfMonth: a, addYears: c, endOfYear: l, newDate: u, today: d } = t, { fromYear: h, toYear: p, fromMonth: y, toMonth: C } = e;
  !n && y && (n = y), !n && h && (n = t.newDate(h, 0, 1)), !r && C && (r = C), !r && p && (r = u(p, 11, 31));
  const x = e.captionLayout === "dropdown" || e.captionLayout === "dropdown-years";
  return n ? n = i(n) : h ? n = u(h, 0, 1) : !n && x && (n = o(c(e.today ?? d(), -100))), r ? r = a(r) : p ? r = u(p, 11, 31) : !r && x && (r = l(e.today ?? d())), [
    n && s(n),
    r && s(r)
  ];
}
function L4(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: s = 1 } = n, { startOfMonth: i, addMonths: a, differenceInCalendarMonths: c } = r, l = o ? s : 1, u = i(e);
  if (!t)
    return a(u, l);
  if (!(c(t, e) < s))
    return a(u, l);
}
function V4(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: s } = n, { startOfMonth: i, addMonths: a, differenceInCalendarMonths: c } = r, l = o ? s ?? 1 : 1, u = i(e);
  if (!t)
    return a(u, -l);
  if (!(c(u, t) <= 0))
    return a(u, -l);
}
function z4(e) {
  const t = [];
  return e.reduce((n, r) => n.concat(r.weeks.slice()), t.slice());
}
function ll(e, t) {
  const [n, r] = ht(e);
  return [t === void 0 ? n : t, r];
}
function B4(e, t) {
  var S;
  const [n, r] = W4(e, t), { startOfMonth: o, endOfMonth: s } = t, i = Em(e, n, r, t), [a, c] = ll(
    i,
    // initialMonth is always computed from props.month if provided
    e.month ? i : void 0
  );
  yn(() => {
    const b = Em(e, n, r, t);
    c(b);
  }, [e.timeZone]);
  const { months: l, weeks: u, days: d, previousMonth: h, nextMonth: p } = Jr(() => {
    const b = $4(a, r, { numberOfMonths: e.numberOfMonths }, t), _ = T4(b, e.endMonth ? s(e.endMonth) : void 0, {
      ISOWeek: e.ISOWeek,
      fixedWeeks: e.fixedWeeks,
      broadcastCalendar: e.broadcastCalendar
    }, t), k = F4(b, _, {
      broadcastCalendar: e.broadcastCalendar,
      fixedWeeks: e.fixedWeeks,
      ISOWeek: e.ISOWeek,
      reverseMonths: e.reverseMonths
    }, t), M = z4(k), O = j4(k), R = V4(a, n, e, t), I = L4(a, r, e, t);
    return {
      months: k,
      weeks: M,
      days: O,
      previousMonth: R,
      nextMonth: I
    };
  }, [
    t,
    a.getTime(),
    r == null ? void 0 : r.getTime(),
    n == null ? void 0 : n.getTime(),
    e.disableNavigation,
    e.broadcastCalendar,
    (S = e.endMonth) == null ? void 0 : S.getTime(),
    e.fixedWeeks,
    e.ISOWeek,
    e.numberOfMonths,
    e.pagedNavigation,
    e.reverseMonths
  ]), { disableNavigation: y, onMonthChange: C } = e, x = (b) => u.some((_) => _.days.some((k) => k.isEqualTo(b))), w = (b) => {
    if (y)
      return;
    let _ = o(b);
    n && _ < o(n) && (_ = o(n)), r && _ > o(r) && (_ = o(r)), c(_), C == null || C(_);
  };
  return {
    months: l,
    weeks: u,
    days: d,
    navStart: n,
    navEnd: r,
    previousMonth: h,
    nextMonth: p,
    goToMonth: w,
    goToDay: (b) => {
      x(b) || w(b.date);
    }
  };
}
var En;
(function(e) {
  e[e.Today = 0] = "Today", e[e.Selected = 1] = "Selected", e[e.LastFocused = 2] = "LastFocused", e[e.FocusedModifier = 3] = "FocusedModifier";
})(En || (En = {}));
function Pm(e) {
  return !e[Ue.disabled] && !e[Ue.hidden] && !e[Ue.outside];
}
function H4(e, t, n, r) {
  let o, s = -1;
  for (const i of e) {
    const a = t(i);
    Pm(a) && (a[Ue.focused] && s < En.FocusedModifier ? (o = i, s = En.FocusedModifier) : r != null && r.isEqualTo(i) && s < En.LastFocused ? (o = i, s = En.LastFocused) : n(i.date) && s < En.Selected ? (o = i, s = En.Selected) : a[Ue.today] && s < En.Today && (o = i, s = En.Today));
  }
  return o || (o = e.find((i) => Pm(t(i)))), o;
}
function G4(e, t, n, r, o, s, i) {
  const { ISOWeek: a, broadcastCalendar: c } = s, { addDays: l, addMonths: u, addWeeks: d, addYears: h, endOfBroadcastWeek: p, endOfISOWeek: y, endOfWeek: C, max: x, min: w, startOfBroadcastWeek: v, startOfISOWeek: g, startOfWeek: S } = i;
  let _ = {
    day: l,
    week: d,
    month: u,
    year: h,
    startOfWeek: (k) => c ? v(k, i) : a ? g(k) : S(k),
    endOfWeek: (k) => c ? p(k) : a ? y(k) : C(k)
  }[e](n, t === "after" ? 1 : -1);
  return t === "before" && r ? _ = x([r, _]) : t === "after" && o && (_ = w([o, _])), _;
}
function vx(e, t, n, r, o, s, i, a = 0) {
  if (a > 365)
    return;
  const c = G4(e, t, n.date, r, o, s, i), l = !!(s.disabled && Qn(c, s.disabled, i)), u = !!(s.hidden && Qn(c, s.hidden, i)), d = c, h = new tx(c, d, i);
  return !l && !u ? h : vx(e, t, h, r, o, s, i, a + 1);
}
function Y4(e, t, n, r, o) {
  const { autoFocus: s } = e, [i, a] = ht(), c = H4(t.days, n, r || (() => !1), i), [l, u] = ht(s ? c : void 0);
  return {
    isFocusTarget: (C) => !!(c != null && c.isEqualTo(C)),
    setFocused: u,
    focused: l,
    blur: () => {
      a(l), u(void 0);
    },
    moveFocus: (C, x) => {
      if (!l)
        return;
      const w = vx(C, x, l, t.navStart, t.navEnd, e, o);
      w && (e.disableNavigation && !t.days.some((g) => g.isEqualTo(w)) || (t.goToDay(w), u(w)));
    }
  };
}
function U4(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [s, i] = ll(n, o ? n : void 0), a = o ? n : s, { isSameDay: c } = t, l = (p) => (a == null ? void 0 : a.some((y) => c(y, p))) ?? !1, { min: u, max: d } = e;
  return {
    selected: a,
    select: (p, y, C) => {
      let x = [...a ?? []];
      if (l(p)) {
        if ((a == null ? void 0 : a.length) === u || r && (a == null ? void 0 : a.length) === 1)
          return;
        x = a == null ? void 0 : a.filter((w) => !c(w, p));
      } else
        (a == null ? void 0 : a.length) === d ? x = [p] : x = [...x, p];
      return o || i(x), o == null || o(x, p, y, C), x;
    },
    isSelected: l
  };
}
function K4(e, t, n = 0, r = 0, o = !1, s = Hn) {
  const { from: i, to: a } = t || {}, { isSameDay: c, isAfter: l, isBefore: u } = s;
  let d;
  if (!i && !a)
    d = { from: e, to: n > 0 ? void 0 : e };
  else if (i && !a)
    c(i, e) ? n === 0 ? d = { from: i, to: e } : o ? d = { from: i, to: void 0 } : d = void 0 : u(e, i) ? d = { from: e, to: i } : d = { from: i, to: e };
  else if (i && a)
    if (c(i, e) && c(a, e))
      o ? d = { from: i, to: a } : d = void 0;
    else if (c(i, e))
      d = { from: i, to: n > 0 ? void 0 : e };
    else if (c(a, e))
      d = { from: e, to: n > 0 ? void 0 : e };
    else if (u(e, i))
      d = { from: e, to: a };
    else if (l(e, i))
      d = { from: i, to: e };
    else if (l(e, a))
      d = { from: i, to: e };
    else
      throw new Error("Invalid range");
  if (d != null && d.from && (d != null && d.to)) {
    const h = s.differenceInCalendarDays(d.to, d.from);
    r > 0 && h > r ? d = { from: e, to: void 0 } : n > 1 && h < n && (d = { from: e, to: void 0 });
  }
  return d;
}
function q4(e, t, n = Hn) {
  const r = Array.isArray(t) ? t : [t];
  let o = e.from;
  const s = n.differenceInCalendarDays(e.to, e.from), i = Math.min(s, 6);
  for (let a = 0; a <= i; a++) {
    if (r.includes(o.getDay()))
      return !0;
    o = n.addDays(o, 1);
  }
  return !1;
}
function Mm(e, t, n = Hn) {
  return Zn(e, t.from, !1, n) || Zn(e, t.to, !1, n) || Zn(t, e.from, !1, n) || Zn(t, e.to, !1, n);
}
function X4(e, t, n = Hn) {
  const r = Array.isArray(t) ? t : [t];
  if (r.filter((a) => typeof a != "function").some((a) => typeof a == "boolean" ? a : n.isDate(a) ? Zn(e, a, !1, n) : ox(a, n) ? a.some((c) => Zn(e, c, !1, n)) : cl(a) ? a.from && a.to ? Mm(e, { from: a.from, to: a.to }, n) : !1 : rx(a) ? q4(e, a.dayOfWeek, n) : qf(a) ? n.isAfter(a.before, a.after) ? Mm(e, {
    from: n.addDays(a.after, 1),
    to: n.addDays(a.before, -1)
  }, n) : Qn(e.from, a, n) || Qn(e.to, a, n) : Xf(a) || Zf(a) ? Qn(e.from, a, n) || Qn(e.to, a, n) : !1))
    return !0;
  const i = r.filter((a) => typeof a == "function");
  if (i.length) {
    let a = e.from;
    const c = n.differenceInCalendarDays(e.to, e.from);
    for (let l = 0; l <= c; l++) {
      if (i.some((u) => u(a)))
        return !0;
      a = n.addDays(a, 1);
    }
  }
  return !1;
}
function Z4(e, t) {
  const { disabled: n, excludeDisabled: r, resetOnSelect: o, selected: s, required: i, onSelect: a } = e, [c, l] = ll(s, a ? s : void 0), u = a ? s : c;
  return {
    selected: u,
    select: (p, y, C) => {
      const { min: x, max: w } = e;
      let v;
      if (p) {
        const g = u == null ? void 0 : u.from, S = u == null ? void 0 : u.to, b = !!g && !!S, _ = !!g && !!S && t.isSameDay(g, S) && t.isSameDay(p, g);
        o && (b || !(u != null && u.from)) ? !i && _ ? v = void 0 : v = { from: p, to: void 0 } : v = K4(p, u, x, w, i, t);
      }
      return r && n && (v != null && v.from) && v.to && X4({ from: v.from, to: v.to }, n, t) && (v.from = p, v.to = void 0), a || l(v), a == null || a(v, p, y, C), v;
    },
    isSelected: (p) => u && Zn(u, p, !1, t)
  };
}
function Q4(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [s, i] = ll(n, o ? n : void 0), a = o ? n : s, { isSameDay: c } = t;
  return {
    selected: a,
    select: (d, h, p) => {
      let y = d;
      return !r && a && a && c(d, a) && (y = void 0), o || i(y), o == null || o(y, d, h, p), y;
    },
    isSelected: (d) => a ? c(a, d) : !1
  };
}
function J4(e, t) {
  const n = Q4(e, t), r = U4(e, t), o = Z4(e, t);
  switch (e.mode) {
    case "single":
      return n;
    case "multiple":
      return r;
    case "range":
      return o;
    default:
      return;
  }
}
function rn(e, t) {
  return e instanceof Rt && e.timeZone === t ? e : new Rt(e, t);
}
function ko(e, t, n) {
  return rn(e, t);
}
function Om(e, t, n) {
  return typeof e == "boolean" || typeof e == "function" ? e : e instanceof Date ? ko(e, t) : Array.isArray(e) ? e.map((r) => r instanceof Date ? ko(r, t) : r) : cl(e) ? {
    ...e,
    from: e.from ? rn(e.from, t) : e.from,
    to: e.to ? rn(e.to, t) : e.to
  } : qf(e) ? {
    before: ko(e.before, t),
    after: ko(e.after, t)
  } : Xf(e) ? {
    after: ko(e.after, t)
  } : Zf(e) ? {
    before: ko(e.before, t)
  } : e;
}
function Xl(e, t, n) {
  return e && (Array.isArray(e) ? e.map((r) => Om(r, t)) : Om(e, t));
}
function eI(e) {
  var fe;
  let t = e;
  const n = t.timeZone;
  if (n && (t = {
    ...e,
    timeZone: n
  }, t.today && (t.today = rn(t.today, n)), t.month && (t.month = rn(t.month, n)), t.defaultMonth && (t.defaultMonth = rn(t.defaultMonth, n)), t.startMonth && (t.startMonth = rn(t.startMonth, n)), t.endMonth && (t.endMonth = rn(t.endMonth, n)), t.mode === "single" && t.selected ? t.selected = rn(t.selected, n) : t.mode === "multiple" && t.selected ? t.selected = (fe = t.selected) == null ? void 0 : fe.map((te) => rn(te, n)) : t.mode === "range" && t.selected && (t.selected = {
    from: t.selected.from ? rn(t.selected.from, n) : t.selected.from,
    to: t.selected.to ? rn(t.selected.to, n) : t.selected.to
  }), t.disabled !== void 0 && (t.disabled = Xl(t.disabled, n)), t.hidden !== void 0 && (t.hidden = Xl(t.hidden, n)), t.modifiers)) {
    const te = {};
    Object.keys(t.modifiers).forEach((oe) => {
      var Q;
      te[oe] = Xl((Q = t.modifiers) == null ? void 0 : Q[oe], n);
    }), t.modifiers = te;
  }
  const { components: r, formatters: o, labels: s, dateLib: i, locale: a, classNames: c } = Jr(() => {
    const te = { ...Kf, ...t.locale }, oe = t.broadcastCalendar ? 1 : t.weekStartsOn, Q = t.noonSafe && t.timeZone ? R4(t.timeZone, {
      weekStartsOn: oe,
      locale: te
    }) : void 0, se = t.dateLib && Q ? { ...Q, ...t.dateLib } : t.dateLib ?? Q, Oe = new _t({
      locale: te,
      weekStartsOn: oe,
      firstWeekContainsDate: t.firstWeekContainsDate,
      useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
      useAdditionalDayOfYearTokens: t.useAdditionalDayOfYearTokens,
      timeZone: t.timeZone,
      numerals: t.numerals
    }, se);
    return {
      dateLib: Oe,
      components: d4(t.components),
      formatters: x4(t.formatters),
      labels: k4(t.labels, Oe.options),
      locale: te,
      classNames: { ...sx(), ...t.classNames }
    };
  }, [
    t.locale,
    t.broadcastCalendar,
    t.weekStartsOn,
    t.firstWeekContainsDate,
    t.useAdditionalWeekYearTokens,
    t.useAdditionalDayOfYearTokens,
    t.timeZone,
    t.numerals,
    t.dateLib,
    t.noonSafe,
    t.components,
    t.formatters,
    t.labels,
    t.classNames
  ]);
  t.today || (t = { ...t, today: i.today() });
  const { captionLayout: l, mode: u, navLayout: d, numberOfMonths: h = 1, onDayBlur: p, onDayClick: y, onDayFocus: C, onDayKeyDown: x, onDayMouseEnter: w, onDayMouseLeave: v, onNextClick: g, onPrevClick: S, showWeekNumber: b, styles: _ } = t, { formatCaption: k, formatDay: M, formatMonthDropdown: O, formatWeekNumber: R, formatWeekNumberHeader: I, formatWeekdayName: N, formatYearDropdown: T } = o, V = B4(t, i), { days: L, months: D, navStart: G, navEnd: z, previousMonth: B, nextMonth: j, goToMonth: H } = V, P = c4(L, t, G, z, i), { isSelected: F, select: q, selected: W } = J4(t, i) ?? {}, { blur: $, focused: U, isFocusTarget: le, moveFocus: X, setFocused: K } = Y4(t, V, P, F ?? (() => !1), i), { labelDayButton: be, labelGridcell: ye, labelGrid: ne, labelMonthDropdown: de, labelNav: ge, labelPrevious: Ye, labelNext: Re, labelWeekday: kt, labelWeekNumber: gt, labelWeekNumberHeader: xt, labelYearDropdown: Fe } = s, rt = Jr(() => M4(i, t.ISOWeek, t.broadcastCalendar, t.today), [i, t.ISOWeek, t.broadcastCalendar, t.today]), lt = u !== void 0 || y !== void 0, tn = Me(() => {
    B && (H(B), S == null || S(B));
  }, [B, H, S]), Vt = Me(() => {
    j && (H(j), g == null || g(j));
  }, [H, j, g]), we = Me((te, oe) => (Q) => {
    Q.preventDefault(), Q.stopPropagation(), K(te), !oe.disabled && (q == null || q(te.date, oe, Q), y == null || y(te.date, oe, Q));
  }, [q, y, K]), Tt = Me((te, oe) => (Q) => {
    K(te), C == null || C(te.date, oe, Q);
  }, [C, K]), Yn = Me((te, oe) => (Q) => {
    $(), p == null || p(te.date, oe, Q);
  }, [$, p]), hn = Me((te, oe) => (Q) => {
    const se = {
      ArrowLeft: [
        Q.shiftKey ? "month" : "day",
        t.dir === "rtl" ? "after" : "before"
      ],
      ArrowRight: [
        Q.shiftKey ? "month" : "day",
        t.dir === "rtl" ? "before" : "after"
      ],
      ArrowDown: [Q.shiftKey ? "year" : "week", "after"],
      ArrowUp: [Q.shiftKey ? "year" : "week", "before"],
      PageUp: [Q.shiftKey ? "year" : "month", "before"],
      PageDown: [Q.shiftKey ? "year" : "month", "after"],
      Home: ["startOfWeek", "before"],
      End: ["endOfWeek", "after"]
    };
    if (se[Q.key]) {
      Q.preventDefault(), Q.stopPropagation();
      const [Oe, me] = se[Q.key];
      X(Oe, me);
    }
    x == null || x(te.date, oe, Q);
  }, [X, x, t.dir]), hr = Me((te, oe) => (Q) => {
    w == null || w(te.date, oe, Q);
  }, [w]), Sn = Me((te, oe) => (Q) => {
    v == null || v(te.date, oe, Q);
  }, [v]), nn = Me((te) => (oe) => {
    const Q = Number(oe.target.value), se = i.setMonth(i.startOfMonth(te), Q);
    H(se);
  }, [i, H]), Un = Me((te) => (oe) => {
    const Q = Number(oe.target.value), se = i.setYear(i.startOfMonth(te), Q);
    H(se);
  }, [i, H]), { className: pr, style: Et } = Jr(() => ({
    className: [c[pe.Root], t.className].filter(Boolean).join(" "),
    style: { ..._ == null ? void 0 : _[pe.Root], ...t.style }
  }), [c, t.className, t.style, _]), Y = u4(t), ee = yt(null);
  A4(ee, !!t.animate, {
    classNames: c,
    months: D,
    focused: U,
    dateLib: i
  });
  const re = {
    dayPickerProps: t,
    selected: W,
    select: q,
    isSelected: F,
    months: D,
    nextMonth: j,
    previousMonth: B,
    goToMonth: H,
    getModifiers: P,
    components: r,
    classNames: c,
    styles: _,
    labels: s,
    formatters: o
  };
  return E.createElement(
    nx.Provider,
    { value: re },
    E.createElement(
      r.Root,
      { rootRef: t.animate ? ee : void 0, className: pr, style: Et, dir: t.dir, id: t.id, lang: t.lang ?? a.code, nonce: t.nonce, title: t.title, role: t.role, "aria-label": t["aria-label"], "aria-labelledby": t["aria-labelledby"], ...Y },
      E.createElement(
        r.Months,
        { className: c[pe.Months], style: _ == null ? void 0 : _[pe.Months] },
        !t.hideNavigation && !d && E.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[pe.Nav], style: _ == null ? void 0 : _[pe.Nav], "aria-label": ge(), onPreviousClick: tn, onNextClick: Vt, previousMonth: B, nextMonth: j }),
        D.map((te, oe) => E.createElement(
          r.Month,
          {
            "data-animated-month": t.animate ? "true" : void 0,
            className: c[pe.Month],
            style: _ == null ? void 0 : _[pe.Month],
            // biome-ignore lint/suspicious/noArrayIndexKey: breaks animation
            key: oe,
            displayIndex: oe,
            calendarMonth: te
          },
          d === "around" && !t.hideNavigation && oe === 0 && E.createElement(
            r.PreviousMonthButton,
            { type: "button", className: c[pe.PreviousMonthButton], tabIndex: B ? void 0 : -1, "aria-disabled": B ? void 0 : !0, "aria-label": Ye(B), onClick: tn, "data-animated-button": t.animate ? "true" : void 0 },
            E.createElement(r.Chevron, { disabled: B ? void 0 : !0, className: c[pe.Chevron], orientation: t.dir === "rtl" ? "right" : "left" })
          ),
          E.createElement(r.MonthCaption, { "data-animated-caption": t.animate ? "true" : void 0, className: c[pe.MonthCaption], style: _ == null ? void 0 : _[pe.MonthCaption], calendarMonth: te, displayIndex: oe }, l != null && l.startsWith("dropdown") ? E.createElement(
            r.DropdownNav,
            { className: c[pe.Dropdowns], style: _ == null ? void 0 : _[pe.Dropdowns] },
            (() => {
              const Q = l === "dropdown" || l === "dropdown-months" ? E.createElement(r.MonthsDropdown, { key: "month", className: c[pe.MonthsDropdown], "aria-label": de(), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: nn(te.date), options: E4(te.date, G, z, o, i), style: _ == null ? void 0 : _[pe.Dropdown], value: i.getMonth(te.date) }) : E.createElement("span", { key: "month" }, O(te.date, i)), se = l === "dropdown" || l === "dropdown-years" ? E.createElement(r.YearsDropdown, { key: "year", className: c[pe.YearsDropdown], "aria-label": Fe(i.options), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: Un(te.date), options: O4(G, z, o, i, !!t.reverseYears), style: _ == null ? void 0 : _[pe.Dropdown], value: i.getYear(te.date) }) : E.createElement("span", { key: "year" }, T(te.date, i));
              return i.getMonthYearOrder() === "year-first" ? [se, Q] : [Q, se];
            })(),
            E.createElement("span", { role: "status", "aria-live": "polite", style: {
              border: 0,
              clip: "rect(0 0 0 0)",
              height: "1px",
              margin: "-1px",
              overflow: "hidden",
              padding: 0,
              position: "absolute",
              width: "1px",
              whiteSpace: "nowrap",
              wordWrap: "normal"
            } }, k(te.date, i.options, i))
          ) : E.createElement(r.CaptionLabel, { className: c[pe.CaptionLabel], role: "status", "aria-live": "polite" }, k(te.date, i.options, i))),
          d === "around" && !t.hideNavigation && oe === h - 1 && E.createElement(
            r.NextMonthButton,
            { type: "button", className: c[pe.NextMonthButton], tabIndex: j ? void 0 : -1, "aria-disabled": j ? void 0 : !0, "aria-label": Re(j), onClick: Vt, "data-animated-button": t.animate ? "true" : void 0 },
            E.createElement(r.Chevron, { disabled: j ? void 0 : !0, className: c[pe.Chevron], orientation: t.dir === "rtl" ? "left" : "right" })
          ),
          oe === h - 1 && d === "after" && !t.hideNavigation && E.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[pe.Nav], style: _ == null ? void 0 : _[pe.Nav], "aria-label": ge(), onPreviousClick: tn, onNextClick: Vt, previousMonth: B, nextMonth: j }),
          E.createElement(
            r.MonthGrid,
            { role: "grid", "aria-multiselectable": u === "multiple" || u === "range", "aria-label": ne(te.date, i.options, i) || void 0, className: c[pe.MonthGrid], style: _ == null ? void 0 : _[pe.MonthGrid] },
            !t.hideWeekdays && E.createElement(
              r.Weekdays,
              { "data-animated-weekdays": t.animate ? "true" : void 0, className: c[pe.Weekdays], style: _ == null ? void 0 : _[pe.Weekdays] },
              b && E.createElement(r.WeekNumberHeader, { "aria-label": xt(i.options), className: c[pe.WeekNumberHeader], style: _ == null ? void 0 : _[pe.WeekNumberHeader], scope: "col" }, I()),
              rt.map((Q) => E.createElement(r.Weekday, { "aria-label": kt(Q, i.options, i), className: c[pe.Weekday], key: String(Q), style: _ == null ? void 0 : _[pe.Weekday], scope: "col" }, N(Q, i.options, i)))
            ),
            E.createElement(r.Weeks, { "data-animated-weeks": t.animate ? "true" : void 0, className: c[pe.Weeks], style: _ == null ? void 0 : _[pe.Weeks] }, te.weeks.map((Q) => E.createElement(
              r.Week,
              { className: c[pe.Week], key: Q.weekNumber, style: _ == null ? void 0 : _[pe.Week], week: Q },
              b && E.createElement(r.WeekNumber, { week: Q, style: _ == null ? void 0 : _[pe.WeekNumber], "aria-label": gt(Q.weekNumber, {
                locale: a
              }), className: c[pe.WeekNumber], scope: "row", role: "rowheader" }, R(Q.weekNumber, i)),
              Q.days.map((se) => {
                const { date: Oe } = se, me = P(se);
                if (me[Ue.focused] = !me.hidden && !!(U != null && U.isEqualTo(se)), me[bn.selected] = (F == null ? void 0 : F(Oe)) || me.selected, cl(W)) {
                  const { from: jt, to: Qe } = W;
                  me[bn.range_start] = !!(jt && Qe && i.isSameDay(Oe, jt)), me[bn.range_end] = !!(jt && Qe && i.isSameDay(Oe, Qe)), me[bn.range_middle] = Zn(W, Oe, !0, i);
                }
                const ot = P4(me, _, t.modifiersStyles), zt = l4(me, c, t.modifiersClassNames), mr = !lt && !me.hidden ? ye(Oe, me, i.options, i) : void 0;
                return E.createElement(r.Day, { key: `${se.isoDate}_${se.displayMonthId}`, day: se, modifiers: me, className: zt.join(" "), style: ot, role: "gridcell", "aria-selected": me.selected || void 0, "aria-label": mr, "data-day": se.isoDate, "data-month": se.outside ? se.dateMonthId : void 0, "data-selected": me.selected || void 0, "data-disabled": me.disabled || void 0, "data-hidden": me.hidden || void 0, "data-outside": se.outside || void 0, "data-focused": me.focused || void 0, "data-today": me.today || void 0 }, !me.hidden && lt ? E.createElement(r.DayButton, { className: c[pe.DayButton], style: _ == null ? void 0 : _[pe.DayButton], type: "button", day: se, modifiers: me, disabled: !me.focused && me.disabled || void 0, "aria-disabled": me.focused && me.disabled || void 0, tabIndex: le(se) ? 0 : -1, "aria-label": be(Oe, me, i.options, i), onClick: we(se, me), onBlur: Yn(se, me), onFocus: Tt(se, me), onKeyDown: hn(se, me), onMouseEnter: hr(se, me), onMouseLeave: Sn(se, me) }, M(Oe, i.options, i)) : !me.hidden && M(se.date, i.options, i));
              })
            )))
          )
        ))
      ),
      t.footer && E.createElement(r.Footer, { className: c[pe.Footer], style: _ == null ? void 0 : _[pe.Footer], role: "status", "aria-live": "polite" }, t.footer)
    )
  );
}
const tI = {
  ...NN,
  labels: {
    labelDayButton: (e, t, n, r) => {
      let s = (r ?? new _t(n)).format(e, "PPPP");
      return t.today && (s = `今日、${s}`), t.selected && (s = `${s}、選択済み`), s;
    },
    labelMonthDropdown: "月を選択",
    labelNext: "次の月へ",
    labelPrevious: "前の月へ",
    labelWeekNumber: (e) => `第${e}週`,
    labelYearDropdown: "年を選択",
    labelGrid: (e, t, n) => (n ?? new _t(t)).formatMonthYear(e),
    labelGridcell: (e, t, n, r) => {
      let s = (r ?? new _t(n)).format(e, "PPPP");
      return t != null && t.today && (s = `今日、${s}`), s;
    },
    labelNav: "ナビゲーションバー",
    labelWeekNumberHeader: "週番号",
    labelWeekday: (e, t, n) => (n ?? new _t(t)).format(e, "cccc")
  }
}, nI = (e) => `bg-surface-primary border-surface-default rounded-md p-md gap-2.5 flex
  flex-col border border-surface-default transition-shadow duration-200 flex-shrink-0 ${e ? "" : "shadow-overlay"}`, xa = (e) => {
  if (!e) return null;
  if (e instanceof Date)
    return isNaN(e.getTime()) ? null : e;
  const t = new Date(e);
  return isNaN(t.getTime()) ? null : t;
}, bx = E.forwardRef(
  ({
    value: e,
    onChange: t,
    defaultValue: n,
    minDate: r,
    maxDate: o,
    disabled: s = !1,
    footer: i,
    className: a,
    showOutsideDays: c = !0,
    fixedWeeks: l = !0,
    defaultMonth: u,
    inline: d = !1,
    locale: h = "ja",
    ...p
  }, y) => {
    const [C, x] = E.useState(
      () => xa(n || null)
    ), w = e !== void 0, v = w ? xa(e) : C, g = E.useMemo(
      () => xa(r || null),
      [r]
    ), S = E.useMemo(
      () => xa(o || null),
      [o]
    ), b = E.useMemo(() => !g || !S ? !0 : g <= S, [g, S]), _ = E.useMemo(() => {
      if (S) return S;
      const M = /* @__PURE__ */ new Date();
      return new Date(M.getFullYear() + 10, 11, 31);
    }, [S]), k = (M) => {
      const O = M || null;
      w || x(O), t == null || t(O);
    };
    return /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: y,
        className: A(nI(d), a),
        ...p,
        children: /* @__PURE__ */ f.jsx(
          eI,
          {
            animate: !1,
            mode: "single",
            selected: v || void 0,
            onSelect: k,
            locale: h === "ja" ? tI : Kf,
            captionLayout: "dropdown",
            navLayout: "after",
            formatters: {
              formatYearDropdown: (M) => `${M.getFullYear()}${h === "ja" ? "年" : ""}`
            },
            disabled: b ? [
              ...g ? [{ before: g }] : [],
              ...S ? [{ after: S }] : [],
              ...s ? [{ before: /* @__PURE__ */ new Date("3000-01-01") }] : []
            ] : [
              {
                before: /* @__PURE__ */ new Date("1900-01-01"),
                after: /* @__PURE__ */ new Date("1899-12-31")
              }
            ],
            ...g ? { startMonth: g } : {},
            endMonth: _,
            showOutsideDays: c,
            fixedWeeks: l,
            footer: i,
            defaultMonth: u || v || /* @__PURE__ */ new Date(),
            autoFocus: !1,
            classNames: (() => {
              const M = sx(), O = "text-interactive-primary-default hover:bg-interactive-neutral-hover hover:text-interactive-primary-hover transition-colors p-xxs cursor-pointer";
              return {
                // Root container
                root: `${M.root} shadow-none gap-2.5 ![--rdp-nav-height:20px] ![--rdp-nav-button-width:20px] ![--rdp-nav-button-height:20px]`,
                // Month wrapper - CSS Grid with 2 columns for header row
                month: "grid grid-cols-[1fr_auto] auto-rows-auto",
                // Header elements - dropdowns on left (col 1, row 1)
                month_caption: "col-start-1 row-start-1 px-xxs mb-md flex items-center",
                caption_label: "hidden",
                dropdowns: "flex gap-xxs items-center",
                dropdown: "border border-shape-interactive-neutral-default rounded-xs px-xs pr-xxs py-xxs gap-xxxs flex items-center text-lg font-bold text-body-primary cursor-pointer hover:border-shape-interactive-neutral-hover focus:outline-none focus:ring-2 focus:ring-interactive-focused transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                dropdown_root: "relative",
                // Navigation - on right (col 2, row 1)
                nav: "col-start-2 row-start-1 flex gap-xxs items-center px-xxs mb-md",
                // Calendar grid below (spans both columns, row 2)
                month_grid: "col-span-2 row-start-2",
                weekdays: "mb-xs",
                weekday: "text-body-secondary text-[0.8125rem] font-normal leading-5 tracking-normal text-center",
                button_previous: `${O} flex items-center justify-center`,
                button_next: `${O} flex items-center justify-center`,
                chevron: "fill-current text-interactive-primary-default w-5 h-5",
                // Day states
                day: "rounded-md transition-colors text-body-primary text-md !w-9 !h-9",
                day_button: "!w-full !h-full border border-transparent rounded-sm active:text-interactive-primary-active hover:bg-interactive-neutral-hover  cursor-pointer",
                today: "text-interactive-primary-active border-surface-warning [&>button]:!border-interactive-default",
                selected: "[&>button]:!bg-input-selected [&>button]:!text-body-inverse [&>button]:!font-bold hover:[&>button]:!bg-input-selected hover:[&>button]:!border-transparent hover:[&>button]:!text-body-inverse",
                outside: "text-body-secondary text-md border border-transparent",
                // `!` so the color wins over `day` and `outside`, which set
                // one on the same element.
                disabled: "!text-body-disabled text-md leading-none tracking-normal [&>button]:!cursor-not-allowed [&>button]:hover:bg-transparent",
                // `w-0 min-w-full` keeps a long footer from widening the calendar.
                footer: "mt-xs px-xxs w-0 min-w-full text-sm text-body-secondary"
              };
            })()
          }
        )
      }
    );
  }
);
bx.displayName = "Calendar";
const Rm = ve(
  `font-normal inline-flex items-baseline justify-center border
  border-transparent decoration-solid decoration-from-font
  underline-offset-[0.1875rem] transition-colors duration-75`,
  {
    variants: {
      intent: {
        primary: `text-interactive-primary-default
        hover:text-interactive-primary-hover
        active:text-interactive-primary-active
        [:not(:hover):not(:active)]:underline`,
        secondary: "text-body-primary [:not(:hover):not(:active)]:underline",
        tertiary: `text-body-secondary [&_svg]:text-shape-primary
        hover:underline active:underline`,
        inverse: `text-shape-interactive-inverse
        [&_svg]:text-shape-interactive-inverse not-[:hover]:underline`
      },
      size: {
        lg: "gap-xxs text-lg",
        md: "gap-xxxs text-md",
        sm: "gap-xxxs text-sm",
        xs: "gap-xxxs text-xs",
        inherit: "gap-xxxs"
      },
      disabled: {
        true: `text-body-disabled [&_svg]:text-shape-interactive-disabled
        pointer-events-none`
      }
    },
    defaultVariants: {
      intent: "primary",
      size: "inherit"
    }
  }
), rI = {
  lg: 16,
  md: 14,
  sm: 12,
  xs: 10
}, wi = E.forwardRef(
  ({
    className: e,
    intent: t = "primary",
    size: n = "inherit",
    asChild: r = !1,
    disabled: o,
    leadingIcon: s,
    trailingIcon: i,
    children: a,
    ...c
  }, l) => {
    const u = r ? ao : "a", h = rI[n === "inherit" ? "md" : n];
    return r ? /* @__PURE__ */ f.jsx(
      u,
      {
        ref: l,
        className: A(
          Rm({ intent: t, size: n, disabled: o }),
          e
        ),
        ...c,
        children: a
      }
    ) : /* @__PURE__ */ f.jsxs(
      u,
      {
        ref: l,
        className: A(Rm({ intent: t, size: n, disabled: o }), e),
        ...c,
        children: [
          s && /* @__PURE__ */ f.jsx("span", { className: "flex flex-shrink-0 items-center self-center", children: bt(s, { size: h }) }),
          a,
          i && /* @__PURE__ */ f.jsx("span", { className: "flex flex-shrink-0 items-center self-center", children: bt(i, { size: h }) })
        ]
      }
    );
  }
);
wi.displayName = "TextLink";
const oI = ve(
  "rounded-sm gap-xxs py-sm px-md flex items-start overflow-hidden border",
  {
    variants: {
      intent: {
        info: "bg-surface-inprogress border-surface-info",
        success: "bg-surface-success border-surface-success",
        warning: "bg-surface-warning border-surface-warning",
        alert: "bg-surface-alert border-surface-alert",
        paid: "bg-surface-primary border-surface-success"
      }
    },
    defaultVariants: {
      intent: "info"
    }
  }
), sI = ve("size-5 shrink-0", {
  variants: {
    intent: {
      info: "text-shape-status-info",
      success: "text-shape-status-success",
      warning: "text-shape-status-warning",
      alert: "text-shape-status-alert",
      paid: "text-shape-status-success"
    }
  },
  defaultVariants: {
    intent: "info"
  }
}), iI = ve("font-bold text-md", {
  variants: {
    intent: {
      info: "text-body-primary",
      success: "text-body-primary",
      warning: "text-body-primary",
      alert: "text-body-primary",
      paid: "text-body-success"
    }
  },
  defaultVariants: {
    intent: "info"
  }
}), aI = ve(
  "text-body-primary font-normal leading-6 text-md"
), cI = ve("min-w-0 gap-xxxs flex flex-1 flex-col"), lI = {
  info: Ia,
  success: Og,
  warning: Ia,
  alert: Ia,
  paid: fC
}, dI = E.forwardRef(
  ({
    className: e,
    intent: t = "info",
    title: n,
    description: r,
    children: o,
    action: s,
    icon: i,
    ...a
  }, c) => {
    const l = i || lI[t];
    return /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: c,
        className: A(oI({ intent: t }), e),
        ...a,
        children: /* @__PURE__ */ f.jsxs("div", { className: A(cI()), children: [
          n && /* @__PURE__ */ f.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex", children: [
              /* @__PURE__ */ f.jsx(
                "div",
                {
                  className: A(sI({ intent: t }), "top-0.5 relative"),
                  children: bt(l, { className: "size-full" })
                }
              ),
              /* @__PURE__ */ f.jsx("div", { className: A(iI({ intent: t })), children: n })
            ] }),
            s && (s.href ? /* @__PURE__ */ f.jsx(
              wi,
              {
                href: s.href,
                target: s.target,
                rel: s.rel,
                intent: "primary",
                size: "sm",
                children: s.label
              }
            ) : /* @__PURE__ */ f.jsx(
              wi,
              {
                onClick: s.onClick,
                intent: "primary",
                size: "sm",
                asChild: !0,
                children: /* @__PURE__ */ f.jsx("button", { type: "button", className: "cursor-pointer", children: s.label })
              }
            ))
          ] }),
          (o || r) && /* @__PURE__ */ f.jsx("div", { className: A(aI()), children: o || r })
        ] })
      }
    );
  }
);
dI.displayName = "Callout";
const yx = E.createContext(!1), uI = ve("grid grid-cols-1", {
  variants: {
    columns: {
      1: "",
      2: "md:grid-cols-2",
      3: "md:grid-cols-3",
      4: "md:grid-cols-4"
    },
    gap: {
      xxxs: "gap-xxxs",
      xxs: "gap-xxs",
      xs: "gap-xs",
      sm: "gap-sm",
      md: "gap-md",
      lg: "gap-lg",
      xl: "gap-xl",
      xxl: "gap-xxl",
      xxxl: "gap-xxxl"
    }
  }
}), xx = E.forwardRef(
  ({ columns: e = 1, gap: t = "xs", className: n, children: r, ...o }, s) => (
    // WebKit drops the list semantics of a `ul` without list markers
    /* @__PURE__ */ f.jsx(
      "ul",
      {
        ref: s,
        role: "list",
        className: A(uI({ columns: e, gap: t }), n),
        ...o,
        children: /* @__PURE__ */ f.jsx(yx.Provider, { value: !0, children: r })
      }
    )
  )
);
xx.displayName = "Card.List";
const fI = ve(
  `bg-surface-primary border-surface-default text-body-primary px-md py-sm
  gap-xxs rounded-lg min-w-0 flex w-full flex-col border text-start`,
  {
    variants: {
      interactive: {
        true: `hover:bg-interactive-neutral-hover
        active:bg-interactive-neutral-active
        focus-visible:ring-interactive-focused cursor-pointer transition-colors
        focus-visible:ring-4 focus-visible:outline-none`
      }
    }
  }
), Ns = (e) => e != null && e !== !1 && e !== !0 && e !== "", wa = (e, ...t) => t.some((n) => (e == null ? void 0 : e[n]) !== void 0), wx = E.forwardRef(
  ({
    asChild: e = !1,
    children: t,
    interactive: n = e,
    status: r,
    trailing: o,
    title: s,
    content: i,
    className: a,
    ...c
  }, l) => {
    const u = E.useContext(yx), d = E.useId(), h = `${d}-title`, p = `${d}-top`, y = `${d}-content`, C = e ? ao : "div", x = t == null ? void 0 : t.props, w = Ns(r) || Ns(o), v = Ns(i), g = e && !wa(c, "aria-label", "aria-labelledby") && !wa(x, "aria-label", "aria-labelledby"), S = e && !wa(c, "aria-describedby") && !wa(x, "aria-describedby") && [w && p, v && y].filter(Boolean).join(" ") || void 0, b = {
      ...g && { "aria-labelledby": h },
      ...S && { "aria-describedby": S }
    }, _ = /* @__PURE__ */ f.jsxs(
      C,
      {
        ref: l,
        className: A(
          fI({ interactive: e && n }),
          a
        ),
        ...c,
        children: [
          w && /* @__PURE__ */ f.jsxs(
            "div",
            {
              id: S ? p : void 0,
              "data-slot": "top",
              className: "gap-xs flex items-center",
              children: [
                Ns(r) && /* @__PURE__ */ f.jsx("div", { "data-slot": "status", className: "max-w-full shrink-0", children: r }),
                Ns(o) && /* @__PURE__ */ f.jsx(
                  "div",
                  {
                    "data-slot": "trailing",
                    className: `text-body-secondary min-w-0 text-sm leading-normal
                  ms-auto text-end`,
                    children: o
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ f.jsxs("div", { className: "gap-xs flex flex-col", children: [
            /* @__PURE__ */ f.jsx(
              "div",
              {
                id: g ? h : void 0,
                "data-slot": "title",
                className: "text-md min-w-0 font-bold leading-[1.2] wrap-anywhere",
                children: s
              }
            ),
            v && /* @__PURE__ */ f.jsx(
              "div",
              {
                id: S ? y : void 0,
                "data-slot": "content",
                className: "min-w-0",
                children: i
              }
            )
          ] }),
          e && t && /* @__PURE__ */ f.jsx(Tg, { children: E.cloneElement(t, b) })
        ]
      }
    );
    return u ? /* @__PURE__ */ f.jsx("li", { className: "flex", children: _ }) : _;
  }
);
wx.displayName = "Card.Item";
const s6 = {
  Item: wx,
  List: xx
}, hI = ve("gap-xs flex w-fit cursor-pointer items-center", {
  variants: {
    disabled: {
      true: "text-body-disabled cursor-not-allowed",
      false: "text-body-primary cursor-pointer"
    }
  }
}), pI = ve(
  `border-interactive-default text-body-primary
  focus-visible:ring-interactive-focused rounded-xs size-[1.125rem]
  cursor-[inherit] border-[1.5px] outline-none focus-visible:ring-4
  data-[state=checked]:hover:border-transparent
  data-[state=indeterminate]:hover:border-transparent`,
  {
    variants: {
      disabled: {
        true: "bg-interactive-disabled border-transparent",
        false: "bg-shape-interactive-inverse"
      },
      invalid: { true: "" }
    },
    compoundVariants: [
      {
        disabled: !1,
        invalid: !0,
        class: `border-interactive-alert-default text-body-alert
        data-[state=checked]:bg-status-alert
        data-[state=indeterminate]:bg-status-alert
        focus-visible:ring-interactive-alert-focused
        data-[state=checked]:hover:bg-interactive-alert-hover
        data-[state=indeterminate]:hover:bg-interactive-alert-hover`
      },
      {
        disabled: !1,
        invalid: !1,
        class: `hover:enabled:border-interactive-hover
        focus-visible:border-interactive-default
        data-[state=checked]:bg-input-selected
        data-[state=checked]:border-interactive-selected
        data-[state=checked]:hover:bg-interactive-primary-hover
        data-[state=indeterminate]:hover:bg-interactive-primary-hover
        data-[state=indeterminate]:border-interactive-selected
        data-[state=indeterminate]:bg-input-selected`
      }
    ],
    defaultVariants: {
      disabled: !1,
      invalid: !1
    }
  }
), qo = ({
  disabled: e,
  invalid: t,
  indeterminate: n,
  label: r,
  id: o,
  children: s,
  className: i,
  ...a
}) => {
  const c = o || `checkbox-${r}`;
  return /* @__PURE__ */ f.jsxs("div", { className: A(hI({ disabled: e }), i), children: [
    /* @__PURE__ */ f.jsx(
      A_,
      {
        id: c,
        className: A(pI({ disabled: e, invalid: t })),
        disabled: e,
        ...a,
        ...n && { checked: "indeterminate" },
        children: /* @__PURE__ */ f.jsx(
          j_,
          {
            className: `text-interactive-inverse relative flex size-full
            cursor-[inherit] items-center justify-center bg-inherit`,
            children: n ? /* @__PURE__ */ f.jsx(q2, { style: { strokeWidth: 3 } }) : /* @__PURE__ */ f.jsx(Sg, { style: { strokeWidth: 3 } })
          }
        )
      }
    ),
    (r || s) && /* @__PURE__ */ f.jsxs(
      "label",
      {
        htmlFor: c,
        className: `gap-xs flex cursor-[inherit] items-center text-inherit
          select-none`,
        children: [
          r,
          s
        ]
      }
    )
  ] });
};
qo.displayName = "Checkbox";
const mI = ({
  children: e,
  className: t
}) => /* @__PURE__ */ f.jsx("div", { className: A("gap-xs flex flex-col", t), children: e });
mI.displayName = "CheckboxGroup";
const gI = ve(
  `px-sm py-xxs text-md h-8 focus-visible:ring-interactive-focused inline-flex
  cursor-pointer items-center justify-center rounded-full border
  transition-colors select-none focus-visible:ring-4 focus-visible:outline-none`,
  {
    variants: {
      selected: {
        true: `border-interactive-selected bg-interactive-neutral-selected
        text-body-primary`,
        false: `border-interactive-default bg-surface-primary
        text-body-secondary hover:border-interactive-hover
        hover:bg-interactive-neutral-hover`
      },
      disabled: {
        true: "cursor-not-allowed opacity-50",
        false: ""
      }
    },
    compoundVariants: [
      {
        selected: !0,
        disabled: !0,
        class: "hover:bg-interactive-neutral-selected"
      },
      {
        selected: !1,
        disabled: !0,
        class: "hover:border-interactive-default hover:bg-surface-primary"
      }
    ],
    defaultVariants: {
      selected: !1,
      disabled: !1
    }
  }
), vI = E.forwardRef(
  ({
    selected: e = !1,
    disabled: t = !1,
    className: n,
    children: r,
    onClick: o,
    ...s
  }, i) => {
    const a = (c) => {
      t || o == null || o(c);
    };
    return /* @__PURE__ */ f.jsx(
      "button",
      {
        ref: i,
        type: "button",
        role: "option",
        "aria-selected": e,
        "aria-disabled": t,
        disabled: t,
        className: A(gI({ selected: e, disabled: t }), n),
        onClick: a,
        ...s,
        children: r
      }
    );
  }
);
vI.displayName = "ChoiceChip";
const bI = ({
  children: e,
  className: t
}) => /* @__PURE__ */ f.jsx("div", { role: "listbox", className: A("gap-xs flex flex-wrap", t), children: e });
bI.displayName = "ChoiceChipGroup";
const yI = (e, t) => {
  const [n, r] = ht(e);
  return yn(() => {
    const o = setTimeout(() => {
      r(e);
    }, t);
    return () => {
      clearTimeout(o);
    };
  }, [e, t]), n;
}, dl = () => {
  const e = yt(!1), t = Me(() => {
    e.current = !0;
  }, []), n = Me(() => {
    e.current = !1;
  }, []), r = Me(
    (o) => {
      if (o)
        return (s) => {
          const i = s.nativeEvent;
          e.current || i.isComposing === !0 || o(s);
        };
    },
    []
  );
  return {
    compositionHandlers: { onCompositionStart: t, onCompositionEnd: n },
    guardKeyHandler: r,
    isComposingRef: e
  };
};
function xI() {
  const e = yt(null), [t, n] = ht(!1);
  return yn(() => {
    const r = e.current;
    if (!r) return;
    const o = () => n(r.scrollWidth > r.clientWidth);
    o();
    const s = new ResizeObserver(o);
    return s.observe(r), () => s.disconnect();
  }, []), { ref: e, isTruncated: t };
}
const Dm = 48, Nm = (e) => Math.min(1, Math.max(0, e)), Cx = (e) => {
  const [t, n] = E.useState({
    hasOverflow: !1,
    startShadow: 0,
    endShadow: 0
  });
  return E.useEffect(() => {
    const r = e.current;
    if (!r) return;
    let o = 0;
    const s = () => {
      o = 0;
      const { scrollWidth: c, clientWidth: l, scrollLeft: u } = r, d = {
        hasOverflow: c > l,
        startShadow: Nm(u / Dm),
        endShadow: Nm(
          (c - l - u) / Dm
        )
      };
      n(
        (h) => h.hasOverflow === d.hasOverflow && h.startShadow === d.startShadow && h.endShadow === d.endShadow ? h : d
      );
    }, i = () => {
      o || (o = requestAnimationFrame(s));
    }, a = new ResizeObserver(i);
    return a.observe(r), Array.from(r.children).forEach((c) => a.observe(c)), r.addEventListener("scroll", i, { passive: !0 }), s(), () => {
      a.disconnect(), r.removeEventListener("scroll", i), o && cancelAnimationFrame(o);
    };
  }, [e]), t;
};
function Sx({
  startShadow: e,
  endShadow: t
}) {
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      "aria-hidden": !0,
      className: `z-slight inset-0 pointer-events-none absolute flex
        justify-between`,
      children: [
        /* @__PURE__ */ f.jsx(
          "div",
          {
            className: "bg-scroll-shadow-start w-8",
            style: { opacity: e }
          }
        ),
        /* @__PURE__ */ f.jsx(
          "div",
          {
            className: "bg-scroll-shadow-end w-8",
            style: { opacity: t }
          }
        )
      ]
    }
  );
}
const wI = ve(
  `px-sm py-xs rounded-sm text-sm font-normal max-w-110 z-tooltip w-full
  leading-[1.5] tracking-[0] break-all`,
  {
    variants: {
      intent: {
        normal: "text-body-inverse bg-surface-tooltip-neutral shadow-high",
        accent: "text-body-inverse bg-surface-tooltip-primary shadow-high"
      }
    },
    defaultVariants: {
      intent: "normal"
    }
  }
), i6 = pO, Jt = E.forwardRef(
  ({
    children: e,
    content: t,
    intent: n,
    side: r = "top",
    sideOffset: o = 4,
    align: s = "center",
    alignOffset: i,
    delayDuration: a,
    disableHoverableContent: c,
    open: l,
    onOpenChange: u,
    className: d,
    ...h
  }, p) => t ? /* @__PURE__ */ f.jsxs(
    gO,
    {
      ...a !== void 0 && { delayDuration: a },
      ...l !== void 0 && { open: l },
      ...u !== void 0 && { onOpenChange: u },
      ...c !== void 0 && {
        disableHoverableContent: c
      },
      children: [
        /* @__PURE__ */ f.jsx(vO, { asChild: !0, children: e }),
        /* @__PURE__ */ f.jsx(xO, { children: /* @__PURE__ */ f.jsx(
          wO,
          {
            ref: p,
            side: r,
            sideOffset: o,
            align: s,
            ...i !== void 0 && { alignOffset: i },
            className: A(wI({ intent: n }), d),
            ...h,
            children: t
          }
        ) })
      ]
    }
  ) : /* @__PURE__ */ f.jsx(f.Fragment, { children: e })
);
Jt.displayName = "Tooltip";
const CI = ve("space-y-md w-full", {
  variants: {
    variant: {
      default: "bg-inherit",
      bordered: `rounded-sm border-divider-default bg-surface-primary
      overflow-hidden border`
    }
  },
  defaultVariants: {
    variant: "default"
  }
}), _x = E.forwardRef(
  ({ className: e, variant: t, children: n, ...r }, o) => /* @__PURE__ */ f.jsx(
    "div",
    {
      ref: o,
      className: A(CI({ variant: t }), e),
      ...r,
      children: n
    }
  )
);
_x.displayName = "DataSheet";
const SI = ve(
  "px-0 py-xs text-body-primary leading-[1.2]",
  {
    variants: {
      variant: {
        primary: "text-md font-bold",
        table: `text-sm font-bold bg-surface-tertiary px-xs py-xxs
        leading-tight`
      }
    },
    defaultVariants: {
      variant: "primary"
    }
  }
), kx = E.forwardRef(
  ({
    className: e,
    variant: t,
    children: n,
    isDeleted: r = !1,
    ariaLabels: o,
    tooltipMessages: s,
    onEdit: i,
    onRemove: a,
    onRestore: c,
    ...l
  }, u) => {
    const d = i || a || c;
    return /* @__PURE__ */ f.jsxs(
      "header",
      {
        ref: u,
        className: A(
          SI({ variant: t }),
          d && "flex items-center justify-between",
          e
        ),
        ...l,
        children: [
          /* @__PURE__ */ f.jsx("div", { className: A(r && "line-through opacity-60"), children: n }),
          d && /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex", children: [
            i && /* @__PURE__ */ f.jsx(
              Jt,
              {
                content: r ? null : (s == null ? void 0 : s.edit) ?? null,
                disableHoverableContent: !0,
                children: /* @__PURE__ */ f.jsx(
                  Ke,
                  {
                    "aria-label": (o == null ? void 0 : o.edit) ?? void 0,
                    size: "icon",
                    intent: "text",
                    icon: Eg,
                    disabled: r,
                    onClick: i,
                    className: A(
                      "text-shape-primary [&_svg]:!size-5",
                      r && "cursor-not-allowed!"
                    )
                  }
                )
              }
            ),
            a && !r && /* @__PURE__ */ f.jsx(
              Jt,
              {
                content: (s == null ? void 0 : s.remove) ?? null,
                disableHoverableContent: !0,
                children: /* @__PURE__ */ f.jsx(
                  Ke,
                  {
                    "aria-label": (o == null ? void 0 : o.remove) ?? void 0,
                    size: "icon",
                    intent: "text",
                    icon: Mg,
                    onClick: a,
                    danger: !0,
                    className: "[&_svg]:!size-5"
                  }
                )
              }
            ),
            c && r && /* @__PURE__ */ f.jsx(
              Jt,
              {
                content: (s == null ? void 0 : s.restore) ?? null,
                disableHoverableContent: !0,
                children: /* @__PURE__ */ f.jsx(
                  Ke,
                  {
                    "aria-label": (o == null ? void 0 : o.restore) ?? void 0,
                    size: "icon",
                    intent: "text",
                    icon: Pg,
                    onClick: c,
                    className: "text-shape-primary [&_svg]:!size-5"
                  }
                )
              }
            )
          ] })
        ]
      }
    );
  }
);
kx.displayName = "DataSheetHeader";
const Ex = E.forwardRef(
  ({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx(
    "section",
    {
      ref: r,
      className: A("divide-surface-default divide-y", e),
      ...n,
      children: t
    }
  )
);
Ex.displayName = "DataSheetSection";
const _I = ve("py-sm", {
  variants: {
    orientation: {
      vertical: "gap-xxs flex flex-col",
      horizontal: `px-0 py-0 min-h-11 max-md:gap-xxs max-md:flex-col
      max-md:items-stretch flex items-center`
    },
    spacing: {
      default: "",
      compact: "py-xxs min-h-0 border-none"
    }
  },
  compoundVariants: [
    { orientation: "horizontal", spacing: "default", class: "max-md:py-sm" }
  ],
  defaultVariants: {
    orientation: "vertical",
    spacing: "default"
  }
}), kI = ve(
  "font-normal text-body-secondary text-sm",
  {
    variants: {
      orientation: {
        vertical: "leading-none",
        horizontal: `max-md:w-auto max-md:leading-none w-[7.5rem] shrink-0
        leading-[1.5]`
      }
    },
    defaultVariants: {
      orientation: "vertical"
    }
  }
), EI = ve(
  "font-normal text-body-primary leading-[1.5]",
  {
    variants: {
      orientation: {
        vertical: "",
        horizontal: "flex-1"
      }
    },
    defaultVariants: {
      orientation: "vertical"
    }
  }
), Px = E.forwardRef(({ className: e, label: t, orientation: n, spacing: r, children: o, ...s }, i) => {
  const a = E.useId(), c = E.Children.map(o, (l) => {
    if (!E.isValidElement(l)) return l;
    const d = l.props["aria-labelledby"];
    return E.cloneElement(
      l,
      {
        "aria-labelledby": d ? `${d} ${a}` : a
      }
    );
  });
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: i,
      className: A(
        _I({ orientation: n, spacing: r }),
        e
      ),
      ...s,
      children: [
        /* @__PURE__ */ f.jsx(
          "div",
          {
            id: a,
            className: A(kI({ orientation: n })),
            children: t
          }
        ),
        /* @__PURE__ */ f.jsx("div", { className: A(EI({ orientation: n })), children: c })
      ]
    }
  );
});
Px.displayName = "DataSheetKeyValue";
const PI = {
  actionsColumnParts: 10
}, Mx = E.createContext(
  PI
), MI = () => E.useContext(Mx), Ox = E.createContext({}), Rx = () => E.useContext(
  Ox
);
function OI({
  className: e,
  children: t,
  onEditRow: n,
  onRemoveRow: r,
  onRestoreRow: o,
  actionsColumnParts: s = 10,
  mobileMinWidth: i = "40rem",
  style: a,
  ...c
}, l) {
  const u = E.useRef(null);
  E.useImperativeHandle(l, () => u.current);
  const { hasOverflow: d, startShadow: h, endShadow: p } = Cx(u), y = E.useMemo(
    () => ({
      actionsColumnParts: s,
      ...n && { onEditRow: n },
      ...r && { onRemoveRow: r },
      ...o && { onRestoreRow: o }
    }),
    [s, n, r, o]
  );
  return /* @__PURE__ */ f.jsx(
    Mx.Provider,
    {
      value: y,
      children: /* @__PURE__ */ f.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ f.jsx(
          "div",
          {
            ref: u,
            role: "region",
            tabIndex: d ? 0 : void 0,
            className: A(
              `focus-visible:ring-interactive-focused overflow-x-auto
            focus-visible:ring-2 focus-visible:outline-none
            focus-visible:ring-inset`,
              e
            ),
            style: {
              "--cc-data-sheet-table-min-width": i,
              ...a
            },
            ...c,
            children: /* @__PURE__ */ f.jsx(
              "table",
              {
                className: `max-md:min-w-(--cc-data-sheet-table-min-width) w-full
              table-fixed`,
                children: t
              }
            )
          }
        ),
        d && /* @__PURE__ */ f.jsx(Sx, { startShadow: h, endShadow: p })
      ] })
    }
  );
}
const Dx = E.forwardRef(OI);
Dx.displayName = "DataSheetTable";
const Nx = E.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx("thead", { ref: r, className: A("", e), ...n, children: t }));
Nx.displayName = "DataSheetTableHeader";
const Ix = E.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx("tbody", { ref: r, className: A("", e), ...n, children: t }));
Ix.displayName = "DataSheetTableBody";
function RI({
  className: e,
  header: t,
  item: n,
  isDeleted: r = !1,
  ariaLabels: o,
  tooltipMessages: s,
  children: i,
  ...a
}, c) {
  const l = E.useMemo(() => {
    let d = 0;
    return E.Children.forEach(i, (h) => {
      E.isValidElement(h) && typeof h.props.parts == "number" && (d += h.props.parts);
    }), d > 0 ? d : void 0;
  }, [i]), u = {
    ...n !== void 0 && { item: n },
    ...l !== void 0 && { totalParts: l },
    isDeleted: r,
    ...o && { ariaLabels: o },
    ...s && { tooltipMessages: s }
  };
  return /* @__PURE__ */ f.jsx(
    Ox.Provider,
    {
      value: u,
      children: /* @__PURE__ */ f.jsx(
        "tr",
        {
          ref: c,
          className: A(
            t ? "h-[1.125rem]" : "border-surface-default border-t",
            r && "opacity-60",
            e
          ),
          ...a,
          children: i
        }
      )
    }
  );
}
const Ax = E.forwardRef(RI);
Ax.displayName = "DataSheetTableRow";
const ac = E.forwardRef(({ className: e, header: t, parts: n, children: r, style: o, ...s }, i) => {
  const a = t ? "th" : "td", { totalParts: c, isDeleted: l } = Rx(), u = n !== void 0 && c !== void 0 ? { width: `${n / c * 100}%`, ...o } : o, d = typeof r == "string" ? r.trim() : String(r || ""), h = l && !t && d !== "" && d !== "-";
  return /* @__PURE__ */ f.jsx(
    a,
    {
      ref: i,
      className: A(
        "py-xs text-left align-top",
        "first:pl-0 last:pr-0 px-xs",
        t ? "text-body-secondary text-sm font-normal leading-[1.5]" : "text-body-primary font-normal leading-[1.5]",
        h && "line-through",
        e
      ),
      style: u,
      ...s,
      children: r
    }
  );
});
ac.displayName = "DataSheetTableCell";
function DI({
  className: e,
  header: t,
  item: n,
  children: r,
  ...o
}, s) {
  const { onEditRow: i, onRemoveRow: a, onRestoreRow: c, actionsColumnParts: l } = MI(), {
    item: u,
    isDeleted: d,
    ariaLabels: h,
    tooltipMessages: p
  } = Rx(), y = n ?? u;
  return t ? /* @__PURE__ */ f.jsx(
    ac,
    {
      ref: s,
      header: !0,
      parts: l,
      className: e,
      ...o,
      children: r
    }
  ) : i || a || c ? /* @__PURE__ */ f.jsx(
    ac,
    {
      ref: s,
      parts: l,
      className: A("align-top", e),
      ...o,
      children: /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex", children: [
        i && y && /* @__PURE__ */ f.jsx(
          Jt,
          {
            content: d ? null : (p == null ? void 0 : p.edit) ?? null,
            disableHoverableContent: !0,
            children: /* @__PURE__ */ f.jsx(
              Ke,
              {
                "aria-label": (h == null ? void 0 : h.edit) ?? void 0,
                size: "icon",
                intent: "text",
                icon: Eg,
                disabled: d,
                onClick: () => i(y),
                className: A(
                  "text-shape-primary [&_svg]:size-5!",
                  d && "cursor-not-allowed!"
                )
              }
            )
          }
        ),
        a && y && !d && /* @__PURE__ */ f.jsx(
          Jt,
          {
            content: (p == null ? void 0 : p.remove) ?? null,
            disableHoverableContent: !0,
            children: /* @__PURE__ */ f.jsx(
              Ke,
              {
                "aria-label": (h == null ? void 0 : h.remove) ?? void 0,
                size: "icon",
                intent: "text",
                icon: Mg,
                onClick: () => a(y),
                danger: !0,
                className: "[&_svg]:!size-5"
              }
            )
          }
        ),
        c && y && d && /* @__PURE__ */ f.jsx(
          Jt,
          {
            content: (p == null ? void 0 : p.restore) ?? null,
            disableHoverableContent: !0,
            children: /* @__PURE__ */ f.jsx(
              Ke,
              {
                "aria-label": (h == null ? void 0 : h.restore) ?? void 0,
                size: "icon",
                intent: "text",
                icon: Pg,
                onClick: () => c(y),
                className: "text-shape-primary [&_svg]:!size-5"
              }
            )
          }
        )
      ] })
    }
  ) : null;
}
const Tx = E.forwardRef(
  DI
);
Tx.displayName = "DataSheetTableActionsCell";
const jx = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(Ke, { ref: n, className: A("w-full", e), ...t }));
jx.displayName = "DataSheetAction";
const a6 = Object.assign(_x, {
  Header: kx,
  Section: Ex,
  KeyValue: Px,
  Table: Dx,
  TableHeader: Nx,
  TableBody: Ix,
  TableRow: Ax,
  TableCell: ac,
  TableActionsCell: Tx,
  Action: jx
}), $x = ve(
  `border-interactive-default bg-surface-primary
  has-[>input:enabled]:hover:border-interactive-hover
  has-[:disabled]:bg-surface-disabled has-[:focus]:ring-interactive-focused
  h-11.5 rounded has-[:focus]:border-interactive-primary-default relative flex
  w-full items-center border has-[:focus]:ring-4 has-[:focus]:outline-0`,
  {
    variants: {
      invalid: {
        false: "",
        true: `border-interactive-alert-default!
        has-[:focus]:ring-interactive-alert-focused`
      }
    }
  }
), NI = ve(
  `px-md py-sm text-body-primary placeholder:text-body-placeholder
  disabled:text-body-disabled w-full flex-1 bg-transparent [text-align:inherit]
  outline-none`,
  {
    variants: {
      hasPrefix: {
        true: "pl-0",
        false: ""
      },
      hasTrailing: {
        true: "pr-0",
        false: ""
      },
      isNumeric: {
        true: "pr-xxs",
        false: ""
      }
    }
  }
), ri = ve(
  "text-body-secondary flex items-center justify-center",
  {
    variants: {
      position: {
        prefix: "pl-md pr-xs",
        trailing: "px-md h-full"
      },
      interactive: {
        true: "hover:text-body-primary cursor-pointer transition-colors",
        false: ""
      }
    },
    defaultVariants: {
      interactive: !1
    }
  }
), ul = E.forwardRef(
  ({
    invalid: e,
    prefixIcon: t,
    trailingIcon: n,
    onTrailingIconClick: r,
    trailingIconSize: o = 14,
    prefixIconSize: s = 14,
    className: i,
    onKeyDown: a,
    onKeyUp: c,
    onCompositionStart: l,
    onCompositionEnd: u,
    ...d
  }, h) => {
    const p = !!t, y = !!n, C = !!r, x = d.type === "number", { compositionHandlers: w, guardKeyHandler: v } = dl(), g = (b) => {
      w.onCompositionStart(b), l == null || l(b);
    }, S = (b) => {
      w.onCompositionEnd(b), u == null || u(b);
    };
    return /* @__PURE__ */ f.jsxs("div", { className: A($x({ invalid: e }), i), children: [
      t && /* @__PURE__ */ f.jsx(
        "div",
        {
          className: ri({ position: "prefix", interactive: !1 }),
          children: bt(t, { size: s })
        }
      ),
      /* @__PURE__ */ f.jsx(
        "input",
        {
          ref: h,
          className: NI({ hasPrefix: p, hasTrailing: y, isNumeric: x }),
          ...d,
          onKeyDown: v(a),
          onKeyUp: v(c),
          onCompositionStart: g,
          onCompositionEnd: S
        }
      ),
      n && /* @__PURE__ */ f.jsx(f.Fragment, { children: C ? /* @__PURE__ */ f.jsx(
        "button",
        {
          type: "button",
          className: ri({
            position: "trailing",
            interactive: !0
          }),
          disabled: d.disabled,
          onClick: r,
          children: bt(n, { size: o })
        }
      ) : /* @__PURE__ */ f.jsx(
        "div",
        {
          className: ri({
            position: "trailing",
            interactive: !1
          }),
          children: bt(n, { size: o })
        }
      ) })
    ] });
  }
);
ul.displayName = "Input";
const II = `bg-surface-primary rounded-lg z-dropdown w-auto max-w-none shadow-lg
  max-h-[var(--radix-popover-content-available-height)] overflow-y-auto`, Ca = (e) => {
  if (!e) return null;
  if (e instanceof Date)
    return isNaN(e.getTime()) ? null : e;
  const t = new Date(e);
  return isNaN(t.getTime()) ? null : t;
}, AI = (e) => e.toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric"
}), TI = E.forwardRef(
  ({
    value: e,
    onChange: t,
    defaultValue: n,
    minDate: r,
    maxDate: o,
    calendarFooter: s,
    disabled: i = !1,
    error: a = !1,
    invalid: c = !1,
    icon: l,
    iconSize: u = 14,
    placeholder: d,
    formatDate: h = AI,
    className: p,
    contentClassName: y,
    defaultOpen: C = !1,
    open: x,
    onOpenChange: w,
    side: v = "bottom",
    locale: g = "ja",
    ...S
  }, b) => {
    const [_, k] = E.useState(
      () => Ca(n || null)
    ), [M, O] = E.useState(C), R = e !== void 0, I = R ? Ca(e) : _, N = x !== void 0 ? x : M, T = E.useMemo(
      () => Ca(r || null),
      [r]
    ), V = E.useMemo(
      () => Ca(o || null),
      [o]
    ), L = E.useMemo(() => !T || !V ? !0 : T <= V, [T, V]), D = (j) => {
      const H = j || null;
      R || k(H), t == null || t(H), H && (x === void 0 && O(!1), w == null || w(!1));
    }, G = (j) => {
      x === void 0 && O(j), w == null || w(j);
    }, z = (j) => {
      switch (j.key) {
        case "ArrowDown":
        case "ArrowUp":
        case "Enter":
        case " ":
          j.preventDefault(), N || G(!0);
          break;
        case "Escape":
          N && (j.preventDefault(), G(!1));
          break;
      }
    };
    return /* @__PURE__ */ f.jsxs(kb, { open: N, onOpenChange: G, children: [
      /* @__PURE__ */ f.jsx(Eb, { asChild: !0, children: /* @__PURE__ */ f.jsx(
        ul,
        {
          ...S,
          ref: b,
          type: "text",
          readOnly: !0,
          placeholder: d,
          value: I ? h(I) : "",
          disabled: i,
          invalid: a || c,
          trailingIcon: l || E2,
          trailingIconSize: u,
          onTrailingIconClick: () => !i && G(!N),
          className: A(
            N && "ring-interactive-focused ring-4",
            p
          ),
          onKeyDown: z,
          onClick: () => !i && G(!N),
          "aria-expanded": N,
          "aria-haspopup": "dialog"
        }
      ) }),
      /* @__PURE__ */ f.jsx(Mb, { children: /* @__PURE__ */ f.jsx(
        kf,
        {
          className: A(II, y),
          sideOffset: 4,
          align: "start",
          alignOffset: 0,
          side: v,
          collisionPadding: 16,
          onEscapeKeyDown: () => G(!1),
          onPointerDownOutside: () => G(!1),
          role: "dialog",
          "aria-label": "Date picker calendar",
          children: /* @__PURE__ */ f.jsx(
            bx,
            {
              value: I,
              onChange: D,
              ...T && { minDate: T },
              ...V && { maxDate: V },
              disabled: !L,
              footer: s,
              showOutsideDays: !0,
              fixedWeeks: !0,
              defaultMonth: I || /* @__PURE__ */ new Date(),
              locale: g
            }
          )
        }
      ) })
    ] });
  }
);
TI.displayName = "DatePicker";
const jI = /* @__PURE__ */ new Set([
  "text",
  "search",
  "email",
  "url",
  "tel",
  "number",
  "password"
]), $I = 'input, textarea, select, [role="combobox"], [contenteditable="true"]';
function FI(e) {
  var n;
  if (e.hasAttribute("hidden") || e.closest('[aria-hidden="true"]') || e instanceof HTMLInputElement && e.type === "hidden")
    return !1;
  const t = (n = e.ownerDocument.defaultView) == null ? void 0 : n.getComputedStyle(e);
  return (t == null ? void 0 : t.display) !== "none" && (t == null ? void 0 : t.visibility) !== "hidden";
}
function WI(e) {
  if (e.getAttribute("aria-disabled") === "true") return !1;
  const t = e;
  return !t.disabled && !t.readOnly;
}
function LI(e) {
  const t = e.getAttribute("role");
  return t !== null && t !== "textbox" || e.hasAttribute("aria-autocomplete") || e.hasAttribute("aria-haspopup") ? !1 : e instanceof HTMLTextAreaElement ? !0 : e instanceof HTMLInputElement ? jI.has(e.type) : !1;
}
function VI(e) {
  const t = Array.from(
    e.querySelectorAll($I)
  ).filter(FI).filter(WI), n = t[0];
  return !n || !LI(n) || n.value.trim() !== "" && t.length > 1 ? null : n;
}
function zI(e) {
  e.preventDefault();
  const t = e.currentTarget instanceof HTMLElement ? e.currentTarget : e.target;
  if (!(t instanceof HTMLElement)) return;
  const n = VI(t);
  if (!n) {
    t.focus();
    return;
  }
  n.focus(), n.value !== "" && n.select();
}
const BI = {
  md: "max-w-screen-sm",
  lg: "max-w-screen-lg"
}, HI = [
  {
    label: "Confirm",
    value: !0,
    intent: "primary"
  }
], c6 = ({
  isOpen: e,
  onClose: t,
  onCancel: n = (p) => p(),
  title: r,
  children: o,
  busy: s,
  actions: i = HI,
  cancellable: a = !0,
  cancelButtonLabel: c = "キャンセル",
  allowClickOutside: l = !0,
  onOpenAutoFocus: u = zI,
  bodyClassName: d,
  size: h = "md"
}) => {
  const [p, y] = E.useState(-1), x = s !== void 0 ? s : p !== -1, w = async (b) => {
    const _ = i.indexOf(b);
    if (b.onAction) {
      y(_);
      const k = await b.onAction(t);
      if (y(-1), k === !1)
        return;
    } else
      y(-1);
    e && t(b.value);
  }, v = () => {
    n(t);
  }, g = (b) => {
    b.preventDefault(), a && !x && l && n(t);
  }, S = (b) => {
    if (x) {
      b.preventDefault();
      return;
    }
    b.preventDefault(), n(t);
  };
  return /* @__PURE__ */ f.jsx(Ac, { open: e, onOpenChange: t, children: /* @__PURE__ */ f.jsx(Tc, { children: /* @__PURE__ */ f.jsx(
    jc,
    {
      className: `bg-surface-scrimmed top-0 left-0 z-dialog fixed h-full
            w-full`,
      children: /* @__PURE__ */ f.jsxs(
        $c,
        {
          "aria-describedby": void 0,
          onPointerDownOutside: g,
          onEscapeKeyDown: S,
          onOpenAutoFocus: u,
          className: A(
            `bg-surface-primary rounded-lg z-dialog min-w-96 max-md:flex
              max-md:max-h-[calc(100dvh-2rem)] max-md:w-[calc(100vw-2rem)]
              max-md:min-w-0 max-md:flex-col fixed top-1/2 left-1/2 w-2/3
              -translate-x-1/2 -translate-y-1/2 transform`,
            BI[h]
          ),
          children: [
            /* @__PURE__ */ f.jsx("header", { className: "px-xl py-lg", children: r && /* @__PURE__ */ f.jsx(
              sf,
              {
                className: `text-xxl text-body-primary font-bold flex
                    items-center leading-[1.2]`,
                children: r
              }
            ) }),
            /* @__PURE__ */ f.jsx(
              "div",
              {
                className: A(
                  `border-divider-default bg-surface-secondary px-xl pt-md pb-xxl
                text-body-primary max-md:max-h-none max-md:min-h-0 max-md:flex-1
                max-h-[calc(100dvh-40px-68px-78px)] overflow-hidden
                overflow-y-auto border-y-1`,
                  d
                ),
                children: o
              }
            ),
            /* @__PURE__ */ f.jsxs(
              "footer",
              {
                className: `px-xl py-md max-md:gap-xs max-md:flex-col-reverse flex
                justify-between`,
                children: [
                  a && /* @__PURE__ */ f.jsx(
                    Ke,
                    {
                      intent: "tertiary",
                      onClick: v,
                      disabled: x,
                      className: "max-md:w-full",
                      children: c
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "div",
                    {
                      className: A(
                        `gap-xs max-md:ml-0 max-md:flex-col-reverse max-md:*:w-full
                  flex`,
                        { "ml-auto": !a }
                      ),
                      children: i.map((b, _) => {
                        const { label: k, classNames: M, onAction: O, value: R, ...I } = b;
                        return /* @__PURE__ */ f.jsx(
                          Ke,
                          {
                            loading: p === _,
                            ...I,
                            intent: b.intent || "primary",
                            className: M,
                            onClick: () => w(b),
                            children: k
                          },
                          _
                        );
                      })
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  ) }) });
}, Fx = Di(void 0), eh = () => {
  const e = fi(Fx);
  if (!e)
    throw new Error(
      "MultiStepDialog components must be used within MultiStepDialog.Root"
    );
  return e;
}, GI = ({
  isOpen: e,
  onClose: t,
  onCancel: n = (l) => l(),
  children: r,
  initialStep: o = 0,
  currentStep: s,
  cancellable: i = !0,
  allowClickOutside: a = !0,
  onStepChange: c
}) => {
  const [l, u] = ht(o), d = s !== void 0 ? s : l, h = E.Children.toArray(r).filter(
    (b) => E.isValidElement(b) && b.type === Wx
  ), p = h.length, y = (b) => {
    b >= 0 && b < p && (s === void 0 && u(b), c == null || c(b));
  }, C = () => y(d + 1), x = () => y(d - 1), w = (b) => {
    s === void 0 && u(o), t(b);
  }, v = (b) => {
    b.preventDefault(), i && a && n(w);
  }, g = (b) => {
    b.preventDefault(), i && n(w);
  }, S = {
    currentStep: d,
    totalSteps: p,
    goToStep: y,
    nextStep: C,
    prevStep: x,
    isFirstStep: d === 0,
    isLastStep: d === p - 1,
    cancellable: i,
    onClose: w,
    onCancel: n
  };
  return /* @__PURE__ */ f.jsx(Fx.Provider, { value: S, children: /* @__PURE__ */ f.jsx(Ac, { open: e, onOpenChange: w, children: /* @__PURE__ */ f.jsx(Tc, { children: /* @__PURE__ */ f.jsx(
    jc,
    {
      className: `bg-surface-scrimmed top-0 left-0 z-dialog fixed h-full
              w-full`,
      children: /* @__PURE__ */ f.jsx(
        $c,
        {
          className: `bg-surface-primary rounded-lg z-dialog max-w-screen-sm
                min-w-96 max-md:flex max-md:max-h-[calc(100dvh-2rem)]
                max-md:w-[calc(100vw-2rem)] max-md:min-w-0 max-md:flex-col fixed
                top-1/2 left-1/2 w-2/3 -translate-x-1/2 -translate-y-1/2
                transform`,
          onPointerDownOutside: v,
          onEscapeKeyDown: g,
          children: h[d]
        }
      )
    }
  ) }) }) });
}, Wx = ({ children: e }) => /* @__PURE__ */ f.jsx("div", { className: "max-md:min-h-0 flex flex-col", children: e }), YI = ({ children: e }) => /* @__PURE__ */ f.jsx("header", { className: "px-xl py-lg", children: /* @__PURE__ */ f.jsx(
  sf,
  {
    className: `text-xxl text-body-primary font-bold flex items-center
          leading-[1.2]`,
    children: e
  }
) }), UI = ({ children: e, className: t }) => /* @__PURE__ */ f.jsx(
  "div",
  {
    className: A(
      `border-divider-default bg-surface-secondary px-xl pt-md pb-xxl
        text-body-primary max-md:max-h-none max-md:min-h-0 max-md:flex-1
        max-h-[calc(100dvh-40px-68px-78px)] overflow-hidden overflow-y-auto
        border-y-1`,
      t
    ),
    children: e
  }
), KI = ({
  children: e,
  showCancel: t = !0,
  cancelLabel: n = "キャンセル",
  onCancel: r
}) => {
  const { onCancel: o, onClose: s, cancellable: i } = eh(), a = () => {
    r && r(), o(s);
  };
  return /* @__PURE__ */ f.jsxs(
    "footer",
    {
      className: `px-xl py-md max-md:gap-xs max-md:flex-col-reverse flex
        justify-between`,
      children: [
        /* @__PURE__ */ f.jsx("div", { className: "gap-xs max-md:empty:hidden max-md:*:w-full flex", children: t && i && /* @__PURE__ */ f.jsx(Ke, { intent: "tertiary", onClick: a, children: n }) }),
        e && /* @__PURE__ */ f.jsx(
          "div",
          {
            className: `gap-xs max-md:ml-0 max-md:flex-col-reverse max-md:*:w-full
            ml-auto flex`,
            children: e
          }
        )
      ]
    }
  );
}, qI = ({
  label: e,
  onAction: t,
  value: n,
  closeOnAction: r = !1,
  ...o
}) => {
  const s = eh(), i = {
    nextStep: s.nextStep,
    prevStep: s.prevStep,
    goToStep: s.goToStep,
    currentStep: s.currentStep,
    totalSteps: s.totalSteps,
    isFirstStep: s.isFirstStep,
    isLastStep: s.isLastStep
  }, a = async () => {
    t && await t(i);
  };
  return r ? /* @__PURE__ */ f.jsx(Tv, { asChild: !0, children: /* @__PURE__ */ f.jsx(Ke, { ...o, onClick: a, children: e }) }) : /* @__PURE__ */ f.jsx(Ke, { ...o, onClick: a, children: e });
}, l6 = {
  Root: GI,
  Step: Wx,
  Header: YI,
  Body: UI,
  Footer: KI,
  Action: qI,
  useMultiStepDialog: eh
}, d6 = ({
  label: e,
  children: t,
  className: n,
  name: r,
  error: o,
  description: s,
  optional: i
}) => {
  const a = E.isValidElement(t) ? E.cloneElement(
    t,
    {
      id: r,
      name: r,
      invalid: !!o
    }
  ) : t;
  return /* @__PURE__ */ f.jsxs("div", { className: A("min-w-0", n), children: [
    e && /* @__PURE__ */ f.jsxs(
      "label",
      {
        htmlFor: r,
        className: `text-body-secondary gap-xxs pb-xs text-sm font-normal flex
            items-center leading-none`,
        children: [
          /* @__PURE__ */ f.jsx("span", { children: e }),
          i && /* @__PURE__ */ f.jsx("span", { className: "text-body-secondary", children: "(任意)" })
        ]
      }
    ),
    a,
    o && /* @__PURE__ */ f.jsx("p", { className: "mt-xxs text-body-alert text-sm font-normal leading-[1.5]", children: o }),
    s && /* @__PURE__ */ f.jsx(
      "p",
      {
        className: `mt-xxs text-body-secondary text-sm font-normal
            leading-[1.5]`,
        children: s
      }
    )
  ] });
}, Lx = Di(void 0), Vx = Di(!1), zx = ({
  defaultCollapsed: e = !1,
  children: t
}) => {
  const [n, r] = E.useState(e), o = E.useCallback(() => {
    r((i) => !i);
  }, []), s = E.useMemo(
    () => ({
      isCollapsed: n,
      setIsCollapsed: r,
      toggleCollapsed: o
    }),
    [n, r, o]
  );
  return /* @__PURE__ */ f.jsx(Lx.Provider, { value: s, children: t });
}, XI = ({
  children: e
}) => /* @__PURE__ */ f.jsx(Vx.Provider, { value: !0, children: e }), Yi = () => {
  const e = fi(Lx);
  if (e === void 0)
    throw new Error(
      "useSideNavigation must be used within a SideNavigationProvider"
    );
  const t = fi(Vx);
  return { ...e, isInFooter: t };
}, ZI = ve(
  `gap-xs px-xs py-xs focus-visible:ring-interactive-focused
  aria-[current="page"]:bg-interactive-neutral-selected
  aria-[current="page"]:text-interactive-primary-active mb-0 rounded-sm
  box-border flex w-full items-center transition-colors focus:outline-none
  focus-visible:ring-2`,
  {
    variants: {
      variant: {
        default: `text-body-primary hover:bg-interactive-neutral-hover
        active:bg-interactive-neutral-active`,
        selected: "bg-interactive-neutral-selected text-interactive-primary-active",
        disabled: "text-interactive-disabled cursor-not-allowed"
      },
      size: {
        sm: "h-8 text-sm",
        md: "text-md h-8"
      },
      collapsed: {
        true: "px-xxs justify-center"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md"
    }
  }
), Bx = E.forwardRef(
  ({
    className: e,
    variant: t,
    size: n,
    asChild: r = !1,
    label: o,
    tooltipLabel: s,
    children: i,
    disabled: a,
    ...c
  }, l) => {
    const { isCollapsed: u, isInFooter: d } = Yi(), h = r ? ao : "button", p = a ? "disabled" : t, y = /* @__PURE__ */ f.jsx(
      h,
      {
        ref: l,
        className: A(
          ZI({
            variant: p,
            size: n,
            collapsed: u
          }),
          !d && "font-bold",
          e
        ),
        disabled: a,
        ...c,
        children: i || o
      }
    );
    return u && s ? /* @__PURE__ */ f.jsx(Jt, { content: s, side: "right", delayDuration: 0, children: y }) : y;
  }
);
Bx.displayName = "SideNavigationItem";
const QI = ve("flex flex-col", {
  variants: {
    isCollapsed: {
      true: "px-xs gap-sm",
      false: "px-sm items-start"
    },
    isLast: { true: "" }
  },
  compoundVariants: [
    {
      isCollapsed: !0,
      isLast: !1,
      className: "after:border-divider-default items-center after:w-full after:border-b"
    }
  ],
  defaultVariants: {
    isCollapsed: !1,
    isLast: !1
  }
}), Hx = E.forwardRef(({ className: e, title: t, children: n, isLast: r, ...o }, s) => {
  const { isCollapsed: i } = Yi();
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: s,
      className: A(
        QI({ isCollapsed: i, isLast: r }),
        e
      ),
      ...o,
      children: [
        t && !i && /* @__PURE__ */ f.jsx(
          "div",
          {
            className: `text-body-secondary px-xxs py-xxs mb-xxs text-xs
            font-medium leading-none`,
            children: t
          }
        ),
        /* @__PURE__ */ f.jsx("div", { className: "space-y-xxxs w-full", children: n })
      ]
    }
  );
});
Hx.displayName = "SideNavigationSection";
const JI = {
  in: "animate-in slide-in-from-top",
  out: "animate-out slide-out-to-top",
  duration: 270
}, Gx = E.createContext(null), Im = `bg-surface-secondary px-md gap-sm flex
  h-(--cc-mobile-header-height) items-center justify-between`, qd = E.forwardRef(({ icon: e, label: t, indicator: n = !1, className: r, ...o }, s) => /* @__PURE__ */ f.jsxs(
  "button",
  {
    ref: s,
    type: "button",
    className: A(
      `text-shape-primary hover:bg-interactive-neutral-hover
      focus-visible:ring-interactive-focused size-10 rounded-sm relative
      inline-flex shrink-0 cursor-pointer items-center justify-center
      focus-visible:ring-2 focus-visible:outline-none`,
      r
    ),
    ...o,
    children: [
      /* @__PURE__ */ f.jsx(e, { className: "size-6", "aria-hidden": !0 }),
      n && /* @__PURE__ */ f.jsx(
        "span",
        {
          "aria-hidden": !0,
          "data-slot": "indicator",
          className: "bg-status-alert size-2 top-2 right-2 absolute rounded-full"
        }
      ),
      /* @__PURE__ */ f.jsx("span", { className: "sr-only", children: t })
    ]
  }
));
qd.displayName = "MobileNavigationMenuButton";
const eA = E.forwardRef(
  ({
    header: e,
    end: t,
    menuEnd: n,
    menuTop: r,
    children: o,
    open: s,
    defaultOpen: i = !1,
    onOpenChange: a,
    animation: c,
    openMenuLabel: l = "メニューを開く",
    openMenuIndicator: u = !1,
    closeMenuLabel: d = "メニューを閉じる",
    menuLabel: h = "メニュー",
    className: p,
    ...y
  }, C) => {
    const x = E.useRef(null);
    E.useImperativeHandle(C, () => x.current);
    const w = E.useId(), [v, g] = E.useState(i), S = s !== void 0, b = S ? s : v, _ = E.useRef(a);
    E.useEffect(() => {
      _.current = a;
    });
    const k = E.useCallback(
      (N) => {
        var T;
        S || g(N), (T = _.current) == null || T.call(_, N);
      },
      [S]
    );
    E.useEffect(() => {
      const N = x.current;
      if (!b || !N) return;
      const T = () => {
        getComputedStyle(N).display === "none" && k(!1);
      };
      T();
      const V = new ResizeObserver(T);
      return V.observe(N), () => V.disconnect();
    }, [b, k]);
    const M = E.useMemo(
      () => ({ close: () => k(!1) }),
      [k]
    ), O = c === !1 ? null : { ...JI, ...c }, R = O ? {
      animationDuration: `${O.duration}ms`,
      animationTimingFunction: O.easing,
      // Holds the closed state between the end of the animation and the
      // unmount, which would otherwise flash the open menu for a frame
      animationFillMode: b ? void 0 : "forwards"
    } : void 0, I = (N, T) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("div", { className: "min-w-0 flex items-center", children: e }),
      /* @__PURE__ */ f.jsxs("div", { className: "gap-xs flex shrink-0 items-center", children: [
        N,
        T
      ] })
    ] });
    return /* @__PURE__ */ f.jsx(zx, { children: /* @__PURE__ */ f.jsxs(Ac, { open: b, onOpenChange: k, children: [
      /* @__PURE__ */ f.jsx(
        "div",
        {
          "aria-hidden": !0,
          className: "md:hidden h-(--cc-mobile-header-height) shrink-0"
        }
      ),
      /* @__PURE__ */ f.jsx(
        "header",
        {
          ref: x,
          className: A(
            Im,
            "z-navigation inset-x-0 top-0 md:hidden fixed",
            p
          ),
          ...y,
          children: I(
            t,
            /* @__PURE__ */ f.jsx(y_, { asChild: !0, children: /* @__PURE__ */ f.jsx(
              qd,
              {
                icon: U2,
                label: l,
                indicator: u
              }
            ) })
          )
        }
      ),
      /* @__PURE__ */ f.jsxs(Tc, { children: [
        /* @__PURE__ */ f.jsx(jc, { className: "z-drawer inset-0 md:hidden fixed" }),
        /* @__PURE__ */ f.jsxs(
          $c,
          {
            "aria-describedby": void 0,
            className: A(
              "z-drawer inset-0 md:hidden fixed flex flex-col",
              O && (b ? "animate-in" : "animate-out"),
              "motion-reduce:animate-none"
            ),
            style: R,
            children: [
              /* @__PURE__ */ f.jsx(sf, { className: "sr-only", children: h }),
              /* @__PURE__ */ f.jsx("div", { className: A(Im, "z-slight relative", p), children: I(
                n,
                /* @__PURE__ */ f.jsx(Tv, { asChild: !0, children: /* @__PURE__ */ f.jsx(qd, { icon: Lu, label: d }) })
              ) }),
              /* @__PURE__ */ f.jsxs(
                "nav",
                {
                  "aria-labelledby": w,
                  className: A(
                    `bg-surface-primary p-md gap-md flex flex-1 flex-col
                  overflow-y-auto`,
                    O && (b ? O.in : O.out),
                    "motion-reduce:animate-none"
                  ),
                  style: R,
                  children: [
                    /* @__PURE__ */ f.jsx("span", { id: w, className: "sr-only", children: h }),
                    r && /* @__PURE__ */ f.jsx(
                      "div",
                      {
                        className: `bg-interactive-neutral-selected text-body-primary
                      py-xs px-sm rounded-sm text-sm text-center`,
                        children: r
                      }
                    ),
                    /* @__PURE__ */ f.jsx(Gx.Provider, { value: M, children: o })
                  ]
                }
              )
            ]
          }
        )
      ] })
    ] }) });
  }
);
eA.displayName = "MobileNavigation";
const tA = E.forwardRef(
  ({ className: e, onClick: t, closeOnSelect: n = !0, tooltipLabel: r, size: o, ...s }, i) => {
    const a = E.useContext(Gx);
    return /* @__PURE__ */ f.jsx(
      Bx,
      {
        ref: i,
        className: A("h-11", e),
        onClick: (c) => {
          t == null || t(c), n && (a == null || a.close());
        },
        ...s
      }
    );
  }
);
tA.displayName = "MobileNavigationItem";
const nA = E.forwardRef(({ className: e, isLast: t, isCollapsed: n, ...r }, o) => /* @__PURE__ */ f.jsx(
  Hx,
  {
    ref: o,
    className: A("px-0 items-stretch", e),
    ...r
  }
));
nA.displayName = "MobileNavigationSection";
const Yx = kb, rA = Eb, oA = eP, th = E.forwardRef(({ className: e, align: t = "center", sideOffset: n = 4, ...r }, o) => /* @__PURE__ */ f.jsx(Mb, { children: /* @__PURE__ */ f.jsx(
  kf,
  {
    ref: o,
    align: t,
    sideOffset: n,
    className: A(
      // NOTE: The animation styles (like fade-in, fade-out) are currently not defined
      // but we can add them later as needed.
      `bg-surface-primary border-divider-default shadow-overlay
        text-body-primary rounded-md w-72 p-4 z-dropdown border outline-none`,
      e
    ),
    ...r
  }
) }));
th.displayName = kf.displayName;
const sA = (e) => typeof e == "string" ? e : e.label || e.value || String(e), iA = (e, t) => typeof e == "string" ? `${e}-${t}` : `${e.value || e}-${t}`, Ux = E.forwardRef(
  (e, t) => {
    const {
      value: n,
      onChange: r,
      suggestions: o,
      onSearch: s,
      onSelect: i,
      renderSuggestion: a,
      getSuggestionValue: c = sA,
      getSuggestionKey: l = iA,
      debounceMs: u = 300,
      minQueryLength: d = 0,
      loadingText: h = "Loading...",
      disabled: p,
      onFocus: y,
      onBlur: C,
      onKeyDown: x,
      ...w
    } = e, [v, g] = ht(!1), [S, b] = ht(
      []
    ), [_, k] = ht(!1), M = yt(null), [O, R] = ht(0), I = yt([]), N = yI(n, u), T = Jr(() => {
      if (!o)
        return S;
      if (!n || n.length < d)
        return o;
      const H = n.toLowerCase();
      return o.filter((P) => c(P).toLowerCase().includes(H));
    }, [
      o,
      S,
      n,
      d,
      c
    ]);
    yn(() => {
      if (s) {
        if (N.length < d) {
          b([]), g(!1), k(!1);
          return;
        }
        return M.current && M.current.abort(), M.current = new AbortController(), k(!0), s(N).then((H) => {
          b(H);
        }).catch((H) => {
          H.name !== "AbortError" && console.debug("AutoSuggest search failed:", H), b([]);
        }).finally(() => {
          k(!1);
        }), () => {
          M.current && M.current.abort();
        };
      }
    }, [N, s, d]);
    const V = Me(
      (H) => {
        const P = c(H);
        r(P), i == null || i(H), g(!1);
      },
      [r, i, c]
    ), L = Me(
      (H) => {
        p || g(!0), y == null || y(H);
      },
      [p, y]
    ), D = Me(
      (H) => {
        g(!1), C == null || C(H);
      },
      [C]
    ), G = Me(
      (H) => {
        const P = H.target.value;
        r(P), !v && T.length > 0 && g(!0);
      },
      [r, v, T.length]
    );
    yn(() => {
      R(0), I.current = [];
    }, [T]), yn(() => {
      var H;
      v && O >= 0 && I.current[O] && ((H = I.current[O]) == null || H.scrollIntoView({
        block: "nearest"
      }));
    }, [O, v]);
    const z = Me(
      (H) => {
        if (!v) {
          x == null || x(H);
          return;
        }
        switch (H.key) {
          case "Escape":
            H.preventDefault(), g(!1);
            break;
          case "Enter": {
            H.preventDefault();
            const P = T[O];
            P && V(P);
            break;
          }
          case "ArrowDown":
            H.preventDefault(), R(
              (P) => P < T.length - 1 ? P + 1 : P
            );
            break;
          case "ArrowUp":
            H.preventDefault(), R((P) => P > 0 ? P - 1 : P);
            break;
        }
        x == null || x(H);
      },
      [v, O, T, V, x]
    ), B = v && !p && (T.length > 0 || _), j = B && O >= 0 ? `autosuggest-item-${O}` : void 0;
    return /* @__PURE__ */ f.jsxs(Yx, { open: B, children: [
      /* @__PURE__ */ f.jsx(oA, { asChild: !0, children: /* @__PURE__ */ f.jsx(
        ul,
        {
          ref: t,
          value: n,
          onChange: G,
          onFocus: L,
          onBlur: D,
          onKeyDown: z,
          disabled: p,
          role: "combobox",
          "aria-expanded": B,
          "aria-controls": "autosuggest-listbox",
          "aria-activedescendant": j,
          "aria-autocomplete": "list",
          ...w
        }
      ) }),
      /* @__PURE__ */ f.jsx(
        th,
        {
          align: "start",
          sideOffset: 4,
          className: "p-0",
          style: {
            width: "var(--radix-popover-trigger-width)",
            maxWidth: "37.5rem"
          },
          onOpenAutoFocus: (H) => {
            H.preventDefault();
          },
          children: _ ? /* @__PURE__ */ f.jsxs(
            "div",
            {
              className: `gap-xs py-6 text-body-secondary flex items-center
                justify-center`,
              children: [
                /* @__PURE__ */ f.jsx(G2, { className: "h-4 w-4 animate-spin" }),
                /* @__PURE__ */ f.jsx("span", { className: "text-sm", children: h })
              ]
            }
          ) : /* @__PURE__ */ f.jsx(
            "div",
            {
              id: "autosuggest-listbox",
              role: "listbox",
              className: A(
                "max-h-[calc(40vh-56px)] overflow-x-hidden overflow-y-auto"
              ),
              style: { overscrollBehaviorY: "contain" },
              children: T.map((H, P) => {
                const F = c(H), q = P === O, W = `autosuggest-item-${P}`;
                return /* @__PURE__ */ f.jsx(
                  "div",
                  {
                    id: W,
                    ref: ($) => {
                      I.current[P] = $;
                    },
                    role: "option",
                    "aria-selected": q,
                    "data-value": F,
                    onClick: () => V(H),
                    onPointerDown: ($) => {
                      $.preventDefault(), V(H);
                    },
                    onMouseEnter: () => R(P),
                    className: A(
                      `min-h-10 px-lg py-1.5 relative flex cursor-default
                        items-center`,
                      "break-words whitespace-normal outline-none select-none",
                      "hover:bg-interactive-neutral-hover",
                      q && "bg-interactive-neutral-hover"
                    ),
                    children: a ? a(H) : c(H)
                  },
                  l(H, P)
                );
              })
            }
          )
        }
      )
    ] });
  }
);
Ux.displayName = "AutoSuggest";
var Pe = /* @__PURE__ */ ((e) => (e.AccentBambooSoft = "--token-color-text-accent-bamboo-soft", e.AccentBambooStrong = "--token-color-text-accent-bamboo-strong", e.AccentCharchoalSoft = "--token-color-text-accent-charchoal-soft", e.AccentCharchoalStrong = "--token-color-text-accent-charchoal-strong", e.AccentCyanSoft = "--token-color-text-accent-cyan-soft", e.AccentCyanStrong = "--token-color-text-accent-cyan-strong", e.AccentGrassSoft = "--token-color-text-accent-grass-soft", e.AccentGrassStrong = "--token-color-text-accent-grass-strong", e.AccentGraySoft = "--token-color-text-accent-gray-soft", e.AccentGrayStrong = "--token-color-text-accent-gray-strong", e.AccentGreenSoft = "--token-color-text-accent-green-soft", e.AccentGreenStrong = "--token-color-text-accent-green-strong", e.AccentLemonSoft = "--token-color-text-accent-lemon-soft", e.AccentLemonStrong = "--token-color-text-accent-lemon-strong", e.AccentLimeSoft = "--token-color-text-accent-lime-soft", e.AccentLimeStrong = "--token-color-text-accent-lime-strong", e.AccentMagentaSoft = "--token-color-text-accent-magenta-soft", e.AccentMagentaStrong = "--token-color-text-accent-magenta-strong", e.AccentOrangeSoft = "--token-color-text-accent-orange-soft", e.AccentOrangeStrong = "--token-color-text-accent-orange-strong", e.AccentPeacockSoft = "--token-color-text-accent-peacock-soft", e.AccentPeacockStrong = "--token-color-text-accent-peacock-strong", e.AccentPurpleSoft = "--token-color-text-accent-purple-soft", e.AccentPurpleStrong = "--token-color-text-accent-purple-strong", e.AccentSeaSoft = "--token-color-text-accent-sea-soft", e.AccentSeaStrong = "--token-color-text-accent-sea-strong", e.AccentSkySoft = "--token-color-text-accent-sky-soft", e.AccentSkyStrong = "--token-color-text-accent-sky-strong", e.AccentSunSoft = "--token-color-text-accent-sun-soft", e.AccentSunStrong = "--token-color-text-accent-sun-strong", e.AccentVioletSoft = "--token-color-text-accent-violet-soft", e.AccentVioletStrong = "--token-color-text-accent-violet-strong", e.AccentWoodSoft = "--token-color-text-accent-wood-soft", e.AccentWoodStrong = "--token-color-text-accent-wood-strong", e.AccentYellowSoft = "--token-color-text-accent-yellow-soft", e.AccentYellowStrong = "--token-color-text-accent-yellow-strong", e.BodyAlert = "--token-color-text-body-alert", e.BodyDisabled = "--token-color-text-body-disabled", e.BodyInverse = "--token-color-text-body-inverse", e.BodyPlaceholder = "--token-color-text-body-placeholder", e.BodyPrimary = "--token-color-text-body-primary", e.BodySecondary = "--token-color-text-body-secondary", e.BodySuccess = "--token-color-text-body-success", e.BodyWarning = "--token-color-text-body-warning", e.InteractiveAlertActive = "--token-color-text-interactive-alert-active", e.InteractiveAlertDefault = "--token-color-text-interactive-alert-default", e.InteractiveAlertHover = "--token-color-text-interactive-alert-hover", e.InteractiveDisabled = "--token-color-text-interactive-disabled", e.InteractiveHeavy = "--token-color-text-interactive-heavy", e.InteractiveInverse = "--token-color-text-interactive-inverse", e.InteractivePrimaryActive = "--token-color-text-interactive-primary-active", e.InteractivePrimaryDefault = "--token-color-text-interactive-primary-default", e.InteractivePrimaryHover = "--token-color-text-interactive-primary-hover", e))(Pe || {}), ie = /* @__PURE__ */ ((e) => (e.AccentBambooPale = "--token-color-shape-accent-bamboo-pale", e.AccentBambooSoft = "--token-color-shape-accent-bamboo-soft", e.AccentBambooStrong = "--token-color-shape-accent-bamboo-strong", e.AccentCharcoalPale = "--token-color-shape-accent-charcoal-pale", e.AccentCharcoalSoft = "--token-color-shape-accent-charcoal-soft", e.AccentCharcoalStrong = "--token-color-shape-accent-charcoal-strong", e.AccentCyanPale = "--token-color-shape-accent-cyan-pale", e.AccentCyanSoft = "--token-color-shape-accent-cyan-soft", e.AccentCyanStrong = "--token-color-shape-accent-cyan-strong", e.AccentGrassPale = "--token-color-shape-accent-grass-pale", e.AccentGrassSoft = "--token-color-shape-accent-grass-soft", e.AccentGrassStrong = "--token-color-shape-accent-grass-strong", e.AccentGrayPale = "--token-color-shape-accent-gray-pale", e.AccentGraySoft = "--token-color-shape-accent-gray-soft", e.AccentGrayStrong = "--token-color-shape-accent-gray-strong", e.AccentGreenPale = "--token-color-shape-accent-green-pale", e.AccentGreenSoft = "--token-color-shape-accent-green-soft", e.AccentGreenStrong = "--token-color-shape-accent-green-strong", e.AccentLemonPale = "--token-color-shape-accent-lemon-pale", e.AccentLemonSoft = "--token-color-shape-accent-lemon-soft", e.AccentLemonStrong = "--token-color-shape-accent-lemon-strong", e.AccentLimePale = "--token-color-shape-accent-lime-pale", e.AccentLimeSoft = "--token-color-shape-accent-lime-soft", e.AccentLimeStrong = "--token-color-shape-accent-lime-strong", e.AccentMagentaPale = "--token-color-shape-accent-magenta-pale", e.AccentMagentaSoft = "--token-color-shape-accent-magenta-soft", e.AccentMagentaStrong = "--token-color-shape-accent-magenta-strong", e.AccentOrangePale = "--token-color-shape-accent-orange-pale", e.AccentOrangeSoft = "--token-color-shape-accent-orange-soft", e.AccentOrangeStrong = "--token-color-shape-accent-orange-strong", e.AccentPeacockPale = "--token-color-shape-accent-peacock-pale", e.AccentPeacockSoft = "--token-color-shape-accent-peacock-soft", e.AccentPeacockStrong = "--token-color-shape-accent-peacock-strong", e.AccentPurplePale = "--token-color-shape-accent-purple-pale", e.AccentPurpleSoft = "--token-color-shape-accent-purple-soft", e.AccentPurpleStrong = "--token-color-shape-accent-purple-strong", e.AccentSeaPale = "--token-color-shape-accent-sea-pale", e.AccentSeaSoft = "--token-color-shape-accent-sea-soft", e.AccentSeaStrong = "--token-color-shape-accent-sea-strong", e.AccentSkyPale = "--token-color-shape-accent-sky-pale", e.AccentSkySoft = "--token-color-shape-accent-sky-soft", e.AccentSkyStrong = "--token-color-shape-accent-sky-strong", e.AccentSunPale = "--token-color-shape-accent-sun-pale", e.AccentSunSoft = "--token-color-shape-accent-sun-soft", e.AccentSunStrong = "--token-color-shape-accent-sun-strong", e.AccentVioletPale = "--token-color-shape-accent-violet-pale", e.AccentVioletSoft = "--token-color-shape-accent-violet-soft", e.AccentVioletStrong = "--token-color-shape-accent-violet-strong", e.AccentWoodPale = "--token-color-shape-accent-wood-pale", e.AccentWoodSoft = "--token-color-shape-accent-wood-soft", e.AccentWoodStrong = "--token-color-shape-accent-wood-strong", e.AccentYellowPale = "--token-color-shape-accent-yellow-pale", e.AccentYellowSoft = "--token-color-shape-accent-yellow-soft", e.AccentYellowStrong = "--token-color-shape-accent-yellow-strong", e.InteractiveAlertActive = "--token-color-shape-interactive-alert-active", e.InteractiveAlertDefault = "--token-color-shape-interactive-alert-default", e.InteractiveAlertHover = "--token-color-shape-interactive-alert-hover", e.InteractiveDisabled = "--token-color-shape-interactive-disabled", e.InteractiveHeavy = "--token-color-shape-interactive-heavy", e.InteractiveInverse = "--token-color-shape-interactive-inverse", e.InteractiveNeutralDefault = "--token-color-shape-interactive-neutral-default", e.InteractiveNeutralDisabled = "--token-color-shape-interactive-neutral-disabled", e.InteractiveNeutralHover = "--token-color-shape-interactive-neutral-hover", e.InteractivePrimaryActive = "--token-color-shape-interactive-primary-active", e.InteractivePrimaryDefault = "--token-color-shape-interactive-primary-default", e.InteractivePrimaryHover = "--token-color-shape-interactive-primary-hover", e.InteractivePrimarySelected = "--token-color-shape-interactive-primary-selected", e.Light = "--token-color-shape-light", e.Primary = "--token-color-shape-primary", e.StatusAlert = "--token-color-shape-status-alert", e.StatusInfo = "--token-color-shape-status-info", e.StatusSuccess = "--token-color-shape-status-success", e.StatusWarning = "--token-color-shape-status-warning", e))(ie || {});
const aA = [
  {
    backgroundColor: ie.AccentSunSoft,
    textColor: Pe.AccentSunStrong,
    iconColor: ie.AccentSunStrong,
    code: 19
  },
  {
    backgroundColor: ie.AccentSunPale,
    textColor: Pe.AccentSunStrong,
    iconColor: ie.AccentSunStrong,
    code: 1
  },
  {
    backgroundColor: ie.AccentWoodSoft,
    textColor: Pe.AccentWoodStrong,
    iconColor: ie.AccentWoodStrong,
    code: 34
  },
  {
    backgroundColor: ie.AccentWoodPale,
    textColor: Pe.AccentWoodStrong,
    iconColor: ie.AccentWoodStrong,
    code: 16
  },
  {
    backgroundColor: ie.AccentOrangeSoft,
    textColor: Pe.AccentOrangeStrong,
    iconColor: ie.AccentOrangeStrong,
    code: 33
  },
  {
    backgroundColor: ie.AccentOrangePale,
    textColor: Pe.AccentOrangeStrong,
    iconColor: ie.AccentOrangeStrong,
    code: 15
  },
  {
    backgroundColor: ie.AccentYellowSoft,
    textColor: Pe.AccentYellowStrong,
    iconColor: ie.AccentYellowStrong,
    code: 32
  },
  {
    backgroundColor: ie.AccentYellowPale,
    textColor: Pe.AccentYellowStrong,
    iconColor: ie.AccentYellowStrong,
    code: 14
  },
  {
    backgroundColor: ie.AccentLemonSoft,
    textColor: Pe.AccentLemonStrong,
    iconColor: ie.AccentLemonStrong,
    code: 31
  },
  {
    backgroundColor: ie.AccentLemonPale,
    textColor: Pe.AccentLemonStrong,
    iconColor: ie.AccentLemonStrong,
    code: 13
  },
  {
    backgroundColor: ie.AccentGrassSoft,
    textColor: Pe.AccentGrassStrong,
    iconColor: ie.AccentGrassStrong,
    code: 30
  },
  {
    backgroundColor: ie.AccentGrassPale,
    textColor: Pe.AccentGrassStrong,
    iconColor: ie.AccentGrassStrong,
    code: 12
  },
  {
    backgroundColor: ie.AccentLimeSoft,
    textColor: Pe.AccentLimeStrong,
    iconColor: ie.AccentLimeStrong,
    code: 29
  },
  {
    backgroundColor: ie.AccentLimePale,
    textColor: Pe.AccentLimeStrong,
    iconColor: ie.AccentLimeStrong,
    code: 11
  },
  {
    backgroundColor: ie.AccentGreenSoft,
    textColor: Pe.AccentGreenStrong,
    iconColor: ie.AccentGreenStrong,
    code: 27
  },
  {
    backgroundColor: ie.AccentGreenPale,
    textColor: Pe.AccentGreenStrong,
    iconColor: ie.AccentGreenStrong,
    code: 9
  },
  {
    backgroundColor: ie.AccentPeacockSoft,
    textColor: Pe.AccentPeacockStrong,
    iconColor: ie.AccentPeacockStrong,
    code: 26
  },
  {
    backgroundColor: ie.AccentPeacockPale,
    textColor: Pe.AccentPeacockStrong,
    iconColor: ie.AccentPeacockStrong,
    code: 8
  },
  {
    backgroundColor: ie.AccentCyanSoft,
    textColor: Pe.AccentCyanStrong,
    iconColor: ie.AccentCyanStrong,
    code: 25
  },
  {
    backgroundColor: ie.AccentCyanPale,
    textColor: Pe.AccentCyanStrong,
    iconColor: ie.AccentCyanStrong,
    code: 7
  },
  {
    backgroundColor: ie.AccentSkySoft,
    textColor: Pe.AccentSkyStrong,
    iconColor: ie.AccentSkyStrong,
    code: 24
  },
  {
    backgroundColor: ie.AccentSkyPale,
    textColor: Pe.AccentSkyStrong,
    iconColor: ie.AccentSkyStrong,
    code: 6
  },
  {
    backgroundColor: ie.AccentSeaSoft,
    textColor: Pe.AccentSeaStrong,
    iconColor: ie.AccentSeaStrong,
    code: 23
  },
  {
    backgroundColor: ie.AccentSeaPale,
    textColor: Pe.AccentSeaStrong,
    iconColor: ie.AccentSeaStrong,
    code: 5
  },
  {
    backgroundColor: ie.AccentVioletSoft,
    textColor: Pe.AccentVioletStrong,
    iconColor: ie.AccentVioletStrong,
    code: 22
  },
  {
    backgroundColor: ie.AccentVioletPale,
    textColor: Pe.AccentVioletStrong,
    iconColor: ie.AccentVioletStrong,
    code: 4
  },
  {
    backgroundColor: ie.AccentPurpleSoft,
    textColor: Pe.AccentPurpleStrong,
    iconColor: ie.AccentPurpleStrong,
    code: 21
  },
  {
    backgroundColor: ie.AccentPurplePale,
    textColor: Pe.AccentPurpleStrong,
    iconColor: ie.AccentPurpleStrong,
    code: 3
  },
  {
    backgroundColor: ie.AccentMagentaSoft,
    textColor: Pe.AccentMagentaStrong,
    iconColor: ie.AccentMagentaStrong,
    code: 20
  },
  {
    backgroundColor: ie.AccentMagentaPale,
    textColor: Pe.AccentMagentaStrong,
    iconColor: ie.AccentMagentaStrong,
    code: 2
  },
  {
    backgroundColor: ie.AccentCharcoalSoft,
    textColor: Pe.AccentCharchoalStrong,
    iconColor: ie.AccentCharcoalStrong,
    code: 35
  },
  {
    backgroundColor: ie.AccentCharcoalPale,
    textColor: Pe.AccentCharchoalStrong,
    iconColor: ie.AccentCharcoalStrong,
    code: 17
  },
  {
    backgroundColor: ie.AccentGraySoft,
    textColor: Pe.AccentGrayStrong,
    iconColor: ie.AccentGrayStrong,
    code: 36
  },
  {
    backgroundColor: ie.AccentGrayPale,
    textColor: Pe.AccentGrayStrong,
    iconColor: ie.AccentGrayStrong,
    code: 18
  },
  // LegacyColor and fallback to default gray (0)
  {
    backgroundColor: ie.AccentGrayPale,
    textColor: Pe.AccentGrayStrong,
    iconColor: ie.AccentGrayStrong,
    code: 0
  },
  {
    backgroundColor: ie.AccentBambooPale,
    textColor: Pe.AccentBambooStrong,
    iconColor: ie.AccentBambooStrong,
    code: 10
  }
], cA = ve(
  `gap-xxs px-xs h-5.5 inline-flex max-w-full items-center rounded-full border
  border-transparent leading-none`,
  {
    variants: {
      size: {
        sm: "text-sm",
        md: ""
      },
      selected: {
        false: "",
        true: "border-interactive-selected"
      },
      interactive: {
        true: "cursor-pointer select-none"
      },
      variant: {
        primary: "",
        secondary: "bg-surface-disabled"
      },
      disabled: {
        true: "text-body-disabled",
        false: ""
      }
    },
    compoundVariants: [
      {
        variant: "secondary",
        disabled: !0,
        className: "bg-interactive-disabled"
      },
      {
        disabled: !0,
        className: "cursor-default"
      }
    ],
    defaultVariants: {
      size: "md",
      selected: !1,
      variant: "primary",
      disabled: !1
    }
  }
), cc = ({
  colorCode: e = 0,
  children: t,
  className: n,
  onRemove: r,
  removeAriaLabel: o,
  onClick: s,
  size: i = "md",
  style: a,
  selected: c = !1,
  variant: l = "primary",
  icon: u,
  disabled: d = !1,
  asChild: h = !1
}) => {
  const p = aA.find(
    (v) => v.code === e
  ), y = () => l === "secondary" ? `var(${p == null ? void 0 : p.iconColor})` : `var(${p == null ? void 0 : p.textColor})`, C = A(
    cA({
      size: i,
      selected: d ? !1 : c,
      interactive: !!s && !d,
      variant: l,
      disabled: d
    }),
    n
  ), x = {
    // Only apply accent background for primary variant
    // Secondary variant uses bg-surface-disabled from CVA (or bg-interactive-disabled when disabled)
    ...l === "primary" && {
      backgroundColor: `var(${p == null ? void 0 : p.backgroundColor})`
    },
    // Only apply inline color when not disabled (Tailwind class handles disabled state)
    ...!d && { color: `var(${p == null ? void 0 : p.textColor})` },
    ...a
  }, w = h ? ao : "div";
  return /* @__PURE__ */ f.jsxs(
    w,
    {
      className: C,
      style: x,
      onClick: d ? void 0 : s,
      role: !h && s ? "button" : void 0,
      "aria-disabled": d || void 0,
      children: [
        u && /* @__PURE__ */ f.jsx(
          "span",
          {
            className: A(
              "shrink-0",
              d && "text-shape-interactive-disabled"
            ),
            style: d ? void 0 : { color: y() },
            children: bt(u, { size: 14 })
          }
        ),
        h ? /* @__PURE__ */ f.jsx(Tg, { children: t }) : /* @__PURE__ */ f.jsx("div", { className: "pt-0.25 relative h-full truncate", children: t }),
        !!r && !d && /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            "aria-label": o,
            className: A(
              `bg-interactive-neutral-default hover:border-interactive-hover h-3.5
            w-3.5 box-border flex shrink-0 cursor-pointer items-center
            justify-center rounded-full border border-transparent leading-none
            transition-colors`
            ),
            onClick: r,
            children: /* @__PURE__ */ f.jsxs(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                className: "text-shape-primary h-1.25 w-1.25",
                viewBox: "0 0 5 5",
                fill: "none",
                children: [
                  /* @__PURE__ */ f.jsx(
                    "path",
                    {
                      fillRule: "evenodd",
                      clipRule: "evenodd",
                      d: "M4.54884 0.117831C4.70594 0.274938 4.70594 0.52966 4.54884 0.686767L0.686767 4.54884C0.52966 4.70594 0.274938 4.70594 0.117831 4.54884C-0.0392769 4.39173 -0.0392769 4.13701 0.117831 3.9799L3.9799 0.117831C4.13701 -0.0392769 4.39173 -0.0392769 4.54884 0.117831Z",
                      fill: "currentColor"
                    }
                  ),
                  /* @__PURE__ */ f.jsx(
                    "path",
                    {
                      fillRule: "evenodd",
                      clipRule: "evenodd",
                      d: "M0.117831 0.117831C0.274938 -0.0392769 0.52966 -0.0392769 0.686767 0.117831L4.54884 3.9799C4.70594 4.13701 4.70594 4.39173 4.54884 4.54884C4.39173 4.70594 4.13701 4.70594 3.9799 4.54884L0.117831 0.686767C-0.0392769 0.52966 -0.0392769 0.274938 0.117831 0.117831Z",
                      fill: "currentColor"
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}, Kx = E.forwardRef(
  ({
    value: e,
    onChange: t,
    maxTags: n,
    allowDuplicates: r = !0,
    separators: o = [",", "、"],
    placeholder: s = "Add tags...",
    inputValue: i,
    onInputChange: a,
    helperText: c,
    prefixIcon: l,
    trailingIcon: u,
    trailingIconSize: d = 14,
    prefixIconSize: h = 14,
    invalid: p,
    disabled: y,
    className: C,
    onValidateTag: x,
    defaultValidationError: w = "Invalid tag",
    tagColorCode: v = 0,
    splitPastedText: g,
    onPaste: S,
    ...b
  }, _) => {
    const [k, M] = ht(""), O = i ?? k, R = a ?? M, [I, N] = ht(!1), { compositionHandlers: T, guardKeyHandler: V } = dl(), [L, D] = ht(null), G = yt(null);
    E.useImperativeHandle(_, () => G.current);
    const z = E.useMemo(() => {
      const X = o.map(
        (K) => K.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      );
      return new RegExp(X.join("|"));
    }, [o]), B = Me(
      (X) => {
        const K = [...e];
        let be = null;
        for (const ye of X) {
          const ne = ye.trim();
          if (ne && !(!r && K.includes(ne))) {
            if (n && K.length >= n) break;
            if (x) {
              const de = x(ne);
              if (!de.valid) {
                be = de.error ?? w;
                continue;
              }
            }
            K.push(ne);
          }
        }
        be && D(be), K.length !== e.length && (t(K), R(""), be || D(null));
      },
      [
        e,
        t,
        r,
        n,
        R,
        x,
        w
      ]
    ), j = Me(
      (X) => {
        const K = e.filter((be, ye) => ye !== X);
        t(K);
      },
      [e, t]
    ), H = Me(
      (X) => {
        const K = X.target.value, be = K[K.length - 1];
        if (be && o.includes(be)) {
          const ne = K.slice(0, -1);
          ne && B([ne]);
          return;
        }
        const ye = K.split(z);
        if (ye.length > 1) {
          B(ye);
          return;
        }
        R(K);
      },
      [o, z, B, R]
    ), P = Me(
      (X) => {
        X.key === "Enter" && O.trim() && (X.preventDefault(), B([O])), (X.key === "Backspace" || X.key === "Delete") && !O && e.length > 0 && (X.preventDefault(), j(e.length - 1));
      },
      [O, e.length, B, j]
    ), F = Me(() => {
      O.trim() && B([O]), N(!1), D(null);
    }, [O, B]), q = Me(
      (X) => {
        if (S == null || S(X), !g || X.defaultPrevented) return;
        const K = g(X.clipboardData.getData("text"));
        K.filter((be) => be.trim()).length <= 1 || (X.preventDefault(), B(K));
      },
      [S, g, B]
    ), W = y || (n ? e.length >= n : !1), $ = e.length === 0 && !O, U = !!l, le = !!u;
    return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs(
        "div",
        {
          className: A(
            $x({ invalid: p }),
            "min-h-11.5 !h-auto max-h-[12.5rem] overflow-y-auto",
            C
          ),
          children: [
            l && /* @__PURE__ */ f.jsx(
              "div",
              {
                className: ri({
                  position: "prefix"
                }),
                children: bt(l, { size: h })
              }
            ),
            /* @__PURE__ */ f.jsxs(
              "div",
              {
                className: A(
                  "gap-xxs min-h-6 my-auto flex flex-1 flex-wrap items-center",
                  U ? "pl-0" : "pl-sm",
                  le ? "pr-0" : "pr-sm",
                  "py-xxs"
                ),
                children: [
                  e.map((X, K) => /* @__PURE__ */ f.jsx(
                    cc,
                    {
                      colorCode: v,
                      disabled: y ?? !1,
                      ...!y && { onRemove: () => j(K) },
                      children: X
                    },
                    K
                  )),
                  /* @__PURE__ */ f.jsx(
                    "input",
                    {
                      ref: G,
                      value: O,
                      onChange: H,
                      onKeyDown: V(P),
                      onFocus: () => N(!0),
                      onBlur: F,
                      onPaste: q,
                      onCompositionStart: T.onCompositionStart,
                      onCompositionEnd: T.onCompositionEnd,
                      placeholder: $ ? s : "",
                      disabled: W,
                      className: A(
                        "min-w-24 min-h-6 flex-1 bg-transparent outline-none",
                        "text-body-primary placeholder:text-body-placeholder",
                        "disabled:text-body-disabled py-0 px-0 leading-[100%]"
                      ),
                      ...b
                    }
                  )
                ]
              }
            ),
            u && /* @__PURE__ */ f.jsx(
              "div",
              {
                className: ri({
                  position: "trailing"
                }),
                children: bt(u, { size: d })
              }
            )
          ]
        }
      ),
      (c || L) && /* @__PURE__ */ f.jsx(
        "p",
        {
          className: A(
            "mt-xxs text-sm",
            L ? "text-body-alert" : "text-body-secondary",
            !L && !I && "invisible"
          ),
          children: L || c
        }
      )
    ] });
  }
);
Kx.displayName = "TagInput";
const u6 = Object.assign(ul, {
  AutoSuggest: Ux,
  TagInput: Kx
});
var Am = 1, lA = 0.9, dA = 0.8, uA = 0.17, Zl = 0.1, Ql = 0.999, fA = 0.9999, hA = 0.99, pA = /[\\\/_+.#"@\[\(\{&]/, mA = /[\\\/_+.#"@\[\(\{&]/g, gA = /[\s-]/, qx = /[\s-]/g;
function Xd(e, t, n, r, o, s, i) {
  if (s === t.length) return o === e.length ? Am : hA;
  var a = `${o},${s}`;
  if (i[a] !== void 0) return i[a];
  for (var c = r.charAt(s), l = n.indexOf(c, o), u = 0, d, h, p, y; l >= 0; ) d = Xd(e, t, n, r, l + 1, s + 1, i), d > u && (l === o ? d *= Am : pA.test(e.charAt(l - 1)) ? (d *= dA, p = e.slice(o, l - 1).match(mA), p && o > 0 && (d *= Math.pow(Ql, p.length))) : gA.test(e.charAt(l - 1)) ? (d *= lA, y = e.slice(o, l - 1).match(qx), y && o > 0 && (d *= Math.pow(Ql, y.length))) : (d *= uA, o > 0 && (d *= Math.pow(Ql, l - o))), e.charAt(l) !== t.charAt(s) && (d *= fA)), (d < Zl && n.charAt(l - 1) === r.charAt(s + 1) || r.charAt(s + 1) === r.charAt(s) && n.charAt(l - 1) !== r.charAt(s)) && (h = Xd(e, t, n, r, l + 1, s + 2, i), h * Zl > d && (d = h * Zl)), d > u && (u = d), l = n.indexOf(c, l + 1);
  return i[a] = u, u;
}
function Tm(e) {
  return e.toLowerCase().replace(qx, " ");
}
function vA(e, t, n) {
  return e = n && n.length > 0 ? `${e + " " + n.join(" ")}` : e, Xd(e, t, Tm(e), Tm(t), 0, 0, {});
}
var Is = '[cmdk-group=""]', Jl = '[cmdk-group-items=""]', bA = '[cmdk-group-heading=""]', Xx = '[cmdk-item=""]', jm = `${Xx}:not([aria-disabled="true"])`, Zd = "cmdk-item-select", To = "data-value", yA = (e, t, n) => vA(e, t, n), Zx = m.createContext(void 0), Ui = () => m.useContext(Zx), Qx = m.createContext(void 0), nh = () => m.useContext(Qx), Jx = m.createContext(void 0), e0 = m.forwardRef((e, t) => {
  let n = jo(() => {
    var P, F;
    return { search: "", value: (F = (P = e.value) != null ? P : e.defaultValue) != null ? F : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), r = jo(() => /* @__PURE__ */ new Set()), o = jo(() => /* @__PURE__ */ new Map()), s = jo(() => /* @__PURE__ */ new Map()), i = jo(() => /* @__PURE__ */ new Set()), a = t0(e), { label: c, children: l, value: u, onValueChange: d, filter: h, shouldFilter: p, loop: y, disablePointerSelection: C = !1, vimBindings: x = !0, ...w } = e, v = Ze(), g = Ze(), S = Ze(), b = m.useRef(null), _ = RA();
  oo(() => {
    if (u !== void 0) {
      let P = u.trim();
      n.current.value = P, k.emit();
    }
  }, [u]), oo(() => {
    _(6, T);
  }, []);
  let k = m.useMemo(() => ({ subscribe: (P) => (i.current.add(P), () => i.current.delete(P)), snapshot: () => n.current, setState: (P, F, q) => {
    var W, $, U, le;
    if (!Object.is(n.current[P], F)) {
      if (n.current[P] = F, P === "search") N(), R(), _(1, I);
      else if (P === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let X = document.getElementById(S);
          X ? X.focus() : (W = document.getElementById(v)) == null || W.focus();
        }
        if (_(7, () => {
          var X;
          n.current.selectedItemId = (X = V()) == null ? void 0 : X.id, k.emit();
        }), q || _(5, T), (($ = a.current) == null ? void 0 : $.value) !== void 0) {
          let X = F ?? "";
          (le = (U = a.current).onValueChange) == null || le.call(U, X);
          return;
        }
      }
      k.emit();
    }
  }, emit: () => {
    i.current.forEach((P) => P());
  } }), []), M = m.useMemo(() => ({ value: (P, F, q) => {
    var W;
    F !== ((W = s.current.get(P)) == null ? void 0 : W.value) && (s.current.set(P, { value: F, keywords: q }), n.current.filtered.items.set(P, O(F, q)), _(2, () => {
      R(), k.emit();
    }));
  }, item: (P, F) => (r.current.add(P), F && (o.current.has(F) ? o.current.get(F).add(P) : o.current.set(F, /* @__PURE__ */ new Set([P]))), _(3, () => {
    N(), R(), n.current.value || I(), k.emit();
  }), () => {
    s.current.delete(P), r.current.delete(P), n.current.filtered.items.delete(P);
    let q = V();
    _(4, () => {
      N(), (q == null ? void 0 : q.getAttribute("id")) === P && I(), k.emit();
    });
  }), group: (P) => (o.current.has(P) || o.current.set(P, /* @__PURE__ */ new Set()), () => {
    s.current.delete(P), o.current.delete(P);
  }), filter: () => a.current.shouldFilter, label: c || e["aria-label"], getDisablePointerSelection: () => a.current.disablePointerSelection, listId: v, inputId: S, labelId: g, listInnerRef: b }), []);
  function O(P, F) {
    var q, W;
    let $ = (W = (q = a.current) == null ? void 0 : q.filter) != null ? W : yA;
    return P ? $(P, n.current.search, F) : 0;
  }
  function R() {
    if (!n.current.search || a.current.shouldFilter === !1) return;
    let P = n.current.filtered.items, F = [];
    n.current.filtered.groups.forEach((W) => {
      let $ = o.current.get(W), U = 0;
      $.forEach((le) => {
        let X = P.get(le);
        U = Math.max(X, U);
      }), F.push([W, U]);
    });
    let q = b.current;
    L().sort((W, $) => {
      var U, le;
      let X = W.getAttribute("id"), K = $.getAttribute("id");
      return ((U = P.get(K)) != null ? U : 0) - ((le = P.get(X)) != null ? le : 0);
    }).forEach((W) => {
      let $ = W.closest(Jl);
      $ ? $.appendChild(W.parentElement === $ ? W : W.closest(`${Jl} > *`)) : q.appendChild(W.parentElement === q ? W : W.closest(`${Jl} > *`));
    }), F.sort((W, $) => $[1] - W[1]).forEach((W) => {
      var $;
      let U = ($ = b.current) == null ? void 0 : $.querySelector(`${Is}[${To}="${encodeURIComponent(W[0])}"]`);
      U == null || U.parentElement.appendChild(U);
    });
  }
  function I() {
    let P = L().find((q) => q.getAttribute("aria-disabled") !== "true"), F = P == null ? void 0 : P.getAttribute(To);
    k.setState("value", F || void 0);
  }
  function N() {
    var P, F, q, W;
    if (!n.current.search || a.current.shouldFilter === !1) {
      n.current.filtered.count = r.current.size;
      return;
    }
    n.current.filtered.groups = /* @__PURE__ */ new Set();
    let $ = 0;
    for (let U of r.current) {
      let le = (F = (P = s.current.get(U)) == null ? void 0 : P.value) != null ? F : "", X = (W = (q = s.current.get(U)) == null ? void 0 : q.keywords) != null ? W : [], K = O(le, X);
      n.current.filtered.items.set(U, K), K > 0 && $++;
    }
    for (let [U, le] of o.current) for (let X of le) if (n.current.filtered.items.get(X) > 0) {
      n.current.filtered.groups.add(U);
      break;
    }
    n.current.filtered.count = $;
  }
  function T() {
    var P, F, q;
    let W = V();
    W && (((P = W.parentElement) == null ? void 0 : P.firstChild) === W && ((q = (F = W.closest(Is)) == null ? void 0 : F.querySelector(bA)) == null || q.scrollIntoView({ block: "nearest" })), W.scrollIntoView({ block: "nearest" }));
  }
  function V() {
    var P;
    return (P = b.current) == null ? void 0 : P.querySelector(`${Xx}[aria-selected="true"]`);
  }
  function L() {
    var P;
    return Array.from(((P = b.current) == null ? void 0 : P.querySelectorAll(jm)) || []);
  }
  function D(P) {
    let F = L()[P];
    F && k.setState("value", F.getAttribute(To));
  }
  function G(P) {
    var F;
    let q = V(), W = L(), $ = W.findIndex((le) => le === q), U = W[$ + P];
    (F = a.current) != null && F.loop && (U = $ + P < 0 ? W[W.length - 1] : $ + P === W.length ? W[0] : W[$ + P]), U && k.setState("value", U.getAttribute(To));
  }
  function z(P) {
    let F = V(), q = F == null ? void 0 : F.closest(Is), W;
    for (; q && !W; ) q = P > 0 ? MA(q, Is) : OA(q, Is), W = q == null ? void 0 : q.querySelector(jm);
    W ? k.setState("value", W.getAttribute(To)) : G(P);
  }
  let B = () => D(L().length - 1), j = (P) => {
    P.preventDefault(), P.metaKey ? B() : P.altKey ? z(1) : G(1);
  }, H = (P) => {
    P.preventDefault(), P.metaKey ? D(0) : P.altKey ? z(-1) : G(-1);
  };
  return m.createElement(ue.div, { ref: t, tabIndex: -1, ...w, "cmdk-root": "", onKeyDown: (P) => {
    var F;
    (F = w.onKeyDown) == null || F.call(w, P);
    let q = P.nativeEvent.isComposing || P.keyCode === 229;
    if (!(P.defaultPrevented || q)) switch (P.key) {
      case "n":
      case "j": {
        x && P.ctrlKey && j(P);
        break;
      }
      case "ArrowDown": {
        j(P);
        break;
      }
      case "p":
      case "k": {
        x && P.ctrlKey && H(P);
        break;
      }
      case "ArrowUp": {
        H(P);
        break;
      }
      case "Home": {
        P.preventDefault(), D(0);
        break;
      }
      case "End": {
        P.preventDefault(), B();
        break;
      }
      case "Enter": {
        P.preventDefault();
        let W = V();
        if (W) {
          let $ = new Event(Zd);
          W.dispatchEvent($);
        }
      }
    }
  } }, m.createElement("label", { "cmdk-label": "", htmlFor: M.inputId, id: M.labelId, style: NA }, c), fl(e, (P) => m.createElement(Qx.Provider, { value: k }, m.createElement(Zx.Provider, { value: M }, P))));
}), xA = m.forwardRef((e, t) => {
  var n, r;
  let o = Ze(), s = m.useRef(null), i = m.useContext(Jx), a = Ui(), c = t0(e), l = (r = (n = c.current) == null ? void 0 : n.forceMount) != null ? r : i == null ? void 0 : i.forceMount;
  oo(() => {
    if (!l) return a.item(o, i == null ? void 0 : i.id);
  }, [l]);
  let u = n0(o, s, [e.value, e.children, s], e.keywords), d = nh(), h = Rr((_) => _.value && _.value === u.current), p = Rr((_) => l || a.filter() === !1 ? !0 : _.search ? _.filtered.items.get(o) > 0 : !0);
  m.useEffect(() => {
    let _ = s.current;
    if (!(!_ || e.disabled)) return _.addEventListener(Zd, y), () => _.removeEventListener(Zd, y);
  }, [p, e.onSelect, e.disabled]);
  function y() {
    var _, k;
    C(), (k = (_ = c.current).onSelect) == null || k.call(_, u.current);
  }
  function C() {
    d.setState("value", u.current, !0);
  }
  if (!p) return null;
  let { disabled: x, value: w, onSelect: v, forceMount: g, keywords: S, ...b } = e;
  return m.createElement(ue.div, { ref: eo(s, t), ...b, id: o, "cmdk-item": "", role: "option", "aria-disabled": !!x, "aria-selected": !!h, "data-disabled": !!x, "data-selected": !!h, onPointerMove: x || a.getDisablePointerSelection() ? void 0 : C, onClick: x ? void 0 : y }, e.children);
}), wA = m.forwardRef((e, t) => {
  let { heading: n, children: r, forceMount: o, ...s } = e, i = Ze(), a = m.useRef(null), c = m.useRef(null), l = Ze(), u = Ui(), d = Rr((p) => o || u.filter() === !1 ? !0 : p.search ? p.filtered.groups.has(i) : !0);
  oo(() => u.group(i), []), n0(i, a, [e.value, e.heading, c]);
  let h = m.useMemo(() => ({ id: i, forceMount: o }), [o]);
  return m.createElement(ue.div, { ref: eo(a, t), ...s, "cmdk-group": "", role: "presentation", hidden: d ? void 0 : !0 }, n && m.createElement("div", { ref: c, "cmdk-group-heading": "", "aria-hidden": !0, id: l }, n), fl(e, (p) => m.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": n ? l : void 0 }, m.createElement(Jx.Provider, { value: h }, p))));
}), CA = m.forwardRef((e, t) => {
  let { alwaysRender: n, ...r } = e, o = m.useRef(null), s = Rr((i) => !i.search);
  return !n && !s ? null : m.createElement(ue.div, { ref: eo(o, t), ...r, "cmdk-separator": "", role: "separator" });
}), SA = m.forwardRef((e, t) => {
  let { onValueChange: n, ...r } = e, o = e.value != null, s = nh(), i = Rr((l) => l.search), a = Rr((l) => l.selectedItemId), c = Ui();
  return m.useEffect(() => {
    e.value != null && s.setState("search", e.value);
  }, [e.value]), m.createElement(ue.input, { ref: t, ...r, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": c.listId, "aria-labelledby": c.labelId, "aria-activedescendant": a, id: c.inputId, type: "text", value: o ? e.value : i, onChange: (l) => {
    o || s.setState("search", l.target.value), n == null || n(l.target.value);
  } });
}), _A = m.forwardRef((e, t) => {
  let { children: n, label: r = "Suggestions", ...o } = e, s = m.useRef(null), i = m.useRef(null), a = Rr((l) => l.selectedItemId), c = Ui();
  return m.useEffect(() => {
    if (i.current && s.current) {
      let l = i.current, u = s.current, d, h = new ResizeObserver(() => {
        d = requestAnimationFrame(() => {
          let p = l.offsetHeight;
          u.style.setProperty("--cmdk-list-height", p.toFixed(1) + "px");
        });
      });
      return h.observe(l), () => {
        cancelAnimationFrame(d), h.unobserve(l);
      };
    }
  }, []), m.createElement(ue.div, { ref: eo(s, t), ...o, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": a, "aria-label": r, id: c.listId }, fl(e, (l) => m.createElement("div", { ref: eo(i, c.listInnerRef), "cmdk-list-sizer": "" }, l)));
}), kA = m.forwardRef((e, t) => {
  let { open: n, onOpenChange: r, overlayClassName: o, contentClassName: s, container: i, ...a } = e;
  return m.createElement(Ac, { open: n, onOpenChange: r }, m.createElement(Tc, { container: i }, m.createElement(jc, { "cmdk-overlay": "", className: o }), m.createElement($c, { "aria-label": e.label, "cmdk-dialog": "", className: s }, m.createElement(e0, { ref: t, ...a }))));
}), EA = m.forwardRef((e, t) => Rr((n) => n.filtered.count === 0) ? m.createElement(ue.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), PA = m.forwardRef((e, t) => {
  let { progress: n, children: r, label: o = "Loading...", ...s } = e;
  return m.createElement(ue.div, { ref: t, ...s, "cmdk-loading": "", role: "progressbar", "aria-valuenow": n, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": o }, fl(e, (i) => m.createElement("div", { "aria-hidden": !0 }, i)));
}), Ut = Object.assign(e0, { List: _A, Item: xA, Input: SA, Group: wA, Separator: CA, Dialog: kA, Empty: EA, Loading: PA });
function MA(e, t) {
  let n = e.nextElementSibling;
  for (; n; ) {
    if (n.matches(t)) return n;
    n = n.nextElementSibling;
  }
}
function OA(e, t) {
  let n = e.previousElementSibling;
  for (; n; ) {
    if (n.matches(t)) return n;
    n = n.previousElementSibling;
  }
}
function t0(e) {
  let t = m.useRef(e);
  return oo(() => {
    t.current = e;
  }), t;
}
var oo = typeof window > "u" ? m.useEffect : m.useLayoutEffect;
function jo(e) {
  let t = m.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function Rr(e) {
  let t = nh(), n = () => e(t.snapshot());
  return m.useSyncExternalStore(t.subscribe, n, n);
}
function n0(e, t, n, r = []) {
  let o = m.useRef(), s = Ui();
  return oo(() => {
    var i;
    let a = (() => {
      var l;
      for (let u of n) {
        if (typeof u == "string") return u.trim();
        if (typeof u == "object" && "current" in u) return u.current ? (l = u.current.textContent) == null ? void 0 : l.trim() : o.current;
      }
    })(), c = r.map((l) => l.trim());
    s.value(e, a, c), (i = t.current) == null || i.setAttribute(To, a), o.current = a;
  }), o;
}
var RA = () => {
  let [e, t] = m.useState(), n = jo(() => /* @__PURE__ */ new Map());
  return oo(() => {
    n.current.forEach((r) => r()), n.current = /* @__PURE__ */ new Map();
  }, [e]), (r, o) => {
    n.current.set(r, o), t({});
  };
};
function DA(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function fl({ asChild: e, children: t }, n) {
  return e && m.isValidElement(t) ? m.cloneElement(DA(t), { ref: t.ref }, n(t.props.children)) : n(t);
}
var NA = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const r0 = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Ut,
  {
    ref: n,
    className: A(
      `bg-surface-primary text-body-primary rounded-md flex h-full w-full
      flex-col overflow-hidden`,
      e
    ),
    ...t
  }
));
r0.displayName = Ut.displayName;
const o0 = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  "div",
  {
    className: "border-divider-default py-sm px-md flex items-center border-b",
    "cmdk-input-wrapper": "",
    children: /* @__PURE__ */ f.jsxs(
      "div",
      {
        className: `border-interactive-default bg-surface-primary
        hover:border-interactive-hover
        has-[:disabled]:border-interactive-disabled
        has-[:disabled]:bg-surface-disabled
        has-[:focus]:ring-interactive-focused h-10 rounded px-sm relative flex
        w-full items-center border
        has-[:focus]:border-[var(--chemican-green-800)] has-[:focus]:ring-4
        has-[:focus]:outline-0`,
        children: [
          /* @__PURE__ */ f.jsx(Wu, { className: "mr-xxs h-3.5 w-3.5 shrink-0" }),
          /* @__PURE__ */ f.jsx(
            Ut.Input,
            {
              ref: n,
              className: A(
                `placeholder:text-body-placeholder h-11 rounded-md py-3 flex w-full
          bg-transparent outline-none disabled:cursor-not-allowed
          disabled:opacity-50`,
                e
              ),
              ...t
            }
          )
        ]
      }
    )
  }
));
o0.displayName = Ut.Input.displayName;
const s0 = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Ut.List,
  {
    ref: n,
    className: A(
      "max-h-[18.75rem] overflow-x-hidden overflow-y-auto",
      e
    ),
    ...t
  }
));
s0.displayName = Ut.List.displayName;
const i0 = E.forwardRef((e, t) => /* @__PURE__ */ f.jsx(
  Ut.Empty,
  {
    ref: t,
    className: "text-body-secondary py-6 text-center",
    ...e
  }
));
i0.displayName = Ut.Empty.displayName;
const Va = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Ut.Group,
  {
    ref: n,
    className: A(
      `text-body-primary [&_[cmdk-group-heading]]:px-2
      [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs
      [&_[cmdk-group-heading]]:font-medium
      [&_[cmdk-group-heading]]:text-body-secondary overflow-hidden`,
      e
    ),
    ...t
  }
));
Va.displayName = Ut.Group.displayName;
const IA = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Ut.Separator,
  {
    ref: n,
    className: A(
      "-mx-1 h-px bg-[var(--token-color-border-divider-default)]",
      e
    ),
    ...t
  }
));
IA.displayName = Ut.Separator.displayName;
const za = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Ut.Item,
  {
    ref: n,
    className: A(
      `hover:bg-interactive-neutral-hover
      data-[selected=true]:bg-interactive-neutral-hover
      data-[selected=true]:text-body-primary px-lg min-h-10 py-1.5 relative flex
      cursor-default items-center wrap-anywhere outline-none select-none
      data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50`,
      e
    ),
    ...t
  }
));
za.displayName = Ut.Item.displayName;
const $m = ve("ease-in-out transition-all duration-300", {
  variants: {
    variant: {
      default: `border-divider-default text-body-primary bg-surface-primary
      hover:bg-surface-secondary`,
      secondary: `border-divider-default bg-surface-secondary text-body-primary
      hover:bg-surface-tertiary`,
      destructive: `bg-interactive-alert-default text-interactive-inverse
      hover:bg-interactive-alert-hover border-transparent`
    }
  },
  defaultVariants: {
    variant: "default"
  }
}), AA = ({
  options: e,
  onValueChange: t = (gt) => gt,
  onSearchValueChange: n,
  loading: r = !1,
  loadingLabel: o = "読み込み中...",
  onApplySelection: s = (gt) => gt,
  variant: i,
  defaultValue: a = [],
  value: c,
  placeholder: l = "選択してください",
  placeholderAriaLabel: u = "選択してください",
  triggerDescription: d = "マルチセレクトドロップダウン。矢印キーでナビゲート、Enterで選択、Escapeで閉じます。",
  noSelectionLabel: h = "オプションが選択されていません",
  searchHelpText: p = "入力してオプションをフィルタリング。矢印キーで結果をナビゲート。",
  searchAriaLabel: y = "利用可能なオプションを検索",
  optionsListAriaLabel: C = "利用可能なオプション",
  selectAllLabel: x = "すべて選択",
  selectAllCountLabel: w = "オプション",
  clearAllLabel: v = "すべてクリア",
  closeLabel: g = "閉じる",
  footerContent: S,
  moreSelectedLabel: b = "その他",
  searchPlaceholder: _ = "オプションを検索...",
  maxCount: k = 10,
  maxSelected: M,
  maxSelectedReachedLabel: O = "選択できる上限に達しました。",
  modalPopover: R = !1,
  className: I,
  hideSelectAll: N = !1,
  searchable: T = !0,
  emptyIndicator: V = "結果が見つかりません。",
  noOptionsIndicator: L = "利用可能なオプションがありません。",
  autoSize: D = !1,
  singleLine: G = !1,
  popoverClassName: z,
  side: B = "bottom",
  disabled: j = !1,
  invalid: H = !1,
  responsive: P,
  minWidth: F,
  maxWidth: q,
  deduplicateOptions: W = !1,
  resetOnDefaultValueChange: $ = !0,
  closeOnSelect: U = !1,
  filterByValueAndLabel: le = !1,
  filterOption: X,
  renderOption: K,
  customTrigger: be,
  selectionDisplayMode: ye = "default",
  hideSelection: ne = !1,
  maxDisplayedOptions: de,
  totalOptionsCount: ge,
  moreOptionsLabel: Ye = (gt) => `検索テキストを入力して他${gt}件を表示`,
  ...Re
}, kt) => {
  const [gt, xt] = E.useState(a), [Fe, rt] = E.useState(!1), [lt, tn] = E.useState(""), Vt = c !== void 0, we = Vt ? c : gt, Tt = M !== void 0 && we.length >= M, [Yn, hn] = E.useState(""), [hr, Sn] = E.useState(""), nn = E.useRef(we.length), Un = E.useRef(Fe), pr = E.useRef(lt), Et = E.useCallback(
    (Z, he = "polite") => {
      he === "assertive" ? (Sn(Z), setTimeout(() => Sn(""), 100)) : (hn(Z), setTimeout(() => hn(""), 100));
    },
    []
  ), Y = E.useCallback(
    (Z) => {
      Vt || xt(Z), t(Z);
    },
    [Vt, t]
  ), ee = E.useId(), re = `${ee}-listbox`, fe = `${ee}-description`, te = `${ee}-count`, oe = E.useRef(a), Q = E.useCallback(
    (Z) => {
      const he = Z[0];
      return !!(he && typeof he == "object" && "heading" in he);
    },
    []
  ), se = E.useCallback((Z, he) => {
    if (Z.length !== he.length) return !1;
    const Ce = [...Z].sort(), Ae = [...he].sort();
    return Ce.every((ze, vt) => ze === Ae[vt]);
  }, []), Oe = E.useCallback(() => {
    rt(!1), tn(""), Y(a);
  }, [a, Y]), me = E.useRef(null);
  E.useImperativeHandle(
    kt,
    () => ({
      reset: Oe,
      getSelectedValues: () => we,
      setSelectedValues: Y,
      clear: () => Y([]),
      focus: () => {
        if (me.current) {
          me.current.focus();
          const Z = me.current.style.outline, he = me.current.style.outlineOffset;
          me.current.style.outline = "2px solid hsl(var(--ring))", me.current.style.outlineOffset = "2px", setTimeout(() => {
            me.current && (me.current.style.outline = Z, me.current.style.outlineOffset = he);
          }, 1e3);
        }
      }
    }),
    [Oe, we, Y]
  );
  const [ot, zt] = E.useState("desktop");
  E.useEffect(() => {
    if (typeof window > "u") return;
    const Z = () => {
      const he = window.innerWidth;
      he < 640 ? zt("mobile") : he < 1024 ? zt("tablet") : zt("desktop");
    };
    return Z(), window.addEventListener("resize", Z), () => {
      typeof window < "u" && window.removeEventListener("resize", Z);
    };
  }, []);
  const jt = (() => {
    if (!P)
      return {
        maxCount: k,
        compactMode: !1
      };
    if (P === !0) {
      const Ce = {
        mobile: { maxCount: 2, compactMode: !0 },
        tablet: { maxCount: 4, compactMode: !1 },
        desktop: { maxCount: 6, compactMode: !1 }
      }[ot];
      return {
        maxCount: (Ce == null ? void 0 : Ce.maxCount) ?? k,
        compactMode: (Ce == null ? void 0 : Ce.compactMode) ?? !1
      };
    }
    const Z = P[ot];
    return {
      maxCount: (Z == null ? void 0 : Z.maxCount) ?? k,
      compactMode: (Z == null ? void 0 : Z.compactMode) ?? !1
    };
  })(), Qe = E.useCallback(() => {
    if (e.length === 0) return [];
    let Z;
    Q(e) ? Z = e.flatMap((ze) => ze.options) : Z = e;
    const he = /* @__PURE__ */ new Set(), Ce = [], Ae = [];
    return Z.forEach((ze) => {
      he.has(ze.value) ? (Ce.push(ze.value), W || Ae.push(ze)) : (he.add(ze.value), Ae.push(ze));
    }), process.env.NODE_ENV === "development" && Ce.length > 0 && console.warn(
      `MultiSelect: Duplicate option values ${W ? "automatically removed" : "detected"}: ${Ce.join(
        ", "
      )}. ${W ? "Duplicates have been removed automatically." : "This may cause unexpected behavior. Consider setting 'deduplicateOptions={true}' or ensure all option values are unique."}`
    ), W ? Ae : Z;
  }, [e, W, Q]), pn = E.useCallback(
    (Z) => {
      const he = Qe().find((Ce) => Ce.value === Z);
      return !he && process.env.NODE_ENV === "development" && console.warn(
        `MultiSelect: Option with value "${Z}" not found in options list`
      ), he;
    },
    [Qe]
  ), ra = E.useCallback(
    (Z, he) => {
      const [Ce, Ae] = Z.split(":");
      if (!le)
        return Ae && Ae.toLowerCase().includes(he.toLowerCase()) ? 1 : 0;
      const ze = he.toLowerCase();
      return Ae && Ae.toLowerCase().includes(ze) || Ce && Ce.toLowerCase().includes(ze) ? 1 : 0;
    },
    [le]
  ), Fr = (Z) => {
    if (Z.key === "Enter")
      rt(!0);
    else if (Z.key === "Backspace" && !Z.currentTarget.value) {
      const he = [...we];
      he.pop(), Y(he);
    }
  }, El = (Z) => {
    if (j) return;
    const he = pn(Z);
    if (he != null && he.disabled) return;
    const Ce = we.includes(Z);
    if (!Ce && Tt) {
      Et(O, "assertive");
      return;
    }
    const Ae = Ce ? we.filter((ze) => ze !== Z) : [...we, Z];
    Y(Ae), U && rt(!1);
  }, ap = () => {
    j || Y([]);
  }, u2 = () => {
    j || rt((Z) => !Z);
  }, f2 = () => {
    if (j) return;
    const Z = we.slice(
      0,
      jt.maxCount
    );
    Y(Z);
  }, h2 = () => {
    if (j) return;
    const Z = Qe().filter((he) => !he.disabled);
    M !== void 0 && Z.length > M || (we.length === Z.length ? ap() : Y(Z.map((he) => he.value)), U && rt(!1));
  }, Pl = K || ((Z) => {
    const { option: he, location: Ce, onRemove: Ae, disabled: ze } = Z;
    return Ce === "badge" ? /* @__PURE__ */ f.jsx(
      cc,
      {
        className: A(
          $m({ variant: i }),
          jt.compactMode && "text-xs px-1.5 py-0.5",
          ot === "mobile" && "max-w-[7.5rem] truncate",
          G && "flex-shrink-0 whitespace-nowrap",
          "[&>svg]:pointer-events-auto",
          ze && "cursor-not-allowed"
        ),
        ...!ze && { onRemove: Ae },
        children: he.label
      }
    ) : he.label;
  }), Ml = Qe().length > 0, Ps = lt.trim(), oa = !!Ps, cp = !!X && oa, Wr = E.useMemo(() => !X || !Ps ? e : Q(e) ? e.map((Z) => ({
    ...Z,
    options: Z.options.filter(
      (he) => X(he, Ps)
    )
  })) : e.filter((Z) => X(Z, Ps)), [e, X, Ps, Q]), sa = de !== void 0 && (!oa || !!n || !!X), lp = E.useCallback(
    (Z) => !!Z.disabled || Tt && !we.includes(Z.value),
    [Tt, we]
  ), p2 = M !== void 0 && Qe().filter((Z) => !Z.disabled).length > M;
  E.useEffect(() => {
    if (!$ || Vt) return;
    const Z = oe.current;
    se(Z, a) || (se(we, a) || xt(a), oe.current = [...a]);
  }, [
    a,
    we,
    se,
    $,
    Vt
  ]);
  const Ol = {
    minWidth: F || (ot === "mobile" ? "0px" : "12.5rem"),
    maxWidth: q || "100%",
    popoverMaxWidth: q || "32rem",
    width: D ? "auto" : "100%"
  }, dp = E.useMemo(() => ye === "default" || we.length === 0 ? l : we.map((Z) => {
    var he;
    return (he = pn(Z)) == null ? void 0 : he.label;
  }).filter(Boolean).join(", "), [we, pn, l, ye]);
  return E.useEffect(() => {
    Fe || tn("");
  }, [Fe]), E.useEffect(() => {
    const Z = we.length, he = Qe(), Ce = he.filter((Ae) => !Ae.disabled).length;
    if (Z !== nn.current) {
      const Ae = Z - nn.current;
      if (Ae > 0) {
        const vt = we.slice(-Ae).map((Pt) => {
          var Kn;
          return (Kn = he.find((xo) => xo.value === Pt)) == null ? void 0 : Kn.label;
        }).filter(Boolean);
        vt.length === 1 ? Et(
          `${vt[0]} selected. ${Z} of ${Ce} options selected.`
        ) : Et(
          `${vt.length} options selected. ${Z} of ${Ce} total selected.`
        );
      } else Ae < 0 && Et(
        `Option removed. ${Z} of ${Ce} options selected.`
      );
      nn.current = Z;
    }
    Fe !== Un.current && (Et(
      Fe ? `Dropdown opened. ${Ce} options available. Use arrow keys to navigate.` : "Dropdown closed."
    ), Un.current = Fe), lt !== pr.current && lt !== void 0 && (lt && Fe && Et(`Searching for "${lt}"`), pr.current = lt);
  }, [we, Fe, lt, Et, Qe]), /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("div", { className: "sr-only", children: [
      /* @__PURE__ */ f.jsx("div", { "aria-live": "polite", "aria-atomic": "true", role: "status", children: Yn }),
      /* @__PURE__ */ f.jsx("div", { "aria-live": "assertive", "aria-atomic": "true", role: "alert", children: hr })
    ] }),
    /* @__PURE__ */ f.jsxs(
      Yx,
      {
        open: Fe,
        onOpenChange: rt,
        modal: R,
        children: [
          /* @__PURE__ */ f.jsx("div", { id: fe, className: "sr-only", children: d }),
          /* @__PURE__ */ f.jsx("div", { id: te, className: "sr-only", "aria-live": "polite", children: we.length === 0 ? h : `${we.length} option${we.length === 1 ? "" : "s"} selected: ${we.map((Z) => {
            var he;
            return (he = pn(Z)) == null ? void 0 : he.label;
          }).filter(Boolean).join(", ")}` }),
          /* @__PURE__ */ f.jsxs("div", { className: A(D && "w-auto", I), children: [
            /* @__PURE__ */ f.jsx(rA, { asChild: !0, children: be || /* @__PURE__ */ f.jsx(
              "button",
              {
                ref: me,
                ...Re,
                onClick: u2,
                disabled: j,
                className: A(
                  `border-interactive-default bg-surface-primary px-0
                    disabled:bg-surface-disabled h-12 rounded relative flex
                    w-full items-center border focus-visible:ring-4
                    focus-visible:outline-none active:ring-4
                    disabled:cursor-not-allowed`,
                  D ? "w-auto" : "w-full",
                  !H && `hover:border-interactive-hover
                      active:ring-interactive-focused
                      focus:ring-interactive-focused`,
                  H && `border-interactive-alert-default
                      hover:border-interactive-alert-default
                      focus:ring-interactive-alert-focused
                      active:ring-interactive-alert-focused`,
                  jt.compactMode && "min-h-8 text-sm",
                  ot === "mobile" && "min-h-12"
                ),
                style: {
                  ...Ol,
                  maxWidth: `min(${Ol.maxWidth}, 100%)`
                },
                role: "combobox",
                "aria-expanded": Fe,
                "aria-haspopup": "listbox",
                "aria-controls": Fe ? re : void 0,
                "aria-describedby": `${fe} ${te}`,
                "aria-label": `Multi-select: ${we.length} of ${Qe().length} options selected. ${u}`,
                children: /* @__PURE__ */ f.jsxs(
                  "div",
                  {
                    className: "mx-auto flex w-full items-center justify-between",
                    children: [
                      /* @__PURE__ */ f.jsx(
                        "span",
                        {
                          className: A(
                            "mx-sm",
                            ye === "inline" && "truncate",
                            j ? "text-body-disabled" : Fe || ye === "inline" && dp !== l ? "text-body-primary" : "text-body-placeholder"
                          ),
                          children: dp
                        }
                      ),
                      /* @__PURE__ */ f.jsx(
                        Ni,
                        {
                          className: A(
                            "h-4 mx-xs cursor-pointer",
                            j ? "text-body-disabled" : "text-body-primary"
                          )
                        }
                      )
                    ]
                  }
                )
              }
            ) }),
            !(ne || ye === "inline") && /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs mt-xxs flex flex-wrap", children: [
              we.slice(0, jt.maxCount).map((Z) => {
                const he = pn(Z);
                return he ? /* @__PURE__ */ f.jsx(E.Fragment, { children: Pl({
                  option: he,
                  location: "badge",
                  onRemove: () => El(Z),
                  disabled: j
                }) }, Z) : null;
              }).filter(Boolean),
              we.length > jt.maxCount && /* @__PURE__ */ f.jsxs(
                cc,
                {
                  className: A(
                    `text-body-primary border-divider-default bg-transparent
                    hover:bg-transparent`,
                    $m({ variant: i }),
                    jt.compactMode && "text-xs px-1.5 py-0.5",
                    G && "flex-shrink-0 whitespace-nowrap",
                    "[&>svg]:pointer-events-auto",
                    j && "cursor-not-allowed"
                  ),
                  ...!j && { onRemove: f2 },
                  children: [
                    "+ ",
                    we.length - jt.maxCount,
                    " ",
                    b
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ f.jsx(
            th,
            {
              id: re,
              role: "listbox",
              "aria-multiselectable": "true",
              "aria-label": C,
              className: A(
                "p-0 w-auto",
                ot === "mobile" && "w-[85vw] max-w-[17.5rem]",
                ot === "tablet" && "max-w-md w-[70vw]",
                ot === "desktop" && "min-w-[18.75rem]",
                z
              ),
              style: {
                maxWidth: `min(${Ol.popoverMaxWidth}, 85vw)`,
                maxHeight: ot === "mobile" ? "70vh" : "60vh",
                touchAction: "manipulation"
              },
              side: B,
              align: "start",
              children: /* @__PURE__ */ f.jsxs(
                r0,
                {
                  filter: ra,
                  shouldFilter: !n && !X,
                  children: [
                    T && /* @__PURE__ */ f.jsxs("header", { children: [
                      /* @__PURE__ */ f.jsx("div", { id: `${ee}-search-help`, className: "sr-only", children: p }),
                      /* @__PURE__ */ f.jsx(
                        o0,
                        {
                          placeholder: _,
                          onKeyDown: Fr,
                          value: lt,
                          onValueChange: (Z) => {
                            tn(Z), n == null || n(Z);
                          },
                          "aria-label": y,
                          "aria-describedby": `${ee}-search-help`
                        }
                      )
                    ] }),
                    /* @__PURE__ */ f.jsxs(
                      s0,
                      {
                        className: A(
                          "max-h-[calc(40vh-56px)] overflow-y-auto",
                          ot === "mobile" && "max-h-[calc(50vh-56px)]"
                        ),
                        style: { overscrollBehaviorY: "contain" },
                        children: [
                          r && /* @__PURE__ */ f.jsx(
                            "div",
                            {
                              role: "status",
                              className: `px-md py-lg text-body-secondary gap-xs text-sm flex
                    items-center justify-center`,
                              children: /* @__PURE__ */ f.jsx(al.Circular, { size: "sm", children: o })
                            }
                          ),
                          !r && (Ml || oa) && /* @__PURE__ */ f.jsx(i0, { children: V }),
                          !r && !Ml && !oa && /* @__PURE__ */ f.jsx(
                            "div",
                            {
                              role: "status",
                              className: `px-md py-lg text-body-secondary text-sm flex
                    items-center justify-center`,
                              children: L
                            }
                          ),
                          !r && !N && !p2 && !lt && Ml && /* @__PURE__ */ f.jsx(Va, { children: /* @__PURE__ */ f.jsxs(
                            za,
                            {
                              value: "select-all",
                              onSelect: h2,
                              role: "option",
                              "aria-selected": we.length === Qe().filter((Z) => !Z.disabled).length,
                              "aria-label": `Select all ${Qe().length} options`,
                              className: "cursor-pointer",
                              children: [
                                /* @__PURE__ */ f.jsx(
                                  qo,
                                  {
                                    className: "mr-xs",
                                    checked: we.length === Qe().filter((Z) => !Z.disabled).length
                                  }
                                ),
                                /* @__PURE__ */ f.jsxs("span", { children: [
                                  "(",
                                  x,
                                  Qe().length > 20 ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                                    " - ",
                                    Qe().length,
                                    " ",
                                    w
                                  ] }) : null,
                                  ")"
                                ] })
                              ]
                            },
                            "all"
                          ) }),
                          !r && (Q(Wr) ? (() => {
                            let Z = 0;
                            const he = Wr.reduce(
                              (vt, Pt) => vt + Pt.options.length,
                              0
                            ), Ce = Wr.map((vt) => {
                              const Pt = sa ? vt.options.filter(
                                (Kn) => Z++ < de || we.includes(Kn.value)
                              ) : vt.options;
                              return { ...vt, options: Pt };
                            }), Ae = Ce.reduce(
                              (vt, Pt) => vt + Pt.options.length,
                              0
                            ), ze = (cp ? he : ge ?? he) - Ae;
                            return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                              Ce.map((vt) => vt.options.length === 0 ? null : /* @__PURE__ */ f.jsx(
                                Va,
                                {
                                  heading: vt.heading,
                                  children: vt.options.map((Pt) => {
                                    const Kn = we.includes(
                                      Pt.value
                                    ), xo = lp(Pt);
                                    return /* @__PURE__ */ f.jsxs(
                                      za,
                                      {
                                        value: `${Pt.value}:${Pt.label}`,
                                        onSelect: () => El(Pt.value),
                                        role: "option",
                                        "aria-selected": Kn,
                                        "aria-disabled": xo,
                                        "aria-label": `${Pt.label}${Kn ? ", selected" : ", not selected"}${xo ? ", disabled" : ""}`,
                                        className: A(
                                          "cursor-pointer",
                                          xo && "text-interactive-disabled cursor-not-allowed opacity-100 data-[disabled=true]:opacity-100"
                                        ),
                                        disabled: xo,
                                        children: [
                                          /* @__PURE__ */ f.jsx(
                                            qo,
                                            {
                                              className: "mr-xs",
                                              checked: Kn
                                            }
                                          ),
                                          /* @__PURE__ */ f.jsx("span", { className: "min-w-0 overflow-hidden", children: Pl({
                                            option: Pt,
                                            location: "dropdown",
                                            isSelected: Kn
                                          }) })
                                        ]
                                      },
                                      Pt.value
                                    );
                                  })
                                },
                                vt.heading
                              )),
                              sa && ze > 0 && /* @__PURE__ */ f.jsx("div", { className: "text-body-secondary px-lg py-sm text-sm italic", children: Ye(ze) })
                            ] });
                          })() : /* @__PURE__ */ f.jsx(Va, { children: (() => {
                            const Z = sa ? Wr.filter(
                              (Ce, Ae) => Ae < de || we.includes(Ce.value)
                            ) : Wr, he = (cp ? Wr.length : ge ?? Wr.length) - Z.length;
                            return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                              Z.map((Ce) => {
                                const Ae = we.includes(
                                  Ce.value
                                ), ze = lp(Ce);
                                return /* @__PURE__ */ f.jsxs(
                                  za,
                                  {
                                    value: `${Ce.value}:${Ce.label}`,
                                    onSelect: () => El(Ce.value),
                                    role: "option",
                                    "aria-selected": Ae,
                                    "aria-disabled": ze,
                                    "aria-label": `${Ce.label}${Ae ? ", selected" : ", not selected"}${ze ? ", disabled" : ""}`,
                                    className: A(
                                      "cursor-pointer",
                                      ze && "text-interactive-disabled cursor-not-allowed opacity-100 data-[disabled=true]:opacity-100"
                                    ),
                                    disabled: ze,
                                    children: [
                                      /* @__PURE__ */ f.jsx(
                                        qo,
                                        {
                                          className: "mr-xs",
                                          checked: Ae
                                        }
                                      ),
                                      /* @__PURE__ */ f.jsx("span", { className: "min-w-0 overflow-hidden", children: Pl({
                                        option: Ce,
                                        location: "dropdown",
                                        isSelected: Ae
                                      }) })
                                    ]
                                  },
                                  Ce.value
                                );
                              }),
                              sa && he > 0 && /* @__PURE__ */ f.jsx("div", { className: "text-body-secondary px-lg py-sm text-sm italic", children: Ye(he) })
                            ] });
                          })() }))
                        ]
                      }
                    ),
                    /* @__PURE__ */ f.jsxs(
                      "footer",
                      {
                        className: `bg-surface-primary bottom-0 border-t-divider-default
                border-t`,
                        children: [
                          S && /* @__PURE__ */ f.jsx("div", { className: "px-md pt-sm text-body-secondary text-sm", children: S }),
                          /* @__PURE__ */ f.jsxs("div", { className: "px-md py-sm flex items-center justify-between", children: [
                            /* @__PURE__ */ f.jsx(
                              Ke,
                              {
                                intent: "text",
                                size: "xs",
                                className: "min-w-auto",
                                onClick: ap,
                                disabled: we.length === 0,
                                children: v
                              }
                            ),
                            /* @__PURE__ */ f.jsx(
                              Ke,
                              {
                                intent: "primary",
                                size: "xs",
                                className: "min-w-auto",
                                onClick: () => {
                                  s(we), rt(!1);
                                },
                                children: g
                              }
                            )
                          ] })
                        ]
                      }
                    )
                  ]
                }
              )
            }
          )
        ]
      }
    )
  ] });
}, TA = E.forwardRef(
  AA
);
TA.displayName = "MultiSelect";
const jA = ve(
  `bg-surface-primary text-body-primary disabled:border-interactive-disabled
  disabled:bg-surface-disabled disabled:text-body-disabled
  [&[data-placeholder]]:text-body-placeholder
  disabled:[&[data-placeholder]]:text-body-disabled inline-flex items-center
  justify-between border focus-visible:ring-4 focus-visible:outline-none
  enabled:cursor-pointer data-[state=open]:ring-4`,
  {
    variants: {
      variant: {
        default: "border-interactive-default rounded gap-xs w-full",
        compact: `py-xxs px-xs rounded-sm gap-xxs
        hover:bg-interactive-neutral-hover max-w-62 h-[1.625rem] w-fit
        border-transparent`
      },
      size: {
        default: "",
        sm: ""
      },
      intent: {
        primary: "",
        secondary: ""
      },
      invalid: {
        false: `hover:border-interactive-hover
        focus-visible:ring-interactive-focused
        data-[state=open]:ring-interactive-focused
        data-[state=open]:border-interactive-primary-default`,
        true: `border-interactive-alert-default
        hover:border-interactive-alert-default
        focus-visible:ring-interactive-alert-focused
        data-[state=open]:ring-interactive-alert-focused`
      }
    },
    compoundVariants: [
      {
        intent: "secondary",
        class: "bg-surface-tertiary"
      },
      { variant: "default", size: "default", class: "p-md h-11.5" },
      { variant: "default", size: "sm", class: "px-sm py-xs h-7.5" }
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      intent: "primary"
    }
  }
), $A = ve(
  "bg-surface-primary z-dropdown relative overflow-hidden border",
  {
    variants: {
      variant: {
        default: `border-interactive-default max-h-96 rounded
        min-w-[var(--radix-select-trigger-width)]`,
        compact: `border-divider-default max-h-96 rounded-sm
        min-w-[var(--radix-select-trigger-width)]
        shadow-[0px_5px_9px_0px_rgba(0,0,0,0.16)]`
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
), FA = ve(
  `disabled:bg-surface-disabled disabled:text-interactive-disabled
  data-[disabled]:text-interactive-disabled flex cursor-pointer items-center
  border-0 wrap-anywhere ring-0 focus:outline-0 disabled:cursor-not-allowed
  data-[disabled]:cursor-not-allowed`,
  {
    variants: {
      variant: {
        default: `gap-xs px-md text-body-primary
        hover:bg-interactive-neutral-hover focus:bg-interactive-neutral-hover
        active:bg-interactive-neutral-active py-sm min-h-[2.75rem]`,
        compact: `px-md text-body-primary hover:bg-interactive-neutral-hover
        focus:bg-interactive-neutral-hover min-h-10 py-sm`
      },
      isSelected: {
        false: "",
        true: ""
      }
    },
    compoundVariants: [
      {
        variant: "compact",
        isSelected: !0,
        class: "bg-interactive-neutral-selected text-body-secondary"
      }
    ],
    defaultVariants: {
      variant: "default",
      isSelected: !1
    }
  }
), Qd = ({
  options: e,
  placeholder: t,
  className: n,
  icon: r,
  invalid: o = !1,
  variant: s = "default",
  size: i = "default",
  intent: a = "primary",
  value: c,
  hideChevron: l = !1,
  onValueChange: u,
  searchPlaceholder: d = "Search...",
  searchThreshold: h = 7,
  renderValue: p,
  ...y
}) => {
  const [C, x] = E.useState(""), w = E.useRef(null), g = e.filter(
    (O) => !("type" in O) || O.type === "Option" || O.type === void 0
  ).length >= h, S = (O) => {
    if (typeof O == "string") return O;
    if (typeof O == "number") return String(O);
    if (Array.isArray(O)) return O.map(S).join("");
    if (E.isValidElement(O)) {
      const { children: R } = O.props;
      if (R) return S(R);
    }
    return "";
  }, b = (O) => !g || !C || "type" in O && (O.type === "Group" || O.type === "Separator") ? !0 : "label" in O ? S(O.label).toLowerCase().includes(C.toLowerCase()) : !0, _ = {
    ...y
  }, k = c !== void 0 ? String(c) : void 0, M = (O) => {
    const R = e.find(
      (I) => "value" in I && String(I.value) === O
    );
    return R && "value" in R ? R.value : O;
  };
  return k !== void 0 && (_.value = k), u && (_.onValueChange = (O) => {
    const R = M(O);
    u(R);
  }), /* @__PURE__ */ f.jsxs(
    zP,
    {
      ..._,
      onOpenChange: (O) => {
        var R;
        O || x(""), (R = _.onOpenChange) == null || R.call(_, O);
      },
      children: [
        /* @__PURE__ */ f.jsxs(
          HP,
          {
            className: A(
              jA({ variant: s, size: i, intent: a, invalid: o }),
              "group",
              n
            ),
            children: [
              /* @__PURE__ */ f.jsxs("div", { className: "inline-flex items-center truncate", children: [
                bt(r, {
                  className: A("shrink-0 text-body-secondary mr-xxs h-3.5 w-3.5")
                }),
                /* @__PURE__ */ f.jsx("span", { className: "truncate text-ellipsis", children: /* @__PURE__ */ f.jsx(
                  YP,
                  {
                    placeholder: t || "Select an option",
                    className: A("hidden", {
                      "text-sm": s === "compact"
                    }),
                    children: p
                  }
                ) })
              ] }),
              !l && /* @__PURE__ */ f.jsx(
                UP,
                {
                  className: A("text-body-primary h-3.5 w-3.5 shrink-0", {
                    "text-body-disabled": y.disabled
                  }),
                  children: /* @__PURE__ */ f.jsx(
                    Ni,
                    {
                      className: `top-0.5 relative h-full w-full transition-transform
                duration-200 group-data-[state=open]:rotate-180`
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ f.jsx(ZP, { children: /* @__PURE__ */ f.jsxs(
          QP,
          {
            position: "popper",
            sideOffset: -1,
            className: A($A({ variant: s }), n),
            children: [
              g && /* @__PURE__ */ f.jsxs(
                "div",
                {
                  className: `border-divider-default gap-xs px-md py-xs flex
                items-center border-b`,
                  children: [
                    /* @__PURE__ */ f.jsx(Wu, { className: "text-body-secondary h-3.5 w-3.5 shrink-0" }),
                    /* @__PURE__ */ f.jsx(
                      "input",
                      {
                        ref: w,
                        className: `text-body-primary placeholder:text-body-placeholder
                  w-full bg-transparent outline-none`,
                        placeholder: d,
                        value: C,
                        onChange: (O) => x(O.target.value),
                        onKeyDown: (O) => O.stopPropagation()
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ f.jsx(gM, {}),
              /* @__PURE__ */ f.jsx(oM, { children: e.map((O, R) => {
                const I = b(O);
                switch (O.type) {
                  case "Group":
                    return /* @__PURE__ */ f.jsx(
                      cM,
                      {
                        className: A(!I && "hidden"),
                        children: /* @__PURE__ */ f.jsx(dM, { children: O.label })
                      },
                      R
                    );
                  case "Separator":
                    return /* @__PURE__ */ f.jsx(
                      bM,
                      {
                        className: A(
                          "border-divider-default h-px border-b",
                          !I && "hidden"
                        )
                      },
                      R
                    );
                  default:
                    return /* @__PURE__ */ f.jsxs(
                      fM,
                      {
                        value: String(O.value),
                        disabled: O.disabled ?? !1,
                        className: A(
                          FA({
                            variant: s,
                            isSelected: c === O.value
                          }),
                          !I && "hidden"
                        ),
                        children: [
                          bt(O.icon, {
                            className: A("h-5 w-5", {
                              "-ml-xxs": s === "default",
                              "mr-xxs": s === "compact",
                              "text-interactive-disabled": O.disabled
                            })
                          }),
                          /* @__PURE__ */ f.jsx(
                            hM,
                            {
                              className: A("flex-1 break-words whitespace-normal", {
                                "text-interactive-disabled": O.disabled
                              }),
                              children: O.label
                            }
                          ),
                          /* @__PURE__ */ f.jsx(mM, {})
                        ]
                      },
                      R
                    );
                }
              }) }),
              /* @__PURE__ */ f.jsx(vM, {}),
              /* @__PURE__ */ f.jsx(xM, {})
            ]
          }
        ) })
      ]
    }
  );
};
Qd.displayName = "Select";
const WA = ve("gap-md flex items-center justify-start", {
  variants: {
    size: {
      default: "",
      sm: ""
    }
  },
  defaultVariants: {
    size: "default"
  }
}), Fm = ve(
  "text-md text-body-primary text-right leading-[0.875rem] whitespace-nowrap"
), LA = E.forwardRef(
  ({
    currentPage: e,
    totalPages: t,
    totalItems: n,
    onPageChange: r,
    rowsPerPage: o,
    rowsPerPageOptions: s = [50, 100, 200],
    onRowsPerPageChange: i,
    rowsPerPageLabel: a = "表示行数",
    pageSelectLabel: c = "ページ選択",
    formatPageOption: l = (S, b) => `${S} / ${b}`,
    formatPageValue: u = (S, b) => `${S} / ${b}`,
    showNavigation: d = !0,
    showRowsPerPage: h = !0,
    hideRowsPerPageOnMobile: p = !1,
    previousPageLabel: y = "Previous page",
    nextPageLabel: C = "Next page",
    size: x,
    className: w,
    ...v
  }, g) => {
    const S = x === "sm" ? "xs" : "sm", b = () => {
      e > 1 && r(e - 1);
    }, _ = () => {
      e < t && r(e + 1);
    }, k = (N) => {
      const T = parseInt(N, 10);
      i(T), e > 1 && r(1);
    }, M = (N) => {
      const T = parseInt(N, 10);
      r(T);
    }, O = s.map((N) => ({
      value: N.toString(),
      label: N.toString()
    })), R = Math.max(t, 1), I = Array.from(
      { length: R },
      (N, T) => T + 1
    ).map((N) => ({
      value: N.toString(),
      label: l(N, R, n)
    }));
    return /* @__PURE__ */ f.jsxs(
      "div",
      {
        ref: g,
        className: A(WA({ size: x }), w),
        ...v,
        children: [
          h && /* @__PURE__ */ f.jsxs(
            "div",
            {
              className: A("gap-xs flex items-center", {
                "max-md:hidden": p
              }),
              children: [
                /* @__PURE__ */ f.jsx("span", { className: A(Fm()), children: a }),
                /* @__PURE__ */ f.jsx(
                  Qd,
                  {
                    size: x,
                    value: o.toString(),
                    onValueChange: k,
                    options: O
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ f.jsxs("div", { className: "gap-xs flex items-center", children: [
            /* @__PURE__ */ f.jsx("span", { className: A(Fm()), children: c }),
            /* @__PURE__ */ f.jsx(
              Qd,
              {
                size: x,
                value: e.toString(),
                onValueChange: M,
                options: I,
                disabled: n === 0,
                renderValue: u(
                  e,
                  R,
                  n
                ),
                searchThreshold: 1 / 0
              }
            )
          ] }),
          d && /* @__PURE__ */ f.jsxs(
            "div",
            {
              className: A("gap-md flex items-center", {
                "gap-xs": x === "sm"
              }),
              children: [
                /* @__PURE__ */ f.jsx(
                  Ke,
                  {
                    intent: "text",
                    size: S,
                    icon: R2,
                    onClick: b,
                    disabled: e <= 1,
                    "aria-label": y
                  }
                ),
                /* @__PURE__ */ f.jsx(
                  Ke,
                  {
                    intent: "text",
                    size: S,
                    icon: Fu,
                    onClick: _,
                    disabled: e >= t,
                    "aria-label": C
                  }
                )
              ]
            }
          )
        ]
      }
    );
  }
);
LA.displayName = "Pagination";
const VA = ve("gap-xs flex w-fit items-center", {
  variants: {
    disabled: {
      true: "text-body-disabled cursor-not-allowed",
      false: "text-body-primary cursor-pointer"
    }
  }
}), zA = ve(
  `border-shape-interactive-neutral-default
  focus:border-shape-interactive-primary-hover text-body-primary
  data-[state=checked]:text-body-secondary
  focus-visible:ring-interactive-focused group size-[1.25rem] cursor-[inherit]
  rounded-full border-[1.5px] outline-none focus-visible:ring-4`,
  {
    variants: {
      disabled: {
        true: `bg-interactive-disabled
        data-[state=checked]:bg-shape-interactive-inverse
        data-[state=checked]:disabled:border-shape-interactive-neutral-disabled
        text-body-disabled border-transparent`
      },
      invalid: { true: "" }
    },
    compoundVariants: [
      {
        disabled: !1,
        invalid: !0,
        class: `border-shape-interactive-alert-default text-body-alert
        hover:border-shape-interactive-alert-hover
        data-[state=checked]:border-shape-interactive-alert-default
        data-[state=checked]:hover:border-shape-interactive-alert-hover
        focus-visible:ring-interactive-alert-focused`
      },
      {
        disabled: !1,
        invalid: !1,
        class: `data-[state=checked]:border-interactive-selected
        hover:border-shape-interactive-primary-hover
        data-[state=checked]:hover:border-interactive-hover`
      }
    ],
    defaultVariants: {
      disabled: !1,
      invalid: !1
    }
  }
), BA = ve(
  `group-disabled:after:bg-interactive-disabled relative flex size-full
  cursor-[inherit] items-center justify-center after:block after:size-[.5rem]
  after:rounded-full`,
  {
    variants: {
      invalid: {
        true: `after:bg-interactive-alert-default
        group-hover:after:bg-interactive-alert-hover`,
        false: `after:bg-shape-interactive-primary-selected
        group-hover:after:bg-interactive-primary-hover`
      }
    }
  }
), f6 = ({
  value: e,
  label: t,
  id: n,
  children: r,
  disabled: o = !1,
  invalid: s = !1,
  ...i
}) => {
  const a = n || `radio-${e}`;
  return /* @__PURE__ */ f.jsxs("div", { className: A(VA({ disabled: o })), children: [
    /* @__PURE__ */ f.jsx(
      DP,
      {
        id: a,
        value: e,
        disabled: o,
        "aria-invalid": s,
        className: A(
          zA({
            disabled: o,
            invalid: s
          })
        ),
        ...i,
        children: /* @__PURE__ */ f.jsx(IP, { className: A(BA({ invalid: s })) })
      }
    ),
    /* @__PURE__ */ f.jsxs(
      "label",
      {
        htmlFor: a,
        className: `gap-xs flex cursor-[inherit] items-center text-inherit
          select-none`,
        children: [
          t,
          r
        ]
      }
    )
  ] });
}, h6 = ({
  children: e,
  className: t,
  ...n
}) => /* @__PURE__ */ f.jsx(
  PP,
  {
    className: A("gap-xs flex flex-col", t),
    ...n,
    children: e
  }
), HA = ve(
  `rounded-sm bg-surface-primary border-interactive-default
  hover:border-interactive-hover focus-within:border-interactive-hover
  focus-within:ring-interactive-focused flex w-auto overflow-hidden border
  transition-all focus-within:ring-4`,
  {
    variants: {
      size: {
        sm: "min-h-8 text-sm",
        md: "min-h-10 text-md",
        lg: "min-h-12 text-md"
      },
      state: {
        default: "",
        filled: "",
        disabled: `!border-interactive-default bg-input-disabled
        text-body-disabled pointer-events-none cursor-not-allowed`
      }
    },
    defaultVariants: {
      size: "md",
      state: "default"
    }
  }
), GA = "gap-xxs px-sm py-xxs disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 items-center", YA = `rounded-l-sm gap-1 disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 flex-row
  flex-wrap items-center justify-start`, UA = `min-w-24 min-h-5.5 text-md text-body-primary disabled:bg-input-disabled
  disabled:text-body-disabled placeholder:text-body-disabled flex-1
  bg-transparent leading-[100%] tracking-[0%] outline-none
  focus:placeholder-transparent disabled:cursor-not-allowed h-full`, KA = ve(
  `bg-shape-accent-gray-pale px-sm text-md text-shape-primary
  border-l-interactive-default hover:bg-interactive-neutral-hover
  hover:text-interactive-primary-hover focus:bg-shape-accent-gray-pale
  focus:text-interactive-primary-hover
  group-hover/wrapper:bg-shape-accent-gray-pale
  disabled:bg-shape-accent-gray-pale disabled:text-body-disabled
  disabled:hover:bg-shape-accent-gray-pale disabled:hover:text-body-disabled
  focus:ring-interactive-focused
  group-focus-within:border-l-interactive-primary-default cursor-pointer
  items-center justify-center border-l text-center focus:ring-4
  focus:outline-none disabled:cursor-not-allowed`,
  {
    variants: {
      size: {
        sm: "text-sm",
        md: "text-md",
        lg: "text-md"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
), qA = "gap-xs text-sm text-body-inverse flex-row", XA = ({
  keyword: e,
  size: t,
  disabled: n,
  onRemove: r,
  removeAriaLabel: o
}) => {
  const { ref: s, isTruncated: i } = xI(), [a, c] = E.useState(!1);
  return (
    // Keep the input focused when the chip or its remove button is clicked
    /* @__PURE__ */ f.jsx(
      "span",
      {
        className: "min-w-0 flex max-w-full",
        onMouseDown: (l) => l.preventDefault(),
        children: /* @__PURE__ */ f.jsx(
          cc,
          {
            variant: "secondary",
            size: t,
            disabled: n,
            onRemove: r,
            removeAriaLabel: o,
            children: /* @__PURE__ */ f.jsx(
              Jt,
              {
                content: e,
                open: a,
                onOpenChange: (l) => c(l && i),
                children: /* @__PURE__ */ f.jsx("span", { ref: s, className: "block h-full truncate", children: e })
              }
            )
          }
        )
      }
    )
  );
}, ZA = E.forwardRef(
  ({
    size: e = "md",
    state: t,
    value: n = "",
    className: r,
    onChange: o,
    onSearch: s,
    placeholder: i,
    disabled: a,
    supportText: c,
    searchButtonText: l = "検索",
    searchOnKeywordAdd: u = !1,
    initialKeywords: d,
    removeKeywordAriaLabel: h = "Remove keyword",
    hideKeywords: p = !1,
    splitPastedText: y,
    onPaste: C,
    ...x
  }, w) => {
    const v = a || t === "disabled", [g, S] = E.useState(
      d ?? []
    ), [b, _] = E.useState(!1);
    let k;
    typeof t == "string" ? k = t : v ? k = "disabled" : g.length > 0 ? k = "filled" : k = "default";
    const M = E.useRef(k), { compositionHandlers: O, guardKeyHandler: R } = dl();
    yn(() => {
      M.current === "filled" && k !== "filled" && S([]), M.current = k;
    }, [k]);
    const I = (L) => {
      v || o && o(L);
    }, N = (L) => {
      if (!v) {
        if (L.key === "Enter" && n.trim()) {
          const D = [...g, n.trim()];
          if (S(D), o) {
            const G = {
              ...L,
              target: { value: "" }
            };
            o(G);
          }
          u && s && s(D), L.preventDefault();
        }
        if ((L.key === "Backspace" || L.key === "Delete") && !n && g.length > 0 && !p) {
          const D = g.slice(0, -1);
          S(D), u && s && s(D), L.preventDefault();
        }
      }
    }, T = (L) => {
      if (C == null || C(L), v || !y || L.defaultPrevented) return;
      const D = y(L.clipboardData.getData("text")).map((z) => z.trim()).filter(Boolean);
      if (D.length <= 1) return;
      L.preventDefault();
      const G = [...g, ...D];
      S(G), u && s && s(G);
    }, V = (L) => {
      if (v) return;
      const D = g.filter((G, z) => z !== L);
      S(D), u && s && s(D);
    };
    return /* @__PURE__ */ f.jsxs(
      "div",
      {
        className: A(
          "group relative flex flex-col",
          v ? "pointer-events-none" : "",
          r
        ),
        "aria-disabled": v ? "true" : void 0,
        children: [
          /* @__PURE__ */ f.jsxs(
            "div",
            {
              className: A(
                HA({
                  size: e,
                  state: k
                }),
                "group/wrapper"
              ),
              children: [
                /* @__PURE__ */ f.jsxs("div", { className: A(GA), children: [
                  /* @__PURE__ */ f.jsx(
                    "span",
                    {
                      className: `text-shape-primary
                disabled:text-shape-interactive-disabled flex items-center`,
                      children: /* @__PURE__ */ f.jsx(Wu, { size: 20 })
                    }
                  ),
                  /* @__PURE__ */ f.jsxs("div", { className: A(YA), children: [
                    !p && g.map((L, D) => /* @__PURE__ */ f.jsx(
                      XA,
                      {
                        keyword: L,
                        size: e === "sm" ? "sm" : "md",
                        disabled: v,
                        onRemove: () => V(D),
                        removeAriaLabel: h
                      },
                      `${D}-${L}`
                    )),
                    /* @__PURE__ */ f.jsx(
                      "input",
                      {
                        ref: w,
                        className: A(UA),
                        type: "text",
                        value: n,
                        onChange: I,
                        onKeyDown: R(N),
                        onPaste: T,
                        onCompositionStart: O.onCompositionStart,
                        onCompositionEnd: O.onCompositionEnd,
                        onFocus: (L) => {
                          var D;
                          _(!0), (D = x.onFocus) == null || D.call(x, L);
                        },
                        onBlur: (L) => {
                          var D;
                          _(!1), (D = x.onBlur) == null || D.call(x, L);
                        },
                        placeholder: !p && (k === "filled" || g.length > 0) ? "" : i,
                        disabled: v,
                        ...x
                      }
                    )
                  ] }),
                  (n || g.length > 0 && !p) && !v && /* @__PURE__ */ f.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Clear",
                      className: "text-shape-primary cursor-pointer",
                      onClick: () => {
                        o && o({
                          target: { value: "" }
                        }), !p && (s == null || s([]), S([]));
                      },
                      tabIndex: -1,
                      children: /* @__PURE__ */ f.jsx(Lu, { size: 20 })
                    }
                  )
                ] }),
                /* @__PURE__ */ f.jsx(
                  "button",
                  {
                    type: "button",
                    className: A(
                      KA({
                        size: e
                      })
                    ),
                    onClick: () => {
                      let L = g;
                      n.trim() && (L = [...g, n.trim()], S(L), o && o({
                        target: { value: "" }
                      })), s == null || s(L);
                    },
                    disabled: v,
                    children: l
                  }
                )
              ]
            }
          ),
          c && /* @__PURE__ */ f.jsx(
            "div",
            {
              className: A(
                qA,
                `z-tooltip bg-surface-tooltip-neutral rounded-sm px-xs py-xxs
              leading-tight left-0 mt-xxs absolute top-full`,
                b ? "flex" : "hidden"
              ),
              children: c
            }
          )
        ]
      }
    );
  }
);
ZA.displayName = "SearchBar";
const a0 = E.createContext(null), QA = () => {
  const e = E.useContext(a0);
  if (!e)
    throw new Error(
      "SegmentedControl.Option must be rendered inside SegmentedControl.Group"
    );
  return e;
}, JA = ve(
  `rounded [&>*+*]:border-surface-default [&>*:first-child]:rounded-l
  [&>*:last-child]:rounded-r flex w-full border [&>*+*]:border-l`,
  {
    variants: {
      invalid: {
        true: "border-surface-alert",
        false: "border-surface-default"
      }
    },
    defaultVariants: { invalid: !1 }
  }
), c0 = E.forwardRef(
  ({
    name: e,
    value: t,
    defaultValue: n,
    onValueChange: r,
    invalid: o = !1,
    disabled: s = !1,
    id: i,
    className: a,
    children: c,
    ...l
  }, u) => {
    const d = E.useId(), h = i ?? `segmented-control-${d}`, p = t !== void 0, [y, C] = E.useState(n), x = p ? t : y, w = E.useCallback(
      (g) => {
        p || C(g), r == null || r(g);
      },
      [p, r]
    ), v = E.useMemo(
      () => ({
        name: e,
        idPrefix: h,
        value: x,
        disabled: s,
        invalid: o,
        onValueChange: w
      }),
      [e, h, x, s, o, w]
    );
    return /* @__PURE__ */ f.jsx(a0.Provider, { value: v, children: /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: u,
        id: i,
        role: "radiogroup",
        "aria-invalid": o || void 0,
        "aria-disabled": s || void 0,
        className: A(JA({ invalid: o }), a),
        ...l,
        children: c
      }
    ) });
  }
);
c0.displayName = "SegmentedControl.Group";
const e5 = ve(
  `gap-xxs px-lg py-sm text-md
  has-[input:focus-visible]:ring-interactive-focused flex flex-1 cursor-pointer
  items-center justify-center select-none has-[input:focus-visible]:relative
  has-[input:focus-visible]:z-10 has-[input:focus-visible]:ring-4`,
  {
    variants: {
      selected: { true: "font-medium", false: "" },
      disabled: { true: "cursor-not-allowed", false: "" }
    },
    compoundVariants: [
      {
        selected: !0,
        disabled: !1,
        class: "bg-interactive-primary-default text-body-inverse"
      },
      {
        selected: !1,
        disabled: !1,
        class: `bg-surface-primary text-body-primary
        hover:bg-interactive-neutral-hover`
      },
      {
        selected: !0,
        disabled: !0,
        class: "bg-interactive-primary-default/50 text-body-inverse opacity-50"
      },
      {
        selected: !1,
        disabled: !0,
        class: "bg-surface-disabled text-body-primary opacity-50"
      }
    ],
    defaultVariants: { selected: !1, disabled: !1 }
  }
), l0 = ({
  value: e,
  disabled: t = !1,
  leadingIcon: n,
  id: r,
  className: o,
  children: s
}) => {
  const i = QA(), a = i.value !== void 0 && String(i.value) === String(e), c = t || i.disabled, l = r ?? `${i.idPrefix}-${encodeURIComponent(String(e))}`;
  return /* @__PURE__ */ f.jsxs(
    "label",
    {
      htmlFor: l,
      className: A(e5({ selected: a, disabled: c }), o),
      children: [
        /* @__PURE__ */ f.jsx(
          "input",
          {
            id: l,
            type: "radio",
            name: i.name,
            value: String(e),
            checked: a,
            disabled: c,
            "aria-invalid": i.invalid || void 0,
            onChange: () => i.onValueChange(e),
            className: "sr-only"
          }
        ),
        n && bt(n, { size: 16, className: "shrink-0" }),
        s
      ]
    }
  );
};
l0.displayName = "SegmentedControl.Option";
const p6 = {
  Group: c0,
  Option: l0
}, d0 = E.forwardRef(({ className: e, collapseLabel: t, expandLabel: n, ...r }, o) => {
  const { isCollapsed: s, toggleCollapsed: i } = Yi(), a = s ? n : t, c = /* @__PURE__ */ f.jsx(
    "button",
    {
      ref: o,
      className: A(
        `p-xxs bg-surface-primary text-interactive-primary-default top-2.5
        right-0 rounded ease-in-out z-slight absolute cursor-pointer
        transition-all duration-200`,
        e
      ),
      style: {
        transform: "translateX(50%)"
      },
      onClick: i,
      ...r,
      children: s ? /* @__PURE__ */ f.jsx(B2, { className: "size-5", strokeWidth: 2 }) : /* @__PURE__ */ f.jsx(V2, { className: "size-5", strokeWidth: 2 })
    }
  );
  return a ? /* @__PURE__ */ f.jsx(Jt, { content: a, side: "right", delayDuration: 0, children: c }) : c;
});
d0.displayName = "SideNavigationCollapseButton";
const t5 = ve(
  `bg-surface-primary shadow-overlay top-0 z-navigation fixed flex h-full
  flex-col overflow-visible`,
  {
    variants: {
      width: {
        expanded: "w-(--cc-side-navigation-width-expanded)",
        collapsed: "gap-sm w-(--cc-side-navigation-width-collapsed)"
      }
    },
    defaultVariants: {
      width: "expanded"
    }
  }
), n5 = E.forwardRef(({ defaultCollapsed: e = !1, ...t }, n) => /* @__PURE__ */ f.jsx(zx, { defaultCollapsed: e, children: /* @__PURE__ */ f.jsx(u0, { ref: n, ...t }) }));
n5.displayName = "SideNavigation";
const u0 = E.forwardRef(
  ({
    className: e,
    width: t,
    header: n,
    footer: r,
    children: o,
    showCollapseButton: s = !1,
    collapseLabel: i,
    expandLabel: a,
    responsive: c = !1,
    ...l
  }, u) => {
    const { isCollapsed: d } = Yi(), h = t || (d ? "collapsed" : "expanded");
    return /* @__PURE__ */ f.jsxs(
      "nav",
      {
        ref: u,
        className: A(
          t5({ width: h }),
          "group",
          { "max-md:hidden": c },
          e
        ),
        "data-cc-side-navigation": "",
        "data-collapsed": h === "collapsed",
        "data-responsive": c || void 0,
        ...l,
        children: [
          n && /* @__PURE__ */ f.jsx(
            "div",
            {
              className: A(
                "p-sm",
                d ? "pr-sm flex justify-center" : "pr-md"
              ),
              children: n
            }
          ),
          /* @__PURE__ */ f.jsx("div", { className: "gap-sm flex flex-1 flex-col overflow-y-auto", children: o }),
          r && /* @__PURE__ */ f.jsx("div", { className: "px-xs py-md", children: /* @__PURE__ */ f.jsx(XI, { children: r }) }),
          s && /* @__PURE__ */ f.jsx(
            d0,
            {
              collapseLabel: i,
              expandLabel: a
            }
          )
        ]
      }
    );
  }
);
u0.displayName = "SideNavigationContent";
const r5 = "data:image/svg+xml,%3csvg%20width='93'%20height='22'%20viewBox='0%200%2093%2022'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_14241_217135)'%3e%3cpath%20d='M3.81635%2011.2513C3.81635%2011.0133%203.82802%2010.779%203.85138%2010.5468C5.9749%206.47983%2015.6303%209.35397%2017.5706%2010.4648C17.5998%2010.7226%2017.6144%2010.9855%2017.6144%2011.2513C17.6144%2015.0737%2014.5252%2018.1719%2010.7154%2018.1719C6.90562%2018.1719%203.81635%2015.073%203.81635%2011.2513Z'%20fill='%23DDEBE9'/%3e%3cpath%20d='M19.5233%205.12733L17.8801%206.77566C18.7094%208.10545%2019.1532%209.64467%2019.1532%2011.252C19.1532%2013.5125%2018.2758%2015.6383%2016.6822%2017.2368C15.0887%2018.8353%2012.9696%2019.7155%2010.7161%2019.7155C8.46266%2019.7155%206.34353%2018.8353%204.74998%2017.2368C3.15643%2015.6383%202.279%2013.5125%202.279%2011.252C2.279%208.99149%203.15643%206.86573%204.74998%205.26719C6.34353%203.66865%208.46266%202.78847%2010.7161%202.78847C12.3199%202.78847%2013.8558%203.23515%2015.1821%204.06847L16.8246%202.42087C15.0916%201.21263%2012.9863%200.503067%2010.7161%200.503067C4.79743%200.501602%200%205.31479%200%2011.2513C0%2017.1877%204.79743%2022.0009%2010.7161%2022.0009C16.6348%2022.0009%2021.4322%2017.1885%2021.4322%2011.2513C21.4322%208.97538%2020.7263%206.86499%2019.5233%205.12733Z'%20fill='%230F8277'/%3e%3cpath%20d='M19.0934%202.84778C19.554%203.30984%2019.9541%203.81584%2020.2913%204.35625L21.9345%202.70792C21.2031%201.65199%2020.2884%200.733731%2019.2365%200L17.594%201.6476C18.1313%201.98517%2018.635%202.38572%2019.0941%202.84705L19.0934%202.84778Z'%20fill='%230F8277'/%3e%3cpath%20d='M15.7953%207.5482C16.2211%207.5482%2016.5662%207.202%2016.5662%206.77493C16.5662%206.34787%2016.2211%206.00166%2015.7953%206.00166C15.3696%206.00166%2015.0245%206.34787%2015.0245%206.77493C15.0245%207.202%2015.3696%207.5482%2015.7953%207.5482Z'%20fill='%230F8277'/%3e%3cpath%20d='M11.8761%209.86655C12.4397%209.86655%2012.8966%209.40822%2012.8966%208.84284C12.8966%208.27746%2012.4397%207.81913%2011.8761%207.81913C11.3124%207.81913%2010.8555%208.27746%2010.8555%208.84284C10.8555%209.40822%2011.3124%209.86655%2011.8761%209.86655Z'%20fill='%230F8277'/%3e%3cpath%20d='M12.1103%2014.5574C12.8198%2014.5574%2013.395%2013.9804%2013.395%2013.2687C13.395%2012.5569%2012.8198%2011.9799%2012.1103%2011.9799C11.4007%2011.9799%2010.8255%2012.5569%2010.8255%2013.2687C10.8255%2013.9804%2011.4007%2014.5574%2012.1103%2014.5574Z'%20fill='%230F8277'/%3e%3cpath%20d='M31.3234%2017.8885C30.4734%2017.8885%2029.6291%2017.7355%2028.7904%2017.4295C27.9631%2017.1121%2027.2321%2016.6588%2026.5974%2016.0695L28.3314%2013.9785C28.7848%2014.3638%2029.2834%2014.6755%2029.8274%2014.9135C30.3828%2015.1515%2030.9041%2015.2705%2031.3914%2015.2705C31.9354%2015.2705%2032.3434%2015.1741%2032.6154%2014.9815C32.8988%2014.7888%2033.0404%2014.5168%2033.0404%2014.1655C33.0404%2013.9388%2032.9724%2013.7518%2032.8364%2013.6045C32.7004%2013.4458%2032.5304%2013.3155%2032.3264%2013.2135C32.1224%2013.1115%2031.7654%2012.9528%2031.2554%2012.7375L29.6404%2012.0575C28.8924%2011.7628%2028.2748%2011.3265%2027.7874%2010.7485C27.3114%2010.1591%2027.0734%209.43947%2027.0734%208.58947C27.0734%207.8868%2027.2661%207.24647%2027.6514%206.66847C28.0481%206.07913%2028.5978%205.61447%2029.3004%205.27447C30.0031%204.93447%2030.7908%204.76447%2031.6634%204.76447C32.4114%204.76447%2033.1481%204.90613%2033.8734%205.18947C34.5988%205.4728%2035.2334%205.88647%2035.7774%206.43047L34.2644%208.33447C33.8338%208.0058%2033.4088%207.76213%2032.9894%207.60347C32.5814%207.4448%2032.1394%207.36547%2031.6634%207.36547C31.1988%207.36547%2030.8304%207.45613%2030.5584%207.63747C30.2978%207.8188%2030.1674%208.0738%2030.1674%208.40247C30.1674%208.62913%2030.2411%208.8218%2030.3884%208.98047C30.5471%209.1278%2030.7398%209.25813%2030.9664%209.37147C31.1931%209.47347%2031.5614%209.62647%2032.0714%209.83047L33.6524%2010.4595C34.4684%2010.7881%2035.0861%2011.2358%2035.5054%2011.8025C35.9361%2012.3578%2036.1514%2013.0661%2036.1514%2013.9275C36.1514%2014.6415%2035.9588%2015.2988%2035.5734%2015.8995C35.1881%2016.5001%2034.6271%2016.9818%2033.8904%2017.3445C33.1651%2017.7071%2032.3094%2017.8885%2031.3234%2017.8885ZM42.2319%204.98547C44.2379%204.98547%2045.8075%205.50113%2046.9409%206.53247C48.0742%207.55247%2048.6409%209.1278%2048.6409%2011.2585C48.6409%2013.3891%2048.0799%2014.9871%2046.9579%2016.0525C45.8472%2017.1178%2044.3285%2017.6505%2042.4019%2017.6505H38.5939V4.98547H42.2319ZM42.0449%2015.2025C43.1442%2015.2025%2043.9999%2014.9021%2044.6119%2014.3015C45.2239%2013.6895%2045.5299%2012.6751%2045.5299%2011.2585C45.5299%209.8418%2045.2239%208.85013%2044.6119%208.28347C44.0112%207.70547%2043.1555%207.41647%2042.0449%207.41647H41.6369V15.2025H42.0449ZM54.9056%2017.8885C54.0556%2017.8885%2053.2113%2017.7355%2052.3726%2017.4295C51.5453%2017.1121%2050.8143%2016.6588%2050.1796%2016.0695L51.9136%2013.9785C52.367%2014.3638%2052.8656%2014.6755%2053.4096%2014.9135C53.965%2015.1515%2054.4863%2015.2705%2054.9736%2015.2705C55.5176%2015.2705%2055.9256%2015.1741%2056.1976%2014.9815C56.481%2014.7888%2056.6226%2014.5168%2056.6226%2014.1655C56.6226%2013.9388%2056.5546%2013.7518%2056.4186%2013.6045C56.2826%2013.4458%2056.1126%2013.3155%2055.9086%2013.2135C55.7046%2013.1115%2055.3476%2012.9528%2054.8376%2012.7375L53.2226%2012.0575C52.4746%2011.7628%2051.857%2011.3265%2051.3696%2010.7485C50.8936%2010.1591%2050.6556%209.43947%2050.6556%208.58947C50.6556%207.8868%2050.8483%207.24647%2051.2336%206.66847C51.6303%206.07913%2052.18%205.61447%2052.8826%205.27447C53.5853%204.93447%2054.373%204.76447%2055.2456%204.76447C55.9936%204.76447%2056.7303%204.90613%2057.4556%205.18947C58.181%205.4728%2058.8156%205.88647%2059.3596%206.43047L57.8466%208.33447C57.416%208.0058%2056.991%207.76213%2056.5716%207.60347C56.1636%207.4448%2055.7216%207.36547%2055.2456%207.36547C54.781%207.36547%2054.4126%207.45613%2054.1406%207.63747C53.88%207.8188%2053.7496%208.0738%2053.7496%208.40247C53.7496%208.62913%2053.8233%208.8218%2053.9706%208.98047C54.1293%209.1278%2054.322%209.25813%2054.5486%209.37147C54.7753%209.47347%2055.1436%209.62647%2055.6536%209.83047L57.2346%2010.4595C58.0506%2010.7881%2058.6683%2011.2358%2059.0876%2011.8025C59.5183%2012.3578%2059.7336%2013.0661%2059.7336%2013.9275C59.7336%2014.6415%2059.541%2015.2988%2059.1556%2015.8995C58.7703%2016.5001%2058.2093%2016.9818%2057.4726%2017.3445C56.7473%2017.7071%2055.8916%2017.8885%2054.9056%2017.8885Z'%20fill='%231A3C40'/%3e%3cpath%20d='M73.3844%206.51046C73.6844%206.95046%2073.8644%207.24047%2073.9244%207.38047L71.8994%207.92047C71.7494%207.56047%2071.4744%207.09046%2071.0744%206.51046H70.3844C70.0844%206.88046%2069.7694%207.21546%2069.4394%207.51547L69.4244%207.50047V7.99547H75.1394V11.0855H73.0094V9.60047H63.9194V11.0855H61.8794V7.99547H67.3244V7.03547H68.6444C68.2544%206.81546%2067.8944%206.64046%2067.5644%206.51046H66.3794C66.5894%206.87046%2066.7344%207.15047%2066.8144%207.35047L64.8644%207.90547C64.7344%207.51547%2064.5094%207.05046%2064.1894%206.51046H64.1744C63.7844%207.02047%2063.3944%207.47047%2063.0044%207.86047C62.7944%207.68047%2062.5044%207.47546%2062.1344%207.24546C61.7744%207.00547%2061.4744%206.82047%2061.2344%206.69046C61.6944%206.33046%2062.1244%205.88046%2062.5244%205.34047C62.9344%204.79047%2063.2544%204.23546%2063.4844%203.67546L65.5094%204.23046C65.3894%204.49046%2065.2944%204.68546%2065.2244%204.81546H68.2094V5.92546C68.5294%205.61546%2068.8194%205.26546%2069.0794%204.87547C69.3394%204.47546%2069.5494%204.07546%2069.7094%203.67546L71.7794%204.18547C71.7194%204.32547%2071.6194%204.53547%2071.4794%204.81546H75.4394V6.51046H73.3844ZM66.3794%2013.6205V14.1005H73.9094V18.1055H71.7344V17.7455H66.3794V18.1055H64.3094V10.0655H72.6644V13.6205H66.3794ZM70.4894%2011.5955H66.3794V12.0905H70.4894V11.5955ZM71.7344%2015.6605H66.3794V16.1705H71.7344V15.6605ZM88.4594%2015.6455H91.9694V17.6105H82.3094V15.6455H86.2244V14.5655H83.2994V12.6155H86.2244V11.5955H83.3444V4.42546H91.3394V11.5955H88.4594V12.6155H91.4744V14.5655H88.4594V15.6455ZM83.0894%2015.1355C81.8294%2015.5655%2080.1444%2016.1205%2078.0344%2016.8005L77.5544%2014.5805C77.8544%2014.5105%2078.4294%2014.3555%2079.2794%2014.1155V10.9055H77.8694V8.91047H79.2794V6.61547H77.7344V4.60546H82.8794V6.61547H81.3494V8.91047H82.6094V10.9055H81.3494V13.5005L82.7144%2013.0655L83.0894%2015.1355ZM85.3094%206.25547V7.15547H86.4344V6.25547H85.3094ZM89.2694%207.15547V6.25547H88.2494V7.15547H89.2694ZM85.3094%208.85046V9.76547H86.4344V8.85046H85.3094ZM89.2694%209.76547V8.85046H88.2494V9.76547H89.2694Z'%20fill='%231A3C40'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_14241_217135'%3e%3crect%20width='92.9344'%20height='22.0009'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", o5 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_11812_198882)'%3e%3cpath%20d='M4.06805%2012.2716C4.06805%2012.016%204.08416%2011.7523%204.10831%2011.5047C6.45128%207.07058%2017.1033%2010.2024%2019.237%2011.4168C19.2692%2011.6964%2019.2853%2011.984%2019.2853%2012.2716C19.2853%2016.4421%2015.8795%2019.8216%2011.6767%2019.8216C7.47381%2019.8216%204.06805%2016.4421%204.06805%2012.2716Z'%20fill='%23DDEBE9'/%3e%3cpath%20d='M21.3947%205.59254L19.5832%207.39015C20.501%208.84421%2020.9841%2010.522%2020.9841%2012.2716C20.9841%2014.7403%2020.0179%2017.0573%2018.2547%2018.7989C16.4995%2020.5406%2014.1565%2021.5073%2011.6767%2021.5073C9.18876%2021.5073%206.85385%2020.5486%205.09863%2018.7989C3.34342%2017.0573%202.3692%2014.7324%202.3692%2012.2716C2.3692%209.80293%203.33537%207.48602%205.09863%205.74434C6.85385%204.00266%209.19681%203.03595%2011.6767%203.03595C13.448%203.03595%2015.1388%203.5233%2016.6041%204.43409L18.4157%202.63648C16.5075%201.31824%2014.1807%200.543276%2011.6767%200.543276C5.14694%200.543276%20-0.142853%205.79228%20-0.142853%2012.2716C-0.142853%2018.751%205.14694%2024%2011.6767%2024C18.2064%2024%2023.4962%2018.751%2023.4962%2012.2716C23.4962%209.78695%2022.7152%207.48602%2021.3947%205.59254ZM20.9197%203.10786C21.4269%203.61119%2021.8698%204.16245%2022.2401%204.75366L24.0517%202.95606C23.2466%201.80559%2022.2401%200.798935%2021.0727%200L19.2611%201.7976C19.8569%202.16511%2020.4125%202.60453%2020.9197%203.10786Z'%20fill='%230F8277'/%3e%3cpath%20d='M17.2805%208.23702C17.7518%208.23702%2018.1339%207.85786%2018.1339%207.39015C18.1339%206.92243%2017.7518%206.54328%2017.2805%206.54328C16.8091%206.54328%2016.427%206.92243%2016.427%207.39015C16.427%207.85786%2016.8091%208.23702%2017.2805%208.23702Z'%20fill='%230F8277'/%3e%3cpath%20d='M12.9569%2010.7617C13.5794%2010.7617%2014.0841%2010.2609%2014.0841%209.64314C14.0841%209.02541%2013.5794%208.52464%2012.9569%208.52464C12.3343%208.52464%2011.8297%209.02541%2011.8297%209.64314C11.8297%2010.2609%2012.3343%2010.7617%2012.9569%2010.7617Z'%20fill='%230F8277'/%3e%3cpath%20d='M13.2145%2015.8828C13.9971%2015.8828%2014.6315%2015.2533%2014.6315%2014.4767C14.6315%2013.7001%2013.9971%2013.0706%2013.2145%2013.0706C12.4319%2013.0706%2011.7974%2013.7001%2011.7974%2014.4767C11.7974%2015.2533%2012.4319%2015.8828%2013.2145%2015.8828Z'%20fill='%230F8277'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_11812_198882'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", m6 = () => {
  const { isCollapsed: e } = Yi();
  return /* @__PURE__ */ f.jsxs("div", { className: "flex", children: [
    /* @__PURE__ */ f.jsx(
      "img",
      {
        src: r5,
        alt: "SDS管理",
        className: `h-auto w-[5.8125rem] ${e ? "absolute opacity-0" : "opacity-100"}`
      }
    ),
    /* @__PURE__ */ f.jsx(
      "img",
      {
        src: o5,
        alt: "SDS管理",
        className: `h-auto w-[1.375rem] ${e ? "opacity-100" : "absolute opacity-0"}`
      }
    )
  ] });
};
var s5 = Object.defineProperty, i5 = Object.defineProperties, a5 = Object.getOwnPropertyDescriptors, Wm = Object.getOwnPropertySymbols, c5 = Object.prototype.hasOwnProperty, l5 = Object.prototype.propertyIsEnumerable, Lm = (e, t, n) => t in e ? s5(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Eo = (e, t) => {
  for (var n in t || (t = {}))
    c5.call(t, n) && Lm(e, n, t[n]);
  if (Wm)
    for (var n of Wm(t))
      l5.call(t, n) && Lm(e, n, t[n]);
  return e;
}, Po = (e, t) => i5(e, a5(t));
function d5(e, t, n) {
  if (t === n)
    return e;
  const r = e.slice();
  return r.splice(n, 0, r.splice(t, 1)[0]), r;
}
function Sa(e, t) {
  const n = String(t);
  return Object.prototype.hasOwnProperty.call(e, n) ? n : void 0;
}
function ed(e) {
  return "initialIndex" in e && typeof e.initialIndex == "number" && "index" in e && typeof e.index == "number";
}
function u5(e, t, n) {
  var r, o;
  const { source: s, target: i, canceled: a } = t.operation;
  if (!s || !i || a)
    return "preventDefault" in t && t.preventDefault(), e;
  const c = (g, S) => g === S || g !== null && typeof g == "object" && "id" in g && g.id === S;
  if (Array.isArray(e)) {
    const g = e.findIndex((b) => c(b, s.id)), S = e.findIndex((b) => c(b, i.id));
    if (g === -1 || S === -1) {
      if (ed(s)) {
        const b = s.initialIndex, _ = s.index;
        return b === _ || b < 0 || b >= e.length ? ("preventDefault" in t && t.preventDefault(), e) : n(e, b, _);
      }
      return e;
    }
    if (!a && "index" in s && typeof s.index == "number") {
      const b = s.index;
      if (b !== g)
        return n(e, g, b);
    }
    return n(e, g, S);
  }
  const l = Object.entries(e);
  let u = -1, d, h = -1, p;
  for (const [g, S] of l)
    if (u === -1 && (u = S.findIndex((b) => c(b, s.id)), u !== -1 && (d = g)), h === -1 && (h = S.findIndex((b) => c(b, i.id)), h !== -1 && (p = g)), u !== -1 && h !== -1)
      break;
  if (u === -1 && ed(s)) {
    const g = s.initialGroup == null ? void 0 : Sa(e, s.initialGroup), S = s.initialIndex, b = s.group == null ? void 0 : Sa(e, s.group), _ = s.index;
    if (g == null || b == null || g === b && S === _)
      return "preventDefault" in t && t.preventDefault(), e;
    if (g === b)
      return Po(Eo({}, e), {
        [g]: n(e[g], S, _)
      });
    const k = e[g][S];
    return Po(Eo({}, e), {
      [g]: [
        ...e[g].slice(0, S),
        ...e[g].slice(S + 1)
      ],
      [b]: [
        ...e[b].slice(0, _),
        k,
        ...e[b].slice(_)
      ]
    });
  }
  if (!s.manager) return e;
  const { dragOperation: y } = s.manager, C = (o = (r = y.shape) == null ? void 0 : r.current.center) != null ? o : y.position.current;
  if (p == null) {
    const g = Sa(e, i.id);
    if (g != null) {
      const S = i.shape && C.y > i.shape.center.y ? e[g].length : 0;
      p = g, h = S;
    }
  }
  if (d == null || p == null || d === p && u === h) {
    if (d != null && d === p && u === h && ed(s)) {
      const g = s.group == null ? void 0 : Sa(e, s.group), S = s.group != null && g !== d, b = s.index !== u;
      if (S || b) {
        const _ = s.group == null ? d : g;
        if (_ != null) {
          if (d === _)
            return Po(Eo({}, e), {
              [d]: n(
                e[d],
                u,
                s.index
              )
            });
          const k = e[d][u];
          return Po(Eo({}, e), {
            [d]: [
              ...e[d].slice(0, u),
              ...e[d].slice(u + 1)
            ],
            [_]: [
              ...e[_].slice(0, s.index),
              k,
              ...e[_].slice(s.index)
            ]
          });
        }
      }
    }
    return "preventDefault" in t && t.preventDefault(), e;
  }
  if (d === p)
    return Po(Eo({}, e), {
      [d]: n(e[d], u, h)
    });
  const w = i.shape && Math.round(C.y) > Math.round(i.shape.center.y) ? 1 : 0, v = e[d][u];
  return Po(Eo({}, e), {
    [d]: [
      ...e[d].slice(0, u),
      ...e[d].slice(u + 1)
    ],
    [p]: [
      ...e[p].slice(0, h + w),
      v,
      ...e[p].slice(h + w)
    ]
  });
}
function f5(e, t) {
  return u5(e, t, d5);
}
var h5 = Symbol.for("preact-signals");
function hl() {
  if (nr > 1)
    nr--;
  else {
    var e, t = !1;
    for ((function() {
      var o = dc;
      for (dc = void 0; o !== void 0; ) {
        var s = o.S;
        if (s.v === o.v) for (var i = s.t; i !== void 0; i = i.x) i.i === o.i && (i.i = s.i);
        o = o.o;
      }
    })(); si !== void 0; ) {
      var n = si;
      for (si = void 0, lc++; n !== void 0; ) {
        var r = n.u;
        if (n.u = void 0, n.f &= -3, !(8 & n.f) && h0(n)) try {
          n.c();
        } catch (o) {
          t || (e = o, t = !0);
        }
        n = r;
      }
    }
    if (lc = 0, nr--, t) throw e;
  }
}
function Xe(e) {
  if (nr > 0) return e();
  Jd = ++p5, nr++;
  try {
    return e();
  } finally {
    hl();
  }
}
var oi, Ge = void 0;
function De(e) {
  var t = Ge, n = oi;
  Ge = void 0, oi = void 0;
  try {
    return e();
  } finally {
    Ge = t, oi = n;
  }
}
var si = void 0, nr = 0, lc = 0, p5 = 0, Jd = 0, dc = void 0, uc = 0;
function f0(e) {
  if (Ge !== void 0) {
    var t = e.n;
    if (t === void 0 || t.t !== Ge)
      return t = { i: 0, S: e, p: Ge.s, n: void 0, t: Ge, e: void 0, x: void 0, r: t }, Ge.s !== void 0 && (Ge.s.n = t), Ge.s = t, e.n = t, 32 & Ge.f && e.S(t), t;
    if (t.i === -1)
      return t.i = 0, t.n !== void 0 && (t.n.p = t.p, t.p !== void 0 && (t.p.n = t.n), t.p = Ge.s, t.n = void 0, Ge.s.n = t, Ge.s = t), t;
  }
}
function Lt(e, t) {
  this.v = e, this.i = 0, this.n = void 0, this.t = void 0, this.l = 0, this.W = t == null ? void 0 : t.watched, this.Z = t == null ? void 0 : t.unwatched, this.name = t == null ? void 0 : t.name;
}
Lt.prototype.brand = h5;
Lt.prototype.h = function() {
  return !0;
};
Lt.prototype.S = function(e) {
  var t = this, n = this.t;
  n !== e && e.e === void 0 && (e.x = n, this.t = e, n !== void 0 ? n.e = e : De(function() {
    var r;
    (r = t.W) == null || r.call(t);
  }));
};
Lt.prototype.U = function(e) {
  var t = this;
  if (this.t !== void 0) {
    var n = e.e, r = e.x;
    n !== void 0 && (n.x = r, e.e = void 0), r !== void 0 && (r.e = n, e.x = void 0), e === this.t && (this.t = r, r === void 0 && De(function() {
      var o;
      (o = t.Z) == null || o.call(t);
    }));
  }
};
Lt.prototype.subscribe = function(e) {
  var t = this;
  return un(function() {
    var n = t.value;
    De(function() {
      return e(n);
    });
  }, { name: "sub" });
};
Lt.prototype.valueOf = function() {
  return this.value;
};
Lt.prototype.toString = function() {
  return this.value + "";
};
Lt.prototype.toJSON = function() {
  return this.value;
};
Lt.prototype.peek = function() {
  var e = this;
  return De(function() {
    return e.value;
  });
};
Object.defineProperty(Lt.prototype, "value", { get: function() {
  var e = f0(this);
  return e !== void 0 && (e.i = this.i), this.v;
}, set: function(e) {
  if (e !== this.v) {
    if (lc > 100) throw new Error("Cycle detected");
    (function(n) {
      nr !== 0 && lc === 0 && n.l !== Jd && (n.l = Jd, dc = { S: n, v: n.v, i: n.i, o: dc });
    })(this), this.v = e, this.i++, uc++, nr++;
    try {
      for (var t = this.t; t !== void 0; t = t.x) t.t.N();
    } finally {
      hl();
    }
  }
} });
function vs(e, t) {
  return new Lt(e, t);
}
function h0(e) {
  for (var t = e.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
  return !1;
}
function p0(e) {
  for (var t = e.s; t !== void 0; t = t.n) {
    var n = t.S.n;
    if (n !== void 0 && (t.r = n), t.S.n = t, t.i = -1, t.n === void 0) {
      e.s = t;
      break;
    }
  }
}
function m0(e) {
  for (var t = e.s, n = void 0; t !== void 0; ) {
    var r = t.p;
    t.i === -1 ? (t.S.U(t), r !== void 0 && (r.n = t.n), t.n !== void 0 && (t.n.p = r)) : n = t, t.S.n = t.r, t.r !== void 0 && (t.r = void 0), t = r;
  }
  e.s = n;
}
function go(e, t) {
  Lt.call(this, void 0, t), this.x = e, this.s = void 0, this.g = uc - 1, this.f = 4;
}
go.prototype = new Lt();
go.prototype.h = function() {
  if (this.f &= -3, 1 & this.f) return !1;
  if ((36 & this.f) == 32 || (this.f &= -5, this.g === uc)) return !0;
  if (this.g = uc, this.f |= 1, this.i > 0 && !h0(this))
    return this.f &= -2, !0;
  var e = Ge;
  try {
    p0(this), Ge = this;
    var t = this.x();
    (16 & this.f || this.v !== t || this.i === 0) && (this.v = t, this.f &= -17, this.i++);
  } catch (n) {
    this.v = n, this.f |= 16, this.i++;
  }
  return Ge = e, m0(this), this.f &= -2, !0;
};
go.prototype.S = function(e) {
  if (this.t === void 0) {
    this.f |= 36;
    for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
  }
  Lt.prototype.S.call(this, e);
};
go.prototype.U = function(e) {
  if (this.t !== void 0 && (Lt.prototype.U.call(this, e), this.t === void 0)) {
    this.f &= -33;
    for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
  }
};
go.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (var e = this.t; e !== void 0; e = e.x) e.t.N();
  }
};
Object.defineProperty(go.prototype, "value", { get: function() {
  if (1 & this.f) throw new Error("Cycle detected");
  var e = f0(this);
  if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
  return this.v;
} });
function Vm(e, t) {
  return new go(e, t);
}
function g0(e) {
  var t = e.m;
  if (e.m = void 0, typeof t == "function") {
    nr++;
    var n = Ge;
    Ge = void 0;
    try {
      t();
    } catch (r) {
      throw e.f &= -2, e.f |= 8, rh(e), r;
    } finally {
      Ge = n, hl();
    }
  }
}
function rh(e) {
  for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
  e.x = void 0, e.s = void 0, g0(e);
}
function m5(e) {
  if (Ge !== this) throw new Error("Out-of-order effect");
  m0(this), Ge = e, this.f &= -2, 8 & this.f && rh(this), hl();
}
function bs(e, t) {
  this.x = e, this.m = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = t == null ? void 0 : t.name, oi && oi.push(this);
}
bs.prototype.c = function() {
  var e = this.S();
  try {
    if (8 & this.f || this.x === void 0) return;
    var t = this.x();
    typeof t == "function" && (this.m = t);
  } finally {
    e();
  }
};
bs.prototype.S = function() {
  if (1 & this.f) throw new Error("Cycle detected");
  this.f |= 1, this.f &= -9, g0(this), p0(this), nr++;
  var e = Ge;
  return Ge = this, m5.bind(this, e);
};
bs.prototype.N = function() {
  2 & this.f || (this.f |= 2, this.u = si, si = this);
};
bs.prototype.d = function() {
  this.f |= 8, 1 & this.f || rh(this);
};
bs.prototype.dispose = function() {
  this.d();
};
function un(e, t) {
  var n = new bs(e, t);
  try {
    n.c();
  } catch (o) {
    throw n.d(), o;
  }
  var r = n.d.bind(n);
  return r[Symbol.dispose] = r, r;
}
var g5 = Object.create, oh = Object.defineProperty, v5 = Object.defineProperties, b5 = Object.getOwnPropertyDescriptor, y5 = Object.getOwnPropertyDescriptors, zm = Object.getOwnPropertySymbols, x5 = Object.prototype.hasOwnProperty, w5 = Object.prototype.propertyIsEnumerable, C5 = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), ys = (e) => {
  throw TypeError(e);
}, eu = (e, t, n) => t in e ? oh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, S5 = (e, t) => {
  for (var n in t || (t = {}))
    x5.call(t, n) && eu(e, n, t[n]);
  if (zm)
    for (var n of zm(t))
      w5.call(t, n) && eu(e, n, t[n]);
  return e;
}, _5 = (e, t) => v5(e, y5(t)), Bm = (e, t) => oh(e, "name", { value: t, configurable: !0 }), k5 = (e) => {
  var t;
  return [, , , g5((t = void 0) != null ? t : null)];
}, v0 = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Vs = (e) => e !== void 0 && typeof e != "function" ? ys("Function expected") : e, E5 = (e, t, n, r, o) => ({ kind: v0[e], name: t, metadata: r, addInitializer: (s) => n._ ? ys("Already initialized") : o.push(Vs(s || null)) }), b0 = (e, t) => eu(t, C5("metadata"), e[3]), zr = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], i = s && s.length; o < i; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, xs = (e, t, n, r, o, s) => {
  var i, a, c, l, u, d = t & 7, h = !!(t & 8), p = !!(t & 16), y = d > 3 ? e.length + 1 : d ? h ? 1 : 2 : 0, C = v0[d + 5], x = d > 3 && (e[y - 1] = []), w = e[y] || (e[y] = []), v = d && (!p && !h && (o = o.prototype), d < 5 && (d > 3 || !p) && b5(d < 4 ? o : { get [n]() {
    return an(this, s);
  }, set [n](S) {
    return xr(this, s, S);
  } }, n));
  d ? p && d < 4 && Bm(s, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : Bm(o, n);
  for (var g = r.length - 1; g >= 0; g--)
    l = E5(d, n, c = {}, e[3], w), d && (l.static = h, l.private = p, u = l.access = { has: p ? (S) => P5(o, S) : (S) => n in S }, d ^ 3 && (u.get = p ? (S) => (d ^ 1 ? an : M5)(S, o, d ^ 4 ? s : v.get) : (S) => S[n]), d > 2 && (u.set = p ? (S, b) => xr(S, o, b, d ^ 4 ? s : v.set) : (S, b) => S[n] = b)), a = (0, r[g])(d ? d < 4 ? p ? s : v[C] : d > 4 ? void 0 : { get: v.get, set: v.set } : o, l), c._ = 1, d ^ 4 || a === void 0 ? Vs(a) && (d > 4 ? x.unshift(a) : d ? p ? s = a : v[C] = a : o = a) : typeof a != "object" || a === null ? ys("Object expected") : (Vs(i = a.get) && (v.get = i), Vs(i = a.set) && (v.set = i), Vs(i = a.init) && x.unshift(i));
  return d || b0(e, o), v && oh(o, n, v), p ? d ^ 4 ? s : v : o;
}, sh = (e, t, n) => t.has(e) || ys("Cannot " + n), P5 = (e, t) => Object(t) !== t ? ys('Cannot use the "in" operator on this value') : e.has(t), an = (e, t, n) => (sh(e, t, "read from private field"), n ? n.call(e) : t.get(e)), zs = (e, t, n) => t.has(e) ? ys("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), xr = (e, t, n, r) => (sh(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), M5 = (e, t, n) => (sh(e, t, "access private method"), n);
function tu(e, t) {
  if (t) {
    let n;
    return Vm(() => {
      const r = e();
      return r && n && t(n, r) ? n : (n = r, r);
    });
  }
  return Vm(e);
}
function Mn(e, t) {
  if (Object.is(e, t))
    return !0;
  if (e === null || t === null) return !1;
  if (typeof e == "function" && typeof t == "function")
    return e === t;
  if (e instanceof Set && t instanceof Set) {
    if (e.size !== t.size)
      return !1;
    for (const n of e)
      if (!t.has(n))
        return !1;
    return !0;
  }
  if (Array.isArray(e))
    return !Array.isArray(t) || e.length !== t.length ? !1 : !e.some(
      (r, o) => !Mn(r, t[o])
    );
  if (typeof e == "object" && typeof t == "object") {
    const n = Object.keys(e), r = Object.keys(t);
    return n.length !== r.length ? !1 : !n.some(
      (s) => !Mn(e[s], t[s])
    );
  }
  return !1;
}
function Ne({ get: e }, t) {
  return {
    init(n) {
      return vs(n);
    },
    get() {
      return e.call(this).value;
    },
    set(n) {
      const r = e.call(this);
      r.peek() !== n && (r.value = n);
    }
  };
}
function tt(e, t) {
  const n = /* @__PURE__ */ new WeakMap();
  return function() {
    let r = n.get(this);
    return r || (r = tu(e.bind(this)), n.set(this, r)), r.value;
  };
}
function td(e = !0) {
  return function(t, n) {
    n.addInitializer(function() {
      const r = n.kind === "field" ? this : n.static ? this : Object.getPrototypeOf(this), o = Object.getOwnPropertyDescriptor(r, n.name);
      o && Object.defineProperty(r, n.name, _5(S5({}, o), { enumerable: e }));
    });
  };
}
function Ki(...e) {
  const t = e.map((n) => un(n));
  return () => t.forEach((n) => n());
}
var y0, x0, w0, C0, S0, _0, $t, ih, nd, nu, ru, Ot, ah, rd, k0, ou, ch, od, su, iu;
_0 = [Ne], S0 = [Ne], C0 = [Ne], w0 = [td()], x0 = [td()], y0 = [td()];
var vo = class {
  constructor(e, t = Object.is) {
    this.defaultValue = e, this.equals = t, zr($t, 5, this), zs(this, Ot), zs(this, ih, zr($t, 8, this)), zr($t, 11, this), zs(this, ah, zr($t, 12, this)), zr($t, 15, this), zs(this, ch, zr($t, 16, this)), zr($t, 19, this), this.reset = this.reset.bind(this), this.reset();
  }
  get current() {
    return an(this, Ot, su);
  }
  get initial() {
    return an(this, Ot, nu);
  }
  get previous() {
    return an(this, Ot, k0);
  }
  /** Set the current value */
  set current(e) {
    const t = De(() => an(this, Ot, su));
    e && t && this.equals(t, e) || Xe(() => {
      an(this, Ot, nu) || xr(this, Ot, e, ru), xr(this, Ot, t, ou), xr(this, Ot, e, iu);
    });
  }
  /** Reset the state to the initial value */
  reset(e = this.defaultValue) {
    Xe(() => {
      xr(this, Ot, void 0, ou), xr(this, Ot, e, ru), xr(this, Ot, e, iu);
    });
  }
};
$t = k5();
ih = /* @__PURE__ */ new WeakMap();
Ot = /* @__PURE__ */ new WeakSet();
ah = /* @__PURE__ */ new WeakMap();
ch = /* @__PURE__ */ new WeakMap();
nd = xs($t, 20, "#initial", _0, Ot, ih), nu = nd.get, ru = nd.set;
rd = xs($t, 20, "#previous", S0, Ot, ah), k0 = rd.get, ou = rd.set;
od = xs($t, 20, "#current", C0, Ot, ch), su = od.get, iu = od.set;
xs($t, 2, "current", w0, vo);
xs($t, 2, "initial", x0, vo);
xs($t, 2, "previous", y0, vo);
b0($t, vo);
function sd(e) {
  return De(() => {
    const t = {};
    for (const n in e)
      t[n] = e[n];
    return t;
  });
}
var Hr, O5 = class {
  constructor() {
    zs(this, Hr, /* @__PURE__ */ new WeakMap());
  }
  get(e, t) {
    var n;
    return e ? (n = an(this, Hr).get(e)) == null ? void 0 : n.get(t) : void 0;
  }
  set(e, t, n) {
    var r;
    if (e)
      return an(this, Hr).has(e) || an(this, Hr).set(e, /* @__PURE__ */ new Map()), (r = an(this, Hr).get(e)) == null ? void 0 : r.set(t, n);
  }
  clear(e) {
    var t;
    return e ? (t = an(this, Hr).get(e)) == null ? void 0 : t.clear() : void 0;
  }
};
Hr = /* @__PURE__ */ new WeakMap();
var R5 = Object.create, E0 = Object.defineProperty, D5 = Object.getOwnPropertyDescriptor, Hm = Object.getOwnPropertySymbols, N5 = Object.prototype.hasOwnProperty, I5 = Object.prototype.propertyIsEnumerable, P0 = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), pl = (e) => {
  throw TypeError(e);
}, Gm = Math.pow, au = (e, t, n) => t in e ? E0(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, A5 = (e, t) => {
  for (var n in t || (t = {}))
    N5.call(t, n) && au(e, n, t[n]);
  if (Hm)
    for (var n of Hm(t))
      I5.call(t, n) && au(e, n, t[n]);
  return e;
}, T5 = (e) => {
  var t;
  return [, , , R5((t = e == null ? void 0 : e[P0("metadata")]) != null ? t : null)];
}, M0 = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], O0 = (e) => e !== void 0 && typeof e != "function" ? pl("Function expected") : e, j5 = (e, t, n, r, o) => ({ kind: M0[e], name: t, metadata: r, addInitializer: (s) => n._ ? pl("Already initialized") : o.push(O0(s || null)) }), $5 = (e, t) => au(t, P0("metadata"), e[3]), F5 = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], i = s && s.length; o < i; o++) s[o].call(n);
  return r;
}, R0 = (e, t, n, r, o, s) => {
  for (var i, a, c, l, u = t & 7, d = !1, h = !1, p = 2, y = M0[u + 5], C = e[p] || (e[p] = []), x = (o = o.prototype, D5(o, n)), w = r.length - 1; w >= 0; w--)
    c = j5(u, n, a = {}, e[3], C), c.static = d, c.private = h, l = c.access = { has: (v) => n in v }, l.get = (v) => v[n], i = (0, r[w])(x[y], c), a._ = 1, O0(i) && (x[y] = i);
  return x && E0(o, n, x), o;
}, D0 = (e, t, n) => t.has(e) || pl("Cannot " + n), W5 = (e, t, n) => (D0(e, t, "read from private field"), t.get(e)), L5 = (e, t, n) => t.has(e) ? pl("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), V5 = (e, t, n, r) => (D0(e, t, "write to private field"), t.set(e, n), n), cn = class cu {
  /**
   * @param {number} Coordinate of the point on the horizontal axis
   * @param {number} Coordinate of the point on the vertical axis
   */
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  /**
   * Returns the delta between this point and another point.
   *
   * @param {Point} a - A point
   * @param {Point} b - Another point
   */
  static delta(t, n) {
    return new cu(t.x - n.x, t.y - n.y);
  }
  /**
   * Returns the distance (hypotenuse) between this point and another point.
   *
   * @param {Point} a - A point
   * @param {Point} b - Another point
   */
  static distance(t, n) {
    return Math.hypot(t.x - n.x, t.y - n.y);
  }
  /**
   * Returns true if both points are equal.
   *
   * @param {Point} a - A point
   * @param {Point} b - Another point
   */
  static equals(t, n) {
    return t.x === n.x && t.y === n.y;
  }
  static from({ x: t, y: n }) {
    return new cu(t, n);
  }
}, $n = class Gr {
  constructor(t, n, r, o) {
    this.left = t, this.top = n, this.width = r, this.height = o, this.scale = {
      x: 1,
      y: 1
    };
  }
  get inverseScale() {
    return {
      x: 1 / this.scale.x,
      y: 1 / this.scale.y
    };
  }
  translate(t, n) {
    const { top: r, left: o, width: s, height: i, scale: a } = this, c = new Gr(o + t, r + n, s, i);
    return c.scale = A5({}, a), c;
  }
  get boundingRectangle() {
    const { width: t, height: n, left: r, top: o, right: s, bottom: i } = this;
    return { width: t, height: n, left: r, top: o, right: s, bottom: i };
  }
  get center() {
    const { left: t, top: n, right: r, bottom: o } = this;
    return new cn((t + r) / 2, (n + o) / 2);
  }
  get area() {
    const { width: t, height: n } = this;
    return t * n;
  }
  equals(t) {
    if (!(t instanceof Gr))
      return !1;
    const { left: n, top: r, width: o, height: s } = this;
    return n === t.left && r === t.top && o === t.width && s === t.height;
  }
  containsPoint(t) {
    const { top: n, left: r, bottom: o, right: s } = this;
    return n <= t.y && t.y <= o && r <= t.x && t.x <= s;
  }
  intersectionArea(t) {
    return t instanceof Gr ? z5(this, t) : 0;
  }
  intersectionRatio(t) {
    const { area: n } = this, r = this.intersectionArea(t);
    return r / (t.area + n - r);
  }
  get bottom() {
    const { top: t, height: n } = this;
    return t + n;
  }
  get right() {
    const { left: t, width: n } = this;
    return t + n;
  }
  get aspectRatio() {
    const { width: t, height: n } = this;
    return t / n;
  }
  get corners() {
    return [
      { x: this.left, y: this.top },
      { x: this.right, y: this.top },
      { x: this.left, y: this.bottom },
      { x: this.right, y: this.bottom }
    ];
  }
  static from({ top: t, left: n, width: r, height: o }) {
    return new Gr(n, t, r, o);
  }
  static delta(t, n, r = { x: "center", y: "center" }) {
    const o = (s, i) => {
      const a = r[i], c = i === "x" ? s.left : s.top, l = i === "x" ? s.width : s.height;
      return a == "start" ? c : a == "end" ? c + l : c + l / 2;
    };
    return cn.delta(
      { x: o(t, "x"), y: o(t, "y") },
      { x: o(n, "x"), y: o(n, "y") }
    );
  }
  static intersectionRatio(t, n) {
    return Gr.from(t).intersectionRatio(Gr.from(n));
  }
};
function z5(e, t) {
  const n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), o = Math.min(t.left + t.width, e.left + e.width), s = Math.min(t.top + t.height, e.top + e.height), i = o - r, a = s - n;
  return r < o && n < s ? i * a : 0;
}
var N0, I0, lu, Ba, qi, ml = class extends (lu = vo, I0 = [tt], N0 = [tt], lu) {
  constructor(t) {
    const n = cn.from(t);
    super(n, (r, o) => cn.equals(r, o)), F5(qi, 5, this), L5(this, Ba, 0), this.velocity = { x: 0, y: 0 };
  }
  get delta() {
    return cn.delta(this.current, this.initial);
  }
  get direction() {
    const { current: t, previous: n } = this;
    if (!n) return null;
    const r = {
      x: t.x - n.x,
      y: t.y - n.y
    };
    return !r.x && !r.y ? null : Math.abs(r.x) > Math.abs(r.y) ? r.x > 0 ? "right" : "left" : r.y > 0 ? "down" : "up";
  }
  get current() {
    return super.current;
  }
  set current(t) {
    const { current: n } = this, r = cn.from(t), o = {
      x: r.x - n.x,
      y: r.y - n.y
    }, s = Date.now(), i = s - W5(this, Ba), a = (c) => Math.round(c / i * 100);
    Xe(() => {
      V5(this, Ba, s), this.velocity = {
        x: a(o.x),
        y: a(o.y)
      }, super.current = r;
    });
  }
  reset(t = this.defaultValue) {
    super.reset(cn.from(t)), this.velocity = { x: 0, y: 0 };
  }
};
qi = T5(lu);
Ba = /* @__PURE__ */ new WeakMap();
R0(qi, 2, "delta", I0, ml);
R0(qi, 2, "direction", N0, ml);
$5(qi, ml);
function du({ x: e, y: t }, n) {
  const r = Math.abs(e), o = Math.abs(t);
  return typeof n == "number" ? Math.sqrt(Gm(r, 2) + Gm(o, 2)) > n : "x" in n && "y" in n ? r > n.x && o > n.y : "x" in n ? r > n.x : "y" in n ? o > n.y : !1;
}
var A0 = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(A0 || {}), T0 = Object.values(A0), B5 = Object.create, lh = Object.defineProperty, H5 = Object.defineProperties, G5 = Object.getOwnPropertyDescriptor, Y5 = Object.getOwnPropertyDescriptors, fc = Object.getOwnPropertySymbols, j0 = Object.prototype.hasOwnProperty, $0 = Object.prototype.propertyIsEnumerable, F0 = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), ws = (e) => {
  throw TypeError(e);
}, uu = (e, t, n) => t in e ? lh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, dh = (e, t) => {
  for (var n in t || (t = {}))
    j0.call(t, n) && uu(e, n, t[n]);
  if (fc)
    for (var n of fc(t))
      $0.call(t, n) && uu(e, n, t[n]);
  return e;
}, uh = (e, t) => H5(e, Y5(t)), Ym = (e, t) => lh(e, "name", { value: t, configurable: !0 }), W0 = (e, t) => {
  var n = {};
  for (var r in e)
    j0.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && fc)
    for (var r of fc(e))
      t.indexOf(r) < 0 && $0.call(e, r) && (n[r] = e[r]);
  return n;
}, Cs = (e) => {
  var t;
  return [, , , B5((t = e == null ? void 0 : e[F0("metadata")]) != null ? t : null)];
}, L0 = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Bs = (e) => e !== void 0 && typeof e != "function" ? ws("Function expected") : e, U5 = (e, t, n, r, o) => ({ kind: L0[e], name: t, metadata: r, addInitializer: (s) => n._ ? ws("Already initialized") : o.push(Bs(s || null)) }), bo = (e, t) => uu(t, F0("metadata"), e[3]), ke = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], i = s && s.length; o < i; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, Ie = (e, t, n, r, o, s) => {
  var i, a, c, l, u, d = t & 7, h = !!(t & 8), p = !!(t & 16), y = d > 3 ? e.length + 1 : d ? h ? 1 : 2 : 0, C = L0[d + 5], x = d > 3 && (e[y - 1] = []), w = e[y] || (e[y] = []), v = d && (!p && !h && (o = o.prototype), d < 5 && (d > 3 || !p) && G5(d < 4 ? o : { get [n]() {
    return et(this, s);
  }, set [n](S) {
    return Zt(this, s, S);
  } }, n));
  d ? p && d < 4 && Ym(s, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : Ym(o, n);
  for (var g = r.length - 1; g >= 0; g--)
    l = U5(d, n, c = {}, e[3], w), d && (l.static = h, l.private = p, u = l.access = { has: p ? (S) => K5(o, S) : (S) => n in S }, d ^ 3 && (u.get = p ? (S) => (d ^ 1 ? et : V0)(S, o, d ^ 4 ? s : v.get) : (S) => S[n]), d > 2 && (u.set = p ? (S, b) => Zt(S, o, b, d ^ 4 ? s : v.set) : (S, b) => S[n] = b)), a = (0, r[g])(d ? d < 4 ? p ? s : v[C] : d > 4 ? void 0 : { get: v.get, set: v.set } : o, l), c._ = 1, d ^ 4 || a === void 0 ? Bs(a) && (d > 4 ? x.unshift(a) : d ? p ? s = a : v[C] = a : o = a) : typeof a != "object" || a === null ? ws("Object expected") : (Bs(i = a.get) && (v.get = i), Bs(i = a.set) && (v.set = i), Bs(i = a.init) && x.unshift(i));
  return d || bo(e, o), v && lh(o, n, v), p ? d ^ 4 ? s : v : o;
}, fh = (e, t, n) => t.has(e) || ws("Cannot " + n), K5 = (e, t) => Object(t) !== t ? ws('Cannot use the "in" operator on this value') : e.has(t), et = (e, t, n) => (fh(e, t, "read from private field"), n ? n.call(e) : t.get(e)), je = (e, t, n) => t.has(e) ? ws("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Zt = (e, t, n, r) => (fh(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), V0 = (e, t, n) => (fh(e, t, "access private method"), n);
function z0(e, t) {
  return {
    plugin: e,
    options: t
  };
}
function Xi(e) {
  return (t) => z0(e, t);
}
function Ci(e) {
  return typeof e == "function" ? {
    plugin: e,
    options: void 0
  } : e;
}
var B0, Si, hh, Ha;
B0 = [Ne];
var At = class {
  /**
   * Creates a new plugin instance.
   *
   * @param manager - The drag and drop manager that owns this plugin
   * @param options - Optional configuration for the plugin
   */
  constructor(e, t) {
    this.manager = e, this.options = t, je(this, hh, ke(Si, 8, this, !1)), ke(Si, 11, this), je(this, Ha, /* @__PURE__ */ new Set());
  }
  /**
   * Enables a disabled plugin instance.
   *
   * @remarks
   * This method triggers effects when called.
   */
  enable() {
    this.disabled = !1;
  }
  /**
   * Disables an enabled plugin instance.
   *
   * @remarks
   * This method triggers effects when called.
   */
  disable() {
    this.disabled = !0;
  }
  /**
   * Checks if the plugin instance is disabled.
   *
   * @returns true if the plugin is disabled
   * @remarks
   * This method does not trigger effects when accessed.
   */
  isDisabled() {
    return De(() => this.disabled);
  }
  /**
   * Configures a plugin instance with new options.
   *
   * @param options - The new options to apply
   */
  configure(e) {
    this.options = e;
  }
  /**
   * Registers an effect that will be cleaned up when the plugin is destroyed.
   *
   * @param callback - The effect callback to register
   * @returns A function to dispose of the effect
   */
  registerEffect(e) {
    const t = un(e.bind(this));
    return et(this, Ha).add(t), t;
  }
  /**
   * Destroys a plugin instance and cleans up its resources.
   *
   * @remarks
   * This method:
   * - Calls all registered cleanup functions
   * - Should be overridden by subclasses to clean up additional resources
   */
  destroy() {
    et(this, Ha).forEach((e) => e());
  }
  /**
   * Configures a plugin constructor with options.
   *
   * @param options - The options to configure the constructor with
   * @returns The configured plugin constructor
   *
   * @remarks
   * This method is used to configure the options that the
   * plugin constructor will use to create plugin instances.
   */
  static configure(e) {
    return z0(this, e);
  }
};
Si = Cs(null);
hh = /* @__PURE__ */ new WeakMap();
Ha = /* @__PURE__ */ new WeakMap();
Ie(Si, 4, "disabled", B0, At, hh);
bo(Si, At);
var Zi = class extends At {
}, Ga, id = class {
  /**
   * Creates a new plugin registry.
   *
   * @param manager - The drag and drop manager that owns this registry
   */
  constructor(e) {
    this.manager = e, this.instances = /* @__PURE__ */ new Map(), je(this, Ga, []);
  }
  /**
   * Gets all registered plugin instances.
   *
   * @returns An array of all active plugin instances
   */
  get values() {
    return Array.from(this.instances.values());
  }
  /**
   * Sets the list of plugins to be used by the registry.
   *
   * @param entries - Array of plugin constructors or descriptors
   * @remarks
   * This method:
   * - Filters out duplicate plugins
   * - Unregisters plugins that are no longer in use
   * - Registers new plugins with their options
   */
  set values(e) {
    const t = e.map(Ci).reduce((r, o) => {
      const s = r.find(({ plugin: i }) => i === o.plugin);
      return s ? (s.options = o.options, r) : [...r, o];
    }, []), n = t.map(({ plugin: r }) => r);
    for (const r of et(this, Ga))
      if (!n.includes(r)) {
        if (r.prototype instanceof Zi)
          continue;
        this.unregister(r);
      }
    for (const { plugin: r, options: o } of t)
      this.register(r, o);
    Zt(this, Ga, n);
  }
  /**
   * Gets a plugin instance by its constructor.
   *
   * @param plugin - The plugin constructor to look up
   * @returns The plugin instance or undefined if not found
   */
  get(e) {
    return this.instances.get(e);
  }
  /**
   * Registers a new plugin instance.
   *
   * @param plugin - The plugin constructor to register
   * @param options - Optional configuration for the plugin
   * @returns The registered plugin instance
   * @remarks
   * If the plugin is already registered, its options will be updated
   * and the existing instance will be returned.
   */
  register(e, t) {
    const n = this.instances.get(e);
    if (n)
      return n.options !== t && (n.options = t), n;
    const r = new e(this.manager, t);
    return this.instances.set(e, r), r;
  }
  /**
   * Unregisters a plugin instance.
   *
   * @param plugin - The plugin constructor to unregister
   * @remarks
   * This method:
   * - Destroys the plugin instance
   * - Removes it from the registry
   */
  unregister(e) {
    const t = this.instances.get(e);
    t && (t.destroy(), this.instances.delete(e));
  }
  /**
   * Destroys all registered plugin instances.
   *
   * @remarks
   * This method:
   * - Calls destroy() on all plugin instances
   * - Clears the registry
   */
  destroy() {
    for (const e of this.instances.values())
      e.destroy();
    this.instances.clear();
  }
};
Ga = /* @__PURE__ */ new WeakMap();
function q5(e, t) {
  return e.priority === t.priority ? e.type === t.type ? t.value - e.value : t.type - e.type : t.priority - e.priority;
}
var _a = [], $o, Fo, X5 = class extends At {
  /**
   * Creates a new CollisionObserver instance.
   *
   * @param manager - The drag drop manager instance
   */
  constructor(e) {
    super(e), je(this, $o), je(this, Fo), this.computeCollisions = this.computeCollisions.bind(this), Zt(this, Fo, vs(_a)), this.destroy = Ki(
      () => {
        const t = this.computeCollisions(), n = De(
          () => this.manager.dragOperation.position.current
        );
        if (t !== _a) {
          const r = et(this, $o);
          if (Zt(this, $o, n), r && n.x == r.x && n.y == r.y)
            return;
        } else
          Zt(this, $o, void 0);
        et(this, Fo).value = t;
      },
      () => {
        const { dragOperation: t } = this.manager;
        t.status.initialized && this.forceUpdate();
      }
    );
  }
  /**
   * Forces an immediate update of collision detection.
   *
   * @param immediate - If true, updates collisions immediately. If false, resets previous coordinates.
   */
  forceUpdate(e = !0) {
    De(() => {
      e ? et(this, Fo).value = this.computeCollisions() : Zt(this, $o, void 0);
    });
  }
  /**
   * Computes collisions between draggable and droppable elements.
   *
   * @param entries - Optional array of droppable elements to check. If not provided, uses all registered droppables.
   * @param collisionDetector - Optional custom collision detector function
   * @returns Array of detected collisions, sorted by priority
   */
  computeCollisions(e, t) {
    const { registry: n, dragOperation: r } = this.manager, { source: o, shape: s, status: i } = r;
    if (!i.initialized || !s)
      return _a;
    const a = [], c = [];
    for (const l of e ?? n.droppables) {
      if (l.disabled || o && !l.accepts(o))
        continue;
      const u = t ?? l.collisionDetector;
      if (!u)
        continue;
      c.push(l), l.shape;
      const d = De(
        () => u({
          droppable: l,
          dragOperation: r
        })
      );
      d && (l.collisionPriority != null && (d.priority = l.collisionPriority), a.push(d));
    }
    return c.length === 0 ? _a : (a.sort(q5), a);
  }
  /**
   * Gets the current collisions signal value.
   */
  get collisions() {
    return et(this, Fo).value;
  }
};
$o = /* @__PURE__ */ new WeakMap();
Fo = /* @__PURE__ */ new WeakMap();
var H0, G0, Y0, ph, U0, vn, mh, Ho, gh, vh;
Y0 = [Ne], G0 = [Ne], H0 = [Ne];
var ar = class Yr {
  /**
   * Creates a new instance of the `Entity` class.
   *
   * @param input - An object containing the initial properties of the entity.
   * @param manager - The manager that controls the drag and drop operations.
   */
  constructor(t, n) {
    je(this, mh, ke(vn, 8, this)), ke(vn, 11, this), je(this, Ho), je(this, gh, ke(vn, 12, this)), ke(vn, 15, this), je(this, vh, ke(vn, 16, this)), ke(vn, 19, this);
    const { effects: r, id: o, data: s = {}, disabled: i = !1, register: a = !0 } = t;
    let c = o;
    Zt(this, Ho, vs(o)), this.manager = n, this.data = s, this.disabled = i, this.effects = () => {
      var l;
      return [
        () => {
          const { id: u, manager: d } = this;
          if (u !== c)
            return c = u, d == null || d.registry.register(this), () => d == null ? void 0 : d.registry.unregister(this);
        },
        ...(l = r == null ? void 0 : r()) != null ? l : []
      ];
    }, this.register = this.register.bind(this), this.unregister = this.unregister.bind(this), this.destroy = this.destroy.bind(this), n && a && queueMicrotask(this.register);
  }
  get id() {
    var t, n;
    const r = et(this, Ho).value;
    return (n = (t = Yr.pendingIdChanges) == null ? void 0 : t.get(this)) != null ? n : r;
  }
  set id(t) {
    var n, r;
    const o = (r = (n = Yr.pendingIdChanges) == null ? void 0 : n.get(this)) != null ? r : et(this, Ho).peek();
    t !== o && (Yr.pendingIdChanges || (Yr.pendingIdChanges = /* @__PURE__ */ new Map(), queueMicrotask(() => {
      var s;
      return V0(s = Yr, ph, U0).call(s);
    })), Yr.pendingIdChanges.set(this, t));
  }
  /**
   * A method that registers the entity with the manager.
   * @returns CleanupFunction | void
   */
  register() {
    var t;
    return (t = this.manager) == null ? void 0 : t.registry.register(this);
  }
  /**
   * A method that unregisters the entity from the manager.
   * @returns void
   */
  unregister() {
    var t;
    (t = this.manager) == null || t.registry.unregister(this);
  }
  /**
   * A method that cleans up the entity when it is no longer needed.
   * @returns void
   */
  destroy() {
    var t;
    (t = this.manager) == null || t.registry.unregister(this);
  }
};
vn = Cs(null);
ph = /* @__PURE__ */ new WeakSet();
U0 = function() {
  const e = ar.pendingIdChanges;
  ar.pendingIdChanges = null, e && Xe(() => {
    for (const [t, n] of e)
      et(t, Ho).value = n;
  });
};
mh = /* @__PURE__ */ new WeakMap();
Ho = /* @__PURE__ */ new WeakMap();
gh = /* @__PURE__ */ new WeakMap();
vh = /* @__PURE__ */ new WeakMap();
Ie(vn, 4, "manager", Y0, ar, mh);
Ie(vn, 4, "data", G0, ar, gh);
Ie(vn, 4, "disabled", H0, ar, vh);
je(ar, ph);
bo(vn, ar);
ar.pendingIdChanges = null;
var gl = ar, Um = class {
  constructor() {
    this.map = vs(/* @__PURE__ */ new Map()), this.cleanupFunctions = /* @__PURE__ */ new WeakMap(), this.register = (e, t) => {
      const n = this.map.peek(), r = n.get(e), o = () => this.unregister(e, t);
      if (r === t) return o;
      if (r && r.id === e) {
        const a = this.cleanupFunctions.get(r);
        a == null || a(), this.cleanupFunctions.delete(r);
      }
      const s = new Map(n);
      for (const [a, c] of n)
        if (c === t && a !== e) {
          s.delete(a);
          break;
        }
      s.set(e, t), this.map.value = s;
      const i = Ki(...t.effects());
      return this.cleanupFunctions.set(t, i), o;
    }, this.unregister = (e, t) => {
      const n = this.map.peek();
      if (n.get(e) !== t)
        return;
      const r = this.cleanupFunctions.get(t);
      r == null || r(), this.cleanupFunctions.delete(t);
      const o = new Map(n);
      o.delete(e), this.map.value = o;
    };
  }
  /**
   * Iterator for the EntityRegistry class.
   * @returns An iterator for the values in the map.
   */
  [Symbol.iterator]() {
    return this.map.peek().values();
  }
  get value() {
    return this.map.value.values();
  }
  /**
   * Checks if a entity with the given identifier exists in the registry.
   * @param identifier - The unique identifier of the entity.
   * @returns True if the entity exists, false otherwise.
   */
  has(e) {
    return this.map.value.has(e);
  }
  /**
   * Retrieves a entity from the registry using its identifier.
   * @param identifier - The unique identifier of the entity.
   * @returns The entity if it exists, undefined otherwise.
   */
  get(e) {
    return this.map.value.get(e);
  }
  /**
   * Destroys all entries in the registry and clears the registry.
   */
  destroy() {
    for (const e of this) {
      const t = this.cleanupFunctions.get(e);
      t == null || t(), e.destroy();
    }
    this.map.value = /* @__PURE__ */ new Map();
  }
}, K0, q0, X0, Z0, Q0, J0, fu, Ft, bh, yh, xh, Fn = class extends (fu = gl, J0 = [Ne], Q0 = [Ne], Z0 = [Ne], X0 = [tt], q0 = [tt], K0 = [tt], fu) {
  constructor(t, n) {
    var r = t, { modifiers: o, type: s, sensors: i, plugins: a, effects: c } = r, l = W0(r, ["modifiers", "type", "sensors", "plugins", "effects"]);
    super(
      uh(dh({}, l), {
        effects: () => {
          var u;
          return [
            ...(u = c == null ? void 0 : c()) != null ? u : [],
            () => {
              const { manager: d, plugins: h } = this;
              if (!(!d || !h))
                for (const p of h) {
                  const { plugin: y } = Ci(p);
                  d.registry.plugins.register(y);
                }
            }
          ];
        }
      }),
      n
    ), ke(Ft, 5, this), je(this, bh, ke(Ft, 8, this)), ke(Ft, 11, this), je(this, yh, ke(Ft, 12, this)), ke(Ft, 15, this), je(this, xh, ke(Ft, 16, this, this.isDragSource ? "dragging" : "idle")), ke(Ft, 19, this), this.type = s, this.sensors = i, this.modifiers = o, this.alignment = l.alignment, this.plugins = a;
  }
  /**
   * Look up per-entity options for a given plugin constructor.
   */
  pluginConfig(t) {
    if (this.plugins)
      for (const n of this.plugins) {
        const r = Ci(n);
        if (r.plugin === t) return r.options;
      }
  }
  get isDropping() {
    return this.status === "dropping" && this.isDragSource;
  }
  get isDragging() {
    return this.status === "dragging" && this.isDragSource;
  }
  get isDragSource() {
    var t, n;
    return ((n = (t = this.manager) == null ? void 0 : t.dragOperation.source) == null ? void 0 : n.id) === this.id;
  }
};
Ft = Cs(fu);
bh = /* @__PURE__ */ new WeakMap();
yh = /* @__PURE__ */ new WeakMap();
xh = /* @__PURE__ */ new WeakMap();
Ie(Ft, 4, "type", J0, Fn, bh);
Ie(Ft, 4, "modifiers", Q0, Fn, yh);
Ie(Ft, 4, "status", Z0, Fn, xh);
Ie(Ft, 2, "isDropping", X0, Fn);
Ie(Ft, 2, "isDragging", q0, Fn);
Ie(Ft, 2, "isDragSource", K0, Fn);
bo(Ft, Fn);
var ew, tw, nw, rw, ow, sw, hu, ut, wh, Ch, Sh, _h, kh, Wn = class extends (hu = gl, sw = [Ne], ow = [Ne], rw = [Ne], nw = [Ne], tw = [Ne], ew = [tt], hu) {
  constructor(t, n) {
    var r = t, { accept: o, collisionDetector: s, collisionPriority: i, type: a } = r, c = W0(r, ["accept", "collisionDetector", "collisionPriority", "type"]);
    super(c, n), ke(ut, 5, this), je(this, wh, ke(ut, 8, this)), ke(ut, 11, this), je(this, Ch, ke(ut, 12, this)), ke(ut, 15, this), je(this, Sh, ke(ut, 16, this)), ke(ut, 19, this), je(this, _h, ke(ut, 20, this)), ke(ut, 23, this), je(this, kh, ke(ut, 24, this)), ke(ut, 27, this), this.accept = o, this.collisionDetector = s, this.collisionPriority = i, this.type = a;
  }
  /**
   * Checks whether or not the droppable accepts a given draggable.
   *
   * @param draggable - The draggable to check
   * @returns true if the draggable can be dropped here
   */
  accepts(t) {
    const { accept: n } = this;
    return n ? typeof n == "function" ? n(t) : t.type ? Array.isArray(n) ? n.includes(t.type) : t.type === n : !1 : !0;
  }
  get isDropTarget() {
    var t, n;
    return ((n = (t = this.manager) == null ? void 0 : t.dragOperation.target) == null ? void 0 : n.id) === this.id;
  }
};
ut = Cs(hu);
wh = /* @__PURE__ */ new WeakMap();
Ch = /* @__PURE__ */ new WeakMap();
Sh = /* @__PURE__ */ new WeakMap();
_h = /* @__PURE__ */ new WeakMap();
kh = /* @__PURE__ */ new WeakMap();
Ie(ut, 4, "accept", sw, Wn, wh);
Ie(ut, 4, "type", ow, Wn, Ch);
Ie(ut, 4, "collisionDetector", rw, Wn, Sh);
Ie(ut, 4, "collisionPriority", nw, Wn, _h);
Ie(ut, 4, "shape", tw, Wn, kh);
Ie(ut, 2, "isDropTarget", ew, Wn);
bo(ut, Wn);
var Z5 = class {
  constructor() {
    this.registry = /* @__PURE__ */ new Map();
  }
  /**
   * Adds an event listener for the specified event type.
   *
   * @param name - The name of the event to listen for
   * @param handler - The function to call when the event occurs
   * @returns A function to remove the event listener
   */
  addEventListener(e, t) {
    const { registry: n } = this, r = new Set(n.get(e));
    return r.add(t), n.set(e, r), () => this.removeEventListener(e, t);
  }
  /**
   * Removes an event listener for the specified event type.
   *
   * @param name - The name of the event
   * @param handler - The function to remove
   */
  removeEventListener(e, t) {
    const { registry: n } = this, r = new Set(n.get(e));
    r.delete(t), n.set(e, r);
  }
  /**
   * Dispatches an event to all registered listeners.
   *
   * @param name - The name of the event to dispatch
   * @param args - Arguments to pass to the event handlers
   */
  dispatch(e, ...t) {
    const { registry: n } = this, r = n.get(e);
    if (r)
      for (const o of r)
        o(...t);
  }
}, Q5 = class extends Z5 {
  /**
   * Creates a new drag and drop monitor.
   *
   * @param manager - The drag and drop manager to monitor
   */
  constructor(e) {
    super(), this.manager = e;
  }
  /**
   * Dispatches a drag and drop event.
   *
   * @param type - The type of event to dispatch
   * @param event - The event data to dispatch
   */
  dispatch(e, t) {
    const n = [t, this.manager];
    super.dispatch(e, ...n);
  }
};
function Ya(e, t = !0) {
  let n = !1;
  return uh(dh({}, e), {
    cancelable: t,
    get defaultPrevented() {
      return n;
    },
    preventDefault() {
      t && (n = !0);
    }
  });
}
var J5 = class extends Zi {
  constructor(e) {
    super(e);
    const t = (r, o) => r.map(({ id: s }) => s).join("") === o.map(({ id: s }) => s).join("");
    let n = [];
    this.destroy = Ki(
      () => {
        const { dragOperation: r, collisionObserver: o } = e;
        r.status.initializing && (n = [], o.enable());
      },
      () => {
        const { collisionObserver: r, monitor: o } = e, { collisions: s } = r;
        if (r.isDisabled() || gl.pendingIdChanges)
          return;
        const i = Ya({
          collisions: s
        });
        if (o.dispatch("collision", i), i.defaultPrevented || t(s, n))
          return;
        n = s;
        const [a] = s;
        De(() => {
          var c;
          (a == null ? void 0 : a.id) !== ((c = e.dragOperation.target) == null ? void 0 : c.id) && (r.disable(), e.actions.setDropTarget(a == null ? void 0 : a.id).then(() => {
            r.enable();
          }));
        });
      }
    );
  }
}, vl = /* @__PURE__ */ ((e) => (e[e.Lowest = 0] = "Lowest", e[e.Low = 1] = "Low", e[e.Normal = 2] = "Normal", e[e.High = 3] = "High", e[e.Highest = 4] = "Highest", e))(vl || {}), bl = /* @__PURE__ */ ((e) => (e[e.Collision = 0] = "Collision", e[e.ShapeIntersection = 1] = "ShapeIntersection", e[e.PointerIntersection = 2] = "PointerIntersection", e))(bl || {}), iw, aw, cw, lw, dw, uw, fw, dn, Eh;
fw = [Ne], uw = [tt], dw = [tt], lw = [tt], cw = [tt], aw = [tt], iw = [tt];
var fr = class {
  constructor() {
    ke(dn, 5, this), je(this, Eh, ke(
      dn,
      8,
      this,
      "idle"
      /* Idle */
    )), ke(dn, 11, this);
  }
  get current() {
    return this.value;
  }
  get idle() {
    return this.value === "idle";
  }
  get initializing() {
    return this.value === "initializing";
  }
  get initialized() {
    const { value: e } = this;
    return e !== "idle" && e !== "initialization-pending";
  }
  get dragging() {
    return this.value === "dragging";
  }
  get dropped() {
    return this.value === "dropped";
  }
  /**
   * Sets the current status value.
   *
   * @param value - The new status value
   */
  set(e) {
    this.value = e;
  }
};
dn = Cs(null);
Eh = /* @__PURE__ */ new WeakMap();
Ie(dn, 4, "value", fw, fr, Eh);
Ie(dn, 2, "current", uw, fr);
Ie(dn, 2, "idle", dw, fr);
Ie(dn, 2, "initializing", lw, fr);
Ie(dn, 2, "initialized", cw, fr);
Ie(dn, 2, "dragging", aw, fr);
Ie(dn, 2, "dropped", iw, fr);
bo(dn, fr);
var eT = class {
  /**
   * Creates a new instance of drag actions.
   *
   * @param manager - The drag and drop manager instance
   */
  constructor(e) {
    this.manager = e;
  }
  /**
   * Sets the source of the drag operation.
   *
   * @param source - The draggable entity or its unique identifier
   */
  setDragSource(e) {
    const { dragOperation: t } = this.manager;
    t.sourceIdentifier = typeof e == "string" || typeof e == "number" ? e : e.id;
  }
  /**
   * Sets the target of the drop operation.
   *
   * @param identifier - The unique identifier of the droppable entity or null/undefined
   * @returns A promise that resolves to true if the drop was prevented
   */
  setDropTarget(e) {
    return De(() => {
      const { dragOperation: t } = this.manager, n = e ?? null;
      if (t.targetIdentifier === n)
        return Promise.resolve(!1);
      t.targetIdentifier = n;
      const r = Ya({
        operation: t.snapshot()
      });
      return t.status.dragging && this.manager.monitor.dispatch("dragover", r), this.manager.renderer.rendering.then(() => r.defaultPrevented);
    });
  }
  /**
   * Starts a new drag operation.
   *
   * @param args - Configuration for the drag operation
   * @param args.event - The event that initiated the drag
   * @param args.source - The source draggable entity or its identifier
   * @param args.coordinates - The initial coordinates of the drag
   * @returns true if the drag operation started successfully
   * @throws {Error} If there is no drag source or another operation is active
   */
  start(e) {
    return De(() => {
      const { dragOperation: t } = this.manager;
      if (e.source != null && this.setDragSource(e.source), !t.source)
        throw new Error("Cannot start a drag operation without a drag source");
      if (!t.status.idle)
        throw new Error(
          "Cannot start a drag operation while another is active"
        );
      const r = new AbortController(), { event: o, coordinates: s } = e;
      Xe(() => {
        t.status.set(
          "initialization-pending"
          /* InitializationPending */
        ), t.shape = null, t.canceled = !1, t.activatorEvent = o ?? null, t.position.reset(s);
      });
      const i = Ya({
        operation: t.snapshot()
      });
      return this.manager.monitor.dispatch("beforedragstart", i), i.defaultPrevented ? (t.reset(), r.abort(), r) : (t.status.set(
        "initializing"
        /* Initializing */
      ), t.controller = r, this.manager.renderer.rendering.then(() => {
        if (r.signal.aborted) return;
        const { status: a } = t;
        a.current === "initializing" && Xe(() => {
          t.status.set(
            "dragging"
            /* Dragging */
          ), this.manager.monitor.dispatch("dragstart", {
            nativeEvent: o,
            operation: t.snapshot(),
            cancelable: !1
          });
        });
      }), r);
    });
  }
  /**
   * Moves the dragged entity to a new position.
   *
   * @param args - Configuration for the move operation
   * @param args.by - Relative coordinates to move by
   * @param args.to - Absolute coordinates to move to
   * @param args.event - The event that triggered the move
   * @param args.cancelable - Whether the move can be canceled
   * @param args.propagate - Whether to dispatch dragmove events
   */
  move(e) {
    return De(() => {
      var t, n;
      const { dragOperation: r } = this.manager, { status: o, controller: s } = r;
      if (!o.dragging || !s || s.signal.aborted)
        return;
      const i = Ya(
        {
          nativeEvent: e.event,
          operation: r.snapshot(),
          by: e.by,
          to: e.to
        },
        (t = e.cancelable) != null ? t : !0
      );
      ((n = e.propagate) == null || n) && this.manager.monitor.dispatch("dragmove", i), queueMicrotask(() => {
        var a, c, l, u, d;
        if (i.defaultPrevented)
          return;
        const h = (d = e.to) != null ? d : {
          x: r.position.current.x + ((c = (a = e.by) == null ? void 0 : a.x) != null ? c : 0),
          y: r.position.current.y + ((u = (l = e.by) == null ? void 0 : l.y) != null ? u : 0)
        };
        r.position.current = h;
      });
    });
  }
  /**
   * Stops the current drag operation.
   *
   * @param args - Configuration for stopping the operation
   * @param args.event - The event that triggered the stop
   * @param args.canceled - Whether the operation was canceled
   * @remarks
   * This method:
   * - Dispatches a dragend event
   * - Allows suspension of the operation
   * - Handles cleanup of the operation state
   */
  stop(e = {}) {
    return De(() => {
      var t, n;
      const { dragOperation: r } = this.manager, { controller: o } = r;
      if (!o || o.signal.aborted) return;
      let s;
      const i = () => {
        const c = {
          resume: () => {
          },
          abort: () => {
          }
        };
        return s = new Promise((l, u) => {
          c.resume = l, c.abort = u;
        }), c;
      };
      o.abort();
      const a = () => {
        this.manager.renderer.rendering.then(() => {
          r.status.set(
            "dropped"
            /* Dropped */
          );
          const c = De(
            () => {
              var u;
              return ((u = r.source) == null ? void 0 : u.status) === "dropping";
            }
          ), l = () => {
            r.controller === o && (r.controller = void 0), r.reset();
          };
          if (c) {
            const { source: u } = r, d = un(() => {
              (u == null ? void 0 : u.status) === "idle" && (d(), l());
            });
          } else
            this.manager.renderer.rendering.then(l);
        });
      };
      r.canceled = (t = e.canceled) != null ? t : !1, this.manager.monitor.dispatch("dragend", {
        nativeEvent: e.event,
        operation: r.snapshot(),
        canceled: (n = e.canceled) != null ? n : !1,
        suspend: i
      }), s ? s.then(a).catch(() => r.reset()) : a();
    });
  }
}, es = class extends At {
  /**
   * Creates a new sensor instance.
   *
   * @param manager - The drag drop manager instance
   * @param options - Optional sensor configuration
   */
  constructor(e, t) {
    super(e, t), this.manager = e, this.options = t;
  }
}, tT = class extends AbortController {
  constructor(e, t) {
    super(), this.constraints = e, this.onActivate = t, this.activated = !1;
    for (const n of e ?? [])
      n.controller = this;
  }
  onEvent(e) {
    var t;
    if (!this.activated)
      if ((t = this.constraints) != null && t.length)
        for (const n of this.constraints)
          n.onEvent(e);
      else
        this.activate(e);
  }
  activate(e) {
    this.activated || (this.activated = !0, this.onActivate(e));
  }
  abort(e) {
    this.activated = !1, super.abort(e);
  }
}, Ua, hw = class {
  constructor(e) {
    this.options = e, je(this, Ua);
  }
  set controller(e) {
    Zt(this, Ua, e), e.signal.addEventListener("abort", () => this.abort());
  }
  /**
   * Called when the activation is triggered.
   */
  activate(e) {
    var t;
    (t = et(this, Ua)) == null || t.activate(e);
  }
};
Ua = /* @__PURE__ */ new WeakMap();
var Km = class extends At {
  /**
   * Creates a new modifier instance.
   *
   * @param manager - The drag and drop manager that owns this modifier
   * @param options - Optional configuration for the modifier
   */
  constructor(e, t) {
    super(e, t), this.manager = e, this.options = t;
  }
  /**
   * Applies the modifier to the current drag operation.
   *
   * @param operation - The current state of the drag operation
   * @returns The transformed coordinates
   *
   * @remarks
   * Override this method to implement custom transformation logic.
   * The default implementation returns the original transform unchanged.
   */
  apply(e) {
    return e.transform;
  }
}, nT = class {
  /**
   * Creates a new registry instance.
   *
   * @param manager - The drag and drop manager that owns this registry
   */
  constructor(e) {
    this.draggables = new Um(), this.droppables = new Um(), this.plugins = new id(e), this.sensors = new id(e), this.modifiers = new id(e);
  }
  register(e, t) {
    if (e instanceof Fn)
      return this.draggables.register(e.id, e);
    if (e instanceof Wn)
      return this.droppables.register(e.id, e);
    if (e.prototype instanceof Km)
      return this.modifiers.register(e, t);
    if (e.prototype instanceof es)
      return this.sensors.register(e, t);
    if (e.prototype instanceof At)
      return this.plugins.register(e, t);
    throw new Error("Invalid instance type");
  }
  unregister(e) {
    if (e instanceof gl)
      return e instanceof Fn ? this.draggables.unregister(e.id, e) : e instanceof Wn ? this.droppables.unregister(e.id, e) : () => {
      };
    if (e.prototype instanceof Km)
      return this.modifiers.unregister(e);
    if (e.prototype instanceof es)
      return this.sensors.unregister(e);
    if (e.prototype instanceof At)
      return this.plugins.unregister(e);
    throw new Error("Invalid instance type");
  }
  /**
   * Destroys all registered entities and cleans up resources.
   *
   * @remarks
   * This method:
   * - Destroys all draggable and droppable entities
   * - Destroys all plugins, sensors, and modifiers
   * - Cleans up any associated resources
   */
  destroy() {
    this.draggables.destroy(), this.droppables.destroy(), this.plugins.destroy(), this.sensors.destroy(), this.modifiers.destroy();
  }
}, pw, mw, gw, vw, bw, yw, xw, ww, Cw, Hs, Ka, Wo, qe, Ph, Mh, Oh, Rh, Dh, Gs;
Cw = [tt], ww = [Ne], xw = [Ne], yw = [Ne], bw = [Ne], vw = [Ne], gw = [tt], mw = [tt], pw = [tt];
var Cn = class {
  /**
   * Creates a new drag operation instance.
   *
   * @param manager - The drag and drop manager that owns this operation
   */
  constructor(e) {
    ke(qe, 5, this), je(this, Hs), je(this, Ka), je(this, Wo, new vo(
      void 0,
      (t, n) => t && n ? t.equals(n) : t === n
    )), this.status = new fr(), je(this, Ph, ke(qe, 8, this, !1)), ke(qe, 11, this), je(this, Mh, ke(qe, 12, this, null)), ke(qe, 15, this), je(this, Oh, ke(qe, 16, this, null)), ke(qe, 19, this), je(this, Rh, ke(qe, 20, this, null)), ke(qe, 23, this), je(this, Dh, ke(qe, 24, this, [])), ke(qe, 27, this), this.position = new ml({ x: 0, y: 0 }), je(this, Gs, { x: 0, y: 0 }), Zt(this, Hs, e);
  }
  get shape() {
    const { current: e, initial: t, previous: n } = et(this, Wo);
    return !e || !t ? null : { current: e, initial: t, previous: n };
  }
  /**
   * Sets the shape of the dragged entity.
   *
   * @param value - The new shape or null to reset
   */
  set shape(e) {
    e ? et(this, Wo).current = e : et(this, Wo).reset();
  }
  get source() {
    var e;
    const t = this.sourceIdentifier;
    if (t == null) return null;
    const n = et(this, Hs).registry.draggables.get(t);
    return n && Zt(this, Ka, n), (e = n ?? et(this, Ka)) != null ? e : null;
  }
  get target() {
    var e;
    const t = this.targetIdentifier;
    return t != null && (e = et(this, Hs).registry.droppables.get(t)) != null ? e : null;
  }
  get transform() {
    const { x: e, y: t } = this.position.delta;
    let n = { x: e, y: t };
    for (const r of this.modifiers)
      n = r.apply(uh(dh({}, this.snapshot()), {
        transform: n
      }));
    return Zt(this, Gs, n), n;
  }
  /**
   * Creates a snapshot of the current drag operation state.
   *
   * @returns An immutable snapshot of the current operation state
   */
  snapshot() {
    return De(() => ({
      source: this.source,
      target: this.target,
      activatorEvent: this.activatorEvent,
      transform: et(this, Gs),
      shape: this.shape ? sd(this.shape) : null,
      position: sd(this.position),
      status: sd(this.status),
      canceled: this.canceled
    }));
  }
  /**
   * Resets the drag operation to its initial state.
   *
   * @remarks
   * This method:
   * - Sets status to idle
   * - Clears source and target identifiers
   * - Resets shape history
   * - Resets position and transform
   * - Clears modifiers
   */
  reset() {
    Xe(() => {
      this.status.set(
        "idle"
        /* Idle */
      ), this.sourceIdentifier = null, this.targetIdentifier = null, et(this, Wo).reset(), this.position.reset({ x: 0, y: 0 }), Zt(this, Gs, { x: 0, y: 0 }), this.modifiers = [];
    });
  }
};
qe = Cs(null);
Hs = /* @__PURE__ */ new WeakMap();
Ka = /* @__PURE__ */ new WeakMap();
Wo = /* @__PURE__ */ new WeakMap();
Ph = /* @__PURE__ */ new WeakMap();
Mh = /* @__PURE__ */ new WeakMap();
Oh = /* @__PURE__ */ new WeakMap();
Rh = /* @__PURE__ */ new WeakMap();
Dh = /* @__PURE__ */ new WeakMap();
Gs = /* @__PURE__ */ new WeakMap();
Ie(qe, 2, "shape", Cw, Cn);
Ie(qe, 4, "canceled", ww, Cn, Ph);
Ie(qe, 4, "activatorEvent", xw, Cn, Mh);
Ie(qe, 4, "sourceIdentifier", yw, Cn, Oh);
Ie(qe, 4, "targetIdentifier", bw, Cn, Rh);
Ie(qe, 4, "modifiers", vw, Cn, Dh);
Ie(qe, 2, "source", gw, Cn);
Ie(qe, 2, "target", mw, Cn);
Ie(qe, 2, "transform", pw, Cn);
bo(qe, Cn);
var rT = {
  get rendering() {
    return Promise.resolve();
  }
};
function xn(e, t) {
  return typeof e == "function" ? e(t) : e ?? t;
}
var oT = class {
  /**
   * Creates a new drag and drop manager instance.
   *
   * @param config - Optional configuration for plugins, sensors, modifiers, and renderer
   */
  constructor(t) {
    this.destroy = () => {
      this.dragOperation.status.idle || this.actions.stop({ canceled: !0 }), this.dragOperation.modifiers.forEach((h) => h.destroy()), this.registry.destroy(), this.collisionObserver.destroy();
    };
    var n;
    const r = t ?? {}, o = xn(r.plugins, []), s = xn(r.sensors, []), i = xn(r.modifiers, []), a = (n = r.renderer) != null ? n : rT, c = new Q5(this), l = new nT(this);
    this.registry = l, this.monitor = c, this.renderer = a, this.actions = new eT(this), this.dragOperation = new Cn(this), this.collisionObserver = new X5(this), this.plugins = [J5, ...o], this.modifiers = i, this.sensors = s;
    const { destroy: u } = this, d = Ki(() => {
      var h, p, y;
      const C = De(() => this.dragOperation.modifiers), x = this.modifiers;
      for (const w of C)
        x.includes(w) || w.destroy();
      this.dragOperation.modifiers = (y = (p = (h = this.dragOperation.source) == null ? void 0 : h.modifiers) == null ? void 0 : p.map((w) => {
        const { plugin: v, options: g } = Ci(w);
        return new v(this, g);
      })) != null ? y : x;
    });
    this.destroy = () => {
      d(), u();
    };
  }
  /**
   * Gets the list of active plugins.
   *
   * @returns Array of active plugin instances
   */
  get plugins() {
    return this.registry.plugins.values;
  }
  /**
   * Sets the list of plugins to be used by the manager.
   *
   * @param plugins - Array of plugin constructors or instances
   */
  set plugins(t) {
    this.registry.plugins.values = t;
  }
  /**
   * Gets the list of active modifiers.
   *
   * @returns Array of active modifier instances
   */
  get modifiers() {
    return this.registry.modifiers.values;
  }
  /**
   * Sets the list of modifiers to be used by the manager.
   *
   * @param modifiers - Array of modifier constructors or instances
   */
  set modifiers(t) {
    this.registry.modifiers.values = t;
  }
  /**
   * Gets the list of active sensors.
   *
   * @returns Array of active sensor instances
   */
  get sensors() {
    return this.registry.sensors.values;
  }
  /**
   * Sets the list of sensors to be used by the manager.
   *
   * @param sensors - Array of sensor constructors or instances
   */
  set sensors(t) {
    this.registry.sensors.values = t;
  }
}, Sw = (e) => {
  throw TypeError(e);
}, Nh = (e, t, n) => t.has(e) || Sw("Cannot " + n), _e = (e, t, n) => (Nh(e, t, "read from private field"), t.get(e)), Bt = (e, t, n) => t.has(e) ? Sw("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), qt = (e, t, n, r) => (Nh(e, t, "write to private field"), t.set(e, n), n), _w = (e, t, n) => (Nh(e, t, "access private method"), n);
function yl(e) {
  return e ? e instanceof KeyframeEffect ? !0 : "getKeyframes" in e && typeof e.getKeyframes == "function" : !1;
}
function kw(e, t) {
  const n = e.getAnimations();
  let r = null;
  for (const o of n) {
    if (o.playState !== "running") continue;
    const { effect: s } = o, a = (yl(s) ? s.getKeyframes() : []).filter(t);
    a.length > 0 && (r = [a[a.length - 1], o]);
  }
  return r;
}
function xl(e) {
  const { width: t, height: n, top: r, left: o, bottom: s, right: i } = e.getBoundingClientRect();
  return { width: t, height: n, top: r, left: o, bottom: s, right: i };
}
function Ih(e) {
  const t = Object.prototype.toString.call(e);
  return t === "[object Window]" || // In Electron context the Window object serializes to [object global]
  t === "[object global]";
}
function Qi(e) {
  return "nodeType" in e;
}
function en(e) {
  var t, n, r;
  return e ? Ih(e) ? e : Qi(e) ? "defaultView" in e ? (t = e.defaultView) != null ? t : window : (r = (n = e.ownerDocument) == null ? void 0 : n.defaultView) != null ? r : window : window : window;
}
function Ah(e) {
  const { Document: t } = en(e);
  return e instanceof t || "nodeType" in e && e.nodeType === Node.DOCUMENT_NODE;
}
function Dr(e) {
  return !e || Ih(e) ? !1 : e instanceof en(e).HTMLElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("html");
}
function Ew(e) {
  return e instanceof en(e).SVGElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("svg");
}
function Ss(e) {
  return e ? Ih(e) ? e.document : Qi(e) ? Ah(e) ? e : Dr(e) || Ew(e) ? e.ownerDocument : document : document : document;
}
function sT(e) {
  var t, n, r, o;
  const { documentElement: s } = Ss(e), i = en(e).visualViewport, a = (t = i == null ? void 0 : i.width) != null ? t : s.clientWidth, c = (n = i == null ? void 0 : i.height) != null ? n : s.clientHeight, l = (r = i == null ? void 0 : i.offsetTop) != null ? r : 0, u = (o = i == null ? void 0 : i.offsetLeft) != null ? o : 0;
  return {
    top: l,
    left: u,
    right: u + a,
    bottom: l + c,
    width: a,
    height: c
  };
}
function iT(e, t) {
  if (aT(e) && e.open === !1)
    return !1;
  const { overflow: n, overflowX: r, overflowY: o } = getComputedStyle(e);
  return n === "visible" && r === "visible" && o === "visible";
}
function aT(e) {
  return e.tagName === "DETAILS";
}
function _i(e, t = e.getBoundingClientRect(), n = 0) {
  var r, o, s, i, a;
  let c = t;
  const { ownerDocument: l } = e, u = (r = l.defaultView) != null ? r : window;
  let d = e.parentElement;
  for (; d && d !== l.documentElement; ) {
    if (!iT(d)) {
      const g = d.getBoundingClientRect(), S = n * (g.bottom - g.top), b = n * (g.right - g.left), _ = n * (g.bottom - g.top), k = n * (g.right - g.left);
      c = {
        top: Math.max(c.top, g.top - S),
        right: Math.min(c.right, g.right + b),
        bottom: Math.min(c.bottom, g.bottom + _),
        left: Math.max(c.left, g.left - k),
        width: 0,
        // Will be calculated next
        height: 0
        // Will be calculated next
      }, c.width = c.right - c.left, c.height = c.bottom - c.top;
    }
    d = d.parentElement;
  }
  const h = u.visualViewport, p = (o = h == null ? void 0 : h.offsetTop) != null ? o : 0, y = (s = h == null ? void 0 : h.offsetLeft) != null ? s : 0, C = (i = h == null ? void 0 : h.width) != null ? i : u.innerWidth, x = (a = h == null ? void 0 : h.height) != null ? a : u.innerHeight, w = n * x, v = n * C;
  return c = {
    top: Math.max(c.top, p - w),
    right: Math.min(
      c.right,
      y + C + v
    ),
    bottom: Math.min(
      c.bottom,
      p + x + w
    ),
    left: Math.max(c.left, y - v),
    width: 0,
    // Will be calculated next
    height: 0
    // Will be calculated next
  }, c.width = c.right - c.left, c.height = c.bottom - c.top, c.width < 0 && (c.width = 0), c.height < 0 && (c.height = 0), c;
}
function ts(e) {
  return {
    x: e.clientX,
    y: e.clientY
  };
}
var Pw = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function pu(e = document, t = /* @__PURE__ */ new Set()) {
  if (t.has(e)) return [];
  t.add(e);
  const n = [e];
  for (const r of Array.from(
    e.querySelectorAll("iframe, frame")
  ))
    try {
      const o = r.contentDocument;
      o && !t.has(o) && n.push(...pu(o, t));
    } catch {
    }
  try {
    const r = e.defaultView;
    if (r && r !== window.top) {
      const o = r.parent;
      o && o.document && o.document !== e && n.push(...pu(o.document, t));
    }
  } catch {
  }
  return n;
}
function Th() {
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function Mw() {
  var e, t;
  const n = Th() ? window.visualViewport : null;
  return {
    x: (e = n == null ? void 0 : n.offsetLeft) != null ? e : 0,
    y: (t = n == null ? void 0 : n.offsetTop) != null ? t : 0
  };
}
function jh(e) {
  return !e || !Qi(e) ? !1 : e instanceof en(e).ShadowRoot;
}
function hc(e) {
  if (e && Qi(e)) {
    let t = e.getRootNode();
    if (jh(t))
      return t;
    if (t instanceof Document)
      return t;
  }
  return Ss(e);
}
function $h(e) {
  return e.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function cT(e) {
  const t = "input, textarea, select, canvas, [contenteditable]", n = e.cloneNode(!0), r = Array.from(e.querySelectorAll(t));
  return Array.from(n.querySelectorAll(t)).forEach((s, i) => {
    const a = r[i];
    if (qm(s) && qm(a) && (s.type !== "file" && (s.value = a.value), s.type === "radio" && s.name && (s.name = `Cloned__${s.name}`)), Xm(s) && Xm(a) && a.width > 0 && a.height > 0) {
      const c = s.getContext("2d");
      c == null || c.drawImage(a, 0, 0);
    }
  }), n;
}
function qm(e) {
  return "value" in e;
}
function Xm(e) {
  return e.tagName === "CANVAS";
}
function Ow(e, { x: t, y: n }) {
  const r = e.elementFromPoint(t, n);
  if (lT(r)) {
    const { contentDocument: o } = r;
    if (o) {
      const { left: s, top: i } = r.getBoundingClientRect();
      return Ow(o, {
        x: t - s,
        y: n - i
      });
    }
  }
  return r;
}
function lT(e) {
  return (e == null ? void 0 : e.tagName) === "IFRAME";
}
var mu = /* @__PURE__ */ new WeakMap();
function dT(e) {
  return e.closest(`
    input:not([disabled]),
    select:not([disabled]),
    textarea:not([disabled]),
    button:not([disabled]),
    a[href],
    [contenteditable]:not([contenteditable="false"])
  `);
}
var Rw = class {
  constructor() {
    this.entries = /* @__PURE__ */ new Set(), this.clear = () => {
      for (const e of this.entries) {
        const [t, { type: n, listener: r, options: o }] = e;
        t.removeEventListener(n, r, o);
      }
      this.entries.clear();
    };
  }
  bind(e, t) {
    const n = Array.isArray(e) ? e : [e], r = Array.isArray(t) ? t : [t], o = [];
    for (const i of n)
      for (const a of r) {
        const { type: c, listener: l, options: u } = a, d = [i, a];
        i.addEventListener(c, l, u), this.entries.add(d), o.push(d);
      }
    const s = this.entries;
    return function() {
      for (const a of o) {
        const [c, { type: l, listener: u, options: d }] = a;
        c.removeEventListener(l, u, d), s.delete(a);
      }
    };
  }
};
function ns(e) {
  const t = e == null ? void 0 : e.ownerDocument.defaultView;
  if (t && t.self !== t.parent)
    return t.frameElement;
}
function uT(e) {
  const t = /* @__PURE__ */ new Set();
  let n = ns(e);
  for (; n; )
    t.add(n), n = ns(n);
  return t;
}
function fT(e, t) {
  const n = setTimeout(e, t);
  return () => clearTimeout(n);
}
function Dw(e, t) {
  const n = () => performance.now();
  let r, o;
  return function(...s) {
    const i = this;
    o ? (r == null || r(), r = fT(
      () => {
        e.apply(i, s), o = n();
      },
      t - (n() - o)
    )) : (e.apply(i, s), o = n());
  };
}
function hT(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.top == t.top && e.left == t.left && e.right == t.right && e.bottom == t.bottom;
}
function pT(e, t = e.getBoundingClientRect()) {
  const { width: n, height: r } = _i(
    e,
    t
  );
  return n > 0 && r > 0;
}
var mT = Pw ? ResizeObserver : class {
  observe() {
  }
  unobserve() {
  }
  disconnect() {
  }
}, qa, gT = class extends mT {
  constructor(e) {
    super((t) => {
      if (!_e(this, qa)) {
        qt(this, qa, !0);
        return;
      }
      e(t, this);
    }), Bt(this, qa, !1);
  }
};
qa = /* @__PURE__ */ new WeakMap();
var Zm = Array.from({ length: 100 }, (e, t) => t / 100), Nw = 75, Ur, pc, br, Kr, Ys, St, ii, Us, mc, Iw, Aw, Tw = class {
  constructor(e, t, n = {
    debug: !1,
    skipInitial: !1
  }) {
    this.element = e, this.callback = t, Bt(this, mc), this.disconnect = () => {
      var s, i, a;
      qt(this, ii, !0), (s = _e(this, br)) == null || s.disconnect(), (i = _e(this, Kr)) == null || i.disconnect(), _e(this, Ys).disconnect(), (a = _e(this, St)) == null || a.remove();
    }, Bt(this, Ur, !0), Bt(this, pc), Bt(this, br), Bt(this, Kr), Bt(this, Ys), Bt(this, St), Bt(this, ii, !1), Bt(this, Us, Dw(() => {
      var s, i, a;
      const { element: c } = this;
      if ((s = _e(this, Kr)) == null || s.disconnect(), _e(this, ii) || !_e(this, Ur) || !c.isConnected)
        return;
      const l = (i = c.ownerDocument) != null ? i : document, { innerHeight: u, innerWidth: d } = (a = l.defaultView) != null ? a : window, h = c.getBoundingClientRect(), p = _i(c, h), { top: y, left: C, bottom: x, right: w } = p, v = -Math.floor(y), g = -Math.floor(C), S = -Math.floor(d - w), b = -Math.floor(u - x), _ = `${v}px ${S}px ${b}px ${g}px`;
      this.boundingClientRect = h, qt(this, Kr, new IntersectionObserver(
        (k) => {
          const [M] = k, { intersectionRect: O } = M;
          (M.intersectionRatio !== 1 ? M.intersectionRatio : $n.intersectionRatio(
            O,
            _i(c)
          )) !== 1 && _e(this, Us).call(this);
        },
        {
          threshold: Zm,
          rootMargin: _,
          root: l
        }
      )), _e(this, Kr).observe(c), _w(this, mc, Iw).call(this);
    }, Nw)), this.boundingClientRect = e.getBoundingClientRect(), qt(this, Ur, pT(e, this.boundingClientRect));
    let r = !0;
    this.callback = (s) => {
      r && (r = !1, n.skipInitial) || t(s);
    };
    const o = e.ownerDocument;
    n != null && n.debug && (qt(this, St, document.createElement("div")), _e(this, St).style.background = "rgba(0,0,0,0.15)", _e(this, St).style.position = "fixed", _e(this, St).style.pointerEvents = "none", o.body.appendChild(_e(this, St))), qt(this, Ys, new IntersectionObserver(
      (s) => {
        var i, a;
        const c = s[s.length - 1], { boundingClientRect: l, isIntersecting: u } = c, { width: d, height: h } = l, p = _e(this, Ur);
        qt(this, Ur, u), !(!d && !h) && (p && !u ? ((i = _e(this, Kr)) == null || i.disconnect(), this.callback(null), (a = _e(this, br)) == null || a.disconnect(), qt(this, br, void 0), _e(this, St) && (_e(this, St).style.visibility = "hidden")) : _e(this, Us).call(this), u && !_e(this, br) && (qt(this, br, new gT(_e(this, Us))), _e(this, br).observe(e)));
      },
      {
        threshold: Zm,
        root: o
      }
    )), _e(this, Ur) && !n.skipInitial && this.callback(this.boundingClientRect), _e(this, Ys).observe(e);
  }
};
Ur = /* @__PURE__ */ new WeakMap();
pc = /* @__PURE__ */ new WeakMap();
br = /* @__PURE__ */ new WeakMap();
Kr = /* @__PURE__ */ new WeakMap();
Ys = /* @__PURE__ */ new WeakMap();
St = /* @__PURE__ */ new WeakMap();
ii = /* @__PURE__ */ new WeakMap();
Us = /* @__PURE__ */ new WeakMap();
mc = /* @__PURE__ */ new WeakSet();
Iw = function() {
  _e(this, ii) || (_w(this, mc, Aw).call(this), !hT(this.boundingClientRect, _e(this, pc)) && (this.callback(this.boundingClientRect), qt(this, pc, this.boundingClientRect)));
};
Aw = function() {
  if (_e(this, St)) {
    const { top: e, left: t, width: n, height: r } = _i(
      this.element
    );
    _e(this, St).style.overflow = "hidden", _e(this, St).style.visibility = "visible", _e(this, St).style.top = `${Math.floor(e)}px`, _e(this, St).style.left = `${Math.floor(t)}px`, _e(this, St).style.width = `${Math.floor(n)}px`, _e(this, St).style.height = `${Math.floor(r)}px`;
  }
};
var ka = /* @__PURE__ */ new WeakMap(), Ea = /* @__PURE__ */ new WeakMap();
function vT(e, t) {
  let n = ka.get(e);
  return n || (n = { disconnect: new Tw(
    e,
    (o) => {
      const s = ka.get(e);
      s && s.callbacks.forEach((i) => i(o));
    },
    { skipInitial: !0 }
  ).disconnect, callbacks: /* @__PURE__ */ new Set() }), n.callbacks.add(t), ka.set(e, n), () => {
    n.callbacks.delete(t), n.callbacks.size === 0 && (ka.delete(e), n.disconnect());
  };
}
function bT(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const r of e) {
    const o = vT(r, t);
    n.add(o);
  }
  return () => n.forEach((r) => r());
}
function yT(e, t) {
  var n;
  const r = e.ownerDocument;
  if (!Ea.has(r)) {
    const i = new AbortController(), a = /* @__PURE__ */ new Set();
    document.addEventListener(
      "scroll",
      (c) => a.forEach((l) => l(c)),
      {
        capture: !0,
        passive: !0,
        signal: i.signal
      }
    ), Ea.set(r, { disconnect: () => i.abort(), listeners: a });
  }
  const { listeners: o, disconnect: s } = (n = Ea.get(r)) != null ? n : {};
  return !o || !s ? () => {
  } : (o.add(t), () => {
    o.delete(t), o.size === 0 && (s(), Ea.delete(r));
  });
}
var Ks, qs, Xa, gu, xT = class {
  constructor(e, t, n) {
    this.callback = t, Bt(this, Ks), Bt(this, qs, !1), Bt(this, Xa), Bt(this, gu, Dw((i) => {
      if (!_e(this, qs) && i.target && "contains" in i.target && typeof i.target.contains == "function") {
        for (const a of _e(this, Xa))
          if (i.target.contains(a)) {
            this.callback(_e(this, Ks).boundingClientRect);
            break;
          }
      }
    }, Nw));
    const r = uT(e), o = bT(r, t), s = yT(e, _e(this, gu));
    qt(this, Xa, r), qt(this, Ks, new Tw(e, t, n)), this.disconnect = () => {
      _e(this, qs) || (qt(this, qs, !0), o(), s(), _e(this, Ks).disconnect());
    };
  }
};
Ks = /* @__PURE__ */ new WeakMap();
qs = /* @__PURE__ */ new WeakMap();
Xa = /* @__PURE__ */ new WeakMap();
gu = /* @__PURE__ */ new WeakMap();
function vu(e) {
  return "showPopover" in e && "hidePopover" in e && typeof e.showPopover == "function" && typeof e.hidePopover == "function";
}
function Xo(e) {
  try {
    vu(e) && e.isConnected && e.hasAttribute("popover") && // This selector can throw an error in browsers that don't support it
    !e.matches(":popover-open") && e.showPopover();
  } catch {
  }
}
function Qm(e) {
  return !Pw || !e ? !1 : e === Ss(e).scrollingElement;
}
function jw(e) {
  var t, n;
  const r = en(e), o = Qm(e) ? sT(e) : xl(e), s = r.visualViewport, i = Qm(e) ? {
    height: (t = s == null ? void 0 : s.height) != null ? t : r.innerHeight,
    width: (n = s == null ? void 0 : s.width) != null ? n : r.innerWidth
  } : {
    height: e.clientHeight,
    width: e.clientWidth
  }, a = {
    current: {
      x: e.scrollLeft,
      y: e.scrollTop
    },
    max: {
      x: e.scrollWidth - i.width,
      y: e.scrollHeight - i.height
    }
  }, c = a.current.y <= 0, l = a.current.x <= 0, u = a.current.y >= a.max.y, d = a.current.x >= a.max.x;
  return {
    rect: o,
    position: a,
    isTop: c,
    isLeft: l,
    isBottom: u,
    isRight: d
  };
}
function wT(e, t) {
  const { isTop: n, isBottom: r, isLeft: o, isRight: s, position: i } = jw(e), { x: a, y: c } = t ?? { x: 0, y: 0 }, l = !n && i.current.y + c > 0, u = !r && i.current.y + c < i.max.y, d = !o && i.current.x + a > 0, h = !s && i.current.x + a < i.max.x;
  return {
    top: l,
    bottom: u,
    left: d,
    right: h,
    x: d || h,
    y: l || u
  };
}
var Fh = class {
  constructor(t) {
    this.scheduler = t, this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set(), this.flush = () => {
      const { tasks: n, resolvers: r } = this;
      this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set();
      for (const o of n)
        o();
      for (const o of r)
        o();
    };
  }
  schedule(t) {
    return this.tasks.add(t), this.pending || (this.pending = !0, this.scheduler(this.flush)), new Promise((n) => this.resolvers.add(n));
  }
}, gc = new Fh((e) => {
  typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), CT = new Fh((e) => setTimeout(e, 50)), vc = /* @__PURE__ */ new Map(), ST = vc.clear.bind(vc);
function Gn(e, t = !1) {
  if (!t) return Jm(e);
  let n = vc.get(e);
  return n || (n = Jm(e), vc.set(e, n), CT.schedule(ST), n);
}
function Jm(e) {
  return en(e).getComputedStyle(e);
}
function _T(e, t = Gn(e, !0)) {
  return t.position === "fixed" || t.position === "sticky";
}
function kT(e, t = Gn(e, !0)) {
  const n = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some((o) => {
    const s = t[o];
    return typeof s == "string" ? n.test(s) : !1;
  });
}
var ET = {
  excludeElement: !0,
  escapeShadowDOM: !0
};
function bu(e, t = ET) {
  const { limit: n, excludeElement: r, escapeShadowDOM: o } = t, s = /* @__PURE__ */ new Set();
  function i(a) {
    if (n != null && s.size >= n || !a)
      return s;
    if (Ah(a) && a.scrollingElement != null && !s.has(a.scrollingElement))
      return s.add(a.scrollingElement), s;
    if (o && jh(a))
      return i(a.host);
    if (!Dr(a))
      return Ew(a) ? i(a.parentElement) : s;
    if (s.has(a))
      return s;
    const c = Gn(a, !0);
    if (r && a === e || kT(a, c) && s.add(a), _T(a, c)) {
      const { scrollingElement: l } = a.ownerDocument;
      return l && s.add(l), s;
    }
    return i(a.parentNode);
  }
  return e ? i(e) : s;
}
function rs(e, t = window.frameElement) {
  const n = {
    x: 0,
    y: 0,
    scaleX: 1,
    scaleY: 1
  };
  if (!e) return n;
  let r = ns(e);
  for (; r; ) {
    if (r === t)
      return n;
    const o = xl(r), { x: s, y: i } = PT(r, o);
    n.x = n.x + o.left, n.y = n.y + o.top, n.scaleX = n.scaleX * s, n.scaleY = n.scaleY * i, r = ns(r);
  }
  return n;
}
function PT(e, t = xl(e)) {
  const n = Math.round(t.width), r = Math.round(t.height);
  if (Dr(e))
    return {
      x: n / e.offsetWidth,
      y: r / e.offsetHeight
    };
  const o = Gn(e, !0);
  return {
    x: (parseFloat(o.width) || n) / n,
    y: (parseFloat(o.height) || r) / r
  };
}
function MT(e) {
  if (!e || e === "none")
    return null;
  const t = e.split(" "), n = parseFloat(t[0]), r = parseFloat(t[1]);
  return isNaN(n) && isNaN(r) ? null : {
    x: isNaN(n) ? r : n,
    y: isNaN(r) ? n : r
  };
}
function ki(e) {
  if (!e || e === "none")
    return null;
  const [t, n, r = "0"] = e.split(" "), o = { x: parseFloat(t), y: parseFloat(n), z: parseInt(r, 10) };
  return isNaN(o.x) && isNaN(o.y) ? null : {
    x: isNaN(o.x) ? 0 : o.x,
    y: isNaN(o.y) ? 0 : o.y,
    z: isNaN(o.z) ? 0 : o.z
  };
}
function wl(e) {
  var t, n, r, o, s, i, a, c, l;
  const { scale: u, transform: d, translate: h } = e, p = MT(u), y = ki(h), C = OT(d);
  if (!C && !p && !y)
    return null;
  const x = {
    x: (t = p == null ? void 0 : p.x) != null ? t : 1,
    y: (n = p == null ? void 0 : p.y) != null ? n : 1
  }, w = {
    x: (r = y == null ? void 0 : y.x) != null ? r : 0,
    y: (o = y == null ? void 0 : y.y) != null ? o : 0
  }, v = {
    x: (s = C == null ? void 0 : C.x) != null ? s : 0,
    y: (i = C == null ? void 0 : C.y) != null ? i : 0,
    scaleX: (a = C == null ? void 0 : C.scaleX) != null ? a : 1,
    scaleY: (c = C == null ? void 0 : C.scaleY) != null ? c : 1
  };
  return {
    x: w.x + v.x,
    y: w.y + v.y,
    z: (l = y == null ? void 0 : y.z) != null ? l : 0,
    scaleX: x.x * v.scaleX,
    scaleY: x.y * v.scaleY
  };
}
function OT(e) {
  if (e.startsWith("matrix3d(")) {
    const t = e.slice(9, -1).split(/, /);
    return {
      x: +t[12],
      y: +t[13],
      scaleX: +t[0],
      scaleY: +t[5]
    };
  } else if (e.startsWith("matrix(")) {
    const t = e.slice(7, -1).split(/, /);
    return {
      x: +t[4],
      y: +t[5],
      scaleX: +t[0],
      scaleY: +t[3]
    };
  }
  return null;
}
var ln = /* @__PURE__ */ ((e) => (e[e.Idle = 0] = "Idle", e[e.Forward = 1] = "Forward", e[e.Reverse = -1] = "Reverse", e))(ln || {}), RT = {
  x: 0.2,
  y: 0.2
}, DT = {
  x: 10,
  y: 10
};
function NT(e, t, n, r = 25, o = RT, s = DT) {
  const { x: i, y: a } = t, { rect: c, isTop: l, isBottom: u, isLeft: d, isRight: h } = jw(e), p = rs(e), y = Gn(e, !0), C = wl(y), x = C !== null ? (C == null ? void 0 : C.scaleX) < 0 : !1, w = C !== null ? (C == null ? void 0 : C.scaleY) < 0 : !1, v = new $n(
    c.left * p.scaleX + p.x,
    c.top * p.scaleY + p.y,
    c.width * p.scaleX,
    c.height * p.scaleY
  ), g = {
    x: 0,
    y: 0
    /* Idle */
  }, S = {
    x: 0,
    y: 0
  }, b = {
    height: v.height * o.y,
    width: v.width * o.x
  };
  return b.height > 0 && (!l || w && !u) && a <= v.top + b.height && (n == null ? void 0 : n.y) !== 1 && i >= v.left - s.x && i <= v.right + s.x ? (g.y = w ? 1 : -1, S.y = r * Math.abs(
    (v.top + b.height - a) / b.height
  )) : b.height > 0 && (!u || w && !l) && a >= v.bottom - b.height && (n == null ? void 0 : n.y) !== -1 && i >= v.left - s.x && i <= v.right + s.x && (g.y = w ? -1 : 1, S.y = r * Math.abs(
    (v.bottom - b.height - a) / b.height
  )), b.width > 0 && (!h || x && !d) && i >= v.right - b.width && (n == null ? void 0 : n.x) !== -1 && a >= v.top - s.y && a <= v.bottom + s.y ? (g.x = x ? -1 : 1, S.x = r * Math.abs(
    (v.right - b.width - i) / b.width
  )) : b.width > 0 && (!d || x && !h) && i <= v.left + b.width && (n == null ? void 0 : n.x) !== 1 && a >= v.top - s.y && a <= v.bottom + s.y && (g.x = x ? 1 : -1, S.x = r * Math.abs(
    (v.left + b.width - i) / b.width
  )), {
    direction: g,
    speed: S
  };
}
function $w(e, { block: t = "nearest", inline: n = "nearest" } = {}) {
  if (!Dr(e))
    return;
  const r = bu(e), o = [];
  for (const s of r) {
    if (!Dr(s))
      continue;
    const { top: i, left: a } = IT(e, s);
    let c = i, l = a;
    for (const u of o)
      c -= u.scrollTop, l -= u.scrollLeft;
    if (t !== "none") {
      const u = c < s.scrollTop, d = c + e.offsetHeight > s.scrollTop + s.clientHeight;
      u !== d && (t === "center" ? s.scrollTop = c - s.clientHeight / 2 + e.offsetHeight / 2 : u ? s.scrollTop = c : s.scrollTop = c + e.offsetHeight - s.clientHeight);
    }
    if (n !== "none") {
      const u = l < s.scrollLeft, d = l + e.offsetWidth > s.scrollLeft + s.clientWidth;
      u !== d && (n === "center" ? s.scrollLeft = l - s.clientWidth / 2 + e.offsetWidth / 2 : u ? s.scrollLeft = l : s.scrollLeft = l + e.offsetWidth - s.clientWidth);
    }
    o.push(s);
  }
}
function eg(e) {
  let t = 0, n = 0, r = e;
  for (; r; ) {
    t += r.offsetTop, n += r.offsetLeft;
    const o = r.offsetParent;
    if (!Dr(o))
      break;
    t += o.clientTop, n += o.clientLeft, r = o;
  }
  return { top: t, left: n };
}
function IT(e, t) {
  const n = eg(e), r = eg(t);
  return {
    top: n.top - r.top - t.clientTop,
    left: n.left - r.left - t.clientLeft
  };
}
function AT(e, t, n) {
  const { scaleX: r, scaleY: o, x: s, y: i } = t, a = e.left + s + (1 - r) * parseFloat(n), c = e.top + i + (1 - o) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width * r : e.width, u = o ? e.height * o : e.height;
  return {
    width: l,
    height: u,
    top: c,
    right: a + l,
    bottom: c + u,
    left: a
  };
}
function TT(e, t, n) {
  const { scaleX: r, scaleY: o, x: s, y: i } = t, a = e.left - s - (1 - r) * parseFloat(n), c = e.top - i - (1 - o) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width / r : e.width, u = o ? e.height / o : e.height;
  return {
    width: l,
    height: u,
    top: c,
    right: a + l,
    bottom: c + u,
    left: a
  };
}
function Fw({ element: e, keyframes: t, options: n }) {
  return e.animate(t, n).finished;
}
function tg(e, t = Gn(e).translate, n = !0) {
  if (n) {
    const r = kw(
      e,
      (o) => "translate" in o
    );
    if (r) {
      const { translate: o = "" } = r[0];
      if (typeof o == "string") {
        const s = ki(o);
        if (s)
          return s;
      }
    }
  }
  if (t) {
    const r = ki(t);
    if (r)
      return r;
  }
  return { x: 0, y: 0, z: 0 };
}
var jT = new Fh((e) => setTimeout(e, 0)), ai = /* @__PURE__ */ new Map(), $T = ai.clear.bind(ai);
function FT(e) {
  const t = e.ownerDocument;
  let n = ai.get(t);
  if (n) return n;
  n = t.getAnimations(), ai.set(t, n), jT.schedule($T);
  const r = n.filter(
    (o) => yl(o.effect) && o.effect.target === e
  );
  return ai.set(e, r), n;
}
function WT(e, t) {
  const n = FT(e).filter((r) => {
    var o, s;
    if (yl(r.effect)) {
      const { target: i } = r.effect;
      if ((s = i && ((o = t.isValidTarget) == null ? void 0 : o.call(t, i))) != null ? s : !0)
        return r.effect.getKeyframes().some((c) => {
          for (const l of t.properties)
            if (c[l]) return !0;
        });
    }
  }).map((r) => {
    const { effect: o, currentTime: s } = r, i = o == null ? void 0 : o.getComputedTiming().duration;
    if (!(r.pending || r.playState === "finished") && typeof i == "number" && typeof s == "number" && s < i)
      return r.currentTime = i, () => {
        r.currentTime = s;
      };
  });
  if (n.length > 0)
    return () => n.forEach((r) => r == null ? void 0 : r());
}
var An = class extends $n {
  constructor(e, t = {}) {
    var n, r, o, s;
    const {
      frameTransform: i = rs(e),
      ignoreTransforms: a,
      getBoundingClientRect: c = xl
    } = t, l = WT(e, {
      properties: ["transform", "translate", "scale", "width", "height"],
      isValidTarget: (b) => (b !== e || Th()) && b.contains(e)
    }), u = c(e);
    let { top: d, left: h, width: p, height: y } = u, C;
    const x = Gn(e), w = wl(x), v = {
      x: (n = w == null ? void 0 : w.scaleX) != null ? n : 1,
      y: (r = w == null ? void 0 : w.scaleY) != null ? r : 1
    }, g = LT(e, x);
    l == null || l(), w && (C = TT(
      u,
      w,
      x.transformOrigin
    ), (a || g) && (d = C.top, h = C.left, p = C.width, y = C.height));
    const S = {
      width: (o = C == null ? void 0 : C.width) != null ? o : p,
      height: (s = C == null ? void 0 : C.height) != null ? s : y
    };
    if (g && !a && C) {
      const b = AT(
        C,
        g,
        x.transformOrigin
      );
      d = b.top, h = b.left, p = b.width, y = b.height, v.x = g.scaleX, v.y = g.scaleY;
    }
    i && (a || (h *= i.scaleX, p *= i.scaleX, d *= i.scaleY, y *= i.scaleY), h += i.x, d += i.y), super(h, d, p, y), this.scale = v, this.intrinsicWidth = S.width, this.intrinsicHeight = S.height;
  }
};
function LT(e, t) {
  const n = e.getAnimations();
  if (!n.length) return null;
  let r, o, s, i = !1;
  for (const a of n) {
    if (a.playState !== "running") continue;
    const c = yl(a.effect) ? a.effect.getKeyframes() : [], l = c[c.length - 1];
    if (!l) continue;
    const { transform: u, translate: d, scale: h } = l;
    typeof u == "string" && u && (r = u, i = !0), typeof d == "string" && d && (o = d, i = !0), typeof h == "string" && h && (s = h, i = !0);
  }
  return i ? wl({
    transform: r ?? t.transform,
    translate: o ?? t.translate,
    scale: s ?? t.scale
  }) : null;
}
function ci(e) {
  return "style" in e && typeof e.style == "object" && e.style !== null && "setProperty" in e.style && "removeProperty" in e.style && typeof e.style.setProperty == "function" && typeof e.style.removeProperty == "function";
}
var VT = class {
  constructor(e) {
    this.element = e, this.initial = /* @__PURE__ */ new Map();
  }
  set(e, t = "") {
    const { element: n } = this;
    if (ci(n))
      for (const [r, o] of Object.entries(e)) {
        const s = `${t}${r}`;
        this.initial.has(s) || this.initial.set(s, n.style.getPropertyValue(s)), n.style.setProperty(
          s,
          typeof o == "string" ? o : `${o}px`
        );
      }
  }
  remove(e, t = "") {
    const { element: n } = this;
    if (ci(n))
      for (const r of e) {
        const o = `${t}${r}`;
        n.style.removeProperty(o);
      }
  }
  reset() {
    const { element: e } = this;
    if (ci(e)) {
      for (const [t, n] of this.initial)
        e.style.setProperty(t, n);
      e.getAttribute("style") === "" && e.removeAttribute("style");
    }
  }
};
function so(e) {
  return e ? e instanceof en(e).Element || Qi(e) && e.nodeType === Node.ELEMENT_NODE : !1;
}
function Ei(e) {
  if (!e) return !1;
  const { KeyboardEvent: t } = en(e.target);
  return e instanceof t;
}
function zT(e) {
  if (!e) return !1;
  const { PointerEvent: t } = en(e.target);
  return e instanceof t;
}
function BT(e) {
  if (!so(e)) return !1;
  const { tagName: t } = e;
  return t === "INPUT" || t === "TEXTAREA" || HT(e);
}
function HT(e) {
  return e.hasAttribute("contenteditable") && e.getAttribute("contenteditable") !== "false";
}
var ad = {};
function yu(e) {
  const t = ad[e] == null ? 0 : ad[e] + 1;
  return ad[e] = t, `${e}-${t}`;
}
var GT = ({
  dragOperation: e,
  droppable: t
}) => {
  const n = e.position.current;
  if (!n)
    return null;
  const { id: r } = t;
  if (!t.shape)
    return null;
  if (t.shape.containsPoint(n)) {
    const o = cn.distance(t.shape.center, n);
    return {
      id: r,
      value: 1 / o,
      type: bl.PointerIntersection,
      priority: vl.High
    };
  }
  return null;
}, YT = ({
  dragOperation: e,
  droppable: t
}) => {
  const { shape: n } = e;
  if (!t.shape || !(n != null && n.current))
    return null;
  const r = n.current.intersectionArea(t.shape);
  if (r) {
    const { position: o } = e, s = cn.distance(t.shape.center, o.current), a = r / (n.current.area + t.shape.area - r) / s;
    return {
      id: t.id,
      value: a,
      type: bl.ShapeIntersection,
      priority: vl.Normal
    };
  }
  return null;
}, Ww = (e) => {
  var t;
  return (t = GT(e)) != null ? t : YT(e);
}, UT = (e) => {
  const { dragOperation: t, droppable: n } = e, { shape: r, position: o } = t;
  if (!n.shape)
    return null;
  const s = r ? $n.from(r.current.boundingRectangle).corners : void 0, a = $n.from(
    n.shape.boundingRectangle
  ).corners.reduce(
    (c, l, u) => {
      var d;
      return c + cn.distance(
        cn.from(l),
        (d = s == null ? void 0 : s[u]) != null ? d : o.current
      );
    },
    0
  ) / 4;
  return {
    id: n.id,
    value: 1 / a,
    type: bl.Collision,
    priority: vl.Normal
  };
}, KT = Object.create, Wh = Object.defineProperty, qT = Object.defineProperties, XT = Object.getOwnPropertyDescriptor, ZT = Object.getOwnPropertyDescriptors, bc = Object.getOwnPropertySymbols, Lw = Object.prototype.hasOwnProperty, Vw = Object.prototype.propertyIsEnumerable, zw = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), _s = (e) => {
  throw TypeError(e);
}, xu = (e, t, n) => t in e ? Wh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Pi = (e, t) => {
  for (var n in t || (t = {}))
    Lw.call(t, n) && xu(e, n, t[n]);
  if (bc)
    for (var n of bc(t))
      Vw.call(t, n) && xu(e, n, t[n]);
  return e;
}, Lh = (e, t) => qT(e, ZT(t)), ng = (e, t) => Wh(e, "name", { value: t, configurable: !0 }), Bw = (e, t) => {
  var n = {};
  for (var r in e)
    Lw.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && bc)
    for (var r of bc(e))
      t.indexOf(r) < 0 && Vw.call(e, r) && (n[r] = e[r]);
  return n;
}, ks = (e) => {
  var t;
  return [, , , KT((t = e == null ? void 0 : e[zw("metadata")]) != null ? t : null)];
}, Hw = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Xs = (e) => e !== void 0 && typeof e != "function" ? _s("Function expected") : e, QT = (e, t, n, r, o) => ({ kind: Hw[e], name: t, metadata: r, addInitializer: (s) => n._ ? _s("Already initialized") : o.push(Xs(s || null)) }), yo = (e, t) => xu(t, zw("metadata"), e[3]), mt = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], i = s && s.length; o < i; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, fn = (e, t, n, r, o, s) => {
  var i, a, c, l, u, d = t & 7, h = !!(t & 8), p = !!(t & 16), y = d > 3 ? e.length + 1 : d ? h ? 1 : 2 : 0, C = Hw[d + 5], x = d > 3 && (e[y - 1] = []), w = e[y] || (e[y] = []), v = d && (!p && !h && (o = o.prototype), d < 5 && (d > 3 || !p) && XT(d < 4 ? o : { get [n]() {
    return He(this, s);
  }, set [n](S) {
    return Wt(this, s, S);
  } }, n));
  d ? p && d < 4 && ng(s, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : ng(o, n);
  for (var g = r.length - 1; g >= 0; g--)
    l = QT(d, n, c = {}, e[3], w), d && (l.static = h, l.private = p, u = l.access = { has: p ? (S) => JT(o, S) : (S) => n in S }, d ^ 3 && (u.get = p ? (S) => (d ^ 1 ? He : io)(S, o, d ^ 4 ? s : v.get) : (S) => S[n]), d > 2 && (u.set = p ? (S, b) => Wt(S, o, b, d ^ 4 ? s : v.set) : (S, b) => S[n] = b)), a = (0, r[g])(d ? d < 4 ? p ? s : v[C] : d > 4 ? void 0 : { get: v.get, set: v.set } : o, l), c._ = 1, d ^ 4 || a === void 0 ? Xs(a) && (d > 4 ? x.unshift(a) : d ? p ? s = a : v[C] = a : o = a) : typeof a != "object" || a === null ? _s("Object expected") : (Xs(i = a.get) && (v.get = i), Xs(i = a.set) && (v.set = i), Xs(i = a.init) && x.unshift(i));
  return d || yo(e, o), v && Wh(o, n, v), p ? d ^ 4 ? s : v : o;
}, Vh = (e, t, n) => t.has(e) || _s("Cannot " + n), JT = (e, t) => Object(t) !== t ? _s('Cannot use the "in" operator on this value') : e.has(t), He = (e, t, n) => (Vh(e, t, "read from private field"), n ? n.call(e) : t.get(e)), nt = (e, t, n) => t.has(e) ? _s("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Wt = (e, t, n, r) => (Vh(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), io = (e, t, n) => (Vh(e, t, "access private method"), n), rg = {
  role: "button",
  roleDescription: "draggable"
}, ej = "dnd-kit-description", tj = "dnd-kit-announcement", nj = {
  draggable: "To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel."
}, rj = {
  dragstart({ operation: { source: e } }) {
    if (e)
      return `Picked up draggable item ${e.id}.`;
  },
  dragover({ operation: { source: e, target: t } }) {
    if (!(!e || e.id === (t == null ? void 0 : t.id)))
      return t ? `Draggable item ${e.id} was moved over droppable target ${t.id}.` : `Draggable item ${e.id} is no longer over a droppable target.`;
  },
  dragend({ operation: { source: e, target: t }, canceled: n }) {
    if (e)
      return n ? `Dragging was cancelled. Draggable item ${e.id} was dropped.` : t ? `Draggable item ${e.id} was dropped over droppable target ${t.id}` : `Draggable item ${e.id} was dropped.`;
  }
};
function oj(e) {
  const t = e.tagName.toLowerCase();
  return ["input", "select", "textarea", "a", "button"].includes(t);
}
function sj(e, t) {
  const n = document.createElement("div");
  return n.id = e, n.style.setProperty("display", "none"), n.textContent = t, n;
}
function ij(e) {
  const t = document.createElement("div");
  return t.id = e, t.setAttribute("role", "status"), t.setAttribute("aria-live", "polite"), t.setAttribute("aria-atomic", "true"), t.style.setProperty("position", "fixed"), t.style.setProperty("width", "1px"), t.style.setProperty("height", "1px"), t.style.setProperty("margin", "-1px"), t.style.setProperty("border", "0"), t.style.setProperty("padding", "0"), t.style.setProperty("overflow", "hidden"), t.style.setProperty("clip", "rect(0 0 0 0)"), t.style.setProperty("clip-path", "inset(100%)"), t.style.setProperty("white-space", "nowrap"), t;
}
var aj = ["dragover", "dragmove"], cj = class extends At {
  constructor(e, t) {
    super(e);
    const {
      id: n,
      idPrefix: {
        description: r = ej,
        announcement: o = tj
      } = {},
      announcements: s = rj,
      screenReaderInstructions: i = nj,
      debounce: a = 500
    } = t ?? {}, c = n ? `${r}-${n}` : yu(r), l = n ? `${o}-${n}` : yu(o);
    let u, d, h, p;
    const y = (b = p) => {
      !h || !b || (h == null ? void 0 : h.nodeValue) !== b && (h.nodeValue = b);
    }, C = () => gc.schedule(y), x = lj(
      C,
      a
    ), w = Object.entries(s).map(
      ([b, _]) => this.manager.monitor.addEventListener(
        b,
        (k, M) => {
          const O = h;
          if (!O) return;
          const R = _ == null ? void 0 : _(k, M);
          R && O.nodeValue !== R && (p = R, aj.includes(b) ? x() : (C(), x.cancel()));
        }
      )
    ), v = () => {
      let b = [];
      u != null && u.isConnected || (u = sj(
        c,
        i.draggable
      ), b.push(u)), d != null && d.isConnected || (d = ij(l), h = document.createTextNode(""), d.appendChild(h), b.push(d)), b.length > 0 && document.body.append(...b);
    }, g = /* @__PURE__ */ new Set();
    function S() {
      for (const b of g)
        b();
    }
    this.registerEffect(() => {
      var b;
      g.clear();
      for (const _ of this.manager.registry.draggables.value) {
        const k = (b = _.handle) != null ? b : _.element;
        if (k) {
          (!u || !d) && g.add(v), (!oj(k) || Th()) && !k.hasAttribute("tabindex") && g.add(() => k.setAttribute("tabindex", "0")), !k.hasAttribute("role") && k.tagName.toLowerCase() !== "button" && g.add(
            () => k.setAttribute("role", rg.role)
          ), k.hasAttribute("aria-roledescription") || g.add(
            () => k.setAttribute(
              "aria-roledescription",
              rg.roleDescription
            )
          ), k.hasAttribute("aria-describedby") || g.add(
            () => k.setAttribute("aria-describedby", c)
          );
          for (const O of ["aria-pressed", "aria-grabbed"]) {
            const R = String(_.isDragging);
            k.getAttribute(O) !== R && g.add(() => k.setAttribute(O, R));
          }
          const M = String(_.disabled);
          k.getAttribute("aria-disabled") !== M && g.add(
            () => k.setAttribute("aria-disabled", M)
          );
        }
      }
      g.size > 0 && gc.schedule(S);
    }), this.destroy = () => {
      super.destroy(), u == null || u.remove(), d == null || d.remove(), w.forEach((b) => b());
    };
  }
};
function lj(e, t) {
  let n;
  const r = () => {
    clearTimeout(n), n = setTimeout(e, t);
  };
  return r.cancel = () => clearTimeout(n), r;
}
var yc = /* @__PURE__ */ new Map(), Gw, Yw, Uw, Kw, wu, li, rr, zh, os, qw, Xw, Zw, Qw, Nr = class extends (wu = Zi, Kw = [Ne], Uw = [tt], Yw = [tt], Gw = [tt], wu) {
  constructor(t, n) {
    super(t, n), mt(rr, 5, this), nt(this, os), nt(this, li, /* @__PURE__ */ new Set()), nt(this, zh, mt(rr, 8, this, /* @__PURE__ */ new Set())), mt(rr, 11, this), this.registerEffect(io(this, os, qw));
  }
  /**
   * Registers CSS rules to be injected into the active drag operation's
   * document and shadow roots. The StyleInjector handles tracking
   * which roots need the styles and cleaning up when they're no longer needed.
   *
   * Returns a cleanup function that unregisters the rules.
   */
  register(t) {
    return He(this, li).add(t), () => {
      He(this, li).delete(t);
    };
  }
  /**
   * Adds an additional root to track for style injection.
   * Returns a cleanup function that removes the root.
   */
  addRoot(t) {
    return De(() => {
      const n = new Set(this.additionalRoots);
      n.add(t), this.additionalRoots = n;
    }), () => {
      De(() => {
        const n = new Set(this.additionalRoots);
        n.delete(t), this.additionalRoots = n;
      });
    };
  }
  get sourceRoot() {
    var t;
    const { source: n } = this.manager.dragOperation;
    return hc((t = n == null ? void 0 : n.element) != null ? t : null);
  }
  get targetRoot() {
    var t;
    const { target: n } = this.manager.dragOperation;
    return hc((t = n == null ? void 0 : n.element) != null ? t : null);
  }
  get roots() {
    const { status: t } = this.manager.dragOperation;
    if (t.initializing || t.initialized) {
      const n = [this.sourceRoot, this.targetRoot].filter(
        (r) => r != null
      );
      return /* @__PURE__ */ new Set([...n, ...this.additionalRoots]);
    }
    return /* @__PURE__ */ new Set();
  }
};
rr = ks(wu);
li = /* @__PURE__ */ new WeakMap();
zh = /* @__PURE__ */ new WeakMap();
os = /* @__PURE__ */ new WeakSet();
qw = function() {
  const { roots: e } = this, t = [];
  for (const n of e)
    for (const r of He(this, li))
      t.push(io(this, os, Xw).call(this, n, r));
  return () => {
    for (const n of t)
      n();
  };
};
Xw = function(e, t) {
  let n = yc.get(e);
  n || (n = /* @__PURE__ */ new Map(), yc.set(e, n));
  let r = n.get(t);
  if (!r) {
    const s = Ah(e) ? io(this, os, Zw).call(this, e, n, t) : io(this, os, Qw).call(this, e, n, t);
    if (!s)
      return () => {
      };
    r = s, n.set(t, r);
  }
  r.refCount++;
  let o = !1;
  return () => {
    o || (o = !0, r.refCount--, r.refCount === 0 && r.cleanup());
  };
};
Zw = function(e, t, n) {
  var r;
  const o = e.createElement("style"), { nonce: s } = (r = this.options) != null ? r : {};
  s && o.setAttribute("nonce", s), o.textContent = n, e.head.prepend(o);
  const i = new MutationObserver((a) => {
    for (const c of a)
      for (const l of Array.from(c.removedNodes))
        if (l === o) {
          e.head.prepend(o);
          return;
        }
  });
  return i.observe(e.head, { childList: !0 }), {
    refCount: 0,
    cleanup: () => {
      i.disconnect(), o.remove(), t.delete(n), t.size === 0 && yc.delete(e);
    }
  };
};
Qw = function(e, t, n) {
  !("adoptedStyleSheets" in e && Array.isArray(e.adoptedStyleSheets)) && process.env.NODE_ENV !== "production" && console.error(
    "Cannot inject styles: This browser doesn't support adoptedStyleSheets"
  );
  const r = e.ownerDocument.defaultView, { CSSStyleSheet: o } = r ?? {};
  if (!o)
    return process.env.NODE_ENV !== "production" && console.error(
      "Cannot inject styles: CSSStyleSheet constructor not available"
    ), null;
  const s = new o();
  return s.replaceSync(n), e.adoptedStyleSheets.push(s), {
    refCount: 0,
    cleanup: () => {
      var i;
      if (jh(e) && ((i = e.host) != null && i.isConnected)) {
        const a = e.adoptedStyleSheets.indexOf(s);
        a !== -1 && e.adoptedStyleSheets.splice(a, 1);
      }
      t.delete(n), t.size === 0 && yc.delete(e);
    }
  };
};
fn(rr, 4, "additionalRoots", Kw, Nr, zh);
fn(rr, 2, "sourceRoot", Uw, Nr);
fn(rr, 2, "targetRoot", Yw, Nr);
fn(rr, 2, "roots", Gw, Nr);
yo(rr, Nr);
Nr.configure = Xi(Nr);
var Cl = Nr, dj = class extends At {
  constructor(e, t) {
    super(e, t), this.manager = e;
    const { cursor: n = "grabbing" } = t ?? {}, r = e.registry.plugins.get(
      Cl
    ), o = r == null ? void 0 : r.register(
      `* { cursor: ${n} !important; }`
    );
    if (o) {
      const s = this.destroy.bind(this);
      this.destroy = () => {
        o(), s();
      };
    }
  }
}, Ji = "data-dnd-", Cu = `${Ji}dropping`, Ct = "--dnd-", Pn = `${Ji}dragging`, xc = `${Ji}placeholder`, uj = [
  Pn,
  xc,
  "popover",
  "aria-pressed",
  "aria-grabbing"
], fj = ["view-transition-name"], hj = `
  :is(:root,:host) [${Pn}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${Ct}top, 0px) !important;
    left: var(${Ct}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${Ct}width, auto);
    max-width: var(${Ct}width, auto);
    height: var(${Ct}height, auto);
    max-height: var(${Ct}height, auto);
    transform: var(${Ct}transform, none) !important;
    transition: var(${Ct}transition) !important;
  }

  :is(:root,:host) [${xc}] {
    transition: none;
  }

  :is(:root,:host) [${xc}='hidden'] {
    visibility: hidden;
  }

  [${Pn}] * {
    pointer-events: none !important;
  }

  [${Pn}]:not([${Cu}]) {
    translate: var(${Ct}translate) !important;
  }

  [${Pn}][style*='${Ct}scale'] {
    scale: var(${Ct}scale) !important;
    transform-origin: var(${Ct}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${Pn}][popover]) {
      overflow: visible;
      background: unset;
      border: unset;
      margin: unset;
      padding: unset;
      color: inherit;

      &:is(input, button) {
        border: revert;
        background: revert;
      }
    }
  }
  [${Pn}]::backdrop, [${Ji}overlay]:not([${Pn}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
function pj(e, t = "hidden") {
  return De(() => {
    const { element: n, manager: r } = e;
    if (!n || !r) return;
    const o = mj(
      n,
      r.registry.droppables
    ), s = [], i = cT(n), { remove: a } = i;
    return gj(o, i, s), vj(i, t), i.remove = () => {
      s.forEach((c) => c()), a.call(i);
    }, i;
  });
}
function mj(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t)
    if (r.element && (e === r.element || e.contains(r.element))) {
      const o = `${Ji}${yu("dom-id")}`;
      r.element.setAttribute(o, ""), n.set(r, o);
    }
  return n;
}
function gj(e, t, n) {
  for (const [r, o] of e) {
    if (!r.element) continue;
    const s = `[${o}]`, i = t.matches(s) ? t : t.querySelector(s);
    if (r.element.removeAttribute(o), !i) continue;
    const a = r.element;
    r.proxy = i, i.removeAttribute(o), mu.set(a, i), n.push(() => {
      mu.delete(a), r.proxy = void 0;
    });
  }
}
function vj(e, t = "hidden") {
  e.setAttribute("inert", "true"), e.setAttribute("tab-index", "-1"), e.setAttribute("aria-hidden", "true"), e.setAttribute(xc, t);
}
function Jw(e, t) {
  return e === t ? !0 : ns(e) === ns(t);
}
function og(e) {
  const { target: t } = e;
  "newState" in e && e.newState === "closed" && so(t) && t.hasAttribute("popover") && requestAnimationFrame(() => Xo(t));
}
function Su(e) {
  return e.tagName === "TR";
}
function bj(e, t, n) {
  const r = new MutationObserver((o) => {
    let s = !1;
    for (const i of o) {
      if (i.target !== e) {
        s = !0;
        continue;
      }
      if (i.type !== "attributes")
        continue;
      const a = i.attributeName;
      if (a.startsWith("aria-") || uj.includes(a))
        continue;
      const c = e.getAttribute(a);
      if (a === "style") {
        if (ci(e) && ci(t)) {
          const l = e.style;
          for (const u of Array.from(t.style))
            l.getPropertyValue(u) === "" && t.style.removeProperty(u);
          for (const u of Array.from(l)) {
            if (fj.includes(u) || u.startsWith(Ct))
              continue;
            const d = l.getPropertyValue(u);
            t.style.setProperty(u, d);
          }
        }
      } else c !== null ? t.setAttribute(a, c) : t.removeAttribute(a);
    }
    s && n && t.replaceChildren(...e.cloneNode(!0).childNodes);
  });
  return r.observe(e, {
    attributes: !0,
    subtree: !0,
    childList: !0
  }), r;
}
function yj(e, t, n) {
  const r = new MutationObserver((o) => {
    for (const s of o)
      if (s.addedNodes.length !== 0)
        for (const i of Array.from(s.addedNodes)) {
          if (i.contains(e) && e.nextElementSibling !== t) {
            e.insertAdjacentElement("afterend", t), Xo(n);
            return;
          }
          if (i.contains(t) && t.previousElementSibling !== e) {
            t.insertAdjacentElement("beforebegin", e), Xo(n);
            return;
          }
        }
    e.isConnected && t.isConnected && e.nextElementSibling !== t && (e.insertAdjacentElement("afterend", t), Xo(n));
  });
  return r.observe(e.ownerDocument.body, {
    childList: !0,
    subtree: !0
  }), r;
}
function xj(e) {
  return new ResizeObserver(() => {
    var t, n, r;
    const o = new An(e.placeholder, {
      frameTransform: e.frameTransform,
      ignoreTransforms: !0
    }), s = (t = e.transformOrigin) != null ? t : { x: 1, y: 1 }, i = (e.width - o.width) * s.x + e.delta.x, a = (e.height - o.height) * s.y + e.delta.y, c = Mw();
    if (e.styles.set(
      {
        width: o.width - e.widthOffset,
        height: o.height - e.heightOffset,
        top: e.top + a + c.y,
        left: e.left + i + c.x
      },
      Ct
    ), (n = e.getElementMutationObserver()) == null || n.takeRecords(), Su(e.element) && Su(e.placeholder)) {
      const C = Array.from(e.element.cells), x = Array.from(e.placeholder.cells);
      e.getSavedCellWidths() || e.setSavedCellWidths(C.map((w) => w.style.width));
      for (const [w, v] of C.entries()) {
        const g = x[w];
        v.style.width = `${g.getBoundingClientRect().width}px`;
      }
    }
    const l = (r = e.getTranslate()) != null ? r : { x: 0, y: 0 }, u = e.left + i + c.x + l.x, d = e.top + a + c.y + l.y, h = o.width - e.widthOffset, p = o.height - e.heightOffset, y = e.frameTransform;
    e.dragOperation.shape = new $n(
      u * y.scaleX + y.x,
      d * y.scaleY + y.y,
      h * y.scaleX,
      p * y.scaleY
    );
  });
}
var wj = 250, Cj = "ease";
function Sj(e) {
  var t, n, r, o;
  const { animation: s } = e;
  if (typeof s == "function") {
    const v = s({
      source: e.source,
      element: e.element,
      feedbackElement: e.feedbackElement,
      placeholder: e.placeholder,
      translate: e.translate,
      moved: e.moved
    });
    Promise.resolve(v).then(() => {
      e.cleanup(), requestAnimationFrame(e.restoreFocus);
    });
    return;
  }
  const {
    duration: i = wj,
    easing: a = Cj
  } = s ?? {};
  Xo(e.feedbackElement);
  const [, c] = (t = kw(
    e.feedbackElement,
    (v) => "translate" in v
  )) != null ? t : [];
  c == null || c.pause();
  const l = (n = e.placeholder) != null ? n : e.element, u = {
    frameTransform: Jw(e.feedbackElement, l) ? null : void 0
  }, d = new An(e.feedbackElement, u), h = (r = ki(Gn(e.feedbackElement).translate)) != null ? r : e.translate, p = new An(l, u), y = $n.delta(d, p, e.alignment), C = {
    x: h.x - y.x,
    y: h.y - y.y
  }, x = Math.round(d.intrinsicHeight) !== Math.round(p.intrinsicHeight) ? {
    minHeight: [
      `${d.intrinsicHeight}px`,
      `${p.intrinsicHeight}px`
    ],
    maxHeight: [
      `${d.intrinsicHeight}px`,
      `${p.intrinsicHeight}px`
    ]
  } : {}, w = Math.round(d.intrinsicWidth) !== Math.round(p.intrinsicWidth) ? {
    minWidth: [
      `${d.intrinsicWidth}px`,
      `${p.intrinsicWidth}px`
    ],
    maxWidth: [
      `${d.intrinsicWidth}px`,
      `${p.intrinsicWidth}px`
    ]
  } : {};
  e.styles.set({ transition: e.transition }, Ct), e.feedbackElement.setAttribute(Cu, ""), (o = e.getElementMutationObserver()) == null || o.takeRecords(), Fw({
    element: e.feedbackElement,
    keyframes: Lh(Pi(Pi({}, x), w), {
      translate: [
        `${h.x}px ${h.y}px 0`,
        `${C.x}px ${C.y}px 0`
      ]
    }),
    options: {
      duration: $h(en(e.feedbackElement)) ? 0 : e.moved || e.feedbackElement !== e.element ? i : 0,
      easing: a
    }
  }).then(() => {
    e.feedbackElement.removeAttribute(Cu), c == null || c.finish(), e.cleanup(), requestAnimationFrame(e.restoreFocus);
  });
}
var e1, _u, Mi, Bh, Za, t1, n1, ss = class extends (_u = At, e1 = [Ne], _u) {
  constructor(t, n) {
    super(t, n), nt(this, Za), nt(this, Bh, mt(Mi, 8, this)), mt(Mi, 11, this), this.state = {
      initial: {},
      current: {}
    };
    const r = t.registry.plugins.get(Cl), o = r == null ? void 0 : r.register(hj);
    if (o) {
      const s = this.destroy.bind(this);
      this.destroy = () => {
        o(), s();
      };
    }
    this.registerEffect(io(this, Za, t1).bind(this, r)), this.registerEffect(io(this, Za, n1));
  }
};
Mi = ks(_u);
Bh = /* @__PURE__ */ new WeakMap();
Za = /* @__PURE__ */ new WeakSet();
t1 = function(e) {
  const { overlay: t } = this;
  if (!t || !e) return;
  const n = hc(t);
  if (n)
    return e.addRoot(n);
};
n1 = function() {
  var e, t, n, r, o, s, i;
  const { state: a, manager: c, options: l } = this, { dragOperation: u } = c, { position: d, source: h, status: p } = u;
  if (p.idle) {
    a.current = {}, a.initial = {};
    return;
  }
  if (!h) return;
  const { element: y } = h, C = h.pluginConfig(ss), x = (t = (e = C == null ? void 0 : C.feedback) != null ? e : l == null ? void 0 : l.feedback) != null ? t : "default", w = typeof x == "function" ? x(h, c) : x;
  if (!y || w === "none" || !p.initialized || p.initializing)
    return;
  const { initial: v } = a, g = (n = this.overlay) != null ? n : y, S = rs(g), b = rs(y), _ = !Jw(y, g), k = new An(y, {
    frameTransform: _ ? b : null,
    ignoreTransforms: !_
  }), M = {
    x: b.scaleX / S.scaleX,
    y: b.scaleY / S.scaleY
  };
  let { width: O, height: R, top: I, left: N } = k;
  _ && (O = O / M.x, R = R / M.y);
  const T = new VT(g), V = Gn(y), {
    transition: L,
    translate: D,
    boxSizing: G,
    paddingBlockStart: z,
    paddingBlockEnd: B,
    paddingInlineStart: j,
    paddingInlineEnd: H,
    borderInlineStartWidth: P,
    borderInlineEndWidth: F,
    borderBlockStartWidth: q,
    borderBlockEndWidth: W
  } = V, $ = L.split(",").filter((oe) => !/^\s*(transform|translate|scale)\b/.test(oe)).join(","), U = wl(V), le = V.transform, X = w === "clone", K = G === "content-box", be = K ? parseInt(j) + parseInt(H) + parseInt(P) + parseInt(F) : 0, ye = K ? parseInt(z) + parseInt(B) + parseInt(q) + parseInt(W) : 0, ne = w !== "move" && !this.overlay ? pj(h, X ? "clone" : "hidden") : null, de = De(
    () => Ei(c.dragOperation.activatorEvent)
  );
  if (!v.translate) {
    if (this.overlay && U)
      v.translate = { x: U.x, y: U.y };
    else if (D !== "none") {
      const oe = ki(D);
      oe && (v.translate = oe);
    }
  }
  if (!v.transformOrigin) {
    const oe = De(() => d.current), Q = N + ((r = U == null ? void 0 : U.x) != null ? r : 0), se = I + ((o = U == null ? void 0 : U.y) != null ? o : 0);
    v.transformOrigin = {
      x: (oe.x - Q * S.scaleX - S.x) / (O * S.scaleX),
      y: (oe.y - se * S.scaleY - S.y) / (R * S.scaleY)
    };
  }
  const { transformOrigin: ge } = v, Ye = I * S.scaleY + S.y, Re = N * S.scaleX + S.x;
  if (!v.coordinates && (v.coordinates = {
    x: Re,
    y: Ye
  }, M.x !== 1 || M.y !== 1)) {
    const { scaleX: oe, scaleY: Q } = b, { x: se, y: Oe } = ge;
    v.coordinates.x += (O * oe - O) * se, v.coordinates.y += (R * Q - R) * Oe;
  }
  v.dimensions || (v.dimensions = { width: O, height: R }), v.frameTransform || (v.frameTransform = S);
  const kt = {
    x: v.coordinates.x - Re,
    y: v.coordinates.y - Ye
  }, gt = {
    width: (v.dimensions.width * v.frameTransform.scaleX - O * S.scaleX) * ge.x,
    height: (v.dimensions.height * v.frameTransform.scaleY - R * S.scaleY) * ge.y
  }, xt = {
    x: kt.x / S.scaleX + gt.width,
    y: kt.y / S.scaleY + gt.height
  }, Fe = {
    left: N + xt.x,
    top: I + xt.y
  };
  g.setAttribute(Pn, "true");
  const rt = De(() => u.transform), lt = (s = v.translate) != null ? s : { x: 0, y: 0 }, tn = rt.x * S.scaleX + lt.x, Vt = rt.y * S.scaleY + lt.y, we = Mw();
  T.set(
    {
      width: O - be,
      height: R - ye,
      top: Fe.top + we.y,
      left: Fe.left + we.x,
      translate: `${tn}px ${Vt}px 0`,
      transform: this.overlay ? "none" : le,
      transition: $ ? `${$}, translate 0ms linear` : "translate 0ms linear",
      scale: _ ? `${M.x} ${M.y}` : "",
      "transform-origin": `${ge.x * 100}% ${ge.y * 100}%`
    },
    Ct
  ), ne && (y.insertAdjacentElement("afterend", ne), l != null && l.rootElement && (typeof l.rootElement == "function" ? l.rootElement(h) : l.rootElement).appendChild(y)), vu(g) && (g.hasAttribute("popover") || g.setAttribute("popover", "manual"), Xo(g), g.addEventListener("beforetoggle", og));
  let Tt, Yn, hn;
  const hr = xj({
    placeholder: ne,
    element: y,
    feedbackElement: g,
    frameTransform: S,
    transformOrigin: ge,
    width: O,
    height: R,
    top: I,
    left: N,
    widthOffset: be,
    heightOffset: ye,
    delta: xt,
    styles: T,
    dragOperation: u,
    getTranslate: () => a.current.translate,
    getElementMutationObserver: () => Tt,
    getSavedCellWidths: () => hn,
    setSavedCellWidths: (oe) => {
      hn = oe;
    }
  }), Sn = new An(g);
  De(() => u.shape = Sn);
  const nn = en(g), Un = (oe) => {
    this.manager.actions.stop({ event: oe });
  }, pr = $h(nn);
  de && nn.addEventListener("resize", Un), De(() => h.status) === "idle" && requestAnimationFrame(() => h.status = "dragging"), ne && (hr.observe(ne), Tt = bj(
    y,
    ne,
    X
  ), Yn = yj(
    y,
    ne,
    g
  ));
  const Et = (i = c.dragOperation.source) == null ? void 0 : i.id, Y = () => {
    var oe;
    if (!de || Et == null) return;
    const Q = c.registry.draggables.get(Et), se = (oe = Q == null ? void 0 : Q.handle) != null ? oe : Q == null ? void 0 : Q.element;
    Dr(se) && se.focus();
  }, ee = () => {
    Tt == null || Tt.disconnect(), Yn == null || Yn.disconnect(), hr.disconnect(), nn.removeEventListener("resize", Un), vu(g) && (g.removeEventListener(
      "beforetoggle",
      og
    ), g.removeAttribute("popover")), g.removeAttribute(Pn), T.reset();
    const oe = () => {
      var Q;
      if (hn && Su(y)) {
        const me = Array.from(y.cells);
        for (const [ot, zt] of me.entries())
          zt.style.width = (Q = hn[ot]) != null ? Q : "";
      }
      h.status = "idle";
      const se = a.current.translate != null, Oe = u.status.dragging;
      ne && (!Oe && se || ne.parentElement !== g.parentElement) && g.isConnected && ne.replaceWith(g), ne == null || ne.remove();
    };
    g === this.overlay ? setTimeout(oe, 0) : oe();
  }, re = l == null ? void 0 : l.dropAnimation, fe = this, te = Ki(
    // Update transform on move
    () => {
      var oe, Q, se;
      const { transform: Oe, status: me } = u;
      if (!(!Oe.x && !Oe.y && !a.current.translate) && me.dragging) {
        const ot = (oe = v.translate) != null ? oe : { x: 0, y: 0 }, zt = {
          x: Oe.x / S.scaleX + ot.x,
          y: Oe.y / S.scaleY + ot.y
        }, mr = a.current.translate, jt = De(() => u.modifiers), Qe = De(() => {
          var Fr;
          return (Fr = u.shape) == null ? void 0 : Fr.current;
        }), pn = l == null ? void 0 : l.keyboardTransition, ra = de && !pr && pn !== null ? `${(Q = pn == null ? void 0 : pn.duration) != null ? Q : 250}ms ${(se = pn == null ? void 0 : pn.easing) != null ? se : "cubic-bezier(0.25, 1, 0.5, 1)"}` : "0ms linear";
        if (T.set(
          {
            transition: $ ? `${$}, translate ${ra}` : `translate ${ra}`,
            translate: `${zt.x}px ${zt.y}px 0`
          },
          Ct
        ), Tt == null || Tt.takeRecords(), Qe && Qe !== Sn && mr && !jt.length) {
          const Fr = cn.delta(zt, mr);
          u.shape = $n.from(
            Qe.boundingRectangle
          ).translate(
            Fr.x * S.scaleX,
            Fr.y * S.scaleY
          );
        } else
          u.shape = new An(g);
        a.current.translate = zt;
      }
    },
    // Drop animation
    function() {
      if (u.status.dropped) {
        this.dispose(), h.status = "dropping";
        const oe = (C == null ? void 0 : C.dropAnimation) !== void 0 ? C.dropAnimation : fe.dropAnimation !== void 0 ? fe.dropAnimation : re;
        let Q = a.current.translate;
        const se = Q != null;
        if (!Q && y !== g && (Q = { x: 0, y: 0 }), !Q || oe === null) {
          ee();
          return;
        }
        c.renderer.rendering.then(() => {
          Sj({
            source: h,
            element: y,
            feedbackElement: g,
            placeholder: ne,
            translate: Q,
            moved: se,
            transition: L,
            alignment: h.alignment,
            styles: T,
            animation: oe ?? void 0,
            getElementMutationObserver: () => Tt,
            cleanup: ee,
            restoreFocus: Y
          });
        });
      }
    }
  );
  return () => {
    ee(), te();
  };
};
fn(Mi, 4, "overlay", e1, ss, Bh);
yo(Mi, ss);
ss.configure = Xi(ss);
var r1 = ss, As = !0, _j = !1, o1, s1, i1, a1, wr, Hh, Gh;
a1 = (i1 = [Ne], ln.Forward), s1 = (o1 = [Ne], ln.Reverse);
var Oi = class {
  constructor() {
    nt(this, Hh, mt(wr, 8, this, As)), mt(wr, 11, this), nt(this, Gh, mt(wr, 12, this, As)), mt(wr, 15, this);
  }
  isLocked(e) {
    return e === ln.Idle ? !1 : e == null ? this[ln.Forward] === As && this[ln.Reverse] === As : this[e] === As;
  }
  unlock(e) {
    e !== ln.Idle && (this[e] = _j);
  }
};
wr = ks(null);
Hh = /* @__PURE__ */ new WeakMap();
Gh = /* @__PURE__ */ new WeakMap();
fn(wr, 4, a1, i1, Oi, Hh);
fn(wr, 4, s1, o1, Oi, Gh);
yo(wr, Oi);
var kj = [ln.Forward, ln.Reverse], sg = class {
  constructor() {
    this.x = new Oi(), this.y = new Oi();
  }
  isLocked() {
    return this.x.isLocked() && this.y.isLocked();
  }
}, Ej = class extends At {
  constructor(e) {
    super(e);
    const t = vs(new sg());
    let n = null;
    this.signal = t, un(() => {
      const { status: r } = e.dragOperation;
      if (!r.initialized) {
        n = null, t.value = new sg();
        return;
      }
      const { delta: o } = e.dragOperation.position;
      if (n) {
        const s = {
          x: ig(o.x, n.x),
          y: ig(o.y, n.y)
        }, i = t.peek();
        Xe(() => {
          for (const a of T0)
            for (const c of kj)
              s[a] === c && i[a].unlock(c);
          t.value = i;
        });
      }
      n = o;
    });
  }
  get current() {
    return this.signal.peek();
  }
};
function ig(e, t) {
  return Math.sign(e - t);
}
var c1, ku, Ri, Yh, yr, Eu, ea = class extends (ku = Zi, c1 = [Ne], ku) {
  constructor(e) {
    super(e), nt(this, Yh, mt(Ri, 8, this, !1)), mt(Ri, 11, this), nt(this, yr), nt(this, Eu, () => {
      if (!He(this, yr))
        return;
      const { element: s, by: i } = He(this, yr);
      i.y && (s.scrollTop += i.y), i.x && (s.scrollLeft += i.x);
    }), this.scroll = (s, i) => {
      var a;
      if (this.disabled)
        return !1;
      const c = this.getScrollableElements();
      if (!c)
        return Wt(this, yr, void 0), !1;
      const { position: l } = this.manager.dragOperation, u = l == null ? void 0 : l.current;
      if (u) {
        const { by: d } = s ?? {}, h = d ? {
          x: ag(d.x),
          y: ag(d.y)
        } : void 0, p = h ? void 0 : this.scrollIntentTracker.current;
        if (p != null && p.isLocked())
          return !1;
        for (const y of c) {
          const C = wT(y, d);
          if (C.x || C.y) {
            const { speed: x, direction: w } = NT(
              y,
              u,
              h,
              i == null ? void 0 : i.acceleration,
              i == null ? void 0 : i.threshold
            );
            if (p)
              for (const v of T0)
                p[v].isLocked(w[v]) && (x[v] = 0, w[v] = 0);
            if (w.x || w.y) {
              const { x: v, y: g } = d ?? w, S = v * x.x, b = g * x.y;
              if (S || b) {
                const _ = (a = He(this, yr)) == null ? void 0 : a.by;
                if (this.autoScrolling && _ && (_.x && !S || _.y && !b))
                  continue;
                return Wt(this, yr, {
                  element: y,
                  by: {
                    x: S,
                    y: b
                  }
                }), gc.schedule(He(this, Eu)), !0;
              }
            }
          }
        }
      }
      return Wt(this, yr, void 0), !1;
    };
    let t = null, n = null;
    const r = tu(() => {
      const { position: s, source: i } = e.dragOperation;
      if (!s)
        return null;
      const a = Ow(
        hc(i == null ? void 0 : i.element),
        s.current
      );
      return a && (t = a), a ?? t;
    }), o = tu(() => {
      const s = r.value, { documentElement: i } = Ss(s);
      if (!s || s === i) {
        const { target: a } = e.dragOperation, c = a == null ? void 0 : a.element;
        if (c) {
          const l = bu(c, {
            excludeElement: !1
          });
          return n = l, l;
        }
      }
      if (s) {
        const a = bu(s, {
          excludeElement: !1
        });
        return this.autoScrolling && n && a.size < (n == null ? void 0 : n.size) ? n : (n = a, a);
      }
      return n = null, null;
    }, Mn);
    this.getScrollableElements = () => o.value, this.scrollIntentTracker = new Ej(e), this.destroy = e.monitor.addEventListener("dragmove", (s) => {
      this.disabled || s.defaultPrevented || !Ei(e.dragOperation.activatorEvent) || !s.by || this.scroll({ by: s.by }) && s.preventDefault();
    });
  }
};
Ri = ks(ku);
Yh = /* @__PURE__ */ new WeakMap();
yr = /* @__PURE__ */ new WeakMap();
Eu = /* @__PURE__ */ new WeakMap();
fn(Ri, 4, "autoScrolling", c1, ea, Yh);
yo(Ri, ea);
function ag(e) {
  return e > 0 ? ln.Forward : e < 0 ? ln.Reverse : ln.Idle;
}
var Pj = class {
  constructor(e) {
    this.scheduler = e, this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set(), this.flush = () => {
      const { tasks: t, resolvers: n } = this;
      this.pending = !1, this.tasks = /* @__PURE__ */ new Set(), this.resolvers = /* @__PURE__ */ new Set();
      for (const r of t)
        r();
      for (const r of n)
        r();
    };
  }
  schedule(e) {
    return this.tasks.add(e), this.pending || (this.pending = !0, this.scheduler(this.flush)), new Promise((t) => this.resolvers.add(t));
  }
}, Mj = new Pj((e) => {
  typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), Oj = 10, Pu = class extends At {
  constructor(t, n) {
    super(t, n);
    const r = t.registry.plugins.get(ea);
    if (!r)
      throw new Error("AutoScroller plugin depends on Scroller plugin");
    this.destroy = un(() => {
      var o, s, i;
      if (this.disabled)
        return;
      const { position: a, status: c } = t.dragOperation;
      if (c.dragging) {
        const l = {
          acceleration: (o = this.options) == null ? void 0 : o.acceleration,
          threshold: typeof ((s = this.options) == null ? void 0 : s.threshold) == "number" ? { x: this.options.threshold, y: this.options.threshold } : (i = this.options) == null ? void 0 : i.threshold
        };
        if (r.scroll(void 0, l)) {
          r.autoScrolling = !0;
          const d = setInterval(
            () => Mj.schedule(
              () => r.scroll(void 0, l)
            ),
            Oj
          );
          return () => {
            clearInterval(d);
          };
        } else
          r.autoScrolling = !1;
      }
    });
  }
};
Pu.configure = Xi(Pu);
var l1 = Pu, cg = {
  capture: !0,
  passive: !0
}, Zs, Rj = class extends Zi {
  constructor(e) {
    super(e), nt(this, Zs), this.handleScroll = () => {
      He(this, Zs) == null && Wt(this, Zs, setTimeout(() => {
        this.manager.collisionObserver.forceUpdate(!1), Wt(this, Zs, void 0);
      }, 50));
    };
    const { dragOperation: t } = this.manager;
    this.destroy = un(() => {
      var n, r, o;
      if (t.status.dragging) {
        const i = (o = (r = (n = t.source) == null ? void 0 : n.element) == null ? void 0 : r.ownerDocument) != null ? o : document;
        return i.addEventListener("scroll", this.handleScroll, cg), () => {
          i.removeEventListener(
            "scroll",
            this.handleScroll,
            cg
          );
        };
      }
    });
  }
};
Zs = /* @__PURE__ */ new WeakMap();
var Dj = "* { user-select: none !important; -webkit-user-select: none !important; }", Nj = class extends At {
  constructor(e) {
    super(e), this.manager = e;
    const t = e.registry.plugins.get(
      Cl
    ), n = t == null ? void 0 : t.register(Dj);
    if (this.destroy = un(() => {
      const { dragOperation: r } = this.manager;
      if (r.status.initialized)
        return cd(), document.addEventListener("selectionchange", cd, {
          capture: !0
        }), () => {
          document.removeEventListener("selectionchange", cd, {
            capture: !0
          });
        };
    }), n) {
      const r = this.destroy.bind(this);
      this.destroy = () => {
        n(), r();
      };
    }
  }
};
function cd() {
  var e;
  (e = document.getSelection()) == null || e.removeAllRanges();
}
var Qs = Object.freeze({
  offset: 10,
  keyboardCodes: {
    start: ["Space", "Enter"],
    cancel: ["Escape"],
    end: ["Space", "Enter", "Tab"],
    up: ["ArrowUp"],
    down: ["ArrowDown"],
    left: ["ArrowLeft"],
    right: ["ArrowRight"]
  },
  preventActivation(e, t) {
    var n;
    const r = (n = t.handle) != null ? n : t.element;
    return e.target !== r;
  }
}), Lo, wc = class extends es {
  constructor(t, n) {
    super(t), this.manager = t, this.options = n, nt(this, Lo, []), this.listeners = new Rw(), this.handleSourceKeyDown = (r, o, s) => {
      if (this.disabled || r.defaultPrevented || !so(r.target) || o.disabled)
        return;
      const {
        keyboardCodes: i = Qs.keyboardCodes,
        preventActivation: a = Qs.preventActivation
      } = s ?? {};
      i.start.includes(r.code) && this.manager.dragOperation.status.idle && (a != null && a(r, o) || this.handleStart(r, o, s));
    };
  }
  bind(t, n = this.options) {
    return un(() => {
      var o;
      const s = (o = t.handle) != null ? o : t.element, i = (a) => {
        Ei(a) && this.handleSourceKeyDown(a, t, n);
      };
      if (s)
        return s.addEventListener("keydown", i), () => {
          s.removeEventListener("keydown", i);
        };
    });
  }
  handleStart(t, n, r) {
    const { element: o } = n;
    if (!o)
      throw new Error("Source draggable does not have an associated element");
    t.preventDefault(), t.stopImmediatePropagation(), $w(o);
    const { center: s } = new An(o);
    if (this.manager.actions.start({
      event: t,
      coordinates: {
        x: s.x,
        y: s.y
      },
      source: n
    }).signal.aborted) return this.cleanup();
    this.sideEffects();
    const a = Ss(o), c = [
      this.listeners.bind(a, [
        {
          type: "keydown",
          listener: (l) => this.handleKeyDown(l, n, r),
          options: { capture: !0 }
        }
      ])
    ];
    He(this, Lo).push(...c);
  }
  handleKeyDown(t, n, r) {
    const { keyboardCodes: o = Qs.keyboardCodes } = r ?? {};
    if (Mo(t, [...o.end, ...o.cancel])) {
      t.preventDefault();
      const s = Mo(t, o.cancel);
      this.handleEnd(t, s);
      return;
    }
    Mo(t, o.up) ? this.handleMove("up", t) : Mo(t, o.down) && this.handleMove("down", t), Mo(t, o.left) ? this.handleMove("left", t) : Mo(t, o.right) && this.handleMove("right", t);
  }
  handleEnd(t, n) {
    this.manager.actions.stop({
      event: t,
      canceled: n
    }), this.cleanup();
  }
  handleMove(t, n) {
    var r, o;
    const { shape: s } = this.manager.dragOperation, i = n.shiftKey ? 5 : 1;
    let a = {
      x: 0,
      y: 0
    }, c = (o = (r = this.options) == null ? void 0 : r.offset) != null ? o : Qs.offset;
    if (typeof c == "number" && (c = { x: c, y: c }), !!s) {
      switch (t) {
        case "up":
          a = { x: 0, y: -c.y * i };
          break;
        case "down":
          a = { x: 0, y: c.y * i };
          break;
        case "left":
          a = { x: -c.x * i, y: 0 };
          break;
        case "right":
          a = { x: c.x * i, y: 0 };
          break;
      }
      (a.x || a.y) && (n.preventDefault(), this.manager.actions.move({
        event: n,
        by: a
      }));
    }
  }
  sideEffects() {
    const t = this.manager.registry.plugins.get(l1);
    (t == null ? void 0 : t.disabled) === !1 && (t.disable(), He(this, Lo).push(() => {
      t.enable();
    }));
  }
  cleanup() {
    He(this, Lo).forEach((t) => t()), Wt(this, Lo, []);
  }
  destroy() {
    this.cleanup(), this.listeners.clear();
  }
};
Lo = /* @__PURE__ */ new WeakMap();
wc.configure = Xi(wc);
wc.defaults = Qs;
var d1 = wc;
function Mo(e, t) {
  return t.includes(e.code);
}
var qr, Ij = class extends hw {
  constructor() {
    super(...arguments), nt(this, qr);
  }
  onEvent(e) {
    switch (e.type) {
      case "pointerdown":
        Wt(this, qr, ts(e));
        break;
      case "pointermove":
        if (!He(this, qr)) return;
        const { x: t, y: n } = ts(e), r = {
          x: t - He(this, qr).x,
          y: n - He(this, qr).y
        }, { tolerance: o } = this.options;
        if (o && du(r, o)) {
          this.abort();
          return;
        }
        du(r, this.options.value) && this.activate(e);
        break;
      case "pointerup":
        this.abort();
        break;
    }
  }
  abort() {
    Wt(this, qr, void 0);
  }
};
qr = /* @__PURE__ */ new WeakMap();
var Vo, Xr, Aj = class extends hw {
  constructor() {
    super(...arguments), nt(this, Vo), nt(this, Xr);
  }
  onEvent(e) {
    switch (e.type) {
      case "pointerdown":
        Wt(this, Xr, ts(e)), Wt(this, Vo, setTimeout(
          () => this.activate(e),
          this.options.value
        ));
        break;
      case "pointermove":
        if (!He(this, Xr)) return;
        const { x: t, y: n } = ts(e), r = {
          x: t - He(this, Xr).x,
          y: n - He(this, Xr).y
        };
        du(r, this.options.tolerance) && this.abort();
        break;
      case "pointerup":
        this.abort();
        break;
    }
  }
  abort() {
    He(this, Vo) && (clearTimeout(He(this, Vo)), Wt(this, Xr, void 0), Wt(this, Vo, void 0));
  }
};
Vo = /* @__PURE__ */ new WeakMap();
Xr = /* @__PURE__ */ new WeakMap();
var Go = class {
};
Go.Delay = Aj;
Go.Distance = Ij;
var Mu = Object.freeze({
  activationConstraints(e, t) {
    var n;
    const { pointerType: r, target: o } = e;
    if (!(r === "mouse" && so(o) && (t.handle === o || (n = t.handle) != null && n.contains(o))))
      return r === "touch" ? [
        new Go.Delay({ value: 250, tolerance: 5 })
      ] : BT(o) && !e.defaultPrevented ? [
        new Go.Delay({ value: 200, tolerance: 0 })
      ] : [
        new Go.Delay({ value: 200, tolerance: 10 }),
        new Go.Distance({ value: 5 })
      ];
  },
  preventActivation(e, t) {
    var n;
    const { target: r } = e;
    if (r === t.element || r === t.handle || !so(r) || (n = t.handle) != null && n.contains(r)) return !1;
    const o = dT(r);
    return o === t.element ? !1 : !!o;
  }
}), zo, Cc = class extends es {
  constructor(t, n) {
    super(t), this.manager = t, this.options = n, nt(this, zo, /* @__PURE__ */ new Set()), this.listeners = new Rw(), this.latest = {
      event: void 0,
      coordinates: void 0
    }, this.handleMove = () => {
      const { event: r, coordinates: o } = this.latest;
      !r || !o || this.manager.actions.move({ event: r, to: o });
    }, this.handleCancel = this.handleCancel.bind(this), this.handlePointerUp = this.handlePointerUp.bind(this), this.handleKeyDown = this.handleKeyDown.bind(this);
  }
  activationConstraints(t, n, r = this.options) {
    const { activationConstraints: o = Mu.activationConstraints } = r ?? {};
    return typeof o == "function" ? o(t, n) : o;
  }
  bind(t, n = this.options) {
    return un(() => {
      var o;
      const s = new AbortController(), { signal: i } = s, a = (l) => {
        zT(l) && this.handlePointerDown(l, t, n);
      };
      let c = [(o = t.handle) != null ? o : t.element];
      n != null && n.activatorElements && (Array.isArray(n.activatorElements) ? c = n.activatorElements : c = n.activatorElements(t));
      for (const l of c)
        l && ($j(l.ownerDocument.defaultView), l.addEventListener("pointerdown", a, { signal: i }));
      return () => s.abort();
    });
  }
  handlePointerDown(t, n, r) {
    if (this.disabled || !t.isPrimary || t.button !== 0 || !so(t.target) || n.disabled || Tj(t) || !this.manager.dragOperation.status.idle)
      return;
    const { preventActivation: o = Mu.preventActivation } = r ?? {};
    if (o != null && o(t, n))
      return;
    const { target: s } = t, i = Dr(s) && s.draggable && s.getAttribute("draggable") === "true", a = rs(n.element), { x: c, y: l } = ts(t);
    this.initialCoordinates = {
      x: c * a.scaleX + a.x,
      y: l * a.scaleY + a.y
    };
    const u = this.activationConstraints(t, n, r);
    t.sensor = this;
    const d = new tT(
      u,
      (C) => this.handleStart(n, C)
    );
    d.signal.onabort = () => this.handleCancel(t), d.onEvent(t), this.controller = d;
    const h = pu(), p = this.listeners.bind(h, [
      {
        type: "pointermove",
        listener: (C) => this.handlePointerMove(C, n)
      },
      {
        type: "pointerup",
        listener: this.handlePointerUp,
        options: {
          capture: !0
        }
      },
      {
        type: "pointercancel",
        listener: this.handleCancel
      },
      {
        // Cancel activation if there is a competing Drag and Drop interaction
        type: "dragstart",
        listener: i ? this.handleCancel : Pa,
        options: {
          capture: !0
        }
      }
    ]), y = () => {
      p(), this.initialCoordinates = void 0;
    };
    He(this, zo).add(y);
  }
  handlePointerMove(t, n) {
    var r, o;
    if (((r = this.controller) == null ? void 0 : r.activated) === !1) {
      (o = this.controller) == null || o.onEvent(t);
      return;
    }
    if (this.manager.dragOperation.status.dragging) {
      const s = ts(t), i = rs(n.element);
      s.x = s.x * i.scaleX + i.x, s.y = s.y * i.scaleY + i.y, t.preventDefault(), t.stopPropagation(), this.latest.event = t, this.latest.coordinates = s, gc.schedule(this.handleMove);
    }
  }
  handlePointerUp(t) {
    const { status: n } = this.manager.dragOperation;
    if (!n.idle) {
      t.preventDefault(), t.stopPropagation();
      const r = !n.initialized;
      this.manager.actions.stop({ event: t, canceled: r });
    }
    this.cleanup();
  }
  handleKeyDown(t) {
    t.key === "Escape" && (t.preventDefault(), this.handleCancel(t));
  }
  handleStart(t, n) {
    const { manager: r, initialCoordinates: o } = this;
    if (!o || !r.dragOperation.status.idle || n.defaultPrevented)
      return;
    if (r.actions.start({
      coordinates: o,
      event: n,
      source: t
    }).signal.aborted) return this.cleanup();
    n.preventDefault();
    const a = Ss(n.target).body;
    try {
      a.setPointerCapture(n.pointerId);
    } catch {
      this.handleCancel(n);
      return;
    }
    const c = so(n.target) ? [n.target, a] : a, l = this.listeners.bind(c, [
      {
        // Prevent scrolling on touch devices
        type: "touchmove",
        listener: Pa,
        options: {
          passive: !1
        }
      },
      {
        // Prevent click events
        type: "click",
        listener: Pa
      },
      {
        type: "contextmenu",
        listener: Pa
      },
      {
        type: "keydown",
        listener: this.handleKeyDown
      }
    ]);
    He(this, zo).add(l);
  }
  handleCancel(t) {
    const { dragOperation: n } = this.manager;
    n.status.initialized && this.manager.actions.stop({ event: t, canceled: !0 }), this.cleanup();
  }
  cleanup() {
    const { controller: t } = this;
    this.controller = void 0, t && !t.signal.aborted && t.abort(), this.latest = {
      event: void 0,
      coordinates: void 0
    }, He(this, zo).forEach((n) => n()), He(this, zo).clear();
  }
  destroy() {
    this.cleanup(), this.listeners.clear();
  }
};
zo = /* @__PURE__ */ new WeakMap();
Cc.configure = Xi(Cc);
Cc.defaults = Mu;
var u1 = Cc;
function Tj(e) {
  return "sensor" in e;
}
function Pa(e) {
  e.preventDefault();
}
function jj() {
}
var lg = /* @__PURE__ */ new WeakSet();
function $j(e) {
  !e || lg.has(e) || (e.addEventListener("touchmove", jj, {
    capture: !1,
    passive: !1
  }), lg.add(e));
}
var Zo = {
  modifiers: [],
  plugins: [cj, l1, dj, r1, Nj],
  sensors: [u1, d1]
}, f1 = class extends oT {
  constructor(e = {}) {
    const t = xn(e.plugins, Zo.plugins), n = xn(e.sensors, Zo.sensors), r = xn(
      e.modifiers,
      Zo.modifiers
    );
    super(Lh(Pi({}, e), {
      plugins: [Rj, ea, Cl, ...t],
      sensors: n,
      modifiers: r
    }));
  }
}, h1, p1, Ou, Cr, Uh, Kh, Sl = class extends (Ou = Fn, p1 = [Ne], h1 = [Ne], Ou) {
  constructor(e, t) {
    var n = e, {
      element: r,
      effects: o = () => [],
      handle: s
    } = n, i = Bw(n, [
      "element",
      "effects",
      "handle"
    ]);
    super(
      Pi({
        effects: () => [
          ...o(),
          () => {
            var a, c;
            const { manager: l } = this;
            if (!l) return;
            const d = ((c = (a = this.sensors) == null ? void 0 : a.map(Ci)) != null ? c : [
              ...l.sensors
            ]).map((h) => {
              const p = h instanceof es ? h : l.registry.register(h.plugin), y = h instanceof es ? void 0 : h.options;
              return p.bind(this, y);
            });
            return function() {
              d.forEach((p) => p());
            };
          }
        ]
      }, i),
      t
    ), nt(this, Uh, mt(Cr, 8, this)), mt(Cr, 11, this), nt(this, Kh, mt(Cr, 12, this)), mt(Cr, 15, this), this.element = r, this.handle = s;
  }
};
Cr = ks(Ou);
Uh = /* @__PURE__ */ new WeakMap();
Kh = /* @__PURE__ */ new WeakMap();
fn(Cr, 4, "handle", p1, Sl, Uh);
fn(Cr, 4, "element", h1, Sl, Kh);
yo(Cr, Sl);
var m1, g1, Ru, Sr, qh, ld, v1, b1, di, Xh, Zh = class extends (Ru = Wn, g1 = [Ne], m1 = [Ne], Ru) {
  constructor(e, t) {
    var n = e, { element: r, effects: o = () => [] } = n, s = Bw(n, ["element", "effects"]);
    const { collisionDetector: i = Ww } = s, a = (l) => {
      const { manager: u, element: d } = this;
      if (!d || l === null) {
        this.shape = void 0;
        return;
      }
      if (!u) return;
      const h = new An(d), p = De(() => this.shape);
      return h && (p != null && p.equals(h)) ? p : (this.shape = h, h);
    }, c = vs(!1);
    super(
      Lh(Pi({}, s), {
        collisionDetector: i,
        effects: () => [
          ...o(),
          () => {
            const { element: l, manager: u } = this;
            if (!u) return;
            const { dragOperation: d } = u, { source: h } = d;
            c.value = !!(h && d.status.initialized && l && !this.disabled && this.accepts(h));
          },
          () => {
            const { element: l } = this;
            if (c.value && l) {
              const u = new xT(
                l,
                a
              );
              return () => {
                u.disconnect(), this.shape = void 0;
              };
            }
          },
          () => {
            var l;
            if ((l = this.manager) != null && l.dragOperation.status.initialized)
              return () => {
                this.shape = void 0;
              };
          }
        ]
      }),
      t
    ), nt(this, di), nt(this, qh, mt(Sr, 8, this)), mt(Sr, 11, this), nt(this, Xh, mt(Sr, 12, this)), mt(Sr, 15, this), this.element = r, this.refreshShape = () => a();
  }
  set element(e) {
    Wt(this, di, e, b1);
  }
  get element() {
    var e;
    return (e = this.proxy) != null ? e : He(this, di, v1);
  }
};
Sr = ks(Ru);
qh = /* @__PURE__ */ new WeakMap();
di = /* @__PURE__ */ new WeakSet();
Xh = /* @__PURE__ */ new WeakMap();
ld = fn(Sr, 20, "#element", g1, di, qh), v1 = ld.get, b1 = ld.set;
fn(Sr, 4, "proxy", m1, Zh, Xh);
yo(Sr, Zh);
function Fj(e) {
  return e != null && typeof e == "object" && "current" in e;
}
function ui(e) {
  var t;
  if (e != null)
    return Fj(e) ? (t = e.current) != null ? t : void 0 : e;
}
var Wj = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", Es = Wj ? $u : yn;
function Lj() {
  const e = ht(0)[1];
  return Me(() => {
    e((t) => t + 1);
  }, [e]);
}
function Vj(e, t) {
  const n = yt(/* @__PURE__ */ new Map()), r = Lj();
  return Es(() => {
    if (!e) {
      n.current.clear();
      return;
    }
    return un(() => {
      var o;
      let s = !1, i = !1;
      for (const a of n.current) {
        const [c] = a, l = De(() => a[1]), u = e[c];
        l !== u && (s = !0, n.current.set(c, u), i = (o = t == null ? void 0 : t(c, l, u)) != null ? o : !1);
      }
      s && (i ? queueMicrotask(() => bd(r)) : r());
    });
  }, [e]), Jr(
    () => e && new Proxy(e, {
      get(o, s) {
        const i = o[s];
        return n.current.set(s, i), i;
      }
    }),
    [e]
  );
}
function zj(e, t) {
  e();
}
function Oo(e) {
  const t = yt(e);
  return Es(() => {
    t.current = e;
  }, [e]), t;
}
function Mt(e, t, n = yn, r = Object.is) {
  const o = yt(e);
  n(() => {
    const s = o.current;
    r(e, s) || (o.current = e, t(e, s));
  }, [t, e]);
}
function dd(e, t) {
  const n = yt(ui(e));
  Es(() => {
    const r = ui(e);
    r !== n.current && (n.current = r, t(r));
  });
}
var dg = Object.getOwnPropertySymbols, Bj = Object.prototype.hasOwnProperty, Hj = Object.prototype.propertyIsEnumerable, Gj = (e, t) => {
  var n = {};
  for (var r in e)
    Bj.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && dg)
    for (var r of dg(e))
      t.indexOf(r) < 0 && Hj.call(e, r) && (n[r] = e[r]);
  return n;
}, Yj = new f1(), y1 = Di(
  Yj
), Uj = g2(
  Cg(({ children: e }, t) => {
    const [n, r] = ht(0), o = yt(null), s = yt(null), i = Jr(
      () => ({
        renderer: {
          get rendering() {
            var a;
            return (a = o.current) != null ? a : Promise.resolve();
          }
        },
        trackRendering(a) {
          o.current || (o.current = new Promise((c) => {
            s.current = c;
          })), v2(() => {
            a(), r((c) => c + 1);
          });
        }
      }),
      []
    );
    return Es(() => {
      var a;
      (a = s.current) == null || a.call(s), o.current = null;
    }, [e, n]), b2(t, () => i), null;
  })
), ud = [void 0, Mn];
function x1(e) {
  var t = e, {
    children: n,
    onCollision: r,
    onBeforeDragStart: o,
    onDragStart: s,
    onDragMove: i,
    onDragOver: a,
    onDragEnd: c
  } = t, l = Gj(t, [
    "children",
    "onCollision",
    "onBeforeDragStart",
    "onDragStart",
    "onDragMove",
    "onDragOver",
    "onDragEnd"
  ]);
  const u = yt(null), {
    plugins: d,
    modifiers: h,
    sensors: p
  } = l, y = xn(d, Zo.plugins), C = xn(p, Zo.sensors), x = xn(
    h,
    Zo.modifiers
  ), w = Oo(o), v = Oo(s), g = Oo(a), S = Oo(i), b = Oo(c), _ = Oo(r), k = Kj(() => {
    var M;
    return (M = l.manager) != null ? M : new f1(l);
  });
  return yn(() => {
    if (!u.current) throw new Error("Renderer not found");
    const { renderer: M, trackRendering: O } = u.current, { monitor: R } = k;
    k.renderer = M;
    const I = [
      R.addEventListener("beforedragstart", (N) => {
        const T = w.current;
        T && O(() => T(N, k));
      }),
      R.addEventListener(
        "dragstart",
        (N) => {
          var T;
          return (T = v.current) == null ? void 0 : T.call(v, N, k);
        }
      ),
      R.addEventListener("dragover", (N) => {
        const T = g.current;
        T && O(() => T(N, k));
      }),
      R.addEventListener("dragmove", (N) => {
        const T = S.current;
        T && O(() => T(N, k));
      }),
      R.addEventListener("dragend", (N) => {
        const T = b.current;
        T && O(() => T(N, k));
      }),
      R.addEventListener(
        "collision",
        (N) => {
          var T;
          return (T = _.current) == null ? void 0 : T.call(_, N, k);
        }
      )
    ];
    return () => I.forEach((N) => N());
  }, [k]), Mt(
    y,
    () => k && (k.plugins = y),
    ...ud
  ), Mt(
    C,
    () => k && (k.sensors = C),
    ...ud
  ), Mt(
    x,
    () => k && (k.modifiers = x),
    ...ud
  ), /* @__PURE__ */ f.jsxs(y1.Provider, { value: k, children: [
    /* @__PURE__ */ f.jsx(Uj, { ref: u, children: n }),
    n
  ] });
}
function Kj(e) {
  const t = yt(null);
  return t.current || (t.current = e()), m2(() => () => {
    var n;
    return (n = t.current) == null ? void 0 : n.destroy();
  }, []), t.current;
}
function qj() {
  return fi(y1);
}
function Xj(e) {
  var t;
  const n = (t = qj()) != null ? t : void 0, [r] = ht(() => e(n));
  return r.manager !== n && (r.manager = n), Es(r.register, [n, r]), r;
}
var Zj = Object.create, w1 = Object.defineProperty, Qj = Object.getOwnPropertyDescriptor, C1 = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), _l = (e) => {
  throw TypeError(e);
}, Jj = (e, t, n) => t in e ? w1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, e3 = (e) => {
  var t;
  return [, , , Zj((t = e == null ? void 0 : e[C1("metadata")]) != null ? t : null)];
}, S1 = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], _1 = (e) => e !== void 0 && typeof e != "function" ? _l("Function expected") : e, t3 = (e, t, n, r, o) => ({ kind: S1[e], name: t, metadata: r, addInitializer: (s) => n._ ? _l("Already initialized") : o.push(_1(s || null)) }), n3 = (e, t) => Jj(t, C1("metadata"), e[3]), r3 = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], i = s && s.length; o < i; o++) s[o].call(n);
  return r;
}, k1 = (e, t, n, r, o, s) => {
  for (var i, a, c, l, u = t & 7, d = !1, h = !1, p = 2, y = S1[u + 5], C = e[p] || (e[p] = []), x = (o = o.prototype, Qj(o, n)), w = r.length - 1; w >= 0; w--)
    c = t3(u, n, a = {}, e[3], C), c.static = d, c.private = h, l = c.access = { has: (v) => n in v }, l.get = (v) => v[n], i = (0, r[w])(x[y], c), a._ = 1, _1(i) && (x[y] = i);
  return x && w1(o, n, x), o;
}, E1 = (e, t, n) => t.has(e) || _l("Cannot " + n), o3 = (e, t, n) => (E1(e, t, "read from private field"), t.get(e)), s3 = (e, t, n) => t.has(e) ? _l("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), i3 = (e, t, n, r) => (E1(e, t, "write to private field"), t.set(e, n), n), Ts = class Du {
  /**
   * @param {number} Coordinate of the point on the horizontal axis
   * @param {number} Coordinate of the point on the vertical axis
   */
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  /**
   * Returns the delta between this point and another point.
   *
   * @param {Point} a - A point
   * @param {Point} b - Another point
   */
  static delta(t, n) {
    return new Du(t.x - n.x, t.y - n.y);
  }
  /**
   * Returns the distance (hypotenuse) between this point and another point.
   *
   * @param {Point} a - A point
   * @param {Point} b - Another point
   */
  static distance(t, n) {
    return Math.hypot(t.x - n.x, t.y - n.y);
  }
  /**
   * Returns true if both points are equal.
   *
   * @param {Point} a - A point
   * @param {Point} b - Another point
   */
  static equals(t, n) {
    return t.x === n.x && t.y === n.y;
  }
  static from({ x: t, y: n }) {
    return new Du(t, n);
  }
}, P1, M1, Nu, Qa, ta, Qh = class extends (Nu = vo, M1 = [tt], P1 = [tt], Nu) {
  constructor(e) {
    const t = Ts.from(e);
    super(t, (n, r) => Ts.equals(n, r)), r3(ta, 5, this), s3(this, Qa, 0), this.velocity = { x: 0, y: 0 };
  }
  get delta() {
    return Ts.delta(this.current, this.initial);
  }
  get direction() {
    const { current: e, previous: t } = this;
    if (!t) return null;
    const n = {
      x: e.x - t.x,
      y: e.y - t.y
    };
    return !n.x && !n.y ? null : Math.abs(n.x) > Math.abs(n.y) ? n.x > 0 ? "right" : "left" : n.y > 0 ? "down" : "up";
  }
  get current() {
    return super.current;
  }
  set current(e) {
    const { current: t } = this, n = Ts.from(e), r = {
      x: n.x - t.x,
      y: n.y - t.y
    }, o = Date.now(), s = o - o3(this, Qa), i = (a) => Math.round(a / s * 100);
    Xe(() => {
      i3(this, Qa, o), this.velocity = {
        x: i(r.x),
        y: i(r.y)
      }, super.current = n;
    });
  }
  reset(e = this.defaultValue) {
    super.reset(Ts.from(e)), this.velocity = { x: 0, y: 0 };
  }
};
ta = e3(Nu);
Qa = /* @__PURE__ */ new WeakMap();
k1(ta, 2, "delta", M1, Qh);
k1(ta, 2, "direction", P1, Qh);
n3(ta, Qh);
var O1 = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(O1 || {});
Object.values(O1);
var a3 = Object.create, R1 = Object.defineProperty, c3 = Object.defineProperties, l3 = Object.getOwnPropertyDescriptor, d3 = Object.getOwnPropertyDescriptors, Sc = Object.getOwnPropertySymbols, D1 = Object.prototype.hasOwnProperty, N1 = Object.prototype.propertyIsEnumerable, u3 = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), na = (e) => {
  throw TypeError(e);
}, Iu = (e, t, n) => t in e ? R1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, fd = (e, t) => {
  for (var n in t || (t = {}))
    D1.call(t, n) && Iu(e, n, t[n]);
  if (Sc)
    for (var n of Sc(t))
      N1.call(t, n) && Iu(e, n, t[n]);
  return e;
}, hd = (e, t) => c3(e, d3(t)), f3 = (e, t) => {
  var n = {};
  for (var r in e)
    D1.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Sc)
    for (var r of Sc(e))
      t.indexOf(r) < 0 && N1.call(e, r) && (n[r] = e[r]);
  return n;
}, h3 = (e) => {
  var t;
  return [, , , a3((t = void 0) != null ? t : null)];
}, I1 = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Js = (e) => e !== void 0 && typeof e != "function" ? na("Function expected") : e, p3 = (e, t, n, r, o) => ({ kind: I1[e], name: t, metadata: r, addInitializer: (s) => n._ ? na("Already initialized") : o.push(Js(s || null)) }), m3 = (e, t) => Iu(t, u3("metadata"), e[3]), Ma = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], i = s && s.length; o < i; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, A1 = (e, t, n, r, o, s) => {
  for (var i, a, c, l, u, d = t & 7, h = !1, p = !1, y = e.length + 1, C = I1[d + 5], x = e[y - 1] = [], w = e[y] || (e[y] = []), v = (o = o.prototype, l3({ get [n]() {
    return ei(this, s);
  }, set [n](S) {
    return Zr(this, s, S);
  } }, n)), g = r.length - 1; g >= 0; g--)
    l = p3(d, n, c = {}, e[3], w), l.static = h, l.private = p, u = l.access = { has: (S) => n in S }, u.get = (S) => S[n], u.set = (S, b) => S[n] = b, a = (0, r[g])({ get: v.get, set: v.set }, l), c._ = 1, a === void 0 ? Js(a) && (v[C] = a) : typeof a != "object" || a === null ? na("Object expected") : (Js(i = a.get) && (v.get = i), Js(i = a.set) && (v.set = i), Js(i = a.init) && x.unshift(i));
  return v && R1(o, n, v), o;
}, T1 = (e, t, n) => t.has(e) || na("Cannot " + n), ei = (e, t, n) => (T1(e, t, "read from private field"), t.get(e)), js = (e, t, n) => t.has(e) ? na("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Zr = (e, t, n, r) => (T1(e, t, "write to private field"), t.set(e, n), n);
function _r(e) {
  return e instanceof tp || e instanceof W1;
}
var Oa = 10, g3 = class extends At {
  constructor(e) {
    super(e);
    const t = un(() => {
      const { dragOperation: r } = e;
      if (Ei(r.activatorEvent) && _r(r.source) && r.status.initialized) {
        const o = e.registry.plugins.get(ea);
        if (o)
          return o.disable(), () => o.enable();
      }
    }), n = e.monitor.addEventListener(
      "dragmove",
      (r, o) => {
        queueMicrotask(() => {
          if (this.disabled || r.defaultPrevented || !r.nativeEvent)
            return;
          const { dragOperation: s } = o;
          if (!Ei(r.nativeEvent) || !_r(s.source) || !s.shape)
            return;
          const { actions: i, collisionObserver: a, registry: c } = o, { by: l } = r;
          if (!l)
            return;
          const u = v3(l), { source: d, target: h } = s, { center: p } = s.shape.current, y = [], C = [];
          Xe(() => {
            for (const b of c.droppables) {
              const { id: _ } = b;
              if (!b.accepts(d) || _ === (h == null ? void 0 : h.id) && _r(b) || !b.element)
                continue;
              let k = b.shape;
              const M = new An(b.element, {
                getBoundingClientRect: (O) => _i(O, void 0, 0.2)
              });
              !M.height || !M.width || (u == "down" && p.y + Oa < M.center.y || u == "up" && p.y - Oa > M.center.y || u == "left" && p.x - Oa > M.center.x || u == "right" && p.x + Oa < M.center.x) && (y.push(b), b.shape = M, C.push(() => b.shape = k));
            }
          }), r.preventDefault(), a.disable();
          const x = a.computeCollisions(
            y,
            UT
          );
          Xe(() => C.forEach((b) => b()));
          const [w] = x;
          if (!w)
            return;
          const { id: v } = w, { index: g, group: S } = d.sortable;
          i.setDropTarget(v).then(() => {
            const { source: b, target: _, shape: k } = s;
            if (!b || !_r(b) || !k)
              return;
            const {
              index: M,
              group: O,
              target: R
            } = b.sortable, I = g !== M || S !== O, N = I ? R : _ == null ? void 0 : _.element;
            if (!N) return;
            $w(N);
            const T = new An(N);
            if (!T)
              return;
            const V = $n.delta(
              T,
              $n.from(k.current.boundingRectangle),
              b.alignment
            );
            i.move({
              by: V
            }), I ? i.setDropTarget(b.id).then(() => a.enable()) : a.enable();
          });
        });
      }
    );
    this.destroy = () => {
      n(), t();
    };
  }
};
function v3(e) {
  const { x: t, y: n } = e;
  if (t > 0)
    return "right";
  if (t < 0)
    return "left";
  if (n > 0)
    return "down";
  if (n < 0)
    return "up";
}
var b3 = Object.defineProperty, y3 = Object.defineProperties, x3 = Object.getOwnPropertyDescriptors, ug = Object.getOwnPropertySymbols, w3 = Object.prototype.hasOwnProperty, C3 = Object.prototype.propertyIsEnumerable, fg = (e, t, n) => t in e ? b3(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Ro = (e, t) => {
  for (var n in t || (t = {}))
    w3.call(t, n) && fg(e, n, t[n]);
  if (ug)
    for (var n of ug(t))
      C3.call(t, n) && fg(e, n, t[n]);
  return e;
}, Do = (e, t) => y3(e, x3(t));
function S3(e, t, n) {
  if (t === n)
    return e;
  const r = e.slice();
  return r.splice(n, 0, r.splice(t, 1)[0]), r;
}
function Ra(e, t) {
  const n = String(t);
  return Object.prototype.hasOwnProperty.call(e, n) ? n : void 0;
}
function pd(e) {
  return "initialIndex" in e && typeof e.initialIndex == "number" && "index" in e && typeof e.index == "number";
}
function _3(e, t, n) {
  var r, o;
  const { source: s, target: i, canceled: a } = t.operation;
  if (!s || !i || a)
    return "preventDefault" in t && t.preventDefault(), e;
  const c = (g, S) => g === S || g !== null && typeof g == "object" && "id" in g && g.id === S;
  if (Array.isArray(e)) {
    const g = e.findIndex((b) => c(b, s.id)), S = e.findIndex((b) => c(b, i.id));
    if (g === -1 || S === -1) {
      if (pd(s)) {
        const b = s.initialIndex, _ = s.index;
        return b === _ || b < 0 || b >= e.length ? ("preventDefault" in t && t.preventDefault(), e) : n(e, b, _);
      }
      return e;
    }
    if (!a && "index" in s && typeof s.index == "number") {
      const b = s.index;
      if (b !== g)
        return n(e, g, b);
    }
    return n(e, g, S);
  }
  const l = Object.entries(e);
  let u = -1, d, h = -1, p;
  for (const [g, S] of l)
    if (u === -1 && (u = S.findIndex((b) => c(b, s.id)), u !== -1 && (d = g)), h === -1 && (h = S.findIndex((b) => c(b, i.id)), h !== -1 && (p = g)), u !== -1 && h !== -1)
      break;
  if (u === -1 && pd(s)) {
    const g = s.initialGroup == null ? void 0 : Ra(e, s.initialGroup), S = s.initialIndex, b = s.group == null ? void 0 : Ra(e, s.group), _ = s.index;
    if (g == null || b == null || g === b && S === _)
      return "preventDefault" in t && t.preventDefault(), e;
    if (g === b)
      return Do(Ro({}, e), {
        [g]: n(e[g], S, _)
      });
    const k = e[g][S];
    return Do(Ro({}, e), {
      [g]: [
        ...e[g].slice(0, S),
        ...e[g].slice(S + 1)
      ],
      [b]: [
        ...e[b].slice(0, _),
        k,
        ...e[b].slice(_)
      ]
    });
  }
  if (!s.manager) return e;
  const { dragOperation: y } = s.manager, C = (o = (r = y.shape) == null ? void 0 : r.current.center) != null ? o : y.position.current;
  if (p == null) {
    const g = Ra(e, i.id);
    if (g != null) {
      const S = i.shape && C.y > i.shape.center.y ? e[g].length : 0;
      p = g, h = S;
    }
  }
  if (d == null || p == null || d === p && u === h) {
    if (d != null && d === p && u === h && pd(s)) {
      const g = s.group == null ? void 0 : Ra(e, s.group), S = s.group != null && g !== d, b = s.index !== u;
      if (S || b) {
        const _ = s.group == null ? d : g;
        if (_ != null) {
          if (d === _)
            return Do(Ro({}, e), {
              [d]: n(
                e[d],
                u,
                s.index
              )
            });
          const k = e[d][u];
          return Do(Ro({}, e), {
            [d]: [
              ...e[d].slice(0, u),
              ...e[d].slice(u + 1)
            ],
            [_]: [
              ...e[_].slice(0, s.index),
              k,
              ...e[_].slice(s.index)
            ]
          });
        }
      }
    }
    return "preventDefault" in t && t.preventDefault(), e;
  }
  if (d === p)
    return Do(Ro({}, e), {
      [d]: n(e[d], u, h)
    });
  const w = i.shape && Math.round(C.y) > Math.round(i.shape.center.y) ? 1 : 0, v = e[d][u];
  return Do(Ro({}, e), {
    [d]: [
      ...e[d].slice(0, u),
      ...e[d].slice(u + 1)
    ],
    [p]: [
      ...e[p].slice(0, h + w),
      v,
      ...e[p].slice(h + w)
    ]
  });
}
function k3(e, t) {
  return _3(e, t, S3);
}
function hg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [, n] of e)
    for (const r of n)
      t.set(r.id, r.index);
  return t;
}
function pg(e, t, n) {
  var r;
  for (const [o, s] of t)
    for (const i of s) {
      const a = e.get(i.id);
      if (i.index !== a || i.group !== o || !((r = n.get(o)) != null && r.has(i)))
        return !0;
    }
  return !1;
}
var mg = "__default__", E3 = class extends At {
  constructor(e) {
    super(e);
    const t = () => {
      const r = /* @__PURE__ */ new Map();
      for (const o of e.registry.droppables)
        if (o instanceof tp) {
          const { sortable: s } = o, { group: i } = s;
          let a = r.get(i);
          a || (a = /* @__PURE__ */ new Set(), r.set(i, a)), a.add(s);
        }
      return r;
    }, n = [
      e.monitor.addEventListener("dragover", (r, o) => {
        if (this.disabled)
          return;
        const { dragOperation: s } = o, { source: i, target: a } = s;
        if (!_r(i) || !_r(a) || i.sortable === a.sortable)
          return;
        const c = t(), l = hg(c), u = i.sortable.group === a.sortable.group, d = c.get(i.sortable.group), h = u ? d : c.get(a.sortable.group);
        !d || !h || queueMicrotask(() => {
          r.defaultPrevented || o.renderer.rendering.then(() => {
            var p, y;
            const C = t();
            if (pg(l, c, C))
              return;
            const x = i.sortable.element, w = a.sortable.element;
            if (!w || !x || !u && a.id === i.sortable.group)
              return;
            const v = Da(d), g = u ? v : Da(h), S = (p = i.sortable.group) != null ? p : mg, b = (y = a.sortable.group) != null ? y : mg, _ = {
              [S]: v,
              [b]: g
            }, k = k3(_, r);
            if (_ === k) return;
            const M = k[b].indexOf(i.sortable), O = k[b].indexOf(a.sortable);
            o.collisionObserver.disable(), gg(x, M, w, O), Xe(() => {
              for (const [R, I] of k[S].entries())
                I.index = R;
              if (!u)
                for (const [R, I] of k[b].entries())
                  I.group = a.sortable.group, I.index = R;
            }), o.actions.setDropTarget(i.id).then(() => o.collisionObserver.enable());
          });
        });
      }),
      e.monitor.addEventListener("dragend", (r, o) => {
        if (!r.canceled)
          return;
        const { dragOperation: s } = o, { source: i } = s;
        _r(i) && (i.sortable.initialIndex === i.sortable.index && i.sortable.initialGroup === i.sortable.group || queueMicrotask(() => {
          const a = t(), c = hg(a), l = a.get(
            i.sortable.initialGroup
          );
          l && o.renderer.rendering.then(() => {
            const u = t();
            if (pg(c, a, u))
              return;
            const d = Da(l), h = Da(
              l,
              M3
            ), p = i.sortable.element, y = h.indexOf(i.sortable), C = d[y], x = C == null ? void 0 : C.element;
            !C || !x || !p || (gg(p, C.index, x, i.index), Xe(() => {
              for (const w of a.values()) {
                const v = Array.from(w).values();
                for (const g of v)
                  g.index = g.initialIndex, g.group = g.initialGroup;
              }
            }));
          });
        }));
      })
    ];
    this.destroy = () => {
      for (const r of n)
        r();
    };
  }
};
function gg(e, t, n, r) {
  const o = r < t ? "afterend" : "beforebegin";
  n.insertAdjacentElement(o, e);
}
function P3(e, t) {
  return e.index - t.index;
}
function M3(e, t) {
  return e.initialIndex - t.initialIndex;
}
function Da(e, t = P3) {
  return Array.from(e).sort(t);
}
var vg = [
  g3,
  E3
], j1 = {
  duration: 250,
  easing: "cubic-bezier(0.25, 1, 0.5, 1)",
  idle: !1
};
function bg(e) {
  var t, n;
  return typeof e == "boolean" ? {
    draggable: e,
    droppable: e
  } : {
    draggable: (t = e == null ? void 0 : e.draggable) != null ? t : !1,
    droppable: (n = e == null ? void 0 : e.droppable) != null ? n : !1
  };
}
var Na = new O5(), $1, F1, kr, Jh, ti, ni, ep, Bo;
F1 = [Ne], $1 = [Ne];
var kl = class {
  constructor(e, t) {
    js(this, Jh, Ma(kr, 8, this)), Ma(kr, 11, this), js(this, ti), js(this, ni), js(this, ep, Ma(kr, 12, this)), Ma(kr, 15, this), js(this, Bo), this.register = () => (Xe(() => {
      var y, C;
      (y = this.manager) == null || y.registry.register(this.droppable), (C = this.manager) == null || C.registry.register(this.draggable);
    }), () => this.unregister()), this.unregister = () => {
      Xe(() => {
        var y, C;
        (y = this.manager) == null || y.registry.unregister(this.droppable), (C = this.manager) == null || C.registry.unregister(this.draggable);
      });
    }, this.destroy = () => {
      Xe(() => {
        this.droppable.destroy(), this.draggable.destroy();
      });
    };
    var n = e, {
      effects: r = () => [],
      disabled: o,
      group: s,
      index: i,
      sensors: a,
      type: c,
      transition: l = j1,
      plugins: u
    } = n, d = f3(n, [
      "effects",
      "disabled",
      "group",
      "index",
      "sensors",
      "type",
      "transition",
      "plugins"
    ]);
    const h = xn(u, vg), p = bg(o);
    this.droppable = new tp(
      hd(fd({}, d), { disabled: p.droppable }),
      t,
      this
    ), this.draggable = new W1(
      hd(fd({}, d), {
        disabled: p.draggable,
        plugins: h,
        effects: () => [
          () => {
            var y, C, x;
            const w = (y = this.manager) == null ? void 0 : y.dragOperation.status;
            w != null && w.initializing && this.id === ((x = (C = this.manager) == null ? void 0 : C.dragOperation.source) == null ? void 0 : x.id) && Na.clear(this.manager), w != null && w.dragging && Na.set(
              this.manager,
              this.id,
              De(() => ({
                initialIndex: this.index,
                initialGroup: this.group
              }))
            );
          },
          () => {
            const { index: y, group: C, manager: x } = this, w = ei(this, ni), v = ei(this, ti);
            (y !== w || C !== v) && (Zr(this, ni, y), Zr(this, ti, C), this.animate());
          },
          () => {
            var y, C;
            const { target: x } = this, { isDragSource: w } = this.draggable;
            ((C = (y = this.draggable.pluginConfig(r1)) == null ? void 0 : y.feedback) != null ? C : "default") === "move" && w && (this.droppable.disabled = !x);
          },
          ...r()
        ],
        type: c,
        sensors: a
      }),
      t,
      this
    ), Zr(this, Bo, d.element), this.manager = t, this.index = i, Zr(this, ni, i), this.group = s, Zr(this, ti, s), this.type = c, this.transition = l;
  }
  get initialIndex() {
    var e, t;
    return (t = (e = Na.get(this.manager, this.id)) == null ? void 0 : e.initialIndex) != null ? t : this.index;
  }
  get initialGroup() {
    var e, t;
    return (t = (e = Na.get(this.manager, this.id)) == null ? void 0 : e.initialGroup) != null ? t : this.group;
  }
  animate() {
    De(() => {
      const { manager: e, transition: t } = this, { shape: n } = this.droppable;
      if (!e) return;
      const { idle: r } = e.dragOperation.status;
      !n || !t || r && !t.idle || e.renderer.rendering.then(() => {
        const { element: o } = this;
        if (!o)
          return;
        for (const u of o.getAnimations())
          "transitionProperty" in u && (u.transitionProperty === "transform" || u.transitionProperty === "translate" || u.transitionProperty === "scale") && u.cancel();
        const s = this.refreshShape();
        if (!s)
          return;
        const i = {
          x: n.boundingRectangle.left - s.boundingRectangle.left,
          y: n.boundingRectangle.top - s.boundingRectangle.top
        }, { translate: a } = Gn(o), c = tg(o, a, !1), l = tg(o, a);
        if (i.x || i.y) {
          const u = $h(en(o)) ? hd(fd({}, t), { duration: 0 }) : t;
          Fw({
            element: o,
            keyframes: {
              translate: [
                `${c.x + i.x}px ${c.y + i.y}px ${c.z}`,
                `${l.x}px ${l.y}px ${l.z}`
              ]
            },
            options: u
          }).then(() => {
            e.dragOperation.status.dragging || (this.droppable.shape = void 0);
          });
        }
      });
    });
  }
  get manager() {
    return this.draggable.manager;
  }
  set manager(e) {
    Xe(() => {
      this.draggable.manager = e, this.droppable.manager = e;
    });
  }
  set element(e) {
    Xe(() => {
      const t = ei(this, Bo), n = this.droppable.element, r = this.draggable.element;
      (!n || n === t) && (this.droppable.element = e), (!r || r === t) && (this.draggable.element = e), Zr(this, Bo, e);
    });
  }
  get element() {
    var e, t;
    const n = ei(this, Bo);
    if (n)
      return (t = (e = mu.get(n)) != null ? e : n) != null ? t : this.droppable.element;
  }
  set target(e) {
    this.droppable.element = e;
  }
  get target() {
    return this.droppable.element;
  }
  set source(e) {
    this.draggable.element = e;
  }
  get source() {
    return this.draggable.element;
  }
  get disabled() {
    const { disabled: e } = this.draggable, { disabled: t } = this.droppable;
    return e === t ? e : { draggable: e, droppable: t };
  }
  set plugins(e) {
    this.draggable.plugins = xn(e, vg);
  }
  set disabled(e) {
    const t = bg(e);
    Xe(() => {
      this.droppable.disabled = t.droppable, this.draggable.disabled = t.draggable;
    });
  }
  set data(e) {
    Xe(() => {
      this.droppable.data = e, this.draggable.data = e;
    });
  }
  set handle(e) {
    this.draggable.handle = e;
  }
  set id(e) {
    this.droppable.id = e, this.draggable.id = e;
  }
  get id() {
    return this.droppable.id;
  }
  set sensors(e) {
    this.draggable.sensors = e;
  }
  set modifiers(e) {
    this.draggable.modifiers = e;
  }
  set collisionPriority(e) {
    this.droppable.collisionPriority = e;
  }
  set collisionDetector(e) {
    this.droppable.collisionDetector = e ?? Ww;
  }
  set alignment(e) {
    this.draggable.alignment = e;
  }
  get alignment() {
    return this.draggable.alignment;
  }
  set type(e) {
    Xe(() => {
      this.droppable.type = e, this.draggable.type = e;
    });
  }
  get type() {
    return this.draggable.type;
  }
  set accept(e) {
    this.droppable.accept = e;
  }
  get accept() {
    return this.droppable.accept;
  }
  get isDropTarget() {
    return this.droppable.isDropTarget;
  }
  /**
   * A boolean indicating whether the sortable item is the source of a drag operation.
   */
  get isDragSource() {
    return this.draggable.isDragSource;
  }
  /**
   * A boolean indicating whether the sortable item is being dragged.
   */
  get isDragging() {
    return this.draggable.isDragging;
  }
  /**
   * A boolean indicating whether the sortable item is being dropped.
   */
  get isDropping() {
    return this.draggable.isDropping;
  }
  get status() {
    return this.draggable.status;
  }
  refreshShape() {
    return this.droppable.refreshShape();
  }
  accepts(e) {
    return this.droppable.accepts(e);
  }
};
kr = h3();
Jh = /* @__PURE__ */ new WeakMap();
ti = /* @__PURE__ */ new WeakMap();
ni = /* @__PURE__ */ new WeakMap();
ep = /* @__PURE__ */ new WeakMap();
Bo = /* @__PURE__ */ new WeakMap();
A1(kr, 4, "index", F1, kl, Jh);
A1(kr, 4, "group", $1, kl, ep);
m3(kr, kl);
var W1 = class extends Sl {
  constructor(e, t, n) {
    super(e, t), this.sortable = n;
  }
  get index() {
    return this.sortable.index;
  }
  get initialIndex() {
    return this.sortable.initialIndex;
  }
  get group() {
    return this.sortable.group;
  }
  get initialGroup() {
    return this.sortable.initialGroup;
  }
}, tp = class extends Zh {
  constructor(e, t, n) {
    super(e, t), this.sortable = n;
  }
  get index() {
    return this.sortable.index;
  }
  get group() {
    return this.sortable.group;
  }
}, O3 = Object.defineProperty, R3 = Object.defineProperties, D3 = Object.getOwnPropertyDescriptors, yg = Object.getOwnPropertySymbols, N3 = Object.prototype.hasOwnProperty, I3 = Object.prototype.propertyIsEnumerable, xg = (e, t, n) => t in e ? O3(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, md = (e, t) => {
  for (var n in t || (t = {}))
    N3.call(t, n) && xg(e, n, t[n]);
  if (yg)
    for (var n of yg(t))
      I3.call(t, n) && xg(e, n, t[n]);
  return e;
}, A3 = (e, t) => R3(e, D3(t));
function L1(e) {
  const {
    accept: t,
    collisionDetector: n,
    collisionPriority: r,
    id: o,
    data: s,
    element: i,
    handle: a,
    index: c,
    group: l,
    disabled: u,
    modifiers: d,
    sensors: h,
    target: p,
    type: y,
    plugins: C
  } = e, x = md(md({}, j1), e.transition), w = Xj((g) => new kl(
    A3(md({}, e), {
      transition: x,
      register: !1,
      handle: ui(a),
      element: ui(i),
      target: ui(p)
    }),
    g
  )), v = Vj(w, T3);
  return Mt(o, () => w.id = o), Es(() => {
    Xe(() => {
      w.group = l, w.index = c;
    });
  }, [w, l, c]), Mt(y, () => w.type = y), Mt(
    t,
    () => w.accept = t,
    void 0,
    Mn
  ), Mt(s, () => s && (w.data = s)), Mt(
    c,
    () => {
      var g;
      (g = w.manager) != null && g.dragOperation.status.idle && (x != null && x.idle) && w.refreshShape();
    },
    zj
  ), dd(a, (g) => w.handle = g), dd(i, (g) => w.element = g), dd(p, (g) => w.target = g), Mt(
    u,
    () => w.disabled = u ?? !1,
    void 0,
    Mn
  ), Mt(
    h,
    () => w.sensors = h,
    void 0,
    Mn
  ), Mt(
    n,
    () => w.collisionDetector = n
  ), Mt(
    r,
    () => w.collisionPriority = r
  ), Mt(
    C,
    () => w.plugins = C,
    void 0,
    Mn
  ), Mt(
    x,
    () => w.transition = x,
    void 0,
    Mn
  ), Mt(
    d,
    () => w.modifiers = d,
    void 0,
    Mn
  ), Mt(
    e.alignment,
    () => w.alignment = e.alignment
  ), {
    sortable: v,
    get isDragging() {
      return v.isDragging;
    },
    get isDropping() {
      return v.isDropping;
    },
    get isDragSource() {
      return v.isDragSource;
    },
    get isDropTarget() {
      return v.isDropTarget;
    },
    handleRef: Me(
      (g) => {
        w.handle = g ?? void 0;
      },
      [w]
    ),
    ref: Me(
      (g) => {
        var S, b;
        !g && ((S = w.element) != null && S.isConnected) && !((b = w.manager) != null && b.dragOperation.status.idle) || (w.element = g ?? void 0);
      },
      [w]
    ),
    sourceRef: Me(
      (g) => {
        var S, b;
        !g && ((S = w.source) != null && S.isConnected) && !((b = w.manager) != null && b.dragOperation.status.idle) || (w.source = g ?? void 0);
      },
      [w]
    ),
    targetRef: Me(
      (g) => {
        var S, b;
        !g && ((S = w.target) != null && S.isConnected) && !((b = w.manager) != null && b.dragOperation.status.idle) || (w.target = g ?? void 0);
      },
      [w]
    )
  };
}
function T3(e, t, n) {
  return !!(e === "isDragSource" && !n && t);
}
const V1 = E.createContext(null), j3 = () => {
  const e = E.useContext(V1);
  if (!e)
    throw new Error("Sortable.Item must be rendered inside Sortable.Container");
  return e;
}, $3 = (e) => Ay(e, "Sortable.Container");
function F3({
  value: e,
  onValueChange: t,
  getItemValue: n = $3,
  disabled: r = !1,
  className: o,
  children: s
}, i) {
  const a = E.useMemo(
    () => e.map((u) => n(u)),
    [e, n]
  ), c = E.useMemo(() => {
    const u = /* @__PURE__ */ new Map();
    a.forEach((p, y) => u.set(p, y));
    const d = (p) => u.get(p) ?? -1;
    return { getIndex: d, moveItem: (p, y) => {
      const C = d(p), x = C + y;
      if (C < 0 || x < 0 || x >= e.length)
        return;
      const w = [...e], [v] = w.splice(C, 1);
      v !== void 0 && (w.splice(x, 0, v), t(w));
    }, count: a.length, disabled: r };
  }, [a, e, t, r]), l = (u) => {
    const d = f5(a, u);
    if (d === a)
      return;
    const h = /* @__PURE__ */ new Map();
    e.forEach((y) => h.set(n(y), y));
    const p = [];
    d.forEach((y) => {
      const C = h.get(y);
      C !== void 0 && p.push(C);
    }), t(p);
  };
  return /* @__PURE__ */ f.jsx(V1.Provider, { value: c, children: /* @__PURE__ */ f.jsx(x1, { onDragEnd: l, children: /* @__PURE__ */ f.jsx("ul", { ref: i, className: A("gap-xs flex flex-col", o), children: s }) }) });
}
const z1 = E.forwardRef(F3);
z1.displayName = "Sortable.Container";
const B1 = E.forwardRef(
  ({
    value: e,
    disabled: t = !1,
    showMoveButtons: n = !0,
    actions: r,
    ariaLabels: o,
    className: s,
    children: i
  }, a) => {
    const {
      getIndex: c,
      moveItem: l,
      count: u,
      disabled: d
    } = j3(), h = c(e), p = t || d, { ref: y, isDragging: C } = L1({
      id: e,
      index: h,
      disabled: p
    }), x = (o == null ? void 0 : o.moveUp) ?? "Move up", w = (o == null ? void 0 : o.moveDown) ?? "Move down";
    return /* @__PURE__ */ f.jsxs(
      "li",
      {
        ref: (v) => {
          y(v), typeof a == "function" ? a(v) : a && (a.current = v);
        },
        "data-dragging": C || void 0,
        className: A(
          `rounded-sm p-2 gap-xxs border-interactive-default bg-surface-primary
          hover:border-interactive-hover flex cursor-grab items-center border
          transition-colors`,
          s
        ),
        children: [
          /* @__PURE__ */ f.jsx(kg, { size: 16, className: "text-shape-light" }),
          /* @__PURE__ */ f.jsx("div", { className: "min-w-0 flex-1", children: i }),
          (n || r) && /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex shrink-0 items-center", children: [
            n && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
              /* @__PURE__ */ f.jsx(Jt, { content: x, disableHoverableContent: !0, children: /* @__PURE__ */ f.jsx(
                Ke,
                {
                  intent: "tertiary",
                  size: "icon",
                  icon: I2,
                  "aria-label": x,
                  className: "h-6 w-6",
                  disabled: p || h <= 0,
                  onClick: () => l(e, -1)
                }
              ) }),
              /* @__PURE__ */ f.jsx(Jt, { content: w, disableHoverableContent: !0, children: /* @__PURE__ */ f.jsx(
                Ke,
                {
                  intent: "tertiary",
                  size: "icon",
                  icon: Ni,
                  "aria-label": w,
                  className: "h-6 w-6",
                  disabled: p || h < 0 || h >= u - 1,
                  onClick: () => l(e, 1)
                }
              ) })
            ] }),
            r
          ] })
        ]
      }
    );
  }
);
B1.displayName = "Sortable.Item";
const P6 = {
  Container: z1,
  Item: B1
}, W3 = ve(
  `px-xs py-xxs text-interactive-inverse inline-flex max-w-full items-center
  rounded-full`,
  {
    variants: {
      size: {
        sm: "text-sm leading-none",
        md: "leading-none"
      },
      hasRemove: {
        true: "gap-xxs",
        false: ""
      },
      hasIndicator: {
        true: "gap-xxs",
        false: ""
      },
      level: {
        success: "bg-status-success",
        inProgress: "bg-status-inprogress",
        queue: "bg-status-queue",
        alert: "bg-status-alert",
        warning: "bg-status-warning",
        neutral: "bg-status-neutral",
        undefined: ""
      },
      indicator: {
        valid: "bg-status-success",
        invalid: "bg-interactive-disabled text-body-secondary",
        undefined: ""
      }
    },
    defaultVariants: {
      size: "md",
      hasRemove: !1,
      hasIndicator: !1,
      level: void 0,
      indicator: void 0
    }
  }
), L3 = ve("h-2 w-2 rounded-full", {
  variants: {
    indicator: {
      valid: "bg-shape-accent-lime-soft",
      invalid: "bg-shape-light"
    }
  }
}), M6 = ({
  children: e,
  className: t,
  level: n,
  customColor: r,
  size: o = "md",
  onRemove: s,
  indicator: i
}) => {
  const a = !!i;
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      className: A(
        W3({
          size: o,
          hasRemove: !!s,
          hasIndicator: a,
          level: i ? void 0 : n,
          indicator: i
        }),
        t
      ),
      style: !i && r ? {
        backgroundColor: `var(${r})`
      } : void 0,
      children: [
        a && i && /* @__PURE__ */ f.jsx("div", { className: L3({ indicator: i }) }),
        /* @__PURE__ */ f.jsx("div", { className: "truncate", children: e }),
        !!s && /* @__PURE__ */ f.jsx(
          "button",
          {
            className: A(
              `bg-interactive-neutral-default h-3 w-3 flex cursor-pointer
            items-center justify-center rounded-full`
            ),
            onClick: s,
            children: /* @__PURE__ */ f.jsxs(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                className: "text-shape-primary h-2 w-2",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: [
                  /* @__PURE__ */ f.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                  /* @__PURE__ */ f.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                ]
              }
            )
          }
        )
      ]
    }
  );
}, V3 = E.forwardRef(
  ({
    className: e,
    steps: t,
    currentStep: n,
    showLabels: r = !0,
    variant: o = "linear",
    ...s
  }, i) => {
    const a = E.useMemo(() => n !== void 0 ? t.map((c, l) => ({
      ...c,
      status: l < n ? "completed" : l === n ? "active" : "upcoming"
    })) : t, [t, n]);
    return o === "radial" ? /* @__PURE__ */ f.jsx(
      H1,
      {
        ref: i,
        className: e,
        steps: a,
        currentStep: n,
        showLabels: r,
        ...s
      }
    ) : /* @__PURE__ */ f.jsxs("div", { ref: i, className: A("px-xxl w-full", e), ...s, children: [
      /* @__PURE__ */ f.jsx("div", { className: "gap-sm flex items-center", children: a.map((c, l) => /* @__PURE__ */ f.jsxs(E.Fragment, { children: [
        /* @__PURE__ */ f.jsxs("div", { className: "relative flex flex-col items-center", children: [
          /* @__PURE__ */ f.jsx(
            "div",
            {
              className: "size-5 flex flex-col items-center justify-center",
              children: /* @__PURE__ */ f.jsx(
                "div",
                {
                  className: A(
                    `relative box-content flex items-center justify-center
                      rounded-full transition-colors`,
                    c.status === "completed" ? `bg-shape-interactive-primary-default
                          text-interactive-inverse size-4.5` : void 0,
                    c.status === "active" ? `bg-shape-interactive-primary-default
                          text-interactive-inverse
                          ring-shape-interactive-primary-active/20 size-2.5
                          ring-4` : void 0,
                    c.status === "upcoming" ? `bg-shape-interactive-disabled text-body-primary
                          size-2.5` : void 0
                  ),
                  children: c.status === "completed" && /* @__PURE__ */ f.jsx(
                    Sg,
                    {
                      className: "text-interactive-inverse h-2.5 w-2.5"
                    }
                  )
                }
              )
            }
          ),
          r && /* @__PURE__ */ f.jsx(
            "div",
            {
              className: A(
                `max-w-20 mt-1.5 absolute top-full min-w-max text-center
                      break-words transition-colors`,
                c.status === "completed" || c.status === "active" ? "text-body-primary font-medium" : void 0,
                c.status === "upcoming" ? "text-body-primary" : void 0
              ),
              children: c.label
            }
          )
        ] }),
        l < a.length - 1 && /* @__PURE__ */ f.jsx(
          "div",
          {
            className: A(
              "h-0.25 flex-1 transition-colors",
              c.status === "completed" ? "bg-interactive-primary-default" : "bg-shape-accent-gray-soft"
            )
          }
        )
      ] }, c.id)) }),
      r && /* @__PURE__ */ f.jsx("div", { className: "h-8" })
    ] });
  }
), H1 = E.forwardRef(({ className: e, steps: t, currentStep: n, ...r }, o) => {
  const s = t.length, i = n !== void 0 ? n : t.findIndex((p) => p.status === "active"), a = Math.max(
    0,
    Math.min(i, s - 1)
  ), c = t[a] || t[0], l = s > 0 ? (a + 1) / s * 100 : 0, u = 2 * Math.PI * 24, d = u, h = u - l / 100 * u;
  return /* @__PURE__ */ f.jsx("div", { ref: o, className: A("space-y-6", e), ...r, children: /* @__PURE__ */ f.jsxs("div", { className: "gap-md px-xxl mb-28 flex items-center", children: [
    /* @__PURE__ */ f.jsx("div", { className: "h-13 w-13 flex flex-shrink-0", children: /* @__PURE__ */ f.jsxs("div", { className: "relative h-full w-full", children: [
      /* @__PURE__ */ f.jsxs(
        "svg",
        {
          width: "52",
          height: "52",
          viewBox: "0 0 52 52",
          className: "-rotate-90 transform",
          children: [
            /* @__PURE__ */ f.jsx(
              "circle",
              {
                cx: "26",
                cy: "26",
                r: "24",
                fill: "none",
                className: "stroke-shape-accent-gray-soft stroke-[4]"
              }
            ),
            /* @__PURE__ */ f.jsx(
              "circle",
              {
                cx: "26",
                cy: "26",
                r: "24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "4",
                strokeDasharray: d,
                strokeDashoffset: h,
                strokeLinecap: "round",
                className: `text-interactive-primary-default ease-in-out
                  transition-all duration-500`
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ f.jsx("div", { className: "inset-0 absolute flex items-center justify-center", children: /* @__PURE__ */ f.jsx("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ f.jsxs(
        "svg",
        {
          width: "24",
          height: "20",
          viewBox: "0 0 24 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          children: [
            /* @__PURE__ */ f.jsx(
              "text",
              {
                x: "5",
                y: "9",
                fill: "currentColor",
                dominantBaseline: "central",
                textAnchor: "middle",
                className: `text-interactive-primary-default text-lg
                      font-bold`,
                children: a + 1
              }
            ),
            /* @__PURE__ */ f.jsx(
              "path",
              {
                d: "M17.5 6.5L11 18",
                stroke: "currentColor",
                className: "text-shape-accent-gray-soft stroke-1"
              }
            ),
            /* @__PURE__ */ f.jsx(
              "text",
              {
                x: "19.5",
                y: "14",
                fill: "currentColor",
                dominantBaseline: "central",
                textAnchor: "middle",
                className: "text-body-secondary text-sm font-normal",
                children: s
              }
            )
          ]
        }
      ) }) })
    ] }) }),
    /* @__PURE__ */ f.jsx(
      "div",
      {
        className: "gap-xxxs flex w-auto flex-col items-start justify-center",
        children: c && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            "span",
            {
              className: "text-lg font-bold text-body-primary leading-[1.2]",
              children: c.title || c.label
            }
          ),
          c.description && /* @__PURE__ */ f.jsx(
            "p",
            {
              className: `text-md font-normal text-body-primary
                    leading-[1.5]`,
              children: c.description
            }
          )
        ] })
      }
    )
  ] }) });
});
H1.displayName = "RadialStepper";
V3.displayName = "Stepper";
const z3 = m.forwardRef(({ className: e, label: t, id: n, ...r }, o) => {
  const s = n || (t ? `switch-${t}` : void 0), i = /* @__PURE__ */ f.jsx(
    MM,
    {
      ref: o,
      id: s,
      "data-slot": "switch",
      className: A(
        `peer data-[state=checked]:enabled:bg-status-success
        data-[state=unchecked]:enabled:bg-shape-accent-gray-soft
        data-[state=checked]:disabled:bg-interactive-neutral-selected
        data-[state=unchecked]:disabled:bg-interactive-disabled h-6 w-10
        data-[state=checked]:enabled:hover:bg-shape-interactive-primary-hover
        data-[state=unchecked]:enabled:hover:bg-shape-accent-gray-strong
        focus-visible:ring-interactive-focused inline-flex shrink-0
        cursor-pointer items-center rounded-full transition-all outline-none
        focus-visible:ring-[3px] disabled:cursor-not-allowed`,
        e
      ),
      ...r,
      children: /* @__PURE__ */ f.jsx(
        RM,
        {
          "data-slot": "switch-thumb",
          className: A(
            `data-[state=checked]:bg-shape-interactive-inverse size-4
          data-[state=unchecked]:not-data-disabled:bg-shape-accent-gray-pale
          data-[state=unchecked]:data-disabled:bg-shape-interactive-inverse
          data-[state=checked]:translate-x-5
          data-[state=unchecked]:translate-x-1 pointer-events-none block
          rounded-full ring-0 transition-transform`
          )
        }
      )
    }
  );
  return t ? /* @__PURE__ */ f.jsxs("div", { className: "gap-3 flex items-center", children: [
    i,
    /* @__PURE__ */ f.jsx(
      "label",
      {
        htmlFor: s,
        className: "text-body-primary font-semibold cursor-pointer select-none",
        children: t
      }
    )
  ] }) : i;
});
z3.displayName = "Switch";
const Au = {
  loading: !1,
  loadingText: "ローディング中…"
}, G1 = E.createContext(
  Au
), Y1 = () => E.useContext(G1), B3 = E.forwardRef(
  ({
    className: e,
    children: t,
    loading: n = Au.loading,
    loadingText: r = Au.loadingText,
    ...o
  }, s) => {
    const i = {
      loading: n,
      loadingText: r
    };
    return /* @__PURE__ */ f.jsx(G1.Provider, { value: i, children: /* @__PURE__ */ f.jsx(
      "table",
      {
        ref: s,
        className: A(
          `border-surface-default bg-surface-primary relative caption-bottom
            border`,
          e
        ),
        ...o,
        children: t
      }
    ) });
  }
);
B3.displayName = "Table";
const H3 = E.forwardRef(
  ({ className: e, loading: t, children: n, ...r }, o) => {
    const { loading: s } = Y1(), i = t ?? s;
    return /* @__PURE__ */ f.jsxs(
      "thead",
      {
        ref: o,
        className: A(
          "text-sm bg-surface-tertiary top-0 z-slight sticky",
          e
        ),
        ...r,
        children: [
          n,
          i && /* @__PURE__ */ f.jsx("tr", { children: /* @__PURE__ */ f.jsx("td", { colSpan: 100, className: "p-0 h-0", children: /* @__PURE__ */ f.jsx(
            al.Linear,
            {
              indeterminate: !0,
              className: `bg-surface-primary border-b-divider-default
                  box-content border-b`
            }
          ) }) })
        ]
      }
    );
  }
);
H3.displayName = "TableHeader";
const U1 = E.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx("tr", { ref: r, ...n, children: /* @__PURE__ */ f.jsx("td", { colSpan: 100, className: "p-0", children: /* @__PURE__ */ f.jsx(
  "div",
  {
    className: `py-sm min-h-12 sticky
          left-[calc((100%+var(--cc-side-navigation-width,0px))/2)] w-fit
          text-center`,
    children: /* @__PURE__ */ f.jsx(
      "div",
      {
        className: A(
          "flex w-max -translate-x-1/2 transform items-center",
          e
        ),
        children: t
      }
    )
  }
) }) }));
U1.displayName = "TableCoverMessage";
const G3 = E.forwardRef(
  ({
    className: e,
    loading: t,
    loadingText: n,
    children: r,
    ...o
  }, s) => {
    const { loading: i, loadingText: a } = Y1(), c = t ?? i, l = n ?? a;
    return /* @__PURE__ */ f.jsx("tbody", { ref: s, className: e, ...o, children: c ? /* @__PURE__ */ f.jsx(U1, { className: "text-body-secondary", children: l }) : r });
  }
);
G3.displayName = "TableBody";
const Y3 = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  "tfoot",
  {
    ref: n,
    className: A("bg-surface-secondary font-medium border-t", e),
    ...t
  }
));
Y3.displayName = "TableFooter";
const U3 = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  "tr",
  {
    ref: n,
    className: A(
      `border-surface-default [thead_&]:h-10 h-12
      [tbody_&]:hover:bg-interactive-neutral-hover
      [tbody_&]:has-[:focus-visible]:bg-interactive-neutral-hover group relative
      transition-colors [:not(:last-child)]:border-b`,
      e
    ),
    ...t
  }
));
U3.displayName = "TableRow";
const K3 = E.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx(
  "th",
  {
    ref: r,
    className: A(
      `text-body-secondary font-medium h-10 [&:has([role=checkbox])]:w-9
      [&:has([role=checkbox])]:pt-xs [&:has([role=checkbox])]:pb-xs
      [&:has([role=checkbox])]:pl-xl [&:has([role=checkbox])]:pr-0 px-md
      text-left leading-[1.2] [&:has([role=checkbox])]:max-w-none`,
      e
    ),
    ...n,
    children: /* @__PURE__ */ f.jsx("div", { className: "gap-xxs flex items-center", children: t })
  }
));
K3.displayName = "TableHead";
const q3 = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  "td",
  {
    ref: n,
    className: A(
      `py-sm [&:has([role=checkbox])]:pl-xl [&:has([role=checkbox])]:pr-0 px-md
      text-md align-middle leading-[1.5]`,
      e
    ),
    ...t
  }
));
q3.displayName = "TableCell";
const X3 = E.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  "caption",
  {
    ref: n,
    className: A("text-body-primary mt-md text-sm", e),
    ...t
  }
));
X3.displayName = "TableCaption";
const O6 = E.forwardRef(({ sortOrder: e, className: t, ...n }, r) => /* @__PURE__ */ f.jsxs(
  "button",
  {
    ref: r,
    className: A(
      `text-body-secondary bg-interactive-neutral-default
      border-interactive-default size-6 inline-flex cursor-pointer items-center
      justify-center border focus:outline-none`,
      t
    ),
    ...n,
    children: [
      /* @__PURE__ */ f.jsx("span", { className: "sr-only", children: "Sort" }),
      /* @__PURE__ */ f.jsxs(
        "svg",
        {
          className: "size-4",
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          children: [
            /* @__PURE__ */ f.jsxs("g", { clipPath: "url(#clip0_24993_1396)", children: [
              /* @__PURE__ */ f.jsx(
                "path",
                {
                  fillRule: "evenodd",
                  clipRule: "evenodd",
                  d: "M4.19542 2.66377C4.45577 2.40342 4.87788 2.40342 5.13823 2.66377L7.8049 5.33043C8.06525 5.59078 8.06525 6.01289 7.8049 6.27324C7.54455 6.53359 7.12244 6.53359 6.86209 6.27324L5.3335 4.74465V12.4685C5.3335 12.8367 5.03502 13.1352 4.66683 13.1352C4.29864 13.1352 4.00016 12.8367 4.00016 12.4685V4.74465L2.47157 6.27324C2.21122 6.53359 1.78911 6.53359 1.52876 6.27324C1.26841 6.01289 1.26841 5.59078 1.52876 5.33043L4.19542 2.66377Z",
                  fill: e === "asc" ? "var(--color-shape-interactive-primary-default)" : e === void 0 ? "var(--color-shape-light)" : "var(--color-shape-interactive-disabled)"
                }
              ),
              /* @__PURE__ */ f.jsx(
                "path",
                {
                  fillRule: "evenodd",
                  clipRule: "evenodd",
                  d: "M11.3333 2.46851C11.7015 2.46851 12 2.76698 12 3.13517V10.859L13.5286 9.33043C13.7889 9.07009 14.2111 9.07009 14.4714 9.33043C14.7318 9.59078 14.7318 10.0129 14.4714 10.2732L11.8047 12.9399C11.5444 13.2003 11.1223 13.2003 10.8619 12.9399L8.19526 10.2732C7.93491 10.0129 7.93491 9.59078 8.19526 9.33043C8.45561 9.07009 8.87772 9.07009 9.13807 9.33043L10.6667 10.859V3.13517C10.6667 2.76698 10.9651 2.46851 11.3333 2.46851Z",
                  fill: e === "desc" ? "var(--color-shape-interactive-primary-default)" : e === void 0 ? "var(--color-shape-light)" : "var(--color-shape-interactive-disabled)"
                }
              )
            ] }),
            /* @__PURE__ */ f.jsx("defs", { children: /* @__PURE__ */ f.jsx("clipPath", { id: "clip0_24993_1396", children: /* @__PURE__ */ f.jsx("rect", { width: "16", height: "16", fill: "white" }) }) })
          ]
        }
      )
    ]
  }
)), Z3 = E.forwardRef(({ forceVisible: e = !1, className: t, children: n }, r) => /* @__PURE__ */ f.jsx(
  "td",
  {
    ref: r,
    className: A(
      // Zero-width anchor cell that sticks to right
      "right-0 w-0 p-0 sticky border-none",
      // No background on the cell itself
      "bg-transparent"
    ),
    children: /* @__PURE__ */ f.jsx(
      "div",
      {
        className: A(
          // Position at right edge of row, vertically centered
          "right-0 top-0 bottom-0 absolute flex items-center",
          // Padding for content spacing, max-content width
          "pr-md pl-16 w-max",
          // Z-index above other cells
          "z-slight",
          // Fade from transparent into the row hover background
          "bg-row-overlay-fade",
          // Visibility control
          e ? "opacity-100" : `opacity-0 transition-opacity group-hover:opacity-100
            group-has-[:focus-visible]:opacity-100`,
          t
        ),
        children: /* @__PURE__ */ f.jsx("div", { className: "gap-xs flex items-center", children: n })
      }
    )
  }
));
Z3.displayName = "TableRowOverlay";
const Q3 = ve("inline-flex", {
  variants: {
    size: {
      normal: "h-12 max-md:h-10",
      small: "h-10"
    }
  },
  defaultVariants: {
    size: "normal"
  }
}), J3 = ve(
  `text-body-primary border-divider-default data-[state=active]:font-bold
  disabled:text-interactive-disabled after:left-0 after:h-0
  disabled:hover:after:h-0 hover:after:bg-shape-interactive-primary-default
  data-[state=active]:text-interactive-primary-default
  data-[state=active]:after:bg-shape-interactive-primary-selected relative
  inline-flex cursor-pointer items-center justify-center border-b leading-[100%]
  tracking-[0] whitespace-nowrap transition-colors after:absolute
  after:bottom-[-1px] after:w-full after:transition-all after:content-['']
  hover:after:h-[2px] disabled:cursor-not-allowed
  data-[state=active]:after:h-[2px]`,
  {
    variants: {
      size: {
        normal: "p-md h-12 text-lg max-md:p-sm max-md:h-9.5 max-md:text-md",
        small: "p-sm h-9.5 text-md"
      }
    },
    defaultVariants: {
      size: "normal"
    }
  }
), e7 = ve(
  `text-body-primary border-divider-default hover:text-interactive-primary-hover
  relative inline-flex cursor-pointer items-center justify-center border-b
  leading-[100%] tracking-[0] whitespace-nowrap transition-colors`,
  {
    variants: {
      size: {
        normal: "p-md h-12 text-lg max-md:p-sm max-md:h-9.5 max-md:text-md",
        small: "p-sm h-9.5 text-md"
      }
    },
    defaultVariants: {
      size: "normal"
    }
  }
);
function t7() {
  const [e, t] = E.useState(
    () => typeof window < "u" && window.matchMedia("(pointer: fine)").matches
  );
  return E.useEffect(() => {
    const n = window.matchMedia("(pointer: fine)"), r = () => t(n.matches);
    return n.addEventListener("change", r), () => n.removeEventListener("change", r);
  }, []), e;
}
function n7(e) {
  const t = [];
  return E.Children.forEach(e, (n) => {
    E.isValidElement(n) && n.type === K1 && t.push(n);
  }), t;
}
const r7 = E.forwardRef(({ className: e, size: t, children: n, moreLabel: r, ...o }, s) => {
  const i = t ?? "normal", a = t7(), c = E.useRef(null), l = E.useRef(null), u = E.useRef(/* @__PURE__ */ new Map()), d = E.useRef(/* @__PURE__ */ new Map()), {
    hasOverflow: h,
    startShadow: p,
    endShadow: y
  } = Cx(c), C = E.useMemo(() => n7(n), [n]), [x, w] = E.useState(C.length), [v, g] = E.useState(!1), S = E.useCallback(() => {
    if (!a) {
      w(C.length), g(!0);
      return;
    }
    const I = c.current;
    if (!I) return;
    u.current.forEach((z, B) => {
      const j = z.offsetWidth;
      j > 0 && d.current.set(B, j);
    });
    const N = I.clientWidth, T = l.current, V = T ? T.offsetWidth + 8 : 80;
    let L = 0;
    for (const z of C)
      L += d.current.get(z.props.value) ?? 0;
    if (L <= N) {
      w(C.length), g(!0);
      return;
    }
    let D = 0, G = 0;
    for (const z of C) {
      const B = d.current.get(z.props.value) ?? 0;
      if (D + B + V <= N)
        D += B, G++;
      else
        break;
    }
    w(Math.max(G, 1)), g(!0);
  }, [C, a]);
  E.useEffect(() => {
    const I = c.current;
    if (!I) return;
    const N = new ResizeObserver(() => {
      S();
    });
    return N.observe(I), S(), () => N.disconnect();
  }, [S]);
  const b = o.value ?? o.defaultValue, _ = C.map((I) => I.props.value).join(`
`);
  E.useEffect(() => {
    if (a) return;
    const I = c.current;
    if (!I) return;
    const N = () => {
      const V = I.querySelector('[role="tab"][data-state="active"]');
      if (!V) return;
      const L = I.getBoundingClientRect(), D = V.getBoundingClientRect();
      D.left < L.left ? I.scrollLeft += D.left - L.left : D.right > L.right && (I.scrollLeft += D.right - L.right);
    }, T = new ResizeObserver(N);
    return u.current.forEach((V) => T.observe(V)), () => T.disconnect();
  }, [b, a, _]);
  const k = C.slice(x), M = k.length > 0, O = k.some(
    (I) => I.props.value === b
  ), R = r ?? ((I) => `${I} more`);
  return /* @__PURE__ */ f.jsxs(
    jM,
    {
      ref: s,
      className: A("relative w-full", e),
      ...o,
      children: [
        /* @__PURE__ */ f.jsxs(
          FM,
          {
            ref: c,
            className: A(
              Q3({ size: i }),
              "w-full",
              !a && `overflow-x-auto [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden`
            ),
            role: "tablist",
            children: [
              C.map(
                (I, N) => E.cloneElement(I, {
                  key: I.props.value,
                  size: i,
                  ref: (T) => {
                    T ? u.current.set(I.props.value, T) : u.current.delete(I.props.value);
                  },
                  className: A(
                    I.props.className,
                    v && N >= x && "hidden"
                  )
                })
              ),
              M && v && /* @__PURE__ */ f.jsx("div", { ref: l, className: "inline-flex shrink-0", children: /* @__PURE__ */ f.jsxs(sl, { children: [
                /* @__PURE__ */ f.jsx(il, { asChild: !0, children: /* @__PURE__ */ f.jsxs(
                  "button",
                  {
                    type: "button",
                    className: A(
                      e7({ size: i }),
                      O && "font-bold text-interactive-primary-default"
                    ),
                    children: [
                      /* @__PURE__ */ f.jsx(
                        _g,
                        {
                          size: i === "small" ? 16 : 20,
                          className: "mr-xxs"
                        }
                      ),
                      R(k.length)
                    ]
                  }
                ) }),
                /* @__PURE__ */ f.jsx(ol, { align: "end", size: "sm", children: k.map((I) => {
                  const { value: N, disabled: T, asChild: V, children: L } = I.props, D = A(
                    N === b && "font-bold text-interactive-primary-default"
                  );
                  return V && E.isValidElement(L) ? /* @__PURE__ */ f.jsx(
                    sc,
                    {
                      disabled: T ?? !1,
                      asChild: !0,
                      className: D,
                      children: L
                    },
                    N
                  ) : /* @__PURE__ */ f.jsx(
                    sc,
                    {
                      disabled: T ?? !1,
                      onSelect: () => {
                        o.onValueChange && o.onValueChange(N);
                      },
                      className: D,
                      children: L
                    },
                    N
                  );
                }) })
              ] }) })
            ]
          }
        ),
        !a && h && /* @__PURE__ */ f.jsx(Sx, { startShadow: p, endShadow: y })
      ]
    }
  );
});
r7.displayName = "TabBar";
const K1 = E.forwardRef(({ className: e, size: t, ...n }, r) => {
  const o = t ?? "normal";
  return /* @__PURE__ */ f.jsx(
    LM,
    {
      ref: r,
      className: A(J3({ size: o }), e),
      ...n
    }
  );
});
K1.displayName = "Tab";
const o7 = ve(
  `border-interactive-default bg-surface-primary px-md py-sm text-body-primary
  focus:border-interactive-selected disabled:border-interactive-disabled
  disabled:bg-surface-disabled disabled:text-body-disabled
  hover:border-interactive-hover h-12 min-h-30 rounded
  focus:ring-interactive-focused w-full border focus:ring-4 focus:outline-0`,
  {
    variants: {
      invalid: {
        false: "",
        true: `!border-shape-interactive-alert-default
        focus:ring-interactive-alert-focused`
      }
    }
  }
), s7 = E.forwardRef(
  ({
    invalid: e,
    className: t,
    characterLimit: n = 0,
    showCharacterLimit: r = !0,
    ...o
  }, s) => {
    const {
      onKeyDown: i,
      onKeyUp: a,
      onCompositionStart: c,
      onCompositionEnd: l,
      onChange: u,
      value: d,
      ...h
    } = o, [p, y] = ht(o.value);
    yn(() => {
      y(o.value);
    }, [o.value]);
    const { compositionHandlers: C, guardKeyHandler: x } = dl(), w = (S) => {
      C.onCompositionStart(S), c == null || c(S);
    }, v = (S) => {
      C.onCompositionEnd(S), l == null || l(S);
    }, g = (S) => {
      if (n && S.target.value.length > n) {
        S.preventDefault();
        return;
      }
      y(S.target.value), u && u(S);
    };
    return /* @__PURE__ */ f.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ f.jsx(
        "textarea",
        {
          ref: s,
          className: A(o7({ invalid: e }), t),
          ...h,
          value: p,
          onChange: g,
          onKeyDown: x(i),
          onKeyUp: x(a),
          onCompositionStart: w,
          onCompositionEnd: v
        }
      ),
      !!(n && r) && /* @__PURE__ */ f.jsxs("div", { className: "text-body-secondary text-sm text-right", children: [
        (p == null ? void 0 : p.toString().length) || 0,
        "/",
        n
      ] })
    ] });
  }
);
s7.displayName = "TextArea";
const R6 = ({
  message: e,
  title: t,
  isOpen: n,
  onClose: r,
  level: o
}) => /* @__PURE__ */ f.jsx(
  JM,
  {
    open: n,
    onOpenChange: r,
    className: `border-surface-default bg-surface-primary p-sm
        text-body-primary shadow-high w-96 rounded
        data-[state=open]:animate-slide-in data-[state=closed]:animate-hide
        data-[swipe=end]:animate-swipe-out data-[swipe=cancel]:translate-x-0
        border-1 data-[swipe=cancel]:transition-[transform_200ms_ease-out]
        data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)]`,
    children: /* @__PURE__ */ f.jsxs("div", { className: "gap-xs flex items-start justify-between", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex items-start", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          o === "success" && /* @__PURE__ */ f.jsx(
            Og,
            {
              className: "h-md text-shape-status-success w-md"
            }
          ),
          o === "error" && /* @__PURE__ */ f.jsx(
            vp,
            {
              className: "h-md text-shape-status-alert w-md"
            }
          ),
          o === "warning" && /* @__PURE__ */ f.jsx(
            vp,
            {
              className: "h-md text-shape-status-warning w-md"
            }
          ),
          o === "info" && /* @__PURE__ */ f.jsx(Ia, { className: "h-md text-shape-status-info w-md" })
        ] }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          t && /* @__PURE__ */ f.jsx(
            oO,
            {
              className: A("font-bold", {
                "text-body-primary": o === "info",
                "text-body-success": o === "success",
                "text-body-alert": o === "error",
                "text-body-warning": o === "warning"
              }),
              children: /* @__PURE__ */ f.jsx(
                "h5",
                {
                  className: A("text-md leading-none", {
                    "mb-xs": !!e
                  }),
                  children: t
                }
              )
            }
          ),
          /* @__PURE__ */ f.jsx(sO, { children: /* @__PURE__ */ f.jsx("p", { className: "text-md -my-1", children: e }) })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { children: /* @__PURE__ */ f.jsx(aO, { asChild: !0, altText: "Close", children: /* @__PURE__ */ f.jsx("button", { onClick: r, className: "block", children: /* @__PURE__ */ f.jsx(Lu, { className: "h-md text-body-primary w-md" }) }) }) })
    ] })
  }
), D6 = ({
  children: e,
  swipeDirection: t = "right",
  ...n
}) => /* @__PURE__ */ f.jsxs(HM, { swipeDirection: t, ...n, children: [
  e,
  /* @__PURE__ */ f.jsx(
    UM,
    {
      className: `gap-md bottom-0 right-0 m-0 z-toast fixed flex max-w-[100vw]
          flex-col p-[var(--viewport-padding)] [--viewport-padding:_16px]`
    }
  )
] }), Tu = (e) => e.valueKey !== void 0, ju = (e, t) => e.element.compareDocumentPosition(t.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1, i7 = (e) => {
  const t = /* @__PURE__ */ new Map();
  e.forEach((o) => {
    const s = t.get(o.parentKey);
    s ? s.push(o) : t.set(o.parentKey, [o]);
  });
  const n = /* @__PURE__ */ new Map(), r = (o) => {
    const s = [];
    (t.get(o.key) ?? []).forEach((a) => {
      a.kind === "group" ? s.push(...r(a)) : Tu(a) && s.push(a);
    });
    const i = s.length === 0 && Tu(o) ? [o] : s;
    return n.set(o.key, i), i;
  };
  return (t.get(null) ?? []).forEach((o) => {
    o.kind === "group" && r(o);
  }), n;
}, a7 = (e, t) => {
  const n = e.filter((i) => !i.disabled), r = (i) => i.filter((a) => t(a.valueKey)).length, o = r(e);
  return { state: o === 0 ? "none" : o === e.length || n.length > 0 && r(n) === n.length ? "all" : "some", selectable: n.length > 0 };
}, c7 = 600, l7 = 2e3, d7 = 300, np = "data-dnd-placeholder", is = (e, t) => Array.from(e.children).filter(
  (n) => n !== t && !n.hasAttribute(np)
), rp = (e, t) => {
  let n = e.nextElementSibling;
  for (; n && (n === t || n.hasAttribute(np)); )
    n = n.nextElementSibling;
  return n;
}, q1 = (e, t, n) => {
  Array.from(t.values()).sort(ju).forEach((o) => {
    const s = o.element.parentElement, i = e.registry.droppables.get(o.key);
    o !== n && s && i && _r(i) && (i.sortable.index = is(s).indexOf(o.element));
  });
}, X1 = (e, t, n, r, o) => {
  const { element: s } = n.node;
  !s.isConnected || o === s || s.parentElement === r && rp(s, s) === o || (r.insertBefore(s, o), q1(e, t, n.node), window.requestAnimationFrame(() => {
    t.forEach((i) => {
      var a;
      (a = e.registry.droppables.get(i.key)) == null || a.refreshShape();
    });
  }));
}, u7 = (e, t, n) => {
  let r;
  return e.forEach((o) => {
    var i;
    if (o === n) return;
    const s = (i = o.element.firstElementChild) == null ? void 0 : i.getBoundingClientRect();
    s && s.height > 0 && t.y >= s.top && t.y < s.bottom && t.x >= s.left && t.x < s.right && (r = o);
  }), r;
}, gd = (e, t, n, r) => {
  var p, y;
  const o = u7(t, r, n.node), s = o == null ? void 0 : o.element.parentElement, i = (p = o == null ? void 0 : o.element.firstElementChild) == null ? void 0 : p.getBoundingClientRect();
  if (!o || !s || !i || i.height === 0 || (y = n.nodeOf(s.parentElement)) != null && y.disabled) return;
  const a = (r.y - i.top) / i.height, c = o.kind === "group" ? o.element.querySelector(":scope > ul") : null, l = o.element.getAttribute("aria-expanded"), u = n.node.element, d = (C, x) => X1(e, t, n, C, x), h = !o.disabled;
  c && l === "true" && h ? a < 0.5 ? d(s, o.element) : d(c, is(c, u)[0] ?? null) : c && l === null && h && a >= 0.25 && a <= 0.75 ? d(c, null) : a < 0.5 ? d(s, o.element) : d(s, rp(o.element, u));
}, f7 = (e, t) => {
  const n = [], r = t.node.element, o = (s) => {
    var i;
    (i = t.nodeOf(s.parentElement)) != null && i.disabled || (is(s, r).forEach((a) => {
      n.push({ list: s, before: a });
      const c = t.nodeOf(a), l = a.querySelector(":scope > ul");
      if (!c || !l || c.disabled) return;
      const u = a.getAttribute("aria-expanded");
      u === "true" ? o(l) : u === null && n.push({ list: l, before: null });
    }), n.push({ list: s, before: null }));
  };
  return o(e), n;
}, h7 = (e, t, n, r, o) => {
  const s = n.node.element, i = s.parentElement;
  if (!i) return;
  const a = rp(s, s), c = f7(r, n), l = c.findIndex(
    (d) => d.list === i && d.before === a
  ), u = l === -1 ? void 0 : c[l + o];
  u && X1(e, t, n, u.list, u.before);
}, wg = ({ node: e, originList: t, originIndex: n }) => {
  const r = is(t, e.element)[n] ?? null;
  t.insertBefore(e.element, r);
}, N6 = (e, t, n) => {
  const { getKey: r, getChildren: o, withChildren: s } = n, i = t.kind === "group";
  let a;
  const c = (h, p, y) => h.map((C, x) => x === p ? y : C), l = (h) => {
    for (let p = 0; p < h.length; p += 1) {
      const y = h[p], C = o(y);
      if (r(y) === t.key && C !== void 0 === i)
        return a = y, h.filter((x, w) => w !== p);
      if (C) {
        const x = l(C);
        if (x !== C)
          return c(h, p, s(y, x));
      }
    }
    return h;
  }, u = (h, p) => {
    const { parentKey: y, index: C } = t.to;
    if (y === null)
      return [...h.slice(0, C), p, ...h.slice(C)];
    for (let x = 0; x < h.length; x += 1) {
      const w = h[x], v = o(w);
      if (v === void 0) continue;
      const g = r(w) === y ? [...v.slice(0, C), p, ...v.slice(C)] : u(v, p);
      if (g !== void 0)
        return c(h, x, s(w, g));
    }
  }, d = l(e);
  return a === void 0 ? e : u(d, a) ?? e;
}, p7 = (e, { getItemValue: t, getParentKey: n, getOrder: r }) => {
  const o = /* @__PURE__ */ new Set();
  e.forEach((i) => o.add(t(i)));
  const s = /* @__PURE__ */ new Map();
  return e.forEach((i) => {
    const a = n(i) ?? null, c = a !== null && o.has(a) ? a : null, l = s.get(c);
    l ? l.push(i) : s.set(c, [i]);
  }), r && s.forEach(
    (i) => i.sort((a, c) => r(a) - r(c))
  ), s;
}, Z1 = (e) => Ay(e, "Tree"), Q1 = E.createContext(null), J1 = E.createContext({
  parentKey: null,
  depth: 0,
  disabled: !1
}), op = () => {
  const e = E.useContext(Q1);
  if (!e)
    throw new Error("Tree.Group and Tree.Item must be rendered inside Tree");
  return e;
}, m7 = (e) => Array.from(e.querySelectorAll('[role="treeitem"]')).filter(
  (t) => !t.closest("ul[hidden]") && !t.closest(`[${np}]`)
), e2 = (e) => {
  const t = e.currentTarget.closest('[role="treeitem"]');
  t instanceof HTMLElement && t.focus();
};
function g7({
  defaultCollapsed: e = !1,
  selectable: t = !1,
  selected: n,
  defaultSelected: r,
  onSelectedChange: o,
  getItemValue: s = Z1,
  sortable: i = !1,
  onMove: a,
  size: c = "md",
  indentBase: l = "sm",
  indentStep: u = "xl",
  onExpandedCountChange: d,
  ariaLabels: h,
  onFocus: p,
  onKeyDown: y,
  className: C,
  style: x,
  children: w,
  ...v
}, g) {
  const S = E.useRef(/* @__PURE__ */ new Map()), [b, _] = E.useState(
    () => ({ nodes: S.current })
  ), k = E.useRef(/* @__PURE__ */ new WeakMap()), M = E.useCallback((Y) => {
    const ee = S.current, re = k.current;
    return ee.has(Y.key) && console.warn(
      `Tree: duplicate node key "${String(Y.key)}". Item values must resolve to unique keys across the whole tree.`
    ), ee.set(Y.key, Y), re.set(Y.element, Y), _({ nodes: ee }), () => {
      ee.get(Y.key) === Y && ee.delete(Y.key), re.get(Y.element) === Y && re.delete(Y.element), _({ nodes: ee });
    };
  }, []), [O, R] = E.useState(() => ({
    overrides: /* @__PURE__ */ new Map()
  })), I = E.useCallback(
    (Y, ee) => O.overrides.get(Y) ?? O.all ?? ee ?? !e,
    [O, e]
  ), N = E.useCallback((Y, ee) => {
    R((re) => ({
      ...re,
      overrides: new Map(re.overrides).set(Y, ee)
    }));
  }, []);
  E.useImperativeHandle(
    g,
    () => ({
      collapseAll: () => R({ all: !1, overrides: /* @__PURE__ */ new Map() }),
      expandAll: () => R({ all: !0, overrides: /* @__PURE__ */ new Map() })
    }),
    []
  );
  const T = E.useCallback(
    (Y) => Y ? k.current.get(Y) : void 0,
    []
  ), V = E.useCallback(
    (Y) => {
      const ee = S.current;
      for (let re = Y.parentKey === null ? void 0 : ee.get(Y.parentKey); re; re = re.parentKey === null ? void 0 : ee.get(re.parentKey))
        if (!I(re.key, re.defaultOpen)) return !1;
      return !0;
    },
    [I]
  ), L = E.useMemo(
    () => {
      var Y;
      return ((Y = Array.from(b.nodes.values()).filter((ee) => ee.parentKey === null).sort(ju)[0]) == null ? void 0 : Y.key) ?? null;
    },
    [b]
  ), D = E.useRef(null), G = E.useRef(null), z = E.useCallback((Y) => {
    const ee = G.current;
    ee && ee !== Y && (ee.tabIndex = -1), Y && (Y.tabIndex = 0), G.current = Y;
  }, []);
  E.useLayoutEffect(() => {
    const Y = b.nodes, ee = D.current, re = ee === null ? void 0 : Y.get(ee), fe = re && V(re) ? re : L === null ? void 0 : Y.get(L);
    z((fe == null ? void 0 : fe.element) ?? null);
  }, [b, V, L, z]);
  const B = E.useRef(null);
  E.useEffect(() => {
    if (!d) return;
    let Y = 0, ee = 0;
    b.nodes.forEach((fe) => {
      fe.kind !== "group" || !fe.hasChildren || (Y += 1, I(fe.key, fe.defaultOpen) && (ee += 1));
    });
    const re = B.current;
    (re == null ? void 0 : re.expandableCount) === Y && re.openCount === ee || (B.current = { expandableCount: Y, openCount: ee }, d({ expandableCount: Y, openCount: ee }));
  }, [d, b, I]);
  const j = n !== void 0, [H, P] = E.useState(
    () => r ?? []
  ), F = n ?? H, q = E.useMemo(
    () => new Set(F.map((Y) => s(Y))),
    [F, s]
  ), W = E.useMemo(
    () => t ? i7(b.nodes) : /* @__PURE__ */ new Map(),
    [t, b]
  ), $ = E.useCallback(
    (Y, ee) => {
      let re;
      if (ee) {
        const fe = Y.filter((te) => !q.has(te.valueKey)).sort(ju);
        if (fe.length === 0) return;
        re = [...F, ...fe.map((te) => te.getValue())];
      } else {
        const fe = new Set(Y.map((te) => te.valueKey));
        if (re = F.filter(
          (te) => !fe.has(s(te))
        ), re.length === F.length) return;
      }
      j || P(re), o == null || o(re);
    },
    [
      q,
      F,
      s,
      j,
      o
    ]
  ), U = E.useCallback(
    (Y) => q.has(Y),
    [q]
  ), le = E.useCallback(
    (Y) => a7(
      W.get(Y) ?? [],
      (ee) => q.has(ee)
    ),
    [W, q]
  ), X = E.useCallback(
    (Y) => {
      const ee = S.current.get(Y);
      ee && Tu(ee) && $([ee], !q.has(ee.valueKey));
    },
    [$, q]
  ), K = E.useCallback(
    (Y, ee) => $(
      (W.get(Y) ?? []).filter((re) => !re.disabled),
      ee
    ),
    [$, W]
  ), be = (Y) => {
    p == null || p(Y);
    const ee = T(
      Y.target.closest('[role="treeitem"]')
    );
    ee && (D.current = ee.key, z(ee.element));
  }, ye = (Y) => {
    var Oe;
    if (y == null || y(Y), Y.defaultPrevented) return;
    const ee = Y.target, re = ee.getAttribute("role") === "treeitem" ? T(ee) : void 0, fe = ne.current;
    if (!re || !fe) return;
    const te = m7(fe), oe = te.indexOf(ee), Q = re.hasChildren && I(re.key, re.defaultOpen), se = (me) => {
      me instanceof HTMLElement && me.focus();
    };
    switch (Y.key) {
      case "ArrowDown":
        se(te[oe + 1]);
        break;
      case "ArrowUp":
        se(te[oe - 1]);
        break;
      case "ArrowRight":
        if (!re.hasChildren) return;
        Q ? se(te[oe + 1]) : N(re.key, !0);
        break;
      case "ArrowLeft":
        if (Q) N(re.key, !1);
        else if (re.parentKey !== null)
          se((Oe = S.current.get(re.parentKey)) == null ? void 0 : Oe.element);
        else return;
        break;
      case "Home":
        se(te[0]);
        break;
      case "End":
        se(te[te.length - 1]);
        break;
      case "Enter":
        if (!re.hasChildren) return;
        N(re.key, !Q);
        break;
      case " ":
        if (!t || re.disabled) return;
        re.kind === "item" ? X(re.key) : K(
          re.key,
          le(re.key).state !== "all"
        );
        break;
      default:
        return;
    }
    Y.preventDefault();
  }, ne = E.useRef(null), de = E.useRef(null), ge = E.useRef(null), Ye = E.useRef(null), Re = E.useRef(null), kt = () => {
    ge.current && window.clearTimeout(ge.current.timer), ge.current = null;
  }, gt = () => {
    Re.current !== null && (window.clearTimeout(Re.current), Re.current = null);
  }, xt = E.useRef(null), Fe = E.useRef(null), rt = () => {
    Fe.current !== null && (window.cancelAnimationFrame(Fe.current), Fe.current = null);
    const Y = xt.current;
    xt.current = null, Y == null || Y();
  }, lt = (Y, ee) => {
    rt(), xt.current = ee;
    const re = performance.now() + l7, fe = () => {
      Fe.current = null, xt.current === ee && (Y.dragOperation.status.idle || performance.now() > re ? (xt.current = null, ee()) : Fe.current = window.requestAnimationFrame(fe));
    };
    Fe.current = window.requestAnimationFrame(fe);
  };
  E.useEffect(
    () => () => {
      ge.current && window.clearTimeout(ge.current.timer), Re.current !== null && window.clearTimeout(Re.current), Fe.current !== null && window.cancelAnimationFrame(Fe.current), xt.current = null;
    },
    []
  );
  const tn = E.useCallback(
    (Y, ee) => {
      const re = S.current;
      for (let fe = re.get(ee); fe; fe = fe.parentKey === null ? void 0 : re.get(fe.parentKey))
        if (fe.key === Y) return !1;
      return !0;
    },
    []
  ), Vt = (Y) => Y === ne.current ? null : T(Y.parentElement), we = (Y, ee) => ({
    parentKey: Y ? Y.valueKey ?? Y.key : null,
    parentValue: Y == null ? void 0 : Y.getValue(),
    index: ee
  }), Tt = (Y, ee) => {
    rt();
    const re = Y.operation.source, fe = re ? S.current.get(re.id) : void 0, te = fe == null ? void 0 : fe.element.parentElement;
    if (!fe || !te) return;
    const oe = fe.element.getAttribute("aria-expanded") === "true";
    oe && bd(() => N(fe.key, !1)), de.current = {
      node: fe,
      originList: te,
      originIndex: is(te).indexOf(fe.element),
      reopen: oe,
      nodeOf: T,
      keyboard: !1
    }, Ye.current = null, gt(), q1(ee, S.current);
  }, Yn = (Y, ee) => {
    const re = de.current, fe = ne.current;
    if (!re || !fe) return;
    if (Y.by) {
      if (re.keyboard = !0, Y.by.y !== 0) {
        const se = Y.by.y > 0 ? 1 : -1;
        h7(ee, S.current, re, fe, se);
      }
      return;
    }
    const { x: te, y: oe } = Y.to ?? ee.dragOperation.position.current, Q = { x: te, y: oe };
    Ye.current = Q, gd(ee, S.current, re, Q), gt(), Re.current = window.setTimeout(() => {
      Re.current = null;
      const se = de.current, Oe = Ye.current;
      se === re && !se.keyboard && Oe && gd(ee, S.current, se, Oe);
    }, d7);
  }, hn = (Y, ee) => {
    var Q;
    const { source: re, target: fe } = Y.operation, te = de.current;
    if (!re || !fe || !te || te.keyboard) {
      kt();
      return;
    }
    if (gd(
      ee,
      S.current,
      te,
      Ye.current ?? ee.dragOperation.position.current
    ), fe.id === re.id || ((Q = ge.current) == null ? void 0 : Q.key) === fe.id) return;
    kt();
    const oe = window.setTimeout(() => {
      ge.current = null;
      const se = S.current.get(fe.id);
      (se == null ? void 0 : se.element.getAttribute("aria-expanded")) === "false" && N(se.key, !0);
    }, c7);
    ge.current = { key: fe.id, timer: oe };
  }, hr = (Y, ee) => {
    const re = de.current;
    if (de.current = null, kt(), gt(), !re) return;
    const { node: fe, originList: te, originIndex: oe, reopen: Q } = re;
    if (!fe.element.isConnected || !te.isConnected) return;
    const se = fe.element.parentElement, Oe = se ? is(se).indexOf(fe.element) : -1, me = Vt(te), ot = se ? Vt(se) : void 0, zt = se !== te || Oe !== oe, mr = () => {
      Q && N(fe.key, !0);
    };
    if (Y.canceled || !a || !zt || me === void 0 || ot === void 0) {
      wg(re), lt(ee, mr);
      return;
    }
    const jt = {
      key: fe.valueKey ?? fe.key,
      kind: fe.kind,
      value: fe.getValue(),
      from: we(me, oe),
      to: we(ot, Oe)
    };
    lt(ee, () => {
      !fe.element.isConnected || !te.isConnected || (wg(re), bd(() => {
        mr(), a(jt);
      }));
    });
  }, Sn = (h == null ? void 0 : h.dragHandle) ?? "Drag to reorder", nn = c === "lg" ? 48 : 40, Un = E.useMemo(
    () => [
      u1,
      d1.configure({ offset: { x: 0, y: nn } })
    ],
    [nn]
  ), pr = E.useMemo(
    () => ({
      selectable: t,
      sortable: i,
      size: c,
      ariaLabels: { dragHandle: Sn },
      resolveKey: s,
      register: M,
      isOpen: I,
      setOpen: N,
      isSelected: U,
      getGroupSelection: le,
      toggleItem: X,
      setGroupSelected: K,
      canDrop: tn
    }),
    [
      t,
      i,
      c,
      Sn,
      s,
      M,
      I,
      N,
      U,
      le,
      X,
      K,
      tn
    ]
  ), Et = /* @__PURE__ */ f.jsx(Q1.Provider, { value: pr, children: /* @__PURE__ */ f.jsx(
    "ul",
    {
      ref: ne,
      role: "tree",
      ...v,
      onFocus: be,
      onKeyDown: ye,
      className: A(
        `border-divider-default divide-divider-default bg-surface-primary
          rounded-sm divide-y overflow-hidden border`,
        i && _7,
        C
      ),
      style: {
        "--tree-indent-base": `var(--token-spacing-${l})`,
        "--tree-indent-step": `var(--token-spacing-${u})`,
        ...o2(0),
        ...x
      },
      children: w
    }
  ) });
  return i ? /* @__PURE__ */ f.jsx(
    x1,
    {
      sensors: Un,
      onBeforeDragStart: Tt,
      onDragMove: Yn,
      onDragOver: hn,
      onDragEnd: hr,
      children: Et
    }
  ) : Et;
}
const t2 = E.forwardRef(g7);
t2.displayName = "Tree";
const _c = E.forwardRef(
  ({ forceVisible: e = !1, className: t, children: n, ...r }, o) => /* @__PURE__ */ f.jsx(
    "div",
    {
      ref: o,
      "data-force-visible": e || void 0,
      ...r,
      className: A(
        `right-0 top-0 bottom-0 pr-md pl-16 z-slight bg-row-overlay-fade
        pointer-events-none absolute flex w-max items-center`,
        e ? "opacity-100" : `opacity-0 transition-opacity group-hover:opacity-100
            group-has-[:focus-visible]:opacity-100
            [li:focus-visible>div>&]:opacity-100`,
        t
      ),
      children: /* @__PURE__ */ f.jsx("div", { className: "gap-xs pointer-events-auto flex items-center", children: n })
    }
  )
);
_c.displayName = "Tree.RowOverlay";
const n2 = (e, t) => {
  if (e === void 0 || !t) return null;
  const n = t(e);
  return n == null || typeof n == "boolean" ? null : E.isValidElement(n) && n.type === _c ? n : /* @__PURE__ */ f.jsx(_c, { children: n });
}, v7 = `group relative gap-xxs pr-md py-xxs text-md
  text-body-primary hover:bg-interactive-neutral-hover
  has-[:focus-visible]:bg-interactive-neutral-hover
  has-[[data-force-visible]]:bg-interactive-neutral-hover flex items-center
  transition-colors`, b7 = {
  md: "min-h-10",
  lg: "min-h-12"
}, y7 = `data-[dragging]:border-interactive-default
  data-[dragging]:bg-surface-primary data-[dragging]:rounded-sm
  data-[dragging]:border`, x7 = `text-shape-light rounded-xs
  hover:bg-interactive-neutral-active flex size-6 shrink-0 cursor-pointer
  items-center justify-center`, r2 = `[&:focus-visible>div]:ring-interactive-focused
  [&:focus-visible>div]:bg-interactive-neutral-hover outline-none
  [&:focus-visible>div]:ring-4 [&:focus-visible>div]:ring-inset`, w7 = (e) => e === "some" ? "mixed" : e === "all", C7 = `text-shape-light rounded-xs
  focus-visible:ring-interactive-focused group-hover:opacity-100
  group-data-[dragging]:opacity-100 pointer-coarse:opacity-100 flex size-6
  shrink-0 cursor-grab touch-none items-center justify-center opacity-0
  transition-opacity focus-visible:opacity-100 focus-visible:ring-4
  focus-visible:outline-none active:cursor-grabbing`, sp = "size-6 shrink-0", S7 = "size-[1.125rem] shrink-0", ip = (e) => `calc(var(--tree-indent-base) + ${e} * var(--tree-indent-step))`, o2 = (e) => ({ "--tree-indent": ip(e) }), _7 = `[&_[data-dnd-placeholder]]:relative
  [&_[data-dnd-placeholder]]:!visible [&_[data-dnd-placeholder]>*]:invisible
  [&_[data-dnd-placeholder]]:after:inset-y-xxs
  [&_[data-dnd-placeholder]]:after:right-md
  [&_[data-dnd-placeholder]]:after:left-(--tree-indent)
  [&_[data-dnd-placeholder]]:after:rounded-sm
  [&_[data-dnd-placeholder]]:after:border-interactive-selected
  [&_[data-dnd-placeholder]]:after:bg-interactive-neutral-hover
  [&_[data-dnd-placeholder]]:after:absolute
  [&_[data-dnd-placeholder]]:after:border
  [&_[data-dnd-placeholder]]:after:border-dashed
  [&_[data-dnd-placeholder]]:after:content-['']`, s2 = (e, t, n) => A(
  v7,
  b7[e],
  t && "text-body-disabled",
  n
), k7 = ({
  nodeKey: e,
  elementRef: t,
  depth: n,
  disabled: r,
  children: o
}) => {
  const { size: s, ariaLabels: i, canDrop: a } = op(), { targetRef: c, handleRef: l, isDragging: u } = L1({
    id: e,
    // Rows are numbered from the DOM while dragging; see `syncIndexes`.
    index: 0,
    accept: (d) => a(d.id, e),
    // A disabled row cannot be dragged but stays a drop target, so the gap
    // can still be placed next to it.
    disabled: { draggable: r, droppable: !1 },
    element: t,
    // The tree moves rows itself, so dnd-kit's optimistic and keyboard sorting stay off.
    plugins: []
  });
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: c,
      "data-dragging": u || void 0,
      className: s2(s, r, y7),
      style: { paddingLeft: ip(n) },
      children: [
        r ? /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: sp }) : /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            ref: l,
            "aria-label": i.dragHandle,
            className: C7,
            children: /* @__PURE__ */ f.jsx(kg, { size: 16 })
          }
        ),
        o
      ]
    }
  );
}, i2 = (e) => {
  const { sortable: t, size: n } = op();
  return t ? /* @__PURE__ */ f.jsx(k7, { ...e }) : /* @__PURE__ */ f.jsx(
    "div",
    {
      className: s2(n, e.disabled),
      style: { paddingLeft: ip(e.depth) },
      children: e.children
    }
  );
}, a2 = (e) => E.Children.toArray(e).reduce(
  (t, n) => t + (E.isValidElement(n) && n.type === E.Fragment ? a2(n.props.children) : 1),
  0
), c2 = ({ kind: e, value: t, disabled: n, hasChildren: r = !1, defaultOpen: o }, s) => {
  const i = op(), a = E.useContext(J1), c = E.useId(), l = t === void 0 ? void 0 : i.resolveKey(t);
  if (e === "item" && t !== void 0 && typeof l != "string" && typeof l != "number")
    throw new Error(
      "Tree.Item: `getItemValue` must return a string or number for every Item value."
    );
  const u = l === void 0 ? c : e === "group" ? `group:${String(l)}` : l, d = n || a.disabled, h = E.useRef(t);
  E.useLayoutEffect(() => {
    h.current = t;
  });
  const p = E.useRef(null), y = E.useCallback(
    (w) => {
      p.current = w, typeof s == "function" ? s(w) : s && (s.current = w);
    },
    [s]
  ), { register: C } = i, { parentKey: x } = a;
  return E.useLayoutEffect(() => {
    const w = p.current;
    return w ? C({
      key: u,
      valueKey: l,
      parentKey: x,
      kind: e,
      disabled: d,
      hasChildren: r,
      defaultOpen: o,
      element: w,
      getValue: () => h.current
    }) : void 0;
  }, [
    C,
    u,
    l,
    x,
    e,
    d,
    r,
    o
  ]), {
    ctx: i,
    depth: a.depth,
    key: u,
    valueKey: l,
    isDisabled: d,
    id: c,
    setElement: y,
    elementRef: p
  };
};
function E7({
  label: e,
  value: t,
  renderRowOverlay: n,
  defaultOpen: r,
  disabled: o = !1,
  className: s,
  children: i,
  ...a
}, c) {
  const l = a2(i) > 0, { ctx: u, depth: d, key: h, isDisabled: p, id: y, setElement: C, elementRef: x } = c2(
    { kind: "group", value: t, disabled: o, hasChildren: l, defaultOpen: r },
    c
  ), w = t !== void 0;
  E.useEffect(() => {
    u.sortable && !w && console.warn(
      "Tree.Group: give every Group a `value` in a sortable tree, so `onMove` can name it as a parent."
    );
  }, [u.sortable, w]);
  const v = `${y}-label`, g = `${y}-group`, S = !l || u.isOpen(h, r), b = u.selectable ? u.getGroupSelection(h) : null, _ = () => u.setOpen(h, !S);
  return /* @__PURE__ */ f.jsxs(
    "li",
    {
      ref: C,
      role: "treeitem",
      "aria-labelledby": v,
      "aria-expanded": l ? S : void 0,
      "aria-level": d + 1,
      "aria-disabled": p || void 0,
      "aria-checked": b != null && b.selectable ? w7(b.state) : void 0,
      "data-state": l ? S ? "open" : "closed" : void 0,
      ...a,
      tabIndex: -1,
      className: A(r2, s),
      children: [
        /* @__PURE__ */ f.jsxs(
          i2,
          {
            nodeKey: h,
            elementRef: x,
            depth: d,
            disabled: p,
            children: [
              l ? /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, onClick: _, className: x7, children: /* @__PURE__ */ f.jsx(
                Fu,
                {
                  size: 14,
                  className: A(
                    "transition-transform duration-200",
                    S && "rotate-90"
                  )
                }
              ) }) : /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: sp }),
              b && /* @__PURE__ */ f.jsx(
                qo,
                {
                  id: `${y}-checkbox`,
                  "aria-hidden": !0,
                  tabIndex: -1,
                  onFocus: e2,
                  checked: b.state === "all",
                  indeterminate: b.state === "some",
                  disabled: p || !b.selectable,
                  onCheckedChange: (k) => u.setGroupSelected(h, k === !0),
                  className: "shrink-0"
                }
              ),
              /* @__PURE__ */ f.jsx(
                "span",
                {
                  id: v,
                  onClick: l ? _ : void 0,
                  className: A(
                    "min-w-0 flex-1 truncate select-none",
                    l && "cursor-pointer"
                  ),
                  children: e
                }
              ),
              n2(t, n)
            ]
          }
        ),
        /* @__PURE__ */ f.jsx(
          J1.Provider,
          {
            value: { parentKey: h, depth: d + 1, disabled: p },
            children: /* @__PURE__ */ f.jsx(
              "ul",
              {
                role: "group",
                id: g,
                hidden: !S,
                className: `border-divider-default divide-divider-default divide-y
            border-t empty:hidden`,
                style: o2(d + 1),
                children: i
              }
            )
          }
        )
      ]
    }
  );
}
const l2 = E.forwardRef(E7);
l2.displayName = "Tree.Group";
function P7({
  value: e,
  renderRowOverlay: t,
  disabled: n = !1,
  className: r,
  children: o,
  ...s
}, i) {
  const { ctx: a, depth: c, key: l, valueKey: u, isDisabled: d, id: h, setElement: p, elementRef: y } = c2({ kind: "item", value: e, disabled: n }, i), C = `${h}-label`, x = `${h}-checkbox`, w = a.selectable && u !== void 0, v = u !== void 0 && a.isSelected(u);
  return /* @__PURE__ */ f.jsx(
    "li",
    {
      ref: p,
      role: "treeitem",
      "aria-labelledby": C,
      "aria-level": c + 1,
      "aria-disabled": d || void 0,
      "aria-checked": w ? v : void 0,
      ...s,
      tabIndex: -1,
      className: A(r2, r),
      children: /* @__PURE__ */ f.jsxs(
        i2,
        {
          nodeKey: l,
          elementRef: y,
          depth: c,
          disabled: d,
          children: [
            /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: sp }),
            a.selectable && (w ? /* @__PURE__ */ f.jsx(
              qo,
              {
                id: x,
                "aria-hidden": !0,
                tabIndex: -1,
                onFocus: e2,
                checked: v,
                disabled: d,
                onCheckedChange: () => a.toggleItem(l),
                className: "shrink-0"
              }
            ) : /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: S7 })),
            w ? /* @__PURE__ */ f.jsx(
              "label",
              {
                id: C,
                htmlFor: x,
                className: A(
                  "min-w-0 flex-1 select-none",
                  d ? "cursor-not-allowed" : "cursor-pointer"
                ),
                children: o
              }
            ) : /* @__PURE__ */ f.jsx("span", { id: C, className: "min-w-0 flex-1", children: o }),
            n2(e, t)
          ]
        }
      )
    }
  );
}
const d2 = E.forwardRef(P7);
d2.displayName = "Tree.Item";
const vd = Object.assign(t2, {
  Group: l2,
  Item: d2,
  RowOverlay: _c
}), M7 = (e, t, n) => {
  const { getItemValue: r, getParentKey: o, getOrder: s, withPlacement: i } = n, a = e.find((d) => r(d) === t.key);
  if (!a) return e;
  const c = (d) => e.filter(
    (h) => (o(h) ?? null) === d && r(h) !== t.key
  ).sort((h, p) => s(h) - s(p)), l = /* @__PURE__ */ new Map(), u = c(t.to.parentKey);
  return u.splice(t.to.index, 0, a), u.forEach(
    (d, h) => l.set(r(d), [t.to.parentKey, h])
  ), t.from.parentKey !== t.to.parentKey && c(t.from.parentKey).forEach(
    (d, h) => l.set(r(d), [t.from.parentKey, h])
  ), e.map((d) => {
    const h = l.get(r(d));
    return h ? i(d, h[0], h[1]) : d;
  });
};
function O7({
  items: e,
  getParentKey: t,
  getLabel: n,
  getOrder: r,
  header: o,
  actions: s,
  actionsLayout: i = "auto",
  isItemDisabled: a,
  labels: c,
  onItemsChange: l,
  withPlacement: u,
  onMove: d,
  onSelectedChange: h,
  getItemValue: p = Z1,
  className: y,
  style: C,
  ...x
}, w) {
  const v = E.useRef(null), g = E.useId(), S = x["aria-label"] !== void 0 || x["aria-labelledby"] !== void 0;
  E.useImperativeHandle(
    w,
    () => ({
      collapseAll: () => {
        var D;
        return (D = v.current) == null ? void 0 : D.collapseAll();
      },
      expandAll: () => {
        var D;
        return (D = v.current) == null ? void 0 : D.expandAll();
      }
    }),
    []
  );
  const [b, _] = E.useState({
    expandableCount: 0,
    openCount: 0
  }), k = E.useMemo(
    () => p7(e, {
      getItemValue: p,
      getParentKey: t,
      ...r && { getOrder: r }
    }),
    [e, p, t, r]
  ), M = E.useRef(null);
  E.useEffect(() => {
    if (M.current === e) return;
    let D = 0;
    const G = (z) => (k.get(z) ?? []).forEach((B) => {
      D += 1, G(p(B));
    });
    G(null), D < e.length && (M.current = e, console.warn(
      `TreeList: ${e.length - D} item(s) cannot be reached from the top level. Check \`getParentKey\` for cycles.`
    ));
  }, [e, k, p]);
  const O = E.useMemo(() => {
    const D = /* @__PURE__ */ new Set();
    if (!a) return D;
    const G = (z, B) => (k.get(z) ?? []).forEach((j) => {
      const H = p(j);
      B && D.add(H), G(H, B || a(j));
    });
    return G(null, !1), D;
  }, [k, p, a]), R = c.actions ?? "Actions", I = E.useMemo(
    () => s ? (D) => {
      const G = p(D), z = s(D, {
        ancestorDisabled: O.has(G)
      });
      if (z.length === 0) return null;
      const B = i !== "buttons", j = (U) => /* @__PURE__ */ f.jsx(
        Ke,
        {
          type: "button",
          intent: U.intent ?? "secondary",
          size: "xs",
          danger: U.danger ?? !1,
          "aria-label": U.ariaLabel ?? (typeof U.label == "string" ? U.label : U.key),
          disabled: U.disabled ?? !1,
          onClick: () => U.onAction(D),
          className: A(U.intent === "text" && "min-w-0 px-0"),
          children: U.label
        },
        U.key
      ), H = i !== "menu" && /* @__PURE__ */ f.jsx(
        "span",
        {
          className: A(
            "contents",
            i === "auto" && "@max-4xl/tree-list:hidden max-md:hidden"
          ),
          children: z.map(j)
        }
      ), P = z.filter(
        (U) => U.besideMenu
      ), F = B && P.length > 0 && /* @__PURE__ */ f.jsx(
        "span",
        {
          className: i === "auto" ? "md:@max-4xl/tree-list:contents hidden" : "md:contents hidden",
          children: P.map(j)
        }
      ), q = B && P.length > 0, W = P.length === z.length, $ = B && /* @__PURE__ */ f.jsx(
        R7,
        {
          item: D,
          actions: z,
          label: R,
          fadeIn: q,
          className: W ? "max-md:contents hidden" : i === "auto" ? "@max-4xl/tree-list:contents max-md:contents hidden" : "contents"
        }
      );
      return /* @__PURE__ */ f.jsxs(
        vd.RowOverlay,
        {
          className: A(
            "has-[[data-force-visible]]:opacity-100",
            B && `max-md:static max-md:bg-none max-md:px-0
                      max-md:opacity-100`,
            q && (i === "auto" ? `@max-4xl/tree-list:static @max-4xl/tree-list:bg-none
                        @max-4xl/tree-list:px-0 @max-4xl/tree-list:opacity-100` : "px-0 static bg-none opacity-100")
          ),
          children: [
            H,
            F,
            $
          ]
        }
      );
    } : void 0,
    [s, i, R, O, p]
  ), N = E.useMemo(() => {
    const D = (G) => (k.get(G) ?? []).map((z) => {
      const B = p(z);
      return /* @__PURE__ */ f.jsx(
        vd.Group,
        {
          value: z,
          label: n(z),
          disabled: (a == null ? void 0 : a(z)) ?? !1,
          ...I && { renderRowOverlay: I },
          children: D(B)
        },
        B
      );
    });
    return D(null);
  }, [
    k,
    p,
    n,
    a,
    I
  ]), T = l ? (D) => {
    l(
      M7(e, D, {
        getItemValue: p,
        getParentKey: t,
        getOrder: r,
        withPlacement: u
      })
    ), d == null || d(D);
  } : d, V = b.expandableCount > 0 && b.openCount < b.expandableCount, L = b.openCount > 0;
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      className: A("@container/tree-list flex w-full flex-col", y),
      style: C,
      children: [
        /* @__PURE__ */ f.jsxs(
          "div",
          {
            className: `gap-xs pb-sm text-sm text-body-secondary flex items-center
          justify-end`,
            children: [
              /* @__PURE__ */ f.jsx(wi, { asChild: !0, intent: "tertiary", disabled: !V, children: /* @__PURE__ */ f.jsx(
                "button",
                {
                  type: "button",
                  disabled: !V,
                  onClick: () => {
                    var D;
                    return (D = v.current) == null ? void 0 : D.expandAll();
                  },
                  children: c.expandAll
                }
              ) }),
              /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, children: "|" }),
              /* @__PURE__ */ f.jsx(wi, { asChild: !0, intent: "tertiary", disabled: !L, children: /* @__PURE__ */ f.jsx(
                "button",
                {
                  type: "button",
                  disabled: !L,
                  onClick: () => {
                    var D;
                    return (D = v.current) == null ? void 0 : D.collapseAll();
                  },
                  children: c.collapseAll
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ f.jsxs("div", { className: "border-surface-default bg-surface-primary border-y", children: [
          /* @__PURE__ */ f.jsx("div", { className: "bg-surface-tertiary pl-xs h-10 flex items-center", children: /* @__PURE__ */ f.jsx(
            "div",
            {
              id: g,
              className: "px-md text-sm text-body-secondary truncate",
              children: o
            }
          ) }),
          /* @__PURE__ */ f.jsx(
            vd,
            {
              ref: v,
              size: "lg",
              "aria-labelledby": S ? void 0 : g,
              getItemValue: p,
              ...h && { onSelectedChange: h },
              onExpandedCountChange: _,
              ...T && { onMove: T },
              className: `border-surface-default divide-surface-default rounded-none
            border-x-0 border-t border-b-0`,
              indentBase: "xl",
              indentStep: "lg",
              ...x,
              children: N
            }
          )
        ] })
      ]
    }
  );
}
function R7({
  item: e,
  actions: t,
  label: n,
  fadeIn: r,
  className: o
}) {
  const [s, i] = E.useState(!1), [a, c] = E.useState(!1), l = E.useRef(!1);
  return /* @__PURE__ */ f.jsx("span", { className: o, "data-force-visible": s || void 0, children: /* @__PURE__ */ f.jsxs(sl, { open: s, onOpenChange: i, children: [
    /* @__PURE__ */ f.jsx(
      Jt,
      {
        content: n,
        disableHoverableContent: !0,
        open: a,
        onOpenChange: (u) => c(u && !l.current),
        children: /* @__PURE__ */ f.jsx(il, { asChild: !0, children: /* @__PURE__ */ f.jsx(
          Ke,
          {
            type: "button",
            intent: "tertiary",
            size: "xs",
            icon: _g,
            "aria-label": n,
            className: A(
              r && `max-md:opacity-100 opacity-0 transition-opacity
                  group-hover:opacity-100 group-has-[:focus-visible]:opacity-100
                  data-[state=open]:opacity-100
                  [li:focus-visible>div_&]:opacity-100`
            )
          }
        ) })
      }
    ),
    /* @__PURE__ */ f.jsx(
      ol,
      {
        align: "end",
        onCloseAutoFocus: () => {
          l.current = !0, setTimeout(() => {
            l.current = !1;
          });
        },
        children: t.map((u) => /* @__PURE__ */ f.jsx(
          sc,
          {
            intent: u.danger ? "danger" : "default",
            disabled: u.disabled ?? !1,
            onSelect: () => u.onAction(e),
            className: A(u.besideMenu && "md:hidden"),
            children: u.menuLabel ?? u.label
          },
          u.key
        ))
      }
    )
  ] }) });
}
const D7 = E.forwardRef(O7);
D7.displayName = "TreeList";
const N7 = ve(
  `focus-visible:ring-interactive-focused relative cursor-pointer border-1
  border-dashed transition-colors focus-visible:ring-4
  focus-visible:outline-none`,
  {
    variants: {
      size: {
        small: "pt-md pb-lg min-h-20 rounded-sm",
        large: "pt-6.5 pb-9.75 px-xl rounded-lg"
      },
      state: {
        default: `border-interactive-default bg-surface-primary
        hover:bg-surface-secondary`,
        dragging: "bg-surface-success border-interactive-focused border-solid",
        success: "border-shape-status-success bg-surface-success",
        error: "border-shape-status-alert bg-surface-alert",
        inProgress: "border-interactive-default bg-surface-primary"
      },
      disabled: {
        true: `border-interactive-disabled bg-surface-disabled
        cursor-not-allowed opacity-50`,
        false: ""
      }
    },
    compoundVariants: [],
    defaultVariants: {
      size: "small",
      state: "default"
    }
  }
), I7 = E.forwardRef(
  ({
    className: e,
    size: t,
    state: n,
    onFileSelect: r,
    accept: o,
    multiple: s = !1,
    disabled: i = !1,
    progress: a,
    fileName: c,
    fileSize: l,
    errorMessage: u,
    successMessage: d,
    onFileRemove: h,
    dragDropText: p = "ここにドラッグ&ドロップ",
    orText: y = "または",
    selectFileText: C = "ファイルを選択",
    dropFilesText: x = "ここにファイルをドロップ",
    uploadingText: w = "アップロード中…",
    uploadCompletedText: v = "アップロードが完了しました",
    uploadFailedText: g = "アップロードに失敗しました",
    ...S
  }, b) => {
    const [_, k] = ht(!1), M = yt(null), O = Me(
      (P) => {
        P.preventDefault(), P.stopPropagation(), _ || k(!0);
      },
      [_]
    ), R = Me((P) => {
      P.preventDefault(), P.stopPropagation(), k(!1);
    }, []), I = Me((P) => {
      P.preventDefault(), P.stopPropagation();
    }, []), N = Me(
      (P) => {
        if (P.preventDefault(), P.stopPropagation(), k(!1), i) return;
        const F = P.dataTransfer.files;
        F && F.length > 0 && (r == null || r(F));
      },
      [i, r]
    ), T = Me(() => {
      var P;
      i || (P = M.current) == null || P.click();
    }, [i]), V = Me(
      (P) => {
        const F = P.target.files;
        F && F.length > 0 && (r == null || r(F));
      },
      [r]
    ), L = _ ? "dragging" : n, D = () => /* @__PURE__ */ f.jsx(
      $2,
      {
        className: `text-shape-interactive-primary-default mb-2.25 mx-auto
            block`,
        size: t === "large" ? 74 : 32
      }
    ), G = () => /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs leading-6 flex flex-col items-center", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "mb-xxs text-center", children: [
        /* @__PURE__ */ f.jsx("p", { className: "text-body-secondary", children: p }),
        /* @__PURE__ */ f.jsx("p", { className: "text-body-secondary text-sm", children: y })
      ] }),
      /* @__PURE__ */ f.jsx(
        Ke,
        {
          size: "xs",
          intent: "tertiary",
          className: _ ? "" : "z-10",
          icon: bp,
          onClick: (P) => {
            P.stopPropagation(), T();
          },
          children: C
        }
      )
    ] }), z = () => /* @__PURE__ */ f.jsxs("div", { className: "flex flex-col items-center text-center", children: [
      D(),
      /* @__PURE__ */ f.jsxs("p", { className: "text-body-secondary font-normal mb-2", children: [
        x,
        " ",
        /* @__PURE__ */ f.jsx("span", { className: "text-sm", children: y })
      ] }),
      /* @__PURE__ */ f.jsx(
        Ke,
        {
          size: "xs",
          intent: "tertiary",
          className: _ ? "" : "z-10",
          icon: bp,
          onClick: (P) => {
            P.stopPropagation(), T();
          },
          children: C
        }
      )
    ] }), B = () => {
      const P = t === "small" ? "document_file_name.csv" : "document_file_name.pdf";
      return L === "inProgress" && a !== void 0 ? /* @__PURE__ */ f.jsxs("div", { className: "mt-xxs gap-xs flex flex-col", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex flex-col", children: [
          /* @__PURE__ */ f.jsx("p", { className: "text-body-primary", children: c || P }),
          /* @__PURE__ */ f.jsxs("div", { className: "text-body-secondary flex", children: [
            /* @__PURE__ */ f.jsxs("span", { children: [
              "（",
              l || "12kb",
              "）"
            ] }),
            /* @__PURE__ */ f.jsx("span", { children: w })
          ] })
        ] }),
        /* @__PURE__ */ f.jsx("div", { className: "w-full", children: /* @__PURE__ */ f.jsx(
          al.Linear,
          {
            indeterminate: !a,
            value: a,
            className: "h-1"
          }
        ) })
      ] }) : L === "success" ? /* @__PURE__ */ f.jsxs("div", { className: "mt-xxs flex flex-col", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ f.jsx("p", { className: "text-body-primary", children: c || P }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "hover:bg-surface-secondary rounded p-xxs",
              onClick: (F) => {
                F.stopPropagation(), h == null || h();
              },
              children: /* @__PURE__ */ f.jsx(eC, { size: 24, className: "text-shape-primary" })
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex items-center", children: [
          /* @__PURE__ */ f.jsx(
            T2,
            {
              size: 24,
              className: "text-shape-status-success"
            }
          ),
          /* @__PURE__ */ f.jsx("p", { className: "text-interactive-primary-default", children: d || v })
        ] })
      ] }) : L === "error" ? /* @__PURE__ */ f.jsxs("div", { className: "mt-xxs gap-xxs flex flex-col", children: [
        /* @__PURE__ */ f.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ f.jsx("p", { className: "text-body-alert", children: c || P }) }),
        /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex items-center", children: [
          /* @__PURE__ */ f.jsx(_2, { size: 24, className: "text-shape-status-alert" }),
          /* @__PURE__ */ f.jsx("p", { className: "text-body-alert", children: u || g })
        ] })
      ] }) : null;
    }, j = () => t === "small" ? G() : z(), H = () => /* @__PURE__ */ f.jsx(
      "div",
      {
        className: "top-0 left-0 absolute h-full w-full",
        onDragEnter: O,
        onDragLeave: R,
        onDragOver: I,
        onDrop: N
      }
    );
    return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs(
        "div",
        {
          ref: b,
          className: A(
            "relative",
            N7({ size: t, state: L, disabled: i }),
            e
          ),
          onClick: T,
          role: "button",
          tabIndex: i ? -1 : 0,
          "aria-disabled": i,
          ...S,
          children: [
            /* @__PURE__ */ f.jsx(
              "input",
              {
                ref: M,
                type: "file",
                className: "sr-only",
                accept: o,
                multiple: s,
                onChange: V,
                disabled: i
              }
            ),
            H(),
            j()
          ]
        }
      ),
      (L === "inProgress" && a !== void 0 || L === "success" || L === "error") && B()
    ] });
  }
);
I7.displayName = "FileUploader";
export {
  o6 as Accordion,
  r6 as AccountMenu,
  Ux as AutoSuggest,
  ER as Badge,
  OR as Breadcrumbs,
  Ke as Button,
  bx as Calendar,
  dI as Callout,
  s6 as Card,
  qo as Checkbox,
  mI as CheckboxGroup,
  vI as ChoiceChip,
  bI as ChoiceChipGroup,
  a6 as DataSheet,
  jx as DataSheetAction,
  kx as DataSheetHeader,
  Px as DataSheetKeyValue,
  Ex as DataSheetSection,
  Dx as DataSheetTable,
  Tx as DataSheetTableActionsCell,
  Ix as DataSheetTableBody,
  ac as DataSheetTableCell,
  Nx as DataSheetTableHeader,
  Ax as DataSheetTableRow,
  TI as DatePicker,
  c6 as Dialog,
  sl as Dropdown,
  ol as DropdownContent,
  sc as DropdownItem,
  kR as DropdownLabel,
  _R as DropdownSeparator,
  il as DropdownTrigger,
  I7 as FileUploader,
  XI as FooterProvider,
  d6 as FormField,
  m6 as Logo,
  eA as MobileNavigation,
  tA as MobileNavigationItem,
  nA as MobileNavigationSection,
  TA as MultiSelect,
  l6 as MultiStepDialog,
  LA as Pagination,
  al as ProgressIndicator,
  f6 as RadioButton,
  h6 as RadioButtonGroup,
  ZA as SearchBar,
  p6 as SegmentedControl,
  Qd as Select,
  n5 as SideNavigation,
  d0 as SideNavigationCollapseButton,
  Bx as SideNavigationItem,
  zx as SideNavigationProvider,
  Hx as SideNavigationSection,
  P6 as Sortable,
  M6 as StatusIndicator,
  V3 as Stepper,
  z3 as Switch,
  K1 as Tab,
  r7 as TabBar,
  B3 as Table,
  G3 as TableBody,
  X3 as TableCaption,
  q3 as TableCell,
  U1 as TableCoverMessage,
  Y3 as TableFooter,
  K3 as TableHead,
  O6 as TableHeadSortButton,
  H3 as TableHeader,
  U3 as TableRow,
  Z3 as TableRowOverlay,
  cc as Tag,
  Kx as TagInput,
  s7 as TextArea,
  u6 as TextField,
  wi as TextLink,
  R6 as ToastItem,
  D6 as ToastProvider,
  Jt as Tooltip,
  i6 as TooltipProvider,
  vd as Tree,
  D7 as TreeList,
  M7 as applyTreeListMove,
  N6 as applyTreeMove,
  aA as colorCodeToTokenMap,
  zI as focusFirstTextField,
  p7 as groupFlatTreeItems,
  ri as iconVariants,
  NI as inputVariants,
  $x as inputWrapperVariants,
  Z1 as resolveTreeValue,
  Yi as useSideNavigation
};
