import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';

// Mock Data for the table
type User = {
  id: number;
  name: string;
  age: number;
  city: string;
};

const mockUsers: User[] = [
  { id: 1, name: 'John Doe', age: 32, city: 'New York' },
  { id: 2, name: 'Jane Smith', age: 28, city: 'London' },
  { id: 3, name: 'Sam Green', age: 45, city: 'Paris' },
  { id: 4, name: 'Alice Brown', age: 23, city: 'Tokyo' },
];

// ✅ Properly typed columns
const mockColumns: { key: keyof User; title: string; sortable?: boolean }[] = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'age', title: 'Age', sortable: true },
  { key: 'city', title: 'City' },
];

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: mockUsers,
    columns: mockColumns,
  },
};

export const Selectable: Story = {
  args: {
    ...Default.args,
    selectable: true,
    onRowSelect: (selectedRows) => console.log('Selected Rows:', selectedRows),
  },
};

export const Loading: Story = {
  args: {
    ...Default.args,
    loading: true,
    data: [], // Pass empty data while loading
  },
};

export const Empty: Story = {
  args: {
    ...Default.args,
    data: [], // Pass empty data to show empty state
  },
};
