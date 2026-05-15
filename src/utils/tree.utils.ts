import { type FileNode } from "../types/file.types";

export const createNode = (
  tree: FileNode[],
  parentId: string,
  node: FileNode
): FileNode[] => {
  return tree.map((item) => {
    if (item.id === parentId && item.type === "folder") {
      return {
        ...item,
        children: [...(item.children || []), node],
      };
    }

    if (item.children) {
      return {
        ...item,
        children: createNode(item.children, parentId, node),
      };
    }

    return item;
  });
};

export const deleteNode = (
  tree: FileNode[],
  nodeId: string
): FileNode[] => {
  return tree
    .filter((item) => item.id !== nodeId)
    .map((item) => ({
      ...item,
      children: item.children
        ? deleteNode(item.children, nodeId)
        : undefined,
    }));
};

export const renameNode = (
  tree: FileNode[],
  nodeId: string,
  newName: string
): FileNode[] => {
  return tree.map((item) => {
    if (item.id === nodeId) {
      return {
        ...item,
        name: newName,
      };
    }

    if (item.children) {
      return {
        ...item,
        children: renameNode(item.children, nodeId, newName),
      };
    }

    return item;
  });
};