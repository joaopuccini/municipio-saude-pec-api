import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Fluxo Clínico de Ponta a Ponta (E2E)', () => {
    let app: INestApplication;
    let accessToken: string;
    let cidadaoId: number;
    let atendimentoId: number;

    const adminCredentials = {
        email: 'admin@pec.gov.br',
        senha: 'admin123',
    };

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
        await app.init();

        // 1. LOGIN
        const loginRes = await request(app.getHttpServer())
            .post('/auth/login')
            .send(adminCredentials)
            .expect(201);

        accessToken = loginRes.body.access_token;
    });

    afterAll(async () => {
        await app.close();
    });

    it('Deve realizar o ciclo completo: Cadastro -> Triagem -> Consulta -> Histórico', async () => {
        // 2. CADASTRAR CIDADÃO
        const cidadaoRes = await request(app.getHttpServer())
            .post('/cidadaos')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
                nome_completo: 'Test E2E Flow Citizen',
                cpf: '12345678910',
                cns: '123456789012345',
                data_nascimento: '1990-01-01',
                sexo: 'M',
            })
            .expect(201);

        cidadaoId = cidadaoRes.body.id;
        expect(cidadaoId).toBeDefined();

        // 3. ABRIR ATENDIMENTO (Recepcionista/Fluxo inicial)
        const atendimentoRes = await request(app.getHttpServer())
            .post('/atendimentos')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
                cidadao_id: cidadaoId,
                ubs_id: 1, // UBS Padrão do Seed
                queixa_principal: 'Dor de cabeça e febre',
                prioridade: 0,
            })
            .expect(201);

        atendimentoId = atendimentoRes.body.id;
        expect(atendimentoRes.body.status).toBe('AGUARDANDO_TRIAGEM');

        // 4. REALIZAR TRIAGEM (Enfermagem)
        const triagemRes = await request(app.getHttpServer())
            .post('/atendimentos/triagem')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
                atendimento_id: atendimentoId,
                peso: 80,
                altura: 1.80,
                pressao_arterial_sistolica: 120,
                pressao_arterial_diastolica: 80,
                temperatura: 38.5,
                classificacao_risco: 'AMARELO',
            })
            .expect(201);

        // Verifica se o IMC foi calculado automaticamente
        expect(triagemRes.body.triagem.imc).toBe(24.69);
        expect(triagemRes.body.status).toBe('AGUARDANDO_ATENDIMENTO');

        // 5. CONSULTA MÉDICA (SOAP)
        const soapRes = await request(app.getHttpServer())
            .post(`/atendimentos/${atendimentoId}/soap`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
                subjetivo: 'Paciente relata cefaleia frontal iniciada há 2 dias.',
                objetivo_notas: 'Garganta avermelhada, pulmões limpos.',
                avaliacao_notas: 'Faringite viral suspeita.',
                plano_notas: 'Repouso e medicação oral.',
                diagnosticos: [
                    { cid_codigo: 'J02', cid_nome: 'Faringite aguda', e_principal: true }
                ],
                prescricoes: [
                    { medicamento_nome: 'Paracetamol 500mg', posologia: '1 comprimido de 6/6h', quantidade: '12' }
                ]
            })
            .expect(201);

        expect(soapRes.body.diagnosticos).toHaveLength(1);

        // 6. VERIFICAR HISTÓRICO (Timeline do Cidadão)
        const historicoRes = await request(app.getHttpServer())
            .get(`/cidadaos/${cidadaoId}/historico`)
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(200);

        expect(historicoRes.body.total_atendimentos).toBe(1);
        expect(historicoRes.body.timeline[0].triagem_resumo.imc).toBe(24.69);
        expect(historicoRes.body.timeline[0].soap_resumo.diagnosticos[0]).toContain('J02');
    });
});
