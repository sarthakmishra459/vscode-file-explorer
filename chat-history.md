# Prompt
I have a frontend assignment to build a VS Code–style file explorer using React + TypeScript.

Requirements:
- Create file
- Create folder
- Rename file
- Rename folder
- Delete file
- Delete folder
- Nested folders supported
- Recursive tree rendering
- Clean UI similar to VS Code explorer
- No external tree/file-explorer libraries allowed
- Only utility npm packages allowed
- Need deployable production-ready code
- Need clean component structure
- Need responsive modern UI


Tech stack preferences:
- React
- TypeScript
- Vite
- Tailwind CSS

Please help me build this assignment from scratch step by step with:
1. Folder structure
2. Types
3. Recursive rendering
4. Tree state management
5. CRUD operations
6. Expand/collapse folders
7. Inline rename
8. Clean UI styling
9. Deployment on Vercel
10. Final README.md

Please give production-quality code and explain each step clearly.

# Response

# Step 1 — Create the Project

Open terminal and run:

```bash
npm create vite@latest vscode-file-explorer -- --template react-ts
```

Go inside project:

```bash
cd vscode-file-explorer
```

Install dependencies:

```bash
npm install
```

Install Tailwind CSS:

```bash
npm install tailwindcss @tailwindcss/vite
```

---

# Step 2 — Configure Tailwind

## Update `vite.config.ts`

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

---

## Replace `src/index.css`

```css
@import "tailwindcss";

html,
body,
#root {
  height: 100%;
}

body {
  margin: 0;
  background: #1e1e1e;
  color: white;
  font-family: Inter, sans-serif;
}
```

---

# Step 3 — Final Folder Structure

Create this structure:

```txt
src/
│
├── components/
│   ├── Explorer.tsx
│   ├── TreeNode.tsx
│   ├── Toolbar.tsx
│
├── data/
│   └── initialData.ts
│
├── types/
│   └── file.types.ts
│
├── utils/
│   └── tree.utils.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

# Step 4 — Create Types

## `src/types/file.types.ts`

```ts
export type NodeType = "file" | "folder";

export interface FileNode {
  id: string;
  name: string;
  type: NodeType;
  children?: FileNode[];
}
```

---

# Step 5 — Initial Mock Data

## `src/data/initialData.ts`

```ts
import { FileNode } from "../types/file.types";

export const initialData: FileNode[] = [
  {
    id: "1",
    name: "src",
    type: "folder",
    children: [
      {
        id: "2",
        name: "components",
        type: "folder",
        children: [
          {
            id: "3",
            name: "Button.tsx",
            type: "file",
          },
        ],
      },
      {
        id: "4",
        name: "App.tsx",
        type: "file",
      },
    ],
  },
  {
    id: "5",
    name: "package.json",
    type: "file",
  },
];
```

---

# Step 6 — Tree Utility Functions

These utilities handle:

* create
* delete
* rename
* recursive traversal

---

## `src/utils/tree.utils.ts`

```ts
import { FileNode } from "../types/file.types";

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
```

---

# Step 7 — Toolbar Component

## `src/components/Toolbar.tsx`

```tsx
interface Props {
  onAddFile: () => void;
  onAddFolder: () => void;
}

const Toolbar = ({ onAddFile, onAddFolder }: Props) => {
  return (
    <div className="flex items-center gap-2 border-b border-zinc-700 p-2">
      <button
        onClick={onAddFile}
        className="rounded bg-zinc-700 px-3 py-1 text-sm hover:bg-zinc-600"
      >
        New File
      </button>

      <button
        onClick={onAddFolder}
        className="rounded bg-zinc-700 px-3 py-1 text-sm hover:bg-zinc-600"
      >
        New Folder
      </button>
    </div>
  );
};

export default Toolbar;
```

---

# Step 8 — Recursive Tree Node Component

This is the core component.

Supports:

* recursive rendering
* expand/collapse
* rename
* delete
* nested folders

---

## `src/components/TreeNode.tsx`

```tsx
import { useState } from "react";
import { FileNode } from "../types/file.types";

interface Props {
  node: FileNode;
  onDelete: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onCreate: (parentId: string, type: "file" | "folder") => void;
}

const TreeNode = ({
  node,
  onDelete,
  onRename,
  onCreate,
}: Props) => {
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
          onClick={() =>
            node.type === "folder" && setExpanded(!expanded)
          }
        >
          {node.type === "folder" ? (
            <span>{expanded ? "📂" : "📁"}</span>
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
                className="text-xs text-green-400"
              >
                +F
              </button>

              <button
                onClick={() => onCreate(node.id, "folder")}
                className="text-xs text-blue-400"
              >
                +D
              </button>
            </>
          )}

          <button
            onClick={() => setEditing(true)}
            className="text-xs text-yellow-400"
          >
            Rename
          </button>

          <button
            onClick={() => onDelete(node.id)}
            className="text-xs text-red-400"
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
```

---

# Step 9 — Explorer Component

## `src/components/Explorer.tsx`

```tsx
import { useState } from "react";
import { initialData } from "../data/initialData";
import { FileNode } from "../types/file.types";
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
```

---

# Step 10 — App Component

## `src/App.tsx`

```tsx
import Explorer from "./components/Explorer";

function App() {
  return <Explorer />;
}

export default App;
```

---

# Step 11 — Run Project

```bash
npm run dev
```

---

# Features Completed

✅ Recursive rendering
✅ Nested folders
✅ Create file
✅ Create folder
✅ Rename file
✅ Rename folder
✅ Delete file
✅ Delete folder
✅ Expand/collapse
✅ Modern VS Code–style UI
✅ TypeScript types
✅ Clean architecture
✅ Production-ready structure

---

# Step 12 — Improve UI Further (Optional but Recommended)

Install icons:

```bash
npm install lucide-react
```

Replace emoji icons with:

* Folder
* FolderOpen
* File

from [Lucide React](https://lucide.dev?utm_source=chatgpt.com)

---

# Step 13 — Production Improvements

You can additionally add:

### Suggested Improvements

* localStorage persistence
* keyboard shortcuts
* drag & drop
* context menu
* file selection state
* search/filter
* virtualization for large trees

Mention these in interview discussion.

---

# Step 14 — Deploy on Vercel

Push project to GitHub.

Then:

1. Open [Vercel](https://vercel.com?utm_source=chatgpt.com)
2. Import GitHub repository
3. Framework preset → Vite
4. Click Deploy

Done.

---

# Step 15 — Final README.md

Create `README.md`

````md
# VS Code File Explorer

A VS Code–style file explorer built using:

- React
- TypeScript
- Vite
- Tailwind CSS

## Features

- Create file/folder
- Rename file/folder
- Delete file/folder
- Recursive nested tree rendering
- Expand/collapse folders
- Inline rename
- Responsive UI
- Clean component architecture

## Run Locally

```bash
npm install
npm run dev
````

## Build

```bash
npm run build
```

## Deploy

Deploy easily on Vercel.

````

