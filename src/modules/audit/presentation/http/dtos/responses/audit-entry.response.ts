/** Response — entrada do trilho de auditoria. */
export interface AuditEntryResponse {
  readonly id: string;
  readonly userId: string | null;
  readonly action: string;
  readonly resource: string;
  readonly details: Record<string, unknown>;
  readonly createdAt: Date;
}

/** Response — página do trilho de auditoria. */
export interface AuditListResponse {
  readonly items: AuditEntryResponse[];
  readonly total: number;
  readonly page: number;
  readonly limit: number;
}
