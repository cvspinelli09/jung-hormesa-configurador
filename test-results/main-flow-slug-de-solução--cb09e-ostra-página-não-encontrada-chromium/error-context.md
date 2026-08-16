# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: main-flow.spec.ts >> slug de solução inexistente mostra página não encontrada
- Location: src\tests\e2e\main-flow.spec.ts:79:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 404
Received: 200
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "Jung-Hormesa" [ref=e4] [cursor=pointer]:
        - /url: /
      - navigation "Navegação principal" [ref=e5]:
        - link "Início" [ref=e6] [cursor=pointer]:
          - /url: /
        - link "Como funciona" [ref=e7] [cursor=pointer]:
          - /url: /como-funciona
        - link "Diagnóstico" [ref=e8] [cursor=pointer]:
          - /url: /diagnostico
        - link "Soluções" [ref=e9] [cursor=pointer]:
          - /url: /solucoes
        - link "Sobre" [ref=e10] [cursor=pointer]:
          - /url: /sobre
        - link "Contato" [ref=e11] [cursor=pointer]:
          - /url: /contato
  - main [ref=e12]:
    - status "Carregando" [ref=e14]
  - contentinfo [ref=e15]:
    - generic [ref=e16]:
      - paragraph [ref=e17]: Jung-Hormesa — Configurador de soluções industriais. Identidade visual provisória.
      - navigation "Links do rodapé" [ref=e18]:
        - link "Soluções" [ref=e19] [cursor=pointer]:
          - /url: /solucoes
        - link "Sobre" [ref=e20] [cursor=pointer]:
          - /url: /sobre
        - link "Contato" [ref=e21] [cursor=pointer]:
          - /url: /contato
        - link "Política de Privacidade" [ref=e22] [cursor=pointer]:
          - /url: /politica-de-privacidade
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | test('fluxo principal: home → diagnóstico → resultado → solução → contato', async ({ page }) => {
  4  |   await page.goto('/');
  5  |   await expect(page.getByRole('heading', { name: 'Encontre a solução ideal para seu processo industrial' })).toBeVisible();
  6  | 
  7  |   await page.getByRole('link', { name: 'Encontrar soluções' }).click();
  8  |   await expect(page).toHaveURL('/diagnostico');
  9  | 
  10 |   // Etapa 1 — Necessidade (múltipla escolha)
  11 |   await page.getByRole('checkbox', { name: 'Fundir metal' }).click();
  12 |   await page.getByRole('button', { name: 'Avançar' }).click();
  13 | 
  14 |   // Etapa 2 — Metal
  15 |   await expect(page.getByText('Etapa 2 de 6')).toBeVisible();
  16 |   await page.getByRole('radio', { name: 'Alumínio' }).click();
  17 |   await page.getByRole('button', { name: 'Avançar' }).click();
  18 | 
  19 |   // Etapa 3 — Matéria-prima
  20 |   await expect(page.getByText('Etapa 3 de 6')).toBeVisible();
  21 |   await page.getByRole('radio', { name: 'Lingotes' }).click();
  22 |   await page.getByRole('button', { name: 'Avançar' }).click();
  23 | 
  24 |   // Etapa 4 — Processo
  25 |   await expect(page.getByText('Etapa 4 de 6')).toBeVisible();
  26 |   await page.getByRole('radio', { name: 'HPDC — fundição sob alta pressão' }).click();
  27 |   await page.getByRole('button', { name: 'Avançar' }).click();
  28 | 
  29 |   // Etapa 5 — Capacidade
  30 |   await expect(page.getByText('Etapa 5 de 6')).toBeVisible();
  31 |   await page.getByRole('radio', { name: 'Ainda não sei' }).click();
  32 |   await page.getByRole('button', { name: 'Avançar' }).click();
  33 | 
  34 |   // Etapa 6 — Objetivo
  35 |   await expect(page.getByText('Etapa 6 de 6')).toBeVisible();
  36 |   await page.getByRole('radio', { name: 'Baixa produtividade' }).click();
  37 |   await page.getByRole('button', { name: 'Ver resultado' }).click();
  38 | 
  39 |   // Resultado
  40 |   await expect(page).toHaveURL('/resultado');
  41 |   await expect(page.getByRole('heading', { name: 'Seu resultado' })).toBeVisible();
  42 |   await expect(page.getByText('Central de fusão para HPDC').first()).toBeVisible();
  43 |   await expect(
  44 |     page.getByText(
  45 |       'As sugestões apresentadas são preliminares. A configuração final depende da análise das condições específicas do processo, da matéria-prima, da capacidade e da infraestrutura disponível.'
  46 |     )
  47 |   ).toBeVisible();
  48 | 
  49 |   // Abrir solução e voltar
  50 |   await page.getByRole('link', { name: 'Ver solução' }).first().click();
  51 |   await expect(page).toHaveURL('/solucoes/central-fusao-hpdc');
  52 |   await expect(page.getByRole('heading', { name: 'Central de fusão para HPDC' })).toBeVisible();
  53 | 
  54 |   await page.goBack();
  55 |   await expect(page).toHaveURL('/resultado');
  56 | 
  57 |   // Contato
  58 |   await page.getByRole('link', { name: 'Falar com a equipe' }).click();
  59 |   await expect(page).toHaveURL('/contato');
  60 | 
  61 |   await page.getByLabel('Nome').fill('Maria Silva');
  62 |   await page.getByLabel('Empresa').fill('Fundição Silva Ltda');
  63 |   await page.getByLabel('E-mail').fill('maria@example.com');
  64 |   await page.getByRole('checkbox', { name: /Autorizo a Jung-Hormesa/ }).click();
  65 |   await page.getByRole('button', { name: 'Enviar' }).click();
  66 | 
  67 |   await expect(
  68 |     page.getByText('Formulário demonstrativo concluído. O envio real será habilitado em uma próxima etapa.')
  69 |   ).toBeVisible();
  70 | });
  71 | 
  72 | test('acesso direto a /resultado sem diagnóstico mostra estado vazio', async ({ page }) => {
  73 |   await page.goto('/resultado');
  74 |   await expect(page.getByRole('heading', { name: 'Nenhum diagnóstico em andamento' })).toBeVisible();
  75 |   await page.getByRole('link', { name: 'Iniciar diagnóstico' }).click();
  76 |   await expect(page).toHaveURL('/diagnostico');
  77 | });
  78 | 
  79 | test('slug de solução inexistente mostra página não encontrada', async ({ page }) => {
  80 |   const response = await page.goto('/solucoes/nao-existe');
> 81 |   expect(response?.status()).toBe(404);
     |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  82 |   await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();
  83 | });
  84 | 
  85 | test('navegação mobile básica', async ({ page }) => {
  86 |   await page.setViewportSize({ width: 375, height: 812 });
  87 |   await page.goto('/');
  88 | 
  89 |   await page.getByRole('button', { name: 'Abrir menu' }).click();
  90 |   await page.getByRole('link', { name: 'Soluções' }).click();
  91 |   await expect(page).toHaveURL('/solucoes');
  92 | });
  93 | 
```