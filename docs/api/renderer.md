# Renderer Class API

Handles all visual rendering to the HTML5 Canvas using the Canvas 2D API.

## Constructor

```javascript
new Renderer(canvas, ctx)
```

Creates a new renderer instance.

### Parameters
- **canvas**: HTMLCanvasElement - The rendering surface
- **ctx**: CanvasRenderingContext2D - 2D rendering context

### Properties
- **canvas**: HTMLCanvasElement - Reference canvas
- **ctx**: CanvasRenderingContext2D - 2D rendering context
- **colorSchemes**: Object - Predefined color palettes for visual consistency

## Color Schemes

The renderer includes 5 coordinated color schemes:

```javascript
colorSchemes = {
  '#4CAF50': {  // Green
    arrow: '#FF5722',    // Orange-red
    trail: 'rgba(76, 175, 80, 0.3)',
    border: '#81C784'    // Light green
  },
  '#2196F3': {  // Blue
    arrow: '#FFC107',    // Amber
    trail: 'rgba(33, 150, 243, 0.3)',
    border: '#64B5F6'    // Light blue
  },
  '#FF9800': {  // Orange
    arrow: '#4CAF50',    // Green
    trail: 'rgba(255, 152, 0, 0.3)',
    border: '#FFB74D'    // Light orange
  },
  '#E91E63': {  // Pink
    arrow: '#00BCD4',    // Cyan
    trail: 'rgba(233, 30, 99, 0.3)',
    border: '#F06292'    // Light pink
  },
  '#9C27B0': {  // Purple
    arrow: '#FFEB3B',    // Yellow
    trail: 'rgba(156, 39, 176, 0.3)',
    border: '#BA68C8'    // Light purple
  }
}
```

## Methods

### draw()
```javascript
draw(dot, gameState): void
```
Main rendering method that draws the complete frame.

### Parameters
- **dot**: Object - Physics object to render
- **gameState**: Object - Current game state for conditional rendering

### Rendering Pipeline

1. **Clear Canvas**
   ```javascript
   this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
   ```

2. **Draw Environment**
   ```javascript
   this.drawBorder();
   if (gameState.gravityEnabled) {
     this.drawFloor();
   }
   this.drawGrid();
   ```

3. **Draw Physics Visualization**
   ```javascript
   this.drawTrail(dot);
   this.drawForceVector(gameState);
   this.drawVelocityVector(dot);
   ```

4. **Draw Main Object**
   ```javascript
   this.drawDot(dot);
   ```

### Environment Drawing

#### drawBorder()
```javascript
drawBorder(): void
```
Draws a white border around the canvas edge.

```javascript
this.ctx.strokeStyle = 'rgba(255, 255, 255, 1)';
this.ctx.lineWidth = 1;
this.ctx.strokeRect(0, 0, this.canvas.width, this.canvas.height);
```

#### drawFloor()
```javascript
drawFloor(): void
```
Draws a floor line when gravity is enabled.

```javascript
const floorY = this.canvas.height - 50;
this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
this.ctx.lineWidth = 2;
this.ctx.beginPath();
this.ctx.moveTo(0, floorY);
this.ctx.lineTo(this.canvas.width, floorY);
this.ctx.stroke();
```

#### drawGrid()
```javascript
drawGrid(): void
```
Draws a 50px grid for spatial reference.

```javascript
this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
this.ctx.lineWidth = 1;

// Vertical lines
for (let x = 0; x <= this.canvas.width; x += 50) {
  this.ctx.beginPath();
  this.ctx.moveTo(x, 0);
  this.ctx.lineTo(x, this.canvas.height);
  this.ctx.stroke();
}

// Horizontal lines
for (let y = 0; y <= this.canvas.height; y += 50) {
  this.ctx.beginPath();
  this.ctx.moveTo(0, y);
  this.ctx.lineTo(this.canvas.width, y);
  this.ctx.stroke();
}
```

### Physics Visualization

#### drawTrail()
```javascript
drawTrail(dot): void
```
Draws the motion trail as a connected line.

```javascript
if (dot.trail.length > 1) {
  const scheme = this.colorSchemes[dot.color];
  this.ctx.strokeStyle = scheme.trail;
  this.ctx.lineWidth = 2;
  this.ctx.beginPath();
  this.ctx.moveTo(dot.trail[0].x, dot.trail[0].y);
  
  for (let i = 1; i < dot.trail.length; i++) {
    this.ctx.lineTo(dot.trail[i].x, dot.trail[i].y);
  }
  this.ctx.stroke();
}
```

#### drawForceVector()
```javascript
drawForceVector(gameState): void
```
Draws red force vector when force is applied.

```javascript
const forceScale = 100;
if (Math.abs(gameState.forceX) > 0.01 || Math.abs(gameState.forceY) > 0.01) {
  // Main vector line
  this.ctx.strokeStyle = '#FF0000';
  this.ctx.lineWidth = 3;
  this.ctx.beginPath();
  this.ctx.moveTo(dot.x, dot.y);
  this.ctx.lineTo(
    dot.x + gameState.forceX * forceScale, 
    dot.y + gameState.forceY * forceScale
  );
  this.ctx.stroke();
  
  // Arrow head
  const angle = Math.atan2(gameState.forceY, gameState.forceX);
  const arrowLength = 10;
  // ... arrow head drawing code
}
```

#### drawVelocityVector()
```javascript
drawVelocityVector(dot): void
```
Draws colored velocity vector when object is moving.

```javascript
const vectorScale = 20;
if (Math.abs(dot.vx) > 0.1 || Math.abs(dot.vy) > 0.1) {
  const scheme = this.colorSchemes[dot.color];
  this.ctx.strokeStyle = scheme.arrow;
  this.ctx.lineWidth = 2;
  this.ctx.beginPath();
  this.ctx.moveTo(dot.x, dot.y);
  this.ctx.lineTo(
    dot.x + dot.vx * vectorScale, 
    dot.y + dot.vy * vectorScale
  );
  this.ctx.stroke();
  
  // Arrow head
  const angle = Math.atan2(dot.vy, dot.vx);
  const arrowLength = 8;
  // ... arrow head drawing code
}
```

### Object Rendering

#### drawDot()
```javascript
drawDot(dot): void
```
Draws the main physics object as a filled circle with border.

```javascript
const scheme = this.colorSchemes[dot.color];
this.ctx.beginPath();
this.ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
this.ctx.fillStyle = dot.color;
this.ctx.fill();
this.ctx.strokeStyle = scheme.border;
this.ctx.lineWidth = 2;
this.ctx.stroke();
```

## Rendering Constants

| Constant | Value | Description |
|----------|-------|-------------|
| `gridSpacing` | 50px | Grid cell size |
| `forceScale` | 100 | Force vector scaling factor |
| `velocityScale` | 20 | Velocity vector scaling factor |
| `arrowLength` | 10px | Force arrow head size |
| `velocityArrowLength` | 8px | Velocity arrow head size |
| `floorOffset` | 50px | Distance from bottom for floor |

## Visual Design Principles

1. **Color Coordination**: Each dot color has complementary vector colors
2. **Hierarchy**: Force vectors (red) > Velocity vectors > Trails > Grid
3. **Transparency**: Trails use alpha blending for motion blur effect
4. **Contrast**: High contrast against black background for visibility

## Performance Considerations

- **Single Clear**: Canvas cleared once per frame
- **Minimal State Changes**: Group similar drawing operations
- **Efficient Paths**: Reuse path objects where possible
- **Conditional Rendering**: Only draw vectors when significant

## Extension Points

1. **New Visual Effects**: Add particle systems, glow effects
2. **3D Rendering**: Upgrade to WebGL for 3D visualization
3. **Animation**: Smooth transitions and interpolated motion
4. **Themes**: Support for different visual themes and color schemes
