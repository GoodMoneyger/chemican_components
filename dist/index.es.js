var sp = (e) => {
  throw TypeError(e);
};
var ap = (e, t, n) => t.has(e) || sp("Cannot " + n);
var wt = (e, t, n) => (ap(e, t, "read from private field"), n ? n.call(e) : t.get(e)), ip = (e, t, n) => t.has(e) ? sp("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Rl = (e, t, n, r) => (ap(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n);
import * as m from "react";
import k, { forwardRef as hv, createElement as Dl, useState as ht, useLayoutEffect as Iu, createContext as Oa, useContext as da, useCallback as Me, useRef as yt, useEffect as xn, useMemo as Qr, useInsertionEffect as J1, memo as e2, startTransition as t2, useImperativeHandle as n2 } from "react";
import * as is from "react-dom";
import { flushSync as gd } from "react-dom";
var oi = { exports: {} }, Es = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cp;
function r2() {
  if (cp) return Es;
  cp = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function n(r, o, s) {
    var a = null;
    if (s !== void 0 && (a = "" + s), o.key !== void 0 && (a = "" + o.key), "key" in o) {
      s = {};
      for (var i in o)
        i !== "key" && (s[i] = o[i]);
    } else s = o;
    return o = s.ref, {
      $$typeof: e,
      type: r,
      key: a,
      ref: o !== void 0 ? o : null,
      props: s
    };
  }
  return Es.Fragment = t, Es.jsx = n, Es.jsxs = n, Es;
}
var Ms = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lp;
function o2() {
  return lp || (lp = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(E) {
      if (E == null) return null;
      if (typeof E == "function")
        return E.$$typeof === I ? null : E.displayName || E.name || null;
      if (typeof E == "string") return E;
      switch (E) {
        case y:
          return "Fragment";
        case g:
          return "Profiler";
        case w:
          return "StrictMode";
        case _:
          return "Suspense";
        case P:
          return "SuspenseList";
        case R:
          return "Activity";
        case N:
          return "ViewTransition";
      }
      if (typeof E == "object")
        switch (typeof E.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), E.$$typeof) {
          case x:
            return "Portal";
          case C:
            return E.displayName || "Context";
          case v:
            return (E._context.displayName || "Context") + ".Consumer";
          case S:
            var W = E.render;
            return E = E.displayName, E || (E = W.displayName || W.name || "", E = E !== "" ? "ForwardRef(" + E + ")" : "ForwardRef"), E;
          case M:
            return W = E.displayName || null, W !== null ? W : e(E.type) || "Memo";
          case O:
            W = E._payload, E = E._init;
            try {
              return e(E(W));
            } catch {
            }
        }
      return null;
    }
    function t(E) {
      return "" + E;
    }
    function n(E) {
      try {
        t(E);
        var W = !1;
      } catch {
        W = !0;
      }
      if (W) {
        W = console;
        var U = W.error, F = typeof Symbol == "function" && Symbol.toStringTag && E[Symbol.toStringTag] || E.constructor.name || "Object";
        return U.call(
          W,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          F
        ), t(E);
      }
    }
    function r(E) {
      if (E === y) return "<>";
      if (typeof E == "object" && E !== null && E.$$typeof === O)
        return "<...>";
      try {
        var W = e(E);
        return W ? "<" + W + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var E = j.A;
      return E === null ? null : E.getOwner();
    }
    function s() {
      return Error("react-stack-top-frame");
    }
    function a(E) {
      if (V.call(E, "key")) {
        var W = Object.getOwnPropertyDescriptor(E, "key").get;
        if (W && W.isReactWarning) return !1;
      }
      return E.key !== void 0;
    }
    function i(E, W) {
      function U() {
        G || (G = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          W
        ));
      }
      U.isReactWarning = !0, Object.defineProperty(E, "key", {
        get: U,
        configurable: !0
      });
    }
    function c() {
      var E = e(this.type);
      return z[E] || (z[E] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), E = this.props.ref, E !== void 0 ? E : null;
    }
    function l(E, W, U, F, $, K) {
      var le = U.ref;
      return E = {
        $$typeof: b,
        type: E,
        key: W,
        props: U,
        _owner: F
      }, (le !== void 0 ? le : null) !== null ? Object.defineProperty(E, "ref", {
        enumerable: !1,
        get: c
      }) : Object.defineProperty(E, "ref", { enumerable: !1, value: null }), E._store = {}, Object.defineProperty(E._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(E, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(E, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: $
      }), Object.defineProperty(E, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: K
      }), Object.freeze && (Object.freeze(E.props), Object.freeze(E)), E;
    }
    function u(E, W, U, F, $, K) {
      var le = W.children;
      if (le !== void 0)
        if (F)
          if (L(le)) {
            for (F = 0; F < le.length; F++)
              d(le[F]);
            Object.freeze && Object.freeze(le);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else d(le);
      if (V.call(W, "key")) {
        le = e(E);
        var q = Object.keys(W).filter(function(be) {
          return be !== "key";
        });
        F = 0 < q.length ? "{key: someKey, " + q.join(": ..., ") + ": ...}" : "{key: someKey}", H[le + F] || (q = 0 < q.length ? "{" + q.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          F,
          le,
          q,
          le
        ), H[le + F] = !0);
      }
      if (le = null, U !== void 0 && (n(U), le = "" + U), a(W) && (n(W.key), le = "" + W.key), "key" in W) {
        U = {};
        for (var X in W)
          X !== "key" && (U[X] = W[X]);
      } else U = W;
      return le && i(
        U,
        typeof E == "function" ? E.displayName || E.name || "Unknown" : E
      ), l(
        E,
        le,
        U,
        o(),
        $,
        K
      );
    }
    function d(E) {
      h(E) ? E._store && (E._store.validated = 1) : typeof E == "object" && E !== null && E.$$typeof === O && (E._payload.status === "fulfilled" ? h(E._payload.value) && E._payload.value._store && (E._payload.value._store.validated = 1) : E._store && (E._store.validated = 1));
    }
    function h(E) {
      return typeof E == "object" && E !== null && E.$$typeof === b;
    }
    var p = k, b = Symbol.for("react.transitional.element"), x = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), w = Symbol.for("react.strict_mode"), g = Symbol.for("react.profiler"), v = Symbol.for("react.consumer"), C = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), _ = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), M = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), R = Symbol.for("react.activity"), N = Symbol.for("react.view_transition"), I = Symbol.for("react.client.reference"), j = p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, V = Object.prototype.hasOwnProperty, L = Array.isArray, D = console.createTask ? console.createTask : function() {
      return null;
    };
    p = {
      react_stack_bottom_frame: function(E) {
        return E();
      }
    };
    var G, z = {}, B = p.react_stack_bottom_frame.bind(
      p,
      s
    )(), T = D(r(s)), H = {};
    Ms.Fragment = y, Ms.jsx = function(E, W, U) {
      var F = 1e4 > j.recentlyCreatedOwnerStacks++;
      if (F) {
        var $ = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var K = Error("react-stack-top-frame");
        Error.stackTraceLimit = $;
      } else K = B;
      return u(
        E,
        W,
        U,
        !1,
        K,
        F ? D(r(E)) : T
      );
    }, Ms.jsxs = function(E, W, U) {
      var F = 1e4 > j.recentlyCreatedOwnerStacks++;
      if (F) {
        var $ = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var K = Error("react-stack-top-frame");
        Error.stackTraceLimit = $;
      } else K = B;
      return u(
        E,
        W,
        U,
        !0,
        K,
        F ? D(r(E)) : T
      );
    };
  })()), Ms;
}
var dp;
function s2() {
  return dp || (dp = 1, process.env.NODE_ENV === "production" ? oi.exports = r2() : oi.exports = o2()), oi.exports;
}
var f = s2();
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
var a2 = {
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
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $e = (e, t, n, r) => {
  const o = hv(
    ({
      color: s = "currentColor",
      size: a = 24,
      stroke: i = 2,
      title: c,
      className: l,
      children: u,
      ...d
    }, h) => Dl(
      "svg",
      {
        ref: h,
        ...a2[e],
        width: a,
        height: a,
        className: ["tabler-icon", `tabler-icon-${t}`, l].filter(Boolean).join(" "),
        ...e === "filled" ? {
          fill: s
        } : {
          strokeWidth: i,
          stroke: s
        },
        ...d
      },
      [
        c && Dl("title", { key: "svg-title" }, c),
        ...r.map(([p, b]) => Dl(p, b)),
        ...Array.isArray(u) ? u : [u]
      ]
    )
  );
  return o.displayName = `${n}`, o;
};
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i2 = [["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0", key: "svg-0" }], ["path", { d: "M12 8v4", key: "svg-1" }], ["path", { d: "M12 16h.01", key: "svg-2" }]], c2 = /* @__PURE__ */ $e("outline", "alert-circle", "AlertCircle", i2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l2 = [["path", { d: "M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12", key: "svg-0" }], ["path", { d: "M16 3l0 4", key: "svg-1" }], ["path", { d: "M8 3l0 4", key: "svg-2" }], ["path", { d: "M4 11l16 0", key: "svg-3" }], ["path", { d: "M8 15h2v2h-2l0 -2", key: "svg-4" }]], d2 = /* @__PURE__ */ $e("outline", "calendar-event", "CalendarEvent", l2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u2 = [["path", { d: "M5 12l5 5l10 -10", key: "svg-0" }]], pv = /* @__PURE__ */ $e("outline", "check", "Check", u2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f2 = [["path", { d: "M6 9l6 6l6 -6", key: "svg-0" }]], Ra = /* @__PURE__ */ $e("outline", "chevron-down", "ChevronDown", f2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h2 = [["path", { d: "M15 6l-6 6l6 6", key: "svg-0" }]], p2 = /* @__PURE__ */ $e("outline", "chevron-left", "ChevronLeft", h2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m2 = [["path", { d: "M9 6l6 6l-6 6", key: "svg-0" }]], Tu = /* @__PURE__ */ $e("outline", "chevron-right", "ChevronRight", m2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v2 = [["path", { d: "M6 15l6 -6l6 6", key: "svg-0" }]], g2 = /* @__PURE__ */ $e("outline", "chevron-up", "ChevronUp", v2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b2 = [["path", { d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", key: "svg-0" }], ["path", { d: "M9 12l2 2l4 -4", key: "svg-1" }]], y2 = /* @__PURE__ */ $e("outline", "circle-check", "CircleCheck", b2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x2 = [["path", { d: "M12 18.004h-5.343c-2.572 -.004 -4.657 -2.011 -4.657 -4.487c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.38 0 2.57 .811 3.128 1.986", key: "svg-0" }], ["path", { d: "M19 22v-6", key: "svg-1" }], ["path", { d: "M22 19l-3 -3l-3 3", key: "svg-2" }]], w2 = /* @__PURE__ */ $e("outline", "cloud-up", "CloudUp", x2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C2 = [["path", { d: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-0" }], ["path", { d: "M11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-1" }], ["path", { d: "M11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-2" }]], mv = /* @__PURE__ */ $e("outline", "dots-vertical", "DotsVertical", C2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S2 = [["path", { d: "M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-0" }], ["path", { d: "M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-1" }], ["path", { d: "M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-2" }], ["path", { d: "M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-3" }], ["path", { d: "M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-4" }], ["path", { d: "M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-5" }]], vv = /* @__PURE__ */ $e("outline", "grip-vertical", "GripVertical", S2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _2 = [["path", { d: "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12", key: "svg-0" }], ["path", { d: "M9 4v16", key: "svg-1" }], ["path", { d: "M15 10l-2 2l2 2", key: "svg-2" }]], k2 = /* @__PURE__ */ $e("outline", "layout-sidebar-left-collapse", "LayoutSidebarLeftCollapse", _2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P2 = [["path", { d: "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12", key: "svg-0" }], ["path", { d: "M9 4v16", key: "svg-1" }], ["path", { d: "M14 10l2 2l-2 2", key: "svg-2" }]], E2 = /* @__PURE__ */ $e("outline", "layout-sidebar-left-expand", "LayoutSidebarLeftExpand", P2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M2 = [["path", { d: "M12 6l0 -3", key: "svg-0" }], ["path", { d: "M16.25 7.75l2.15 -2.15", key: "svg-1" }], ["path", { d: "M18 12l3 0", key: "svg-2" }], ["path", { d: "M16.25 16.25l2.15 2.15", key: "svg-3" }], ["path", { d: "M12 18l0 3", key: "svg-4" }], ["path", { d: "M7.75 16.25l-2.15 2.15", key: "svg-5" }], ["path", { d: "M6 12l-3 0", key: "svg-6" }], ["path", { d: "M7.75 7.75l-2.15 -2.15", key: "svg-7" }]], O2 = /* @__PURE__ */ $e("outline", "loader", "Loader", M2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R2 = [["path", { d: "M4 6l16 0", key: "svg-0" }], ["path", { d: "M4 12l16 0", key: "svg-1" }], ["path", { d: "M4 18l16 0", key: "svg-2" }]], D2 = /* @__PURE__ */ $e("outline", "menu-2", "Menu2", R2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N2 = [["path", { d: "M5 12l14 0", key: "svg-0" }]], A2 = /* @__PURE__ */ $e("outline", "minus", "Minus", N2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I2 = [["path", { d: "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4", key: "svg-0" }], ["path", { d: "M13.5 6.5l4 4", key: "svg-1" }]], gv = /* @__PURE__ */ $e("outline", "pencil", "Pencil", I2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T2 = [["path", { d: "M3.06 13a9 9 0 1 0 .49 -4.087", key: "svg-0" }], ["path", { d: "M3 4.001v5h5", key: "svg-1" }], ["path", { d: "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-2" }]], bv = /* @__PURE__ */ $e("outline", "restore", "Restore", T2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j2 = [["path", { d: "M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", key: "svg-0" }], ["path", { d: "M21 21l-6 -6", key: "svg-1" }]], ju = /* @__PURE__ */ $e("outline", "search", "Search", j2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $2 = [["path", { d: "M4 7h16", key: "svg-0" }], ["path", { d: "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12", key: "svg-1" }], ["path", { d: "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3", key: "svg-2" }], ["path", { d: "M10 12l4 4m0 -4l-4 4", key: "svg-3" }]], W2 = /* @__PURE__ */ $e("outline", "trash-x", "TrashX", $2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F2 = [["path", { d: "M4 7l16 0", key: "svg-0" }], ["path", { d: "M10 11l0 6", key: "svg-1" }], ["path", { d: "M14 11l0 6", key: "svg-2" }], ["path", { d: "M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12", key: "svg-3" }], ["path", { d: "M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3", key: "svg-4" }]], yv = /* @__PURE__ */ $e("outline", "trash", "Trash", F2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L2 = [["path", { d: "M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0", key: "svg-0" }], ["path", { d: "M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2", key: "svg-1" }]], V2 = /* @__PURE__ */ $e("outline", "user", "User", L2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z2 = [["path", { d: "M18 6l-12 12", key: "svg-0" }], ["path", { d: "M6 6l12 12", key: "svg-1" }]], $u = /* @__PURE__ */ $e("outline", "x", "X", z2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B2 = [["path", { d: "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm.01 13l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-.01 -8a1 1 0 0 0 -.993 .883l-.007 .117v4l.007 .117a1 1 0 0 0 1.986 0l.007 -.117v-4l-.007 -.117a1 1 0 0 0 -.993 -.883z", key: "svg-0" }]], H2 = /* @__PURE__ */ $e("filled", "alert-circle-filled", "AlertCircleFilled", B2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G2 = [["path", { d: "M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-1.293 5.953a1 1 0 0 0 -1.32 -.083l-.094 .083l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.403 1.403l.083 .094l2 2l.094 .083a1 1 0 0 0 1.226 0l.094 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z", key: "svg-0" }]], xv = /* @__PURE__ */ $e("filled", "circle-check-filled", "CircleCheckFilled", G2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y2 = [["path", { d: "M17 3.34a10 10 0 1 1 -15 8.66l.005 -.324a10 10 0 0 1 14.995 -8.336m-5 11.66a1 1 0 0 0 -1 1v.01a1 1 0 0 0 2 0v-.01a1 1 0 0 0 -1 -1m0 -7a1 1 0 0 0 -1 1v4a1 1 0 0 0 2 0v-4a1 1 0 0 0 -1 -1", key: "svg-0" }]], up = /* @__PURE__ */ $e("filled", "exclamation-circle-filled", "ExclamationCircleFilled", Y2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U2 = [["path", { d: "M9 3a1 1 0 0 1 .608 .206l.1 .087l2.706 2.707h6.586a3 3 0 0 1 2.995 2.824l.005 .176v8a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-11a3 3 0 0 1 2.824 -2.995l.176 -.005h4z", key: "svg-0" }]], fp = /* @__PURE__ */ $e("filled", "folder-filled", "FolderFilled", U2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K2 = [["path", { d: "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 9h-1l-.117 .007a1 1 0 0 0 0 1.986l.117 .007v3l.007 .117a1 1 0 0 0 .876 .876l.117 .007h1l.117 -.007a1 1 0 0 0 .876 -.876l.007 -.117l-.007 -.117a1 1 0 0 0 -.764 -.857l-.112 -.02l-.117 -.006v-3l-.007 -.117a1 1 0 0 0 -.876 -.876l-.117 -.007zm.01 -3l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007z", key: "svg-0" }]], Ni = /* @__PURE__ */ $e("filled", "info-circle-filled", "InfoCircleFilled", K2);
/**
 * @license @tabler/icons-react v3.55.0 - MIT
 *
 * This source code is licensed under the MIT license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q2 = [["path", { d: "M12 2a5 5 0 0 1 5 5v3a3 3 0 0 1 3 3v6a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-6a3 3 0 0 1 3 -3v-3a5 5 0 0 1 5 -5m0 12a2 2 0 0 0 -1.995 1.85l-.005 .15a2 2 0 1 0 2 -2m0 -10a3 3 0 0 0 -3 3v3h6v-3a3 3 0 0 0 -3 -3", key: "svg-0" }]], X2 = /* @__PURE__ */ $e("filled", "lock-filled", "LockFilled", q2);
var Z2 = Object.defineProperty, Wu = (e, t) => Z2(e, "name", { value: t, configurable: !0 });
function bd(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Wu(bd, "setRef");
function Jr(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((o) => {
      const s = bd(o, t);
      return !n && typeof s == "function" && (n = !0), s;
    });
    if (n)
      return () => {
        for (let o = 0; o < r.length; o++) {
          const s = r[o];
          typeof s == "function" ? s() : bd(e[o], null);
        }
      };
  };
}
Wu(Jr, "composeRefs");
function xe(...e) {
  return m.useCallback(Jr(...e), e);
}
Wu(xe, "useComposedRefs");
var Q2 = Object.defineProperty, Jt = (e, t) => Q2(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Cn(e) {
  const t = m.forwardRef((n, r) => {
    let { children: o, ...s } = n, a = null, i = !1;
    const c = [];
    o = Ev(o), m.Children.forEach(o, (h) => {
      var p;
      if (kv(h)) {
        i = !0;
        const b = h;
        let x = "child" in b.props ? b.props.child : b.props.children;
        for (; Lu(x) && typeof Qi == "function"; )
          x = Qi(x._payload);
        a = J2(b, x), c.push((p = a == null ? void 0 : a.props) == null ? void 0 : p.children);
      } else
        c.push(h);
    }), a ? a = m.cloneElement(a, void 0, c) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !i && m.Children.count(o) === 1 && m.isValidElement(o) && (a = o)
    );
    const l = a ? _v(a) : void 0, u = xe(r, l);
    if (!a) {
      if (o || o === 0)
        throw new Error(
          i ? nC(e) : tC(e)
        );
      return o;
    }
    const d = Sv(s, a.props ?? {});
    return a.type !== m.Fragment && (d.ref = r ? u : l), m.cloneElement(a, d);
  });
  return t.displayName = `${e}.Slot`, t;
}
Jt(Cn, "createSlot");
var ao = /* @__PURE__ */ Cn("Slot"), wv = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Fu(e) {
  const t = /* @__PURE__ */ Jt((n) => "child" in n ? n.children(n.child) : n.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = wv, t;
}
Jt(Fu, "createSlottable");
var Cv = /* @__PURE__ */ Fu("Slottable"), J2 = /* @__PURE__ */ Jt((e, t) => "child" in e.props ? m.isValidElement(t) ? m.cloneElement(t, void 0, e.props.children(t.props.children)) : null : m.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function Sv(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r], s = t[r];
    /^on[A-Z]/.test(r) ? o && s ? n[r] = (...i) => {
      const c = s(...i);
      return o(...i), c;
    } : o && (n[r] = o) : r === "style" ? n[r] = { ...o, ...s } : r === "className" ? n[r] = [o, s].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = Mv(s, o));
  }
  return { ...e, ...n };
}
Jt(Sv, "mergeProps");
function _v(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
Jt(_v, "getElementRef");
function kv(e) {
  return m.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === wv;
}
Jt(kv, "isSlottable");
var eC = Symbol.for("react.lazy");
function Lu(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === eC && "_payload" in e && Pv(e._payload);
}
Jt(Lu, "isLazyComponent");
function Pv(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
Jt(Pv, "isPromiseLike");
function Ev(e) {
  let t = e;
  for (; Lu(t) && typeof Qi == "function"; )
    t = Qi(t._payload);
  return t;
}
Jt(Ev, "useUnwrappedLazy");
function Mv(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Jt(Mv, "concatAriaDescribedby");
var tC = /* @__PURE__ */ Jt((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), nC = /* @__PURE__ */ Jt((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Qi = m[" use ".trim().toString()], rC = Object.defineProperty, oC = (e, t) => rC(e, "name", { value: t, configurable: !0 }), sC = [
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
], ue = sC.reduce((e, t) => {
  const n = /* @__PURE__ */ Cn(`Primitive.${t}`), r = m.forwardRef((o, s) => {
    const { asChild: a, ...i } = o, c = a ? n : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ f.jsx(c, { ...i, ref: s });
  });
  return r.displayName = `Primitive.${t}`, { ...e, [t]: r };
}, {});
function kc(e, t) {
  e && is.flushSync(() => e.dispatchEvent(t));
}
oC(kc, "dispatchDiscreteCustomEvent");
var aC = Object.defineProperty, iC = (e, t) => aC(e, "name", { value: t, configurable: !0 }), Ov = Object.freeze({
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
}), Vu = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ iC(function(t, n) {
    return /* @__PURE__ */ f.jsx(
      ue.span,
      {
        ...t,
        ref: n,
        style: { ...Ov, ...t.style }
      }
    );
  }, "VisuallyHidden")
), cC = Object.defineProperty, sn = (e, t) => cC(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function lC(e, t) {
  const n = m.createContext(t);
  n.displayName = e + "Context";
  const r = /* @__PURE__ */ sn((s) => {
    const { children: a, ...i } = s, c = m.useMemo(() => i, Object.values(i));
    return /* @__PURE__ */ f.jsx(n.Provider, { value: c, children: a });
  }, "Provider");
  r.displayName = e + "Provider";
  function o(s, a = {}) {
    const { optional: i = !1 } = a, c = m.useContext(n);
    if (c) return c;
    if (t !== void 0) return t;
    if (!i)
      throw new Error(`\`${s}\` must be used within \`${e}\``);
  }
  return sn(o, "useContext"), [r, o];
}
sn(lC, "createContext");
// @__NO_SIDE_EFFECTS__
function it(e, t = []) {
  let n = [];
  function r(s, a) {
    const i = m.createContext(a);
    i.displayName = s + "Context";
    const c = n.length;
    n = [...n, a];
    const l = /* @__PURE__ */ sn((d) => {
      var w;
      const { scope: h, children: p, ...b } = d, x = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || i, y = m.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ f.jsx(x.Provider, { value: y, children: p });
    }, "Provider");
    l.displayName = s + "Provider";
    function u(d, h, p = {}) {
      var w;
      const { optional: b = !1 } = p, x = ((w = h == null ? void 0 : h[e]) == null ? void 0 : w[c]) || i, y = m.useContext(x);
      if (y) return y;
      if (a !== void 0) return a;
      if (!b)
        throw new Error(`\`${d}\` must be used within \`${s}\``);
    }
    return sn(u, "useContext"), [l, u];
  }
  sn(r, "createContext");
  const o = /* @__PURE__ */ sn(() => {
    const s = n.map((a) => m.createContext(a));
    return /* @__PURE__ */ sn(function(i) {
      const c = (i == null ? void 0 : i[e]) || s;
      return m.useMemo(
        () => ({ [`__scope${e}`]: { ...i, [e]: c } }),
        [i, c]
      );
    }, "useScope");
  }, "createScope");
  return o.scopeName = e, [r, Rv(o, ...t)];
}
sn(it, "createContextScope");
function Rv(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = /* @__PURE__ */ sn(() => {
    const r = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return /* @__PURE__ */ sn(function(s) {
      const a = r.reduce((i, { useScope: c, scopeName: l }) => {
        const d = c(s)[`__scope${l}`];
        return { ...i, ...d };
      }, {});
      return m.useMemo(() => ({ [`__scope${t.scopeName}`]: a }), [a]);
    }, "useComposedScopes");
  }, "createScope");
  return n.scopeName = t.scopeName, n;
}
sn(Rv, "composeContextScopes");
var He = globalThis != null && globalThis.document ? m.useLayoutEffect : () => {
}, dC = Object.defineProperty, ft = (e, t) => dC(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Da(e) {
  const t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ it(t), [o, s] = n(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), a = /* @__PURE__ */ ft((x) => {
    const { scope: y, children: w } = x, g = m.useRef(null), v = m.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ f.jsx(o, { scope: y, itemMap: v, collectionRef: g, children: w });
  }, "CollectionProvider");
  a.displayName = t;
  const i = e + "CollectionSlot", c = /* @__PURE__ */ Cn(i), l = m.forwardRef(
    (x, y) => {
      const { scope: w, children: g } = x, v = s(i, w), C = xe(y, v.collectionRef);
      return /* @__PURE__ */ f.jsx(c, { ref: C, children: g });
    }
  );
  l.displayName = i;
  const u = e + "CollectionItemSlot", d = "data-radix-collection-item", h = /* @__PURE__ */ Cn(u), p = m.forwardRef(
    (x, y) => {
      const { scope: w, children: g, ...v } = x, C = m.useRef(null), S = xe(y, C), _ = s(u, w);
      return m.useEffect(() => (_.itemMap.set(C, { ref: C, ...v }), () => void _.itemMap.delete(C))), /* @__PURE__ */ f.jsx(h, { [d]: "", ref: S, children: g });
    }
  );
  p.displayName = u;
  function b(x) {
    const y = s(e + "CollectionConsumer", x);
    return m.useCallback(() => {
      const g = y.collectionRef.current;
      if (!g) return [];
      const v = Array.from(g.querySelectorAll(`[${d}]`));
      return Array.from(y.itemMap.values()).sort(
        (_, P) => v.indexOf(_.ref.current) - v.indexOf(P.ref.current)
      );
    }, [y.collectionRef, y.itemMap]);
  }
  return ft(b, "useCollection"), [
    { Provider: a, Slot: l, ItemSlot: p },
    b,
    r
  ];
}
ft(Da, "createCollection");
var hp = /* @__PURE__ */ new WeakMap(), Je, qt, si = (qt = class extends Map {
  constructor(n) {
    super(n);
    ip(this, Je);
    Rl(this, Je, [...super.keys()]), hp.set(this, !0);
  }
  set(n, r) {
    return hp.get(this) && !this.has(n) && wt(this, Je).push(n), super.set(n, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(n, r, o) {
    const s = this.has(r), a = s ? this.size : this.size + 1, i = zu(n), c = i >= 0 ? Math.min(i, a - 1) : Math.max(a + i, 0);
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
    const s = new qt(this);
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
    const a = wt(this, Je).indexOf(r), i = a !== -1 && a < s ? s - 1 : s;
    return this.insert(i, r, o);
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
    const a = wt(this, Je).indexOf(r), i = a !== -1 && a <= s ? s : s + 1;
    return this.insert(i, r, o);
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
    const r = Ai(wt(this, Je), n);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(n) {
    const r = Ai(wt(this, Je), n);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(n) {
    return wt(this, Je).indexOf(n);
  }
  keyAt(n) {
    return Ai(wt(this, Je), n);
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
    for (const a of this)
      Reflect.apply(n, r, [a, s, this]) && o.push(a), s++;
    return new qt(o);
  }
  map(n, r) {
    const o = [];
    let s = 0;
    for (const a of this)
      o.push([a[0], Reflect.apply(n, r, [a, s, this])]), s++;
    return new qt(o);
  }
  reduce(...n) {
    const [r, o] = n, s = n.length > 1;
    if (!s && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let a = 0, i = o;
    for (const c of this)
      a === 0 && !s ? i = c : i = Reflect.apply(r, this, [i, c, a, this]), a++;
    return i;
  }
  reduceRight(...n) {
    const [r, o] = n, s = n.length > 1;
    if (!s && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let a = o;
    for (let i = this.size - 1; i >= 0; i--) {
      const c = this.entryAt(i);
      i === this.size - 1 && !s ? a = c : a = Reflect.apply(r, this, [a, c, i, this]);
    }
    return a;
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
    return new qt(r);
  }
  toReversed() {
    const n = new qt();
    for (let r = this.size - 1; r >= 0; r--) {
      const o = this.keyAt(r), s = this.get(o);
      n.set(o, s);
    }
    return n;
  }
  toSpliced(...n) {
    const r = [...this.entries()];
    return r.splice(...n), new qt(r);
  }
  slice(n, r) {
    const o = new qt();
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
}, Je = new WeakMap(), ft(qt, "OrderedDict"), qt);
function Ai(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const n = Dv(e, t);
  return n === -1 ? void 0 : e[n];
}
ft(Ai, "at");
function Dv(e, t) {
  const n = e.length, r = zu(t), o = r >= 0 ? r : n + r;
  return o < 0 || o >= n ? -1 : o;
}
ft(Dv, "toSafeIndex");
function zu(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
ft(zu, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function Nv(e) {
  const t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ it(t), [o, s] = n(t);
  o.displayName = e + "CollectionStableContextProvider";
  const [a, i] = n(t);
  a.displayName = e + "CollectionStatefulContextProvider";
  const c = /* @__PURE__ */ ft(({ state: _, ...P }) => _ ? /* @__PURE__ */ f.jsx(u, { ...P, state: _ }) : /* @__PURE__ */ f.jsx(l, { ...P }), "CollectionProvider");
  c.displayName = t;
  const l = /* @__PURE__ */ ft((_) => {
    const P = g();
    return /* @__PURE__ */ f.jsx(u, { ..._, state: P });
  }, "CollectionInit");
  l.displayName = e + "CollectionInit";
  const u = /* @__PURE__ */ ft((_) => {
    const { scope: P, children: M, state: O } = _, R = m.useRef(null), [N, I] = m.useState(
      null
    ), j = xe(R, I), [V, L] = O, D = m.useRef(
      new si()
    ), G = m.useCallback(() => {
      const z = D.current;
      return Tv(z) || z.sort(Ii), z;
    }, []);
    return m.useEffect(() => {
      if (!N)
        return;
      const z = jv(() => {
        L((B) => {
          const T = B.toSorted(Ii);
          return T.some(([E], W) => B.keyAt(W) !== E) ? T : B;
        });
      });
      return z.observe(N, {
        childList: !0,
        subtree: !0
      }), () => {
        z.disconnect();
      };
    }, [N, L]), /* @__PURE__ */ f.jsx(
      o,
      {
        scope: P,
        collectionElementRef: j,
        collectionElementRefObject: R,
        getCollection: G,
        setCollection: L,
        registryRef: D,
        children: /* @__PURE__ */ f.jsx(
          a,
          {
            scope: P,
            collectionElement: N,
            collection: V,
            children: M
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  u.displayName = e + "CollectionProviderImpl";
  const d = e + "CollectionSlot", h = /* @__PURE__ */ Cn(d), p = m.forwardRef(
    (_, P) => {
      const { scope: M, children: O } = _, R = s(d, M), N = xe(P, R.collectionElementRef);
      return /* @__PURE__ */ f.jsx(h, { ref: N, children: O });
    }
  );
  p.displayName = d;
  const b = e + "CollectionItemSlot", x = "data-radix-collection-item", y = /* @__PURE__ */ Cn(b), w = m.forwardRef(
    (_, P) => {
      const { scope: M, children: O, ...R } = _, N = m.useRef(null), I = s(b, M), { setCollection: j, registryRef: V } = I, L = m.useRef(R);
      Av(L.current, R) || (L.current = R);
      const D = L.current, G = m.useCallback(
        (T) => {
          const H = V.current;
          T ? H.set(T, {
            ...L.current,
            element: T
          }) : N.current && H.delete(N.current);
        },
        [V]
      ), z = xe(P, G, N);
      He(() => {
        const T = N.current, H = V.current;
        T && H.has(T) && H.set(T, { ...D, element: T });
      }, [D, V]);
      const B = m.useRef(null);
      return m.useEffect(() => {
        const T = N.current, H = B.current;
        ((H == null ? void 0 : H.element) ?? null) === T && (!T || (H == null ? void 0 : H.itemData) === D) || (B.current = T ? { element: T, itemData: D } : null, j((E) => {
          const W = new si(E);
          return H && H.element !== T && W.delete(H.element), T && W.set(T, { ...D, element: T }), W.sort(Ii);
        }));
      }), m.useEffect(() => () => {
        const T = B.current;
        B.current = null, T && j((H) => {
          if (!H.has(T.element))
            return H;
          const E = new si(H);
          return E.delete(T.element), E;
        });
      }, [j]), /* @__PURE__ */ f.jsx(y, { [x]: "", ref: z, children: O });
    }
  );
  w.displayName = b;
  function g() {
    return m.useState(new si());
  }
  ft(g, "useInitCollection");
  function v(_) {
    const { collection: P } = i(e + "CollectionConsumer", _);
    return P;
  }
  ft(v, "useCollection");
  function C(_) {
    const { getCollection: P } = s(e + "CollectionConsumer", _);
    return P;
  }
  return ft(C, "useGetCollection"), [
    { Provider: c, Slot: p, ItemSlot: w },
    {
      createCollectionScope: r,
      useCollection: v,
      useGetCollection: C,
      useInitCollection: g
    }
  ];
}
ft(Nv, "createCollection");
function Av(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (const o of n)
    if (!Object.prototype.hasOwnProperty.call(t, o) || e[o] !== t[o]) return !1;
  return !0;
}
ft(Av, "shallowEqual");
function Iv(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(Iv, "isElementPreceding");
function Tv(e) {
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
ft(Tv, "isInDocumentOrder");
function Ii(e, t) {
  return !e[1].element || !t[1].element ? 0 : Iv(e[1].element, t[1].element) ? -1 : 1;
}
ft(Ii, "sortByDocumentPosition");
function jv(e) {
  return new MutationObserver((n) => {
    for (const r of n)
      if (r.type === "childList") {
        e();
        return;
      }
  });
}
ft(jv, "getChildListObserver");
var uC = Object.defineProperty, cs = (e, t) => uC(e, "name", { value: t, configurable: !0 }), $v = !!(typeof window < "u" && window.document && window.document.createElement);
function J(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return /* @__PURE__ */ cs(function(o) {
    if (e == null || e(o), n === !1 || !o || !o.defaultPrevented)
      return t == null ? void 0 : t(o);
  }, "handleEvent");
}
cs(J, "composeEventHandlers");
function fC(e) {
  var t;
  if (!$v)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
cs(fC, "getOwnerWindow");
function yd(e) {
  if (!$v)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
cs(yd, "getOwnerDocument");
function Wv(e, t = !1) {
  const { activeElement: n } = yd(e);
  if (!(n != null && n.nodeName))
    return null;
  if (Fv(n) && n.contentDocument)
    return Wv(n.contentDocument.body, t);
  if (t) {
    const r = n.getAttribute("aria-activedescendant");
    if (r) {
      const o = yd(n).getElementById(r);
      if (o)
        return o;
    }
  }
  return n;
}
cs(Wv, "getActiveElement");
function Fv(e) {
  return e.tagName === "IFRAME";
}
cs(Fv, "isFrame");
var hC = Object.defineProperty, pC = (e, t) => hC(e, "name", { value: t, configurable: !0 }), pp = m[" useEffectEvent ".trim().toString()], mp = m[" useInsertionEffect ".trim().toString()];
function Lv(e) {
  if (typeof pp == "function")
    return pp(e);
  const t = m.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof mp == "function" ? mp(() => {
    t.current = e;
  }) : He(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => {
    var r;
    return (r = t.current) == null ? void 0 : r.call(t, ...n);
  }), []);
}
pC(Lv, "useEffectEvent");
var mC = Object.defineProperty, Na = (e, t) => mC(e, "name", { value: t, configurable: !0 }), vC = m[" useInsertionEffect ".trim().toString()] || He;
function Nt({
  prop: e,
  defaultProp: t,
  onChange: n = /* @__PURE__ */ Na(() => {
  }, "onChange"),
  caller: r
}) {
  const [o, s, a] = Vv({
    defaultProp: t,
    onChange: n
  }), i = e !== void 0, c = i ? e : o, l = m.useCallback(
    (u) => {
      var d;
      if (i) {
        const h = zv(u) ? u(e) : u;
        h !== e && ((d = a.current) == null || d.call(a, h));
      } else
        s(u);
    },
    [i, e, s, a]
  );
  return [c, l];
}
Na(Nt, "useControllableState");
function Vv({
  defaultProp: e,
  onChange: t
}) {
  const [n, r] = m.useState(e), o = m.useRef(n), s = m.useRef(t);
  return vC(() => {
    s.current = t;
  }, [t]), m.useEffect(() => {
    var a;
    o.current !== n && ((a = s.current) == null || a.call(s, n), o.current = n);
  }, [n, o]), [n, r, s];
}
Na(Vv, "useUncontrolledState");
function zv(e) {
  return typeof e == "function";
}
Na(zv, "isFunction");
var vp = Symbol("RADIX:SYNC_STATE");
function gC(e, t, n, r) {
  const { prop: o, defaultProp: s, onChange: a, caller: i } = t, c = o !== void 0, l = Lv(a), u = [{ ...n, state: s }];
  r && u.push(r);
  const [d, h] = m.useReducer(
    (y, w) => {
      if (w.type === vp)
        return { ...y, state: w.state };
      const g = e(y, w);
      return c && !Object.is(g.state, y.state) && l(g.state), g;
    },
    ...u
  ), p = d.state, b = m.useRef(p);
  m.useEffect(() => {
    b.current !== p && (b.current = p, c || l(p));
  }, [p, b, c]);
  const x = m.useMemo(() => o !== void 0 ? { ...d, state: o } : d, [d, o]);
  return m.useEffect(() => {
    c && !Object.is(o, d.state) && h({ type: vp, state: o });
  }, [o, d.state, c]), [x, h];
}
Na(gC, "useControllableStateReducer");
var bC = Object.defineProperty, or = (e, t) => bC(e, "name", { value: t, configurable: !0 });
function Bv(e, t) {
  return m.useReducer((n, r) => t[n][r] ?? n, e);
}
or(Bv, "useStateMachine");
var Gt = /* @__PURE__ */ or((e) => {
  const { present: t, children: n } = e, r = Hv(t), o = typeof n == "function" ? n({ present: r.isPresent }) : m.Children.only(n), s = Gv(r.ref, Yv(o));
  return typeof n == "function" || r.isPresent ? m.cloneElement(o, { ref: s }) : null;
}, "Presence");
function Hv(e) {
  const [t, n] = m.useState(), r = m.useRef(null), o = m.useRef(e), s = m.useRef("none"), a = m.useRef(void 0), i = e ? "mounted" : "unmounted", [c, l] = Bv(i, {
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
    c === "mounted" ? (s.current = a.current ?? No(r.current), a.current = void 0) : s.current = "none";
  }, [c]), He(() => {
    const u = r.current, d = o.current;
    if (d !== e) {
      const p = s.current, b = No(u);
      e ? (a.current = b, l("MOUNT")) : b === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(d && p !== b ? "ANIMATION_OUT" : "UNMOUNT"), o.current = e;
    }
  }, [e, l]), He(() => {
    if (t) {
      let u;
      const d = t.ownerDocument.defaultView ?? window, h = /* @__PURE__ */ or((b) => {
        const y = No(r.current).includes(CSS.escape(b.animationName));
        if (b.target === t && y && (l("ANIMATION_END"), !o.current)) {
          const w = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", u = d.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w);
          });
        }
      }, "handleAnimationEnd"), p = /* @__PURE__ */ or((b) => {
        b.target === t && (s.current = No(r.current));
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
        r.current = d, a.current = No(d);
      } else
        r.current = null;
      n(u);
    }, [])
  };
}
or(Hv, "usePresence");
function xd(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
or(xd, "setRef");
function Gv(...e) {
  const t = m.useRef(e);
  return t.current = e, m.useCallback((n) => {
    const r = t.current;
    let o = !1;
    const s = r.map((a) => {
      const i = xd(a, n);
      return !o && typeof i == "function" && (o = !0), i;
    });
    if (o)
      return () => {
        for (let a = 0; a < s.length; a++) {
          const i = s[a];
          typeof i == "function" ? i() : xd(r[a], null);
        }
      };
  }, []);
}
or(Gv, "useStableComposedRefs");
function No(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
or(No, "getAnimationName");
function Yv(e) {
  var r, o;
  let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
or(Yv, "getElementRef");
var yC = Object.defineProperty, xC = (e, t) => yC(e, "name", { value: t, configurable: !0 }), wC = m[" useId ".trim().toString()] || (() => {
}), CC = 0;
function Ke(e) {
  const [t, n] = m.useState(wC());
  return He(() => {
    e || n((r) => r ?? String(CC++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
xC(Ke, "useId");
var SC = Object.defineProperty, Aa = (e, t) => SC(e, "name", { value: t, configurable: !0 }), Bu = "Collapsible", [_C, Uv] = /* @__PURE__ */ it(Bu), [kC, Hu] = _C(Bu), PC = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Aa(function(t, n) {
    const {
      __scopeCollapsible: r,
      open: o,
      defaultOpen: s,
      disabled: a,
      onOpenChange: i,
      ...c
    } = t, [l, u] = Nt({
      prop: o,
      defaultProp: s ?? !1,
      onChange: i,
      caller: Bu
    });
    return /* @__PURE__ */ f.jsx(
      kC,
      {
        scope: r,
        disabled: a,
        contentId: Ke(),
        open: l,
        onOpenToggle: m.useCallback(() => u((d) => !d), [u]),
        children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            "data-state": Pc(l),
            "data-disabled": a ? "" : void 0,
            ...c,
            ref: n
          }
        )
      }
    );
  }, "Collapsible")
), EC = "CollapsibleTrigger", MC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Aa(function(t, n) {
    const { __scopeCollapsible: r, ...o } = t, s = Hu(EC, r);
    return /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        "aria-controls": s.open ? s.contentId : void 0,
        "aria-expanded": s.open || !1,
        "data-state": Pc(s.open),
        "data-disabled": s.disabled ? "" : void 0,
        disabled: s.disabled,
        ...o,
        ref: n,
        onClick: J(t.onClick, s.onOpenToggle)
      }
    );
  }, "CollapsibleTrigger")
), Kv = "CollapsibleContent", OC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Aa(function(t, n) {
    const { forceMount: r, ...o } = t, s = Hu(Kv, t.__scopeCollapsible);
    return /* @__PURE__ */ f.jsx(Gt, { present: r || s.open, children: ({ present: a }) => /* @__PURE__ */ f.jsx(RC, { ...o, ref: n, present: a }) });
  }, "CollapsibleContent")
), RC = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Aa(function(t, n) {
  const { __scopeCollapsible: r, present: o, children: s, ...a } = t, i = Hu(Kv, r), [c, l] = m.useState(o), u = m.useRef(null), d = xe(n, u), h = m.useRef(0), p = h.current, b = m.useRef(0), x = b.current, y = i.open || c, w = m.useRef(y), g = m.useRef(void 0);
  return m.useEffect(() => {
    const v = requestAnimationFrame(() => w.current = !1);
    return () => cancelAnimationFrame(v);
  }, []), He(() => {
    const v = u.current;
    if (v) {
      g.current = g.current || {
        transitionDuration: v.style.transitionDuration,
        animationName: v.style.animationName
      }, v.style.transitionDuration = "0s", v.style.animationName = "none";
      const C = v.getBoundingClientRect();
      h.current = C.height, b.current = C.width, w.current || (v.style.transitionDuration = g.current.transitionDuration, v.style.animationName = g.current.animationName), l(o);
    }
  }, [i.open, o]), /* @__PURE__ */ f.jsx(
    ue.div,
    {
      "data-state": Pc(i.open),
      "data-disabled": i.disabled ? "" : void 0,
      id: i.contentId,
      hidden: !y,
      ...a,
      ref: d,
      style: {
        "--radix-collapsible-content-height": p ? `${p}px` : void 0,
        "--radix-collapsible-content-width": x ? `${x}px` : void 0,
        ...t.style
      },
      children: y && s
    }
  );
}, "CollapsibleContentImpl"));
function Pc(e) {
  return e ? "open" : "closed";
}
Aa(Pc, "getState");
var DC = Object.defineProperty, NC = (e, t) => DC(e, "name", { value: t, configurable: !0 }), AC = {
  LTR: "ltr"
}, IC = m.createContext(void 0);
function io(e) {
  const t = m.useContext(IC);
  return e || t || AC.LTR;
}
NC(io, "useDirection");
var TC = Object.defineProperty, Zt = (e, t) => TC(e, "name", { value: t, configurable: !0 }), jC = {
  Multiple: "multiple"
}, Os = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, $C = {
  LTR: "ltr"
}, Vn = "Accordion", WC = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [Gu, { useGetCollection: FC, createCollectionScope: LC }] = /* @__PURE__ */ Nv(Vn), [Ec, x7] = /* @__PURE__ */ it(Vn, [
  LC,
  Uv
]), Yu = Uv(), gp = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zt(function(t, n) {
    const { type: r, ...o } = t, s = o, a = o;
    return /* @__PURE__ */ f.jsx(Gu.Provider, { scope: t.__scopeAccordion, children: r === jC.Multiple ? /* @__PURE__ */ f.jsx(HC, { ...a, ref: n }) : /* @__PURE__ */ f.jsx(BC, { ...s, ref: n }) });
  }, "Accordion")
), [qv, VC] = Ec(Vn), [Xv, zC] = Ec(
  Vn,
  { collapsible: !1 }
), BC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zt(function(t, n) {
    const {
      value: r,
      defaultValue: o,
      onValueChange: s = /* @__PURE__ */ Zt(() => {
      }, "onValueChange"),
      collapsible: a = !1,
      ...i
    } = t, [c, l] = Nt({
      prop: r,
      defaultProp: o ?? "",
      onChange: s,
      caller: Vn
    });
    return /* @__PURE__ */ f.jsx(
      qv,
      {
        scope: t.__scopeAccordion,
        value: m.useMemo(() => c ? [c] : [], [c]),
        onItemOpen: l,
        onItemClose: m.useCallback(() => a && l(""), [a, l]),
        children: /* @__PURE__ */ f.jsx(Xv, { scope: t.__scopeAccordion, collapsible: a, children: /* @__PURE__ */ f.jsx(Zv, { ...i, ref: n }) })
      }
    );
  }, "AccordionImplSingle")
), HC = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Zt(function(t, n) {
  const {
    value: r,
    defaultValue: o,
    onValueChange: s = /* @__PURE__ */ Zt(() => {
    }, "onValueChange"),
    ...a
  } = t, [i, c] = Nt({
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
    qv,
    {
      scope: t.__scopeAccordion,
      value: i,
      onItemOpen: l,
      onItemClose: u,
      children: /* @__PURE__ */ f.jsx(Xv, { scope: t.__scopeAccordion, collapsible: !0, children: /* @__PURE__ */ f.jsx(Zv, { ...a, ref: n }) })
    }
  );
}, "AccordionImplMultiple")), [GC, Mc] = Ec(Vn), Zv = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Zt(function(t, n) {
    const {
      __scopeAccordion: r,
      disabled: o,
      dir: s,
      orientation: a = Os.Vertical,
      ...i
    } = t, c = m.useRef(null), l = xe(c, n), u = FC(r), h = io(s) === $C.LTR, p = J(t.onKeyDown, (b) => {
      var R;
      if (!WC.includes(b.key))
        return;
      const x = u(), y = b.target, w = x.filter(([, N]) => !N.element.disabled), g = w.findIndex(([, N]) => N.element === y), v = w.size;
      if (g === -1)
        return;
      b.preventDefault();
      let C = g;
      const S = 0, _ = v - 1, P = /* @__PURE__ */ Zt(() => {
        C = g + 1, C > _ && (C = S);
      }, "moveNext"), M = /* @__PURE__ */ Zt(() => {
        C = g - 1, C < S && (C = _);
      }, "movePrev");
      switch (b.key) {
        case "Home":
          C = S;
          break;
        case "End":
          C = _;
          break;
        case "ArrowRight":
          a === Os.Horizontal && (h ? P() : M());
          break;
        case "ArrowDown":
          a === Os.Vertical && P();
          break;
        case "ArrowLeft":
          a === Os.Horizontal && (h ? M() : P());
          break;
        case "ArrowUp":
          a === Os.Vertical && M();
          break;
      }
      const O = C % v;
      (R = w.at(O)) == null || R.element.focus();
    });
    return /* @__PURE__ */ f.jsx(
      GC,
      {
        scope: r,
        disabled: o,
        direction: s,
        orientation: a,
        children: /* @__PURE__ */ f.jsx(Gu.Slot, { scope: r, children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            ...i,
            "data-orientation": a,
            ref: l,
            onKeyDown: o ? void 0 : p
          }
        ) })
      }
    );
  }, "AccordionImpl")
), wd = "AccordionItem", [YC, Uu] = Ec(wd), UC = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Zt(function(t, n) {
    const { __scopeAccordion: r, value: o, ...s } = t, a = Mc(wd, r), i = VC(wd, r), c = Yu(r), l = Ke(), u = o && i.value.includes(o) || !1, d = a.disabled || t.disabled;
    return /* @__PURE__ */ f.jsx(
      YC,
      {
        scope: r,
        open: u,
        disabled: d,
        triggerId: l,
        children: /* @__PURE__ */ f.jsx(
          PC,
          {
            "data-orientation": a.orientation,
            "data-state": Ku(u),
            ...c,
            ...s,
            ref: n,
            disabled: d,
            open: u,
            onOpenChange: (h) => {
              h ? i.onItemOpen(o) : i.onItemClose(o);
            }
          }
        )
      }
    );
  }, "AccordionItem")
), KC = "AccordionHeader", qC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zt(function(t, n) {
    const { __scopeAccordion: r, ...o } = t, s = Mc(Vn, r), a = Uu(KC, r);
    return /* @__PURE__ */ f.jsx(
      ue.h3,
      {
        "data-orientation": s.orientation,
        "data-state": Ku(a.open),
        "data-disabled": a.disabled ? "" : void 0,
        ...o,
        ref: n
      }
    );
  }, "AccordionHeader")
), bp = "AccordionTrigger", XC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zt(function(t, n) {
    const { __scopeAccordion: r, ...o } = t, s = Mc(Vn, r), a = Uu(bp, r), i = zC(bp, r), c = Yu(r);
    return /* @__PURE__ */ f.jsx(Gu.ItemSlot, { scope: r, children: /* @__PURE__ */ f.jsx(
      MC,
      {
        "aria-disabled": a.open && !i.collapsible || void 0,
        "data-orientation": s.orientation,
        id: a.triggerId,
        ...c,
        ...o,
        ref: n
      }
    ) });
  }, "AccordionTrigger")
), ZC = "AccordionContent", QC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zt(function(t, n) {
    const { __scopeAccordion: r, ...o } = t, s = Mc(Vn, r), a = Uu(ZC, r), i = Yu(r);
    return /* @__PURE__ */ f.jsx(
      OC,
      {
        role: "region",
        "aria-labelledby": a.triggerId,
        "data-orientation": s.orientation,
        ...i,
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
function Ku(e) {
  return e ? "open" : "closed";
}
Zt(Ku, "getState");
var JC = Object.defineProperty, eS = (e, t) => JC(e, "name", { value: t, configurable: !0 }), yp = m[" useInsertionEffect ".trim().toString()];
function At(e) {
  const t = m.useRef(e);
  return typeof yp == "function" ? yp(() => {
    t.current = e;
  }) : He(() => {
    t.current = e;
  }), m.useMemo(() => ((...n) => {
    var r;
    return (r = t.current) == null ? void 0 : r.call(t, ...n);
  }), []);
}
eS(At, "useCallbackRef");
var tS = Object.defineProperty, ut = (e, t) => tS(e, "name", { value: t, configurable: !0 }), Cd = "dismissableLayer.update", nS = "dismissableLayer.pointerDownOutside", rS = "dismissableLayer.focusOutside", xp, qu = m.createContext({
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
  /* @__PURE__ */ ut(function(t, n) {
    const {
      disableOutsidePointerEvents: r = !1,
      deferPointerDownOutside: o = !1,
      onEscapeKeyDown: s,
      onPointerDownOutside: a,
      onFocusOutside: i,
      onInteractOutside: c,
      onDismiss: l,
      ...u
    } = t, d = m.useContext(qu), [h, p] = m.useState(null), b = (h == null ? void 0 : h.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, x] = m.useState({}), y = xe(n, p), w = Array.from(d.layers), [g] = [
      ...d.layersWithOutsidePointerEventsDisabled
    ].slice(-1), v = g ? w.indexOf(g) : -1, C = h ? w.indexOf(h) : -1, S = d.layersWithOutsidePointerEventsDisabled.size > 0, _ = C >= v, P = m.useRef(!1), M = Jv(
      (I) => {
        a == null || a(I), c == null || c(I), I.defaultPrevented || l == null || l();
      },
      {
        ownerDocument: b,
        deferPointerDownOutside: o,
        isDeferredPointerDownOutsideRef: P,
        dismissableSurfaces: d.dismissableSurfaces,
        shouldHandlePointerDownOutside: m.useCallback(
          (I) => {
            if (!(I instanceof Node))
              return !1;
            const j = [...d.branches].some(
              (V) => V.contains(I)
            );
            return _ && !j;
          },
          [d.branches, _]
        )
      }
    ), O = eg((I) => {
      if (o && P.current)
        return;
      const j = I.target;
      [...d.branches].some((L) => L.contains(j)) || (i == null || i(I), c == null || c(I), I.defaultPrevented || l == null || l());
    }, b), R = h ? C === w.length - 1 : !1, N = At((I) => {
      I.key === "Escape" && (s == null || s(I), !I.defaultPrevented && l && (I.preventDefault(), l()));
    });
    return m.useEffect(() => {
      if (R)
        return b.addEventListener("keydown", N, { capture: !0 }), () => b.removeEventListener("keydown", N, { capture: !0 });
    }, [b, R, N]), m.useEffect(() => {
      if (h)
        return r && (d.layersWithOutsidePointerEventsDisabled.size === 0 && (xp = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), d.layersWithOutsidePointerEventsDisabled.add(h)), d.layers.add(h), Sd(), () => {
          r && (d.layersWithOutsidePointerEventsDisabled.delete(h), d.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = xp));
        };
    }, [h, b, r, d]), m.useEffect(() => () => {
      h && (d.layers.delete(h), d.layersWithOutsidePointerEventsDisabled.delete(h), Sd());
    }, [h, d]), m.useEffect(() => {
      const I = /* @__PURE__ */ ut(() => x({}), "handleUpdate");
      return document.addEventListener(Cd, I), () => document.removeEventListener(Cd, I);
    }, []), /* @__PURE__ */ f.jsx(
      ue.div,
      {
        ...u,
        ref: y,
        style: {
          pointerEvents: S ? _ ? "auto" : "none" : void 0,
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
), oS = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ ut(function(t, n) {
  const r = m.useContext(qu), o = m.useRef(null), s = xe(n, o);
  return m.useEffect(() => {
    const a = o.current;
    if (a)
      return r.branches.add(a), () => {
        r.branches.delete(a);
      };
  }, [r.branches]), /* @__PURE__ */ f.jsx(ue.div, { ...t, ref: s });
}, "DismissableLayerBranch"));
function Qv() {
  const e = m.useContext(qu), [t, n] = m.useState(null);
  return m.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), n;
}
ut(Qv, "useDismissableLayerSurface");
var sS = /* @__PURE__ */ ut(() => !0, "IS_TRUE");
function Jv(e, t) {
  const {
    ownerDocument: n = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: o,
    dismissableSurfaces: s,
    shouldHandlePointerDownOutside: a = sS
  } = t, i = At(e), c = m.useRef(!1), l = m.useRef(!1), u = m.useRef(/* @__PURE__ */ new Map()), d = m.useRef(() => {
  });
  return m.useEffect(() => {
    function h() {
      l.current = !1, o.current = !1, u.current.clear();
    }
    ut(h, "resetOutsideInteraction");
    function p() {
      return Array.from(u.current.values()).some(Boolean);
    }
    ut(p, "isOutsideInteractionIntercepted");
    function b(v) {
      if (!l.current)
        return;
      const C = v.target;
      C instanceof Node && [...s].some((_) => _.contains(C)) || u.current.set(v.type, !0), v.type === "click" && window.setTimeout(() => {
        l.current && d.current();
      }, 0);
    }
    ut(b, "handleInteractionCapture");
    function x(v) {
      l.current && u.current.set(v.type, !1);
    }
    ut(x, "handleInteractionBubble");
    const y = /* @__PURE__ */ ut((v) => {
      if (v.target && !c.current) {
        let C = function() {
          n.removeEventListener("click", d.current);
          const _ = p();
          h(), _ || Xu(
            nS,
            i,
            S,
            { discrete: !0 }
          );
        };
        if (ut(C, "handleAndDispatchPointerDownOutsideEvent"), !a(v.target)) {
          n.removeEventListener("click", d.current), h(), c.current = !1;
          return;
        }
        const S = { originalEvent: v };
        l.current = !0, o.current = r && v.button === 0, u.current.clear(), !r || v.button !== 0 ? C() : (n.removeEventListener("click", d.current), d.current = C, n.addEventListener("click", d.current, { once: !0 }));
      } else
        n.removeEventListener("click", d.current), h();
      c.current = !1;
    }, "handlePointerDown"), w = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const v of w)
      n.addEventListener(v, b, !0), n.addEventListener(v, x);
    const g = window.setTimeout(() => {
      n.addEventListener("pointerdown", y);
    }, 0);
    return () => {
      window.clearTimeout(g), n.removeEventListener("pointerdown", y), n.removeEventListener("click", d.current);
      for (const v of w)
        n.removeEventListener(v, b, !0), n.removeEventListener(v, x);
    };
  }, [
    n,
    i,
    r,
    o,
    s,
    a
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ ut(() => c.current = !0, "onPointerDownCapture")
  };
}
ut(Jv, "usePointerDownOutside");
function eg(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = At(e), r = m.useRef(!1);
  return m.useEffect(() => {
    const o = /* @__PURE__ */ ut((s) => {
      s.target && !r.current && Xu(rS, n, { originalEvent: s }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", o), () => t.removeEventListener("focusin", o);
  }, [t, n]), {
    onFocusCapture: /* @__PURE__ */ ut(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ut(() => r.current = !1, "onBlurCapture")
  };
}
ut(eg, "useFocusOutside");
function Sd() {
  const e = new CustomEvent(Cd);
  document.dispatchEvent(e);
}
ut(Sd, "dispatchUpdate");
function Xu(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target, s = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? kc(o, s) : o.dispatchEvent(s);
}
ut(Xu, "handleAndDispatchCustomEvent");
var aS = Object.defineProperty, st = (e, t) => aS(e, "name", { value: t, configurable: !0 }), Nl = "focusScope.autoFocusOnMount", Al = "focusScope.autoFocusOnUnmount", wp = { bubbles: !1, cancelable: !0 }, Oc = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ st(function(t, n) {
    const {
      loop: r = !1,
      trapped: o = !1,
      branches: s,
      onMountAutoFocus: a,
      onUnmountAutoFocus: i,
      ...c
    } = t, [l, u] = m.useState(null), d = At(a), h = At(i), p = m.useRef(null), b = xe(n, u), x = m.useRef(s);
    m.useEffect(() => {
      x.current = s;
    });
    const y = m.useCallback(
      (v) => {
        var C;
        return v ? l != null && l.contains(v) ? !0 : !!((C = x.current) != null && C.some((S) => S.contains(v))) : !1;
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
      if (o) {
        let v = function(P) {
          if (w.paused || !l) return;
          const M = P.target;
          y(M) ? p.current = M : Xn(p.current, { select: !0 });
        }, C = function(P) {
          if (w.paused || !l) return;
          const M = P.relatedTarget;
          M !== null && (y(M) || Xn(p.current, { select: !0 }));
        }, S = function(P) {
          if (document.activeElement === document.body)
            for (const O of P)
              O.removedNodes.length > 0 && Xn(l);
        };
        st(v, "handleFocusIn"), st(C, "handleFocusOut"), st(S, "handleMutations"), document.addEventListener("focusin", v), document.addEventListener("focusout", C);
        const _ = new MutationObserver(S);
        return l && _.observe(l, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", v), document.removeEventListener("focusout", C), _.disconnect();
        };
      }
    }, [o, l, w.paused, y]), m.useEffect(() => {
      if (l) {
        Cp.add(w);
        const v = document.activeElement;
        if (!l.contains(v)) {
          const S = new CustomEvent(Nl, wp);
          l.addEventListener(Nl, d), l.dispatchEvent(S), S.defaultPrevented || (ng(ig(Zu(l)), { select: !0 }), document.activeElement === v && Xn(l));
        }
        return () => {
          l.removeEventListener(Nl, d);
          const S = l.ownerDocument, _ = CustomEvent;
          setTimeout(() => {
            const P = new _(Al, wp);
            l.addEventListener(Al, h), l.dispatchEvent(P), P.defaultPrevented || Xn(v ?? S.body, { select: !0 }), l.removeEventListener(Al, h), Cp.remove(w);
          }, 0);
        };
      }
    }, [l, d, h, w]);
    const g = m.useCallback(
      (v) => {
        if (!r && !o || w.paused) return;
        const C = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, S = document.activeElement;
        if (C && S) {
          const _ = v.currentTarget, [P, M] = rg(_);
          P && M ? !v.shiftKey && S === M ? (v.preventDefault(), r && Xn(P, { select: !0 })) : v.shiftKey && S === P && (v.preventDefault(), r && Xn(M, { select: !0 })) : S === _ && v.preventDefault();
        }
      },
      [r, o, w.paused]
    );
    return /* @__PURE__ */ f.jsx(ue.div, { tabIndex: -1, ...c, ref: b, onKeyDown: g });
  }, "FocusScope")
), tg = m.createContext(null);
function Rc({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ f.jsx(tg.Provider, { value: e, children: t }) : t;
}
st(Rc, "FocusScopeBranchProvider");
function Dc() {
  const [e, t] = m.useState([]), n = m.useMemo(
    () => ({
      add: /* @__PURE__ */ st((r) => t((o) => o.includes(r) ? o : [...o, r]), "add"),
      remove: /* @__PURE__ */ st((r) => t((o) => o.filter((s) => s !== r)), "remove")
    }),
    []
  );
  return { nodes: e, registry: n };
}
st(Dc, "useFocusScopeBranchRegistry");
function Nc(e) {
  const t = m.useContext(tg);
  m.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
st(Nc, "useFocusScopeBranch");
function ng(e, { select: t = !1 } = {}) {
  const n = document.activeElement;
  for (const r of e)
    if (Xn(r, { select: t }), document.activeElement !== n) return;
}
st(ng, "focusFirst");
function rg(e) {
  const t = Zu(e), n = _d(t, e), r = _d(t.reverse(), e);
  return [n, r];
}
st(rg, "getTabbableEdges");
function Zu(e) {
  const t = [], r = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ st((o) => {
      const s = o.tagName === "INPUT" && o.type === "hidden";
      return o.disabled || o.hidden || s ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; r.nextNode(); )
    t.push(r.currentNode);
  return t;
}
st(Zu, "getTabbableCandidates");
function _d(e, t) {
  const n = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of e)
    if (!(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : og(r, { upTo: t })))
      return r;
}
st(_d, "findVisible");
function og(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
st(og, "isHidden");
function sg(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
st(sg, "isSelectableInput");
function Xn(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const r = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== r && sg(e) && t && e.select();
  }
}
st(Xn, "focus");
var Cp = ag();
function ag() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      t !== n && (n == null || n.pause()), e = kd(e, t), e.unshift(t);
    },
    remove(t) {
      var n;
      e = kd(e, t), (n = e[0]) == null || n.resume();
    }
  };
}
st(ag, "createFocusScopesStack");
function kd(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
st(kd, "arrayRemove");
function ig(e) {
  return e.filter((t) => t.tagName !== "A");
}
st(ig, "removeLinks");
var iS = Object.defineProperty, cS = (e, t) => iS(e, "name", { value: t, configurable: !0 }), ds = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ cS(function(t, n) {
    var c;
    const { container: r, ...o } = t, [s, a] = m.useState(!1);
    He(() => a(!0), []);
    const i = r || s && ((c = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : c.body);
    return i ? is.createPortal(/* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n }), i) : null;
  }, "Portal")
), lS = Object.defineProperty, Qu = (e, t) => lS(e, "name", { value: t, configurable: !0 }), ai = 0, kn = null;
function dS(e) {
  return us(), e.children;
}
Qu(dS, "FocusGuards");
function us() {
  m.useEffect(() => {
    kn || (kn = { start: Pd(), end: Pd() });
    const { start: e, end: t } = kn;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), ai++, () => {
      ai === 1 && (kn == null || kn.start.remove(), kn == null || kn.end.remove(), kn = null), ai = Math.max(0, ai - 1);
    };
  }, []);
}
Qu(us, "useFocusGuards");
function Pd() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
Qu(Pd, "createFocusGuard");
var Rn = function() {
  return Rn = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Rn.apply(this, arguments);
};
function cg(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function uS(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, s; r < o; r++)
    (s || !(r in t)) && (s || (s = Array.prototype.slice.call(t, 0, r)), s[r] = t[r]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Ti = "right-scroll-bar-position", ji = "width-before-scroll-bar", fS = "with-scroll-bars-hidden", hS = "--removed-body-scroll-bar-size";
function Il(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function pS(e, t) {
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
var mS = typeof window < "u" ? m.useLayoutEffect : m.useEffect, Sp = /* @__PURE__ */ new WeakMap();
function vS(e, t) {
  var n = pS(null, function(r) {
    return e.forEach(function(o) {
      return Il(o, r);
    });
  });
  return mS(function() {
    var r = Sp.get(n);
    if (r) {
      var o = new Set(r), s = new Set(e), a = n.current;
      o.forEach(function(i) {
        s.has(i) || Il(i, null);
      }), s.forEach(function(i) {
        o.has(i) || Il(i, a);
      });
    }
    Sp.set(n, e);
  }, [e]), n;
}
function gS(e) {
  return e;
}
function bS(e, t) {
  t === void 0 && (t = gS);
  var n = [], r = !1, o = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(s) {
      var a = t(s, r);
      return n.push(a), function() {
        n = n.filter(function(i) {
          return i !== a;
        });
      };
    },
    assignSyncMedium: function(s) {
      for (r = !0; n.length; ) {
        var a = n;
        n = [], a.forEach(s);
      }
      n = {
        push: function(i) {
          return s(i);
        },
        filter: function() {
          return n;
        }
      };
    },
    assignMedium: function(s) {
      r = !0;
      var a = [];
      if (n.length) {
        var i = n;
        n = [], i.forEach(s), a = n;
      }
      var c = function() {
        var u = a;
        a = [], u.forEach(s);
      }, l = function() {
        return Promise.resolve().then(c);
      };
      l(), n = {
        push: function(u) {
          a.push(u), l();
        },
        filter: function(u) {
          return a = a.filter(u), n;
        }
      };
    }
  };
  return o;
}
function yS(e) {
  e === void 0 && (e = {});
  var t = bS(null);
  return t.options = Rn({ async: !0, ssr: !1 }, e), t;
}
var lg = function(e) {
  var t = e.sideCar, n = cg(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return m.createElement(r, Rn({}, n));
};
lg.isSideCarExport = !0;
function xS(e, t) {
  return e.useMedium(t), lg;
}
var dg = yS(), Tl = function() {
}, Ac = m.forwardRef(function(e, t) {
  var n = m.useRef(null), r = m.useState({
    onScrollCapture: Tl,
    onWheelCapture: Tl,
    onTouchMoveCapture: Tl
  }), o = r[0], s = r[1], a = e.forwardProps, i = e.children, c = e.className, l = e.removeScrollBar, u = e.enabled, d = e.shards, h = e.sideCar, p = e.noRelative, b = e.noIsolation, x = e.inert, y = e.allowPinchZoom, w = e.as, g = w === void 0 ? "div" : w, v = e.gapMode, C = cg(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), S = h, _ = vS([n, t]), P = Rn(Rn({}, C), o);
  return m.createElement(
    m.Fragment,
    null,
    u && m.createElement(S, { sideCar: dg, removeScrollBar: l, shards: d, noRelative: p, noIsolation: b, inert: x, setCallbacks: s, allowPinchZoom: !!y, lockRef: n, gapMode: v }),
    a ? m.cloneElement(m.Children.only(i), Rn(Rn({}, P), { ref: _ })) : m.createElement(g, Rn({}, P, { className: c, ref: _ }), i)
  );
});
Ac.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ac.classNames = {
  fullWidth: ji,
  zeroRight: Ti
};
var wS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function CS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = wS();
  return t && e.setAttribute("nonce", t), e;
}
function SS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function _S(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var kS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = CS()) && (SS(t, n), _S(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, PS = function() {
  var e = kS();
  return function(t, n) {
    m.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, ug = function() {
  var e = PS(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, ES = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, jl = function(e) {
  return parseInt(e || "", 10) || 0;
}, MS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [jl(n), jl(r), jl(o)];
}, OS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return ES;
  var t = MS(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, RS = ug(), Yo = "data-scroll-locked", DS = function(e, t, n, r) {
  var o = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(fS, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(i, "px ").concat(r, `;
  }
  body[`).concat(Yo, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(r, ";"),
    n === "margin" && `
    padding-left: `.concat(o, `px;
    padding-top: `).concat(s, `px;
    padding-right: `).concat(a, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(i, "px ").concat(r, `;
    `),
    n === "padding" && "padding-right: ".concat(i, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Ti, ` {
    right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(ji, ` {
    margin-right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(Ti, " .").concat(Ti, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(ji, " .").concat(ji, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Yo, `] {
    `).concat(hS, ": ").concat(i, `px;
  }
`);
}, _p = function() {
  var e = parseInt(document.body.getAttribute(Yo) || "0", 10);
  return isFinite(e) ? e : 0;
}, NS = function() {
  m.useEffect(function() {
    return document.body.setAttribute(Yo, (_p() + 1).toString()), function() {
      var e = _p() - 1;
      e <= 0 ? document.body.removeAttribute(Yo) : document.body.setAttribute(Yo, e.toString());
    };
  }, []);
}, AS = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  NS();
  var s = m.useMemo(function() {
    return OS(o);
  }, [o]);
  return m.createElement(RS, { styles: DS(s, !t, o, n ? "" : "!important") });
}, Ed = !1;
if (typeof window < "u")
  try {
    var ii = Object.defineProperty({}, "passive", {
      get: function() {
        return Ed = !0, !0;
      }
    });
    window.addEventListener("test", ii, ii), window.removeEventListener("test", ii, ii);
  } catch {
    Ed = !1;
  }
var xo = Ed ? { passive: !1 } : !1, IS = function(e) {
  return e.tagName === "TEXTAREA";
}, fg = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !IS(e) && n[t] === "visible")
  );
}, TS = function(e) {
  return fg(e, "overflowY");
}, jS = function(e) {
  return fg(e, "overflowX");
}, kp = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = hg(e, r);
    if (o) {
      var s = pg(e, r), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, $S = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, WS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, hg = function(e, t) {
  return e === "v" ? TS(t) : jS(t);
}, pg = function(e, t) {
  return e === "v" ? $S(t) : WS(t);
}, FS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, LS = function(e, t, n, r, o) {
  var s = FS(e, window.getComputedStyle(t).direction), a = s * r, i = n.target, c = t.contains(i), l = !1, u = a > 0, d = 0, h = 0;
  do {
    if (!i)
      break;
    var p = pg(e, i), b = p[0], x = p[1], y = p[2], w = x - y - s * b;
    (b || w) && hg(e, i) && (d += w, h += b);
    var g = i.parentNode;
    i = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(d) < 1 || !u && Math.abs(h) < 1) && (l = !0), l;
}, ci = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Pp = function(e) {
  return [e.deltaX, e.deltaY];
}, Ep = function(e) {
  return e && "current" in e ? e.current : e;
}, VS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, zS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, BS = 0, wo = [];
function HS(e) {
  var t = m.useRef([]), n = m.useRef([0, 0]), r = m.useRef(), o = m.useState(BS++)[0], s = m.useState(ug)[0], a = m.useRef(e);
  m.useEffect(function() {
    a.current = e;
  }, [e]), m.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var x = uS([e.lockRef.current], (e.shards || []).map(Ep), !0).filter(Boolean);
      return x.forEach(function(y) {
        return y.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), x.forEach(function(y) {
          return y.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = m.useCallback(function(x, y) {
    if ("touches" in x && x.touches.length === 2 || x.type === "wheel" && x.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = ci(x), g = n.current, v = "deltaX" in x ? x.deltaX : g[0] - w[0], C = "deltaY" in x ? x.deltaY : g[1] - w[1], S, _ = x.target, P = Math.abs(v) > Math.abs(C) ? "h" : "v";
    if ("touches" in x && P === "h" && _.type === "range")
      return !1;
    var M = window.getSelection(), O = M && M.anchorNode, R = O ? O === _ || O.contains(_) : !1;
    if (R)
      return !1;
    var N = kp(P, _);
    if (!N)
      return !0;
    if (N ? S = P : (S = P === "v" ? "h" : "v", N = kp(P, _)), !N)
      return !1;
    if (!r.current && "changedTouches" in x && (v || C) && (r.current = S), !S)
      return !0;
    var I = r.current || S;
    return LS(I, y, x, I === "h" ? v : C);
  }, []), c = m.useCallback(function(x) {
    var y = x;
    if (!(!wo.length || wo[wo.length - 1] !== s)) {
      var w = "deltaY" in y ? Pp(y) : ci(y), g = t.current.filter(function(S) {
        return S.name === y.type && (S.target === y.target || y.target === S.shadowParent) && VS(S.delta, w);
      })[0];
      if (g && g.should) {
        y.cancelable && y.preventDefault();
        return;
      }
      if (!g) {
        var v = (a.current.shards || []).map(Ep).filter(Boolean).filter(function(S) {
          return S.contains(y.target);
        }), C = v.length > 0 ? i(y, v[0]) : !a.current.noIsolation;
        C && y.cancelable && y.preventDefault();
      }
    }
  }, []), l = m.useCallback(function(x, y, w, g) {
    var v = { name: x, delta: y, target: w, should: g, shadowParent: GS(w) };
    t.current.push(v), setTimeout(function() {
      t.current = t.current.filter(function(C) {
        return C !== v;
      });
    }, 1);
  }, []), u = m.useCallback(function(x) {
    n.current = ci(x), r.current = void 0;
  }, []), d = m.useCallback(function(x) {
    l(x.type, Pp(x), x.target, i(x, e.lockRef.current));
  }, []), h = m.useCallback(function(x) {
    l(x.type, ci(x), x.target, i(x, e.lockRef.current));
  }, []);
  m.useEffect(function() {
    return wo.push(s), e.setCallbacks({
      onScrollCapture: d,
      onWheelCapture: d,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, xo), document.addEventListener("touchmove", c, xo), document.addEventListener("touchstart", u, xo), function() {
      wo = wo.filter(function(x) {
        return x !== s;
      }), document.removeEventListener("wheel", c, xo), document.removeEventListener("touchmove", c, xo), document.removeEventListener("touchstart", u, xo);
    };
  }, []);
  var p = e.removeScrollBar, b = e.inert;
  return m.createElement(
    m.Fragment,
    null,
    b ? m.createElement(s, { styles: zS(o) }) : null,
    p ? m.createElement(AS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function GS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const YS = xS(dg, HS);
var Ia = m.forwardRef(function(e, t) {
  return m.createElement(Ac, Rn({}, e, { ref: t, sideCar: YS }));
});
Ia.classNames = Ac.classNames;
var US = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Co = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), di = {}, $l = 0, mg = function(e) {
  return e && (e.host || mg(e.parentNode));
}, KS = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var r = mg(n);
    return r && e.contains(r) ? r : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, qS = function(e, t, n, r) {
  var o = KS(t, Array.isArray(e) ? e : [e]);
  di[n] || (di[n] = /* @__PURE__ */ new WeakMap());
  var s = di[n], a = [], i = /* @__PURE__ */ new Set(), c = new Set(o), l = function(d) {
    !d || i.has(d) || (i.add(d), l(d.parentNode));
  };
  o.forEach(l);
  var u = function(d) {
    !d || c.has(d) || Array.prototype.forEach.call(d.children, function(h) {
      if (i.has(h))
        u(h);
      else
        try {
          var p = h.getAttribute(r), b = p !== null && p !== "false", x = (Co.get(h) || 0) + 1, y = (s.get(h) || 0) + 1;
          Co.set(h, x), s.set(h, y), a.push(h), x === 1 && b && li.set(h, !0), y === 1 && h.setAttribute(n, "true"), b || h.setAttribute(r, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", h, w);
        }
    });
  };
  return u(t), i.clear(), $l++, function() {
    a.forEach(function(d) {
      var h = Co.get(d) - 1, p = s.get(d) - 1;
      Co.set(d, h), s.set(d, p), h || (li.has(d) || d.removeAttribute(r), li.delete(d)), p || d.removeAttribute(n);
    }), $l--, $l || (Co = /* @__PURE__ */ new WeakMap(), Co = /* @__PURE__ */ new WeakMap(), li = /* @__PURE__ */ new WeakMap(), di = {});
  };
}, Ic = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var r = Array.from(Array.isArray(e) ? e : [e]), o = US(e);
  return o ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))), qS(r, o, n, "aria-hidden")) : function() {
    return null;
  };
}, XS = Object.defineProperty, en = (e, t) => XS(e, "name", { value: t, configurable: !0 }), Ju = "Dialog", [vg, w7] = /* @__PURE__ */ it(Ju), [ZS, zn] = vg(Ju), Tc = /* @__PURE__ */ en((e) => {
  const {
    __scopeDialog: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    modal: a = !0
  } = e, i = m.useRef(null), c = m.useRef(null), { nodes: l, registry: u } = Dc(), [d, h] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: s,
    caller: Ju
  }), [p, b] = m.useState(0), [x, y] = m.useState(0);
  return /* @__PURE__ */ f.jsx(
    ZS,
    {
      scope: t,
      triggerRef: i,
      contentRef: c,
      contentId: Ke(),
      titleId: Ke(),
      descriptionId: Ke(),
      titlePresent: p > 0,
      descriptionPresent: x > 0,
      setTitleCount: b,
      setDescriptionCount: y,
      open: d,
      onOpenChange: h,
      onOpenToggle: m.useCallback(() => h((w) => !w), [h]),
      modal: a,
      branchNodes: l,
      branchRegistry: u,
      children: n
    }
  );
}, "Dialog"), QS = "DialogTrigger", JS = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(t, n) {
    const { __scopeDialog: r, ...o } = t, s = zn(QS, r), a = xe(n, s.triggerRef);
    return /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.open ? s.contentId : void 0,
        "data-state": Fc(s.open),
        ...o,
        ref: a,
        onClick: J(t.onClick, s.onOpenToggle)
      }
    );
  }, "DialogTrigger")
), gg = "DialogPortal", [e_, bg] = vg(gg, {
  forceMount: void 0
}), jc = /* @__PURE__ */ en((e) => {
  const { __scopeDialog: t, forceMount: n, children: r, container: o } = e, s = zn(gg, t);
  return /* @__PURE__ */ f.jsx(e_, { scope: t, forceMount: n, children: m.Children.map(r, (a) => /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: a }) })) });
}, "DialogPortal"), Md = "DialogOverlay", $c = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(t, n) {
    const r = bg(Md, t.__scopeDialog), { forceMount: o = r.forceMount, ...s } = t, a = zn(Md, t.__scopeDialog);
    return a.modal ? /* @__PURE__ */ f.jsx(Gt, { present: o || a.open, children: /* @__PURE__ */ f.jsx(n_, { ...s, ref: n }) }) : null;
  }, "DialogOverlay")
), t_ = /* @__PURE__ */ Cn("DialogOverlay.RemoveScroll"), n_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(t, n) {
    const { __scopeDialog: r, ...o } = t, s = zn(Md, r), a = Qv(), i = xe(n, a);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ f.jsx(
        Ia,
        {
          as: t_,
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
              ref: i,
              style: { pointerEvents: "auto", ...o.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ua = "DialogContent", Wc = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(t, n) {
    const r = bg(ua, t.__scopeDialog), { forceMount: o = r.forceMount, ...s } = t, a = zn(ua, t.__scopeDialog);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || a.open, children: a.modal ? /* @__PURE__ */ f.jsx(r_, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(o_, { ...s, ref: n }) });
  }, "DialogContent")
), r_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(t, n) {
    const r = zn(ua, t.__scopeDialog), o = m.useRef(null), s = xe(n, r.contentRef, o);
    return m.useEffect(() => {
      const a = o.current;
      if (a) return Ic(a);
    }, []), /* @__PURE__ */ f.jsx(
      yg,
      {
        ...t,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: J(t.onCloseAutoFocus, (a) => {
          var i;
          a.preventDefault(), (i = r.triggerRef.current) == null || i.focus();
        }),
        onPointerDownOutside: J(t.onPointerDownOutside, (a) => {
          const i = a.detail.originalEvent, c = i.button === 0 && i.ctrlKey === !0;
          (i.button === 2 || c) && a.preventDefault();
        }),
        onFocusOutside: J(
          t.onFocusOutside,
          (a) => a.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), o_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(t, n) {
    const r = zn(ua, t.__scopeDialog), o = m.useRef(!1), s = m.useRef(!1);
    return /* @__PURE__ */ f.jsx(
      yg,
      {
        ...t,
        ref: n,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (a) => {
          var i, c;
          (i = t.onCloseAutoFocus) == null || i.call(t, a), a.defaultPrevented || (o.current || (c = r.triggerRef.current) == null || c.focus(), a.preventDefault()), o.current = !1, s.current = !1;
        },
        onInteractOutside: (a) => {
          var l, u;
          (l = t.onInteractOutside) == null || l.call(t, a), a.defaultPrevented || (o.current = !0, a.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const i = a.target;
          ((u = r.triggerRef.current) == null ? void 0 : u.contains(i)) && a.preventDefault(), a.detail.originalEvent.type === "focusin" && s.current && a.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), yg = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(t, n) {
    const {
      __scopeDialog: r,
      trapFocus: o,
      onOpenAutoFocus: s,
      onCloseAutoFocus: a,
      "aria-describedby": i,
      children: c,
      ...l
    } = t, u = zn(ua, r);
    return us(), /* @__PURE__ */ f.jsx(Rc, { registry: u.branchRegistry, children: /* @__PURE__ */ f.jsx(
      Oc,
      {
        asChild: !0,
        loop: !0,
        trapped: o,
        branches: u.branchNodes,
        onMountAutoFocus: s,
        onUnmountAutoFocus: a,
        children: /* @__PURE__ */ f.jsx(
          ls,
          {
            role: "dialog",
            id: u.contentId,
            "aria-labelledby": u.titlePresent ? u.titleId : void 0,
            "aria-describedby": u.descriptionPresent ? wg(i, u.descriptionId) : i,
            "data-state": Fc(u.open),
            ...l,
            ref: n,
            deferPointerDownOutside: !0,
            onDismiss: () => u.onOpenChange(!1),
            children: c
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), ef = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(t, n) {
    const { __scopeDialog: r, ...o } = t, s = zn("DialogTitle", r), { setTitleCount: a } = s;
    return He(() => (a((i) => i + 1), () => a((i) => i - 1)), [a]), /* @__PURE__ */ f.jsx(ue.h2, { id: s.titleId, ...o, ref: n });
  }, "DialogTitle")
), s_ = "DialogClose", xg = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(t, n) {
    const { __scopeDialog: r, ...o } = t, s = zn(s_, r);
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
function wg(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
en(wg, "concatAriaDescribedby");
function Fc(e) {
  return e ? "open" : "closed";
}
en(Fc, "getState");
var a_ = Object.defineProperty, i_ = (e, t) => a_(e, "name", { value: t, configurable: !0 });
function Ta(e) {
  const [t, n] = m.useState(void 0);
  return He(() => {
    if (e) {
      n({ width: e.offsetWidth, height: e.offsetHeight });
      let r = 0;
      const o = new ResizeObserver((s) => {
        if (!Array.isArray(s) || !s.length)
          return;
        const a = s[0];
        window.cancelAnimationFrame(r), r = window.requestAnimationFrame(() => {
          let i, c;
          if ("borderBoxSize" in a) {
            const l = a.borderBoxSize, u = Array.isArray(l) ? l[0] : l;
            i = u.inlineSize, c = u.blockSize;
          } else
            i = e.offsetWidth, c = e.offsetHeight;
          n({ width: i, height: c });
        });
      });
      return o.observe(e, { box: "border-box" }), () => {
        window.cancelAnimationFrame(r), o.unobserve(e);
      };
    } else
      n(void 0);
  }, [e]), t;
}
i_(Ta, "useSize");
var c_ = Object.defineProperty, sr = (e, t) => c_(e, "name", { value: t, configurable: !0 }), tf = "Checkbox", [l_, C7] = /* @__PURE__ */ it(tf), [d_, nf] = l_(tf);
function Cg(e) {
  const {
    __scopeCheckbox: t,
    checked: n,
    children: r,
    defaultChecked: o,
    disabled: s,
    form: a,
    name: i,
    onCheckedChange: c,
    required: l,
    value: u = "on",
    // @ts-expect-error
    internal_do_not_use_render: d
  } = e, [h, p] = Nt({
    prop: n,
    defaultProp: o ?? !1,
    onChange: c,
    caller: tf
  }), [b, x] = m.useState(null), [y, w] = m.useState(null), [g, v] = m.useState(null), C = b ? !!a || !!b.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), S = {
    checked: h,
    disabled: s,
    setChecked: p,
    control: b,
    setControl: x,
    name: i,
    form: a,
    value: u,
    userClick: g,
    onUserClick: v,
    required: l,
    defaultChecked: an(o) ? !1 : o,
    isFormControl: C,
    bubbleInput: y,
    setBubbleInput: w
  };
  return /* @__PURE__ */ f.jsx(
    d_,
    {
      scope: t,
      ...S,
      children: Sg(d) ? d(S) : r
    }
  );
}
sr(Cg, "CheckboxProvider");
var u_ = "CheckboxTrigger", f_ = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ sr(function({ __scopeCheckbox: t, onKeyDown: n, onClick: r, ...o }, s) {
    const {
      control: a,
      value: i,
      disabled: c,
      checked: l,
      required: u,
      setControl: d,
      setChecked: h,
      onUserClick: p,
      isFormControl: b,
      bubbleInput: x
    } = nf(u_, t), y = xe(s, d), w = m.useRef(l);
    return m.useEffect(() => {
      const g = a == null ? void 0 : a.form;
      if (g) {
        const v = /* @__PURE__ */ sr(() => h(w.current), "reset");
        return g.addEventListener("reset", v), () => g.removeEventListener("reset", v);
      }
    }, [a, h]), /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": an(l) ? "mixed" : l,
        "aria-required": u,
        "data-state": rf(l),
        "data-disabled": c ? "" : void 0,
        disabled: c,
        value: i,
        ...o,
        ref: y,
        onKeyDown: J(n, (g) => {
          g.key === "Enter" && g.preventDefault();
        }),
        onClick: J(r, (g) => {
          const v = g.isPropagationStopped();
          p({
            requestedChecked: an(l) ? !0 : !l,
            hasConsumerStoppedPropagation: v
          }), h((C) => an(C) ? !0 : !C), x && b && (v || g.stopPropagation());
        })
      }
    );
  }, "CheckboxTrigger")
), h_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ sr(function(t, n) {
    const {
      __scopeCheckbox: r,
      name: o,
      checked: s,
      defaultChecked: a,
      required: i,
      disabled: c,
      value: l,
      onCheckedChange: u,
      form: d,
      ...h
    } = t;
    return /* @__PURE__ */ f.jsx(
      Cg,
      {
        __scopeCheckbox: r,
        checked: s,
        defaultChecked: a,
        disabled: c,
        required: i,
        onCheckedChange: u,
        name: o,
        form: d,
        value: l,
        internal_do_not_use_render: ({ isFormControl: p }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            f_,
            {
              ...h,
              ref: n,
              __scopeCheckbox: r
            }
          ),
          p && /* @__PURE__ */ f.jsx(
            g_,
            {
              __scopeCheckbox: r
            }
          )
        ] })
      }
    );
  }, "Checkbox")
), p_ = "CheckboxIndicator", m_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ sr(function(t, n) {
    const { __scopeCheckbox: r, forceMount: o, ...s } = t, a = nf(p_, r);
    return /* @__PURE__ */ f.jsx(
      Gt,
      {
        present: o || an(a.checked) || a.checked === !0,
        children: /* @__PURE__ */ f.jsx(
          ue.span,
          {
            "data-state": rf(a.checked),
            "data-disabled": a.disabled ? "" : void 0,
            ...s,
            ref: n,
            style: { pointerEvents: "none", ...t.style }
          }
        )
      }
    );
  }, "CheckboxIndicator")
), v_ = "CheckboxBubbleInput", g_ = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ sr(function({ __scopeCheckbox: t, onClick: n, ...r }, o) {
    const {
      control: s,
      userClick: a,
      checked: i,
      defaultChecked: c,
      required: l,
      disabled: u,
      name: d,
      value: h,
      form: p,
      bubbleInput: b,
      setBubbleInput: x
    } = nf(v_, t), y = xe(o, x), w = Ta(s), g = m.useRef(!1), v = m.useRef(i), C = m.useRef(a), S = m.useRef(null);
    m.useEffect(() => {
      const P = b;
      if (!P) return;
      const M = window.HTMLInputElement.prototype, R = Object.getOwnPropertyDescriptor(
        M,
        "checked"
      ).set;
      if (!R) return;
      const N = v.current !== i;
      v.current = i;
      const I = a !== null && a !== C.current;
      if (C.current = a, I)
        S.current = N ? null : a, N && (P.indeterminate = an(i), R.call(P, an(i) ? !1 : i)), P.dispatchEvent(
          new Event("click", { bubbles: !a.hasConsumerStoppedPropagation })
        );
      else if (N) {
        const j = S.current;
        S.current = null;
        const V = (j == null ? void 0 : j.requestedChecked) === i;
        g.current = !0, P.indeterminate = an(i), R.call(P, an(i) ? !1 : i), P.dispatchEvent(
          new Event("click", {
            bubbles: !(V && j.hasConsumerStoppedPropagation)
          })
        ), g.current = !1;
      }
    }, [b, i, a]);
    const _ = m.useRef(an(i) ? !1 : i);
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
        ref: y,
        onClick: J(n, (P) => {
          g.current && P.stopPropagation();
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
function Sg(e) {
  return typeof e == "function";
}
sr(Sg, "isFunction");
function an(e) {
  return e === "indeterminate";
}
sr(an, "isIndeterminate");
function rf(e) {
  return an(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
sr(rf, "getState");
const b_ = ["top", "right", "bottom", "left"], Pr = Math.min, Jn = Math.max, Ji = Math.round, ui = Math.floor, er = (e) => ({
  x: e,
  y: e
}), y_ = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function _g(e, t, n) {
  return Jn(e, Pr(t, n));
}
function ar(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Er(e) {
  return e.split("-")[0];
}
function fs(e) {
  return e.split("-")[1];
}
function of(e) {
  return e === "x" ? "y" : "x";
}
function sf(e) {
  return e === "y" ? "height" : "width";
}
function An(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function af(e) {
  return of(An(e));
}
function x_(e, t, n) {
  n === void 0 && (n = !1);
  const r = fs(e), o = af(e), s = sf(o);
  let a = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (a = ec(a)), [a, ec(a)];
}
function w_(e) {
  const t = ec(e);
  return [Od(e), t, Od(t)];
}
function Od(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const Mp = ["left", "right"], Op = ["right", "left"], C_ = ["top", "bottom"], S_ = ["bottom", "top"];
function __(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? Op : Mp : t ? Mp : Op;
    case "left":
    case "right":
      return t ? C_ : S_;
    default:
      return [];
  }
}
function k_(e, t, n, r) {
  const o = fs(e);
  let s = __(Er(e), n === "start", r);
  return o && (s = s.map((a) => a + "-" + o), t && (s = s.concat(s.map(Od)))), s;
}
function ec(e) {
  const t = Er(e);
  return y_[t] + e.slice(t.length);
}
function P_(e) {
  var t, n, r, o;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (r = e.bottom) != null ? r : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function kg(e) {
  return typeof e != "number" ? P_(e) : {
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
function Rp(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const s = An(t), a = af(t), i = sf(a), c = Er(t), l = s === "y", u = r.x + r.width / 2 - o.width / 2, d = r.y + r.height / 2 - o.height / 2, h = r[i] / 2 - o[i] / 2;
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
  const b = fs(t);
  return b && (p[a] += h * (b === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function E_(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: s,
    rects: a,
    elements: i,
    strategy: c
  } = e, {
    boundary: l = "clippingAncestors",
    rootBoundary: u = "viewport",
    elementContext: d = "floating",
    altBoundary: h = !1,
    padding: p = 0
  } = ar(t, e), b = kg(p), y = i[h ? d === "floating" ? "reference" : "floating" : d], w = tc(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(y))) == null || n ? y : y.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(i.floating)),
    boundary: l,
    rootBoundary: u,
    strategy: c
  })), g = d === "floating" ? {
    x: r,
    y: o,
    width: a.floating.width,
    height: a.floating.height
  } : a.reference, v = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(i.floating)), C = await (s.isElement == null ? void 0 : s.isElement(v)) && await (s.getScale == null ? void 0 : s.getScale(v)) || {
    x: 1,
    y: 1
  }, S = tc(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: g,
    offsetParent: v,
    strategy: c
  }) : g);
  return {
    top: (w.top - S.top + b.top) / C.y,
    bottom: (S.bottom - w.bottom + b.bottom) / C.y,
    left: (w.left - S.left + b.left) / C.x,
    right: (S.right - w.right + b.right) / C.x
  };
}
const M_ = 50, O_ = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: s = [],
    platform: a
  } = n, i = a.detectOverflow ? a : {
    ...a,
    detectOverflow: E_
  }, c = await (a.isRTL == null ? void 0 : a.isRTL(t));
  let l = await a.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: u,
    y: d
  } = Rp(l, r, c), h = r, p = 0;
  const b = {};
  for (let x = 0; x < s.length; x++) {
    const y = s[x];
    if (!y)
      continue;
    const {
      name: w,
      fn: g
    } = y, {
      x: v,
      y: C,
      data: S,
      reset: _
    } = await g({
      x: u,
      y: d,
      initialPlacement: r,
      placement: h,
      strategy: o,
      middlewareData: b,
      rects: l,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    u = v ?? u, d = C ?? d, b[w] = {
      ...b[w],
      ...S
    }, _ && p < M_ && (p++, typeof _ == "object" && (_.placement && (h = _.placement), _.rects && (l = _.rects === !0 ? await a.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : _.rects), {
      x: u,
      y: d
    } = Rp(l, h, c)), x = -1);
  }
  return {
    x: u,
    y: d,
    placement: h,
    strategy: o,
    middlewareData: b
  };
}, R_ = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: r,
      placement: o,
      rects: s,
      platform: a,
      elements: i,
      middlewareData: c
    } = t, {
      element: l,
      padding: u = 0
    } = ar(e, t) || {};
    if (l == null)
      return {};
    const d = kg(u), h = {
      x: n,
      y: r
    }, p = af(o), b = sf(p), x = await a.getDimensions(l), y = p === "y", w = y ? "top" : "left", g = y ? "bottom" : "right", v = y ? "clientHeight" : "clientWidth", C = s.reference[b] + s.reference[p] - h[p] - s.floating[b], S = h[p] - s.reference[p], _ = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(l));
    let P = _ ? _[v] : 0;
    (!P || !await (a.isElement == null ? void 0 : a.isElement(_))) && (P = i.floating[v] || s.floating[b]);
    const M = C / 2 - S / 2, O = P / 2 - x[b] / 2 - 1, R = Pr(d[w], O), N = Pr(d[g], O), I = P - x[b] - N, j = P / 2 - x[b] / 2 + M, V = _g(R, j, I), L = !c.arrow && fs(o) != null && j !== V && s.reference[b] / 2 - (j < R ? R : N) - x[b] / 2 < 0, D = L ? j < R ? j - R : j - I : 0;
    return {
      [p]: h[p] + D,
      data: {
        [p]: V,
        centerOffset: j - V - D,
        ...L && {
          alignmentOffset: D
        }
      },
      reset: L
    };
  }
}), D_ = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        middlewareData: s,
        rects: a,
        initialPlacement: i,
        platform: c,
        elements: l
      } = t, {
        mainAxis: u = !0,
        crossAxis: d = !0,
        fallbackPlacements: h,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: b = "none",
        flipAlignment: x = !0,
        ...y
      } = ar(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const w = Er(o), g = An(i), v = Er(i) === i, C = await (c.isRTL == null ? void 0 : c.isRTL(l.floating)), S = h || (v || !x ? [ec(i)] : w_(i)), _ = b !== "none";
      !h && _ && S.push(...k_(i, x, b, C));
      const P = [i, ...S], M = await c.detectOverflow(t, y), O = [];
      let R = ((r = s.flip) == null ? void 0 : r.overflows) || [];
      if (u && O.push(M[w]), d) {
        const V = x_(o, a, C);
        O.push(M[V[0]], M[V[1]]);
      }
      if (R = [...R, {
        placement: o,
        overflows: O
      }], !O.every((V) => V <= 0)) {
        var N, I;
        const V = (((N = s.flip) == null ? void 0 : N.index) || 0) + 1, L = P[V];
        if (L && (!(d === "alignment" ? g !== An(L) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        R.every((z) => An(z.placement) === g ? z.overflows[0] > 0 : !0)))
          return {
            data: {
              index: V,
              overflows: R
            },
            reset: {
              placement: L
            }
          };
        let D = (I = R.filter((G) => G.overflows[0] <= 0).sort((G, z) => G.overflows[1] - z.overflows[1])[0]) == null ? void 0 : I.placement;
        if (!D)
          switch (p) {
            case "bestFit": {
              var j;
              const G = (j = R.filter((z) => {
                if (_) {
                  const B = An(z.placement);
                  return B === g || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  B === "y";
                }
                return !0;
              }).map((z) => [z.placement, z.overflows.filter((B) => B > 0).reduce((B, T) => B + T, 0)]).sort((z, B) => z[1] - B[1])[0]) == null ? void 0 : j[0];
              G && (D = G);
              break;
            }
            case "initialPlacement":
              D = i;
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
function Dp(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Np(e) {
  return b_.some((t) => e[t] >= 0);
}
const N_ = function(e) {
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
      } = ar(e, t);
      switch (o) {
        case "referenceHidden": {
          const a = await r.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), i = Dp(a, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: Np(i)
            }
          };
        }
        case "escaped": {
          const a = await r.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), i = Dp(a, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: Np(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Pg = /* @__PURE__ */ new Set(["left", "top"]);
async function A_(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, s = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), a = Er(n), i = fs(n), c = An(n) === "y", l = Pg.has(a) ? -1 : 1, u = s && c ? -1 : 1, d = ar(t, e);
  let {
    mainAxis: h,
    crossAxis: p,
    alignmentAxis: b
  } = typeof d == "number" ? {
    mainAxis: d,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: d.mainAxis || 0,
    crossAxis: d.crossAxis || 0,
    alignmentAxis: d.alignmentAxis
  };
  return i && typeof b == "number" && (p = i === "end" ? b * -1 : b), c ? {
    x: p * u,
    y: h * l
  } : {
    x: h * l,
    y: p * u
  };
}
const I_ = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: o,
        y: s,
        placement: a,
        middlewareData: i
      } = t, c = await A_(t, e);
      return a === ((n = i.offset) == null ? void 0 : n.placement) && (r = i.arrow) != null && r.alignmentOffset ? {} : {
        x: o + c.x,
        y: s + c.y,
        data: {
          ...c,
          placement: a
        }
      };
    }
  };
}, T_ = function(e) {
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
        mainAxis: a = !0,
        crossAxis: i = !1,
        limiter: c = {
          fn: (g) => {
            let {
              x: v,
              y: C
            } = g;
            return {
              x: v,
              y: C
            };
          }
        },
        ...l
      } = ar(e, t), u = {
        x: n,
        y: r
      }, d = await s.detectOverflow(t, l), h = An(o), p = of(h);
      let b = u[p], x = u[h];
      const y = (g, v) => _g(v + d[g === "y" ? "top" : "left"], v, v - d[g === "y" ? "bottom" : "right"]);
      a && (b = y(p, b)), i && (x = y(h, x));
      const w = c.fn({
        ...t,
        [p]: b,
        [h]: x
      });
      return {
        ...w,
        data: {
          x: w.x - n,
          y: w.y - r,
          enabled: {
            [p]: a,
            [h]: i
          }
        }
      };
    }
  };
}, j_ = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, r;
      const {
        x: o,
        y: s,
        placement: a,
        rects: i,
        middlewareData: c
      } = t, {
        offset: l = 0,
        mainAxis: u = !0,
        crossAxis: d = !0
      } = ar(e, t), h = {
        x: o,
        y: s
      }, p = An(a), b = of(p);
      let x = h[b], y = h[p];
      const w = ar(l, t), g = typeof w == "number" ? {
        mainAxis: w,
        crossAxis: 0
      } : {
        mainAxis: (n = w.mainAxis) != null ? n : 0,
        crossAxis: (r = w.crossAxis) != null ? r : 0
      };
      if (u) {
        const S = b === "y" ? "height" : "width", _ = i.reference[b] - i.floating[S] + g.mainAxis, P = i.reference[b] + i.reference[S] - g.mainAxis;
        x < _ ? x = _ : x > P && (x = P);
      }
      if (d) {
        var v, C;
        const S = b === "y" ? "width" : "height", _ = Pg.has(Er(a)), P = i.reference[p] - i.floating[S] + (_ && ((v = c.offset) == null ? void 0 : v[p]) || 0) + (_ ? 0 : g.crossAxis), M = i.reference[p] + i.reference[S] + (_ ? 0 : ((C = c.offset) == null ? void 0 : C[p]) || 0) - (_ ? g.crossAxis : 0);
        y < P ? y = P : y > M && (y = M);
      }
      return {
        [b]: x,
        [p]: y
      };
    }
  };
}, $_ = function(e) {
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
        apply: a = () => {
        },
        ...i
      } = ar(e, t), c = await o.detectOverflow(t, i), l = Er(n), u = fs(n), d = An(n) === "y", {
        width: h,
        height: p
      } = r.floating;
      let b, x;
      l === "top" || l === "bottom" ? (b = l, x = u === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (x = l, b = u === "end" ? "top" : "bottom");
      const y = p - c.top - c.bottom, w = h - c.left - c.right, g = Pr(p - c[b], y), v = Pr(h - c[x], w), C = t.middlewareData.shift, S = !C;
      let _ = g, P = v;
      C != null && C.enabled.x && (P = w), C != null && C.enabled.y && (_ = y), S && !u && (d ? P = h - 2 * Jn(c.left, c.right) : _ = p - 2 * Jn(c.top, c.bottom)), await a({
        ...t,
        availableWidth: P,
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
function hs(e) {
  return Eg(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ht(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function cr(e) {
  var t;
  return (t = (Eg(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Eg(e) {
  return Lc() ? e instanceof Node || e instanceof Ht(e).Node : !1;
}
function jn(e) {
  return Lc() ? e instanceof Element || e instanceof Ht(e).Element : !1;
}
function Nr(e) {
  return Lc() ? e instanceof HTMLElement || e instanceof Ht(e).HTMLElement : !1;
}
function Ap(e) {
  return !Lc() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ht(e).ShadowRoot;
}
function Vc(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = $n(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && o !== "inline" && o !== "contents";
}
function W_(e) {
  return /^(table|td|th)$/.test(hs(e));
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
const F_ = /transform|translate|scale|rotate|perspective|filter/, L_ = /paint|layout|strict|content/, Fr = (e) => !!e && e !== "none";
let Wl;
function cf(e) {
  const t = jn(e) ? $n(e) : e;
  return Fr(t.transform) || Fr(t.translate) || Fr(t.scale) || Fr(t.rotate) || Fr(t.perspective) || !lf() && (Fr(t.backdropFilter) || Fr(t.filter)) || F_.test(t.willChange || "") || L_.test(t.contain || "");
}
function V_(e) {
  let t = eo(e);
  for (; Nr(t) && !fa(t); ) {
    if (cf(t))
      return t;
    if (zc(t))
      return null;
    t = eo(t);
  }
  return null;
}
function lf() {
  return Wl == null && (Wl = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Wl;
}
function fa(e) {
  return /^(html|body|#document)$/.test(hs(e));
}
function $n(e) {
  return Ht(e).getComputedStyle(e);
}
function Bc(e) {
  return jn(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function eo(e) {
  if (hs(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Ap(e) && e.host || // Fallback.
    cr(e)
  );
  return Ap(t) ? t.host : t;
}
function Mg(e) {
  const t = eo(e);
  return fa(t) ? (e.ownerDocument || e).body : Nr(t) && Vc(t) ? t : Mg(t);
}
function ha(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = Mg(e), s = o === ((r = e.ownerDocument) == null ? void 0 : r.body), a = Ht(o);
  if (s) {
    const i = Rd(a);
    return t.concat(a, a.visualViewport || [], Vc(o) ? o : [], i && n ? ha(i) : []);
  } else
    return t.concat(o, ha(o, [], n));
}
function Rd(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Og(e) {
  const t = $n(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = Nr(e), s = o ? e.offsetWidth : n, a = o ? e.offsetHeight : r, i = Ji(n) !== s || Ji(r) !== a;
  return i && (n = s, r = a), {
    width: n,
    height: r,
    $: i
  };
}
function df(e) {
  return jn(e) ? e : e.contextElement;
}
function Uo(e) {
  const t = df(e);
  if (!Nr(t))
    return er(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: s
  } = Og(t);
  let a = (s ? Ji(n.width) : n.width) / r, i = (s ? Ji(n.height) : n.height) / o;
  return (!a || !Number.isFinite(a)) && (a = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: a,
    y: i
  };
}
const z_ = /* @__PURE__ */ er(0);
function Rg(e) {
  const t = Ht(e);
  return !lf() || !t.visualViewport ? z_ : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function B_(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === Ht(e);
}
function to(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), s = df(e);
  let a = er(1);
  t && (r ? jn(r) && (a = Uo(r)) : a = Uo(e));
  const i = B_(s, n, r) ? Rg(s) : er(0);
  let c = (o.left + i.x) / a.x, l = (o.top + i.y) / a.y, u = o.width / a.x, d = o.height / a.y;
  if (s && r) {
    const h = Ht(s), p = jn(r) ? Ht(r) : r;
    let b = h, x = Rd(b);
    for (; x && p !== b; ) {
      const y = Uo(x), w = x.getBoundingClientRect(), g = $n(x), v = w.left + (x.clientLeft + parseFloat(g.paddingLeft)) * y.x, C = w.top + (x.clientTop + parseFloat(g.paddingTop)) * y.y;
      c *= y.x, l *= y.y, u *= y.x, d *= y.y, c += v, l += C, b = Ht(x), x = Rd(b);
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
  return t ? t.left + n : to(cr(e)).left + n;
}
function Dg(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - Hc(e, n), o = n.top + t.scrollTop;
  return {
    x: r,
    y: o
  };
}
function H_(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const s = o === "fixed", a = cr(r), i = t ? zc(t.floating) : !1;
  if (r === a || i && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, l = er(1);
  const u = er(0), d = Nr(r);
  if ((d || !s) && ((hs(r) !== "body" || Vc(a)) && (c = Bc(r)), d)) {
    const p = to(r);
    l = Uo(r), u.x = p.x + r.clientLeft, u.y = p.y + r.clientTop;
  }
  const h = a && !d && !s ? Dg(a, c) : er(0);
  return {
    width: n.width * l.x,
    height: n.height * l.y,
    x: n.x * l.x - c.scrollLeft * l.x + u.x + h.x,
    y: n.y * l.y - c.scrollTop * l.y + u.y + h.y
  };
}
function G_(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Y_(e) {
  const t = Bc(e), n = e.ownerDocument.body, r = Jn(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), o = Jn(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Hc(e);
  const a = -t.scrollTop;
  return $n(n).direction === "rtl" && (s += Jn(e.clientWidth, n.clientWidth) - r), {
    width: r,
    height: o,
    x: s,
    y: a
  };
}
const U_ = 25;
function K_(e, t, n) {
  n === void 0 && (n = "viewport");
  const r = n === "layoutViewport", o = Ht(e), s = cr(e), a = o.visualViewport;
  let i = s.clientWidth, c = s.clientHeight, l = 0, u = 0;
  if (a) {
    const h = !lf() || t === "fixed";
    r ? h || (l = -a.offsetLeft, u = -a.offsetTop) : (i = a.width, c = a.height, h && (l = a.offsetLeft, u = a.offsetTop));
  }
  if (Hc(s) <= 0) {
    const h = s.ownerDocument, p = h.body, b = getComputedStyle(p), x = h.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, y = Math.abs(s.clientWidth - p.clientWidth - x), w = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? y / 2 : y;
    w <= U_ && (i -= w);
  }
  return {
    width: i,
    height: c,
    x: l,
    y: u
  };
}
function q_(e, t) {
  const n = to(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, s = Uo(e), a = e.clientWidth * s.x, i = e.clientHeight * s.y, c = o * s.x, l = r * s.y;
  return {
    width: a,
    height: i,
    x: c,
    y: l
  };
}
function Ip(e, t, n) {
  let r;
  if (t === "viewport" || t === "layoutViewport")
    r = K_(e, n, t);
  else if (t === "document")
    r = Y_(cr(e));
  else if (jn(t))
    r = q_(t, n);
  else {
    const o = Rg(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return tc(r);
}
function X_(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = ha(e, [], !1).filter((i) => jn(i) && hs(i) !== "body"), o = null;
  const s = $n(e).position === "fixed";
  let a = s ? eo(e) : e;
  for (; jn(a) && !fa(a); ) {
    const i = $n(a), c = cf(a), l = o ? o.position : s ? "fixed" : "";
    !c && (l === "fixed" || l === "absolute" && i.position === "static") ? r = r.filter((d) => d !== a) : o = i, a = eo(a);
  }
  return t.set(e, r), r;
}
function Z_(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const a = [...n === "clippingAncestors" ? zc(t) ? [] : X_(t, this._c) : [].concat(n), r], i = Ip(t, a[0], o);
  let c = i.top, l = i.right, u = i.bottom, d = i.left;
  for (let h = 1; h < a.length; h++) {
    const p = Ip(t, a[h], o);
    c = Jn(p.top, c), l = Pr(p.right, l), u = Pr(p.bottom, u), d = Jn(p.left, d);
  }
  return {
    width: l - d,
    height: u - c,
    x: d,
    y: c
  };
}
function Q_(e) {
  const {
    width: t,
    height: n
  } = Og(e);
  return {
    width: t,
    height: n
  };
}
function J_(e, t, n) {
  const r = Nr(t), o = cr(t), s = n === "fixed", a = to(e, !0, s, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = er(0);
  if ((r || !s) && ((hs(t) !== "body" || Vc(o)) && (i = Bc(t)), r)) {
    const h = to(t, !0, s, t);
    c.x = h.x + t.clientLeft, c.y = h.y + t.clientTop;
  }
  !r && o && (c.x = Hc(o));
  const l = o && !r && !s ? Dg(o, i) : er(0), u = a.left + i.scrollLeft - c.x - l.x, d = a.top + i.scrollTop - c.y - l.y;
  return {
    x: u,
    y: d,
    width: a.width,
    height: a.height
  };
}
function Fl(e) {
  return $n(e).position === "static";
}
function Tp(e, t) {
  if (!Nr(e) || $n(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return cr(e) === n && (n = n.ownerDocument.body), n;
}
function Ng(e, t) {
  const n = Ht(e);
  if (zc(e))
    return n;
  if (!Nr(e)) {
    let o = eo(e);
    for (; o && !fa(o); ) {
      if (jn(o) && !Fl(o))
        return o;
      o = eo(o);
    }
    return n;
  }
  let r = Tp(e, t);
  for (; r && W_(r) && Fl(r); )
    r = Tp(r, t);
  return r && fa(r) && Fl(r) && !cf(r) ? n : r || V_(e) || n;
}
const ek = async function(e) {
  const t = this.getOffsetParent || Ng, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: J_(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function tk(e) {
  return $n(e).direction === "rtl";
}
const nk = {
  convertOffsetParentRelativeRectToViewportRelativeRect: H_,
  getDocumentElement: cr,
  getClippingRect: Z_,
  getOffsetParent: Ng,
  getElementRects: ek,
  getClientRects: G_,
  getDimensions: Q_,
  getScale: Uo,
  isElement: jn,
  isRTL: tk
};
function Ag(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function rk(e, t, n) {
  let r = null, o;
  const s = cr(e);
  function a() {
    var u;
    clearTimeout(o), (u = r) == null || u.disconnect(), r = null;
  }
  function i(u, d) {
    u === void 0 && (u = !1), d === void 0 && (d = 1), a();
    const h = e.getBoundingClientRect(), {
      left: p,
      top: b,
      width: x,
      height: y
    } = h;
    if (u || t(), !x || !y)
      return;
    const w = ui(b), g = ui(s.clientWidth - (p + x)), v = ui(s.clientHeight - (b + y)), C = ui(p), _ = {
      rootMargin: -w + "px " + -g + "px " + -v + "px " + -C + "px",
      threshold: Jn(0, Pr(1, d)) || 1
    };
    let P = !0;
    function M(O) {
      const R = O[0].intersectionRatio;
      if (!Ag(h, e.getBoundingClientRect()))
        return i();
      if (R !== d) {
        if (!P)
          return i();
        R ? i(!1, R) : o = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      P = !1;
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
  const c = Ht(e), l = () => i(n);
  return c.addEventListener("resize", l), i(!0), () => {
    c.removeEventListener("resize", l), a();
  };
}
function ok(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: s = !0,
    elementResize: a = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = r, l = df(e), u = o || s ? [...l ? ha(l) : [], ...t ? ha(t) : []] : [];
  u.forEach((w) => {
    o && w.addEventListener("scroll", n), s && w.addEventListener("resize", n);
  });
  const d = l && i ? rk(l, n, s) : null;
  let h = -1, p = null;
  a && (p = new ResizeObserver((w) => {
    let [g] = w;
    g && g.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var v;
      (v = p) == null || v.observe(t);
    })), n();
  }), l && !c && p.observe(l), t && p.observe(t));
  let b, x = c ? to(e) : null;
  c && y();
  function y() {
    const w = to(e);
    x && !Ag(x, w) && n(), x = w, b = requestAnimationFrame(y);
  }
  return n(), () => {
    var w;
    u.forEach((g) => {
      o && g.removeEventListener("scroll", n), s && g.removeEventListener("resize", n);
    }), d == null || d(), (w = p) == null || w.disconnect(), p = null, c && cancelAnimationFrame(b);
  };
}
const sk = I_, ak = T_, ik = D_, ck = $_, lk = N_, jp = R_, dk = j_, uk = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = n ?? {}, s = {
    ...nk,
    ...o.platform,
    _c: r
  };
  return O_(e, t, {
    ...o,
    platform: s
  });
};
var fk = typeof document < "u", hk = function() {
}, $i = fk ? Iu : hk;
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
function Ig(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function $p(e, t) {
  const n = Ig(e);
  return Math.round(t * n) / n;
}
function Ll(e) {
  const t = m.useRef(e);
  return $i(() => {
    t.current = e;
  }), t;
}
function pk(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: r = [],
    platform: o,
    elements: {
      reference: s,
      floating: a
    } = {},
    transform: i = !0,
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
  const [b, x] = m.useState(null), [y, w] = m.useState(null), g = m.useCallback((z) => {
    z !== _.current && (_.current = z, x(z));
  }, []), v = m.useCallback((z) => {
    z !== P.current && (P.current = z, w(z));
  }, []), C = s || b, S = a || y, _ = m.useRef(null), P = m.useRef(null), M = m.useRef(u), O = c != null, R = Ll(c), N = Ll(o), I = Ll(l), j = m.useCallback(() => {
    if (!_.current || !P.current)
      return;
    const z = {
      placement: t,
      strategy: n,
      middleware: h
    };
    N.current && (z.platform = N.current), uk(_.current, P.current, z).then((B) => {
      const T = {
        ...B,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: I.current !== !1
      };
      V.current && !nc(M.current, T) && (M.current = T, is.flushSync(() => {
        d(T);
      }));
    });
  }, [h, t, n, N, I]);
  $i(() => {
    l === !1 && M.current.isPositioned && (M.current.isPositioned = !1, d((z) => ({
      ...z,
      isPositioned: !1
    })));
  }, [l]);
  const V = m.useRef(!1);
  $i(() => (V.current = !0, () => {
    V.current = !1;
  }), []), $i(() => {
    if (C && (_.current = C), S && (P.current = S), C && S) {
      if (R.current)
        return R.current(C, S, j);
      j();
    }
  }, [C, S, j, R, O]);
  const L = m.useMemo(() => ({
    reference: _,
    floating: P,
    setReference: g,
    setFloating: v
  }), [g, v]), D = m.useMemo(() => ({
    reference: C,
    floating: S
  }), [C, S]), G = m.useMemo(() => {
    const z = {
      position: n,
      left: 0,
      top: 0
    };
    if (!D.floating)
      return z;
    const B = $p(D.floating, u.x), T = $p(D.floating, u.y);
    return i ? {
      ...z,
      transform: "translate(" + B + "px, " + T + "px)",
      ...Ig(D.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: B,
      top: T
    };
  }, [n, i, D.floating, u.x, u.y]);
  return m.useMemo(() => ({
    ...u,
    update: j,
    refs: L,
    elements: D,
    floatingStyles: G
  }), [u, j, L, D, G]);
}
const mk = (e) => {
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
      return r && t(r) ? r.current != null ? jp({
        element: r.current,
        padding: o
      }).fn(n) : {} : r ? jp({
        element: r,
        padding: o
      }).fn(n) : {};
    }
  };
}, vk = (e, t) => {
  const n = sk(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, gk = (e, t) => {
  const n = ak(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, bk = (e, t) => ({
  fn: dk(e).fn,
  options: [e, t]
}), yk = (e, t) => {
  const n = ik(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, xk = (e, t) => {
  const n = ck(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, wk = (e, t) => {
  const n = lk(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Ck = (e, t) => {
  const n = mk(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
var Sk = Object.defineProperty, _k = (e, t) => Sk(e, "name", { value: t, configurable: !0 }), kk = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ _k(function(t, n) {
    const { children: r, width: o = 10, height: s = 5, ...a } = t;
    return /* @__PURE__ */ f.jsx(
      ue.svg,
      {
        ...a,
        ref: n,
        width: o,
        height: s,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: t.asChild ? r : /* @__PURE__ */ f.jsx("polygon", { points: "0,0 30,0 15,10" })
      }
    );
  }, "Arrow")
), Pk = Object.defineProperty, tr = (e, t) => Pk(e, "name", { value: t, configurable: !0 }), Wp = {
  Partial: "partial"
}, Fp = {
  Optimized: "optimized",
  Always: "always"
}, Tg = "Popper", [jg, Ar] = /* @__PURE__ */ it(Tg), [Ek, $g] = jg(Tg), Gc = /* @__PURE__ */ tr((e) => {
  const { __scopePopper: t, children: n } = e, [r, o] = m.useState(null), [s, a] = m.useState(void 0);
  return /* @__PURE__ */ f.jsx(
    Ek,
    {
      scope: t,
      anchor: r,
      onAnchorChange: o,
      placementState: s,
      setPlacementState: a,
      children: n
    }
  );
}, "Popper"), Mk = "PopperAnchor", ja = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ tr(function(t, n) {
    const { __scopePopper: r, virtualRef: o, ...s } = t, a = $g(Mk, r), i = m.useRef(null), c = a.onAnchorChange, l = m.useCallback(
      (x) => {
        i.current = x, x && c(x);
      },
      [c]
    ), u = xe(n, l), d = m.useRef(null);
    m.useEffect(() => {
      if (!o)
        return;
      const x = d.current;
      d.current = o.current, x !== d.current && c(d.current);
    });
    const h = a.placementState && Uc(a.placementState), p = h == null ? void 0 : h[0], b = h == null ? void 0 : h[1];
    return o ? null : /* @__PURE__ */ f.jsx(
      ue.div,
      {
        "data-radix-popper-side": p,
        "data-radix-popper-align": b,
        ...s,
        ref: u
      }
    );
  }, "PopperAnchor")
), Wg = "PopperContent", [Ok, Rk] = jg(Wg), Yc = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ tr(function(t, n) {
    var q, X, be, ye, ne, de, ve;
    const {
      __scopePopper: r,
      side: o = "bottom",
      sideOffset: s = 0,
      align: a = "center",
      alignOffset: i = 0,
      arrowPadding: c = 0,
      avoidCollisions: l = !0,
      collisionBoundary: u = [],
      collisionPadding: d = 0,
      sticky: h = Wp.Partial,
      hideWhenDetached: p = !1,
      updatePositionStrategy: b = Fp.Optimized,
      onPlaced: x,
      ...y
    } = t, w = $g(Wg, r), [g, v] = m.useState(null), C = xe(n, v), [S, _] = m.useState(null), P = Ta(S), M = (P == null ? void 0 : P.width) ?? 0, O = (P == null ? void 0 : P.height) ?? 0, R = o + (a !== "center" ? "-" + a : ""), N = typeof d == "number" ? d : { top: 0, right: 0, bottom: 0, left: 0, ...d }, I = Array.isArray(u) ? u : [u], j = I.length > 0, V = {
      padding: N,
      boundary: I.filter(Fg),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: j
    }, { refs: L, floatingStyles: D, placement: G, isPositioned: z, middlewareData: B } = pk({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: R,
      whileElementsMounted: /* @__PURE__ */ tr((...Ye) => ok(...Ye, {
        animationFrame: b === Fp.Always
      }), "whileElementsMounted"),
      elements: {
        reference: w.anchor
      },
      middleware: [
        vk({ mainAxis: s + O, alignmentAxis: i }),
        l && gk({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...h === Wp.Partial ? { limiter: bk() } : {},
          ...V
        }),
        l && yk({ ...V }),
        xk({
          ...V,
          apply: /* @__PURE__ */ tr(({ elements: Ye, rects: Re, availableWidth: kt, availableHeight: vt }) => {
            const { width: xt, height: We } = Re.reference, rt = Ye.floating.style;
            rt.setProperty("--radix-popper-available-width", `${kt}px`), rt.setProperty("--radix-popper-available-height", `${vt}px`), rt.setProperty("--radix-popper-anchor-width", `${xt}px`), rt.setProperty("--radix-popper-anchor-height", `${We}px`);
          }, "apply")
        }),
        S && Ck({ element: S, padding: c }),
        Ik({ arrowWidth: M, arrowHeight: O }),
        p && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        wk(
          j ? { strategy: "referenceHidden", ...V } : {
            strategy: "referenceHidden",
            padding: V.padding,
            altBoundary: V.altBoundary
          }
        )
      ]
    }), T = w.setPlacementState;
    He(() => (T(G), () => {
      T(void 0);
    }), [G, T]);
    const [H, E] = Uc(G), W = At(x);
    He(() => {
      z && (W == null || W());
    }, [z, W]);
    const U = (q = B.arrow) == null ? void 0 : q.x, F = (X = B.arrow) == null ? void 0 : X.y, $ = ((be = B.arrow) == null ? void 0 : be.centerOffset) !== 0, [K, le] = m.useState();
    return He(() => {
      g && le(window.getComputedStyle(g).zIndex);
    }, [g]), /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: L.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...D,
          transform: z ? D.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: K,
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
          Ok,
          {
            scope: r,
            placedSide: H,
            placedAlign: E,
            onArrowChange: _,
            arrowX: U,
            arrowY: F,
            shouldHideArrow: $,
            children: /* @__PURE__ */ f.jsx(
              ue.div,
              {
                "data-side": H,
                "data-align": E,
                ...y,
                ref: C,
                style: {
                  ...y.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: z ? (ve = y.style) == null ? void 0 : ve.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
), Dk = "PopperArrow", Nk = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
}, Ak = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ tr(function(t, n) {
    const { __scopePopper: r, ...o } = t, s = Rk(Dk, r), a = Nk[s.placedSide];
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
            [a]: 0,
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
            kk,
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
function Fg(e) {
  return e !== null;
}
tr(Fg, "isNotNull");
var Ik = /* @__PURE__ */ tr((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var y, w, g;
    const { placement: n, rects: r, middlewareData: o } = t, a = ((y = o.arrow) == null ? void 0 : y.centerOffset) !== 0, i = a ? 0 : e.arrowWidth, c = a ? 0 : e.arrowHeight, [l, u] = Uc(n), d = { start: "0%", center: "50%", end: "100%" }[u], h = (((w = o.arrow) == null ? void 0 : w.x) ?? 0) + i / 2, p = (((g = o.arrow) == null ? void 0 : g.y) ?? 0) + c / 2;
    let b = "", x = "";
    return l === "bottom" ? (b = a ? d : `${h}px`, x = `${-c}px`) : l === "top" ? (b = a ? d : `${h}px`, x = `${r.floating.height + c}px`) : l === "right" ? (b = `${-c}px`, x = a ? d : `${p}px`) : l === "left" && (b = `${r.floating.width + c}px`, x = a ? d : `${p}px`), { data: { x: b, y: x } };
  }
}), "transformOrigin");
function Uc(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
tr(Uc, "getSideAndAlignFromPlacement");
var Tk = Object.defineProperty, uf = (e, t) => Tk(e, "name", { value: t, configurable: !0 }), Vl = !1;
function Lg() {
  const [e, t] = m.useState(Vl);
  return m.useEffect(() => {
    Vl || (Vl = !0, t(!0));
  }, []), e;
}
uf(Lg, "useIsHydrated");
var Vg = m[" useSyncExternalStore ".trim().toString()];
function zg() {
  return () => {
  };
}
uf(zg, "subscribe");
function Bg() {
  return Vg(
    zg,
    () => !0,
    () => !1
  );
}
uf(Bg, "useIsHydratedModern");
var jk = typeof Vg == "function" ? Bg : Lg, $k = Object.defineProperty, co = (e, t) => $k(e, "name", { value: t, configurable: !0 }), zl = "rovingFocusGroup.onEntryFocus", Wk = { bubbles: !1, cancelable: !0 }, Kc = "RovingFocusGroup", [Dd, Hg, Fk] = /* @__PURE__ */ Da(Kc), [Lk, ps] = /* @__PURE__ */ it(
  Kc,
  [Fk]
), Lp = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, Vk = {
  RTL: "rtl"
}, [zk, Bk] = Lk(Kc), ff = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ co(function(t, n) {
    return /* @__PURE__ */ f.jsx(Dd.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ f.jsx(Dd.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ f.jsx(Hk, { ...t, ref: n }) }) });
  }, "RovingFocusGroup")
), Hk = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ co(function(t, n) {
  const {
    __scopeRovingFocusGroup: r,
    orientation: o,
    loop: s = !1,
    dir: a,
    currentTabStopId: i,
    defaultCurrentTabStopId: c,
    onCurrentTabStopIdChange: l,
    onEntryFocus: u,
    preventScrollOnEntryFocus: d = !1,
    ...h
  } = t, p = m.useRef(null), b = xe(n, p), x = io(a), [y, w] = Nt({
    prop: i,
    defaultProp: c ?? null,
    onChange: l,
    caller: Kc
  }), [g, v] = m.useState(!1), C = At(u), S = Hg(r), _ = m.useRef(!1), [P, M] = m.useState(0);
  return m.useEffect(() => {
    const O = p.current;
    if (O)
      return O.addEventListener(zl, C), () => O.removeEventListener(zl, C);
  }, [C]), /* @__PURE__ */ f.jsx(
    zk,
    {
      scope: r,
      orientation: o,
      dir: x,
      loop: s,
      currentTabStopId: y,
      onItemFocus: m.useCallback(
        (O) => w(O),
        [w]
      ),
      onItemShiftTab: m.useCallback(() => v(!0), []),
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
          tabIndex: g || P === 0 ? -1 : 0,
          "data-orientation": o,
          ...h,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: J(t.onMouseDown, () => {
            _.current = !0;
          }),
          onFocus: J(t.onFocus, (O) => {
            const R = !_.current;
            if (O.target === O.currentTarget && R && !g) {
              const N = new CustomEvent(zl, Wk);
              if (O.currentTarget.dispatchEvent(N), !N.defaultPrevented) {
                const I = S().filter((G) => G.focusable), j = I.find((G) => G.active), V = I.find((G) => G.id === y), D = [j, V, ...I].filter(
                  Boolean
                ).map((G) => G.ref.current);
                pf(D, d);
              }
            }
            _.current = !1;
          }),
          onBlur: J(t.onBlur, () => v(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), Gk = "RovingFocusGroupItem", hf = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ co(function(t, n) {
    const {
      __scopeRovingFocusGroup: r,
      focusable: o = !0,
      active: s = !1,
      tabStopId: a,
      children: i,
      ...c
    } = t, l = Ke(), u = a || l, d = Bk(Gk, r), h = d.currentTabStopId === u, p = Hg(r), { onFocusableItemAdd: b, onFocusableItemRemove: x, currentTabStopId: y } = d, w = jk();
    return He(() => {
      if (!(!w || !o))
        return b(), () => x();
    }, [w, o, b, x]), m.useEffect(() => {
      if (!(w || !o))
        return b(), () => x();
    }, [w, o, b, x]), /* @__PURE__ */ f.jsx(
      Dd.ItemSlot,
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
            onMouseDown: J(t.onMouseDown, (g) => {
              o ? d.onItemFocus(u) : g.preventDefault();
            }),
            onFocus: J(t.onFocus, () => d.onItemFocus(u)),
            onKeyDown: J(t.onKeyDown, (g) => {
              if (g.key === "Tab" && g.shiftKey) {
                d.onItemShiftTab();
                return;
              }
              if (g.target !== g.currentTarget) return;
              const v = Yg(g, d.orientation, d.dir);
              if (v !== void 0) {
                if (g.metaKey || g.ctrlKey || g.altKey || g.shiftKey) return;
                g.preventDefault();
                let S = p().filter((_) => _.focusable).map((_) => _.ref.current);
                if (v === "last") S.reverse();
                else if (v === "prev" || v === "next") {
                  v === "prev" && S.reverse();
                  const _ = S.indexOf(g.currentTarget);
                  S = d.loop ? Ug(S, _ + 1) : S.slice(_ + 1);
                }
                setTimeout(() => pf(S));
              }
            }),
            children: typeof i == "function" ? i({ isCurrentTabStop: h, hasTabStop: y != null }) : i
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), Yk = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Gg(e, t) {
  return t !== Vk.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
co(Gg, "getDirectionAwareKey");
function Yg(e, t, n) {
  const r = Gg(e.key, n);
  if (!(t === Lp.Vertical && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === Lp.Horizontal && ["ArrowUp", "ArrowDown"].includes(r)))
    return Yk[r];
}
co(Yg, "getFocusIntent");
function pf(e, t = !1) {
  const n = document.activeElement;
  for (const r of e)
    if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
co(pf, "focusFirst");
function Ug(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
co(Ug, "wrapArray");
var Uk = Object.defineProperty, ze = (e, t) => Uk(e, "name", { value: t, configurable: !0 }), Kk = ["Enter", " "], qk = ["ArrowDown", "PageUp", "Home"], Kg = ["ArrowUp", "PageDown", "End"], Xk = [...qk, ...Kg], qc = "Menu", [Nd, Zk, Qk] = /* @__PURE__ */ Da(qc), [lo, qg] = /* @__PURE__ */ it(qc, [
  Qk,
  Ar,
  ps
]), mf = Ar(), Xg = ps(), [Jk, $a] = lo(qc), [eP, vf] = lo(qc), tP = /* @__PURE__ */ ze((e) => {
  const { __scopeMenu: t, open: n = !1, children: r, dir: o, onOpenChange: s, modal: a = !0 } = e, i = mf(t), [c, l] = m.useState(null), u = m.useRef(!1), d = At(s), h = io(o);
  return m.useEffect(() => {
    const p = /* @__PURE__ */ ze(() => {
      u.current = !0, document.addEventListener("pointerdown", b, { capture: !0, once: !0 }), document.addEventListener("pointermove", b, { capture: !0, once: !0 });
    }, "handleKeyDown"), b = /* @__PURE__ */ ze(() => u.current = !1, "handlePointer");
    return document.addEventListener("keydown", p, { capture: !0 }), () => {
      document.removeEventListener("keydown", p, { capture: !0 }), document.removeEventListener("pointerdown", b, { capture: !0 }), document.removeEventListener("pointermove", b, { capture: !0 });
    };
  }, []), m.useEffect(() => {
    if (!n)
      return;
    const p = /* @__PURE__ */ ze(() => d(!1), "handleBlur");
    return window.addEventListener("blur", p), () => window.removeEventListener("blur", p);
  }, [n, d]), /* @__PURE__ */ f.jsx(Gc, { ...i, children: /* @__PURE__ */ f.jsx(
    Jk,
    {
      scope: t,
      open: n,
      onOpenChange: d,
      content: c,
      onContentChange: l,
      children: /* @__PURE__ */ f.jsx(
        eP,
        {
          scope: t,
          onClose: m.useCallback(() => d(!1), [d]),
          isUsingKeyboardRef: u,
          dir: h,
          modal: a,
          children: r
        }
      )
    }
  ) });
}, "Menu"), nP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ze(function(t, n) {
    const { __scopeMenu: r, ...o } = t, s = mf(r);
    return /* @__PURE__ */ f.jsx(ja, { ...s, ...o, ref: n });
  }, "MenuAnchor")
), Zg = "MenuPortal", [rP, oP] = lo(Zg, {
  forceMount: void 0
}), sP = /* @__PURE__ */ ze((e) => {
  const { __scopeMenu: t, forceMount: n, children: r, container: o } = e, s = $a(Zg, t);
  return /* @__PURE__ */ f.jsx(rP, { scope: t, forceMount: n, children: /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: r }) }) });
}, "MenuPortal"), kr = "MenuContent", [aP, Qg] = lo(kr), iP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ze(function(t, n) {
    const r = oP(kr, t.__scopeMenu), { forceMount: o = r.forceMount, ...s } = t, a = $a(kr, t.__scopeMenu), i = vf(kr, t.__scopeMenu);
    return /* @__PURE__ */ f.jsx(Nd.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ f.jsx(Gt, { present: o || a.open, children: /* @__PURE__ */ f.jsx(Nd.Slot, { scope: t.__scopeMenu, children: i.modal ? /* @__PURE__ */ f.jsx(cP, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(lP, { ...s, ref: n }) }) }) });
  }, "MenuContent")
), cP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(t, n) {
    const r = $a(kr, t.__scopeMenu), o = m.useRef(null), s = xe(n, o);
    return m.useEffect(() => {
      const a = o.current;
      if (a) return Ic(a);
    }, []), /* @__PURE__ */ f.jsx(
      Jg,
      {
        ...t,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        disableOutsideScroll: !0,
        onFocusOutside: J(
          t.onFocusOutside,
          (a) => a.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => r.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), lP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ ze(function(t, n) {
  const r = $a(kr, t.__scopeMenu);
  return /* @__PURE__ */ f.jsx(
    Jg,
    {
      ...t,
      ref: n,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => r.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), dP = /* @__PURE__ */ Cn("MenuContent.ScrollLock"), Jg = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(t, n) {
    const {
      __scopeMenu: r,
      loop: o = !1,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: i,
      disableOutsidePointerEvents: c,
      onEntryFocus: l,
      onEscapeKeyDown: u,
      onPointerDownOutside: d,
      onFocusOutside: h,
      onInteractOutside: p,
      onDismiss: b,
      disableOutsideScroll: x,
      ...y
    } = t, w = $a(kr, r), g = vf(kr, r), v = mf(r), C = Xg(r), S = Zk(r), [_, P] = m.useState(null), M = m.useRef(null), [O, R] = m.useState(null);
    Nc(O);
    const { nodes: N, registry: I } = Dc(), j = !!(s || x), V = xe(
      n,
      M,
      w.onContentChange,
      R
    ), L = m.useRef(0), D = m.useRef(""), G = m.useRef(0), z = m.useRef(null), B = m.useRef("right"), T = m.useRef(0), H = m.useMemo(
      () => x ? [M, ...N.map(($) => ({ current: $ }))] : [],
      [M, N, x]
    ), E = x ? Ia : m.Fragment, W = x ? {
      as: dP,
      allowPinchZoom: !0,
      shards: H
    } : void 0, U = /* @__PURE__ */ ze(($) => {
      var ve, Ye;
      const K = D.current + $, le = S().filter((Re) => !Re.disabled), q = document.activeElement, X = (ve = le.find((Re) => Re.ref.current === q)) == null ? void 0 : ve.textValue, be = le.map((Re) => Re.textValue), ye = ob(be, K, X), ne = (Ye = le.find((Re) => Re.textValue === ye)) == null ? void 0 : Ye.ref.current;
      function de(Re) {
        D.current = Re, window.clearTimeout(L.current), Re !== "" && (L.current = window.setTimeout(() => de(""), 1e3));
      }
      ze(de, "updateSearch"), de(K), ne && setTimeout(() => ne.focus());
    }, "handleTypeaheadSearch");
    m.useEffect(() => () => window.clearTimeout(L.current), []), us();
    const F = m.useCallback(($) => {
      var le, q;
      return B.current === ((le = z.current) == null ? void 0 : le.side) && ab($, (q = z.current) == null ? void 0 : q.area);
    }, []);
    return /* @__PURE__ */ f.jsx(
      aP,
      {
        scope: r,
        searchRef: D,
        onItemEnter: m.useCallback(
          ($) => {
            F($) && $.preventDefault();
          },
          [F]
        ),
        onItemLeave: m.useCallback(
          ($) => {
            var K;
            F($) || ((K = M.current) == null || K.focus(), P(null));
          },
          [F]
        ),
        onTriggerLeave: m.useCallback(
          ($) => {
            F($) && $.preventDefault();
          },
          [F]
        ),
        pointerGraceTimerRef: G,
        onPointerGraceIntentChange: m.useCallback(($) => {
          z.current = $;
        }, []),
        children: /* @__PURE__ */ f.jsx(Rc, { registry: j ? I : null, children: /* @__PURE__ */ f.jsx(E, { ...W, children: /* @__PURE__ */ f.jsx(
          Oc,
          {
            asChild: !0,
            trapped: s,
            branches: N,
            onMountAutoFocus: J(a, ($) => {
              var K;
              $.preventDefault(), (K = M.current) == null || K.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: i,
            children: /* @__PURE__ */ f.jsx(
              ls,
              {
                asChild: !0,
                disableOutsidePointerEvents: c,
                onEscapeKeyDown: u,
                onPointerDownOutside: d,
                onFocusOutside: h,
                onInteractOutside: p,
                onDismiss: b,
                children: /* @__PURE__ */ f.jsx(
                  ff,
                  {
                    asChild: !0,
                    ...C,
                    dir: g.dir,
                    orientation: "vertical",
                    loop: o,
                    currentTabStopId: _,
                    onCurrentTabStopIdChange: P,
                    onEntryFocus: J(l, ($) => {
                      g.isUsingKeyboardRef.current || $.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ f.jsx(
                      Yc,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": eb(w.open),
                        "data-radix-menu-content": "",
                        dir: g.dir,
                        ...v,
                        ...y,
                        ref: V,
                        style: { outline: "none", ...y.style },
                        onKeyDown: J(y.onKeyDown, ($) => {
                          const le = $.target.closest("[data-radix-menu-content]") === $.currentTarget, q = $.ctrlKey || $.altKey || $.metaKey, X = $.key.length === 1;
                          le && ($.key === "Tab" && $.preventDefault(), !q && X && U($.key));
                          const be = M.current;
                          if ($.target !== be || !Xk.includes($.key)) return;
                          $.preventDefault();
                          const ne = S().filter((de) => !de.disabled).map((de) => de.ref.current);
                          Kg.includes($.key) && ne.reverse(), nb(ne);
                        }),
                        onBlur: J(t.onBlur, ($) => {
                          $.currentTarget.contains($.target) || (window.clearTimeout(L.current), D.current = "");
                        }),
                        onPointerMove: J(
                          t.onPointerMove,
                          rc(($) => {
                            const K = $.target, le = T.current !== $.clientX;
                            if ($.currentTarget.contains(K) && le) {
                              const q = $.clientX > T.current ? "right" : "left";
                              B.current = q, T.current = $.clientX;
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
), uP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ze(function(t, n) {
    const { __scopeMenu: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n });
  }, "MenuLabel")
), Ad = "MenuItem", Vp = "menu.itemSelect", fP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(t, n) {
    const { disabled: r = !1, onSelect: o, ...s } = t, a = m.useRef(null), i = vf(Ad, t.__scopeMenu), c = Qg(Ad, t.__scopeMenu), l = xe(n, a), u = m.useRef(!1), d = /* @__PURE__ */ ze(() => {
      const h = a.current;
      if (!r && h) {
        const p = new CustomEvent(Vp, { bubbles: !0, cancelable: !0 });
        h.addEventListener(Vp, (b) => o == null ? void 0 : o(b), { once: !0 }), kc(h, p), p.defaultPrevented ? u.current = !1 : i.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ f.jsx(
      hP,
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
          r || h.target !== h.currentTarget || c.searchRef.current !== "" && h.key === " " || Kk.includes(h.key) && (h.currentTarget.click(), h.preventDefault());
        })
      }
    );
  }, "MenuItem")
), hP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ze(function(t, n) {
    const { __scopeMenu: r, disabled: o = !1, textValue: s, ...a } = t, i = Qg(Ad, r), c = Xg(r), l = m.useRef(null), u = xe(n, l), [d, h] = m.useState(!1), [p, b] = m.useState("");
    return m.useEffect(() => {
      const x = l.current;
      x && b((x.textContent ?? "").trim());
    }, [a.children]), /* @__PURE__ */ f.jsx(
      Nd.ItemSlot,
      {
        scope: r,
        disabled: o,
        textValue: s ?? p,
        children: /* @__PURE__ */ f.jsx(hf, { asChild: !0, ...c, focusable: !o, children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            role: "menuitem",
            "data-highlighted": d ? "" : void 0,
            "aria-disabled": o || void 0,
            "data-disabled": o ? "" : void 0,
            ...a,
            ref: u,
            onPointerMove: J(
              t.onPointerMove,
              rc((x) => {
                o ? i.onItemLeave(x) : (i.onItemEnter(x), x.defaultPrevented || x.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: J(
              t.onPointerLeave,
              rc((x) => i.onItemLeave(x))
            ),
            onFocus: J(t.onFocus, () => h(!0)),
            onBlur: J(t.onBlur, () => h(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), pP = "MenuRadioGroup", [S7, _7] = lo(
  pP,
  { value: void 0, onValueChange: /* @__PURE__ */ ze(() => {
  }, "onValueChange") }
), mP = "MenuItemIndicator", [k7, P7] = lo(
  mP,
  { checked: !1 }
), vP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ze(function(t, n) {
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
), gP = "MenuSub", [E7, M7] = lo(gP);
function eb(e) {
  return e ? "open" : "closed";
}
ze(eb, "getOpenState");
function tb(e) {
  return e === "indeterminate";
}
ze(tb, "isIndeterminate");
function bP(e) {
  return tb(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
ze(bP, "getCheckedState");
function nb(e) {
  const t = document.activeElement;
  for (const n of e)
    if (n === t || (n.focus(), document.activeElement !== t)) return;
}
ze(nb, "focusFirst");
function rb(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
ze(rb, "wrapArray");
function ob(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((l) => l === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let a = rb(e, Math.max(s, 0));
  o.length === 1 && (a = a.filter((l) => l !== n));
  const c = a.find(
    (l) => l.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
ze(ob, "getNextMatch");
function sb(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let s = 0, a = t.length - 1; s < t.length; a = s++) {
    const i = t[s], c = t[a], l = i.x, u = i.y, d = c.x, h = c.y;
    u > r != h > r && n < (d - l) * (r - u) / (h - u) + l && (o = !o);
  }
  return o;
}
ze(sb, "isPointInPolygon");
function ab(e, t) {
  if (!t) return !1;
  const n = { x: e.clientX, y: e.clientY };
  return sb(n, t);
}
ze(ab, "isPointerInGraceArea");
function rc(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
ze(rc, "whenMouse");
var yP = Object.defineProperty, uo = (e, t) => yP(e, "name", { value: t, configurable: !0 }), gf = "DropdownMenu", [xP, O7] = /* @__PURE__ */ it(
  gf,
  [qg]
), fo = qg(), [wP, ib] = xP(gf), CP = /* @__PURE__ */ uo((e) => {
  const {
    __scopeDropdownMenu: t,
    children: n,
    dir: r,
    open: o,
    defaultOpen: s,
    onOpenChange: a,
    modal: i = !0
  } = e, c = fo(t), l = m.useRef(null), [u, d] = Nt({
    prop: o,
    defaultProp: s ?? !1,
    onChange: a,
    caller: gf
  });
  return /* @__PURE__ */ f.jsx(
    wP,
    {
      scope: t,
      triggerId: Ke(),
      triggerRef: l,
      contentId: Ke(),
      open: u,
      onOpenChange: d,
      onOpenToggle: m.useCallback(() => d((h) => !h), [d]),
      modal: i,
      children: /* @__PURE__ */ f.jsx(tP, { ...c, open: u, onOpenChange: d, dir: r, modal: i, children: n })
    }
  );
}, "DropdownMenu"), SP = "DropdownMenuTrigger", _P = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ uo(function(t, n) {
    const { __scopeDropdownMenu: r, disabled: o = !1, ...s } = t, a = ib(SP, r), i = fo(r), c = xe(n, a.triggerRef);
    return /* @__PURE__ */ f.jsx(nP, { asChild: !0, ...i, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        id: a.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": a.open ? "open" : "closed",
        "data-disabled": o ? "" : void 0,
        disabled: o,
        ...s,
        ref: c,
        onPointerDown: J(t.onPointerDown, (l) => {
          !o && l.button === 0 && l.ctrlKey === !1 && (a.onOpenToggle(), a.open || l.preventDefault());
        }),
        onKeyDown: J(t.onKeyDown, (l) => {
          o || (["Enter", " "].includes(l.key) && a.onOpenToggle(), l.key === "ArrowDown" && a.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(l.key) && l.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), kP = /* @__PURE__ */ uo((e) => {
  const { __scopeDropdownMenu: t, ...n } = e, r = fo(t);
  return /* @__PURE__ */ f.jsx(sP, { ...r, ...n });
}, "DropdownMenuPortal"), PP = "DropdownMenuContent", EP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ uo(function(t, n) {
    const { __scopeDropdownMenu: r, ...o } = t, s = ib(PP, r), a = fo(r), i = m.useRef(!1);
    return /* @__PURE__ */ f.jsx(
      iP,
      {
        id: s.contentId,
        "aria-labelledby": s.triggerId,
        ...a,
        ...o,
        ref: n,
        onCloseAutoFocus: J(t.onCloseAutoFocus, (c) => {
          var l;
          i.current || (l = s.triggerRef.current) == null || l.focus(), i.current = !1, c.preventDefault();
        }),
        onInteractOutside: J(t.onInteractOutside, (c) => {
          const l = c.detail.originalEvent, u = l.button === 0 && l.ctrlKey === !0, d = l.button === 2 || u;
          (!s.modal || d) && (i.current = !0);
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
), MP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ uo(function(t, n) {
    const { __scopeDropdownMenu: r, ...o } = t, s = fo(r);
    return /* @__PURE__ */ f.jsx(uP, { ...s, ...o, ref: n });
  }, "DropdownMenuLabel")
), zp = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ uo(function(t, n) {
    const { __scopeDropdownMenu: r, ...o } = t, s = fo(r);
    return /* @__PURE__ */ f.jsx(fP, { ...s, ...o, ref: n });
  }, "DropdownMenuItem")
), OP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ uo(function(t, n) {
  const { __scopeDropdownMenu: r, ...o } = t, s = fo(r);
  return /* @__PURE__ */ f.jsx(vP, { ...s, ...o, ref: n });
}, "DropdownMenuSeparator")), RP = Object.defineProperty, DP = (e, t) => RP(e, "name", { value: t, configurable: !0 });
function Id(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
DP(Id, "clamp");
var NP = Object.defineProperty, Bn = (e, t) => NP(e, "name", { value: t, configurable: !0 }), bf = "Popover", [cb, R7] = /* @__PURE__ */ it(bf, [
  Ar
]), Xc = Ar(), [AP, ho] = cb(bf), lb = /* @__PURE__ */ Bn((e) => {
  const {
    __scopePopover: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    modal: a = !1
  } = e, i = Xc(t), c = m.useRef(null), [l, u] = m.useState(!1), [d, h] = m.useState(0), [p, b] = m.useState(0), [x, y] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: s,
    caller: bf
  });
  return /* @__PURE__ */ f.jsx(Gc, { ...i, children: /* @__PURE__ */ f.jsx(
    AP,
    {
      scope: t,
      contentId: Ke(),
      titleId: Ke(),
      descriptionId: Ke(),
      titlePresent: d > 0,
      descriptionPresent: p > 0,
      setTitleCount: h,
      setDescriptionCount: b,
      triggerRef: c,
      open: x,
      onOpenChange: y,
      onOpenToggle: m.useCallback(() => y((w) => !w), [y]),
      hasCustomAnchor: l,
      onCustomAnchorAdd: m.useCallback(() => u(!0), []),
      onCustomAnchorRemove: m.useCallback(() => u(!1), []),
      modal: a,
      children: n
    }
  ) });
}, "Popover"), IP = "PopoverAnchor", TP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Bn(function(t, n) {
    const { __scopePopover: r, ...o } = t, s = ho(IP, r), a = Xc(r), { onCustomAnchorAdd: i, onCustomAnchorRemove: c } = s;
    return m.useEffect(() => (i(), () => c()), [i, c]), /* @__PURE__ */ f.jsx(ja, { ...a, ...o, ref: n });
  }, "PopoverAnchor")
), jP = "PopoverTrigger", db = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Bn(function(t, n) {
    const { __scopePopover: r, ...o } = t, s = ho(jP, r), a = Xc(r), i = xe(n, s.triggerRef), c = /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.open ? s.contentId : void 0,
        "data-state": xf(s.open),
        ...o,
        ref: i,
        onClick: J(t.onClick, s.onOpenToggle)
      }
    );
    return s.hasCustomAnchor ? c : /* @__PURE__ */ f.jsx(ja, { asChild: !0, ...a, children: c });
  }, "PopoverTrigger")
), ub = "PopoverPortal", [$P, WP] = cb(ub, {
  forceMount: void 0
}), fb = /* @__PURE__ */ Bn((e) => {
  const { __scopePopover: t, forceMount: n, children: r, container: o } = e, s = ho(ub, t);
  return /* @__PURE__ */ f.jsx($P, { scope: t, forceMount: n, children: /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: r }) }) });
}, "PopoverPortal"), pa = "PopoverContent", yf = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const r = WP(pa, t.__scopePopover), { forceMount: o = r.forceMount, ...s } = t, a = ho(pa, t.__scopePopover);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || a.open, children: a.modal ? /* @__PURE__ */ f.jsx(LP, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(VP, { ...s, ref: n }) });
  }, "PopoverContent")
), FP = /* @__PURE__ */ Cn("PopoverContent.RemoveScroll"), LP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const r = ho(pa, t.__scopePopover), o = m.useRef(null), s = xe(n, o), a = m.useRef(!1), { nodes: i, registry: c } = Dc();
    return m.useEffect(() => {
      const l = o.current;
      if (l) return Ic(l);
    }, []), /* @__PURE__ */ f.jsx(
      Ia,
      {
        as: FP,
        allowPinchZoom: !0,
        shards: m.useMemo(
          () => [o, ...i.map((l) => ({ current: l }))],
          [o, i]
        ),
        children: /* @__PURE__ */ f.jsx(
          hb,
          {
            ...t,
            ref: s,
            branchNodes: i,
            branchRegistry: c,
            trapFocus: r.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: J(t.onCloseAutoFocus, (l) => {
              var u;
              l.preventDefault(), a.current || (u = r.triggerRef.current) == null || u.focus();
            }),
            onPointerDownOutside: J(
              t.onPointerDownOutside,
              (l) => {
                const u = l.detail.originalEvent, d = u.button === 0 && u.ctrlKey === !0, h = u.button === 2 || d;
                a.current = h;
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
), VP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const r = ho(pa, t.__scopePopover), o = m.useRef(!1), s = m.useRef(!1);
    return /* @__PURE__ */ f.jsx(
      hb,
      {
        ...t,
        ref: n,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (a) => {
          var i, c;
          (i = t.onCloseAutoFocus) == null || i.call(t, a), a.defaultPrevented || (o.current || (c = r.triggerRef.current) == null || c.focus(), a.preventDefault()), o.current = !1, s.current = !1;
        },
        onInteractOutside: (a) => {
          var l, u;
          (l = t.onInteractOutside) == null || l.call(t, a), a.defaultPrevented || (o.current = !0, a.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const i = a.target;
          ((u = r.triggerRef.current) == null ? void 0 : u.contains(i)) && a.preventDefault(), a.detail.originalEvent.type === "focusin" && s.current && a.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), hb = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bn(function(t, n) {
    const {
      __scopePopover: r,
      trapFocus: o,
      onOpenAutoFocus: s,
      onCloseAutoFocus: a,
      disableOutsidePointerEvents: i,
      onEscapeKeyDown: c,
      onPointerDownOutside: l,
      onFocusOutside: u,
      onInteractOutside: d,
      "aria-describedby": h,
      branchNodes: p,
      branchRegistry: b,
      ...x
    } = t, y = ho(pa, r), w = Xc(r), [g, v] = m.useState(null), C = xe(n, v);
    return Nc(g), us(), /* @__PURE__ */ f.jsx(Rc, { registry: b, children: /* @__PURE__ */ f.jsx(
      Oc,
      {
        asChild: !0,
        loop: !0,
        trapped: o,
        branches: p,
        onMountAutoFocus: s,
        onUnmountAutoFocus: a,
        children: /* @__PURE__ */ f.jsx(
          ls,
          {
            asChild: !0,
            disableOutsidePointerEvents: i,
            onInteractOutside: d,
            onEscapeKeyDown: c,
            onPointerDownOutside: l,
            onFocusOutside: u,
            onDismiss: () => y.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ f.jsx(
              Yc,
              {
                "data-state": xf(y.open),
                role: "dialog",
                id: y.contentId,
                "aria-labelledby": y.titlePresent ? y.titleId : void 0,
                "aria-describedby": y.descriptionPresent ? pb(h, y.descriptionId) : h,
                ...w,
                ...x,
                ref: C,
                style: {
                  ...x.style,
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
function xf(e) {
  return e ? "open" : "closed";
}
Bn(xf, "getState");
function pb(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Bn(pb, "concatAriaDescribedby");
var zP = Object.defineProperty, lr = (e, t) => zP(e, "name", { value: t, configurable: !0 }), mb = "Progress", wf = 100, [BP, D7] = /* @__PURE__ */ it(mb), [HP, GP] = BP(mb), YP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ lr(function(t, n) {
    const {
      __scopeProgress: r,
      value: o = null,
      max: s,
      getValueLabel: a = vb,
      ...i
    } = t;
    (s || s === 0) && !Td(s) && console.error(gb(`${s}`, "Progress"));
    const c = Td(s) ? s : wf;
    o !== null && !jd(o, c) && console.error(bb(`${o}`, "Progress"));
    const l = jd(o, c) ? o : null, u = ma(l) ? a(l, c) : void 0;
    return /* @__PURE__ */ f.jsx(HP, { scope: r, value: l, max: c, children: /* @__PURE__ */ f.jsx(
      ue.div,
      {
        "aria-valuemax": c,
        "aria-valuemin": 0,
        "aria-valuenow": ma(l) ? l : void 0,
        "aria-valuetext": u,
        role: "progressbar",
        "data-state": Cf(l, c),
        "data-value": l ?? void 0,
        "data-max": c,
        ...i,
        ref: n
      }
    ) });
  }, "Progress")
), UP = "ProgressIndicator", KP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ lr(function(t, n) {
    const { __scopeProgress: r, ...o } = t, s = GP(UP, r);
    return /* @__PURE__ */ f.jsx(
      ue.div,
      {
        "data-state": Cf(s.value, s.max),
        "data-value": s.value ?? void 0,
        "data-max": s.max,
        ...o,
        ref: n
      }
    );
  }, "ProgressIndicator")
);
function vb(e, t) {
  return `${Math.round(e / t * 100)}%`;
}
lr(vb, "defaultGetValueLabel");
function Cf(e, t) {
  return e == null ? "indeterminate" : e === t ? "complete" : "loading";
}
lr(Cf, "getProgressState");
function ma(e) {
  return typeof e == "number";
}
lr(ma, "isNumber");
function Td(e) {
  return ma(e) && !isNaN(e) && e > 0;
}
lr(Td, "isValidMaxNumber");
function jd(e, t) {
  return ma(e) && !isNaN(e) && e <= t && e >= 0;
}
lr(jd, "isValidValueNumber");
function gb(e, t) {
  return `Invalid prop \`max\` of value \`${e}\` supplied to \`${t}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${wf}\`.`;
}
lr(gb, "getInvalidMaxError");
function bb(e, t) {
  return `Invalid prop \`value\` of value \`${e}\` supplied to \`${t}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${wf} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
lr(bb, "getInvalidValueError");
var qP = Object.defineProperty, Dt = (e, t) => qP(e, "name", { value: t, configurable: !0 }), yb = "Radio", [XP, xb] = /* @__PURE__ */ it(yb), [ZP, Zc] = XP(yb);
function wb(e) {
  const {
    __scopeRadio: t,
    checked: n = !1,
    children: r,
    disabled: o,
    form: s,
    name: a,
    onCheck: i,
    required: c,
    value: l = "on",
    // @ts-expect-error
    internal_do_not_use_render: u
  } = e, [d, h] = m.useState(null), [p, b] = m.useState(null), [x, y] = m.useState(null), w = d ? !!s || !!d.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), g = {
    checked: n,
    disabled: o,
    required: c,
    name: a,
    form: s,
    value: l,
    control: d,
    setControl: h,
    userClick: x,
    onUserClick: y,
    isFormControl: w,
    bubbleInput: p,
    setBubbleInput: b,
    onCheck: /* @__PURE__ */ Dt(() => i == null ? void 0 : i(), "onCheck")
  };
  return /* @__PURE__ */ f.jsx(ZP, { scope: t, ...g, children: Cb(u) ? u(g) : r });
}
Dt(wb, "RadioProvider");
var QP = "RadioTrigger", JP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function({ __scopeRadio: t, onClick: n, ...r }, o) {
    const {
      checked: s,
      disabled: a,
      value: i,
      setControl: c,
      onCheck: l,
      onUserClick: u,
      isFormControl: d,
      bubbleInput: h
    } = Zc(QP, t), p = xe(o, c);
    return /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "radio",
        "aria-checked": s,
        "data-state": Sf(s),
        "data-disabled": a ? "" : void 0,
        disabled: a,
        value: i,
        ...r,
        ref: p,
        onClick: J(n, (b) => {
          const x = b.isPropagationStopped();
          s || (u({ hasConsumerStoppedPropagation: x }), l()), h && d && (x || b.stopPropagation());
        })
      }
    );
  }, "RadioTrigger")
), eE = "RadioIndicator", tE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function(t, n) {
    const { __scopeRadio: r, forceMount: o, ...s } = t, a = Zc(eE, r);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || a.checked, children: /* @__PURE__ */ f.jsx(
      ue.span,
      {
        "data-state": Sf(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: n
      }
    ) });
  }, "RadioIndicator")
), nE = "RadioBubbleInput", rE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function({ __scopeRadio: t, onClick: n, ...r }, o) {
    const {
      control: s,
      checked: a,
      required: i,
      disabled: c,
      name: l,
      value: u,
      form: d,
      bubbleInput: h,
      setBubbleInput: p,
      userClick: b
    } = Zc(nE, t), x = xe(o, p), y = Ta(s), w = m.useRef(!1), g = m.useRef(a), v = m.useRef(b), C = m.useRef(null);
    m.useEffect(() => {
      const _ = h;
      if (!_) return;
      const P = window.HTMLInputElement.prototype, O = Object.getOwnPropertyDescriptor(
        P,
        "checked"
      ).set;
      if (!O) return;
      const R = g.current !== a;
      g.current = a;
      const N = b !== null && b !== v.current;
      if (v.current = b, N)
        C.current = R ? null : b, R && O.call(_, a), _.dispatchEvent(
          new Event("click", { bubbles: !b.hasConsumerStoppedPropagation })
        );
      else if (R) {
        const I = C.current;
        C.current = null;
        const j = a && I !== null;
        w.current = !0, O.call(_, a), _.dispatchEvent(
          new Event("click", {
            bubbles: !(j && I.hasConsumerStoppedPropagation)
          })
        ), w.current = !1;
      }
    }, [h, a, b]);
    const S = m.useRef(a);
    return /* @__PURE__ */ f.jsx(
      ue.input,
      {
        type: "radio",
        "aria-hidden": !0,
        defaultChecked: S.current,
        required: i,
        disabled: c,
        name: l,
        value: u,
        form: d,
        ...r,
        tabIndex: -1,
        ref: x,
        onClick: J(n, (_) => {
          w.current && _.stopPropagation();
        }),
        style: {
          ...r.style,
          ...y,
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
function Cb(e) {
  return typeof e == "function";
}
Dt(Cb, "isFunction");
function Sf(e) {
  return e ? "checked" : "unchecked";
}
Dt(Sf, "getState");
var oE = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], _f = "RadioGroup", [sE, N7] = /* @__PURE__ */ it(_f, [
  ps,
  xb
]), Sb = ps(), Qc = xb(), [aE, iE] = sE(_f), cE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function(t, n) {
    const {
      __scopeRadioGroup: r,
      name: o,
      form: s,
      defaultValue: a,
      value: i,
      required: c = !1,
      disabled: l = !1,
      orientation: u,
      dir: d,
      loop: h = !0,
      onValueChange: p,
      ...b
    } = t, x = Sb(r), y = io(d), [w, g] = Nt({
      prop: i,
      defaultProp: a ?? null,
      onChange: p,
      caller: _f
    }), [v, C] = m.useState(null), S = xe(n, C), _ = m.useRef(w);
    return m.useEffect(() => {
      const P = s ? v == null ? void 0 : v.ownerDocument.getElementById(s) : v == null ? void 0 : v.closest("form");
      if (P instanceof HTMLFormElement) {
        const M = /* @__PURE__ */ Dt(() => g(_.current), "reset");
        return P.addEventListener("reset", M), () => P.removeEventListener("reset", M);
      }
    }, [v, s, g]), /* @__PURE__ */ f.jsx(
      aE,
      {
        scope: r,
        name: o,
        form: s,
        required: c,
        disabled: l,
        value: w,
        onValueChange: g,
        children: /* @__PURE__ */ f.jsx(
          ff,
          {
            asChild: !0,
            ...x,
            orientation: u,
            dir: y,
            loop: h,
            children: /* @__PURE__ */ f.jsx(
              ue.div,
              {
                role: "radiogroup",
                "aria-required": c,
                "aria-orientation": u,
                "data-disabled": l ? "" : void 0,
                dir: y,
                ...b,
                ref: S
              }
            )
          }
        )
      }
    );
  }, "RadioGroup")
), lE = "RadioGroupItemProvider", dE = "RadioGroupItemTrigger";
function _b(e) {
  const {
    __scopeRadioGroup: t,
    value: n,
    disabled: r,
    children: o,
    // @ts-expect-error
    internal_do_not_use_render: s
  } = e, a = iE(lE, t), i = Qc(t), c = a.disabled || r;
  return /* @__PURE__ */ f.jsx(
    wb,
    {
      ...i,
      checked: a.value === n,
      disabled: c,
      required: a.required,
      name: a.name,
      form: a.form,
      value: n,
      onCheck: () => a.onValueChange(n),
      internal_do_not_use_render: s,
      children: o
    }
  );
}
Dt(_b, "RadioGroupItemProvider");
var uE = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Dt(function(t, n) {
  const { __scopeRadioGroup: r, ...o } = t, s = Sb(r), a = Qc(r), { checked: i, disabled: c } = Zc(dE, a.__scopeRadio), l = m.useRef(null), u = xe(n, l), d = m.useRef(!1);
  return m.useEffect(() => {
    const h = /* @__PURE__ */ Dt((b) => {
      oE.includes(b.key) && (d.current = !0);
    }, "handleKeyDown"), p = /* @__PURE__ */ Dt(() => d.current = !1, "handleKeyUp");
    return document.addEventListener("keydown", h), document.addEventListener("keyup", p), () => {
      document.removeEventListener("keydown", h), document.removeEventListener("keyup", p);
    };
  }, []), /* @__PURE__ */ f.jsx(
    hf,
    {
      asChild: !0,
      ...s,
      focusable: !c,
      active: i,
      children: /* @__PURE__ */ f.jsx(
        JP,
        {
          ...a,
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
}, "RadioGroupItemTrigger")), fE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Dt(function(t, n) {
    const { __scopeRadioGroup: r, value: o, disabled: s, ...a } = t;
    return /* @__PURE__ */ f.jsx(
      _b,
      {
        __scopeRadioGroup: r,
        value: o,
        disabled: s,
        internal_do_not_use_render: ({ isFormControl: i }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            uE,
            {
              ...a,
              ref: n,
              __scopeRadioGroup: r
            }
          ),
          i && /* @__PURE__ */ f.jsx(
            hE,
            {
              __scopeRadioGroup: r
            }
          )
        ] })
      }
    );
  }, "RadioGroupItem")
), hE = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Dt(function(t, n) {
  const { __scopeRadioGroup: r, ...o } = t, s = Qc(r);
  return /* @__PURE__ */ f.jsx(rE, { ...s, ...o, ref: n });
}, "RadioGroupItemBubbleInput")), pE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Dt(function(t, n) {
    const { __scopeRadioGroup: r, ...o } = t, s = Qc(r);
    return /* @__PURE__ */ f.jsx(tE, { ...s, ...o, ref: n });
  }, "RadioGroupIndicator")
), mE = Object.defineProperty, Pe = (e, t) => mE(e, "name", { value: t, configurable: !0 }), $d = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, vE = {
  RTL: "rtl"
}, gE = [" ", "Enter", "ArrowUp", "ArrowDown"], bE = [" ", "Enter"], Qo = "Select", [Jc, el, yE] = /* @__PURE__ */ Da(Qo), [po, A7] = /* @__PURE__ */ it(Qo, [
  yE,
  Ar
]), tl = Ar(), [xE, Ir] = po(Qo), [wE, CE] = po(Qo);
function kb(e) {
  const {
    __scopeSelect: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    value: a,
    defaultValue: i,
    onValueChange: c,
    dir: l,
    name: u,
    autoComplete: d,
    disabled: h,
    required: p,
    form: b,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: x
  } = e, y = tl(t), [w, g] = m.useState(null), [v, C] = m.useState(null), [S, _] = m.useState(!1), P = io(l), [M, O] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: s,
    caller: Qo
  }), [R, N] = Nt({
    prop: a,
    defaultProp: i,
    onChange: c,
    caller: Qo
  }), I = m.useRef(null), j = m.useRef(!1), [V, L] = m.useState(null), D = /* @__PURE__ */ Pe(($) => {
    L({
      value: $,
      hasConsumerStoppedPropagation: j.current
    }), N($);
  }, "handleUserSelect"), G = m.useRef(R);
  m.useEffect(() => {
    const $ = b ? w == null ? void 0 : w.ownerDocument.getElementById(b) : w == null ? void 0 : w.form;
    if ($ instanceof HTMLFormElement) {
      const K = /* @__PURE__ */ Pe(() => N(G.current), "reset");
      return $.addEventListener("reset", K), () => $.removeEventListener("reset", K);
    }
  }, [b, w, N]);
  const z = w ? !!b || !!w.closest("form") : !0, [B, T] = m.useState(/* @__PURE__ */ new Set()), H = Ke(), E = Array.from(B).map(($) => $.props.value).join(";"), W = m.useCallback(($) => {
    T((K) => new Set(K).add($));
  }, []), U = m.useCallback(($) => {
    T((K) => {
      const le = new Set(K);
      return le.delete($), le;
    });
  }, []), F = {
    required: p,
    trigger: w,
    onTriggerChange: g,
    valueNode: v,
    onValueNodeChange: C,
    valueNodeHasChildren: S,
    onValueNodeHasChildrenChange: _,
    contentId: H,
    value: R,
    onValueChange: N,
    hasConsumerStoppedPropagationRef: j,
    userSelection: V,
    onUserSelect: D,
    open: M,
    onOpenChange: O,
    dir: P,
    triggerPointerDownPosRef: I,
    disabled: h,
    name: u,
    autoComplete: d,
    form: b,
    nativeOptions: B,
    nativeSelectKey: E,
    isFormControl: z
  };
  return /* @__PURE__ */ f.jsx(Gc, { ...y, children: /* @__PURE__ */ f.jsx(xE, { scope: t, ...F, children: /* @__PURE__ */ f.jsx(Jc.Provider, { scope: t, children: /* @__PURE__ */ f.jsx(
    wE,
    {
      scope: t,
      onNativeOptionAdd: W,
      onNativeOptionRemove: U,
      children: Ob(x) ? x(F) : n
    }
  ) }) }) });
}
Pe(kb, "SelectProvider");
var SE = /* @__PURE__ */ Pe((e) => {
  const { __scopeSelect: t, children: n, ...r } = e;
  return /* @__PURE__ */ f.jsx(
    kb,
    {
      __scopeSelect: t,
      ...r,
      internal_do_not_use_render: ({ isFormControl: o }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        n,
        o ? /* @__PURE__ */ f.jsx(
          rM,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), _E = "SelectTrigger", kE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, disabled: o = !1, ...s } = t, a = tl(r), i = Ir(_E, r), c = i.disabled || o, l = xe(n, i.onTriggerChange), u = el(r), d = m.useRef("touch"), [h, p, b] = Pf((y) => {
      const w = u().filter((C) => !C.disabled), g = w.find((C) => C.value === i.value), v = Ef(w, y, g);
      v !== void 0 && i.onUserSelect(v.value);
    }), x = /* @__PURE__ */ Pe((y) => {
      c || (i.onOpenChange(!0), b()), y && (i.triggerPointerDownPosRef.current = {
        x: Math.round(y.pageX),
        y: Math.round(y.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ f.jsx(ja, { asChild: !0, ...a, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": i.open ? i.contentId : void 0,
        "aria-expanded": i.open,
        "aria-required": i.required,
        "aria-autocomplete": "none",
        dir: i.dir,
        "data-state": i.open ? "open" : "closed",
        disabled: c,
        "data-disabled": c ? "" : void 0,
        "data-placeholder": Wa(i.value) ? "" : void 0,
        ...s,
        ref: l,
        onClick: J(s.onClick, (y) => {
          y.currentTarget.focus(), d.current !== "mouse" && x(y);
        }),
        onPointerDown: J(s.onPointerDown, (y) => {
          d.current = y.pointerType;
          const w = y.target;
          w.hasPointerCapture(y.pointerId) && w.releasePointerCapture(y.pointerId), y.button === 0 && y.ctrlKey === !1 && y.pointerType === "mouse" && (x(y), y.preventDefault());
        }),
        onKeyDown: J(s.onKeyDown, (y) => {
          const w = h.current !== "";
          !(y.ctrlKey || y.altKey || y.metaKey) && y.key.length === 1 && (i.hasConsumerStoppedPropagationRef.current = y.isPropagationStopped(), p(y.key)), !(w && y.key === " ") && gE.includes(y.key) && (x(), y.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), PE = "SelectValue", EE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, className: o, style: s, children: a, placeholder: i = "", ...c } = t, l = Ir(PE, r), { onValueNodeHasChildrenChange: u } = l, d = a !== void 0, h = xe(n, l.onValueNodeChange);
    He(() => {
      u(d);
    }, [u, d]);
    const p = Wa(l.value);
    return /* @__PURE__ */ f.jsx(
      ue.span,
      {
        ...c,
        asChild: p ? !1 : c.asChild,
        ref: h,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ f.jsx(m.Fragment, { children: p ? i : a }, p ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), ME = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, children: o, ...s } = t;
    return /* @__PURE__ */ f.jsx(ue.span, { "aria-hidden": !0, ...s, ref: n, children: o || "▼" });
  }, "SelectIcon")
), OE = "SelectPortal", [RE, DE] = po(OE, {
  forceMount: void 0
}), NE = /* @__PURE__ */ Pe((e) => {
  const { __scopeSelect: t, forceMount: n, ...r } = e;
  return /* @__PURE__ */ f.jsx(RE, { scope: e.__scopeSelect, forceMount: n, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, ...r }) });
}, "SelectPortal"), no = "SelectContent", AE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const r = DE(no, t.__scopeSelect), { forceMount: o = r.forceMount, ...s } = t, a = Ir(no, t.__scopeSelect), [i, c] = m.useState();
    return He(() => {
      c(new DocumentFragment());
    }, []), /* @__PURE__ */ f.jsx(Gt, { present: o || a.open, children: ({ present: l }) => l ? /* @__PURE__ */ f.jsx(jE, { ...s, ref: n }) : /* @__PURE__ */ f.jsx(IE, { ...s, fragment: i }) });
  }, "SelectContent")
), IE = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Pe(function(t, n) {
  const { __scopeSelect: r, children: o, fragment: s } = t;
  return s ? is.createPortal(
    /* @__PURE__ */ f.jsx(Pb, { scope: r, children: /* @__PURE__ */ f.jsx(Jc.Slot, { scope: r, children: /* @__PURE__ */ f.jsx("div", { ref: n, children: o }) }) }),
    s
  ) : null;
}, "SelectContentFragment")), gn = 10, [Pb, Tr] = po(no), TE = /* @__PURE__ */ Cn("SelectContent.RemoveScroll"), jE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r } = t, {
      position: o = $d.ItemAligned,
      onCloseAutoFocus: s,
      onEscapeKeyDown: a,
      onPointerDownOutside: i,
      //
      // PopperContent props
      side: c,
      sideOffset: l,
      align: u,
      alignOffset: d,
      arrowPadding: h,
      collisionBoundary: p,
      collisionPadding: b,
      sticky: x,
      hideWhenDetached: y,
      avoidCollisions: w,
      //
      ...g
    } = t, v = Ir(no, r), [C, S] = m.useState(null), [_, P] = m.useState(null), M = xe(n, S), [O, R] = m.useState(null), [N, I] = m.useState(
      null
    ), j = el(r), [V, L] = m.useState(!1), D = m.useRef(!1), G = m.useRef(!1), z = m.useRef(!1);
    m.useEffect(() => {
      if (C) return Ic(C);
    }, [C]), us();
    const B = m.useCallback(
      (X) => {
        const [be, ...ye] = j().map((ve) => ve.ref.current), [ne] = ye.slice(-1), de = document.activeElement;
        for (const ve of X)
          if (ve === de || (ve == null || ve.scrollIntoView({ block: "nearest" }), ve === be && _ && (_.scrollTop = 0), ve === ne && _ && (_.scrollTop = _.scrollHeight), ve == null || ve.focus(), document.activeElement !== de)) return;
      },
      [j, _]
    ), T = m.useCallback(
      () => B([O, C]),
      [B, O, C]
    );
    m.useEffect(() => {
      V && T();
    }, [V, T]);
    const { onOpenChange: H, triggerPointerDownPosRef: E } = v;
    m.useEffect(() => {
      if (C) {
        let X = { x: 0, y: 0 };
        const be = /* @__PURE__ */ Pe((ne) => {
          var de, ve;
          X = {
            x: Math.abs(Math.round(ne.pageX) - (((de = E.current) == null ? void 0 : de.x) ?? 0)),
            y: Math.abs(Math.round(ne.pageY) - (((ve = E.current) == null ? void 0 : ve.y) ?? 0))
          };
        }, "handlePointerMove"), ye = /* @__PURE__ */ Pe((ne) => {
          X.x <= 10 && X.y <= 10 ? ne.preventDefault() : ne.composedPath().includes(C) || H(!1), document.removeEventListener("pointermove", be), E.current = null;
        }, "handlePointerUp");
        return E.current !== null && (document.addEventListener("pointermove", be), document.addEventListener("pointerup", ye, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", be), document.removeEventListener("pointerup", ye, { capture: !0 });
        };
      }
    }, [C, H, E]), m.useEffect(() => {
      const X = /* @__PURE__ */ Pe(() => H(!1), "close");
      return window.addEventListener("blur", X), window.addEventListener("resize", X), () => {
        window.removeEventListener("blur", X), window.removeEventListener("resize", X);
      };
    }, [H]);
    const [W, U] = Pf((X) => {
      const be = j().filter((de) => !de.disabled), ye = be.find((de) => de.ref.current === document.activeElement), ne = Ef(be, X, ye);
      ne && setTimeout(() => {
        var de;
        return (de = ne.ref.current) == null ? void 0 : de.focus();
      });
    }), F = m.useCallback(
      (X, be, ye) => {
        const ne = !G.current;
        ne && (G.current = !0);
        const de = !D.current && !ye;
        v.value !== void 0 && v.value === be || de ? (R(X), de && (D.current = !0)) : ne && R(X);
      },
      [v.value]
    ), $ = m.useCallback(() => C == null ? void 0 : C.focus(), [C]), K = m.useCallback(
      (X, be, ye) => {
        if (!X) return;
        const ne = !z.current;
        ne && (z.current = !0);
        const de = !D.current && !ye;
        (v.value !== void 0 && v.value === be || de || ne) && I(X);
      },
      [v.value]
    ), le = o === $d.Popper ? Bp : $E, q = le === Bp ? {
      side: c,
      sideOffset: l,
      align: u,
      alignOffset: d,
      arrowPadding: h,
      collisionBoundary: p,
      collisionPadding: b,
      sticky: x,
      hideWhenDetached: y,
      avoidCollisions: w
    } : {};
    return /* @__PURE__ */ f.jsx(
      Pb,
      {
        scope: r,
        content: C,
        viewport: _,
        onViewportChange: P,
        itemRefCallback: F,
        selectedItem: O,
        onItemLeave: $,
        itemTextRefCallback: K,
        focusSelectedItem: T,
        selectedItemText: N,
        position: o,
        isPositioned: V,
        searchRef: W,
        children: /* @__PURE__ */ f.jsx(Ia, { as: TE, allowPinchZoom: !0, children: /* @__PURE__ */ f.jsx(
          Oc,
          {
            asChild: !0,
            trapped: v.open,
            onMountAutoFocus: (X) => {
              X.preventDefault();
            },
            onUnmountAutoFocus: J(s, (X) => {
              var be;
              (be = v.trigger) == null || be.focus({ preventScroll: !0 }), X.preventDefault();
            }),
            children: /* @__PURE__ */ f.jsx(
              ls,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: a,
                onPointerDownOutside: i,
                onFocusOutside: (X) => X.preventDefault(),
                onDismiss: () => v.onOpenChange(!1),
                children: /* @__PURE__ */ f.jsx(
                  le,
                  {
                    role: "listbox",
                    id: v.contentId,
                    "data-state": v.open ? "open" : "closed",
                    dir: v.dir,
                    onContextMenu: (X) => X.preventDefault(),
                    ...g,
                    ...q,
                    onPlaced: () => L(!0),
                    ref: M,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...g.style
                    },
                    onKeyDown: J(g.onKeyDown, (X) => {
                      const be = X.ctrlKey || X.altKey || X.metaKey;
                      if (X.key === "Tab" && X.preventDefault(), !be && X.key.length === 1 && U(X.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(X.key)) {
                        let ne = j().filter((de) => !de.disabled).map((de) => de.ref.current);
                        if (["ArrowUp", "End"].includes(X.key) && (ne = ne.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(X.key)) {
                          const de = X.target, ve = ne.indexOf(de);
                          ne = ne.slice(ve + 1);
                        }
                        setTimeout(() => B(ne)), X.preventDefault();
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
), $E = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Pe(function(t, n) {
  const { __scopeSelect: r, onPlaced: o, ...s } = t, a = Ir(no, r), i = Tr(no, r), [c, l] = m.useState(null), [u, d] = m.useState(null), h = xe(n, d), p = el(r), b = m.useRef(!1), x = m.useRef(!0), { viewport: y, selectedItem: w, selectedItemText: g, focusSelectedItem: v } = i, C = m.useCallback(() => {
    if (a.trigger && a.valueNode && c && u && y && w && g) {
      const M = a.trigger.getBoundingClientRect(), O = u.getBoundingClientRect(), R = a.valueNode.getBoundingClientRect(), N = g.getBoundingClientRect();
      if (a.dir !== vE.RTL) {
        const ye = N.left - O.left, ne = R.left - ye, de = M.left - ne, ve = M.width + de, Ye = Math.max(ve, O.width), Re = window.innerWidth - gn, kt = Id(ne, [
          gn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(gn, Re - Ye)
        ]);
        c.style.minWidth = ve + "px", c.style.left = kt + "px";
      } else {
        const ye = O.right - N.right, ne = window.innerWidth - R.right - ye, de = window.innerWidth - M.right - ne, ve = M.width + de, Ye = Math.max(ve, O.width), Re = window.innerWidth - gn, kt = Id(ne, [
          gn,
          Math.max(gn, Re - Ye)
        ]);
        c.style.minWidth = ve + "px", c.style.right = kt + "px";
      }
      const I = p(), j = window.innerHeight - gn * 2, V = y.scrollHeight, L = window.getComputedStyle(u), D = parseInt(L.borderTopWidth, 10), G = parseInt(L.paddingTop, 10), z = parseInt(L.borderBottomWidth, 10), B = parseInt(L.paddingBottom, 10), T = D + G + V + B + z, H = Math.min(w.offsetHeight * 5, T), E = window.getComputedStyle(y), W = parseInt(E.paddingTop, 10), U = parseInt(E.paddingBottom, 10), F = M.top + M.height / 2 - gn, $ = j - F, K = w.offsetHeight / 2, le = w.offsetTop + K, q = D + G + le, X = T - q;
      if (q <= F) {
        const ye = I.length > 0 && w === I[I.length - 1].ref.current;
        c.style.bottom = "0px";
        const ne = u.clientHeight - y.offsetTop - y.offsetHeight, de = Math.max(
          $,
          K + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ye ? U : 0) + ne + z
        ), ve = q + de;
        c.style.height = ve + "px";
      } else {
        const ye = I.length > 0 && w === I[0].ref.current;
        c.style.top = "0px";
        const de = Math.max(
          F,
          D + y.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ye ? W : 0) + K
        ) + X;
        c.style.height = de + "px", y.scrollTop = q - F + y.offsetTop;
      }
      c.style.margin = `${gn}px 0`, c.style.minHeight = H + "px", c.style.maxHeight = j + "px", o == null || o(), requestAnimationFrame(() => b.current = !0);
    }
  }, [
    p,
    a.trigger,
    a.valueNode,
    c,
    u,
    y,
    w,
    g,
    a.dir,
    o
  ]);
  He(() => C(), [C]);
  const [S, _] = m.useState();
  He(() => {
    u && _(window.getComputedStyle(u).zIndex);
  }, [u]);
  const P = m.useCallback(
    (M) => {
      M && x.current === !0 && (C(), v == null || v(), x.current = !1);
    },
    [C, v]
  );
  return /* @__PURE__ */ f.jsx(
    WE,
    {
      scope: r,
      contentWrapper: c,
      shouldExpandOnScrollRef: b,
      onScrollButtonChange: P,
      children: /* @__PURE__ */ f.jsx(
        "div",
        {
          ref: l,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: S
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
}, "SelectItemAlignedPosition")), Bp = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Pe(function(t, n) {
  const {
    __scopeSelect: r,
    align: o = "start",
    collisionPadding: s = gn,
    ...a
  } = t, i = tl(r);
  return /* @__PURE__ */ f.jsx(
    Yc,
    {
      ...i,
      ...a,
      ref: n,
      align: o,
      collisionPadding: s,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...a.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [WE, kf] = po(no, {}), Hp = "SelectViewport", FE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, nonce: o, ...s } = t, a = Tr(Hp, r), i = kf(Hp, r), c = xe(n, a.onViewportChange), l = m.useRef(0);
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
            overflow: "hidden auto",
            ...s.style
          },
          onScroll: J(s.onScroll, (u) => {
            const d = u.currentTarget, { contentWrapper: h, shouldExpandOnScrollRef: p } = i;
            if (p != null && p.current && h) {
              const b = Math.abs(l.current - d.scrollTop);
              if (b > 0) {
                const x = window.innerHeight - gn * 2, y = parseFloat(h.style.minHeight), w = parseFloat(h.style.height), g = Math.max(y, w);
                if (g < x) {
                  const v = g + b, C = Math.min(x, v), S = v - C;
                  h.style.height = C + "px", h.style.bottom === "0px" && (d.scrollTop = S > 0 ? S : 0, h.style.justifyContent = "flex-end");
                }
              }
            }
            l.current = d.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), LE = "SelectGroup", [VE, zE] = po(LE), BE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, ...o } = t, s = Ke();
    return /* @__PURE__ */ f.jsx(VE, { scope: r, id: s, children: /* @__PURE__ */ f.jsx(ue.div, { role: "group", "aria-labelledby": s, ...o, ref: n }) });
  }, "SelectGroup")
), HE = "SelectLabel", GE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, ...o } = t, s = zE(HE, r);
    return /* @__PURE__ */ f.jsx(ue.div, { id: s.id, ...o, ref: n });
  }, "SelectLabel")
), Wd = "SelectItem", [YE, Eb] = po(Wd), UE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const {
      __scopeSelect: r,
      value: o,
      disabled: s = !1,
      textValue: a,
      ...i
    } = t, c = Ir(Wd, r), l = Tr(Wd, r), u = c.value === o, [d, h] = m.useState(a ?? ""), [p, b] = m.useState(!1), x = At(
      (C) => {
        var S;
        return (S = l.itemRefCallback) == null ? void 0 : S.call(l, C, o, s);
      }
    ), y = xe(n, x), w = Ke(), g = m.useRef("touch");
    function v(C) {
      c.hasConsumerStoppedPropagationRef.current = C.isPropagationStopped(), c.onUserSelect(o), c.onOpenChange(!1);
    }
    return Pe(v, "handleSelect"), /* @__PURE__ */ f.jsx(
      YE,
      {
        scope: r,
        value: o,
        disabled: s,
        textId: w,
        isSelected: u,
        onItemTextChange: m.useCallback((C) => {
          h((S) => S || ((C == null ? void 0 : C.textContent) ?? "").trim());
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
                ...i,
                ref: y,
                onFocus: J(i.onFocus, () => b(!0)),
                onBlur: J(i.onBlur, () => b(!1)),
                onClick: J(i.onClick, (C) => {
                  s || g.current !== "mouse" && v(C);
                }),
                onPointerUp: J(i.onPointerUp, (C) => {
                  s || g.current === "mouse" && v(C);
                }),
                onPointerDown: J(i.onPointerDown, (C) => {
                  g.current = C.pointerType;
                }),
                onPointerMove: J(i.onPointerMove, (C) => {
                  var S;
                  g.current = C.pointerType, s ? (S = l.onItemLeave) == null || S.call(l) : g.current === "mouse" && C.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: J(i.onPointerLeave, (C) => {
                  var S;
                  C.currentTarget === document.activeElement && ((S = l.onItemLeave) == null || S.call(l));
                }),
                onKeyDown: J(i.onKeyDown, (C) => {
                  var _;
                  s || C.target !== C.currentTarget || ((_ = l.searchRef) == null ? void 0 : _.current) !== "" && C.key === " " || (bE.includes(C.key) && v(C), C.key === " " && C.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), fi = "SelectItemText", KE = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, className: o, style: s, ...a } = t, i = Ir(fi, r), c = Tr(fi, r), l = Eb(fi, r), u = CE(fi, r), [d, h] = m.useState(null), p = At(
      (v) => {
        var C;
        return (C = c.itemTextRefCallback) == null ? void 0 : C.call(c, v, l.value, l.disabled);
      }
    ), b = xe(
      n,
      h,
      l.onItemTextChange,
      p
    ), x = d == null ? void 0 : d.textContent, y = m.useMemo(
      () => /* @__PURE__ */ f.jsx("option", { value: l.value, disabled: l.disabled, children: x }, l.value),
      [l.disabled, l.value, x]
    ), { onNativeOptionAdd: w, onNativeOptionRemove: g } = u;
    return He(() => (w(y), () => g(y)), [w, g, y]), /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx(ue.span, { id: l.textId, ...a, ref: b }),
      l.isSelected && i.valueNode && !i.valueNodeHasChildren && !Wa(i.value) ? is.createPortal(a.children, i.valueNode) : null
    ] });
  }, "SelectItemText")
), qE = "SelectItemIndicator", XE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, ...o } = t;
    return Eb(qE, r).isSelected ? /* @__PURE__ */ f.jsx(ue.span, { "aria-hidden": !0, ...o, ref: n }) : null;
  }, "SelectItemIndicator")
), Gp = "SelectScrollUpButton", ZE = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Pe(function(t, n) {
  const r = Tr(Gp, t.__scopeSelect), o = kf(Gp, t.__scopeSelect), [s, a] = m.useState(!1), i = xe(n, o.onScrollButtonChange);
  return He(() => {
    if (r.viewport && r.isPositioned) {
      let c = function() {
        const u = l.scrollTop > 0;
        a(u);
      };
      Pe(c, "handleScroll");
      const l = r.viewport;
      return c(), l.addEventListener("scroll", c), () => l.removeEventListener("scroll", c);
    }
  }, [r.viewport, r.isPositioned]), s ? /* @__PURE__ */ f.jsx(
    Mb,
    {
      ...t,
      ref: i,
      onAutoScroll: () => {
        const { viewport: c, selectedItem: l } = r;
        c && l && (c.scrollTop = c.scrollTop - l.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollUpButton")), Yp = "SelectScrollDownButton", QE = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Pe(function(t, n) {
  const r = Tr(Yp, t.__scopeSelect), o = kf(Yp, t.__scopeSelect), [s, a] = m.useState(!1), i = xe(n, o.onScrollButtonChange);
  return He(() => {
    if (r.viewport && r.isPositioned) {
      let c = function() {
        const u = l.scrollHeight - l.clientHeight, d = Math.ceil(l.scrollTop) < u;
        a(d);
      };
      Pe(c, "handleScroll");
      const l = r.viewport;
      return c(), l.addEventListener("scroll", c), () => l.removeEventListener("scroll", c);
    }
  }, [r.viewport, r.isPositioned]), s ? /* @__PURE__ */ f.jsx(
    Mb,
    {
      ...t,
      ref: i,
      onAutoScroll: () => {
        const { viewport: c, selectedItem: l } = r;
        c && l && (c.scrollTop = c.scrollTop + l.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollDownButton")), Mb = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Pe(function(t, n) {
  const { __scopeSelect: r, onAutoScroll: o, ...s } = t, a = Tr("SelectScrollButton", r), i = m.useRef(null), c = el(r), l = m.useCallback(() => {
    i.current !== null && (window.clearInterval(i.current), i.current = null);
  }, []);
  return m.useEffect(() => () => l(), [l]), He(() => {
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
        i.current === null && (i.current = window.setInterval(o, 50));
      }),
      onPointerMove: J(s.onPointerMove, () => {
        var u;
        (u = a.onItemLeave) == null || u.call(a), i.current === null && (i.current = window.setInterval(o, 50));
      }),
      onPointerLeave: J(s.onPointerLeave, () => {
        l();
      })
    }
  );
}, "SelectScrollButtonImpl")), JE = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { "aria-hidden": !0, ...o, ref: n });
  }, "SelectSeparator")
), eM = "SelectArrow", tM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Pe(function(t, n) {
    const { __scopeSelect: r, ...o } = t, s = tl(r);
    return Tr(eM, r).position === $d.Popper ? /* @__PURE__ */ f.jsx(Ak, { ...s, ...o, ref: n }) : null;
  }, "SelectArrow")
), nM = "SelectBubbleInput", rM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pe(function({ __scopeSelect: t, ...n }, r) {
    const o = Ir(nM, t), { value: s, onValueChange: a, required: i, disabled: c, name: l, autoComplete: u, form: d, userSelection: h } = o, { nativeOptions: p, nativeSelectKey: b } = o, x = m.useRef(null), y = xe(r, x), w = s ?? "", g = m.useRef(w), v = m.useRef(h), C = m.useRef(!1), S = Array.from(p).some(
      (_) => (_.props.value ?? "") === ""
    );
    return m.useEffect(() => {
      const _ = x.current;
      if (!_) return;
      const P = window.HTMLSelectElement.prototype, O = Object.getOwnPropertyDescriptor(
        P,
        "value"
      ).set, R = h !== null && h !== v.current;
      v.current = h;
      const N = g.current !== w;
      g.current = w;
      const I = R && N;
      if (R && !N && h.value !== w && !h.hasConsumerStoppedPropagation && O) {
        C.current = !0;
        try {
          O.call(_, h.value), _.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          C.current = !1, O.call(_, w);
        }
        return;
      }
      const j = I && !h.hasConsumerStoppedPropagation;
      if (N && O) {
        const V = new Event("change", { bubbles: j });
        O.call(_, w), _.dispatchEvent(V);
      }
    }, [w, h]), /* @__PURE__ */ f.jsxs(
      ue.select,
      {
        "aria-hidden": !0,
        required: i,
        tabIndex: -1,
        name: l,
        autoComplete: u,
        disabled: c,
        form: d,
        onChange: (_) => {
          C.current || a(_.target.value);
        },
        ...n,
        style: { ...Ov, ...n.style },
        ref: y,
        defaultValue: w,
        children: [
          Wa(s) && !S ? /* @__PURE__ */ f.jsx("option", { value: "" }) : null,
          Array.from(p)
        ]
      },
      b
    );
  }, "SelectBubbleInput")
);
function Ob(e) {
  return typeof e == "function";
}
Pe(Ob, "isFunction");
function Wa(e) {
  return e === "" || e === void 0;
}
Pe(Wa, "shouldShowPlaceholder");
function Pf(e) {
  const t = At(e), n = m.useRef(""), r = m.useRef(0), o = m.useCallback(
    (a) => {
      const i = n.current + a;
      t(i);
      function c(l) {
        n.current = l, window.clearTimeout(r.current), l !== "" && (r.current = window.setTimeout(() => c(""), 1e3));
      }
      Pe(c, "updateSearch"), c(i);
    },
    [t]
  ), s = m.useCallback(() => {
    n.current = "", window.clearTimeout(r.current);
  }, []);
  return m.useEffect(() => () => window.clearTimeout(r.current), []), [n, o, s];
}
Pe(Pf, "useTypeaheadSearch");
function Ef(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((l) => l === t[0]) ? t[0] : t, s = n ? e.indexOf(n) : -1;
  let a = Rb(e, Math.max(s, 0));
  o.length === 1 && (a = a.filter((l) => l !== n));
  const c = a.find(
    (l) => l.textValue.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
Pe(Ef, "findNextItem");
function Rb(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
Pe(Rb, "wrapArray");
var oM = Object.defineProperty, Mr = (e, t) => oM(e, "name", { value: t, configurable: !0 }), Mf = "Switch", [sM, I7] = /* @__PURE__ */ it(Mf), [aM, Of] = sM(Mf);
function Db(e) {
  const {
    __scopeSwitch: t,
    checked: n,
    children: r,
    defaultChecked: o,
    disabled: s,
    form: a,
    name: i,
    onCheckedChange: c,
    required: l,
    value: u = "on",
    // @ts-expect-error
    internal_do_not_use_render: d
  } = e, [h, p] = Nt({
    prop: n,
    defaultProp: o ?? !1,
    onChange: c,
    caller: Mf
  }), [b, x] = m.useState(null), [y, w] = m.useState(null), [g, v] = m.useState(null), C = b ? !!a || !!b.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), S = {
    checked: h,
    setChecked: p,
    disabled: s,
    control: b,
    setControl: x,
    name: i,
    form: a,
    value: u,
    userClick: g,
    onUserClick: v,
    required: l,
    defaultChecked: o,
    isFormControl: C,
    bubbleInput: y,
    setBubbleInput: w
  };
  return /* @__PURE__ */ f.jsx(aM, { scope: t, ...S, children: Nb(d) ? d(S) : r });
}
Mr(Db, "SwitchProvider");
var iM = "SwitchTrigger", cM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Mr(function({ __scopeSwitch: t, onClick: n, ...r }, o) {
    const {
      control: s,
      form: a,
      value: i,
      disabled: c,
      checked: l,
      required: u,
      setControl: d,
      setChecked: h,
      onUserClick: p,
      isFormControl: b,
      bubbleInput: x
    } = Of(iM, t), y = xe(o, d), w = m.useRef(l);
    return m.useEffect(() => {
      const g = a ? s == null ? void 0 : s.ownerDocument.getElementById(a) : s == null ? void 0 : s.form;
      if (g instanceof HTMLFormElement) {
        const v = /* @__PURE__ */ Mr(() => h(w.current), "reset");
        return g.addEventListener("reset", v), () => g.removeEventListener("reset", v);
      }
    }, [s, a, h]), /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": l,
        "aria-required": u,
        "data-state": Rf(l),
        "data-disabled": c ? "" : void 0,
        disabled: c,
        value: i,
        ...r,
        ref: y,
        onClick: J(n, (g) => {
          const v = g.isPropagationStopped();
          p({ requestedChecked: !l, hasConsumerStoppedPropagation: v }), h((C) => !C), x && b && (v || g.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), lM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Mr(function(t, n) {
    const {
      __scopeSwitch: r,
      name: o,
      checked: s,
      defaultChecked: a,
      required: i,
      disabled: c,
      value: l,
      onCheckedChange: u,
      form: d,
      ...h
    } = t;
    return /* @__PURE__ */ f.jsx(
      Db,
      {
        __scopeSwitch: r,
        checked: s,
        defaultChecked: a,
        disabled: c,
        required: i,
        onCheckedChange: u,
        name: o,
        form: d,
        value: l,
        internal_do_not_use_render: ({ isFormControl: p }) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx(
            cM,
            {
              ...h,
              ref: n,
              __scopeSwitch: r
            }
          ),
          p && /* @__PURE__ */ f.jsx(
            hM,
            {
              __scopeSwitch: r
            }
          )
        ] })
      }
    );
  }, "Switch")
), dM = "SwitchThumb", uM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Mr(function(t, n) {
    const { __scopeSwitch: r, ...o } = t, s = Of(dM, r);
    return /* @__PURE__ */ f.jsx(
      ue.span,
      {
        "data-state": Rf(s.checked),
        "data-disabled": s.disabled ? "" : void 0,
        ...o,
        ref: n
      }
    );
  }, "SwitchThumb")
), fM = "SwitchBubbleInput", hM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Mr(function({ __scopeSwitch: t, onClick: n, ...r }, o) {
    const {
      control: s,
      userClick: a,
      checked: i,
      defaultChecked: c,
      required: l,
      disabled: u,
      name: d,
      value: h,
      form: p,
      bubbleInput: b,
      setBubbleInput: x
    } = Of(fM, t), y = xe(o, x), w = Ta(s), g = m.useRef(!1), v = m.useRef(i), C = m.useRef(a), S = m.useRef(null);
    m.useEffect(() => {
      const P = b;
      if (!P) return;
      const M = window.HTMLInputElement.prototype, R = Object.getOwnPropertyDescriptor(
        M,
        "checked"
      ).set;
      if (!R)
        return;
      const N = v.current !== i;
      v.current = i;
      const I = a !== null && a !== C.current;
      if (C.current = a, I)
        S.current = N ? null : a, N && R.call(P, i), P.dispatchEvent(
          new Event("click", { bubbles: !a.hasConsumerStoppedPropagation })
        );
      else if (N) {
        const j = S.current;
        S.current = null;
        const V = (j == null ? void 0 : j.requestedChecked) === i;
        g.current = !0, R.call(P, i), P.dispatchEvent(
          new Event("click", {
            bubbles: !(V && j.hasConsumerStoppedPropagation)
          })
        ), g.current = !1;
      }
    }, [b, i, a]);
    const _ = m.useRef(i);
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
        ref: y,
        onClick: J(n, (P) => {
          g.current && P.stopPropagation();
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
function Nb(e) {
  return typeof e == "function";
}
Mr(Nb, "isFunction");
function Rf(e) {
  return e ? "checked" : "unchecked";
}
Mr(Rf, "getState");
var pM = Object.defineProperty, Fa = (e, t) => pM(e, "name", { value: t, configurable: !0 }), Ab = {
  Automatic: "automatic",
  Manual: "manual"
}, Df = "Tabs", [mM, T7] = /* @__PURE__ */ it(Df, [
  ps
]), Ib = ps(), [vM, Tb] = mM(Df), gM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fa(function(t, n) {
    const {
      __scopeTabs: r,
      value: o,
      onValueChange: s,
      defaultValue: a,
      orientation: i = "horizontal",
      dir: c,
      activationMode: l = Ab.Automatic,
      ...u
    } = t, d = io(c), [h, p] = Nt({
      prop: o,
      onChange: s,
      defaultProp: a ?? "",
      caller: Df
    });
    return /* @__PURE__ */ f.jsx(
      vM,
      {
        scope: r,
        baseId: Ke(),
        value: h,
        onValueChange: p,
        orientation: i,
        dir: d,
        activationMode: l,
        children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            dir: d,
            "data-orientation": i,
            ...u,
            ref: n
          }
        )
      }
    );
  }, "Tabs")
), bM = "TabsList", yM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fa(function(t, n) {
    const { __scopeTabs: r, loop: o = !0, ...s } = t, a = Tb(bM, r), i = Ib(r);
    return /* @__PURE__ */ f.jsx(
      ff,
      {
        asChild: !0,
        ...i,
        orientation: a.orientation,
        dir: a.dir,
        loop: o,
        children: /* @__PURE__ */ f.jsx(
          ue.div,
          {
            role: "tablist",
            "aria-orientation": a.orientation,
            ...s,
            ref: n
          }
        )
      }
    );
  }, "TabsList")
), xM = "TabsTrigger", wM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Fa(function(t, n) {
    const { __scopeTabs: r, value: o, disabled: s = !1, ...a } = t, i = Tb(xM, r), c = Ib(r), l = jb(i.baseId, o), u = $b(i.baseId, o), d = o === i.value;
    return /* @__PURE__ */ f.jsx(
      hf,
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
            ...a,
            ref: n,
            onMouseDown: J(t.onMouseDown, (h) => {
              !s && h.button === 0 && h.ctrlKey === !1 ? (h.currentTarget.focus(), i.onValueChange(o)) : h.preventDefault();
            }),
            onKeyDown: J(t.onKeyDown, (h) => {
              s || h.target !== h.currentTarget || [" ", "Enter"].includes(h.key) && i.onValueChange(o);
            }),
            onFocus: J(t.onFocus, () => {
              const h = i.activationMode !== Ab.Manual;
              !d && !s && h && i.onValueChange(o);
            })
          }
        )
      }
    );
  }, "TabsTrigger")
);
function jb(e, t) {
  return `${e}-trigger-${t}`;
}
Fa(jb, "makeTriggerId");
function $b(e, t) {
  return `${e}-content-${t}`;
}
Fa($b, "makeContentId");
var CM = Object.defineProperty, Fe = (e, t) => CM(e, "name", { value: t, configurable: !0 }), Up = m[" startTransition ".trim().toString()] || (() => {
}), Wb = "ToastProvider", [Nf, Fb, SM] = /* @__PURE__ */ Da("Toast"), Fd = {
  Left: "left",
  Right: "right"
}, Kp = {
  Foreground: "foreground"
}, [Lb, j7] = /* @__PURE__ */ it("Toast", [SM]), [_M, nl] = Lb(Wb);
function Wi(e) {
  typeof Up == "function" ? Up(e) : e();
}
Fe(Wi, "scheduleUpdate");
var kM = /* @__PURE__ */ Fe((e) => {
  const {
    __scopeToast: t,
    label: n = "Notification",
    duration: r = 5e3,
    swipeDirection: o = Fd.Right,
    swipeThreshold: s = 50,
    announcerContainer: a,
    children: i
  } = e, [c, l] = m.useState(null), [u, d] = m.useState(0), h = m.useRef(!1), p = m.useCallback((y) => {
    Wi(() => l(y));
  }, []), b = m.useCallback(() => {
    Wi(() => d((y) => y + 1));
  }, []), x = m.useCallback(() => {
    Wi(() => d((y) => y - 1));
  }, []);
  return n.trim() || console.error(
    `Invalid prop \`label\` supplied to \`${Wb}\`. Expected non-empty \`string\`.`
  ), /* @__PURE__ */ f.jsx(Nf.Provider, { scope: t, children: /* @__PURE__ */ f.jsx(
    _M,
    {
      scope: t,
      label: n,
      duration: r,
      swipeDirection: o,
      swipeThreshold: s,
      toastCount: u,
      viewport: c,
      onViewportChange: p,
      onToastAdd: b,
      onToastRemove: x,
      isClosePausedRef: h,
      announcerContainer: a,
      children: i
    }
  ) });
}, "ToastProvider"), PM = "ToastViewport", EM = ["F8"], Ld = "toast.viewportPause", Vd = "toast.viewportResume", MM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Fe(function(t, n) {
    const {
      __scopeToast: r,
      hotkey: o = EM,
      label: s = "Notifications ({hotkey})",
      ...a
    } = t, i = nl(PM, r), c = Fb(r), l = m.useRef(null), u = m.useRef(null), d = m.useRef(null), h = m.useRef(null), p = xe(n, h, i.onViewportChange), b = o.join("+").replace(/Key/g, "").replace(/Digit/g, ""), x = i.toastCount > 0;
    m.useEffect(() => {
      const w = /* @__PURE__ */ Fe((g) => {
        var C;
        o.length !== 0 && o.every((S) => g[S] || g.code === S) && ((C = h.current) == null || C.focus());
      }, "handleKeyDown");
      return document.addEventListener("keydown", w), () => document.removeEventListener("keydown", w);
    }, [o]), m.useEffect(() => {
      const w = l.current, g = h.current;
      if (x && w && g) {
        const v = /* @__PURE__ */ Fe(() => {
          if (!i.isClosePausedRef.current) {
            const P = new CustomEvent(Ld);
            g.dispatchEvent(P), i.isClosePausedRef.current = !0;
          }
        }, "handlePause"), C = /* @__PURE__ */ Fe(() => {
          if (i.isClosePausedRef.current) {
            const P = new CustomEvent(Vd);
            g.dispatchEvent(P), i.isClosePausedRef.current = !1;
          }
        }, "handleResume"), S = /* @__PURE__ */ Fe((P) => {
          !w.contains(P.relatedTarget) && C();
        }, "handleFocusOutResume"), _ = /* @__PURE__ */ Fe(() => {
          w.contains(document.activeElement) || C();
        }, "handlePointerLeaveResume");
        return w.addEventListener("focusin", v), w.addEventListener("focusout", S), w.addEventListener("pointermove", v), w.addEventListener("pointerleave", _), window.addEventListener("blur", v), window.addEventListener("focus", C), () => {
          w.removeEventListener("focusin", v), w.removeEventListener("focusout", S), w.removeEventListener("pointermove", v), w.removeEventListener("pointerleave", _), window.removeEventListener("blur", v), window.removeEventListener("focus", C);
        };
      }
    }, [x, i.isClosePausedRef]);
    const y = m.useCallback(
      ({ tabbingDirection: w }) => {
        const v = c().map((C) => {
          const S = C.ref.current, _ = [S, ...Hb(S)];
          return w === "forwards" ? _ : _.reverse();
        });
        return (w === "forwards" ? v.reverse() : v).flat();
      },
      [c]
    );
    return m.useEffect(() => {
      const w = h.current;
      if (w) {
        const g = /* @__PURE__ */ Fe((v) => {
          var _, P, M;
          const C = v.altKey || v.ctrlKey || v.metaKey;
          if (v.key === "Tab" && !C) {
            const O = document.activeElement, R = v.shiftKey;
            if (v.target === w && R) {
              (_ = u.current) == null || _.focus();
              return;
            }
            const j = y({ tabbingDirection: R ? "backwards" : "forwards" }), V = j.findIndex((L) => L === O);
            Fi(j.slice(V + 1)) ? v.preventDefault() : R ? (P = u.current) == null || P.focus() : (M = d.current) == null || M.focus();
          }
        }, "handleKeyDown");
        return w.addEventListener("keydown", g), () => w.removeEventListener("keydown", g);
      }
    }, [c, y]), /* @__PURE__ */ f.jsxs(
      oS,
      {
        ref: l,
        role: "region",
        "aria-label": s.replace("{hotkey}", b),
        tabIndex: -1,
        style: { pointerEvents: x ? void 0 : "none" },
        children: [
          x && /* @__PURE__ */ f.jsx(
            qp,
            {
              ref: u,
              onFocusFromOutsideViewport: () => {
                const w = y({
                  tabbingDirection: "forwards"
                });
                Fi(w);
              }
            }
          ),
          /* @__PURE__ */ f.jsx(Nf.Slot, { scope: r, children: /* @__PURE__ */ f.jsx(ue.ol, { tabIndex: -1, ...a, ref: p }) }),
          x && /* @__PURE__ */ f.jsx(
            qp,
            {
              ref: d,
              onFocusFromOutsideViewport: () => {
                const w = y({
                  tabbingDirection: "backwards"
                });
                Fi(w);
              }
            }
          )
        ]
      }
    );
  }, "ToastViewport")
), OM = "ToastFocusProxy", qp = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fe(function(t, n) {
    const { __scopeToast: r, onFocusFromOutsideViewport: o, ...s } = t, a = nl(OM, r);
    return /* @__PURE__ */ f.jsx(
      Vu,
      {
        tabIndex: 0,
        ...s,
        ref: n,
        style: { position: "fixed" },
        onFocus: (i) => {
          var u;
          const c = i.relatedTarget;
          !((u = a.viewport) != null && u.contains(c)) && o();
        }
      }
    );
  }, "ToastFocusProxy")
), rl = "Toast", RM = "toast.swipeStart", DM = "toast.swipeMove", NM = "toast.swipeCancel", AM = "toast.swipeEnd", IM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fe(function(t, n) {
    const { forceMount: r, open: o, defaultOpen: s, onOpenChange: a, ...i } = t, [c, l] = Nt({
      prop: o,
      defaultProp: s ?? !0,
      onChange: a,
      caller: rl
    });
    return /* @__PURE__ */ f.jsx(Gt, { present: r || c, children: /* @__PURE__ */ f.jsx(
      $M,
      {
        open: c,
        ...i,
        ref: n,
        onClose: () => l(!1),
        onPause: At(t.onPause),
        onResume: At(t.onResume),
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
), [TM, jM] = Lb(rl, {
  onClose() {
  }
}), $M = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Fe(function(t, n) {
    const {
      __scopeToast: r,
      type: o = Kp.Foreground,
      duration: s,
      open: a,
      onClose: i,
      onEscapeKeyDown: c,
      onPause: l,
      onResume: u,
      onSwipeStart: d,
      onSwipeMove: h,
      onSwipeCancel: p,
      onSwipeEnd: b,
      ...x
    } = t, y = nl(rl, r), w = Fb(r), [g, v] = m.useState(null), C = xe(n, v), S = m.useRef(null), _ = m.useRef(null), P = s || y.duration, M = m.useRef(0), O = m.useRef(P), R = m.useRef(0), { onToastAdd: N, onToastRemove: I } = y, j = At(() => {
      var G;
      (g == null ? void 0 : g.contains(document.activeElement)) && ((G = y.viewport) == null || G.focus()), i();
    }), V = m.useCallback(
      (D) => {
        !D || D === 1 / 0 || (window.clearTimeout(R.current), M.current = (/* @__PURE__ */ new Date()).getTime(), R.current = window.setTimeout(j, D));
      },
      [j]
    );
    m.useEffect(() => {
      const D = y.viewport;
      if (D) {
        const G = /* @__PURE__ */ Fe(() => {
          V(O.current), u == null || u();
        }, "handleResume"), z = /* @__PURE__ */ Fe(() => {
          const B = (/* @__PURE__ */ new Date()).getTime() - M.current;
          O.current = O.current - B, window.clearTimeout(R.current), l == null || l();
        }, "handlePause");
        return D.addEventListener(Ld, z), D.addEventListener(Vd, G), () => {
          D.removeEventListener(Ld, z), D.removeEventListener(Vd, G);
        };
      }
    }, [y.viewport, P, l, u, V]), m.useEffect(() => {
      O.current = P, a && !y.isClosePausedRef.current && V(P);
    }, [a, P, y.isClosePausedRef, V]), m.useEffect(() => () => {
      window.clearTimeout(R.current);
    }, []), m.useEffect(() => (N(), () => I()), [N, I]);
    const L = m.useMemo(() => g ? Af(g) : null, [g]);
    return y.viewport ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      L && /* @__PURE__ */ f.jsx(
        WM,
        {
          __scopeToast: r,
          role: "status",
          "aria-live": o === Kp.Foreground ? "assertive" : "polite",
          children: L
        }
      ),
      /* @__PURE__ */ f.jsx(TM, { scope: r, onClose: j, children: is.createPortal(
        /* @__PURE__ */ f.jsx(Nf.ItemSlot, { scope: r, children: /* @__PURE__ */ f.jsx(
          ls,
          {
            asChild: !0,
            onEscapeKeyDown: J(c, (D) => {
              w().some(
                (z) => {
                  var B;
                  return (B = z.ref.current) == null ? void 0 : B.contains(D.target);
                }
              ) || j();
            }),
            children: /* @__PURE__ */ f.jsx(
              ue.li,
              {
                tabIndex: 0,
                "data-state": a ? "open" : "closed",
                "data-swipe-direction": y.swipeDirection,
                ...x,
                ref: C,
                style: { userSelect: "none", touchAction: "none", ...t.style },
                onKeyDown: J(t.onKeyDown, (D) => {
                  D.key === "Escape" && (c == null || c(D.nativeEvent), D.nativeEvent.defaultPrevented || j());
                }),
                onPointerDown: J(t.onPointerDown, (D) => {
                  D.button === 0 && (S.current = { x: D.clientX, y: D.clientY });
                }),
                onPointerMove: J(t.onPointerMove, (D) => {
                  if (!S.current) return;
                  const G = D.clientX - S.current.x, z = D.clientY - S.current.y, B = !!_.current, T = ["left", "right"].includes(y.swipeDirection), H = ["left", "up"].includes(y.swipeDirection) ? Math.min : Math.max, E = T ? H(0, G) : 0, W = T ? 0 : H(0, z), U = D.pointerType === "touch" ? 10 : 2, F = { x: E, y: W }, $ = { originalEvent: D, delta: F };
                  B ? (_.current = F, Ts(DM, h, $, {
                    discrete: !1
                  })) : Xp(F, y.swipeDirection, U) ? (_.current = F, Ts(RM, d, $, {
                    discrete: !1
                  }), D.target.setPointerCapture(D.pointerId)) : (Math.abs(G) > U || Math.abs(z) > U) && (S.current = null);
                }),
                onPointerUp: J(t.onPointerUp, (D) => {
                  const G = _.current, z = D.target;
                  if (z.hasPointerCapture(D.pointerId) && z.releasePointerCapture(D.pointerId), _.current = null, S.current = null, G) {
                    const B = D.currentTarget, T = { originalEvent: D, delta: G };
                    Xp(G, y.swipeDirection, y.swipeThreshold) ? Ts(AM, b, T, {
                      discrete: !0
                    }) : Ts(
                      NM,
                      p,
                      T,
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
        y.viewport
      ) })
    ] }) : null;
  }, "ToastImpl")
), WM = /* @__PURE__ */ Fe((e) => {
  const { __scopeToast: t, children: n, ...r } = e, o = nl(rl, t), [s, a] = m.useState(!1), [i, c] = m.useState(!1);
  return zb(() => a(!0)), m.useEffect(() => {
    const l = window.setTimeout(() => c(!0), 1e3);
    return () => window.clearTimeout(l);
  }, []), i ? null : /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o.announcerContainer || void 0, children: /* @__PURE__ */ f.jsx(Vu, { ...r, children: s && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    o.label,
    " ",
    n
  ] }) }) });
}, "ToastAnnounce"), FM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Fe(function(t, n) {
    const { __scopeToast: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n });
  }, "ToastTitle")
), LM = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fe(function(t, n) {
    const { __scopeToast: r, ...o } = t;
    return /* @__PURE__ */ f.jsx(ue.div, { ...o, ref: n });
  }, "ToastDescription")
), VM = "ToastAction", zM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Fe(function(t, n) {
    const { altText: r, ...o } = t;
    return r.trim() ? /* @__PURE__ */ f.jsx(Vb, { altText: r, asChild: !0, children: /* @__PURE__ */ f.jsx(HM, { ...o, ref: n }) }) : (console.error(
      `Invalid prop \`altText\` supplied to \`${VM}\`. Expected non-empty \`string\`.`
    ), null);
  }, "ToastAction")
), BM = "ToastClose", HM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Fe(function(t, n) {
    const { __scopeToast: r, ...o } = t, s = jM(BM, r);
    return /* @__PURE__ */ f.jsx(Vb, { asChild: !0, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        type: "button",
        ...o,
        ref: n,
        onClick: J(t.onClick, s.onClose)
      }
    ) });
  }, "ToastClose")
), Vb = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Fe(function(t, n) {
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
function Af(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((r) => {
    if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), Bb(r)) {
      const o = r.ariaHidden || r.hidden || r.style.display === "none", s = r.dataset.radixToastAnnounceExclude === "";
      if (!o)
        if (s) {
          const a = r.dataset.radixToastAnnounceAlt;
          a && t.push(a);
        } else
          t.push(...Af(r));
    }
  }), t;
}
Fe(Af, "getAnnounceTextContent");
function Ts(e, t, n, { discrete: r }) {
  const o = n.originalEvent.currentTarget, s = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? kc(o, s) : o.dispatchEvent(s);
}
Fe(Ts, "handleAndDispatchCustomEvent");
var Xp = /* @__PURE__ */ Fe((e, t, n = 0) => {
  const r = Math.abs(e.x), o = Math.abs(e.y), s = r > o;
  return t === Fd.Left || t === Fd.Right ? s && r > n : !s && o > n;
}, "isDeltaInDirection");
function zb(e = () => {
}) {
  const t = At(e);
  He(() => {
    let n = 0, r = 0;
    return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)), () => {
      window.cancelAnimationFrame(n), window.cancelAnimationFrame(r);
    };
  }, [t]);
}
Fe(zb, "useNextFrame");
function Bb(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
Fe(Bb, "isHTMLElement");
function Hb(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ Fe((r) => {
      const o = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
Fe(Hb, "getTabbableCandidates");
function Fi(e) {
  const t = document.activeElement;
  return e.some((n) => n === t ? !0 : (n.focus(), document.activeElement !== t));
}
Fe(Fi, "focusFirst");
var GM = Object.defineProperty, pt = (e, t) => GM(e, "name", { value: t, configurable: !0 }), [If, $7] = /* @__PURE__ */ it("Tooltip", [
  Ar
]), Tf = Ar(), YM = "TooltipProvider", UM = 700, zd = "tooltip.open", [KM, jf] = If(YM), qM = /* @__PURE__ */ pt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: n = UM,
    skipDelayDuration: r = 300,
    disableHoverableContent: o = !1,
    children: s
  } = e, a = m.useRef(!0), i = m.useRef(!1), c = m.useRef(0);
  return m.useEffect(() => {
    const l = c.current;
    return () => window.clearTimeout(l);
  }, []), /* @__PURE__ */ f.jsx(
    KM,
    {
      scope: t,
      isOpenDelayedRef: a,
      delayDuration: n,
      onOpen: m.useCallback(() => {
        r <= 0 || (window.clearTimeout(c.current), a.current = !1);
      }, [r]),
      onClose: m.useCallback(() => {
        r <= 0 || (window.clearTimeout(c.current), c.current = window.setTimeout(
          () => a.current = !0,
          r
        ));
      }, [r]),
      isPointerInTransitRef: i,
      onPointerInTransitChange: m.useCallback((l) => {
        i.current = l;
      }, []),
      disableHoverableContent: o,
      children: s
    }
  );
}, "TooltipProvider"), Bd = "Tooltip", [XM, La] = If(Bd), ZM = /* @__PURE__ */ pt((e) => {
  const {
    __scopeTooltip: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: s,
    disableHoverableContent: a,
    delayDuration: i
  } = e, c = jf(Bd, e.__scopeTooltip), l = Tf(t), [u, d] = m.useState(null), [h, p] = m.useState(void 0), b = Ke(), x = m.useRef(0), y = a ?? c.disableHoverableContent, w = i ?? c.delayDuration, g = m.useRef(!1), [v, C] = Nt({
    prop: r,
    defaultProp: o ?? !1,
    onChange: /* @__PURE__ */ pt((R) => {
      R ? (c.onOpen(), document.dispatchEvent(new CustomEvent(zd))) : c.onClose(), s == null || s(R);
    }, "onChange"),
    caller: Bd
  }), S = m.useMemo(() => v ? g.current ? "delayed-open" : "instant-open" : "closed", [v]), _ = m.useCallback(() => {
    window.clearTimeout(x.current), x.current = 0, g.current = !1, C(!0);
  }, [C]), P = m.useCallback(() => {
    window.clearTimeout(x.current), x.current = 0, C(!1);
  }, [C]), M = m.useCallback(() => {
    window.clearTimeout(x.current), x.current = window.setTimeout(() => {
      g.current = !0, C(!0), x.current = 0;
    }, w);
  }, [w, C]);
  m.useEffect(() => () => {
    x.current && (window.clearTimeout(x.current), x.current = 0);
  }, []);
  const O = h ?? b;
  return /* @__PURE__ */ f.jsx(Gc, { ...l, children: /* @__PURE__ */ f.jsx(
    XM,
    {
      scope: t,
      contentId: O,
      setContentId: p,
      open: v,
      stateAttribute: S,
      trigger: u,
      onTriggerChange: d,
      onTriggerEnter: m.useCallback(() => {
        c.isOpenDelayedRef.current ? M() : _();
      }, [c.isOpenDelayedRef, M, _]),
      onTriggerLeave: m.useCallback(() => {
        y ? P() : (window.clearTimeout(x.current), x.current = 0);
      }, [P, y]),
      onOpen: _,
      onClose: P,
      disableHoverableContent: y,
      children: n
    }
  ) });
}, "Tooltip"), Zp = "TooltipTrigger", QM = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ pt(function(t, n) {
    const { __scopeTooltip: r, "aria-describedby": o, ...s } = t, a = La(Zp, r), i = jf(Zp, r), c = Tf(r), l = m.useRef(null), u = xe(n, l, a.onTriggerChange), d = m.useRef(!1), h = m.useRef(!1), p = m.useCallback(() => d.current = !1, []);
    return m.useEffect(() => () => document.removeEventListener("pointerup", p), [p]), /* @__PURE__ */ f.jsx(ja, { asChild: !0, ...c, children: /* @__PURE__ */ f.jsx(
      ue.button,
      {
        "aria-describedby": a.open ? Jb(o, a.contentId) : o,
        "data-state": a.stateAttribute,
        ...s,
        ref: u,
        onPointerMove: J(t.onPointerMove, (b) => {
          b.pointerType !== "touch" && !h.current && !i.isPointerInTransitRef.current && (a.onTriggerEnter(), h.current = !0);
        }),
        onPointerLeave: J(t.onPointerLeave, () => {
          a.onTriggerLeave(), h.current = !1;
        }),
        onPointerDown: J(t.onPointerDown, () => {
          a.open && a.onClose(), d.current = !0, document.addEventListener("pointerup", p, { once: !0 });
        }),
        onFocus: J(t.onFocus, () => {
          d.current || a.onOpen();
        }),
        onBlur: J(t.onBlur, a.onClose),
        onClick: J(t.onClick, a.onClose)
      }
    ) });
  }, "TooltipTrigger")
), Gb = "TooltipPortal", [JM, eO] = If(Gb, {
  forceMount: void 0
}), tO = /* @__PURE__ */ pt((e) => {
  const { __scopeTooltip: t, forceMount: n, children: r, container: o } = e, s = La(Gb, t);
  return /* @__PURE__ */ f.jsx(JM, { scope: t, forceMount: n, children: /* @__PURE__ */ f.jsx(Gt, { present: n || s.open, children: /* @__PURE__ */ f.jsx(ds, { asChild: !0, container: o, children: r }) }) });
}, "TooltipPortal"), va = "TooltipContent", nO = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ pt(function(t, n) {
    const r = eO(va, t.__scopeTooltip), { forceMount: o = r.forceMount, side: s = "top", ...a } = t, i = La(va, t.__scopeTooltip);
    return /* @__PURE__ */ f.jsx(Gt, { present: o || i.open, children: i.disableHoverableContent ? /* @__PURE__ */ f.jsx(Yb, { side: s, ...a, ref: n }) : /* @__PURE__ */ f.jsx(rO, { side: s, ...a, ref: n }) });
  }, "TooltipContent")
), rO = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ pt(function(t, n) {
  const r = La(va, t.__scopeTooltip), o = jf(va, t.__scopeTooltip), s = m.useRef(null), a = xe(n, s), [i, c] = m.useState(null), { trigger: l, onClose: u } = r, d = s.current, { onPointerInTransitChange: h } = o, p = m.useCallback(() => {
    c(null), h(!1);
  }, [h]), b = m.useCallback(
    (x, y) => {
      const w = x.currentTarget, g = { x: x.clientX, y: x.clientY }, v = Ub(g, w.getBoundingClientRect()), C = Kb(g, v), S = qb(y.getBoundingClientRect()), _ = Zb([...C, ...S]);
      c(_), h(!0);
    },
    [h]
  );
  return m.useEffect(() => () => p(), [p]), m.useEffect(() => {
    if (l && d) {
      const x = /* @__PURE__ */ pt((w) => b(w, d), "handleTriggerLeave"), y = /* @__PURE__ */ pt((w) => b(w, l), "handleContentLeave");
      return l.addEventListener("pointerleave", x), d.addEventListener("pointerleave", y), () => {
        l.removeEventListener("pointerleave", x), d.removeEventListener("pointerleave", y);
      };
    }
  }, [l, d, b, p]), m.useEffect(() => {
    if (i) {
      const x = /* @__PURE__ */ pt((y) => {
        const w = y.target, g = { x: y.clientX, y: y.clientY }, v = (l == null ? void 0 : l.contains(w)) || (d == null ? void 0 : d.contains(w)), C = !Xb(g, i);
        v ? p() : C && (p(), u());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", x), () => document.removeEventListener("pointermove", x);
    }
  }, [l, d, i, u, p]), /* @__PURE__ */ f.jsx(Yb, { ...t, ref: a });
}, "TooltipContentHoverable")), oO = /* @__PURE__ */ Fu("TooltipContent"), Yb = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pt(function(t, n) {
    const {
      __scopeTooltip: r,
      children: o,
      "aria-label": s,
      id: a,
      onEscapeKeyDown: i,
      onPointerDownOutside: c,
      ...l
    } = t, u = La(va, r), d = Tf(r), { onClose: h } = u, [p, b] = m.useState(null), x = xe(n, b);
    Nc(p), m.useEffect(() => (document.addEventListener(zd, h), () => document.removeEventListener(zd, h)), [h]), m.useEffect(() => {
      if (u.trigger) {
        const w = /* @__PURE__ */ pt((g) => {
          g.target instanceof Node && g.target.contains(u.trigger) && h();
        }, "handleScroll");
        return window.addEventListener("scroll", w, { capture: !0 }), () => window.removeEventListener("scroll", w, { capture: !0 });
      }
    }, [u.trigger, h]);
    const { setContentId: y } = u;
    return He(() => (y(a), () => {
      y(void 0);
    }), [a, y]), /* @__PURE__ */ f.jsx(
      ls,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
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
            ref: x,
            style: {
              ...l.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ f.jsx(oO, { children: o }),
              s ? /* @__PURE__ */ f.jsx(Vu, { id: u.contentId, role: "tooltip", children: s }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function Ub(e, t) {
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
pt(Ub, "getExitSideFromRect");
function Kb(e, t, n = 5) {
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
pt(Kb, "getPaddedExitPoints");
function qb(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: o, y: r }
  ];
}
pt(qb, "getPointsFromRect");
function Xb(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let s = 0, a = t.length - 1; s < t.length; a = s++) {
    const i = t[s], c = t[a], l = i.x, u = i.y, d = c.x, h = c.y;
    u > r != h > r && n < (d - l) * (r - u) / (h - u) + l && (o = !o);
  }
  return o;
}
pt(Xb, "isPointInPolygon");
function Zb(e) {
  const t = e.slice();
  return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), Qb(t);
}
pt(Zb, "getHull");
function Qb(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    for (; t.length >= 2; ) {
      const s = t[t.length - 1], a = t[t.length - 2];
      if ((s.x - a.x) * (o.y - a.y) >= (s.y - a.y) * (o.x - a.x)) t.pop();
      else break;
    }
    t.push(o);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r];
    for (; n.length >= 2; ) {
      const s = n[n.length - 1], a = n[n.length - 2];
      if ((s.x - a.x) * (o.y - a.y) >= (s.y - a.y) * (o.x - a.x)) n.pop();
      else break;
    }
    n.push(o);
  }
  return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
pt(Qb, "getHullPresorted");
function Jb(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (typeof n == "string")
      for (const r of String(n).trim().split(/\s+/))
        r && t.add(r);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
pt(Jb, "concatAriaDescribedby");
function ey(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (n = ey(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function ty() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++) (e = arguments[n]) && (t = ey(e)) && (r && (r += " "), r += t);
  return r;
}
const Qp = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Jp = ty, ge = (e, t) => (n) => {
  var r;
  if ((t == null ? void 0 : t.variants) == null) return Jp(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
  const { variants: o, defaultVariants: s } = t, a = Object.keys(o).map((l) => {
    const u = n == null ? void 0 : n[l], d = s == null ? void 0 : s[l];
    if (u === null) return null;
    const h = Qp(u) || Qp(d);
    return o[l][h];
  }), i = n && Object.entries(n).reduce((l, u) => {
    let [d, h] = u;
    return h === void 0 || (l[d] = h), l;
  }, {}), c = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((l, u) => {
    let { class: d, className: h, ...p } = u;
    return Object.entries(p).every((b) => {
      let [x, y] = b;
      return Array.isArray(y) ? y.includes({
        ...s,
        ...i
      }[x]) : {
        ...s,
        ...i
      }[x] === y;
    }) ? [
      ...l,
      d,
      h
    ] : l;
  }, []);
  return Jp(e, a, c, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
}, sO = (e, t) => {
  const n = new Array(e.length + t.length);
  for (let r = 0; r < e.length; r++)
    n[r] = e[r];
  for (let r = 0; r < t.length; r++)
    n[e.length + r] = t[r];
  return n;
}, aO = (e, t) => ({
  classGroupId: e,
  validator: t
}), ny = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
  nextPart: e,
  validators: t,
  classGroupId: n
}), oc = "-", em = [], iO = "arbitrary..", cO = (e) => {
  const t = dO(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (a) => {
      if (a.startsWith("[") && a.endsWith("]"))
        return lO(a);
      const i = a.split(oc), c = i[0] === "" && i.length > 1 ? 1 : 0;
      return ry(i, c, t);
    },
    getConflictingClassGroupIds: (a, i) => {
      if (i) {
        const c = r[a], l = n[a];
        return c ? l ? sO(l, c) : c : l || em;
      }
      return n[a] || em;
    }
  };
}, ry = (e, t, n) => {
  if (e.length - t === 0)
    return n.classGroupId;
  const o = e[t], s = n.nextPart.get(o);
  if (s) {
    const l = ry(e, t + 1, s);
    if (l) return l;
  }
  const a = n.validators;
  if (a === null)
    return;
  const i = t === 0 ? e.join(oc) : e.slice(t).join(oc), c = a.length;
  for (let l = 0; l < c; l++) {
    const u = a[l];
    if (u.validator(i))
      return u.classGroupId;
  }
}, lO = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
  return r ? iO + r : void 0;
})(), dO = (e) => {
  const {
    theme: t,
    classGroups: n
  } = e;
  return uO(n, t);
}, uO = (e, t) => {
  const n = ny();
  for (const r in e) {
    const o = e[r];
    $f(o, n, r, t);
  }
  return n;
}, $f = (e, t, n, r) => {
  const o = e.length;
  for (let s = 0; s < o; s++) {
    const a = e[s];
    fO(a, t, n, r);
  }
}, fO = (e, t, n, r) => {
  if (typeof e == "string") {
    hO(e, t, n);
    return;
  }
  if (typeof e == "function") {
    pO(e, t, n, r);
    return;
  }
  mO(e, t, n, r);
}, hO = (e, t, n) => {
  const r = e === "" ? t : oy(t, e);
  r.classGroupId = n;
}, pO = (e, t, n, r) => {
  if (vO(e)) {
    $f(e(r), t, n, r);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(aO(n, e));
}, mO = (e, t, n, r) => {
  const o = Object.entries(e), s = o.length;
  for (let a = 0; a < s; a++) {
    const [i, c] = o[a];
    $f(c, oy(t, i), n, r);
  }
}, oy = (e, t) => {
  let n = e;
  const r = t.split(oc), o = r.length;
  for (let s = 0; s < o; s++) {
    const a = r[s];
    let i = n.nextPart.get(a);
    i || (i = ny(), n.nextPart.set(a, i)), n = i;
  }
  return n;
}, vO = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, gO = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const o = (s, a) => {
    n[s] = a, t++, t > e && (t = 0, r = n, n = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(s) {
      let a = n[s];
      if (a !== void 0)
        return a;
      if ((a = r[s]) !== void 0)
        return o(s, a), a;
    },
    set(s, a) {
      s in n ? n[s] = a : o(s, a);
    }
  };
}, js = "!", tm = ":", bO = [], nm = (e, t, n, r, o) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: n,
  maybePostfixModifierPosition: r,
  isExternal: o
}), yO = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: n
  } = e;
  let r = (o) => {
    const s = [];
    let a = 0, i = 0, c = 0, l;
    const u = o.length;
    for (let y = 0; y < u; y++) {
      const w = o[y];
      if (a === 0 && i === 0) {
        if (w === tm) {
          s.push(o.slice(c, y)), c = y + 1;
          continue;
        }
        if (w === "/") {
          l = y;
          continue;
        }
      }
      if (w === "[") a++;
      else if (w === "]") a--;
      else if (w === "(") i++;
      else if (w === ")") i--;
      else if (w === "\\") y++;
      else if (w === '"' || w === "'")
        for (; ++y < u; ) {
          const g = o[y];
          if (g === "\\") y++;
          else if (g === w) break;
        }
    }
    const d = s.length === 0 ? o : o.slice(c);
    let h = d, p = !1;
    d.endsWith(js) ? (h = d.slice(0, -1), p = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      d.startsWith(js) && (h = d.slice(1), p = !0)
    );
    const b = p && d.startsWith(js) ? js.length : 0, x = l && l > c ? l - c - b : void 0;
    return nm(s, p, h, x);
  };
  if (t) {
    const o = t + tm, s = r;
    r = (a) => a.startsWith(o) ? s(a.slice(o.length)) : nm(bO, !1, a, void 0, !0);
  }
  if (n) {
    const o = r;
    r = (s) => n({
      className: s,
      parseClassName: o
    });
  }
  return r;
}, xO = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((n, r) => {
    t.set(n, 1e6 + r);
  }), (n) => {
    const r = [];
    let o = [];
    for (let s = 0; s < n.length; s++) {
      const a = n[s], i = a[0] === "[", c = t.has(a);
      i || c ? (o.length > 0 && (o.sort(), r.push(...o), o = []), r.push(a)) : o.push(a);
    }
    return o.length > 0 && (o.sort(), r.push(...o)), r;
  };
}, wO = (e) => ({
  cache: gO(e.cacheSize),
  parseClassName: yO(e),
  sortModifiers: xO(e),
  postfixLookupClassGroupIds: CO(e),
  ...cO(e)
}), CO = (e) => {
  const t = /* @__PURE__ */ Object.create(null), n = e.postfixLookupClassGroups;
  if (n)
    for (let r = 0; r < n.length; r++)
      t[n[r]] = !0;
  return t;
}, SO = /\s+/, _O = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: r,
    getConflictingClassGroupIds: o,
    sortModifiers: s,
    postfixLookupClassGroupIds: a
  } = t, i = [], c = e.trim().split(SO);
  let l = "";
  for (let u = c.length - 1; u >= 0; u -= 1) {
    const d = c[u], {
      isExternal: h,
      modifiers: p,
      hasImportantModifier: b,
      baseClassName: x,
      maybePostfixModifierPosition: y
    } = n(d);
    if (h) {
      l = d + (l.length > 0 ? " " + l : l);
      continue;
    }
    let w = !!y, g;
    if (w) {
      const P = x.substring(0, y);
      g = r(P);
      const M = g && a[g] ? r(x) : void 0;
      M && M !== g && (g = M, w = !1);
    } else
      g = r(x);
    if (!g) {
      if (!w) {
        l = d + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (g = r(x), !g) {
        l = d + (l.length > 0 ? " " + l : l);
        continue;
      }
      w = !1;
    }
    const v = p.length === 0 ? "" : p.length === 1 ? p[0] : s(p).join(":"), C = b ? v + js : v, S = C + g;
    if (i.indexOf(S) > -1)
      continue;
    i.push(S);
    const _ = o(g, w);
    for (let P = 0; P < _.length; ++P) {
      const M = _[P];
      i.push(C + M);
    }
    l = d + (l.length > 0 ? " " + l : l);
  }
  return l;
}, kO = (...e) => {
  let t = 0, n, r, o = "";
  for (; t < e.length; )
    (n = e[t++]) && (r = sy(n)) && (o && (o += " "), o += r);
  return o;
}, sy = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = sy(e[r])) && (n && (n += " "), n += t);
  return n;
}, rm = (e, ...t) => {
  let n, r, o, s;
  const a = (c) => {
    const l = t.reduce((u, d) => d(u), e());
    return n = wO(l), r = n.cache.get, o = n.cache.set, s = i, i(c);
  }, i = (c) => {
    const l = r(c);
    if (l)
      return l;
    const u = _O(c, n);
    return o(c, u), u;
  };
  return s = a, (...c) => s(kO(...c));
}, PO = [], lt = (e) => {
  const t = (n) => n[e] || PO;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, ay = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, iy = /^\((?:(\w[\w-]*):)?(.+)\)$/i, EO = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, MO = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, OO = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, RO = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, cy = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, DO = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, NO = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, AO = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, mr = (e) => EO.test(e), Se = (e) => !!e && !Number.isNaN(Number(e)), Pn = (e) => !!e && Number.isInteger(Number(e)), Bl = (e) => e.endsWith("%") && Se(e.slice(0, -1)), qn = (e) => MO.test(e), ly = () => !0, IO = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (OO.test(e) || RO.test(e)) && !cy.test(e)
), TO = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  DO.test(e) && !cy.test(e)
), Wf = () => !1, jO = (e) => NO.test(e), $O = (e) => AO.test(e), WO = (e) => !ie(e) && !ce(e), FO = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), LO = (e) => dr(e, fy, Wf), ie = (e) => ay.test(e), Lr = (e) => dr(e, hy, IO), VO = (e) => dr(e, py, TO), zO = (e) => dr(e, QO, Se), BO = (e) => dr(e, vy, ly), HO = (e) => dr(e, my, Wf), GO = (e) => dr(e, dy, Wf), YO = (e) => dr(e, uy, $O), hi = (e) => dr(e, gy, jO), ce = (e) => iy.test(e), So = (e) => jr(e, hy), UO = (e) => jr(e, py, !0), KO = (e) => jr(e, my), om = (e) => jr(e, dy), qO = (e) => jr(e, fy), XO = (e) => jr(e, uy), pi = (e) => jr(e, gy, !0), ZO = (e) => jr(e, vy, !0), dr = (e, t, n) => {
  const r = ay.exec(e);
  return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, jr = (e, t, n = !1) => {
  const r = iy.exec(e);
  return r ? r[1] ? t(r[1]) : n : !1;
}, dy = (e) => e === "position" || e === "percentage", uy = (e) => e === "image" || e === "url", fy = (e) => e === "length" || e === "size" || e === "bg-size", hy = (e) => e === "length", py = (e) => e !== "color", QO = (e) => e === "number", my = (e) => e === "family-name", vy = (e) => e === "number" || e === "weight", gy = (e) => e === "shadow", sm = () => {
  const e = lt("color"), t = lt("font"), n = lt("text"), r = lt("font-weight"), o = lt("tracking"), s = lt("leading"), a = lt("breakpoint"), i = lt("container"), c = lt("spacing"), l = lt("radius"), u = lt("shadow"), d = lt("inset-shadow"), h = lt("text-shadow"), p = lt("drop-shadow"), b = lt("blur"), x = lt("perspective"), y = lt("aspect"), w = lt("ease"), g = lt("animate"), v = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], C = () => [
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
  ], S = () => [...C(), ce, ie], _ = () => ["auto", "hidden", "clip", "visible", "scroll"], P = () => ["auto", "contain", "none"], M = () => [ce, ie, c], O = () => [mr, "full", "auto", ...M()], R = () => [Pn, "none", "subgrid", ce, ie], N = () => ["auto", {
    span: ["full", Pn, ce, ie]
  }, Pn, ce, ie], I = () => [Pn, "auto", ce, ie], j = () => ["auto", "min", "max", "fr", Se, ce, ie], V = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], L = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], D = () => ["auto", ...M()], G = () => [mr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...M()], z = () => [i, mr, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...M()], B = () => [mr, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...M()], T = () => [e, ce, ie], H = () => [...C(), om, GO, {
    position: [ce, ie]
  }], E = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], W = () => ["auto", "cover", "contain", qO, LO, {
    size: [ce, ie]
  }], U = () => [Bl, So, Lr], F = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    l,
    ce,
    ie
  ], $ = () => ["", Se, So, Lr], K = () => ["solid", "dashed", "dotted", "double"], le = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], q = () => [Se, Bl, UO, VO], X = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
    ce,
    ie
  ], be = () => ["none", Se, ce, ie], ye = () => ["none", Se, ce, ie], ne = () => [Se, ce, ie], de = () => [mr, "full", ...M()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [qn],
      breakpoint: [qn],
      color: [ly],
      container: [qn],
      "drop-shadow": [qn],
      ease: ["in", "out", "in-out"],
      font: [WO],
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
        aspect: ["auto", "square", mr, ie, ce, y]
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
        "@container": ["", "normal", "size", ce, ie]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [FO],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Se, "auto", ie, ce, i]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": v()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": v()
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
        contain: ["none", "content", "strict", ce, ie]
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
        object: S()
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
        overscroll: P()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": P()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": P()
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
        z: [Pn, "auto", ce, ie]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [mr, "full", "auto", i, ...M()]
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
        flex: [Se, mr, "auto", "initial", "none", ce, ie]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Se, ce, ie]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Se, ce, ie]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Pn, "first", "last", "none", ce, ie]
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
        col: N()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": I()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": I()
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
        row: N()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": I()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": I()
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
        "auto-cols": j()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": j()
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
        w: [i, "screen", ...G()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          i,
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
          i,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [a]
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
        text: ["base", n, So, Lr]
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
        font: [r, ZO, BO]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Bl, ce, ie]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [KO, HO, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [ce, ie]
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
        tracking: [o, ce, ie]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Se, "none", ce, ie]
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
        "list-image": ["none", ce, ie]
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
        list: ["disc", "decimal", "none", ce, ie]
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
        placeholder: T()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: T()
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
        decoration: [...K(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Se, "from-font", "auto", So, om, Lr]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: T()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [Se, "auto", ce, ie]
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
        tab: [Pn, ce, ie]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ce, ie]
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
        content: ["none", ce, ie]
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
        bg: E()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: W()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Pn, ce, ie],
          radial: ["", ce, ie],
          conic: ["", Pn, ce, ie]
        }, XO, YO]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: T()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: U()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: U()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: U()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: T()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: T()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: T()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: F()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": F()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": F()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": F()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": F()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": F()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": F()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": F()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": F()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": F()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": F()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": F()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": F()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": F()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": F()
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
        border: [...K(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...K(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: T()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": T()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": T()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": T()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": T()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": T()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": T()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": T()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": T()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": T()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": T()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: T()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...K(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Se, ce, ie]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Se, So, Lr]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: T()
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
          pi,
          hi
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: T()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", d, pi, hi]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": T()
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
        ring: T()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Se, Lr]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": T()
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
        "inset-ring": T()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", h, pi, hi]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": T()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [Se, ce, ie]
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
        "mask-linear": [Se, ce, ie]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": q()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": q()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": T()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": T()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": q()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": q()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": T()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": T()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": q()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": q()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": T()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": T()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": q()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": q()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": T()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": T()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": q()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": q()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": T()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": T()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": q()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": q()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": T()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": T()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": q()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": q()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": T()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": T()
      }],
      "mask-image-radial": [{
        "mask-radial": [ce, ie]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": q()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": q()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": T()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": T()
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
        "mask-radial-at": S()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Se, ce, ie]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": q()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": q()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": T()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": T()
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
        mask: E()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: W()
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
        mask: ["none", ce, ie]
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
          ie
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: X()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [Se, ce, ie]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Se, ce, ie]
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
          pi,
          hi
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": T()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", Se, ce, ie]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Se, ce, ie]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Se, ce, ie]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Se, ce, ie]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Se, ce, ie]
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
          ie
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": X()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [Se, ce, ie]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Se, ce, ie]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Se, ce, ie]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Se, ce, ie]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Se, ce, ie]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Se, ce, ie]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Se, ce, ie]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Se, ce, ie]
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", ce, ie]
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
        duration: [Se, "initial", ce, ie]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", w, ce, ie]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Se, ce, ie]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", g, ce, ie]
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
        perspective: [x, ce, ie]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": S()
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
        transform: [ce, ie, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: S()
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
        zoom: [Pn, ce, ie]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: T()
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
        caret: T()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ce, ie]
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
        "scrollbar-thumb": T()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": T()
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
        "will-change": ["auto", "scroll", "contents", "transform", ce, ie]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...T()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Se, So, Lr, zO]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...T()]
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
}, JO = (e, {
  cacheSize: t,
  prefix: n,
  experimentalParseClassName: r,
  extend: o = {},
  override: s = {}
}) => (Ao(e, "cacheSize", t), Ao(e, "prefix", n), Ao(e, "experimentalParseClassName", r), mi(e.theme, s.theme), mi(e.classGroups, s.classGroups), mi(e.conflictingClassGroups, s.conflictingClassGroups), mi(e.conflictingClassGroupModifiers, s.conflictingClassGroupModifiers), Ao(e, "postfixLookupClassGroups", s.postfixLookupClassGroups), Ao(e, "orderSensitiveModifiers", s.orderSensitiveModifiers), vi(e.theme, o.theme), vi(e.classGroups, o.classGroups), vi(e.conflictingClassGroups, o.conflictingClassGroups), vi(e.conflictingClassGroupModifiers, o.conflictingClassGroupModifiers), Hd(e, o, "postfixLookupClassGroups"), Hd(e, o, "orderSensitiveModifiers"), e), Ao = (e, t, n) => {
  n !== void 0 && (e[t] = n);
}, mi = (e, t) => {
  if (t)
    for (const n in t)
      Ao(e, n, t[n]);
}, vi = (e, t) => {
  if (t)
    for (const n in t)
      Hd(e, t, n);
}, Hd = (e, t, n) => {
  const r = t[n];
  r !== void 0 && (e[n] = e[n] ? e[n].concat(r) : r);
}, eR = (e, ...t) => typeof e == "function" ? rm(sm, e, ...t) : rm(() => JO(sm(), e), ...t), tR = [
  "xxxs",
  "xxs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "xxl",
  "xxxl"
], nR = eR({
  extend: {
    theme: {
      spacing: [...tR]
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
}), A = (...e) => nR(ty(e)), bt = (e, t = {}) => {
  if (!e) return null;
  const { size: n = 16, className: r } = t;
  if (typeof e == "function") {
    const o = e;
    return k.createElement(o, { size: n, className: r });
  }
  if (typeof e == "object" && e && "$$typeof" in e && "render" in e && typeof e.render == "function") {
    const o = e;
    return k.createElement(o, { size: n, className: r });
  }
  return e;
}, by = (e, t) => {
  if (typeof e == "string" || typeof e == "number") return e;
  if (e !== null && typeof e == "object" && "id" in e) {
    const { id: n } = e;
    if (typeof n == "string" || typeof n == "number") return n;
  }
  throw new Error(
    `${t}: values must be strings, numbers, or objects with a string or number \`id\`. Pass \`getItemValue\` for any other shape.`
  );
}, rR = ge(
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
), oR = ge(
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
), sc = k.forwardRef(
  ({
    children: e,
    onSelect: t,
    disabled: n,
    intent: r = "default",
    icon: o,
    className: s,
    asChild: a = !1,
    ...i
  }, c) => {
    const l = {
      ref: c,
      asChild: a,
      className: A(oR({ intent: r }), s),
      ...i
    };
    return t !== void 0 && (l.onSelect = t), n !== void 0 && (l.disabled = n), a ? /* @__PURE__ */ f.jsx(zp, { ...l, children: e }) : /* @__PURE__ */ f.jsxs(zp, { ...l, children: [
      bt(o, { size: 16, className: "mr-xs" }),
      e
    ] });
  }
);
sc.displayName = "DropdownItem";
const sR = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  OP,
  {
    ref: n,
    className: A(
      "border-divider-default -mx-xxs my-0 h-px border-b",
      e
    ),
    ...t
  }
));
sR.displayName = "DropdownSeparator";
const aR = k.forwardRef(({ children: e, className: t, ...n }, r) => /* @__PURE__ */ f.jsx(
  MP,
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
aR.displayName = "DropdownLabel";
const ol = k.forwardRef(({ className: e, size: t, sideOffset: n = 4, ...r }, o) => /* @__PURE__ */ f.jsx(kP, { children: /* @__PURE__ */ f.jsx(
  EP,
  {
    ref: o,
    className: A(rR({ size: t }), e),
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
  return t !== void 0 && (s.open = t), n !== void 0 && (s.onOpenChange = n), /* @__PURE__ */ f.jsx(CP, { ...s, children: e });
};
sl.displayName = "Dropdown";
const al = k.forwardRef(({ className: e, asChild: t = !1, ...n }, r) => /* @__PURE__ */ f.jsx(
  _P,
  {
    ref: r,
    asChild: t,
    className: e,
    ...n
  }
));
al.displayName = "DropdownTrigger";
const W7 = ({
  userName: e,
  loggedAsRole: t,
  children: n,
  className: r = ""
}) => /* @__PURE__ */ f.jsx("div", { className: r, children: /* @__PURE__ */ f.jsxs(sl, { children: [
  /* @__PURE__ */ f.jsx(
    al,
    {
      asChild: !0,
      className: `rounded-sm bg-surface-tertiary ring-interactive-focused
            cursor-pointer hover:ring-4 data-[state=open]:ring-4`,
      children: /* @__PURE__ */ f.jsxs("div", { className: "group gap-0.5 h-6.5 py-0 px-2 flex items-center", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "gap-0.5 flex flex-1 items-center", children: [
          /* @__PURE__ */ f.jsx(V2, { size: 16, className: "flex-[0_0_16px]" }),
          /* @__PURE__ */ f.jsx("span", { className: "text-sm text-body-primary", children: e })
        ] }),
        /* @__PURE__ */ f.jsx(
          Ra,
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
] }) }), yy = k.forwardRef(
  ({
    type: e = "multiple",
    collapsible: t = !0,
    value: n,
    defaultValue: r,
    onValueChange: o,
    ...s
  }, a) => e === "single" ? /* @__PURE__ */ f.jsx(
    gp,
    {
      ref: a,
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
    gp,
    {
      ref: a,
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
yy.displayName = "Accordion";
const xy = k.forwardRef(
  ({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
    UC,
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
xy.displayName = "AccordionItem";
const wy = k.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx(qC, { className: "flex", children: /* @__PURE__ */ f.jsxs(
  XC,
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
        Ra,
        {
          size: 22,
          className: `text-shape-primary shrink-0 transition-transform
          duration-200`
        }
      )
    ]
  }
) }));
wy.displayName = "AccordionTrigger";
const Cy = k.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx(
  QC,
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
Cy.displayName = "AccordionContent";
const F7 = Object.assign(yy, {
  Item: xy,
  Trigger: wy,
  Content: Cy
}), am = ge(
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
), iR = k.forwardRef(
  ({
    intent: e = "default",
    icon: t,
    className: n,
    children: r,
    asChild: o = !1,
    ...s
  }, a) => {
    const c = t || (e === "danger" ? H2 : void 0);
    return o ? /* @__PURE__ */ f.jsx(
      ao,
      {
        className: A(am({ intent: e }), n),
        ref: a,
        ...s,
        children: r
      }
    ) : /* @__PURE__ */ f.jsxs(
      "span",
      {
        className: A(am({ intent: e }), n),
        ref: a,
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
iR.displayName = "Badge";
const cR = ge("gap-xxs flex items-center", {
  variants: {
    size: {
      sm: "text-sm",
      md: "text-md"
    }
  },
  defaultVariants: {
    size: "sm"
  }
}), gi = ge(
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
), lR = ge("text-shape-primary flex-shrink-0", {
  variants: {
    size: {
      sm: "size-4",
      md: "size-5"
    }
  },
  defaultVariants: {
    size: "sm"
  }
}), dR = k.forwardRef(
  ({
    items: e,
    size: t,
    separator: n = Tu,
    maxItems: r,
    className: o,
    "aria-label": s = "breadcrumb",
    ...a
  }, i) => {
    let c = e;
    if (r && e.length > r) {
      const l = e[0], u = e.slice(-(r - 1));
      c = [l, { label: "…" }, ...u];
    }
    return /* @__PURE__ */ f.jsx(
      "nav",
      {
        ref: i,
        "aria-label": s,
        className: A(cR({ size: t }), o),
        ...a,
        children: /* @__PURE__ */ f.jsx("ol", { className: "gap-xxs m-0 p-0 min-w-0 flex list-none items-center", children: c.map((l, u) => {
          const d = u === c.length - 1, h = l.label === "…";
          return /* @__PURE__ */ f.jsxs(k.Fragment, { children: [
            /* @__PURE__ */ f.jsx("li", { className: "min-w-0 flex items-center", children: h ? /* @__PURE__ */ f.jsx(
              "span",
              {
                className: A(gi({ isActive: !0 })),
                children: l.label
              }
            ) : l.asChild ? /* @__PURE__ */ f.jsx(
              ao,
              {
                onClick: l.onClick,
                className: A(
                  gi({ isActive: d })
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
                  gi({ isActive: d })
                ),
                "aria-current": d ? "page" : void 0,
                children: l.label
              }
            ) : /* @__PURE__ */ f.jsx(
              "span",
              {
                className: A(gi({ isActive: !0 })),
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
                    className: A(lR({ size: t }))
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
dR.displayName = "Breadcrumbs";
const uR = ge(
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
), Sy = k.forwardRef(
  ({
    value: e,
    max: t = 100,
    indeterminate: n = !1,
    size: r = "sm",
    className: o,
    ...s
  }, a) => /* @__PURE__ */ f.jsx(
    YP,
    {
      ref: a,
      className: A(uR({ size: r }), o),
      value: e,
      max: t,
      ...s,
      children: /* @__PURE__ */ f.jsx(
        KP,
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
Sy.displayName = "ProgressIndicator.Linear";
const fR = ge("flex items-center", {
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
}), hR = {
  sm: "h-5 w-5",
  md: "h-9 w-9"
}, ac = {
  sm: 12,
  md: 10
}, im = {
  sm: (50 - ac.sm / 2).toString(),
  md: (50 - ac.md / 2).toString()
}, _y = k.forwardRef(
  ({ layout: e = "row", size: t = "md", children: n, className: r, ...o }, s) => /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: s,
      role: "status",
      className: A(fR({ size: t, layout: e }), r),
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
            className: A(hR[t], "animate-spin text-transparent"),
            children: [
              /* @__PURE__ */ f.jsx(
                "circle",
                {
                  cx: "50",
                  cy: "50",
                  r: im[t],
                  stroke: "var(--token-color-shape-accent-gray-pale)",
                  strokeWidth: ac[t]
                }
              ),
              /* @__PURE__ */ f.jsx(
                "circle",
                {
                  cx: "50",
                  cy: "50",
                  r: im[t],
                  stroke: "var(--token-color-shape-interactive-primary-default)",
                  strokeWidth: ac[t],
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
_y.displayName = "ProgressIndicator.Circular";
const il = {
  Linear: Sy,
  Circular: _y
}, Hl = ge(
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
), bi = ge("", {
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
}), qe = k.forwardRef(
  ({
    intent: e,
    size: t,
    className: n,
    icon: r,
    trailingIcon: o,
    asChild: s = !1,
    loading: a = !1,
    danger: i = !1,
    children: c,
    ...l
  }, u) => {
    const d = s ? ao : "button", h = !!((r || o) && !c && !(r && o)), p = !!(c && !r && !o), b = a || l.disabled;
    return a ? /* @__PURE__ */ f.jsxs(
      d,
      {
        ref: u,
        className: A(
          Hl({ intent: e, size: t, iconOnly: h, textOnly: p, danger: i }),
          "relative",
          n
        ),
        ...l,
        disabled: b,
        children: [
          /* @__PURE__ */ f.jsxs("span", { className: "gap-xxs invisible flex items-center", children: [
            bt(r, {
              className: A(
                bi({ size: t, iconOnly: h, text: e === "text" })
              )
            }),
            c,
            bt(o, {
              className: A(
                bi({ size: t, iconOnly: h, text: e === "text" })
              )
            })
          ] }),
          /* @__PURE__ */ f.jsx("span", { className: "inset-0 absolute flex items-center justify-center", children: /* @__PURE__ */ f.jsx(il.Circular, { size: "sm", layout: "row" }) })
        ]
      }
    ) : r || o ? /* @__PURE__ */ f.jsxs(
      d,
      {
        ref: u,
        className: A(
          Hl({ intent: e, size: t, iconOnly: h, textOnly: p, danger: i }),
          n
        ),
        ...l,
        disabled: b,
        children: [
          bt(r, {
            className: A(
              bi({ size: t, iconOnly: h, text: e === "text" })
            )
          }),
          c,
          bt(o, {
            className: A(
              bi({ size: t, iconOnly: h, text: e === "text" })
            )
          })
        ]
      }
    ) : /* @__PURE__ */ f.jsx(
      d,
      {
        ref: u,
        className: A(
          Hl({ intent: e, size: t, textOnly: p, danger: i }),
          n
        ),
        children: c,
        ...l,
        disabled: b
      }
    );
  }
);
qe.displayName = "Button";
function pR(e, t, n = "long") {
  return new Intl.DateTimeFormat("en-US", {
    // Enforces engine to render the time. Without the option JavaScriptCore omits it.
    hour: "numeric",
    timeZone: e,
    timeZoneName: n
  }).format(t).split(/\s/g).slice(2).join(" ");
}
const Gl = {}, $s = {};
function Zr(e, t) {
  try {
    const r = (Gl[e] || (Gl[e] = new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      timeZoneName: "longOffset"
    }).format))(t).split("GMT")[1];
    return r in $s ? $s[r] : cm(r, r.split(":"));
  } catch {
    if (e in $s) return $s[e];
    const n = e == null ? void 0 : e.match(mR);
    return n ? cm(e, n.slice(1)) : NaN;
  }
}
const mR = /([+-]\d\d):?(\d\d)?/;
function cm(e, t) {
  const n = +(t[0] || 0), r = +(t[1] || 0), o = +(t[2] || 0) / 60;
  return $s[e] = n * 60 + r > 0 ? n * 60 + r + o : n * 60 - r - o;
}
class In extends Date {
  //#region static
  constructor(...t) {
    super(), t.length > 1 && typeof t[t.length - 1] == "string" && (this.timeZone = t.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(Zr(this.timeZone, this)) ? this.setTime(NaN) : t.length ? typeof t[0] == "number" && (t.length === 1 || t.length === 2 && typeof t[1] != "number") ? this.setTime(t[0]) : typeof t[0] == "string" ? this.setTime(+new Date(t[0])) : t[0] instanceof Date ? this.setTime(+t[0]) : (this.setTime(+new Date(...t)), ky(this), Gd(this)) : this.setTime(Date.now());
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
    const t = -Zr(this.timeZone, this);
    return t > 0 ? Math.floor(t) : Math.ceil(t);
  }
  //#endregion
  //#region time
  setTime(t) {
    return Date.prototype.setTime.apply(this, arguments), Gd(this), +this;
  }
  //#endregion
  //#region date-fns integration
  [Symbol.for("constructDateFrom")](t) {
    return new In(+new Date(t), this.timeZone);
  }
  //#endregion
}
const lm = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
  if (!lm.test(e)) return;
  const t = e.replace(lm, "$1UTC");
  In.prototype[t] && (e.startsWith("get") ? In.prototype[e] = function() {
    return this.internal[t]();
  } : (In.prototype[e] = function() {
    return Date.prototype[t].apply(this.internal, arguments), vR(this), +this;
  }, In.prototype[t] = function() {
    return Date.prototype[t].apply(this, arguments), Gd(this), +this;
  }));
});
function Gd(e) {
  e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-Zr(e.timeZone, e) * 60));
}
function vR(e) {
  Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), ky(e);
}
function ky(e) {
  const t = Zr(e.timeZone, e), n = t > 0 ? Math.floor(t) : Math.ceil(t), r = /* @__PURE__ */ new Date(+e);
  r.setUTCHours(r.getUTCHours() - 1);
  const o = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), s = -(/* @__PURE__ */ new Date(+r)).getTimezoneOffset(), a = o - s, i = Date.prototype.getHours.apply(e) !== e.internal.getUTCHours();
  a && i && e.internal.setUTCMinutes(e.internal.getUTCMinutes() + a);
  const c = o - n;
  c && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + c);
  const l = /* @__PURE__ */ new Date(+e);
  l.setUTCSeconds(0);
  const u = o > 0 ? l.getSeconds() : (l.getSeconds() - 60) % 60, d = Math.round(-(Zr(e.timeZone, e) * 60)) % 60;
  (d || u) && (e.internal.setUTCSeconds(e.internal.getUTCSeconds() + d), Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + d + u));
  const h = Zr(e.timeZone, e), p = h > 0 ? Math.floor(h) : Math.ceil(h), x = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - p, y = p !== n, w = x - c;
  if (y && w) {
    Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + w);
    const g = Zr(e.timeZone, e), v = g > 0 ? Math.floor(g) : Math.ceil(g), C = p - v;
    C && (e.internal.setUTCMinutes(e.internal.getUTCMinutes() + C), Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + C));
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
    return `${t} GMT${n}${r}${o} (${pR(this.timeZone, this)})`;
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
const Py = 6048e5, gR = 864e5, dm = Symbol.for("constructDateFrom");
function at(e, t) {
  return typeof e == "function" ? e(t) : e && typeof e == "object" && dm in e ? e[dm](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Le(e, t) {
  return at(t || e, e);
}
function Ey(e, t, n) {
  const r = Le(e, n == null ? void 0 : n.in);
  return isNaN(t) ? at(e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
function My(e, t, n) {
  const r = Le(e, n == null ? void 0 : n.in);
  if (isNaN(t)) return at(e, NaN);
  if (!t)
    return r;
  const o = r.getDate(), s = at(e, r.getTime());
  s.setMonth(r.getMonth() + t + 1, 0);
  const a = s.getDate();
  return o >= a ? s : (r.setFullYear(
    s.getFullYear(),
    s.getMonth(),
    o
  ), r);
}
let bR = {};
function Va() {
  return bR;
}
function Jo(e, t) {
  var i, c, l, u;
  const n = Va(), r = (t == null ? void 0 : t.weekStartsOn) ?? ((c = (i = t == null ? void 0 : t.locale) == null ? void 0 : i.options) == null ? void 0 : c.weekStartsOn) ?? n.weekStartsOn ?? ((u = (l = n.locale) == null ? void 0 : l.options) == null ? void 0 : u.weekStartsOn) ?? 0, o = Le(e, t == null ? void 0 : t.in), s = o.getDay(), a = (s < r ? 7 : 0) + s - r;
  return o.setDate(o.getDate() - a), o.setHours(0, 0, 0, 0), o;
}
function ga(e, t) {
  return Jo(e, { ...t, weekStartsOn: 1 });
}
function Oy(e, t) {
  const n = Le(e, t == null ? void 0 : t.in), r = n.getFullYear(), o = at(n, 0);
  o.setFullYear(r + 1, 0, 4), o.setHours(0, 0, 0, 0);
  const s = ga(o), a = at(n, 0);
  a.setFullYear(r, 0, 4), a.setHours(0, 0, 0, 0);
  const i = ga(a);
  return n.getTime() >= s.getTime() ? r + 1 : n.getTime() >= i.getTime() ? r : r - 1;
}
function um(e) {
  const t = Le(e), n = new Date(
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
function ms(e, ...t) {
  const n = at.bind(
    null,
    t.find((r) => typeof r == "object")
  );
  return t.map(n);
}
function ba(e, t) {
  const n = Le(e, t == null ? void 0 : t.in);
  return n.setHours(0, 0, 0, 0), n;
}
function Ff(e, t, n) {
  const [r, o] = ms(
    n == null ? void 0 : n.in,
    e,
    t
  ), s = ba(r), a = ba(o), i = +s - um(s), c = +a - um(a);
  return Math.round((i - c) / gR);
}
function yR(e, t) {
  const n = Oy(e, t), r = at(e, 0);
  return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), ga(r);
}
function xR(e, t, n) {
  return Ey(e, t * 7, n);
}
function wR(e, t, n) {
  return My(e, t * 12, n);
}
function CR(e, t) {
  let n, r = t == null ? void 0 : t.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = at.bind(null, o));
    const s = Le(o, r);
    (!n || n < s || isNaN(+s)) && (n = s);
  }), at(r, n || NaN);
}
function SR(e, t) {
  let n, r = t == null ? void 0 : t.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = at.bind(null, o));
    const s = Le(o, r);
    (!n || n > s || isNaN(+s)) && (n = s);
  }), at(r, n || NaN);
}
function _R(e, t, n) {
  const [r, o] = ms(
    n == null ? void 0 : n.in,
    e,
    t
  );
  return +ba(r) == +ba(o);
}
function Ry(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function kR(e) {
  return !(!Ry(e) && typeof e != "number" || isNaN(+Le(e)));
}
function Dy(e, t, n) {
  const [r, o] = ms(
    n == null ? void 0 : n.in,
    e,
    t
  ), s = r.getFullYear() - o.getFullYear(), a = r.getMonth() - o.getMonth();
  return s * 12 + a;
}
function PR(e, t) {
  const n = Le(e, t == null ? void 0 : t.in), r = n.getMonth();
  return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
function Ny(e, t) {
  const [n, r] = ms(e, t.start, t.end);
  return { start: n, end: r };
}
function ER(e, t) {
  const { start: n, end: r } = Ny(t == null ? void 0 : t.in, e);
  let o = +n > +r;
  const s = o ? +n : +r, a = o ? r : n;
  a.setHours(0, 0, 0, 0), a.setDate(1);
  let i = 1;
  const c = [];
  for (; +a <= s; )
    c.push(at(n, a)), a.setMonth(a.getMonth() + i);
  return o ? c.reverse() : c;
}
function MR(e, t) {
  const n = Le(e, t == null ? void 0 : t.in);
  return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
function OR(e, t) {
  const n = Le(e, t == null ? void 0 : t.in), r = n.getFullYear();
  return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
function Ay(e, t) {
  const n = Le(e, t == null ? void 0 : t.in);
  return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function RR(e, t) {
  const { start: n, end: r } = Ny(t == null ? void 0 : t.in, e);
  let o = +n > +r;
  const s = o ? +n : +r, a = o ? r : n;
  a.setHours(0, 0, 0, 0), a.setMonth(0, 1);
  let i = 1;
  const c = [];
  for (; +a <= s; )
    c.push(at(n, a)), a.setFullYear(a.getFullYear() + i);
  return o ? c.reverse() : c;
}
function Iy(e, t) {
  var i, c, l, u;
  const n = Va(), r = (t == null ? void 0 : t.weekStartsOn) ?? ((c = (i = t == null ? void 0 : t.locale) == null ? void 0 : i.options) == null ? void 0 : c.weekStartsOn) ?? n.weekStartsOn ?? ((u = (l = n.locale) == null ? void 0 : l.options) == null ? void 0 : u.weekStartsOn) ?? 0, o = Le(e, t == null ? void 0 : t.in), s = o.getDay(), a = (s < r ? -7 : 0) + 6 - (s - r);
  return o.setDate(o.getDate() + a), o.setHours(23, 59, 59, 999), o;
}
function DR(e, t) {
  return Iy(e, { ...t, weekStartsOn: 1 });
}
const NR = {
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
}, AR = (e, t, n) => {
  let r;
  const o = NR[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n != null && n.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function Ko(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const IR = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, TR = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, jR = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, $R = {
  date: Ko({
    formats: IR,
    defaultWidth: "full"
  }),
  time: Ko({
    formats: TR,
    defaultWidth: "full"
  }),
  dateTime: Ko({
    formats: jR,
    defaultWidth: "full"
  })
}, WR = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, FR = (e, t, n, r) => WR[e];
function Dn(e) {
  return (t, n) => {
    const r = n != null && n.context ? String(n.context) : "standalone";
    let o;
    if (r === "formatting" && e.formattingValues) {
      const a = e.defaultFormattingWidth || e.defaultWidth, i = n != null && n.width ? String(n.width) : a;
      o = e.formattingValues[i] || e.formattingValues[a];
    } else {
      const a = e.defaultWidth, i = n != null && n.width ? String(n.width) : e.defaultWidth;
      o = e.values[i] || e.values[a];
    }
    const s = e.argumentCallback ? e.argumentCallback(t) : t;
    return o[s];
  };
}
const LR = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, VR = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, zR = {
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
}, BR = {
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
}, HR = {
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
}, GR = {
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
}, YR = (e, t) => {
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
}, UR = {
  ordinalNumber: YR,
  era: Dn({
    values: LR,
    defaultWidth: "wide"
  }),
  quarter: Dn({
    values: VR,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: Dn({
    values: zR,
    defaultWidth: "wide"
  }),
  day: Dn({
    values: BR,
    defaultWidth: "wide"
  }),
  dayPeriod: Dn({
    values: HR,
    defaultWidth: "wide",
    formattingValues: GR,
    defaultFormattingWidth: "wide"
  })
};
function Nn(e) {
  return (t, n = {}) => {
    const r = n.width, o = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], s = t.match(o);
    if (!s)
      return null;
    const a = s[0], i = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(i) ? qR(i, (d) => d.test(a)) : (
      // [TODO] -- I challenge you to fix the type
      KR(i, (d) => d.test(a))
    );
    let l;
    l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      n.valueCallback(l)
    ) : l;
    const u = t.slice(a.length);
    return { value: l, rest: u };
  };
}
function KR(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function qR(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function Ty(e) {
  return (t, n = {}) => {
    const r = t.match(e.matchPattern);
    if (!r) return null;
    const o = r[0], s = t.match(e.parsePattern);
    if (!s) return null;
    let a = e.valueCallback ? e.valueCallback(s[0]) : s[0];
    a = n.valueCallback ? n.valueCallback(a) : a;
    const i = t.slice(o.length);
    return { value: a, rest: i };
  };
}
const XR = /^(\d+)(th|st|nd|rd)?/i, ZR = /\d+/i, QR = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, JR = {
  any: [/^b/i, /^(a|c)/i]
}, eD = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, tD = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, nD = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, rD = {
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
}, oD = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, sD = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, aD = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, iD = {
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
}, cD = {
  ordinalNumber: Ty({
    matchPattern: XR,
    parsePattern: ZR,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: Nn({
    matchPatterns: QR,
    defaultMatchWidth: "wide",
    parsePatterns: JR,
    defaultParseWidth: "any"
  }),
  quarter: Nn({
    matchPatterns: eD,
    defaultMatchWidth: "wide",
    parsePatterns: tD,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: Nn({
    matchPatterns: nD,
    defaultMatchWidth: "wide",
    parsePatterns: rD,
    defaultParseWidth: "any"
  }),
  day: Nn({
    matchPatterns: oD,
    defaultMatchWidth: "wide",
    parsePatterns: sD,
    defaultParseWidth: "any"
  }),
  dayPeriod: Nn({
    matchPatterns: aD,
    defaultMatchWidth: "any",
    parsePatterns: iD,
    defaultParseWidth: "any"
  })
}, Io = {
  code: "en-US",
  formatDistance: AR,
  formatLong: $R,
  formatRelative: FR,
  localize: UR,
  match: cD,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function lD(e, t) {
  const n = Le(e, t == null ? void 0 : t.in);
  return Ff(n, Ay(n)) + 1;
}
function Lf(e, t) {
  const n = Le(e, t == null ? void 0 : t.in), r = +ga(n) - +yR(n);
  return Math.round(r / Py) + 1;
}
function jy(e, t) {
  var u, d, h, p;
  const n = Le(e, t == null ? void 0 : t.in), r = n.getFullYear(), o = Va(), s = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((d = (u = t == null ? void 0 : t.locale) == null ? void 0 : u.options) == null ? void 0 : d.firstWeekContainsDate) ?? o.firstWeekContainsDate ?? ((p = (h = o.locale) == null ? void 0 : h.options) == null ? void 0 : p.firstWeekContainsDate) ?? 1, a = at((t == null ? void 0 : t.in) || e, 0);
  a.setFullYear(r + 1, 0, s), a.setHours(0, 0, 0, 0);
  const i = Jo(a, t), c = at((t == null ? void 0 : t.in) || e, 0);
  c.setFullYear(r, 0, s), c.setHours(0, 0, 0, 0);
  const l = Jo(c, t);
  return +n >= +i ? r + 1 : +n >= +l ? r : r - 1;
}
function dD(e, t) {
  var i, c, l, u;
  const n = Va(), r = (t == null ? void 0 : t.firstWeekContainsDate) ?? ((c = (i = t == null ? void 0 : t.locale) == null ? void 0 : i.options) == null ? void 0 : c.firstWeekContainsDate) ?? n.firstWeekContainsDate ?? ((u = (l = n.locale) == null ? void 0 : l.options) == null ? void 0 : u.firstWeekContainsDate) ?? 1, o = jy(e, t), s = at((t == null ? void 0 : t.in) || e, 0);
  return s.setFullYear(o, 0, r), s.setHours(0, 0, 0, 0), Jo(s, t);
}
function Vf(e, t) {
  const n = Le(e, t == null ? void 0 : t.in), r = +Jo(n, t) - +dD(n, t);
  return Math.round(r / Py) + 1;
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
}, fm = {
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
    const o = jy(e, r), s = o > 0 ? o : 1 - o;
    if (t === "YY") {
      const a = s % 100;
      return Te(a, 2);
    }
    return t === "Yo" ? n.ordinalNumber(s, { unit: "year" }) : Te(s, t.length);
  },
  // ISO week-numbering year
  R: function(e, t) {
    const n = Oy(e);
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
    const o = Vf(e, r);
    return t === "wo" ? n.ordinalNumber(o, { unit: "week" }) : Te(o, t.length);
  },
  // ISO week of year
  I: function(e, t, n) {
    const r = Lf(e);
    return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : Te(r, t.length);
  },
  // Day of the month
  d: function(e, t, n) {
    return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : vr.d(e, t);
  },
  // Day of year
  D: function(e, t, n) {
    const r = lD(e);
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
        return pm(r);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XX`
      case "XXXX":
      case "XX":
        return zr(r);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XXX`
      case "XXXXX":
      case "XXX":
      // Hours and minutes with `:` delimiter
      default:
        return zr(r, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      // Hours and optional minutes
      case "x":
        return pm(r);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xx`
      case "xxxx":
      case "xx":
        return zr(r);
      // Hours, minutes and optional seconds with `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xxx`
      case "xxxxx":
      case "xxx":
      // Hours and minutes with `:` delimiter
      default:
        return zr(r, ":");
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
        return "GMT" + hm(r, ":");
      // Long
      case "OOOO":
      default:
        return "GMT" + zr(r, ":");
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
        return "GMT" + hm(r, ":");
      // Long
      case "zzzz":
      default:
        return "GMT" + zr(r, ":");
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
function hm(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = Math.trunc(r / 60), s = r % 60;
  return s === 0 ? n + String(o) : n + String(o) + t + Te(s, 2);
}
function pm(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + Te(Math.abs(e) / 60, 2) : zr(e, t);
}
function zr(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = Te(Math.trunc(r / 60), 2), s = Te(r % 60, 2);
  return n + o + t + s;
}
const mm = (e, t) => {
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
}, $y = (e, t) => {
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
}, uD = (e, t) => {
  const n = e.match(/(P+)(p+)?/) || [], r = n[1], o = n[2];
  if (!o)
    return mm(e, t);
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
  return s.replace("{{date}}", mm(r, t)).replace("{{time}}", $y(o, t));
}, fD = {
  p: $y,
  P: uD
}, hD = /^D+$/, pD = /^Y+$/, mD = ["D", "DD", "YY", "YYYY"];
function vD(e) {
  return hD.test(e);
}
function gD(e) {
  return pD.test(e);
}
function bD(e, t, n) {
  const r = yD(e, t, n);
  if (console.warn(r), mD.includes(e)) throw new RangeError(r);
}
function yD(e, t, n) {
  const r = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const xD = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, wD = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, CD = /^'([^]*?)'?$/, SD = /''/g, _D = /[a-zA-Z]/;
function Ws(e, t, n) {
  var u, d, h, p, b, x, y, w;
  const r = Va(), o = (n == null ? void 0 : n.locale) ?? r.locale ?? Io, s = (n == null ? void 0 : n.firstWeekContainsDate) ?? ((d = (u = n == null ? void 0 : n.locale) == null ? void 0 : u.options) == null ? void 0 : d.firstWeekContainsDate) ?? r.firstWeekContainsDate ?? ((p = (h = r.locale) == null ? void 0 : h.options) == null ? void 0 : p.firstWeekContainsDate) ?? 1, a = (n == null ? void 0 : n.weekStartsOn) ?? ((x = (b = n == null ? void 0 : n.locale) == null ? void 0 : b.options) == null ? void 0 : x.weekStartsOn) ?? r.weekStartsOn ?? ((w = (y = r.locale) == null ? void 0 : y.options) == null ? void 0 : w.weekStartsOn) ?? 0, i = Le(e, n == null ? void 0 : n.in);
  if (!kR(i))
    throw new RangeError("Invalid time value");
  let c = t.match(wD).map((g) => {
    const v = g[0];
    if (v === "p" || v === "P") {
      const C = fD[v];
      return C(g, o.formatLong);
    }
    return g;
  }).join("").match(xD).map((g) => {
    if (g === "''")
      return { isToken: !1, value: "'" };
    const v = g[0];
    if (v === "'")
      return { isToken: !1, value: kD(g) };
    if (fm[v])
      return { isToken: !0, value: g };
    if (v.match(_D))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + v + "`"
      );
    return { isToken: !1, value: g };
  });
  o.localize.preprocessor && (c = o.localize.preprocessor(i, c));
  const l = {
    firstWeekContainsDate: s,
    weekStartsOn: a,
    locale: o
  };
  return c.map((g) => {
    if (!g.isToken) return g.value;
    const v = g.value;
    (!(n != null && n.useAdditionalWeekYearTokens) && gD(v) || !(n != null && n.useAdditionalDayOfYearTokens) && vD(v)) && bD(v, t, String(e));
    const C = fm[v[0]];
    return C(i, v, o.localize, l);
  }).join("");
}
function kD(e) {
  const t = e.match(CD);
  return t ? t[1].replace(SD, "'") : e;
}
function PD(e, t) {
  const n = Le(e, t == null ? void 0 : t.in), r = n.getFullYear(), o = n.getMonth(), s = at(n, 0);
  return s.setFullYear(r, o + 1, 0), s.setHours(0, 0, 0, 0), s.getDate();
}
function ED(e, t) {
  return Le(e, t == null ? void 0 : t.in).getMonth();
}
function MD(e, t) {
  return Le(e, t == null ? void 0 : t.in).getFullYear();
}
function OD(e, t) {
  return +Le(e) > +Le(t);
}
function RD(e, t) {
  return +Le(e) < +Le(t);
}
function DD(e, t, n) {
  const [r, o] = ms(
    n == null ? void 0 : n.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear() && r.getMonth() === o.getMonth();
}
function ND(e, t, n) {
  const [r, o] = ms(
    n == null ? void 0 : n.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear();
}
function AD(e, t, n) {
  const r = Le(e, n == null ? void 0 : n.in), o = r.getFullYear(), s = r.getDate(), a = at(e, 0);
  a.setFullYear(o, t, 15), a.setHours(0, 0, 0, 0);
  const i = PD(a);
  return r.setMonth(t, Math.min(s, i)), r;
}
function ID(e, t, n) {
  const r = Le(e, n == null ? void 0 : n.in);
  return isNaN(+r) ? at(e, NaN) : (r.setFullYear(t), r);
}
const vm = 5, TD = 4;
function jD(e, t) {
  const n = t.startOfMonth(e), r = n.getDay() > 0 ? n.getDay() : 7, o = t.addDays(e, -r + 1), s = t.addDays(o, vm * 7 - 1);
  return t.getMonth(e) === t.getMonth(s) ? vm : TD;
}
function Wy(e, t) {
  const n = t.startOfMonth(e), r = n.getDay();
  return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
function $D(e, t) {
  const n = Wy(e, t), r = jD(e, t);
  return t.addDays(n, r * 7 - 1);
}
const WD = {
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
}, FD = (e, t, n) => {
  n = n || {};
  let r;
  const o = WD[e];
  return typeof o == "string" ? r = o : t === 1 ? n.addSuffix && o.oneWithSuffix ? r = o.oneWithSuffix : r = o.one : n.addSuffix && o.otherWithSuffix ? r = o.otherWithSuffix.replace("{{count}}", String(t)) : r = o.other.replace("{{count}}", String(t)), n.addSuffix ? n.comparison && n.comparison > 0 ? r + "後" : r + "前" : r;
}, LD = {
  full: "y年M月d日EEEE",
  long: "y年M月d日",
  medium: "y/MM/dd",
  short: "y/MM/dd"
}, VD = {
  full: "H時mm分ss秒 zzzz",
  long: "H:mm:ss z",
  medium: "H:mm:ss",
  short: "H:mm"
}, zD = {
  full: "{{date}} {{time}}",
  long: "{{date}} {{time}}",
  medium: "{{date}} {{time}}",
  short: "{{date}} {{time}}"
}, BD = {
  date: Ko({
    formats: LD,
    defaultWidth: "full"
  }),
  time: Ko({
    formats: VD,
    defaultWidth: "full"
  }),
  dateTime: Ko({
    formats: zD,
    defaultWidth: "full"
  })
}, HD = {
  lastWeek: "先週のeeeeのp",
  yesterday: "昨日のp",
  today: "今日のp",
  tomorrow: "明日のp",
  nextWeek: "翌週のeeeeのp",
  other: "P"
}, GD = (e, t, n, r) => HD[e], YD = {
  narrow: ["BC", "AC"],
  abbreviated: ["紀元前", "西暦"],
  wide: ["紀元前", "西暦"]
}, UD = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["第1四半期", "第2四半期", "第3四半期", "第4四半期"]
}, KD = {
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
}, qD = {
  narrow: ["日", "月", "火", "水", "木", "金", "土"],
  short: ["日", "月", "火", "水", "木", "金", "土"],
  abbreviated: ["日", "月", "火", "水", "木", "金", "土"],
  wide: ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"]
}, XD = {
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
}, ZD = {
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
}, QD = (e, t) => {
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
}, JD = {
  ordinalNumber: QD,
  era: Dn({
    values: YD,
    defaultWidth: "wide"
  }),
  quarter: Dn({
    values: UD,
    defaultWidth: "wide",
    argumentCallback: (e) => Number(e) - 1
  }),
  month: Dn({
    values: KD,
    defaultWidth: "wide"
  }),
  day: Dn({
    values: qD,
    defaultWidth: "wide"
  }),
  dayPeriod: Dn({
    values: XD,
    defaultWidth: "wide",
    formattingValues: ZD,
    defaultFormattingWidth: "wide"
  })
}, eN = /^第?\d+(年|四半期|月|週|日|時|分|秒)?/i, tN = /\d+/i, nN = {
  narrow: /^(B\.?C\.?|A\.?D\.?)/i,
  abbreviated: /^(紀元[前後]|西暦)/i,
  wide: /^(紀元[前後]|西暦)/i
}, rN = {
  narrow: [/^B/i, /^A/i],
  any: [/^(紀元前)/i, /^(西暦|紀元後)/i]
}, oN = {
  narrow: /^[1234]/i,
  abbreviated: /^Q[1234]/i,
  wide: /^第[1234一二三四１２３４]四半期/i
}, sN = {
  any: [/(1|一|１)/i, /(2|二|２)/i, /(3|三|３)/i, /(4|四|４)/i]
}, aN = {
  narrow: /^([123456789]|1[012])/,
  abbreviated: /^([123456789]|1[012])月/i,
  wide: /^([123456789]|1[012])月/i
}, iN = {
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
}, cN = {
  narrow: /^[日月火水木金土]/,
  short: /^[日月火水木金土]/,
  abbreviated: /^[日月火水木金土]/,
  wide: /^[日月火水木金土]曜日/
}, lN = {
  any: [/^日/, /^月/, /^火/, /^水/, /^木/, /^金/, /^土/]
}, dN = {
  any: /^(AM|PM|午前|午後|正午|深夜|真夜中|夜|朝)/i
}, uN = {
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
}, fN = {
  ordinalNumber: Ty({
    matchPattern: eN,
    parsePattern: tN,
    valueCallback: function(e) {
      return parseInt(e, 10);
    }
  }),
  era: Nn({
    matchPatterns: nN,
    defaultMatchWidth: "wide",
    parsePatterns: rN,
    defaultParseWidth: "any"
  }),
  quarter: Nn({
    matchPatterns: oN,
    defaultMatchWidth: "wide",
    parsePatterns: sN,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: Nn({
    matchPatterns: aN,
    defaultMatchWidth: "wide",
    parsePatterns: iN,
    defaultParseWidth: "any"
  }),
  day: Nn({
    matchPatterns: cN,
    defaultMatchWidth: "wide",
    parsePatterns: lN,
    defaultParseWidth: "any"
  }),
  dayPeriod: Nn({
    matchPatterns: dN,
    defaultMatchWidth: "any",
    parsePatterns: uN,
    defaultParseWidth: "any"
  })
}, hN = {
  code: "ja",
  formatDistance: FD,
  formatLong: BD,
  formatRelative: GD,
  localize: JD,
  match: fN,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
}, zf = {
  ...Io,
  labels: {
    labelDayButton: (e, t, n, r) => {
      let o;
      r && typeof r.format == "function" ? o = r.format.bind(r) : o = (a, i) => Ws(a, i, { locale: Io, ...n });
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
      return n && typeof n.format == "function" ? r = n.format.bind(n) : r = (o, s) => Ws(o, s, { locale: Io, ...t }), r(e, "LLLL yyyy");
    },
    labelGridcell: (e, t, n, r) => {
      let o;
      r && typeof r.format == "function" ? o = r.format.bind(r) : o = (a, i) => Ws(a, i, { locale: Io, ...n });
      let s = o(e, "PPPP");
      return t != null && t.today && (s = `Today, ${s}`), s;
    },
    labelNav: "Navigation bar",
    labelWeekNumberHeader: "Week Number",
    labelWeekday: (e, t, n) => {
      let r;
      return n && typeof n.format == "function" ? r = n.format.bind(n) : r = (o, s) => Ws(o, s, { locale: Io, ...t }), r(e, "cccc");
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
      var a;
      return (a = this.overrides) != null && a.newDate ? this.overrides.newDate(r, o, s) : this.options.timeZone ? new Rt(r, o, s, this.options.timeZone) : new Date(r, o, s);
    }, this.addDays = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addDays ? this.overrides.addDays(r, o) : Ey(r, o);
    }, this.addMonths = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addMonths ? this.overrides.addMonths(r, o) : My(r, o);
    }, this.addWeeks = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addWeeks ? this.overrides.addWeeks(r, o) : xR(r, o);
    }, this.addYears = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.addYears ? this.overrides.addYears(r, o) : wR(r, o);
    }, this.differenceInCalendarDays = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(r, o) : Ff(r, o);
    }, this.differenceInCalendarMonths = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(r, o) : Dy(r, o);
    }, this.eachMonthOfInterval = (r) => {
      var o;
      return (o = this.overrides) != null && o.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(r) : ER(r);
    }, this.eachYearOfInterval = (r) => {
      var i;
      const o = (i = this.overrides) != null && i.eachYearOfInterval ? this.overrides.eachYearOfInterval(r) : RR(r), s = new Set(o.map((c) => this.getYear(c)));
      if (s.size === o.length)
        return o;
      const a = [];
      return s.forEach((c) => {
        a.push(new Date(c, 0, 1));
      }), a;
    }, this.endOfBroadcastWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(r) : $D(r, this);
    }, this.endOfISOWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfISOWeek ? this.overrides.endOfISOWeek(r) : DR(r);
    }, this.endOfMonth = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfMonth ? this.overrides.endOfMonth(r) : PR(r);
    }, this.endOfWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.endOfWeek ? this.overrides.endOfWeek(r, o) : Iy(r, this.options);
    }, this.endOfYear = (r) => {
      var o;
      return (o = this.overrides) != null && o.endOfYear ? this.overrides.endOfYear(r) : OR(r);
    }, this.format = (r, o, s) => {
      var i;
      const a = (i = this.overrides) != null && i.format ? this.overrides.format(r, o, this.options) : Ws(r, o, this.options);
      return this.options.numerals && this.options.numerals !== "latn" ? this.replaceDigits(a) : a;
    }, this.getISOWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.getISOWeek ? this.overrides.getISOWeek(r) : Lf(r);
    }, this.getMonth = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.getMonth ? this.overrides.getMonth(r, this.options) : ED(r, this.options);
    }, this.getYear = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.getYear ? this.overrides.getYear(r, this.options) : MD(r, this.options);
    }, this.getWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.getWeek ? this.overrides.getWeek(r, this.options) : Vf(r, this.options);
    }, this.isAfter = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isAfter ? this.overrides.isAfter(r, o) : OD(r, o);
    }, this.isBefore = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isBefore ? this.overrides.isBefore(r, o) : RD(r, o);
    }, this.isDate = (r) => {
      var o;
      return (o = this.overrides) != null && o.isDate ? this.overrides.isDate(r) : Ry(r);
    }, this.isSameDay = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isSameDay ? this.overrides.isSameDay(r, o) : _R(r, o);
    }, this.isSameMonth = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isSameMonth ? this.overrides.isSameMonth(r, o) : DD(r, o);
    }, this.isSameYear = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.isSameYear ? this.overrides.isSameYear(r, o) : ND(r, o);
    }, this.max = (r) => {
      var o;
      return (o = this.overrides) != null && o.max ? this.overrides.max(r) : CR(r);
    }, this.min = (r) => {
      var o;
      return (o = this.overrides) != null && o.min ? this.overrides.min(r) : SR(r);
    }, this.setMonth = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.setMonth ? this.overrides.setMonth(r, o) : AD(r, o);
    }, this.setYear = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.setYear ? this.overrides.setYear(r, o) : ID(r, o);
    }, this.startOfBroadcastWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(r, this) : Wy(r, this);
    }, this.startOfDay = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfDay ? this.overrides.startOfDay(r) : ba(r);
    }, this.startOfISOWeek = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfISOWeek ? this.overrides.startOfISOWeek(r) : ga(r);
    }, this.startOfMonth = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfMonth ? this.overrides.startOfMonth(r) : MR(r);
    }, this.startOfWeek = (r, o) => {
      var s;
      return (s = this.overrides) != null && s.startOfWeek ? this.overrides.startOfWeek(r, this.options) : Jo(r, this.options);
    }, this.startOfYear = (r) => {
      var o;
      return (o = this.overrides) != null && o.startOfYear ? this.overrides.startOfYear(r) : Ay(r);
    }, this.options = { locale: zf, ...t }, this.overrides = n;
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
    const a = this.getMonthYearOrder() === "year-first" ? "y LLLL" : "LLLL y";
    return this.format(t, a);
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
class Fy {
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
class pN {
  constructor(t, n) {
    this.date = t, this.weeks = n;
  }
}
class mN {
  constructor(t, n) {
    this.days = n, this.weekNumber = t;
  }
}
function vN(e) {
  return k.createElement("button", { ...e });
}
function gN(e) {
  return k.createElement("span", { ...e });
}
function bN(e) {
  const { size: t = 24, orientation: n = "left", className: r } = e;
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: handled by the parent component
    k.createElement(
      "svg",
      { className: r, width: t, height: t, viewBox: "0 0 24 24" },
      n === "up" && k.createElement("polygon", { points: "6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28" }),
      n === "down" && k.createElement("polygon", { points: "6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72" }),
      n === "left" && k.createElement("polygon", { points: "16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20" }),
      n === "right" && k.createElement("polygon", { points: "8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20" })
    )
  );
}
function yN(e) {
  const { day: t, modifiers: n, ...r } = e;
  return k.createElement("td", { ...r });
}
function xN(e) {
  const { day: t, modifiers: n, ...r } = e, o = k.useRef(null);
  return k.useEffect(() => {
    var s;
    n.focused && ((s = o.current) == null || s.focus());
  }, [n.focused]), k.createElement("button", { ref: o, ...r });
}
var pe;
(function(e) {
  e.Root = "root", e.Chevron = "chevron", e.Day = "day", e.DayButton = "day_button", e.CaptionLabel = "caption_label", e.Dropdowns = "dropdowns", e.Dropdown = "dropdown", e.DropdownRoot = "dropdown_root", e.Footer = "footer", e.MonthGrid = "month_grid", e.MonthCaption = "month_caption", e.MonthsDropdown = "months_dropdown", e.Month = "month", e.Months = "months", e.Nav = "nav", e.NextMonthButton = "button_next", e.PreviousMonthButton = "button_previous", e.Week = "week", e.Weeks = "weeks", e.Weekday = "weekday", e.Weekdays = "weekdays", e.WeekNumber = "week_number", e.WeekNumberHeader = "week_number_header", e.YearsDropdown = "years_dropdown";
})(pe || (pe = {}));
var Ue;
(function(e) {
  e.disabled = "disabled", e.hidden = "hidden", e.outside = "outside", e.focused = "focused", e.today = "today";
})(Ue || (Ue = {}));
var yn;
(function(e) {
  e.range_end = "range_end", e.range_middle = "range_middle", e.range_start = "range_start", e.selected = "selected";
})(yn || (yn = {}));
var Ut;
(function(e) {
  e.weeks_before_enter = "weeks_before_enter", e.weeks_before_exit = "weeks_before_exit", e.weeks_after_enter = "weeks_after_enter", e.weeks_after_exit = "weeks_after_exit", e.caption_after_enter = "caption_after_enter", e.caption_after_exit = "caption_after_exit", e.caption_before_enter = "caption_before_enter", e.caption_before_exit = "caption_before_exit";
})(Ut || (Ut = {}));
function wN(e) {
  const { options: t, className: n, components: r, classNames: o, ...s } = e, a = [o[pe.Dropdown], n].join(" "), i = t == null ? void 0 : t.find(({ value: c }) => c === s.value);
  return k.createElement(
    "span",
    { "data-disabled": s.disabled, className: o[pe.DropdownRoot] },
    k.createElement(r.Select, { className: a, ...s }, t == null ? void 0 : t.map(({ value: c, label: l, disabled: u }) => k.createElement(r.Option, { key: c, value: c, disabled: u }, l))),
    k.createElement(
      "span",
      { className: o[pe.CaptionLabel], "aria-hidden": !0 },
      i == null ? void 0 : i.label,
      k.createElement(r.Chevron, { orientation: "down", size: 18, className: o[pe.Chevron] })
    )
  );
}
function CN(e) {
  return k.createElement("div", { ...e });
}
function SN(e) {
  return k.createElement("div", { ...e });
}
function _N(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return k.createElement("div", { ...r }, e.children);
}
function kN(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return k.createElement("div", { ...r });
}
function PN(e) {
  return k.createElement("table", { ...e });
}
function EN(e) {
  return k.createElement("div", { ...e });
}
const Ly = Oa(void 0);
function za() {
  const e = da(Ly);
  if (e === void 0)
    throw new Error("useDayPicker() must be used within a custom component.");
  return e;
}
function MN(e) {
  const { components: t } = za();
  return k.createElement(t.Dropdown, { ...e });
}
function ON(e) {
  const { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: o, ...s } = e, { components: a, classNames: i, labels: { labelPrevious: c, labelNext: l } } = za(), u = Me((h) => {
    o && (n == null || n(h));
  }, [o, n]), d = Me((h) => {
    r && (t == null || t(h));
  }, [r, t]);
  return k.createElement(
    "nav",
    { ...s },
    k.createElement(
      a.PreviousMonthButton,
      { type: "button", className: i[pe.PreviousMonthButton], tabIndex: r ? void 0 : -1, "aria-disabled": r ? void 0 : !0, "aria-label": c(r), onClick: d },
      k.createElement(a.Chevron, { disabled: r ? void 0 : !0, className: i[pe.Chevron], orientation: "left" })
    ),
    k.createElement(
      a.NextMonthButton,
      { type: "button", className: i[pe.NextMonthButton], tabIndex: o ? void 0 : -1, "aria-disabled": o ? void 0 : !0, "aria-label": l(o), onClick: u },
      k.createElement(a.Chevron, { disabled: o ? void 0 : !0, orientation: "right", className: i[pe.Chevron] })
    )
  );
}
function RN(e) {
  const { components: t } = za();
  return k.createElement(t.Button, { ...e });
}
function DN(e) {
  return k.createElement("option", { ...e });
}
function NN(e) {
  const { components: t } = za();
  return k.createElement(t.Button, { ...e });
}
function AN(e) {
  const { rootRef: t, ...n } = e;
  return k.createElement("div", { ...n, ref: t });
}
function IN(e) {
  return k.createElement("select", { ...e });
}
function TN(e) {
  const { week: t, ...n } = e;
  return k.createElement("tr", { ...n });
}
function jN(e) {
  return k.createElement("th", { ...e });
}
function $N(e) {
  return k.createElement(
    "thead",
    { "aria-hidden": !0 },
    k.createElement("tr", { ...e })
  );
}
function WN(e) {
  const { week: t, ...n } = e;
  return k.createElement("th", { ...n });
}
function FN(e) {
  return k.createElement("th", { ...e });
}
function LN(e) {
  return k.createElement("tbody", { ...e });
}
function VN(e) {
  const { components: t } = za();
  return k.createElement(t.Dropdown, { ...e });
}
const zN = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Button: vN,
  CaptionLabel: gN,
  Chevron: bN,
  Day: yN,
  DayButton: xN,
  Dropdown: wN,
  DropdownNav: CN,
  Footer: SN,
  Month: _N,
  MonthCaption: kN,
  MonthGrid: PN,
  Months: EN,
  MonthsDropdown: MN,
  Nav: ON,
  NextMonthButton: RN,
  Option: DN,
  PreviousMonthButton: NN,
  Root: AN,
  Select: IN,
  Week: TN,
  WeekNumber: WN,
  WeekNumberHeader: FN,
  Weekday: jN,
  Weekdays: $N,
  Weeks: LN,
  YearsDropdown: VN
}, Symbol.toStringTag, { value: "Module" }));
function Zn(e, t, n = !1, r = Hn) {
  let { from: o, to: s } = e;
  const { differenceInCalendarDays: a, isSameDay: i } = r;
  return o && s ? (a(s, o) < 0 && ([o, s] = [s, o]), a(t, o) >= (n ? 1 : 0) && a(s, t) >= (n ? 1 : 0)) : !n && s ? i(s, t) : !n && o ? i(o, t) : !1;
}
function Bf(e) {
  return !!(e && typeof e == "object" && "before" in e && "after" in e);
}
function cl(e) {
  return !!(e && typeof e == "object" && "from" in e);
}
function Hf(e) {
  return !!(e && typeof e == "object" && "after" in e);
}
function Gf(e) {
  return !!(e && typeof e == "object" && "before" in e);
}
function Vy(e) {
  return !!(e && typeof e == "object" && "dayOfWeek" in e);
}
function zy(e, t) {
  return Array.isArray(e) && e.every(t.isDate);
}
function Qn(e, t, n = Hn) {
  const r = Array.isArray(t) ? t : [t], { isSameDay: o, differenceInCalendarDays: s, isAfter: a } = n;
  return r.some((i) => {
    if (typeof i == "boolean")
      return i;
    if (n.isDate(i))
      return o(e, i);
    if (zy(i, n))
      return i.some((c) => o(e, c));
    if (cl(i))
      return Zn(i, e, !1, n);
    if (Vy(i))
      return Array.isArray(i.dayOfWeek) ? i.dayOfWeek.includes(e.getDay()) : i.dayOfWeek === e.getDay();
    if (Bf(i)) {
      const c = s(i.before, e), l = s(i.after, e), u = c > 0, d = l < 0;
      return a(i.before, i.after) ? d && u : u || d;
    }
    return Hf(i) ? s(e, i.after) > 0 : Gf(i) ? s(i.before, e) > 0 : typeof i == "function" ? i(e) : !1;
  });
}
function BN(e, t, n, r, o) {
  const { disabled: s, hidden: a, modifiers: i, showOutsideDays: c, broadcastCalendar: l, today: u = o.today() } = t, { isSameDay: d, isSameMonth: h, startOfMonth: p, isBefore: b, endOfMonth: x, isAfter: y } = o, w = n && p(n), g = r && x(r), v = {
    [Ue.focused]: [],
    [Ue.outside]: [],
    [Ue.disabled]: [],
    [Ue.hidden]: [],
    [Ue.today]: []
  }, C = {};
  for (const S of e) {
    const { date: _, displayMonth: P } = S, M = !!(P && !h(_, P)), O = !!(w && b(_, w)), R = !!(g && y(_, g)), N = !!(s && Qn(_, s, o)), I = !!(a && Qn(_, a, o)) || O || R || // Broadcast calendar will show outside days as default
    !l && !c && M || l && c === !1 && M, j = d(_, u);
    M && v.outside.push(S), N && v.disabled.push(S), I && v.hidden.push(S), j && v.today.push(S), i && Object.keys(i).forEach((V) => {
      const L = i == null ? void 0 : i[V];
      L && Qn(_, L, o) && (C[V] ? C[V].push(S) : C[V] = [S]);
    });
  }
  return (S) => {
    const _ = {
      [Ue.focused]: !1,
      [Ue.disabled]: !1,
      [Ue.hidden]: !1,
      [Ue.outside]: !1,
      [Ue.today]: !1
    }, P = {};
    for (const M in v) {
      const O = v[M];
      _[M] = O.some((R) => R === S);
    }
    for (const M in C)
      P[M] = C[M].some((O) => O === S);
    return {
      ..._,
      // custom modifiers should override all the previous ones
      ...P
    };
  };
}
function HN(e, t, n = {}) {
  return Object.entries(e).filter(([, o]) => o === !0).reduce((o, [s]) => (n[s] ? o.push(n[s]) : t[Ue[s]] ? o.push(t[Ue[s]]) : t[yn[s]] && o.push(t[yn[s]]), o), [t[pe.Day]]);
}
function GN(e) {
  return {
    ...zN,
    ...e
  };
}
function YN(e) {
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
function By() {
  const e = {};
  for (const t in pe)
    e[pe[t]] = `rdp-${pe[t]}`;
  for (const t in Ue)
    e[Ue[t]] = `rdp-${Ue[t]}`;
  for (const t in yn)
    e[yn[t]] = `rdp-${yn[t]}`;
  for (const t in Ut)
    e[Ut[t]] = `rdp-${Ut[t]}`;
  return e;
}
function Hy(e, t, n) {
  return (n ?? new _t(t)).formatMonthYear(e);
}
const UN = Hy;
function KN(e, t, n) {
  return (n ?? new _t(t)).format(e, "d");
}
function qN(e, t = Hn) {
  return t.format(e, "LLLL");
}
function XN(e, t, n) {
  return (n ?? new _t(t)).format(e, "cccccc");
}
function ZN(e, t = Hn) {
  return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`);
}
function QN() {
  return "";
}
function Gy(e, t = Hn) {
  return t.format(e, "yyyy");
}
const JN = Gy, e4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  formatCaption: Hy,
  formatDay: KN,
  formatMonthCaption: UN,
  formatMonthDropdown: qN,
  formatWeekNumber: ZN,
  formatWeekNumberHeader: QN,
  formatWeekdayName: XN,
  formatYearCaption: JN,
  formatYearDropdown: Gy
}, Symbol.toStringTag, { value: "Module" }));
function t4(e) {
  return e != null && e.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption), e != null && e.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption), {
    ...e4,
    ...e
  };
}
function Yf(e, t, n, r) {
  let o = (r ?? new _t(n)).format(e, "PPPP");
  return t.today && (o = `Today, ${o}`), t.selected && (o = `${o}, selected`), o;
}
const n4 = Yf;
function Uf(e, t, n) {
  return (n ?? new _t(t)).formatMonthYear(e);
}
const r4 = Uf;
function Yy(e, t, n, r) {
  let o = (r ?? new _t(n)).format(e, "PPPP");
  return t != null && t.today && (o = `Today, ${o}`), o;
}
function Uy(e) {
  return "Choose the Month";
}
function Ky() {
  return "";
}
const o4 = "Go to the Next Month";
function qy(e, t) {
  return o4;
}
function Xy(e) {
  return "Go to the Previous Month";
}
function Zy(e, t, n) {
  return (n ?? new _t(t)).format(e, "cccc");
}
function Qy(e, t) {
  return `Week ${e}`;
}
function Jy(e) {
  return "Week Number";
}
function e0(e) {
  return "Choose the Year";
}
const s4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  labelCaption: r4,
  labelDay: n4,
  labelDayButton: Yf,
  labelGrid: Uf,
  labelGridcell: Yy,
  labelMonthDropdown: Uy,
  labelNav: Ky,
  labelNext: qy,
  labelPrevious: Xy,
  labelWeekNumber: Qy,
  labelWeekNumberHeader: Jy,
  labelWeekday: Zy,
  labelYearDropdown: e0
}, Symbol.toStringTag, { value: "Module" })), vn = (e, t, n) => t || (n ? typeof n == "function" ? n : (...r) => n : e);
function a4(e, t) {
  var r;
  const n = ((r = t.locale) == null ? void 0 : r.labels) ?? {};
  return {
    ...s4,
    ...e ?? {},
    labelDayButton: vn(Yf, e == null ? void 0 : e.labelDayButton, n.labelDayButton),
    labelMonthDropdown: vn(Uy, e == null ? void 0 : e.labelMonthDropdown, n.labelMonthDropdown),
    labelNext: vn(qy, e == null ? void 0 : e.labelNext, n.labelNext),
    labelPrevious: vn(Xy, e == null ? void 0 : e.labelPrevious, n.labelPrevious),
    labelWeekNumber: vn(Qy, e == null ? void 0 : e.labelWeekNumber, n.labelWeekNumber),
    labelYearDropdown: vn(e0, e == null ? void 0 : e.labelYearDropdown, n.labelYearDropdown),
    labelGrid: vn(Uf, e == null ? void 0 : e.labelGrid, n.labelGrid),
    labelGridcell: vn(Yy, e == null ? void 0 : e.labelGridcell, n.labelGridcell),
    labelNav: vn(Ky, e == null ? void 0 : e.labelNav, n.labelNav),
    labelWeekNumberHeader: vn(Jy, e == null ? void 0 : e.labelWeekNumberHeader, n.labelWeekNumberHeader),
    labelWeekday: vn(Zy, e == null ? void 0 : e.labelWeekday, n.labelWeekday)
  };
}
function i4(e, t, n, r, o) {
  const { startOfMonth: s, startOfYear: a, endOfYear: i, eachMonthOfInterval: c, getMonth: l } = o;
  return c({
    start: a(e),
    end: i(e)
  }).map((h) => {
    const p = r.formatMonthDropdown(h, o), b = l(h), x = t && h < s(t) || n && h > s(n) || !1;
    return { value: b, label: p, disabled: x };
  });
}
function c4(e, t = {}, n = {}) {
  let r = { ...t == null ? void 0 : t[pe.Day] };
  return Object.entries(e).filter(([, o]) => o === !0).forEach(([o]) => {
    r = {
      ...r,
      ...n == null ? void 0 : n[o]
    };
  }), r;
}
function l4(e, t, n, r) {
  const o = r ?? e.today(), s = n ? e.startOfBroadcastWeek(o, e) : t ? e.startOfISOWeek(o) : e.startOfWeek(o), a = [];
  for (let i = 0; i < 7; i++) {
    const c = e.addDays(s, i);
    a.push(c);
  }
  return a;
}
function d4(e, t, n, r, o = !1) {
  if (!e || !t)
    return;
  const { startOfYear: s, endOfYear: a, eachYearOfInterval: i, getYear: c } = r, l = s(e), u = a(t), d = i({ start: l, end: u });
  return o && d.reverse(), d.map((h) => {
    const p = n.formatYearDropdown(h, r);
    return {
      value: c(h),
      label: p,
      disabled: !1
    };
  });
}
function u4(e, t = {}) {
  var i;
  const { weekStartsOn: n, locale: r } = t, o = n ?? ((i = r == null ? void 0 : r.options) == null ? void 0 : i.weekStartsOn) ?? 0, s = (c) => {
    const l = typeof c == "number" || typeof c == "string" ? new Date(c) : c;
    return new Rt(l.getFullYear(), l.getMonth(), l.getDate(), 12, 0, 0, e);
  }, a = (c) => {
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
      const u = a(c);
      return Vf(u, {
        weekStartsOn: (l == null ? void 0 : l.weekStartsOn) ?? o,
        firstWeekContainsDate: (l == null ? void 0 : l.firstWeekContainsDate) ?? ((d = r == null ? void 0 : r.options) == null ? void 0 : d.firstWeekContainsDate) ?? 1
      });
    },
    getISOWeek: (c) => {
      const l = a(c);
      return Lf(l);
    },
    differenceInCalendarDays: (c, l) => {
      const u = a(c), d = a(l);
      return Ff(u, d);
    },
    differenceInCalendarMonths: (c, l) => {
      const u = a(c), d = a(l);
      return Dy(u, d);
    }
  };
}
const Ba = (e) => e instanceof HTMLElement ? e : null, Yl = (e) => [
  ...e.querySelectorAll("[data-animated-month]") ?? []
], f4 = (e) => Ba(e.querySelector("[data-animated-month]")), Ul = (e) => Ba(e.querySelector("[data-animated-caption]")), Kl = (e) => Ba(e.querySelector("[data-animated-weeks]")), h4 = (e) => Ba(e.querySelector("[data-animated-nav]")), p4 = (e) => Ba(e.querySelector("[data-animated-weekdays]"));
function m4(e, t, { classNames: n, months: r, focused: o, dateLib: s }) {
  const a = yt(null), i = yt(r), c = yt(!1);
  Iu(() => {
    const l = i.current;
    if (i.current = r, !t || !e.current || // safety check because the ref can be set to anything by consumers
    !(e.current instanceof HTMLElement) || // validation required for the animation to work as expected
    r.length === 0 || l.length === 0 || r.length !== l.length)
      return;
    const u = s.isSameMonth(r[0].date, l[0].date), d = s.isAfter(r[0].date, l[0].date), h = d ? n[Ut.caption_after_enter] : n[Ut.caption_before_enter], p = d ? n[Ut.weeks_after_enter] : n[Ut.weeks_before_enter], b = a.current, x = e.current.cloneNode(!0);
    if (x instanceof HTMLElement ? (Yl(x).forEach((v) => {
      if (!(v instanceof HTMLElement))
        return;
      const C = f4(v);
      C && v.contains(C) && v.removeChild(C);
      const S = Ul(v);
      S && S.classList.remove(h);
      const _ = Kl(v);
      _ && _.classList.remove(p);
    }), a.current = x) : a.current = null, c.current || u || // skip animation if a day is focused because it can cause issues to the animation and is better for a11y
    o)
      return;
    const y = b instanceof HTMLElement ? Yl(b) : [], w = Yl(e.current);
    if (w != null && w.every((g) => g instanceof HTMLElement) && y && y.every((g) => g instanceof HTMLElement)) {
      c.current = !0, e.current.style.isolation = "isolate";
      const g = h4(e.current);
      g && (g.style.zIndex = "1"), w.forEach((v, C) => {
        const S = y[C];
        if (!S)
          return;
        v.style.position = "relative", v.style.overflow = "hidden";
        const _ = Ul(v);
        _ && _.classList.add(h);
        const P = Kl(v);
        P && P.classList.add(p);
        const M = () => {
          c.current = !1, e.current && (e.current.style.isolation = ""), g && (g.style.zIndex = ""), _ && _.classList.remove(h), P && P.classList.remove(p), v.style.position = "", v.style.overflow = "", v.contains(S) && v.removeChild(S);
        };
        S.style.pointerEvents = "none", S.style.position = "absolute", S.style.overflow = "hidden", S.setAttribute("aria-hidden", "true");
        const O = p4(S);
        O && (O.style.opacity = "0");
        const R = Ul(S);
        R && (R.classList.add(d ? n[Ut.caption_before_exit] : n[Ut.caption_after_exit]), R.addEventListener("animationend", M));
        const N = Kl(S);
        N && N.classList.add(d ? n[Ut.weeks_before_exit] : n[Ut.weeks_after_exit]), v.insertBefore(S, v.firstChild);
      });
    }
  });
}
function v4(e, t, n, r) {
  const o = e[0], s = e[e.length - 1], { ISOWeek: a, fixedWeeks: i, broadcastCalendar: c } = n ?? {}, { addDays: l, differenceInCalendarDays: u, differenceInCalendarMonths: d, endOfBroadcastWeek: h, endOfISOWeek: p, endOfMonth: b, endOfWeek: x, isAfter: y, startOfBroadcastWeek: w, startOfISOWeek: g, startOfWeek: v } = r, C = c ? w(o, r) : a ? g(o) : v(o), S = c ? h(s) : a ? p(b(s)) : x(b(s)), _ = t && (c ? h(t) : a ? p(t) : x(t)), P = _ && y(S, _) ? _ : S, M = u(P, C), O = d(s, o) + 1, R = [];
  for (let j = 0; j <= M; j++) {
    const V = l(C, j);
    R.push(V);
  }
  const I = (c ? 35 : 42) * O;
  if (i && R.length < I) {
    const j = I - R.length;
    for (let V = 0; V < j; V++) {
      const L = l(R[R.length - 1], 1);
      R.push(L);
    }
  }
  return R;
}
function g4(e) {
  const t = [];
  return e.reduce((n, r) => {
    const o = r.weeks.reduce((s, a) => s.concat(a.days.slice()), t.slice());
    return n.concat(o.slice());
  }, t.slice());
}
function b4(e, t, n, r) {
  const { numberOfMonths: o = 1 } = n, s = [];
  for (let a = 0; a < o; a++) {
    const i = r.addMonths(e, a);
    if (t && i > t)
      break;
    s.push(i);
  }
  return s;
}
function gm(e, t, n, r) {
  const { month: o, defaultMonth: s, today: a = r.today(), numberOfMonths: i = 1 } = e;
  let c = o || s || a;
  const { differenceInCalendarMonths: l, addMonths: u, startOfMonth: d } = r;
  if (n && l(n, c) < i - 1) {
    const h = -1 * (i - 1);
    c = u(n, h);
  }
  return t && l(c, t) < 0 && (c = t), d(c);
}
function y4(e, t, n, r) {
  const { addDays: o, endOfBroadcastWeek: s, endOfISOWeek: a, endOfMonth: i, endOfWeek: c, getISOWeek: l, getWeek: u, startOfBroadcastWeek: d, startOfISOWeek: h, startOfWeek: p } = r, b = e.reduce((x, y) => {
    const w = n.broadcastCalendar ? d(y, r) : n.ISOWeek ? h(y) : p(y), g = n.broadcastCalendar ? s(y) : n.ISOWeek ? a(i(y)) : c(i(y)), v = t.filter((P) => P >= w && P <= g), C = n.broadcastCalendar ? 35 : 42;
    if (n.fixedWeeks && v.length < C) {
      const P = t.filter((M) => {
        const O = C - v.length;
        return M > g && M <= o(g, O);
      });
      v.push(...P);
    }
    const S = v.reduce((P, M) => {
      const O = n.ISOWeek ? l(M) : u(M), R = P.find((I) => I.weekNumber === O), N = new Fy(M, y, r);
      return R ? R.days.push(N) : P.push(new mN(O, [N])), P;
    }, []), _ = new pN(y, S);
    return x.push(_), x;
  }, []);
  return n.reverseMonths ? b.reverse() : b;
}
function x4(e, t) {
  let { startMonth: n, endMonth: r } = e;
  const { startOfYear: o, startOfDay: s, startOfMonth: a, endOfMonth: i, addYears: c, endOfYear: l, newDate: u, today: d } = t, { fromYear: h, toYear: p, fromMonth: b, toMonth: x } = e;
  !n && b && (n = b), !n && h && (n = t.newDate(h, 0, 1)), !r && x && (r = x), !r && p && (r = u(p, 11, 31));
  const y = e.captionLayout === "dropdown" || e.captionLayout === "dropdown-years";
  return n ? n = a(n) : h ? n = u(h, 0, 1) : !n && y && (n = o(c(e.today ?? d(), -100))), r ? r = i(r) : p ? r = u(p, 11, 31) : !r && y && (r = l(e.today ?? d())), [
    n && s(n),
    r && s(r)
  ];
}
function w4(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: s = 1 } = n, { startOfMonth: a, addMonths: i, differenceInCalendarMonths: c } = r, l = o ? s : 1, u = a(e);
  if (!t)
    return i(u, l);
  if (!(c(t, e) < s))
    return i(u, l);
}
function C4(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: s } = n, { startOfMonth: a, addMonths: i, differenceInCalendarMonths: c } = r, l = o ? s ?? 1 : 1, u = a(e);
  if (!t)
    return i(u, -l);
  if (!(c(u, t) <= 0))
    return i(u, -l);
}
function S4(e) {
  const t = [];
  return e.reduce((n, r) => n.concat(r.weeks.slice()), t.slice());
}
function ll(e, t) {
  const [n, r] = ht(e);
  return [t === void 0 ? n : t, r];
}
function _4(e, t) {
  var C;
  const [n, r] = x4(e, t), { startOfMonth: o, endOfMonth: s } = t, a = gm(e, n, r, t), [i, c] = ll(
    a,
    // initialMonth is always computed from props.month if provided
    e.month ? a : void 0
  );
  xn(() => {
    const S = gm(e, n, r, t);
    c(S);
  }, [e.timeZone]);
  const { months: l, weeks: u, days: d, previousMonth: h, nextMonth: p } = Qr(() => {
    const S = b4(i, r, { numberOfMonths: e.numberOfMonths }, t), _ = v4(S, e.endMonth ? s(e.endMonth) : void 0, {
      ISOWeek: e.ISOWeek,
      fixedWeeks: e.fixedWeeks,
      broadcastCalendar: e.broadcastCalendar
    }, t), P = y4(S, _, {
      broadcastCalendar: e.broadcastCalendar,
      fixedWeeks: e.fixedWeeks,
      ISOWeek: e.ISOWeek,
      reverseMonths: e.reverseMonths
    }, t), M = S4(P), O = g4(P), R = C4(i, n, e, t), N = w4(i, r, e, t);
    return {
      months: P,
      weeks: M,
      days: O,
      previousMonth: R,
      nextMonth: N
    };
  }, [
    t,
    i.getTime(),
    r == null ? void 0 : r.getTime(),
    n == null ? void 0 : n.getTime(),
    e.disableNavigation,
    e.broadcastCalendar,
    (C = e.endMonth) == null ? void 0 : C.getTime(),
    e.fixedWeeks,
    e.ISOWeek,
    e.numberOfMonths,
    e.pagedNavigation,
    e.reverseMonths
  ]), { disableNavigation: b, onMonthChange: x } = e, y = (S) => u.some((_) => _.days.some((P) => P.isEqualTo(S))), w = (S) => {
    if (b)
      return;
    let _ = o(S);
    n && _ < o(n) && (_ = o(n)), r && _ > o(r) && (_ = o(r)), c(_), x == null || x(_);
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
    goToDay: (S) => {
      y(S) || w(S.date);
    }
  };
}
var En;
(function(e) {
  e[e.Today = 0] = "Today", e[e.Selected = 1] = "Selected", e[e.LastFocused = 2] = "LastFocused", e[e.FocusedModifier = 3] = "FocusedModifier";
})(En || (En = {}));
function bm(e) {
  return !e[Ue.disabled] && !e[Ue.hidden] && !e[Ue.outside];
}
function k4(e, t, n, r) {
  let o, s = -1;
  for (const a of e) {
    const i = t(a);
    bm(i) && (i[Ue.focused] && s < En.FocusedModifier ? (o = a, s = En.FocusedModifier) : r != null && r.isEqualTo(a) && s < En.LastFocused ? (o = a, s = En.LastFocused) : n(a.date) && s < En.Selected ? (o = a, s = En.Selected) : i[Ue.today] && s < En.Today && (o = a, s = En.Today));
  }
  return o || (o = e.find((a) => bm(t(a)))), o;
}
function P4(e, t, n, r, o, s, a) {
  const { ISOWeek: i, broadcastCalendar: c } = s, { addDays: l, addMonths: u, addWeeks: d, addYears: h, endOfBroadcastWeek: p, endOfISOWeek: b, endOfWeek: x, max: y, min: w, startOfBroadcastWeek: g, startOfISOWeek: v, startOfWeek: C } = a;
  let _ = {
    day: l,
    week: d,
    month: u,
    year: h,
    startOfWeek: (P) => c ? g(P, a) : i ? v(P) : C(P),
    endOfWeek: (P) => c ? p(P) : i ? b(P) : x(P)
  }[e](n, t === "after" ? 1 : -1);
  return t === "before" && r ? _ = y([r, _]) : t === "after" && o && (_ = w([o, _])), _;
}
function t0(e, t, n, r, o, s, a, i = 0) {
  if (i > 365)
    return;
  const c = P4(e, t, n.date, r, o, s, a), l = !!(s.disabled && Qn(c, s.disabled, a)), u = !!(s.hidden && Qn(c, s.hidden, a)), d = c, h = new Fy(c, d, a);
  return !l && !u ? h : t0(e, t, h, r, o, s, a, i + 1);
}
function E4(e, t, n, r, o) {
  const { autoFocus: s } = e, [a, i] = ht(), c = k4(t.days, n, r || (() => !1), a), [l, u] = ht(s ? c : void 0);
  return {
    isFocusTarget: (x) => !!(c != null && c.isEqualTo(x)),
    setFocused: u,
    focused: l,
    blur: () => {
      i(l), u(void 0);
    },
    moveFocus: (x, y) => {
      if (!l)
        return;
      const w = t0(x, y, l, t.navStart, t.navEnd, e, o);
      w && (e.disableNavigation && !t.days.some((v) => v.isEqualTo(w)) || (t.goToDay(w), u(w)));
    }
  };
}
function M4(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [s, a] = ll(n, o ? n : void 0), i = o ? n : s, { isSameDay: c } = t, l = (p) => (i == null ? void 0 : i.some((b) => c(b, p))) ?? !1, { min: u, max: d } = e;
  return {
    selected: i,
    select: (p, b, x) => {
      let y = [...i ?? []];
      if (l(p)) {
        if ((i == null ? void 0 : i.length) === u || r && (i == null ? void 0 : i.length) === 1)
          return;
        y = i == null ? void 0 : i.filter((w) => !c(w, p));
      } else
        (i == null ? void 0 : i.length) === d ? y = [p] : y = [...y, p];
      return o || a(y), o == null || o(y, p, b, x), y;
    },
    isSelected: l
  };
}
function O4(e, t, n = 0, r = 0, o = !1, s = Hn) {
  const { from: a, to: i } = t || {}, { isSameDay: c, isAfter: l, isBefore: u } = s;
  let d;
  if (!a && !i)
    d = { from: e, to: n > 0 ? void 0 : e };
  else if (a && !i)
    c(a, e) ? n === 0 ? d = { from: a, to: e } : o ? d = { from: a, to: void 0 } : d = void 0 : u(e, a) ? d = { from: e, to: a } : d = { from: a, to: e };
  else if (a && i)
    if (c(a, e) && c(i, e))
      o ? d = { from: a, to: i } : d = void 0;
    else if (c(a, e))
      d = { from: a, to: n > 0 ? void 0 : e };
    else if (c(i, e))
      d = { from: e, to: n > 0 ? void 0 : e };
    else if (u(e, a))
      d = { from: e, to: i };
    else if (l(e, a))
      d = { from: a, to: e };
    else if (l(e, i))
      d = { from: a, to: e };
    else
      throw new Error("Invalid range");
  if (d != null && d.from && (d != null && d.to)) {
    const h = s.differenceInCalendarDays(d.to, d.from);
    r > 0 && h > r ? d = { from: e, to: void 0 } : n > 1 && h < n && (d = { from: e, to: void 0 });
  }
  return d;
}
function R4(e, t, n = Hn) {
  const r = Array.isArray(t) ? t : [t];
  let o = e.from;
  const s = n.differenceInCalendarDays(e.to, e.from), a = Math.min(s, 6);
  for (let i = 0; i <= a; i++) {
    if (r.includes(o.getDay()))
      return !0;
    o = n.addDays(o, 1);
  }
  return !1;
}
function ym(e, t, n = Hn) {
  return Zn(e, t.from, !1, n) || Zn(e, t.to, !1, n) || Zn(t, e.from, !1, n) || Zn(t, e.to, !1, n);
}
function D4(e, t, n = Hn) {
  const r = Array.isArray(t) ? t : [t];
  if (r.filter((i) => typeof i != "function").some((i) => typeof i == "boolean" ? i : n.isDate(i) ? Zn(e, i, !1, n) : zy(i, n) ? i.some((c) => Zn(e, c, !1, n)) : cl(i) ? i.from && i.to ? ym(e, { from: i.from, to: i.to }, n) : !1 : Vy(i) ? R4(e, i.dayOfWeek, n) : Bf(i) ? n.isAfter(i.before, i.after) ? ym(e, {
    from: n.addDays(i.after, 1),
    to: n.addDays(i.before, -1)
  }, n) : Qn(e.from, i, n) || Qn(e.to, i, n) : Hf(i) || Gf(i) ? Qn(e.from, i, n) || Qn(e.to, i, n) : !1))
    return !0;
  const a = r.filter((i) => typeof i == "function");
  if (a.length) {
    let i = e.from;
    const c = n.differenceInCalendarDays(e.to, e.from);
    for (let l = 0; l <= c; l++) {
      if (a.some((u) => u(i)))
        return !0;
      i = n.addDays(i, 1);
    }
  }
  return !1;
}
function N4(e, t) {
  const { disabled: n, excludeDisabled: r, resetOnSelect: o, selected: s, required: a, onSelect: i } = e, [c, l] = ll(s, i ? s : void 0), u = i ? s : c;
  return {
    selected: u,
    select: (p, b, x) => {
      const { min: y, max: w } = e;
      let g;
      if (p) {
        const v = u == null ? void 0 : u.from, C = u == null ? void 0 : u.to, S = !!v && !!C, _ = !!v && !!C && t.isSameDay(v, C) && t.isSameDay(p, v);
        o && (S || !(u != null && u.from)) ? !a && _ ? g = void 0 : g = { from: p, to: void 0 } : g = O4(p, u, y, w, a, t);
      }
      return r && n && (g != null && g.from) && g.to && D4({ from: g.from, to: g.to }, n, t) && (g.from = p, g.to = void 0), i || l(g), i == null || i(g, p, b, x), g;
    },
    isSelected: (p) => u && Zn(u, p, !1, t)
  };
}
function A4(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [s, a] = ll(n, o ? n : void 0), i = o ? n : s, { isSameDay: c } = t;
  return {
    selected: i,
    select: (d, h, p) => {
      let b = d;
      return !r && i && i && c(d, i) && (b = void 0), o || a(b), o == null || o(b, d, h, p), b;
    },
    isSelected: (d) => i ? c(i, d) : !1
  };
}
function I4(e, t) {
  const n = A4(e, t), r = M4(e, t), o = N4(e, t);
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
function on(e, t) {
  return e instanceof Rt && e.timeZone === t ? e : new Rt(e, t);
}
function ko(e, t, n) {
  return on(e, t);
}
function xm(e, t, n) {
  return typeof e == "boolean" || typeof e == "function" ? e : e instanceof Date ? ko(e, t) : Array.isArray(e) ? e.map((r) => r instanceof Date ? ko(r, t) : r) : cl(e) ? {
    ...e,
    from: e.from ? on(e.from, t) : e.from,
    to: e.to ? on(e.to, t) : e.to
  } : Bf(e) ? {
    before: ko(e.before, t),
    after: ko(e.after, t)
  } : Hf(e) ? {
    after: ko(e.after, t)
  } : Gf(e) ? {
    before: ko(e.before, t)
  } : e;
}
function ql(e, t, n) {
  return e && (Array.isArray(e) ? e.map((r) => xm(r, t)) : xm(e, t));
}
function T4(e) {
  var fe;
  let t = e;
  const n = t.timeZone;
  if (n && (t = {
    ...e,
    timeZone: n
  }, t.today && (t.today = on(t.today, n)), t.month && (t.month = on(t.month, n)), t.defaultMonth && (t.defaultMonth = on(t.defaultMonth, n)), t.startMonth && (t.startMonth = on(t.startMonth, n)), t.endMonth && (t.endMonth = on(t.endMonth, n)), t.mode === "single" && t.selected ? t.selected = on(t.selected, n) : t.mode === "multiple" && t.selected ? t.selected = (fe = t.selected) == null ? void 0 : fe.map((te) => on(te, n)) : t.mode === "range" && t.selected && (t.selected = {
    from: t.selected.from ? on(t.selected.from, n) : t.selected.from,
    to: t.selected.to ? on(t.selected.to, n) : t.selected.to
  }), t.disabled !== void 0 && (t.disabled = ql(t.disabled, n)), t.hidden !== void 0 && (t.hidden = ql(t.hidden, n)), t.modifiers)) {
    const te = {};
    Object.keys(t.modifiers).forEach((oe) => {
      var Q;
      te[oe] = ql((Q = t.modifiers) == null ? void 0 : Q[oe], n);
    }), t.modifiers = te;
  }
  const { components: r, formatters: o, labels: s, dateLib: a, locale: i, classNames: c } = Qr(() => {
    const te = { ...zf, ...t.locale }, oe = t.broadcastCalendar ? 1 : t.weekStartsOn, Q = t.noonSafe && t.timeZone ? u4(t.timeZone, {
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
      components: GN(t.components),
      formatters: t4(t.formatters),
      labels: a4(t.labels, Oe.options),
      locale: te,
      classNames: { ...By(), ...t.classNames }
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
  t.today || (t = { ...t, today: a.today() });
  const { captionLayout: l, mode: u, navLayout: d, numberOfMonths: h = 1, onDayBlur: p, onDayClick: b, onDayFocus: x, onDayKeyDown: y, onDayMouseEnter: w, onDayMouseLeave: g, onNextClick: v, onPrevClick: C, showWeekNumber: S, styles: _ } = t, { formatCaption: P, formatDay: M, formatMonthDropdown: O, formatWeekNumber: R, formatWeekNumberHeader: N, formatWeekdayName: I, formatYearDropdown: j } = o, V = _4(t, a), { days: L, months: D, navStart: G, navEnd: z, previousMonth: B, nextMonth: T, goToMonth: H } = V, E = BN(L, t, G, z, a), { isSelected: W, select: U, selected: F } = I4(t, a) ?? {}, { blur: $, focused: K, isFocusTarget: le, moveFocus: q, setFocused: X } = E4(t, V, E, W ?? (() => !1), a), { labelDayButton: be, labelGridcell: ye, labelGrid: ne, labelMonthDropdown: de, labelNav: ve, labelPrevious: Ye, labelNext: Re, labelWeekday: kt, labelWeekNumber: vt, labelWeekNumberHeader: xt, labelYearDropdown: We } = s, rt = Qr(() => l4(a, t.ISOWeek, t.broadcastCalendar, t.today), [a, t.ISOWeek, t.broadcastCalendar, t.today]), ct = u !== void 0 || b !== void 0, nn = Me(() => {
    B && (H(B), C == null || C(B));
  }, [B, H, C]), Vt = Me(() => {
    T && (H(T), v == null || v(T));
  }, [H, T, v]), we = Me((te, oe) => (Q) => {
    Q.preventDefault(), Q.stopPropagation(), X(te), !oe.disabled && (U == null || U(te.date, oe, Q), b == null || b(te.date, oe, Q));
  }, [U, b, X]), Tt = Me((te, oe) => (Q) => {
    X(te), x == null || x(te.date, oe, Q);
  }, [x, X]), Yn = Me((te, oe) => (Q) => {
    $(), p == null || p(te.date, oe, Q);
  }, [$, p]), pn = Me((te, oe) => (Q) => {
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
      q(Oe, me);
    }
    y == null || y(te.date, oe, Q);
  }, [q, y, t.dir]), fr = Me((te, oe) => (Q) => {
    w == null || w(te.date, oe, Q);
  }, [w]), _n = Me((te, oe) => (Q) => {
    g == null || g(te.date, oe, Q);
  }, [g]), rn = Me((te) => (oe) => {
    const Q = Number(oe.target.value), se = a.setMonth(a.startOfMonth(te), Q);
    H(se);
  }, [a, H]), Un = Me((te) => (oe) => {
    const Q = Number(oe.target.value), se = a.setYear(a.startOfMonth(te), Q);
    H(se);
  }, [a, H]), { className: hr, style: Pt } = Qr(() => ({
    className: [c[pe.Root], t.className].filter(Boolean).join(" "),
    style: { ..._ == null ? void 0 : _[pe.Root], ...t.style }
  }), [c, t.className, t.style, _]), Y = YN(t), ee = yt(null);
  m4(ee, !!t.animate, {
    classNames: c,
    months: D,
    focused: K,
    dateLib: a
  });
  const re = {
    dayPickerProps: t,
    selected: F,
    select: U,
    isSelected: W,
    months: D,
    nextMonth: T,
    previousMonth: B,
    goToMonth: H,
    getModifiers: E,
    components: r,
    classNames: c,
    styles: _,
    labels: s,
    formatters: o
  };
  return k.createElement(
    Ly.Provider,
    { value: re },
    k.createElement(
      r.Root,
      { rootRef: t.animate ? ee : void 0, className: hr, style: Pt, dir: t.dir, id: t.id, lang: t.lang ?? i.code, nonce: t.nonce, title: t.title, role: t.role, "aria-label": t["aria-label"], "aria-labelledby": t["aria-labelledby"], ...Y },
      k.createElement(
        r.Months,
        { className: c[pe.Months], style: _ == null ? void 0 : _[pe.Months] },
        !t.hideNavigation && !d && k.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[pe.Nav], style: _ == null ? void 0 : _[pe.Nav], "aria-label": ve(), onPreviousClick: nn, onNextClick: Vt, previousMonth: B, nextMonth: T }),
        D.map((te, oe) => k.createElement(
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
          d === "around" && !t.hideNavigation && oe === 0 && k.createElement(
            r.PreviousMonthButton,
            { type: "button", className: c[pe.PreviousMonthButton], tabIndex: B ? void 0 : -1, "aria-disabled": B ? void 0 : !0, "aria-label": Ye(B), onClick: nn, "data-animated-button": t.animate ? "true" : void 0 },
            k.createElement(r.Chevron, { disabled: B ? void 0 : !0, className: c[pe.Chevron], orientation: t.dir === "rtl" ? "right" : "left" })
          ),
          k.createElement(r.MonthCaption, { "data-animated-caption": t.animate ? "true" : void 0, className: c[pe.MonthCaption], style: _ == null ? void 0 : _[pe.MonthCaption], calendarMonth: te, displayIndex: oe }, l != null && l.startsWith("dropdown") ? k.createElement(
            r.DropdownNav,
            { className: c[pe.Dropdowns], style: _ == null ? void 0 : _[pe.Dropdowns] },
            (() => {
              const Q = l === "dropdown" || l === "dropdown-months" ? k.createElement(r.MonthsDropdown, { key: "month", className: c[pe.MonthsDropdown], "aria-label": de(), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: rn(te.date), options: i4(te.date, G, z, o, a), style: _ == null ? void 0 : _[pe.Dropdown], value: a.getMonth(te.date) }) : k.createElement("span", { key: "month" }, O(te.date, a)), se = l === "dropdown" || l === "dropdown-years" ? k.createElement(r.YearsDropdown, { key: "year", className: c[pe.YearsDropdown], "aria-label": We(a.options), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: Un(te.date), options: d4(G, z, o, a, !!t.reverseYears), style: _ == null ? void 0 : _[pe.Dropdown], value: a.getYear(te.date) }) : k.createElement("span", { key: "year" }, j(te.date, a));
              return a.getMonthYearOrder() === "year-first" ? [se, Q] : [Q, se];
            })(),
            k.createElement("span", { role: "status", "aria-live": "polite", style: {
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
            } }, P(te.date, a.options, a))
          ) : k.createElement(r.CaptionLabel, { className: c[pe.CaptionLabel], role: "status", "aria-live": "polite" }, P(te.date, a.options, a))),
          d === "around" && !t.hideNavigation && oe === h - 1 && k.createElement(
            r.NextMonthButton,
            { type: "button", className: c[pe.NextMonthButton], tabIndex: T ? void 0 : -1, "aria-disabled": T ? void 0 : !0, "aria-label": Re(T), onClick: Vt, "data-animated-button": t.animate ? "true" : void 0 },
            k.createElement(r.Chevron, { disabled: T ? void 0 : !0, className: c[pe.Chevron], orientation: t.dir === "rtl" ? "left" : "right" })
          ),
          oe === h - 1 && d === "after" && !t.hideNavigation && k.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[pe.Nav], style: _ == null ? void 0 : _[pe.Nav], "aria-label": ve(), onPreviousClick: nn, onNextClick: Vt, previousMonth: B, nextMonth: T }),
          k.createElement(
            r.MonthGrid,
            { role: "grid", "aria-multiselectable": u === "multiple" || u === "range", "aria-label": ne(te.date, a.options, a) || void 0, className: c[pe.MonthGrid], style: _ == null ? void 0 : _[pe.MonthGrid] },
            !t.hideWeekdays && k.createElement(
              r.Weekdays,
              { "data-animated-weekdays": t.animate ? "true" : void 0, className: c[pe.Weekdays], style: _ == null ? void 0 : _[pe.Weekdays] },
              S && k.createElement(r.WeekNumberHeader, { "aria-label": xt(a.options), className: c[pe.WeekNumberHeader], style: _ == null ? void 0 : _[pe.WeekNumberHeader], scope: "col" }, N()),
              rt.map((Q) => k.createElement(r.Weekday, { "aria-label": kt(Q, a.options, a), className: c[pe.Weekday], key: String(Q), style: _ == null ? void 0 : _[pe.Weekday], scope: "col" }, I(Q, a.options, a)))
            ),
            k.createElement(r.Weeks, { "data-animated-weeks": t.animate ? "true" : void 0, className: c[pe.Weeks], style: _ == null ? void 0 : _[pe.Weeks] }, te.weeks.map((Q) => k.createElement(
              r.Week,
              { className: c[pe.Week], key: Q.weekNumber, style: _ == null ? void 0 : _[pe.Week], week: Q },
              S && k.createElement(r.WeekNumber, { week: Q, style: _ == null ? void 0 : _[pe.WeekNumber], "aria-label": vt(Q.weekNumber, {
                locale: i
              }), className: c[pe.WeekNumber], scope: "row", role: "rowheader" }, R(Q.weekNumber, a)),
              Q.days.map((se) => {
                const { date: Oe } = se, me = E(se);
                if (me[Ue.focused] = !me.hidden && !!(K != null && K.isEqualTo(se)), me[yn.selected] = (W == null ? void 0 : W(Oe)) || me.selected, cl(F)) {
                  const { from: jt, to: Qe } = F;
                  me[yn.range_start] = !!(jt && Qe && a.isSameDay(Oe, jt)), me[yn.range_end] = !!(jt && Qe && a.isSameDay(Oe, Qe)), me[yn.range_middle] = Zn(F, Oe, !0, a);
                }
                const ot = c4(me, _, t.modifiersStyles), zt = HN(me, c, t.modifiersClassNames), pr = !ct && !me.hidden ? ye(Oe, me, a.options, a) : void 0;
                return k.createElement(r.Day, { key: `${se.isoDate}_${se.displayMonthId}`, day: se, modifiers: me, className: zt.join(" "), style: ot, role: "gridcell", "aria-selected": me.selected || void 0, "aria-label": pr, "data-day": se.isoDate, "data-month": se.outside ? se.dateMonthId : void 0, "data-selected": me.selected || void 0, "data-disabled": me.disabled || void 0, "data-hidden": me.hidden || void 0, "data-outside": se.outside || void 0, "data-focused": me.focused || void 0, "data-today": me.today || void 0 }, !me.hidden && ct ? k.createElement(r.DayButton, { className: c[pe.DayButton], style: _ == null ? void 0 : _[pe.DayButton], type: "button", day: se, modifiers: me, disabled: !me.focused && me.disabled || void 0, "aria-disabled": me.focused && me.disabled || void 0, tabIndex: le(se) ? 0 : -1, "aria-label": be(Oe, me, a.options, a), onClick: we(se, me), onBlur: Yn(se, me), onFocus: Tt(se, me), onKeyDown: pn(se, me), onMouseEnter: fr(se, me), onMouseLeave: _n(se, me) }, M(Oe, a.options, a)) : !me.hidden && M(se.date, a.options, a));
              })
            )))
          )
        ))
      ),
      t.footer && k.createElement(r.Footer, { className: c[pe.Footer], style: _ == null ? void 0 : _[pe.Footer], role: "status", "aria-live": "polite" }, t.footer)
    )
  );
}
const j4 = {
  ...hN,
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
}, $4 = (e) => `bg-surface-primary border-surface-default rounded-md p-md gap-2.5 flex
  flex-col border border-surface-default transition-shadow duration-200 flex-shrink-0 ${e ? "" : "shadow-overlay"}`, yi = (e) => {
  if (!e) return null;
  if (e instanceof Date)
    return isNaN(e.getTime()) ? null : e;
  const t = new Date(e);
  return isNaN(t.getTime()) ? null : t;
}, n0 = k.forwardRef(
  ({
    value: e,
    onChange: t,
    defaultValue: n,
    minDate: r,
    maxDate: o,
    disabled: s = !1,
    footer: a,
    className: i,
    showOutsideDays: c = !0,
    fixedWeeks: l = !0,
    defaultMonth: u,
    inline: d = !1,
    locale: h = "ja",
    ...p
  }, b) => {
    const [x, y] = k.useState(
      () => yi(n || null)
    ), w = e !== void 0, g = w ? yi(e) : x, v = k.useMemo(
      () => yi(r || null),
      [r]
    ), C = k.useMemo(
      () => yi(o || null),
      [o]
    ), S = k.useMemo(() => !v || !C ? !0 : v <= C, [v, C]), _ = k.useMemo(() => {
      if (C) return C;
      const M = /* @__PURE__ */ new Date();
      return new Date(M.getFullYear() + 10, 11, 31);
    }, [C]), P = (M) => {
      const O = M || null;
      w || y(O), t == null || t(O);
    };
    return /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: b,
        className: A($4(d), i),
        ...p,
        children: /* @__PURE__ */ f.jsx(
          T4,
          {
            animate: !1,
            mode: "single",
            selected: g || void 0,
            onSelect: P,
            locale: h === "ja" ? j4 : zf,
            captionLayout: "dropdown",
            navLayout: "after",
            formatters: {
              formatYearDropdown: (M) => `${M.getFullYear()}${h === "ja" ? "年" : ""}`
            },
            disabled: S ? [
              ...v ? [{ before: v }] : [],
              ...C ? [{ after: C }] : [],
              ...s ? [{ before: /* @__PURE__ */ new Date("3000-01-01") }] : []
            ] : [
              {
                before: /* @__PURE__ */ new Date("1900-01-01"),
                after: /* @__PURE__ */ new Date("1899-12-31")
              }
            ],
            ...v ? { startMonth: v } : {},
            endMonth: _,
            showOutsideDays: c,
            fixedWeeks: l,
            footer: a,
            defaultMonth: u || g || /* @__PURE__ */ new Date(),
            autoFocus: !1,
            classNames: (() => {
              const M = By(), O = "text-interactive-primary-default hover:bg-interactive-neutral-hover hover:text-interactive-primary-hover transition-colors p-xxs cursor-pointer";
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
n0.displayName = "Calendar";
const wm = ge(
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
), W4 = {
  lg: 16,
  md: 14,
  sm: 12,
  xs: 10
}, ya = k.forwardRef(
  ({
    className: e,
    intent: t = "primary",
    size: n = "inherit",
    asChild: r = !1,
    disabled: o,
    leadingIcon: s,
    trailingIcon: a,
    children: i,
    ...c
  }, l) => {
    const u = r ? ao : "a", h = W4[n === "inherit" ? "md" : n];
    return r ? /* @__PURE__ */ f.jsx(
      u,
      {
        ref: l,
        className: A(
          wm({ intent: t, size: n, disabled: o }),
          e
        ),
        ...c,
        children: i
      }
    ) : /* @__PURE__ */ f.jsxs(
      u,
      {
        ref: l,
        className: A(wm({ intent: t, size: n, disabled: o }), e),
        ...c,
        children: [
          s && /* @__PURE__ */ f.jsx("span", { className: "flex flex-shrink-0 items-center self-center", children: bt(s, { size: h }) }),
          i,
          a && /* @__PURE__ */ f.jsx("span", { className: "flex flex-shrink-0 items-center self-center", children: bt(a, { size: h }) })
        ]
      }
    );
  }
);
ya.displayName = "TextLink";
const F4 = ge(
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
), L4 = ge("size-5 shrink-0", {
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
}), V4 = ge("font-bold text-md", {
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
}), z4 = ge(
  "text-body-primary font-normal leading-6 text-md"
), B4 = ge("min-w-0 gap-xxxs flex flex-1 flex-col"), H4 = {
  info: Ni,
  success: xv,
  warning: Ni,
  alert: Ni,
  paid: X2
}, G4 = k.forwardRef(
  ({
    className: e,
    intent: t = "info",
    title: n,
    description: r,
    children: o,
    action: s,
    icon: a,
    ...i
  }, c) => {
    const l = a || H4[t];
    return /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: c,
        className: A(F4({ intent: t }), e),
        ...i,
        children: /* @__PURE__ */ f.jsxs("div", { className: A(B4()), children: [
          n && /* @__PURE__ */ f.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex", children: [
              /* @__PURE__ */ f.jsx(
                "div",
                {
                  className: A(L4({ intent: t }), "top-0.5 relative"),
                  children: bt(l, { className: "size-full" })
                }
              ),
              /* @__PURE__ */ f.jsx("div", { className: A(V4({ intent: t })), children: n })
            ] }),
            s && (s.href ? /* @__PURE__ */ f.jsx(
              ya,
              {
                href: s.href,
                target: s.target,
                rel: s.rel,
                intent: "primary",
                size: "sm",
                children: s.label
              }
            ) : /* @__PURE__ */ f.jsx(
              ya,
              {
                onClick: s.onClick,
                intent: "primary",
                size: "sm",
                asChild: !0,
                children: /* @__PURE__ */ f.jsx("button", { type: "button", className: "cursor-pointer", children: s.label })
              }
            ))
          ] }),
          (o || r) && /* @__PURE__ */ f.jsx("div", { className: A(z4()), children: o || r })
        ] })
      }
    );
  }
);
G4.displayName = "Callout";
const r0 = k.createContext(!1), Y4 = ge("grid grid-cols-1", {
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
}), o0 = k.forwardRef(
  ({ columns: e = 1, gap: t = "xs", className: n, children: r, ...o }, s) => (
    // WebKit drops the list semantics of a `ul` without list markers
    /* @__PURE__ */ f.jsx(
      "ul",
      {
        ref: s,
        role: "list",
        className: A(Y4({ columns: e, gap: t }), n),
        ...o,
        children: /* @__PURE__ */ f.jsx(r0.Provider, { value: !0, children: r })
      }
    )
  )
);
o0.displayName = "Card.List";
const U4 = ge(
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
), Rs = (e) => e != null && e !== !1 && e !== !0 && e !== "", xi = (e, ...t) => t.some((n) => (e == null ? void 0 : e[n]) !== void 0), s0 = k.forwardRef(
  ({
    asChild: e = !1,
    children: t,
    interactive: n = e,
    status: r,
    trailing: o,
    title: s,
    content: a,
    className: i,
    ...c
  }, l) => {
    const u = k.useContext(r0), d = k.useId(), h = `${d}-title`, p = `${d}-top`, b = `${d}-content`, x = e ? ao : "div", y = t == null ? void 0 : t.props, w = Rs(r) || Rs(o), g = Rs(a), v = e && !xi(c, "aria-label", "aria-labelledby") && !xi(y, "aria-label", "aria-labelledby"), C = e && !xi(c, "aria-describedby") && !xi(y, "aria-describedby") && [w && p, g && b].filter(Boolean).join(" ") || void 0, S = {
      ...v && { "aria-labelledby": h },
      ...C && { "aria-describedby": C }
    }, _ = /* @__PURE__ */ f.jsxs(
      x,
      {
        ref: l,
        className: A(
          U4({ interactive: e && n }),
          i
        ),
        ...c,
        children: [
          w && /* @__PURE__ */ f.jsxs(
            "div",
            {
              id: C ? p : void 0,
              "data-slot": "top",
              className: "gap-xs flex items-center",
              children: [
                Rs(r) && /* @__PURE__ */ f.jsx("div", { "data-slot": "status", className: "max-w-full shrink-0", children: r }),
                Rs(o) && /* @__PURE__ */ f.jsx(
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
                id: v ? h : void 0,
                "data-slot": "title",
                className: "text-md min-w-0 font-bold leading-[1.2] wrap-anywhere",
                children: s
              }
            ),
            g && /* @__PURE__ */ f.jsx(
              "div",
              {
                id: C ? b : void 0,
                "data-slot": "content",
                className: "min-w-0",
                children: a
              }
            )
          ] }),
          e && t && /* @__PURE__ */ f.jsx(Cv, { children: k.cloneElement(t, S) })
        ]
      }
    );
    return u ? /* @__PURE__ */ f.jsx("li", { className: "flex", children: _ }) : _;
  }
);
s0.displayName = "Card.Item";
const L7 = {
  Item: s0,
  List: o0
}, K4 = ge("gap-xs flex w-fit cursor-pointer items-center", {
  variants: {
    disabled: {
      true: "text-body-disabled cursor-not-allowed",
      false: "text-body-primary cursor-pointer"
    }
  }
}), q4 = ge(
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
  className: a,
  ...i
}) => {
  const c = o || `checkbox-${r}`;
  return /* @__PURE__ */ f.jsxs("div", { className: A(K4({ disabled: e }), a), children: [
    /* @__PURE__ */ f.jsx(
      h_,
      {
        id: c,
        className: A(q4({ disabled: e, invalid: t })),
        disabled: e,
        ...i,
        ...n && { checked: "indeterminate" },
        children: /* @__PURE__ */ f.jsx(
          m_,
          {
            className: `text-interactive-inverse relative flex size-full
            cursor-[inherit] items-center justify-center bg-inherit`,
            children: n ? /* @__PURE__ */ f.jsx(A2, { style: { strokeWidth: 3 } }) : /* @__PURE__ */ f.jsx(pv, { style: { strokeWidth: 3 } })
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
const X4 = ({
  children: e,
  className: t
}) => /* @__PURE__ */ f.jsx("div", { className: A("gap-xs flex flex-col", t), children: e });
X4.displayName = "CheckboxGroup";
const Z4 = ge(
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
), Q4 = k.forwardRef(
  ({
    selected: e = !1,
    disabled: t = !1,
    className: n,
    children: r,
    onClick: o,
    ...s
  }, a) => {
    const i = (c) => {
      t || o == null || o(c);
    };
    return /* @__PURE__ */ f.jsx(
      "button",
      {
        ref: a,
        type: "button",
        role: "option",
        "aria-selected": e,
        "aria-disabled": t,
        disabled: t,
        className: A(Z4({ selected: e, disabled: t }), n),
        onClick: i,
        ...s,
        children: r
      }
    );
  }
);
Q4.displayName = "ChoiceChip";
const J4 = ({
  children: e,
  className: t
}) => /* @__PURE__ */ f.jsx("div", { role: "listbox", className: A("gap-xs flex flex-wrap", t), children: e });
J4.displayName = "ChoiceChipGroup";
const eA = (e, t) => {
  const [n, r] = ht(e);
  return xn(() => {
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
          const a = s.nativeEvent;
          e.current || a.isComposing === !0 || o(s);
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
function tA() {
  const e = yt(null), [t, n] = ht(!1);
  return xn(() => {
    const r = e.current;
    if (!r) return;
    const o = () => n(r.scrollWidth > r.clientWidth);
    o();
    const s = new ResizeObserver(o);
    return s.observe(r), () => s.disconnect();
  }, []), { ref: e, isTruncated: t };
}
const Cm = 48, Sm = (e) => Math.min(1, Math.max(0, e)), a0 = (e) => {
  const [t, n] = k.useState({
    hasOverflow: !1,
    startShadow: 0,
    endShadow: 0
  });
  return k.useEffect(() => {
    const r = e.current;
    if (!r) return;
    let o = 0;
    const s = () => {
      o = 0;
      const { scrollWidth: c, clientWidth: l, scrollLeft: u } = r, d = {
        hasOverflow: c > l,
        startShadow: Sm(u / Cm),
        endShadow: Sm(
          (c - l - u) / Cm
        )
      };
      n(
        (h) => h.hasOverflow === d.hasOverflow && h.startShadow === d.startShadow && h.endShadow === d.endShadow ? h : d
      );
    }, a = () => {
      o || (o = requestAnimationFrame(s));
    }, i = new ResizeObserver(a);
    return i.observe(r), Array.from(r.children).forEach((c) => i.observe(c)), r.addEventListener("scroll", a, { passive: !0 }), s(), () => {
      i.disconnect(), r.removeEventListener("scroll", a), o && cancelAnimationFrame(o);
    };
  }, [e]), t;
};
function i0({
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
const nA = ge(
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
), V7 = qM, Qt = k.forwardRef(
  ({
    children: e,
    content: t,
    intent: n,
    side: r = "top",
    sideOffset: o = 4,
    align: s = "center",
    alignOffset: a,
    delayDuration: i,
    disableHoverableContent: c,
    open: l,
    onOpenChange: u,
    className: d,
    ...h
  }, p) => t ? /* @__PURE__ */ f.jsxs(
    ZM,
    {
      ...i !== void 0 && { delayDuration: i },
      ...l !== void 0 && { open: l },
      ...u !== void 0 && { onOpenChange: u },
      ...c !== void 0 && {
        disableHoverableContent: c
      },
      children: [
        /* @__PURE__ */ f.jsx(QM, { asChild: !0, children: e }),
        /* @__PURE__ */ f.jsx(tO, { children: /* @__PURE__ */ f.jsx(
          nO,
          {
            ref: p,
            side: r,
            sideOffset: o,
            align: s,
            ...a !== void 0 && { alignOffset: a },
            className: A(nA({ intent: n }), d),
            ...h,
            children: t
          }
        ) })
      ]
    }
  ) : /* @__PURE__ */ f.jsx(f.Fragment, { children: e })
);
Qt.displayName = "Tooltip";
const rA = ge("space-y-md w-full", {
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
}), c0 = k.forwardRef(
  ({ className: e, variant: t, children: n, ...r }, o) => /* @__PURE__ */ f.jsx(
    "div",
    {
      ref: o,
      className: A(rA({ variant: t }), e),
      ...r,
      children: n
    }
  )
);
c0.displayName = "DataSheet";
const oA = ge(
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
), l0 = k.forwardRef(
  ({
    className: e,
    variant: t,
    children: n,
    isDeleted: r = !1,
    ariaLabels: o,
    tooltipMessages: s,
    onEdit: a,
    onRemove: i,
    onRestore: c,
    ...l
  }, u) => {
    const d = a || i || c;
    return /* @__PURE__ */ f.jsxs(
      "header",
      {
        ref: u,
        className: A(
          oA({ variant: t }),
          d && "flex items-center justify-between",
          e
        ),
        ...l,
        children: [
          /* @__PURE__ */ f.jsx("div", { className: A(r && "line-through opacity-60"), children: n }),
          d && /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex", children: [
            a && /* @__PURE__ */ f.jsx(
              Qt,
              {
                content: r ? null : (s == null ? void 0 : s.edit) ?? null,
                disableHoverableContent: !0,
                children: /* @__PURE__ */ f.jsx(
                  qe,
                  {
                    "aria-label": (o == null ? void 0 : o.edit) ?? void 0,
                    size: "icon",
                    intent: "text",
                    icon: gv,
                    disabled: r,
                    onClick: a,
                    className: A(
                      "text-shape-primary [&_svg]:!size-5",
                      r && "cursor-not-allowed!"
                    )
                  }
                )
              }
            ),
            i && !r && /* @__PURE__ */ f.jsx(
              Qt,
              {
                content: (s == null ? void 0 : s.remove) ?? null,
                disableHoverableContent: !0,
                children: /* @__PURE__ */ f.jsx(
                  qe,
                  {
                    "aria-label": (o == null ? void 0 : o.remove) ?? void 0,
                    size: "icon",
                    intent: "text",
                    icon: yv,
                    onClick: i,
                    danger: !0,
                    className: "[&_svg]:!size-5"
                  }
                )
              }
            ),
            c && r && /* @__PURE__ */ f.jsx(
              Qt,
              {
                content: (s == null ? void 0 : s.restore) ?? null,
                disableHoverableContent: !0,
                children: /* @__PURE__ */ f.jsx(
                  qe,
                  {
                    "aria-label": (o == null ? void 0 : o.restore) ?? void 0,
                    size: "icon",
                    intent: "text",
                    icon: bv,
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
l0.displayName = "DataSheetHeader";
const d0 = k.forwardRef(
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
d0.displayName = "DataSheetSection";
const sA = ge("py-sm", {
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
}), aA = ge(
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
), iA = ge(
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
), u0 = k.forwardRef(({ className: e, label: t, orientation: n, spacing: r, children: o, ...s }, a) => {
  const i = k.useId(), c = k.Children.map(o, (l) => {
    if (!k.isValidElement(l)) return l;
    const d = l.props["aria-labelledby"];
    return k.cloneElement(
      l,
      {
        "aria-labelledby": d ? `${d} ${i}` : i
      }
    );
  });
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: a,
      className: A(
        sA({ orientation: n, spacing: r }),
        e
      ),
      ...s,
      children: [
        /* @__PURE__ */ f.jsx(
          "div",
          {
            id: i,
            className: A(aA({ orientation: n })),
            children: t
          }
        ),
        /* @__PURE__ */ f.jsx("div", { className: A(iA({ orientation: n })), children: c })
      ]
    }
  );
});
u0.displayName = "DataSheetKeyValue";
const cA = {
  actionsColumnParts: 10
}, f0 = k.createContext(
  cA
), lA = () => k.useContext(f0), h0 = k.createContext({}), p0 = () => k.useContext(
  h0
);
function dA({
  className: e,
  children: t,
  onEditRow: n,
  onRemoveRow: r,
  onRestoreRow: o,
  actionsColumnParts: s = 10,
  mobileMinWidth: a = "40rem",
  style: i,
  ...c
}, l) {
  const u = k.useRef(null);
  k.useImperativeHandle(l, () => u.current);
  const { hasOverflow: d, startShadow: h, endShadow: p } = a0(u), b = k.useMemo(
    () => ({
      actionsColumnParts: s,
      ...n && { onEditRow: n },
      ...r && { onRemoveRow: r },
      ...o && { onRestoreRow: o }
    }),
    [s, n, r, o]
  );
  return /* @__PURE__ */ f.jsx(
    f0.Provider,
    {
      value: b,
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
              "--cc-data-sheet-table-min-width": a,
              ...i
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
        d && /* @__PURE__ */ f.jsx(i0, { startShadow: h, endShadow: p })
      ] })
    }
  );
}
const m0 = k.forwardRef(dA);
m0.displayName = "DataSheetTable";
const v0 = k.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx("thead", { ref: r, className: A("", e), ...n, children: t }));
v0.displayName = "DataSheetTableHeader";
const g0 = k.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx("tbody", { ref: r, className: A("", e), ...n, children: t }));
g0.displayName = "DataSheetTableBody";
function uA({
  className: e,
  header: t,
  item: n,
  isDeleted: r = !1,
  ariaLabels: o,
  tooltipMessages: s,
  children: a,
  ...i
}, c) {
  const l = k.useMemo(() => {
    let d = 0;
    return k.Children.forEach(a, (h) => {
      k.isValidElement(h) && typeof h.props.parts == "number" && (d += h.props.parts);
    }), d > 0 ? d : void 0;
  }, [a]), u = {
    ...n !== void 0 && { item: n },
    ...l !== void 0 && { totalParts: l },
    isDeleted: r,
    ...o && { ariaLabels: o },
    ...s && { tooltipMessages: s }
  };
  return /* @__PURE__ */ f.jsx(
    h0.Provider,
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
          ...i,
          children: a
        }
      )
    }
  );
}
const b0 = k.forwardRef(uA);
b0.displayName = "DataSheetTableRow";
const ic = k.forwardRef(({ className: e, header: t, parts: n, children: r, style: o, ...s }, a) => {
  const i = t ? "th" : "td", { totalParts: c, isDeleted: l } = p0(), u = n !== void 0 && c !== void 0 ? { width: `${n / c * 100}%`, ...o } : o, d = typeof r == "string" ? r.trim() : String(r || ""), h = l && !t && d !== "" && d !== "-";
  return /* @__PURE__ */ f.jsx(
    i,
    {
      ref: a,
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
ic.displayName = "DataSheetTableCell";
function fA({
  className: e,
  header: t,
  item: n,
  children: r,
  ...o
}, s) {
  const { onEditRow: a, onRemoveRow: i, onRestoreRow: c, actionsColumnParts: l } = lA(), {
    item: u,
    isDeleted: d,
    ariaLabels: h,
    tooltipMessages: p
  } = p0(), b = n ?? u;
  return t ? /* @__PURE__ */ f.jsx(
    ic,
    {
      ref: s,
      header: !0,
      parts: l,
      className: e,
      ...o,
      children: r
    }
  ) : a || i || c ? /* @__PURE__ */ f.jsx(
    ic,
    {
      ref: s,
      parts: l,
      className: A("align-top", e),
      ...o,
      children: /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex", children: [
        a && b && /* @__PURE__ */ f.jsx(
          Qt,
          {
            content: d ? null : (p == null ? void 0 : p.edit) ?? null,
            disableHoverableContent: !0,
            children: /* @__PURE__ */ f.jsx(
              qe,
              {
                "aria-label": (h == null ? void 0 : h.edit) ?? void 0,
                size: "icon",
                intent: "text",
                icon: gv,
                disabled: d,
                onClick: () => a(b),
                className: A(
                  "text-shape-primary [&_svg]:size-5!",
                  d && "cursor-not-allowed!"
                )
              }
            )
          }
        ),
        i && b && !d && /* @__PURE__ */ f.jsx(
          Qt,
          {
            content: (p == null ? void 0 : p.remove) ?? null,
            disableHoverableContent: !0,
            children: /* @__PURE__ */ f.jsx(
              qe,
              {
                "aria-label": (h == null ? void 0 : h.remove) ?? void 0,
                size: "icon",
                intent: "text",
                icon: yv,
                onClick: () => i(b),
                danger: !0,
                className: "[&_svg]:!size-5"
              }
            )
          }
        ),
        c && b && d && /* @__PURE__ */ f.jsx(
          Qt,
          {
            content: (p == null ? void 0 : p.restore) ?? null,
            disableHoverableContent: !0,
            children: /* @__PURE__ */ f.jsx(
              qe,
              {
                "aria-label": (h == null ? void 0 : h.restore) ?? void 0,
                size: "icon",
                intent: "text",
                icon: bv,
                onClick: () => c(b),
                className: "text-shape-primary [&_svg]:!size-5"
              }
            )
          }
        )
      ] })
    }
  ) : null;
}
const y0 = k.forwardRef(
  fA
);
y0.displayName = "DataSheetTableActionsCell";
const x0 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(qe, { ref: n, className: A("w-full", e), ...t }));
x0.displayName = "DataSheetAction";
const z7 = Object.assign(c0, {
  Header: l0,
  Section: d0,
  KeyValue: u0,
  Table: m0,
  TableHeader: v0,
  TableBody: g0,
  TableRow: b0,
  TableCell: ic,
  TableActionsCell: y0,
  Action: x0
}), w0 = ge(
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
), hA = ge(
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
), ta = ge(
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
), ul = k.forwardRef(
  ({
    invalid: e,
    prefixIcon: t,
    trailingIcon: n,
    onTrailingIconClick: r,
    trailingIconSize: o = 14,
    prefixIconSize: s = 14,
    className: a,
    onKeyDown: i,
    onKeyUp: c,
    onCompositionStart: l,
    onCompositionEnd: u,
    ...d
  }, h) => {
    const p = !!t, b = !!n, x = !!r, y = d.type === "number", { compositionHandlers: w, guardKeyHandler: g } = dl(), v = (S) => {
      w.onCompositionStart(S), l == null || l(S);
    }, C = (S) => {
      w.onCompositionEnd(S), u == null || u(S);
    };
    return /* @__PURE__ */ f.jsxs("div", { className: A(w0({ invalid: e }), a), children: [
      t && /* @__PURE__ */ f.jsx(
        "div",
        {
          className: ta({ position: "prefix", interactive: !1 }),
          children: bt(t, { size: s })
        }
      ),
      /* @__PURE__ */ f.jsx(
        "input",
        {
          ref: h,
          className: hA({ hasPrefix: p, hasTrailing: b, isNumeric: y }),
          ...d,
          onKeyDown: g(i),
          onKeyUp: g(c),
          onCompositionStart: v,
          onCompositionEnd: C
        }
      ),
      n && /* @__PURE__ */ f.jsx(f.Fragment, { children: x ? /* @__PURE__ */ f.jsx(
        "button",
        {
          type: "button",
          className: ta({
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
          className: ta({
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
const pA = `bg-surface-primary rounded-lg z-dropdown w-auto max-w-none shadow-lg
  max-h-[var(--radix-popover-content-available-height)] overflow-y-auto`, wi = (e) => {
  if (!e) return null;
  if (e instanceof Date)
    return isNaN(e.getTime()) ? null : e;
  const t = new Date(e);
  return isNaN(t.getTime()) ? null : t;
}, mA = (e) => e.toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric"
}), vA = k.forwardRef(
  ({
    value: e,
    onChange: t,
    defaultValue: n,
    minDate: r,
    maxDate: o,
    calendarFooter: s,
    disabled: a = !1,
    error: i = !1,
    invalid: c = !1,
    icon: l,
    iconSize: u = 14,
    placeholder: d,
    formatDate: h = mA,
    className: p,
    contentClassName: b,
    defaultOpen: x = !1,
    open: y,
    onOpenChange: w,
    side: g = "bottom",
    locale: v = "ja",
    ...C
  }, S) => {
    const [_, P] = k.useState(
      () => wi(n || null)
    ), [M, O] = k.useState(x), R = e !== void 0, N = R ? wi(e) : _, I = y !== void 0 ? y : M, j = k.useMemo(
      () => wi(r || null),
      [r]
    ), V = k.useMemo(
      () => wi(o || null),
      [o]
    ), L = k.useMemo(() => !j || !V ? !0 : j <= V, [j, V]), D = (T) => {
      const H = T || null;
      R || P(H), t == null || t(H), H && (y === void 0 && O(!1), w == null || w(!1));
    }, G = (T) => {
      y === void 0 && O(T), w == null || w(T);
    }, z = (T) => {
      switch (T.key) {
        case "ArrowDown":
        case "ArrowUp":
        case "Enter":
        case " ":
          T.preventDefault(), I || G(!0);
          break;
        case "Escape":
          I && (T.preventDefault(), G(!1));
          break;
      }
    };
    return /* @__PURE__ */ f.jsxs(lb, { open: I, onOpenChange: G, children: [
      /* @__PURE__ */ f.jsx(db, { asChild: !0, children: /* @__PURE__ */ f.jsx(
        ul,
        {
          ...C,
          ref: S,
          type: "text",
          readOnly: !0,
          placeholder: d,
          value: N ? h(N) : "",
          disabled: a,
          invalid: i || c,
          trailingIcon: l || d2,
          trailingIconSize: u,
          onTrailingIconClick: () => !a && G(!I),
          className: A(
            I && "ring-interactive-focused ring-4",
            p
          ),
          onKeyDown: z,
          onClick: () => !a && G(!I),
          "aria-expanded": I,
          "aria-haspopup": "dialog"
        }
      ) }),
      /* @__PURE__ */ f.jsx(fb, { children: /* @__PURE__ */ f.jsx(
        yf,
        {
          className: A(pA, b),
          sideOffset: 4,
          align: "start",
          alignOffset: 0,
          side: g,
          collisionPadding: 16,
          onEscapeKeyDown: () => G(!1),
          onPointerDownOutside: () => G(!1),
          role: "dialog",
          "aria-label": "Date picker calendar",
          children: /* @__PURE__ */ f.jsx(
            n0,
            {
              value: N,
              onChange: D,
              ...j && { minDate: j },
              ...V && { maxDate: V },
              disabled: !L,
              footer: s,
              showOutsideDays: !0,
              fixedWeeks: !0,
              defaultMonth: N || /* @__PURE__ */ new Date(),
              locale: v
            }
          )
        }
      ) })
    ] });
  }
);
vA.displayName = "DatePicker";
const gA = /* @__PURE__ */ new Set([
  "text",
  "search",
  "email",
  "url",
  "tel",
  "number",
  "password"
]), bA = 'input, textarea, select, [role="combobox"], [contenteditable="true"]';
function yA(e) {
  var n;
  if (e.hasAttribute("hidden") || e.closest('[aria-hidden="true"]') || e instanceof HTMLInputElement && e.type === "hidden")
    return !1;
  const t = (n = e.ownerDocument.defaultView) == null ? void 0 : n.getComputedStyle(e);
  return (t == null ? void 0 : t.display) !== "none" && (t == null ? void 0 : t.visibility) !== "hidden";
}
function xA(e) {
  if (e.getAttribute("aria-disabled") === "true") return !1;
  const t = e;
  return !t.disabled && !t.readOnly;
}
function wA(e) {
  const t = e.getAttribute("role");
  return t !== null && t !== "textbox" || e.hasAttribute("aria-autocomplete") || e.hasAttribute("aria-haspopup") ? !1 : e instanceof HTMLTextAreaElement ? !0 : e instanceof HTMLInputElement ? gA.has(e.type) : !1;
}
function CA(e) {
  const t = Array.from(
    e.querySelectorAll(bA)
  ).filter(yA).filter(xA), n = t[0];
  return !n || !wA(n) || n.value.trim() !== "" && t.length > 1 ? null : n;
}
function SA(e) {
  e.preventDefault();
  const t = e.currentTarget instanceof HTMLElement ? e.currentTarget : e.target;
  if (!(t instanceof HTMLElement)) return;
  const n = CA(t);
  if (!n) {
    t.focus();
    return;
  }
  n.focus(), n.value !== "" && n.select();
}
const _A = {
  md: "max-w-screen-sm",
  lg: "max-w-screen-lg"
}, kA = [
  {
    label: "Confirm",
    value: !0,
    intent: "primary"
  }
], B7 = ({
  isOpen: e,
  onClose: t,
  onCancel: n = (p) => p(),
  title: r,
  children: o,
  busy: s,
  actions: a = kA,
  cancellable: i = !0,
  cancelButtonLabel: c = "キャンセル",
  allowClickOutside: l = !0,
  onOpenAutoFocus: u = SA,
  bodyClassName: d,
  size: h = "md"
}) => {
  const [p, b] = k.useState(-1), y = s !== void 0 ? s : p !== -1, w = async (S) => {
    const _ = a.indexOf(S);
    if (S.onAction) {
      b(_);
      const P = await S.onAction(t);
      if (b(-1), P === !1)
        return;
    } else
      b(-1);
    e && t(S.value);
  }, g = () => {
    n(t);
  }, v = (S) => {
    S.preventDefault(), i && !y && l && n(t);
  }, C = (S) => {
    if (y) {
      S.preventDefault();
      return;
    }
    S.preventDefault(), n(t);
  };
  return /* @__PURE__ */ f.jsx(Tc, { open: e, onOpenChange: t, children: /* @__PURE__ */ f.jsx(jc, { children: /* @__PURE__ */ f.jsx(
    $c,
    {
      className: `bg-surface-scrimmed top-0 left-0 z-dialog fixed h-full
            w-full`,
      children: /* @__PURE__ */ f.jsxs(
        Wc,
        {
          "aria-describedby": void 0,
          onPointerDownOutside: v,
          onEscapeKeyDown: C,
          onOpenAutoFocus: u,
          className: A(
            `bg-surface-primary rounded-lg z-dialog min-w-96 max-md:flex
              max-md:max-h-[calc(100dvh-2rem)] max-md:w-[calc(100vw-2rem)]
              max-md:min-w-0 max-md:flex-col fixed top-1/2 left-1/2 w-2/3
              -translate-x-1/2 -translate-y-1/2 transform`,
            _A[h]
          ),
          children: [
            /* @__PURE__ */ f.jsx("header", { className: "px-xl py-lg", children: r && /* @__PURE__ */ f.jsx(
              ef,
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
                  i && /* @__PURE__ */ f.jsx(
                    qe,
                    {
                      intent: "tertiary",
                      onClick: g,
                      disabled: y,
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
                        { "ml-auto": !i }
                      ),
                      children: a.map((S, _) => {
                        const { label: P, classNames: M, onAction: O, value: R, ...N } = S;
                        return /* @__PURE__ */ f.jsx(
                          qe,
                          {
                            loading: p === _,
                            ...N,
                            intent: S.intent || "primary",
                            className: M,
                            onClick: () => w(S),
                            children: P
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
}, C0 = Oa(void 0), Kf = () => {
  const e = da(C0);
  if (!e)
    throw new Error(
      "MultiStepDialog components must be used within MultiStepDialog.Root"
    );
  return e;
}, PA = ({
  isOpen: e,
  onClose: t,
  onCancel: n = (l) => l(),
  children: r,
  initialStep: o = 0,
  currentStep: s,
  cancellable: a = !0,
  allowClickOutside: i = !0,
  onStepChange: c
}) => {
  const [l, u] = ht(o), d = s !== void 0 ? s : l, h = k.Children.toArray(r).filter(
    (S) => k.isValidElement(S) && S.type === S0
  ), p = h.length, b = (S) => {
    S >= 0 && S < p && (s === void 0 && u(S), c == null || c(S));
  }, x = () => b(d + 1), y = () => b(d - 1), w = (S) => {
    s === void 0 && u(o), t(S);
  }, g = (S) => {
    S.preventDefault(), a && i && n(w);
  }, v = (S) => {
    S.preventDefault(), a && n(w);
  }, C = {
    currentStep: d,
    totalSteps: p,
    goToStep: b,
    nextStep: x,
    prevStep: y,
    isFirstStep: d === 0,
    isLastStep: d === p - 1,
    cancellable: a,
    onClose: w,
    onCancel: n
  };
  return /* @__PURE__ */ f.jsx(C0.Provider, { value: C, children: /* @__PURE__ */ f.jsx(Tc, { open: e, onOpenChange: w, children: /* @__PURE__ */ f.jsx(jc, { children: /* @__PURE__ */ f.jsx(
    $c,
    {
      className: `bg-surface-scrimmed top-0 left-0 z-dialog fixed h-full
              w-full`,
      children: /* @__PURE__ */ f.jsx(
        Wc,
        {
          className: `bg-surface-primary rounded-lg z-dialog max-w-screen-sm
                min-w-96 max-md:flex max-md:max-h-[calc(100dvh-2rem)]
                max-md:w-[calc(100vw-2rem)] max-md:min-w-0 max-md:flex-col fixed
                top-1/2 left-1/2 w-2/3 -translate-x-1/2 -translate-y-1/2
                transform`,
          onPointerDownOutside: g,
          onEscapeKeyDown: v,
          children: h[d]
        }
      )
    }
  ) }) }) });
}, S0 = ({ children: e }) => /* @__PURE__ */ f.jsx("div", { className: "max-md:min-h-0 flex flex-col", children: e }), EA = ({ children: e }) => /* @__PURE__ */ f.jsx("header", { className: "px-xl py-lg", children: /* @__PURE__ */ f.jsx(
  ef,
  {
    className: `text-xxl text-body-primary font-bold flex items-center
          leading-[1.2]`,
    children: e
  }
) }), MA = ({ children: e, className: t }) => /* @__PURE__ */ f.jsx(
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
), OA = ({
  children: e,
  showCancel: t = !0,
  cancelLabel: n = "キャンセル",
  onCancel: r
}) => {
  const { onCancel: o, onClose: s, cancellable: a } = Kf(), i = () => {
    r && r(), o(s);
  };
  return /* @__PURE__ */ f.jsxs(
    "footer",
    {
      className: `px-xl py-md max-md:gap-xs max-md:flex-col-reverse flex
        justify-between`,
      children: [
        /* @__PURE__ */ f.jsx("div", { className: "gap-xs max-md:empty:hidden max-md:*:w-full flex", children: t && a && /* @__PURE__ */ f.jsx(qe, { intent: "tertiary", onClick: i, children: n }) }),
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
}, RA = ({
  label: e,
  onAction: t,
  value: n,
  closeOnAction: r = !1,
  ...o
}) => {
  const s = Kf(), a = {
    nextStep: s.nextStep,
    prevStep: s.prevStep,
    goToStep: s.goToStep,
    currentStep: s.currentStep,
    totalSteps: s.totalSteps,
    isFirstStep: s.isFirstStep,
    isLastStep: s.isLastStep
  }, i = async () => {
    t && await t(a);
  };
  return r ? /* @__PURE__ */ f.jsx(xg, { asChild: !0, children: /* @__PURE__ */ f.jsx(qe, { ...o, onClick: i, children: e }) }) : /* @__PURE__ */ f.jsx(qe, { ...o, onClick: i, children: e });
}, H7 = {
  Root: PA,
  Step: S0,
  Header: EA,
  Body: MA,
  Footer: OA,
  Action: RA,
  useMultiStepDialog: Kf
}, G7 = ({
  label: e,
  children: t,
  className: n,
  name: r,
  error: o,
  description: s,
  optional: a
}) => {
  const i = k.isValidElement(t) ? k.cloneElement(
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
          a && /* @__PURE__ */ f.jsx("span", { className: "text-body-secondary", children: "(任意)" })
        ]
      }
    ),
    i,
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
}, _0 = Oa(void 0), k0 = Oa(!1), P0 = ({
  defaultCollapsed: e = !1,
  children: t
}) => {
  const [n, r] = k.useState(e), o = k.useCallback(() => {
    r((a) => !a);
  }, []), s = k.useMemo(
    () => ({
      isCollapsed: n,
      setIsCollapsed: r,
      toggleCollapsed: o
    }),
    [n, r, o]
  );
  return /* @__PURE__ */ f.jsx(_0.Provider, { value: s, children: t });
}, DA = ({
  children: e
}) => /* @__PURE__ */ f.jsx(k0.Provider, { value: !0, children: e }), Ha = () => {
  const e = da(_0);
  if (e === void 0)
    throw new Error(
      "useSideNavigation must be used within a SideNavigationProvider"
    );
  const t = da(k0);
  return { ...e, isInFooter: t };
}, NA = ge(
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
), E0 = k.forwardRef(
  ({
    className: e,
    variant: t,
    size: n,
    asChild: r = !1,
    label: o,
    tooltipLabel: s,
    children: a,
    disabled: i,
    ...c
  }, l) => {
    const { isCollapsed: u, isInFooter: d } = Ha(), h = r ? ao : "button", p = i ? "disabled" : t, b = /* @__PURE__ */ f.jsx(
      h,
      {
        ref: l,
        className: A(
          NA({
            variant: p,
            size: n,
            collapsed: u
          }),
          !d && "font-bold",
          e
        ),
        disabled: i,
        ...c,
        children: a || o
      }
    );
    return u && s ? /* @__PURE__ */ f.jsx(Qt, { content: s, side: "right", delayDuration: 0, children: b }) : b;
  }
);
E0.displayName = "SideNavigationItem";
const AA = ge("flex flex-col", {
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
}), M0 = k.forwardRef(({ className: e, title: t, children: n, isLast: r, ...o }, s) => {
  const { isCollapsed: a } = Ha();
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      ref: s,
      className: A(
        AA({ isCollapsed: a, isLast: r }),
        e
      ),
      ...o,
      children: [
        t && !a && /* @__PURE__ */ f.jsx(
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
M0.displayName = "SideNavigationSection";
const IA = {
  in: "animate-in slide-in-from-top",
  out: "animate-out slide-out-to-top",
  duration: 270
}, O0 = k.createContext(null), _m = `bg-surface-secondary px-md gap-sm flex
  h-(--cc-mobile-header-height) items-center justify-between`, Yd = k.forwardRef(({ icon: e, label: t, className: n, ...r }, o) => /* @__PURE__ */ f.jsxs(
  "button",
  {
    ref: o,
    type: "button",
    className: A(
      `text-shape-primary hover:bg-interactive-neutral-hover
      focus-visible:ring-interactive-focused size-10 rounded-sm inline-flex
      shrink-0 cursor-pointer items-center justify-center focus-visible:ring-2
      focus-visible:outline-none`,
      n
    ),
    ...r,
    children: [
      /* @__PURE__ */ f.jsx(e, { className: "size-6", "aria-hidden": !0 }),
      /* @__PURE__ */ f.jsx("span", { className: "sr-only", children: t })
    ]
  }
));
Yd.displayName = "MobileNavigationMenuButton";
const TA = k.forwardRef(
  ({
    header: e,
    end: t,
    menuEnd: n,
    menuTop: r,
    children: o,
    open: s,
    defaultOpen: a = !1,
    onOpenChange: i,
    animation: c,
    openMenuLabel: l = "メニューを開く",
    closeMenuLabel: u = "メニューを閉じる",
    menuLabel: d = "メニュー",
    className: h,
    ...p
  }, b) => {
    const x = k.useRef(null);
    k.useImperativeHandle(b, () => x.current);
    const y = k.useId(), [w, g] = k.useState(a), v = s !== void 0, C = v ? s : w, S = k.useRef(i);
    k.useEffect(() => {
      S.current = i;
    });
    const _ = k.useCallback(
      (N) => {
        var I;
        v || g(N), (I = S.current) == null || I.call(S, N);
      },
      [v]
    );
    k.useEffect(() => {
      const N = x.current;
      if (!C || !N) return;
      const I = () => {
        getComputedStyle(N).display === "none" && _(!1);
      };
      I();
      const j = new ResizeObserver(I);
      return j.observe(N), () => j.disconnect();
    }, [C, _]);
    const P = k.useMemo(
      () => ({ close: () => _(!1) }),
      [_]
    ), M = c === !1 ? null : { ...IA, ...c }, O = M ? {
      animationDuration: `${M.duration}ms`,
      animationTimingFunction: M.easing,
      // Holds the closed state between the end of the animation and the
      // unmount, which would otherwise flash the open menu for a frame
      animationFillMode: C ? void 0 : "forwards"
    } : void 0, R = (N, I) => /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("div", { className: "min-w-0 flex items-center", children: e }),
      /* @__PURE__ */ f.jsxs("div", { className: "gap-xs flex shrink-0 items-center", children: [
        N,
        I
      ] })
    ] });
    return /* @__PURE__ */ f.jsx(P0, { children: /* @__PURE__ */ f.jsxs(Tc, { open: C, onOpenChange: _, children: [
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
            _m,
            "z-navigation inset-x-0 top-0 md:hidden fixed",
            h
          ),
          ...p,
          children: R(
            t,
            /* @__PURE__ */ f.jsx(JS, { asChild: !0, children: /* @__PURE__ */ f.jsx(Yd, { icon: D2, label: l }) })
          )
        }
      ),
      /* @__PURE__ */ f.jsxs(jc, { children: [
        /* @__PURE__ */ f.jsx($c, { className: "z-drawer inset-0 md:hidden fixed" }),
        /* @__PURE__ */ f.jsxs(
          Wc,
          {
            "aria-describedby": void 0,
            className: A(
              "z-drawer inset-0 md:hidden fixed flex flex-col",
              M && (C ? "animate-in" : "animate-out"),
              "motion-reduce:animate-none"
            ),
            style: O,
            children: [
              /* @__PURE__ */ f.jsx(ef, { className: "sr-only", children: d }),
              /* @__PURE__ */ f.jsx("div", { className: A(_m, "z-slight relative", h), children: R(
                n,
                /* @__PURE__ */ f.jsx(xg, { asChild: !0, children: /* @__PURE__ */ f.jsx(Yd, { icon: $u, label: u }) })
              ) }),
              /* @__PURE__ */ f.jsxs(
                "nav",
                {
                  "aria-labelledby": y,
                  className: A(
                    `bg-surface-primary p-md gap-md flex flex-1 flex-col
                  overflow-y-auto`,
                    M && (C ? M.in : M.out),
                    "motion-reduce:animate-none"
                  ),
                  style: O,
                  children: [
                    /* @__PURE__ */ f.jsx("span", { id: y, className: "sr-only", children: d }),
                    r && /* @__PURE__ */ f.jsx(
                      "div",
                      {
                        className: `bg-interactive-neutral-selected text-body-primary
                      py-xs px-sm rounded-sm text-sm text-center`,
                        children: r
                      }
                    ),
                    /* @__PURE__ */ f.jsx(O0.Provider, { value: P, children: o })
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
TA.displayName = "MobileNavigation";
const jA = k.forwardRef(
  ({ className: e, onClick: t, closeOnSelect: n = !0, tooltipLabel: r, size: o, ...s }, a) => {
    const i = k.useContext(O0);
    return /* @__PURE__ */ f.jsx(
      E0,
      {
        ref: a,
        className: A("h-11", e),
        onClick: (c) => {
          t == null || t(c), n && (i == null || i.close());
        },
        ...s
      }
    );
  }
);
jA.displayName = "MobileNavigationItem";
const $A = k.forwardRef(({ className: e, isLast: t, isCollapsed: n, ...r }, o) => /* @__PURE__ */ f.jsx(
  M0,
  {
    ref: o,
    className: A("px-0 items-stretch", e),
    ...r
  }
));
$A.displayName = "MobileNavigationSection";
const R0 = lb, WA = db, FA = TP, qf = k.forwardRef(({ className: e, align: t = "center", sideOffset: n = 4, ...r }, o) => /* @__PURE__ */ f.jsx(fb, { children: /* @__PURE__ */ f.jsx(
  yf,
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
qf.displayName = yf.displayName;
const LA = (e) => typeof e == "string" ? e : e.label || e.value || String(e), VA = (e, t) => typeof e == "string" ? `${e}-${t}` : `${e.value || e}-${t}`, D0 = k.forwardRef(
  (e, t) => {
    const {
      value: n,
      onChange: r,
      suggestions: o,
      onSearch: s,
      onSelect: a,
      renderSuggestion: i,
      getSuggestionValue: c = LA,
      getSuggestionKey: l = VA,
      debounceMs: u = 300,
      minQueryLength: d = 0,
      loadingText: h = "Loading...",
      disabled: p,
      onFocus: b,
      onBlur: x,
      onKeyDown: y,
      ...w
    } = e, [g, v] = ht(!1), [C, S] = ht(
      []
    ), [_, P] = ht(!1), M = yt(null), [O, R] = ht(0), N = yt([]), I = eA(n, u), j = Qr(() => {
      if (!o)
        return C;
      if (!n || n.length < d)
        return o;
      const H = n.toLowerCase();
      return o.filter((E) => c(E).toLowerCase().includes(H));
    }, [
      o,
      C,
      n,
      d,
      c
    ]);
    xn(() => {
      if (s) {
        if (I.length < d) {
          S([]), v(!1), P(!1);
          return;
        }
        return M.current && M.current.abort(), M.current = new AbortController(), P(!0), s(I).then((H) => {
          S(H);
        }).catch((H) => {
          H.name !== "AbortError" && console.debug("AutoSuggest search failed:", H), S([]);
        }).finally(() => {
          P(!1);
        }), () => {
          M.current && M.current.abort();
        };
      }
    }, [I, s, d]);
    const V = Me(
      (H) => {
        const E = c(H);
        r(E), a == null || a(H), v(!1);
      },
      [r, a, c]
    ), L = Me(
      (H) => {
        p || v(!0), b == null || b(H);
      },
      [p, b]
    ), D = Me(
      (H) => {
        v(!1), x == null || x(H);
      },
      [x]
    ), G = Me(
      (H) => {
        const E = H.target.value;
        r(E), !g && j.length > 0 && v(!0);
      },
      [r, g, j.length]
    );
    xn(() => {
      R(0), N.current = [];
    }, [j]), xn(() => {
      var H;
      g && O >= 0 && N.current[O] && ((H = N.current[O]) == null || H.scrollIntoView({
        block: "nearest"
      }));
    }, [O, g]);
    const z = Me(
      (H) => {
        if (!g) {
          y == null || y(H);
          return;
        }
        switch (H.key) {
          case "Escape":
            H.preventDefault(), v(!1);
            break;
          case "Enter": {
            H.preventDefault();
            const E = j[O];
            E && V(E);
            break;
          }
          case "ArrowDown":
            H.preventDefault(), R(
              (E) => E < j.length - 1 ? E + 1 : E
            );
            break;
          case "ArrowUp":
            H.preventDefault(), R((E) => E > 0 ? E - 1 : E);
            break;
        }
        y == null || y(H);
      },
      [g, O, j, V, y]
    ), B = g && !p && (j.length > 0 || _), T = B && O >= 0 ? `autosuggest-item-${O}` : void 0;
    return /* @__PURE__ */ f.jsxs(R0, { open: B, children: [
      /* @__PURE__ */ f.jsx(FA, { asChild: !0, children: /* @__PURE__ */ f.jsx(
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
          "aria-activedescendant": T,
          "aria-autocomplete": "list",
          ...w
        }
      ) }),
      /* @__PURE__ */ f.jsx(
        qf,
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
                /* @__PURE__ */ f.jsx(O2, { className: "h-4 w-4 animate-spin" }),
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
              children: j.map((H, E) => {
                const W = c(H), U = E === O, F = `autosuggest-item-${E}`;
                return /* @__PURE__ */ f.jsx(
                  "div",
                  {
                    id: F,
                    ref: ($) => {
                      N.current[E] = $;
                    },
                    role: "option",
                    "aria-selected": U,
                    "data-value": W,
                    onClick: () => V(H),
                    onPointerDown: ($) => {
                      $.preventDefault(), V(H);
                    },
                    onMouseEnter: () => R(E),
                    className: A(
                      `min-h-10 px-lg py-1.5 relative flex cursor-default
                        items-center`,
                      "break-words whitespace-normal outline-none select-none",
                      "hover:bg-interactive-neutral-hover",
                      U && "bg-interactive-neutral-hover"
                    ),
                    children: i ? i(H) : c(H)
                  },
                  l(H, E)
                );
              })
            }
          )
        }
      )
    ] });
  }
);
D0.displayName = "AutoSuggest";
var Ee = /* @__PURE__ */ ((e) => (e.AccentBambooSoft = "--token-color-text-accent-bamboo-soft", e.AccentBambooStrong = "--token-color-text-accent-bamboo-strong", e.AccentCharchoalSoft = "--token-color-text-accent-charchoal-soft", e.AccentCharchoalStrong = "--token-color-text-accent-charchoal-strong", e.AccentCyanSoft = "--token-color-text-accent-cyan-soft", e.AccentCyanStrong = "--token-color-text-accent-cyan-strong", e.AccentGrassSoft = "--token-color-text-accent-grass-soft", e.AccentGrassStrong = "--token-color-text-accent-grass-strong", e.AccentGraySoft = "--token-color-text-accent-gray-soft", e.AccentGrayStrong = "--token-color-text-accent-gray-strong", e.AccentGreenSoft = "--token-color-text-accent-green-soft", e.AccentGreenStrong = "--token-color-text-accent-green-strong", e.AccentLemonSoft = "--token-color-text-accent-lemon-soft", e.AccentLemonStrong = "--token-color-text-accent-lemon-strong", e.AccentLimeSoft = "--token-color-text-accent-lime-soft", e.AccentLimeStrong = "--token-color-text-accent-lime-strong", e.AccentMagentaSoft = "--token-color-text-accent-magenta-soft", e.AccentMagentaStrong = "--token-color-text-accent-magenta-strong", e.AccentOrangeSoft = "--token-color-text-accent-orange-soft", e.AccentOrangeStrong = "--token-color-text-accent-orange-strong", e.AccentPeacockSoft = "--token-color-text-accent-peacock-soft", e.AccentPeacockStrong = "--token-color-text-accent-peacock-strong", e.AccentPurpleSoft = "--token-color-text-accent-purple-soft", e.AccentPurpleStrong = "--token-color-text-accent-purple-strong", e.AccentSeaSoft = "--token-color-text-accent-sea-soft", e.AccentSeaStrong = "--token-color-text-accent-sea-strong", e.AccentSkySoft = "--token-color-text-accent-sky-soft", e.AccentSkyStrong = "--token-color-text-accent-sky-strong", e.AccentSunSoft = "--token-color-text-accent-sun-soft", e.AccentSunStrong = "--token-color-text-accent-sun-strong", e.AccentVioletSoft = "--token-color-text-accent-violet-soft", e.AccentVioletStrong = "--token-color-text-accent-violet-strong", e.AccentWoodSoft = "--token-color-text-accent-wood-soft", e.AccentWoodStrong = "--token-color-text-accent-wood-strong", e.AccentYellowSoft = "--token-color-text-accent-yellow-soft", e.AccentYellowStrong = "--token-color-text-accent-yellow-strong", e.BodyAlert = "--token-color-text-body-alert", e.BodyDisabled = "--token-color-text-body-disabled", e.BodyInverse = "--token-color-text-body-inverse", e.BodyPlaceholder = "--token-color-text-body-placeholder", e.BodyPrimary = "--token-color-text-body-primary", e.BodySecondary = "--token-color-text-body-secondary", e.BodySuccess = "--token-color-text-body-success", e.BodyWarning = "--token-color-text-body-warning", e.InteractiveAlertActive = "--token-color-text-interactive-alert-active", e.InteractiveAlertDefault = "--token-color-text-interactive-alert-default", e.InteractiveAlertHover = "--token-color-text-interactive-alert-hover", e.InteractiveDisabled = "--token-color-text-interactive-disabled", e.InteractiveHeavy = "--token-color-text-interactive-heavy", e.InteractiveInverse = "--token-color-text-interactive-inverse", e.InteractivePrimaryActive = "--token-color-text-interactive-primary-active", e.InteractivePrimaryDefault = "--token-color-text-interactive-primary-default", e.InteractivePrimaryHover = "--token-color-text-interactive-primary-hover", e))(Ee || {}), ae = /* @__PURE__ */ ((e) => (e.AccentBambooPale = "--token-color-shape-accent-bamboo-pale", e.AccentBambooSoft = "--token-color-shape-accent-bamboo-soft", e.AccentBambooStrong = "--token-color-shape-accent-bamboo-strong", e.AccentCharcoalPale = "--token-color-shape-accent-charcoal-pale", e.AccentCharcoalSoft = "--token-color-shape-accent-charcoal-soft", e.AccentCharcoalStrong = "--token-color-shape-accent-charcoal-strong", e.AccentCyanPale = "--token-color-shape-accent-cyan-pale", e.AccentCyanSoft = "--token-color-shape-accent-cyan-soft", e.AccentCyanStrong = "--token-color-shape-accent-cyan-strong", e.AccentGrassPale = "--token-color-shape-accent-grass-pale", e.AccentGrassSoft = "--token-color-shape-accent-grass-soft", e.AccentGrassStrong = "--token-color-shape-accent-grass-strong", e.AccentGrayPale = "--token-color-shape-accent-gray-pale", e.AccentGraySoft = "--token-color-shape-accent-gray-soft", e.AccentGrayStrong = "--token-color-shape-accent-gray-strong", e.AccentGreenPale = "--token-color-shape-accent-green-pale", e.AccentGreenSoft = "--token-color-shape-accent-green-soft", e.AccentGreenStrong = "--token-color-shape-accent-green-strong", e.AccentLemonPale = "--token-color-shape-accent-lemon-pale", e.AccentLemonSoft = "--token-color-shape-accent-lemon-soft", e.AccentLemonStrong = "--token-color-shape-accent-lemon-strong", e.AccentLimePale = "--token-color-shape-accent-lime-pale", e.AccentLimeSoft = "--token-color-shape-accent-lime-soft", e.AccentLimeStrong = "--token-color-shape-accent-lime-strong", e.AccentMagentaPale = "--token-color-shape-accent-magenta-pale", e.AccentMagentaSoft = "--token-color-shape-accent-magenta-soft", e.AccentMagentaStrong = "--token-color-shape-accent-magenta-strong", e.AccentOrangePale = "--token-color-shape-accent-orange-pale", e.AccentOrangeSoft = "--token-color-shape-accent-orange-soft", e.AccentOrangeStrong = "--token-color-shape-accent-orange-strong", e.AccentPeacockPale = "--token-color-shape-accent-peacock-pale", e.AccentPeacockSoft = "--token-color-shape-accent-peacock-soft", e.AccentPeacockStrong = "--token-color-shape-accent-peacock-strong", e.AccentPurplePale = "--token-color-shape-accent-purple-pale", e.AccentPurpleSoft = "--token-color-shape-accent-purple-soft", e.AccentPurpleStrong = "--token-color-shape-accent-purple-strong", e.AccentSeaPale = "--token-color-shape-accent-sea-pale", e.AccentSeaSoft = "--token-color-shape-accent-sea-soft", e.AccentSeaStrong = "--token-color-shape-accent-sea-strong", e.AccentSkyPale = "--token-color-shape-accent-sky-pale", e.AccentSkySoft = "--token-color-shape-accent-sky-soft", e.AccentSkyStrong = "--token-color-shape-accent-sky-strong", e.AccentSunPale = "--token-color-shape-accent-sun-pale", e.AccentSunSoft = "--token-color-shape-accent-sun-soft", e.AccentSunStrong = "--token-color-shape-accent-sun-strong", e.AccentVioletPale = "--token-color-shape-accent-violet-pale", e.AccentVioletSoft = "--token-color-shape-accent-violet-soft", e.AccentVioletStrong = "--token-color-shape-accent-violet-strong", e.AccentWoodPale = "--token-color-shape-accent-wood-pale", e.AccentWoodSoft = "--token-color-shape-accent-wood-soft", e.AccentWoodStrong = "--token-color-shape-accent-wood-strong", e.AccentYellowPale = "--token-color-shape-accent-yellow-pale", e.AccentYellowSoft = "--token-color-shape-accent-yellow-soft", e.AccentYellowStrong = "--token-color-shape-accent-yellow-strong", e.InteractiveAlertActive = "--token-color-shape-interactive-alert-active", e.InteractiveAlertDefault = "--token-color-shape-interactive-alert-default", e.InteractiveAlertHover = "--token-color-shape-interactive-alert-hover", e.InteractiveDisabled = "--token-color-shape-interactive-disabled", e.InteractiveHeavy = "--token-color-shape-interactive-heavy", e.InteractiveInverse = "--token-color-shape-interactive-inverse", e.InteractiveNeutralDefault = "--token-color-shape-interactive-neutral-default", e.InteractiveNeutralDisabled = "--token-color-shape-interactive-neutral-disabled", e.InteractiveNeutralHover = "--token-color-shape-interactive-neutral-hover", e.InteractivePrimaryActive = "--token-color-shape-interactive-primary-active", e.InteractivePrimaryDefault = "--token-color-shape-interactive-primary-default", e.InteractivePrimaryHover = "--token-color-shape-interactive-primary-hover", e.InteractivePrimarySelected = "--token-color-shape-interactive-primary-selected", e.Light = "--token-color-shape-light", e.Primary = "--token-color-shape-primary", e.StatusAlert = "--token-color-shape-status-alert", e.StatusInfo = "--token-color-shape-status-info", e.StatusSuccess = "--token-color-shape-status-success", e.StatusWarning = "--token-color-shape-status-warning", e))(ae || {});
const zA = [
  {
    backgroundColor: ae.AccentSunSoft,
    textColor: Ee.AccentSunStrong,
    iconColor: ae.AccentSunStrong,
    code: 19
  },
  {
    backgroundColor: ae.AccentSunPale,
    textColor: Ee.AccentSunStrong,
    iconColor: ae.AccentSunStrong,
    code: 1
  },
  {
    backgroundColor: ae.AccentWoodSoft,
    textColor: Ee.AccentWoodStrong,
    iconColor: ae.AccentWoodStrong,
    code: 34
  },
  {
    backgroundColor: ae.AccentWoodPale,
    textColor: Ee.AccentWoodStrong,
    iconColor: ae.AccentWoodStrong,
    code: 16
  },
  {
    backgroundColor: ae.AccentOrangeSoft,
    textColor: Ee.AccentOrangeStrong,
    iconColor: ae.AccentOrangeStrong,
    code: 33
  },
  {
    backgroundColor: ae.AccentOrangePale,
    textColor: Ee.AccentOrangeStrong,
    iconColor: ae.AccentOrangeStrong,
    code: 15
  },
  {
    backgroundColor: ae.AccentYellowSoft,
    textColor: Ee.AccentYellowStrong,
    iconColor: ae.AccentYellowStrong,
    code: 32
  },
  {
    backgroundColor: ae.AccentYellowPale,
    textColor: Ee.AccentYellowStrong,
    iconColor: ae.AccentYellowStrong,
    code: 14
  },
  {
    backgroundColor: ae.AccentLemonSoft,
    textColor: Ee.AccentLemonStrong,
    iconColor: ae.AccentLemonStrong,
    code: 31
  },
  {
    backgroundColor: ae.AccentLemonPale,
    textColor: Ee.AccentLemonStrong,
    iconColor: ae.AccentLemonStrong,
    code: 13
  },
  {
    backgroundColor: ae.AccentGrassSoft,
    textColor: Ee.AccentGrassStrong,
    iconColor: ae.AccentGrassStrong,
    code: 30
  },
  {
    backgroundColor: ae.AccentGrassPale,
    textColor: Ee.AccentGrassStrong,
    iconColor: ae.AccentGrassStrong,
    code: 12
  },
  {
    backgroundColor: ae.AccentLimeSoft,
    textColor: Ee.AccentLimeStrong,
    iconColor: ae.AccentLimeStrong,
    code: 29
  },
  {
    backgroundColor: ae.AccentLimePale,
    textColor: Ee.AccentLimeStrong,
    iconColor: ae.AccentLimeStrong,
    code: 11
  },
  {
    backgroundColor: ae.AccentGreenSoft,
    textColor: Ee.AccentGreenStrong,
    iconColor: ae.AccentGreenStrong,
    code: 27
  },
  {
    backgroundColor: ae.AccentGreenPale,
    textColor: Ee.AccentGreenStrong,
    iconColor: ae.AccentGreenStrong,
    code: 9
  },
  {
    backgroundColor: ae.AccentPeacockSoft,
    textColor: Ee.AccentPeacockStrong,
    iconColor: ae.AccentPeacockStrong,
    code: 26
  },
  {
    backgroundColor: ae.AccentPeacockPale,
    textColor: Ee.AccentPeacockStrong,
    iconColor: ae.AccentPeacockStrong,
    code: 8
  },
  {
    backgroundColor: ae.AccentCyanSoft,
    textColor: Ee.AccentCyanStrong,
    iconColor: ae.AccentCyanStrong,
    code: 25
  },
  {
    backgroundColor: ae.AccentCyanPale,
    textColor: Ee.AccentCyanStrong,
    iconColor: ae.AccentCyanStrong,
    code: 7
  },
  {
    backgroundColor: ae.AccentSkySoft,
    textColor: Ee.AccentSkyStrong,
    iconColor: ae.AccentSkyStrong,
    code: 24
  },
  {
    backgroundColor: ae.AccentSkyPale,
    textColor: Ee.AccentSkyStrong,
    iconColor: ae.AccentSkyStrong,
    code: 6
  },
  {
    backgroundColor: ae.AccentSeaSoft,
    textColor: Ee.AccentSeaStrong,
    iconColor: ae.AccentSeaStrong,
    code: 23
  },
  {
    backgroundColor: ae.AccentSeaPale,
    textColor: Ee.AccentSeaStrong,
    iconColor: ae.AccentSeaStrong,
    code: 5
  },
  {
    backgroundColor: ae.AccentVioletSoft,
    textColor: Ee.AccentVioletStrong,
    iconColor: ae.AccentVioletStrong,
    code: 22
  },
  {
    backgroundColor: ae.AccentVioletPale,
    textColor: Ee.AccentVioletStrong,
    iconColor: ae.AccentVioletStrong,
    code: 4
  },
  {
    backgroundColor: ae.AccentPurpleSoft,
    textColor: Ee.AccentPurpleStrong,
    iconColor: ae.AccentPurpleStrong,
    code: 21
  },
  {
    backgroundColor: ae.AccentPurplePale,
    textColor: Ee.AccentPurpleStrong,
    iconColor: ae.AccentPurpleStrong,
    code: 3
  },
  {
    backgroundColor: ae.AccentMagentaSoft,
    textColor: Ee.AccentMagentaStrong,
    iconColor: ae.AccentMagentaStrong,
    code: 20
  },
  {
    backgroundColor: ae.AccentMagentaPale,
    textColor: Ee.AccentMagentaStrong,
    iconColor: ae.AccentMagentaStrong,
    code: 2
  },
  {
    backgroundColor: ae.AccentCharcoalSoft,
    textColor: Ee.AccentCharchoalStrong,
    iconColor: ae.AccentCharcoalStrong,
    code: 35
  },
  {
    backgroundColor: ae.AccentCharcoalPale,
    textColor: Ee.AccentCharchoalStrong,
    iconColor: ae.AccentCharcoalStrong,
    code: 17
  },
  {
    backgroundColor: ae.AccentGraySoft,
    textColor: Ee.AccentGrayStrong,
    iconColor: ae.AccentGrayStrong,
    code: 36
  },
  {
    backgroundColor: ae.AccentGrayPale,
    textColor: Ee.AccentGrayStrong,
    iconColor: ae.AccentGrayStrong,
    code: 18
  },
  // LegacyColor and fallback to default gray (0)
  {
    backgroundColor: ae.AccentGrayPale,
    textColor: Ee.AccentGrayStrong,
    iconColor: ae.AccentGrayStrong,
    code: 0
  },
  {
    backgroundColor: ae.AccentBambooPale,
    textColor: Ee.AccentBambooStrong,
    iconColor: ae.AccentBambooStrong,
    code: 10
  }
], BA = ge(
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
  size: a = "md",
  style: i,
  selected: c = !1,
  variant: l = "primary",
  icon: u,
  disabled: d = !1,
  asChild: h = !1
}) => {
  const p = zA.find(
    (g) => g.code === e
  ), b = () => l === "secondary" ? `var(${p == null ? void 0 : p.iconColor})` : `var(${p == null ? void 0 : p.textColor})`, x = A(
    BA({
      size: a,
      selected: d ? !1 : c,
      interactive: !!s && !d,
      variant: l,
      disabled: d
    }),
    n
  ), y = {
    // Only apply accent background for primary variant
    // Secondary variant uses bg-surface-disabled from CVA (or bg-interactive-disabled when disabled)
    ...l === "primary" && {
      backgroundColor: `var(${p == null ? void 0 : p.backgroundColor})`
    },
    // Only apply inline color when not disabled (Tailwind class handles disabled state)
    ...!d && { color: `var(${p == null ? void 0 : p.textColor})` },
    ...i
  }, w = h ? ao : "div";
  return /* @__PURE__ */ f.jsxs(
    w,
    {
      className: x,
      style: y,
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
            style: d ? void 0 : { color: b() },
            children: bt(u, { size: 14 })
          }
        ),
        h ? /* @__PURE__ */ f.jsx(Cv, { children: t }) : /* @__PURE__ */ f.jsx("div", { className: "pt-0.25 relative h-full truncate", children: t }),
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
}, N0 = k.forwardRef(
  ({
    value: e,
    onChange: t,
    maxTags: n,
    allowDuplicates: r = !0,
    separators: o = [",", "、"],
    placeholder: s = "Add tags...",
    inputValue: a,
    onInputChange: i,
    helperText: c,
    prefixIcon: l,
    trailingIcon: u,
    trailingIconSize: d = 14,
    prefixIconSize: h = 14,
    invalid: p,
    disabled: b,
    className: x,
    onValidateTag: y,
    defaultValidationError: w = "Invalid tag",
    tagColorCode: g = 0,
    splitPastedText: v,
    onPaste: C,
    ...S
  }, _) => {
    const [P, M] = ht(""), O = a ?? P, R = i ?? M, [N, I] = ht(!1), { compositionHandlers: j, guardKeyHandler: V } = dl(), [L, D] = ht(null), G = yt(null);
    k.useImperativeHandle(_, () => G.current);
    const z = k.useMemo(() => {
      const q = o.map(
        (X) => X.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      );
      return new RegExp(q.join("|"));
    }, [o]), B = Me(
      (q) => {
        const X = [...e];
        let be = null;
        for (const ye of q) {
          const ne = ye.trim();
          if (ne && !(!r && X.includes(ne))) {
            if (n && X.length >= n) break;
            if (y) {
              const de = y(ne);
              if (!de.valid) {
                be = de.error ?? w;
                continue;
              }
            }
            X.push(ne);
          }
        }
        be && D(be), X.length !== e.length && (t(X), R(""), be || D(null));
      },
      [
        e,
        t,
        r,
        n,
        R,
        y,
        w
      ]
    ), T = Me(
      (q) => {
        const X = e.filter((be, ye) => ye !== q);
        t(X);
      },
      [e, t]
    ), H = Me(
      (q) => {
        const X = q.target.value, be = X[X.length - 1];
        if (be && o.includes(be)) {
          const ne = X.slice(0, -1);
          ne && B([ne]);
          return;
        }
        const ye = X.split(z);
        if (ye.length > 1) {
          B(ye);
          return;
        }
        R(X);
      },
      [o, z, B, R]
    ), E = Me(
      (q) => {
        q.key === "Enter" && O.trim() && (q.preventDefault(), B([O])), (q.key === "Backspace" || q.key === "Delete") && !O && e.length > 0 && (q.preventDefault(), T(e.length - 1));
      },
      [O, e.length, B, T]
    ), W = Me(() => {
      O.trim() && B([O]), I(!1), D(null);
    }, [O, B]), U = Me(
      (q) => {
        if (C == null || C(q), !v || q.defaultPrevented) return;
        const X = v(q.clipboardData.getData("text"));
        X.filter((be) => be.trim()).length <= 1 || (q.preventDefault(), B(X));
      },
      [C, v, B]
    ), F = b || (n ? e.length >= n : !1), $ = e.length === 0 && !O, K = !!l, le = !!u;
    return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs(
        "div",
        {
          className: A(
            w0({ invalid: p }),
            "min-h-11.5 !h-auto max-h-[12.5rem] overflow-y-auto",
            x
          ),
          children: [
            l && /* @__PURE__ */ f.jsx(
              "div",
              {
                className: ta({
                  position: "prefix"
                }),
                children: bt(l, { size: h })
              }
            ),
            /* @__PURE__ */ f.jsxs(
              "div",
              {
                className: A(
                  "gap-xxs min-h-6 flex flex-1 flex-wrap items-center",
                  K ? "pl-0" : "pl-sm",
                  le ? "pr-0" : "pr-sm",
                  "py-xxs"
                ),
                children: [
                  e.map((q, X) => /* @__PURE__ */ f.jsx(
                    cc,
                    {
                      colorCode: g,
                      disabled: b ?? !1,
                      ...!b && { onRemove: () => T(X) },
                      children: q
                    },
                    X
                  )),
                  /* @__PURE__ */ f.jsx(
                    "input",
                    {
                      ref: G,
                      value: O,
                      onChange: H,
                      onKeyDown: V(E),
                      onFocus: () => I(!0),
                      onBlur: W,
                      onPaste: U,
                      onCompositionStart: j.onCompositionStart,
                      onCompositionEnd: j.onCompositionEnd,
                      placeholder: $ ? s : "",
                      disabled: F,
                      className: A(
                        "min-w-24 min-h-6 flex-1 bg-transparent outline-none",
                        "text-body-primary placeholder:text-body-placeholder",
                        "disabled:text-body-disabled py-0 px-0 leading-[100%]"
                      ),
                      ...S
                    }
                  )
                ]
              }
            ),
            u && /* @__PURE__ */ f.jsx(
              "div",
              {
                className: ta({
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
            !L && !N && "invisible"
          ),
          children: L || c
        }
      )
    ] });
  }
);
N0.displayName = "TagInput";
const Y7 = Object.assign(ul, {
  AutoSuggest: D0,
  TagInput: N0
});
var km = 1, HA = 0.9, GA = 0.8, YA = 0.17, Xl = 0.1, Zl = 0.999, UA = 0.9999, KA = 0.99, qA = /[\\\/_+.#"@\[\(\{&]/, XA = /[\\\/_+.#"@\[\(\{&]/g, ZA = /[\s-]/, A0 = /[\s-]/g;
function Ud(e, t, n, r, o, s, a) {
  if (s === t.length) return o === e.length ? km : KA;
  var i = `${o},${s}`;
  if (a[i] !== void 0) return a[i];
  for (var c = r.charAt(s), l = n.indexOf(c, o), u = 0, d, h, p, b; l >= 0; ) d = Ud(e, t, n, r, l + 1, s + 1, a), d > u && (l === o ? d *= km : qA.test(e.charAt(l - 1)) ? (d *= GA, p = e.slice(o, l - 1).match(XA), p && o > 0 && (d *= Math.pow(Zl, p.length))) : ZA.test(e.charAt(l - 1)) ? (d *= HA, b = e.slice(o, l - 1).match(A0), b && o > 0 && (d *= Math.pow(Zl, b.length))) : (d *= YA, o > 0 && (d *= Math.pow(Zl, l - o))), e.charAt(l) !== t.charAt(s) && (d *= UA)), (d < Xl && n.charAt(l - 1) === r.charAt(s + 1) || r.charAt(s + 1) === r.charAt(s) && n.charAt(l - 1) !== r.charAt(s)) && (h = Ud(e, t, n, r, l + 1, s + 2, a), h * Xl > d && (d = h * Xl)), d > u && (u = d), l = n.indexOf(c, l + 1);
  return a[i] = u, u;
}
function Pm(e) {
  return e.toLowerCase().replace(A0, " ");
}
function QA(e, t, n) {
  return e = n && n.length > 0 ? `${e + " " + n.join(" ")}` : e, Ud(e, t, Pm(e), Pm(t), 0, 0, {});
}
var Ds = '[cmdk-group=""]', Ql = '[cmdk-group-items=""]', JA = '[cmdk-group-heading=""]', I0 = '[cmdk-item=""]', Em = `${I0}:not([aria-disabled="true"])`, Kd = "cmdk-item-select", To = "data-value", eI = (e, t, n) => QA(e, t, n), T0 = m.createContext(void 0), Ga = () => m.useContext(T0), j0 = m.createContext(void 0), Xf = () => m.useContext(j0), $0 = m.createContext(void 0), W0 = m.forwardRef((e, t) => {
  let n = jo(() => {
    var E, W;
    return { search: "", value: (W = (E = e.value) != null ? E : e.defaultValue) != null ? W : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), r = jo(() => /* @__PURE__ */ new Set()), o = jo(() => /* @__PURE__ */ new Map()), s = jo(() => /* @__PURE__ */ new Map()), a = jo(() => /* @__PURE__ */ new Set()), i = F0(e), { label: c, children: l, value: u, onValueChange: d, filter: h, shouldFilter: p, loop: b, disablePointerSelection: x = !1, vimBindings: y = !0, ...w } = e, g = Ke(), v = Ke(), C = Ke(), S = m.useRef(null), _ = uI();
  ro(() => {
    if (u !== void 0) {
      let E = u.trim();
      n.current.value = E, P.emit();
    }
  }, [u]), ro(() => {
    _(6, j);
  }, []);
  let P = m.useMemo(() => ({ subscribe: (E) => (a.current.add(E), () => a.current.delete(E)), snapshot: () => n.current, setState: (E, W, U) => {
    var F, $, K, le;
    if (!Object.is(n.current[E], W)) {
      if (n.current[E] = W, E === "search") I(), R(), _(1, N);
      else if (E === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let q = document.getElementById(C);
          q ? q.focus() : (F = document.getElementById(g)) == null || F.focus();
        }
        if (_(7, () => {
          var q;
          n.current.selectedItemId = (q = V()) == null ? void 0 : q.id, P.emit();
        }), U || _(5, j), (($ = i.current) == null ? void 0 : $.value) !== void 0) {
          let q = W ?? "";
          (le = (K = i.current).onValueChange) == null || le.call(K, q);
          return;
        }
      }
      P.emit();
    }
  }, emit: () => {
    a.current.forEach((E) => E());
  } }), []), M = m.useMemo(() => ({ value: (E, W, U) => {
    var F;
    W !== ((F = s.current.get(E)) == null ? void 0 : F.value) && (s.current.set(E, { value: W, keywords: U }), n.current.filtered.items.set(E, O(W, U)), _(2, () => {
      R(), P.emit();
    }));
  }, item: (E, W) => (r.current.add(E), W && (o.current.has(W) ? o.current.get(W).add(E) : o.current.set(W, /* @__PURE__ */ new Set([E]))), _(3, () => {
    I(), R(), n.current.value || N(), P.emit();
  }), () => {
    s.current.delete(E), r.current.delete(E), n.current.filtered.items.delete(E);
    let U = V();
    _(4, () => {
      I(), (U == null ? void 0 : U.getAttribute("id")) === E && N(), P.emit();
    });
  }), group: (E) => (o.current.has(E) || o.current.set(E, /* @__PURE__ */ new Set()), () => {
    s.current.delete(E), o.current.delete(E);
  }), filter: () => i.current.shouldFilter, label: c || e["aria-label"], getDisablePointerSelection: () => i.current.disablePointerSelection, listId: g, inputId: C, labelId: v, listInnerRef: S }), []);
  function O(E, W) {
    var U, F;
    let $ = (F = (U = i.current) == null ? void 0 : U.filter) != null ? F : eI;
    return E ? $(E, n.current.search, W) : 0;
  }
  function R() {
    if (!n.current.search || i.current.shouldFilter === !1) return;
    let E = n.current.filtered.items, W = [];
    n.current.filtered.groups.forEach((F) => {
      let $ = o.current.get(F), K = 0;
      $.forEach((le) => {
        let q = E.get(le);
        K = Math.max(q, K);
      }), W.push([F, K]);
    });
    let U = S.current;
    L().sort((F, $) => {
      var K, le;
      let q = F.getAttribute("id"), X = $.getAttribute("id");
      return ((K = E.get(X)) != null ? K : 0) - ((le = E.get(q)) != null ? le : 0);
    }).forEach((F) => {
      let $ = F.closest(Ql);
      $ ? $.appendChild(F.parentElement === $ ? F : F.closest(`${Ql} > *`)) : U.appendChild(F.parentElement === U ? F : F.closest(`${Ql} > *`));
    }), W.sort((F, $) => $[1] - F[1]).forEach((F) => {
      var $;
      let K = ($ = S.current) == null ? void 0 : $.querySelector(`${Ds}[${To}="${encodeURIComponent(F[0])}"]`);
      K == null || K.parentElement.appendChild(K);
    });
  }
  function N() {
    let E = L().find((U) => U.getAttribute("aria-disabled") !== "true"), W = E == null ? void 0 : E.getAttribute(To);
    P.setState("value", W || void 0);
  }
  function I() {
    var E, W, U, F;
    if (!n.current.search || i.current.shouldFilter === !1) {
      n.current.filtered.count = r.current.size;
      return;
    }
    n.current.filtered.groups = /* @__PURE__ */ new Set();
    let $ = 0;
    for (let K of r.current) {
      let le = (W = (E = s.current.get(K)) == null ? void 0 : E.value) != null ? W : "", q = (F = (U = s.current.get(K)) == null ? void 0 : U.keywords) != null ? F : [], X = O(le, q);
      n.current.filtered.items.set(K, X), X > 0 && $++;
    }
    for (let [K, le] of o.current) for (let q of le) if (n.current.filtered.items.get(q) > 0) {
      n.current.filtered.groups.add(K);
      break;
    }
    n.current.filtered.count = $;
  }
  function j() {
    var E, W, U;
    let F = V();
    F && (((E = F.parentElement) == null ? void 0 : E.firstChild) === F && ((U = (W = F.closest(Ds)) == null ? void 0 : W.querySelector(JA)) == null || U.scrollIntoView({ block: "nearest" })), F.scrollIntoView({ block: "nearest" }));
  }
  function V() {
    var E;
    return (E = S.current) == null ? void 0 : E.querySelector(`${I0}[aria-selected="true"]`);
  }
  function L() {
    var E;
    return Array.from(((E = S.current) == null ? void 0 : E.querySelectorAll(Em)) || []);
  }
  function D(E) {
    let W = L()[E];
    W && P.setState("value", W.getAttribute(To));
  }
  function G(E) {
    var W;
    let U = V(), F = L(), $ = F.findIndex((le) => le === U), K = F[$ + E];
    (W = i.current) != null && W.loop && (K = $ + E < 0 ? F[F.length - 1] : $ + E === F.length ? F[0] : F[$ + E]), K && P.setState("value", K.getAttribute(To));
  }
  function z(E) {
    let W = V(), U = W == null ? void 0 : W.closest(Ds), F;
    for (; U && !F; ) U = E > 0 ? lI(U, Ds) : dI(U, Ds), F = U == null ? void 0 : U.querySelector(Em);
    F ? P.setState("value", F.getAttribute(To)) : G(E);
  }
  let B = () => D(L().length - 1), T = (E) => {
    E.preventDefault(), E.metaKey ? B() : E.altKey ? z(1) : G(1);
  }, H = (E) => {
    E.preventDefault(), E.metaKey ? D(0) : E.altKey ? z(-1) : G(-1);
  };
  return m.createElement(ue.div, { ref: t, tabIndex: -1, ...w, "cmdk-root": "", onKeyDown: (E) => {
    var W;
    (W = w.onKeyDown) == null || W.call(w, E);
    let U = E.nativeEvent.isComposing || E.keyCode === 229;
    if (!(E.defaultPrevented || U)) switch (E.key) {
      case "n":
      case "j": {
        y && E.ctrlKey && T(E);
        break;
      }
      case "ArrowDown": {
        T(E);
        break;
      }
      case "p":
      case "k": {
        y && E.ctrlKey && H(E);
        break;
      }
      case "ArrowUp": {
        H(E);
        break;
      }
      case "Home": {
        E.preventDefault(), D(0);
        break;
      }
      case "End": {
        E.preventDefault(), B();
        break;
      }
      case "Enter": {
        E.preventDefault();
        let F = V();
        if (F) {
          let $ = new Event(Kd);
          F.dispatchEvent($);
        }
      }
    }
  } }, m.createElement("label", { "cmdk-label": "", htmlFor: M.inputId, id: M.labelId, style: hI }, c), fl(e, (E) => m.createElement(j0.Provider, { value: P }, m.createElement(T0.Provider, { value: M }, E))));
}), tI = m.forwardRef((e, t) => {
  var n, r;
  let o = Ke(), s = m.useRef(null), a = m.useContext($0), i = Ga(), c = F0(e), l = (r = (n = c.current) == null ? void 0 : n.forceMount) != null ? r : a == null ? void 0 : a.forceMount;
  ro(() => {
    if (!l) return i.item(o, a == null ? void 0 : a.id);
  }, [l]);
  let u = L0(o, s, [e.value, e.children, s], e.keywords), d = Xf(), h = Or((_) => _.value && _.value === u.current), p = Or((_) => l || i.filter() === !1 ? !0 : _.search ? _.filtered.items.get(o) > 0 : !0);
  m.useEffect(() => {
    let _ = s.current;
    if (!(!_ || e.disabled)) return _.addEventListener(Kd, b), () => _.removeEventListener(Kd, b);
  }, [p, e.onSelect, e.disabled]);
  function b() {
    var _, P;
    x(), (P = (_ = c.current).onSelect) == null || P.call(_, u.current);
  }
  function x() {
    d.setState("value", u.current, !0);
  }
  if (!p) return null;
  let { disabled: y, value: w, onSelect: g, forceMount: v, keywords: C, ...S } = e;
  return m.createElement(ue.div, { ref: Jr(s, t), ...S, id: o, "cmdk-item": "", role: "option", "aria-disabled": !!y, "aria-selected": !!h, "data-disabled": !!y, "data-selected": !!h, onPointerMove: y || i.getDisablePointerSelection() ? void 0 : x, onClick: y ? void 0 : b }, e.children);
}), nI = m.forwardRef((e, t) => {
  let { heading: n, children: r, forceMount: o, ...s } = e, a = Ke(), i = m.useRef(null), c = m.useRef(null), l = Ke(), u = Ga(), d = Or((p) => o || u.filter() === !1 ? !0 : p.search ? p.filtered.groups.has(a) : !0);
  ro(() => u.group(a), []), L0(a, i, [e.value, e.heading, c]);
  let h = m.useMemo(() => ({ id: a, forceMount: o }), [o]);
  return m.createElement(ue.div, { ref: Jr(i, t), ...s, "cmdk-group": "", role: "presentation", hidden: d ? void 0 : !0 }, n && m.createElement("div", { ref: c, "cmdk-group-heading": "", "aria-hidden": !0, id: l }, n), fl(e, (p) => m.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": n ? l : void 0 }, m.createElement($0.Provider, { value: h }, p))));
}), rI = m.forwardRef((e, t) => {
  let { alwaysRender: n, ...r } = e, o = m.useRef(null), s = Or((a) => !a.search);
  return !n && !s ? null : m.createElement(ue.div, { ref: Jr(o, t), ...r, "cmdk-separator": "", role: "separator" });
}), oI = m.forwardRef((e, t) => {
  let { onValueChange: n, ...r } = e, o = e.value != null, s = Xf(), a = Or((l) => l.search), i = Or((l) => l.selectedItemId), c = Ga();
  return m.useEffect(() => {
    e.value != null && s.setState("search", e.value);
  }, [e.value]), m.createElement(ue.input, { ref: t, ...r, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": c.listId, "aria-labelledby": c.labelId, "aria-activedescendant": i, id: c.inputId, type: "text", value: o ? e.value : a, onChange: (l) => {
    o || s.setState("search", l.target.value), n == null || n(l.target.value);
  } });
}), sI = m.forwardRef((e, t) => {
  let { children: n, label: r = "Suggestions", ...o } = e, s = m.useRef(null), a = m.useRef(null), i = Or((l) => l.selectedItemId), c = Ga();
  return m.useEffect(() => {
    if (a.current && s.current) {
      let l = a.current, u = s.current, d, h = new ResizeObserver(() => {
        d = requestAnimationFrame(() => {
          let p = l.offsetHeight;
          u.style.setProperty("--cmdk-list-height", p.toFixed(1) + "px");
        });
      });
      return h.observe(l), () => {
        cancelAnimationFrame(d), h.unobserve(l);
      };
    }
  }, []), m.createElement(ue.div, { ref: Jr(s, t), ...o, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": i, "aria-label": r, id: c.listId }, fl(e, (l) => m.createElement("div", { ref: Jr(a, c.listInnerRef), "cmdk-list-sizer": "" }, l)));
}), aI = m.forwardRef((e, t) => {
  let { open: n, onOpenChange: r, overlayClassName: o, contentClassName: s, container: a, ...i } = e;
  return m.createElement(Tc, { open: n, onOpenChange: r }, m.createElement(jc, { container: a }, m.createElement($c, { "cmdk-overlay": "", className: o }), m.createElement(Wc, { "aria-label": e.label, "cmdk-dialog": "", className: s }, m.createElement(W0, { ref: t, ...i }))));
}), iI = m.forwardRef((e, t) => Or((n) => n.filtered.count === 0) ? m.createElement(ue.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), cI = m.forwardRef((e, t) => {
  let { progress: n, children: r, label: o = "Loading...", ...s } = e;
  return m.createElement(ue.div, { ref: t, ...s, "cmdk-loading": "", role: "progressbar", "aria-valuenow": n, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": o }, fl(e, (a) => m.createElement("div", { "aria-hidden": !0 }, a)));
}), Yt = Object.assign(W0, { List: sI, Item: tI, Input: oI, Group: nI, Separator: rI, Dialog: aI, Empty: iI, Loading: cI });
function lI(e, t) {
  let n = e.nextElementSibling;
  for (; n; ) {
    if (n.matches(t)) return n;
    n = n.nextElementSibling;
  }
}
function dI(e, t) {
  let n = e.previousElementSibling;
  for (; n; ) {
    if (n.matches(t)) return n;
    n = n.previousElementSibling;
  }
}
function F0(e) {
  let t = m.useRef(e);
  return ro(() => {
    t.current = e;
  }), t;
}
var ro = typeof window > "u" ? m.useEffect : m.useLayoutEffect;
function jo(e) {
  let t = m.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function Or(e) {
  let t = Xf(), n = () => e(t.snapshot());
  return m.useSyncExternalStore(t.subscribe, n, n);
}
function L0(e, t, n, r = []) {
  let o = m.useRef(), s = Ga();
  return ro(() => {
    var a;
    let i = (() => {
      var l;
      for (let u of n) {
        if (typeof u == "string") return u.trim();
        if (typeof u == "object" && "current" in u) return u.current ? (l = u.current.textContent) == null ? void 0 : l.trim() : o.current;
      }
    })(), c = r.map((l) => l.trim());
    s.value(e, i, c), (a = t.current) == null || a.setAttribute(To, i), o.current = i;
  }), o;
}
var uI = () => {
  let [e, t] = m.useState(), n = jo(() => /* @__PURE__ */ new Map());
  return ro(() => {
    n.current.forEach((r) => r()), n.current = /* @__PURE__ */ new Map();
  }, [e]), (r, o) => {
    n.current.set(r, o), t({});
  };
};
function fI(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function fl({ asChild: e, children: t }, n) {
  return e && m.isValidElement(t) ? m.cloneElement(fI(t), { ref: t.ref }, n(t.props.children)) : n(t);
}
var hI = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const V0 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Yt,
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
V0.displayName = Yt.displayName;
const z0 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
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
          /* @__PURE__ */ f.jsx(ju, { className: "mr-xxs h-3.5 w-3.5 shrink-0" }),
          /* @__PURE__ */ f.jsx(
            Yt.Input,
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
z0.displayName = Yt.Input.displayName;
const B0 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Yt.List,
  {
    ref: n,
    className: A(
      "max-h-[18.75rem] overflow-x-hidden overflow-y-auto",
      e
    ),
    ...t
  }
));
B0.displayName = Yt.List.displayName;
const H0 = k.forwardRef((e, t) => /* @__PURE__ */ f.jsx(
  Yt.Empty,
  {
    ref: t,
    className: "text-body-secondary py-6 text-center",
    ...e
  }
));
H0.displayName = Yt.Empty.displayName;
const Li = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Yt.Group,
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
Li.displayName = Yt.Group.displayName;
const pI = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Yt.Separator,
  {
    ref: n,
    className: A(
      "-mx-1 h-px bg-[var(--token-color-border-divider-default)]",
      e
    ),
    ...t
  }
));
pI.displayName = Yt.Separator.displayName;
const Vi = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  Yt.Item,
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
Vi.displayName = Yt.Item.displayName;
const Mm = ge("ease-in-out transition-all duration-300", {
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
}), mI = ({
  options: e,
  onValueChange: t = (vt) => vt,
  onSearchValueChange: n,
  loading: r = !1,
  loadingLabel: o = "読み込み中...",
  onApplySelection: s = (vt) => vt,
  variant: a,
  defaultValue: i = [],
  value: c,
  placeholder: l = "選択してください",
  placeholderAriaLabel: u = "選択してください",
  triggerDescription: d = "マルチセレクトドロップダウン。矢印キーでナビゲート、Enterで選択、Escapeで閉じます。",
  noSelectionLabel: h = "オプションが選択されていません",
  searchHelpText: p = "入力してオプションをフィルタリング。矢印キーで結果をナビゲート。",
  searchAriaLabel: b = "利用可能なオプションを検索",
  optionsListAriaLabel: x = "利用可能なオプション",
  selectAllLabel: y = "すべて選択",
  selectAllCountLabel: w = "オプション",
  clearAllLabel: g = "すべてクリア",
  closeLabel: v = "閉じる",
  footerContent: C,
  moreSelectedLabel: S = "その他",
  searchPlaceholder: _ = "オプションを検索...",
  maxCount: P = 10,
  maxSelected: M,
  maxSelectedReachedLabel: O = "選択できる上限に達しました。",
  modalPopover: R = !1,
  className: N,
  hideSelectAll: I = !1,
  searchable: j = !0,
  emptyIndicator: V = "結果が見つかりません。",
  noOptionsIndicator: L = "利用可能なオプションがありません。",
  autoSize: D = !1,
  singleLine: G = !1,
  popoverClassName: z,
  side: B = "bottom",
  disabled: T = !1,
  invalid: H = !1,
  responsive: E,
  minWidth: W,
  maxWidth: U,
  deduplicateOptions: F = !1,
  resetOnDefaultValueChange: $ = !0,
  closeOnSelect: K = !1,
  filterByValueAndLabel: le = !1,
  filterOption: q,
  renderOption: X,
  customTrigger: be,
  selectionDisplayMode: ye = "default",
  hideSelection: ne = !1,
  maxDisplayedOptions: de,
  totalOptionsCount: ve,
  moreOptionsLabel: Ye = (vt) => `検索テキストを入力して他${vt}件を表示`,
  ...Re
}, kt) => {
  const [vt, xt] = k.useState(i), [We, rt] = k.useState(!1), [ct, nn] = k.useState(""), Vt = c !== void 0, we = Vt ? c : vt, Tt = M !== void 0 && we.length >= M, [Yn, pn] = k.useState(""), [fr, _n] = k.useState(""), rn = k.useRef(we.length), Un = k.useRef(We), hr = k.useRef(ct), Pt = k.useCallback(
    (Z, he = "polite") => {
      he === "assertive" ? (_n(Z), setTimeout(() => _n(""), 100)) : (pn(Z), setTimeout(() => pn(""), 100));
    },
    []
  ), Y = k.useCallback(
    (Z) => {
      Vt || xt(Z), t(Z);
    },
    [Vt, t]
  ), ee = k.useId(), re = `${ee}-listbox`, fe = `${ee}-description`, te = `${ee}-count`, oe = k.useRef(i), Q = k.useCallback(
    (Z) => {
      const he = Z[0];
      return !!(he && typeof he == "object" && "heading" in he);
    },
    []
  ), se = k.useCallback((Z, he) => {
    if (Z.length !== he.length) return !1;
    const Ce = [...Z].sort(), Ie = [...he].sort();
    return Ce.every((Ve, gt) => Ve === Ie[gt]);
  }, []), Oe = k.useCallback(() => {
    rt(!1), nn(""), Y(i);
  }, [i, Y]), me = k.useRef(null);
  k.useImperativeHandle(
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
  const [ot, zt] = k.useState("desktop");
  k.useEffect(() => {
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
    if (!E)
      return {
        maxCount: P,
        compactMode: !1
      };
    if (E === !0) {
      const Ce = {
        mobile: { maxCount: 2, compactMode: !0 },
        tablet: { maxCount: 4, compactMode: !1 },
        desktop: { maxCount: 6, compactMode: !1 }
      }[ot];
      return {
        maxCount: (Ce == null ? void 0 : Ce.maxCount) ?? P,
        compactMode: (Ce == null ? void 0 : Ce.compactMode) ?? !1
      };
    }
    const Z = E[ot];
    return {
      maxCount: (Z == null ? void 0 : Z.maxCount) ?? P,
      compactMode: (Z == null ? void 0 : Z.compactMode) ?? !1
    };
  })(), Qe = k.useCallback(() => {
    if (e.length === 0) return [];
    let Z;
    Q(e) ? Z = e.flatMap((Ve) => Ve.options) : Z = e;
    const he = /* @__PURE__ */ new Set(), Ce = [], Ie = [];
    return Z.forEach((Ve) => {
      he.has(Ve.value) ? (Ce.push(Ve.value), F || Ie.push(Ve)) : (he.add(Ve.value), Ie.push(Ve));
    }), process.env.NODE_ENV === "development" && Ce.length > 0 && console.warn(
      `MultiSelect: Duplicate option values ${F ? "automatically removed" : "detected"}: ${Ce.join(
        ", "
      )}. ${F ? "Duplicates have been removed automatically." : "This may cause unexpected behavior. Consider setting 'deduplicateOptions={true}' or ensure all option values are unique."}`
    ), F ? Ie : Z;
  }, [e, F, Q]), mn = k.useCallback(
    (Z) => {
      const he = Qe().find((Ce) => Ce.value === Z);
      return !he && process.env.NODE_ENV === "development" && console.warn(
        `MultiSelect: Option with value "${Z}" not found in options list`
      ), he;
    },
    [Qe]
  ), ti = k.useCallback(
    (Z, he) => {
      const [Ce, Ie] = Z.split(":");
      if (!le)
        return Ie && Ie.toLowerCase().includes(he.toLowerCase()) ? 1 : 0;
      const Ve = he.toLowerCase();
      return Ie && Ie.toLowerCase().includes(Ve) || Ce && Ce.toLowerCase().includes(Ve) ? 1 : 0;
    },
    [le]
  ), $r = (Z) => {
    if (Z.key === "Enter")
      rt(!0);
    else if (Z.key === "Backspace" && !Z.currentTarget.value) {
      const he = [...we];
      he.pop(), Y(he);
    }
  }, Pl = (Z) => {
    if (T) return;
    const he = mn(Z);
    if (he != null && he.disabled) return;
    const Ce = we.includes(Z);
    if (!Ce && Tt) {
      Pt(O, "assertive");
      return;
    }
    const Ie = Ce ? we.filter((Ve) => Ve !== Z) : [...we, Z];
    Y(Ie), K && rt(!1);
  }, tp = () => {
    T || Y([]);
  }, q1 = () => {
    T || rt((Z) => !Z);
  }, X1 = () => {
    if (T) return;
    const Z = we.slice(
      0,
      jt.maxCount
    );
    Y(Z);
  }, Z1 = () => {
    if (T) return;
    const Z = Qe().filter((he) => !he.disabled);
    M !== void 0 && Z.length > M || (we.length === Z.length ? tp() : Y(Z.map((he) => he.value)), K && rt(!1));
  }, El = X || ((Z) => {
    const { option: he, location: Ce, onRemove: Ie, disabled: Ve } = Z;
    return Ce === "badge" ? /* @__PURE__ */ f.jsx(
      cc,
      {
        className: A(
          Mm({ variant: a }),
          jt.compactMode && "text-xs px-1.5 py-0.5",
          ot === "mobile" && "max-w-[7.5rem] truncate",
          G && "flex-shrink-0 whitespace-nowrap",
          "[&>svg]:pointer-events-auto",
          Ve && "cursor-not-allowed"
        ),
        ...!Ve && { onRemove: Ie },
        children: he.label
      }
    ) : he.label;
  }), Ml = Qe().length > 0, Ps = ct.trim(), ni = !!Ps, np = !!q && ni, Wr = k.useMemo(() => !q || !Ps ? e : Q(e) ? e.map((Z) => ({
    ...Z,
    options: Z.options.filter(
      (he) => q(he, Ps)
    )
  })) : e.filter((Z) => q(Z, Ps)), [e, q, Ps, Q]), ri = de !== void 0 && (!ni || !!n || !!q), rp = k.useCallback(
    (Z) => !!Z.disabled || Tt && !we.includes(Z.value),
    [Tt, we]
  ), Q1 = M !== void 0 && Qe().filter((Z) => !Z.disabled).length > M;
  k.useEffect(() => {
    if (!$ || Vt) return;
    const Z = oe.current;
    se(Z, i) || (se(we, i) || xt(i), oe.current = [...i]);
  }, [
    i,
    we,
    se,
    $,
    Vt
  ]);
  const Ol = {
    minWidth: W || (ot === "mobile" ? "0px" : "12.5rem"),
    maxWidth: U || "100%",
    popoverMaxWidth: U || "32rem",
    width: D ? "auto" : "100%"
  }, op = k.useMemo(() => ye === "default" || we.length === 0 ? l : we.map((Z) => {
    var he;
    return (he = mn(Z)) == null ? void 0 : he.label;
  }).filter(Boolean).join(", "), [we, mn, l, ye]);
  return k.useEffect(() => {
    We || nn("");
  }, [We]), k.useEffect(() => {
    const Z = we.length, he = Qe(), Ce = he.filter((Ie) => !Ie.disabled).length;
    if (Z !== rn.current) {
      const Ie = Z - rn.current;
      if (Ie > 0) {
        const gt = we.slice(-Ie).map((Et) => {
          var Kn;
          return (Kn = he.find((yo) => yo.value === Et)) == null ? void 0 : Kn.label;
        }).filter(Boolean);
        gt.length === 1 ? Pt(
          `${gt[0]} selected. ${Z} of ${Ce} options selected.`
        ) : Pt(
          `${gt.length} options selected. ${Z} of ${Ce} total selected.`
        );
      } else Ie < 0 && Pt(
        `Option removed. ${Z} of ${Ce} options selected.`
      );
      rn.current = Z;
    }
    We !== Un.current && (Pt(
      We ? `Dropdown opened. ${Ce} options available. Use arrow keys to navigate.` : "Dropdown closed."
    ), Un.current = We), ct !== hr.current && ct !== void 0 && (ct && We && Pt(`Searching for "${ct}"`), hr.current = ct);
  }, [we, We, ct, Pt, Qe]), /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("div", { className: "sr-only", children: [
      /* @__PURE__ */ f.jsx("div", { "aria-live": "polite", "aria-atomic": "true", role: "status", children: Yn }),
      /* @__PURE__ */ f.jsx("div", { "aria-live": "assertive", "aria-atomic": "true", role: "alert", children: fr })
    ] }),
    /* @__PURE__ */ f.jsxs(
      R0,
      {
        open: We,
        onOpenChange: rt,
        modal: R,
        children: [
          /* @__PURE__ */ f.jsx("div", { id: fe, className: "sr-only", children: d }),
          /* @__PURE__ */ f.jsx("div", { id: te, className: "sr-only", "aria-live": "polite", children: we.length === 0 ? h : `${we.length} option${we.length === 1 ? "" : "s"} selected: ${we.map((Z) => {
            var he;
            return (he = mn(Z)) == null ? void 0 : he.label;
          }).filter(Boolean).join(", ")}` }),
          /* @__PURE__ */ f.jsxs("div", { className: A(D && "w-auto", N), children: [
            /* @__PURE__ */ f.jsx(WA, { asChild: !0, children: be || /* @__PURE__ */ f.jsx(
              "button",
              {
                ref: me,
                ...Re,
                onClick: q1,
                disabled: T,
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
                "aria-expanded": We,
                "aria-haspopup": "listbox",
                "aria-controls": We ? re : void 0,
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
                            T ? "text-body-disabled" : We || ye === "inline" && op !== l ? "text-body-primary" : "text-body-placeholder"
                          ),
                          children: op
                        }
                      ),
                      /* @__PURE__ */ f.jsx(
                        Ra,
                        {
                          className: A(
                            "h-4 mx-xs cursor-pointer",
                            T ? "text-body-disabled" : "text-body-primary"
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
                const he = mn(Z);
                return he ? /* @__PURE__ */ f.jsx(k.Fragment, { children: El({
                  option: he,
                  location: "badge",
                  onRemove: () => Pl(Z),
                  disabled: T
                }) }, Z) : null;
              }).filter(Boolean),
              we.length > jt.maxCount && /* @__PURE__ */ f.jsxs(
                cc,
                {
                  className: A(
                    `text-body-primary border-divider-default bg-transparent
                    hover:bg-transparent`,
                    Mm({ variant: a }),
                    jt.compactMode && "text-xs px-1.5 py-0.5",
                    G && "flex-shrink-0 whitespace-nowrap",
                    "[&>svg]:pointer-events-auto",
                    T && "cursor-not-allowed"
                  ),
                  ...!T && { onRemove: X1 },
                  children: [
                    "+ ",
                    we.length - jt.maxCount,
                    " ",
                    S
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ f.jsx(
            qf,
            {
              id: re,
              role: "listbox",
              "aria-multiselectable": "true",
              "aria-label": x,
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
                V0,
                {
                  filter: ti,
                  shouldFilter: !n && !q,
                  children: [
                    j && /* @__PURE__ */ f.jsxs("header", { children: [
                      /* @__PURE__ */ f.jsx("div", { id: `${ee}-search-help`, className: "sr-only", children: p }),
                      /* @__PURE__ */ f.jsx(
                        z0,
                        {
                          placeholder: _,
                          onKeyDown: $r,
                          value: ct,
                          onValueChange: (Z) => {
                            nn(Z), n == null || n(Z);
                          },
                          "aria-label": b,
                          "aria-describedby": `${ee}-search-help`
                        }
                      )
                    ] }),
                    /* @__PURE__ */ f.jsxs(
                      B0,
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
                              children: /* @__PURE__ */ f.jsx(il.Circular, { size: "sm", children: o })
                            }
                          ),
                          !r && (Ml || ni) && /* @__PURE__ */ f.jsx(H0, { children: V }),
                          !r && !Ml && !ni && /* @__PURE__ */ f.jsx(
                            "div",
                            {
                              role: "status",
                              className: `px-md py-lg text-body-secondary text-sm flex
                    items-center justify-center`,
                              children: L
                            }
                          ),
                          !r && !I && !Q1 && !ct && Ml && /* @__PURE__ */ f.jsx(Li, { children: /* @__PURE__ */ f.jsxs(
                            Vi,
                            {
                              value: "select-all",
                              onSelect: Z1,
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
                                  y,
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
                              (gt, Et) => gt + Et.options.length,
                              0
                            ), Ce = Wr.map((gt) => {
                              const Et = ri ? gt.options.filter(
                                (Kn) => Z++ < de || we.includes(Kn.value)
                              ) : gt.options;
                              return { ...gt, options: Et };
                            }), Ie = Ce.reduce(
                              (gt, Et) => gt + Et.options.length,
                              0
                            ), Ve = (np ? he : ve ?? he) - Ie;
                            return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                              Ce.map((gt) => gt.options.length === 0 ? null : /* @__PURE__ */ f.jsx(
                                Li,
                                {
                                  heading: gt.heading,
                                  children: gt.options.map((Et) => {
                                    const Kn = we.includes(
                                      Et.value
                                    ), yo = rp(Et);
                                    return /* @__PURE__ */ f.jsxs(
                                      Vi,
                                      {
                                        value: `${Et.value}:${Et.label}`,
                                        onSelect: () => Pl(Et.value),
                                        role: "option",
                                        "aria-selected": Kn,
                                        "aria-disabled": yo,
                                        "aria-label": `${Et.label}${Kn ? ", selected" : ", not selected"}${yo ? ", disabled" : ""}`,
                                        className: A(
                                          "cursor-pointer",
                                          yo && "text-interactive-disabled cursor-not-allowed opacity-100 data-[disabled=true]:opacity-100"
                                        ),
                                        disabled: yo,
                                        children: [
                                          /* @__PURE__ */ f.jsx(
                                            qo,
                                            {
                                              className: "mr-xs",
                                              checked: Kn
                                            }
                                          ),
                                          /* @__PURE__ */ f.jsx("span", { className: "min-w-0 overflow-hidden", children: El({
                                            option: Et,
                                            location: "dropdown",
                                            isSelected: Kn
                                          }) })
                                        ]
                                      },
                                      Et.value
                                    );
                                  })
                                },
                                gt.heading
                              )),
                              ri && Ve > 0 && /* @__PURE__ */ f.jsx("div", { className: "text-body-secondary px-lg py-sm text-sm italic", children: Ye(Ve) })
                            ] });
                          })() : /* @__PURE__ */ f.jsx(Li, { children: (() => {
                            const Z = ri ? Wr.filter(
                              (Ce, Ie) => Ie < de || we.includes(Ce.value)
                            ) : Wr, he = (np ? Wr.length : ve ?? Wr.length) - Z.length;
                            return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                              Z.map((Ce) => {
                                const Ie = we.includes(
                                  Ce.value
                                ), Ve = rp(Ce);
                                return /* @__PURE__ */ f.jsxs(
                                  Vi,
                                  {
                                    value: `${Ce.value}:${Ce.label}`,
                                    onSelect: () => Pl(Ce.value),
                                    role: "option",
                                    "aria-selected": Ie,
                                    "aria-disabled": Ve,
                                    "aria-label": `${Ce.label}${Ie ? ", selected" : ", not selected"}${Ve ? ", disabled" : ""}`,
                                    className: A(
                                      "cursor-pointer",
                                      Ve && "text-interactive-disabled cursor-not-allowed opacity-100 data-[disabled=true]:opacity-100"
                                    ),
                                    disabled: Ve,
                                    children: [
                                      /* @__PURE__ */ f.jsx(
                                        qo,
                                        {
                                          className: "mr-xs",
                                          checked: Ie
                                        }
                                      ),
                                      /* @__PURE__ */ f.jsx("span", { className: "min-w-0 overflow-hidden", children: El({
                                        option: Ce,
                                        location: "dropdown",
                                        isSelected: Ie
                                      }) })
                                    ]
                                  },
                                  Ce.value
                                );
                              }),
                              ri && he > 0 && /* @__PURE__ */ f.jsx("div", { className: "text-body-secondary px-lg py-sm text-sm italic", children: Ye(he) })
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
                          C && /* @__PURE__ */ f.jsx("div", { className: "px-md pt-sm text-body-secondary text-sm", children: C }),
                          /* @__PURE__ */ f.jsxs("div", { className: "px-md py-sm flex items-center justify-between", children: [
                            /* @__PURE__ */ f.jsx(
                              qe,
                              {
                                intent: "text",
                                size: "xs",
                                className: "min-w-auto",
                                onClick: tp,
                                disabled: we.length === 0,
                                children: g
                              }
                            ),
                            /* @__PURE__ */ f.jsx(
                              qe,
                              {
                                intent: "primary",
                                size: "xs",
                                className: "min-w-auto",
                                onClick: () => {
                                  s(we), rt(!1);
                                },
                                children: v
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
}, vI = k.forwardRef(
  mI
);
vI.displayName = "MultiSelect";
const gI = ge(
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
), bI = ge(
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
), yI = ge(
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
), qd = ({
  options: e,
  placeholder: t,
  className: n,
  icon: r,
  invalid: o = !1,
  variant: s = "default",
  size: a = "default",
  intent: i = "primary",
  value: c,
  hideChevron: l = !1,
  onValueChange: u,
  searchPlaceholder: d = "Search...",
  searchThreshold: h = 7,
  renderValue: p,
  ...b
}) => {
  const [x, y] = k.useState(""), w = k.useRef(null), v = e.filter(
    (O) => !("type" in O) || O.type === "Option" || O.type === void 0
  ).length >= h, C = (O) => {
    if (typeof O == "string") return O;
    if (typeof O == "number") return String(O);
    if (Array.isArray(O)) return O.map(C).join("");
    if (k.isValidElement(O)) {
      const { children: R } = O.props;
      if (R) return C(R);
    }
    return "";
  }, S = (O) => !v || !x || "type" in O && (O.type === "Group" || O.type === "Separator") ? !0 : "label" in O ? C(O.label).toLowerCase().includes(x.toLowerCase()) : !0, _ = {
    ...b
  }, P = c !== void 0 ? String(c) : void 0, M = (O) => {
    const R = e.find(
      (N) => "value" in N && String(N.value) === O
    );
    return R && "value" in R ? R.value : O;
  };
  return P !== void 0 && (_.value = P), u && (_.onValueChange = (O) => {
    const R = M(O);
    u(R);
  }), /* @__PURE__ */ f.jsxs(
    SE,
    {
      ..._,
      onOpenChange: (O) => {
        var R;
        O || y(""), (R = _.onOpenChange) == null || R.call(_, O);
      },
      children: [
        /* @__PURE__ */ f.jsxs(
          kE,
          {
            className: A(
              gI({ variant: s, size: a, intent: i, invalid: o }),
              "group",
              n
            ),
            children: [
              /* @__PURE__ */ f.jsxs("div", { className: "inline-flex items-center truncate", children: [
                bt(r, {
                  className: A("shrink-0 text-body-secondary mr-xxs h-3.5 w-3.5")
                }),
                /* @__PURE__ */ f.jsx("span", { className: "truncate text-ellipsis", children: /* @__PURE__ */ f.jsx(
                  EE,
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
                ME,
                {
                  className: A("text-body-primary h-3.5 w-3.5 shrink-0", {
                    "text-body-disabled": b.disabled
                  }),
                  children: /* @__PURE__ */ f.jsx(
                    Ra,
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
        /* @__PURE__ */ f.jsx(NE, { children: /* @__PURE__ */ f.jsxs(
          AE,
          {
            position: "popper",
            sideOffset: -1,
            className: A(bI({ variant: s }), n),
            children: [
              v && /* @__PURE__ */ f.jsxs(
                "div",
                {
                  className: `border-divider-default gap-xs px-md py-xs flex
                items-center border-b`,
                  children: [
                    /* @__PURE__ */ f.jsx(ju, { className: "text-body-secondary h-3.5 w-3.5 shrink-0" }),
                    /* @__PURE__ */ f.jsx(
                      "input",
                      {
                        ref: w,
                        className: `text-body-primary placeholder:text-body-placeholder
                  w-full bg-transparent outline-none`,
                        placeholder: d,
                        value: x,
                        onChange: (O) => y(O.target.value),
                        onKeyDown: (O) => O.stopPropagation()
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ f.jsx(ZE, {}),
              /* @__PURE__ */ f.jsx(FE, { children: e.map((O, R) => {
                const N = S(O);
                switch (O.type) {
                  case "Group":
                    return /* @__PURE__ */ f.jsx(
                      BE,
                      {
                        className: A(!N && "hidden"),
                        children: /* @__PURE__ */ f.jsx(GE, { children: O.label })
                      },
                      R
                    );
                  case "Separator":
                    return /* @__PURE__ */ f.jsx(
                      JE,
                      {
                        className: A(
                          "border-divider-default h-px border-b",
                          !N && "hidden"
                        )
                      },
                      R
                    );
                  default:
                    return /* @__PURE__ */ f.jsxs(
                      UE,
                      {
                        value: String(O.value),
                        disabled: O.disabled ?? !1,
                        className: A(
                          yI({
                            variant: s,
                            isSelected: c === O.value
                          }),
                          !N && "hidden"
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
                            KE,
                            {
                              className: A("flex-1 break-words whitespace-normal", {
                                "text-interactive-disabled": O.disabled
                              }),
                              children: O.label
                            }
                          ),
                          /* @__PURE__ */ f.jsx(XE, {})
                        ]
                      },
                      R
                    );
                }
              }) }),
              /* @__PURE__ */ f.jsx(QE, {}),
              /* @__PURE__ */ f.jsx(tM, {})
            ]
          }
        ) })
      ]
    }
  );
};
qd.displayName = "Select";
const xI = ge("gap-md flex items-center justify-start", {
  variants: {
    size: {
      default: "",
      sm: ""
    }
  },
  defaultVariants: {
    size: "default"
  }
}), Om = ge(
  "text-md text-body-primary text-right leading-[0.875rem] whitespace-nowrap"
), wI = k.forwardRef(
  ({
    currentPage: e,
    totalPages: t,
    totalItems: n,
    onPageChange: r,
    rowsPerPage: o,
    rowsPerPageOptions: s = [50, 100, 200],
    onRowsPerPageChange: a,
    rowsPerPageLabel: i = "表示行数",
    pageSelectLabel: c = "ページ選択",
    formatPageOption: l = (C, S) => `${C} / ${S}`,
    formatPageValue: u = (C, S) => `${C} / ${S}`,
    showNavigation: d = !0,
    showRowsPerPage: h = !0,
    hideRowsPerPageOnMobile: p = !1,
    previousPageLabel: b = "Previous page",
    nextPageLabel: x = "Next page",
    size: y,
    className: w,
    ...g
  }, v) => {
    const C = y === "sm" ? "xs" : "sm", S = () => {
      e > 1 && r(e - 1);
    }, _ = () => {
      e < t && r(e + 1);
    }, P = (I) => {
      const j = parseInt(I, 10);
      a(j), e > 1 && r(1);
    }, M = (I) => {
      const j = parseInt(I, 10);
      r(j);
    }, O = s.map((I) => ({
      value: I.toString(),
      label: I.toString()
    })), R = Math.max(t, 1), N = Array.from(
      { length: R },
      (I, j) => j + 1
    ).map((I) => ({
      value: I.toString(),
      label: l(I, R, n)
    }));
    return /* @__PURE__ */ f.jsxs(
      "div",
      {
        ref: v,
        className: A(xI({ size: y }), w),
        ...g,
        children: [
          h && /* @__PURE__ */ f.jsxs(
            "div",
            {
              className: A("gap-xs flex items-center", {
                "max-md:hidden": p
              }),
              children: [
                /* @__PURE__ */ f.jsx("span", { className: A(Om()), children: i }),
                /* @__PURE__ */ f.jsx(
                  qd,
                  {
                    size: y,
                    value: o.toString(),
                    onValueChange: P,
                    options: O
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ f.jsxs("div", { className: "gap-xs flex items-center", children: [
            /* @__PURE__ */ f.jsx("span", { className: A(Om()), children: c }),
            /* @__PURE__ */ f.jsx(
              qd,
              {
                size: y,
                value: e.toString(),
                onValueChange: M,
                options: N,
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
                "gap-xs": y === "sm"
              }),
              children: [
                /* @__PURE__ */ f.jsx(
                  qe,
                  {
                    intent: "text",
                    size: C,
                    icon: p2,
                    onClick: S,
                    disabled: e <= 1,
                    "aria-label": b
                  }
                ),
                /* @__PURE__ */ f.jsx(
                  qe,
                  {
                    intent: "text",
                    size: C,
                    icon: Tu,
                    onClick: _,
                    disabled: e >= t,
                    "aria-label": x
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
wI.displayName = "Pagination";
const CI = ge("gap-xs flex w-fit items-center", {
  variants: {
    disabled: {
      true: "text-body-disabled cursor-not-allowed",
      false: "text-body-primary cursor-pointer"
    }
  }
}), SI = ge(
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
), _I = ge(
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
), U7 = ({
  value: e,
  label: t,
  id: n,
  children: r,
  disabled: o = !1,
  invalid: s = !1,
  ...a
}) => {
  const i = n || `radio-${e}`;
  return /* @__PURE__ */ f.jsxs("div", { className: A(CI({ disabled: o })), children: [
    /* @__PURE__ */ f.jsx(
      fE,
      {
        id: i,
        value: e,
        disabled: o,
        "aria-invalid": s,
        className: A(
          SI({
            disabled: o,
            invalid: s
          })
        ),
        ...a,
        children: /* @__PURE__ */ f.jsx(pE, { className: A(_I({ invalid: s })) })
      }
    ),
    /* @__PURE__ */ f.jsxs(
      "label",
      {
        htmlFor: i,
        className: `gap-xs flex cursor-[inherit] items-center text-inherit
          select-none`,
        children: [
          t,
          r
        ]
      }
    )
  ] });
}, K7 = ({
  children: e,
  className: t,
  ...n
}) => /* @__PURE__ */ f.jsx(
  cE,
  {
    className: A("gap-xs flex flex-col", t),
    ...n,
    children: e
  }
), kI = ge(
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
), PI = "gap-xxs px-sm py-xxs disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 items-center", EI = `rounded-l-sm gap-1 disabled:bg-input-disabled flex min-h-full min-w-0 flex-1 flex-row
  flex-wrap items-center justify-start`, MI = `min-w-24 min-h-5.5 text-md text-body-primary disabled:bg-input-disabled
  disabled:text-body-disabled placeholder:text-body-disabled flex-1
  bg-transparent leading-[100%] tracking-[0%] outline-none
  focus:placeholder-transparent disabled:cursor-not-allowed h-full`, OI = ge(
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
), RI = "gap-xs text-sm text-body-inverse flex-row", DI = ({
  keyword: e,
  size: t,
  disabled: n,
  onRemove: r,
  removeAriaLabel: o
}) => {
  const { ref: s, isTruncated: a } = tA(), [i, c] = k.useState(!1);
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
              Qt,
              {
                content: e,
                open: i,
                onOpenChange: (l) => c(l && a),
                children: /* @__PURE__ */ f.jsx("span", { ref: s, className: "block h-full truncate", children: e })
              }
            )
          }
        )
      }
    )
  );
}, NI = k.forwardRef(
  ({
    size: e = "md",
    state: t,
    value: n = "",
    className: r,
    onChange: o,
    onSearch: s,
    placeholder: a,
    disabled: i,
    supportText: c,
    searchButtonText: l = "検索",
    searchOnKeywordAdd: u = !1,
    initialKeywords: d,
    removeKeywordAriaLabel: h = "Remove keyword",
    hideKeywords: p = !1,
    splitPastedText: b,
    onPaste: x,
    ...y
  }, w) => {
    const g = i || t === "disabled", [v, C] = k.useState(
      d ?? []
    ), [S, _] = k.useState(!1);
    let P;
    typeof t == "string" ? P = t : g ? P = "disabled" : v.length > 0 ? P = "filled" : P = "default";
    const M = k.useRef(P), { compositionHandlers: O, guardKeyHandler: R } = dl();
    xn(() => {
      M.current === "filled" && P !== "filled" && C([]), M.current = P;
    }, [P]);
    const N = (L) => {
      g || o && o(L);
    }, I = (L) => {
      if (!g) {
        if (L.key === "Enter" && n.trim()) {
          const D = [...v, n.trim()];
          if (C(D), o) {
            const G = {
              ...L,
              target: { value: "" }
            };
            o(G);
          }
          u && s && s(D), L.preventDefault();
        }
        if ((L.key === "Backspace" || L.key === "Delete") && !n && v.length > 0 && !p) {
          const D = v.slice(0, -1);
          C(D), u && s && s(D), L.preventDefault();
        }
      }
    }, j = (L) => {
      if (x == null || x(L), g || !b || L.defaultPrevented) return;
      const D = b(L.clipboardData.getData("text")).map((z) => z.trim()).filter(Boolean);
      if (D.length <= 1) return;
      L.preventDefault();
      const G = [...v, ...D];
      C(G), u && s && s(G);
    }, V = (L) => {
      if (g) return;
      const D = v.filter((G, z) => z !== L);
      C(D), u && s && s(D);
    };
    return /* @__PURE__ */ f.jsxs(
      "div",
      {
        className: A(
          "group relative flex flex-col",
          g ? "pointer-events-none" : "",
          r
        ),
        "aria-disabled": g ? "true" : void 0,
        children: [
          /* @__PURE__ */ f.jsxs(
            "div",
            {
              className: A(
                kI({
                  size: e,
                  state: P
                }),
                "group/wrapper"
              ),
              children: [
                /* @__PURE__ */ f.jsxs("div", { className: A(PI), children: [
                  /* @__PURE__ */ f.jsx(
                    "span",
                    {
                      className: `text-shape-primary
                disabled:text-shape-interactive-disabled flex items-center`,
                      children: /* @__PURE__ */ f.jsx(ju, { size: 20 })
                    }
                  ),
                  /* @__PURE__ */ f.jsxs("div", { className: A(EI), children: [
                    !p && v.map((L, D) => /* @__PURE__ */ f.jsx(
                      DI,
                      {
                        keyword: L,
                        size: e === "sm" ? "sm" : "md",
                        disabled: g,
                        onRemove: () => V(D),
                        removeAriaLabel: h
                      },
                      `${D}-${L}`
                    )),
                    /* @__PURE__ */ f.jsx(
                      "input",
                      {
                        ref: w,
                        className: A(MI),
                        type: "text",
                        value: n,
                        onChange: N,
                        onKeyDown: R(I),
                        onPaste: j,
                        onCompositionStart: O.onCompositionStart,
                        onCompositionEnd: O.onCompositionEnd,
                        onFocus: (L) => {
                          var D;
                          _(!0), (D = y.onFocus) == null || D.call(y, L);
                        },
                        onBlur: (L) => {
                          var D;
                          _(!1), (D = y.onBlur) == null || D.call(y, L);
                        },
                        placeholder: !p && (P === "filled" || v.length > 0) ? "" : a,
                        disabled: g,
                        ...y
                      }
                    )
                  ] }),
                  (n || v.length > 0 && !p) && !g && /* @__PURE__ */ f.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Clear",
                      className: "text-shape-primary cursor-pointer",
                      onClick: () => {
                        o && o({
                          target: { value: "" }
                        }), !p && (s == null || s([]), C([]));
                      },
                      tabIndex: -1,
                      children: /* @__PURE__ */ f.jsx($u, { size: 20 })
                    }
                  )
                ] }),
                /* @__PURE__ */ f.jsx(
                  "button",
                  {
                    type: "button",
                    className: A(
                      OI({
                        size: e
                      })
                    ),
                    onClick: () => {
                      let L = v;
                      n.trim() && (L = [...v, n.trim()], C(L), o && o({
                        target: { value: "" }
                      })), s == null || s(L);
                    },
                    disabled: g,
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
                RI,
                `z-tooltip bg-surface-tooltip-neutral rounded-sm px-xs py-xxs
              leading-tight left-0 mt-xxs absolute top-full`,
                S ? "flex" : "hidden"
              ),
              children: c
            }
          )
        ]
      }
    );
  }
);
NI.displayName = "SearchBar";
const G0 = k.createContext(null), AI = () => {
  const e = k.useContext(G0);
  if (!e)
    throw new Error(
      "SegmentedControl.Option must be rendered inside SegmentedControl.Group"
    );
  return e;
}, II = ge(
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
), Y0 = k.forwardRef(
  ({
    name: e,
    value: t,
    defaultValue: n,
    onValueChange: r,
    invalid: o = !1,
    disabled: s = !1,
    id: a,
    className: i,
    children: c,
    ...l
  }, u) => {
    const d = k.useId(), h = a ?? `segmented-control-${d}`, p = t !== void 0, [b, x] = k.useState(n), y = p ? t : b, w = k.useCallback(
      (v) => {
        p || x(v), r == null || r(v);
      },
      [p, r]
    ), g = k.useMemo(
      () => ({
        name: e,
        idPrefix: h,
        value: y,
        disabled: s,
        invalid: o,
        onValueChange: w
      }),
      [e, h, y, s, o, w]
    );
    return /* @__PURE__ */ f.jsx(G0.Provider, { value: g, children: /* @__PURE__ */ f.jsx(
      "div",
      {
        ref: u,
        id: a,
        role: "radiogroup",
        "aria-invalid": o || void 0,
        "aria-disabled": s || void 0,
        className: A(II({ invalid: o }), i),
        ...l,
        children: c
      }
    ) });
  }
);
Y0.displayName = "SegmentedControl.Group";
const TI = ge(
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
), U0 = ({
  value: e,
  disabled: t = !1,
  leadingIcon: n,
  id: r,
  className: o,
  children: s
}) => {
  const a = AI(), i = a.value !== void 0 && String(a.value) === String(e), c = t || a.disabled, l = r ?? `${a.idPrefix}-${encodeURIComponent(String(e))}`;
  return /* @__PURE__ */ f.jsxs(
    "label",
    {
      htmlFor: l,
      className: A(TI({ selected: i, disabled: c }), o),
      children: [
        /* @__PURE__ */ f.jsx(
          "input",
          {
            id: l,
            type: "radio",
            name: a.name,
            value: String(e),
            checked: i,
            disabled: c,
            "aria-invalid": a.invalid || void 0,
            onChange: () => a.onValueChange(e),
            className: "sr-only"
          }
        ),
        n && bt(n, { size: 16, className: "shrink-0" }),
        s
      ]
    }
  );
};
U0.displayName = "SegmentedControl.Option";
const q7 = {
  Group: Y0,
  Option: U0
}, K0 = k.forwardRef(({ className: e, collapseLabel: t, expandLabel: n, ...r }, o) => {
  const { isCollapsed: s, toggleCollapsed: a } = Ha(), i = s ? n : t, c = /* @__PURE__ */ f.jsx(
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
      onClick: a,
      ...r,
      children: s ? /* @__PURE__ */ f.jsx(E2, { className: "size-5", strokeWidth: 2 }) : /* @__PURE__ */ f.jsx(k2, { className: "size-5", strokeWidth: 2 })
    }
  );
  return i ? /* @__PURE__ */ f.jsx(Qt, { content: i, side: "right", delayDuration: 0, children: c }) : c;
});
K0.displayName = "SideNavigationCollapseButton";
const jI = ge(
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
), $I = k.forwardRef(({ defaultCollapsed: e = !1, ...t }, n) => /* @__PURE__ */ f.jsx(P0, { defaultCollapsed: e, children: /* @__PURE__ */ f.jsx(q0, { ref: n, ...t }) }));
$I.displayName = "SideNavigation";
const q0 = k.forwardRef(
  ({
    className: e,
    width: t,
    header: n,
    footer: r,
    children: o,
    showCollapseButton: s = !1,
    collapseLabel: a,
    expandLabel: i,
    responsive: c = !1,
    ...l
  }, u) => {
    const { isCollapsed: d } = Ha(), h = t || (d ? "collapsed" : "expanded");
    return /* @__PURE__ */ f.jsxs(
      "nav",
      {
        ref: u,
        className: A(
          jI({ width: h }),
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
          r && /* @__PURE__ */ f.jsx("div", { className: "px-xs py-md", children: /* @__PURE__ */ f.jsx(DA, { children: r }) }),
          s && /* @__PURE__ */ f.jsx(
            K0,
            {
              collapseLabel: a,
              expandLabel: i
            }
          )
        ]
      }
    );
  }
);
q0.displayName = "SideNavigationContent";
const WI = "data:image/svg+xml,%3csvg%20width='93'%20height='22'%20viewBox='0%200%2093%2022'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_14241_217135)'%3e%3cpath%20d='M3.81635%2011.2513C3.81635%2011.0133%203.82802%2010.779%203.85138%2010.5468C5.9749%206.47983%2015.6303%209.35397%2017.5706%2010.4648C17.5998%2010.7226%2017.6144%2010.9855%2017.6144%2011.2513C17.6144%2015.0737%2014.5252%2018.1719%2010.7154%2018.1719C6.90562%2018.1719%203.81635%2015.073%203.81635%2011.2513Z'%20fill='%23DDEBE9'/%3e%3cpath%20d='M19.5233%205.12733L17.8801%206.77566C18.7094%208.10545%2019.1532%209.64467%2019.1532%2011.252C19.1532%2013.5125%2018.2758%2015.6383%2016.6822%2017.2368C15.0887%2018.8353%2012.9696%2019.7155%2010.7161%2019.7155C8.46266%2019.7155%206.34353%2018.8353%204.74998%2017.2368C3.15643%2015.6383%202.279%2013.5125%202.279%2011.252C2.279%208.99149%203.15643%206.86573%204.74998%205.26719C6.34353%203.66865%208.46266%202.78847%2010.7161%202.78847C12.3199%202.78847%2013.8558%203.23515%2015.1821%204.06847L16.8246%202.42087C15.0916%201.21263%2012.9863%200.503067%2010.7161%200.503067C4.79743%200.501602%200%205.31479%200%2011.2513C0%2017.1877%204.79743%2022.0009%2010.7161%2022.0009C16.6348%2022.0009%2021.4322%2017.1885%2021.4322%2011.2513C21.4322%208.97538%2020.7263%206.86499%2019.5233%205.12733Z'%20fill='%230F8277'/%3e%3cpath%20d='M19.0934%202.84778C19.554%203.30984%2019.9541%203.81584%2020.2913%204.35625L21.9345%202.70792C21.2031%201.65199%2020.2884%200.733731%2019.2365%200L17.594%201.6476C18.1313%201.98517%2018.635%202.38572%2019.0941%202.84705L19.0934%202.84778Z'%20fill='%230F8277'/%3e%3cpath%20d='M15.7953%207.5482C16.2211%207.5482%2016.5662%207.202%2016.5662%206.77493C16.5662%206.34787%2016.2211%206.00166%2015.7953%206.00166C15.3696%206.00166%2015.0245%206.34787%2015.0245%206.77493C15.0245%207.202%2015.3696%207.5482%2015.7953%207.5482Z'%20fill='%230F8277'/%3e%3cpath%20d='M11.8761%209.86655C12.4397%209.86655%2012.8966%209.40822%2012.8966%208.84284C12.8966%208.27746%2012.4397%207.81913%2011.8761%207.81913C11.3124%207.81913%2010.8555%208.27746%2010.8555%208.84284C10.8555%209.40822%2011.3124%209.86655%2011.8761%209.86655Z'%20fill='%230F8277'/%3e%3cpath%20d='M12.1103%2014.5574C12.8198%2014.5574%2013.395%2013.9804%2013.395%2013.2687C13.395%2012.5569%2012.8198%2011.9799%2012.1103%2011.9799C11.4007%2011.9799%2010.8255%2012.5569%2010.8255%2013.2687C10.8255%2013.9804%2011.4007%2014.5574%2012.1103%2014.5574Z'%20fill='%230F8277'/%3e%3cpath%20d='M31.3234%2017.8885C30.4734%2017.8885%2029.6291%2017.7355%2028.7904%2017.4295C27.9631%2017.1121%2027.2321%2016.6588%2026.5974%2016.0695L28.3314%2013.9785C28.7848%2014.3638%2029.2834%2014.6755%2029.8274%2014.9135C30.3828%2015.1515%2030.9041%2015.2705%2031.3914%2015.2705C31.9354%2015.2705%2032.3434%2015.1741%2032.6154%2014.9815C32.8988%2014.7888%2033.0404%2014.5168%2033.0404%2014.1655C33.0404%2013.9388%2032.9724%2013.7518%2032.8364%2013.6045C32.7004%2013.4458%2032.5304%2013.3155%2032.3264%2013.2135C32.1224%2013.1115%2031.7654%2012.9528%2031.2554%2012.7375L29.6404%2012.0575C28.8924%2011.7628%2028.2748%2011.3265%2027.7874%2010.7485C27.3114%2010.1591%2027.0734%209.43947%2027.0734%208.58947C27.0734%207.8868%2027.2661%207.24647%2027.6514%206.66847C28.0481%206.07913%2028.5978%205.61447%2029.3004%205.27447C30.0031%204.93447%2030.7908%204.76447%2031.6634%204.76447C32.4114%204.76447%2033.1481%204.90613%2033.8734%205.18947C34.5988%205.4728%2035.2334%205.88647%2035.7774%206.43047L34.2644%208.33447C33.8338%208.0058%2033.4088%207.76213%2032.9894%207.60347C32.5814%207.4448%2032.1394%207.36547%2031.6634%207.36547C31.1988%207.36547%2030.8304%207.45613%2030.5584%207.63747C30.2978%207.8188%2030.1674%208.0738%2030.1674%208.40247C30.1674%208.62913%2030.2411%208.8218%2030.3884%208.98047C30.5471%209.1278%2030.7398%209.25813%2030.9664%209.37147C31.1931%209.47347%2031.5614%209.62647%2032.0714%209.83047L33.6524%2010.4595C34.4684%2010.7881%2035.0861%2011.2358%2035.5054%2011.8025C35.9361%2012.3578%2036.1514%2013.0661%2036.1514%2013.9275C36.1514%2014.6415%2035.9588%2015.2988%2035.5734%2015.8995C35.1881%2016.5001%2034.6271%2016.9818%2033.8904%2017.3445C33.1651%2017.7071%2032.3094%2017.8885%2031.3234%2017.8885ZM42.2319%204.98547C44.2379%204.98547%2045.8075%205.50113%2046.9409%206.53247C48.0742%207.55247%2048.6409%209.1278%2048.6409%2011.2585C48.6409%2013.3891%2048.0799%2014.9871%2046.9579%2016.0525C45.8472%2017.1178%2044.3285%2017.6505%2042.4019%2017.6505H38.5939V4.98547H42.2319ZM42.0449%2015.2025C43.1442%2015.2025%2043.9999%2014.9021%2044.6119%2014.3015C45.2239%2013.6895%2045.5299%2012.6751%2045.5299%2011.2585C45.5299%209.8418%2045.2239%208.85013%2044.6119%208.28347C44.0112%207.70547%2043.1555%207.41647%2042.0449%207.41647H41.6369V15.2025H42.0449ZM54.9056%2017.8885C54.0556%2017.8885%2053.2113%2017.7355%2052.3726%2017.4295C51.5453%2017.1121%2050.8143%2016.6588%2050.1796%2016.0695L51.9136%2013.9785C52.367%2014.3638%2052.8656%2014.6755%2053.4096%2014.9135C53.965%2015.1515%2054.4863%2015.2705%2054.9736%2015.2705C55.5176%2015.2705%2055.9256%2015.1741%2056.1976%2014.9815C56.481%2014.7888%2056.6226%2014.5168%2056.6226%2014.1655C56.6226%2013.9388%2056.5546%2013.7518%2056.4186%2013.6045C56.2826%2013.4458%2056.1126%2013.3155%2055.9086%2013.2135C55.7046%2013.1115%2055.3476%2012.9528%2054.8376%2012.7375L53.2226%2012.0575C52.4746%2011.7628%2051.857%2011.3265%2051.3696%2010.7485C50.8936%2010.1591%2050.6556%209.43947%2050.6556%208.58947C50.6556%207.8868%2050.8483%207.24647%2051.2336%206.66847C51.6303%206.07913%2052.18%205.61447%2052.8826%205.27447C53.5853%204.93447%2054.373%204.76447%2055.2456%204.76447C55.9936%204.76447%2056.7303%204.90613%2057.4556%205.18947C58.181%205.4728%2058.8156%205.88647%2059.3596%206.43047L57.8466%208.33447C57.416%208.0058%2056.991%207.76213%2056.5716%207.60347C56.1636%207.4448%2055.7216%207.36547%2055.2456%207.36547C54.781%207.36547%2054.4126%207.45613%2054.1406%207.63747C53.88%207.8188%2053.7496%208.0738%2053.7496%208.40247C53.7496%208.62913%2053.8233%208.8218%2053.9706%208.98047C54.1293%209.1278%2054.322%209.25813%2054.5486%209.37147C54.7753%209.47347%2055.1436%209.62647%2055.6536%209.83047L57.2346%2010.4595C58.0506%2010.7881%2058.6683%2011.2358%2059.0876%2011.8025C59.5183%2012.3578%2059.7336%2013.0661%2059.7336%2013.9275C59.7336%2014.6415%2059.541%2015.2988%2059.1556%2015.8995C58.7703%2016.5001%2058.2093%2016.9818%2057.4726%2017.3445C56.7473%2017.7071%2055.8916%2017.8885%2054.9056%2017.8885Z'%20fill='%231A3C40'/%3e%3cpath%20d='M73.3844%206.51046C73.6844%206.95046%2073.8644%207.24047%2073.9244%207.38047L71.8994%207.92047C71.7494%207.56047%2071.4744%207.09046%2071.0744%206.51046H70.3844C70.0844%206.88046%2069.7694%207.21546%2069.4394%207.51547L69.4244%207.50047V7.99547H75.1394V11.0855H73.0094V9.60047H63.9194V11.0855H61.8794V7.99547H67.3244V7.03547H68.6444C68.2544%206.81546%2067.8944%206.64046%2067.5644%206.51046H66.3794C66.5894%206.87046%2066.7344%207.15047%2066.8144%207.35047L64.8644%207.90547C64.7344%207.51547%2064.5094%207.05046%2064.1894%206.51046H64.1744C63.7844%207.02047%2063.3944%207.47047%2063.0044%207.86047C62.7944%207.68047%2062.5044%207.47546%2062.1344%207.24546C61.7744%207.00547%2061.4744%206.82047%2061.2344%206.69046C61.6944%206.33046%2062.1244%205.88046%2062.5244%205.34047C62.9344%204.79047%2063.2544%204.23546%2063.4844%203.67546L65.5094%204.23046C65.3894%204.49046%2065.2944%204.68546%2065.2244%204.81546H68.2094V5.92546C68.5294%205.61546%2068.8194%205.26546%2069.0794%204.87547C69.3394%204.47546%2069.5494%204.07546%2069.7094%203.67546L71.7794%204.18547C71.7194%204.32547%2071.6194%204.53547%2071.4794%204.81546H75.4394V6.51046H73.3844ZM66.3794%2013.6205V14.1005H73.9094V18.1055H71.7344V17.7455H66.3794V18.1055H64.3094V10.0655H72.6644V13.6205H66.3794ZM70.4894%2011.5955H66.3794V12.0905H70.4894V11.5955ZM71.7344%2015.6605H66.3794V16.1705H71.7344V15.6605ZM88.4594%2015.6455H91.9694V17.6105H82.3094V15.6455H86.2244V14.5655H83.2994V12.6155H86.2244V11.5955H83.3444V4.42546H91.3394V11.5955H88.4594V12.6155H91.4744V14.5655H88.4594V15.6455ZM83.0894%2015.1355C81.8294%2015.5655%2080.1444%2016.1205%2078.0344%2016.8005L77.5544%2014.5805C77.8544%2014.5105%2078.4294%2014.3555%2079.2794%2014.1155V10.9055H77.8694V8.91047H79.2794V6.61547H77.7344V4.60546H82.8794V6.61547H81.3494V8.91047H82.6094V10.9055H81.3494V13.5005L82.7144%2013.0655L83.0894%2015.1355ZM85.3094%206.25547V7.15547H86.4344V6.25547H85.3094ZM89.2694%207.15547V6.25547H88.2494V7.15547H89.2694ZM85.3094%208.85046V9.76547H86.4344V8.85046H85.3094ZM89.2694%209.76547V8.85046H88.2494V9.76547H89.2694Z'%20fill='%231A3C40'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_14241_217135'%3e%3crect%20width='92.9344'%20height='22.0009'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", FI = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_11812_198882)'%3e%3cpath%20d='M4.06805%2012.2716C4.06805%2012.016%204.08416%2011.7523%204.10831%2011.5047C6.45128%207.07058%2017.1033%2010.2024%2019.237%2011.4168C19.2692%2011.6964%2019.2853%2011.984%2019.2853%2012.2716C19.2853%2016.4421%2015.8795%2019.8216%2011.6767%2019.8216C7.47381%2019.8216%204.06805%2016.4421%204.06805%2012.2716Z'%20fill='%23DDEBE9'/%3e%3cpath%20d='M21.3947%205.59254L19.5832%207.39015C20.501%208.84421%2020.9841%2010.522%2020.9841%2012.2716C20.9841%2014.7403%2020.0179%2017.0573%2018.2547%2018.7989C16.4995%2020.5406%2014.1565%2021.5073%2011.6767%2021.5073C9.18876%2021.5073%206.85385%2020.5486%205.09863%2018.7989C3.34342%2017.0573%202.3692%2014.7324%202.3692%2012.2716C2.3692%209.80293%203.33537%207.48602%205.09863%205.74434C6.85385%204.00266%209.19681%203.03595%2011.6767%203.03595C13.448%203.03595%2015.1388%203.5233%2016.6041%204.43409L18.4157%202.63648C16.5075%201.31824%2014.1807%200.543276%2011.6767%200.543276C5.14694%200.543276%20-0.142853%205.79228%20-0.142853%2012.2716C-0.142853%2018.751%205.14694%2024%2011.6767%2024C18.2064%2024%2023.4962%2018.751%2023.4962%2012.2716C23.4962%209.78695%2022.7152%207.48602%2021.3947%205.59254ZM20.9197%203.10786C21.4269%203.61119%2021.8698%204.16245%2022.2401%204.75366L24.0517%202.95606C23.2466%201.80559%2022.2401%200.798935%2021.0727%200L19.2611%201.7976C19.8569%202.16511%2020.4125%202.60453%2020.9197%203.10786Z'%20fill='%230F8277'/%3e%3cpath%20d='M17.2805%208.23702C17.7518%208.23702%2018.1339%207.85786%2018.1339%207.39015C18.1339%206.92243%2017.7518%206.54328%2017.2805%206.54328C16.8091%206.54328%2016.427%206.92243%2016.427%207.39015C16.427%207.85786%2016.8091%208.23702%2017.2805%208.23702Z'%20fill='%230F8277'/%3e%3cpath%20d='M12.9569%2010.7617C13.5794%2010.7617%2014.0841%2010.2609%2014.0841%209.64314C14.0841%209.02541%2013.5794%208.52464%2012.9569%208.52464C12.3343%208.52464%2011.8297%209.02541%2011.8297%209.64314C11.8297%2010.2609%2012.3343%2010.7617%2012.9569%2010.7617Z'%20fill='%230F8277'/%3e%3cpath%20d='M13.2145%2015.8828C13.9971%2015.8828%2014.6315%2015.2533%2014.6315%2014.4767C14.6315%2013.7001%2013.9971%2013.0706%2013.2145%2013.0706C12.4319%2013.0706%2011.7974%2013.7001%2011.7974%2014.4767C11.7974%2015.2533%2012.4319%2015.8828%2013.2145%2015.8828Z'%20fill='%230F8277'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_11812_198882'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", X7 = () => {
  const { isCollapsed: e } = Ha();
  return /* @__PURE__ */ f.jsxs("div", { className: "flex", children: [
    /* @__PURE__ */ f.jsx(
      "img",
      {
        src: WI,
        alt: "SDS管理",
        className: `h-auto w-[5.8125rem] ${e ? "absolute opacity-0" : "opacity-100"}`
      }
    ),
    /* @__PURE__ */ f.jsx(
      "img",
      {
        src: FI,
        alt: "SDS管理",
        className: `h-auto w-[1.375rem] ${e ? "opacity-100" : "absolute opacity-0"}`
      }
    )
  ] });
};
var LI = Object.defineProperty, VI = Object.defineProperties, zI = Object.getOwnPropertyDescriptors, Rm = Object.getOwnPropertySymbols, BI = Object.prototype.hasOwnProperty, HI = Object.prototype.propertyIsEnumerable, Dm = (e, t, n) => t in e ? LI(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Po = (e, t) => {
  for (var n in t || (t = {}))
    BI.call(t, n) && Dm(e, n, t[n]);
  if (Rm)
    for (var n of Rm(t))
      HI.call(t, n) && Dm(e, n, t[n]);
  return e;
}, Eo = (e, t) => VI(e, zI(t));
function GI(e, t, n) {
  if (t === n)
    return e;
  const r = e.slice();
  return r.splice(n, 0, r.splice(t, 1)[0]), r;
}
function Ci(e, t) {
  const n = String(t);
  return Object.prototype.hasOwnProperty.call(e, n) ? n : void 0;
}
function Jl(e) {
  return "initialIndex" in e && typeof e.initialIndex == "number" && "index" in e && typeof e.index == "number";
}
function YI(e, t, n) {
  var r, o;
  const { source: s, target: a, canceled: i } = t.operation;
  if (!s || !a || i)
    return "preventDefault" in t && t.preventDefault(), e;
  const c = (v, C) => v === C || v !== null && typeof v == "object" && "id" in v && v.id === C;
  if (Array.isArray(e)) {
    const v = e.findIndex((S) => c(S, s.id)), C = e.findIndex((S) => c(S, a.id));
    if (v === -1 || C === -1) {
      if (Jl(s)) {
        const S = s.initialIndex, _ = s.index;
        return S === _ || S < 0 || S >= e.length ? ("preventDefault" in t && t.preventDefault(), e) : n(e, S, _);
      }
      return e;
    }
    if (!i && "index" in s && typeof s.index == "number") {
      const S = s.index;
      if (S !== v)
        return n(e, v, S);
    }
    return n(e, v, C);
  }
  const l = Object.entries(e);
  let u = -1, d, h = -1, p;
  for (const [v, C] of l)
    if (u === -1 && (u = C.findIndex((S) => c(S, s.id)), u !== -1 && (d = v)), h === -1 && (h = C.findIndex((S) => c(S, a.id)), h !== -1 && (p = v)), u !== -1 && h !== -1)
      break;
  if (u === -1 && Jl(s)) {
    const v = s.initialGroup == null ? void 0 : Ci(e, s.initialGroup), C = s.initialIndex, S = s.group == null ? void 0 : Ci(e, s.group), _ = s.index;
    if (v == null || S == null || v === S && C === _)
      return "preventDefault" in t && t.preventDefault(), e;
    if (v === S)
      return Eo(Po({}, e), {
        [v]: n(e[v], C, _)
      });
    const P = e[v][C];
    return Eo(Po({}, e), {
      [v]: [
        ...e[v].slice(0, C),
        ...e[v].slice(C + 1)
      ],
      [S]: [
        ...e[S].slice(0, _),
        P,
        ...e[S].slice(_)
      ]
    });
  }
  if (!s.manager) return e;
  const { dragOperation: b } = s.manager, x = (o = (r = b.shape) == null ? void 0 : r.current.center) != null ? o : b.position.current;
  if (p == null) {
    const v = Ci(e, a.id);
    if (v != null) {
      const C = a.shape && x.y > a.shape.center.y ? e[v].length : 0;
      p = v, h = C;
    }
  }
  if (d == null || p == null || d === p && u === h) {
    if (d != null && d === p && u === h && Jl(s)) {
      const v = s.group == null ? void 0 : Ci(e, s.group), C = s.group != null && v !== d, S = s.index !== u;
      if (C || S) {
        const _ = s.group == null ? d : v;
        if (_ != null) {
          if (d === _)
            return Eo(Po({}, e), {
              [d]: n(
                e[d],
                u,
                s.index
              )
            });
          const P = e[d][u];
          return Eo(Po({}, e), {
            [d]: [
              ...e[d].slice(0, u),
              ...e[d].slice(u + 1)
            ],
            [_]: [
              ...e[_].slice(0, s.index),
              P,
              ...e[_].slice(s.index)
            ]
          });
        }
      }
    }
    return "preventDefault" in t && t.preventDefault(), e;
  }
  if (d === p)
    return Eo(Po({}, e), {
      [d]: n(e[d], u, h)
    });
  const w = a.shape && Math.round(x.y) > Math.round(a.shape.center.y) ? 1 : 0, g = e[d][u];
  return Eo(Po({}, e), {
    [d]: [
      ...e[d].slice(0, u),
      ...e[d].slice(u + 1)
    ],
    [p]: [
      ...e[p].slice(0, h + w),
      g,
      ...e[p].slice(h + w)
    ]
  });
}
function UI(e, t) {
  return YI(e, t, GI);
}
var KI = Symbol.for("preact-signals");
function hl() {
  if (nr > 1)
    nr--;
  else {
    var e, t = !1;
    for ((function() {
      var o = dc;
      for (dc = void 0; o !== void 0; ) {
        var s = o.S;
        if (s.v === o.v) for (var a = s.t; a !== void 0; a = a.x) a.i === o.i && (a.i = s.i);
        o = o.o;
      }
    })(); ra !== void 0; ) {
      var n = ra;
      for (ra = void 0, lc++; n !== void 0; ) {
        var r = n.u;
        if (n.u = void 0, n.f &= -3, !(8 & n.f) && Z0(n)) try {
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
function Ze(e) {
  if (nr > 0) return e();
  Xd = ++qI, nr++;
  try {
    return e();
  } finally {
    hl();
  }
}
var na, Ge = void 0;
function De(e) {
  var t = Ge, n = na;
  Ge = void 0, na = void 0;
  try {
    return e();
  } finally {
    Ge = t, na = n;
  }
}
var ra = void 0, nr = 0, lc = 0, qI = 0, Xd = 0, dc = void 0, uc = 0;
function X0(e) {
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
Lt.prototype.brand = KI;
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
  return fn(function() {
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
  var e = X0(this);
  return e !== void 0 && (e.i = this.i), this.v;
}, set: function(e) {
  if (e !== this.v) {
    if (lc > 100) throw new Error("Cycle detected");
    (function(n) {
      nr !== 0 && lc === 0 && n.l !== Xd && (n.l = Xd, dc = { S: n, v: n.v, i: n.i, o: dc });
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
function Z0(e) {
  for (var t = e.s; t !== void 0; t = t.n) if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
  return !1;
}
function Q0(e) {
  for (var t = e.s; t !== void 0; t = t.n) {
    var n = t.S.n;
    if (n !== void 0 && (t.r = n), t.S.n = t, t.i = -1, t.n === void 0) {
      e.s = t;
      break;
    }
  }
}
function J0(e) {
  for (var t = e.s, n = void 0; t !== void 0; ) {
    var r = t.p;
    t.i === -1 ? (t.S.U(t), r !== void 0 && (r.n = t.n), t.n !== void 0 && (t.n.p = r)) : n = t, t.S.n = t.r, t.r !== void 0 && (t.r = void 0), t = r;
  }
  e.s = n;
}
function mo(e, t) {
  Lt.call(this, void 0, t), this.x = e, this.s = void 0, this.g = uc - 1, this.f = 4;
}
mo.prototype = new Lt();
mo.prototype.h = function() {
  if (this.f &= -3, 1 & this.f) return !1;
  if ((36 & this.f) == 32 || (this.f &= -5, this.g === uc)) return !0;
  if (this.g = uc, this.f |= 1, this.i > 0 && !Z0(this))
    return this.f &= -2, !0;
  var e = Ge;
  try {
    Q0(this), Ge = this;
    var t = this.x();
    (16 & this.f || this.v !== t || this.i === 0) && (this.v = t, this.f &= -17, this.i++);
  } catch (n) {
    this.v = n, this.f |= 16, this.i++;
  }
  return Ge = e, J0(this), this.f &= -2, !0;
};
mo.prototype.S = function(e) {
  if (this.t === void 0) {
    this.f |= 36;
    for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
  }
  Lt.prototype.S.call(this, e);
};
mo.prototype.U = function(e) {
  if (this.t !== void 0 && (Lt.prototype.U.call(this, e), this.t === void 0)) {
    this.f &= -33;
    for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
  }
};
mo.prototype.N = function() {
  if (!(2 & this.f)) {
    this.f |= 6;
    for (var e = this.t; e !== void 0; e = e.x) e.t.N();
  }
};
Object.defineProperty(mo.prototype, "value", { get: function() {
  if (1 & this.f) throw new Error("Cycle detected");
  var e = X0(this);
  if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
  return this.v;
} });
function Nm(e, t) {
  return new mo(e, t);
}
function ex(e) {
  var t = e.m;
  if (e.m = void 0, typeof t == "function") {
    nr++;
    var n = Ge;
    Ge = void 0;
    try {
      t();
    } catch (r) {
      throw e.f &= -2, e.f |= 8, Zf(e), r;
    } finally {
      Ge = n, hl();
    }
  }
}
function Zf(e) {
  for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
  e.x = void 0, e.s = void 0, ex(e);
}
function XI(e) {
  if (Ge !== this) throw new Error("Out-of-order effect");
  J0(this), Ge = e, this.f &= -2, 8 & this.f && Zf(this), hl();
}
function gs(e, t) {
  this.x = e, this.m = void 0, this.s = void 0, this.u = void 0, this.f = 32, this.name = t == null ? void 0 : t.name, na && na.push(this);
}
gs.prototype.c = function() {
  var e = this.S();
  try {
    if (8 & this.f || this.x === void 0) return;
    var t = this.x();
    typeof t == "function" && (this.m = t);
  } finally {
    e();
  }
};
gs.prototype.S = function() {
  if (1 & this.f) throw new Error("Cycle detected");
  this.f |= 1, this.f &= -9, ex(this), Q0(this), nr++;
  var e = Ge;
  return Ge = this, XI.bind(this, e);
};
gs.prototype.N = function() {
  2 & this.f || (this.f |= 2, this.u = ra, ra = this);
};
gs.prototype.d = function() {
  this.f |= 8, 1 & this.f || Zf(this);
};
gs.prototype.dispose = function() {
  this.d();
};
function fn(e, t) {
  var n = new gs(e, t);
  try {
    n.c();
  } catch (o) {
    throw n.d(), o;
  }
  var r = n.d.bind(n);
  return r[Symbol.dispose] = r, r;
}
var ZI = Object.create, Qf = Object.defineProperty, QI = Object.defineProperties, JI = Object.getOwnPropertyDescriptor, e5 = Object.getOwnPropertyDescriptors, Am = Object.getOwnPropertySymbols, t5 = Object.prototype.hasOwnProperty, n5 = Object.prototype.propertyIsEnumerable, r5 = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), bs = (e) => {
  throw TypeError(e);
}, Zd = (e, t, n) => t in e ? Qf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, o5 = (e, t) => {
  for (var n in t || (t = {}))
    t5.call(t, n) && Zd(e, n, t[n]);
  if (Am)
    for (var n of Am(t))
      n5.call(t, n) && Zd(e, n, t[n]);
  return e;
}, s5 = (e, t) => QI(e, e5(t)), Im = (e, t) => Qf(e, "name", { value: t, configurable: !0 }), a5 = (e) => {
  var t;
  return [, , , ZI((t = void 0) != null ? t : null)];
}, tx = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Fs = (e) => e !== void 0 && typeof e != "function" ? bs("Function expected") : e, i5 = (e, t, n, r, o) => ({ kind: tx[e], name: t, metadata: r, addInitializer: (s) => n._ ? bs("Already initialized") : o.push(Fs(s || null)) }), nx = (e, t) => Zd(t, r5("metadata"), e[3]), Vr = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], a = s && s.length; o < a; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, ys = (e, t, n, r, o, s) => {
  var a, i, c, l, u, d = t & 7, h = !!(t & 8), p = !!(t & 16), b = d > 3 ? e.length + 1 : d ? h ? 1 : 2 : 0, x = tx[d + 5], y = d > 3 && (e[b - 1] = []), w = e[b] || (e[b] = []), g = d && (!p && !h && (o = o.prototype), d < 5 && (d > 3 || !p) && JI(d < 4 ? o : { get [n]() {
    return cn(this, s);
  }, set [n](C) {
    return yr(this, s, C);
  } }, n));
  d ? p && d < 4 && Im(s, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : Im(o, n);
  for (var v = r.length - 1; v >= 0; v--)
    l = i5(d, n, c = {}, e[3], w), d && (l.static = h, l.private = p, u = l.access = { has: p ? (C) => c5(o, C) : (C) => n in C }, d ^ 3 && (u.get = p ? (C) => (d ^ 1 ? cn : l5)(C, o, d ^ 4 ? s : g.get) : (C) => C[n]), d > 2 && (u.set = p ? (C, S) => yr(C, o, S, d ^ 4 ? s : g.set) : (C, S) => C[n] = S)), i = (0, r[v])(d ? d < 4 ? p ? s : g[x] : d > 4 ? void 0 : { get: g.get, set: g.set } : o, l), c._ = 1, d ^ 4 || i === void 0 ? Fs(i) && (d > 4 ? y.unshift(i) : d ? p ? s = i : g[x] = i : o = i) : typeof i != "object" || i === null ? bs("Object expected") : (Fs(a = i.get) && (g.get = a), Fs(a = i.set) && (g.set = a), Fs(a = i.init) && y.unshift(a));
  return d || nx(e, o), g && Qf(o, n, g), p ? d ^ 4 ? s : g : o;
}, Jf = (e, t, n) => t.has(e) || bs("Cannot " + n), c5 = (e, t) => Object(t) !== t ? bs('Cannot use the "in" operator on this value') : e.has(t), cn = (e, t, n) => (Jf(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ls = (e, t, n) => t.has(e) ? bs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), yr = (e, t, n, r) => (Jf(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), l5 = (e, t, n) => (Jf(e, t, "access private method"), n);
function Qd(e, t) {
  if (t) {
    let n;
    return Nm(() => {
      const r = e();
      return r && n && t(n, r) ? n : (n = r, r);
    });
  }
  return Nm(e);
}
function On(e, t) {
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
      (r, o) => !On(r, t[o])
    );
  if (typeof e == "object" && typeof t == "object") {
    const n = Object.keys(e), r = Object.keys(t);
    return n.length !== r.length ? !1 : !n.some(
      (s) => !On(e[s], t[s])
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
    return r || (r = Qd(e.bind(this)), n.set(this, r)), r.value;
  };
}
function ed(e = !0) {
  return function(t, n) {
    n.addInitializer(function() {
      const r = n.kind === "field" ? this : n.static ? this : Object.getPrototypeOf(this), o = Object.getOwnPropertyDescriptor(r, n.name);
      o && Object.defineProperty(r, n.name, s5(o5({}, o), { enumerable: e }));
    });
  };
}
function Ya(...e) {
  const t = e.map((n) => fn(n));
  return () => t.forEach((n) => n());
}
var rx, ox, sx, ax, ix, cx, $t, eh, td, Jd, eu, Ot, th, nd, lx, tu, nh, rd, nu, ru;
cx = [Ne], ix = [Ne], ax = [Ne], sx = [ed()], ox = [ed()], rx = [ed()];
var vo = class {
  constructor(e, t = Object.is) {
    this.defaultValue = e, this.equals = t, Vr($t, 5, this), Ls(this, Ot), Ls(this, eh, Vr($t, 8, this)), Vr($t, 11, this), Ls(this, th, Vr($t, 12, this)), Vr($t, 15, this), Ls(this, nh, Vr($t, 16, this)), Vr($t, 19, this), this.reset = this.reset.bind(this), this.reset();
  }
  get current() {
    return cn(this, Ot, nu);
  }
  get initial() {
    return cn(this, Ot, Jd);
  }
  get previous() {
    return cn(this, Ot, lx);
  }
  /** Set the current value */
  set current(e) {
    const t = De(() => cn(this, Ot, nu));
    e && t && this.equals(t, e) || Ze(() => {
      cn(this, Ot, Jd) || yr(this, Ot, e, eu), yr(this, Ot, t, tu), yr(this, Ot, e, ru);
    });
  }
  /** Reset the state to the initial value */
  reset(e = this.defaultValue) {
    Ze(() => {
      yr(this, Ot, void 0, tu), yr(this, Ot, e, eu), yr(this, Ot, e, ru);
    });
  }
};
$t = a5();
eh = /* @__PURE__ */ new WeakMap();
Ot = /* @__PURE__ */ new WeakSet();
th = /* @__PURE__ */ new WeakMap();
nh = /* @__PURE__ */ new WeakMap();
td = ys($t, 20, "#initial", cx, Ot, eh), Jd = td.get, eu = td.set;
nd = ys($t, 20, "#previous", ix, Ot, th), lx = nd.get, tu = nd.set;
rd = ys($t, 20, "#current", ax, Ot, nh), nu = rd.get, ru = rd.set;
ys($t, 2, "current", sx, vo);
ys($t, 2, "initial", ox, vo);
ys($t, 2, "previous", rx, vo);
nx($t, vo);
function od(e) {
  return De(() => {
    const t = {};
    for (const n in e)
      t[n] = e[n];
    return t;
  });
}
var Br, d5 = class {
  constructor() {
    Ls(this, Br, /* @__PURE__ */ new WeakMap());
  }
  get(e, t) {
    var n;
    return e ? (n = cn(this, Br).get(e)) == null ? void 0 : n.get(t) : void 0;
  }
  set(e, t, n) {
    var r;
    if (e)
      return cn(this, Br).has(e) || cn(this, Br).set(e, /* @__PURE__ */ new Map()), (r = cn(this, Br).get(e)) == null ? void 0 : r.set(t, n);
  }
  clear(e) {
    var t;
    return e ? (t = cn(this, Br).get(e)) == null ? void 0 : t.clear() : void 0;
  }
};
Br = /* @__PURE__ */ new WeakMap();
var u5 = Object.create, dx = Object.defineProperty, f5 = Object.getOwnPropertyDescriptor, Tm = Object.getOwnPropertySymbols, h5 = Object.prototype.hasOwnProperty, p5 = Object.prototype.propertyIsEnumerable, ux = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), pl = (e) => {
  throw TypeError(e);
}, jm = Math.pow, ou = (e, t, n) => t in e ? dx(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, m5 = (e, t) => {
  for (var n in t || (t = {}))
    h5.call(t, n) && ou(e, n, t[n]);
  if (Tm)
    for (var n of Tm(t))
      p5.call(t, n) && ou(e, n, t[n]);
  return e;
}, v5 = (e) => {
  var t;
  return [, , , u5((t = e == null ? void 0 : e[ux("metadata")]) != null ? t : null)];
}, fx = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], hx = (e) => e !== void 0 && typeof e != "function" ? pl("Function expected") : e, g5 = (e, t, n, r, o) => ({ kind: fx[e], name: t, metadata: r, addInitializer: (s) => n._ ? pl("Already initialized") : o.push(hx(s || null)) }), b5 = (e, t) => ou(t, ux("metadata"), e[3]), y5 = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], a = s && s.length; o < a; o++) s[o].call(n);
  return r;
}, px = (e, t, n, r, o, s) => {
  for (var a, i, c, l, u = t & 7, d = !1, h = !1, p = 2, b = fx[u + 5], x = e[p] || (e[p] = []), y = (o = o.prototype, f5(o, n)), w = r.length - 1; w >= 0; w--)
    c = g5(u, n, i = {}, e[3], x), c.static = d, c.private = h, l = c.access = { has: (g) => n in g }, l.get = (g) => g[n], a = (0, r[w])(y[b], c), i._ = 1, hx(a) && (y[b] = a);
  return y && dx(o, n, y), o;
}, mx = (e, t, n) => t.has(e) || pl("Cannot " + n), x5 = (e, t, n) => (mx(e, t, "read from private field"), t.get(e)), w5 = (e, t, n) => t.has(e) ? pl("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), C5 = (e, t, n, r) => (mx(e, t, "write to private field"), t.set(e, n), n), ln = class su {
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
    return new su(t.x - n.x, t.y - n.y);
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
    return new su(t, n);
  }
}, Wn = class Hr {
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
    const { top: r, left: o, width: s, height: a, scale: i } = this, c = new Hr(o + t, r + n, s, a);
    return c.scale = m5({}, i), c;
  }
  get boundingRectangle() {
    const { width: t, height: n, left: r, top: o, right: s, bottom: a } = this;
    return { width: t, height: n, left: r, top: o, right: s, bottom: a };
  }
  get center() {
    const { left: t, top: n, right: r, bottom: o } = this;
    return new ln((t + r) / 2, (n + o) / 2);
  }
  get area() {
    const { width: t, height: n } = this;
    return t * n;
  }
  equals(t) {
    if (!(t instanceof Hr))
      return !1;
    const { left: n, top: r, width: o, height: s } = this;
    return n === t.left && r === t.top && o === t.width && s === t.height;
  }
  containsPoint(t) {
    const { top: n, left: r, bottom: o, right: s } = this;
    return n <= t.y && t.y <= o && r <= t.x && t.x <= s;
  }
  intersectionArea(t) {
    return t instanceof Hr ? S5(this, t) : 0;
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
    return new Hr(n, t, r, o);
  }
  static delta(t, n, r = { x: "center", y: "center" }) {
    const o = (s, a) => {
      const i = r[a], c = a === "x" ? s.left : s.top, l = a === "x" ? s.width : s.height;
      return i == "start" ? c : i == "end" ? c + l : c + l / 2;
    };
    return ln.delta(
      { x: o(t, "x"), y: o(t, "y") },
      { x: o(n, "x"), y: o(n, "y") }
    );
  }
  static intersectionRatio(t, n) {
    return Hr.from(t).intersectionRatio(Hr.from(n));
  }
};
function S5(e, t) {
  const n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), o = Math.min(t.left + t.width, e.left + e.width), s = Math.min(t.top + t.height, e.top + e.height), a = o - r, i = s - n;
  return r < o && n < s ? a * i : 0;
}
var vx, gx, au, zi, Ua, ml = class extends (au = vo, gx = [tt], vx = [tt], au) {
  constructor(t) {
    const n = ln.from(t);
    super(n, (r, o) => ln.equals(r, o)), y5(Ua, 5, this), w5(this, zi, 0), this.velocity = { x: 0, y: 0 };
  }
  get delta() {
    return ln.delta(this.current, this.initial);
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
    const { current: n } = this, r = ln.from(t), o = {
      x: r.x - n.x,
      y: r.y - n.y
    }, s = Date.now(), a = s - x5(this, zi), i = (c) => Math.round(c / a * 100);
    Ze(() => {
      C5(this, zi, s), this.velocity = {
        x: i(o.x),
        y: i(o.y)
      }, super.current = r;
    });
  }
  reset(t = this.defaultValue) {
    super.reset(ln.from(t)), this.velocity = { x: 0, y: 0 };
  }
};
Ua = v5(au);
zi = /* @__PURE__ */ new WeakMap();
px(Ua, 2, "delta", gx, ml);
px(Ua, 2, "direction", vx, ml);
b5(Ua, ml);
function iu({ x: e, y: t }, n) {
  const r = Math.abs(e), o = Math.abs(t);
  return typeof n == "number" ? Math.sqrt(jm(r, 2) + jm(o, 2)) > n : "x" in n && "y" in n ? r > n.x && o > n.y : "x" in n ? r > n.x : "y" in n ? o > n.y : !1;
}
var bx = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(bx || {}), yx = Object.values(bx), _5 = Object.create, rh = Object.defineProperty, k5 = Object.defineProperties, P5 = Object.getOwnPropertyDescriptor, E5 = Object.getOwnPropertyDescriptors, fc = Object.getOwnPropertySymbols, xx = Object.prototype.hasOwnProperty, wx = Object.prototype.propertyIsEnumerable, Cx = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), xs = (e) => {
  throw TypeError(e);
}, cu = (e, t, n) => t in e ? rh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, oh = (e, t) => {
  for (var n in t || (t = {}))
    xx.call(t, n) && cu(e, n, t[n]);
  if (fc)
    for (var n of fc(t))
      wx.call(t, n) && cu(e, n, t[n]);
  return e;
}, sh = (e, t) => k5(e, E5(t)), $m = (e, t) => rh(e, "name", { value: t, configurable: !0 }), Sx = (e, t) => {
  var n = {};
  for (var r in e)
    xx.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && fc)
    for (var r of fc(e))
      t.indexOf(r) < 0 && wx.call(e, r) && (n[r] = e[r]);
  return n;
}, ws = (e) => {
  var t;
  return [, , , _5((t = e == null ? void 0 : e[Cx("metadata")]) != null ? t : null)];
}, _x = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Vs = (e) => e !== void 0 && typeof e != "function" ? xs("Function expected") : e, M5 = (e, t, n, r, o) => ({ kind: _x[e], name: t, metadata: r, addInitializer: (s) => n._ ? xs("Already initialized") : o.push(Vs(s || null)) }), go = (e, t) => cu(t, Cx("metadata"), e[3]), ke = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], a = s && s.length; o < a; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, Ae = (e, t, n, r, o, s) => {
  var a, i, c, l, u, d = t & 7, h = !!(t & 8), p = !!(t & 16), b = d > 3 ? e.length + 1 : d ? h ? 1 : 2 : 0, x = _x[d + 5], y = d > 3 && (e[b - 1] = []), w = e[b] || (e[b] = []), g = d && (!p && !h && (o = o.prototype), d < 5 && (d > 3 || !p) && P5(d < 4 ? o : { get [n]() {
    return et(this, s);
  }, set [n](C) {
    return Xt(this, s, C);
  } }, n));
  d ? p && d < 4 && $m(s, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : $m(o, n);
  for (var v = r.length - 1; v >= 0; v--)
    l = M5(d, n, c = {}, e[3], w), d && (l.static = h, l.private = p, u = l.access = { has: p ? (C) => O5(o, C) : (C) => n in C }, d ^ 3 && (u.get = p ? (C) => (d ^ 1 ? et : kx)(C, o, d ^ 4 ? s : g.get) : (C) => C[n]), d > 2 && (u.set = p ? (C, S) => Xt(C, o, S, d ^ 4 ? s : g.set) : (C, S) => C[n] = S)), i = (0, r[v])(d ? d < 4 ? p ? s : g[x] : d > 4 ? void 0 : { get: g.get, set: g.set } : o, l), c._ = 1, d ^ 4 || i === void 0 ? Vs(i) && (d > 4 ? y.unshift(i) : d ? p ? s = i : g[x] = i : o = i) : typeof i != "object" || i === null ? xs("Object expected") : (Vs(a = i.get) && (g.get = a), Vs(a = i.set) && (g.set = a), Vs(a = i.init) && y.unshift(a));
  return d || go(e, o), g && rh(o, n, g), p ? d ^ 4 ? s : g : o;
}, ah = (e, t, n) => t.has(e) || xs("Cannot " + n), O5 = (e, t) => Object(t) !== t ? xs('Cannot use the "in" operator on this value') : e.has(t), et = (e, t, n) => (ah(e, t, "read from private field"), n ? n.call(e) : t.get(e)), je = (e, t, n) => t.has(e) ? xs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Xt = (e, t, n, r) => (ah(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), kx = (e, t, n) => (ah(e, t, "access private method"), n);
function Px(e, t) {
  return {
    plugin: e,
    options: t
  };
}
function Ka(e) {
  return (t) => Px(e, t);
}
function xa(e) {
  return typeof e == "function" ? {
    plugin: e,
    options: void 0
  } : e;
}
var Ex, wa, ih, Bi;
Ex = [Ne];
var It = class {
  /**
   * Creates a new plugin instance.
   *
   * @param manager - The drag and drop manager that owns this plugin
   * @param options - Optional configuration for the plugin
   */
  constructor(e, t) {
    this.manager = e, this.options = t, je(this, ih, ke(wa, 8, this, !1)), ke(wa, 11, this), je(this, Bi, /* @__PURE__ */ new Set());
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
    const t = fn(e.bind(this));
    return et(this, Bi).add(t), t;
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
    et(this, Bi).forEach((e) => e());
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
    return Px(this, e);
  }
};
wa = ws(null);
ih = /* @__PURE__ */ new WeakMap();
Bi = /* @__PURE__ */ new WeakMap();
Ae(wa, 4, "disabled", Ex, It, ih);
go(wa, It);
var qa = class extends It {
}, Hi, sd = class {
  /**
   * Creates a new plugin registry.
   *
   * @param manager - The drag and drop manager that owns this registry
   */
  constructor(e) {
    this.manager = e, this.instances = /* @__PURE__ */ new Map(), je(this, Hi, []);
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
    const t = e.map(xa).reduce((r, o) => {
      const s = r.find(({ plugin: a }) => a === o.plugin);
      return s ? (s.options = o.options, r) : [...r, o];
    }, []), n = t.map(({ plugin: r }) => r);
    for (const r of et(this, Hi))
      if (!n.includes(r)) {
        if (r.prototype instanceof qa)
          continue;
        this.unregister(r);
      }
    for (const { plugin: r, options: o } of t)
      this.register(r, o);
    Xt(this, Hi, n);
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
Hi = /* @__PURE__ */ new WeakMap();
function R5(e, t) {
  return e.priority === t.priority ? e.type === t.type ? t.value - e.value : t.type - e.type : t.priority - e.priority;
}
var Si = [], $o, Wo, D5 = class extends It {
  /**
   * Creates a new CollisionObserver instance.
   *
   * @param manager - The drag drop manager instance
   */
  constructor(e) {
    super(e), je(this, $o), je(this, Wo), this.computeCollisions = this.computeCollisions.bind(this), Xt(this, Wo, vs(Si)), this.destroy = Ya(
      () => {
        const t = this.computeCollisions(), n = De(
          () => this.manager.dragOperation.position.current
        );
        if (t !== Si) {
          const r = et(this, $o);
          if (Xt(this, $o, n), r && n.x == r.x && n.y == r.y)
            return;
        } else
          Xt(this, $o, void 0);
        et(this, Wo).value = t;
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
      e ? et(this, Wo).value = this.computeCollisions() : Xt(this, $o, void 0);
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
    const { registry: n, dragOperation: r } = this.manager, { source: o, shape: s, status: a } = r;
    if (!a.initialized || !s)
      return Si;
    const i = [], c = [];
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
      d && (l.collisionPriority != null && (d.priority = l.collisionPriority), i.push(d));
    }
    return c.length === 0 ? Si : (i.sort(R5), i);
  }
  /**
   * Gets the current collisions signal value.
   */
  get collisions() {
    return et(this, Wo).value;
  }
};
$o = /* @__PURE__ */ new WeakMap();
Wo = /* @__PURE__ */ new WeakMap();
var Mx, Ox, Rx, ch, Dx, bn, lh, Ho, dh, uh;
Rx = [Ne], Ox = [Ne], Mx = [Ne];
var ir = class Gr {
  /**
   * Creates a new instance of the `Entity` class.
   *
   * @param input - An object containing the initial properties of the entity.
   * @param manager - The manager that controls the drag and drop operations.
   */
  constructor(t, n) {
    je(this, lh, ke(bn, 8, this)), ke(bn, 11, this), je(this, Ho), je(this, dh, ke(bn, 12, this)), ke(bn, 15, this), je(this, uh, ke(bn, 16, this)), ke(bn, 19, this);
    const { effects: r, id: o, data: s = {}, disabled: a = !1, register: i = !0 } = t;
    let c = o;
    Xt(this, Ho, vs(o)), this.manager = n, this.data = s, this.disabled = a, this.effects = () => {
      var l;
      return [
        () => {
          const { id: u, manager: d } = this;
          if (u !== c)
            return c = u, d == null || d.registry.register(this), () => d == null ? void 0 : d.registry.unregister(this);
        },
        ...(l = r == null ? void 0 : r()) != null ? l : []
      ];
    }, this.register = this.register.bind(this), this.unregister = this.unregister.bind(this), this.destroy = this.destroy.bind(this), n && i && queueMicrotask(this.register);
  }
  get id() {
    var t, n;
    const r = et(this, Ho).value;
    return (n = (t = Gr.pendingIdChanges) == null ? void 0 : t.get(this)) != null ? n : r;
  }
  set id(t) {
    var n, r;
    const o = (r = (n = Gr.pendingIdChanges) == null ? void 0 : n.get(this)) != null ? r : et(this, Ho).peek();
    t !== o && (Gr.pendingIdChanges || (Gr.pendingIdChanges = /* @__PURE__ */ new Map(), queueMicrotask(() => {
      var s;
      return kx(s = Gr, ch, Dx).call(s);
    })), Gr.pendingIdChanges.set(this, t));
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
bn = ws(null);
ch = /* @__PURE__ */ new WeakSet();
Dx = function() {
  const e = ir.pendingIdChanges;
  ir.pendingIdChanges = null, e && Ze(() => {
    for (const [t, n] of e)
      et(t, Ho).value = n;
  });
};
lh = /* @__PURE__ */ new WeakMap();
Ho = /* @__PURE__ */ new WeakMap();
dh = /* @__PURE__ */ new WeakMap();
uh = /* @__PURE__ */ new WeakMap();
Ae(bn, 4, "manager", Rx, ir, lh);
Ae(bn, 4, "data", Ox, ir, dh);
Ae(bn, 4, "disabled", Mx, ir, uh);
je(ir, ch);
go(bn, ir);
ir.pendingIdChanges = null;
var vl = ir, Wm = class {
  constructor() {
    this.map = vs(/* @__PURE__ */ new Map()), this.cleanupFunctions = /* @__PURE__ */ new WeakMap(), this.register = (e, t) => {
      const n = this.map.peek(), r = n.get(e), o = () => this.unregister(e, t);
      if (r === t) return o;
      if (r && r.id === e) {
        const i = this.cleanupFunctions.get(r);
        i == null || i(), this.cleanupFunctions.delete(r);
      }
      const s = new Map(n);
      for (const [i, c] of n)
        if (c === t && i !== e) {
          s.delete(i);
          break;
        }
      s.set(e, t), this.map.value = s;
      const a = Ya(...t.effects());
      return this.cleanupFunctions.set(t, a), o;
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
}, Nx, Ax, Ix, Tx, jx, $x, lu, Wt, fh, hh, ph, Fn = class extends (lu = vl, $x = [Ne], jx = [Ne], Tx = [Ne], Ix = [tt], Ax = [tt], Nx = [tt], lu) {
  constructor(t, n) {
    var r = t, { modifiers: o, type: s, sensors: a, plugins: i, effects: c } = r, l = Sx(r, ["modifiers", "type", "sensors", "plugins", "effects"]);
    super(
      sh(oh({}, l), {
        effects: () => {
          var u;
          return [
            ...(u = c == null ? void 0 : c()) != null ? u : [],
            () => {
              const { manager: d, plugins: h } = this;
              if (!(!d || !h))
                for (const p of h) {
                  const { plugin: b } = xa(p);
                  d.registry.plugins.register(b);
                }
            }
          ];
        }
      }),
      n
    ), ke(Wt, 5, this), je(this, fh, ke(Wt, 8, this)), ke(Wt, 11, this), je(this, hh, ke(Wt, 12, this)), ke(Wt, 15, this), je(this, ph, ke(Wt, 16, this, this.isDragSource ? "dragging" : "idle")), ke(Wt, 19, this), this.type = s, this.sensors = a, this.modifiers = o, this.alignment = l.alignment, this.plugins = i;
  }
  /**
   * Look up per-entity options for a given plugin constructor.
   */
  pluginConfig(t) {
    if (this.plugins)
      for (const n of this.plugins) {
        const r = xa(n);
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
Wt = ws(lu);
fh = /* @__PURE__ */ new WeakMap();
hh = /* @__PURE__ */ new WeakMap();
ph = /* @__PURE__ */ new WeakMap();
Ae(Wt, 4, "type", $x, Fn, fh);
Ae(Wt, 4, "modifiers", jx, Fn, hh);
Ae(Wt, 4, "status", Tx, Fn, ph);
Ae(Wt, 2, "isDropping", Ix, Fn);
Ae(Wt, 2, "isDragging", Ax, Fn);
Ae(Wt, 2, "isDragSource", Nx, Fn);
go(Wt, Fn);
var Wx, Fx, Lx, Vx, zx, Bx, du, dt, mh, vh, gh, bh, yh, Ln = class extends (du = vl, Bx = [Ne], zx = [Ne], Vx = [Ne], Lx = [Ne], Fx = [Ne], Wx = [tt], du) {
  constructor(t, n) {
    var r = t, { accept: o, collisionDetector: s, collisionPriority: a, type: i } = r, c = Sx(r, ["accept", "collisionDetector", "collisionPriority", "type"]);
    super(c, n), ke(dt, 5, this), je(this, mh, ke(dt, 8, this)), ke(dt, 11, this), je(this, vh, ke(dt, 12, this)), ke(dt, 15, this), je(this, gh, ke(dt, 16, this)), ke(dt, 19, this), je(this, bh, ke(dt, 20, this)), ke(dt, 23, this), je(this, yh, ke(dt, 24, this)), ke(dt, 27, this), this.accept = o, this.collisionDetector = s, this.collisionPriority = a, this.type = i;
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
dt = ws(du);
mh = /* @__PURE__ */ new WeakMap();
vh = /* @__PURE__ */ new WeakMap();
gh = /* @__PURE__ */ new WeakMap();
bh = /* @__PURE__ */ new WeakMap();
yh = /* @__PURE__ */ new WeakMap();
Ae(dt, 4, "accept", Bx, Ln, mh);
Ae(dt, 4, "type", zx, Ln, vh);
Ae(dt, 4, "collisionDetector", Vx, Ln, gh);
Ae(dt, 4, "collisionPriority", Lx, Ln, bh);
Ae(dt, 4, "shape", Fx, Ln, yh);
Ae(dt, 2, "isDropTarget", Wx, Ln);
go(dt, Ln);
var N5 = class {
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
}, A5 = class extends N5 {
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
function Gi(e, t = !0) {
  let n = !1;
  return sh(oh({}, e), {
    cancelable: t,
    get defaultPrevented() {
      return n;
    },
    preventDefault() {
      t && (n = !0);
    }
  });
}
var I5 = class extends qa {
  constructor(e) {
    super(e);
    const t = (r, o) => r.map(({ id: s }) => s).join("") === o.map(({ id: s }) => s).join("");
    let n = [];
    this.destroy = Ya(
      () => {
        const { dragOperation: r, collisionObserver: o } = e;
        r.status.initializing && (n = [], o.enable());
      },
      () => {
        const { collisionObserver: r, monitor: o } = e, { collisions: s } = r;
        if (r.isDisabled() || vl.pendingIdChanges)
          return;
        const a = Gi({
          collisions: s
        });
        if (o.dispatch("collision", a), a.defaultPrevented || t(s, n))
          return;
        n = s;
        const [i] = s;
        De(() => {
          var c;
          (i == null ? void 0 : i.id) !== ((c = e.dragOperation.target) == null ? void 0 : c.id) && (r.disable(), e.actions.setDropTarget(i == null ? void 0 : i.id).then(() => {
            r.enable();
          }));
        });
      }
    );
  }
}, gl = /* @__PURE__ */ ((e) => (e[e.Lowest = 0] = "Lowest", e[e.Low = 1] = "Low", e[e.Normal = 2] = "Normal", e[e.High = 3] = "High", e[e.Highest = 4] = "Highest", e))(gl || {}), bl = /* @__PURE__ */ ((e) => (e[e.Collision = 0] = "Collision", e[e.ShapeIntersection = 1] = "ShapeIntersection", e[e.PointerIntersection = 2] = "PointerIntersection", e))(bl || {}), Hx, Gx, Yx, Ux, Kx, qx, Xx, un, xh;
Xx = [Ne], qx = [tt], Kx = [tt], Ux = [tt], Yx = [tt], Gx = [tt], Hx = [tt];
var ur = class {
  constructor() {
    ke(un, 5, this), je(this, xh, ke(
      un,
      8,
      this,
      "idle"
      /* Idle */
    )), ke(un, 11, this);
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
un = ws(null);
xh = /* @__PURE__ */ new WeakMap();
Ae(un, 4, "value", Xx, ur, xh);
Ae(un, 2, "current", qx, ur);
Ae(un, 2, "idle", Kx, ur);
Ae(un, 2, "initializing", Ux, ur);
Ae(un, 2, "initialized", Yx, ur);
Ae(un, 2, "dragging", Gx, ur);
Ae(un, 2, "dropped", Hx, ur);
go(un, ur);
var T5 = class {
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
      const r = Gi({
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
      Ze(() => {
        t.status.set(
          "initialization-pending"
          /* InitializationPending */
        ), t.shape = null, t.canceled = !1, t.activatorEvent = o ?? null, t.position.reset(s);
      });
      const a = Gi({
        operation: t.snapshot()
      });
      return this.manager.monitor.dispatch("beforedragstart", a), a.defaultPrevented ? (t.reset(), r.abort(), r) : (t.status.set(
        "initializing"
        /* Initializing */
      ), t.controller = r, this.manager.renderer.rendering.then(() => {
        if (r.signal.aborted) return;
        const { status: i } = t;
        i.current === "initializing" && Ze(() => {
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
      const a = Gi(
        {
          nativeEvent: e.event,
          operation: r.snapshot(),
          by: e.by,
          to: e.to
        },
        (t = e.cancelable) != null ? t : !0
      );
      ((n = e.propagate) == null || n) && this.manager.monitor.dispatch("dragmove", a), queueMicrotask(() => {
        var i, c, l, u, d;
        if (a.defaultPrevented)
          return;
        const h = (d = e.to) != null ? d : {
          x: r.position.current.x + ((c = (i = e.by) == null ? void 0 : i.x) != null ? c : 0),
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
      const a = () => {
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
      const i = () => {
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
            const { source: u } = r, d = fn(() => {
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
        suspend: a
      }), s ? s.then(i).catch(() => r.reset()) : i();
    });
  }
}, es = class extends It {
  /**
   * Creates a new sensor instance.
   *
   * @param manager - The drag drop manager instance
   * @param options - Optional sensor configuration
   */
  constructor(e, t) {
    super(e, t), this.manager = e, this.options = t;
  }
}, j5 = class extends AbortController {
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
}, Yi, Zx = class {
  constructor(e) {
    this.options = e, je(this, Yi);
  }
  set controller(e) {
    Xt(this, Yi, e), e.signal.addEventListener("abort", () => this.abort());
  }
  /**
   * Called when the activation is triggered.
   */
  activate(e) {
    var t;
    (t = et(this, Yi)) == null || t.activate(e);
  }
};
Yi = /* @__PURE__ */ new WeakMap();
var Fm = class extends It {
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
}, $5 = class {
  /**
   * Creates a new registry instance.
   *
   * @param manager - The drag and drop manager that owns this registry
   */
  constructor(e) {
    this.draggables = new Wm(), this.droppables = new Wm(), this.plugins = new sd(e), this.sensors = new sd(e), this.modifiers = new sd(e);
  }
  register(e, t) {
    if (e instanceof Fn)
      return this.draggables.register(e.id, e);
    if (e instanceof Ln)
      return this.droppables.register(e.id, e);
    if (e.prototype instanceof Fm)
      return this.modifiers.register(e, t);
    if (e.prototype instanceof es)
      return this.sensors.register(e, t);
    if (e.prototype instanceof It)
      return this.plugins.register(e, t);
    throw new Error("Invalid instance type");
  }
  unregister(e) {
    if (e instanceof vl)
      return e instanceof Fn ? this.draggables.unregister(e.id, e) : e instanceof Ln ? this.droppables.unregister(e.id, e) : () => {
      };
    if (e.prototype instanceof Fm)
      return this.modifiers.unregister(e);
    if (e.prototype instanceof es)
      return this.sensors.unregister(e);
    if (e.prototype instanceof It)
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
}, Qx, Jx, ew, tw, nw, rw, ow, sw, aw, zs, Ui, Fo, Xe, wh, Ch, Sh, _h, kh, Bs;
aw = [tt], sw = [Ne], ow = [Ne], rw = [Ne], nw = [Ne], tw = [Ne], ew = [tt], Jx = [tt], Qx = [tt];
var Sn = class {
  /**
   * Creates a new drag operation instance.
   *
   * @param manager - The drag and drop manager that owns this operation
   */
  constructor(e) {
    ke(Xe, 5, this), je(this, zs), je(this, Ui), je(this, Fo, new vo(
      void 0,
      (t, n) => t && n ? t.equals(n) : t === n
    )), this.status = new ur(), je(this, wh, ke(Xe, 8, this, !1)), ke(Xe, 11, this), je(this, Ch, ke(Xe, 12, this, null)), ke(Xe, 15, this), je(this, Sh, ke(Xe, 16, this, null)), ke(Xe, 19, this), je(this, _h, ke(Xe, 20, this, null)), ke(Xe, 23, this), je(this, kh, ke(Xe, 24, this, [])), ke(Xe, 27, this), this.position = new ml({ x: 0, y: 0 }), je(this, Bs, { x: 0, y: 0 }), Xt(this, zs, e);
  }
  get shape() {
    const { current: e, initial: t, previous: n } = et(this, Fo);
    return !e || !t ? null : { current: e, initial: t, previous: n };
  }
  /**
   * Sets the shape of the dragged entity.
   *
   * @param value - The new shape or null to reset
   */
  set shape(e) {
    e ? et(this, Fo).current = e : et(this, Fo).reset();
  }
  get source() {
    var e;
    const t = this.sourceIdentifier;
    if (t == null) return null;
    const n = et(this, zs).registry.draggables.get(t);
    return n && Xt(this, Ui, n), (e = n ?? et(this, Ui)) != null ? e : null;
  }
  get target() {
    var e;
    const t = this.targetIdentifier;
    return t != null && (e = et(this, zs).registry.droppables.get(t)) != null ? e : null;
  }
  get transform() {
    const { x: e, y: t } = this.position.delta;
    let n = { x: e, y: t };
    for (const r of this.modifiers)
      n = r.apply(sh(oh({}, this.snapshot()), {
        transform: n
      }));
    return Xt(this, Bs, n), n;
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
      transform: et(this, Bs),
      shape: this.shape ? od(this.shape) : null,
      position: od(this.position),
      status: od(this.status),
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
    Ze(() => {
      this.status.set(
        "idle"
        /* Idle */
      ), this.sourceIdentifier = null, this.targetIdentifier = null, et(this, Fo).reset(), this.position.reset({ x: 0, y: 0 }), Xt(this, Bs, { x: 0, y: 0 }), this.modifiers = [];
    });
  }
};
Xe = ws(null);
zs = /* @__PURE__ */ new WeakMap();
Ui = /* @__PURE__ */ new WeakMap();
Fo = /* @__PURE__ */ new WeakMap();
wh = /* @__PURE__ */ new WeakMap();
Ch = /* @__PURE__ */ new WeakMap();
Sh = /* @__PURE__ */ new WeakMap();
_h = /* @__PURE__ */ new WeakMap();
kh = /* @__PURE__ */ new WeakMap();
Bs = /* @__PURE__ */ new WeakMap();
Ae(Xe, 2, "shape", aw, Sn);
Ae(Xe, 4, "canceled", sw, Sn, wh);
Ae(Xe, 4, "activatorEvent", ow, Sn, Ch);
Ae(Xe, 4, "sourceIdentifier", rw, Sn, Sh);
Ae(Xe, 4, "targetIdentifier", nw, Sn, _h);
Ae(Xe, 4, "modifiers", tw, Sn, kh);
Ae(Xe, 2, "source", ew, Sn);
Ae(Xe, 2, "target", Jx, Sn);
Ae(Xe, 2, "transform", Qx, Sn);
go(Xe, Sn);
var W5 = {
  get rendering() {
    return Promise.resolve();
  }
};
function wn(e, t) {
  return typeof e == "function" ? e(t) : e ?? t;
}
var F5 = class {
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
    const r = t ?? {}, o = wn(r.plugins, []), s = wn(r.sensors, []), a = wn(r.modifiers, []), i = (n = r.renderer) != null ? n : W5, c = new A5(this), l = new $5(this);
    this.registry = l, this.monitor = c, this.renderer = i, this.actions = new T5(this), this.dragOperation = new Sn(this), this.collisionObserver = new D5(this), this.plugins = [I5, ...o], this.modifiers = a, this.sensors = s;
    const { destroy: u } = this, d = Ya(() => {
      var h, p, b;
      const x = De(() => this.dragOperation.modifiers), y = this.modifiers;
      for (const w of x)
        y.includes(w) || w.destroy();
      this.dragOperation.modifiers = (b = (p = (h = this.dragOperation.source) == null ? void 0 : h.modifiers) == null ? void 0 : p.map((w) => {
        const { plugin: g, options: v } = xa(w);
        return new g(this, v);
      })) != null ? b : y;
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
}, iw = (e) => {
  throw TypeError(e);
}, Ph = (e, t, n) => t.has(e) || iw("Cannot " + n), _e = (e, t, n) => (Ph(e, t, "read from private field"), t.get(e)), Bt = (e, t, n) => t.has(e) ? iw("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Kt = (e, t, n, r) => (Ph(e, t, "write to private field"), t.set(e, n), n), cw = (e, t, n) => (Ph(e, t, "access private method"), n);
function yl(e) {
  return e ? e instanceof KeyframeEffect ? !0 : "getKeyframes" in e && typeof e.getKeyframes == "function" : !1;
}
function lw(e, t) {
  const n = e.getAnimations();
  let r = null;
  for (const o of n) {
    if (o.playState !== "running") continue;
    const { effect: s } = o, i = (yl(s) ? s.getKeyframes() : []).filter(t);
    i.length > 0 && (r = [i[i.length - 1], o]);
  }
  return r;
}
function xl(e) {
  const { width: t, height: n, top: r, left: o, bottom: s, right: a } = e.getBoundingClientRect();
  return { width: t, height: n, top: r, left: o, bottom: s, right: a };
}
function Eh(e) {
  const t = Object.prototype.toString.call(e);
  return t === "[object Window]" || // In Electron context the Window object serializes to [object global]
  t === "[object global]";
}
function Xa(e) {
  return "nodeType" in e;
}
function tn(e) {
  var t, n, r;
  return e ? Eh(e) ? e : Xa(e) ? "defaultView" in e ? (t = e.defaultView) != null ? t : window : (r = (n = e.ownerDocument) == null ? void 0 : n.defaultView) != null ? r : window : window : window;
}
function Mh(e) {
  const { Document: t } = tn(e);
  return e instanceof t || "nodeType" in e && e.nodeType === Node.DOCUMENT_NODE;
}
function Rr(e) {
  return !e || Eh(e) ? !1 : e instanceof tn(e).HTMLElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("html");
}
function dw(e) {
  return e instanceof tn(e).SVGElement || "namespaceURI" in e && typeof e.namespaceURI == "string" && e.namespaceURI.endsWith("svg");
}
function Cs(e) {
  return e ? Eh(e) ? e.document : Xa(e) ? Mh(e) ? e : Rr(e) || dw(e) ? e.ownerDocument : document : document : document;
}
function L5(e) {
  var t, n, r, o;
  const { documentElement: s } = Cs(e), a = tn(e).visualViewport, i = (t = a == null ? void 0 : a.width) != null ? t : s.clientWidth, c = (n = a == null ? void 0 : a.height) != null ? n : s.clientHeight, l = (r = a == null ? void 0 : a.offsetTop) != null ? r : 0, u = (o = a == null ? void 0 : a.offsetLeft) != null ? o : 0;
  return {
    top: l,
    left: u,
    right: u + i,
    bottom: l + c,
    width: i,
    height: c
  };
}
function V5(e, t) {
  if (z5(e) && e.open === !1)
    return !1;
  const { overflow: n, overflowX: r, overflowY: o } = getComputedStyle(e);
  return n === "visible" && r === "visible" && o === "visible";
}
function z5(e) {
  return e.tagName === "DETAILS";
}
function Ca(e, t = e.getBoundingClientRect(), n = 0) {
  var r, o, s, a, i;
  let c = t;
  const { ownerDocument: l } = e, u = (r = l.defaultView) != null ? r : window;
  let d = e.parentElement;
  for (; d && d !== l.documentElement; ) {
    if (!V5(d)) {
      const v = d.getBoundingClientRect(), C = n * (v.bottom - v.top), S = n * (v.right - v.left), _ = n * (v.bottom - v.top), P = n * (v.right - v.left);
      c = {
        top: Math.max(c.top, v.top - C),
        right: Math.min(c.right, v.right + S),
        bottom: Math.min(c.bottom, v.bottom + _),
        left: Math.max(c.left, v.left - P),
        width: 0,
        // Will be calculated next
        height: 0
        // Will be calculated next
      }, c.width = c.right - c.left, c.height = c.bottom - c.top;
    }
    d = d.parentElement;
  }
  const h = u.visualViewport, p = (o = h == null ? void 0 : h.offsetTop) != null ? o : 0, b = (s = h == null ? void 0 : h.offsetLeft) != null ? s : 0, x = (a = h == null ? void 0 : h.width) != null ? a : u.innerWidth, y = (i = h == null ? void 0 : h.height) != null ? i : u.innerHeight, w = n * y, g = n * x;
  return c = {
    top: Math.max(c.top, p - w),
    right: Math.min(
      c.right,
      b + x + g
    ),
    bottom: Math.min(
      c.bottom,
      p + y + w
    ),
    left: Math.max(c.left, b - g),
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
var uw = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function uu(e = document, t = /* @__PURE__ */ new Set()) {
  if (t.has(e)) return [];
  t.add(e);
  const n = [e];
  for (const r of Array.from(
    e.querySelectorAll("iframe, frame")
  ))
    try {
      const o = r.contentDocument;
      o && !t.has(o) && n.push(...uu(o, t));
    } catch {
    }
  try {
    const r = e.defaultView;
    if (r && r !== window.top) {
      const o = r.parent;
      o && o.document && o.document !== e && n.push(...uu(o.document, t));
    }
  } catch {
  }
  return n;
}
function Oh() {
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function fw() {
  var e, t;
  const n = Oh() ? window.visualViewport : null;
  return {
    x: (e = n == null ? void 0 : n.offsetLeft) != null ? e : 0,
    y: (t = n == null ? void 0 : n.offsetTop) != null ? t : 0
  };
}
function Rh(e) {
  return !e || !Xa(e) ? !1 : e instanceof tn(e).ShadowRoot;
}
function hc(e) {
  if (e && Xa(e)) {
    let t = e.getRootNode();
    if (Rh(t))
      return t;
    if (t instanceof Document)
      return t;
  }
  return Cs(e);
}
function Dh(e) {
  return e.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function B5(e) {
  const t = "input, textarea, select, canvas, [contenteditable]", n = e.cloneNode(!0), r = Array.from(e.querySelectorAll(t));
  return Array.from(n.querySelectorAll(t)).forEach((s, a) => {
    const i = r[a];
    if (Lm(s) && Lm(i) && (s.type !== "file" && (s.value = i.value), s.type === "radio" && s.name && (s.name = `Cloned__${s.name}`)), Vm(s) && Vm(i) && i.width > 0 && i.height > 0) {
      const c = s.getContext("2d");
      c == null || c.drawImage(i, 0, 0);
    }
  }), n;
}
function Lm(e) {
  return "value" in e;
}
function Vm(e) {
  return e.tagName === "CANVAS";
}
function hw(e, { x: t, y: n }) {
  const r = e.elementFromPoint(t, n);
  if (H5(r)) {
    const { contentDocument: o } = r;
    if (o) {
      const { left: s, top: a } = r.getBoundingClientRect();
      return hw(o, {
        x: t - s,
        y: n - a
      });
    }
  }
  return r;
}
function H5(e) {
  return (e == null ? void 0 : e.tagName) === "IFRAME";
}
var fu = /* @__PURE__ */ new WeakMap();
function G5(e) {
  return e.closest(`
    input:not([disabled]),
    select:not([disabled]),
    textarea:not([disabled]),
    button:not([disabled]),
    a[href],
    [contenteditable]:not([contenteditable="false"])
  `);
}
var pw = class {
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
    for (const a of n)
      for (const i of r) {
        const { type: c, listener: l, options: u } = i, d = [a, i];
        a.addEventListener(c, l, u), this.entries.add(d), o.push(d);
      }
    const s = this.entries;
    return function() {
      for (const i of o) {
        const [c, { type: l, listener: u, options: d }] = i;
        c.removeEventListener(l, u, d), s.delete(i);
      }
    };
  }
};
function ns(e) {
  const t = e == null ? void 0 : e.ownerDocument.defaultView;
  if (t && t.self !== t.parent)
    return t.frameElement;
}
function Y5(e) {
  const t = /* @__PURE__ */ new Set();
  let n = ns(e);
  for (; n; )
    t.add(n), n = ns(n);
  return t;
}
function U5(e, t) {
  const n = setTimeout(e, t);
  return () => clearTimeout(n);
}
function mw(e, t) {
  const n = () => performance.now();
  let r, o;
  return function(...s) {
    const a = this;
    o ? (r == null || r(), r = U5(
      () => {
        e.apply(a, s), o = n();
      },
      t - (n() - o)
    )) : (e.apply(a, s), o = n());
  };
}
function K5(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.top == t.top && e.left == t.left && e.right == t.right && e.bottom == t.bottom;
}
function q5(e, t = e.getBoundingClientRect()) {
  const { width: n, height: r } = Ca(
    e,
    t
  );
  return n > 0 && r > 0;
}
var X5 = uw ? ResizeObserver : class {
  observe() {
  }
  unobserve() {
  }
  disconnect() {
  }
}, Ki, Z5 = class extends X5 {
  constructor(e) {
    super((t) => {
      if (!_e(this, Ki)) {
        Kt(this, Ki, !0);
        return;
      }
      e(t, this);
    }), Bt(this, Ki, !1);
  }
};
Ki = /* @__PURE__ */ new WeakMap();
var zm = Array.from({ length: 100 }, (e, t) => t / 100), vw = 75, Yr, pc, gr, Ur, Hs, St, oa, Gs, mc, gw, bw, yw = class {
  constructor(e, t, n = {
    debug: !1,
    skipInitial: !1
  }) {
    this.element = e, this.callback = t, Bt(this, mc), this.disconnect = () => {
      var s, a, i;
      Kt(this, oa, !0), (s = _e(this, gr)) == null || s.disconnect(), (a = _e(this, Ur)) == null || a.disconnect(), _e(this, Hs).disconnect(), (i = _e(this, St)) == null || i.remove();
    }, Bt(this, Yr, !0), Bt(this, pc), Bt(this, gr), Bt(this, Ur), Bt(this, Hs), Bt(this, St), Bt(this, oa, !1), Bt(this, Gs, mw(() => {
      var s, a, i;
      const { element: c } = this;
      if ((s = _e(this, Ur)) == null || s.disconnect(), _e(this, oa) || !_e(this, Yr) || !c.isConnected)
        return;
      const l = (a = c.ownerDocument) != null ? a : document, { innerHeight: u, innerWidth: d } = (i = l.defaultView) != null ? i : window, h = c.getBoundingClientRect(), p = Ca(c, h), { top: b, left: x, bottom: y, right: w } = p, g = -Math.floor(b), v = -Math.floor(x), C = -Math.floor(d - w), S = -Math.floor(u - y), _ = `${g}px ${C}px ${S}px ${v}px`;
      this.boundingClientRect = h, Kt(this, Ur, new IntersectionObserver(
        (P) => {
          const [M] = P, { intersectionRect: O } = M;
          (M.intersectionRatio !== 1 ? M.intersectionRatio : Wn.intersectionRatio(
            O,
            Ca(c)
          )) !== 1 && _e(this, Gs).call(this);
        },
        {
          threshold: zm,
          rootMargin: _,
          root: l
        }
      )), _e(this, Ur).observe(c), cw(this, mc, gw).call(this);
    }, vw)), this.boundingClientRect = e.getBoundingClientRect(), Kt(this, Yr, q5(e, this.boundingClientRect));
    let r = !0;
    this.callback = (s) => {
      r && (r = !1, n.skipInitial) || t(s);
    };
    const o = e.ownerDocument;
    n != null && n.debug && (Kt(this, St, document.createElement("div")), _e(this, St).style.background = "rgba(0,0,0,0.15)", _e(this, St).style.position = "fixed", _e(this, St).style.pointerEvents = "none", o.body.appendChild(_e(this, St))), Kt(this, Hs, new IntersectionObserver(
      (s) => {
        var a, i;
        const c = s[s.length - 1], { boundingClientRect: l, isIntersecting: u } = c, { width: d, height: h } = l, p = _e(this, Yr);
        Kt(this, Yr, u), !(!d && !h) && (p && !u ? ((a = _e(this, Ur)) == null || a.disconnect(), this.callback(null), (i = _e(this, gr)) == null || i.disconnect(), Kt(this, gr, void 0), _e(this, St) && (_e(this, St).style.visibility = "hidden")) : _e(this, Gs).call(this), u && !_e(this, gr) && (Kt(this, gr, new Z5(_e(this, Gs))), _e(this, gr).observe(e)));
      },
      {
        threshold: zm,
        root: o
      }
    )), _e(this, Yr) && !n.skipInitial && this.callback(this.boundingClientRect), _e(this, Hs).observe(e);
  }
};
Yr = /* @__PURE__ */ new WeakMap();
pc = /* @__PURE__ */ new WeakMap();
gr = /* @__PURE__ */ new WeakMap();
Ur = /* @__PURE__ */ new WeakMap();
Hs = /* @__PURE__ */ new WeakMap();
St = /* @__PURE__ */ new WeakMap();
oa = /* @__PURE__ */ new WeakMap();
Gs = /* @__PURE__ */ new WeakMap();
mc = /* @__PURE__ */ new WeakSet();
gw = function() {
  _e(this, oa) || (cw(this, mc, bw).call(this), !K5(this.boundingClientRect, _e(this, pc)) && (this.callback(this.boundingClientRect), Kt(this, pc, this.boundingClientRect)));
};
bw = function() {
  if (_e(this, St)) {
    const { top: e, left: t, width: n, height: r } = Ca(
      this.element
    );
    _e(this, St).style.overflow = "hidden", _e(this, St).style.visibility = "visible", _e(this, St).style.top = `${Math.floor(e)}px`, _e(this, St).style.left = `${Math.floor(t)}px`, _e(this, St).style.width = `${Math.floor(n)}px`, _e(this, St).style.height = `${Math.floor(r)}px`;
  }
};
var _i = /* @__PURE__ */ new WeakMap(), ki = /* @__PURE__ */ new WeakMap();
function Q5(e, t) {
  let n = _i.get(e);
  return n || (n = { disconnect: new yw(
    e,
    (o) => {
      const s = _i.get(e);
      s && s.callbacks.forEach((a) => a(o));
    },
    { skipInitial: !0 }
  ).disconnect, callbacks: /* @__PURE__ */ new Set() }), n.callbacks.add(t), _i.set(e, n), () => {
    n.callbacks.delete(t), n.callbacks.size === 0 && (_i.delete(e), n.disconnect());
  };
}
function J5(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const r of e) {
    const o = Q5(r, t);
    n.add(o);
  }
  return () => n.forEach((r) => r());
}
function eT(e, t) {
  var n;
  const r = e.ownerDocument;
  if (!ki.has(r)) {
    const a = new AbortController(), i = /* @__PURE__ */ new Set();
    document.addEventListener(
      "scroll",
      (c) => i.forEach((l) => l(c)),
      {
        capture: !0,
        passive: !0,
        signal: a.signal
      }
    ), ki.set(r, { disconnect: () => a.abort(), listeners: i });
  }
  const { listeners: o, disconnect: s } = (n = ki.get(r)) != null ? n : {};
  return !o || !s ? () => {
  } : (o.add(t), () => {
    o.delete(t), o.size === 0 && (s(), ki.delete(r));
  });
}
var Ys, Us, qi, hu, tT = class {
  constructor(e, t, n) {
    this.callback = t, Bt(this, Ys), Bt(this, Us, !1), Bt(this, qi), Bt(this, hu, mw((a) => {
      if (!_e(this, Us) && a.target && "contains" in a.target && typeof a.target.contains == "function") {
        for (const i of _e(this, qi))
          if (a.target.contains(i)) {
            this.callback(_e(this, Ys).boundingClientRect);
            break;
          }
      }
    }, vw));
    const r = Y5(e), o = J5(r, t), s = eT(e, _e(this, hu));
    Kt(this, qi, r), Kt(this, Ys, new yw(e, t, n)), this.disconnect = () => {
      _e(this, Us) || (Kt(this, Us, !0), o(), s(), _e(this, Ys).disconnect());
    };
  }
};
Ys = /* @__PURE__ */ new WeakMap();
Us = /* @__PURE__ */ new WeakMap();
qi = /* @__PURE__ */ new WeakMap();
hu = /* @__PURE__ */ new WeakMap();
function pu(e) {
  return "showPopover" in e && "hidePopover" in e && typeof e.showPopover == "function" && typeof e.hidePopover == "function";
}
function Xo(e) {
  try {
    pu(e) && e.isConnected && e.hasAttribute("popover") && // This selector can throw an error in browsers that don't support it
    !e.matches(":popover-open") && e.showPopover();
  } catch {
  }
}
function Bm(e) {
  return !uw || !e ? !1 : e === Cs(e).scrollingElement;
}
function xw(e) {
  var t, n;
  const r = tn(e), o = Bm(e) ? L5(e) : xl(e), s = r.visualViewport, a = Bm(e) ? {
    height: (t = s == null ? void 0 : s.height) != null ? t : r.innerHeight,
    width: (n = s == null ? void 0 : s.width) != null ? n : r.innerWidth
  } : {
    height: e.clientHeight,
    width: e.clientWidth
  }, i = {
    current: {
      x: e.scrollLeft,
      y: e.scrollTop
    },
    max: {
      x: e.scrollWidth - a.width,
      y: e.scrollHeight - a.height
    }
  }, c = i.current.y <= 0, l = i.current.x <= 0, u = i.current.y >= i.max.y, d = i.current.x >= i.max.x;
  return {
    rect: o,
    position: i,
    isTop: c,
    isLeft: l,
    isBottom: u,
    isRight: d
  };
}
function nT(e, t) {
  const { isTop: n, isBottom: r, isLeft: o, isRight: s, position: a } = xw(e), { x: i, y: c } = t ?? { x: 0, y: 0 }, l = !n && a.current.y + c > 0, u = !r && a.current.y + c < a.max.y, d = !o && a.current.x + i > 0, h = !s && a.current.x + i < a.max.x;
  return {
    top: l,
    bottom: u,
    left: d,
    right: h,
    x: d || h,
    y: l || u
  };
}
var Nh = class {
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
}, vc = new Nh((e) => {
  typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), rT = new Nh((e) => setTimeout(e, 50)), gc = /* @__PURE__ */ new Map(), oT = gc.clear.bind(gc);
function Gn(e, t = !1) {
  if (!t) return Hm(e);
  let n = gc.get(e);
  return n || (n = Hm(e), gc.set(e, n), rT.schedule(oT), n);
}
function Hm(e) {
  return tn(e).getComputedStyle(e);
}
function sT(e, t = Gn(e, !0)) {
  return t.position === "fixed" || t.position === "sticky";
}
function aT(e, t = Gn(e, !0)) {
  const n = /(auto|scroll|overlay)/;
  return ["overflow", "overflowX", "overflowY"].some((o) => {
    const s = t[o];
    return typeof s == "string" ? n.test(s) : !1;
  });
}
var iT = {
  excludeElement: !0,
  escapeShadowDOM: !0
};
function mu(e, t = iT) {
  const { limit: n, excludeElement: r, escapeShadowDOM: o } = t, s = /* @__PURE__ */ new Set();
  function a(i) {
    if (n != null && s.size >= n || !i)
      return s;
    if (Mh(i) && i.scrollingElement != null && !s.has(i.scrollingElement))
      return s.add(i.scrollingElement), s;
    if (o && Rh(i))
      return a(i.host);
    if (!Rr(i))
      return dw(i) ? a(i.parentElement) : s;
    if (s.has(i))
      return s;
    const c = Gn(i, !0);
    if (r && i === e || aT(i, c) && s.add(i), sT(i, c)) {
      const { scrollingElement: l } = i.ownerDocument;
      return l && s.add(l), s;
    }
    return a(i.parentNode);
  }
  return e ? a(e) : s;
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
    const o = xl(r), { x: s, y: a } = cT(r, o);
    n.x = n.x + o.left, n.y = n.y + o.top, n.scaleX = n.scaleX * s, n.scaleY = n.scaleY * a, r = ns(r);
  }
  return n;
}
function cT(e, t = xl(e)) {
  const n = Math.round(t.width), r = Math.round(t.height);
  if (Rr(e))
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
function lT(e) {
  if (!e || e === "none")
    return null;
  const t = e.split(" "), n = parseFloat(t[0]), r = parseFloat(t[1]);
  return isNaN(n) && isNaN(r) ? null : {
    x: isNaN(n) ? r : n,
    y: isNaN(r) ? n : r
  };
}
function Sa(e) {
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
  var t, n, r, o, s, a, i, c, l;
  const { scale: u, transform: d, translate: h } = e, p = lT(u), b = Sa(h), x = dT(d);
  if (!x && !p && !b)
    return null;
  const y = {
    x: (t = p == null ? void 0 : p.x) != null ? t : 1,
    y: (n = p == null ? void 0 : p.y) != null ? n : 1
  }, w = {
    x: (r = b == null ? void 0 : b.x) != null ? r : 0,
    y: (o = b == null ? void 0 : b.y) != null ? o : 0
  }, g = {
    x: (s = x == null ? void 0 : x.x) != null ? s : 0,
    y: (a = x == null ? void 0 : x.y) != null ? a : 0,
    scaleX: (i = x == null ? void 0 : x.scaleX) != null ? i : 1,
    scaleY: (c = x == null ? void 0 : x.scaleY) != null ? c : 1
  };
  return {
    x: w.x + g.x,
    y: w.y + g.y,
    z: (l = b == null ? void 0 : b.z) != null ? l : 0,
    scaleX: y.x * g.scaleX,
    scaleY: y.y * g.scaleY
  };
}
function dT(e) {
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
var dn = /* @__PURE__ */ ((e) => (e[e.Idle = 0] = "Idle", e[e.Forward = 1] = "Forward", e[e.Reverse = -1] = "Reverse", e))(dn || {}), uT = {
  x: 0.2,
  y: 0.2
}, fT = {
  x: 10,
  y: 10
};
function hT(e, t, n, r = 25, o = uT, s = fT) {
  const { x: a, y: i } = t, { rect: c, isTop: l, isBottom: u, isLeft: d, isRight: h } = xw(e), p = rs(e), b = Gn(e, !0), x = wl(b), y = x !== null ? (x == null ? void 0 : x.scaleX) < 0 : !1, w = x !== null ? (x == null ? void 0 : x.scaleY) < 0 : !1, g = new Wn(
    c.left * p.scaleX + p.x,
    c.top * p.scaleY + p.y,
    c.width * p.scaleX,
    c.height * p.scaleY
  ), v = {
    x: 0,
    y: 0
    /* Idle */
  }, C = {
    x: 0,
    y: 0
  }, S = {
    height: g.height * o.y,
    width: g.width * o.x
  };
  return S.height > 0 && (!l || w && !u) && i <= g.top + S.height && (n == null ? void 0 : n.y) !== 1 && a >= g.left - s.x && a <= g.right + s.x ? (v.y = w ? 1 : -1, C.y = r * Math.abs(
    (g.top + S.height - i) / S.height
  )) : S.height > 0 && (!u || w && !l) && i >= g.bottom - S.height && (n == null ? void 0 : n.y) !== -1 && a >= g.left - s.x && a <= g.right + s.x && (v.y = w ? -1 : 1, C.y = r * Math.abs(
    (g.bottom - S.height - i) / S.height
  )), S.width > 0 && (!h || y && !d) && a >= g.right - S.width && (n == null ? void 0 : n.x) !== -1 && i >= g.top - s.y && i <= g.bottom + s.y ? (v.x = y ? -1 : 1, C.x = r * Math.abs(
    (g.right - S.width - a) / S.width
  )) : S.width > 0 && (!d || y && !h) && a <= g.left + S.width && (n == null ? void 0 : n.x) !== 1 && i >= g.top - s.y && i <= g.bottom + s.y && (v.x = y ? 1 : -1, C.x = r * Math.abs(
    (g.left + S.width - a) / S.width
  )), {
    direction: v,
    speed: C
  };
}
function ww(e, { block: t = "nearest", inline: n = "nearest" } = {}) {
  if (!Rr(e))
    return;
  const r = mu(e), o = [];
  for (const s of r) {
    if (!Rr(s))
      continue;
    const { top: a, left: i } = pT(e, s);
    let c = a, l = i;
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
function Gm(e) {
  let t = 0, n = 0, r = e;
  for (; r; ) {
    t += r.offsetTop, n += r.offsetLeft;
    const o = r.offsetParent;
    if (!Rr(o))
      break;
    t += o.clientTop, n += o.clientLeft, r = o;
  }
  return { top: t, left: n };
}
function pT(e, t) {
  const n = Gm(e), r = Gm(t);
  return {
    top: n.top - r.top - t.clientTop,
    left: n.left - r.left - t.clientLeft
  };
}
function mT(e, t, n) {
  const { scaleX: r, scaleY: o, x: s, y: a } = t, i = e.left + s + (1 - r) * parseFloat(n), c = e.top + a + (1 - o) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width * r : e.width, u = o ? e.height * o : e.height;
  return {
    width: l,
    height: u,
    top: c,
    right: i + l,
    bottom: c + u,
    left: i
  };
}
function vT(e, t, n) {
  const { scaleX: r, scaleY: o, x: s, y: a } = t, i = e.left - s - (1 - r) * parseFloat(n), c = e.top - a - (1 - o) * parseFloat(n.slice(n.indexOf(" ") + 1)), l = r ? e.width / r : e.width, u = o ? e.height / o : e.height;
  return {
    width: l,
    height: u,
    top: c,
    right: i + l,
    bottom: c + u,
    left: i
  };
}
function Cw({ element: e, keyframes: t, options: n }) {
  return e.animate(t, n).finished;
}
function Ym(e, t = Gn(e).translate, n = !0) {
  if (n) {
    const r = lw(
      e,
      (o) => "translate" in o
    );
    if (r) {
      const { translate: o = "" } = r[0];
      if (typeof o == "string") {
        const s = Sa(o);
        if (s)
          return s;
      }
    }
  }
  if (t) {
    const r = Sa(t);
    if (r)
      return r;
  }
  return { x: 0, y: 0, z: 0 };
}
var gT = new Nh((e) => setTimeout(e, 0)), sa = /* @__PURE__ */ new Map(), bT = sa.clear.bind(sa);
function yT(e) {
  const t = e.ownerDocument;
  let n = sa.get(t);
  if (n) return n;
  n = t.getAnimations(), sa.set(t, n), gT.schedule(bT);
  const r = n.filter(
    (o) => yl(o.effect) && o.effect.target === e
  );
  return sa.set(e, r), n;
}
function xT(e, t) {
  const n = yT(e).filter((r) => {
    var o, s;
    if (yl(r.effect)) {
      const { target: a } = r.effect;
      if ((s = a && ((o = t.isValidTarget) == null ? void 0 : o.call(t, a))) != null ? s : !0)
        return r.effect.getKeyframes().some((c) => {
          for (const l of t.properties)
            if (c[l]) return !0;
        });
    }
  }).map((r) => {
    const { effect: o, currentTime: s } = r, a = o == null ? void 0 : o.getComputedTiming().duration;
    if (!(r.pending || r.playState === "finished") && typeof a == "number" && typeof s == "number" && s < a)
      return r.currentTime = a, () => {
        r.currentTime = s;
      };
  });
  if (n.length > 0)
    return () => n.forEach((r) => r == null ? void 0 : r());
}
var Tn = class extends Wn {
  constructor(e, t = {}) {
    var n, r, o, s;
    const {
      frameTransform: a = rs(e),
      ignoreTransforms: i,
      getBoundingClientRect: c = xl
    } = t, l = xT(e, {
      properties: ["transform", "translate", "scale", "width", "height"],
      isValidTarget: (S) => (S !== e || Oh()) && S.contains(e)
    }), u = c(e);
    let { top: d, left: h, width: p, height: b } = u, x;
    const y = Gn(e), w = wl(y), g = {
      x: (n = w == null ? void 0 : w.scaleX) != null ? n : 1,
      y: (r = w == null ? void 0 : w.scaleY) != null ? r : 1
    }, v = wT(e, y);
    l == null || l(), w && (x = vT(
      u,
      w,
      y.transformOrigin
    ), (i || v) && (d = x.top, h = x.left, p = x.width, b = x.height));
    const C = {
      width: (o = x == null ? void 0 : x.width) != null ? o : p,
      height: (s = x == null ? void 0 : x.height) != null ? s : b
    };
    if (v && !i && x) {
      const S = mT(
        x,
        v,
        y.transformOrigin
      );
      d = S.top, h = S.left, p = S.width, b = S.height, g.x = v.scaleX, g.y = v.scaleY;
    }
    a && (i || (h *= a.scaleX, p *= a.scaleX, d *= a.scaleY, b *= a.scaleY), h += a.x, d += a.y), super(h, d, p, b), this.scale = g, this.intrinsicWidth = C.width, this.intrinsicHeight = C.height;
  }
};
function wT(e, t) {
  const n = e.getAnimations();
  if (!n.length) return null;
  let r, o, s, a = !1;
  for (const i of n) {
    if (i.playState !== "running") continue;
    const c = yl(i.effect) ? i.effect.getKeyframes() : [], l = c[c.length - 1];
    if (!l) continue;
    const { transform: u, translate: d, scale: h } = l;
    typeof u == "string" && u && (r = u, a = !0), typeof d == "string" && d && (o = d, a = !0), typeof h == "string" && h && (s = h, a = !0);
  }
  return a ? wl({
    transform: r ?? t.transform,
    translate: o ?? t.translate,
    scale: s ?? t.scale
  }) : null;
}
function aa(e) {
  return "style" in e && typeof e.style == "object" && e.style !== null && "setProperty" in e.style && "removeProperty" in e.style && typeof e.style.setProperty == "function" && typeof e.style.removeProperty == "function";
}
var CT = class {
  constructor(e) {
    this.element = e, this.initial = /* @__PURE__ */ new Map();
  }
  set(e, t = "") {
    const { element: n } = this;
    if (aa(n))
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
    if (aa(n))
      for (const r of e) {
        const o = `${t}${r}`;
        n.style.removeProperty(o);
      }
  }
  reset() {
    const { element: e } = this;
    if (aa(e)) {
      for (const [t, n] of this.initial)
        e.style.setProperty(t, n);
      e.getAttribute("style") === "" && e.removeAttribute("style");
    }
  }
};
function oo(e) {
  return e ? e instanceof tn(e).Element || Xa(e) && e.nodeType === Node.ELEMENT_NODE : !1;
}
function _a(e) {
  if (!e) return !1;
  const { KeyboardEvent: t } = tn(e.target);
  return e instanceof t;
}
function ST(e) {
  if (!e) return !1;
  const { PointerEvent: t } = tn(e.target);
  return e instanceof t;
}
function _T(e) {
  if (!oo(e)) return !1;
  const { tagName: t } = e;
  return t === "INPUT" || t === "TEXTAREA" || kT(e);
}
function kT(e) {
  return e.hasAttribute("contenteditable") && e.getAttribute("contenteditable") !== "false";
}
var ad = {};
function vu(e) {
  const t = ad[e] == null ? 0 : ad[e] + 1;
  return ad[e] = t, `${e}-${t}`;
}
var PT = ({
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
    const o = ln.distance(t.shape.center, n);
    return {
      id: r,
      value: 1 / o,
      type: bl.PointerIntersection,
      priority: gl.High
    };
  }
  return null;
}, ET = ({
  dragOperation: e,
  droppable: t
}) => {
  const { shape: n } = e;
  if (!t.shape || !(n != null && n.current))
    return null;
  const r = n.current.intersectionArea(t.shape);
  if (r) {
    const { position: o } = e, s = ln.distance(t.shape.center, o.current), i = r / (n.current.area + t.shape.area - r) / s;
    return {
      id: t.id,
      value: i,
      type: bl.ShapeIntersection,
      priority: gl.Normal
    };
  }
  return null;
}, Sw = (e) => {
  var t;
  return (t = PT(e)) != null ? t : ET(e);
}, MT = (e) => {
  const { dragOperation: t, droppable: n } = e, { shape: r, position: o } = t;
  if (!n.shape)
    return null;
  const s = r ? Wn.from(r.current.boundingRectangle).corners : void 0, i = Wn.from(
    n.shape.boundingRectangle
  ).corners.reduce(
    (c, l, u) => {
      var d;
      return c + ln.distance(
        ln.from(l),
        (d = s == null ? void 0 : s[u]) != null ? d : o.current
      );
    },
    0
  ) / 4;
  return {
    id: n.id,
    value: 1 / i,
    type: bl.Collision,
    priority: gl.Normal
  };
}, OT = Object.create, Ah = Object.defineProperty, RT = Object.defineProperties, DT = Object.getOwnPropertyDescriptor, NT = Object.getOwnPropertyDescriptors, bc = Object.getOwnPropertySymbols, _w = Object.prototype.hasOwnProperty, kw = Object.prototype.propertyIsEnumerable, Pw = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), Ss = (e) => {
  throw TypeError(e);
}, gu = (e, t, n) => t in e ? Ah(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, ka = (e, t) => {
  for (var n in t || (t = {}))
    _w.call(t, n) && gu(e, n, t[n]);
  if (bc)
    for (var n of bc(t))
      kw.call(t, n) && gu(e, n, t[n]);
  return e;
}, Ih = (e, t) => RT(e, NT(t)), Um = (e, t) => Ah(e, "name", { value: t, configurable: !0 }), Ew = (e, t) => {
  var n = {};
  for (var r in e)
    _w.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && bc)
    for (var r of bc(e))
      t.indexOf(r) < 0 && kw.call(e, r) && (n[r] = e[r]);
  return n;
}, _s = (e) => {
  var t;
  return [, , , OT((t = e == null ? void 0 : e[Pw("metadata")]) != null ? t : null)];
}, Mw = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Ks = (e) => e !== void 0 && typeof e != "function" ? Ss("Function expected") : e, AT = (e, t, n, r, o) => ({ kind: Mw[e], name: t, metadata: r, addInitializer: (s) => n._ ? Ss("Already initialized") : o.push(Ks(s || null)) }), bo = (e, t) => gu(t, Pw("metadata"), e[3]), mt = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], a = s && s.length; o < a; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, hn = (e, t, n, r, o, s) => {
  var a, i, c, l, u, d = t & 7, h = !!(t & 8), p = !!(t & 16), b = d > 3 ? e.length + 1 : d ? h ? 1 : 2 : 0, x = Mw[d + 5], y = d > 3 && (e[b - 1] = []), w = e[b] || (e[b] = []), g = d && (!p && !h && (o = o.prototype), d < 5 && (d > 3 || !p) && DT(d < 4 ? o : { get [n]() {
    return Be(this, s);
  }, set [n](C) {
    return Ft(this, s, C);
  } }, n));
  d ? p && d < 4 && Um(s, (d > 2 ? "set " : d > 1 ? "get " : "") + n) : Um(o, n);
  for (var v = r.length - 1; v >= 0; v--)
    l = AT(d, n, c = {}, e[3], w), d && (l.static = h, l.private = p, u = l.access = { has: p ? (C) => IT(o, C) : (C) => n in C }, d ^ 3 && (u.get = p ? (C) => (d ^ 1 ? Be : so)(C, o, d ^ 4 ? s : g.get) : (C) => C[n]), d > 2 && (u.set = p ? (C, S) => Ft(C, o, S, d ^ 4 ? s : g.set) : (C, S) => C[n] = S)), i = (0, r[v])(d ? d < 4 ? p ? s : g[x] : d > 4 ? void 0 : { get: g.get, set: g.set } : o, l), c._ = 1, d ^ 4 || i === void 0 ? Ks(i) && (d > 4 ? y.unshift(i) : d ? p ? s = i : g[x] = i : o = i) : typeof i != "object" || i === null ? Ss("Object expected") : (Ks(a = i.get) && (g.get = a), Ks(a = i.set) && (g.set = a), Ks(a = i.init) && y.unshift(a));
  return d || bo(e, o), g && Ah(o, n, g), p ? d ^ 4 ? s : g : o;
}, Th = (e, t, n) => t.has(e) || Ss("Cannot " + n), IT = (e, t) => Object(t) !== t ? Ss('Cannot use the "in" operator on this value') : e.has(t), Be = (e, t, n) => (Th(e, t, "read from private field"), n ? n.call(e) : t.get(e)), nt = (e, t, n) => t.has(e) ? Ss("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Ft = (e, t, n, r) => (Th(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), so = (e, t, n) => (Th(e, t, "access private method"), n), Km = {
  role: "button",
  roleDescription: "draggable"
}, TT = "dnd-kit-description", jT = "dnd-kit-announcement", $T = {
  draggable: "To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel."
}, WT = {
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
function FT(e) {
  const t = e.tagName.toLowerCase();
  return ["input", "select", "textarea", "a", "button"].includes(t);
}
function LT(e, t) {
  const n = document.createElement("div");
  return n.id = e, n.style.setProperty("display", "none"), n.textContent = t, n;
}
function VT(e) {
  const t = document.createElement("div");
  return t.id = e, t.setAttribute("role", "status"), t.setAttribute("aria-live", "polite"), t.setAttribute("aria-atomic", "true"), t.style.setProperty("position", "fixed"), t.style.setProperty("width", "1px"), t.style.setProperty("height", "1px"), t.style.setProperty("margin", "-1px"), t.style.setProperty("border", "0"), t.style.setProperty("padding", "0"), t.style.setProperty("overflow", "hidden"), t.style.setProperty("clip", "rect(0 0 0 0)"), t.style.setProperty("clip-path", "inset(100%)"), t.style.setProperty("white-space", "nowrap"), t;
}
var zT = ["dragover", "dragmove"], BT = class extends It {
  constructor(e, t) {
    super(e);
    const {
      id: n,
      idPrefix: {
        description: r = TT,
        announcement: o = jT
      } = {},
      announcements: s = WT,
      screenReaderInstructions: a = $T,
      debounce: i = 500
    } = t ?? {}, c = n ? `${r}-${n}` : vu(r), l = n ? `${o}-${n}` : vu(o);
    let u, d, h, p;
    const b = (S = p) => {
      !h || !S || (h == null ? void 0 : h.nodeValue) !== S && (h.nodeValue = S);
    }, x = () => vc.schedule(b), y = HT(
      x,
      i
    ), w = Object.entries(s).map(
      ([S, _]) => this.manager.monitor.addEventListener(
        S,
        (P, M) => {
          const O = h;
          if (!O) return;
          const R = _ == null ? void 0 : _(P, M);
          R && O.nodeValue !== R && (p = R, zT.includes(S) ? y() : (x(), y.cancel()));
        }
      )
    ), g = () => {
      let S = [];
      u != null && u.isConnected || (u = LT(
        c,
        a.draggable
      ), S.push(u)), d != null && d.isConnected || (d = VT(l), h = document.createTextNode(""), d.appendChild(h), S.push(d)), S.length > 0 && document.body.append(...S);
    }, v = /* @__PURE__ */ new Set();
    function C() {
      for (const S of v)
        S();
    }
    this.registerEffect(() => {
      var S;
      v.clear();
      for (const _ of this.manager.registry.draggables.value) {
        const P = (S = _.handle) != null ? S : _.element;
        if (P) {
          (!u || !d) && v.add(g), (!FT(P) || Oh()) && !P.hasAttribute("tabindex") && v.add(() => P.setAttribute("tabindex", "0")), !P.hasAttribute("role") && P.tagName.toLowerCase() !== "button" && v.add(
            () => P.setAttribute("role", Km.role)
          ), P.hasAttribute("aria-roledescription") || v.add(
            () => P.setAttribute(
              "aria-roledescription",
              Km.roleDescription
            )
          ), P.hasAttribute("aria-describedby") || v.add(
            () => P.setAttribute("aria-describedby", c)
          );
          for (const O of ["aria-pressed", "aria-grabbed"]) {
            const R = String(_.isDragging);
            P.getAttribute(O) !== R && v.add(() => P.setAttribute(O, R));
          }
          const M = String(_.disabled);
          P.getAttribute("aria-disabled") !== M && v.add(
            () => P.setAttribute("aria-disabled", M)
          );
        }
      }
      v.size > 0 && vc.schedule(C);
    }), this.destroy = () => {
      super.destroy(), u == null || u.remove(), d == null || d.remove(), w.forEach((S) => S());
    };
  }
};
function HT(e, t) {
  let n;
  const r = () => {
    clearTimeout(n), n = setTimeout(e, t);
  };
  return r.cancel = () => clearTimeout(n), r;
}
var yc = /* @__PURE__ */ new Map(), Ow, Rw, Dw, Nw, bu, ia, rr, jh, os, Aw, Iw, Tw, jw, Dr = class extends (bu = qa, Nw = [Ne], Dw = [tt], Rw = [tt], Ow = [tt], bu) {
  constructor(t, n) {
    super(t, n), mt(rr, 5, this), nt(this, os), nt(this, ia, /* @__PURE__ */ new Set()), nt(this, jh, mt(rr, 8, this, /* @__PURE__ */ new Set())), mt(rr, 11, this), this.registerEffect(so(this, os, Aw));
  }
  /**
   * Registers CSS rules to be injected into the active drag operation's
   * document and shadow roots. The StyleInjector handles tracking
   * which roots need the styles and cleaning up when they're no longer needed.
   *
   * Returns a cleanup function that unregisters the rules.
   */
  register(t) {
    return Be(this, ia).add(t), () => {
      Be(this, ia).delete(t);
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
rr = _s(bu);
ia = /* @__PURE__ */ new WeakMap();
jh = /* @__PURE__ */ new WeakMap();
os = /* @__PURE__ */ new WeakSet();
Aw = function() {
  const { roots: e } = this, t = [];
  for (const n of e)
    for (const r of Be(this, ia))
      t.push(so(this, os, Iw).call(this, n, r));
  return () => {
    for (const n of t)
      n();
  };
};
Iw = function(e, t) {
  let n = yc.get(e);
  n || (n = /* @__PURE__ */ new Map(), yc.set(e, n));
  let r = n.get(t);
  if (!r) {
    const s = Mh(e) ? so(this, os, Tw).call(this, e, n, t) : so(this, os, jw).call(this, e, n, t);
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
Tw = function(e, t, n) {
  var r;
  const o = e.createElement("style"), { nonce: s } = (r = this.options) != null ? r : {};
  s && o.setAttribute("nonce", s), o.textContent = n, e.head.prepend(o);
  const a = new MutationObserver((i) => {
    for (const c of i)
      for (const l of Array.from(c.removedNodes))
        if (l === o) {
          e.head.prepend(o);
          return;
        }
  });
  return a.observe(e.head, { childList: !0 }), {
    refCount: 0,
    cleanup: () => {
      a.disconnect(), o.remove(), t.delete(n), t.size === 0 && yc.delete(e);
    }
  };
};
jw = function(e, t, n) {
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
      var a;
      if (Rh(e) && ((a = e.host) != null && a.isConnected)) {
        const i = e.adoptedStyleSheets.indexOf(s);
        i !== -1 && e.adoptedStyleSheets.splice(i, 1);
      }
      t.delete(n), t.size === 0 && yc.delete(e);
    }
  };
};
hn(rr, 4, "additionalRoots", Nw, Dr, jh);
hn(rr, 2, "sourceRoot", Dw, Dr);
hn(rr, 2, "targetRoot", Rw, Dr);
hn(rr, 2, "roots", Ow, Dr);
bo(rr, Dr);
Dr.configure = Ka(Dr);
var Cl = Dr, GT = class extends It {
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
}, Za = "data-dnd-", yu = `${Za}dropping`, Ct = "--dnd-", Mn = `${Za}dragging`, xc = `${Za}placeholder`, YT = [
  Mn,
  xc,
  "popover",
  "aria-pressed",
  "aria-grabbing"
], UT = ["view-transition-name"], KT = `
  :is(:root,:host) [${Mn}] {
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

  [${Mn}] * {
    pointer-events: none !important;
  }

  [${Mn}]:not([${yu}]) {
    translate: var(${Ct}translate) !important;
  }

  [${Mn}][style*='${Ct}scale'] {
    scale: var(${Ct}scale) !important;
    transform-origin: var(${Ct}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${Mn}][popover]) {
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
  [${Mn}]::backdrop, [${Za}overlay]:not([${Mn}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
function qT(e, t = "hidden") {
  return De(() => {
    const { element: n, manager: r } = e;
    if (!n || !r) return;
    const o = XT(
      n,
      r.registry.droppables
    ), s = [], a = B5(n), { remove: i } = a;
    return ZT(o, a, s), QT(a, t), a.remove = () => {
      s.forEach((c) => c()), i.call(a);
    }, a;
  });
}
function XT(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t)
    if (r.element && (e === r.element || e.contains(r.element))) {
      const o = `${Za}${vu("dom-id")}`;
      r.element.setAttribute(o, ""), n.set(r, o);
    }
  return n;
}
function ZT(e, t, n) {
  for (const [r, o] of e) {
    if (!r.element) continue;
    const s = `[${o}]`, a = t.matches(s) ? t : t.querySelector(s);
    if (r.element.removeAttribute(o), !a) continue;
    const i = r.element;
    r.proxy = a, a.removeAttribute(o), fu.set(i, a), n.push(() => {
      fu.delete(i), r.proxy = void 0;
    });
  }
}
function QT(e, t = "hidden") {
  e.setAttribute("inert", "true"), e.setAttribute("tab-index", "-1"), e.setAttribute("aria-hidden", "true"), e.setAttribute(xc, t);
}
function $w(e, t) {
  return e === t ? !0 : ns(e) === ns(t);
}
function qm(e) {
  const { target: t } = e;
  "newState" in e && e.newState === "closed" && oo(t) && t.hasAttribute("popover") && requestAnimationFrame(() => Xo(t));
}
function xu(e) {
  return e.tagName === "TR";
}
function JT(e, t, n) {
  const r = new MutationObserver((o) => {
    let s = !1;
    for (const a of o) {
      if (a.target !== e) {
        s = !0;
        continue;
      }
      if (a.type !== "attributes")
        continue;
      const i = a.attributeName;
      if (i.startsWith("aria-") || YT.includes(i))
        continue;
      const c = e.getAttribute(i);
      if (i === "style") {
        if (aa(e) && aa(t)) {
          const l = e.style;
          for (const u of Array.from(t.style))
            l.getPropertyValue(u) === "" && t.style.removeProperty(u);
          for (const u of Array.from(l)) {
            if (UT.includes(u) || u.startsWith(Ct))
              continue;
            const d = l.getPropertyValue(u);
            t.style.setProperty(u, d);
          }
        }
      } else c !== null ? t.setAttribute(i, c) : t.removeAttribute(i);
    }
    s && n && t.replaceChildren(...e.cloneNode(!0).childNodes);
  });
  return r.observe(e, {
    attributes: !0,
    subtree: !0,
    childList: !0
  }), r;
}
function ej(e, t, n) {
  const r = new MutationObserver((o) => {
    for (const s of o)
      if (s.addedNodes.length !== 0)
        for (const a of Array.from(s.addedNodes)) {
          if (a.contains(e) && e.nextElementSibling !== t) {
            e.insertAdjacentElement("afterend", t), Xo(n);
            return;
          }
          if (a.contains(t) && t.previousElementSibling !== e) {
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
function tj(e) {
  return new ResizeObserver(() => {
    var t, n, r;
    const o = new Tn(e.placeholder, {
      frameTransform: e.frameTransform,
      ignoreTransforms: !0
    }), s = (t = e.transformOrigin) != null ? t : { x: 1, y: 1 }, a = (e.width - o.width) * s.x + e.delta.x, i = (e.height - o.height) * s.y + e.delta.y, c = fw();
    if (e.styles.set(
      {
        width: o.width - e.widthOffset,
        height: o.height - e.heightOffset,
        top: e.top + i + c.y,
        left: e.left + a + c.x
      },
      Ct
    ), (n = e.getElementMutationObserver()) == null || n.takeRecords(), xu(e.element) && xu(e.placeholder)) {
      const x = Array.from(e.element.cells), y = Array.from(e.placeholder.cells);
      e.getSavedCellWidths() || e.setSavedCellWidths(x.map((w) => w.style.width));
      for (const [w, g] of x.entries()) {
        const v = y[w];
        g.style.width = `${v.getBoundingClientRect().width}px`;
      }
    }
    const l = (r = e.getTranslate()) != null ? r : { x: 0, y: 0 }, u = e.left + a + c.x + l.x, d = e.top + i + c.y + l.y, h = o.width - e.widthOffset, p = o.height - e.heightOffset, b = e.frameTransform;
    e.dragOperation.shape = new Wn(
      u * b.scaleX + b.x,
      d * b.scaleY + b.y,
      h * b.scaleX,
      p * b.scaleY
    );
  });
}
var nj = 250, rj = "ease";
function oj(e) {
  var t, n, r, o;
  const { animation: s } = e;
  if (typeof s == "function") {
    const g = s({
      source: e.source,
      element: e.element,
      feedbackElement: e.feedbackElement,
      placeholder: e.placeholder,
      translate: e.translate,
      moved: e.moved
    });
    Promise.resolve(g).then(() => {
      e.cleanup(), requestAnimationFrame(e.restoreFocus);
    });
    return;
  }
  const {
    duration: a = nj,
    easing: i = rj
  } = s ?? {};
  Xo(e.feedbackElement);
  const [, c] = (t = lw(
    e.feedbackElement,
    (g) => "translate" in g
  )) != null ? t : [];
  c == null || c.pause();
  const l = (n = e.placeholder) != null ? n : e.element, u = {
    frameTransform: $w(e.feedbackElement, l) ? null : void 0
  }, d = new Tn(e.feedbackElement, u), h = (r = Sa(Gn(e.feedbackElement).translate)) != null ? r : e.translate, p = new Tn(l, u), b = Wn.delta(d, p, e.alignment), x = {
    x: h.x - b.x,
    y: h.y - b.y
  }, y = Math.round(d.intrinsicHeight) !== Math.round(p.intrinsicHeight) ? {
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
  e.styles.set({ transition: e.transition }, Ct), e.feedbackElement.setAttribute(yu, ""), (o = e.getElementMutationObserver()) == null || o.takeRecords(), Cw({
    element: e.feedbackElement,
    keyframes: Ih(ka(ka({}, y), w), {
      translate: [
        `${h.x}px ${h.y}px 0`,
        `${x.x}px ${x.y}px 0`
      ]
    }),
    options: {
      duration: Dh(tn(e.feedbackElement)) ? 0 : e.moved || e.feedbackElement !== e.element ? a : 0,
      easing: i
    }
  }).then(() => {
    e.feedbackElement.removeAttribute(yu), c == null || c.finish(), e.cleanup(), requestAnimationFrame(e.restoreFocus);
  });
}
var Ww, wu, Pa, $h, Xi, Fw, Lw, ss = class extends (wu = It, Ww = [Ne], wu) {
  constructor(t, n) {
    super(t, n), nt(this, Xi), nt(this, $h, mt(Pa, 8, this)), mt(Pa, 11, this), this.state = {
      initial: {},
      current: {}
    };
    const r = t.registry.plugins.get(Cl), o = r == null ? void 0 : r.register(KT);
    if (o) {
      const s = this.destroy.bind(this);
      this.destroy = () => {
        o(), s();
      };
    }
    this.registerEffect(so(this, Xi, Fw).bind(this, r)), this.registerEffect(so(this, Xi, Lw));
  }
};
Pa = _s(wu);
$h = /* @__PURE__ */ new WeakMap();
Xi = /* @__PURE__ */ new WeakSet();
Fw = function(e) {
  const { overlay: t } = this;
  if (!t || !e) return;
  const n = hc(t);
  if (n)
    return e.addRoot(n);
};
Lw = function() {
  var e, t, n, r, o, s, a;
  const { state: i, manager: c, options: l } = this, { dragOperation: u } = c, { position: d, source: h, status: p } = u;
  if (p.idle) {
    i.current = {}, i.initial = {};
    return;
  }
  if (!h) return;
  const { element: b } = h, x = h.pluginConfig(ss), y = (t = (e = x == null ? void 0 : x.feedback) != null ? e : l == null ? void 0 : l.feedback) != null ? t : "default", w = typeof y == "function" ? y(h, c) : y;
  if (!b || w === "none" || !p.initialized || p.initializing)
    return;
  const { initial: g } = i, v = (n = this.overlay) != null ? n : b, C = rs(v), S = rs(b), _ = !$w(b, v), P = new Tn(b, {
    frameTransform: _ ? S : null,
    ignoreTransforms: !_
  }), M = {
    x: S.scaleX / C.scaleX,
    y: S.scaleY / C.scaleY
  };
  let { width: O, height: R, top: N, left: I } = P;
  _ && (O = O / M.x, R = R / M.y);
  const j = new CT(v), V = Gn(b), {
    transition: L,
    translate: D,
    boxSizing: G,
    paddingBlockStart: z,
    paddingBlockEnd: B,
    paddingInlineStart: T,
    paddingInlineEnd: H,
    borderInlineStartWidth: E,
    borderInlineEndWidth: W,
    borderBlockStartWidth: U,
    borderBlockEndWidth: F
  } = V, $ = L.split(",").filter((oe) => !/^\s*(transform|translate|scale)\b/.test(oe)).join(","), K = wl(V), le = V.transform, q = w === "clone", X = G === "content-box", be = X ? parseInt(T) + parseInt(H) + parseInt(E) + parseInt(W) : 0, ye = X ? parseInt(z) + parseInt(B) + parseInt(U) + parseInt(F) : 0, ne = w !== "move" && !this.overlay ? qT(h, q ? "clone" : "hidden") : null, de = De(
    () => _a(c.dragOperation.activatorEvent)
  );
  if (!g.translate) {
    if (this.overlay && K)
      g.translate = { x: K.x, y: K.y };
    else if (D !== "none") {
      const oe = Sa(D);
      oe && (g.translate = oe);
    }
  }
  if (!g.transformOrigin) {
    const oe = De(() => d.current), Q = I + ((r = K == null ? void 0 : K.x) != null ? r : 0), se = N + ((o = K == null ? void 0 : K.y) != null ? o : 0);
    g.transformOrigin = {
      x: (oe.x - Q * C.scaleX - C.x) / (O * C.scaleX),
      y: (oe.y - se * C.scaleY - C.y) / (R * C.scaleY)
    };
  }
  const { transformOrigin: ve } = g, Ye = N * C.scaleY + C.y, Re = I * C.scaleX + C.x;
  if (!g.coordinates && (g.coordinates = {
    x: Re,
    y: Ye
  }, M.x !== 1 || M.y !== 1)) {
    const { scaleX: oe, scaleY: Q } = S, { x: se, y: Oe } = ve;
    g.coordinates.x += (O * oe - O) * se, g.coordinates.y += (R * Q - R) * Oe;
  }
  g.dimensions || (g.dimensions = { width: O, height: R }), g.frameTransform || (g.frameTransform = C);
  const kt = {
    x: g.coordinates.x - Re,
    y: g.coordinates.y - Ye
  }, vt = {
    width: (g.dimensions.width * g.frameTransform.scaleX - O * C.scaleX) * ve.x,
    height: (g.dimensions.height * g.frameTransform.scaleY - R * C.scaleY) * ve.y
  }, xt = {
    x: kt.x / C.scaleX + vt.width,
    y: kt.y / C.scaleY + vt.height
  }, We = {
    left: I + xt.x,
    top: N + xt.y
  };
  v.setAttribute(Mn, "true");
  const rt = De(() => u.transform), ct = (s = g.translate) != null ? s : { x: 0, y: 0 }, nn = rt.x * C.scaleX + ct.x, Vt = rt.y * C.scaleY + ct.y, we = fw();
  j.set(
    {
      width: O - be,
      height: R - ye,
      top: We.top + we.y,
      left: We.left + we.x,
      translate: `${nn}px ${Vt}px 0`,
      transform: this.overlay ? "none" : le,
      transition: $ ? `${$}, translate 0ms linear` : "translate 0ms linear",
      scale: _ ? `${M.x} ${M.y}` : "",
      "transform-origin": `${ve.x * 100}% ${ve.y * 100}%`
    },
    Ct
  ), ne && (b.insertAdjacentElement("afterend", ne), l != null && l.rootElement && (typeof l.rootElement == "function" ? l.rootElement(h) : l.rootElement).appendChild(b)), pu(v) && (v.hasAttribute("popover") || v.setAttribute("popover", "manual"), Xo(v), v.addEventListener("beforetoggle", qm));
  let Tt, Yn, pn;
  const fr = tj({
    placeholder: ne,
    element: b,
    feedbackElement: v,
    frameTransform: C,
    transformOrigin: ve,
    width: O,
    height: R,
    top: N,
    left: I,
    widthOffset: be,
    heightOffset: ye,
    delta: xt,
    styles: j,
    dragOperation: u,
    getTranslate: () => i.current.translate,
    getElementMutationObserver: () => Tt,
    getSavedCellWidths: () => pn,
    setSavedCellWidths: (oe) => {
      pn = oe;
    }
  }), _n = new Tn(v);
  De(() => u.shape = _n);
  const rn = tn(v), Un = (oe) => {
    this.manager.actions.stop({ event: oe });
  }, hr = Dh(rn);
  de && rn.addEventListener("resize", Un), De(() => h.status) === "idle" && requestAnimationFrame(() => h.status = "dragging"), ne && (fr.observe(ne), Tt = JT(
    b,
    ne,
    q
  ), Yn = ej(
    b,
    ne,
    v
  ));
  const Pt = (a = c.dragOperation.source) == null ? void 0 : a.id, Y = () => {
    var oe;
    if (!de || Pt == null) return;
    const Q = c.registry.draggables.get(Pt), se = (oe = Q == null ? void 0 : Q.handle) != null ? oe : Q == null ? void 0 : Q.element;
    Rr(se) && se.focus();
  }, ee = () => {
    Tt == null || Tt.disconnect(), Yn == null || Yn.disconnect(), fr.disconnect(), rn.removeEventListener("resize", Un), pu(v) && (v.removeEventListener(
      "beforetoggle",
      qm
    ), v.removeAttribute("popover")), v.removeAttribute(Mn), j.reset();
    const oe = () => {
      var Q;
      if (pn && xu(b)) {
        const me = Array.from(b.cells);
        for (const [ot, zt] of me.entries())
          zt.style.width = (Q = pn[ot]) != null ? Q : "";
      }
      h.status = "idle";
      const se = i.current.translate != null, Oe = u.status.dragging;
      ne && (!Oe && se || ne.parentElement !== v.parentElement) && v.isConnected && ne.replaceWith(v), ne == null || ne.remove();
    };
    v === this.overlay ? setTimeout(oe, 0) : oe();
  }, re = l == null ? void 0 : l.dropAnimation, fe = this, te = Ya(
    // Update transform on move
    () => {
      var oe, Q, se;
      const { transform: Oe, status: me } = u;
      if (!(!Oe.x && !Oe.y && !i.current.translate) && me.dragging) {
        const ot = (oe = g.translate) != null ? oe : { x: 0, y: 0 }, zt = {
          x: Oe.x / C.scaleX + ot.x,
          y: Oe.y / C.scaleY + ot.y
        }, pr = i.current.translate, jt = De(() => u.modifiers), Qe = De(() => {
          var $r;
          return ($r = u.shape) == null ? void 0 : $r.current;
        }), mn = l == null ? void 0 : l.keyboardTransition, ti = de && !hr && mn !== null ? `${(Q = mn == null ? void 0 : mn.duration) != null ? Q : 250}ms ${(se = mn == null ? void 0 : mn.easing) != null ? se : "cubic-bezier(0.25, 1, 0.5, 1)"}` : "0ms linear";
        if (j.set(
          {
            transition: $ ? `${$}, translate ${ti}` : `translate ${ti}`,
            translate: `${zt.x}px ${zt.y}px 0`
          },
          Ct
        ), Tt == null || Tt.takeRecords(), Qe && Qe !== _n && pr && !jt.length) {
          const $r = ln.delta(zt, pr);
          u.shape = Wn.from(
            Qe.boundingRectangle
          ).translate(
            $r.x * C.scaleX,
            $r.y * C.scaleY
          );
        } else
          u.shape = new Tn(v);
        i.current.translate = zt;
      }
    },
    // Drop animation
    function() {
      if (u.status.dropped) {
        this.dispose(), h.status = "dropping";
        const oe = (x == null ? void 0 : x.dropAnimation) !== void 0 ? x.dropAnimation : fe.dropAnimation !== void 0 ? fe.dropAnimation : re;
        let Q = i.current.translate;
        const se = Q != null;
        if (!Q && b !== v && (Q = { x: 0, y: 0 }), !Q || oe === null) {
          ee();
          return;
        }
        c.renderer.rendering.then(() => {
          oj({
            source: h,
            element: b,
            feedbackElement: v,
            placeholder: ne,
            translate: Q,
            moved: se,
            transition: L,
            alignment: h.alignment,
            styles: j,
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
hn(Pa, 4, "overlay", Ww, ss, $h);
bo(Pa, ss);
ss.configure = Ka(ss);
var Vw = ss, Ns = !0, sj = !1, zw, Bw, Hw, Gw, xr, Wh, Fh;
Gw = (Hw = [Ne], dn.Forward), Bw = (zw = [Ne], dn.Reverse);
var Ea = class {
  constructor() {
    nt(this, Wh, mt(xr, 8, this, Ns)), mt(xr, 11, this), nt(this, Fh, mt(xr, 12, this, Ns)), mt(xr, 15, this);
  }
  isLocked(e) {
    return e === dn.Idle ? !1 : e == null ? this[dn.Forward] === Ns && this[dn.Reverse] === Ns : this[e] === Ns;
  }
  unlock(e) {
    e !== dn.Idle && (this[e] = sj);
  }
};
xr = _s(null);
Wh = /* @__PURE__ */ new WeakMap();
Fh = /* @__PURE__ */ new WeakMap();
hn(xr, 4, Gw, Hw, Ea, Wh);
hn(xr, 4, Bw, zw, Ea, Fh);
bo(xr, Ea);
var aj = [dn.Forward, dn.Reverse], Xm = class {
  constructor() {
    this.x = new Ea(), this.y = new Ea();
  }
  isLocked() {
    return this.x.isLocked() && this.y.isLocked();
  }
}, ij = class extends It {
  constructor(e) {
    super(e);
    const t = vs(new Xm());
    let n = null;
    this.signal = t, fn(() => {
      const { status: r } = e.dragOperation;
      if (!r.initialized) {
        n = null, t.value = new Xm();
        return;
      }
      const { delta: o } = e.dragOperation.position;
      if (n) {
        const s = {
          x: Zm(o.x, n.x),
          y: Zm(o.y, n.y)
        }, a = t.peek();
        Ze(() => {
          for (const i of yx)
            for (const c of aj)
              s[i] === c && a[i].unlock(c);
          t.value = a;
        });
      }
      n = o;
    });
  }
  get current() {
    return this.signal.peek();
  }
};
function Zm(e, t) {
  return Math.sign(e - t);
}
var Yw, Cu, Ma, Lh, br, Su, Qa = class extends (Cu = qa, Yw = [Ne], Cu) {
  constructor(e) {
    super(e), nt(this, Lh, mt(Ma, 8, this, !1)), mt(Ma, 11, this), nt(this, br), nt(this, Su, () => {
      if (!Be(this, br))
        return;
      const { element: s, by: a } = Be(this, br);
      a.y && (s.scrollTop += a.y), a.x && (s.scrollLeft += a.x);
    }), this.scroll = (s, a) => {
      var i;
      if (this.disabled)
        return !1;
      const c = this.getScrollableElements();
      if (!c)
        return Ft(this, br, void 0), !1;
      const { position: l } = this.manager.dragOperation, u = l == null ? void 0 : l.current;
      if (u) {
        const { by: d } = s ?? {}, h = d ? {
          x: Qm(d.x),
          y: Qm(d.y)
        } : void 0, p = h ? void 0 : this.scrollIntentTracker.current;
        if (p != null && p.isLocked())
          return !1;
        for (const b of c) {
          const x = nT(b, d);
          if (x.x || x.y) {
            const { speed: y, direction: w } = hT(
              b,
              u,
              h,
              a == null ? void 0 : a.acceleration,
              a == null ? void 0 : a.threshold
            );
            if (p)
              for (const g of yx)
                p[g].isLocked(w[g]) && (y[g] = 0, w[g] = 0);
            if (w.x || w.y) {
              const { x: g, y: v } = d ?? w, C = g * y.x, S = v * y.y;
              if (C || S) {
                const _ = (i = Be(this, br)) == null ? void 0 : i.by;
                if (this.autoScrolling && _ && (_.x && !C || _.y && !S))
                  continue;
                return Ft(this, br, {
                  element: b,
                  by: {
                    x: C,
                    y: S
                  }
                }), vc.schedule(Be(this, Su)), !0;
              }
            }
          }
        }
      }
      return Ft(this, br, void 0), !1;
    };
    let t = null, n = null;
    const r = Qd(() => {
      const { position: s, source: a } = e.dragOperation;
      if (!s)
        return null;
      const i = hw(
        hc(a == null ? void 0 : a.element),
        s.current
      );
      return i && (t = i), i ?? t;
    }), o = Qd(() => {
      const s = r.value, { documentElement: a } = Cs(s);
      if (!s || s === a) {
        const { target: i } = e.dragOperation, c = i == null ? void 0 : i.element;
        if (c) {
          const l = mu(c, {
            excludeElement: !1
          });
          return n = l, l;
        }
      }
      if (s) {
        const i = mu(s, {
          excludeElement: !1
        });
        return this.autoScrolling && n && i.size < (n == null ? void 0 : n.size) ? n : (n = i, i);
      }
      return n = null, null;
    }, On);
    this.getScrollableElements = () => o.value, this.scrollIntentTracker = new ij(e), this.destroy = e.monitor.addEventListener("dragmove", (s) => {
      this.disabled || s.defaultPrevented || !_a(e.dragOperation.activatorEvent) || !s.by || this.scroll({ by: s.by }) && s.preventDefault();
    });
  }
};
Ma = _s(Cu);
Lh = /* @__PURE__ */ new WeakMap();
br = /* @__PURE__ */ new WeakMap();
Su = /* @__PURE__ */ new WeakMap();
hn(Ma, 4, "autoScrolling", Yw, Qa, Lh);
bo(Ma, Qa);
function Qm(e) {
  return e > 0 ? dn.Forward : e < 0 ? dn.Reverse : dn.Idle;
}
var cj = class {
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
}, lj = new cj((e) => {
  typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : e();
}), dj = 10, _u = class extends It {
  constructor(t, n) {
    super(t, n);
    const r = t.registry.plugins.get(Qa);
    if (!r)
      throw new Error("AutoScroller plugin depends on Scroller plugin");
    this.destroy = fn(() => {
      var o, s, a;
      if (this.disabled)
        return;
      const { position: i, status: c } = t.dragOperation;
      if (c.dragging) {
        const l = {
          acceleration: (o = this.options) == null ? void 0 : o.acceleration,
          threshold: typeof ((s = this.options) == null ? void 0 : s.threshold) == "number" ? { x: this.options.threshold, y: this.options.threshold } : (a = this.options) == null ? void 0 : a.threshold
        };
        if (r.scroll(void 0, l)) {
          r.autoScrolling = !0;
          const d = setInterval(
            () => lj.schedule(
              () => r.scroll(void 0, l)
            ),
            dj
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
_u.configure = Ka(_u);
var Uw = _u, Jm = {
  capture: !0,
  passive: !0
}, qs, uj = class extends qa {
  constructor(e) {
    super(e), nt(this, qs), this.handleScroll = () => {
      Be(this, qs) == null && Ft(this, qs, setTimeout(() => {
        this.manager.collisionObserver.forceUpdate(!1), Ft(this, qs, void 0);
      }, 50));
    };
    const { dragOperation: t } = this.manager;
    this.destroy = fn(() => {
      var n, r, o;
      if (t.status.dragging) {
        const a = (o = (r = (n = t.source) == null ? void 0 : n.element) == null ? void 0 : r.ownerDocument) != null ? o : document;
        return a.addEventListener("scroll", this.handleScroll, Jm), () => {
          a.removeEventListener(
            "scroll",
            this.handleScroll,
            Jm
          );
        };
      }
    });
  }
};
qs = /* @__PURE__ */ new WeakMap();
var fj = "* { user-select: none !important; -webkit-user-select: none !important; }", hj = class extends It {
  constructor(e) {
    super(e), this.manager = e;
    const t = e.registry.plugins.get(
      Cl
    ), n = t == null ? void 0 : t.register(fj);
    if (this.destroy = fn(() => {
      const { dragOperation: r } = this.manager;
      if (r.status.initialized)
        return id(), document.addEventListener("selectionchange", id, {
          capture: !0
        }), () => {
          document.removeEventListener("selectionchange", id, {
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
function id() {
  var e;
  (e = document.getSelection()) == null || e.removeAllRanges();
}
var Xs = Object.freeze({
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
    super(t), this.manager = t, this.options = n, nt(this, Lo, []), this.listeners = new pw(), this.handleSourceKeyDown = (r, o, s) => {
      if (this.disabled || r.defaultPrevented || !oo(r.target) || o.disabled)
        return;
      const {
        keyboardCodes: a = Xs.keyboardCodes,
        preventActivation: i = Xs.preventActivation
      } = s ?? {};
      a.start.includes(r.code) && this.manager.dragOperation.status.idle && (i != null && i(r, o) || this.handleStart(r, o, s));
    };
  }
  bind(t, n = this.options) {
    return fn(() => {
      var o;
      const s = (o = t.handle) != null ? o : t.element, a = (i) => {
        _a(i) && this.handleSourceKeyDown(i, t, n);
      };
      if (s)
        return s.addEventListener("keydown", a), () => {
          s.removeEventListener("keydown", a);
        };
    });
  }
  handleStart(t, n, r) {
    const { element: o } = n;
    if (!o)
      throw new Error("Source draggable does not have an associated element");
    t.preventDefault(), t.stopImmediatePropagation(), ww(o);
    const { center: s } = new Tn(o);
    if (this.manager.actions.start({
      event: t,
      coordinates: {
        x: s.x,
        y: s.y
      },
      source: n
    }).signal.aborted) return this.cleanup();
    this.sideEffects();
    const i = Cs(o), c = [
      this.listeners.bind(i, [
        {
          type: "keydown",
          listener: (l) => this.handleKeyDown(l, n, r),
          options: { capture: !0 }
        }
      ])
    ];
    Be(this, Lo).push(...c);
  }
  handleKeyDown(t, n, r) {
    const { keyboardCodes: o = Xs.keyboardCodes } = r ?? {};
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
    const { shape: s } = this.manager.dragOperation, a = n.shiftKey ? 5 : 1;
    let i = {
      x: 0,
      y: 0
    }, c = (o = (r = this.options) == null ? void 0 : r.offset) != null ? o : Xs.offset;
    if (typeof c == "number" && (c = { x: c, y: c }), !!s) {
      switch (t) {
        case "up":
          i = { x: 0, y: -c.y * a };
          break;
        case "down":
          i = { x: 0, y: c.y * a };
          break;
        case "left":
          i = { x: -c.x * a, y: 0 };
          break;
        case "right":
          i = { x: c.x * a, y: 0 };
          break;
      }
      (i.x || i.y) && (n.preventDefault(), this.manager.actions.move({
        event: n,
        by: i
      }));
    }
  }
  sideEffects() {
    const t = this.manager.registry.plugins.get(Uw);
    (t == null ? void 0 : t.disabled) === !1 && (t.disable(), Be(this, Lo).push(() => {
      t.enable();
    }));
  }
  cleanup() {
    Be(this, Lo).forEach((t) => t()), Ft(this, Lo, []);
  }
  destroy() {
    this.cleanup(), this.listeners.clear();
  }
};
Lo = /* @__PURE__ */ new WeakMap();
wc.configure = Ka(wc);
wc.defaults = Xs;
var Kw = wc;
function Mo(e, t) {
  return t.includes(e.code);
}
var Kr, pj = class extends Zx {
  constructor() {
    super(...arguments), nt(this, Kr);
  }
  onEvent(e) {
    switch (e.type) {
      case "pointerdown":
        Ft(this, Kr, ts(e));
        break;
      case "pointermove":
        if (!Be(this, Kr)) return;
        const { x: t, y: n } = ts(e), r = {
          x: t - Be(this, Kr).x,
          y: n - Be(this, Kr).y
        }, { tolerance: o } = this.options;
        if (o && iu(r, o)) {
          this.abort();
          return;
        }
        iu(r, this.options.value) && this.activate(e);
        break;
      case "pointerup":
        this.abort();
        break;
    }
  }
  abort() {
    Ft(this, Kr, void 0);
  }
};
Kr = /* @__PURE__ */ new WeakMap();
var Vo, qr, mj = class extends Zx {
  constructor() {
    super(...arguments), nt(this, Vo), nt(this, qr);
  }
  onEvent(e) {
    switch (e.type) {
      case "pointerdown":
        Ft(this, qr, ts(e)), Ft(this, Vo, setTimeout(
          () => this.activate(e),
          this.options.value
        ));
        break;
      case "pointermove":
        if (!Be(this, qr)) return;
        const { x: t, y: n } = ts(e), r = {
          x: t - Be(this, qr).x,
          y: n - Be(this, qr).y
        };
        iu(r, this.options.tolerance) && this.abort();
        break;
      case "pointerup":
        this.abort();
        break;
    }
  }
  abort() {
    Be(this, Vo) && (clearTimeout(Be(this, Vo)), Ft(this, qr, void 0), Ft(this, Vo, void 0));
  }
};
Vo = /* @__PURE__ */ new WeakMap();
qr = /* @__PURE__ */ new WeakMap();
var Go = class {
};
Go.Delay = mj;
Go.Distance = pj;
var ku = Object.freeze({
  activationConstraints(e, t) {
    var n;
    const { pointerType: r, target: o } = e;
    if (!(r === "mouse" && oo(o) && (t.handle === o || (n = t.handle) != null && n.contains(o))))
      return r === "touch" ? [
        new Go.Delay({ value: 250, tolerance: 5 })
      ] : _T(o) && !e.defaultPrevented ? [
        new Go.Delay({ value: 200, tolerance: 0 })
      ] : [
        new Go.Delay({ value: 200, tolerance: 10 }),
        new Go.Distance({ value: 5 })
      ];
  },
  preventActivation(e, t) {
    var n;
    const { target: r } = e;
    if (r === t.element || r === t.handle || !oo(r) || (n = t.handle) != null && n.contains(r)) return !1;
    const o = G5(r);
    return o === t.element ? !1 : !!o;
  }
}), zo, Cc = class extends es {
  constructor(t, n) {
    super(t), this.manager = t, this.options = n, nt(this, zo, /* @__PURE__ */ new Set()), this.listeners = new pw(), this.latest = {
      event: void 0,
      coordinates: void 0
    }, this.handleMove = () => {
      const { event: r, coordinates: o } = this.latest;
      !r || !o || this.manager.actions.move({ event: r, to: o });
    }, this.handleCancel = this.handleCancel.bind(this), this.handlePointerUp = this.handlePointerUp.bind(this), this.handleKeyDown = this.handleKeyDown.bind(this);
  }
  activationConstraints(t, n, r = this.options) {
    const { activationConstraints: o = ku.activationConstraints } = r ?? {};
    return typeof o == "function" ? o(t, n) : o;
  }
  bind(t, n = this.options) {
    return fn(() => {
      var o;
      const s = new AbortController(), { signal: a } = s, i = (l) => {
        ST(l) && this.handlePointerDown(l, t, n);
      };
      let c = [(o = t.handle) != null ? o : t.element];
      n != null && n.activatorElements && (Array.isArray(n.activatorElements) ? c = n.activatorElements : c = n.activatorElements(t));
      for (const l of c)
        l && (bj(l.ownerDocument.defaultView), l.addEventListener("pointerdown", i, { signal: a }));
      return () => s.abort();
    });
  }
  handlePointerDown(t, n, r) {
    if (this.disabled || !t.isPrimary || t.button !== 0 || !oo(t.target) || n.disabled || vj(t) || !this.manager.dragOperation.status.idle)
      return;
    const { preventActivation: o = ku.preventActivation } = r ?? {};
    if (o != null && o(t, n))
      return;
    const { target: s } = t, a = Rr(s) && s.draggable && s.getAttribute("draggable") === "true", i = rs(n.element), { x: c, y: l } = ts(t);
    this.initialCoordinates = {
      x: c * i.scaleX + i.x,
      y: l * i.scaleY + i.y
    };
    const u = this.activationConstraints(t, n, r);
    t.sensor = this;
    const d = new j5(
      u,
      (x) => this.handleStart(n, x)
    );
    d.signal.onabort = () => this.handleCancel(t), d.onEvent(t), this.controller = d;
    const h = uu(), p = this.listeners.bind(h, [
      {
        type: "pointermove",
        listener: (x) => this.handlePointerMove(x, n)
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
        listener: a ? this.handleCancel : Pi,
        options: {
          capture: !0
        }
      }
    ]), b = () => {
      p(), this.initialCoordinates = void 0;
    };
    Be(this, zo).add(b);
  }
  handlePointerMove(t, n) {
    var r, o;
    if (((r = this.controller) == null ? void 0 : r.activated) === !1) {
      (o = this.controller) == null || o.onEvent(t);
      return;
    }
    if (this.manager.dragOperation.status.dragging) {
      const s = ts(t), a = rs(n.element);
      s.x = s.x * a.scaleX + a.x, s.y = s.y * a.scaleY + a.y, t.preventDefault(), t.stopPropagation(), this.latest.event = t, this.latest.coordinates = s, vc.schedule(this.handleMove);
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
    const i = Cs(n.target).body;
    try {
      i.setPointerCapture(n.pointerId);
    } catch {
      this.handleCancel(n);
      return;
    }
    const c = oo(n.target) ? [n.target, i] : i, l = this.listeners.bind(c, [
      {
        // Prevent scrolling on touch devices
        type: "touchmove",
        listener: Pi,
        options: {
          passive: !1
        }
      },
      {
        // Prevent click events
        type: "click",
        listener: Pi
      },
      {
        type: "contextmenu",
        listener: Pi
      },
      {
        type: "keydown",
        listener: this.handleKeyDown
      }
    ]);
    Be(this, zo).add(l);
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
    }, Be(this, zo).forEach((n) => n()), Be(this, zo).clear();
  }
  destroy() {
    this.cleanup(), this.listeners.clear();
  }
};
zo = /* @__PURE__ */ new WeakMap();
Cc.configure = Ka(Cc);
Cc.defaults = ku;
var qw = Cc;
function vj(e) {
  return "sensor" in e;
}
function Pi(e) {
  e.preventDefault();
}
function gj() {
}
var ev = /* @__PURE__ */ new WeakSet();
function bj(e) {
  !e || ev.has(e) || (e.addEventListener("touchmove", gj, {
    capture: !1,
    passive: !1
  }), ev.add(e));
}
var Zo = {
  modifiers: [],
  plugins: [BT, Uw, GT, Vw, hj],
  sensors: [qw, Kw]
}, Xw = class extends F5 {
  constructor(e = {}) {
    const t = wn(e.plugins, Zo.plugins), n = wn(e.sensors, Zo.sensors), r = wn(
      e.modifiers,
      Zo.modifiers
    );
    super(Ih(ka({}, e), {
      plugins: [uj, Qa, Cl, ...t],
      sensors: n,
      modifiers: r
    }));
  }
}, Zw, Qw, Pu, wr, Vh, zh, Sl = class extends (Pu = Fn, Qw = [Ne], Zw = [Ne], Pu) {
  constructor(e, t) {
    var n = e, {
      element: r,
      effects: o = () => [],
      handle: s
    } = n, a = Ew(n, [
      "element",
      "effects",
      "handle"
    ]);
    super(
      ka({
        effects: () => [
          ...o(),
          () => {
            var i, c;
            const { manager: l } = this;
            if (!l) return;
            const d = ((c = (i = this.sensors) == null ? void 0 : i.map(xa)) != null ? c : [
              ...l.sensors
            ]).map((h) => {
              const p = h instanceof es ? h : l.registry.register(h.plugin), b = h instanceof es ? void 0 : h.options;
              return p.bind(this, b);
            });
            return function() {
              d.forEach((p) => p());
            };
          }
        ]
      }, a),
      t
    ), nt(this, Vh, mt(wr, 8, this)), mt(wr, 11, this), nt(this, zh, mt(wr, 12, this)), mt(wr, 15, this), this.element = r, this.handle = s;
  }
};
wr = _s(Pu);
Vh = /* @__PURE__ */ new WeakMap();
zh = /* @__PURE__ */ new WeakMap();
hn(wr, 4, "handle", Qw, Sl, Vh);
hn(wr, 4, "element", Zw, Sl, zh);
bo(wr, Sl);
var Jw, e1, Eu, Cr, Bh, cd, t1, n1, ca, Hh, Gh = class extends (Eu = Ln, e1 = [Ne], Jw = [Ne], Eu) {
  constructor(e, t) {
    var n = e, { element: r, effects: o = () => [] } = n, s = Ew(n, ["element", "effects"]);
    const { collisionDetector: a = Sw } = s, i = (l) => {
      const { manager: u, element: d } = this;
      if (!d || l === null) {
        this.shape = void 0;
        return;
      }
      if (!u) return;
      const h = new Tn(d), p = De(() => this.shape);
      return h && (p != null && p.equals(h)) ? p : (this.shape = h, h);
    }, c = vs(!1);
    super(
      Ih(ka({}, s), {
        collisionDetector: a,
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
              const u = new tT(
                l,
                i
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
    ), nt(this, ca), nt(this, Bh, mt(Cr, 8, this)), mt(Cr, 11, this), nt(this, Hh, mt(Cr, 12, this)), mt(Cr, 15, this), this.element = r, this.refreshShape = () => i();
  }
  set element(e) {
    Ft(this, ca, e, n1);
  }
  get element() {
    var e;
    return (e = this.proxy) != null ? e : Be(this, ca, t1);
  }
};
Cr = _s(Eu);
Bh = /* @__PURE__ */ new WeakMap();
ca = /* @__PURE__ */ new WeakSet();
Hh = /* @__PURE__ */ new WeakMap();
cd = hn(Cr, 20, "#element", e1, ca, Bh), t1 = cd.get, n1 = cd.set;
hn(Cr, 4, "proxy", Jw, Gh, Hh);
bo(Cr, Gh);
function yj(e) {
  return e != null && typeof e == "object" && "current" in e;
}
function la(e) {
  var t;
  if (e != null)
    return yj(e) ? (t = e.current) != null ? t : void 0 : e;
}
var xj = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", ks = xj ? Iu : xn;
function wj() {
  const e = ht(0)[1];
  return Me(() => {
    e((t) => t + 1);
  }, [e]);
}
function Cj(e, t) {
  const n = yt(/* @__PURE__ */ new Map()), r = wj();
  return ks(() => {
    if (!e) {
      n.current.clear();
      return;
    }
    return fn(() => {
      var o;
      let s = !1, a = !1;
      for (const i of n.current) {
        const [c] = i, l = De(() => i[1]), u = e[c];
        l !== u && (s = !0, n.current.set(c, u), a = (o = t == null ? void 0 : t(c, l, u)) != null ? o : !1);
      }
      s && (a ? queueMicrotask(() => gd(r)) : r());
    });
  }, [e]), Qr(
    () => e && new Proxy(e, {
      get(o, s) {
        const a = o[s];
        return n.current.set(s, a), a;
      }
    }),
    [e]
  );
}
function Sj(e, t) {
  e();
}
function Oo(e) {
  const t = yt(e);
  return ks(() => {
    t.current = e;
  }, [e]), t;
}
function Mt(e, t, n = xn, r = Object.is) {
  const o = yt(e);
  n(() => {
    const s = o.current;
    r(e, s) || (o.current = e, t(e, s));
  }, [t, e]);
}
function ld(e, t) {
  const n = yt(la(e));
  ks(() => {
    const r = la(e);
    r !== n.current && (n.current = r, t(r));
  });
}
var tv = Object.getOwnPropertySymbols, _j = Object.prototype.hasOwnProperty, kj = Object.prototype.propertyIsEnumerable, Pj = (e, t) => {
  var n = {};
  for (var r in e)
    _j.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && tv)
    for (var r of tv(e))
      t.indexOf(r) < 0 && kj.call(e, r) && (n[r] = e[r]);
  return n;
}, Ej = new Xw(), r1 = Oa(
  Ej
), Mj = e2(
  hv(({ children: e }, t) => {
    const [n, r] = ht(0), o = yt(null), s = yt(null), a = Qr(
      () => ({
        renderer: {
          get rendering() {
            var i;
            return (i = o.current) != null ? i : Promise.resolve();
          }
        },
        trackRendering(i) {
          o.current || (o.current = new Promise((c) => {
            s.current = c;
          })), t2(() => {
            i(), r((c) => c + 1);
          });
        }
      }),
      []
    );
    return ks(() => {
      var i;
      (i = s.current) == null || i.call(s), o.current = null;
    }, [e, n]), n2(t, () => a), null;
  })
), dd = [void 0, On];
function o1(e) {
  var t = e, {
    children: n,
    onCollision: r,
    onBeforeDragStart: o,
    onDragStart: s,
    onDragMove: a,
    onDragOver: i,
    onDragEnd: c
  } = t, l = Pj(t, [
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
  } = l, b = wn(d, Zo.plugins), x = wn(p, Zo.sensors), y = wn(
    h,
    Zo.modifiers
  ), w = Oo(o), g = Oo(s), v = Oo(i), C = Oo(a), S = Oo(c), _ = Oo(r), P = Oj(() => {
    var M;
    return (M = l.manager) != null ? M : new Xw(l);
  });
  return xn(() => {
    if (!u.current) throw new Error("Renderer not found");
    const { renderer: M, trackRendering: O } = u.current, { monitor: R } = P;
    P.renderer = M;
    const N = [
      R.addEventListener("beforedragstart", (I) => {
        const j = w.current;
        j && O(() => j(I, P));
      }),
      R.addEventListener(
        "dragstart",
        (I) => {
          var j;
          return (j = g.current) == null ? void 0 : j.call(g, I, P);
        }
      ),
      R.addEventListener("dragover", (I) => {
        const j = v.current;
        j && O(() => j(I, P));
      }),
      R.addEventListener("dragmove", (I) => {
        const j = C.current;
        j && O(() => j(I, P));
      }),
      R.addEventListener("dragend", (I) => {
        const j = S.current;
        j && O(() => j(I, P));
      }),
      R.addEventListener(
        "collision",
        (I) => {
          var j;
          return (j = _.current) == null ? void 0 : j.call(_, I, P);
        }
      )
    ];
    return () => N.forEach((I) => I());
  }, [P]), Mt(
    b,
    () => P && (P.plugins = b),
    ...dd
  ), Mt(
    x,
    () => P && (P.sensors = x),
    ...dd
  ), Mt(
    y,
    () => P && (P.modifiers = y),
    ...dd
  ), /* @__PURE__ */ f.jsxs(r1.Provider, { value: P, children: [
    /* @__PURE__ */ f.jsx(Mj, { ref: u, children: n }),
    n
  ] });
}
function Oj(e) {
  const t = yt(null);
  return t.current || (t.current = e()), J1(() => () => {
    var n;
    return (n = t.current) == null ? void 0 : n.destroy();
  }, []), t.current;
}
function Rj() {
  return da(r1);
}
function Dj(e) {
  var t;
  const n = (t = Rj()) != null ? t : void 0, [r] = ht(() => e(n));
  return r.manager !== n && (r.manager = n), ks(r.register, [n, r]), r;
}
var Nj = Object.create, s1 = Object.defineProperty, Aj = Object.getOwnPropertyDescriptor, a1 = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), _l = (e) => {
  throw TypeError(e);
}, Ij = (e, t, n) => t in e ? s1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Tj = (e) => {
  var t;
  return [, , , Nj((t = e == null ? void 0 : e[a1("metadata")]) != null ? t : null)];
}, i1 = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], c1 = (e) => e !== void 0 && typeof e != "function" ? _l("Function expected") : e, jj = (e, t, n, r, o) => ({ kind: i1[e], name: t, metadata: r, addInitializer: (s) => n._ ? _l("Already initialized") : o.push(c1(s || null)) }), $j = (e, t) => Ij(t, a1("metadata"), e[3]), Wj = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], a = s && s.length; o < a; o++) s[o].call(n);
  return r;
}, l1 = (e, t, n, r, o, s) => {
  for (var a, i, c, l, u = t & 7, d = !1, h = !1, p = 2, b = i1[u + 5], x = e[p] || (e[p] = []), y = (o = o.prototype, Aj(o, n)), w = r.length - 1; w >= 0; w--)
    c = jj(u, n, i = {}, e[3], x), c.static = d, c.private = h, l = c.access = { has: (g) => n in g }, l.get = (g) => g[n], a = (0, r[w])(y[b], c), i._ = 1, c1(a) && (y[b] = a);
  return y && s1(o, n, y), o;
}, d1 = (e, t, n) => t.has(e) || _l("Cannot " + n), Fj = (e, t, n) => (d1(e, t, "read from private field"), t.get(e)), Lj = (e, t, n) => t.has(e) ? _l("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Vj = (e, t, n, r) => (d1(e, t, "write to private field"), t.set(e, n), n), As = class Mu {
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
    return new Mu(t.x - n.x, t.y - n.y);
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
    return new Mu(t, n);
  }
}, u1, f1, Ou, Zi, Ja, Yh = class extends (Ou = vo, f1 = [tt], u1 = [tt], Ou) {
  constructor(e) {
    const t = As.from(e);
    super(t, (n, r) => As.equals(n, r)), Wj(Ja, 5, this), Lj(this, Zi, 0), this.velocity = { x: 0, y: 0 };
  }
  get delta() {
    return As.delta(this.current, this.initial);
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
    const { current: t } = this, n = As.from(e), r = {
      x: n.x - t.x,
      y: n.y - t.y
    }, o = Date.now(), s = o - Fj(this, Zi), a = (i) => Math.round(i / s * 100);
    Ze(() => {
      Vj(this, Zi, o), this.velocity = {
        x: a(r.x),
        y: a(r.y)
      }, super.current = n;
    });
  }
  reset(e = this.defaultValue) {
    super.reset(As.from(e)), this.velocity = { x: 0, y: 0 };
  }
};
Ja = Tj(Ou);
Zi = /* @__PURE__ */ new WeakMap();
l1(Ja, 2, "delta", f1, Yh);
l1(Ja, 2, "direction", u1, Yh);
$j(Ja, Yh);
var h1 = /* @__PURE__ */ ((e) => (e.Horizontal = "x", e.Vertical = "y", e))(h1 || {});
Object.values(h1);
var zj = Object.create, p1 = Object.defineProperty, Bj = Object.defineProperties, Hj = Object.getOwnPropertyDescriptor, Gj = Object.getOwnPropertyDescriptors, Sc = Object.getOwnPropertySymbols, m1 = Object.prototype.hasOwnProperty, v1 = Object.prototype.propertyIsEnumerable, Yj = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), ei = (e) => {
  throw TypeError(e);
}, Ru = (e, t, n) => t in e ? p1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, ud = (e, t) => {
  for (var n in t || (t = {}))
    m1.call(t, n) && Ru(e, n, t[n]);
  if (Sc)
    for (var n of Sc(t))
      v1.call(t, n) && Ru(e, n, t[n]);
  return e;
}, fd = (e, t) => Bj(e, Gj(t)), Uj = (e, t) => {
  var n = {};
  for (var r in e)
    m1.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Sc)
    for (var r of Sc(e))
      t.indexOf(r) < 0 && v1.call(e, r) && (n[r] = e[r]);
  return n;
}, Kj = (e) => {
  var t;
  return [, , , zj((t = void 0) != null ? t : null)];
}, g1 = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"], Zs = (e) => e !== void 0 && typeof e != "function" ? ei("Function expected") : e, qj = (e, t, n, r, o) => ({ kind: g1[e], name: t, metadata: r, addInitializer: (s) => n._ ? ei("Already initialized") : o.push(Zs(s || null)) }), Xj = (e, t) => Ru(t, Yj("metadata"), e[3]), Ei = (e, t, n, r) => {
  for (var o = 0, s = e[t >> 1], a = s && s.length; o < a; o++) t & 1 ? s[o].call(n) : r = s[o].call(n, r);
  return r;
}, b1 = (e, t, n, r, o, s) => {
  for (var a, i, c, l, u, d = t & 7, h = !1, p = !1, b = e.length + 1, x = g1[d + 5], y = e[b - 1] = [], w = e[b] || (e[b] = []), g = (o = o.prototype, Hj({ get [n]() {
    return Qs(this, s);
  }, set [n](C) {
    return Xr(this, s, C);
  } }, n)), v = r.length - 1; v >= 0; v--)
    l = qj(d, n, c = {}, e[3], w), l.static = h, l.private = p, u = l.access = { has: (C) => n in C }, u.get = (C) => C[n], u.set = (C, S) => C[n] = S, i = (0, r[v])({ get: g.get, set: g.set }, l), c._ = 1, i === void 0 ? Zs(i) && (g[x] = i) : typeof i != "object" || i === null ? ei("Object expected") : (Zs(a = i.get) && (g.get = a), Zs(a = i.set) && (g.set = a), Zs(a = i.init) && y.unshift(a));
  return g && p1(o, n, g), o;
}, y1 = (e, t, n) => t.has(e) || ei("Cannot " + n), Qs = (e, t, n) => (y1(e, t, "read from private field"), t.get(e)), Is = (e, t, n) => t.has(e) ? ei("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Xr = (e, t, n, r) => (y1(e, t, "write to private field"), t.set(e, n), n);
function Sr(e) {
  return e instanceof qh || e instanceof S1;
}
var Mi = 10, Zj = class extends It {
  constructor(e) {
    super(e);
    const t = fn(() => {
      const { dragOperation: r } = e;
      if (_a(r.activatorEvent) && Sr(r.source) && r.status.initialized) {
        const o = e.registry.plugins.get(Qa);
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
          if (!_a(r.nativeEvent) || !Sr(s.source) || !s.shape)
            return;
          const { actions: a, collisionObserver: i, registry: c } = o, { by: l } = r;
          if (!l)
            return;
          const u = Qj(l), { source: d, target: h } = s, { center: p } = s.shape.current, b = [], x = [];
          Ze(() => {
            for (const S of c.droppables) {
              const { id: _ } = S;
              if (!S.accepts(d) || _ === (h == null ? void 0 : h.id) && Sr(S) || !S.element)
                continue;
              let P = S.shape;
              const M = new Tn(S.element, {
                getBoundingClientRect: (O) => Ca(O, void 0, 0.2)
              });
              !M.height || !M.width || (u == "down" && p.y + Mi < M.center.y || u == "up" && p.y - Mi > M.center.y || u == "left" && p.x - Mi > M.center.x || u == "right" && p.x + Mi < M.center.x) && (b.push(S), S.shape = M, x.push(() => S.shape = P));
            }
          }), r.preventDefault(), i.disable();
          const y = i.computeCollisions(
            b,
            MT
          );
          Ze(() => x.forEach((S) => S()));
          const [w] = y;
          if (!w)
            return;
          const { id: g } = w, { index: v, group: C } = d.sortable;
          a.setDropTarget(g).then(() => {
            const { source: S, target: _, shape: P } = s;
            if (!S || !Sr(S) || !P)
              return;
            const {
              index: M,
              group: O,
              target: R
            } = S.sortable, N = v !== M || C !== O, I = N ? R : _ == null ? void 0 : _.element;
            if (!I) return;
            ww(I);
            const j = new Tn(I);
            if (!j)
              return;
            const V = Wn.delta(
              j,
              Wn.from(P.current.boundingRectangle),
              S.alignment
            );
            a.move({
              by: V
            }), N ? a.setDropTarget(S.id).then(() => i.enable()) : i.enable();
          });
        });
      }
    );
    this.destroy = () => {
      n(), t();
    };
  }
};
function Qj(e) {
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
var Jj = Object.defineProperty, e3 = Object.defineProperties, t3 = Object.getOwnPropertyDescriptors, nv = Object.getOwnPropertySymbols, n3 = Object.prototype.hasOwnProperty, r3 = Object.prototype.propertyIsEnumerable, rv = (e, t, n) => t in e ? Jj(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Ro = (e, t) => {
  for (var n in t || (t = {}))
    n3.call(t, n) && rv(e, n, t[n]);
  if (nv)
    for (var n of nv(t))
      r3.call(t, n) && rv(e, n, t[n]);
  return e;
}, Do = (e, t) => e3(e, t3(t));
function o3(e, t, n) {
  if (t === n)
    return e;
  const r = e.slice();
  return r.splice(n, 0, r.splice(t, 1)[0]), r;
}
function Oi(e, t) {
  const n = String(t);
  return Object.prototype.hasOwnProperty.call(e, n) ? n : void 0;
}
function hd(e) {
  return "initialIndex" in e && typeof e.initialIndex == "number" && "index" in e && typeof e.index == "number";
}
function s3(e, t, n) {
  var r, o;
  const { source: s, target: a, canceled: i } = t.operation;
  if (!s || !a || i)
    return "preventDefault" in t && t.preventDefault(), e;
  const c = (v, C) => v === C || v !== null && typeof v == "object" && "id" in v && v.id === C;
  if (Array.isArray(e)) {
    const v = e.findIndex((S) => c(S, s.id)), C = e.findIndex((S) => c(S, a.id));
    if (v === -1 || C === -1) {
      if (hd(s)) {
        const S = s.initialIndex, _ = s.index;
        return S === _ || S < 0 || S >= e.length ? ("preventDefault" in t && t.preventDefault(), e) : n(e, S, _);
      }
      return e;
    }
    if (!i && "index" in s && typeof s.index == "number") {
      const S = s.index;
      if (S !== v)
        return n(e, v, S);
    }
    return n(e, v, C);
  }
  const l = Object.entries(e);
  let u = -1, d, h = -1, p;
  for (const [v, C] of l)
    if (u === -1 && (u = C.findIndex((S) => c(S, s.id)), u !== -1 && (d = v)), h === -1 && (h = C.findIndex((S) => c(S, a.id)), h !== -1 && (p = v)), u !== -1 && h !== -1)
      break;
  if (u === -1 && hd(s)) {
    const v = s.initialGroup == null ? void 0 : Oi(e, s.initialGroup), C = s.initialIndex, S = s.group == null ? void 0 : Oi(e, s.group), _ = s.index;
    if (v == null || S == null || v === S && C === _)
      return "preventDefault" in t && t.preventDefault(), e;
    if (v === S)
      return Do(Ro({}, e), {
        [v]: n(e[v], C, _)
      });
    const P = e[v][C];
    return Do(Ro({}, e), {
      [v]: [
        ...e[v].slice(0, C),
        ...e[v].slice(C + 1)
      ],
      [S]: [
        ...e[S].slice(0, _),
        P,
        ...e[S].slice(_)
      ]
    });
  }
  if (!s.manager) return e;
  const { dragOperation: b } = s.manager, x = (o = (r = b.shape) == null ? void 0 : r.current.center) != null ? o : b.position.current;
  if (p == null) {
    const v = Oi(e, a.id);
    if (v != null) {
      const C = a.shape && x.y > a.shape.center.y ? e[v].length : 0;
      p = v, h = C;
    }
  }
  if (d == null || p == null || d === p && u === h) {
    if (d != null && d === p && u === h && hd(s)) {
      const v = s.group == null ? void 0 : Oi(e, s.group), C = s.group != null && v !== d, S = s.index !== u;
      if (C || S) {
        const _ = s.group == null ? d : v;
        if (_ != null) {
          if (d === _)
            return Do(Ro({}, e), {
              [d]: n(
                e[d],
                u,
                s.index
              )
            });
          const P = e[d][u];
          return Do(Ro({}, e), {
            [d]: [
              ...e[d].slice(0, u),
              ...e[d].slice(u + 1)
            ],
            [_]: [
              ...e[_].slice(0, s.index),
              P,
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
  const w = a.shape && Math.round(x.y) > Math.round(a.shape.center.y) ? 1 : 0, g = e[d][u];
  return Do(Ro({}, e), {
    [d]: [
      ...e[d].slice(0, u),
      ...e[d].slice(u + 1)
    ],
    [p]: [
      ...e[p].slice(0, h + w),
      g,
      ...e[p].slice(h + w)
    ]
  });
}
function a3(e, t) {
  return s3(e, t, o3);
}
function ov(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [, n] of e)
    for (const r of n)
      t.set(r.id, r.index);
  return t;
}
function sv(e, t, n) {
  var r;
  for (const [o, s] of t)
    for (const a of s) {
      const i = e.get(a.id);
      if (a.index !== i || a.group !== o || !((r = n.get(o)) != null && r.has(a)))
        return !0;
    }
  return !1;
}
var av = "__default__", i3 = class extends It {
  constructor(e) {
    super(e);
    const t = () => {
      const r = /* @__PURE__ */ new Map();
      for (const o of e.registry.droppables)
        if (o instanceof qh) {
          const { sortable: s } = o, { group: a } = s;
          let i = r.get(a);
          i || (i = /* @__PURE__ */ new Set(), r.set(a, i)), i.add(s);
        }
      return r;
    }, n = [
      e.monitor.addEventListener("dragover", (r, o) => {
        if (this.disabled)
          return;
        const { dragOperation: s } = o, { source: a, target: i } = s;
        if (!Sr(a) || !Sr(i) || a.sortable === i.sortable)
          return;
        const c = t(), l = ov(c), u = a.sortable.group === i.sortable.group, d = c.get(a.sortable.group), h = u ? d : c.get(i.sortable.group);
        !d || !h || queueMicrotask(() => {
          r.defaultPrevented || o.renderer.rendering.then(() => {
            var p, b;
            const x = t();
            if (sv(l, c, x))
              return;
            const y = a.sortable.element, w = i.sortable.element;
            if (!w || !y || !u && i.id === a.sortable.group)
              return;
            const g = Ri(d), v = u ? g : Ri(h), C = (p = a.sortable.group) != null ? p : av, S = (b = i.sortable.group) != null ? b : av, _ = {
              [C]: g,
              [S]: v
            }, P = a3(_, r);
            if (_ === P) return;
            const M = P[S].indexOf(a.sortable), O = P[S].indexOf(i.sortable);
            o.collisionObserver.disable(), iv(y, M, w, O), Ze(() => {
              for (const [R, N] of P[C].entries())
                N.index = R;
              if (!u)
                for (const [R, N] of P[S].entries())
                  N.group = i.sortable.group, N.index = R;
            }), o.actions.setDropTarget(a.id).then(() => o.collisionObserver.enable());
          });
        });
      }),
      e.monitor.addEventListener("dragend", (r, o) => {
        if (!r.canceled)
          return;
        const { dragOperation: s } = o, { source: a } = s;
        Sr(a) && (a.sortable.initialIndex === a.sortable.index && a.sortable.initialGroup === a.sortable.group || queueMicrotask(() => {
          const i = t(), c = ov(i), l = i.get(
            a.sortable.initialGroup
          );
          l && o.renderer.rendering.then(() => {
            const u = t();
            if (sv(c, i, u))
              return;
            const d = Ri(l), h = Ri(
              l,
              l3
            ), p = a.sortable.element, b = h.indexOf(a.sortable), x = d[b], y = x == null ? void 0 : x.element;
            !x || !y || !p || (iv(p, x.index, y, a.index), Ze(() => {
              for (const w of i.values()) {
                const g = Array.from(w).values();
                for (const v of g)
                  v.index = v.initialIndex, v.group = v.initialGroup;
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
function iv(e, t, n, r) {
  const o = r < t ? "afterend" : "beforebegin";
  n.insertAdjacentElement(o, e);
}
function c3(e, t) {
  return e.index - t.index;
}
function l3(e, t) {
  return e.initialIndex - t.initialIndex;
}
function Ri(e, t = c3) {
  return Array.from(e).sort(t);
}
var cv = [
  Zj,
  i3
], x1 = {
  duration: 250,
  easing: "cubic-bezier(0.25, 1, 0.5, 1)",
  idle: !1
};
function lv(e) {
  var t, n;
  return typeof e == "boolean" ? {
    draggable: e,
    droppable: e
  } : {
    draggable: (t = e == null ? void 0 : e.draggable) != null ? t : !1,
    droppable: (n = e == null ? void 0 : e.droppable) != null ? n : !1
  };
}
var Di = new d5(), w1, C1, _r, Uh, Js, ea, Kh, Bo;
C1 = [Ne], w1 = [Ne];
var kl = class {
  constructor(e, t) {
    Is(this, Uh, Ei(_r, 8, this)), Ei(_r, 11, this), Is(this, Js), Is(this, ea), Is(this, Kh, Ei(_r, 12, this)), Ei(_r, 15, this), Is(this, Bo), this.register = () => (Ze(() => {
      var b, x;
      (b = this.manager) == null || b.registry.register(this.droppable), (x = this.manager) == null || x.registry.register(this.draggable);
    }), () => this.unregister()), this.unregister = () => {
      Ze(() => {
        var b, x;
        (b = this.manager) == null || b.registry.unregister(this.droppable), (x = this.manager) == null || x.registry.unregister(this.draggable);
      });
    }, this.destroy = () => {
      Ze(() => {
        this.droppable.destroy(), this.draggable.destroy();
      });
    };
    var n = e, {
      effects: r = () => [],
      disabled: o,
      group: s,
      index: a,
      sensors: i,
      type: c,
      transition: l = x1,
      plugins: u
    } = n, d = Uj(n, [
      "effects",
      "disabled",
      "group",
      "index",
      "sensors",
      "type",
      "transition",
      "plugins"
    ]);
    const h = wn(u, cv), p = lv(o);
    this.droppable = new qh(
      fd(ud({}, d), { disabled: p.droppable }),
      t,
      this
    ), this.draggable = new S1(
      fd(ud({}, d), {
        disabled: p.draggable,
        plugins: h,
        effects: () => [
          () => {
            var b, x, y;
            const w = (b = this.manager) == null ? void 0 : b.dragOperation.status;
            w != null && w.initializing && this.id === ((y = (x = this.manager) == null ? void 0 : x.dragOperation.source) == null ? void 0 : y.id) && Di.clear(this.manager), w != null && w.dragging && Di.set(
              this.manager,
              this.id,
              De(() => ({
                initialIndex: this.index,
                initialGroup: this.group
              }))
            );
          },
          () => {
            const { index: b, group: x, manager: y } = this, w = Qs(this, ea), g = Qs(this, Js);
            (b !== w || x !== g) && (Xr(this, ea, b), Xr(this, Js, x), this.animate());
          },
          () => {
            var b, x;
            const { target: y } = this, { isDragSource: w } = this.draggable;
            ((x = (b = this.draggable.pluginConfig(Vw)) == null ? void 0 : b.feedback) != null ? x : "default") === "move" && w && (this.droppable.disabled = !y);
          },
          ...r()
        ],
        type: c,
        sensors: i
      }),
      t,
      this
    ), Xr(this, Bo, d.element), this.manager = t, this.index = a, Xr(this, ea, a), this.group = s, Xr(this, Js, s), this.type = c, this.transition = l;
  }
  get initialIndex() {
    var e, t;
    return (t = (e = Di.get(this.manager, this.id)) == null ? void 0 : e.initialIndex) != null ? t : this.index;
  }
  get initialGroup() {
    var e, t;
    return (t = (e = Di.get(this.manager, this.id)) == null ? void 0 : e.initialGroup) != null ? t : this.group;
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
        const a = {
          x: n.boundingRectangle.left - s.boundingRectangle.left,
          y: n.boundingRectangle.top - s.boundingRectangle.top
        }, { translate: i } = Gn(o), c = Ym(o, i, !1), l = Ym(o, i);
        if (a.x || a.y) {
          const u = Dh(tn(o)) ? fd(ud({}, t), { duration: 0 }) : t;
          Cw({
            element: o,
            keyframes: {
              translate: [
                `${c.x + a.x}px ${c.y + a.y}px ${c.z}`,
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
    Ze(() => {
      this.draggable.manager = e, this.droppable.manager = e;
    });
  }
  set element(e) {
    Ze(() => {
      const t = Qs(this, Bo), n = this.droppable.element, r = this.draggable.element;
      (!n || n === t) && (this.droppable.element = e), (!r || r === t) && (this.draggable.element = e), Xr(this, Bo, e);
    });
  }
  get element() {
    var e, t;
    const n = Qs(this, Bo);
    if (n)
      return (t = (e = fu.get(n)) != null ? e : n) != null ? t : this.droppable.element;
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
    this.draggable.plugins = wn(e, cv);
  }
  set disabled(e) {
    const t = lv(e);
    Ze(() => {
      this.droppable.disabled = t.droppable, this.draggable.disabled = t.draggable;
    });
  }
  set data(e) {
    Ze(() => {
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
    this.droppable.collisionDetector = e ?? Sw;
  }
  set alignment(e) {
    this.draggable.alignment = e;
  }
  get alignment() {
    return this.draggable.alignment;
  }
  set type(e) {
    Ze(() => {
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
_r = Kj();
Uh = /* @__PURE__ */ new WeakMap();
Js = /* @__PURE__ */ new WeakMap();
ea = /* @__PURE__ */ new WeakMap();
Kh = /* @__PURE__ */ new WeakMap();
Bo = /* @__PURE__ */ new WeakMap();
b1(_r, 4, "index", C1, kl, Uh);
b1(_r, 4, "group", w1, kl, Kh);
Xj(_r, kl);
var S1 = class extends Sl {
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
}, qh = class extends Gh {
  constructor(e, t, n) {
    super(e, t), this.sortable = n;
  }
  get index() {
    return this.sortable.index;
  }
  get group() {
    return this.sortable.group;
  }
}, d3 = Object.defineProperty, u3 = Object.defineProperties, f3 = Object.getOwnPropertyDescriptors, dv = Object.getOwnPropertySymbols, h3 = Object.prototype.hasOwnProperty, p3 = Object.prototype.propertyIsEnumerable, uv = (e, t, n) => t in e ? d3(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, pd = (e, t) => {
  for (var n in t || (t = {}))
    h3.call(t, n) && uv(e, n, t[n]);
  if (dv)
    for (var n of dv(t))
      p3.call(t, n) && uv(e, n, t[n]);
  return e;
}, m3 = (e, t) => u3(e, f3(t));
function _1(e) {
  const {
    accept: t,
    collisionDetector: n,
    collisionPriority: r,
    id: o,
    data: s,
    element: a,
    handle: i,
    index: c,
    group: l,
    disabled: u,
    modifiers: d,
    sensors: h,
    target: p,
    type: b,
    plugins: x
  } = e, y = pd(pd({}, x1), e.transition), w = Dj((v) => new kl(
    m3(pd({}, e), {
      transition: y,
      register: !1,
      handle: la(i),
      element: la(a),
      target: la(p)
    }),
    v
  )), g = Cj(w, v3);
  return Mt(o, () => w.id = o), ks(() => {
    Ze(() => {
      w.group = l, w.index = c;
    });
  }, [w, l, c]), Mt(b, () => w.type = b), Mt(
    t,
    () => w.accept = t,
    void 0,
    On
  ), Mt(s, () => s && (w.data = s)), Mt(
    c,
    () => {
      var v;
      (v = w.manager) != null && v.dragOperation.status.idle && (y != null && y.idle) && w.refreshShape();
    },
    Sj
  ), ld(i, (v) => w.handle = v), ld(a, (v) => w.element = v), ld(p, (v) => w.target = v), Mt(
    u,
    () => w.disabled = u ?? !1,
    void 0,
    On
  ), Mt(
    h,
    () => w.sensors = h,
    void 0,
    On
  ), Mt(
    n,
    () => w.collisionDetector = n
  ), Mt(
    r,
    () => w.collisionPriority = r
  ), Mt(
    x,
    () => w.plugins = x,
    void 0,
    On
  ), Mt(
    y,
    () => w.transition = y,
    void 0,
    On
  ), Mt(
    d,
    () => w.modifiers = d,
    void 0,
    On
  ), Mt(
    e.alignment,
    () => w.alignment = e.alignment
  ), {
    sortable: g,
    get isDragging() {
      return g.isDragging;
    },
    get isDropping() {
      return g.isDropping;
    },
    get isDragSource() {
      return g.isDragSource;
    },
    get isDropTarget() {
      return g.isDropTarget;
    },
    handleRef: Me(
      (v) => {
        w.handle = v ?? void 0;
      },
      [w]
    ),
    ref: Me(
      (v) => {
        var C, S;
        !v && ((C = w.element) != null && C.isConnected) && !((S = w.manager) != null && S.dragOperation.status.idle) || (w.element = v ?? void 0);
      },
      [w]
    ),
    sourceRef: Me(
      (v) => {
        var C, S;
        !v && ((C = w.source) != null && C.isConnected) && !((S = w.manager) != null && S.dragOperation.status.idle) || (w.source = v ?? void 0);
      },
      [w]
    ),
    targetRef: Me(
      (v) => {
        var C, S;
        !v && ((C = w.target) != null && C.isConnected) && !((S = w.manager) != null && S.dragOperation.status.idle) || (w.target = v ?? void 0);
      },
      [w]
    )
  };
}
function v3(e, t, n) {
  return !!(e === "isDragSource" && !n && t);
}
const k1 = k.createContext(null), g3 = () => {
  const e = k.useContext(k1);
  if (!e)
    throw new Error("Sortable.Item must be rendered inside Sortable.Container");
  return e;
}, b3 = (e) => by(e, "Sortable.Container");
function y3({
  value: e,
  onValueChange: t,
  getItemValue: n = b3,
  disabled: r = !1,
  className: o,
  children: s
}, a) {
  const i = k.useMemo(
    () => e.map((u) => n(u)),
    [e, n]
  ), c = k.useMemo(() => {
    const u = /* @__PURE__ */ new Map();
    i.forEach((p, b) => u.set(p, b));
    const d = (p) => u.get(p) ?? -1;
    return { getIndex: d, moveItem: (p, b) => {
      const x = d(p), y = x + b;
      if (x < 0 || y < 0 || y >= e.length)
        return;
      const w = [...e], [g] = w.splice(x, 1);
      g !== void 0 && (w.splice(y, 0, g), t(w));
    }, count: i.length, disabled: r };
  }, [i, e, t, r]), l = (u) => {
    const d = UI(i, u);
    if (d === i)
      return;
    const h = /* @__PURE__ */ new Map();
    e.forEach((b) => h.set(n(b), b));
    const p = [];
    d.forEach((b) => {
      const x = h.get(b);
      x !== void 0 && p.push(x);
    }), t(p);
  };
  return /* @__PURE__ */ f.jsx(k1.Provider, { value: c, children: /* @__PURE__ */ f.jsx(o1, { onDragEnd: l, children: /* @__PURE__ */ f.jsx("ul", { ref: a, className: A("gap-xs flex flex-col", o), children: s }) }) });
}
const P1 = k.forwardRef(y3);
P1.displayName = "Sortable.Container";
const E1 = k.forwardRef(
  ({
    value: e,
    disabled: t = !1,
    showMoveButtons: n = !0,
    actions: r,
    ariaLabels: o,
    className: s,
    children: a
  }, i) => {
    const {
      getIndex: c,
      moveItem: l,
      count: u,
      disabled: d
    } = g3(), h = c(e), p = t || d, { ref: b, isDragging: x } = _1({
      id: e,
      index: h,
      disabled: p
    }), y = (o == null ? void 0 : o.moveUp) ?? "Move up", w = (o == null ? void 0 : o.moveDown) ?? "Move down";
    return /* @__PURE__ */ f.jsxs(
      "li",
      {
        ref: (g) => {
          b(g), typeof i == "function" ? i(g) : i && (i.current = g);
        },
        "data-dragging": x || void 0,
        className: A(
          `rounded-sm p-2 gap-xxs border-interactive-default bg-surface-primary
          hover:border-interactive-hover flex cursor-grab items-center border
          transition-colors`,
          s
        ),
        children: [
          /* @__PURE__ */ f.jsx(vv, { size: 16, className: "text-shape-light" }),
          /* @__PURE__ */ f.jsx("div", { className: "min-w-0 flex-1", children: a }),
          (n || r) && /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex shrink-0 items-center", children: [
            n && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
              /* @__PURE__ */ f.jsx(Qt, { content: y, disableHoverableContent: !0, children: /* @__PURE__ */ f.jsx(
                qe,
                {
                  intent: "tertiary",
                  size: "icon",
                  icon: g2,
                  "aria-label": y,
                  className: "h-6 w-6",
                  disabled: p || h <= 0,
                  onClick: () => l(e, -1)
                }
              ) }),
              /* @__PURE__ */ f.jsx(Qt, { content: w, disableHoverableContent: !0, children: /* @__PURE__ */ f.jsx(
                qe,
                {
                  intent: "tertiary",
                  size: "icon",
                  icon: Ra,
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
E1.displayName = "Sortable.Item";
const c6 = {
  Container: P1,
  Item: E1
}, x3 = ge(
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
), w3 = ge("h-2 w-2 rounded-full", {
  variants: {
    indicator: {
      valid: "bg-shape-accent-lime-soft",
      invalid: "bg-shape-light"
    }
  }
}), l6 = ({
  children: e,
  className: t,
  level: n,
  customColor: r,
  size: o = "md",
  onRemove: s,
  indicator: a
}) => {
  const i = !!a;
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      className: A(
        x3({
          size: o,
          hasRemove: !!s,
          hasIndicator: i,
          level: a ? void 0 : n,
          indicator: a
        }),
        t
      ),
      style: !a && r ? {
        backgroundColor: `var(${r})`
      } : void 0,
      children: [
        i && a && /* @__PURE__ */ f.jsx("div", { className: w3({ indicator: a }) }),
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
}, C3 = k.forwardRef(
  ({
    className: e,
    steps: t,
    currentStep: n,
    showLabels: r = !0,
    variant: o = "linear",
    ...s
  }, a) => {
    const i = k.useMemo(() => n !== void 0 ? t.map((c, l) => ({
      ...c,
      status: l < n ? "completed" : l === n ? "active" : "upcoming"
    })) : t, [t, n]);
    return o === "radial" ? /* @__PURE__ */ f.jsx(
      M1,
      {
        ref: a,
        className: e,
        steps: i,
        currentStep: n,
        showLabels: r,
        ...s
      }
    ) : /* @__PURE__ */ f.jsxs("div", { ref: a, className: A("px-xxl w-full", e), ...s, children: [
      /* @__PURE__ */ f.jsx("div", { className: "gap-sm flex items-center", children: i.map((c, l) => /* @__PURE__ */ f.jsxs(k.Fragment, { children: [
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
                    pv,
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
        l < i.length - 1 && /* @__PURE__ */ f.jsx(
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
), M1 = k.forwardRef(({ className: e, steps: t, currentStep: n, ...r }, o) => {
  const s = t.length, a = n !== void 0 ? n : t.findIndex((p) => p.status === "active"), i = Math.max(
    0,
    Math.min(a, s - 1)
  ), c = t[i] || t[0], l = s > 0 ? (i + 1) / s * 100 : 0, u = 2 * Math.PI * 24, d = u, h = u - l / 100 * u;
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
                children: i + 1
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
M1.displayName = "RadialStepper";
C3.displayName = "Stepper";
const S3 = m.forwardRef(({ className: e, label: t, id: n, ...r }, o) => {
  const s = n || (t ? `switch-${t}` : void 0), a = /* @__PURE__ */ f.jsx(
    lM,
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
        uM,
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
    a,
    /* @__PURE__ */ f.jsx(
      "label",
      {
        htmlFor: s,
        className: "text-body-primary font-semibold cursor-pointer select-none",
        children: t
      }
    )
  ] }) : a;
});
S3.displayName = "Switch";
const Du = {
  loading: !1,
  loadingText: "ローディング中…"
}, O1 = k.createContext(
  Du
), R1 = () => k.useContext(O1), _3 = k.forwardRef(
  ({
    className: e,
    children: t,
    loading: n = Du.loading,
    loadingText: r = Du.loadingText,
    ...o
  }, s) => {
    const a = {
      loading: n,
      loadingText: r
    };
    return /* @__PURE__ */ f.jsx(O1.Provider, { value: a, children: /* @__PURE__ */ f.jsx(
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
_3.displayName = "Table";
const k3 = k.forwardRef(
  ({ className: e, loading: t, children: n, ...r }, o) => {
    const { loading: s } = R1(), a = t ?? s;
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
          a && /* @__PURE__ */ f.jsx("tr", { children: /* @__PURE__ */ f.jsx("td", { colSpan: 100, className: "p-0 h-0", children: /* @__PURE__ */ f.jsx(
            il.Linear,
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
k3.displayName = "TableHeader";
const D1 = k.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx("tr", { ref: r, ...n, children: /* @__PURE__ */ f.jsx("td", { colSpan: 100, className: "p-0", children: /* @__PURE__ */ f.jsx(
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
D1.displayName = "TableCoverMessage";
const P3 = k.forwardRef(
  ({
    className: e,
    loading: t,
    loadingText: n,
    children: r,
    ...o
  }, s) => {
    const { loading: a, loadingText: i } = R1(), c = t ?? a, l = n ?? i;
    return /* @__PURE__ */ f.jsx("tbody", { ref: s, className: e, ...o, children: c ? /* @__PURE__ */ f.jsx(D1, { className: "text-body-secondary", children: l }) : r });
  }
);
P3.displayName = "TableBody";
const E3 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  "tfoot",
  {
    ref: n,
    className: A("bg-surface-secondary font-medium border-t", e),
    ...t
  }
));
E3.displayName = "TableFooter";
const M3 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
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
M3.displayName = "TableRow";
const O3 = k.forwardRef(({ className: e, children: t, ...n }, r) => /* @__PURE__ */ f.jsx(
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
O3.displayName = "TableHead";
const R3 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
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
R3.displayName = "TableCell";
const D3 = k.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ f.jsx(
  "caption",
  {
    ref: n,
    className: A("text-body-primary mt-md text-sm", e),
    ...t
  }
));
D3.displayName = "TableCaption";
const d6 = k.forwardRef(({ sortOrder: e, className: t, ...n }, r) => /* @__PURE__ */ f.jsxs(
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
)), N3 = k.forwardRef(({ forceVisible: e = !1, className: t, children: n }, r) => /* @__PURE__ */ f.jsx(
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
N3.displayName = "TableRowOverlay";
const A3 = ge("inline-flex", {
  variants: {
    size: {
      normal: "h-12 max-md:h-10",
      small: "h-10"
    }
  },
  defaultVariants: {
    size: "normal"
  }
}), I3 = ge(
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
), T3 = ge(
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
function j3() {
  const [e, t] = k.useState(
    () => typeof window < "u" && window.matchMedia("(pointer: fine)").matches
  );
  return k.useEffect(() => {
    const n = window.matchMedia("(pointer: fine)"), r = () => t(n.matches);
    return n.addEventListener("change", r), () => n.removeEventListener("change", r);
  }, []), e;
}
function $3(e) {
  const t = [];
  return k.Children.forEach(e, (n) => {
    k.isValidElement(n) && n.type === N1 && t.push(n);
  }), t;
}
const W3 = k.forwardRef(({ className: e, size: t, children: n, moreLabel: r, ...o }, s) => {
  const a = t ?? "normal", i = j3(), c = k.useRef(null), l = k.useRef(null), u = k.useRef(/* @__PURE__ */ new Map()), d = k.useRef(/* @__PURE__ */ new Map()), {
    hasOverflow: h,
    startShadow: p,
    endShadow: b
  } = a0(c), x = k.useMemo(() => $3(n), [n]), [y, w] = k.useState(x.length), [g, v] = k.useState(!1), C = k.useCallback(() => {
    if (!i) {
      w(x.length), v(!0);
      return;
    }
    const N = c.current;
    if (!N) return;
    u.current.forEach((z, B) => {
      const T = z.offsetWidth;
      T > 0 && d.current.set(B, T);
    });
    const I = N.clientWidth, j = l.current, V = j ? j.offsetWidth + 8 : 80;
    let L = 0;
    for (const z of x)
      L += d.current.get(z.props.value) ?? 0;
    if (L <= I) {
      w(x.length), v(!0);
      return;
    }
    let D = 0, G = 0;
    for (const z of x) {
      const B = d.current.get(z.props.value) ?? 0;
      if (D + B + V <= I)
        D += B, G++;
      else
        break;
    }
    w(Math.max(G, 1)), v(!0);
  }, [x, i]);
  k.useEffect(() => {
    const N = c.current;
    if (!N) return;
    const I = new ResizeObserver(() => {
      C();
    });
    return I.observe(N), C(), () => I.disconnect();
  }, [C]);
  const S = o.value ?? o.defaultValue, _ = x.map((N) => N.props.value).join(`
`);
  k.useEffect(() => {
    if (i) return;
    const N = c.current;
    if (!N) return;
    const I = () => {
      const V = N.querySelector('[role="tab"][data-state="active"]');
      if (!V) return;
      const L = N.getBoundingClientRect(), D = V.getBoundingClientRect();
      D.left < L.left ? N.scrollLeft += D.left - L.left : D.right > L.right && (N.scrollLeft += D.right - L.right);
    }, j = new ResizeObserver(I);
    return u.current.forEach((V) => j.observe(V)), () => j.disconnect();
  }, [S, i, _]);
  const P = x.slice(y), M = P.length > 0, O = P.some(
    (N) => N.props.value === S
  ), R = r ?? ((N) => `${N} more`);
  return /* @__PURE__ */ f.jsxs(
    gM,
    {
      ref: s,
      className: A("relative w-full", e),
      ...o,
      children: [
        /* @__PURE__ */ f.jsxs(
          yM,
          {
            ref: c,
            className: A(
              A3({ size: a }),
              "w-full",
              !i && `overflow-x-auto [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden`
            ),
            role: "tablist",
            children: [
              x.map(
                (N, I) => k.cloneElement(N, {
                  key: N.props.value,
                  size: a,
                  ref: (j) => {
                    j ? u.current.set(N.props.value, j) : u.current.delete(N.props.value);
                  },
                  className: A(
                    N.props.className,
                    g && I >= y && "hidden"
                  )
                })
              ),
              M && g && /* @__PURE__ */ f.jsx("div", { ref: l, className: "inline-flex shrink-0", children: /* @__PURE__ */ f.jsxs(sl, { children: [
                /* @__PURE__ */ f.jsx(al, { asChild: !0, children: /* @__PURE__ */ f.jsxs(
                  "button",
                  {
                    type: "button",
                    className: A(
                      T3({ size: a }),
                      O && "font-bold text-interactive-primary-default"
                    ),
                    children: [
                      /* @__PURE__ */ f.jsx(
                        mv,
                        {
                          size: a === "small" ? 16 : 20,
                          className: "mr-xxs"
                        }
                      ),
                      R(P.length)
                    ]
                  }
                ) }),
                /* @__PURE__ */ f.jsx(ol, { align: "end", size: "sm", children: P.map((N) => {
                  const { value: I, disabled: j, asChild: V, children: L } = N.props, D = A(
                    I === S && "font-bold text-interactive-primary-default"
                  );
                  return V && k.isValidElement(L) ? /* @__PURE__ */ f.jsx(
                    sc,
                    {
                      disabled: j ?? !1,
                      asChild: !0,
                      className: D,
                      children: L
                    },
                    I
                  ) : /* @__PURE__ */ f.jsx(
                    sc,
                    {
                      disabled: j ?? !1,
                      onSelect: () => {
                        o.onValueChange && o.onValueChange(I);
                      },
                      className: D,
                      children: L
                    },
                    I
                  );
                }) })
              ] }) })
            ]
          }
        ),
        !i && h && /* @__PURE__ */ f.jsx(i0, { startShadow: p, endShadow: b })
      ]
    }
  );
});
W3.displayName = "TabBar";
const N1 = k.forwardRef(({ className: e, size: t, ...n }, r) => {
  const o = t ?? "normal";
  return /* @__PURE__ */ f.jsx(
    wM,
    {
      ref: r,
      className: A(I3({ size: o }), e),
      ...n
    }
  );
});
N1.displayName = "Tab";
const F3 = ge(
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
), L3 = k.forwardRef(
  ({
    invalid: e,
    className: t,
    characterLimit: n = 0,
    showCharacterLimit: r = !0,
    ...o
  }, s) => {
    const {
      onKeyDown: a,
      onKeyUp: i,
      onCompositionStart: c,
      onCompositionEnd: l,
      onChange: u,
      value: d,
      ...h
    } = o, [p, b] = ht(o.value);
    xn(() => {
      b(o.value);
    }, [o.value]);
    const { compositionHandlers: x, guardKeyHandler: y } = dl(), w = (C) => {
      x.onCompositionStart(C), c == null || c(C);
    }, g = (C) => {
      x.onCompositionEnd(C), l == null || l(C);
    }, v = (C) => {
      if (n && C.target.value.length > n) {
        C.preventDefault();
        return;
      }
      b(C.target.value), u && u(C);
    };
    return /* @__PURE__ */ f.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ f.jsx(
        "textarea",
        {
          ref: s,
          className: A(F3({ invalid: e }), t),
          ...h,
          value: p,
          onChange: v,
          onKeyDown: y(a),
          onKeyUp: y(i),
          onCompositionStart: w,
          onCompositionEnd: g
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
L3.displayName = "TextArea";
const u6 = ({
  message: e,
  title: t,
  isOpen: n,
  onClose: r,
  level: o
}) => /* @__PURE__ */ f.jsx(
  IM,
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
            xv,
            {
              className: "h-md text-shape-status-success w-md"
            }
          ),
          o === "error" && /* @__PURE__ */ f.jsx(
            up,
            {
              className: "h-md text-shape-status-alert w-md"
            }
          ),
          o === "warning" && /* @__PURE__ */ f.jsx(
            up,
            {
              className: "h-md text-shape-status-warning w-md"
            }
          ),
          o === "info" && /* @__PURE__ */ f.jsx(Ni, { className: "h-md text-shape-status-info w-md" })
        ] }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          t && /* @__PURE__ */ f.jsx(
            FM,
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
          /* @__PURE__ */ f.jsx(LM, { children: /* @__PURE__ */ f.jsx("p", { className: "text-md -my-1", children: e }) })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { children: /* @__PURE__ */ f.jsx(zM, { asChild: !0, altText: "Close", children: /* @__PURE__ */ f.jsx("button", { onClick: r, className: "block", children: /* @__PURE__ */ f.jsx($u, { className: "h-md text-body-primary w-md" }) }) }) })
    ] })
  }
), f6 = ({
  children: e,
  swipeDirection: t = "right",
  ...n
}) => /* @__PURE__ */ f.jsxs(kM, { swipeDirection: t, ...n, children: [
  e,
  /* @__PURE__ */ f.jsx(
    MM,
    {
      className: `gap-md bottom-0 right-0 m-0 z-toast fixed flex max-w-[100vw]
          flex-col p-[var(--viewport-padding)] [--viewport-padding:_16px]`
    }
  )
] }), Nu = (e) => e.valueKey !== void 0, Au = (e, t) => e.element.compareDocumentPosition(t.element) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1, V3 = (e) => {
  const t = /* @__PURE__ */ new Map();
  e.forEach((o) => {
    const s = t.get(o.parentKey);
    s ? s.push(o) : t.set(o.parentKey, [o]);
  });
  const n = /* @__PURE__ */ new Map(), r = (o) => {
    const s = [];
    (t.get(o.key) ?? []).forEach((i) => {
      i.kind === "group" ? s.push(...r(i)) : Nu(i) && s.push(i);
    });
    const a = s.length === 0 && Nu(o) ? [o] : s;
    return n.set(o.key, a), a;
  };
  return (t.get(null) ?? []).forEach((o) => {
    o.kind === "group" && r(o);
  }), n;
}, z3 = (e, t) => {
  const n = e.filter((a) => !a.disabled), r = (a) => a.filter((i) => t(i.valueKey)).length, o = r(e);
  return { state: o === 0 ? "none" : o === e.length || n.length > 0 && r(n) === n.length ? "all" : "some", selectable: n.length > 0 };
}, B3 = 600, H3 = 2e3, G3 = 300, Xh = "data-dnd-placeholder", as = (e, t) => Array.from(e.children).filter(
  (n) => n !== t && !n.hasAttribute(Xh)
), Zh = (e, t) => {
  let n = e.nextElementSibling;
  for (; n && (n === t || n.hasAttribute(Xh)); )
    n = n.nextElementSibling;
  return n;
}, A1 = (e, t, n) => {
  Array.from(t.values()).sort(Au).forEach((o) => {
    const s = o.element.parentElement, a = e.registry.droppables.get(o.key);
    o !== n && s && a && Sr(a) && (a.sortable.index = as(s).indexOf(o.element));
  });
}, I1 = (e, t, n, r, o) => {
  const { element: s } = n.node;
  !s.isConnected || o === s || s.parentElement === r && Zh(s, s) === o || (r.insertBefore(s, o), A1(e, t, n.node), window.requestAnimationFrame(() => {
    t.forEach((a) => {
      var i;
      (i = e.registry.droppables.get(a.key)) == null || i.refreshShape();
    });
  }));
}, Y3 = (e, t, n) => {
  let r;
  return e.forEach((o) => {
    var a;
    if (o === n) return;
    const s = (a = o.element.firstElementChild) == null ? void 0 : a.getBoundingClientRect();
    s && s.height > 0 && t.y >= s.top && t.y < s.bottom && t.x >= s.left && t.x < s.right && (r = o);
  }), r;
}, md = (e, t, n, r) => {
  var p, b;
  const o = Y3(t, r, n.node), s = o == null ? void 0 : o.element.parentElement, a = (p = o == null ? void 0 : o.element.firstElementChild) == null ? void 0 : p.getBoundingClientRect();
  if (!o || !s || !a || a.height === 0 || (b = n.nodeOf(s.parentElement)) != null && b.disabled) return;
  const i = (r.y - a.top) / a.height, c = o.kind === "group" ? o.element.querySelector(":scope > ul") : null, l = o.element.getAttribute("aria-expanded"), u = n.node.element, d = (x, y) => I1(e, t, n, x, y), h = !o.disabled;
  c && l === "true" && h ? i < 0.5 ? d(s, o.element) : d(c, as(c, u)[0] ?? null) : c && l === null && h && i >= 0.25 && i <= 0.75 ? d(c, null) : i < 0.5 ? d(s, o.element) : d(s, Zh(o.element, u));
}, U3 = (e, t) => {
  const n = [], r = t.node.element, o = (s) => {
    var a;
    (a = t.nodeOf(s.parentElement)) != null && a.disabled || (as(s, r).forEach((i) => {
      n.push({ list: s, before: i });
      const c = t.nodeOf(i), l = i.querySelector(":scope > ul");
      if (!c || !l || c.disabled) return;
      const u = i.getAttribute("aria-expanded");
      u === "true" ? o(l) : u === null && n.push({ list: l, before: null });
    }), n.push({ list: s, before: null }));
  };
  return o(e), n;
}, K3 = (e, t, n, r, o) => {
  const s = n.node.element, a = s.parentElement;
  if (!a) return;
  const i = Zh(s, s), c = U3(r, n), l = c.findIndex(
    (d) => d.list === a && d.before === i
  ), u = l === -1 ? void 0 : c[l + o];
  u && I1(e, t, n, u.list, u.before);
}, fv = ({ node: e, originList: t, originIndex: n }) => {
  const r = as(t, e.element)[n] ?? null;
  t.insertBefore(e.element, r);
}, h6 = (e, t, n) => {
  const { getKey: r, getChildren: o, withChildren: s } = n, a = t.kind === "group";
  let i;
  const c = (h, p, b) => h.map((x, y) => y === p ? b : x), l = (h) => {
    for (let p = 0; p < h.length; p += 1) {
      const b = h[p], x = o(b);
      if (r(b) === t.key && x !== void 0 === a)
        return i = b, h.filter((y, w) => w !== p);
      if (x) {
        const y = l(x);
        if (y !== x)
          return c(h, p, s(b, y));
      }
    }
    return h;
  }, u = (h, p) => {
    const { parentKey: b, index: x } = t.to;
    if (b === null)
      return [...h.slice(0, x), p, ...h.slice(x)];
    for (let y = 0; y < h.length; y += 1) {
      const w = h[y], g = o(w);
      if (g === void 0) continue;
      const v = r(w) === b ? [...g.slice(0, x), p, ...g.slice(x)] : u(g, p);
      if (v !== void 0)
        return c(h, y, s(w, v));
    }
  }, d = l(e);
  return i === void 0 ? e : u(d, i) ?? e;
}, q3 = (e, { getItemValue: t, getParentKey: n, getOrder: r }) => {
  const o = /* @__PURE__ */ new Set();
  e.forEach((a) => o.add(t(a)));
  const s = /* @__PURE__ */ new Map();
  return e.forEach((a) => {
    const i = n(a) ?? null, c = i !== null && o.has(i) ? i : null, l = s.get(c);
    l ? l.push(a) : s.set(c, [a]);
  }), r && s.forEach(
    (a) => a.sort((i, c) => r(i) - r(c))
  ), s;
}, T1 = (e) => by(e, "Tree"), j1 = k.createContext(null), $1 = k.createContext({
  parentKey: null,
  depth: 0,
  disabled: !1
}), Qh = () => {
  const e = k.useContext(j1);
  if (!e)
    throw new Error("Tree.Group and Tree.Item must be rendered inside Tree");
  return e;
}, X3 = (e) => Array.from(e.querySelectorAll('[role="treeitem"]')).filter(
  (t) => !t.closest("ul[hidden]") && !t.closest(`[${Xh}]`)
), W1 = (e) => {
  const t = e.currentTarget.closest('[role="treeitem"]');
  t instanceof HTMLElement && t.focus();
};
function Z3({
  defaultCollapsed: e = !1,
  selectable: t = !1,
  selected: n,
  defaultSelected: r,
  onSelectedChange: o,
  getItemValue: s = T1,
  sortable: a = !1,
  onMove: i,
  size: c = "md",
  indentBase: l = "sm",
  indentStep: u = "xl",
  onExpandedCountChange: d,
  ariaLabels: h,
  onFocus: p,
  onKeyDown: b,
  className: x,
  style: y,
  children: w,
  ...g
}, v) {
  const C = k.useRef(/* @__PURE__ */ new Map()), [S, _] = k.useState(
    () => ({ nodes: C.current })
  ), P = k.useRef(/* @__PURE__ */ new WeakMap()), M = k.useCallback((Y) => {
    const ee = C.current, re = P.current;
    return ee.has(Y.key) && console.warn(
      `Tree: duplicate node key "${String(Y.key)}". Item values must resolve to unique keys across the whole tree.`
    ), ee.set(Y.key, Y), re.set(Y.element, Y), _({ nodes: ee }), () => {
      ee.get(Y.key) === Y && ee.delete(Y.key), re.get(Y.element) === Y && re.delete(Y.element), _({ nodes: ee });
    };
  }, []), [O, R] = k.useState(() => ({
    overrides: /* @__PURE__ */ new Map()
  })), N = k.useCallback(
    (Y, ee) => O.overrides.get(Y) ?? O.all ?? ee ?? !e,
    [O, e]
  ), I = k.useCallback((Y, ee) => {
    R((re) => ({
      ...re,
      overrides: new Map(re.overrides).set(Y, ee)
    }));
  }, []);
  k.useImperativeHandle(
    v,
    () => ({
      collapseAll: () => R({ all: !1, overrides: /* @__PURE__ */ new Map() }),
      expandAll: () => R({ all: !0, overrides: /* @__PURE__ */ new Map() })
    }),
    []
  );
  const j = k.useCallback(
    (Y) => Y ? P.current.get(Y) : void 0,
    []
  ), V = k.useCallback(
    (Y) => {
      const ee = C.current;
      for (let re = Y.parentKey === null ? void 0 : ee.get(Y.parentKey); re; re = re.parentKey === null ? void 0 : ee.get(re.parentKey))
        if (!N(re.key, re.defaultOpen)) return !1;
      return !0;
    },
    [N]
  ), L = k.useMemo(
    () => {
      var Y;
      return ((Y = Array.from(S.nodes.values()).filter((ee) => ee.parentKey === null).sort(Au)[0]) == null ? void 0 : Y.key) ?? null;
    },
    [S]
  ), D = k.useRef(null), G = k.useRef(null), z = k.useCallback((Y) => {
    const ee = G.current;
    ee && ee !== Y && (ee.tabIndex = -1), Y && (Y.tabIndex = 0), G.current = Y;
  }, []);
  k.useLayoutEffect(() => {
    const Y = S.nodes, ee = D.current, re = ee === null ? void 0 : Y.get(ee), fe = re && V(re) ? re : L === null ? void 0 : Y.get(L);
    z((fe == null ? void 0 : fe.element) ?? null);
  }, [S, V, L, z]);
  const B = k.useRef(null);
  k.useEffect(() => {
    if (!d) return;
    let Y = 0, ee = 0;
    S.nodes.forEach((fe) => {
      fe.kind !== "group" || !fe.hasChildren || (Y += 1, N(fe.key, fe.defaultOpen) && (ee += 1));
    });
    const re = B.current;
    (re == null ? void 0 : re.expandableCount) === Y && re.openCount === ee || (B.current = { expandableCount: Y, openCount: ee }, d({ expandableCount: Y, openCount: ee }));
  }, [d, S, N]);
  const T = n !== void 0, [H, E] = k.useState(
    () => r ?? []
  ), W = n ?? H, U = k.useMemo(
    () => new Set(W.map((Y) => s(Y))),
    [W, s]
  ), F = k.useMemo(
    () => t ? V3(S.nodes) : /* @__PURE__ */ new Map(),
    [t, S]
  ), $ = k.useCallback(
    (Y, ee) => {
      let re;
      if (ee) {
        const fe = Y.filter((te) => !U.has(te.valueKey)).sort(Au);
        if (fe.length === 0) return;
        re = [...W, ...fe.map((te) => te.getValue())];
      } else {
        const fe = new Set(Y.map((te) => te.valueKey));
        if (re = W.filter(
          (te) => !fe.has(s(te))
        ), re.length === W.length) return;
      }
      T || E(re), o == null || o(re);
    },
    [
      U,
      W,
      s,
      T,
      o
    ]
  ), K = k.useCallback(
    (Y) => U.has(Y),
    [U]
  ), le = k.useCallback(
    (Y) => z3(
      F.get(Y) ?? [],
      (ee) => U.has(ee)
    ),
    [F, U]
  ), q = k.useCallback(
    (Y) => {
      const ee = C.current.get(Y);
      ee && Nu(ee) && $([ee], !U.has(ee.valueKey));
    },
    [$, U]
  ), X = k.useCallback(
    (Y, ee) => $(
      (F.get(Y) ?? []).filter((re) => !re.disabled),
      ee
    ),
    [$, F]
  ), be = (Y) => {
    p == null || p(Y);
    const ee = j(
      Y.target.closest('[role="treeitem"]')
    );
    ee && (D.current = ee.key, z(ee.element));
  }, ye = (Y) => {
    var Oe;
    if (b == null || b(Y), Y.defaultPrevented) return;
    const ee = Y.target, re = ee.getAttribute("role") === "treeitem" ? j(ee) : void 0, fe = ne.current;
    if (!re || !fe) return;
    const te = X3(fe), oe = te.indexOf(ee), Q = re.hasChildren && N(re.key, re.defaultOpen), se = (me) => {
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
        Q ? se(te[oe + 1]) : I(re.key, !0);
        break;
      case "ArrowLeft":
        if (Q) I(re.key, !1);
        else if (re.parentKey !== null)
          se((Oe = C.current.get(re.parentKey)) == null ? void 0 : Oe.element);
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
        I(re.key, !Q);
        break;
      case " ":
        if (!t || re.disabled) return;
        re.kind === "item" ? q(re.key) : X(
          re.key,
          le(re.key).state !== "all"
        );
        break;
      default:
        return;
    }
    Y.preventDefault();
  }, ne = k.useRef(null), de = k.useRef(null), ve = k.useRef(null), Ye = k.useRef(null), Re = k.useRef(null), kt = () => {
    ve.current && window.clearTimeout(ve.current.timer), ve.current = null;
  }, vt = () => {
    Re.current !== null && (window.clearTimeout(Re.current), Re.current = null);
  }, xt = k.useRef(null), We = k.useRef(null), rt = () => {
    We.current !== null && (window.cancelAnimationFrame(We.current), We.current = null);
    const Y = xt.current;
    xt.current = null, Y == null || Y();
  }, ct = (Y, ee) => {
    rt(), xt.current = ee;
    const re = performance.now() + H3, fe = () => {
      We.current = null, xt.current === ee && (Y.dragOperation.status.idle || performance.now() > re ? (xt.current = null, ee()) : We.current = window.requestAnimationFrame(fe));
    };
    We.current = window.requestAnimationFrame(fe);
  };
  k.useEffect(
    () => () => {
      ve.current && window.clearTimeout(ve.current.timer), Re.current !== null && window.clearTimeout(Re.current), We.current !== null && window.cancelAnimationFrame(We.current), xt.current = null;
    },
    []
  );
  const nn = k.useCallback(
    (Y, ee) => {
      const re = C.current;
      for (let fe = re.get(ee); fe; fe = fe.parentKey === null ? void 0 : re.get(fe.parentKey))
        if (fe.key === Y) return !1;
      return !0;
    },
    []
  ), Vt = (Y) => Y === ne.current ? null : j(Y.parentElement), we = (Y, ee) => ({
    parentKey: Y ? Y.valueKey ?? Y.key : null,
    parentValue: Y == null ? void 0 : Y.getValue(),
    index: ee
  }), Tt = (Y, ee) => {
    rt();
    const re = Y.operation.source, fe = re ? C.current.get(re.id) : void 0, te = fe == null ? void 0 : fe.element.parentElement;
    if (!fe || !te) return;
    const oe = fe.element.getAttribute("aria-expanded") === "true";
    oe && gd(() => I(fe.key, !1)), de.current = {
      node: fe,
      originList: te,
      originIndex: as(te).indexOf(fe.element),
      reopen: oe,
      nodeOf: j,
      keyboard: !1
    }, Ye.current = null, vt(), A1(ee, C.current);
  }, Yn = (Y, ee) => {
    const re = de.current, fe = ne.current;
    if (!re || !fe) return;
    if (Y.by) {
      if (re.keyboard = !0, Y.by.y !== 0) {
        const se = Y.by.y > 0 ? 1 : -1;
        K3(ee, C.current, re, fe, se);
      }
      return;
    }
    const { x: te, y: oe } = Y.to ?? ee.dragOperation.position.current, Q = { x: te, y: oe };
    Ye.current = Q, md(ee, C.current, re, Q), vt(), Re.current = window.setTimeout(() => {
      Re.current = null;
      const se = de.current, Oe = Ye.current;
      se === re && !se.keyboard && Oe && md(ee, C.current, se, Oe);
    }, G3);
  }, pn = (Y, ee) => {
    var Q;
    const { source: re, target: fe } = Y.operation, te = de.current;
    if (!re || !fe || !te || te.keyboard) {
      kt();
      return;
    }
    if (md(
      ee,
      C.current,
      te,
      Ye.current ?? ee.dragOperation.position.current
    ), fe.id === re.id || ((Q = ve.current) == null ? void 0 : Q.key) === fe.id) return;
    kt();
    const oe = window.setTimeout(() => {
      ve.current = null;
      const se = C.current.get(fe.id);
      (se == null ? void 0 : se.element.getAttribute("aria-expanded")) === "false" && I(se.key, !0);
    }, B3);
    ve.current = { key: fe.id, timer: oe };
  }, fr = (Y, ee) => {
    const re = de.current;
    if (de.current = null, kt(), vt(), !re) return;
    const { node: fe, originList: te, originIndex: oe, reopen: Q } = re;
    if (!fe.element.isConnected || !te.isConnected) return;
    const se = fe.element.parentElement, Oe = se ? as(se).indexOf(fe.element) : -1, me = Vt(te), ot = se ? Vt(se) : void 0, zt = se !== te || Oe !== oe, pr = () => {
      Q && I(fe.key, !0);
    };
    if (Y.canceled || !i || !zt || me === void 0 || ot === void 0) {
      fv(re), ct(ee, pr);
      return;
    }
    const jt = {
      key: fe.valueKey ?? fe.key,
      kind: fe.kind,
      value: fe.getValue(),
      from: we(me, oe),
      to: we(ot, Oe)
    };
    ct(ee, () => {
      !fe.element.isConnected || !te.isConnected || (fv(re), gd(() => {
        pr(), i(jt);
      }));
    });
  }, _n = (h == null ? void 0 : h.dragHandle) ?? "Drag to reorder", rn = c === "lg" ? 48 : 40, Un = k.useMemo(
    () => [
      qw,
      Kw.configure({ offset: { x: 0, y: rn } })
    ],
    [rn]
  ), hr = k.useMemo(
    () => ({
      selectable: t,
      sortable: a,
      size: c,
      ariaLabels: { dragHandle: _n },
      resolveKey: s,
      register: M,
      isOpen: N,
      setOpen: I,
      isSelected: K,
      getGroupSelection: le,
      toggleItem: q,
      setGroupSelected: X,
      canDrop: nn
    }),
    [
      t,
      a,
      c,
      _n,
      s,
      M,
      N,
      I,
      K,
      le,
      q,
      X,
      nn
    ]
  ), Pt = /* @__PURE__ */ f.jsx(j1.Provider, { value: hr, children: /* @__PURE__ */ f.jsx(
    "ul",
    {
      ref: ne,
      role: "tree",
      ...g,
      onFocus: be,
      onKeyDown: ye,
      className: A(
        `border-divider-default divide-divider-default bg-surface-primary
          rounded-sm divide-y overflow-hidden border`,
        a && s7,
        x
      ),
      style: {
        "--tree-indent-base": `var(--token-spacing-${l})`,
        "--tree-indent-step": `var(--token-spacing-${u})`,
        ...z1(0),
        ...y
      },
      children: w
    }
  ) });
  return a ? /* @__PURE__ */ f.jsx(
    o1,
    {
      sensors: Un,
      onBeforeDragStart: Tt,
      onDragMove: Yn,
      onDragOver: pn,
      onDragEnd: fr,
      children: Pt
    }
  ) : Pt;
}
const F1 = k.forwardRef(Z3);
F1.displayName = "Tree";
const _c = k.forwardRef(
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
const L1 = (e, t) => {
  if (e === void 0 || !t) return null;
  const n = t(e);
  return n == null || typeof n == "boolean" ? null : k.isValidElement(n) && n.type === _c ? n : /* @__PURE__ */ f.jsx(_c, { children: n });
}, Q3 = `group relative gap-xxs pr-md py-xxs text-md
  text-body-primary hover:bg-interactive-neutral-hover
  has-[:focus-visible]:bg-interactive-neutral-hover
  has-[[data-force-visible]]:bg-interactive-neutral-hover flex items-center
  transition-colors`, J3 = {
  md: "min-h-10",
  lg: "min-h-12"
}, e7 = `data-[dragging]:border-interactive-default
  data-[dragging]:bg-surface-primary data-[dragging]:rounded-sm
  data-[dragging]:border`, t7 = `text-shape-light rounded-xs
  hover:bg-interactive-neutral-active flex size-6 shrink-0 cursor-pointer
  items-center justify-center`, V1 = `[&:focus-visible>div]:ring-interactive-focused
  [&:focus-visible>div]:bg-interactive-neutral-hover outline-none
  [&:focus-visible>div]:ring-4 [&:focus-visible>div]:ring-inset`, n7 = (e) => e === "some" ? "mixed" : e === "all", r7 = `text-shape-light rounded-xs
  focus-visible:ring-interactive-focused group-hover:opacity-100
  group-data-[dragging]:opacity-100 pointer-coarse:opacity-100 flex size-6
  shrink-0 cursor-grab touch-none items-center justify-center opacity-0
  transition-opacity focus-visible:opacity-100 focus-visible:ring-4
  focus-visible:outline-none active:cursor-grabbing`, Jh = "size-6 shrink-0", o7 = "size-[1.125rem] shrink-0", ep = (e) => `calc(var(--tree-indent-base) + ${e} * var(--tree-indent-step))`, z1 = (e) => ({ "--tree-indent": ep(e) }), s7 = `[&_[data-dnd-placeholder]]:relative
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
  [&_[data-dnd-placeholder]]:after:content-['']`, B1 = (e, t, n) => A(
  Q3,
  J3[e],
  t && "text-body-disabled",
  n
), a7 = ({
  nodeKey: e,
  elementRef: t,
  depth: n,
  disabled: r,
  children: o
}) => {
  const { size: s, ariaLabels: a, canDrop: i } = Qh(), { targetRef: c, handleRef: l, isDragging: u } = _1({
    id: e,
    // Rows are numbered from the DOM while dragging; see `syncIndexes`.
    index: 0,
    accept: (d) => i(d.id, e),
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
      className: B1(s, r, e7),
      style: { paddingLeft: ep(n) },
      children: [
        r ? /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: Jh }) : /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            ref: l,
            "aria-label": a.dragHandle,
            className: r7,
            children: /* @__PURE__ */ f.jsx(vv, { size: 16 })
          }
        ),
        o
      ]
    }
  );
}, H1 = (e) => {
  const { sortable: t, size: n } = Qh();
  return t ? /* @__PURE__ */ f.jsx(a7, { ...e }) : /* @__PURE__ */ f.jsx(
    "div",
    {
      className: B1(n, e.disabled),
      style: { paddingLeft: ep(e.depth) },
      children: e.children
    }
  );
}, G1 = (e) => k.Children.toArray(e).reduce(
  (t, n) => t + (k.isValidElement(n) && n.type === k.Fragment ? G1(n.props.children) : 1),
  0
), Y1 = ({ kind: e, value: t, disabled: n, hasChildren: r = !1, defaultOpen: o }, s) => {
  const a = Qh(), i = k.useContext($1), c = k.useId(), l = t === void 0 ? void 0 : a.resolveKey(t);
  if (e === "item" && t !== void 0 && typeof l != "string" && typeof l != "number")
    throw new Error(
      "Tree.Item: `getItemValue` must return a string or number for every Item value."
    );
  const u = l === void 0 ? c : e === "group" ? `group:${String(l)}` : l, d = n || i.disabled, h = k.useRef(t);
  k.useLayoutEffect(() => {
    h.current = t;
  });
  const p = k.useRef(null), b = k.useCallback(
    (w) => {
      p.current = w, typeof s == "function" ? s(w) : s && (s.current = w);
    },
    [s]
  ), { register: x } = a, { parentKey: y } = i;
  return k.useLayoutEffect(() => {
    const w = p.current;
    return w ? x({
      key: u,
      valueKey: l,
      parentKey: y,
      kind: e,
      disabled: d,
      hasChildren: r,
      defaultOpen: o,
      element: w,
      getValue: () => h.current
    }) : void 0;
  }, [
    x,
    u,
    l,
    y,
    e,
    d,
    r,
    o
  ]), {
    ctx: a,
    depth: i.depth,
    key: u,
    valueKey: l,
    isDisabled: d,
    id: c,
    setElement: b,
    elementRef: p
  };
};
function i7({
  label: e,
  value: t,
  renderRowOverlay: n,
  defaultOpen: r,
  disabled: o = !1,
  className: s,
  children: a,
  ...i
}, c) {
  const l = G1(a) > 0, { ctx: u, depth: d, key: h, isDisabled: p, id: b, setElement: x, elementRef: y } = Y1(
    { kind: "group", value: t, disabled: o, hasChildren: l, defaultOpen: r },
    c
  ), w = t !== void 0;
  k.useEffect(() => {
    u.sortable && !w && console.warn(
      "Tree.Group: give every Group a `value` in a sortable tree, so `onMove` can name it as a parent."
    );
  }, [u.sortable, w]);
  const g = `${b}-label`, v = `${b}-group`, C = !l || u.isOpen(h, r), S = u.selectable ? u.getGroupSelection(h) : null, _ = () => u.setOpen(h, !C);
  return /* @__PURE__ */ f.jsxs(
    "li",
    {
      ref: x,
      role: "treeitem",
      "aria-labelledby": g,
      "aria-expanded": l ? C : void 0,
      "aria-level": d + 1,
      "aria-disabled": p || void 0,
      "aria-checked": S != null && S.selectable ? n7(S.state) : void 0,
      "data-state": l ? C ? "open" : "closed" : void 0,
      ...i,
      tabIndex: -1,
      className: A(V1, s),
      children: [
        /* @__PURE__ */ f.jsxs(
          H1,
          {
            nodeKey: h,
            elementRef: y,
            depth: d,
            disabled: p,
            children: [
              l ? /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, onClick: _, className: t7, children: /* @__PURE__ */ f.jsx(
                Tu,
                {
                  size: 14,
                  className: A(
                    "transition-transform duration-200",
                    C && "rotate-90"
                  )
                }
              ) }) : /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: Jh }),
              S && /* @__PURE__ */ f.jsx(
                qo,
                {
                  id: `${b}-checkbox`,
                  "aria-hidden": !0,
                  tabIndex: -1,
                  onFocus: W1,
                  checked: S.state === "all",
                  indeterminate: S.state === "some",
                  disabled: p || !S.selectable,
                  onCheckedChange: (P) => u.setGroupSelected(h, P === !0),
                  className: "shrink-0"
                }
              ),
              /* @__PURE__ */ f.jsx(
                "span",
                {
                  id: g,
                  onClick: l ? _ : void 0,
                  className: A(
                    "min-w-0 flex-1 truncate select-none",
                    l && "cursor-pointer"
                  ),
                  children: e
                }
              ),
              L1(t, n)
            ]
          }
        ),
        /* @__PURE__ */ f.jsx(
          $1.Provider,
          {
            value: { parentKey: h, depth: d + 1, disabled: p },
            children: /* @__PURE__ */ f.jsx(
              "ul",
              {
                role: "group",
                id: v,
                hidden: !C,
                className: `border-divider-default divide-divider-default divide-y
            border-t empty:hidden`,
                style: z1(d + 1),
                children: a
              }
            )
          }
        )
      ]
    }
  );
}
const U1 = k.forwardRef(i7);
U1.displayName = "Tree.Group";
function c7({
  value: e,
  renderRowOverlay: t,
  disabled: n = !1,
  className: r,
  children: o,
  ...s
}, a) {
  const { ctx: i, depth: c, key: l, valueKey: u, isDisabled: d, id: h, setElement: p, elementRef: b } = Y1({ kind: "item", value: e, disabled: n }, a), x = `${h}-label`, y = `${h}-checkbox`, w = i.selectable && u !== void 0, g = u !== void 0 && i.isSelected(u);
  return /* @__PURE__ */ f.jsx(
    "li",
    {
      ref: p,
      role: "treeitem",
      "aria-labelledby": x,
      "aria-level": c + 1,
      "aria-disabled": d || void 0,
      "aria-checked": w ? g : void 0,
      ...s,
      tabIndex: -1,
      className: A(V1, r),
      children: /* @__PURE__ */ f.jsxs(
        H1,
        {
          nodeKey: l,
          elementRef: b,
          depth: c,
          disabled: d,
          children: [
            /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: Jh }),
            i.selectable && (w ? /* @__PURE__ */ f.jsx(
              qo,
              {
                id: y,
                "aria-hidden": !0,
                tabIndex: -1,
                onFocus: W1,
                checked: g,
                disabled: d,
                onCheckedChange: () => i.toggleItem(l),
                className: "shrink-0"
              }
            ) : /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, className: o7 })),
            w ? /* @__PURE__ */ f.jsx(
              "label",
              {
                id: x,
                htmlFor: y,
                className: A(
                  "min-w-0 flex-1 select-none",
                  d ? "cursor-not-allowed" : "cursor-pointer"
                ),
                children: o
              }
            ) : /* @__PURE__ */ f.jsx("span", { id: x, className: "min-w-0 flex-1", children: o }),
            L1(e, t)
          ]
        }
      )
    }
  );
}
const K1 = k.forwardRef(c7);
K1.displayName = "Tree.Item";
const vd = Object.assign(F1, {
  Group: U1,
  Item: K1,
  RowOverlay: _c
}), l7 = (e, t, n) => {
  const { getItemValue: r, getParentKey: o, getOrder: s, withPlacement: a } = n, i = e.find((d) => r(d) === t.key);
  if (!i) return e;
  const c = (d) => e.filter(
    (h) => (o(h) ?? null) === d && r(h) !== t.key
  ).sort((h, p) => s(h) - s(p)), l = /* @__PURE__ */ new Map(), u = c(t.to.parentKey);
  return u.splice(t.to.index, 0, i), u.forEach(
    (d, h) => l.set(r(d), [t.to.parentKey, h])
  ), t.from.parentKey !== t.to.parentKey && c(t.from.parentKey).forEach(
    (d, h) => l.set(r(d), [t.from.parentKey, h])
  ), e.map((d) => {
    const h = l.get(r(d));
    return h ? a(d, h[0], h[1]) : d;
  });
};
function d7({
  items: e,
  getParentKey: t,
  getLabel: n,
  getOrder: r,
  header: o,
  actions: s,
  actionsLayout: a = "auto",
  isItemDisabled: i,
  labels: c,
  onItemsChange: l,
  withPlacement: u,
  onMove: d,
  onSelectedChange: h,
  getItemValue: p = T1,
  className: b,
  style: x,
  ...y
}, w) {
  const g = k.useRef(null), v = k.useId(), C = y["aria-label"] !== void 0 || y["aria-labelledby"] !== void 0;
  k.useImperativeHandle(
    w,
    () => ({
      collapseAll: () => {
        var D;
        return (D = g.current) == null ? void 0 : D.collapseAll();
      },
      expandAll: () => {
        var D;
        return (D = g.current) == null ? void 0 : D.expandAll();
      }
    }),
    []
  );
  const [S, _] = k.useState({
    expandableCount: 0,
    openCount: 0
  }), P = k.useMemo(
    () => q3(e, {
      getItemValue: p,
      getParentKey: t,
      ...r && { getOrder: r }
    }),
    [e, p, t, r]
  ), M = k.useRef(null);
  k.useEffect(() => {
    if (M.current === e) return;
    let D = 0;
    const G = (z) => (P.get(z) ?? []).forEach((B) => {
      D += 1, G(p(B));
    });
    G(null), D < e.length && (M.current = e, console.warn(
      `TreeList: ${e.length - D} item(s) cannot be reached from the top level. Check \`getParentKey\` for cycles.`
    ));
  }, [e, P, p]);
  const O = k.useMemo(() => {
    const D = /* @__PURE__ */ new Set();
    if (!i) return D;
    const G = (z, B) => (P.get(z) ?? []).forEach((T) => {
      const H = p(T);
      B && D.add(H), G(H, B || i(T));
    });
    return G(null, !1), D;
  }, [P, p, i]), R = c.actions ?? "Actions", N = k.useMemo(
    () => s ? (D) => {
      const G = p(D), z = s(D, {
        ancestorDisabled: O.has(G)
      });
      if (z.length === 0) return null;
      const B = a !== "buttons", T = (K) => /* @__PURE__ */ f.jsx(
        qe,
        {
          type: "button",
          intent: K.intent ?? "secondary",
          size: "xs",
          danger: K.danger ?? !1,
          "aria-label": K.ariaLabel ?? (typeof K.label == "string" ? K.label : K.key),
          disabled: K.disabled ?? !1,
          onClick: () => K.onAction(D),
          className: A(K.intent === "text" && "min-w-0 px-0"),
          children: K.label
        },
        K.key
      ), H = a !== "menu" && /* @__PURE__ */ f.jsx(
        "span",
        {
          className: A(
            "contents",
            a === "auto" && "@max-4xl/tree-list:hidden max-md:hidden"
          ),
          children: z.map(T)
        }
      ), E = z.filter(
        (K) => K.besideMenu
      ), W = B && E.length > 0 && /* @__PURE__ */ f.jsx(
        "span",
        {
          className: a === "auto" ? "md:@max-4xl/tree-list:contents hidden" : "md:contents hidden",
          children: E.map(T)
        }
      ), U = B && E.length > 0, F = E.length === z.length, $ = B && /* @__PURE__ */ f.jsx(
        u7,
        {
          item: D,
          actions: z,
          label: R,
          fadeIn: U,
          className: F ? "max-md:contents hidden" : a === "auto" ? "@max-4xl/tree-list:contents max-md:contents hidden" : "contents"
        }
      );
      return /* @__PURE__ */ f.jsxs(
        vd.RowOverlay,
        {
          className: A(
            "has-[[data-force-visible]]:opacity-100",
            B && `max-md:static max-md:bg-none max-md:px-0
                      max-md:opacity-100`,
            U && (a === "auto" ? `@max-4xl/tree-list:static @max-4xl/tree-list:bg-none
                        @max-4xl/tree-list:px-0 @max-4xl/tree-list:opacity-100` : "px-0 static bg-none opacity-100")
          ),
          children: [
            H,
            W,
            $
          ]
        }
      );
    } : void 0,
    [s, a, R, O, p]
  ), I = k.useMemo(() => {
    const D = (G) => (P.get(G) ?? []).map((z) => {
      const B = p(z);
      return /* @__PURE__ */ f.jsx(
        vd.Group,
        {
          value: z,
          label: n(z),
          disabled: (i == null ? void 0 : i(z)) ?? !1,
          ...N && { renderRowOverlay: N },
          children: D(B)
        },
        B
      );
    });
    return D(null);
  }, [
    P,
    p,
    n,
    i,
    N
  ]), j = l ? (D) => {
    l(
      l7(e, D, {
        getItemValue: p,
        getParentKey: t,
        getOrder: r,
        withPlacement: u
      })
    ), d == null || d(D);
  } : d, V = S.expandableCount > 0 && S.openCount < S.expandableCount, L = S.openCount > 0;
  return /* @__PURE__ */ f.jsxs(
    "div",
    {
      className: A("@container/tree-list flex w-full flex-col", b),
      style: x,
      children: [
        /* @__PURE__ */ f.jsxs(
          "div",
          {
            className: `gap-xs pb-sm text-sm text-body-secondary flex items-center
          justify-end`,
            children: [
              /* @__PURE__ */ f.jsx(ya, { asChild: !0, intent: "tertiary", disabled: !V, children: /* @__PURE__ */ f.jsx(
                "button",
                {
                  type: "button",
                  disabled: !V,
                  onClick: () => {
                    var D;
                    return (D = g.current) == null ? void 0 : D.expandAll();
                  },
                  children: c.expandAll
                }
              ) }),
              /* @__PURE__ */ f.jsx("span", { "aria-hidden": !0, children: "|" }),
              /* @__PURE__ */ f.jsx(ya, { asChild: !0, intent: "tertiary", disabled: !L, children: /* @__PURE__ */ f.jsx(
                "button",
                {
                  type: "button",
                  disabled: !L,
                  onClick: () => {
                    var D;
                    return (D = g.current) == null ? void 0 : D.collapseAll();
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
              id: v,
              className: "px-md text-sm text-body-secondary truncate",
              children: o
            }
          ) }),
          /* @__PURE__ */ f.jsx(
            vd,
            {
              ref: g,
              size: "lg",
              "aria-labelledby": C ? void 0 : v,
              getItemValue: p,
              ...h && { onSelectedChange: h },
              onExpandedCountChange: _,
              ...j && { onMove: j },
              className: `border-surface-default divide-surface-default rounded-none
            border-x-0 border-t border-b-0`,
              indentBase: "xl",
              indentStep: "lg",
              ...y,
              children: I
            }
          )
        ] })
      ]
    }
  );
}
function u7({
  item: e,
  actions: t,
  label: n,
  fadeIn: r,
  className: o
}) {
  const [s, a] = k.useState(!1), [i, c] = k.useState(!1), l = k.useRef(!1);
  return /* @__PURE__ */ f.jsx("span", { className: o, "data-force-visible": s || void 0, children: /* @__PURE__ */ f.jsxs(sl, { open: s, onOpenChange: a, children: [
    /* @__PURE__ */ f.jsx(
      Qt,
      {
        content: n,
        disableHoverableContent: !0,
        open: i,
        onOpenChange: (u) => c(u && !l.current),
        children: /* @__PURE__ */ f.jsx(al, { asChild: !0, children: /* @__PURE__ */ f.jsx(
          qe,
          {
            type: "button",
            intent: "tertiary",
            size: "xs",
            icon: mv,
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
const f7 = k.forwardRef(d7);
f7.displayName = "TreeList";
const h7 = ge(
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
), p7 = k.forwardRef(
  ({
    className: e,
    size: t,
    state: n,
    onFileSelect: r,
    accept: o,
    multiple: s = !1,
    disabled: a = !1,
    progress: i,
    fileName: c,
    fileSize: l,
    errorMessage: u,
    successMessage: d,
    onFileRemove: h,
    dragDropText: p = "ここにドラッグ&ドロップ",
    orText: b = "または",
    selectFileText: x = "ファイルを選択",
    dropFilesText: y = "ここにファイルをドロップ",
    uploadingText: w = "アップロード中…",
    uploadCompletedText: g = "アップロードが完了しました",
    uploadFailedText: v = "アップロードに失敗しました",
    ...C
  }, S) => {
    const [_, P] = ht(!1), M = yt(null), O = Me(
      (E) => {
        E.preventDefault(), E.stopPropagation(), _ || P(!0);
      },
      [_]
    ), R = Me((E) => {
      E.preventDefault(), E.stopPropagation(), P(!1);
    }, []), N = Me((E) => {
      E.preventDefault(), E.stopPropagation();
    }, []), I = Me(
      (E) => {
        if (E.preventDefault(), E.stopPropagation(), P(!1), a) return;
        const W = E.dataTransfer.files;
        W && W.length > 0 && (r == null || r(W));
      },
      [a, r]
    ), j = Me(() => {
      var E;
      a || (E = M.current) == null || E.click();
    }, [a]), V = Me(
      (E) => {
        const W = E.target.files;
        W && W.length > 0 && (r == null || r(W));
      },
      [r]
    ), L = _ ? "dragging" : n, D = () => /* @__PURE__ */ f.jsx(
      w2,
      {
        className: `text-shape-interactive-primary-default mb-2.25 mx-auto
            block`,
        size: t === "large" ? 74 : 32
      }
    ), G = () => /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs leading-6 flex flex-col items-center", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "mb-xxs text-center", children: [
        /* @__PURE__ */ f.jsx("p", { className: "text-body-secondary", children: p }),
        /* @__PURE__ */ f.jsx("p", { className: "text-body-secondary text-sm", children: b })
      ] }),
      /* @__PURE__ */ f.jsx(
        qe,
        {
          size: "xs",
          intent: "tertiary",
          className: _ ? "" : "z-10",
          icon: fp,
          onClick: (E) => {
            E.stopPropagation(), j();
          },
          children: x
        }
      )
    ] }), z = () => /* @__PURE__ */ f.jsxs("div", { className: "flex flex-col items-center text-center", children: [
      D(),
      /* @__PURE__ */ f.jsxs("p", { className: "text-body-secondary font-normal mb-2", children: [
        y,
        " ",
        /* @__PURE__ */ f.jsx("span", { className: "text-sm", children: b })
      ] }),
      /* @__PURE__ */ f.jsx(
        qe,
        {
          size: "xs",
          intent: "tertiary",
          className: _ ? "" : "z-10",
          icon: fp,
          onClick: (E) => {
            E.stopPropagation(), j();
          },
          children: x
        }
      )
    ] }), B = () => {
      const E = t === "small" ? "document_file_name.csv" : "document_file_name.pdf";
      return L === "inProgress" && i !== void 0 ? /* @__PURE__ */ f.jsxs("div", { className: "mt-xxs gap-xs flex flex-col", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex flex-col", children: [
          /* @__PURE__ */ f.jsx("p", { className: "text-body-primary", children: c || E }),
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
          il.Linear,
          {
            indeterminate: !i,
            value: i,
            className: "h-1"
          }
        ) })
      ] }) : L === "success" ? /* @__PURE__ */ f.jsxs("div", { className: "mt-xxs flex flex-col", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ f.jsx("p", { className: "text-body-primary", children: c || E }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              className: "hover:bg-surface-secondary rounded p-xxs",
              onClick: (W) => {
                W.stopPropagation(), h == null || h();
              },
              children: /* @__PURE__ */ f.jsx(W2, { size: 24, className: "text-shape-primary" })
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex items-center", children: [
          /* @__PURE__ */ f.jsx(
            y2,
            {
              size: 24,
              className: "text-shape-status-success"
            }
          ),
          /* @__PURE__ */ f.jsx("p", { className: "text-interactive-primary-default", children: d || g })
        ] })
      ] }) : L === "error" ? /* @__PURE__ */ f.jsxs("div", { className: "mt-xxs gap-xxs flex flex-col", children: [
        /* @__PURE__ */ f.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ f.jsx("p", { className: "text-body-alert", children: c || E }) }),
        /* @__PURE__ */ f.jsxs("div", { className: "gap-xxs flex items-center", children: [
          /* @__PURE__ */ f.jsx(c2, { size: 24, className: "text-shape-status-alert" }),
          /* @__PURE__ */ f.jsx("p", { className: "text-body-alert", children: u || v })
        ] })
      ] }) : null;
    }, T = () => t === "small" ? G() : z(), H = () => /* @__PURE__ */ f.jsx(
      "div",
      {
        className: "top-0 left-0 absolute h-full w-full",
        onDragEnter: O,
        onDragLeave: R,
        onDragOver: N,
        onDrop: I
      }
    );
    return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs(
        "div",
        {
          ref: S,
          className: A(
            "relative",
            h7({ size: t, state: L, disabled: a }),
            e
          ),
          onClick: j,
          role: "button",
          tabIndex: a ? -1 : 0,
          "aria-disabled": a,
          ...C,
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
                disabled: a
              }
            ),
            H(),
            T()
          ]
        }
      ),
      (L === "inProgress" && i !== void 0 || L === "success" || L === "error") && B()
    ] });
  }
);
p7.displayName = "FileUploader";
export {
  F7 as Accordion,
  W7 as AccountMenu,
  D0 as AutoSuggest,
  iR as Badge,
  dR as Breadcrumbs,
  qe as Button,
  n0 as Calendar,
  G4 as Callout,
  L7 as Card,
  qo as Checkbox,
  X4 as CheckboxGroup,
  Q4 as ChoiceChip,
  J4 as ChoiceChipGroup,
  z7 as DataSheet,
  x0 as DataSheetAction,
  l0 as DataSheetHeader,
  u0 as DataSheetKeyValue,
  d0 as DataSheetSection,
  m0 as DataSheetTable,
  y0 as DataSheetTableActionsCell,
  g0 as DataSheetTableBody,
  ic as DataSheetTableCell,
  v0 as DataSheetTableHeader,
  b0 as DataSheetTableRow,
  vA as DatePicker,
  B7 as Dialog,
  sl as Dropdown,
  ol as DropdownContent,
  sc as DropdownItem,
  aR as DropdownLabel,
  sR as DropdownSeparator,
  al as DropdownTrigger,
  p7 as FileUploader,
  DA as FooterProvider,
  G7 as FormField,
  X7 as Logo,
  TA as MobileNavigation,
  jA as MobileNavigationItem,
  $A as MobileNavigationSection,
  vI as MultiSelect,
  H7 as MultiStepDialog,
  wI as Pagination,
  il as ProgressIndicator,
  U7 as RadioButton,
  K7 as RadioButtonGroup,
  NI as SearchBar,
  q7 as SegmentedControl,
  qd as Select,
  $I as SideNavigation,
  K0 as SideNavigationCollapseButton,
  E0 as SideNavigationItem,
  P0 as SideNavigationProvider,
  M0 as SideNavigationSection,
  c6 as Sortable,
  l6 as StatusIndicator,
  C3 as Stepper,
  S3 as Switch,
  N1 as Tab,
  W3 as TabBar,
  _3 as Table,
  P3 as TableBody,
  D3 as TableCaption,
  R3 as TableCell,
  D1 as TableCoverMessage,
  E3 as TableFooter,
  O3 as TableHead,
  d6 as TableHeadSortButton,
  k3 as TableHeader,
  M3 as TableRow,
  N3 as TableRowOverlay,
  cc as Tag,
  N0 as TagInput,
  L3 as TextArea,
  Y7 as TextField,
  ya as TextLink,
  u6 as ToastItem,
  f6 as ToastProvider,
  Qt as Tooltip,
  V7 as TooltipProvider,
  vd as Tree,
  f7 as TreeList,
  l7 as applyTreeListMove,
  h6 as applyTreeMove,
  zA as colorCodeToTokenMap,
  SA as focusFirstTextField,
  q3 as groupFlatTreeItems,
  ta as iconVariants,
  hA as inputVariants,
  w0 as inputWrapperVariants,
  T1 as resolveTreeValue,
  Ha as useSideNavigation
};
