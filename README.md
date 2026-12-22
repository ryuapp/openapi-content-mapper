# openapi-content-mapper

<img align="right" src="./.github/logo.svg" height="150px" alt="openapi-content-mapper logo" />

Import OpenAPI schemas directly as TypeScript types.

**Packages**

- [openapi-content-mapper](./packages/content-mapper)
- [@openapi-content-mapper/fetch](./packages/fetch)

## Usage

Add the content mapper to your project's `tsconfig.json`:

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

Run the following command to type-check your project using TypeScript 7.1 or later:

```sh
tsc --noEmit --runExternalCode
```

Import types from your schema without generating files:

```ts
import type { paths, components } from "./api.openapi.yaml";
```

To learn more, see the [`openapi-content-mapper` README](packages/content-mapper/README.md).

## Typed HTTP client

Use the generated `paths` type to build your own HTTP client. You can also use the official `@openapi-content-mapper/fetch` client directly or wrap it for your application.

To use the official client directly, pass the schema path and HTTP method to make a typed request and receive a native `Response`.

```ts
import type { paths } from "./api.openapi.yaml";
import { createClient } from "@openapi-content-mapper/fetch";

const api = createClient<paths>({ baseUrl: "https://example.com" });

const res = await api.request("/pets/{id}", {
  method: "GET",
  params: { path: { id: "1" } },
});

if (res.status === 200) {
  const pet = await res.json();
}
```

To learn more, see the [`@openapi-content-mapper/fetch` README](packages/fetch/README.md).

## Prior art

This project is a spiritual successor to [`openapi-typescript`](https://github.com/openapi-ts/openapi-typescript).
The generated types follow the design of `openapi-typescript`, and the `paths` type also works with [`openapi-fetch`](https://openapi-ts.dev/openapi-fetch/).

## License

[MIT-0](LICENSE)
