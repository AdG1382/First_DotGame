# Development Guide

This section contains comprehensive documentation for developers working on the Physics Dot Game project.

## Table of Contents

- [Setup Guide](setup.md) - Getting started with development
- [Code Style](style.md) - Coding standards and conventions
- [Testing](testing.md) - Testing strategies and procedures
- [Contributing](contributing.md) - How to contribute to the project
- [Architecture](architecture.md) - System architecture and design patterns

## Quick Start for Developers

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd First_DotGame
   ```

2. **Start Development Server**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Or using Node.js
   npx serve .
   
   # Or using PHP
   php -S localhost:8000
   ```

3. **Open Browser**
   Navigate to `http://localhost:8000`

4. **Start Development**
   - Edit files in the `js/` directory
   - Refresh browser to see changes
   - Check browser console for errors

## Development Workflow

### File Structure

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
│   ├── api/               # API documentation
│   ├── development/       # Development guides
│   ├── physics/           # Physics implementation
│   └── expansion/         # Future plans
└── tests/                  # Test files (planned)
```

### Module Dependencies

```
Game (main controller)
├── PhysicsEngine
├── Renderer
├── UIControls
└── InputHandler
```

### Development Tools

**Recommended Tools:**
- **Editor**: VS Code with JavaScript extensions
- **Browser**: Chrome DevTools for debugging
- **Linting**: ESLint for code quality
- **Formatting**: Prettier for consistent style
- **Testing**: Jest for unit tests (planned)

**Browser DevTools:**
- **Console**: View errors and log messages
- **Network**: Monitor file loading
- **Performance**: Profile frame rate and memory
- **Elements**: Inspect DOM and CSS

## Code Organization

### ES6 Modules

The project uses ES6 modules for clean separation of concerns:

```javascript
// Import statements at top of file
import { PhysicsEngine } from './physics.js';
import { Renderer } from './renderer.js';

// Export classes and functions
export class Game {
  // Class implementation
}
```

### Class Structure

Each module follows a consistent class structure:

```javascript
export class ClassName {
  constructor() {
    // Initialization
  }

  // Public methods
  publicMethod() {
    // Implementation
  }

  // Private methods (prefixed with underscore)
  _privateMethod() {
    // Implementation
  }
}
```

### Event Handling

Events are handled consistently across modules:

```javascript
// Setup in constructor
constructor() {
  this.setupEventListeners();
}

setupEventListeners() {
  element.addEventListener('click', this.handleEvent.bind(this));
}

handleEvent(event) {
  // Event processing
}
```

## Debugging

### Common Issues

1. **Module Loading Errors**
   - Check browser console for 404 errors
   - Verify file paths in import statements
   - Ensure server supports ES6 modules

2. **Physics Calculation Errors**
   - Verify force calculations
   - Check mass values (avoid division by zero)
   - Monitor velocity and position values

3. **Rendering Issues**
   - Check canvas context initialization
   - Verify drawing coordinates
   - Monitor frame rate performance

### Debugging Tools

**Console Logging:**
```javascript
console.log('Physics update:', { ax, ay, vx, vy });
console.error('Error in collision detection:', error);
```

**Performance Monitoring:**
```javascript
// Frame rate monitoring
let lastTime = 0;
function gameLoop(currentTime) {
  const deltaTime = currentTime - lastTime;
  console.log('Frame time:', deltaTime);
  lastTime = currentTime;
}
```

**Physics Debugging:**
```javascript
// Vector visualization
drawDebugVector(x, y, vx, vy, color) {
  this.ctx.strokeStyle = color;
  this.ctx.beginPath();
  this.ctx.moveTo(x, y);
  this.ctx.lineTo(x + vx, y + vy);
  this.ctx.stroke();
}
```

## Performance Optimization

### Canvas Rendering

**Optimization Techniques:**
- Clear canvas once per frame
- Group similar drawing operations
- Use requestAnimationFrame for smooth animation
- Minimize state changes (fillStyle, strokeStyle)

**Example:**
```javascript
render() {
  // Single clear operation
  this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  
  // Group similar operations
  this.ctx.strokeStyle = 'white';
  this.ctx.lineWidth = 1;
  this.drawGrid();
  this.drawBorder();
}
```

### Physics Calculations

**Optimization Strategies:**
- Use fixed timestep for stability
- Cache expensive calculations
- Avoid unnecessary object creation
- Use spatial partitioning for multiple objects

**Example:**
```javascript
// Cache frequently used values
const gravity = this.gravity;
const friction = 0.98;

// Avoid object creation in hot paths
let ax = 0, ay = 0;
```

### Memory Management

**Best Practices:**
- Limit trail length to prevent memory growth
- Reuse objects where possible
- Clear event listeners on cleanup
- Monitor memory usage in DevTools

## Browser Compatibility

### Supported Browsers

- **Chrome**: Full support (recommended for development)
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Mobile**: Limited support (touch controls planned)

### Feature Detection

```javascript
// Check for ES6 module support
if (typeof import === 'undefined') {
  console.error('ES6 modules not supported');
}

// Check for Canvas support
if (!document.createElement('canvas').getContext) {
  console.error('Canvas not supported');
}
```

### Polyfills

The project uses modern JavaScript features that may require polyfills for older browsers:

- **ES6 Modules**: No polyfill available (requires modern browser)
- **Canvas 2D**: Widely supported
- **Arrow Functions**: May need transpilation for older browsers

## Build Process

### Development Mode

For development, files are served directly without build processing:

```bash
# Simple HTTP server
python -m http.server 8000
```

### Production Build (Planned)

Future versions may include a build process:

```json
{
  "scripts": {
    "build": "webpack --mode production",
    "dev": "webpack serve --mode development",
    "test": "jest"
  }
}
```

### File Optimization

**Current Approach:**
- No minification (development friendly)
- Separate module files (easy debugging)
- Direct browser loading (fast iteration)

**Future Optimizations:**
- Bundle and minify for production
- Code splitting for large features
- Asset optimization (images, fonts)

## Version Control

### Git Workflow

**Branch Strategy:**
- `main`: Stable production code
- `develop`: Integration branch for new features
- `feature/*`: Individual feature branches
- `hotfix/*`: Emergency fixes

**Commit Messages:**
```
feat: Add multi-object collision detection
fix: Resolve physics calculation error
docs: Update API documentation
style: Format code with Prettier
refactor: Extract common utilities
test: Add physics engine unit tests
```

### Release Process

**Versioning:** Semantic versioning (MAJOR.MINOR.PATCH)

**Release Checklist:**
- Update version numbers
- Update changelog
- Tag release in Git
- Update documentation
- Test in multiple browsers

## Contributing Guidelines

See [Contributing](contributing.md) for detailed information on:

- Code review process
- Issue reporting
- Feature requests
- Coding standards
- Testing requirements

## Resources

### Documentation
- [MDN Web Docs](https://developer.mozilla.org/) - JavaScript and Canvas API
- [Canvas API Reference](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [ES6 Module Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

### Tools
- [VS Code](https://code.visualstudio.com/) - Recommended editor
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools) - Debugging
- [ESLint](https://eslint.org/) - Code linting
- [Prettier](https://prettier.io/) - Code formatting

### Learning Resources
- [Physics for Game Developers](https://www.gamefromscratch.com/game-development-physics/)
- [Canvas Animation Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Basic_animations)
- [JavaScript Design Patterns](https://addyosmani.com/resources/essentialjsdesignpatterns/book/)
