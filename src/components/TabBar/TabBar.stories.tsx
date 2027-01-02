import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../../lib/components/Popover';

import { TabBar, Tab, TabBarAddButton, type TabBarProps } from './TabBar';

const meta = {
  title: 'Components/TabBar',
  component: TabBar,
  parameters: {
    layout: 'padded',
    radixDocs: {
      primitive: 'Tabs',
      url: 'https://www.radix-ui.com/primitives/docs/components/tabs',
    },
  },
  argTypes: {
    size: {
      control: 'radio',
      options: ['normal', 'small'],
      description: 'Size variant of the tab bar',
    },
    defaultValue: {
      control: 'text',
      description: 'The default active tab value',
    },
    value: {
      control: 'text',
      description: 'The controlled active tab value',
    },
    onValueChange: {
      action: 'tab changed',
      description: 'Callback when tab selection changes',
    },
  },
  args: {
    size: 'normal',
    defaultValue: 'tab1',
  },
} satisfies Meta<typeof TabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default story showing normal size
export const Default: Story = {
  render: (args) => (
    <TabBar {...args}>
      <Tab value="tab1">タブ1</Tab>
      <Tab value="tab2">タブ2</Tab>
      <Tab value="tab3">タブ3</Tab>
      <Tab value="tab4">タブ4</Tab>
      <Tab value="tab5">タブ5</Tab>
      <Tab value="tab6">タブ6</Tab>
      <Tab value="tab7">タブ7</Tab>
    </TabBar>
  ),
};

// Small size variant
export const Small: Story = {
  args: {
    size: 'small',
  },
  render: (args) => (
    <TabBar {...args}>
      <Tab value="tab1">タブ1</Tab>
      <Tab value="tab2">タブ2</Tab>
      <Tab value="tab3">タブ3</Tab>
      <Tab value="tab4">タブ4</Tab>
      <Tab value="tab5">タブ5</Tab>
      <Tab value="tab6">タブ6</Tab>
      <Tab value="tab7">タブ7</Tab>
    </TabBar>
  ),
};

// Different states showcase
export const AllStates: Story = {
  render: () => (
    <div className="space-y-lg">
      {/* Normal size - all states */}
      <div>
        <h3 className="text-lg font-medium mb-md">Normal Size - All States</h3>
        <TabBar defaultValue="tab3">
          <Tab value="tab1">デフォルト</Tab>
          <Tab value="tab2">ホバー時</Tab>
          <Tab value="tab3">選択中</Tab>
          <Tab value="tab4" disabled>
            利用不可時
          </Tab>
        </TabBar>
      </div>

      {/* Small size - all states */}
      <div>
        <h3 className="text-lg font-medium mb-md">Small Size - All States</h3>
        <TabBar size="small" defaultValue="tab3">
          <Tab value="tab1">デフォルト</Tab>
          <Tab value="tab2">ホバー時</Tab>
          <Tab value="tab3">選択中</Tab>
          <Tab value="tab4" disabled>
            利用不可時
          </Tab>
        </TabBar>
      </div>
    </div>
  ),
};

// Overflow story - constrained width to trigger overflow
export const Overflow: Story = {
  render: (args) => (
    <div style={{ maxWidth: 400 }}>
      <TabBar {...args}>
        <Tab value="tab1">タブ1</Tab>
        <Tab value="tab2">タブ2</Tab>
        <Tab value="tab3">タブ3</Tab>
        <Tab value="tab4">タブ4</Tab>
        <Tab value="tab5">タブ5</Tab>
        <Tab value="tab6">タブ6</Tab>
        <Tab value="tab7">タブ7</Tab>
      </TabBar>
    </div>
  ),
};

export const OverflowScroll: Story = {
  ...Overflow,
  args: { overflowMode: 'scroll', defaultValue: 'tab1' },
  parameters: {
    docs: {
      description: {
        story:
          '`overflowMode="scroll"` keeps every tab in the bar and scrolls it with a visible scrollbar instead of collapsing tabs into a menu.',
      },
    },
  },
};

// Overflow with controlled state - shows active tab in overflow
const OverflowWithActiveInDropdownRender = () => {
  const [value, setValue] = React.useState('tab6');
  return (
    <div style={{ maxWidth: 400 }}>
      <TabBar value={value} onValueChange={setValue}>
        <Tab value="tab1">タブ1</Tab>
        <Tab value="tab2">タブ2</Tab>
        <Tab value="tab3">タブ3</Tab>
        <Tab value="tab4">タブ4</Tab>
        <Tab value="tab5">タブ5</Tab>
        <Tab value="tab6">タブ6</Tab>
        <Tab value="tab7">タブ7</Tab>
      </TabBar>
    </div>
  );
};

export const OverflowWithActiveInDropdown: Story = {
  render: () => <OverflowWithActiveInDropdownRender />,
};

// Overflow with custom label
export const OverflowCustomLabel: Story = {
  render: (args) => (
    <div style={{ maxWidth: 400 }}>
      <TabBar {...args} moreLabel={(count) => `他${count}件`}>
        <Tab value="tab1">タブ1</Tab>
        <Tab value="tab2">タブ2</Tab>
        <Tab value="tab3">タブ3</Tab>
        <Tab value="tab4">タブ4</Tab>
        <Tab value="tab5">タブ5</Tab>
        <Tab value="tab6">タブ6</Tab>
        <Tab value="tab7">タブ7</Tab>
      </TabBar>
    </div>
  ),
};

const MobileRender = ({ initialValue = 'profile' }) => {
  const [value, setValue] = React.useState(initialValue);
  return (
    <TabBar value={value} onValueChange={setValue}>
      <Tab value="profile">プロフィール</Tab>
      <Tab value="email">メール配信設定</Tab>
      <Tab value="two-factor">二要素認証設定</Tab>
      <Tab value="language">言語設定</Tab>
      <Tab value="notifications">通知設定</Tab>
    </TabBar>
  );
};

// Desktop browsers report a fine pointer, which makes TabBar collapse into the
// dropdown. Answer that query as a phone would, so the story scrolls like one.
const withoutFinePointer = () => {
  const matchMedia = window.matchMedia;
  window.matchMedia = (query) =>
    matchMedia.call(window, query === '(pointer: fine)' ? 'not all' : query);
  return () => {
    window.matchMedia = matchMedia;
  };
};

export const Mobile: Story = {
  render: () => <MobileRender />,
  beforeEach: withoutFinePointer,
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
  parameters: {
    docs: {
      // Its own iframe keeps the pointer override away from the other stories.
      story: { inline: false, height: '120px' },
      description: {
        story:
          'The normal size at 375px, as on a phone: 14px labels and 38px tabs. The bar scrolls sideways without a scrollbar and shades the edge that hides more tabs. The story reports no fine pointer, so it scrolls even with a mouse; on a real desktop the bar collapses into the "more" dropdown instead.',
      },
    },
  },
};

export const MobileActiveTabOutOfView: Story = {
  render: () => <MobileRender initialValue="notifications" />,
  beforeEach: withoutFinePointer,
  globals: {
    viewport: { value: 'mobile', isRotated: false },
  },
  parameters: {
    docs: {
      story: { inline: false, height: '120px' },
      description: {
        story:
          'Opened with the last tab selected, as from a deep link. The bar starts scrolled so the selected tab is in view.',
      },
    },
  },
};

export const TwoLine: Story = {
  render: (args) => (
    <TabBar {...args} defaultValue="osaka-manufacturing">
      <Tab value="all">全体</Tab>
      <Tab value="headquarters">本社</Tab>
      <Tab value="osaka" subLabel="電子デバイス事業本部">
        大阪製作所
      </Tab>
      <Tab value="osaka-manufacturing" subLabel="大阪製作所">
        製造部
      </Tab>
      <Tab value="kumamoto-quality" subLabel="熊本製作所">
        品質保証部
      </Tab>
    </TabBar>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`subLabel` adds a smaller, secondary line above the label, such as the parent of a department. Tabs without one keep the empty line so every label sits on the same baseline.',
      },
    },
  },
};

export const TwoLineLimitedWidth: Story = {
  render: (args) => (
    <TabBar {...args} defaultValue="quality">
      <Tab value="all">全体</Tab>
      <Tab
        value="quality"
        subLabel="電子デバイス事業本部 大阪製作所 生産技術統括部"
        className="max-w-60"
      >
        Packaging & Quality Engineering Group
      </Tab>
      <Tab value="making" subLabel="大阪製作所" className="max-w-60">
        製造部
      </Tab>
    </TabBar>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'With a maximum width in `className`, both lines of a longer tab end in "…". Shorter tabs keep their own width.',
      },
    },
  },
};

export const WithTooltip: Story = {
  render: (args) => (
    <TabBar {...args} defaultValue="osaka-manufacturing">
      <Tab value="all">全体</Tab>
      <Tab
        value="osaka"
        subLabel="電子デバイス事業本部"
        tooltip="電子デバイス事業本部 / 大阪製作所"
      >
        大阪製作所
      </Tab>
      <Tab
        value="osaka-manufacturing"
        subLabel="大阪製作所"
        tooltip="電子デバイス事業本部 / 大阪製作所 / 製造部"
      >
        製造部
      </Tab>
    </TabBar>
  ),
  parameters: {
    docs: {
      description: {
        story:
          '`tooltip` shows below the tab on hover and keyboard focus, such as the full path of a department. Tabs without one have no tooltip. Needs a `TooltipProvider`.',
      },
    },
  },
};

const departments = [
  '本社',
  '大阪製作所',
  '熊本製作所',
  '製造部',
  '品質保証部',
];

// The limit belongs to the user of TabBar, which only shows what it is given.
const maxAdded = 4;

const AddButtonRender = (args: TabBarProps) => {
  const [open, setOpen] = React.useState(false);
  const [added, setAdded] = React.useState<string[]>([]);
  const [value, setValue] = React.useState('全体');

  return (
    <div style={{ maxWidth: 400 }}>
      <TabBar
        {...args}
        value={value}
        onValueChange={setValue}
        addButton={
          added.length < maxAdded && (
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <TabBarAddButton label="ビューを追加" />
              </PopoverTrigger>
              <PopoverContent align="start" className="gap-xs flex flex-col">
                {departments
                  .filter((name) => !added.includes(name))
                  .map((name) => (
                    <button
                      key={name}
                      type="button"
                      className="cursor-pointer text-left"
                      onClick={() => {
                        setAdded([...added, name]);
                        setValue(name);
                        setOpen(false);
                      }}
                    >
                      {name}
                    </button>
                  ))}
              </PopoverContent>
            </Popover>
          )
        }
      >
        {['全体', ...added].map((name) => (
          <Tab key={name} value={name}>
            {name}
          </Tab>
        ))}
      </TabBar>
    </div>
  );
};

export const AddButton: Story = {
  args: { overflowMode: 'scroll' },
  render: (args) => <AddButtonRender {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          '`addButton` takes any component and sits right after the last tab, only with `overflowMode="scroll"`. Here `TabBarAddButton` opens a popover. This story leaves it out once four tabs are added.',
      },
    },
  },
};

const ClosableRender = (args: TabBarProps) => {
  const [names, setNames] = React.useState(['大阪製作所', '製造部', '営業']);
  const [value, setValue] = React.useState('製造部');

  const close = (name: string) => {
    setNames(names.filter((other) => other !== name));
    if (value === name) setValue('全体');
  };

  return (
    <TabBar {...args} value={value} onValueChange={setValue}>
      <Tab value="全体">全体</Tab>
      {names.map((name) => (
        <Tab
          key={name}
          value={name}
          subLabel="電子デバイス事業本部"
          onClose={() => close(name)}
          closeAriaLabel={`${name}を閉じる`}
        >
          {name}
        </Tab>
      ))}
    </TabBar>
  );
};

export const Closable: Story = {
  args: { overflowMode: 'scroll' },
  render: (args) => <ClosableRender {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          '`onClose` adds a close button, shown on hover with a mouse and always on touch. The Delete key calls it too. Tabs without it cannot be closed. Removing the tab, and choosing the next one, is up to the caller.',
      },
    },
  },
};

const ReorderableRender = (args: TabBarProps) => {
  const [names, setNames] = React.useState([
    '全体',
    '大阪製作所',
    '電子デバイス品質保証部',
    '営業',
    '製造部',
    '熊本製作所',
  ]);

  return (
    <TabBar {...args} defaultValue="大阪製作所" onReorder={setNames}>
      {names.map((name) =>
        name === '全体' ? (
          <Tab key={name} value={name} fixed>
            {name}
          </Tab>
        ) : (
          <Tab
            key={name}
            value={name}
            subLabel="本社"
            onClose={() => setNames(names.filter((other) => other !== name))}
            closeAriaLabel={`${name}を閉じる`}
          >
            {name}
          </Tab>
        )
      )}
    </TabBar>
  );
};

export const Reorderable: Story = {
  args: { overflowMode: 'scroll' },
  render: (args) => <ReorderableRender {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          '`onReorder` lets tabs be dragged, after a long press on touch, or moved with Shift + arrow keys. A `fixed` tab stays where it is and is greyed out while another one is dragged.',
      },
    },
  },
};
