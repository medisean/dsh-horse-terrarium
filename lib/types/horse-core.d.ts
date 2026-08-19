export type HorseMood = 'grazing' | 'galloping' | 'waiting' | 'celebrating';
export interface HorseSignals {
    readonly hasCurrentSession: boolean;
    readonly currentRunning: boolean;
    readonly currentWaiting: boolean;
    readonly currentCompleted: boolean;
    readonly runningSessions: number;
    readonly sessionCount: number;
}
export declare function deriveHorseMood(signals: HorseSignals): HorseMood;
export declare function horseMessage(mood: HorseMood, sessionCount: number): string;
export declare function currentStatusText(signals: HorseSignals): string;
//# sourceMappingURL=horse-core.d.ts.map