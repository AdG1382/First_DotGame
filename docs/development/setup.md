# Development Setup Guide

This guide will help you set up a complete development environment for working on the Physics Dot Game.

## Prerequisites

### Required Software

- **Modern Web Browser** (Chrome, Firefox, Safari, or Edge)
- **Code Editor** (VS Code recommended)
- **Local HTTP Server** (Python, Node.js, or PHP)
- **Git** (for version control)

### Optional Tools

- **Node.js** (for build tools and testing)
- **Python 3** (for simple HTTP server)
- **Live Server** (VS Code extension for auto-reload)

## Quick Start

### 1. Clone or Download the Project

**Using Git:**
```bash
git clone <repository-url>
cd First_DotGame
```

**Direct Download:**
1. Download the project files
2. Extract to a folder named `First_DotGame`
3. Navigate to the project directory

### 2. Start a Local Server

The project requires an HTTP server due to ES6 module imports.

#### Option 1: Python (Recommended)
```bash
# Python 3
python -m http.server 8000

# Python 2 (if available)
python -m SimpleHTTPServer 8000
```

#### Option 2: Node.js
```bash
# Install serve globally (once)
npm install -g serve

# Start server
serve -p 8000
```

#### Option 3: PHP
```bash
php -S localhost:8000
```

#### Option 4: VS Code Live Server
1. Install the "Live Server" extension
2. Right-click `index.html` and select "Open with Live Server"

### 3. Open the Application

Navigate to one of these URLs in your browser:
- `http://localhost:8000`
- `http://127.0.0.1:8000`

### 4. Verify Setup

You should see:
- Black canvas with grid
- Green dot in the center
- Control panels on the left
- Physics data display on the right
- Arrow keys should move the dot

## Detailed Setup

### VS Code Configuration

#### Recommended Extensions

Install these VS Code extensions for the best development experience:

```json
{
  "recommendations": [
    "ms-vscode.vscode-json",
    "ritwickdey.liveserver",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-chrome-debug",
    "formulahendry.auto-rename-tag",
    "bradlc.vscode-tailwindcss"
  ]
}
```

#### Workspace Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "liveServer.settings.port": 8000,
  "liveServer.settings.root": "/",
  "files.associations": {
    "*.js": "javascript"
  }
}
```

#### Debug Configuration

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch Chrome against localhost",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:8000",
      "webRoot": "${workspaceFolder}"
    }
  ]
}
```

### Project Structure

```
First_DotGame/
├── index.html              # Main HTML file
├── styles.css              # CSS styling
├── js/                     # JavaScript modules
│   ├── game.js            # Main game controller
│   ├── physics.js         # Physics engine
│   ├── renderer.js        # Canvas rendering
│   ├── ui-controls.js     # UI management
│   └── input-handler.js   # Input handling
├── docs/                   # Documentation
├── .vscode/               # VS Code settings (optional)
└── tests/                 # Test files (planned)
```

### Development Workflow

#### 1. Make Changes
Edit any JavaScript file in the `js/` directory.

#### 2. Test Changes
- Refresh the browser (Ctrl+R or Cmd+R)
- Use browser DevTools for debugging
- Check the console for errors

#### 3. Debug Tips
- Open DevTools (F12)
- Use the Console tab for error messages
- Use the Network tab to check file loading
- Use the Performance tab to monitor frame rate

## Browser Development Tools

### Chrome DevTools

#### Console
```javascript
// Access game objects
console.log(game);
console.log(game.dot);
console.log(game.physics);

// Test physics calculations
game.dot.vx = 5;
game.updatePhysics();
```

#### Performance
- Open Performance tab
- Start recording
- Interact with the game
- Stop recording and analyze

#### Elements
- Inspect DOM structure
- Modify CSS in real-time
- Check element properties

### Firefox Developer Tools

Similar functionality to Chrome DevTools:
- Console for debugging
- Performance analysis
- Network monitoring
- Inspector for DOM/CSS

## Code Quality Tools

### ESLint Setup

Install and configure ESLint:

```bash
# Install ESLint
npm init -y
npm install eslint --save-dev

# Initialize ESLint configuration
npx eslint --init
```

Create `.eslintrc.js`:

```javascript
module.exports = {
  env: {
    browser: true,
    es6: true,
  },
  extends: ['eslint:recommended'],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
  },
  rules: {
    'no-console': 'warn',
    'no-unused-vars': 'error',
    'prefer-const': 'error',
  },
};
```

### Prettier Setup

Install and configure Prettier:

```bash
npm install prettier --save-dev
```

Create `.prettierrc`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}
```

## Testing Setup (Planned)

### Unit Testing with Jest

Future versions will include unit testing:

```bash
# Install Jest
npm install --save-dev jest

# Run tests
npm test
```

### Test Structure

```
tests/
├── physics.test.js       # Physics engine tests
├── renderer.test.js      # Rendering tests
├── ui-controls.test.js   # UI tests
└── input-handler.test.js # Input tests
```

## Build Process (Future)

### Webpack Configuration

Future versions may use Webpack for bundling:

```bash
# Install Webpack
npm install webpack webpack-cli --save-dev
npm install webpack-dev-server --save-dev
```

### Package.json Scripts

```json
{
  "scripts": {
    "start": "webpack serve --mode development",
    "build": "webpack --mode production",
    "test": "jest",
    "lint": "eslint js/",
    "format": "prettier --write js/"
  }
}
```

## Common Issues and Solutions

### Module Loading Errors

**Problem:** "Failed to load module script" error

**Solutions:**
1. Ensure you're using an HTTP server (not file:// protocol)
2. Check file paths in import statements
3. Verify browser supports ES6 modules

**Debug Steps:**
```javascript
// Check in browser console
console.log('Modules supported:', typeof import !== 'undefined');
```

### CORS Issues

**Problem:** Cross-origin resource sharing errors

**Solutions:**
1. Use a local server (not file:// protocol)
2. Check server configuration
3. Ensure all files are served from same origin

### Performance Issues

**Problem:** Low frame rate or lag

**Solutions:**
1. Check browser DevTools Performance tab
2. Monitor memory usage
3. Optimize rendering calls
4. Reduce physics calculation complexity

### Canvas Not Rendering

**Problem:** Black screen or no graphics

**Debug Steps:**
```javascript
// Check canvas context
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
console.log('Canvas:', canvas);
console.log('Context:', ctx);

// Check canvas dimensions
console.log('Canvas size:', canvas.width, canvas.height);
```

## Development Best Practices

### Code Organization

1. **One Class Per File**: Each module exports one main class
2. **Clear Imports**: Import only what you need
3. **Consistent Naming**: Use descriptive variable and function names
4. **Comments**: Document complex logic and physics calculations

### Debugging Workflow

1. **Reproduce Issue**: Identify steps to reproduce the problem
2. **Check Console**: Look for error messages
3. **Use Breakpoints**: Set breakpoints in DevTools
4. **Log Values**: Add console.log statements for debugging
5. **Test Isolation**: Test individual components separately

### Performance Monitoring

Regularly monitor:
- Frame rate (target: 60 FPS)
- Memory usage
- Network requests
- JavaScript execution time

## Getting Help

### Resources

- **MDN Web Docs**: https://developer.mozilla.org/
- **Canvas API Guide**: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- **JavaScript Reference**: https://developer.mozilla.org/en-US/docs/Web/JavaScript

### Community

- **Stack Overflow**: Tag questions with `javascript` and `canvas`
- **GitHub Issues**: Report bugs and request features
- **Discord/Slack**: Join developer communities (if available)

### Troubleshooting Checklist

- [ ] Browser console shows no errors
- [ ] All files load correctly (check Network tab)
- [ ] Canvas renders with correct dimensions
- [ ] Keyboard input works
- [ ] Physics calculations produce expected results
- [ ] UI controls respond to interaction

## Next Steps

After setting up your development environment:

1. **Explore the Code**: Read through the JavaScript modules
2. **Make Small Changes**: Try modifying colors or physics values
3. **Add Features**: Implement a new control or visual effect
4. **Write Tests**: Create unit tests for physics calculations
5. **Contribute**: Submit pull requests with improvements

Happy coding! 🚀
