1. Clone the repository:  

2. Install dependencies:
   npm install

3. Start development server:
   npm run dev
   Open the app in your browser:
   http://localhost:5173

Decision & Notes : 

1. Debounce Search: Implemented useDebouncedValue hook to reduce API calls
2. URL Filters: Search term and selected letter synced to URL for easy sharing and page reload restoration.
3. Favourites: Stored in localStorage to persist across refreshes and browser sessions.
4. Charts: Visualizations implemented using [Recharts / Chart.js] to show basic metrics like alcoholic vs non-alcoholic and glass types.