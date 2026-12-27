import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../lib/components/Popover';
import { Button } from '../Button';

import {
  TreePicker,
  type TreePickerItem,
  type TreePickerProps,
} from './TreePicker';

const departments: TreePickerItem[] = [
  { value: 'headquarters', label: '本社' },
  {
    value: 'devices',
    label: '電子デバイス事業本部',
    children: [
      {
        value: 'osaka',
        label: '大阪製作所',
        children: [
          { value: 'osaka-manufacturing', label: '製造部' },
          { value: 'osaka-quality', label: '品質保証部' },
        ],
      },
      {
        value: 'kumamoto',
        label: '熊本製作所',
        children: [
          { value: 'kumamoto-manufacturing', label: '製造部' },
          { value: 'kumamoto-quality', label: '品質保証部' },
        ],
      },
    ],
  },
  { value: 'sales', label: '営業本部' },
];

const markAdded = (
  items: TreePickerItem[],
  added: string[]
): TreePickerItem[] =>
  items.map((item) => ({
    ...item,
    ...(added.includes(item.value) && { disabled: true, note: '追加済み' }),
    children: markAdded(item.children ?? [], added),
  }));

const findPath = (items: TreePickerItem[], value: string): string[] => {
  for (const item of items) {
    if (item.value === value) return [item.label];
    const path = findPath(item.children ?? [], value);
    if (path.length > 0) return [item.label, ...path];
  }
  return [];
};

const Picked = ({ title, values }: { title: string; values: string[] }) => (
  <div className="text-sm">
    <p>{title}</p>
    {values.length === 0 ? (
      <p>なし</p>
    ) : (
      <ul className="pl-5 list-disc">
        {values.map((value) => (
          <li key={value}>
            {findPath(departments, value).join(' / ')}(value: {value})
          </li>
        ))}
      </ul>
    )}
  </div>
);

const meta = {
  title: 'Components/TreePicker',
  component: TreePicker,
  tags: ['autodocs'],
  args: {
    items: markAdded(departments, ['osaka']),
    onSelect: () => {},
    searchPlaceholder: '部署を検索',
    emptyMessage: '該当する部署がありません',
  },
} satisfies Meta<typeof TreePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

const DefaultRender = (args: TreePickerProps) => {
  const [picked, setPicked] = React.useState<string | null>(null);

  return (
    <div className="gap-6 flex items-start">
      <TreePicker {...args} onSelect={setPicked} />
      <Picked title="選んだ部署" values={picked === null ? [] : [picked]} />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <DefaultRender {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Every level can be picked, and only the arrow opens and closes one. `disabled` applies to that row alone: 大阪製作所 cannot be picked, the departments below it can.',
      },
    },
  },
};

const InPopoverRender = (args: TreePickerProps) => {
  const [open, setOpen] = React.useState(false);
  const [added, setAdded] = React.useState<string[]>([]);

  return (
    <div className="gap-6 flex items-start">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button intent="secondary">ビューを追加</Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="p-0 w-auto border-0 shadow-none!"
        >
          <TreePicker
            {...args}
            items={markAdded(departments, added)}
            onSelect={(value) => {
              setAdded([...added, value]);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      <Picked title="追加した部署" values={added} />
    </div>
  );
};

export const InPopover: Story = {
  render: (args) => <InPopoverRender {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'In a popover the search field takes focus on opening, and the search starts empty each time. The list scrolls when there is not enough room.',
      },
    },
  },
};
