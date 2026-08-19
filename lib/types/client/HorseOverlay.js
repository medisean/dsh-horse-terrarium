import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { currentStatusText, deriveHorseMood, horseMessage } from "../horse-core.js";
import css from './HorseOverlay.module.css';
function makeSignals(sessionCount, runningSessions, current) {
    return {
        hasCurrentSession: current !== undefined,
        currentRunning: current?.running ?? false,
        currentWaiting: current?.pendingInteraction !== undefined,
        currentCompleted: current?.completed === true,
        runningSessions,
        sessionCount,
    };
}
export function HorseOverlay({ useSessions }) {
    const [open, setOpen] = useState(false);
    const sessionCount = useSessions(state => state.ids.length);
    const runningSessions = useSessions(state => state.ids.reduce((count, id) => count + (state.byId[id]?.running === true ? 1 : 0), 0));
    const waitingSessions = useSessions(state => state.ids.reduce((count, id) => count + (state.byId[id]?.pendingInteraction !== undefined ? 1 : 0), 0));
    const completedSessions = useSessions(state => state.ids.reduce((count, id) => count + (state.byId[id]?.completed === true ? 1 : 0), 0));
    const current = useSessions(state => (state.current === undefined ? undefined : state.byId[state.current]));
    const signals = useMemo(() => makeSignals(sessionCount, runningSessions, current), [
        current,
        runningSessions,
        sessionCount,
    ]);
    const mood = deriveHorseMood(signals);
    const message = horseMessage(mood, sessionCount);
    return (_jsxs("section", { className: css.root, "data-horse-mood": mood, "aria-label": "Harness horse companion", children: [open && (_jsxs("div", { className: css.card, role: "status", children: [_jsxs("div", { className: css.cardHeader, children: [_jsx("span", { className: css.cardTitle, children: "\u9A6C\u53A9\u5C0F\u62A5" }), _jsx("button", { type: "button", className: css.close, onClick: () => { setOpen(false); }, "aria-label": "\u5173\u95ED\u9A6C\u53A9\u5C0F\u62A5", children: "\u00D7" })] }), _jsx("p", { className: css.status, children: currentStatusText(signals) }), _jsx("p", { className: css.sessionName, children: current?.displayTitle ?? '未选择会话' }), _jsxs("dl", { className: css.stats, children: [_jsxs("div", { children: [_jsx("dt", { children: "\u5954\u8DD1\u4E2D" }), _jsx("dd", { children: runningSessions })] }), _jsxs("div", { children: [_jsx("dt", { children: "\u5F85\u786E\u8BA4" }), _jsx("dd", { children: waitingSessions })] }), _jsxs("div", { children: [_jsx("dt", { children: "\u521A\u5B8C\u6210" }), _jsx("dd", { children: completedSessions })] })] })] })), _jsxs("button", { type: "button", className: css.petButton, "aria-expanded": open, "aria-label": `${message} 点击查看会话概况`, onClick: () => { setOpen(value => !value); }, children: [_jsx("span", { className: css.bubble, children: message }), _jsx("span", { className: css.pet, role: "img", "aria-label": "\u53EF\u7231\u7684\u9A6C", children: "\uD83D\uDC34" }), _jsx("span", { className: css.sparkle, "aria-hidden": "true", children: "\u2726" }), _jsx("span", { className: css.grass, "aria-hidden": "true", children: "\uD83C\uDF31" })] })] }));
}
//# sourceMappingURL=HorseOverlay.js.map