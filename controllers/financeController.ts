
import { RequestStatus, UserRole } from '../../types';
import { GoogleGenAI } from "@google/genai";

// Use the API key directly from process.env.API_KEY as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const createRequest = async (req: any, res: any) => {
  const { amount, purpose, category } = req.body;
  const requesterId = req.user.id;

  const newRequest = {
    id: `FR-${Date.now()}`,
    requesterId,
    amount,
    purpose,
    category,
    status: RequestStatus.PENDING,
    createdAt: new Date()
  };

  // Log audit event
  console.log(`Audit: User ${requesterId} created fund request ${newRequest.id}`);
  
  return res.status(201).json(newRequest);
};

export const reviewRequest = async (req: any, res: any) => {
  const { requestId } = req.params;
  const accountantId = req.user.id;

  // AI Sanity Check before review - use ai.models.generateContent directly with model name and prompt.
  const aiCheck = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this fund request for an agricultural operation: ₦${req.body.amount} for ${req.body.purpose}. Is this reasonable? Answer in 1 sentence.`
  });

  return res.status(200).json({
    message: "Request reviewed and forwarded to Admin",
    // Access the .text property directly as it is a property, not a method.
    aiInsight: aiCheck.text || "Audit check incomplete.",
    status: RequestStatus.REVIEWED
  });
};

export const approveRequest = async (req: any, res: any) => {
  const { requestId } = req.params;
  const adminId = req.user.id;

  // Admin final approval & triggering disbursement
  return res.status(200).json({
    message: "Request approved and funds disbursed",
    status: RequestStatus.DISBURSED,
    disbursementId: `TX-${Date.now()}`
  });
};
