# UIControls Class API

Manages all user interface interactions and state synchronization between UI elements and game logic.

## Constructor

```javascript
new UIControls()
```

Creates a new UI controls manager and initializes all UI event handlers.

## Methods

### setupColorSelector()
```javascript
setupColorSelector(): void
```
Sets up click handlers for color selection options.

#### Implementation
```javascript
document.querySelectorAll('.color-option').forEach(option => {
  option.addEventListener('click', function() {
    // Remove selected class from all options
    document.querySelectorAll('.color-option').forEach(opt => 
      opt.classList.remove('selected')
    );
    // Add selected class to clicked option
    this.classList.add('selected');
    // Return selected color
    return this.dataset.color;
  });
});
```

#### CSS Classes
- **`.color-option`**: Base class for color buttons
- **`.selected`**: Active color selection with white border and glow

### setupMassSlider()
```javascript
setupMassSlider(): void
```
Configures the mass slider for real-time value updates.

#### Implementation
```javascript
const massSlider = document.getElementById('massSlider');
const massValue = document.getElementById('massValue');

massSlider.addEventListener('input', function() {
  const mass = parseFloat(this.value);
  massValue.textContent = mass.toFixed(1);
  return mass;
});
```

#### HTML Elements
- **`#massSlider`**: Range input (0.5 - 5.0, step 0.1)
- **`#massValue`**: Display span for current mass value

### setupToggleButtons()
```javascript
setupToggleButtons(): void
```
Configures all toggle buttons with state management.

#### Toggle Types

##### Friction Toggle
```javascript
frictionToggle.addEventListener('click', function() {
  const enabled = !this.classList.contains('off');
  this.textContent = `Friction: ${enabled ? 'ON' : 'OFF'}`;
  this.classList.toggle('off', !enabled);
  return enabled;
});
```

##### Gravity Toggle
```javascript
gravityToggle.addEventListener('click', function() {
  const enabled = !this.classList.contains('off');
  this.textContent = `Gravity: ${enabled ? 'ON' : 'OFF'}`;
  this.classList.toggle('off', !enabled);
  return enabled;
});
```

##### Pause Toggle
```javascript
pauseToggle.addEventListener('click', function() {
  const paused = !this.classList.contains('off');
  this.textContent = `Pause: ${paused ? 'ON' : 'OFF'}`;
  this.classList.toggle('off', paused);
  return paused;
});
```

##### Step Button
```javascript
stepBtn.addEventListener('click', function() {
  return true; // Signal to step when paused
});
```

#### CSS Classes
- **`.toggle-btn`**: Base button styling
- **`.off`**: Disabled state (red background)

### updatePhysicsDisplay()
```javascript
updatePhysicsDisplay(dot): void
```
Updates the real-time physics data display.

#### Implementation
```javascript
const speed = Math.sqrt(dot.vx * dot.vx + dot.vy * dot.vy);
document.getElementById('physicsDisplay').innerHTML = 
  `Position: (${Math.round(dot.x)}, ${Math.round(dot.y)})<br>` +
  `Velocity: (${dot.vx.toFixed(2)}, ${dot.vy.toFixed(2)})<br>` +
  `Speed: ${speed.toFixed(2)}`;
```

#### Display Elements
- **Position**: Rounded pixel coordinates
- **Velocity**: Formatted to 2 decimal places
- **Speed**: Calculated magnitude of velocity vector

### updateAccelerationDisplay()
```javascript
updateAccelerationDisplay(ax, ay): void
```
Updates the acceleration display in the controls panel.

```javascript
document.getElementById('accelDisplay').textContent = 
  `(${ax.toFixed(2)}, ${ay.toFixed(2)})`;
```

## HTML Structure

### Color Selector
```html
<div class="color-selector">
  <span>Ball Color:</span>
  <div class="color-option selected" data-color="#4CAF50"></div>
  <div class="color-option" data-color="#2196F3"></div>
  <div class="color-option" data-color="#FF9800"></div>
  <div class="color-option" data-color="#E91E63"></div>
  <div class="color-option" data-color="#9C27B0"></div>
</div>
```

### Controls Panel
```html
<div class="controls-panel">
  <div class="slider-container">
    <label>Mass: <span id="massValue">1.0</span></label>
    <input type="range" id="massSlider" min="0.5" max="5" step="0.1" value="1">
  </div>
  
  <div class="physics-value">
    Acceleration: <span id="accelDisplay">(0.00, 0.00)</span>
  </div>
  
  <button class="toggle-btn" id="frictionToggle">Friction: ON</button>
  <button class="toggle-btn" id="gravityToggle">Gravity: OFF</button>
  <button class="toggle-btn" id="pauseToggle">Pause: OFF</button>
  <button class="toggle-btn" id="stepBtn">Step →</button>
</div>
```

### Physics Display
```html
<div class="physics-display" id="physicsDisplay">
  Position: (0, 0)<br>
  Velocity: (0.00, 0.00)<br>
  Speed: 0.00
</div>
```

## Event Flow

1. **User Interaction**: Click, keypress, or slider change
2. **Event Handler**: UIControls processes the interaction
3. **State Update**: Game state modified accordingly
4. **Visual Feedback**: UI elements updated to reflect new state
5. **Physics Sync**: Game logic responds to UI changes

## Data Binding

The UIControls class acts as a data binding layer:

- **Input → State**: User actions update game state
- **State → Display**: Physics data updates UI displays
- **Bidirectional**: Toggle buttons show current state

## CSS Styling

### Toggle Buttons
```css
.toggle-btn {
  background: #4CAF50;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  margin: 5px 0;
}

.toggle-btn.off {
  background: #f44336;
}
```

### Color Options
```css
.color-option {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.color-option.selected {
  border-color: white;
  box-shadow: 0 0 10px rgba(255,255,255,0.5);
}
```

## Extension Points

1. **New Controls**: Add sliders for gravity strength, friction coefficient
2. **Presets**: Quick-select buttons for common configurations
3. **Keyboard Shortcuts**: Visual indicators for key bindings
4. **Tooltips**: Help text for advanced controls
5. **Themes**: UI color scheme switching

## Performance Notes

- **Event Delegation**: Efficient event handling for multiple elements
- **Minimal DOM Updates**: Only update changed display elements
- **CSS Transitions**: Smooth visual feedback without JavaScript overhead
- **State Caching**: Avoid redundant DOM queries
