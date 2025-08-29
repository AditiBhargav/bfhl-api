# BFHL API

A simple Node.js REST API built with Express.js for the BFHL challenge. It classifies input array elements into numbers, alphabets, and special characters, and returns user details, sum, and a custom concatenated string.

## Features
- POST `/bfhl` route
- Accepts JSON body: `{ "data": [ ... ] }`
- Returns:
  - `is_success`: true/false
  - `user_id`: formatted as `{full_name_ddmmyyyy}` (from `.env`)
  - `email`, `roll_number` (from `.env`)
  - `even_numbers`, `odd_numbers` (numbers as strings)
  - `alphabets` (converted to uppercase)
  - `special_characters`
  - `sum` (as string)
  - `concat_string`: all alphabetical characters in reverse order, alternating caps

## Getting Started

### 1. Clone the repository
```sh
https://github.com/yourusername/bfhl-api.git
cd bfhl-api
```

### 2. Install dependencies
```sh
npm install
```

### 3. Configure environment variables
Edit the `.env` file:
```
FULL_NAME="your_full_name"
DOB="ddmmyyyy"
EMAIL="your_email@example.com"
ROLL_NUMBER="your_roll_number"
PORT=3000
```

### 4. Run the server
```sh
npm start
```

### 5. Test the API
Send a POST request to `http://localhost:3000/bfhl` with a JSON body:
```
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

#### Example Response
```
{
  "is_success": true,
  "user_id": "your_full_name_ddmmyyyy",
  "email": "your_email@example.com",
  "roll_number": "your_roll_number",
  "even_numbers": ["334", "4"],
  "odd_numbers": ["1"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Deployment
This project is ready for deployment on Vercel, Railway, Render, or any Node.js hosting provider.

## License
MIT
