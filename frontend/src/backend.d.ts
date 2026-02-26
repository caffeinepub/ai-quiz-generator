import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Question {
    id: bigint;
    difficulty: Difficulty;
    correctAnswer: bigint;
    questionText: string;
    options: Array<string>;
}
export enum Difficulty {
    easy = "easy",
    hard = "hard",
    medium = "medium"
}
export interface backendInterface {
    getAllQuestions(): Promise<Array<Question>>;
    getQuestion(id: bigint): Promise<Question>;
    getQuestionsByDifficulty(difficulty: Difficulty): Promise<Array<Question>>;
}
