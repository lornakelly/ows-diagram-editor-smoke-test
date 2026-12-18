import { DiagramEditor } from "@openworkflowspec/diagram-editor";
import "@openworkflowspec/diagram-editor/styles.css";
import { createRoot } from "react-dom/client";

const content = `document:
  dsl: 1.1.0
  namespace: smoke-test
  name: get-pet
  version: 0.1.0
do:
  - getPet:
      call: http
      with:
        method: get
        endpoint: https://petstore.swagger.io/v2/pet/{petId}
`;

createRoot(document.getElementById("root")!).render(
  <DiagramEditor
    content={content}
    locale="en"
    isReadOnly={false}
    onContentChange={(next) => console.log("onContentChange\n" + next)}
  />,
);
