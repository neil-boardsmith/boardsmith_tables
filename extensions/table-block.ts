import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { TableBlockView } from "@/components/table/table-block-view";

export const TableBlockExtension = Node.create({
  name: "tableBlock",

  group: "block",

  atom: false,

  addAttributes() {
    return {
      data: {
        default: {
          columns: [
            { id: "col-1", dataType: "text" },
            { id: "col-2", dataType: "text" },
            { id: "col-3", dataType: "text" },
          ],
          rows: [
            [
              { value: "Header 1" },
              { value: "Header 2" },
              { value: "Header 3" },
            ],
            [{ value: "" }, { value: "" }, { value: "" }],
            [{ value: "" }, { value: "" }, { value: "" }],
          ],
          presentationMode: false,
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="table-block"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }: { HTMLAttributes: Record<string, any> }) {
    return ["div", mergeAttributes({ "data-type": "table-block" }, HTMLAttributes)];
  },

  addNodeView() {
    return ReactNodeViewRenderer(TableBlockView);
  },
});
