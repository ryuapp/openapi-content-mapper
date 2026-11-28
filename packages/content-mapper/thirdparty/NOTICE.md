# Third-party OpenAPI definitions

This project uses these upstream OpenAPI definitions as inputs for TypeScript snapshot tests and stores the generated output in `snapshots/`. Each provider directory includes the applicable license files.

| Local file | Upstream source | Upstream Git blob | License |
| --- | --- | --- | --- |
| [Clerk Backend](clerk/openapi.yaml) | [clerk/openapi-specs](https://github.com/clerk/openapi-specs/blob/08dee1a772db0a411339cf699a76dea8bff47cb6/bapi/2026-05-12.yml) | `03fe5d6c44e0aaff382214e205954c4639a00dff` | [MIT](clerk/LICENSE) |
| [Cloudflare](cloudflare/openapi.yaml) | [cloudflare/api-schemas](https://github.com/cloudflare/api-schemas/blob/main/openapi.yaml) | `1ad8a94a1cdcb4e13199c19c5801b4a8920f57bf` | [BSD-3-Clause](cloudflare/LICENSE) |
| [Discord API v10](discord/openapi.json) | [discord/discord-api-spec](https://github.com/discord/discord-api-spec/blob/3a21a01249a763cd47f1dfec3da91c5ba71bb974/specs/openapi.json) | `e82fca9268d9bbefaa38979fc005101e8d04b3fb` | [MIT](discord/LICENSE) |
| [freee Accounting](freee/openapi.json) | [freee/freee-api-schema](https://github.com/freee/freee-api-schema/blob/0bdb6d4affd6602fae060e5b4fb4d82be8b37804/v2020_06_15/open-api-3/api-schema.json) | `9645b184aad65e75c1b07d1a56a23df6f85e5b25` | [MIT](freee/LICENSE) |
| [GitHub](github/openapi.yaml) | [github/rest-api-description](https://github.com/github/rest-api-description/blob/bbd57e64767616df3b37792a1186166334043761/descriptions/api.github.com/api.github.com.yaml) | `26b81f18f46a93065bbb4de4bf064a00bd914975` | [MIT](github/LICENSE) |
| [kintone REST API](kintone/openapi.yaml) | [kintone/openapi-spec](https://github.com/kintone/openapi-spec/blob/81dc53b5f24834789f12a0bafeec03e96495f02b/openapi.yaml) | `be1b7487908292c9fc12f82702de9b705332867d` | [MIT-0](kintone/LICENSE) |
| [OpenAI API](openai/openapi.yaml) | [openai/openai-openapi](https://github.com/openai/openai-openapi/blob/2a24deae6f89f84d0e88ce3c9d96c00304dca0b8/openapi.yaml) | `5fc2705873706d8cee482e24509f87a4b1026893` | [MIT](openai/LICENSE) |
| [Stripe](stripe/openapi.yaml) | [stripe/openapi](https://github.com/stripe/openapi/blob/master/latest/openapi.spec3.yaml) | `802f82a8fdd844e3a9a95a26aab09b7de28786c0` | [MIT](stripe/LICENSE) |

Run `vp test thirdparty-snapshots_test.ts -u` from `packages/content-mapper` to update the snapshots after a schema or generator change.
