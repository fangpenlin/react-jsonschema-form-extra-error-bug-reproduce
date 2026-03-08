import { useState, useCallback } from "react";
import { Form } from "@rjsf/daisyui";
import validator from "@rjsf/validator-ajv8";
import type { RJSFSchema, ErrorSchema } from "@rjsf/utils";
import { ERRORS_KEY } from "@rjsf/utils";

const schema: RJSFSchema = {
  type: "object",
  properties: {
    values: {
      description: "Minimal array field for reproducing the extraErrors display bug. Add a number, press Submit, and the error may not show. Submit again (or clear then set) and the error appears.",
      items: { type: "number" },
      title: "Values",
      type: "array",
    },
  },
};

function App() {
  const [formData, setFormData] = useState<Record<string, unknown>>({values: []});
  const [extraErrors, setExtraErrors] = useState<ErrorSchema>({});

  const onSubmit = useCallback(
    async (_event: { formData?: Record<string, unknown> }) => {
      await new Promise((r) => setTimeout(r, 500));
      setExtraErrors({
        values: {
          0: { [ERRORS_KEY]: ["ERROR MESSAGE"] },
        },
        [ERRORS_KEY]: ["Root error"],
      } as unknown as ErrorSchema);
    },
    []
  );

  return (
    <div style={{ padding: 24, maxWidth: 480 }}>
      <h1>Bug reproducer: extraErrors not shown on first set</h1>
      <p style={{ color: "#666", marginBottom: 16 }}>
        Reproduces a bug in @rjsf: when extraErrors is set after submit, the
        first update may not render. Submit again (or clear then set) and the
        errors appear.
      </p>
      <Form
        schema={schema}
        // Somehow the formData is needed to reproduce the bug
        formData={formData}
        onChange={({ formData: next }) => setFormData(next ?? {})}
        extraErrors={extraErrors}
        validator={validator}
        onSubmit={onSubmit}
      />
    </div>
  );
}

export default App;
