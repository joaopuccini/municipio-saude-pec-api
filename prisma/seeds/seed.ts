import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

// ─── PERMISSÕES ────────────────────────────────────────────────
const PERMISSOES = [
    // Cidadão
    { slug: 'cidadao.visualizar', descricao: 'Visualizar dados do cidadão', modulo: 'cidadao' },
    { slug: 'cidadao.cadastrar', descricao: 'Cadastrar novo cidadão', modulo: 'cidadao' },
    { slug: 'cidadao.editar', descricao: 'Editar dados do cidadão', modulo: 'cidadao' },

    // Prontuário
    { slug: 'prontuario.visualizar', descricao: 'Visualizar prontuário clínico', modulo: 'prontuario' },
    { slug: 'prontuario.criar_soap', descricao: 'Registrar evolução SOAP', modulo: 'prontuario' },
    { slug: 'prontuario.editar_soap', descricao: 'Editar evolução SOAP', modulo: 'prontuario' },

    // Triagem
    { slug: 'triagem.registrar', descricao: 'Registrar sinais vitais na triagem', modulo: 'triagem' },
    { slug: 'triagem.visualizar', descricao: 'Visualizar fila de triagem', modulo: 'triagem' },

    // Prescrição
    { slug: 'prescricao.emitir', descricao: 'Emitir prescrição médica', modulo: 'prescricao' },
    { slug: 'prescricao.visualizar', descricao: 'Visualizar prescrições', modulo: 'prescricao' },

    // Atestado
    { slug: 'atestado.emitir', descricao: 'Emitir atestado médico', modulo: 'atestado' },
    { slug: 'atestado.visualizar', descricao: 'Visualizar atestados', modulo: 'atestado' },

    // Exame
    { slug: 'exame.solicitar', descricao: 'Solicitar exame laboratorial/imagem', modulo: 'exame' },
    { slug: 'exame.visualizar', descricao: 'Visualizar resultados de exames', modulo: 'exame' },

    // Dispensação (Farmácia)
    { slug: 'dispensacao.registrar', descricao: 'Registrar dispensação de medicamento', modulo: 'dispensacao' },
    { slug: 'dispensacao.visualizar', descricao: 'Visualizar dispensações', modulo: 'dispensacao' },

    // Agenda
    { slug: 'agenda.visualizar', descricao: 'Visualizar agenda', modulo: 'agenda' },
    { slug: 'agenda.gerenciar', descricao: 'Criar/editar/cancelar agendamentos', modulo: 'agenda' },

    // Fila de Atendimento
    { slug: 'fila.visualizar', descricao: 'Visualizar fila de atendimento', modulo: 'fila' },
    { slug: 'fila.gerenciar', descricao: 'Gerenciar fila de atendimento', modulo: 'fila' },

    // Relatórios
    { slug: 'relatorio.visualizar', descricao: 'Visualizar relatórios gerenciais', modulo: 'relatorio' },

    // Usuários
    { slug: 'usuarios.visualizar', descricao: 'Visualizar usuários do sistema', modulo: 'usuarios' },
    { slug: 'usuarios.gerenciar', descricao: 'Criar/editar/desativar usuários', modulo: 'usuarios' },

    // Audit Log
    { slug: 'audit_log.visualizar', descricao: 'Visualizar logs de auditoria', modulo: 'audit_log' },

    // Unidades de Saúde
    { slug: 'unidade.visualizar', descricao: 'Visualizar unidades de saúde', modulo: 'unidade' },
    { slug: 'unidade.gerenciar', descricao: 'Criar/editar unidades de saúde', modulo: 'unidade' },
];

// ─── PERFIS E SUAS PERMISSÕES ──────────────────────────────────
const PERFIS = [
    {
        slug: 'ADMINISTRADOR',
        nome_exibicao: 'Administrador do Sistema',
        descricao: 'Acesso total ao sistema. Responsável pela gestão técnica.',
        permissoes: PERMISSOES.map((p) => p.slug), // Todas as permissões
    },
    {
        slug: 'DIRETOR_UBS',
        nome_exibicao: 'Diretor de UBS',
        descricao: 'Gestão da unidade de saúde, relatórios e equipes.',
        permissoes: [
            'cidadao.visualizar',
            'agenda.visualizar',
            'agenda.gerenciar',
            'fila.visualizar',
            'fila.gerenciar',
            'relatorio.visualizar',
            'usuarios.visualizar',
            'unidade.visualizar',
        ],
    },
    {
        slug: 'MEDICO',
        nome_exibicao: 'Médico',
        descricao: 'Atendimento clínico completo. Registro SOAP, prescrição, atestado e exames.',
        permissoes: [
            'cidadao.visualizar',
            'cidadao.editar',
            'prontuario.visualizar',
            'prontuario.criar_soap',
            'prontuario.editar_soap',
            'triagem.visualizar',
            'prescricao.emitir',
            'prescricao.visualizar',
            'atestado.emitir',
            'atestado.visualizar',
            'exame.solicitar',
            'exame.visualizar',
            'agenda.visualizar',
            'fila.visualizar',
            'fila.gerenciar',
        ],
    },
    {
        slug: 'ENFERMEIRO',
        nome_exibicao: 'Enfermeiro',
        descricao: 'Triagem, sinais vitais e cuidados de enfermagem. Pode visualizar prontuário.',
        permissoes: [
            'cidadao.visualizar',
            'cidadao.editar',
            'prontuario.visualizar',
            'triagem.registrar',
            'triagem.visualizar',
            'prescricao.visualizar',
            'exame.visualizar',
            'agenda.visualizar',
            'fila.visualizar',
            'fila.gerenciar',
        ],
    },
    {
        slug: 'TECNICO_ENFERMAGEM',
        nome_exibicao: 'Técnico de Enfermagem',
        descricao: 'Triagem básica e sinais vitais. Sem acesso a prontuário clínico.',
        permissoes: [
            'cidadao.visualizar',
            'triagem.registrar',
            'triagem.visualizar',
            'fila.visualizar',
            'fila.gerenciar',
        ],
    },
    {
        slug: 'DENTISTA',
        nome_exibicao: 'Cirurgião-Dentista',
        descricao: 'Atendimento odontológico. SOAP, prescrição e atestados no escopo odontológico.',
        permissoes: [
            'cidadao.visualizar',
            'cidadao.editar',
            'prontuario.visualizar',
            'prontuario.criar_soap',
            'prontuario.editar_soap',
            'prescricao.emitir',
            'prescricao.visualizar',
            'atestado.emitir',
            'atestado.visualizar',
            'exame.solicitar',
            'exame.visualizar',
            'agenda.visualizar',
            'fila.visualizar',
            'fila.gerenciar',
        ],
    },
    {
        slug: 'ACS',
        nome_exibicao: 'Agente Comunitário de Saúde',
        descricao: 'Cadastro de cidadãos e visitas domiciliares. Sem acesso a dados clínicos.',
        permissoes: [
            'cidadao.visualizar',
            'cidadao.cadastrar',
            'cidadao.editar',
            'agenda.visualizar',
        ],
    },
    {
        slug: 'FARMACEUTICO',
        nome_exibicao: 'Farmacêutico',
        descricao: 'Visualização de prescrições e registro de dispensação de medicamentos.',
        permissoes: [
            'cidadao.visualizar',
            'prescricao.visualizar',
            'dispensacao.registrar',
            'dispensacao.visualizar',
        ],
    },
    {
        slug: 'RECEPCIONISTA',
        nome_exibicao: 'Recepcionista',
        descricao: 'Cadastro de cidadãos, agendamento e gerenciamento de fila. Sem dados clínicos.',
        permissoes: [
            'cidadao.visualizar',
            'cidadao.cadastrar',
            'cidadao.editar',
            'agenda.visualizar',
            'agenda.gerenciar',
            'fila.visualizar',
            'fila.gerenciar',
        ],
    },
];

async function main() {
    console.log('🌱 Iniciando seed do banco de dados...\n');

    // 1. Upsert Permissões
    console.log('📋 Criando permissões...');
    for (const permissao of PERMISSOES) {
        await prisma.permissao.upsert({
            where: { slug: permissao.slug },
            update: { descricao: permissao.descricao, modulo: permissao.modulo },
            create: permissao,
        });
    }
    console.log(`   ✅ ${PERMISSOES.length} permissões criadas/atualizadas\n`);

    // 2. Upsert Perfis e suas Permissões
    console.log('👤 Criando perfis e mapeando permissões...');
    for (const perfilData of PERFIS) {
        const { permissoes: slugsPermissoes, ...perfilBase } = perfilData;

        const perfil = await prisma.perfil.upsert({
            where: { slug: perfilBase.slug },
            update: { nome_exibicao: perfilBase.nome_exibicao, descricao: perfilBase.descricao },
            create: perfilBase,
        });

        // Limpar mapeamentos antigos e recriar
        await prisma.perfilPermissao.deleteMany({ where: { perfil_id: perfil.id } });

        const permissoesDb = await prisma.permissao.findMany({
            where: { slug: { in: slugsPermissoes } },
        });

        await prisma.perfilPermissao.createMany({
            data: permissoesDb.map((p) => ({
                perfil_id: perfil.id,
                permissao_id: p.id,
            })),
        });

        console.log(`   ✅ ${perfil.slug} → ${permissoesDb.length} permissões`);
    }

    // 3. Unidade de Saúde padrão
    console.log('\n🏥 Criando unidade de saúde padrão...');
    const ubs = await prisma.unidadeSaude.upsert({
        where: { cnes: '0000001' },
        update: {},
        create: {
            nome: 'UBS Central - Sede Municipal',
            cnes: '0000001',
            endereco: 'Endereço da UBS Central',
            ativo: true,
        },
    });
    console.log(`   ✅ UBS: ${ubs.nome}\n`);

    // 4. Usuário Administrador padrão
    console.log('🔐 Criando usuário administrador padrão...');
    const adminPerfil = await prisma.perfil.findUnique({ where: { slug: 'ADMINISTRADOR' } });
    const senhaPadrao = await bcrypt.hash('Admin@2026!', 12);

    await prisma.usuario.upsert({
        where: { cpf: '00000000000' },
        update: {},
        create: {
            nome_completo: 'Administrador do Sistema',
            cpf: '00000000000',
            email: 'admin@municipio.saude.br',
            senha_hash: senhaPadrao,
            perfil_id: adminPerfil!.id,
            ubs_id: null,
            ativo: true,
        },
    });

    console.log('   ✅ Admin: admin@municipio.saude.br / Admin@2026!');
    console.log('\n🎉 Seed concluído com sucesso!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
