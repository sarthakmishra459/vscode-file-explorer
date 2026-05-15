import { type FileNode } from "../types/file.types";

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