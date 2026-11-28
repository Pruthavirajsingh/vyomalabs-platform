declare module "node:sqlite" {
  export class DatabaseSync {
    constructor(path: string);
    exec(sql: string): void;
    prepare(sql: string): {
      get(...params: (string | number | null | Uint8Array)[]): unknown;
      all(...params: (string | number | null | Uint8Array)[]): unknown[];
      run(...params: (string | number | null | Uint8Array)[]): { changes: number | bigint };
    };
  }
}
