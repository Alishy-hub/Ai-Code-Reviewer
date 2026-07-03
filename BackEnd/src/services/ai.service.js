const { GoogleGenAI } = require("@google/genai");

// Initialize the client correctly using an object
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GEMINI_KEY });

/**
 * Generates text content using the latest Gemini 3.5 Flash model.
 * The function signature remains identical so your other files aren't affected.
 * 
 * @param {string} prompt 
 * @returns {Promise<string>}
 */
async function generateContent(prompt) {
    // Using the modern Interactions API optimized for Gemini 3+ models
    const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash",
        input: prompt,
        system_instruction: `

        You are an code reviewer, who have an expertise in development.
        You look for the code and find the problem and suggest the solution to the developer.

        You always try to find the best solution for the developer and also try to make the code more 
        efficient and clean.
        
        `
    });

    // Return the response text
    return interaction.output_text;
}

// Export the function exactly as before
module.exports = generateContent;