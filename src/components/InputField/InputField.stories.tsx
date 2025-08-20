import type { Meta, StoryObj } from '@storybook/react';
import { InputField } from './InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    helperText: 'This is some helper text.',
  },
};

export const Invalid: Story = {
  args: {
    ...Default.args,
    invalid: true,
    errorMessage: 'This field is required.',
  },
};

export const Disabled: Story = {
    args: {
        ...Default.args,
        disabled: true,
        value: "Can't touch this",
    }
};

export const Loading: Story = {
    args: {
        ...Default.args,
        loading: true,
    }
};

export const Filled: Story = {
    args: {
        ...Default.args,
        variant: 'filled',
    }
};

export const Ghost: Story = {
    args: {
        ...Default.args,
        variant: 'ghost',
    }
};