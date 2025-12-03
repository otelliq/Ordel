# Vercel Postgres Setup for Waitlist

This guide will help you set up Vercel Postgres to store your waitlist data.

## Step 1: Create a Vercel Postgres Database

1. Go to your project on [Vercel Dashboard](https://vercel.com/dashboard)
2. Click on the **Storage** tab
3. Click **Create Database**
4. Select **Postgres**
5. Choose your database name (e.g., `ordel-waitlist`)
6. Select the region closest to your users (e.g., `Frankfurt` for Morocco)
7. Click **Create**

## Step 2: Connect Database to Your Project

1. After creating the database, Vercel will show you a list of your projects
2. Select your `ordel-v1-demo` project
3. Click **Connect**
4. Vercel will automatically add the following environment variables to your project:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NO_SSL`
   - `POSTGRES_URL_NON_POOLING`
   - `POSTGRES_USER`
   - `POSTGRES_HOST`
   - `POSTGRES_PASSWORD`
   - `POSTGRES_DATABASE`

## Step 3: Pull Environment Variables Locally (for Development)

To test the waitlist locally, you need to pull the environment variables:

```bash
# Install Vercel CLI if you haven't already
npm i -g vercel

# Login to Vercel
vercel login

# Link your project
vercel link

# Pull environment variables
vercel env pull .env.local
```

## Step 4: Test Locally

```bash
# Restart your development server
pnpm dev
```

Visit `http://localhost:3000` and click "Join Waiting List" to test the form!

## Step 5: Deploy to Vercel

```bash
# Deploy to production
vercel --prod
```

Or simply push to your GitHub repository - Vercel will automatically deploy if you have GitHub integration set up.

## Viewing Your Waitlist Data

### Option 1: Using Vercel Dashboard
1. Go to your Vercel Dashboard
2. Click on **Storage**
3. Select your Postgres database
4. Click on **Data** tab
5. Select the `waitlist` table

### Option 2: Using SQL Query
In the Vercel Postgres dashboard, you can run SQL queries:

```sql
-- View all waitlist entries
SELECT * FROM waitlist ORDER BY created_at DESC;

-- Count total entries
SELECT COUNT(*) FROM waitlist;

-- View entries by city
SELECT city, COUNT(*) as count FROM waitlist GROUP BY city;
```

### Option 3: Using the API Endpoint
You can also fetch waitlist data via the API:

```bash
curl https://your-domain.vercel.app/api/waitlist
```

## Database Schema

The `waitlist` table has the following structure:

| Column          | Type         | Description                           |
|----------------|--------------|---------------------------------------|
| id             | SERIAL       | Auto-incrementing primary key         |
| business_name  | VARCHAR(255) | Name of the business                  |
| whatsapp_number| VARCHAR(50)  | WhatsApp contact number               |
| city           | VARCHAR(100) | City location                         |
| monthly_orders | VARCHAR(50)  | Order volume range                    |
| note           | TEXT         | Additional notes (optional)           |
| created_at     | TIMESTAMP    | Timestamp of when entry was created   |

## Troubleshooting

### Error: "Failed to connect to database"
- Make sure you've pulled the environment variables using `vercel env pull .env.local`
- Restart your development server after pulling env variables

### Error: "Table does not exist"
- The API route automatically creates the table on first POST request
- Try submitting the form once, and the table will be created automatically

### Production Issues
- Check that environment variables are properly set in Vercel Dashboard → Settings → Environment Variables
- Redeploy after connecting the database

## Security Notes

- Never commit `.env.local` to version control (it's already in `.gitignore`)
- The database credentials are automatically managed by Vercel
- Only your Vercel project has access to the database
- Use Vercel's connection pooling for better performance (`POSTGRES_URL` uses pooling by default)
