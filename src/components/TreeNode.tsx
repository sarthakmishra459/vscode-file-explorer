import { useState } from "react";
import { FilePlus, FolderClosed, FolderOpen, FolderPlus } from "lucide-react";
import type { TreeProps } from "../types/tree.types";


const TreeNode = ({ node, onDelete, onRename, onCreate }: TreeProps) => {
  const [expanded, setExpanded] = useState(true);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(node.name);

  const handleRename = () => {
    if (!name.trim()) return;

    onRename(node.id, name);
    setEditing(false);
  };

  return (
    <div className="ml-4">
      <div className="group flex items-center justify-between rounded px-2 py-1 hover:bg-zinc-800">
        <div
          className="flex flex-1 cursor-pointer items-center gap-2"
          onClick={() => node.type === "folder" && setExpanded(!expanded)}
        >
          {node.type === "folder" ? (
            <span>
              {expanded ? (
                <FolderOpen className="h-4 w-4 text-yellow-400" />
              ) : (
                <FolderClosed className="h-4 w-4 text-yellow-400" />
              )}
            </span>
          ) : (
            <span>📄</span>
          )}

          {editing ? (
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleRename}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleRename();
                }
              }}
              className="rounded bg-zinc-700 px-1 outline-none"
            />
          ) : (
            <span className="text-sm">{node.name}</span>
          )}
        </div>

        <div className="hidden gap-2 group-hover:flex">
          {node.type === "folder" && (
            <>
              <button
                onClick={() => onCreate(node.id, "file")}
                className="text-green-400 hover:text-green-300 cursor-pointer"
              >
                <FilePlus className="h-4 w-4" />
              </button>

              <button
                onClick={() => onCreate(node.id, "folder")}
                className="text-blue-400 hover:text-blue-300 cursor-pointer"
              >
                <FolderPlus className="h-4 w-4" />
              </button>
            </>
          )}

          <button
            onClick={() => setEditing(true)}
            className="text-xs text-yellow-400 cursor-pointer"
          >
            Rename
          </button>

          <button
            onClick={() => onDelete(node.id)}
            className="text-xs text-red-400 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>

      {expanded &&
        node.children?.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            onDelete={onDelete}
            onRename={onRename}
            onCreate={onCreate}
          />
        ))}
    </div>
  );
};

export default TreeNode;
