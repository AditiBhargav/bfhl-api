require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('tiny'));

const FULL_NAME = process.env.FULL_NAME ? process.env.FULL_NAME.replace(/"/g, "") : '';
const DOB = process.env.DOB ? process.env.DOB.replace(/"/g, "") : '';
const EMAIL = process.env.EMAIL ? process.env.EMAIL.replace(/"/g, "") : '';
const ROLL_NUMBER = process.env.ROLL_NUMBER ? process.env.ROLL_NUMBER.replace(/"/g, "") : '';


function makeUserId(fullName, dob) {
  return `${String(fullName).trim().toLowerCase().replace(/\s+/g, '_')}_${dob}`;
}

app.post('/bfhl', (req, res) => {
  try {
    const body = req.body || {};
    if (!Array.isArray(body.data)) {
      return res.status(400).json({
        is_success: false,
        message: 'Invalid request: "data" must be an array'
      });
    }

    const input = body.data;
    let even_numbers = [];
    let odd_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let alphaChars = [];

    for (let item of input) {
      const str = String(item);
      if (/^\d+$/.test(str)) {
        // Number
        if (parseInt(str) % 2 === 0) {
          even_numbers.unshift(str); 
        } else {
          odd_numbers.push(str);
        }
        sum += parseInt(str);
      } else if (/^[a-zA-Z]+$/.test(str)) {
        alphabets.push(str.toUpperCase());
        for (let c of str) alphaChars.unshift(c); 
      } else {
        special_characters.push(str);
        for (let c of str) if (/[a-zA-Z]/.test(c)) alphaChars.push(c);
      }
    }

    let concat_string = '';
    for (let i = 0; i < alphaChars.length; i++) {
      concat_string += i % 2 === 0 ? alphaChars[i].toUpperCase() : alphaChars[i].toLowerCase();
    }

    const response = {
      is_success: true,
      user_id: makeUserId(FULL_NAME, DOB),
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      even_numbers,
      odd_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    };

    return res.status(200).json(response);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ is_success: false, message: 'Internal server error' });
  }
});

app.get('/', (req, res) => res.send('bfhl-api is running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
