-- CreateTable
CREATE TABLE "consultas_soap" (
    "id" SERIAL NOT NULL,
    "atendimento_id" INTEGER NOT NULL,
    "profissional_id" INTEGER NOT NULL,
    "subjetivo" TEXT,
    "objetivo_notas" TEXT,
    "avaliacao_notas" TEXT,
    "plano_notas" TEXT,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "consultas_soap_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "diagnosticos" (
    "id" SERIAL NOT NULL,
    "soap_id" INTEGER NOT NULL,
    "cid_codigo" TEXT NOT NULL,
    "cid_nome" TEXT,
    "e_principal" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "diagnosticos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prescricoes" (
    "id" SERIAL NOT NULL,
    "soap_id" INTEGER NOT NULL,
    "medicamento_nome" TEXT NOT NULL,
    "posologia" TEXT NOT NULL,
    "quantidade" TEXT,
    "uso_continuo" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "prescricoes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "solicitacoes_exames" (
    "id" SERIAL NOT NULL,
    "soap_id" INTEGER NOT NULL,
    "exame_nome" TEXT NOT NULL,
    "justificativa" TEXT,
    "urgente" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "solicitacoes_exames_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "consultas_soap_atendimento_id_key" ON "consultas_soap"("atendimento_id");

-- AddForeignKey
ALTER TABLE "consultas_soap" ADD CONSTRAINT "consultas_soap_atendimento_id_fkey" FOREIGN KEY ("atendimento_id") REFERENCES "atendimentos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consultas_soap" ADD CONSTRAINT "consultas_soap_profissional_id_fkey" FOREIGN KEY ("profissional_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "diagnosticos" ADD CONSTRAINT "diagnosticos_soap_id_fkey" FOREIGN KEY ("soap_id") REFERENCES "consultas_soap"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prescricoes" ADD CONSTRAINT "prescricoes_soap_id_fkey" FOREIGN KEY ("soap_id") REFERENCES "consultas_soap"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "solicitacoes_exames" ADD CONSTRAINT "solicitacoes_exames_soap_id_fkey" FOREIGN KEY ("soap_id") REFERENCES "consultas_soap"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
