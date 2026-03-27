import { useMemo, useState, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Image from '@tiptap/extension-image';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  List,
  ListOrdered,
  Link as LinkIcon,
  Quote,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo,
  Redo,
  Image as ImageIcon,
  Code,
  Heading1,
  Heading2,
  Minus,
  type LucideIcon,
} from 'lucide-react';
import type { Editor } from '@tiptap/core';
import styles from './rich-text-editor.module.scss';

export type ToolbarPreset = 'minimal' | 'full' | 'job-description' | 'notes';

interface ToolbarAction {
  icon: LucideIcon;
  label: string;
  command: (editor: Editor) => void;
  isActive?: (editor: Editor) => boolean;
}

type ToolbarGroup = ToolbarAction[];

function buildToolbar(preset: ToolbarPreset): ToolbarGroup[] {
  const actions: Record<string, ToolbarAction> = {
    bold: {
      icon: Bold,
      label: 'Bold',
      command: (e) => e.chain().focus().toggleBold().run(),
      isActive: (e) => e.isActive('bold'),
    },
    italic: {
      icon: Italic,
      label: 'Italic',
      command: (e) => e.chain().focus().toggleItalic().run(),
      isActive: (e) => e.isActive('italic'),
    },
    underline: {
      icon: UnderlineIcon,
      label: 'Underline',
      command: (e) => e.chain().focus().toggleUnderline().run(),
      isActive: (e) => e.isActive('underline'),
    },
    strike: {
      icon: Strikethrough,
      label: 'Strikethrough',
      command: (e) => e.chain().focus().toggleStrike().run(),
      isActive: (e) => e.isActive('strike'),
    },
    h1: {
      icon: Heading1,
      label: 'Heading 1',
      command: (e) => e.chain().focus().toggleHeading({ level: 2 }).run(),
      isActive: (e) => e.isActive('heading', { level: 2 }),
    },
    h2: {
      icon: Heading2,
      label: 'Heading 2',
      command: (e) => e.chain().focus().toggleHeading({ level: 3 }).run(),
      isActive: (e) => e.isActive('heading', { level: 3 }),
    },
    bulletList: {
      icon: List,
      label: 'Bullet list',
      command: (e) => e.chain().focus().toggleBulletList().run(),
      isActive: (e) => e.isActive('bulletList'),
    },
    orderedList: {
      icon: ListOrdered,
      label: 'Ordered list',
      command: (e) => e.chain().focus().toggleOrderedList().run(),
      isActive: (e) => e.isActive('orderedList'),
    },
    blockquote: {
      icon: Quote,
      label: 'Quote',
      command: (e) => e.chain().focus().toggleBlockquote().run(),
      isActive: (e) => e.isActive('blockquote'),
    },
    code: {
      icon: Code,
      label: 'Code',
      command: (e) => e.chain().focus().toggleCodeBlock().run(),
      isActive: (e) => e.isActive('codeBlock'),
    },
    link: {
      icon: LinkIcon,
      label: 'Link',
      command: (e) => {
        const url = prompt('URL:');
        if (url) e.chain().focus().setLink({ href: url }).run();
      },
      isActive: (e) => e.isActive('link'),
    },
    alignLeft: {
      icon: AlignLeft,
      label: 'Align left',
      command: (e) => e.chain().focus().setTextAlign('left').run(),
      isActive: (e) => e.isActive({ textAlign: 'left' }),
    },
    alignCenter: {
      icon: AlignCenter,
      label: 'Align center',
      command: (e) => e.chain().focus().setTextAlign('center').run(),
      isActive: (e) => e.isActive({ textAlign: 'center' }),
    },
    alignRight: {
      icon: AlignRight,
      label: 'Align right',
      command: (e) => e.chain().focus().setTextAlign('right').run(),
      isActive: (e) => e.isActive({ textAlign: 'right' }),
    },
    hr: {
      icon: Minus,
      label: 'Divider',
      command: (e) => e.chain().focus().setHorizontalRule().run(),
    },
    image: {
      icon: ImageIcon,
      label: 'Image',
      command: (e) => {
        const url = prompt('Image URL:');
        if (url) e.chain().focus().setImage({ src: url }).run();
      },
    },
    undo: {
      icon: Undo,
      label: 'Undo',
      command: (e) => e.chain().focus().undo().run(),
    },
    redo: {
      icon: Redo,
      label: 'Redo',
      command: (e) => e.chain().focus().redo().run(),
    },
  };

  const presets: Record<ToolbarPreset, string[][]> = {
    minimal: [['bold', 'italic'], ['bulletList', 'orderedList'], ['link']],
    notes: [
      ['bold', 'italic', 'underline'],
      ['bulletList', 'orderedList'],
      ['link'],
      ['undo', 'redo'],
    ],
    'job-description': [
      ['bold', 'italic', 'underline'],
      ['h1', 'h2'],
      ['bulletList', 'orderedList'],
      ['link', 'blockquote'],
      ['alignLeft', 'alignCenter'],
      ['undo', 'redo'],
    ],
    full: [
      ['bold', 'italic', 'underline', 'strike'],
      ['h1', 'h2'],
      ['bulletList', 'orderedList', 'blockquote', 'code'],
      ['link', 'image', 'hr'],
      ['alignLeft', 'alignCenter', 'alignRight'],
      ['undo', 'redo'],
    ],
  };

  return presets[preset].map((group) =>
    group.map((key) => actions[key]!)
  );
}

export interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  toolbar?: ToolbarPreset;
  placeholder?: string;
  disabled?: boolean;
}

export function RichTextEditor({
  value = '',
  onChange,
  toolbar = 'job-description',
  placeholder = 'Zacznij pisac...',
  disabled = false,
}: RichTextEditorProps) {
  const [focused, setFocused] = useState(false);

  const toolbarGroups = useMemo(() => buildToolbar(toolbar), [toolbar]);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Image,
    ],
    content: value,
    editable: !disabled,
    onUpdate: ({ editor: ed }) => {
      onChange?.(ed.getHTML());
    },
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  });

  const handleToolbarAction = useCallback(
    (action: ToolbarAction) => {
      if (editor) {
        action.command(editor);
      }
    },
    [editor]
  );

  const hostClasses = [
    styles.host,
    focused ? styles.focused : '',
    disabled ? styles.disabled : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={hostClasses}>
      <div className={styles.toolbar}>
        {toolbarGroups.map((group, gi) => (
          <div className={styles.toolbarGroup} key={gi}>
            {group.map((action) => {
              const Icon = action.icon;
              const isActive = editor && action.isActive?.(editor);
              return (
                <button
                  key={action.label}
                  className={`${styles.toolbarBtn} ${isActive ? styles.toolbarBtnActive : ''}`}
                  title={action.label}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleToolbarAction(action);
                  }}
                >
                  <Icon size={16} />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className={styles.editorContent}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
