import type { ToolBarProps } from "../types/toolbar.types";

import { FilePlus2, FolderPlus } from "lucide-react";

const Toolbar = ({ onAddFile, onAddFolder }: ToolBarProps) => {
  return (
    <div className="flex items-center gap-3 border-b border-zinc-700 bg-zinc-900 p-3">
      <button
        onClick={onAddFile}
        className="flex cursor-pointer items-center gap-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium transition hover:bg-blue-500"
      >
        <FilePlus2 className="h-4 w-4" />
        New File
      </button>

      <button
        onClick={onAddFolder}
        className="flex cursor-pointer items-center gap-2 rounded bg-zinc-700 px-3 py-1.5 text-sm font-medium transition hover:bg-zinc-600"
      >
        <FolderPlus className="h-4 w-4 text-yellow-400" />
        New Folder
      </button>
    </div>
  );
};

export default Toolbar;