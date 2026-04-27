import { r as reactExports, j as jsxRuntimeExports, L as Link, R as React, a as useNavigate } from "./index-DVe1dsrN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 18h16", key: "19g7jn" }],
  ["path", { d: "M4 6h16", key: "1o0s65" }]
];
const Menu = createLucideIcon("menu", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const SHOP_LINKS = [
  { label: "Women", to: "/products" },
  { label: "Men", to: "/products" },
  { label: "Kids", to: "/products" },
  { label: "Sale", to: "/products" },
  { label: "New Arrivals", to: "/products" }
];
const HELP_LINKS = [
  { label: "FAQ", to: "/" },
  { label: "Shipping & Returns", to: "/" },
  { label: "Size Guide", to: "/" },
  { label: "Contact Us", to: "/" }
];
const ABOUT_LINKS = [
  { label: "Our Story", to: "/" },
  { label: "Sustainability", to: "/" },
  { label: "Careers", to: "/" },
  { label: "Press", to: "/" }
];
function Footer() {
  const [email, setEmail] = reactExports.useState("");
  const [subscribed, setSubscribed] = reactExports.useState(false);
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const hostname = typeof window !== "undefined" ? encodeURIComponent(window.location.hostname) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "footer",
    {
      className: "bg-muted/40 border-t border-border mt-24",
      "data-ocid": "footer.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 md:mb-20 max-w-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl mb-2", children: "Stay in the know" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 leading-relaxed", children: "New arrivals, exclusive offers and the latest from MAISON — delivered to your inbox." }),
          subscribed ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm tracking-wide",
              "data-ocid": "footer.subscribe_success",
              children: "Thank you for subscribing."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubscribe,
              className: "flex border-b border-foreground",
              "data-ocid": "footer.newsletter_form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    placeholder: "Your email address",
                    required: true,
                    className: "flex-1 bg-transparent py-3 text-sm placeholder:text-muted-foreground outline-none",
                    "data-ocid": "footer.newsletter_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    "aria-label": "Subscribe",
                    className: "pl-4 pb-3 pt-3 hover:opacity-60 transition-smooth",
                    "data-ocid": "footer.subscribe_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, strokeWidth: 1.5 })
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-8 mb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-nav mb-5 text-foreground", children: "Shop" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: SHOP_LINKS.map(({ label, to }) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to,
                className: "text-sm text-muted-foreground hover:text-foreground transition-smooth hover-underline",
                children: label
              }
            ) }, label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-nav mb-5 text-foreground", children: "Help" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: HELP_LINKS.map(({ label, to }) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to,
                className: "text-sm text-muted-foreground hover:text-foreground transition-smooth hover-underline",
                children: label
              }
            ) }, label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-nav mb-5 text-foreground", children: "About" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: ABOUT_LINKS.map(({ label, to }) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to,
                className: "text-sm text-muted-foreground hover:text-foreground transition-smooth hover-underline",
                children: label
              }
            ) }, label)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "© ",
            year,
            " MAISON. All rights reserved."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Built with love using",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "hover:text-foreground transition-smooth",
                children: "caffeine.ai"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-6", children: ["Privacy Policy", "Terms of Use", "Cookies"].map((label) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "text-xs text-muted-foreground hover:text-foreground transition-smooth",
              children: label
            },
            label
          )) })
        ] })
      ] })
    }
  );
}
const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const api = { setState, getState, getInitialState, subscribe };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;
const identity = (arg) => arg;
function useStore(api, selector = identity) {
  const slice = React.useSyncExternalStore(
    api.subscribe,
    React.useCallback(() => selector(api.getState()), [api, selector]),
    React.useCallback(() => selector(api.getInitialState()), [api, selector])
  );
  React.useDebugValue(slice);
  return slice;
}
const createImpl = (createState) => {
  const api = createStore(createState);
  const useBoundStore = (selector) => useStore(api, selector);
  Object.assign(useBoundStore, api);
  return useBoundStore;
};
const create = (createState) => createState ? createImpl(createState) : createImpl;
function createJSONStorage(getStorage, options) {
  let storage;
  try {
    storage = getStorage();
  } catch (e) {
    return;
  }
  const persistStorage = {
    getItem: (name) => {
      var _a;
      const parse = (str2) => {
        if (str2 === null) {
          return null;
        }
        return JSON.parse(str2, void 0);
      };
      const str = (_a = storage.getItem(name)) != null ? _a : null;
      if (str instanceof Promise) {
        return str.then(parse);
      }
      return parse(str);
    },
    setItem: (name, newValue) => storage.setItem(name, JSON.stringify(newValue, void 0)),
    removeItem: (name) => storage.removeItem(name)
  };
  return persistStorage;
}
const toThenable = (fn) => (input) => {
  try {
    const result = fn(input);
    if (result instanceof Promise) {
      return result;
    }
    return {
      then(onFulfilled) {
        return toThenable(onFulfilled)(result);
      },
      catch(_onRejected) {
        return this;
      }
    };
  } catch (e) {
    return {
      then(_onFulfilled) {
        return this;
      },
      catch(onRejected) {
        return toThenable(onRejected)(e);
      }
    };
  }
};
const persistImpl = (config, baseOptions) => (set, get, api) => {
  let options = {
    storage: createJSONStorage(() => window.localStorage),
    partialize: (state) => state,
    version: 0,
    merge: (persistedState, currentState) => ({
      ...currentState,
      ...persistedState
    }),
    ...baseOptions
  };
  let hasHydrated = false;
  let hydrationVersion = 0;
  const hydrationListeners = /* @__PURE__ */ new Set();
  const finishHydrationListeners = /* @__PURE__ */ new Set();
  let storage = options.storage;
  if (!storage) {
    return config(
      (...args) => {
        console.warn(
          `[zustand persist middleware] Unable to update item '${options.name}', the given storage is currently unavailable.`
        );
        set(...args);
      },
      get,
      api
    );
  }
  const setItem = () => {
    const state = options.partialize({ ...get() });
    return storage.setItem(options.name, {
      state,
      version: options.version
    });
  };
  const savedSetState = api.setState;
  api.setState = (state, replace) => {
    savedSetState(state, replace);
    return setItem();
  };
  const configResult = config(
    (...args) => {
      set(...args);
      return setItem();
    },
    get,
    api
  );
  api.getInitialState = () => configResult;
  let stateFromStorage;
  const hydrate = () => {
    var _a, _b;
    if (!storage) return;
    const currentVersion = ++hydrationVersion;
    hasHydrated = false;
    hydrationListeners.forEach((cb) => {
      var _a2;
      return cb((_a2 = get()) != null ? _a2 : configResult);
    });
    const postRehydrationCallback = ((_b = options.onRehydrateStorage) == null ? void 0 : _b.call(options, (_a = get()) != null ? _a : configResult)) || void 0;
    return toThenable(storage.getItem.bind(storage))(options.name).then((deserializedStorageValue) => {
      if (deserializedStorageValue) {
        if (typeof deserializedStorageValue.version === "number" && deserializedStorageValue.version !== options.version) {
          if (options.migrate) {
            const migration = options.migrate(
              deserializedStorageValue.state,
              deserializedStorageValue.version
            );
            if (migration instanceof Promise) {
              return migration.then((result) => [true, result]);
            }
            return [true, migration];
          }
          console.error(
            `State loaded from storage couldn't be migrated since no migrate function was provided`
          );
        } else {
          return [false, deserializedStorageValue.state];
        }
      }
      return [false, void 0];
    }).then((migrationResult) => {
      var _a2;
      if (currentVersion !== hydrationVersion) {
        return;
      }
      const [migrated, migratedState] = migrationResult;
      stateFromStorage = options.merge(
        migratedState,
        (_a2 = get()) != null ? _a2 : configResult
      );
      set(stateFromStorage, true);
      if (migrated) {
        return setItem();
      }
    }).then(() => {
      if (currentVersion !== hydrationVersion) {
        return;
      }
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(get(), void 0);
      stateFromStorage = get();
      hasHydrated = true;
      finishHydrationListeners.forEach((cb) => cb(stateFromStorage));
    }).catch((e) => {
      if (currentVersion !== hydrationVersion) {
        return;
      }
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(void 0, e);
    });
  };
  api.persist = {
    setOptions: (newOptions) => {
      options = {
        ...options,
        ...newOptions
      };
      if (newOptions.storage) {
        storage = newOptions.storage;
      }
    },
    clearStorage: () => {
      storage == null ? void 0 : storage.removeItem(options.name);
    },
    getOptions: () => options,
    rehydrate: () => hydrate(),
    hasHydrated: () => hasHydrated,
    onHydrate: (cb) => {
      hydrationListeners.add(cb);
      return () => {
        hydrationListeners.delete(cb);
      };
    },
    onFinishHydration: (cb) => {
      finishHydrationListeners.add(cb);
      return () => {
        finishHydrationListeners.delete(cb);
      };
    }
  };
  if (!options.skipHydration) {
    hydrate();
  }
  return stateFromStorage || configResult;
};
const persist = persistImpl;
const useCartStore = create()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (item) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.id === item.id && i.size === item.size
          );
          if (existingIndex >= 0) {
            const updated = [...state.items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + (item.quantity ?? 1)
            };
            return { items: updated };
          }
          return {
            items: [...state.items, { ...item, quantity: item.quantity ?? 1 }]
          };
        });
      },
      removeFromCart: (id, size) => {
        set((state) => ({
          items: state.items.filter((i) => !(i.id === id && i.size === size))
        }));
      },
      updateQuantity: (id, size, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(id, size);
          return;
        }
        set((state) => ({
          items: state.items.map(
            (i) => i.id === id && i.size === size ? { ...i, quantity } : i
          )
        }));
      },
      clearCart: () => set({ items: [] }),
      getTotalItems: () => {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
      getTotalPrice: () => {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      }
    }),
    {
      name: "maison-cart"
    }
  )
);
function Navbar({ onMenuOpen }) {
  const navigate = useNavigate();
  const totalItems = useCartStore((s) => s.getTotalItems());
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "header",
    {
      className: "sticky top-0 z-40 bg-background border-b border-border",
      style: { backdropFilter: "blur(8px)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "nav",
        {
          className: "flex items-center justify-between px-4 md:px-8 h-14 md:h-16",
          "aria-label": "Main navigation",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 w-1/3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onMenuOpen,
                "aria-label": "Open menu",
                className: "p-1 -ml-1 hover:opacity-60 transition-smooth",
                "data-ocid": "navbar.menu_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 20, strokeWidth: 1.5 })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-1/3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/",
                className: "font-display text-lg md:text-xl tracking-[0.2em] uppercase hover:opacity-70 transition-smooth",
                "data-ocid": "navbar.logo_link",
                children: "MAISON"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 md:gap-4 w-1/3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: "/products" }),
                  "aria-label": "Search",
                  className: "p-1 hover:opacity-60 transition-smooth",
                  "data-ocid": "navbar.search_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 18, strokeWidth: 1.5 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Account",
                  className: "p-1 hover:opacity-60 transition-smooth hidden md:block",
                  "data-ocid": "navbar.account_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 18, strokeWidth: 1.5 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({ to: "/cart" }),
                  "aria-label": `Shopping bag, ${totalItems} items`,
                  className: "p-1 hover:opacity-60 transition-smooth relative",
                  "data-ocid": "navbar.cart_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 18, strokeWidth: 1.5 }),
                    totalItems > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "absolute -top-0.5 -right-0.5 w-4 h-4 bg-foreground text-background rounded-full text-[9px] font-medium flex items-center justify-center",
                        "data-ocid": "navbar.cart_badge",
                        children: totalItems > 9 ? "9+" : totalItems
                      }
                    )
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Oversized Linen Blazer",
    price: 189,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=800&q=80"
    ],
    description: "A relaxed-fit blazer crafted from premium linen. Designed for effortless layering across seasons.",
    materials: "100% Linen. Dry clean only.",
    sizes: ["XS", "S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 2,
    name: "Straight-Cut Trousers",
    price: 129,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
      "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800&q=80"
    ],
    description: "Clean straight-cut trousers in a refined mid-weight fabric. A modern wardrobe essential.",
    materials: "68% Viscose, 32% Polyester. Machine wash cold.",
    sizes: ["XS", "S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 3,
    name: "Merino Ribbed Knit",
    price: 149,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1564257577-3a52e6ba80d5?w=800&q=80",
      "https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=800&q=80"
    ],
    description: "Finely ribbed merino wool knit with a relaxed silhouette. Naturally temperature-regulating.",
    materials: "100% Merino Wool. Hand wash or dry clean.",
    sizes: ["XS", "S", "M", "L"],
    featured: true
  },
  {
    id: 4,
    name: "Structured Canvas Tote",
    price: 89,
    category: "Women",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80"
    ],
    description: "Heavy-duty canvas tote with structured base and reinforced handles. Designed to carry everything.",
    materials: "100% Cotton Canvas.",
    sizes: ["One Size"],
    featured: false
  },
  {
    id: 5,
    name: "Classic Wool Overcoat",
    price: 349,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
    ],
    description: "A tailored overcoat in a dense wool-blend fabric. The definitive outerwear piece.",
    materials: "80% Wool, 20% Polyamide. Dry clean only.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    featured: true
  },
  {
    id: 6,
    name: "Slim Oxford Shirt",
    price: 99,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
    ],
    description: "Crisp Oxford weave shirt in slim cut. Transitions effortlessly from desk to evening.",
    materials: "100% Cotton. Machine wash.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    featured: false
  },
  {
    id: 7,
    name: "Raw-Edge Denim Jacket",
    price: 219,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80"
    ],
    description: "Selvedge denim jacket with raw-edge detailing. Stone-washed for an lived-in feel.",
    materials: "100% Cotton Selvedge Denim. Machine wash cold.",
    sizes: ["S", "M", "L", "XL"],
    featured: false
  },
  {
    id: 8,
    name: "Cashmere Joggers",
    price: 279,
    category: "Men",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
      "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=800&q=80"
    ],
    description: "Luxuriously soft cashmere blend joggers. Redefining comfort with uncompromising quality.",
    materials: "70% Cashmere, 30% Silk. Dry clean only.",
    sizes: ["S", "M", "L", "XL"],
    featured: true
  },
  {
    id: 9,
    name: "Organic Cotton Playsuit",
    price: 69,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80",
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80"
    ],
    description: "Soft organic cotton playsuit with snap fastening. GOTS certified, gentle on sensitive skin.",
    materials: "100% Organic Cotton. Machine wash at 30°.",
    sizes: ["3M", "6M", "12M", "18M", "24M"],
    featured: false
  },
  {
    id: 10,
    name: "Merino Knit Cardigan",
    price: 89,
    category: "Kids",
    images: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
      "https://images.unsplash.com/photo-1485231183945-fffde7cc051e?w=800&q=80"
    ],
    description: "Fine merino wool cardigan with button front. Warm, lightweight and naturally soft.",
    materials: "100% Merino Wool. Hand wash.",
    sizes: ["2Y", "3Y", "4Y", "5Y", "6Y"],
    featured: false
  },
  {
    id: 11,
    name: "Linen Wide-Leg Trousers",
    price: 79,
    category: "Sale",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
      "https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=800&q=80"
    ],
    description: "Flowing wide-leg linen trousers. Effortless summer dressing, now reduced.",
    materials: "100% Linen. Machine wash.",
    sizes: ["XS", "S", "M", "L", "XL"],
    featured: false
  },
  {
    id: 12,
    name: "Silk Slip Dress",
    price: 119,
    category: "Sale",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80"
    ],
    description: "Bias-cut silk slip dress with adjustable straps. Sensuous drape, enduring elegance.",
    materials: "100% Silk. Dry clean only.",
    sizes: ["XS", "S", "M", "L"],
    featured: false
  }
];
const FEATURED_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.featured);
const CATEGORIES = [
  { label: "Women", href: "/products?category=Women" },
  { label: "Men", href: "/products?category=Men" },
  { label: "Kids", href: "/products?category=Kids" },
  { label: "Sale", href: "/products?category=Sale" }
];
function SideMenu({ isOpen, onClose }) {
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  reactExports.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);
  const handleCategoryClick = (href) => {
    onClose();
    const [path, search] = href.split("?");
    const searchParams = search ? Object.fromEntries(new URLSearchParams(search)) : {};
    navigate({ to: path, search: searchParams });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `fixed inset-0 z-50 bg-foreground/20 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`,
        onClick: onClose,
        onKeyUp: (e) => {
          if (e.key === "Enter" || e.key === " ") onClose();
        },
        "aria-hidden": "true",
        "data-ocid": "sidemenu.backdrop"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "dialog",
      {
        "aria-label": "Navigation menu",
        open: isOpen,
        className: `fixed left-0 top-0 h-full z-50 bg-background w-80 max-w-[85vw] flex flex-col shadow-xl m-0 p-0 border-none ${isOpen ? "translate-x-0" : "-translate-x-full"}`,
        style: {
          transition: "transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
        },
        "data-ocid": "sidemenu.panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-5 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-base tracking-[0.18em] uppercase", children: "Menu" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                "aria-label": "Close menu",
                className: "p-1 -mr-1 hover:opacity-60 transition-smooth",
                "data-ocid": "sidemenu.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20, strokeWidth: 1.5 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex-1 overflow-y-auto py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: CATEGORIES.map(({ label, href }) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => handleCategoryClick(href),
                className: "w-full flex items-center justify-between px-6 py-4 text-nav hover:bg-muted transition-smooth group text-left",
                "data-ocid": `sidemenu.category_link.${label.toLowerCase()}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ChevronRight,
                    {
                      size: 14,
                      strokeWidth: 1.5,
                      className: "opacity-0 group-hover:opacity-100 transition-smooth"
                    }
                  )
                ]
              }
            ) }, label)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border mx-6 my-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: [
              { label: "New Arrivals", to: "/products" },
              { label: "Lookbook", to: "/" },
              { label: "Stores", to: "/" }
            ].map(({ label, to }) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to,
                onClick: onClose,
                className: "block px-6 py-3 text-nav text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth",
                "data-ocid": `sidemenu.secondary_link.${label.toLowerCase().replace(" ", "_")}`,
                children: label
              }
            ) }, label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground tracking-wider uppercase", children: "Free shipping over $150" }) })
        ]
      }
    )
  ] });
}
function Layout({ children, hideFooter = false }) {
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, { onMenuOpen: () => setMenuOpen(true) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SideMenu, { isOpen: menuOpen, onClose: () => setMenuOpen(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 bg-background", children }),
    !hideFooter && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  ChevronRight as C,
  FEATURED_PRODUCTS as F,
  Layout as L,
  MOCK_PRODUCTS as M,
  X,
  createLucideIcon as c,
  useCartStore as u
};
