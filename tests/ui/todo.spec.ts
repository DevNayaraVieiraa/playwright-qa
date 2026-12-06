import { test, expect } from '@playwright/test';
import { TodoPage } from '../../pages/TodoPage';

test.describe('TodoMVC - gerenciamento de tarefas', () => {
  let todo: TodoPage;

  test.beforeEach(async ({ page }) => {
    todo = new TodoPage(page);
    await todo.goto();
  });

  test('CT01 - deve adicionar uma tarefa', async () => {
    await todo.addTodos('Escrever casos de teste');
    await todo.expectCount(1);
    await expect(todo.items.first()).toHaveText('Escrever casos de teste');
  });

  test('CT02 - deve atualizar o contador de itens pendentes', async () => {
    await todo.addTodos('Tarefa A', 'Tarefa B', 'Tarefa C');
    await expect(todo.counter).toHaveText('3 items left');
  });

  test('CT03 - deve marcar tarefa como concluída', async () => {
    await todo.addTodos('Revisar bug', 'Rodar regressão');
    await todo.complete('Revisar bug');
    await expect(todo.item('Revisar bug')).toHaveClass(/completed/);
    await expect(todo.counter).toHaveText('1 item left');
  });

  test('CT04 - deve filtrar tarefas ativas e concluídas', async () => {
    await todo.addTodos('Ativa', 'Concluída');
    await todo.complete('Concluída');
    await todo.filter('Active');
    await todo.expectCount(1);
    await expect(todo.items).toHaveText(['Ativa']);
    await todo.filter('Completed');
    await expect(todo.items).toHaveText(['Concluída']);
  });

  test('CT05 - deve limpar tarefas concluídas', async () => {
    await todo.addTodos('Manter', 'Remover');
    await todo.complete('Remover');
    await todo.clearCompleted.click();
    await expect(todo.items).toHaveText(['Manter']);
  });

  test('CT06 - não deve adicionar tarefa vazia', async () => {
    await todo.newTodo.press('Enter');
    await todo.expectCount(0);
  });

  test('CT07 - deve editar uma tarefa com duplo clique', async () => {
    await todo.addTodos('Texto antigo');
    await todo.item('Texto antigo').dblclick();
    const edit = todo.page.getByTestId('todo-item').getByRole('textbox', { name: 'Edit' });
    await edit.fill('Texto novo');
    await edit.press('Enter');
    await expect(todo.items).toHaveText(['Texto novo']);
  });

  test('CT08 - deve manter tarefas após recarregar a página', async ({ page }) => {
    await todo.addTodos('Persistida');
    await page.reload();
    await expect(todo.items).toHaveText(['Persistida']);
  });
});
