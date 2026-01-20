# API Documentation

This section contains detailed API documentation for all core modules of the Physics Dot Game.

## Module Overview

The application is built using ES6 modules with clear separation of concerns:

- **[Game](game.md)** - Main game controller and orchestrator
- **[PhysicsEngine](physics.md)** - Physics simulation and calculations
- **[Renderer](renderer.md)** - Canvas rendering and visual effects
- **[UIControls](ui-controls.md)** - User interface management
- **[InputHandler](input-handler.md)** - Keyboard input processing

## Data Structures

### Dot Object
```javascript
{
  x: number,        // X position (pixels)
  y: number,        // Y position (pixels)
  radius: number,   // Visual radius (pixels)
  vx: number,       // X velocity (pixels/frame)
  vy: number,       // Y velocity (pixels/frame)
  trail: Array,     // Motion history [{x, y}, ...]
  color: string,    // Hex color code
  mass: number      // Mass coefficient (0.5 - 5.0)
}
```

### GameState Object
```javascript
{
  frictionEnabled: boolean,  // Friction toggle state
  gravityEnabled: boolean,   // Gravity toggle state
  isPaused: boolean,         // Pause state
  forceX: number,           // Current X force
  forceY: number            // Current Y force
}
```

## Event System

The application uses DOM event listeners for user interaction:

- **Keyboard Events**: Arrow key force application
- **UI Events**: Button clicks, slider changes, color selection
- **Window Events**: Resize handling (planned)

## Module Dependencies

```
Game (main controller)
├── PhysicsEngine
├── Renderer
├── UIControls
└── InputHandler
```

Each module is independently testable and follows the single responsibility principle.
