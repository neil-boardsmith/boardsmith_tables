import { Extension } from "@tiptap/core";
import { ReactRenderer } from "@tiptap/react";
import { Suggestion } from "@tiptap/suggestion";
import { Table2 } from "lucide-react";
import tippy from "tippy.js";
import { CommandsList } from "@/components/editor/commands-list";

export const SlashCommandExtension = Extension.create({
  name: "slashCommand",

  addOptions() {
    return {
      suggestion: {
        char: "/",
        command: ({ editor, range, props }: any) => {
          props.command({ editor, range });
        },
      },
    };
  },

  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
        items: ({ query }: any) => {
          const commands = [
            {
              title: "Table",
              description: "Insert a professional table",
              icon: Table2,
              command: ({ editor, range }: any) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .insertContent({
                    type: "tableBlock",
                    attrs: {
                      data: {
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
                  })
                  .run();
              },
            },
          ];

          return commands
            .filter((item) =>
              item.title.toLowerCase().startsWith(query.toLowerCase())
            );
        },
        render: () => {
          let component: ReactRenderer<any>;
          let popup: any;

          return {
            onStart: (props: any) => {
              component = new ReactRenderer<any>(CommandsList as any, {
                props,
                editor: props.editor,
              });

              if (!props.clientRect) {
                return;
              }

              popup = tippy("body", {
                getReferenceClientRect: props.clientRect,
                appendTo: () => document.body,
                content: component.element,
                showOnCreate: true,
                interactive: true,
                trigger: "manual",
                placement: "bottom-start",
              });
            },

            onUpdate(props: any) {
              component.updateProps(props);

              if (!props.clientRect) {
                return;
              }

              popup[0].setProps({
                getReferenceClientRect: props.clientRect,
              });
            },

            onKeyDown(props: any) {
              if (props.event.key === "Escape") {
                popup[0].hide();
                return true;
              }

              return component.ref?.onKeyDown(props);
            },

            onExit() {
              popup[0].destroy();
              component.destroy();
            },
          };
        },
      }),
    ];
  },
});
