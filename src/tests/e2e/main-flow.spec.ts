import { expect, test } from '@playwright/test';

test('fluxo principal: home → diagnóstico → resultado → solução → contato', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Encontre a solução ideal para seu processo industrial' })).toBeVisible();

  await page.getByRole('link', { name: 'Encontrar soluções' }).click();
  await expect(page).toHaveURL('/diagnostico');

  // Etapa 1 — Necessidade (múltipla escolha)
  await page.getByRole('checkbox', { name: 'Fundir metal' }).click();
  await page.getByRole('button', { name: 'Avançar' }).click();

  // Etapa 2 — Metal
  await expect(page.getByText('Etapa 2 de 6')).toBeVisible();
  await page.getByRole('radio', { name: 'Alumínio' }).click();
  await page.getByRole('button', { name: 'Avançar' }).click();

  // Etapa 3 — Matéria-prima
  await expect(page.getByText('Etapa 3 de 6')).toBeVisible();
  await page.getByRole('radio', { name: 'Lingotes' }).click();
  await page.getByRole('button', { name: 'Avançar' }).click();

  // Etapa 4 — Processo
  await expect(page.getByText('Etapa 4 de 6')).toBeVisible();
  await page.getByRole('radio', { name: 'HPDC — fundição sob alta pressão' }).click();
  await page.getByRole('button', { name: 'Avançar' }).click();

  // Etapa 5 — Capacidade
  await expect(page.getByText('Etapa 5 de 6')).toBeVisible();
  await page.getByRole('radio', { name: 'Ainda não sei' }).click();
  await page.getByRole('button', { name: 'Avançar' }).click();

  // Etapa 6 — Objetivo
  await expect(page.getByText('Etapa 6 de 6')).toBeVisible();
  await page.getByRole('radio', { name: 'Baixa produtividade' }).click();
  await page.getByRole('button', { name: 'Ver resultado' }).click();

  // Resultado
  await expect(page).toHaveURL('/resultado');
  await expect(page.getByRole('heading', { name: 'Seu resultado' })).toBeVisible();
  await expect(page.getByText('Central de fusão para HPDC').first()).toBeVisible();
  await expect(
    page.getByText(
      'As sugestões apresentadas são preliminares. A configuração final depende da análise das condições específicas do processo, da matéria-prima, da capacidade e da infraestrutura disponível.'
    )
  ).toBeVisible();

  // Abrir solução e voltar
  await page.getByRole('link', { name: 'Ver solução' }).first().click();
  await expect(page).toHaveURL('/solucoes/central-fusao-hpdc');
  await expect(page.getByRole('heading', { name: 'Central de fusão para HPDC' })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL('/resultado');

  // Contato
  await page.getByRole('link', { name: 'Falar com a equipe' }).click();
  await expect(page).toHaveURL('/contato');

  await page.getByLabel('Nome').fill('Maria Silva');
  await page.getByLabel('Empresa').fill('Fundição Silva Ltda');
  await page.getByLabel('E-mail').fill('maria@example.com');
  await page.getByRole('checkbox', { name: /Autorizo a Jung-Hormesa/ }).click();
  await page.getByRole('button', { name: 'Enviar' }).click();

  await expect(
    page.getByText('Formulário demonstrativo concluído. O envio real será habilitado em uma próxima etapa.')
  ).toBeVisible();
});

test('acesso direto a /resultado sem diagnóstico mostra estado vazio', async ({ page }) => {
  await page.goto('/resultado');
  await expect(page.getByRole('heading', { name: 'Nenhum diagnóstico em andamento' })).toBeVisible();
  await page.getByRole('link', { name: 'Iniciar diagnóstico' }).click();
  await expect(page).toHaveURL('/diagnostico');
});

test('slug de solução inexistente mostra página não encontrada', async ({ page }) => {
  const response = await page.goto('/solucoes/nao-existe');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();
});

test('navegação mobile básica', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await page
    .getByLabel('Navegação principal (móvel)')
    .getByRole('link', { name: 'Soluções', exact: true })
    .click();
  await expect(page).toHaveURL('/solucoes');
});
