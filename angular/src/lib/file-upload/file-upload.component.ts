import { Component, input, output, signal } from '@angular/core';
import { LucideAngularModule, Upload, X, File } from 'lucide-angular';

@Component({
  selector: 'lui-file-upload',
  standalone: true,
  imports: [LucideAngularModule],
  styles: `
    :host { display: block; }

    .dropzone {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--lui-space-2);
      padding: var(--lui-space-8) var(--lui-space-6);
      border: 2px dashed var(--lui-border);
      border-radius: var(--lui-radius-lg);
      background-color: var(--lui-bg);
      cursor: pointer;
      transition:
        border-color var(--lui-duration-normal) var(--lui-ease-default),
        background-color var(--lui-duration-normal) var(--lui-ease-default);

      &:hover, &.dragover {
        border-color: var(--lui-color-primary);
        background-color: var(--lui-color-neutral-50);
      }
    }

    .dropzone-icon {
      color: var(--lui-fg-muted);
    }

    .dropzone-text {
      font-size: var(--lui-text-sm);
      color: var(--lui-fg-muted);
      text-align: center;
    }

    .dropzone-hint {
      font-size: var(--lui-text-xs);
      color: var(--lui-color-neutral-400);
    }

    .browse-link {
      color: var(--lui-color-primary);
      font-weight: var(--lui-weight-medium);
      cursor: pointer;
    }

    input[type='file'] { display: none; }

    .file-list {
      display: flex;
      flex-direction: column;
      gap: var(--lui-space-2);
      margin-top: var(--lui-space-3);
    }

    .file-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--lui-space-2) var(--lui-space-3);
      background-color: var(--lui-bg-muted);
      border-radius: var(--lui-radius-sm);
      font-size: var(--lui-text-sm);
    }

    .file-info {
      display: flex;
      align-items: center;
      gap: var(--lui-space-2);
      color: var(--lui-fg);
      min-width: 0;
    }

    .file-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .file-size {
      color: var(--lui-fg-muted);
      font-size: var(--lui-text-xs);
      flex-shrink: 0;
    }

    .remove-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--lui-space-1);
      border: none;
      background: transparent;
      color: var(--lui-fg-muted);
      cursor: pointer;
      border-radius: var(--lui-radius-sm);

      &:hover { color: var(--lui-color-error-dark); background: var(--lui-color-error-bg); }
    }

    .error-text {
      font-size: var(--lui-text-xs);
      color: var(--lui-color-error-dark);
      margin-top: var(--lui-space-1);
    }
  `,
  template: `
    <div
      class="dropzone"
      [class.dragover]="isDragover()"
      (click)="fileInput.click()"
      (dragover)="onDragOver($event)"
      (dragleave)="isDragover.set(false)"
      (drop)="onDrop($event)"
    >
      <lucide-icon [img]="uploadIcon" [size]="32" class="dropzone-icon" />
      <div class="dropzone-text">
        Przeciagnij plik tutaj lub <span class="browse-link">wybierz z dysku</span>
      </div>
      <div class="dropzone-hint">{{ accept() || 'PDF, DOCX, DOC' }} - max {{ formatSize(maxSizeBytes()) }}</div>
    </div>

    <input
      #fileInput
      type="file"
      [accept]="accept()"
      [multiple]="multiple()"
      (change)="onFileSelected($event)"
    />

    @if (files().length) {
      <div class="file-list">
        @for (file of files(); track file.name) {
          <div class="file-item">
            <div class="file-info">
              <lucide-icon [img]="fileIcon" [size]="16" />
              <span class="file-name">{{ file.name }}</span>
              <span class="file-size">{{ formatSize(file.size) }}</span>
            </div>
            <button class="remove-btn" (click)="removeFile(file); $event.stopPropagation()">
              <lucide-icon [img]="xIcon" [size]="14" />
            </button>
          </div>
        }
      </div>
    }

    @if (errorMsg()) {
      <div class="error-text">{{ errorMsg() }}</div>
    }
  `,
})
export class LuiFileUploadComponent {
  accept = input('.pdf,.doc,.docx');
  multiple = input(false);
  maxSizeBytes = input(10 * 1024 * 1024); // 10MB default

  filesSelected = output<File[]>();
  fileRemoved = output<File>();

  files = signal<File[]>([]);
  isDragover = signal(false);
  errorMsg = signal('');

  protected uploadIcon = Upload;
  protected xIcon = X;
  protected fileIcon = File;

  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.isDragover.set(true);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.isDragover.set(false);
    const dt = e.dataTransfer;
    if (dt?.files) this.addFiles(Array.from(dt.files));
  }

  onFileSelected(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files) this.addFiles(Array.from(input.files));
    input.value = '';
  }

  removeFile(file: File) {
    this.files.update(f => f.filter(x => x !== file));
    this.fileRemoved.emit(file);
  }

  private addFiles(newFiles: File[]) {
    this.errorMsg.set('');
    const oversized = newFiles.find(f => f.size > this.maxSizeBytes());
    if (oversized) {
      this.errorMsg.set(`Plik "${oversized.name}" przekracza limit ${this.formatSize(this.maxSizeBytes())}`);
      return;
    }
    if (this.multiple()) {
      this.files.update(f => [...f, ...newFiles]);
    } else {
      this.files.set(newFiles.slice(0, 1));
    }
    this.filesSelected.emit(this.files());
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
}
