-- CreateTable
CREATE TABLE "cidadaos" (
    "id" SERIAL NOT NULL,
    "nome_completo" TEXT NOT NULL,
    "nome_social" TEXT,
    "cpf" TEXT,
    "cns" TEXT,
    "data_nascimento" TIMESTAMP(3) NOT NULL,
    "sexo" TEXT NOT NULL,
    "raca_cor" TEXT,
    "nome_mae" TEXT,
    "nome_pai" TEXT,
    "telefone" TEXT,
    "email" TEXT,
    "endereco_logradouro" TEXT,
    "endereco_numero" TEXT,
    "endereco_complemento" TEXT,
    "endereco_bairro" TEXT,
    "endereco_cep" TEXT,
    "endereco_cidade" TEXT,
    "endereco_uf" TEXT,
    "observacoes" TEXT,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,
    "ubs_referencia_id" INTEGER,

    CONSTRAINT "cidadaos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cidadaos_cpf_key" ON "cidadaos"("cpf");

-- CreateIndex
CREATE UNIQUE INDEX "cidadaos_cns_key" ON "cidadaos"("cns");

-- AddForeignKey
ALTER TABLE "cidadaos" ADD CONSTRAINT "cidadaos_ubs_referencia_id_fkey" FOREIGN KEY ("ubs_referencia_id") REFERENCES "unidades_saude"("id") ON DELETE SET NULL ON UPDATE CASCADE;
