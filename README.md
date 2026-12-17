# Tech Career Path Explorer

## Project Description

Tech Career Path Explorer is a web application designed to help college students explore different career opportunities in technology based on their interests. Users can search for jobs in design, data, programming, cybersecurity, and cloud computing.

The application uses the YubHub API to display real job opportunities and Supabase to store saved careers. Users can also view a chart that displays the different work arrangements available in their search results.

## Target Browsers

- Google Chrome
- Safari

The application is primarily designed for desktop and laptop users.

## Live Website

[https://tech-career-path-explorer.vercel.app](https://tech-career-path-explorer.vercel.app)

[View Developer Manual](#developer-manual)

## Developer Manual

### Installation

1. Clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Make sure Node.js and npm are installed.
4. Run `npm install` in the terminal to install the required dependencies.
5. Create a `.env` file in the main project folder.
6. Add the following environment variables using your Supabase project credentials:

   - `SUPABASE_URL`
   - `SUPABASE_KEY`

Keep the `.env` file private and do not upload it to GitHub.

### Running the Application

Run the following command in the terminal:

`node index.js`

Open http://localhost:3000 in your browser to access the application.

### Testing the Application

The API endpoints can be tested using Insomnia. The website can also be tested directly in the browser by searching for careers, viewing the chart, and saving careers.

Refresh the page to confirm that saved careers are successfully stored in Supabase.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs?q=software` | Retrieves job opportunities from the YubHub API based on the selected interest. |
| GET | `/api/saved-careers` | Retrieves saved careers from the Supabase database. |
| POST | `/api/saved-careers` | Adds a selected career to the Supabase database. |

### Known Limitations

- Some job listings may have missing salary or location information.
- Job search results depend on the availability of the YubHub API.
- Users cannot currently remove saved careers.
- Saved careers are shared among all users.
- Public API endpoints do not currently have authentication or rate limiting.

### Future Development

- Allow users to remove saved careers.
- Add individual user accounts and personalized saved career lists.
- Add more career categories and search filters.
- Improve the mobile layout.
- Add API access controls and rate limiting.
