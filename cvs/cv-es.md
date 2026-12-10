# Andrés Mariano Almarcha

Desarrollador Full Stack (Junior) · Córdoba, Argentina

Correo: esekuene@gmail.com · Teléfono: +54 9 351 520 1040
[GitHub](https://github.com/AndresALMA) · [LinkedIn](https://www.linkedin.com/in/andres-almarcha-775110363) · [Portafolio](https://andresalmarcha.vercel.app)

---

## Perfil profesional

Desarrollador full stack en formación, con trabajo end-to-end en aplicaciones web: clientes Angular y React con TypeScript, APIs Java/Spring Boot y Node/Express, PostgreSQL y Neo4j. Trabajo con especificación funcional previa al código: escribo flujo, casos límite y criterios de aceptación, y luego implemento y audito. Estudiante de Tecnicatura Universitaria en Programación en UTN FRC desde 2024, compaginando la carrera con una trayectoria laboral ininterrumpida desde 2007. Busco mi primer rol como desarrollador donde pueda hacerme cargo de servicios backend.

## Habilidades técnicas

- **Frontend:** Angular 21 (Signals), React 19, Next.js, TypeScript, RxJS, Tailwind CSS, Zod
- **Backend:** Java 21, Spring Boot 3, JPA/Hibernate, REST, WebSocket (STOMP/SockJS), JWT + bcrypt con roles, rate limiting, Node.js, Express
- **Bases de datos:** PostgreSQL, Flyway, MongoDB, Redis, Neo4j, Cypher
- **Testing y calidad:** JUnit 5, Mockito, Testcontainers, Playwright, JaCoCo, Vitest
- **Herramientas:** Docker Compose, Maven, Git, GitHub Actions, IntelliJ IDEA, Vercel · En aprendizaje: C#

## Proyectos

### TCG Pokémon — juego de cartas coleccionable digital (Java + Angular)

Stack: Java 21, Spring Boot 3, PostgreSQL, Flyway, WebSocket/STOMP, Angular 21, TypeScript, Tailwind CSS, Docker Compose, JaCoCo, Testcontainers
[Repositorio del grupo](https://github.com/2026-P3-BE/tpi-pokemon-2w1-04)
**Mi rol:** fullstack — backend de Player y Deck Builder, integración del catálogo de cartas y manejo de errores; cliente Angular del juego (tablero, Pokedex, battle pass) y buena parte de la suite de tests en ambos lados.
*Equipo de 17 devs, ~1.300 commits, 68 migraciones Flyway, gate de cobertura JaCoCo 0.90/0.80 en CI, Testcontainers y Docker Compose.*

- Implementé el **Player System (C1)** como slice vertical completo — controller, service, repository, entidad y DTOs con validación — con tests de servicio con Mockito y de repositorio con Testcontainers contra PostgreSQL real.
- Implementé el **backend del Deck Builder (C2)**: creación y validación de mazos, controller, service y repository, con sus tests.
- Integré el **catálogo de cartas** con el API externo de Pokémon TCG (`PokemonTCGClient` + `CardService`/`CardController`), saneando los errores del servicio externo, y centralicé el manejo de errores con `GlobalExceptionHandler` y `ValidationErrorResponse`.
- Escribí el change **C7** en `openspec/` (propuesta, spec, diseño y tareas) y después lo implementé: cliente WebSocket, `GameService` tipado con esquemas Zod que reflejan los DTOs del backend, y los componentes del tablero (`ptcgl-board`, `decision-modal`, `player-field`).
- Construí la UI del juego en **Angular 21**: migración de la Pokedex, deck builder con drag-and-drop, filtros y preview, y una página de battle pass con 100 niveles.
- Extendí la **cobertura de tests**: infraestructura de repositorios con Testcontainers condicional (`DockerAvailableCondition`) y specs de servicios de frontend (Auth, Pet, Cosmetics, BoosterShop, Session, Player), guards e interceptor JWT.

### TCG Pokémon Store — tienda de cartas Pokémon TCG Pocket (React + Node) · proyecto grupal

Stack: React 19, Vite, Node.js, Express, MongoDB, Redis, JWT
Integrante del equipo; expuse y defendí la arquitectura del sistema en la presentación del trabajo práctico.

- Tienda full-stack con catálogo de 2.916 cartas en MongoDB, carrito en Redis (hash `carrito:{userId}` con TTL de 24 h) y checkout como transacción de MongoDB que descuenta el balance y da de alta la compra en un solo commit.
- Autenticación con JWT de 24 h sin sesión persistida, bcrypt y roles.

### SkinGraph — inteligencia de mercado de skins de CS2 (Next.js + Neo4j) · proyecto grupal

Stack: Next.js, React, TypeScript, Tailwind CSS, Neo4j, Cypher
Integrante del equipo; expuse y defendí el modelo de datos del proyecto en la presentación del trabajo práctico.

- Modelo de skins, operadores y ciclos de riesgo como grafo de propiedades en Neo4j, con las consultas resueltas por recorridos Cypher y expuestas vía Route Handlers de Next.js.
- Modelo y consultas documentados en `docs/` junto con la defensa técnica del proyecto.

### Análisis de factibilidad económico-financiera — sistema de gestión para veterinarias (UTN, Gestión de Desarrollo de Software)

Trabajo en equipo (2026) sobre un caso de negocio veterinario. Entregable: el análisis previo a la construcción del sistema, planificado para 2027; no incluyó código.

- Definí el alcance y los procesos que el sistema debía cubrir, estimé los costos del proyecto y evalué la factibilidad económica y financiera de la inversión.
- Identifiqué y analicé riesgos, y su impacto sobre el alcance y el cronograma.

## Formación

- **Tecnicatura Universitaria en Programación — Universidad Tecnológica Nacional, Facultad Regional Córdoba**, 2024 – en curso. Materias relevantes: Programación III, Bases de Datos II, Gestión de Desarrollo de Software.
- **Colegio Corazón de María**, secundario finalizado en 2007.

## Experiencia laboral (otros rubros)

**2007 – actualidad.** Trayectoria laboral ininterrumpida fuera del rubro tecnológico: Fuerza Aérea Argentina (3 años), recepción de pizzería (2 años), San Cristóbal Seguros (3 años), atención al cliente y caja en un bar, y cuidado y seguridad de viviendas en la actualidad.

- Manejo de efectivo, cierre de caja y atención directa al cliente.
- Trabajo bajo procedimientos y protocolos formales: Fuerza Aérea Argentina y compañía de seguros.

## Idiomas

- **Español:** nativo
- **Inglés:** B2 — intermedio alto (sin certificación formal)
