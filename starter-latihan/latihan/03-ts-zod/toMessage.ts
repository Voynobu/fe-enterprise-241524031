export function toMessage(err: any): string {
  return err.problem?.title ?? err.message;
}
