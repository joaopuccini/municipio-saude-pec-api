-- CreateEnum
CREATE TYPE "TipoDocumentoClinico" AS ENUM ('ATESTADO', 'DECLARACAO_COMPARECIMENTO', 'RELATORIO_MEDICO', 'RECEITA_CONTROLE_ESPECIAL');

-- CreateTable
CREATE TABLE "documentos_clinicos" (
    "id" SERIAL NOT NULL,
    "atendimento_id" INTEGER NOT NULL,
    "profissional_id" INTEGER NOT NULL,
    "tipo" "TipoDocumentoClinico" NOT NULL,
    "conteudo" TEXT NOT NULL,
    "cid_codigo" TEXT,
    "dias_afastamento" INTEGER,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "autenticacao_hash" TEXT,

    CONSTRAINT "documentos_clinicos_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "documentos_clinicos" ADD CONSTRAINT "documentos_clinicos_atendimento_id_fkey" FOREIGN KEY ("atendimento_id") REFERENCES "atendimentos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documentos_clinicos" ADD CONSTRAINT "documentos_clinicos_profissional_id_fkey" FOREIGN KEY ("profissional_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
