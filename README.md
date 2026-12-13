# OnlineOrder: food-ordering web application

A course project for browsing restaurants and menus, maintaining a cart, and
checking out. The repository contains a Java/Spring backend and a separate
React frontend.

## Repository map

| Path | Contents |
| --- | --- |
| `OnlineOrder/` | Spring application, PostgreSQL schema, tests, Docker configuration |
| `doordash-app/` | React user interface and its own setup instructions |

## Implementation

- Spring MVC provides REST endpoints for account, restaurant/menu, cart, and checkout flows.
- Spring Security handles authentication and access control.
- Spring Data JDBC connects service logic to PostgreSQL.
- React provides the browser-facing ordering interface.

## Run locally

The backend requires Java and PostgreSQL; see `OnlineOrder/docker-compose.yml`,
`OnlineOrder/src/main/resources/application.yaml`, and the Gradle build for
configuration. The frontend has its own instructions in
[`doordash-app/README.md`](doordash-app/README.md). Configure credentials and
service URLs for your environment before starting either component.

## Review notes

This is a learning project, not a deployed restaurant service. The repository
includes `CartServiceTests` and an application-context test under
`OnlineOrder/src/test/`. It also includes a compiled frontend bundle in the
Spring public-resources directory; the editable React source is in
`doordash-app/`.
