-- CreateEnum
CREATE TYPE "StatusAtendimento" AS ENUM ('AGUARDANDO_TRIAGEM', 'NA_TRIAGEM', 'AGUARDANDO_ATENDIMENTO', 'EM_ATENDIMENTO', 'FINALIZADO', 'CANCELADO');

-- CreateTable
CREATE TABLE "atendimentos" (
    "id" SERIAL NOT NULL,
    "cidadao_id" INTEGER NOT NULL,
    "ubs_id" INTEGER NOT NULL,
    "profissional_id" INTEGER,
    "status" "StatusAtendimento" NOT NULL DEFAULT 'AGUARDANDO_TRIAGEM',
    "tipo" TEXT NOT NULL DEFAULT 'CONSULTA_AGENDADA',
    "prioridade" INTEGER NOT NULL DEFAULT 0,
    "queixa_principal" TEXT,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "atendimentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "triagens" (
    "id" SERIAL NOT NULL,
    "atendimento_id" INTEGER NOT NULL,
    "profissional_id" INTEGER NOT NULL,
    "peso" DECIMAL(5,2),
    "altura" DECIMAL(3,2),
    "imc" DECIMAL(4,2),
    "temperatura" DECIMAL(3,1),
    "frequencia_cardiaca" INTEGER,
    "frequencia_respiratoria" INTEGER,
    "pressao_arterial_sistolica" INTEGER,
    "pressao_arterial_diastolica" INTEGER,
    "saturacao_o2" INTEGER,
    "glicemia_capilar" INTEGER,
    "alergias" TEXT,
    "classificacao_risco" TEXT,
    "observacoes" TEXT,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "triagens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "triagens_atendimento_id_key" ON "triagens"("atendimento_id");

-- AddForeignKey
ALTER TABLE "atendimentos" ADD CONSTRAINT "atendimentos_cidadao_id_fkey" FOREIGN KEY ("cidadao_id") REFERENCES "cidadaos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "atendimentos" ADD CONSTRAINT "atendimentos_ubs_id_fkey" FOREIGN KEY ("ubs_id") REFERENCES "unidades_saude"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "atendimentos" ADD CONSTRAINT "atendimentos_profissional_id_fkey" FOREIGN KEY ("profissional_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "triagens" ADD CONSTRAINT "triagens_atendimento_id_fkey" FOREIGN KEY ("atendimento_id") REFERENCES "atendimentos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "triagens" ADD CONSTRAINT "triagens_profissional_id_fkey" FOREIGN KEY ("profissional_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
