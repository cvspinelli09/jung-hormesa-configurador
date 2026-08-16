# 06 — Árvore de Diagnóstico (6 etapas)

Diferente de um motor técnico complexo (arquivado em `archive/phase0-v1`), esta árvore é
**linear e simples**: 6 perguntas fixas, sem sub-árvores condicionais. Fonte de verdade em
código: `src/data/questions.ts` (validado por `src/types/diagnostic.ts` via Zod).

Todas as perguntas permitem "Ainda não sei" (exceto onde indicado) e nenhuma resposta é
obrigatória para avançar — "ainda não sei" nunca elimina soluções (ver `09_recomendador.md`).

## 1. Necessidade (múltipla escolha)

Fundir metal · Manter metal líquido · Alimentar máquinas de fundição · Dosar metal
automaticamente · Transportar metal líquido · Reciclar sucata · Recuperar metal de escória ·
Processar cavacos · Melhorar a qualidade do metal · Produzir tarugos · Produzir lingotes ·
Reduzir consumo de energia · Reduzir perdas metálicas · Aumentar produção · Reduzir emissões ·
Automatizar uma instalação · Reformar um equipamento · Implantar uma linha completa · Ainda não
sei.

## 2. Metal (escolha única)

Alumínio · Cobre · Bronze · Latão · Magnésio · Zinco ou Zamak · Chumbo · Ouro · Prata · Platina
· Outros metais preciosos · Ligas especiais · Ainda não definido.

## 3. Matéria-prima (escolha única)

Lingotes · Metal líquido · Retornos internos · Galhos e canais · Peças refugadas · Sucata limpa
· Sucata contaminada · Cavacos · Escória ou dross · Material pintado ou oleoso · Pós metálicos ·
Mistura de materiais · Outro · Ainda não sei.

## 4. Processo ou aplicação (escolha única)

HPDC — fundição sob alta pressão · LPDC — fundição sob baixa pressão · GDC — fundição por
gravidade · Fundição em areia · Extrusão · Produção de tarugos · Produção de lingotes ·
Reciclagem de metais · Recuperação de escória · Joalheria · Laboratório ou pesquisa ·
Prestação de serviços · Outro processo · Ainda não sei.

## 5. Capacidade aproximada (escolha única — apenas categoria de navegação)

Até 100 kg/h · De 100 a 500 kg/h · De 500 kg/h a 1 t/h · De 1 a 3 t/h · De 3 a 10 t/h · Acima de
10 t/h · Ainda não sei.

**Regra explícita**: a capacidade nunca elimina soluções, apenas acrescenta uma pequena
relevância na pontuação (peso 3, ver `09_recomendador.md`).

## 6. Objetivo ou problema principal (escolha única)

Consumo de energia · Perda de metal · Formação de escória · Baixa produtividade · Temperatura
instável · Contaminação do metal · Inclusões ou porosidade · Excesso de trabalho manual ·
Dificuldade de transferência · Falta de capacidade · Manutenção frequente · Emissão de fumos ·
Geração de resíduos · Qualidade do produto · Segurança do processo · Implantação de novo
processo · Ainda não sei.

## Navegação

Avançar / voltar / editar qualquer etapa já respondida / indicador de progresso (1 de 6 … 6 de
6) / reiniciar a qualquer momento. Estado mantido em memória (Context + reducer) durante a
sessão do diagnóstico — nada é persistido de forma permanente (ver `08_modelo_de_dados.md`).
