# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: main-flow.spec.ts >> navegação mobile básica
- Location: src\tests\e2e\main-flow.spec.ts:85:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Soluções' }) resolved to 3 elements:
    1) <a href="/solucoes" class="rounded-md px-2 py-3 text-sm font-medium text-foreground hover:bg-muted">Soluções</a> aka getByLabel('Navegação principal (móvel)').getByRole('link', { name: 'Soluções' })
    2) <a tabindex="0" type="button" data-slot="button" href="/diagnostico" class="group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destr…>Encontrar soluções</a> aka getByRole('link', { name: 'Encontrar soluções' })
    3) <a href="/solucoes" class="hover:text-foreground">Soluções</a> aka getByLabel('Links do rodapé').getByRole('link', { name: 'Soluções' })

Call log:
  - waiting for getByRole('link', { name: 'Soluções' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "Jung-Hormesa" [ref=e4] [cursor=pointer]:
        - /url: /
      - button "Fechar menu" [expanded] [active] [ref=e5]:
        - img
    - navigation "Navegação principal (móvel)" [ref=e6]:
      - generic [ref=e7]:
        - link "Início" [ref=e8] [cursor=pointer]:
          - /url: /
        - link "Como funciona" [ref=e9] [cursor=pointer]:
          - /url: /como-funciona
        - link "Diagnóstico" [ref=e10] [cursor=pointer]:
          - /url: /diagnostico
        - link "Soluções" [ref=e11] [cursor=pointer]:
          - /url: /solucoes
        - link "Sobre" [ref=e12] [cursor=pointer]:
          - /url: /sobre
        - link "Contato" [ref=e13] [cursor=pointer]:
          - /url: /contato
  - main [ref=e14]:
    - generic [ref=e16]:
      - heading "Encontre a solução ideal para seu processo industrial" [level=1] [ref=e17]
      - paragraph [ref=e18]: Responda algumas perguntas e conheça as tecnologias Jung-Hormesa mais relacionadas à sua necessidade.
      - link "Encontrar soluções" [ref=e19] [cursor=pointer]:
        - /url: /diagnostico
    - generic [ref=e21]:
      - generic [ref=e23]:
        - img [ref=e24]
        - paragraph [ref=e26]: Fusão e manutenção de metal
      - generic [ref=e28]:
        - img [ref=e29]
        - paragraph [ref=e32]: Dosagem e transferência
      - generic [ref=e34]:
        - img [ref=e35]
        - paragraph [ref=e42]: Reciclagem e recuperação
      - generic [ref=e44]:
        - img [ref=e45]
        - paragraph [ref=e48]: Automação e modernização
    - paragraph [ref=e51]: O configurador apresenta famílias de tecnologias relacionadas às informações fornecidas. A configuração final dependerá de uma avaliação das condições específicas do processo.
  - contentinfo [ref=e52]:
    - generic [ref=e53]:
      - paragraph [ref=e54]: Jung-Hormesa — Configurador de soluções industriais. Identidade visual provisória.
      - navigation "Links do rodapé" [ref=e55]:
        - link "Soluções" [ref=e56] [cursor=pointer]:
          - /url: /solucoes
        - link "Sobre" [ref=e57] [cursor=pointer]:
          - /url: /sobre
        - link "Contato" [ref=e58] [cursor=pointer]:
          - /url: /contato
        - link "Política de Privacidade" [ref=e59] [cursor=pointer]:
          - /url: /politica-de-privacidade
  - alert [ref=e60]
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
  81 |   expect(response?.status()).toBe(404);
  82 |   await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();
  83 | });
  84 | 
  85 | test('navegação mobile básica', async ({ page }) => {
  86 |   await page.setViewportSize({ width: 375, height: 812 });
  87 |   await page.goto('/');
  88 | 
  89 |   await page.getByRole('button', { name: 'Abrir menu' }).click();
> 90 |   await page.getByRole('link', { name: 'Soluções' }).click();
     |                                                      ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Soluções' }) resolved to 3 elements:
  91 |   await expect(page).toHaveURL('/solucoes');
  92 | });
  93 | 
```