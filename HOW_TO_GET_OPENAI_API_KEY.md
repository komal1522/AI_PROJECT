# How to Get Your OpenAI API Key

## 🎯 Step-by-Step Guide

### Step 1: Go to OpenAI Platform
Visit: **https://platform.openai.com**

### Step 2: Sign Up or Log In
- If you don't have an account: Click **"Sign Up"** and create an account
- If you have an account: Click **"Log In"**

### Step 3: Navigate to API Keys
1. Once logged in, click on your **profile icon** (top right)
2. Select **"API keys"** from the dropdown menu
   - OR go directly to: **https://platform.openai.com/api-keys**

### Step 4: Create a New API Key
1. Click the **"+ Create new secret key"** button
2. Give it a name (optional, e.g., "Candidate Profiling App")
3. Click **"Create secret key"**

### Step 5: Copy Your API Key
1. **IMPORTANT**: Copy the key immediately - you won't be able to see it again!
2. The key will look like: `sk-proj-abc123xyz789...`
3. It starts with `sk-` followed by a long string

### Step 6: Add Credits (If Needed)
- OpenAI requires credits to use the API
- Go to **"Billing"** → **"Add payment method"**
- Add a payment method and purchase credits
- **Note**: You get $5 free credits when you first sign up!

---

## 📝 What Your API Key Looks Like

```
sk-proj-abc123xyz789def456ghi012jkl345mno678pqr901stu234vwx567yz
```

- Starts with `sk-`
- About 50+ characters long
- Keep it secret!

---

## ✅ After Getting Your API Key

### Add to Backend .env File

1. Open `backend\.env` file
2. Find this line:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```
3. Replace `your_openai_api_key_here` with your actual key:
   ```env
   OPENAI_API_KEY=sk-proj-abc123xyz789...
   ```
4. **Save the file**
5. **Restart backend server**

---

## 💰 Pricing Information

- **Free Credits**: $5 free when you sign up
- **GPT-3.5-turbo**: ~$0.001-0.002 per 1000 tokens (very cheap!)
- **Pay-as-you-go**: Only pay for what you use
- **No monthly fees**: Just pay per API call

**Example Cost:**
- 1000 chat messages ≈ $0.10 - $0.20
- Very affordable for development and testing!

---

## 🔒 Security Tips

1. **Never share your API key** - Keep it secret
2. **Don't commit to Git** - `.env` is already in `.gitignore`
3. **Use different keys** for development and production
4. **Rotate keys** if exposed
5. **Set usage limits** in OpenAI dashboard

---

## 🐛 Troubleshooting

### "Invalid API key" Error
- Check if key starts with `sk-`
- Verify no extra spaces or quotes
- Make sure key is active in OpenAI dashboard

### "Insufficient credits" Error
- Add payment method in OpenAI dashboard
- Purchase credits
- Check billing settings

### "Rate limit exceeded"
- You're making too many requests
- Wait a few minutes
- Or upgrade your plan

---

## 📚 Additional Resources

- **OpenAI Platform**: https://platform.openai.com
- **API Documentation**: https://platform.openai.com/docs
- **Pricing**: https://openai.com/pricing
- **Support**: https://help.openai.com

---

## ✅ Quick Checklist

- [ ] Created OpenAI account
- [ ] Logged into platform.openai.com
- [ ] Created API key
- [ ] Copied the key (starts with `sk-`)
- [ ] Added to `backend\.env` file
- [ ] Saved the file
- [ ] Restarted backend server
- [ ] Tested the application

---

**That's it!** Once you have your API key and add it to `backend\.env`, your app will work! 🎉

