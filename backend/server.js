import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

/* ========== 1. URL RISK ENDPOINT ========== */
app.post("/api/url-risk", async (req, res) => {
  const { url } = req.body;

  // MOCK LOGIC – later we attach ML
  let risk = 0;

  if(url.includes("free") || url.includes("cheap"))
      risk += 30;

  if(url.includes("http://"))
      risk += 20;

  res.json({
    score: risk,
    level:
      risk < 30 ? "LOW" :
      risk < 60 ? "MEDIUM" : "HIGH",
    reasons: [
      "Domain reputation check",
      "SSL check",
      "Historical abuse signals"
    ]
  });
});


/* ========== 2. BOOKING RISK ========== */

app.post("/api/booking-risk", (req, res) => {

 const b = req.body;

 let score = 0;

 // velocity
 if(b.last24hBookings > 5) score += 25;

 // credit usage
 if(b.creditUsed > 80) score += 30;

 // cancellations
 if(b.cancelRate > 0.3) score += 25;

 // device mismatch
 if(!b.sameDevice) score += 20;

 res.json({
   score,
   decision:
    score < 40 ? "ALLOW" :
    score < 70 ? "REVIEW" : "BLOCK",

   explanation: {
     velocity: b.last24hBookings,
     credit: b.creditUsed,
     cancel: b.cancelRate
   }
 });

});

app.listen(5001, () =>
  console.log("Backend running on 5001"));
