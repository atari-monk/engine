# Project Context: Atari Monk Engine

## 1. Project Overview

`atari-monk-engine` is a TypeScript-based 2D game engine built around the HTML Canvas API.

It provides reusable functionality for:

- Game loop management.
- Canvas resizing and coordinate transformations.
- Keyboard input handling.
- Game object creation and rendering.
- Basic geometric primitives.
- Player movement and composite player representations.
- Sprite loading and animation.
- Fullscreen handling.
- Start-screen overlay management.
- Simple visual behaviors such as blinking.

The engine exposes its public API through `src/index.ts`.

**Architectural style:** Modular, function-oriented architecture with lightweight mutable objects and explicit update/render functions.

---

## 2. Architecture Overview

The engine is organized around five main architectural areas.

| Area                  | Responsibility                                                          |
| --------------------- | ----------------------------------------------------------------------- |
| Math                  | Geometric primitives and vector operations.                             |
| Game Objects          | Runtime objects, their state, and object-specific behavior.             |
| Rendering             | Drawing geometric objects onto Canvas.                                  |
| Input and Behavior    | Keyboard input and reusable behaviors.                                  |
| Engine Infrastructure | Game loop, canvas management, transformations, and browser integration. |

### General execution model

The engine separates simulation from rendering.

1. The game loop accumulates elapsed time.
2. Fixed updates execute at approximately 60 updates per second.
3. Game objects update their internal state.
4. Rendering functions draw the current state onto Canvas.
5. The process repeats through `requestAnimationFrame`.

The engine does not enforce a central game-object manager. The consuming application is responsible for coordinating its objects and calling their update and render functions.

---

## 3. Directory Structure

The following structure is reconstructed from the supplied source files. It does not establish whether additional files or directories exist.

```text
src/
├── behavior/
│   └── blink.ts
│
├── game-object/
│   ├── types/
│   │   ├── game-object.ts
│   │   └── styles.ts
│   │
│   ├── circle-object.ts
│   ├── corss.ts
│   ├── player.ts
│   ├── rect-object.ts
│   ├── shape-player.ts
│   └── sprite-animator.ts
│
├── math/
│   ├── circle.ts
│   ├── cross.ts
│   ├── line2d.ts
│   ├── rect.ts
│   └── vector2d.ts
│
├── render/
│   ├── circle.ts
│   ├── cross.ts
│   └── rect.ts
│
├── canvas-resizer.ts
├── fullscreen.ts
├── game-elements.ts
├── game-loop.ts
├── image-loader.ts
├── index.ts
├── keyboard-input.ts
├── press-start.ts
└── transform.ts
```

---

## 4. Main Modules and Responsibilities

### 4.1 Math (`src/math/`)

Provides fundamental geometric data structures.

**vector2d.ts**

- Defines `Vector2D`.
- Provides `vector2D()` factory.

**rect.ts**

- Defines `Rect`.
- Provides `rect()` factory.
- Provides `rectTopLeft()` to calculate the top-left corner from center and size.

**circle.ts**

- Defines `Circle`.
- Provides `circle()` factory.

**line2d.ts**

- Defines `Line2D`.
- Provides `line2D()` factory.

**cross.ts**

- Defines `Cross`, consisting of two lines.
- Provides `cross()` factory.

Math objects are lightweight data structures. They do not contain rendering or update behavior.

### 4.2 Game Objects (`src/game-object/`)

Game objects combine geometric data, styling, enabled state, and object-specific behavior.

#### Base types

`types/game-object.ts`

```ts
export interface GameObject {
  enabled: boolean;
}
```

All defined game-object interfaces extend this base interface.

`types/styles.ts` defines:

- `Filled`: fill color.
- `Stroked`: stroke color and line width.
- `Style`: optional fill and stroke configurations.

#### Geometric objects

**circle-object.ts**

Provides:

- `CircleObject`
- `createCircleObject()`
- `renderCircleObject()`

Wraps a `Circle` with style and enabled state.

**rect-object.ts**

Provides:

- `RectObject`
- `createRectObject()`
- `renderRectObject()`

Wraps a `Rect` with style and enabled state.

**corss.ts**

Provides:

- `CrossObject`
- `createCrossObject()`
- `updatePlayerCrossObject()`
- `renderCrossObject()`

Represents a cross positioned relative to a rectangle.

The update function can position the cross relative to a `PlayerObject`, accounting for horizontal flipping.

Note: The filename is spelled `corss.ts`, not `cross.ts`.

#### Player objects

**player.ts**

Defines the logical player state.

`PlayerObject` contains:

- `position`
- `rotation`
- `flipX`
- `walking`
- `velocity`
- `size`
- `speed`
- `enabled`

`updatePlayerObject()`:

- Reads keyboard input.
- Calculates movement direction.
- Normalizes diagonal movement.
- Updates walking state.
- Calculates rotation and horizontal flipping.
- Updates velocity and position using delta time.

The player object represents logical movement state rather than a specific visual representation.

**shape-player.ts**

Defines a composite player representation assembled from geometric game objects.

Components:

- Head: circle.
- Body: rectangle.
- Left and right feet: rectangles.
- Left and right arms: circles.

`createShapePlayer()` constructs the components.

`updateShapePlayer()` positions the limbs relative to a supplied player position.

`renderShapePlayer()` renders the components while applying rotation around the supplied position.

Component offsets are defined in the private `PLAYER_OFFSETS` constant.

The shape player is a visual composition separate from the logical `PlayerObject`.

#### Sprite animation

**sprite-animator.ts**

Provides sprite animation playback and rendering.

`SpriteAnimator` contains:

- Animation data.
- Current frame.
- Elapsed time.
- Playing state.
- Finished state.
- Enabled state.

Available operations:

- `createSpriteAnimator()`
- `playSpriteAnimation()`
- `pauseSpriteAnimation()`
- `resetSpriteAnimation()`
- `updateSpriteAnimation()`
- `getCurrentSpriteFrame()`
- `renderSpriteAnimation()`

Animation updates use milliseconds internally, converting the supplied delta time from seconds.

Non-looping animations stop on their final frame.

Rendering supports position, size, rotation, and horizontal flipping.

### 4.3 Rendering (`src/render/`)

Contains low-level Canvas drawing functions.

Rendering functions receive geometric data and styles rather than complete game objects.

**rect.ts**

- Draws filled and/or stroked rectangles.
- Calculates top-left coordinates internally from center and size.

**circle.ts**

- Draws filled and/or stroked circles.

**cross.ts**

- Draws two lines using a shared stroke style.
- Contains the `drawLine()` helper.

Rendering is separated from game-object creation and state management.

### 4.4 Input and Behavior

**keyboard-input.ts**

Provides keyboard state management.

Tracks three sets:

- `pressed`
- `justPressed`
- `justReleased`

Provides methods to query key states.

Registers browser keyboard and window blur event listeners.

Provides `dispose()` to remove listeners and clear state.

The consumer must call `update()` to clear transient input states.

**behavior/blink.ts**

Defines a reusable blinking behavior.

`Blink` contains:

- `elapsed`
- `visible`
- `toggleInterval`

`updateBlink()` toggles visibility when the accumulated elapsed time reaches the configured interval.

### 4.5 Engine Infrastructure

**game-loop.ts**

Implements the main timing mechanism.

Important characteristics:

- Uses `requestAnimationFrame`.
- Uses a fixed timestep of `1 / 60` seconds.
- Allows at most five catch-up updates per frame.
- Separates update and render callbacks.
- Supports starting and stopping the loop.

**canvas-resizer.ts**

Uses `ResizeObserver` to monitor canvas dimensions.

Accounts for `window.devicePixelRatio` when setting the canvas backing dimensions.

Returns logical dimensions and pixel ratio through `CanvasDimensions`.

**transform.ts**

Provides `applyCartesianTransform()`.

Configures the Canvas transformation to:

- Place the origin at the canvas center.
- Invert the vertical axis.
- Scale the coordinate system uniformly to fit the specified world dimensions.

This establishes a Cartesian-style world coordinate system.

**fullscreen.ts**

Provides an asynchronous wrapper around the browser Fullscreen API.

Returns a structured success/error result.

**game-elements.ts**

Retrieves the canvas and container DOM elements.

Currently expects:

- Canvas selector: `.game-canvas`
- Container selector: `body`

**press-start.ts**

Provides basic start-overlay management.

`pressStart()` attaches a click handler that removes the overlay and invokes a supplied callback.

`removeOverlay()` removes the overlay directly.

**image-loader.ts**

Provides image loading and sprite animation resource preparation.

Supports:

- Loading individual images.
- Creating sprite frame objects.
- Loading multiple images into a `SpriteAnimation`.

All animation frames are loaded concurrently using `Promise.all()`.

---

## 5. Important Types and Interfaces

| Type               | Location                           | Purpose                            |
| ------------------ | ---------------------------------- | ---------------------------------- |
| `Vector2D`         | `math/vector2d.ts`                 | 2D coordinates.                    |
| `Rect`             | `math/rect.ts`                     | Rectangle geometry.                |
| `Circle`           | `math/circle.ts`                   | Circle geometry.                   |
| `Line2D`           | `math/line2d.ts`                   | Two-dimensional line segment.      |
| `Cross`            | `math/cross.ts`                    | Two lines forming a cross.         |
| `GameObject`       | `game-object/types/game-object.ts` | Shared enabled state.              |
| `Style`            | `game-object/types/styles.ts`      | Fill and stroke configuration.     |
| `RectObject`       | `game-object/rect-object.ts`       | Rectangle game object.             |
| `CircleObject`     | `game-object/circle-object.ts`     | Circle game object.                |
| `CrossObject`      | `game-object/corss.ts`             | Cross game object.                 |
| `PlayerObject`     | `game-object/player.ts`            | Logical player state.              |
| `ShapePlayer`      | `game-object/shape-player.ts`      | Composite geometric player.        |
| `SpriteAnimator`   | `game-object/sprite-animator.ts`   | Sprite animation state.            |
| `SpriteAnimation`  | `image-loader.ts`                  | Animation resource data.           |
| `SpriteFrame`      | `image-loader.ts`                  | Individual sprite frame.           |
| `KeyboardInput`    | `keyboard-input.ts`                | Keyboard input interface.          |
| `GameLoop`         | `game-loop.ts`                     | Main loop state.                   |
| `CanvasDimensions` | `canvas-resizer.ts`                | Canvas dimensions and pixel ratio. |
| `Blink`            | `behavior/blink.ts`                | Blinking behavior state.           |

---

## 6. Relationships Between Components

The principal dependency relationships are:

```text
                  index.ts
                     |
             Public API exports
                     |
       +-------------+-------------+
       |             |             |
    Math         Game Objects   Infrastructure
       |             |
       |       +-----+------+
       |       |            |
       |    Geometry     Player
       |    Objects        |
       |       |        ShapePlayer
       |       |
       +-------+--------+
               |
           Rendering
               |
          Canvas 2D API
```

More specifically:

### Geometry and rendering

- Game objects depend on math primitives.
- Game objects delegate drawing to rendering functions.
- Rendering functions depend on math primitives and style definitions.

### Player and shape player

- `PlayerObject` stores logical movement state.
- `updatePlayerObject()` modifies that state.
- `ShapePlayer` contains individual visual components.
- `updateShapePlayer()` synchronizes component positions with a supplied position.
- `renderShapePlayer()` draws the composite representation.

These two abstractions are separate and are not automatically connected by the engine.

### Sprite animation

- `image-loader.ts` creates `SpriteAnimation` resources.
- `SpriteAnimator` stores playback state.
- `updateSpriteAnimation()` advances the current frame.
- `renderSpriteAnimation()` draws the selected frame.

### Input and game loop

- `KeyboardInput` provides input state.
- The application can query this state during its update callback.
- The game loop supplies delta time to update callbacks.

The application is responsible for coordinating these systems.

---

## 7. Coding Conventions

The supplied source establishes the following conventions.

### Language and typing

- TypeScript.
- Explicit interfaces and type aliases.
- Named exports.
- Explicit return types on most functions.
- Browser API types such as `CanvasRenderingContext2D`, `HTMLCanvasElement`, and `KeyboardEvent`.

### Naming

- Interfaces and types: PascalCase.
- Functions and variables: camelCase.
- Constants: UPPER_SNAKE_CASE.
- Factory functions generally use the `create` prefix.
- Update functions generally use the `update` prefix.
- Rendering functions generally use the `render` prefix.

### Object creation

Objects are generally created through factory functions.

Examples:

- `vector2D()`
- `rect()`
- `circle()`
- `createRectObject()`
- `createCircleObject()`
- `createPlayerObject()`

### State management

The architecture favors mutable objects.

Update functions modify existing object properties rather than returning replacement objects.

### Rendering

Rendering functions receive the Canvas context as their first argument.

Game-object rendering functions check whether the object is enabled before drawing.

### Dependencies

Modules use relative imports.

The public API is centralized through `src/index.ts`.

---

## 8. Important Source Files

The following files are particularly important when understanding or extending the engine.

| File                                   | Why it matters                                     |
| -------------------------------------- | -------------------------------------------------- |
| `src/index.ts`                         | Defines the public package API.                    |
| `src/game-loop.ts`                     | Defines the execution and timing model.            |
| `src/game-object/types/game-object.ts` | Defines the common game-object contract.           |
| `src/game-object/types/styles.ts`      | Defines shared visual styling.                     |
| `src/game-object/player.ts`            | Defines player movement and logical state.         |
| `src/game-object/shape-player.ts`      | Demonstrates composite game objects.               |
| `src/game-object/sprite-animator.ts`   | Defines animation playback behavior.               |
| `src/math/`                            | Defines the engine's geometric foundation.         |
| `src/render/`                          | Defines low-level Canvas rendering.                |
| `src/keyboard-input.ts`                | Defines keyboard input handling.                   |
| `src/transform.ts`                     | Defines world-to-canvas coordinate transformation. |

---

## 9. Architectural Decisions

The following decisions are evident from the supplied implementation.

### 9.1 Separation of geometry and behavior

Math primitives contain geometric data, while game objects provide runtime state and behavior.

### 9.2 Separation of rendering and object management

Rendering is delegated to dedicated functions rather than embedded in geometric primitives.

### 9.3 Composition of game objects

Complex visual objects can be constructed from simpler game objects.

`ShapePlayer` demonstrates this approach.

### 9.4 Fixed-timestep simulation

The game loop uses a fixed update interval instead of passing variable frame durations directly into simulation updates.

### 9.5 Explicit lifecycle functions

Objects expose separate creation, update, and rendering functions.

Sprite animation additionally exposes playback controls.

### 9.6 Browser-native implementation

The engine directly uses browser APIs:

- Canvas 2D.
- `requestAnimationFrame`.
- `ResizeObserver`.
- Fullscreen API.
- Keyboard events.
- HTML image loading.

No external rendering or game-engine framework is visible in the supplied source.

### 9.7 Explicit enabled state

Game objects share an `enabled` property.

Their update and/or rendering functions use this property to determine whether they should operate.

---

## 10. Known Limitations and Uncertainties

The following observations are based strictly on the supplied implementation.

### 10.1 Missing source files

The following modules are imported or referenced but were not supplied:

- `src/keyboard-input.ts` was supplied, so this dependency is covered.
- `src/transform.ts` was supplied.
- No package configuration, build configuration, test files, or application entry point were supplied.

Consequently, the package's build process, runtime integration, and testing strategy cannot be established.

### 10.2 No central object management

There is no supplied central system for registering, updating, or rendering game objects.

The consuming application must coordinate these operations.

### 10.3 ShapePlayer synchronization

`updateShapePlayer()` updates the positions of the feet and arms.

It does not update the head or body.

The head and body are initialized using the original position, so moving the player requires additional synchronization outside this function if those components are expected to follow.

### 10.4 ShapePlayer initialization and offsets

The left-foot initialization subtracts its configured horizontal offset, whereas the update function adds that offset.

This creates an inconsistency between initial and subsequent positioning.

### 10.5 Player movement and orientation

The player movement implementation:

- Uses normalized directional input.
- Updates rotation based on horizontal and vertical direction.
- Updates `flipX` only when horizontal movement is nonzero.

There is no supplied collision detection, physics simulation, or movement constraint system.

### 10.6 Sprite animation timing

`updateSpriteAnimation()` accepts delta time in seconds and converts it to milliseconds.

`frameDuration` is therefore expected to be expressed in milliseconds.

### 10.7 Keyboard transient states

`updateKeyboardState()` clears `justPressed` and `justReleased`.

The application must call `KeyboardInput.update()` at an appropriate point in its update cycle to preserve the intended one-frame input semantics.

### 10.8 Canvas resizing

`observeCanvas()` creates a `ResizeObserver` but does not expose a mechanism to disconnect it.

### 10.9 Canvas rendering state

Rendering functions modify Canvas context properties such as fill style, stroke style, and line width.

Individual rendering functions do not consistently save and restore context state.

Callers should account for this when composing rendering operations.

### 10.10 Cross object naming and dependencies

The file `corss.ts` contains the cross-object implementation.

It also imports `PlayerObject` to support player-relative positioning.

The filename should be verified before making assumptions about its intended public naming.

### 10.11 Blink integration

The blinking behavior is implemented independently.

No supplied game-object rendering function currently accepts or applies a `Blink` instance.

Its integration with rendering is therefore not established.

### 10.12 Coordinate transformation

`applyCartesianTransform()` uses the canvas backing dimensions.

`observeCanvas()` separately exposes logical dimensions and pixel ratio.

The supplied source does not establish exactly how the consuming application coordinates these two systems.

### 10.13 Unverified architectural details

The following require additional project files or human verification:

- Package metadata and dependencies.
- TypeScript compiler configuration.
- Build and publishing workflow.
- Test coverage.
- Application-level initialization.
- Actual update/render orchestration.
- Browser compatibility requirements.
- Intended public API stability.

---

## Final Architectural Summary

`atari-monk-engine` is a modular, function-oriented 2D Canvas engine.

Its foundation consists of:

1. **Math primitives** for representing geometry.
2. **Game objects** for storing runtime state.
3. **Rendering functions** for drawing objects.
4. **Update functions** for modifying object state.
5. **Infrastructure modules** for timing, input, canvas management, and browser integration.

The engine favors small composable modules, mutable state, factory functions, and explicit lifecycle operations.

The consuming application retains responsibility for coordinating the engine's components.

This is the architecture established by the supplied source code. Any additional systems, conventions, or capabilities should be verified against the remaining project files rather than assumed.
