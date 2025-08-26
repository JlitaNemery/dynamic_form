# Demo Dynamic Form app

- this is a dynamic form app

# Decisions

- created a useGetSchema hook to get the schema and also have a fetch function to use on error component
- created an error component and render it if failed to get the schema
- used react-hook-form, it provides a very ordered structure to the form
- used lazy loading for the submitted data modal
- used styled components and mui for fast css implementation

# Run

- I put a .env.example file - change it to .env and put your api url in `VITE_API_URL`
- make sure to have node v22.17.1 and npm 10.9.2 installed (I recommend using nvm or other node version managers)
- to run the app localy `npm install npm run dev`

# live app

[Live app](https://dynamic-form-ivory-nine.vercel.app)
