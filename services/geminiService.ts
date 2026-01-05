
import { GoogleGenAI } from "@google/genai";
import { Hero, DraftState, Team } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeDraft(state: DraftState, teamLeft: Team, teamRight: Team) {
  const prompt = `
    Analyze the current Mobile Legends: Bang Bang tournament draft.
    Team Left (${teamLeft.name}): Bans: ${state.leftBans.map(b => b?.name || 'None').join(', ')}, Picks: ${state.leftPicks.map(p => p?.name || 'Empty').join(', ')}
    Team Right (${teamRight.name}): Bans: ${state.rightBans.map(b => b?.name || 'None').join(', ')}, Picks: ${state.rightPicks.map(p => p?.name || 'Empty').join(', ')}
    
    Current phase: ${state.phase}. It is currently ${state.currentSide} turn.
    
    Provide a concise (2-3 sentences) strategic analysis and suggest the best hero category or specific hero to pick/ban next.
    Format the response as JSON with fields "analysis" and "suggestion".
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return { 
      analysis: "Unable to analyze draft at this moment. Focus on team synergy and counter-picks.",
      suggestion: "Standard meta comfort picks."
    };
  }
}
