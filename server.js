const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to process data
function processData(data) {
    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    
    data.forEach(item => {
        // Check if it's a number (can be multi-digit)
        if (/^\d+$/.test(item)) {
            const num = parseInt(item);
            sum += num;
            if (num % 2 === 0) {
                evenNumbers.push(item); // Keep as string
            } else {
                oddNumbers.push(item); // Keep as string
            }
        } 
        // Check if it's purely alphabetic (can be multiple letters)
        else if (/^[a-zA-Z]+$/.test(item)) {
            alphabets.push(item.toUpperCase());
        } 
        // Everything else is special characters
        else {
            specialCharacters.push(item);
        }
    });
    
    return {
        oddNumbers,
        evenNumbers,
        alphabets,
        specialCharacters,
        sum: sum.toString() // Return as string
    };
}

// Helper function for concatenation with alternating caps
function createConcatString(alphabets) {
    // Extract all individual characters from all alphabet strings
    const allChars = alphabets.join('').split('');
    
    // Reverse the order
    allChars.reverse();
    
    // Apply alternating caps (starting with uppercase)
    let result = '';
    allChars.forEach((char, index) => {
        if (index % 2 === 0) {
            result += char.toUpperCase();
        } else {
            result += char.toLowerCase();
        }
    });
    
    return result;
}

// POST endpoint - Main logic
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input: 'data' should be an array"
            });
        }
        
        // Process the data
        const processed = processData(data);
        
        // Create concatenated string
        const concatString = createConcatString(processed.alphabets);
        
        // Read from environment variables
        const response = {
            is_success: true,
            user_id: process.env.USER_NAME || "john_doe_17091999",
            email: process.env.EMAIL || "john@xyz.com",
            roll_number: process.env.ROLL_NUMBER || "ABCD123",
            odd_numbers: processed.oddNumbers,
            even_numbers: processed.evenNumbers,
            alphabets: processed.alphabets,
            special_characters: processed.specialCharacters,
            sum: processed.sum,
            concat_string: concatString
        };
        
        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            message: "Internal server error"
        });
    }
});

// GET endpoint (for operation code)
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        message: "VIT BFHL API is running!",
        endpoints: {
            POST: "/bfhl - Main processing endpoint",
            GET: "/bfhl - Operation code endpoint"
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Local URL: http://localhost:${PORT}`);
});

module.exports = app;