import { useState, useCallback, useRef } from 'react';
import { Upload, X, File as FileIcon } from 'lucide-react';
import styles from './file-upload.module.scss';

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSizeBytes?: number;
  onChange?: (files: File[]) => void;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export function FileUpload({
  accept = '.pdf,.doc,.docx',
  multiple = false,
  maxSizeBytes = 10 * 1024 * 1024,
  onChange,
}: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragover, setIsDragover] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback(
    (newFiles: File[]) => {
      setErrorMsg('');
      const oversized = newFiles.find((f) => f.size > maxSizeBytes);
      if (oversized) {
        setErrorMsg(
          `Plik "${oversized.name}" przekracza limit ${formatSize(maxSizeBytes)}`
        );
        return;
      }
      const updated = multiple ? (prev: File[]) => [...prev, ...newFiles] : () => newFiles.slice(0, 1);
      setFiles((prev) => {
        const next = typeof updated === 'function' ? updated(prev) : updated;
        onChange?.(next);
        return next;
      });
    },
    [maxSizeBytes, multiple, onChange]
  );

  const removeFile = useCallback(
    (file: File) => {
      setFiles((prev) => {
        const next = prev.filter((x) => x !== file);
        onChange?.(next);
        return next;
      });
    },
    [onChange]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragover(true);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragover(false);
      if (e.dataTransfer?.files) {
        addFiles(Array.from(e.dataTransfer.files));
      }
    },
    [addFiles]
  );

  const onFileSelected = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        addFiles(Array.from(e.target.files));
      }
      e.target.value = '';
    },
    [addFiles]
  );

  return (
    <div className={styles.host}>
      <div
        className={`${styles.dropzone} ${isDragover ? styles.dragover : ''}`}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={() => setIsDragover(false)}
        onDrop={onDrop}
      >
        <Upload size={32} className={styles.dropzoneIcon} />
        <div className={styles.dropzoneText}>
          Przeciagnij plik tutaj lub{' '}
          <span className={styles.browseLink}>wybierz z dysku</span>
        </div>
        <div className={styles.dropzoneHint}>
          {accept || 'PDF, DOCX, DOC'} - max {formatSize(maxSizeBytes)}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className={styles.hiddenInput}
        accept={accept}
        multiple={multiple}
        onChange={onFileSelected}
      />

      {files.length > 0 && (
        <div className={styles.fileList}>
          {files.map((file, i) => (
            <div className={styles.fileItem} key={`${file.name}-${i}`}>
              <div className={styles.fileInfo}>
                <FileIcon size={16} />
                <span className={styles.fileName}>{file.name}</span>
                <span className={styles.fileSize}>{formatSize(file.size)}</span>
              </div>
              <button
                className={styles.removeBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(file);
                }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {errorMsg && <div className={styles.errorText}>{errorMsg}</div>}
    </div>
  );
}
