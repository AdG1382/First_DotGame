# Contributing Guide

This guide provides information on how to contribute to the Physics Dot Game project.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Code Standards](#code-standards)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Bug Reports](#bug-reports)
- [Feature Requests](#feature-requests)
- [Review Process](#review-process)

## Getting Started

### Prerequisites

- Familiarity with JavaScript ES6 modules
- Understanding of HTML5 Canvas API
- Basic physics knowledge (helpful but not required)
- Git and GitHub workflow knowledge

### Setup Development Environment

Follow the [Development Setup Guide](setup.md) to set up your local development environment.

### Explore the Codebase

1. **Read the Documentation**: Start with [README.md](../README.md)
2. **Understand the Architecture**: Review [API documentation](../api/)
3. **Run the Application**: Start the local server and explore features
4. **Study the Code**: Examine the JavaScript modules in `js/`

## Development Workflow

### 1. Create an Issue

Before starting work, create or find an issue:
- **Bug Reports**: Describe the problem and steps to reproduce
- **Feature Requests**: Explain the proposed feature and its benefits
- **Documentation**: Identify areas needing improvement

### 2. Create a Branch

Create a feature branch from the latest `main` branch:

```bash
git checkout main
git pull origin main
git checkout -b feature/your-feature-name
```

### 3. Make Changes

Follow the [Code Standards](#code-standards) and implement your changes:
- Write clean, readable code
- Add comments for complex logic
- Update documentation as needed
- Test your changes thoroughly

### 4. Test Your Changes

Ensure your changes work correctly:
- Test in multiple browsers
- Verify existing functionality isn't broken
- Add tests for new features
- Check performance impact

### 5. Submit Pull Request

Create a pull request with:
- Clear description of changes
- Reference to related issues
- Testing instructions
- Screenshots if applicable

## Code Standards

### JavaScript Style

#### ES6 Modules
```javascript
// Use ES6 import/export
import { PhysicsEngine } from './physics.js';

export class Game {
  // Class implementation
}
```

#### Class Structure
```javascript
export class ClassName {
  constructor() {
    // Initialize properties
    this.property = value;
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

#### Naming Conventions
- **Classes**: PascalCase (`PhysicsEngine`)
- **Methods**: camelCase (`updatePhysics`)
- **Variables**: camelCase (`dotPosition`)
- **Constants**: UPPER_SNAKE_CASE (`GRAVITY_CONSTANT`)
- **Files**: kebab-case (`physics-engine.js`)

#### Code Organization
```javascript
// 1. Import statements
import { Module } from './module.js';

// 2. Class definition
export class ClassName {
  constructor() {
    // 3. Property initialization
    this.property = value;
  }

  // 4. Public methods
  publicMethod() {
    // Implementation
  }

  // 5. Private methods
  _privateMethod() {
    // Implementation
  }
}
```

### Documentation Standards

#### JSDoc Comments
```javascript
/**
 * Updates physics simulation for one timestep
 * @param {Object} dot - Physics object with position and velocity
 * @param {Object} gameState - Current game state and settings
 * @param {Object} keys - Current keyboard input state
 * @returns {Object} Calculated acceleration {ax, ay}
 */
updatePhysics(dot, gameState, keys) {
  // Implementation
}
```

#### Inline Comments
```javascript
// Apply friction if enabled
if (gameState.frictionEnabled) {
  dot.vx *= 0.98;  // 2% velocity reduction per frame
  dot.vy *= 0.98;
}

// Calculate acceleration using Newton's second law: a = F/m
const ax = gameState.forceX / dot.mass;
const ay = gameState.forceY / dot.mass;
```

### CSS Standards

#### Organization
```css
/* 1. Base styles */
body {
  margin: 0;
  background: #111;
}

/* 2. Layout */
.canvas-container {
  position: relative;
}

/* 3. Components */
.button {
  background: #4CAF50;
  color: white;
}

/* 4. Utilities */
.text-center {
  text-align: center;
}
```

#### Naming
- Use kebab-case for class names
- Use semantic naming (`.button-primary` not `.btn-green`)
- Prefix utility classes with `u-` if needed

## Testing

### Testing Strategy

#### Unit Tests
Test individual functions and classes:

```javascript
// tests/physics.test.js
import { PhysicsEngine } from '../js/physics.js';

describe('PhysicsEngine', () => {
  let physics;
  let mockCanvas;

  beforeEach(() => {
    mockCanvas = { width: 800, height: 600 };
    physics = new PhysicsEngine(mockCanvas);
  });

  test('should calculate correct acceleration', () => {
    const dot = { mass: 2.0, vx: 0, vy: 0 };
    const gameState = { forceX: 4, forceY: 0 };
    const keys = { ArrowRight: true };

    const result = physics.updatePhysics(dot, gameState, keys);
    
    expect(result.ax).toBe(2);  // F/m = 4/2 = 2
    expect(result.ay).toBe(0);
  });
});
```

#### Integration Tests
Test component interactions:

```javascript
// tests/game.test.js
import { Game } from '../js/game.js';

describe('Game Integration', () => {
  let game;

  beforeEach(() => {
    // Setup DOM environment
    document.body.innerHTML = `
      <canvas id="game"></canvas>
      <div id="physicsDisplay"></div>
    `;
    
    game = new Game();
  });

  test('should update physics display when dot moves', () => {
    game.dot.x = 100;
    game.dot.y = 200;
    game.dot.vx = 5;
    game.dot.vy = -3;

    game.ui.updatePhysicsDisplay(game.dot);

    const display = document.getElementById('physicsDisplay');
    expect(display.textContent).toContain('Position: (100, 200)');
    expect(display.textContent).toContain('Velocity: (5.00, -3.00)');
  });
});
```

#### Manual Testing
Test user interactions and visual output:
1. **Functionality**: All controls work as expected
2. **Performance**: Maintains 60 FPS under normal use
3. **Browser Compatibility**: Works in target browsers
4. **Responsive Design**: Adapts to different screen sizes

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test physics.test.js

# Run tests with coverage
npm test -- --coverage
```

## Submitting Changes

### Pull Request Process

#### 1. Prepare Your Branch
```bash
# Ensure your branch is up to date
git checkout main
git pull origin main
git checkout your-feature-branch
git rebase main
```

#### 2. Run Tests
```bash
# Run all tests
npm test

# Run linting
npm run lint

# Check formatting
npm run format
```

#### 3. Create Pull Request

Include in your PR description:
- **Problem Statement**: What issue does this solve?
- **Solution Overview**: How did you solve it?
- **Testing**: How did you test this?
- **Breaking Changes**: Does this change existing behavior?
- **Documentation**: Did you update documentation?

#### 4. PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Manual testing completed
- [ ] Browser compatibility verified

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

### Code Review Guidelines

#### For Reviewers
1. **Code Quality**: Is the code clean and readable?
2. **Functionality**: Does it work as intended?
3. **Performance**: Any performance implications?
4. **Testing**: Are tests adequate?
5. **Documentation**: Is documentation updated?

#### For Authors
1. **Respond Promptly**: Address feedback quickly
2. **Explain Decisions**: Justify complex changes
3. **Update Tests**: Add tests for new functionality
4. **Fix Issues**: Address all review comments

## Bug Reports

### Bug Report Template

```markdown
## Bug Description
Clear and concise description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

## Expected Behavior
What you expected to happen

## Actual Behavior
What actually happened

## Screenshots
If applicable, add screenshots

## Environment
- OS: [e.g. Windows 10, macOS 11.0]
- Browser: [e.g. Chrome 91, Firefox 89]
- Screen Resolution: [e.g. 1920x1080]

## Additional Context
Any other context about the problem
```

### Debugging Information

Include when reporting bugs:
- Browser console errors
- Network request issues
- Performance metrics
- Browser version and OS

## Feature Requests

### Feature Request Template

```markdown
## Feature Description
Clear and concise description of the feature

## Problem Statement
What problem does this feature solve?

## Proposed Solution
How should this feature work?

## Alternatives Considered
What other approaches did you consider?

## Additional Context
Any other context about the feature
```

### Prioritization Criteria

Features are prioritized based on:
- **Educational Value**: How much does it improve learning?
- **Technical Feasibility**: Can it be implemented efficiently?
- **User Demand**: How many users would benefit?
- **Maintenance Impact**: Will it complicate maintenance?

## Review Process

### Pull Request Review

1. **Automated Checks**
   - Tests must pass
   - Code must lint correctly
   - No merge conflicts

2. **Code Review**
   - At least one maintainer approval
   - Address all review comments
   - Ensure documentation is updated

3. **Integration Testing**
   - Test in multiple browsers
   - Verify performance impact
   - Check for regressions

### Release Process

1. **Feature Freeze**: No new features during release preparation
2. **Bug Fixing**: Focus on fixing reported issues
3. **Testing**: Comprehensive testing of all features
4. **Documentation**: Update all documentation
5. **Release**: Create release tag and update version

## Community Guidelines

### Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Focus on what's best for the project

### Getting Help

- **GitHub Issues**: For bugs and feature requests
- **Discussions**: For general questions and ideas
- **Documentation**: Check existing docs first

### Recognition

Contributors are recognized in:
- README contributors section
- Release notes
- Commit history

## Development Resources

### Learning Resources

- [JavaScript MDN Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Canvas API Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)
- [Physics for Game Developers](https://www.gamefromscratch.com/game-development-physics/)

### Tools and Extensions

- **VS Code**: Recommended editor with extensions
- **Chrome DevTools**: For debugging and profiling
- **ESLint**: For code quality
- **Prettier**: For code formatting

Thank you for contributing to the Physics Dot Game! 🚀
