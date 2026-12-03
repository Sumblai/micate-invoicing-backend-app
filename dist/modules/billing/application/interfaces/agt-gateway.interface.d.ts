export declare const AGT_GATEWAY = "AGT_GATEWAY";
export interface AgtRegistrationResult {
    readonly requestID: string;
}
export interface AgtStatusResult {
    readonly status: 'V' | 'I' | 'P' | 'PROCESSING';
    readonly error?: string;
}
export interface AgtSeriesRequest {
    readonly taxRegistrationNumber: string;
    readonly establishmentNumber: string;
    readonly seriesYear: number;
    readonly documentType: string;
    readonly contingency: boolean;
}
export interface AgtSeriesResult {
    readonly seriesCode: string;
}
export interface AgtGateway {
    registerDocuments(payload: unknown): Promise<AgtRegistrationResult>;
    getStatus(requestId: string, submissionUuid: string): Promise<AgtStatusResult>;
    requestSeries(request: AgtSeriesRequest): Promise<AgtSeriesResult>;
    lastSuccessfulContact(): Date | null;
}
