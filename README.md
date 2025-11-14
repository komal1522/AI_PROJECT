# Intelligent Chat Interface for Automated Candidate Profiling and Form Generation

A comprehensive, AI-powered web application for automated candidate profiling and dynamic form generation with an intuitive conversational interface. Built with modern React, featuring professional UI/UX components, accessibility compliance, and seamless user experience.

## 🎯 Project Overview

This platform empowers HR professionals to seamlessly gather and process candidate information through:
- **Conversational AI Interface** - Natural language interaction for candidate processing
- **LinkedIn Integration** - Automated retrieval of publicly available candidate information
- **Resume Parsing** - Intelligent extraction of skills, experience, and qualifications
- **Auto-Fill Forms** - Automatic population of standardized HR forms with extracted data
- **Candidate Dashboard** - Comprehensive management with search, filter, and sort capabilities

## ✨ Features

### Core Functionality
- 🤖 **Intelligent Chat Interface** - Sidebar + real-time conversational message area
- 👤 **Automated Candidate Profiling** - Extract and organize candidate information
- 📝 **Dynamic Form Generation** - Create and customize HR forms with auto-fill indicators
- 📊 **Candidate Dashboard** - List view with advanced search, sorting, and filtering
- 📄 **Resume Upload** - Drag-and-drop file support with parsing capabilities
- 🔍 **LinkedIn Profile Search** - Simulated LinkedIn profile retrieval
- 🎨 **Modern UI/UX** - Beautiful, responsive design with smooth animations

### UI/UX Features
- ✅ **Design Tokens System** - Centralized colors, typography, spacing, shadows
- ✅ **Reusable Components** - Button, Input, Card, Modal, MessageBubble, SkillTag, Loading
- ✅ **Accessibility Compliant** - ARIA labels, keyboard navigation, contrast ratios
- ✅ **Responsive Design** - Optimized for mobile, tablet, and desktop
- ✅ **Smooth Animations** - Professional transitions and interactions
- ✅ **Auto-fill Indicators** - Visual feedback for automatically populated fields

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router DOM 6** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Architecture
- **Context API** - Global state management for candidates
- **Component-based** - Modular, reusable components
- **Design System** - Centralized design tokens

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── SkillTag.jsx
│   │   └── Loading.jsx
│   ├── Navigation.jsx          # Main navigation component
│   ├── ResumeUploadModal.jsx   # Resume upload with drag-drop
│   ├── CandidateProfile.jsx    # Candidate profile display
│   ├── FormGenerator.jsx       # Dynamic form builder
│   └── ChatInterface.jsx       # Legacy chat component
├── pages/
│   ├── LandingPage.jsx         # Landing page with hero section
│   ├── ChatPage.jsx            # Main chat interface with sidebar
│   ├── DashboardPage.jsx       # Candidate dashboard
│   └── CandidateFormPage.jsx   # Form with auto-fill indicators
├── context/
│   └── CandidateContext.jsx    # Global state management
├── theme/
│   └── designTokens.js         # Design system tokens
├── App.jsx                     # Main app with routing
├── main.jsx                    # React entry point
└── index.css                   # Global styles
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AI_Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

```bash
npm run preview
```

## 💻 Terminal/Bash Commands

### Quick Start Commands

```bash
# Navigate to project directory
cd AI_Project

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

After running `npm run dev`, you'll see output like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open `http://localhost:5173` in your browser.

### All Available Commands

| Command | Purpose | When to Use |
|--------|---------|-------------|
| `npm install` | Install all dependencies | First time setup or after pulling updates |
| `npm run dev` | Start development server | Daily development work |
| `npm run build` | Build for production | Before deploying to production |
| `npm run preview` | Preview production build | Test production build locally |

### Complete Setup (First Time)

```bash
# 1. Navigate to project directory
cd AI_Project

# 2. Install all dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser to http://localhost:5173
```

### Development Workflow

```bash
# Start development (run this every time you work on the project)
npm run dev

# The server will automatically reload when you make changes
# Press Ctrl+C to stop the server
```

### Production Build

```bash
# Build optimized production files
npm run build

# Preview the production build
npm run preview
```

### Troubleshooting

If you encounter errors, try these solutions:

1. **Check Node.js version**
   ```bash
   node --version
   ```
   Should be v16 or higher. If not, update Node.js from [nodejs.org](https://nodejs.org/)

2. **Clear cache and reinstall dependencies**
   ```bash
   # Remove node_modules and lock file
   rm -rf node_modules package-lock.json
   
   # Reinstall dependencies
   npm install
   ```

3. **Port already in use**
   ```bash
   # If port 5173 is busy, Vite will automatically use next available port
   # Or specify a different port:
   npm run dev -- --port 3000
   ```

4. **Windows PowerShell/CMD**
   ```bash
   # All commands work the same in PowerShell, CMD, Git Bash, or Terminal
   npm install
   npm run dev
   ```

5. **Permission errors (Linux/Mac)**
   ```bash
   # If you get permission errors, use sudo (not recommended) or fix npm permissions
   # Better solution: Fix npm permissions
   mkdir ~/.npm-global
   npm config set prefix '~/.npm-global'
   export PATH=~/.npm-global/bin:$PATH
   ```

## 📖 Usage Guide

### Landing Page
- Hero section with feature highlights
- Benefits showcase
- Call-to-action buttons

### Chat Interface
1. **Start a conversation** - Type messages to interact with AI assistant
2. **Quick Actions** - Use sidebar buttons for:
   - LinkedIn profile search
   - Resume upload
   - Form generation
3. **Resume Upload** - Click "Upload Resume" to parse candidate resumes
4. **View Results** - See extracted candidate information in sidebar

**Example Commands:**
- "Search LinkedIn for John Doe"
- "Upload resume"
- "Generate a form"

### Candidate Dashboard
- **Search** - Search by name, email, location, or skills
- **Filter** - Filter by status (Active, Pending, Archived) or skills
- **Sort** - Sort by name, match score, or date added
- **View** - Click eye icon to view candidate form
- **Delete** - Remove candidates from the list

### Candidate Form
- **Auto-filled Fields** - Fields marked with "Auto-filled" badge are automatically populated
- **Edit Fields** - All fields are editable; edited fields show "Edited" indicator
- **Save Form** - Save changes to candidate data
- **Skills Management** - Add/remove skills dynamically

## 🎨 Design System

### Colors
- **Primary**: Blue (#3b82f6)
- **Secondary**: Purple (#a855f7)
- **Success**: Green (#22c55e)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)

### Typography
- **Font Family**: Inter (system fallback)
- **Sizes**: xs (12px) to 5xl (48px)
- **Weights**: Normal (400), Medium (500), Semibold (600), Bold (700)

### Spacing
- Consistent spacing scale: xs (4px) to 4xl (96px)

### Components
All UI components follow consistent design patterns with:
- Hover states
- Focus states
- Loading states
- Error states
- Accessibility attributes

## ♿ Accessibility Features

- **ARIA Labels** - All interactive elements have proper labels
- **Keyboard Navigation** - Full keyboard support throughout
- **Focus Management** - Clear focus indicators
- **Screen Reader Support** - Semantic HTML and ARIA attributes
- **Color Contrast** - WCAG AA compliant contrast ratios

## 🔧 Key Components Explained

### Button Component
- Multiple variants: primary, secondary, outline, ghost, danger, success
- Loading state support
- Full width option
- Accessibility compliant

### Input Component
- Label and helper text support
- Error state handling
- Required field indicators
- ARIA attributes

### Modal Component
- Keyboard support (ESC to close)
- Backdrop click to close
- Focus trap
- Multiple sizes

### MessageBubble Component
- User and assistant message styles
- Typing indicator
- Timestamp display
- Smooth animations

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔮 Future Enhancements

- [ ] Real LinkedIn API integration
- [ ] Advanced resume parsing with ML
- [ ] Export functionality (PDF, CSV)
- [ ] User authentication
- [ ] Database integration
- [ ] Real-time collaboration
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Advanced form validation

## 📝 API Integration Notes

Currently, the application uses simulated responses for:
- LinkedIn profile retrieval
- Resume parsing
- AI chat responses

To integrate with real APIs:
1. Update `ChatPage.jsx` - Replace `generateAIResponse` with API calls
2. Update `ResumeUploadModal.jsx` - Connect to resume parsing API
3. Add API configuration in environment variables

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License

## 👨‍💻 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Style

- Use functional components with hooks
- Follow React best practices
- Maintain component modularity
- Use Tailwind CSS for styling
- Follow accessibility guidelines

## 📞 Support

For issues, questions, or contributions, please open an issue on the repository.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
