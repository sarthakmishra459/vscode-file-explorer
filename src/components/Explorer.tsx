import { useState } from "react";
import { initialData } from "../data/initialData";
import { type FileNode } from "../types/file.types";
import {
  createNode,
  deleteNode,
  renameNode,
} from "../utils/tree.utils";
import Toolbar from "./Toolbar";
import TreeNode from "./TreeNode";

const Explorer = () => {
  const [tree, setTree] = useState<FileNode[]>(initialData);

  const addRootNode = (type: "file" | "folder") => {
    const name =
      type === "file" ? "new-file.ts" : "new-folder";

    const node: FileNode = {
      id: crypto.randomUUID(),
      name,
      type,
      children: type === "folder" ? [] : undefined,
    };

    setTree((prev) => [...prev, node]);
  };

  const handleCreate = (
    parentId: string,
    type: "file" | "folder"
  ) => {
    const node: FileNode = {
      id: crypto.randomUUID(),
      name:
        type === "file"
          ? "new-file.ts"
          : "new-folder",
      type,
      children: type === "folder" ? [] : undefined,
    };

    setTree((prev) =>
      createNode(prev, parentId, node)
    );
  };

  const handleDelete = (id: string) => {
    setTree((prev) => deleteNode(prev, id));
  };

  const handleRename = (
    id: string,
    name: string
  ) => {
    setTree((prev) =>
      renameNode(prev, id, name)
    );
  };

  return (
    <div className="h-screen w-full overflow-auto bg-[#1e1e1e] text-white">
      <div className="border-b border-zinc-700 px-3 py-2 text-sm font-semibold tracking-wide">
        EXPLORER
      </div>

      <Toolbar
        onAddFile={() => addRootNode("file")}
        onAddFolder={() => addRootNode("folder")}
      />

      <div className="p-2">
        {tree.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            onDelete={handleDelete}
            onRename={handleRename}
            onCreate={handleCreate}
          />
        ))}
      </div>
    </div>
  );
};

export default Explorer;