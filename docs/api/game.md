# Game Class API

The main game controller that orchestrates all systems and manages the game loop.

## Constructor

```javascript
new Game()
```

Creates a new Game instance and initializes all subsystems.

### Properties

- **canvas**: HTMLCanvasElement - The game canvas
- **ctx**: CanvasRenderingContext2D - 2D rendering context
- **dot**: Object - The physics simulation object
- **gameState**: Object - Current game state and settings
- **physics**: PhysicsEngine - Physics calculation engine
- **renderer**: Renderer - Visual rendering system
- **ui**: UIControls - User interface manager
- **input**: InputHandler - Keyboard input processor

## Methods

### setupCanvas()
```javascript
setupCanvas(): void
```
Initializes canvas dimensions to match browser window.

### initializeGameObjects()
```javascript
initializeGameObjects(): void
```
Creates the dot object and game state with default values.

**Default Dot Properties:**
- Position: Center of canvas
- Radius: 8 pixels
- Velocity: (0, 0)
- Color: #4CAF50 (green)
- Mass: 1.0

**Default GameState:**
- Friction: enabled
- Gravity: disabled
- Pause: disabled
- Forces: (0, 0)

### initializeSystems()
```javascript
initializeSystems(): void
```
Instantiates all subsystems (PhysicsEngine, Renderer, UIControls, InputHandler).

### updatePhysics()
```javascript
updatePhysics(): void
```
Updates physics simulation for one frame:
1. Calls physics engine with current input
2. Updates force display values
3. Refreshes UI data displays

**Returns:** Updates dot position and velocity in-place

### render()
```javascript
render(): void
```
Renders the current frame to the canvas via the renderer.

### handleUIEvents()
```javascript
handleUIEvents(): void
```
Sets up all UI event listeners:
- Color selector clicks
- Mass slider changes
- Toggle button interactions
- Pause/step functionality

### start()
```javascript
start(): void
```
Initializes UI events and starts the game loop.

### gameLoop()
```javascript
gameLoop(): void
```
Main game loop running at 60 FPS:
1. Updates physics if not paused
2. Renders frame
3. Schedules next frame via requestAnimationFrame

## Usage Example

```javascript
import { Game } from './js/game.js';

// Create and start game
const game = new Game();
game.start();
```

## Event Handling

The Game class acts as the central event coordinator:

- **Input Events**: Delegated to InputHandler
- **UI Events**: Processed by UIControls, effects applied to game state
- **Physics Events**: Calculated by PhysicsEngine
- **Render Events**: Handled by Renderer

## Lifecycle

1. **Construction**: Initialize canvas and game objects
2. **System Setup**: Create subsystem instances
3. **Event Binding**: Connect UI to game logic
4. **Game Loop**: Continuous update/render cycle
5. **Cleanup**: Browser handles cleanup on page unload

## Performance Considerations

- **Frame Rate**: Targets 60 FPS via requestAnimationFrame
- **Physics Updates**: Fixed timestep (1/60 second)
- **Render Calls**: Single canvas clear per frame
- **Memory Management**: Trail length limited to prevent memory growth
