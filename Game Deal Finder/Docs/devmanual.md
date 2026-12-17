# Game Deal Finder - Developer Manual

## 1. Project Overview

Game Deal Finder is a website that helps users find discounts on video games. It uses the CheapShark API to retrieve game deals and Supabase to store users' favorite games.

The website has three main pages:

- **Home:** Introduces the website and displays featured games, a carousel, and a price comparison chart.
- **Game Deals:** Displays available game deals and allows users to save favorites.
- **About:** Explains the purpose of the website.

## 2. Technologies Used

- HTML
- CSS
- JavaScript
- CheapShark API
- Supabase
- Chart.js
- Swiper.js
- Vercel

## 3. Installation Instructions

To work on this project, you will need Node.js, npm, and a code editor such as Visual Studio Code.

1. Download or clone the project from GitHub.
2. Open the project folder in Visual Studio Code.
3. Open the terminal inside the `Game Deal Finder` folder.
4. Install the project dependencies by running:

```bash
npm install
```

5. Create a `.env.local` file in the project folder.
6. Add the Supabase environment variables:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

The actual Supabase credentials must be provided by the project owner.

## 4. Running the Project

To run the website locally:

1. Open the terminal in the `Game Deal Finder` folder.
2. Run:

```bash
npx vercel dev
```

3. Open the local URL provided by Vercel in your browser.
4. Visit `home.html` to view the Home page.

## 5. API Endpoints

The project uses three backend API endpoints.

### GET /api/deals

Retrieves video game deals from the CheapShark API.

### GET /api/favs

Retrieves saved favorite games from the Supabase database.

### POST /api/savedfavs

Saves a game to the Supabase favorites table.

The request includes the following information:

- game_id
- game_title
- game_image
- store_name
- deal_url

## 6. Database

The project uses Supabase to store favorite games.

The `favorites` table contains:

- id
- game_id
- game_title
- game_image
- store_name
- deal_url
- created_at

## 7. Testing

The following tests can be performed to check the website:

- Open the Home page and make sure the featured games carousel appears.
- Check that the price comparison chart displays correctly.
- Navigate between the Home, Game Deals, and About pages.
- Open the Game Deals page and check that game deals load.
- Save a game to favorites and check that it appears in the favorites section.
- Refresh the page and check that saved favorites remain available.
- Check the browser console for JavaScript errors.

## 8. Known Issues and Future Improvements

Some possible improvements for future versions include:

- Adding a search feature to find specific games.
- Adding filters for game prices and discounts.
- Improving the design of the game deal cards.
- Displaying more game information.
- Making the price comparison chart use live deal information instead of sample prices.