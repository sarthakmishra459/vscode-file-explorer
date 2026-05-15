import type { FileNode } from "./file.types";

export interface TreeProps {
  node: FileNode;
  onDelete: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onCreate: (parentId: string, type: "file" | "folder") => void;
}