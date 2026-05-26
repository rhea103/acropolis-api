const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

const USER_ID = "riya_yadav_01032005";
const EMAIL = "riyayadav230773@acropolis.in";
const ROLL_NUMBER = "0827IT231112";

app.use(express.json());

function isNumeric(value) {
  return /^\d+$/.test(value);
}

function isAlphabetic(value) {
  return /^[a-zA-Z]+$/.test(value);
}

function buildConcatString(alphabetItems) {
  const combined = alphabetItems.join("");
  const reversed = combined.split("").reverse().join("");
  return reversed
    .split("")
    .map((char, index) =>
      index % 2 === 0 ? char.toUpperCase() : char.toLowerCase()
    )
    .join("");
}

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Request body must contain a 'data' array.",
      });
    }

    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;

    for (const item of data) {
      const value = String(item);

      if (isNumeric(value)) {
        const num = Number(value);
        sum += num;
        if (num % 2 === 0) {
          evenNumbers.push(value);
        } else {
          oddNumbers.push(value);
        }
      } else if (isAlphabetic(value)) {
        alphabets.push(value.toUpperCase());
      } else {
        specialCharacters.push(value);
      }
    }

    const alphabetSource = data.filter((item) => isAlphabetic(String(item)));
    const concatString = buildConcatString(
      alphabetSource.map((item) => String(item))
    );

    return res.status(200).json({
      is_success: true,
      user_id: USER_ID,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets,
      special_characters: specialCharacters,
      sum: String(sum),
      concat_string: concatString,
    });
  } catch (error) {
    return res.status(500).json({
      is_success: false,
      message: "Internal server error.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
