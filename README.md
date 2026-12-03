# E-commerce shop

A React storefront with a Node.js API. Browse products, manage a cart, choose delivery options, and place orders.

## Run locally

Open two terminals in this repository. Start the backend in the first:

```sh
cd backend
npm ci
npm start
```

Start the frontend in the second:

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. The frontend forwards requests under `/api` to the backend on port 3000.

## Deployment

Run `npm run build` in `frontend`. Copy its generated `dist` folder into `backend`, beside `server.js`. In `backend`, run `npm run zip` to package the app for AWS Elastic Beanstalk.

Built while following the SuperSimpleDev React course, using the [course backend](https://github.com/SuperSimpleDev/ecommerce-backend-ai).
