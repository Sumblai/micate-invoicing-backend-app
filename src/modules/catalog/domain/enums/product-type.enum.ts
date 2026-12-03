/**
 * Tipo de produto — códigos do SAF-T(AO) para o ficheiro de inventário
 * (Circular AGT 13/02/2026).
 */
export enum ProductType {
  /** M — Mercadorias */
  MERCHANDISE = 'M',
  /** P — Matérias-primas, subsidiárias e de consumo */
  RAW_MATERIAL = 'P',
  /** A — Produtos acabados e intermédios */
  FINISHED_PRODUCT = 'A',
  /** S — Subprodutos, desperdícios e refugos */
  BY_PRODUCT = 'S',
  /** T — Produtos e trabalhos em curso */
  WORK_IN_PROGRESS = 'T',
  /** B — Activos biológicos */
  BIOLOGICAL_ASSET = 'B',
}
