import type { Example, ExampleCreateInput } from '../validators/example.schema.ts';

const examples: Example[] = [];

export function createExample(input: ExampleCreateInput): Example {
  const example: Example = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email ?? null,
    createdAt: new Date().toISOString(),
  };

  examples.push(example);
  return example;
}
