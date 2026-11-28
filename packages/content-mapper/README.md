# openapi-content-mapper

Import OpenAPI 3.0, 3.1 and 3.2 schemas directly as TypeScript types.

## Installation

```sh
npm i openapi-content-mapper
```

## Usage

Add `openapi-content-mapper` to `contentMappers` in your project's `tsconfig.json`:

```jsonc
{
  "contentMappers": [
    {
      "package": "openapi-content-mapper",
      "extensions": [".openapi.yaml"],
    },
  ],
}
```

> [!NOTE]
> TypeScript does not allow content mappers for `.json` files. This library recommends `.openapi.yaml` but also supports `.openapi.jsonc` as an alternative to `.json`.

Run the following command to type-check your project using TypeScript 7.1 or later:

```sh
tsc --noEmit --runExternalCode
```

## Exported types

Each mapped OpenAPI document exports three named types. Import them directly from your schema:

```ts
import type { paths, components, webhooks } from "./api.openapi.yaml";
```

| Type         | Contents                                                                                     | Example                           |
| ------------ | -------------------------------------------------------------------------------------------- | --------------------------------- |
| `paths`      | API operations by path and HTTP method, including parameters, request bodies, and responses. | `paths["/pets/{id}"]["get"]`      |
| `components` | Reusable definitions by component category and name.                                         | `components["schemas"]["Pet"]`    |
| `webhooks`   | Webhook operations by webhook name and HTTP method.                                          | `webhooks["pet.created"]["post"]` |

See the [official fetch client example](https://github.com/ryuapp/openapi-content-mapper/tree/main/packages/fetch) for how to use the generated `paths` type in requests.

## External references

If your schema uses external references, list all referenced files, including transitive dependencies, under `options.referenceFiles` in `tsconfig.json`.

```json
{
  "package": "openapi-content-mapper",
  "extensions": [".openapi.yaml"],
  "options": {
    "referenceFiles": ["./schemas/pet.openapi.yaml", "./schemas/common.openapi.yaml"]
  }
}
```

Paths in `referenceFiles` are relative to `tsconfig.json`. Each `$ref` is resolved relative to its containing document. TypeScript watches the listed files and updates types in watch mode and the editor. References within the same document need no configuration.

## Inline repeated types

By default, generated types can reuse private aliases such as `__Type0` for repeated anonymous object types. Set `options.experimentalInlineCommonTypes` to `true` to show those types inline. The generated file starts with `paths`, so you can read a route's parameters and response headers together.

For large schemas, inlining repeated types increases the size of the generated TypeScript and can slow down type checking.

```json
{
  "package": "openapi-content-mapper",
  "extensions": [".openapi.yaml"],
  "options": { "experimentalInlineCommonTypes": true }
}
```

## Limitations

- External `$ref` targets must be available as local files.
- Generated types reflect small limits on the number of array items or object properties. Larger limits produce broader types.

## License

[MIT-0](LICENSE)
