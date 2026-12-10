# Andrés Mariano Almarcha

Full Stack Developer (Junior) · Córdoba, Argentina

Email: esekuene@gmail.com · Phone: +54 9 351 520 1040
[GitHub](https://github.com/AndresALMA) · [LinkedIn](https://www.linkedin.com/in/andres-almarcha-775110363) · [Portfolio](https://andresalmarcha.vercel.app)

---

## Professional Summary

Full stack developer in training, with end-to-end experience in web applications: Angular and React clients with TypeScript, Java/Spring Boot and Node/Express APIs, PostgreSQL and Neo4j. I work specification-first — I write the flow, edge cases and acceptance criteria before coding, then implement and audit against them. University Technician in Programming student at UTN FRC since 2024, combining my degree with an uninterrupted work trajectory since 2007. Looking for my first developer role where I can own backend services.

## Technical Skills

- **Frontend:** Angular 21 (Signals), React 19, Next.js, TypeScript, RxJS, Tailwind CSS, Zod
- **Backend:** Java 21, Spring Boot 3, JPA/Hibernate, REST, WebSocket (STOMP/SockJS), JWT + bcrypt with roles, rate limiting, Node.js, Express
- **Data:** PostgreSQL, Flyway, MongoDB, Redis, Neo4j, Cypher
- **Testing & Quality:** JUnit 5, Mockito, Testcontainers, Playwright, JaCoCo, Vitest
- **Tooling:** Docker Compose, Maven, Git, GitHub Actions, IntelliJ IDEA, Vercel · Learning: C#

## Projects

### TCG Pokémon — digital collectible card game (Java + Angular)

Stack: Java 21, Spring Boot 3, PostgreSQL, Flyway, WebSocket/STOMP, Angular 21, TypeScript, Tailwind CSS, Docker Compose, JaCoCo, Testcontainers
[Team repository](https://github.com/2026-P3-BE/tpi-pokemon-2w1-04)
**My role:** fullstack — Player and Deck Builder backend, card catalogue integration and error handling; Angular game client (board, Pokédex, battle pass) and a large share of the test suite on both sides.
*17-developer team, ~1,300 commits, 68 Flyway migrations, JaCoCo coverage gate 0.90/0.80 in CI, Testcontainers and Docker Compose.*

- Implemented the **Player System (C1)** as a complete vertical slice — controller, service, repository, entity and validated DTOs — with Mockito service tests and Testcontainers repository tests against a real PostgreSQL.
- Implemented the **Deck Builder backend (C2)**: deck creation and validation, controller, service and repository, with tests.
- Integrated the **card catalogue** with the external Pokémon TCG API (`PokemonTCGClient` + `CardService`/`CardController`), sanitizing external service errors, and centralized error handling with `GlobalExceptionHandler` and `ValidationErrorResponse`.
- Wrote the **C7** change in `openspec/` (proposal, spec, design, tasks) and then implemented it: WebSocket client, a typed `GameService` with Zod schemas mirroring the backend DTOs, and the board components (`ptcgl-board`, `decision-modal`, `player-field`).
- Built the game UI in **Angular 21**: Pokédex migration, a deck builder with drag-and-drop, filters and preview, and a battle pass page with 100 levels.
- Extended **test coverage**: repository test infrastructure with conditional Testcontainers (`DockerAvailableCondition`) and specs for frontend services (Auth, Pet, Cosmetics, BoosterShop, Session, Player), guards and the JWT interceptor.

### TCG Pokémon Store — Pokémon TCG Pocket card e-commerce (React + Node) · team project

Stack: React 19, Vite, Node.js, Express, MongoDB, Redis, JWT
Team member; presented and defended the system architecture in the project's final presentation.

- Full-stack store with a 2,916-card catalogue in MongoDB, the cart in Redis (a `carrito:{userId}` hash with a 24h TTL) and checkout as a MongoDB transaction that debits the balance and records the purchase in a single commit.
- 24h JWT authentication with no persisted session, bcrypt and roles.

### SkinGraph — CS2 Skin Market Intelligence on Graphs (Next.js + Neo4j) · team project

Stack: Next.js, React, TypeScript, Tailwind CSS, Neo4j, Cypher
Team member; presented and defended the project's data model in the final presentation.

- Skins, traders and risk cycles modeled as a property graph in Neo4j, with the queries resolved through Cypher traversals and exposed via Next.js Route Handlers.
- Model and queries documented in `docs/` together with the project's technical defence.

### Economic-financial feasibility analysis — veterinary clinic management system (UTN, Software Development Management)

Team work (2026) on a veterinary business case. Deliverable: the pre-construction analysis, planned for 2027; no code included.

- Defined the scope and processes the system had to cover, estimated project costs and evaluated the economic and financial feasibility of the investment.
- Identified and analyzed risks, and their impact on scope and schedule.

## Education

- **University Technician in Programming — Universidad Tecnológica Nacional, Facultad Regional Córdoba**, 2024 – present. Relevant coursework: Programming III, Databases II, Software Development Management.
- **Colegio Corazón de María**, secondary school completed 2007.

## Additional Experience (other industries)

**2007 – present.** Uninterrupted work trajectory outside the tech industry: Argentine Air Force (3 years), pizzeria reception (2 years), San Cristóbal Seguros (3 years), customer service and cash handling in a bar, and currently property caretaking and security.

- Cash handling, till reconciliation and direct customer service.
- Worked under formal procedures and protocols (Argentine Air Force, insurance company).

## Languages

- **Spanish:** Native
- **English:** B2 — upper intermediate (no formal certification)
