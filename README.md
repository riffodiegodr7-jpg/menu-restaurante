# Restaurante El Fogón: demo de Git y despliegue continuo

Página de práctica para mostrar el recorrido completo de un cambio:
rama → commit → push → pull request → merge → publicación automática → tag.

Se publica gratis en **GitHub Pages**, sin tarjeta. Cada merge a `main`
activa **GitHub Actions**, que construye la página y la publica.
Es la misma idea de AWS Amplify (CI/CD).

## Antes de empezar

- Git y Node.js (versión LTS) instalados.
- Cuenta en GitHub.

## 1. Probar en tu PC

```bash
npm install
npm run dev
```

Abre la dirección que aparece (http://localhost:5173).

## 2. Subir a GitHub (una sola vez)

Crea en GitHub un repositorio **público** y vacío llamado `menu-restaurante`
(sin README) y luego:

```bash
git init
git add .
git commit -m "feat: pagina del restaurante"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/menu-restaurante.git
git push -u origin main
```

## 3. Activar GitHub Pages (una sola vez)

1. En el repositorio: **Settings → Pages**.
2. En "Build and deployment", en **Source**, elige **GitHub Actions**.
3. Ve a la pestaña **Actions**, abre "Publicar en GitHub Pages" y presiona
   **Run workflow** (o haz cualquier push a `main`).
4. Cuando termine con un ✓ verde, la página queda en:
   `https://TU_USUARIO.github.io/menu-restaurante/`

El archivo que hace esto es `.github/workflows/deploy.yml`.

## 4. Demo en vivo

```bash
git switch -c feature/precio
# Edita src/main.js: cambia el precio de la cazuela y la versión a v1.1.0
npm run dev            # muestra el cambio en tu PC
git commit -am "feat: actualiza precio de cazuela"
git push -u origin feature/precio
```

5. En GitHub, crea el **pull request** de `feature/precio` hacia `main`.
   Muestra la pestaña "Files changed": ahí se revisa el cambio.
6. Haz **merge**.
7. En la pestaña **Actions** se ve cómo se construye y publica (1 a 2 minutos).
8. Recarga la página publicada: aparece el precio nuevo.
9. Marca la versión:

```bash
git switch main
git pull
git tag -a v1.1.0 -m "Precio actualizado"
git push origin v1.1.0
```

## Si algo sale mal

- `git revert <commit>` crea un commit que deshace el cambio; al subirlo
  a `main`, la página vuelve a publicarse sin el error.

## Extra (si sobra tiempo): conflicto

Cambia el horario en dos ramas distintas, haz merge de ambas a `main`
y muestra cómo se resuelve el conflicto.

## Cómo se compara con AWS Amplify

| | GitHub Pages | AWS Amplify |
|---|---|---|
| Publica al hacer push | Sí, con GitHub Actions | Sí, automático |
| Entorno de prueba por rama | No | Sí (preview) |
| Base de datos e inicio de sesión | No | Sí |
| Costo | Gratis | Plan gratuito; pide cuenta de AWS |
