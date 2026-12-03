"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgtCommunicationBlockedException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class AgtCommunicationBlockedException extends domain_exception_js_1.DomainException {
    code = 'AGT_COMMUNICATION_BLOCKED';
    constructor() {
        super('Emissão bloqueada: mais de 60 dias sem comunicação com a AGT ' +
            '(art. 17.º do DP 71/25). Contacte o suporte.');
    }
}
exports.AgtCommunicationBlockedException = AgtCommunicationBlockedException;
//# sourceMappingURL=agt-communication-blocked.exception.js.map