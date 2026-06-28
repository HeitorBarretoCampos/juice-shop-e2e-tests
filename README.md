# Atividade Avaliativa 3 - Testes E2E (Juice Shop)

Este repositório contém a suíte de testes End-to-End (E2E) desenvolvida como parte da **Atividade Avaliativa 3**. O objetivo principal é cobrir todas as funcionalidades essenciais de um usuário comum no sistema OWASP Juice Shop, implementando os testes para as operações de **listagem, inserção, edição e exclusão (CRUD)** de registros de Endereços, utilizando a ferramenta **Playwright**.

## 👥 Equipe
*(Preencha com os nomes dos integrantes do seu grupo de 3 a 4 pessoas)*
- Heitor Barreto Campos
- [Nome do Integrante 2]
- [Nome do Integrante 3]
- [Nome do Integrante 4]

## 🛠️ Tecnologias Utilizadas
- **Node.js** e **TypeScript**
- **Playwright** (Framework de testes E2E)
- **Docker** (Para execução da aplicação alvo - OWASP Juice Shop)

---

## 🚀 Como Preparar o Ambiente

Para rodar os testes na sua máquina, siga os passos abaixo rigorosamente. É necessário ter o **Node.js** e o **Docker** instalados.

### 1. Subindo a aplicação alvo (Juice Shop)
Os testes são executados contra uma instância local do Juice Shop rodando em um container Docker. Para subir a aplicação, execute o seguinte comando no seu terminal:

```bash
docker run --rm -p 3000:3000 bkimminich/juice-shop
```
> **Nota:** A aplicação estará disponível na porta `3000`. Aguarde o terminal indicar que o servidor subiu com sucesso. Deixe este terminal aberto rodando em segundo plano.

### 2. Instalando as dependências de Teste
Em **um novo terminal**, faça o clone deste repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/HeitorBarretoCampos/juice-shop-e2e-tests.git
cd juice-shop-e2e-tests
```

Em seguida, instale as bibliotecas e os navegadores do Playwright:

```bash
npm install
npx playwright install
```

---

## 🏃 Como Executar os Testes

Com a aplicação rodando no Docker e as dependências instaladas, você tem 3 opções para rodar a suíte de testes:

### Opção 1: Execução com Navegador Visível (Headed Mode)
Ideal para demonstrações e para ver o robô interagindo com a interface em tempo real.
```bash
npx playwright test --headed
```

### Opção 2: Execução em Segundo Plano + Relatório (Headless Mode)
Ideal para integração contínua. Os testes rodam de forma mais rápida e geram um relatório final.
```bash
npx playwright test
```
*Para visualizar o relatório HTML detalhado de sucesso gerado por este comando, execute:*
```bash
npx playwright show-report
```

### Opção 3: Interface Visual Interativa (UI Mode)
Abre uma interface própria do Playwright que permite debugar passo-a-passo, ver a linha do tempo, acessar logs do navegador e inspecionar os seletores.
```bash
npx playwright test --ui
```

---

## 🧪 Cobertura dos Testes e Resultados Obtidos

Durante o desenvolvimento da atividade, estruturamos os testes para garantir a estabilidade diante dos comportamentos assíncronos do framework Angular (utilizado no Juice Shop).

O teste foi unificado em um único fluxo contínuo e sequencial (presente no arquivo `tests/crud-endereco.spec.ts`) para evitar vazamento de estado e falhas por concorrência. Ele realiza, **com sucesso**, as seguintes etapas:

1. **Bypass de Banners de Boas-Vindas:** O script detecta e fecha automaticamente modais e banners de cookies do Juice Shop que poderiam interceptar cliques.
2. **Registro de Usuário:** Criação de um novo usuário dinâmico e preenchimento das perguntas de segurança. Validação das restrições de botões (aguardando a liberação dos botões após a validação do Angular).
3. **Autenticação (Login):** Preenchimento das credenciais criadas e validação da efetivação do login (verificação da presença do ícone de carrinho de compras).
4. **CRUD de Endereços:**
   - **Create (Inserção):** Navegação até a área de endereços salvos, preenchimento e submissão do formulário de novo endereço.
   - **Read (Listagem):** Verificação da tabela de endereços garantindo que a nova rua e cidade inseridas foram renderizadas corretamente na lista.
   - **Update (Edição):** Ação de editar a linha da tabela recém-criada, limpeza do input de logradouro e atualização para um novo valor. Validação da persistência da alteração.
   - **Delete (Exclusão):** Deleção da linha inserida e validação rigorosa verificando que a lista agora possui contagem `zero` de elementos contendo o endereço cadastrado.

### ✅ Resultado Final
Os testes foram aprovados (`1 passed`), garantindo que o ciclo de vida completo de um registro (Inserção, Leitura, Atualização e Exclusão) pode ser executado por um usuário comum sem falhas no sistema.
