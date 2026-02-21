import { useState, useCallback } from "react";
import Form from "@rjsf/core";
import validator from "@rjsf/validator-ajv8";
import type { RJSFSchema, ErrorSchema } from "@rjsf/utils";
import { ERRORS_KEY } from "@rjsf/utils";

const schema: RJSFSchema = {
  type: "object",
  required: ["a", "b"],
  properties: {
    a: {
      type: "integer",
      title: "A",
      default: 10,
    },
    b: {
      type: "integer",
      title: "B",
    },
  },
};

function App() {
  const [extraErrors, setExtraErrors] = useState<ErrorSchema>({});

  const onSubmit = useCallback(async ({ formData }: { formData: Record<string, unknown> }) => {
    setExtraErrors({});
    await new Promise((r) => setTimeout(r, 100));
    const sampleErrors: ErrorSchema = {
      [ERRORS_KEY]: ["Simulated submit failure."],
      a: { [ERRORS_KEY]: ["Sample error on field a"] },
      b: { [ERRORS_KEY]: ["Sample error on field b"] },
    };
    // Notice: Somehow, the firs time extraErrors is set, the extraErrors is not displayed.
    //         However, if we set extraErrors again, the extraErrors is displayed.  
    //         This is probably a bug in @rjsf/core.
    setExtraErrors(sampleErrors);
  }, []);

  return (
    <div style={{ padding: 24, maxWidth: 400 }}>
      <h1>RJSF issue reproduce</h1>
      <Form
        schema={schema}
        validator={validator}
        extraErrors={extraErrors}
        onSubmit={onSubmit}
      />
    </div>
  );
}

export default App;
