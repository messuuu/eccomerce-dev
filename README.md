# E-commerce storefront

A shopper can browse the catalog, add a quantity of each product to the cart, choose delivery options, and place an order. Checkout updates the shipping cost, tax, and order total when the cart changes. Completed purchases appear on the Orders page.

The React frontend and Express backend run in two terminals during development. On AWS Elastic Beanstalk, one Node.js server serves both the built storefront and the API.

## Run the shop locally

### 1. Clone the repository

Install Git and Node.js with npm. For the frontend and its test dependencies, use Node.js 24.15 or later in the 24.x series, or Node.js 26.

```powershell
git clone https://github.com/messuuu/eccomerce-dev.git
cd eccomerce-dev
```

Open this folder in your editor. The repository root contains two folders, `frontend` and `backend`, each with its own `package.json`.

### 2. Start the backend in terminal 1

From the repository root, run:

```powershell
cd backend
npm ci
npm start
```

Leave this terminal running. On first startup, the server loads sample products, cart items, and orders into its default SQLite database. Open [the local products API](http://localhost:3000/api/products) to see the product list as JSON.

### 3. Start the frontend in terminal 2

Open a **second terminal at the repository root** and run:

```powershell
cd frontend
npm ci
npm run dev
```

Open the **Local** address printed by Vite, usually [localhost:5173](http://localhost:5173). Choose a product quantity, click **Add to Cart**, then open **Cart** to review your order. The frontend sends requests to `/api`, and Vite forwards them to the backend on port 3000.

### 4. Run the frontend tests

From `frontend`, run `npm test` for watch mode or `npm test -- --run` for one run. The Vitest suites cover money formatting, displaying products, and the Add to Cart interaction.

## Where the code lives

| Location | Purpose |
| --- | --- |
| [frontend/src/App.jsx](frontend/src/App.jsx) | Page routes and shared cart state |
| [frontend/src/pages/homee](frontend/src/pages/homee) | Product catalog, quantity selector, Add to Cart, and component tests |
| [frontend/src/pages/checkout](frontend/src/pages/checkout) | Cart editing, delivery options, payment summary, and order creation |
| [frontend/src/pages/orders](frontend/src/pages/orders) | Order history |
| [backend/server.js](backend/server.js) | Starts Express, registers API routes, and serves the built frontend |
| [backend/documentation.md](backend/documentation.md) | API endpoints, request bodies, and response examples |

## Deploy the frontend and backend to AWS Elastic Beanstalk

### 1. Build the frontend

After installing dependencies as above, open PowerShell at the **repository root** and run:

```powershell
cd frontend
npm run build
```

After the build succeeds, Vite writes `frontend/dist/index.html` and its JavaScript and CSS assets.

### 2. Copy the build and create the deployment ZIP

Continue in the **same terminal**, starting from `frontend`:

```powershell
cd ../backend
New-Item -ItemType Directory -Force dist | Out-Null
Copy-Item -Path ../frontend/dist/* -Destination ./dist -Recurse -Force
npm run zip
```

The final command prints the new ZIP filename, such as `ecommerce-backend-1.zip`. Each run creates a new numbered archive. Open the ZIP it just printed and check for these entries **at the top level**:

```text
package.json
server.js
dist/
  index.html
  assets/
```

The ZIP also includes the backend routes, models, and images. Keep the generated JavaScript and CSS inside `dist/assets/` so the paths in `index.html` work.

### 3. Upload the ZIP and view the shop

1. In the AWS console, open **Elastic Beanstalk → Environments** in the region where your app runs. For a first deployment, create a **Web server environment** with the **Node.js** platform and choose **Upload your code**.
2. For an existing environment, open its dashboard and select **Upload and deploy**. Choose the ZIP from step 2, give it a unique version label, and select **Deploy**.
3. Wait for **Events** to report a successful deployment. Confirm the running version matches your label, then open the environment domain. The root path `/` displays the shop. Open `/api/products` on that same domain to check the backend response.

[AWS guide to deploying an application version](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.deploy-existing-version.html)

**If the homepage says `index.html not found`:** Express is running and looking for `dist/index.html` beside `server.js`. Check that exact path inside the uploaded ZIP. If the build is missing or nested under `dist/dist/`, repeat step 2 and deploy the newly numbered ZIP.

The default SQLite file lives on the server instance and is excluded from deployment ZIPs. For order data that must survive instance replacement, the backend also supports an external MySQL or PostgreSQL database. See the [database configuration](backend/models/index.js).

## Credits

Built while following the SuperSimpleDev React course using the [course e-commerce backend](https://github.com/SuperSimpleDev/ecommerce-backend-ai).
