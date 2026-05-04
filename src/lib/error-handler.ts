export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export function handleSupabaseError(error: any) {
  console.error('Supabase Error: ', error);
  throw new Error(error.message || 'An error occurred during database operation');
}
