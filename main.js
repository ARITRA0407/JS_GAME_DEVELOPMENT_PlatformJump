// This initializes the Kaboom.js library with a specific canvas size.
kaboom({
    width: 1280, // Sets the width of the game canvas to 1280 pixels.
    height: 720 // Sets the height of the game canvas to 720 pixels.
})

// This loads a single image file as a sprite atlas, which contains multiple sprites.
loadSpriteAtlas('assets/tileset.png', { // The first argument is the path to the spritesheet image file.
    'platform-left': { x: 82, y: 64, width: 16, height: 8 }, // Defines a sprite named 'platform-left' from the spritesheet.
    'platform-middle': { x: 112, y: 64, width: 16, height: 8 }, // Defines 'platform-middle' from its coordinates and dimensions.
    'platform-right': { x: 142, y: 64, width: 16, height: 8 }, // Defines 'platform-right' from its coordinates and dimensions.
    'smaller-tree': { x: 0, y: 80, width: 60, height: 65 }, // Defines 'smaller-tree' from its coordinates and dimensions.
    'bigger-tree': { x: 170, y: 10, width: 115, height: 200 }, // Defines 'bigger-tree' from its coordinates and dimensions.
    'ground': { x: 80, y: 144, width: 16, height: 16 }, // Defines 'ground' from its coordinates and dimensions.
    'ground-deep': { x: 0, y: 144, width: 16, height: 16 } // Defines 'ground-deep' from its coordinates and dimensions.
})

// This loads individual sprite images for the background.
loadSprite('background-0', 'assets/background_0.png') // Loads the 'background-0' sprite from its file path.
loadSprite('background-1', 'assets/background_1.png') // Loads the 'background-1' sprite from its file path.
loadSprite('background-2', 'assets/background_2.png') // Loads the 'background-2' sprite from its file path.

// This loads the sprite for the player's idle animation.
loadSprite('idle-sprite', 'assets/Idle.png', { // Loads a sprite sheet for idle animations.
    sliceX: 8, // The spritesheet is sliced into 8 columns.
    sliceY: 1, // The spritesheet is sliced into 1 row.
    anims: { 'idle-anim': { from: 0, to: 7, loop: true }} // Defines an animation named 'idle-anim' from frame 0 to 7.
})

// This loads the sprite for the player's run animation.
loadSprite('run-sprite', 'assets/Run.png', { // Loads a sprite sheet for run animations.
    sliceX: 8, // The spritesheet is sliced into 8 columns.
    sliceY: 1, // The spritesheet is sliced into 1 row.
    anims: { 'run-anim': { from: 0, to: 7, loop: true }} // Defines an animation named 'run-anim' from frame 0 to 7.
})

// This loads the sprite for the player's jump animation.
loadSprite('jump-sprite', 'assets/Jump.png', { // Loads a sprite sheet for jump animations.
    sliceX: 2, // The spritesheet is sliced into 2 columns.
    sliceY: 1, // The spritesheet is sliced into 1 row.
    anims: { 'jump-anim': { from: 0, to: 1, loop: true }} // Defines an animation named 'jump-anim' from frame 0 to 1.
})

// This loads the sprite for the player's fall animation.
loadSprite('fall-sprite', 'assets/Fall.png', { // Loads a sprite sheet for fall animations.
    sliceX: 2, // The spritesheet is sliced into 2 columns.
    sliceY: 1, // The spritesheet is sliced into 1 row.
    anims: { 'fall-anim' : { from: 0, to: 1, loop: true }} // Defines an animation named 'fall-anim' from frame 0 to 1.
})

// This sets the global gravity for the game world.
setGravity(1000) // The value 1000 determines the strength of the gravity.

// This adds the first background layer.
add([ // `add` creates a new game object.
    sprite('background-0'), // This component renders the 'background-0' sprite.
    fixed(), // The `fixed` component makes the object not move with the camera.
    scale(4) // This scales the background sprite by a factor of 4.
])

// This adds a second background layer, flipped horizontally.
add([ // Creates another game object.
    sprite('background-0'), // Renders the 'background-0' sprite.
    fixed(), // It remains fixed relative to the camera.
    pos(1000, 0), // Sets the position of the background at x=1000 and y=0.
    scale(4), // Scales the sprite by 4.
]).flipX = true // This flips the sprite horizontally.

// This adds the third background layer.
add([ // Creates a new game object.
    sprite('background-1'), // Renders the 'background-1' sprite.
    fixed(), // It remains fixed relative to the camera.
    scale(4) // Scales the sprite by 4.
])

// This adds a fourth background layer, flipped horizontally.
add([ // Creates a new game object.
    sprite('background-1'), // Renders the 'background-1' sprite.
    fixed(), // It remains fixed relative to the camera.
    pos(1000, 0), // Sets the position of the background.
    scale(4), // Scales the sprite by 4.
]).flipX = true // Flips the sprite horizontally.

// This adds the fifth background layer.
add([ // Creates a new game object.
    sprite('background-2'), // Renders the 'background-2' sprite.
    fixed(), // It remains fixed relative to the camera.
    scale(4) // Scales the sprite by 4.
])

// This adds a sixth background layer, flipped horizontally.
add([ // Creates a new game object.
    sprite('background-2'), // Renders the 'background-2' sprite.
    fixed(), // It remains fixed relative to the camera.
    pos(1000, 0), // Sets the position of the background.
    scale(4), // Scales the sprite by 4.
]).flipX = true // Flips the sprite horizontally.

// This adds a smaller tree object to the scene.
const tree = add([ // Stores the created game object in the `tree` variable.
    sprite('smaller-tree'), // Renders the 'smaller-tree' sprite.
    scale(4), // Scales the tree sprite.
    pos(40, 190) // Sets the initial position of the tree.
])

// This creates the game level from a character-based map.
const map = addLevel([ // Creates a level object from the provided layout.
    '5                                                     5', // Each string represents a row in the map.
    '5                                                     5',
    '5   012                  012                  012     5',
    '5        012                                          5',
    '5                                   012               5',
    '5   012              012                              5',
    '5             012                                     5',
    ' 333333                      012           012        5',
    ' 444444                                               5',
    ' 444444   012                                         5',
    ' 33333333333333333333333333333333333333333333333333333 ',
    ' 44444444444444444444444444444444444444444444444444444 '
], {
    tileWidth: 16, // Each character represents a tile of 16x16 pixels.
    tileHeight: 16, // Each character represents a tile of 16x16 pixels.
    tiles: { // This object maps each character to a set of components for the tile.
        0: () => [sprite('platform-left'), area(), body({isStatic: true})], // '0' is a platform-left sprite with a static body.
        1: () => [sprite('platform-middle'), area(), body({isStatic: true})], // '1' is a platform-middle sprite with a static body.
        2: () => [sprite('platform-right'), area(), body({isStatic: true})], // '2' is a platform-right sprite with a static body.
        3: () => [sprite('ground'), area(), body({isStatic: true})], // '3' is a ground sprite with a static body.
        4: () => [sprite('ground-deep'), area(), body({isStatic: true})], // '4' is a ground-deep sprite with a static body.
        5: () => [rect(16, 16), opacity(0), area(), body({isStatic: true})] // '5' is an invisible, static rectangle for level boundaries.
    }
})

// This scales the entire map by a factor of 4.
map.use(scale(4))

// This adds a bigger tree object to the scene.
const biggerTree = add([ // Stores the object in the `biggerTree` variable.
    sprite('bigger-tree'), // Renders the 'bigger-tree' sprite.
    scale(4), // Scales the sprite by 4.
    pos(900,104) // Sets the position of the tree.
])

// This adds the player character to the scene.
const player = add([ // Stores the player object in the `player` variable.
    sprite('idle-sprite'), // Starts with the 'idle-sprite'.
    scale(2), // Scales the player sprite by 2.
    area({shape: new Rect(vec2(0), 32, 32), offset: vec2(0,32)}), // Defines a custom collision area for the player.
    anchor('center'), // Sets the anchor point of the sprite to its center.
    body(), // Adds a physics body component for gravity and collisions.
    pos(900,10), // Sets the initial position of the player.
    { // Adds a custom component with properties for speed and state.
        speed: 500, // Defines the player's movement speed.
        previousHeight: null, // Tracks the player's vertical position from the previous frame.
        heightDelta: 0, // Calculates the change in height between frames.
        direction: 'right' // Tracks the player's facing direction.
    }
])

// This starts the player's idle animation.
player.play('idle-anim') // Plays the 'idle-anim' animation.

// This handles player movement and animation when the 'right' key is pressed.
onKeyDown('right', () => { // Registers a callback function to be executed when the 'right' key is held down.
    if (player.curAnim() !== 'run-anim' && player.isGrounded()) { // Checks if the player is not running and is on the ground.
        player.use(sprite('run-sprite')) // Changes the sprite to the 'run-sprite'.
        player.play('run-anim') // Starts the 'run-anim' animation.
    }
    if (player.direction !== 'right') player.direction = 'right' // Updates the player's direction state.
    player.move(player.speed, 0) // Moves the player horizontally to the right.
})

// This fixes the 'TypeError' by correctly defining the callback function for key release.
onKeyRelease('right', () => { // Correctly defines the callback function using `() => { ... }`.
    player.use(sprite('idle-sprite')) // This changes the sprite to 'idle-sprite'.
    player.play('idle-anim') // This plays the 'idle-anim' animation.
})

// This handles player movement and animation when the 'left' key is pressed.
onKeyDown('left', () => { // Registers a callback function for the 'left' key.
    if (player.curAnim() !== 'run-anim' && player.isGrounded()) { // Checks if the player is not running and is on the ground.
        player.use(sprite('run-sprite')) // Changes the sprite to the 'run-sprite'.
        player.play('run-anim') // Starts the 'run-anim' animation.
    }
    if (player.direction !== 'left') player.direction = 'left' // Updates the player's direction state.
    player.move(-player.speed, 0) // Moves the player horizontally to the left.
})

// This fixes the 'TypeError' by correctly defining the callback function for key release.
onKeyRelease('left', () => { // Correctly defines the callback function using `() => { ... }`.
    player.use(sprite('idle-sprite')) // This changes the sprite to 'idle-sprite'.
    player.play('idle-anim') // This plays the 'idle-anim' animation.
})

// This handles player jumping when the 'up' key is pressed.
onKeyPress('up', () => { // Registers a callback function for a single press of the 'up' key.
    if (player.isGrounded()) { // Checks if the player is currently on the ground.
        player.jump() // Makes the player jump.
    }
})

// This sets the initial camera zoom level.
camScale(1.5) // Sets the camera's scale to 1.5, effectively zooming in.

// This is the main game loop, running every frame to update the game state.
onUpdate(() => { // The `onUpdate` function is called every frame.
    if (player.previousHeight) { // Checks if `previousHeight` has been set (i.e., not the first frame).
        player.heightDelta = player.previousHeight - player.pos.y // Calculates the vertical movement of the player.
    }
    player.previousHeight = player.pos.y // Stores the current height to compare in the next frame.
    const cameraLeftBound = 550 // Defines the minimum x-position for the camera.
    const cameraRightBound = 3000 // Defines the maximum x-position for the camera.
    const cameraVerticalOffset = player.pos.y - 100 // Calculates the camera's vertical position relative to the player.
    if (cameraLeftBound > player.pos.x) { // If the player is to the left of the left bound.
        camPos(cameraLeftBound, cameraVerticalOffset) // Sets the camera position to the left bound.
    } else if (cameraRightBound < player.pos.x) { // If the player is to the right of the right bound.
        camPos(cameraRightBound, cameraVerticalOffset) // Sets the camera position to the right bound.
    } else { // If the player is between the bounds.
        camPos(player.pos.x, cameraVerticalOffset) // The camera follows the player's x-position.
    }
    if (player.curAnim() !== 'run-anim' && player.isGrounded()) { // Checks if the player is on the ground and not running.
        player.use(sprite('idle-sprite')) // Changes the sprite to the 'idle-sprite'.
        player.play('idle-anim') // Plays the idle animation.
    }
    if (player.curAnim() !== 'jump-anim' && !player.isGrounded() && player.heightDelta > 0) { // Checks if the player is not on the ground and is moving upwards.
        player.use(sprite('jump-sprite')) // Changes the sprite to the 'jump-sprite'.
        player.play('jump-anim') // Plays the jump animation.
    }
    if (player.curAnim() !== 'fall-anim' && !player.isGrounded() && player.heightDelta < 0) { // Checks if the player is not on the ground and is moving downwards.
        player.use(sprite('fall-sprite')) // Changes the sprite to the 'fall-sprite'.
        player.play('fall-anim') // Plays the fall animation.
    }
    if (player.direction === 'left') { // If the player's direction is left.
        player.flipX = true // Flips the player sprite horizontally to face left.
    } else { // If the player's direction is not left (i.e., right).
        player.flipX = false // Ensures the player sprite is not flipped.
    }
})