/** Input do use case IssueCreditNote (rectificação/anulação — art. 8.º). */
export interface IssueCreditNoteInput {
  readonly baseDocumentNo: string;
  readonly reason: string;
}

