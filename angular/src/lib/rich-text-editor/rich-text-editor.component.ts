import { Component, ElementRef, input, OnInit, OnDestroy, signal, forwardRef, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Image from '@tiptap/extension-image';
import { LucideAngularModule, Bold, Italic, Underline as UnderlineIcon, Strikethrough, List, ListOrdered, Link as LinkIcon, Quote, AlignLeft, AlignCenter, AlignRight, Undo, Redo, Image as ImageIcon, Code, Heading1, Heading2, Minus } from 'lucide-angular';

export type ToolbarPreset = 'minimal' | 'full' | 'job-description' | 'notes';

interface ToolbarAction {
  icon: any;
  label: string;
  command: (editor: Editor) => void;
  isActive?: (editor: Editor) => boolean;
}

type ToolbarGroup = ToolbarAction[];

function buildToolbar(preset: ToolbarPreset): ToolbarGroup[] {
  const actions: Record<string, ToolbarAction> = {
    bold: { icon: Bold, label: 'Bold', command: e => e.chain().focus().toggleBold().run(), isActive: e => e.isActive('bold') },
    italic: { icon: Italic, label: 'Italic', command: e => e.chain().focus().toggleItalic().run(), isActive: e => e.isActive('italic') },
    underline: { icon: UnderlineIcon, label: 'Underline', command: e => e.chain().focus().toggleUnderline().run(), isActive: e => e.isActive('underline') },
    strike: { icon: Strikethrough, label: 'Strikethrough', command: e => e.chain().focus().toggleStrike().run(), isActive: e => e.isActive('strike') },
    h1: { icon: Heading1, label: 'Heading 1', command: e => e.chain().focus().toggleHeading({ level: 2 }).run(), isActive: e => e.isActive('heading', { level: 2 }) },
    h2: { icon: Heading2, label: 'Heading 2', command: e => e.chain().focus().toggleHeading({ level: 3 }).run(), isActive: e => e.isActive('heading', { level: 3 }) },
    bulletList: { icon: List, label: 'Bullet list', command: e => e.chain().focus().toggleBulletList().run(), isActive: e => e.isActive('bulletList') },
    orderedList: { icon: ListOrdered, label: 'Ordered list', command: e => e.chain().focus().toggleOrderedList().run(), isActive: e => e.isActive('orderedList') },
    blockquote: { icon: Quote, label: 'Quote', command: e => e.chain().focus().toggleBlockquote().run(), isActive: e => e.isActive('blockquote') },
    code: { icon: Code, label: 'Code', command: e => e.chain().focus().toggleCodeBlock().run(), isActive: e => e.isActive('codeBlock') },
    link: { icon: LinkIcon, label: 'Link', command: e => { const url = prompt('URL:'); if (url) e.chain().focus().setLink({ href: url }).run(); }, isActive: e => e.isActive('link') },
    alignLeft: { icon: AlignLeft, label: 'Align left', command: e => e.chain().focus().setTextAlign('left').run(), isActive: e => e.isActive({ textAlign: 'left' }) },
    alignCenter: { icon: AlignCenter, label: 'Align center', command: e => e.chain().focus().setTextAlign('center').run(), isActive: e => e.isActive({ textAlign: 'center' }) },
    alignRight: { icon: AlignRight, label: 'Align right', command: e => e.chain().focus().setTextAlign('right').run(), isActive: e => e.isActive({ textAlign: 'right' }) },
    hr: { icon: Minus, label: 'Divider', command: e => e.chain().focus().setHorizontalRule().run() },
    image: { icon: ImageIcon, label: 'Image', command: e => { const url = prompt('Image URL:'); if (url) e.chain().focus().setImage({ src: url }).run(); } },
    undo: { icon: Undo, label: 'Undo', command: e => e.chain().focus().undo().run() },
    redo: { icon: Redo, label: 'Redo', command: e => e.chain().focus().redo().run() },
  };

  const presets: Record<ToolbarPreset, string[][]> = {
    minimal: [['bold', 'italic'], ['bulletList', 'orderedList'], ['link']],
    notes: [['bold', 'italic', 'underline'], ['bulletList', 'orderedList'], ['link'], ['undo', 'redo']],
    'job-description': [['bold', 'italic', 'underline'], ['h1', 'h2'], ['bulletList', 'orderedList'], ['link', 'blockquote'], ['alignLeft', 'alignCenter'], ['undo', 'redo']],
    full: [['bold', 'italic', 'underline', 'strike'], ['h1', 'h2'], ['bulletList', 'orderedList', 'blockquote', 'code'], ['link', 'image', 'hr'], ['alignLeft', 'alignCenter', 'alignRight'], ['undo', 'redo']],
  };

  return presets[preset].map(group => group.map(key => actions[key]!));
}

@Component({
  selector: 'lui-rich-text-editor',
  standalone: true,
  imports: [LucideAngularModule],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LuiRichTextEditorComponent), multi: true },
  ],
  host: {
    '[attr.data-disabled]': 'disabled() || null',
    '[class.focused]': 'focused()',
  },
  styles: `
    :host {
      display: block;
      border: 1px solid var(--lui-input-border);
      border-radius: var(--lui-radius-md);
      overflow: hidden;
      background-color: var(--lui-input-bg);
      transition:
        border-color var(--lui-duration-normal) var(--lui-ease-default),
        box-shadow var(--lui-duration-normal) var(--lui-ease-default);
    }

    :host(.focused) {
      border-color: var(--lui-border-focus);
      box-shadow: 0 0 0 3px rgba(139, 90, 124, 0.1);
    }

    :host([data-disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }

    .toolbar {
      display: flex;
      align-items: center;
      gap: var(--lui-space-0-5);
      padding: var(--lui-space-1) var(--lui-space-2);
      background-color: var(--lui-bg-muted);
      border-bottom: 1px solid var(--lui-border);
      flex-wrap: wrap;
    }

    .toolbar-group {
      display: flex;
      align-items: center;
      gap: var(--lui-space-0-5);
    }

    .toolbar-group + .toolbar-group::before {
      content: '';
      display: block;
      width: 1px;
      height: 20px;
      background-color: var(--lui-border);
      margin: 0 var(--lui-space-1);
    }

    .toolbar-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: none;
      background: transparent;
      color: var(--lui-fg-secondary);
      border-radius: var(--lui-radius-sm);
      cursor: pointer;
      transition:
        background-color var(--lui-duration-fast) var(--lui-ease-default),
        color var(--lui-duration-fast) var(--lui-ease-default);
    }

    .toolbar-btn:hover {
      background-color: var(--lui-color-neutral-200);
      color: var(--lui-fg);
    }

    .toolbar-btn.active {
      background-color: var(--lui-color-primary);
      color: #fff;
    }

    .editor-content {
      min-height: 120px;
      outline: none;
    }

    :host ::ng-deep .tiptap {
      padding: var(--lui-space-3) var(--lui-space-4);
      font-family: var(--lui-font-sans);
      font-size: var(--lui-text-sm);
      color: var(--lui-fg);
      line-height: var(--lui-leading-relaxed);
      min-height: 120px;
      outline: none;
    }

    :host ::ng-deep .tiptap p { margin: 0 0 var(--lui-space-2); }
    :host ::ng-deep .tiptap p:last-child { margin-bottom: 0; }
    :host ::ng-deep .tiptap h2 { font-family: var(--lui-font-serif); font-size: var(--lui-text-xl); font-weight: var(--lui-weight-semibold); margin: var(--lui-space-4) 0 var(--lui-space-2); }
    :host ::ng-deep .tiptap h3 { font-size: var(--lui-text-lg); font-weight: var(--lui-weight-semibold); margin: var(--lui-space-3) 0 var(--lui-space-2); }
    :host ::ng-deep .tiptap ul, :host ::ng-deep .tiptap ol { padding-left: var(--lui-space-6); margin: 0 0 var(--lui-space-2); }
    :host ::ng-deep .tiptap li { margin-bottom: var(--lui-space-1); }
    :host ::ng-deep .tiptap blockquote {
      border-left: 3px solid var(--lui-color-primary-light);
      padding-left: var(--lui-space-4);
      color: var(--lui-fg-secondary);
      font-style: italic;
      margin: 0 0 var(--lui-space-2);
    }
    :host ::ng-deep .tiptap a { color: var(--lui-color-primary); text-decoration: underline; text-underline-offset: 2px; }
    :host ::ng-deep .tiptap pre { background: var(--lui-bg-muted); border-radius: var(--lui-radius-sm); padding: var(--lui-space-3); font-family: var(--lui-font-mono); font-size: var(--lui-text-xs); margin: 0 0 var(--lui-space-2); overflow-x: auto; }
    :host ::ng-deep .tiptap code { background: var(--lui-bg-muted); padding: 1px 4px; border-radius: 3px; font-family: var(--lui-font-mono); font-size: 0.9em; }
    :host ::ng-deep .tiptap hr { border: none; border-top: 1px solid var(--lui-border); margin: var(--lui-space-4) 0; }
    :host ::ng-deep .tiptap img { max-width: 100%; border-radius: var(--lui-radius-md); margin: var(--lui-space-2) 0; }

    :host ::ng-deep .tiptap p.is-editor-empty:first-child::before {
      content: attr(data-placeholder);
      float: left;
      color: var(--lui-input-placeholder);
      pointer-events: none;
      height: 0;
    }
  `,
  template: `
    <div class="toolbar">
      @for (group of toolbarGroups; track $index) {
        <div class="toolbar-group">
          @for (action of group; track action.label) {
            <button
              class="toolbar-btn"
              [class.active]="editor && action.isActive?.(editor)"
              [title]="action.label"
              (mousedown)="$event.preventDefault(); action.command(editor!)"
              type="button"
            >
              <lucide-icon [img]="action.icon" [size]="16" />
            </button>
          }
        </div>
      }
    </div>
    <div #editorEl class="editor-content"></div>
  `,
})
export class LuiRichTextEditorComponent implements OnInit, OnDestroy, ControlValueAccessor {
  toolbar = input<ToolbarPreset>('job-description');
  placeholder = input('Zacznij pisac...');
  disabled = input(false);

  editorEl = viewChild.required<ElementRef>('editorEl');
  editor: Editor | null = null;
  toolbarGroups: ToolbarGroup[] = [];
  focused = signal(false);

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private skipNextUpdate = false;

  ngOnInit() {
    this.toolbarGroups = buildToolbar(this.toolbar());
  }

  ngAfterViewInit() {
    this.editor = new Editor({
      element: this.editorEl().nativeElement,
      extensions: [
        StarterKit,
        Underline,
        Link.configure({ openOnClick: false }),
        Placeholder.configure({ placeholder: this.placeholder() }),
        TextAlign.configure({ types: ['heading', 'paragraph'] }),
        Image,
      ],
      onUpdate: ({ editor }) => {
        if (this.skipNextUpdate) { this.skipNextUpdate = false; return; }
        this.onChange(editor.getHTML());
      },
      onFocus: () => this.focused.set(true),
      onBlur: () => { this.focused.set(false); this.onTouched(); },
    });
  }

  ngOnDestroy() {
    this.editor?.destroy();
  }

  writeValue(value: string) {
    if (this.editor && value !== undefined) {
      this.skipNextUpdate = true;
      this.editor.commands.setContent(value || '');
    }
  }

  registerOnChange(fn: (value: string) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
}
