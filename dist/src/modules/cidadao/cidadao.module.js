"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CidadaoModule = void 0;
const common_1 = require("@nestjs/common");
const cidadao_controller_1 = require("./cidadao.controller");
const cidadao_service_1 = require("./cidadao.service");
const cidadao_repository_1 = require("../../infrastructure/repositories/cidadao/cidadao.repository");
let CidadaoModule = class CidadaoModule {
};
exports.CidadaoModule = CidadaoModule;
exports.CidadaoModule = CidadaoModule = __decorate([
    (0, common_1.Module)({
        controllers: [cidadao_controller_1.CidadaoController],
        providers: [cidadao_service_1.CidadaoService, cidadao_repository_1.CidadaoRepository],
        exports: [cidadao_service_1.CidadaoService],
    })
], CidadaoModule);
//# sourceMappingURL=cidadao.module.js.map