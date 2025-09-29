declare module 'xmlrpc' {
  export function createClient(opts: { host: string; port: number; path: string; protocol?: string }): any;
}
