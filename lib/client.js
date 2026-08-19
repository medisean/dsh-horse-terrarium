window.__ModuleLoader__.load({
	id: "dsh-horse-terrarium",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/horse-core.ts
		function deriveHorseMood(signals) {
			if (signals.currentWaiting) return "waiting";
			if (signals.currentRunning || signals.runningSessions > 0) return "galloping";
			if (signals.currentCompleted) return "celebrating";
			return "grazing";
		}
		function horseMessage(mood, sessionCount) {
			switch (mood) {
				case "galloping": return sessionCount > 1 ? "好多任务！我来回奔跑～" : "噔噔噔，我正在努力跑！";
				case "waiting": return "我停下来等你的指令啦～";
				case "celebrating": return "任务完成！给你一个响鼻！";
				case "grazing": return "先吃口草，等下一场冒险 🌾";
			}
		}
		function currentStatusText(signals) {
			if (signals.currentWaiting) return "等待确认";
			if (signals.currentRunning) return "正在奔跑";
			if (signals.currentCompleted) return "刚刚完成";
			if (!signals.hasCurrentSession) return "还没有选中会话";
			return "悠闲吃草";
		}
		//#endregion
		//#region \0dsh-css:/Users/liangming/Documents/ChatGPT/deepseek-harness/dsh-horse-terrarium/src/client/HorseOverlay.module.css.mjs
		const css = ".gwKBtW_root{z-index:20;pointer-events:none;font-family:var(--dsw-font-sans,ui-sans-serif, system-ui, sans-serif);position:fixed;bottom:22px;right:24px}.gwKBtW_petButton,.gwKBtW_card{pointer-events:auto}.gwKBtW_petButton{cursor:pointer;background:linear-gradient(145deg,#fff8e8,#f6d6aa);border:1px solid #9b654047;border-radius:50% 50% 46% 54%;place-items:center;width:88px;min-height:88px;padding:2px;transition:transform .16s,box-shadow .16s;display:grid;position:relative;box-shadow:0 10px 24px #66422738,inset 0 -6px #bb7d491f}.gwKBtW_petButton:hover,.gwKBtW_petButton:focus-visible{transform:translateY(-4px)rotate(-2deg);box-shadow:0 14px 28px #66422742,inset 0 -6px #bb7d491f}.gwKBtW_petButton:focus-visible{outline-offset:4px;outline:3px solid #e19b4780}.gwKBtW_pet{filter:drop-shadow(0 4px 2px #6642272e);font-size:52px;line-height:1;animation:2.8s ease-in-out infinite gwKBtW_bob;display:block}[data-horse-mood=galloping] .gwKBtW_pet{animation-duration:.7s}[data-horse-mood=waiting] .gwKBtW_pet{animation:1.4s ease-in-out infinite gwKBtW_wiggle}[data-horse-mood=celebrating] .gwKBtW_pet{animation:.9s ease-in-out infinite gwKBtW_celebrate}.gwKBtW_bubble{color:#69482e;opacity:0;background:#fffdf8;border:1px solid #9b654033;border-radius:12px 12px 2px;width:max-content;max-width:190px;padding:7px 10px;font-size:12px;line-height:1.35;transition:opacity .16s,transform .16s;position:absolute;bottom:72px;right:60px;transform:translateY(4px)scale(.96);box-shadow:0 5px 16px #6642271f}.gwKBtW_petButton:hover .gwKBtW_bubble,.gwKBtW_petButton:focus-visible .gwKBtW_bubble,[aria-expanded=true] .gwKBtW_bubble{opacity:1;transform:translateY(0)scale(1)}.gwKBtW_sparkle{color:#e5a33f;font-size:17px;animation:1.8s ease-in-out infinite gwKBtW_twinkle;position:absolute;top:12px;left:13px}.gwKBtW_grass{font-size:17px;position:absolute;bottom:2px;right:8px}.gwKBtW_card{color:#503522;backdrop-filter:blur(12px);background:#fffdf8f5;border:1px solid #9b654038;border-radius:16px;width:230px;margin-bottom:10px;padding:13px 14px 12px;box-shadow:0 14px 34px #4f311b33}.gwKBtW_cardHeader{justify-content:space-between;align-items:center;display:flex}.gwKBtW_cardTitle{font-size:13px;font-weight:700}.gwKBtW_close{color:#94745a;cursor:pointer;background:0 0;border:0;border-radius:50%;width:24px;height:24px;font-size:18px}.gwKBtW_close:hover,.gwKBtW_close:focus-visible{background:#f2e4d2}.gwKBtW_status{color:#a76226;margin:12px 0 2px;font-size:15px;font-weight:700}.gwKBtW_sessionName{color:#866c56;text-overflow:ellipsis;white-space:nowrap;max-width:210px;margin:0 0 12px;font-size:12px;overflow:hidden}.gwKBtW_stats{grid-template-columns:repeat(3,1fr);gap:6px;margin:0;display:grid}.gwKBtW_stats div{text-align:center;background:#fbf0df;border-radius:9px;padding:7px 4px}.gwKBtW_stats dt{color:#a4866d;font-size:10px}.gwKBtW_stats dd{color:#77451f;margin:2px 0 0;font-size:18px;font-weight:800}@keyframes gwKBtW_bob{0%,to{transform:translateY(1px)rotate(1deg)}50%{transform:translateY(-5px)rotate(-1deg)}}@keyframes gwKBtW_wiggle{0%,to{transform:rotate(-3deg)}50%{transform:rotate(5deg)translate(2px)}}@keyframes gwKBtW_celebrate{0%,to{transform:translateY(0)rotate(-3deg)}50%{transform:translateY(-10px)rotate(4deg)}}@keyframes gwKBtW_twinkle{0%,to{opacity:.45;transform:scale(.8)rotate(0)}50%{opacity:1;transform:scale(1.2)rotate(18deg)}}@media (prefers-reduced-motion:reduce){.gwKBtW_pet,.gwKBtW_sparkle{animation:none}.gwKBtW_petButton,.gwKBtW_bubble{transition:none}}";
		const tagId = "dsh-horse-terrarium/HorseOverlay.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-horse-terrarium";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var HorseOverlay_module_css_default = {
			"sparkle": "gwKBtW_sparkle",
			"petButton": "gwKBtW_petButton",
			"status": "gwKBtW_status",
			"root": "gwKBtW_root",
			"cardTitle": "gwKBtW_cardTitle",
			"close": "gwKBtW_close",
			"card": "gwKBtW_card",
			"bob": "gwKBtW_bob",
			"stats": "gwKBtW_stats",
			"pet": "gwKBtW_pet",
			"cardHeader": "gwKBtW_cardHeader",
			"sessionName": "gwKBtW_sessionName",
			"grass": "gwKBtW_grass",
			"wiggle": "gwKBtW_wiggle",
			"bubble": "gwKBtW_bubble",
			"twinkle": "gwKBtW_twinkle",
			"celebrate": "gwKBtW_celebrate"
		};
		//#endregion
		//#region src/client/HorseOverlay.tsx
		function makeSignals(sessionCount, runningSessions, current) {
			return {
				hasCurrentSession: current !== void 0,
				currentRunning: current?.running ?? false,
				currentWaiting: current?.pendingInteraction !== void 0,
				currentCompleted: current?.completed === true,
				runningSessions,
				sessionCount
			};
		}
		function HorseOverlay({ useSessions }) {
			const [open, setOpen] = (0, react.useState)(false);
			const sessionCount = useSessions((state) => state.ids.length);
			const runningSessions = useSessions((state) => state.ids.reduce((count, id) => count + (state.byId[id]?.running === true ? 1 : 0), 0));
			const waitingSessions = useSessions((state) => state.ids.reduce((count, id) => count + (state.byId[id]?.pendingInteraction !== void 0 ? 1 : 0), 0));
			const completedSessions = useSessions((state) => state.ids.reduce((count, id) => count + (state.byId[id]?.completed === true ? 1 : 0), 0));
			const current = useSessions((state) => state.current === void 0 ? void 0 : state.byId[state.current]);
			const signals = (0, react.useMemo)(() => makeSignals(sessionCount, runningSessions, current), [
				current,
				runningSessions,
				sessionCount
			]);
			const mood = deriveHorseMood(signals);
			const message = horseMessage(mood, sessionCount);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: HorseOverlay_module_css_default.root,
				"data-horse-mood": mood,
				"aria-label": "Harness horse companion",
				children: [open && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: HorseOverlay_module_css_default.card,
					role: "status",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: HorseOverlay_module_css_default.cardHeader,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: HorseOverlay_module_css_default.cardTitle,
								children: "马厩小报"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: HorseOverlay_module_css_default.close,
								onClick: () => {
									setOpen(false);
								},
								"aria-label": "关闭马厩小报",
								children: "×"
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: HorseOverlay_module_css_default.status,
							children: currentStatusText(signals)
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: HorseOverlay_module_css_default.sessionName,
							children: current?.displayTitle ?? "未选择会话"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
							className: HorseOverlay_module_css_default.stats,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "奔跑中" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: runningSessions })] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "待确认" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: waitingSessions })] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: "刚完成" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: completedSessions })] })
							]
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: HorseOverlay_module_css_default.petButton,
					"aria-expanded": open,
					"aria-label": `${message} 点击查看会话概况`,
					onClick: () => {
						setOpen((value) => !value);
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: HorseOverlay_module_css_default.bubble,
							children: message
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: HorseOverlay_module_css_default.pet,
							role: "img",
							"aria-label": "可爱的马",
							children: "🐴"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: HorseOverlay_module_css_default.sparkle,
							"aria-hidden": "true",
							children: "✦"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: HorseOverlay_module_css_default.grass,
							"aria-hidden": "true",
							children: "🌱"
						})
					]
				})]
			});
		}
		//#endregion
		//#region src/client/index.ts
		const inject = ["slots"];
		function apply(ctx) {
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: "dsh-horse-terrarium",
				order: 90,
				label: "Horse companion"
			}, HorseOverlay));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map