import { Locator, Page } from '@playwright/test';

export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type TaskPriority = 'high' | 'medium' | 'low';

export interface NewTaskInput {
  title: string;
  note?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  tag?: string;
}

export class DailyQaDeskPage {
  readonly page: Page;
  readonly titleInput: Locator;
  readonly statusSelect: Locator;
  readonly prioritySelect: Locator;
  readonly tagInput: Locator;
  readonly noteInput: Locator;
  readonly addButton: Locator;
  readonly loadSampleButton: Locator;
  readonly resetDemoButton: Locator;
  readonly searchInput: Locator;
  readonly filterPriority: Locator;

  readonly kpiTotal: Locator;
  readonly kpiTodo: Locator;
  readonly kpiProgress: Locator;
  readonly kpiDone: Locator;

  readonly todoColumn: Locator;
  readonly inProgressColumn: Locator;
  readonly doneColumn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titleInput = page.getByTestId('task-title-input');
    this.statusSelect = page.getByTestId('task-status-select');
    this.prioritySelect = page.getByTestId('task-priority-select');
    this.tagInput = page.getByTestId('task-tag-input');
    this.noteInput = page.getByTestId('task-note-input');
    this.addButton = page.getByTestId('add-task-btn');
    this.loadSampleButton = page.getByTestId('load-sample-btn');
    this.resetDemoButton = page.getByTestId('reset-demo-btn');
    this.searchInput = page.getByTestId('search-input');
    this.filterPriority = page.getByTestId('filter-priority');

    this.kpiTotal = page.getByTestId('kpi-total');
    this.kpiTodo = page.getByTestId('kpi-todo');
    this.kpiProgress = page.getByTestId('kpi-progress');
    this.kpiDone = page.getByTestId('kpi-done');

    this.todoColumn = page.getByTestId('column-todo');
    this.inProgressColumn = page.getByTestId('column-in-progress');
    this.doneColumn = page.getByTestId('column-done');
  }

  async goto(): Promise<void> {
    await this.page.goto('');
  }

  async loadSampleData(): Promise<void> {
    await this.loadSampleButton.click();
  }

  async resetDemo(): Promise<void> {
    await this.resetDemoButton.click();
  }

  async addTask({
    title,
    note = '',
    status = 'todo',
    priority = 'medium',
    tag = '',
  }: NewTaskInput): Promise<void> {
    await this.titleInput.fill(title);
    if (note) await this.noteInput.fill(note);
    await this.statusSelect.selectOption(status);
    await this.prioritySelect.selectOption(priority);
    if (tag) await this.tagInput.fill(tag);
    await this.addButton.click();
  }

  taskCardByTitle(title: string): Locator {
    return this.page.locator('.task-card').filter({
      has: this.page.getByTestId('task-title').filter({ hasText: title }),
    });
  }

  async moveTaskNext(title: string): Promise<void> {
    await this.taskCardByTitle(title).getByTestId('move-task-btn').click();
  }

  async deleteTask(title: string): Promise<void> {
    await this.taskCardByTitle(title).getByTestId('delete-task-btn').click();
  }
}
