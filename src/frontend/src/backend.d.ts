import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ThumbnailId = bigint;
export type GetResult = {
    __kind__: "ok";
    ok: ThumbnailRecord;
} | {
    __kind__: "notFound";
    notFound: null;
};
export type Timestamp = bigint;
export type GenerateResult = {
    __kind__: "ok";
    ok: ThumbnailRecord;
} | {
    __kind__: "err";
    err: GenerateError;
};
export type GenerateError = {
    __kind__: "invalidInput";
    invalidInput: string;
} | {
    __kind__: "timeout";
    timeout: null;
} | {
    __kind__: "apiError";
    apiError: string;
};
export interface ThumbnailRecord {
    id: ThumbnailId;
    title: string;
    createdAt: Timestamp;
    style: Style;
    imageUrl: string;
    category: Category;
}
export interface ThumbnailRequest {
    title: string;
    style: Style;
    category: Category;
}
export enum Category {
    news = "news",
    tech = "tech",
    gaming = "gaming",
    motivation = "motivation"
}
export enum Style {
    clickbait = "clickbait",
    viral = "viral",
    bold = "bold",
    dark = "dark"
}
export interface backendInterface {
    generateThumbnail(req: ThumbnailRequest): Promise<GenerateResult>;
    getThumbnail(id: ThumbnailId): Promise<GetResult>;
    listThumbnails(): Promise<Array<ThumbnailRecord>>;
}
