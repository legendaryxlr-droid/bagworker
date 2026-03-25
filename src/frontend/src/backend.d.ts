import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Score {
    gems: bigint;
    playerName: string;
}
export interface backendInterface {
    getLeaderboard(): Promise<Array<Score>>;
    hasSubmittedScore(): Promise<boolean>;
    submitScore(playerName: string, gems: bigint): Promise<void>;
}
