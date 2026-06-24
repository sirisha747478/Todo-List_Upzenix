export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export type FilterType = 'All' | 'Active' | 'Completed';
