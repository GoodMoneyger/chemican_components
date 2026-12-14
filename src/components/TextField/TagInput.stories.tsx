import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { IconTag } from '@tabler/icons-react';

import { TextField } from './index';

const meta: Meta<typeof TextField.TagInput> = {
  title: 'Components/TextField/TagInput',
  component: TextField.TagInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TextField.TagInput>;

function BasicExample() {
  const [tags, setTags] = useState<string[]>([]);
  return (
    <div className="w-96">
      <TextField.TagInput
        value={tags}
        onChange={setTags}
        placeholder="Add tags (press Enter or comma)..."
        helperText="Add multiple elements using Enter/Comma key"
      />
      <div className="text-body-secondary mt-sm text-sm">
        Tags: {tags.length > 0 ? tags.join(', ') : 'None'}
      </div>
    </div>
  );
}

export const Basic: Story = {
  render: () => <BasicExample />,
};

function WithMaxTagsExample() {
  const [tags, setTags] = useState<string[]>(['existing', 'tags']);
  return (
    <div className="w-96">
      <TextField.TagInput
        value={tags}
        onChange={setTags}
        maxTags={5}
        allowDuplicates={false}
        placeholder="Add up to 5 unique tags..."
      />
      <div className="text-body-secondary mt-sm text-sm">
        {tags.length}/{5} tags | Duplicates not allowed
      </div>
    </div>
  );
}

export const WithMaxTags: Story = {
  render: () => <WithMaxTagsExample />,
};

function WithIconExample() {
  const [tags, setTags] = useState<string[]>(['design', 'development']);
  return (
    <div className="w-96">
      <TextField.TagInput
        value={tags}
        onChange={setTags}
        prefixIcon={IconTag}
        placeholder="Add tags..."
      />
    </div>
  );
}

export const WithIcon: Story = {
  render: () => <WithIconExample />,
};

function WithValidationExample() {
  const [tags, setTags] = useState<string[]>(['valid-tag']);

  // Example validation: tags must be lowercase and alphanumeric with hyphens
  const validateTag = (tag: string) => {
    // Check if tag matches pattern
    if (!/^[a-z0-9-]+$/.test(tag)) {
      return {
        valid: false,
        error: (
          <span>
            Tag must be lowercase alphanumeric (hyphens allowed). Example:
            "my-tag"
          </span>
        ),
      };
    }

    // Check if tag starts with number
    if (/^[0-9]/.test(tag)) {
      return {
        valid: false,
        // Using default error message by not providing error property
      };
    }

    return { valid: true };
  };

  return (
    <div className="w-96">
      <TextField.TagInput
        value={tags}
        onChange={setTags}
        onValidateTag={validateTag}
        defaultValidationError="Tags cannot start with a number"
        placeholder="Add validated tags..."
        helperText="Try: 'valid-tag' (✓) or 'Invalid-Tag' (✗) or '123-tag' (✗)"
      />
      <div className="text-body-secondary mt-sm text-sm">
        Current tags: {tags.length > 0 ? tags.join(', ') : 'None'}
      </div>
    </div>
  );
}

export const WithValidation: Story = {
  render: () => <WithValidationExample />,
};

function WithTagColorExample() {
  const [tags, setTags] = useState<string[]>(['excluded', 'keywords']);
  return (
    <div className="w-96">
      <TextField.TagInput
        value={tags}
        onChange={setTags}
        tagColorCode={1}
        placeholder="Add keywords to exclude..."
      />
    </div>
  );
}

export const WithTagColor: Story = {
  render: () => <WithTagColorExample />,
};

function SplitPastedTextExample() {
  const [tags, setTags] = useState<string[]>([]);
  return (
    <div className="w-96">
      <TextField.TagInput
        value={tags}
        onChange={setTags}
        separators={['\n', '\t']}
        allowDuplicates={false}
        splitPastedText={(text) => text.split(/[\r\n\t]+/)}
        placeholder="Paste a column or row copied from a spreadsheet"
      />
    </div>
  );
}

/**
 * Pasting lines or tab-separated cells adds each one as a tag. Commas are
 * kept, so `1,2-ジクロロエタン` stays whole.
 */
export const SplitPastedText: Story = {
  render: () => <SplitPastedTextExample />,
};

function DisabledExample() {
  const [tags, setTags] = useState<string[]>(['excluded', 'keywords']);
  return (
    <div className="gap-sm w-96 flex flex-col">
      <TextField.TagInput value={tags} onChange={setTags} disabled />
      <TextField.TagInput
        value={tags}
        onChange={setTags}
        tagColorCode={1}
        disabled
      />
    </div>
  );
}

export const Disabled: Story = {
  render: () => <DisabledExample />,
};

const makeTags = (count: number) =>
  Array.from(
    { length: count },
    (_, i) => `${String(i + 1).padStart(2, '0')}-64db7269-b111-4a6f-8d01`
  );

function TagCountExample({ count }: { count: number }) {
  const [tags, setTags] = useState<string[]>(() => makeTags(count));
  return <TextField.TagInput value={tags} onChange={setTags} />;
}

function TagCountsExample() {
  return (
    <div className="gap-md w-96 flex flex-col">
      {[1, 3, 6, 20].map((count) => (
        <div key={count} className="gap-xxs flex flex-col">
          <span className="text-body-secondary text-sm">
            {count} {count === 1 ? 'tag' : 'tags'}
          </span>
          <TagCountExample count={count} />
        </div>
      ))}
    </div>
  );
}

/**
 * The field grows with its tags. Past the maximum height it scrolls, and the
 * first tag can still be scrolled to.
 */
export const TagCounts: Story = {
  render: () => <TagCountsExample />,
};
