# LinkedIn Data Extraction Guide

## ✅ How LinkedIn Extraction Works Now

The application now supports **multiple methods** for extracting LinkedIn profile data:

### 1. **Proxycurl API** (Best Quality) 🔥
- **When:** If `VITE_PROXYCURL_API_KEY` is configured in `.env`
- **How:** Direct API call to Proxycurl service
- **Quality:** High - Gets real-time LinkedIn data
- **Cost:** ~$0.02-0.05 per profile

### 2. **AI Extraction** (Fallback) 🤖
- **When:** If Proxycurl is not configured but `VITE_OPENAI_API_KEY` is available
- **How:** Uses OpenAI GPT-3.5-turbo to extract data from LinkedIn URLs or text
- **Quality:** Good - AI analyzes the URL/text and extracts structured data
- **Cost:** ~$0.001-0.003 per extraction

### 3. **Simulated Data** (Demo Mode) 🎭
- **When:** Neither Proxycurl nor OpenAI is configured
- **How:** Returns sample data for testing
- **Quality:** Demo only - Not real data
- **Cost:** Free

---

## 🚀 How to Use

### Method 1: LinkedIn URL
Simply paste a LinkedIn profile URL in the chat:

```
https://www.linkedin.com/in/johndoe/
```

The system will:
1. Try Proxycurl API (if configured)
2. Fall back to AI extraction (if OpenAI is configured)
3. Fall back to simulated data (demo mode)

### Method 2: Manual Text Input
Paste LinkedIn profile information as text:

```
LinkedIn Profile:
Name: John Doe
Position: Senior Software Engineer
Company: Tech Corp
Skills: JavaScript, React, Node.js
Experience: 5 years
Location: San Francisco, CA
```

The system will extract structured data from the text.

### Method 3: Natural Language
Ask in natural language:

```
"Search LinkedIn for John Doe"
"Get LinkedIn profile for https://linkedin.com/in/johndoe"
"Extract data from this LinkedIn profile: [paste text]"
```

---

## ⚙️ Configuration

### Option 1: Use Proxycurl API (Recommended for Production)

1. Sign up at [Proxycurl](https://nubela.co/proxycurl/)
2. Get your API key
3. Add to `.env`:
```env
VITE_PROXYCURL_API_KEY=your_proxycurl_api_key_here
```

### Option 2: Use OpenAI API (Good Fallback)

1. Get OpenAI API key from [OpenAI Platform](https://platform.openai.com/)
2. Add to `.env`:
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

### Option 3: Demo Mode (No Configuration)

Works out of the box with simulated data for testing!

---

## 📊 Extracted Data Fields

The system extracts the following information:

- ✅ **Name** - Full name
- ✅ **Email** - Contact email (if available)
- ✅ **Phone** - Contact phone (if available)
- ✅ **Current Position** - Job title
- ✅ **Company** - Current company
- ✅ **Experience** - Years of experience
- ✅ **Skills** - Array of skills
- ✅ **Education** - Education summary
- ✅ **Location** - City, state, country
- ✅ **Availability** - Immediate/Available
- ✅ **Match Score** - Calculated compatibility score

---

## 🔍 How It Works Internally

### Flow Diagram:

```
User Input (LinkedIn URL/Text)
    ↓
Check for Proxycurl API Key?
    ├─ YES → Call Proxycurl API → Extract Data ✅
    └─ NO → Check for OpenAI API Key?
            ├─ YES → Use AI Extraction → Extract Data ✅
            └─ NO → Use Simulated Data → Demo Mode ✅
```

### Code Flow:

1. **ChatPage.jsx** detects LinkedIn-related input
2. **linkedinService.js** handles extraction:
   - `fetchLinkedInProfile()` - For URLs
   - `parseManualLinkedInInput()` - For text input
3. Data is structured and returned
4. Candidate is added to context
5. Form can be auto-filled

---

## 🐛 Troubleshooting

### Issue: "LinkedIn API not configured"
**Solution:** 
- Configure Proxycurl API key, OR
- Configure OpenAI API key, OR
- Use demo mode (simulated data)

### Issue: "Unable to extract LinkedIn data"
**Solution:**
- Check your API keys are correct
- Ensure `.env` file is in project root
- Restart dev server after adding `.env` variables

### Issue: "OpenAI API key required"
**Solution:**
- Add `VITE_OPENAI_API_KEY` to `.env` file
- Or configure Proxycurl API instead

### Issue: Extraction returns empty data
**Solution:**
- For URLs: LinkedIn URLs might require authentication
- For text: Ensure text contains structured information
- Try using Proxycurl API for better results

---

## 💡 Tips

1. **Best Results:** Use Proxycurl API for production
2. **Cost-Effective:** Use OpenAI API for occasional use
3. **Testing:** Use demo mode for development
4. **Text Input:** Provide structured text for better AI extraction
5. **URLs:** Full LinkedIn profile URLs work best

---

## 📝 Example Usage

### Example 1: LinkedIn URL
```
User: https://www.linkedin.com/in/johndoe/
AI: I've extracted the LinkedIn profile information:
    • Name: John Doe
    • Current Position: Senior Software Engineer
    • Company: Tech Corp
    • Experience: 5 years
    • Location: San Francisco, CA
    • Skills: JavaScript, React, Node.js
```

### Example 2: Text Input
```
User: LinkedIn Profile: John Doe, Software Engineer at Tech Corp, 
      5 years experience, Skills: JavaScript, React
AI: I've extracted the LinkedIn profile information:
    • Name: John Doe
    • Current Position: Software Engineer
    • Company: Tech Corp
    • Experience: 5 years
    • Skills: JavaScript, React
```

---

## ✅ Status

- ✅ Proxycurl API integration
- ✅ AI extraction fallback
- ✅ Simulated data for demo
- ✅ Manual text parsing
- ✅ URL detection
- ✅ Error handling
- ✅ Graceful fallbacks

**LinkedIn extraction is now fully functional!** 🎉

