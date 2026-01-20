# InputHandler Class API

Manages keyboard input processing and provides a clean interface for the physics engine to read user input.

## Constructor

```javascript
new InputHandler()
```

Creates a new input handler and sets up keyboard event listeners.

### Properties
- **keys**: Object - Current state of all keyboard keys

## Methods

### setupEventListeners()
```javascript
setupEventListeners(): void
```
Sets up global keyboard event listeners.

#### Key Down Event
```javascript
window.addEventListener("keydown", (e) => {
  this.keys[e.key] = true;
});
```

#### Key Up Event
```javascript
window.addEventListener("keyup", (e) => {
  this.keys[e.key] = false;
});
```

### isKeyPressed()
```javascript
isKeyPressed(key): boolean
```
Checks if a specific key is currently pressed.

#### Parameters
- **key**: string - Key identifier (e.g., "ArrowUp", "Space")

#### Returns
- **boolean**: True if key is pressed, false otherwise

```javascript
return this.keys[key] || false;
```

### getKeys()
```javascript
getKeys(): Object
```
Returns the complete current keyboard state.

#### Returns
- **Object**: All keys and their pressed state

```javascript
return this.keys;
```

## Supported Keys

The input handler tracks all keyboard keys, but the game specifically uses:

| Key | Action | Force Direction |
|-----|--------|-----------------|
| ArrowUp | Apply upward force | Negative Y |
| ArrowDown | Apply downward force | Positive Y |
| ArrowLeft | Apply leftward force | Negative X |
| ArrowRight | Apply rightward force | Positive X |

## Key Identifiers

### Arrow Keys
- `"ArrowUp"` - Up arrow
- `"ArrowDown"` - Down arrow  
- `"ArrowLeft"` - Left arrow
- `"ArrowRight"` - Right arrow

### Common Keys (for future expansion)
- `"Space"` - Space bar
- `"Enter"` - Enter key
- `"Escape"` - Escape key
- `"Shift"` - Shift keys
- `"Control"` - Control keys
- `"Alt"` - Alt keys
- `"Meta"` - Meta/Command keys

### Alphanumeric Keys
- `"a"` through `"z"` - Letter keys
- `"0"` through `"9"` - Number keys
- All keys are stored as lowercase strings

## Usage in Physics Engine

The physics engine uses the input handler like this:

```javascript
// In PhysicsEngine.updatePhysics()
if (keys["ArrowUp"]) gameState.forceY = -this.forceMagnitude;
if (keys["ArrowDown"]) gameState.forceY = this.forceMagnitude;
if (keys["ArrowLeft"]) gameState.forceX = -this.forceMagnitude;
if (keys["ArrowRight"]) gameState.forceX = this.forceMagnitude;
```

## Event Handling Details

### Event Propagation
- **No Prevention**: Events are allowed to propagate normally
- **Global Scope**: Events are captured at the window level
- **No Focus Requirements**: Input works regardless of element focus

### Key State Management
- **Boolean Values**: Each key stores true (pressed) or false (released)
- **Immediate Response**: Key state updates instantly on key events
- **No Auto-repeat**: Relies on browser's natural key repeat behavior

### Memory Management
- **Sparse Object**: Only stores keys that have been pressed
- **Automatic Cleanup**: Keys remain in object until page unload
- **Minimal Overhead**: Simple boolean storage per key

## Performance Considerations

- **Event Frequency**: Keyboard events fire at ~60Hz during key repeat
- **Object Access**: Direct property access is O(1)
- **Memory Usage**: Minimal - one boolean per active key
- **CPU Impact**: Negligible for typical usage patterns

## Extension Points

### Multi-key Support
The current system supports multiple simultaneous keys:

```javascript
// Diagonal movement example
if (keys["ArrowUp"] && keys["ArrowRight"]) {
  // Apply force at 45-degree angle
}
```

### Key Combinations
Future expansion could support modifier keys:

```javascript
// Example: Shift + Arrow for stronger force
if (keys["Shift"] && keys["ArrowUp"]) {
  forceMagnitude *= 2; // Double force
}
```

### Custom Key Bindings
The system is flexible for custom key mappings:

```javascript
const keyBindings = {
  'w': 'ArrowUp',
  's': 'ArrowDown',
  'a': 'ArrowLeft',
  'd': 'ArrowRight'
};

// Usage
if (keys[keyBindings['w']]) {
  // Up movement
}
```

## Integration with Game Loop

The input handler integrates seamlessly with the game loop:

1. **Input Collection**: Keyboard events update key states continuously
2. **Physics Query**: Physics engine queries key states each frame
3. **Force Application**: Forces applied based on current key states
4. **Visual Feedback**: Renderer shows force vectors for active keys

## Debugging

### Key State Inspection
```javascript
// Debug current key states
console.log(inputHandler.getKeys());

// Check specific key
console.log('ArrowUp pressed:', inputHandler.isKeyPressed('ArrowUp'));
```

### Common Issues
- **Focus Loss**: Keys may remain "pressed" if window loses focus during key press
- **Key Repeat**: Browser auto-repeat can cause rapid force application
- **Event Blocking**: Other event handlers might prevent key events

## Future Enhancements

1. **Mouse Input**: Add mouse/touch support for force application
2. **Gesture Recognition**: Complex input patterns for special actions
3. **Configurable Bindings**: User-customizable key mappings
4. **Input Recording**: Record and playback input sequences
5. **Virtual Controls**: On-screen controls for mobile devices
