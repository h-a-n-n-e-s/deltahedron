/// <reference types='vite/client' />

// File System Access API (Chromium), not yet part of the DOM lib
interface FileSystemHandle {
  queryPermission(): Promise<PermissionState>
  requestPermission(): Promise<PermissionState>
}
interface Window {
  showDirectoryPicker(): Promise<FileSystemDirectoryHandle>
}
