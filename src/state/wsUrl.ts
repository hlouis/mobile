export function wsUrl(host: string, port: number, secure?: boolean): string {
  return `${secure ? 'wss' : 'ws'}://${host}:${port}`;
}
