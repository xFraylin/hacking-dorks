import type { PayloadCategory } from "./attack-payloads"

// ============================================================================
//  API Security — OWASP API Security Top 10. Educational/defensive, bilingual.
//  SSRF, JWT and injection already have their own categories and are only
//  referenced here (no duplicates).
// ============================================================================

const API_COLOR = "bg-teal-500/10 text-teal-400 border-teal-500/20"
const ADDED = "2026-12-12"

export const apiBola: PayloadCategory = {
  id: "api-bola-idor",
  title: { en: "API — BOLA / IDOR (API1)", es: "API — BOLA / IDOR (API1)" },
  description: {
    en: "Broken Object Level Authorization: accessing other users' objects by tampering with IDs in the request.",
    es: "Autorización rota a nivel de objeto: acceder a objetos de otros usuarios manipulando los IDs de la petición.",
  },
  tag: "API Security",
  tagColor: API_COLOR,
  tech: ["api"],
  added: ADDED,
  payloads: [
    "GET /api/users/1001/profile  ->  change to /api/users/1002/profile",
    "GET /api/orders/{yourId}  ->  iterate numeric IDs (1,2,3...) for other orders",
    "GET /api/v1/accounts/ACC-0001  ->  enumerate ACC-0002, ACC-0003",
    "UUID not a defense: leaked/guessable UUIDs still need server-side authz checks",
    "POST /api/cart  {\"userId\": 1002}  -> set another user's id in the body",
    "GET /api/files?id=../otherTenant/secret.pdf  (object id + traversal)",
    "GraphQL: node(id: \"VXNlcjoxMDAy\")  -> decode/alter base64 global IDs",
    "Batch: /api/users?ids=1001,1002,1003  -> request ids you don't own",
  ],
  lab: {
    en: "Use OWASP crAPI or the PortSwigger access-control labs. Log in as user A, capture a request to your own object, then replay it with user B's object id. Confirm whether the server checks ownership. Fictitious accounts only.",
    es: "Usa OWASP crAPI o los labs de control de acceso de PortSwigger. Inicia sesión como usuario A, captura una petición a tu propio objeto y repítela con el id de objeto del usuario B. Comprueba si el servidor verifica la propiedad. Solo cuentas ficticias.",
  },
  mitigation: {
    en: "Enforce object-level authorization on every request at the data layer (not just the UI); bind objects to the authenticated user; prefer unguessable IDs but never rely on them alone; add automated authz tests.",
    es: "Aplica autorización a nivel de objeto en cada petición en la capa de datos (no solo en la UI); vincula los objetos al usuario autenticado; usa IDs no adivinables pero nunca confíes solo en eso; añade tests automáticos de autorización.",
  },
  references: [
    { label: "OWASP API Security Top 10 — API1:2023 BOLA", url: "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/" },
    { label: "PortSwigger — Access control labs", url: "https://portswigger.net/web-security/access-control" },
  ],
}

export const apiBfla: PayloadCategory = {
  id: "api-bfla",
  title: { en: "API — Broken Function Level Auth (API5)", es: "API — Autorización de Función Rota (API5)" },
  description: {
    en: "Calling privileged or administrative functions you should not be allowed to reach.",
    es: "Invocar funciones privilegiadas o administrativas a las que no deberías tener acceso.",
  },
  tag: "API Security",
  tagColor: API_COLOR,
  tech: ["api"],
  added: ADDED,
  payloads: [
    "Guess admin routes: /api/admin/users , /api/admin/config , /api/internal/*",
    "Method swap: GET allowed but DELETE /api/users/1002 not checked",
    "Change HTTP verb: POST -> PUT/PATCH on a resource lacking per-verb authz",
    "Hidden function: /api/v1/users/1002/promote  (role change endpoint)",
    "Non-admin calling admin GraphQL mutation: mutation { deleteUser(id:1002) }",
    "Version pivot: /api/v2 enforces authz but legacy /api/v1 does not",
    "Content-Type trick: switch to form-encoded to hit a different handler",
  ],
  lab: {
    en: "In crAPI/VAmPI, enumerate endpoints from the API docs/Swagger, then as a low-privilege user call the admin/management functions and observe which lack authorization. Use only your lab instance.",
    es: "En crAPI/VAmPI, enumera endpoints desde la documentación/Swagger y, como usuario de bajo privilegio, llama a las funciones de administración y observa cuáles carecen de autorización. Usa solo tu instancia de laboratorio.",
  },
  mitigation: {
    en: "Deny by default; enforce role/permission checks per function and per HTTP method on the server; don't expose admin handlers to regular tokens; keep old API versions behind the same authz.",
    es: "Denegar por defecto; aplica comprobaciones de rol/permiso por función y por método HTTP en el servidor; no expongas handlers de admin a tokens normales; mantén las versiones antiguas tras la misma autorización.",
  },
  references: [
    { label: "OWASP API — API5:2023 BFLA", url: "https://owasp.org/API-Security/editions/2023/en/0xa5-broken-function-level-authorization/" },
  ],
}

export const apiMassAssignment: PayloadCategory = {
  id: "api-mass-assignment-bopla",
  title: { en: "API — Mass Assignment / BOPLA (API3)", es: "API — Mass Assignment / BOPLA (API3)" },
  description: {
    en: "Binding client-supplied fields to internal object properties you shouldn't control (e.g. role, balance).",
    es: "Enlazar campos enviados por el cliente a propiedades internas que no deberías controlar (p. ej. rol, saldo).",
  },
  tag: "API Security",
  tagColor: API_COLOR,
  tech: ["api"],
  added: ADDED,
  payloads: [
    "POST /api/register  {\"user\":\"a\",\"pass\":\"b\",\"role\":\"admin\"}",
    "PATCH /api/users/me  {\"isAdmin\":true}",
    "PUT /api/account  {\"balance\":999999,\"verified\":true}",
    "Add hidden fields: {\"email\":\"a@x\",\"email_verified\":true}",
    "Nested object injection: {\"profile\":{\"permissions\":[\"*\"]}}",
    "Override ownership: {\"ownerId\":1001} on a resource you create",
    "Property-level: read-only field 'createdBy' accepted on update",
  ],
  lab: {
    en: "In a lab API, create/update an object and add extra JSON fields that match internal attributes (role, isAdmin, balance). Check whether the server persists them. Use fictitious data.",
    es: "En una API de laboratorio, crea/actualiza un objeto añadiendo campos JSON extra que coincidan con atributos internos (role, isAdmin, balance). Comprueba si el servidor los persiste. Usa datos ficticios.",
  },
  mitigation: {
    en: "Use explicit allow-lists (DTOs) for writable fields; never bind request bodies directly to data models; separate read-only/privileged properties; validate schemas server-side.",
    es: "Usa allow-lists explícitas (DTOs) de campos escribibles; nunca enlaces el cuerpo de la petición directamente a los modelos de datos; separa propiedades de solo lectura/privilegiadas; valida esquemas en el servidor.",
  },
  references: [
    { label: "OWASP API — API3:2023 BOPLA", url: "https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/" },
  ],
}

export const apiResourceConsumption: PayloadCategory = {
  id: "api-resource-consumption",
  title: { en: "API — Unrestricted Resource Consumption (API4)", es: "API — Consumo de Recursos sin Límite (API4)" },
  description: {
    en: "Missing rate/size limits enabling DoS, cost amplification or brute force.",
    es: "Falta de límites de tasa/tamaño que permite DoS, amplificación de coste o fuerza bruta.",
  },
  tag: "API Security",
  tagColor: API_COLOR,
  tech: ["api"],
  added: ADDED,
  payloads: [
    "No rate limit: brute-force /api/login or OTP /api/verify (1000s of attempts)",
    "Pagination abuse: GET /api/items?limit=1000000",
    "GraphQL depth/alias abuse: deeply nested query or 1000 aliased fields",
    "Large payload: POST a 100MB JSON body to exhaust memory",
    "Expensive op without quota: /api/export?format=pdf repeated rapidly",
    "Batch amplification: send 10k operations in one batch request",
    "Unbounded file upload / image resize to burn CPU",
  ],
  lab: {
    en: "Against your lab API, script repeated requests to a login/OTP or export endpoint and measure whether throttling kicks in. Try an oversized body and a deep GraphQL query. Never target systems you don't own.",
    es: "Contra tu API de laboratorio, automatiza peticiones repetidas a un endpoint de login/OTP o export y mide si hay throttling. Prueba un cuerpo sobredimensionado y una consulta GraphQL profunda. Nunca contra sistemas ajenos.",
  },
  mitigation: {
    en: "Apply per-user/per-IP rate limits and quotas; cap page size, payload size, batch size and GraphQL depth/complexity; add timeouts and backpressure; monitor cost of expensive operations.",
    es: "Aplica límites de tasa y cuotas por usuario/IP; limita tamaño de página, de payload, de batch y profundidad/complejidad de GraphQL; añade timeouts y backpressure; monitoriza el coste de operaciones caras.",
  },
  references: [
    { label: "OWASP API — API4:2023 Unrestricted Resource Consumption", url: "https://owasp.org/API-Security/editions/2023/en/0xa4-unrestricted-resource-consumption/" },
  ],
}

export const apiUnsafeConsumption: PayloadCategory = {
  id: "api-unsafe-consumption",
  title: { en: "API — Unsafe Consumption of APIs (API10)", es: "API — Consumo Inseguro de APIs (API10)" },
  description: {
    en: "Trusting data from third-party/integrated APIs without validation leads to injection, SSRF and more.",
    es: "Confiar en datos de APIs de terceros/integradas sin validarlos provoca inyección, SSRF y más.",
  },
  tag: "API Security",
  tagColor: API_COLOR,
  tech: ["api"],
  added: ADDED,
  payloads: [
    "Blindly following redirects from a 3rd-party API into internal hosts (SSRF)",
    "Storing/rendering 3rd-party response without sanitizing -> stored XSS",
    "Using an upstream API's 'callback_url' field unvalidated",
    "Trusting upstream pagination 'next' URL and fetching it server-side",
    "Deserializing a partner webhook body without schema validation",
    "Passing upstream data straight into SQL/command/template (injection)",
  ],
  lab: {
    en: "Stand up a fake 'third-party' API in your lab that returns malicious fields (redirects to 169.254.169.254, XSS payloads, oversized data). Point your app's integration at it and observe what it trusts. See also the SSRF and XSS categories.",
    es: "Levanta una 'API de terceros' falsa en tu laboratorio que devuelva campos maliciosos (redirecciones a 169.254.169.254, payloads XSS, datos enormes). Apunta la integración de tu app a ella y observa qué confía. Ver también las categorías SSRF y XSS.",
  },
  mitigation: {
    en: "Validate and sanitize all data from upstream APIs; use TLS and verify certs; don't blindly follow redirects; enforce timeouts and size limits; treat integrated services as untrusted input.",
    es: "Valida y sanea todos los datos de APIs upstream; usa TLS y verifica certificados; no sigas redirects a ciegas; aplica timeouts y límites de tamaño; trata los servicios integrados como entrada no confiable.",
  },
  references: [
    { label: "OWASP API — API10:2023 Unsafe Consumption of APIs", url: "https://owasp.org/API-Security/editions/2023/en/0xaa-unsafe-consumption-of-apis/" },
  ],
}

export const apiSecurityCategories: PayloadCategory[] = [
  apiBola,
  apiBfla,
  apiMassAssignment,
  apiResourceConsumption,
  apiUnsafeConsumption,
]
