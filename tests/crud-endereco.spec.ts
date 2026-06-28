import { test, expect } from '@playwright/test';

test.describe('Juice Shop - Endereços (CRUD)', () => {
  const email = `testuser_${Date.now()}@example.com`;
  const password = 'Password123!';

  // Juntamos em um único teste para garantir a sequência correta 
  // (Registro -> Login -> CRUD de Endereço) sem problemas de paralelismo ou estado
  test('Fluxo completo: Registrar, Logar, Criar, Listar, Editar e Deletar Endereço', async ({ page }) => {
    
    // ==========================================
    // 1. REGISTRO E LOGIN
    // ==========================================
    await page.goto('/');
    
    // Fechar banners iniciais caso apareçam
    await page.locator('button[aria-label="Close Welcome Banner"]').click({ timeout: 3000 }).catch(() => {});
    await page.locator('a[aria-label="dismiss cookie message"]').click({ timeout: 3000 }).catch(() => {});

    // Navegar diretamente para a página de registro
    await page.goto('/#/register');
    await page.waitForTimeout(1000); // Aguarda carregamento do form

    // Preencher formulário de registro
    await page.locator('input#emailControl').fill(email);
    await page.locator('input#passwordControl').fill(password);
    await page.locator('input#repeatPasswordControl').fill(password);
    
    // Selecionar pergunta de segurança e responder
    await page.locator('mat-select[name="securityQuestion"]').click({ force: true });
    await page.locator('mat-option').first().click({ force: true });
    await page.locator('input#securityAnswerControl').fill('TestAnswer');

    // Clicar em registrar (espera habilitar antes)
    await expect(page.locator('button#registerButton')).toBeEnabled({ timeout: 10000 });
    await page.locator('button#registerButton').click({ force: true });

    // Aguarda o redirecionamento para o login
    await page.waitForTimeout(2000);
    
    // Garante que está na página de login, se não estiver, força a navegação
    if (!page.url().includes('login')) {
      await page.goto('/#/login');
      await page.waitForTimeout(1000);
    }

    // Fazer Login com o usuário criado
    await page.locator('input#email').fill(email);
    await page.locator('input#password').fill(password);
    
    // Espera habilitar antes de forçar clique
    await expect(page.locator('button#loginButton')).toBeEnabled({ timeout: 10000 });
    await page.locator('button#loginButton').click({ force: true });

    // Aguardar login ser processado
    await page.waitForTimeout(2000);
    // Valida que o carrinho de compras está visível (forma mais segura de ver que logou do que o account menu)
    await expect(page.locator('button[aria-label="Show the shopping cart"]')).toBeVisible({ timeout: 10000 });

    // ==========================================
    // 2. NAVEGAR PARA ENDEREÇOS (LISTAGEM INICIAL)
    // ==========================================
    await page.goto('/#/address/saved');
    await page.waitForTimeout(2000); // Aguarda a tela carregar completamente

    // ==========================================
    // 3. INSERÇÃO (CREATE)
    // ==========================================
    await page.locator('button.btn-new').or(page.locator('button[aria-label="Add a new address"]')).first().click({ force: true });
    
    await page.locator('input[placeholder="Please provide a country."]').fill('Brasil');
    await page.locator('input[placeholder="Please provide a name."]').fill('Usuário Teste');
    await page.locator('input[placeholder="Please provide a mobile number."]').fill('11999999999');
    await page.locator('input[placeholder="Please provide a ZIP code."]').fill('01000000');
    await page.locator('textarea[placeholder="Please provide an address."]').fill('Rua de Teste, 123');
    await page.locator('input[placeholder="Please provide a city."]').fill('São Paulo');
    await page.locator('button#submitButton').click({ force: true });
    await page.waitForTimeout(1000); // Esperar atualização da lista

    // ==========================================
    // 4. LISTAGEM (READ)
    // ==========================================
    const row = page.locator('mat-row').first();
    await expect(row).toContainText('Rua de Teste, 123');
    await expect(row).toContainText('São Paulo');

    // ==========================================
    // 5. EDIÇÃO (UPDATE)
    // ==========================================
    await row.locator('button[aria-label="Edit address"], mat-cell.mat-column-Edit button').click({ force: true });
    // Limpar o campo e preencher o novo valor
    await page.locator('textarea[placeholder="Please provide an address."]').fill('Rua Modificada, 456');
    await page.locator('button#submitButton').click({ force: true });
    await page.waitForTimeout(1000); // Esperar atualização da lista

    // Validar Edição (Read)
    await expect(page.locator('mat-row').first()).toContainText('Rua Modificada, 456');

    // ==========================================
    // 6. EXCLUSÃO (DELETE)
    // ==========================================
    await page.locator('mat-row').first().locator('button[aria-label="Delete address"], mat-cell.mat-column-Remove button').click({ force: true });
    await page.waitForTimeout(1000); // Esperar sumir da lista

    // Validar Exclusão (a lista deve ficar vazia ou o endereço modificado não estar presente)
    await expect(page.locator('mat-row').filter({ hasText: 'Rua Modificada, 456' })).toHaveCount(0);
  });
});
