declare module 'odoo-xmlrpc' {
  type ConnectCallback = (err: Error | null) => void;
  type ExecuteCallback = (err: Error | null, value?: any) => void;

  class Odoo {
    constructor(opts: { url: string; port: number; db: string; username: string; password: string });
    connect(cb: ConnectCallback): void;
    execute_kw(model: string, method: string, args: any[], cb: ExecuteCallback): void;
  }

  export default Odoo;
}
