# Tareas - Taller DevOps e Integración Continua

Aplicación de lista de tareas con 2 contenedores:

| Servicio | Tecnología | Descripción |
|----------|------------|-------------|
| `web`    | HTML + nginx | Interfaz web. Reenvía `/api/` a la API |
| `api`    | Node.js + Express | API REST de tareas (`/api/tareas`, `/health`) |

## Ejecutar localmente

```bash
WEB_PORT=8081 docker compose -p tareas_dev up -d --build
# abrir http://localhost:8081
```

## Pruebas y cobertura

```bash
cd api && npm install && npm test
```

## Ramas

- `main`: rama base
- `dev`: desarrollo
- `feature/**`: nuevas funcionalidades (job `tareas_dev`, puerto 8081)
- `release/**`: versiones a producción (job `tareas_prod`, puerto 8082)

## Comandos para los jobs de Jenkins (proyecto libre → "Ejecutar" → shell)

Ambos jobs usan el mismo `docker-compose.yml`; lo que cambia es el puerto y el nombre
del proyecto (`-p`), así que los despliegues coexisten sin pisarse.

### tareas_dev (rama `feature/**`, puerto 8081)

```bash
# 1. Pruebas + cobertura
cd api && npm install && npm test && cd ..

# 2. SonarQube (falla el build si el Quality Gate falla)
sonar-scanner -Dsonar.qualitygate.wait=true

# 3. Compilar
docker compose -p tareas_dev build

# 4. Desplegar
WEB_PORT=8081 docker compose -p tareas_dev up -d
```

### tareas_prod (rama `release/**`, puerto 8082)

```bash
cd api && npm install && npm test && cd ..
sonar-scanner -Dsonar.qualitygate.wait=true
docker compose -p tareas_prod build
WEB_PORT=8082 docker compose -p tareas_prod up -d
```

> Nota: en Jenkins, el "Branch Specifier" del job dev es `*/feature/**` y el del prod es `*/release/**`.
> Se necesita `sonar-scanner` configurado en *Manage Jenkins → Tools* y el servidor en
> *Manage Jenkins → System → SonarQube servers*.
