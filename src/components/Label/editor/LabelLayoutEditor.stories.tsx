import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import a6Template from '../examples/ghs_label_a6.json';
import a6Values from '../examples/ghs_label_a6.values.json';
import kaoTemplate from '../examples/kao_ghs_label_332x445.json';
import kaoValues from '../examples/kao_ghs_label_332x445.values.json';
import type { LabelValues, TemplateDocument } from '../spec-types';

import { LabelLayoutEditor } from './LabelLayoutEditor';
import type { LabelLayoutEditorProps } from './LabelLayoutEditor';

const a6 = a6Template as TemplateDocument;
const kao = kaoTemplate as TemplateDocument;

/** Keeps the edited template, as admin does, and shows the selected element's boxes. */
const Editing = (props: LabelLayoutEditorProps) => {
  const [template, setTemplate] = useState(props.template);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = template.elements.find((e) => e.id === selectedId);
  return (
    <div className="gap-md flex flex-col">
      <LabelLayoutEditor
        {...props}
        template={template}
        onChange={setTemplate}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <pre className="text-sm">
        {selected
          ? JSON.stringify(
              {
                id: selected.id,
                box: [selected.x, selected.y, selected.w, selected.h],
                maxBox: selected.type === 'text' ? selected.fit?.maxBox : null,
              },
              null,
              1
            )
          : 'Click a box to select it. Drag to move, drag the handles to resize.'}
      </pre>
    </div>
  );
};

const meta = {
  title: 'Label/LabelLayoutEditor',
  component: LabelLayoutEditor,
  render: (args) => <Editing {...args} />,
  parameters: { layout: 'padded' },
  args: { onChange: () => {} },
} satisfies Meta<typeof LabelLayoutEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GhsLabelA6: Story = {
  args: { template: a6, values: (a6Values as LabelValues).values, scale: 1.5 },
};

/** Boxes in the color of their field's source, as admin's field screen marks them. */
export const KaoWithMarks: Story = {
  args: {
    template: kao,
    values: (kaoValues as LabelValues).values,
    scale: 0.5,
    showMaxBoxes: true,
    markElement: (element) =>
      element.type === 'text' && element.content.includes('{{')
        ? { color: '#7c3aed', label: element.id }
        : { color: '#0891b2', dashed: true },
  },
};
